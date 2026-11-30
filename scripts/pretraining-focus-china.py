#!/usr/bin/env python3
"""Archive primary GLM, MiniMax and Kimi reports and pinned first-party files."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
from importlib.util import module_from_spec, spec_from_file_location
import json
from pathlib import Path

spec = spec_from_file_location("pretraining_sources", Path(__file__).with_name("pretraining-sources.py"))
archive = module_from_spec(spec)
spec.loader.exec_module(archive)

SUPPLEMENT = archive.ROOT / "src/data/pretraining/focus/china.sources.json"

PAPERS = [
    ("glm-infilling", "GLM", "2103.10360", "GLM: General Language Model Pretraining"),
    ("glm-130b-paper", "GLM", "2210.02414", "GLM-130B: An Open Bilingual"),
    ("chatglm-paper", "GLM", "2406.12793", "ChatGLM: A Family"),
    ("glm-45-paper", "GLM", "2508.06471", "GLM-4.5: Agentic, Reasoning, and Coding"),
    ("glm-5-paper", "GLM", "2602.15763", "GLM-5: from Vibe Coding"),
    ("minimax-01-paper", "MiniMax", "2501.08313", "MiniMax-01: Scaling Foundation Models"),
    ("minimax-m1-paper", "MiniMax", "2506.13585", "MiniMax-M1: Scaling Test-Time Compute"),
    ("minimax-m2-paper", "MiniMax", "2605.26494", "The MiniMax-M2 Series: Mini Activations"),
    ("moonlight-muon", "Kimi", "2502.16982", "Muon is Scalable for LLM Training"),
    ("kimi-k2-paper", "Kimi", "2507.20534", "Kimi K2: Open Agentic Intelligence"),
    ("kimi-k25-paper", "Kimi", "2602.02276", "Kimi K2.5: Visual Agentic Intelligence"),
    ("kimi-k3-paper", "Kimi", "2607.24653", "Kimi K3: Open Frontier Intelligence"),
]

# These URLs identify files at immutable Git commits rather than mutable branches.
REFERENCES = [
    ("glm-45-release", "GLM", "Z.ai GLM-4.5 release and inference examples", "model-card",
     "zai-org/GLM-4.5", "170f20b2c10659008fdbc909d478bc2a75bc3627", "README.md"),
    ("minimax-01-inference", "MiniMax", "MiniMax-Text-01 official inference example", "official-code",
     "MiniMax-AI/MiniMax-01", "57cf223b177e99636c7711a0f179e9fdc9c38e8a", "inference/minimax-text-01.py"),
    ("minimax-m2-release", "MiniMax", "MiniMax-M2 official release and usage", "model-card",
     "MiniMax-AI/MiniMax-M2", "e2592b4fd06313ee524dc18a2f1bb72d128a5db6", "README.md"),
    ("moonlight-toy-train", "Kimi", "Moonlight official distributed Muon training toy", "official-code",
     "MoonshotAI/Moonlight", "c2ad5b20c605086526a179d36901bfc41b52b44b", "examples/toy_train.py"),
    ("kimi-k2-release", "Kimi", "Moonshot Kimi K2 official model release", "model-card",
     "MoonshotAI/Kimi-K2", "1b4022bbb7187cf4011a8bdf0b4cd10e2daa26c4", "README.md"),
    ("minimax-m25-card", "MiniMax", "MiniMax-M2.5 first-party model card", "model-card",
     "hf:MiniMaxAI/MiniMax-M2.5", "36f171c15db66576b4b40a4011eb77fe9ac770c2", "README.md"),
    ("minimax-m25-config", "MiniMax", "MiniMax-M2.5 published inference configuration", "official-code",
     "hf:MiniMaxAI/MiniMax-M2.5", "36f171c15db66576b4b40a4011eb77fe9ac770c2", "config.json"),
    ("glm-5-card", "GLM", "Z.ai GLM-5 first-party model card", "model-card",
     "hf:zai-org/GLM-5", "c183ef8c61faee82855eca1ed9bb3a9a7ce3b0b2", "README.md"),
    ("kimi-k3-card", "Kimi", "Moonshot Kimi K3 first-party model card", "model-card",
     "hf:moonshotai/Kimi-K3", "c7945ea0e737dcaddd22c68ddb7639b1407c081c", "README.md"),
]


def paper_record(entry, previous):
    source_id, category, arxiv_id, title = entry
    source = dict(id=source_id, category=category, arxivId=arxiv_id, title=title,
                  url=f"https://arxiv.org/abs/{arxiv_id}", kind="paper")
    records, metadata = archive.pinned_metadata(source)
    record, _ = archive.archive_source(records, metadata, previous.get(source_id, {}))
    print(f"{source_id}: {record['version']}, {record['pages']} pages, {metadata['versionDate']}", flush=True)
    return record


def reference_record(entry, previous):
    source_id, category, title, kind, repository, revision, filename = entry
    if repository.startswith("hf:"):
        repository = repository.removeprefix("hf:")
        url = f"https://huggingface.co/{repository}/blob/{revision}/{filename}"
        raw = f"https://huggingface.co/{repository}/raw/{revision}/{filename}"
    else:
        url = f"https://github.com/{repository}/blob/{revision}/{filename}"
        raw = f"https://raw.githubusercontent.com/{repository}/{revision}/{filename}"
    archived = archive.ARCHIVE / f"{source_id}.txt"
    original = previous.get(source_id, {})
    if archived.is_file() and original.get("sha256") == sha256(archived.read_bytes()).hexdigest():
        contents = archived.read_bytes()
    else:
        with archive.request(raw) as response:
            contents = response.read(1024 * 1024 + 1)
        if not contents.strip() or len(contents) > 1024 * 1024:
            raise ValueError(f"Empty or oversized reference {url}")
        archive.atomic_write(archived, contents.decode("utf-8"))
    return dict(id=source_id, category=category, title=title, kind=kind, url=url, version=revision,
                status="reference", textPath=archived.relative_to(archive.PUBLIC).as_posix(),
                sha256=sha256(contents).hexdigest(),
                downloadedAt=original.get("downloadedAt") or datetime.now(timezone.utc).isoformat())


def main():
    previous = {source["id"]: source for source in json.loads(SUPPLEMENT.read_text())}
    archive.OUTPUT.mkdir(parents=True, exist_ok=True)
    archive.ARCHIVE.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=5) as executor:
        jobs = [executor.submit(paper_record, entry, previous) for entry in PAPERS]
        jobs.extend(executor.submit(reference_record, entry, previous) for entry in REFERENCES)
        records = []
        errors = []
        for job in jobs:
            try:
                records.append(job.result())
            except (OSError, RuntimeError, ValueError) as error:
                errors.append(str(error))
    if errors:
        raise SystemExit("\n".join(errors))
    archive.write_json(SUPPLEMENT, records)


if __name__ == "__main__":
    main()
