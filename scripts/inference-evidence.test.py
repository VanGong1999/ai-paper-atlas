#!/usr/bin/env python3
"""Verify the archived physical page and exact normalized quotation of every evidence anchor."""
import argparse
from collections import defaultdict
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/data/inference"
PUBLIC = ROOT / "public"


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def normalize(value):
    return " ".join(value.split())


def validate(inventory, direct_pdf):
    corpus = {item["id"]: item for item in read(DATA / "corpus.json")}
    mapping = read(DATA / "evidence-locations.json")
    by_source = defaultdict(list)
    seen = set()
    for anchor in mapping:
        key = (anchor["sourceId"], anchor["locator"])
        if key in seen:
            raise ValueError(f"duplicate evidence anchor: {key}")
        seen.add(key)
        by_source[key[0]].append(anchor)

    if inventory:
        expected = {(ref["sourceId"], ref["locator"]) for ref in read(inventory)
                    if corpus[ref["sourceId"]]["kind"] == "paper"}
        if expected != seen:
            raise ValueError(f"missing evidence anchors: {expected - seen}; unexpected: {seen - expected}")

    for source_id, anchors in by_source.items():
        source = corpus[source_id]
        if source["kind"] != "paper" or source["status"] != "available":
            raise ValueError(f"expected a verified PDF for {source_id}")
        pages = {item["page"]: item["text"] for item in read(PUBLIC / source["textPath"])["pages"]}
        for anchor in anchors:
            page, quote = anchor["page"], normalize(anchor["quote"])
            if type(page) is not int or not 1 <= page <= source["pages"]:
                raise ValueError(f"invalid physical page for {source_id}: {page}")
            if not 10 <= len(quote.split()) <= 30 or quote not in normalize(pages[page]):
                raise ValueError(f"quote not on indexed page for {source_id}:{page}: {quote!r}")
        if direct_pdf:
            import pymupdf
            with pymupdf.open(PUBLIC / source["pdfPath"]) as pdf:
                if pdf.page_count != source["pages"]:
                    raise ValueError(f"PDF page count mismatch for {source_id}")
                for anchor in anchors:
                    page, quote = anchor["page"], normalize(anchor["quote"])
                    if quote not in normalize(pdf[page - 1].get_text()):
                        raise ValueError(f"quote not on archived PDF page for {source_id}:{page}")
    print(f"verified_anchors={len(mapping)} papers={len(by_source)} direct_pdf={direct_pdf}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inventory", type=Path, help="optional collected references to check for exact coverage")
    parser.add_argument("--pdf", action="store_true", help="also extract each referenced page from its archived PDF")
    arguments = parser.parse_args()
    validate(arguments.inventory, arguments.pdf)
