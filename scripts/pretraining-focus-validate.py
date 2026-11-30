"""Offline integrity check for the three priority-team source supplements."""
import hashlib
import json
from pathlib import Path
import re
import sys

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
GROUPS = ("china", "global", "deepseek-qwen")


def validate():
    records = []
    for group in GROUPS:
        path = ROOT / "src/data/pretraining/focus" / f"{group}.sources.json"
        records.extend(json.loads(path.read_text(encoding="utf-8")))
    baseline = json.loads((ROOT / "src/data/pretraining/corpus.json").read_text())
    seen = {s["id"] for s in baseline}
    errors = []
    pages = 0
    pdfs = 0
    refs = 0
    for source in records:
        try:
            if source["id"] in seen:
                raise ValueError("duplicate source ID")
            seen.add(source["id"])
            if not source.get("version") or not source["url"].startswith("https://"):
                raise ValueError("version or original URL missing")
            if source["status"] == "available":
                path = PUBLIC / source["pdfPath"]
                if not path.resolve().is_relative_to(PUBLIC.resolve()):
                    raise ValueError("path escapes public archive")
                data = path.read_bytes()
                if not data.startswith(b"%PDF-"):
                    raise ValueError("invalid PDF signature")
                if hashlib.sha256(data).hexdigest() != source["sha256"]:
                    raise ValueError("checksum differs")
                with pymupdf.open(path) as doc:
                    if not doc.is_pdf or doc.is_encrypted or doc.page_count != source["pages"]:
                        raise ValueError("invalid PDF or page count")
                    # Version watermarks are checked independently of filenames.
                    first_pages = " ".join(doc[i].get_text() for i in range(min(2, len(doc))))
                    normalized = re.sub(r"\s+", "", first_pages)
                    if source.get("arxivId"):
                        pin = source["arxivId"] + source["version"]
                        if pin not in normalized:
                            raise ValueError(f"fixed-version watermark not found: {pin}")
                    if not first_pages.strip():
                        raise ValueError("empty cover text")
                    pages += doc.page_count
                    pdfs += 1
            elif source["status"] == "reference":
                if source.get("kind") not in {"official-code", "official-doc", "model-card"}:
                    raise ValueError("official reference type missing")
                if source.get("textPath"):
                    path = PUBLIC / source["textPath"]
                    if not path.resolve().is_relative_to(PUBLIC.resolve()):
                        raise ValueError("snapshot escapes public archive")
                    data = path.read_bytes()
                    if hashlib.sha256(data).hexdigest() != source["sha256"]:
                        raise ValueError("snapshot checksum differs")
                refs += 1
            else:
                raise ValueError(f"unresolved source: {source['status']}")
        except (OSError, ValueError, KeyError, RuntimeError) as error:
            errors.append(f"{source.get('id', '?')}: {error}")
    for error in errors:
        print(error)
    print(f"Verified {pdfs} supplemental PDFs / {pages} pages and {refs} official references; {len(errors)} failures")
    return bool(errors)


if __name__ == "__main__":
    sys.exit(validate())
