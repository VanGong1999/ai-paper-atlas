#!/usr/bin/env python3
"""Pin, archive, extract, and verify the pretraining corpus with PyMuPDF."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import date, datetime, timezone
from email.utils import parsedate_to_datetime
from hashlib import file_digest
from html import unescape
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import tempfile
import threading
import time
import unicodedata
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
CORPUS = ROOT / "src/data/pretraining/corpus.json"
CATALOG = ROOT / "scripts/pretraining-source-list.tsv"
PUBLIC = ROOT / "public"
ARCHIVE = PUBLIC / "article/pretraining"
OUTPUT = ROOT / "output/pretraining-sources"
CUTOFF = date(2026, 11, 29)
GPT2_ID = "gpt2"
GPT2_PAGE = "https://openai.com/index/better-language-models/"
GPT2_PDF = "https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf"
# arXiv v5 retains the proceedings title in the catalog and a draft title in the PDF.
PDF_TITLES = {"1811.06965v5": "GPipe: Easy Scaling with Micro-Batch Pipeline Parallelism"}
ARXIV_STAMP = re.compile(r"arXiv\s*:\s*(\d+\.\d+v\d+)", re.I)
ARXIV_REVISION = re.compile(
    r"<strong>(?:<a[^>]*>)?\[v(\d+)\](?:</a>)?</strong>\s*([^<]+)"
)
REQUEST_LOCK = threading.Lock()
PDF_LOCK = threading.Lock()
NEXT_REQUEST = 0.0
REQUEST_SPACING = 0.7
REQUEST_TIMEOUT = 30
MAX_PDF_BYTES = 160 * 1024 * 1024


class CitationMetadata(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.values = {}
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == "meta":
            attrs = dict(attrs)
            name = attrs.get("name", "")
            if name.startswith("citation_") and "content" in attrs:
                self.values.setdefault(name, []).append(attrs["content"])

    def first(self, key):
        return self.values[key][0]


def seed_sources():
    sources = []
    for line in CATALOG.read_text(encoding="utf-8").splitlines():
        category, source_id, arxiv_id, title = line.split("\t")
        source = {"id": source_id, "title": title, "category": category}
        if source_id == GPT2_ID:
            source.update(url=GPT2_PAGE, version="technical report (2019-02-14)", pdfUrl=GPT2_PDF)
        else:
            source.update(
                arxivId=arxiv_id, url=f"https://arxiv.org/abs/{arxiv_id}",
                pdfUrl=f"https://arxiv.org/pdf/{arxiv_id}"
            )
        sources.append(dict(source, status="pending"))
    if len(sources) != 73 or len({source["id"] for source in sources}) != 73:
        raise ValueError("The baseline source list must have 73 distinct IDs")
    return sources


def atomic_write(path, contents):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(
        mode="w", encoding="utf-8", dir=path.parent, delete=False
    ) as handle:
        temp = Path(handle.name)
        handle.write(contents)
    try:
        temp.replace(path)
    finally:
        temp.unlink(missing_ok=True)


def write_json(path, value):
    atomic_write(path, json.dumps(value, ensure_ascii=False, indent=2) + "\n")


def request(url):
    global NEXT_REQUEST
    with REQUEST_LOCK:
        now = time.monotonic()
        start = max(now, NEXT_REQUEST)
        NEXT_REQUEST = start + REQUEST_SPACING
    if start > now:
        time.sleep(start - now)
    headers = {"User-Agent": "AI Paper Atlas pretraining source archive/1.0"}
    return urlopen(Request(url, headers=headers), timeout=REQUEST_TIMEOUT)


def fetch_text(url):
    with request(url) as response:
        return response.read(4 * 1024 * 1024).decode("utf-8")


def normalize(text):
    decomposed = unicodedata.normalize("NFKD", text).casefold()
    return "".join(char for char in decomposed if char.isalnum())


def pinned_metadata(source):
    if source["id"] == GPT2_ID:
        announcement = fetch_text(GPT2_PAGE)
        if GPT2_PDF not in announcement:
            raise ValueError("OpenAI announcement no longer links to the specified report")
        return dict(
            source, authors="Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever"
        ), {"versionDate": "2019-02-14", "observedLatest": None, "metadataUrl": GPT2_PAGE}

    arxiv_id = source["arxivId"]
    html = fetch_text(source["url"])
    revisions = []
    for number, timestamp in ARXIV_REVISION.findall(html):
        edited = parsedate_to_datetime(unescape(timestamp).strip().split(" (")[0]).date()
        revisions.append((int(number), edited))
    if not revisions:
        raise ValueError("arXiv submission history is missing")
    eligible = [entry for entry in revisions if entry[1] <= CUTOFF]
    if not eligible:
        raise ValueError(f"No arXiv revision on or before {CUTOFF}")
    number, version_date = max(eligible)
    version = f"v{number}"
    latest = f"v{max(revisions)[0]}"
    pinned_url = f"https://arxiv.org/abs/{arxiv_id}{version}"
    if version != latest:
        html = fetch_text(pinned_url)
    citation = CitationMetadata(html)
    citation_id = citation.first("citation_arxiv_id")
    if citation_id not in {arxiv_id, arxiv_id + version}:
        raise ValueError(f"Expected {arxiv_id} but got citation ID {citation_id}")
    title = citation.first("citation_title")
    if not normalize(title).startswith(normalize(source["title"])[:24]):
        raise ValueError(f"Catalog title {source['title']!r} disagrees with arXiv title {title!r}")
    authors = citation.values.get("citation_author", [])
    return dict(
        source, title=title, authors="; ".join(authors), version=version, url=pinned_url,
        pdfUrl=f"https://arxiv.org/pdf/{arxiv_id}{version}"
    ), {"versionDate": version_date.isoformat(), "observedLatest": latest, "metadataUrl": pinned_url}


def pdf_identity(path, source, *, extract=False, require_stamp=False):
    with path.open("rb") as contents:
        if contents.read(5) != b"%PDF-":
            raise ValueError("response does not begin with a PDF signature")
        contents.seek(0)
        sha256 = file_digest(contents, "sha256").hexdigest()
    with PDF_LOCK, pymupdf.open(path) as document:
        if not document.is_pdf or document.is_encrypted or document.is_repaired or document.page_count < 1:
            raise ValueError("PDF is invalid, encrypted, or repaired")
        first_page = document[0].get_text()
        titles = (first_page, (document.metadata or {}).get("title") or "")
        expected = source.get("arxivId", "") + source["version"]
        expected_title = PDF_TITLES.get(expected, source["title"])
        if not any(normalize(expected_title) in normalize(title) for title in titles):
            raise ValueError(f"PDF first-page title does not match {expected_title!r}")
        stamp = ARXIV_STAMP.search(first_page)
        if source.get("arxivId"):
            if stamp and stamp[1] != expected:
                raise ValueError(f"arXiv watermark {stamp[1]} does not match {expected}")
            if (require_stamp or expected in PDF_TITLES) and not stamp:
                raise ValueError(f"arXiv watermark is missing for {expected}")
        page_count = document.page_count
        text = None
        if extract:
            page_texts = [page.get_text() for page in document]
            if not any(page.strip() for page in page_texts):
                raise ValueError("PDF has no extractable text")
            text = "\n".join(
                f"\n--- PDF PAGE {index} ---\n{page}"
                for index, page in enumerate(page_texts, start=1)
            )
    return {"sha256": sha256, "pages": page_count}, text


def candidate_paths(source):
    if "arxivId" not in source:
        return []
    arxiv = source["arxivId"]
    version = source["version"]
    return [
        directory / filename
        for directory in (PUBLIC / "article", PUBLIC / "article/deepseek")
        for filename in (f"{arxiv}{version}.pdf", f"{arxiv}.pdf")
    ]


def download(url, path):
    with request(url) as response, path.open("wb") as handle:
        expected = response.headers.get("Content-Length")
        expected_bytes = int(expected) if expected else None
        if expected_bytes and expected_bytes > MAX_PDF_BYTES:
            raise ValueError(f"PDF content length exceeds {MAX_PDF_BYTES} bytes")
        total = 0
        while chunk := response.read(1024 * 1024):
            total += len(chunk)
            if total > MAX_PDF_BYTES:
                raise ValueError(f"PDF response exceeds {MAX_PDF_BYTES} bytes")
            handle.write(chunk)
        if expected_bytes and total != expected_bytes:
            raise ValueError(f"Expected {expected_bytes} bytes, received {total}")


def archive_source(source, metadata, previous):
    source_id = source["id"]
    versioned_name = f"{source['arxivId']}{source['version']}.pdf" if "arxivId" in source else "gpt2-2019.pdf"
    final = ARCHIVE / versioned_name
    extract_path = OUTPUT / "text" / f"{source_id}.txt"
    for candidate in candidate_paths(source):
        if not candidate.is_file():
            continue
        try:
            details, text = pdf_identity(candidate, source, extract=True, require_stamp=True)
        except (OSError, RuntimeError, ValueError):
            continue
        if previous.get("sha256") and previous["sha256"] != details["sha256"]:
            continue
        if final.is_file():
            with final.open("rb") as duplicate:
                duplicate_digest = file_digest(duplicate, "sha256").hexdigest()
            if duplicate_digest == details["sha256"]:
                final.unlink()
        atomic_write(extract_path, text)
        relative = candidate.relative_to(ROOT).as_posix()
        return dict(
            source, **details, pdfPath=candidate.relative_to(PUBLIC).as_posix(), status="available",
            downloadedAt=previous.get("downloadedAt") or datetime.now(timezone.utc).isoformat(), reused=True
        ), {"method": f"reused {relative}", "bytes": candidate.stat().st_size}

    if final.is_file():
        try:
            details, text = pdf_identity(final, source, extract=True)
            if previous.get("sha256") and details != {key: previous[key] for key in details}:
                raise ValueError("manifest checksum or page count changed")
            if not previous.get("sha256") and "arxivId" in source:
                pdf_identity(final, source, require_stamp=True)
        except (OSError, RuntimeError, ValueError) as error:
            print(f"{source_id}: revalidating archive from origin after {error}", flush=True)
        else:
            atomic_write(extract_path, text)
            return dict(
                source, **details, pdfPath=final.relative_to(PUBLIC).as_posix(), status="available",
                downloadedAt=previous.get("downloadedAt") or datetime.now(timezone.utc).isoformat(),
                reused=False
            ), {"method": "verified existing archive", "bytes": final.stat().st_size}

    with tempfile.TemporaryDirectory(dir=OUTPUT) as work:
        part = Path(work) / "download.pdf"
        urls = [source["pdfUrl"]]
        if source.get("arxivId") and metadata["observedLatest"] == source["version"]:
            urls.append(f"https://arxiv.org/pdf/{source['arxivId']}")
        attempts = []
        retrieved = False
        for url in urls:
            for attempt in range(3):
                try:
                    download(url, part)
                    details, text = pdf_identity(
                        part, source, extract=True, require_stamp=url != source["pdfUrl"]
                    )
                    part.replace(final)
                    method = f"downloaded {url}"
                    retrieved = True
                    break
                except (OSError, RuntimeError, ValueError) as error:
                    attempts.append(f"{url}: {error}")
                    if isinstance(error, HTTPError) and error.code in {403, 404}:
                        break
                    if attempt < 2:
                        retry_after = error.headers.get("Retry-After", "") if isinstance(error, HTTPError) else ""
                        time.sleep(min(30, int(retry_after)) if retry_after.isdigit() else 2 ** attempt)
            if retrieved:
                break
        if not retrieved:
            raise ValueError("; ".join(dict.fromkeys(attempts)))

    atomic_write(extract_path, text)
    return dict(
        source, **details, pdfPath=final.relative_to(PUBLIC).as_posix(), status="available",
        downloadedAt=datetime.now(timezone.utc).isoformat(), reused=False
    ), {"method": method, "bytes": final.stat().st_size}


def verified_previous(source, previous):
    """Validate the tracked pin independently of the disposable metadata cache."""
    if previous.get("status") != "available":
        return None
    for key in ("id", "category", "arxivId"):
        if source.get(key) != previous.get(key):
            return None
    try:
        path = (PUBLIC / previous["pdfPath"]).resolve()
        allowed = {candidate.resolve() for candidate in candidate_paths(previous)}
        if path.parent != ARCHIVE.resolve() and path not in allowed:
            return None
        extract_path = OUTPUT / "text" / f"{source['id']}.txt"
        details, text = pdf_identity(
            path, previous, extract=not extract_path.is_file(),
            require_stamp=bool(previous.get("arxivId")),
        )
        if details != {key: previous[key] for key in details}:
            return None
        if not extract_path.is_file():
            atomic_write(extract_path, text)
        return dict(previous), {"method": "verified existing archive", "bytes": path.stat().st_size}
    except (OSError, RuntimeError, ValueError, KeyError):
        return None


def process_one(source, previous, refresh):
    metadata_path = OUTPUT / "metadata" / f"{source['id']}.json"
    retained = verified_previous(source, previous)
    if retained and not refresh:
        return retained
    try:
        if metadata_path.is_file() and not refresh:
            pinned, metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
            if pinned.get("arxivId") != source.get("arxivId") or metadata["versionDate"] > CUTOFF.isoformat():
                pinned, metadata = pinned_metadata(source)
                write_json(metadata_path, [pinned, metadata])
        else:
            for attempt in range(3):
                try:
                    pinned, metadata = pinned_metadata(source)
                    break
                except (OSError, RuntimeError, ValueError):
                    if attempt == 2:
                        raise
                    time.sleep(2 ** attempt)
            write_json(metadata_path, [pinned, metadata])
        result, archive = archive_source(pinned, metadata, previous)
        return result, metadata | archive
    except (OSError, RuntimeError, ValueError, KeyError) as error:
        if retained:
            result, audit = retained
            return result, audit | {
                "method": "retained verified pin after refresh failure",
                "error": str(error), "retainedPrevious": True,
                "refreshAttemptAt": datetime.now(timezone.utc).isoformat(),
            }
        return dict(locals().get("pinned", source), status="unavailable", error=str(error)), {
            "error": str(error), **locals().get("metadata", {})
        }


def validate(sources, previous):
    if list(previous) != [source["id"] for source in sources]:
        raise ValueError("Corpus does not match the ordered source definition")
    failures = []
    for initial in sources:
        source_id = initial["id"]
        source = previous[source_id]
        try:
            if source["status"] != "available":
                raise ValueError(source.get("error", source["status"]))
            path = PUBLIC / source["pdfPath"]
            if source["category"] != initial["category"] or source.get("arxivId") != initial.get("arxivId"):
                raise ValueError("Corpus source metadata differs from the catalog")
            if source.get("reused"):
                if path not in candidate_paths(source):
                    raise ValueError(f"Reused file is outside the approved source paths: {path}")
            elif path.parent != ARCHIVE:
                raise ValueError(f"PDF path is outside the archive: {path}")
            if arxiv_id := initial.get("arxivId"):
                version = source["version"]
                if not re.fullmatch(r"v\d+", version) or source["url"] != f"https://arxiv.org/abs/{arxiv_id}{version}":
                    raise ValueError("arXiv version or pinned URL is invalid")
                if source["pdfUrl"] != f"https://arxiv.org/pdf/{arxiv_id}{version}":
                    raise ValueError("arXiv PDF URL is not version-pinned")
            details, _ = pdf_identity(path, source, require_stamp=source.get("reused", False))
            if details != {key: source[key] for key in details}:
                raise ValueError("manifest checksum or page count changed")
        except (OSError, RuntimeError, ValueError, KeyError) as error:
            failures.append(f"{source_id}: {error}")
    for failure in failures:
        print(failure)
    print(f"Verified {len(sources) - len(failures)}/{len(sources)} PDFs without network")
    return bool(failures)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    actions = parser.add_mutually_exclusive_group()
    actions.add_argument("--seed", action="store_true", help="write the initial corpus if it does not exist")
    actions.add_argument("--validate", action="store_true", help="verify the full local corpus without network")
    actions.add_argument("--refresh-metadata", action="store_true", help="re-read the official revision history")
    parser.add_argument("--only", nargs="+", metavar="ID", help="archive only these IDs, keeping other records")
    parser.add_argument("--workers", type=int, choices=range(1, 5), default=3, help="concurrent workers (1–4)")
    args = parser.parse_args()
    sources = seed_sources()
    previous = {}
    if CORPUS.is_file():
        previous = {source["id"]: source for source in json.loads(CORPUS.read_text(encoding="utf-8"))}
    if args.validate:
        return validate(sources, previous)
    rows = {source["id"]: previous.get(source["id"], source) for source in sources}
    if args.seed:
        if not CORPUS.exists():
            write_json(CORPUS, list(rows.values()))
        return 0
    wanted = set(args.only or rows)
    if unknown := wanted.difference(rows):
        parser.error(f"unknown source IDs: {', '.join(sorted(unknown))}")
    OUTPUT.mkdir(exist_ok=True, parents=True)
    ARCHIVE.mkdir(exist_ok=True, parents=True)
    audit_path = OUTPUT / "archive-audit.json"
    audit = json.loads(audit_path.read_text(encoding="utf-8")) if audit_path.exists() else {}
    failed = False
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        jobs = {
            pool.submit(process_one, source, rows[source["id"]], args.refresh_metadata): source["id"]
            for source in sources if source["id"] in wanted
        }
        for job in as_completed(jobs):
            source_id = jobs[job]
            result, details = job.result()
            failed = failed or bool(details.get("error"))
            rows[source_id] = result
            if details.get("method") == "verified existing archive" and source_id in audit:
                details = audit[source_id] | {"revalidated": datetime.now(timezone.utc).isoformat()}
            audit[source_id] = details
            write_json(CORPUS, list(rows.values()))
            write_json(audit_path, audit)
            print(
                f"{source_id}: {result['status']} {result.get('version', '')} "
                f"{(result.get('error') or details.get('method', ''))}", flush=True
            )
            if details.get("retainedPrevious"):
                print(f"{source_id}: refresh failed, keeping verified local pin: {details['error']}", flush=True)
    available = sum(source["status"] == "available" for source in rows.values())
    print(f"Archived {available}/{len(rows)} PDFs")
    return failed or any(rows[source_id]["status"] != "available" for source_id in wanted)


if __name__ == "__main__":
    raise SystemExit(main())
