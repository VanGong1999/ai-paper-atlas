#!/usr/bin/env python3
"""Archive pinned inference papers and validate their page indexes offline. Requires PyMuPDF."""
from __future__ import annotations

import argparse
import csv
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timezone
from email.utils import parsedate_to_datetime
from fcntl import LOCK_EX, LOCK_SH, flock
from hashlib import file_digest
from html import unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import shutil
import tempfile
import threading
import time
import unicodedata
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import pymupdf


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
CATALOG = ROOT / "scripts/inference-source-list.tsv"
CORPUS = ROOT / "src/data/inference/corpus.json"
ARCHIVE = Path("article/inference")
INDEX = ARCHIVE / "text-index"
CUTOFF = date(2026, 11, 29)
MIN_PAPERS = 60
MAX_BYTES = 160 * 1024 * 1024
STAMP = re.compile(r"arXiv\s*:\s*(\d+\.\d+v\d+)", re.I)
REVISION = re.compile(r"\[v(\d+)\](?:</a>)?</strong>\s*([^<]+)")
# These arXiv abstract pages and their revision-stamped PDFs use different titles.
PDF_TITLE_VARIANTS = {
    "2305.09781v4": "SpecInfer: Accelerating Large Language Model Serving with Tree-based Speculative Inference and Verification",
    "2406.17565v3": "MemServe: Flexible Mem Pool for Building Disaggregated LLM Serving with Caching",
}
PDF_LOCK = threading.Lock()
REQUEST_LOCK = threading.Lock()
NEXT_REQUEST = 0.0


class Citations(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.data = {}
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        name = attrs.get("name", "")
        if tag == "meta" and name.startswith("citation_") and attrs.get("content"):
            self.data.setdefault(name.removeprefix("citation_"), []).append(attrs["content"])

    def first(self, name):
        return self.data.get(name, [""])[0]


def load_catalog():
    with CATALOG.open(encoding="utf-8", newline="") as handle:
        rows = [{key: value for key, value in row.items() if value}
                for row in csv.DictReader(handle, delimiter="\t")]
    seen_ids = set()
    seen_arxiv = set()
    for source in rows:
        source_id = source["id"]
        arxiv = source.get("arxivId")
        if not re.fullmatch(r"[a-z0-9][a-z0-9.-]*", source_id) or source_id in seen_ids:
            raise ValueError(f"invalid or duplicate catalog ID: {source_id}")
        seen_ids.add(source_id)
        if arxiv:
            if not re.fullmatch(r"\d{4}\.\d{4,5}", arxiv) or arxiv in seen_arxiv:
                raise ValueError(f"invalid or duplicate arXiv ID: {arxiv}")
            seen_arxiv.add(arxiv)
            source.setdefault("url", f"https://arxiv.org/abs/{arxiv}")
    return rows


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent, delete=False) as handle:
        temporary = Path(handle.name)
        try:
            json.dump(value, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
        except Exception:
            temporary.unlink()
            raise
    try:
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def open_url(url):
    global NEXT_REQUEST
    for attempt in range(3):
        with REQUEST_LOCK:
            now = time.monotonic()
            start = max(now, NEXT_REQUEST)
            NEXT_REQUEST = start + 0.75
        time.sleep(max(0, start - now))
        try:
            return urlopen(Request(url, headers={"User-Agent": "AI Paper Atlas inference research archive/1.0"}), timeout=25)
        except HTTPError as exc:
            if attempt == 2 or exc.code not in {408, 429, 500, 502, 503, 504}:
                raise
            retry_after = exc.headers.get("Retry-After", "")
            if retry_after.isdigit():
                backoff = min(float(retry_after), 45)
            elif retry_after:
                try:
                    backoff = min((parsedate_to_datetime(retry_after) - datetime.now(timezone.utc)).total_seconds(), 45)
                except (ValueError, TypeError):
                    backoff = 0
            else:
                backoff = 0
            exc.close()
        except OSError:
            if attempt == 2:
                raise
            backoff = 0
        with REQUEST_LOCK:
            NEXT_REQUEST = max(NEXT_REQUEST, time.monotonic() + max(2 ** attempt, backoff))
    raise AssertionError("retry loop exhausted")


def fetch_html(url):
    with open_url(url) as response:
        return response.read(4 * 1024 * 1024).decode("utf-8")


def download(url, path):
    with open_url(url) as response, path.open("wb") as handle:
        size = response.headers.get("Content-Length")
        expected = int(size) if size else None
        if expected is not None and expected > MAX_BYTES:
            raise ValueError(f"PDF exceeds {MAX_BYTES} bytes")
        total = 0
        while chunk := response.read(256 * 1024):
            total += len(chunk)
            if total > MAX_BYTES:
                raise ValueError(f"PDF exceeds {MAX_BYTES} bytes")
            handle.write(chunk)
        if expected is not None and total != expected:
            raise ValueError(f"truncated response ({total}/{expected} bytes)")


def normalize(value):
    text = unicodedata.normalize("NFKD", value).casefold()
    return "".join(char for char in text if char.isalnum())


def pin(descriptor):
    source = {key: value for key, value in descriptor.items() if key != "pdfUrl"}
    if "arxivId" not in source or "version" in source:
        return source, descriptor["pdfUrl"]

    arxiv = source["arxivId"]
    html = fetch_html(source["url"])
    history = [(int(number), parsedate_to_datetime(unescape(when).strip().split(" (")[0]).date())
               for number, when in REVISION.findall(html)]
    eligible = [revision for revision in history if revision[1] <= CUTOFF]
    if not eligible:
        raise ValueError(f"arXiv history has no revision on or before {CUTOFF}")
    number, _ = max(eligible)
    version = f"v{number}"
    canonical = f"https://arxiv.org/abs/{arxiv}{version}"
    if number != max(history)[0]:
        html = fetch_html(canonical)
    metadata = Citations(html)
    citation_id = metadata.first("arxiv_id")
    title = metadata.first("title")
    if citation_id not in {arxiv, arxiv + version}:
        raise ValueError(f"arXiv metadata ID {citation_id!r} disagrees with {arxiv}")
    if not normalize(title).startswith(normalize(source["title"])[:30]):
        raise ValueError(f"arXiv metadata title {title!r} disagrees with catalog title {source['title']!r}")
    source.update(
        url=canonical, version=version, title=title, published=min(history)[1].isoformat(),
        authors="; ".join(metadata.data.get("author", [])), abstract=metadata.first("abstract"),
    )
    return source, f"https://arxiv.org/pdf/{arxiv}{version}"


def inspect_pdf(path, source):
    with path.open("rb") as handle:
        if handle.read(5) != b"%PDF-":
            raise ValueError("PDF signature is missing")
        handle.seek(0)
        sha256 = file_digest(handle, "sha256").hexdigest()

    with PDF_LOCK, pymupdf.open(path) as document:
        if not document.is_pdf or document.is_encrypted or document.is_repaired or document.page_count < 1:
            raise ValueError("PDF is invalid, encrypted, repaired, or empty")
        first_page = document[0]
        expected = source["arxivId"] + source["version"] if "arxivId" in source else source["id"]
        title = PDF_TITLE_VARIANTS.get(expected, source["title"])
        fingerprints = (first_page.get_text(), first_page.get_text(sort=True), document.metadata.get("title") or "")
        if not any(normalize(title) in normalize(candidate) for candidate in fingerprints):
            raise ValueError(f"PDF title does not match {title!r}")
        if "arxivId" in source:
            stamp = STAMP.search(first_page.get_text())
            if not stamp or stamp[1] != expected:
                actual = None if not stamp else stamp[1]
                raise ValueError(f"arXiv watermark {actual!r} does not match {expected}")
        pages = [{"page": page.number + 1, "text": page.get_text()} for page in document]
    if not any(page["text"].strip() for page in pages):
        raise ValueError("PDF contains no extractable text")
    return {"sha256": sha256, "pages": len(pages)}, pages


def local_candidates(public, source):
    if "arxivId" not in source:
        return
    arxiv = source["arxivId"]
    expected = (f"{arxiv}{source['version']}.pdf", f"{arxiv}.pdf")
    for name in expected:
        for path in sorted((public / "article").rglob(name)):
            if not path.is_relative_to(public / ARCHIVE):
                yield path


def archive_paths(source, digest=None):
    source_id = source["id"]
    stem = source["arxivId"] + source["version"] if "arxivId" in source else source_id
    generation = f".{digest}" if digest else ""
    return ARCHIVE / f"{stem}{generation}.pdf", INDEX / f"{source_id}{generation}.json"


def verify_record(public, record):
    source_id = record["id"]
    if record["status"] != "available":
        return
    pdf_path = Path(record["pdfPath"])
    text_path = Path(record["textPath"])
    digest = record["sha256"]
    allowed_paths = {archive_paths(record), archive_paths(record, digest)}
    if (record["kind"] != "paper" or not re.fullmatch(r"[a-f0-9]{64}", digest)
            or (pdf_path, text_path) not in allowed_paths):
        raise ValueError(f"{source_id}: archive path is inconsistent")
    metadata, pages = inspect_pdf(public / pdf_path, record)
    if any(record.get(key) != value for key, value in metadata.items()):
        raise ValueError(f"{source_id}: PDF checksum or page count changed")
    if read_json(public / text_path) != {"sourceId": source_id, "pages": pages}:
        raise ValueError(f"{source_id}: page index differs from extracted PDF")


def refresh(descriptor, old=None, *, public=PUBLIC, refresh=False):
    source = {key: value for key, value in descriptor.items() if key != "pdfUrl"}
    if source["kind"] != "paper":
        return {**source, "status": "reference"}

    old_valid = False
    if old and old["status"] == "available":
        try:
            verify_record(public, old)
            old_valid = True
        except (KeyError, OSError, ValueError, RuntimeError):
            pass
        if old_valid and not refresh:
            if source.get("version") == old.get("version") and source["url"] == old["url"]:
                return {**old, **source}
            return old

    try:
        source, url = pin(descriptor)
        archive = public / ARCHIVE
        archive.mkdir(parents=True, exist_ok=True)
        candidates = () if old_valid and old["version"] == source["version"] else local_candidates(public, source)
        with tempfile.TemporaryDirectory(prefix=".fetch-", dir=archive) as directory:
            temporary = Path(directory) / "candidate.pdf"
            reused = False
            for candidate in candidates:
                try:
                    shutil.copyfile(candidate, temporary)
                    metadata, pages = inspect_pdf(temporary, source)
                    if metadata != inspect_pdf(candidate, source)[0]:
                        raise ValueError("local PDF changed during reuse")
                except (OSError, ValueError, RuntimeError):
                    continue
                reused = True
                break
            if not reused:
                download(url, temporary)
                metadata, pages = inspect_pdf(temporary, source)
            if old_valid and old["sha256"] == metadata["sha256"]:
                existing = {key: value for key, value in old.items() if key != "error"}
                return {**existing, **source}
            pdf_path, text_path = archive_paths(source, metadata["sha256"])
            new_record = {
                **source, **metadata, "status": "available",
                "pdfPath": pdf_path.as_posix(), "textPath": text_path.as_posix(),
                "downloadedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"), "reused": reused,
            }
            # A failed write can leave an unreferenced file for this digest. Old
            # records always keep their own PDF and index, including older paths.
            index = {"sourceId": source["id"], "pages": pages}
            if not (public / text_path).exists():
                write_json(public / text_path, index)
            if not (public / pdf_path).exists():
                temporary.replace(public / pdf_path)
            verify_record(public, new_record)
        return new_record
    except (KeyError, OSError, ValueError, RuntimeError) as exc:
        if old_valid:
            return {**old, "error": f"刷新失败，已保留已核验版本：{exc}"}
        return {**source, "status": "failed", "error": str(exc)}


def manifest_for(rows):
    return {"sources": [
        {"id": item["id"], "title": item["title"], "pages": item["pages"], "path": item["textPath"]}
        for item in rows if item["status"] == "available"
    ]}


def publish_snapshot(rows, corpus, manifest):
    previous = read_json(manifest) if manifest.exists() else None
    write_json(manifest, manifest_for(rows))
    try:
        # The corpus commits the snapshot. The manifest is its searchable projection.
        write_json(corpus, rows)
    except OSError:
        if previous is None:
            manifest.unlink(missing_ok=True)
        else:
            write_json(manifest, previous)
        raise


def repair_manifest(rows, *, public=PUBLIC):
    if not rows:
        raise ValueError("cannot rebuild the manifest without a committed corpus")
    for row in rows:
        verify_record(public, row)
    write_json(public / INDEX / "manifest.json", manifest_for(rows))


def validate(rows, descriptors, only):
    expected = [row["id"] for row in descriptors]
    if [row["id"] for row in rows] != expected:
        raise ValueError("corpus and catalog source IDs differ")
    if read_json(PUBLIC / INDEX / "manifest.json") != manifest_for(rows):
        raise ValueError("archive manifest differs from the committed corpus; use --repair-manifest")
    selected = [row for row in rows if not only or row["id"] == only]
    available = [row for row in selected if row["status"] == "available"]
    for row in selected:
        if row["status"] == "failed":
            print(f"failed\t{row['id']}\t{row['error']}")
        elif row["status"] == "reference" and (row["kind"] == "paper" or not row.get("version") or not row.get("url")):
            raise ValueError(f"{row['id']}: invalid versioned reference")
        elif row["status"] == "available":
            verify_record(PUBLIC, row)
    if only and selected[0]["status"] == "failed":
        raise ValueError(f"{only} has no verified local archive")
    if not only and len(available) < MIN_PAPERS:
        raise ValueError(f"expected at least {MIN_PAPERS} verified papers, got {len(available)}")
    print(f"verified={len(available)} indexed_pages={sum(item['pages'] for item in available)} "
          f"failed={sum(item['status'] == 'failed' for item in selected)} "
          f"references={sum(item['status'] == 'reference' for item in selected)}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--validate", action="store_true", help="revalidate the local archive without network")
    mode.add_argument("--repair-manifest", action="store_true", help="rebuild the text manifest from the verified corpus without network")
    parser.add_argument("--only", metavar="ID", help="process only one catalog record")
    parser.add_argument("--refresh", action="store_true", help="recheck arXiv history and fetch again")
    args = parser.parse_args()
    if args.repair_manifest and (args.only or args.refresh):
        parser.error("--repair-manifest always operates on the committed snapshot")
    with CATALOG.open("rb") as lock:
        flock(lock, LOCK_SH if args.validate else LOCK_EX)
        run(args, parser)


def run(args, parser):
    descriptors = load_catalog()
    if args.only and not any(row["id"] == args.only for row in descriptors):
        parser.error(f"unknown source ID: {args.only}")
    old = read_json(CORPUS) if CORPUS.exists() else []
    if args.validate:
        validate(old, descriptors, args.only)
        return
    if args.repair_manifest:
        repair_manifest(old)
        return
    by_id = {row["id"]: row for row in old}

    def process(item):
        source_id = item["id"]
        if args.only and source_id != args.only:
            return by_id.get(source_id, {
                **{key: value for key, value in item.items() if key != "pdfUrl"},
                "status": "failed" if item["kind"] == "paper" else "reference",
                **({"error": "尚未处理"} if item["kind"] == "paper" else {}),
            })
        record = refresh(item, by_id.get(source_id), refresh=args.refresh)
        print(f"{record['status']}\t{source_id}\t{record.get('version', '')}\t{record.get('error', '')}", flush=True)
        return record

    with ThreadPoolExecutor(max_workers=2) as pool:
        rows = list(pool.map(process, descriptors))
    publish_snapshot(rows, CORPUS, PUBLIC / INDEX / "manifest.json")


if __name__ == "__main__":
    main()
