#!/usr/bin/env python3
"""Package CPU and GPU inference teaching files into a reproducible ZIP."""

from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "examples" / "inference"
TARGET = ROOT / "public" / "experiments" / "inference.zip"
COMPARISON_TARGET = TARGET.with_name("inference-comparison.json")
ALLOWED_SUFFIXES = {".csv", ".json", ".lock", ".md", ".py", ".sh", ".toml", ".txt", ".yaml", ".yml"}
EXCLUDED_DIRS = {"__pycache__", "dist", "node_modules", "output", "venv"}


def main():
    files = []
    for path in sorted(SOURCE.rglob("*")):
        relative = path.relative_to(SOURCE)
        if any(part.startswith(".") or part in EXCLUDED_DIRS for part in relative.parts):
            continue
        if path.is_file() and not path.is_symlink() and path.suffix in ALLOWED_SUFFIXES:
            files.append((path, relative))
    present = {relative.as_posix() for _, relative in files}
    required = {"README.md", "attention.py", "scheduler.py", "run_experiments.py",
                "requirements.txt", "test_experiments.py", "results.json",
                "gpu/README.md", "gpu/benchmark.py", "gpu/launch_pd.py", "gpu/pd_proxy.py",
                "gpu/requirements-vllm.lock", "gpu/requirements-sglang.lock"}
    if missing := required - present:
        raise SystemExit("Missing inference files: " + ", ".join(sorted(missing)))
    comparison = (SOURCE / "results.json").read_bytes()

    TARGET.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(dir=TARGET.parent, suffix=".zip", delete=False) as temporary:
        staged = Path(temporary.name)
    try:
        with ZipFile(staged, "w") as archive:
            for path, relative in files:
                info = ZipInfo("inference/" + relative.as_posix())
                info.create_system = 3
                info.external_attr = (0o100000 | (path.stat().st_mode & 0o777)) << 16
                data = comparison if relative.as_posix() == "results.json" else path.read_bytes()
                archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)
        staged.chmod(0o644)
        staged.replace(TARGET)
    finally:
        staged.unlink(missing_ok=True)

    with NamedTemporaryFile(dir=TARGET.parent, suffix=".json", delete=False) as temporary:
        comparison_staged = Path(temporary.name)
        temporary.write(comparison)
    try:
        comparison_staged.chmod(0o644)
        comparison_staged.replace(COMPARISON_TARGET)
    finally:
        comparison_staged.unlink(missing_ok=True)

    print(f"{TARGET.relative_to(ROOT)}: {len(files)} files, {TARGET.stat().st_size} bytes")


if __name__ == "__main__":
    main()
