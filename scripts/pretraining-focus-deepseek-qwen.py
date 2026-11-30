#!/usr/bin/env python3
"""Archive the DeepSeek and Qwen report pins and reference code snapshots."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import file_digest, sha256
import importlib.util
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "src/data/pretraining/focus/deepseek-qwen.sources.json"
SPEC = importlib.util.spec_from_file_location("pretraining_sources", ROOT / "scripts/pretraining-sources.py")
archive = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(archive)

PAPERS = (
    ("deepseek-v3-insights", "2505.09343", "Insights into DeepSeek-V3: Scaling Challenges and Reflections on Hardware for AI Architectures"),
    ("deepseek-nsa", "2502.11089", "Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention"),
    ("deepseek-v32", "2512.02556", "DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models"),
    ("deepseek-mhc", "2512.24880", "mHC: Manifold-Constrained Hyper-Connections"),
    ("deepseek-engram", "2601.07372", "Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language Models"),
    ("deepseek-v41", "2609.19969", "DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression"),
    ("qwen1", "2309.16609", "Qwen Technical Report"),
    ("qwen2", "2407.10671", "Qwen2 Technical Report"),
    ("qwen35-omni", "2604.15804", "Qwen3.5-Omni Technical Report"),
)
REPOSITORIES = (
    ("deepseek-dualpipe", "DualPipe", "030ce4325f4ebeb437da4ebc6d00a70469dd58ae", ("README.md", "dualpipe/dualpipe.py")),
    ("deepseek-deepep", "DeepEP", "091d508330867de3e77c00c2c1afda14bb6e1219", ("README.md",)),
    ("deepseek-deepgemm", "DeepGEMM", "09e7d8e7edfb12b84042526bff814844b2c1dbbf", ("README.md",)),
    ("deepseek-flashmla", "FlashMLA", "bfba1fdfafc28fd9eb9b8e91319033976339940c", ("README.md",)),
)


def archive_report(paper, previous):
    source_id, arxiv_id, title = paper
    initial = {
        "id": source_id, "title": title,
        "category": "重点团队技术报告",
        "arxivId": arxiv_id, "url": f"https://arxiv.org/abs/{arxiv_id}",
    }
    record, audit = archive.process_one(initial, previous.get(source_id, {}), refresh=False)
    if record["status"] != "available":
        raise RuntimeError(f"{source_id}: {audit}")
    print(f"{source_id}: {record['version']} · {record['pages']} pages · {audit['method']}", flush=True)
    return record | {"kind": "paper"}


def archive_code(repository, previous):
    source_id, name, commit, files = repository
    existing = previous.get(source_id)
    if existing and existing["version"] == commit:
        try:
            verify_record(existing)
            return existing
        except (OSError, ValueError):
            pass
    base_url = f"https://github.com/deepseek-ai/{name}"
    raw_url = f"https://raw.githubusercontent.com/deepseek-ai/{name}/{commit}"
    blocks = [f"DeepSeek-AI/{name} · {commit}\n", f"{base_url}/tree/{commit}\n"]
    license_text = archive.fetch_text(f"{raw_url}/LICENSE").strip()
    if "MIT License" not in license_text:
        raise ValueError(f"Unexpected license for {name}")
    for path in files:
        contents = archive.fetch_text(f"{raw_url}/{path}").rstrip()
        blocks.extend((f"\n--- {path} · upstream line numbers ---\n",
                       *(f"{number:04d}  {line}\n" for number, line in enumerate(contents.splitlines(), 1))))
    blocks.extend(("\n--- LICENSE ---\n", license_text, "\n"))
    snapshot = "".join(blocks)
    path = archive.ARCHIVE / f"{source_id}-{commit[:12]}.txt"
    archive.atomic_write(path, snapshot)
    return {
        "id": source_id, "title": f"DeepSeek-AI · {name}", "category": "重点团队公开工程代码",
        "kind": "official-code", "status": "reference", "authors": "DeepSeek-AI",
        "url": f"{base_url}/tree/{commit}", "version": commit,
        "textPath": path.relative_to(archive.PUBLIC).as_posix(),
        "sha256": sha256(snapshot.encode("utf-8")).hexdigest(),
    }


def verify_record(record):
    if record.get("kind") == "official-code":
        path = archive.PUBLIC / record["textPath"]
        if not re.fullmatch(r"[0-9a-f]{40}", record["version"]) or not record["url"].endswith(record["version"]):
            raise ValueError(f"Code commit pin is invalid for {record['id']}")
        with path.open("rb") as handle:
            if file_digest(handle, "sha256").hexdigest() != record["sha256"]:
                raise ValueError(f"Digest mismatch for {record['id']}")
    elif record.get("status") == "available":
        path = archive.PUBLIC / record["pdfPath"]
        details, _ = archive.pdf_identity(path, record, require_stamp=True)
        if details != {key: record[key] for key in details}:
            raise ValueError(f"Digest or page count mismatch for {record['id']}")
    elif record.get("status") != "reference":
        raise ValueError(f"Unexpected source status for {record['id']}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verify", action="store_true", help="verify version and checksums without network")
    args = parser.parse_args()
    previous = {source["id"]: source for source in json.loads(MANIFEST.read_text(encoding="utf-8"))}
    if args.verify:
        records = list(previous.values())
        expected = {paper[0] for paper in PAPERS} | {repo[0] for repo in REPOSITORIES}
        if set(previous) != expected:
            raise ValueError(f"Manifest IDs differ from source register: {set(previous) ^ expected}")
    else:
        archive.OUTPUT.mkdir(parents=True, exist_ok=True)
        with ThreadPoolExecutor(max_workers=4) as pool:
            reports = [pool.submit(archive_report, paper, previous) for paper in PAPERS]
            code = [pool.submit(archive_code, repo, previous) for repo in REPOSITORIES]
            records = [job.result() for job in (*reports, *code)]
    for record in records:
        verify_record(record)
    if not args.verify:
        archive.write_json(MANIFEST, records)
    print(f"Verified {len(records)} DeepSeek and Qwen source records")


if __name__ == "__main__":
    main()
