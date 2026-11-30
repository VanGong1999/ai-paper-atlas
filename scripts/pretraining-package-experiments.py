"""Package the audited teaching experiments without environments or checkpoints."""
from pathlib import Path
import shutil
import zipfile

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "public" / "experiments"
DEST.mkdir(parents=True, exist_ok=True)
SOURCE = ROOT / "examples" / "pretraining"
allowed = {".py", ".txt", ".md", ".json", ".html"}
files = sorted(p for p in SOURCE.iterdir() if p.is_file() and p.suffix in allowed)
files.append(ROOT / "research" / "pretraining" / "experiment-report.md")
with zipfile.ZipFile(DEST / "pretraining.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for path in files:
        archive.write(path, path.relative_to(ROOT))
shutil.copyfile(SOURCE / "retrieval-example.html", DEST / "pretraining-retrieval.html")
shutil.copyfile(SOURCE / "results.json", DEST / "pretraining-results.json")
print(f"Packaged {len(files)} files; no weights, checkpoints or environment included.")
