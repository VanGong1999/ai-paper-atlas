"""Build page-complete local full-text indexes; interpretation and extraction stay distinct."""
from pathlib import Path
import hashlib
import json
import re
import sys
import pymupdf

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
DEST = PUBLIC / "article/pretraining/text-index"

def write(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

def main():
    sources = json.loads((ROOT / "src/data/pretraining/corpus.json").read_text())
    for group in ("china", "global", "deepseek-qwen"):
        sources += json.loads((ROOT / f"src/data/pretraining/focus/{group}.sources.json").read_text())
    manifest=[]
    for source in sources:
        if source.get("status") != "available" or not source.get("pdfPath"):
            continue
        target=DEST / f"{source['id']}.json"
        previous=json.loads(target.read_text()) if target.exists() else None
        if previous and previous.get("sourceHash")==source["sha256"] and len(previous.get("pages",[]))==source["pages"]:
            pages=previous["pages"]
        else:
            path=PUBLIC / source["pdfPath"]
            if hashlib.sha256(path.read_bytes()).hexdigest()!=source["sha256"]:
                raise ValueError(f"Changed original: {source['id']}")
            pages=[]
            with pymupdf.open(path) as doc:
                for i,page in enumerate(doc):
                    text=page.get_text(sort=True)
                    captions=[m.group(0).strip() for m in re.finditer(r"(?im)^(?:table|figure|algorithm|表|图)\s*[A-Z]?\.?\d+[.:\s][^\n]{0,180}",text)]
                    pages.append({"page":i+1,"text":text,"captions":captions})
            write(target,{"sourceId":source["id"],"sourceHash":source["sha256"],"pages":pages})
        manifest.append({"sourceId":source["id"],"title":source["title"],"version":source["version"],"pages":len(pages),"emptyPages":sum(not p["text"].strip() for p in pages),"captionCandidates":sum(len(p["captions"]) for p in pages),"path":target.relative_to(PUBLIC).as_posix(),"sourceHash":source["sha256"]})
    write(DEST / "manifest.json",manifest)
    print(f"Indexed {len(manifest)} originals, {sum(s['pages'] for s in manifest)} complete PDF pages. Captions are machine-detected candidates.")
    return 0

if __name__=="__main__":
    sys.exit(main())
