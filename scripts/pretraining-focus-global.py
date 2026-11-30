#!/usr/bin/env python3
"""Archive and verify the supplemental Seed, OpenAI, and Google sources."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import json
import tempfile

SPEC = spec_from_file_location("atlas_archive", Path(__file__).with_name("pretraining-sources.py"))
archive = module_from_spec(SPEC)
SPEC.loader.exec_module(archive)
MANIFEST = archive.ROOT / "src/data/pretraining/focus/global.sources.json"
OUTPUT = archive.OUTPUT
ARXIV = (
    ("seed15vl", "2505.07062", "Seed1.5-VL Technical Report"),
    ("seed15thinking", "2504.13914", "Seed1.5-Thinking: Advancing Superb Reasoning Models with Reinforcement Learning"),
    ("bagel", "2505.14683", "Emerging Properties in Unified Multimodal Pretraining"),
    ("veomni", "2508.02317", "VeOmni: Scaling Any Modality Model Training with Model-Centric Distributed Recipe Zoo"),
    ("gpt4", "2303.08774", "GPT-4 Technical Report"),
    ("gpt4o", "2410.21276", "GPT-4o System Card"),
    ("gpt5", "2601.03267", "OpenAI GPT-5 System Card"),
    ("gptoss", "2508.10925", "gpt-oss-120b & gpt-oss-20b Model Card"),
    ("instructgpt", "2203.02155", "Training language models to follow instructions with human feedback"),
    ("palm", "2204.02311", "PaLM: Scaling Language Modeling with Pathways"),
    ("palm2", "2305.10403", "PaLM 2 Technical Report"),
    ("gemini1", "2312.11805", "Gemini: A Family of Highly Capable Multimodal Models"),
    ("gemini15", "2403.05530", "Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context"),
    ("gemini25", "2507.06261", "Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities"),
    ("gemma2", "2408.00118", "Gemma 2: Improving Open Language Models at a Practical Size"),
    ("switch", "2101.03961", "Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity"),
    ("gshard", "2006.16668", "GShard: Scaling Giant Models with Conditional Computation and Automatic Sharding"),
    ("gspmd", "2105.04663", "GSPMD: General and Scalable Parallelization for ML Computation Graphs"),
    ("pathways", "2203.12533", "Pathways: Asynchronous Distributed Dataflow for ML"),
)
SEED_PAGE = "https://seed.bytedance.com/en/seed2"
SEED_PDF = "https://lf3-static.bytednsdoc.com/obj/eden-cn/lapzild-tss/ljhwZthlaukjlkulzlp/seed2/0214/Seed2.0%20Model%20Card.pdf"
PDFS = (
    ("seed2", "Seed2.0 Model Card", "2026-02-14", SEED_PAGE, SEED_PDF, "seed2-model-card-2026-02.pdf"),
)
BAGEL_REV = "a2fa77dd8caeefc41e6607ae0ec17408d3f4ee9f"
SEED_BASE_REV = "aab1180ff0c04932273ba590c10a9cfc8358248c"
SEED_INSTRUCT_REV = "1f44e2ee2b9d3b6a953c88afb2c84b4110635e73"
REFS = (
    ("bagel-code", "ByteDance BAGEL official training guide", "official-code", BAGEL_REV,
     "https://github.com/ByteDance-Seed/Bagel/blob/{rev}/TRAIN.md",
     "https://raw.githubusercontent.com/ByteDance-Seed/Bagel/{rev}/TRAIN.md",
     "Data prepration"),
    ("bagel-model-code", "ByteDance BAGEL official model forward implementation", "official-code", BAGEL_REV,
     "https://github.com/ByteDance-Seed/Bagel/blob/{rev}/modeling/bagel/bagel.py",
     "https://raw.githubusercontent.com/ByteDance-Seed/Bagel/{rev}/modeling/bagel/bagel.py",
     "class Bagel("),
    ("seedoss-card", "ByteDance Seed-OSS-36B Base official model card", "model-card", SEED_BASE_REV,
     "https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Base/blob/{rev}/README.md",
     "https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Base/raw/{rev}/README.md",
     "Model Summary"),
    ("seedoss-instruct-card", "ByteDance Seed-OSS-36B-Instruct official model card", "model-card", SEED_INSTRUCT_REV,
     "https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Instruct/blob/{rev}/README.md",
     "https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Instruct/raw/{rev}/README.md",
     "Thinking Budget"),
)


def stamped(previous):
    return previous.get("downloadedAt") or datetime.now(timezone.utc).isoformat()


def paper(entry, old):
    source_id, arxiv_id, title = entry
    source = dict(id=source_id, arxivId=arxiv_id, title=title, category="focus-global",
                  url=f"https://arxiv.org/abs/{arxiv_id}")
    pinned, metadata = archive.pinned_metadata(source)
    record, acquisition = archive.archive_source(pinned, metadata, old)
    record.update(versionDate=metadata["versionDate"], kind="model-card" if source_id in {"gpt4o", "gpt5", "gptoss"} else "paper")
    return record, acquisition


def model_card(entry, old):
    source_id, title, edition, url, pdf_url, filename = entry
    # The issuer announcement currently requires browser access. The audit
    # records how its Model Card link was checked against this fixed URL.
    record = dict(id=source_id, title=title, category="focus-global", kind="model-card",
                  url=url, pdfUrl=pdf_url, version=edition, versionDate=edition)
    target = archive.ARCHIVE / filename
    if target.is_file():
        details, extract = archive.pdf_identity(target, record, extract=True)
        acquisition = "verified existing archive"
    else:
        with tempfile.TemporaryDirectory(dir=OUTPUT) as temporary:
            part = Path(temporary) / "download.pdf"
            archive.download(pdf_url, part)
            details, extract = archive.pdf_identity(part, record, extract=True)
            part.replace(target)
        acquisition = "downloaded issuer PDF"
    if old.get("sha256") and details["sha256"] != old["sha256"]:
        raise ValueError(f"{source_id}: issuer changed the PDF bytes")
    archive.atomic_write(OUTPUT / "text" / f"{source_id}.txt", extract)
    record.update(details, status="available", pdfPath=target.relative_to(archive.PUBLIC).as_posix(),
                  downloadedAt=stamped(old))
    return record, {"method": acquisition, "bytes": target.stat().st_size}


def reference(entry, old):
    source_id, title, kind, revision, url, raw_url, marker = entry
    raw = archive.fetch_text(raw_url.format(rev=revision))
    if marker not in raw:
        raise ValueError(f"{source_id}: snapshot lacks the expected identity marker")
    digest = sha256(raw.encode()).hexdigest()
    if old.get("sha256") and digest != old["sha256"]:
        raise ValueError(f"{source_id}: pinned reference hash changed")
    path = archive.ARCHIVE / f"{source_id}.txt"
    archive.atomic_write(path, raw)
    return dict(id=source_id, title=title, category="focus-global", kind=kind,
                url=url.format(rev=revision), version=revision, textPath=path.relative_to(archive.PUBLIC).as_posix(),
                sha256=digest, status="reference", downloadedAt=stamped(old)), {
                    "method": "archived official revision", "bytes": len(raw.encode())}


def main():
    old = {row["id"]: row for row in json.loads(MANIFEST.read_text())} if MANIFEST.is_file() else {}
    OUTPUT.mkdir(parents=True, exist_ok=True)
    archive.ARCHIVE.mkdir(parents=True, exist_ok=True)
    tasks = [(fn, entry) for fn, entries in ((paper, ARXIV), (model_card, PDFS), (reference, REFS)) for entry in entries]
    records, acquisitions, errors = [], [], []
    with ThreadPoolExecutor(max_workers=5) as workers:
        jobs = [workers.submit(fn, entry, old.get(entry[0], {})) for fn, entry in tasks]
        for (_, entry), job in zip(tasks, jobs):
            try:
                record, acquisition = job.result()
            except Exception as error:
                errors.append(f"{entry[0]}: {error}")
                print(errors[-1], flush=True)
            else:
                records.append(record)
                acquisitions.append(dict(id=record["id"], version=record["version"], **acquisition))
                print(f"{entry[0]}: {record.get('pages', 'reference')} / {record['version']}", flush=True)
    archive.write_json(OUTPUT / "focus-global-acquisitions.json", acquisitions)
    # Preserve the previous complete manifest when any source failed to verify.
    if errors:
        raise SystemExit(f"{len(errors)} source(s) failed verification")
    archive.write_json(MANIFEST, records)


if __name__ == "__main__":
    main()
