#!/usr/bin/env python3
"""Capture and replay a bounded official arXiv search and full one-hop bibliography snapshot."""
from __future__ import annotations

import argparse
import csv
from datetime import datetime, timezone
from hashlib import sha256
import gzip
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
import time
import unicodedata
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = ROOT / "research/inference/discovery"
RAW = DIRECTORY / "raw"
CATALOG = ROOT / "scripts/inference-source-list.tsv"
CORPUS = ROOT / "src/data/inference/corpus.json"
LIMIT = 10
CUTOFF = "2026-11-29T23:59:59Z"
TOPICS = {
    "架构与缓存": 'ti:"multi-head latent attention" OR ti:"grouped-query attention" OR (ti:"KV cache compression" AND abs:inference)',
    "算子与硬件": 'ti:FlashAttention OR ti:FlashInfer OR (ti:"attention kernel" AND abs:inference)',
    "量化": '(ti:"KV cache" AND ti:quantization) OR (ti:"large language model" AND ti:"4-bit" AND abs:inference)',
    "调度与批处理": 'ti:"LLM serving" AND (ti:scheduling OR ti:batching OR ti:latency)',
    "投机解码": 'ti:"speculative decoding" AND (ti:inference OR ti:serving OR ti:speculative)',
    "通信与并行": '(ti:"tensor parallelism" OR ti:"communication overlap") AND (abs:inference AND (abs:LLM OR abs:transformer))',
    "MoE部署": '(ti:"MoE inference" OR ti:"expert parallelism" OR ti:"mixture-of-experts inference") AND (abs:LLM OR abs:language)',
    "预填充解码解耦": 'ti:disaggregated AND (ti:"LLM serving" OR ti:"prefill" OR ti:"KV cache")',
    "缓存与路由": '(ti:"prefix caching" OR ti:"cache-aware routing" OR ti:"prefix cache") AND (abs:serving OR abs:inference)',
    "多租户与公平": '(ti:"multi-tenant" AND (ti:LoRA OR ti:LLM)) OR (ti:LoRA AND ti:serving)',
    "多模态": '(ti:multimodal AND ti:serving) OR (ti:multimodal AND ti:inference AND ti:scheduling)',
    "生产评测": '(ti:benchmarking OR ti:benchmark) AND (ti:"LLM serving" OR ti:"LLM inference")',
}
SEEDS = {
    "vllm": "2309.06180v1",
    "sarathi-serve": "2403.02310v3",
    "deepseek-v2": "2405.04434v5",
    "sglang": "2312.07104v2",
    "distserve": "2401.09670v3",
    "mooncake": "2407.00079v5",
    "flashinfer": "2501.01005v2",
    "deepseek-v3": "2412.19437v2",
    "eagle3": "2503.01840v3",
}
ATOM = "{http://www.w3.org/2005/Atom}"
OPENSEARCH = "{http://a9.com/-/spec/opensearch/1.1/}"
ARXIV_ID = re.compile(r"\b(\d{4}\.\d{4,5})(?:v\d+)?\b")
CITATION_ID = re.compile(r"(?:arxiv(?:\.org/(?:abs|pdf)/|[:.]\s*)|\babs/)(\d{4}\.\d{4,5})", re.I)
NON_PAPER = re.compile(r"model card|user.?s guide|official docs|technical documentation|repository|blog post|\bgithub\b|whitepaper|e-print archive", re.I)
PAPER_SIGNAL = re.compile(r"arxiv|proceedings|conference|workshop|transactions|doi:|doi\.org|journal|symposium|technical report|advances in neural information|openreview\.net/forum", re.I)
DIRECT_SIGNAL = re.compile(
    r"(?:speculativ\w+|autoregressive|transformers?|llms?|generative|kv.cache).{0,45}(?:infer\w+|serv\w+|cache|decoding|routing|quantiz\w+)|"
    r"(?:infer\w+|serv\w+|decoding).{0,35}(?:transformers?|llms?|generative|kv.cache)|"
    r"communication.{0,20}overlap|moe.{0,20}deploy|flash.attention", re.I,
)
TOPIC_REASON = {
    "架构与缓存": "研究自回归注意力的缓存表示、工作集或可复用性。",
    "算子与硬件": "研究推理注意力内核、执行布局或内核性能测量。",
    "量化": "研究低位权重或 KV 载荷及其推理质量与成本。",
    "调度与批处理": "研究线上请求、迭代级批处理、队列或推理服务资源。",
    "投机解码": "研究草稿、目标验证、位置推进或投机推理性能。",
    "通信与并行": "研究多设备推理中的并行执行、通信路径或开销。",
    "MoE部署": "研究 MoE 推理中的专家路由、负载、搬运或部署。",
    "预填充解码解耦": "研究前后阶段分置、KV 交接、排队或执行重叠。",
    "缓存与路由": "研究推理缓存的跨请求复用、保留或负载路由。",
    "多租户与公平": "研究多适配器服务、租户隔离、容量、资源归因或共享。",
    "多模态": "研究多模态编解码阶段、调度布局或服务成本。",
    "生产评测": "研究推理性能基准、工作负载、复现条件或资源测量。",
}
KNOWN_ALIASES = {
    "FlashDecoding++: Faster Large Language Model Inference with Asynchronization": "flashdecodingpp",
    "SpecInfer: Accelerating Large Language Model Serving with Tree-based Speculative": "specinfer",
    "Accelerating Self-Attentions for LLM Serving with FlashInfer": "flashinfer",
    "H2{}_{2}o: Heavy-Hitter Oracle for Efficient Generative Inference": "h2o",
    "KIVI: Plug-and-Play 2bit KV Cache Quantization": "kivi",
    "8-bit Matrix Multiplication for Transformers at Scale": "llm-int8",
    "NVIDIA Collective Communication Library": "nccl-docs",
    "NVIDIA Collective Communications Library (NCCL)": "nccl-docs",
    "NVIDIA TensorRT-LLM": "trtllm-docs",
    "TensorRT-LLM: A TensorRT Toolbox": "trtllm-docs",
    "TensorRT-LLM": "trtllm-docs",
    "NVIDIA CUDA C++ Programming Guide": "cuda-docs",
    "vLLM: Easy, Fast, and Cheap LLM Serving": "vllm-docs",
}
NEXT_REQUEST = 0.0


def dump(path, data):
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(path)


def fetch(url):
    global NEXT_REQUEST
    for attempt in range(3):
        time.sleep(max(0, NEXT_REQUEST - time.monotonic()))
        NEXT_REQUEST = time.monotonic() + 3
        try:
            request = Request(url, headers={"User-Agent": "AI Paper Atlas inference discovery archive/1.0"})
            with urlopen(request, timeout=25) as response:
                return response.read(), datetime.now(timezone.utc).isoformat(timespec="seconds")
        except OSError as error:
            if attempt == 2:
                raise
            print(f"retry {url}: {error}", file=sys.stderr)
            NEXT_REQUEST = max(NEXT_REQUEST, time.monotonic() + 2 ** (attempt + 1))
    raise AssertionError("retry loop exhausted")


def capture():
    RAW.mkdir(parents=True, exist_ok=True)
    metadata = {"schemaVersion": 1, "cutoff": CUTOFF, "queries": [], "seeds": []}
    manifest = DIRECTORY / "capture.json"
    prior = json.loads(manifest.read_text()) if manifest.exists() else {"queries": [], "seeds": []}
    previous = {row["url"]: row for row in [*prior["queries"], *prior["seeds"]]}

    def save(group, path, url, **fields):
        record = previous.get(url)
        if record and path.exists() and record["rawPath"] == str(path.relative_to(ROOT)):
            record = {**record, **fields}
        else:
            body, fetched = fetch(url)
            path.write_bytes(gzip.compress(body, mtime=0) if path.suffix == ".gz" else body)
            record = {**fields, "url": url, "fetchedAt": fetched, "rawPath": str(path.relative_to(ROOT)),
                      "responseSha256": sha256(body).hexdigest()}
        print(group, record["fetchedAt"], url, flush=True)
        metadata[group].append(record)
        # Keep the manifest resumable after a failed request.
        pending = {**metadata, "queries": list(metadata["queries"]), "seeds": list(metadata["seeds"])}
        for key in ("queries", "seeds"):
            captured = {item["url"] for item in pending[key]}
            pending[key].extend(item for item in prior[key] if item["url"] not in captured)
        dump(manifest, pending)

    for order, (topic, query) in enumerate(TOPICS.items(), 1):
        expression = f"({query}) AND submittedDate:[201701010000 TO 202611292359]"
        args = {"search_query": expression, "start": 0, "max_results": LIMIT,
                "sortBy": "relevance", "sortOrder": "descending"}
        url = "https://export.arxiv.org/api/query?" + urlencode(args)
        save("queries", RAW / f"query-{order:02}.atom", url, topic=topic,
             query=expression, start=0, limit=LIMIT, sortBy="relevance", sortOrder="descending")
    for source_id, version in SEEDS.items():
        save("seeds", RAW / f"seed-{source_id}.html.gz", f"https://arxiv.org/html/{version}",
             sourceId=source_id, version=version)
    dump(manifest, metadata)

    decisions = json.loads((DIRECTORY / "decisions.json").read_text())
    identity = DIRECTORY / "reference-identities.json"
    identity_atom = RAW / "reference-identities.atom"
    args = {"id_list": ",".join(decisions["referenceAdds"]), "start": 0,
            "max_results": len(decisions["referenceAdds"])}
    url = "https://export.arxiv.org/api/query?" + urlencode(args)
    if not identity.exists() or not identity_atom.exists() or json.loads(identity.read_text())["url"] != url:
        body, fetched = fetch(url)
        identity_atom.write_bytes(body)
        dump(identity, {"url": url, "fetchedAt": fetched, "rawPath": str(identity_atom.relative_to(ROOT)),
                        "responseSha256": sha256(body).hexdigest()})


def response(row):
    path = ROOT / row["rawPath"]
    data = path.read_bytes()
    if path.suffix == ".gz":
        data = gzip.decompress(data)
    if sha256(data).hexdigest() != row["responseSha256"]:
        raise ValueError(f"raw response digest mismatch: {path}")
    return data


def compact(value):
    return " ".join(value.split())


def normalized(value):
    return "".join(char for char in unicodedata.normalize("NFKD", value).casefold() if char.isalnum())


def atom_entries(root):
    items = []
    for index, entry in enumerate(root.findall(ATOM + "entry"), 1):
        link = entry.findtext(ATOM + "id", "")
        match = ARXIV_ID.search(link)
        if not match:
            raise ValueError(f"invalid arXiv entry: {link}")
        items.append({
            "rank": index, "arxivId": match[1], "versionedId": link.split("/")[-1],
            "title": compact(entry.findtext(ATOM + "title", "")),
            "url": link.replace("http:", "https:"), "published": entry.findtext(ATOM + "published"),
            "updated": entry.findtext(ATOM + "updated"),
            "abstract": compact(entry.findtext(ATOM + "summary", "")),
            "authors": "; ".join(compact(a.findtext(ATOM + "name", "")) for a in entry.findall(ATOM + "author")),
        })
    return items


def atom_results(row):
    root = ET.fromstring(response(row))
    items = atom_entries(root)
    total = int(root.findtext(OPENSEARCH + "totalResults", "0"))
    start = int(root.findtext(OPENSEARCH + "startIndex", "-1"))
    per_page = int(root.findtext(OPENSEARCH + "itemsPerPage", "-1"))
    if start != row["start"] or per_page != row["limit"] or len(items) != min(row["limit"], total - start):
        raise ValueError(f"arXiv pagination did not return its declared boundary: {row['topic']}")
    return {**row, "totalResults": total, "returned": len(items),
            "truncated": total > start + len(items), "items": items}


class Bibliography(HTMLParser):
    """Read every LaTeXML bibliography item, retaining author/title blocks and links."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.items = []
        self.current = None
        self.block = None
        self.spans = 0

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        classes = attrs.get("class", "").split()
        if "ltx_bibitem" in classes:
            if self.current is not None:
                raise ValueError("LaTeXML nested bibliography entries")
            self.current = {"anchor": attrs.get("id"), "links": [], "text": [], "blocks": []}
        if self.current is not None:
            if tag == "a" and attrs.get("href"):
                self.current["links"].append(attrs["href"])
            if "ltx_bibblock" in classes:
                self.block = []
                self.spans = 0
            if tag == "span" and self.block is not None:
                self.spans += 1

    def handle_data(self, data):
        if self.current is not None:
            self.current["text"].append(data)
            if self.block is not None:
                self.block.append(data)

    def handle_endtag(self, tag):
        if self.current is None:
            return
        if tag == "span" and self.block is not None:
            self.spans -= 1
            if self.spans == 0:
                self.current["blocks"].append(compact("".join(self.block)))
                self.block = None
        if tag == "li":
            item = self.current
            item["position"] = len(self.items) + 1
            item["text"] = compact("".join(item["text"]))
            self.items.append(item)
            self.current = None
            self.block = None


def references(row):
    raw = response(row).decode("utf-8")
    parser = Bibliography()
    parser.feed(raw)
    expected = len(re.findall(r'<li\b[^>]*\bclass="[^"]*\bltx_bibitem\b', raw))
    if not expected or len(parser.items) != expected or parser.current is not None:
        raise ValueError(f"bibliography size mismatch for {row['sourceId']}: {len(parser.items)}/{expected}")
    return {**row, "referenceCount": expected, "references": parser.items}


def raw_sources():
    capture_data = json.loads((DIRECTORY / "capture.json").read_text())
    if ([row["topic"] for row in capture_data["queries"]] != list(TOPICS)
            or [(row["sourceId"], row["version"]) for row in capture_data["seeds"]] != list(SEEDS.items())):
        raise ValueError("snapshot capture is incomplete")
    queries = [atom_results(row) for row in capture_data["queries"]]
    seeds = [references(row) for row in capture_data["seeds"]]
    return capture_data, queries, seeds


def new_entry(item, topic):
    arxiv = item["arxivId"]
    version = item["versionedId"].removeprefix(arxiv)
    if (item["published"] > CUTOFF or item["updated"] > CUTOFF
            or not re.fullmatch(r"v[1-9]\d*", version)):
        raise ValueError(f"candidate has no captured pre-cutoff revision: {arxiv}")
    return dict(id="arxiv-" + arxiv, arxivId=arxiv, kind="paper", category=topic, title=item["title"],
                version=version, published=item["published"][:10], url=item["url"],
                pdfUrl="https://arxiv.org/pdf/" + item["versionedId"], authors=item["authors"])


def catalog_rows():
    with CATALOG.open(encoding="utf-8", newline="") as handle:
        rows = [{key: value for key, value in row.items() if value} for row in csv.DictReader(handle, delimiter="\t")]
    return rows


def apply_catalog(queries, decisions, identity_items):
    baseline = json.loads((DIRECTORY / "baseline.json").read_text())
    rows = [row for row in catalog_rows() if row["id"] in baseline]
    if [row["id"] for row in rows] != list(baseline):
        raise ValueError("the baseline archive changed after snapshot")
    seen = set(baseline.values()) | set(decisions["searchExclude"])
    for query in queries:
        for item in query["items"]:
            key = item["arxivId"]
            if key not in seen:
                rows.append(new_entry(item, query["topic"]))
                seen.add(key)
    for item in identity_items:
        key = item["arxivId"]
        if key not in seen:
            rows.append(new_entry(item, decisions["referenceAdds"][key]["category"]))
            seen.add(key)
    for source_id, descriptor in decisions["publisherAdds"].items():
        rows.append({key: value for key, value in descriptor.items() if key != "match"} | {"id": source_id, "kind": "paper"})
    fields = ["category", "id", "kind", "arxivId", "title", "version", "published", "url", "pdfUrl", "authors"]
    temporary = CATALOG.with_suffix(".tsv.tmp")
    with temporary.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields, delimiter="\t", lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    temporary.replace(CATALOG)


def resolve_identity(decisions):
    row = json.loads((DIRECTORY / "reference-identities.json").read_text())
    items = atom_entries(ET.fromstring(response(row)))
    expected = set(decisions["referenceAdds"])
    if len(items) != len(expected) or {item["arxivId"] for item in items} != expected:
        raise ValueError("reference identity capture differs from the recorded decisions")
    return row, items


def state(source):
    detail = {"sourceId": source["id"], "archiveStatus": source["status"]}
    if source.get("error"):
        detail["archiveError"] = source["error"]
    return detail


def search_dispositions(queries, decisions, archive, baseline):
    by_arxiv = {source["arxivId"]: source for source in archive.values() if source.get("arxivId")}
    seen = {}
    for query in queries:
        for item in query["items"]:
            key = item["arxivId"]
            source = by_arxiv.get(key)
            if key in decisions["searchExclude"]:
                item.update(decision="excluded", reason=decisions["searchExclude"][key])
            elif source is None:
                raise ValueError(f"candidate missing from archive results: {key}")
            elif source["id"] in baseline:
                item.update(decision="already-archived", reason="arXiv ID 已有课程档案，归并同一论文。",
                            **state(source))
            elif key in seen:
                item.update(decision="duplicate", reason="与另一主题命中同一 arXiv ID。",
                            duplicateOf=seen[key], **state(source))
            else:
                item.update(decision="added", reason=TOPIC_REASON[query["topic"]], **state(source))
            seen.setdefault(key, {"topic": query["topic"], "rank": item["rank"]})


def citation_reason(ref):
    text = ref["text"]
    external = [link for link in ref["links"] if link.startswith(("http:", "https:"))]
    parts = [block for block in ref["blocks"] if block]
    candidate = parts[1] if len(parts) > 1 and not parts[1].startswith(("http", "URL")) else (parts[0] if parts else "")
    if NON_PAPER.search(candidate) or (external and not PAPER_SIGNAL.search(text + " " + " ".join(external))):
        return {"decision": "non-paper", "reason": "列为项目、产品、数据入口、代码、官方文档或其他非论文资料。"}
    if not candidate or len(candidate) < 6:
        return {"decision": "unresolved", "reason": "源条目缺少可定位的独立题名或链接。"}
    if DIRECT_SIGNAL.search(candidate):
        return {"decision": "unresolved", "reason": "题名可能涉及推理系统，当前记录未能确认可归档的公开论文版本或本文范围内贡献。"}
    if re.search(r"train|learn|optim|pretrain|fine.tun|modeling", candidate, re.I):
        return {"decision": "excluded", "reason": "用途为训练方法、模型能力、任务学习或优化背景，未识别出直接推理设施贡献。"}
    if re.search(r"dataset|evaluat|benchmark|corpus|challenge|translation|reasoning|question answering", candidate, re.I):
        return {"decision": "excluded", "reason": "用途为数据集、任务基准或模型能力评测，指标对象不属于推理服务系统。"}
    return {"decision": "excluded", "reason": "引用涉及通用系统、模型、算法或应用背景，本轮未识别出直接推理设施贡献。"}


def reference_dispositions(seeds, decisions, archive, previously_archived):
    by_arxiv = {source["arxivId"]: source for source in archive.values() if source.get("arxivId")}
    aliases = {**KNOWN_ALIASES, **{item["match"]: "arxiv-" + arxiv for arxiv, item in decisions["referenceAdds"].items()},
               **{item["match"]: source_id for source_id, item in decisions["publisherAdds"].items()}}
    titles = {normalized(source["title"]): source["id"] for source in archive.values() if source["kind"] == "paper"}
    titles.update({normalized(alias): source_id for alias, source_id in aliases.items()})
    fingerprints = sorted(titles.items(), key=lambda item: -len(item[0]))
    expected = ({"arxiv-" + key for key in decisions["referenceAdds"]} | set(decisions["publisherAdds"])) - previously_archived
    used = set()
    for seed in seeds:
        for ref in seed["references"]:
            ref_key = f"{seed['sourceId']}:{ref['position']}"
            ids = set(CITATION_ID.findall(ref["text"] + " " + " ".join(ref["links"])))
            source = next((by_arxiv[item] for item in sorted(ids) if item in by_arxiv), None)
            if source is None:
                plain = normalized(ref["text"])
                source_id = next((value for term, value in fingerprints if term in plain), None)
                source = archive.get(source_id)
            if ref_key in decisions["referenceOverrides"]:
                decision = dict(decisions["referenceOverrides"][ref_key])
                if decision.get("sourceId"):
                    source = archive[decision["sourceId"]]
                else:
                    ref.update(decision)
                    continue
            if source is None:
                ref.update(citation_reason(ref))
            elif source["kind"] != "paper":
                ref.update(decision="non-paper", reason="归并至已有固定版本官方参考。", **state(source))
            elif source["id"] not in expected or source["id"] in used:
                ref.update(decision="already-archived", reason="已与课程、主题检索或较早的一跳条目合并。",
                           **state(source))
            else:
                ref.update(decision="added", reason=TOPIC_REASON[source["category"]], **state(source))
                used.add(source["id"])
    if expected - used:
        raise ValueError("one-hop additions missing their reference: " + ", ".join(sorted(expected - used)))


def build():
    capture_data, queries, seeds = raw_sources()
    decisions = json.loads((DIRECTORY / "decisions.json").read_text())
    identity, _ = resolve_identity(decisions)
    baseline = json.loads((DIRECTORY / "baseline.json").read_text())
    archive = {source["id"]: source for source in json.loads(CORPUS.read_text())}
    search_dispositions(queries, decisions, archive, baseline)
    search_sources = {item["sourceId"] for q in queries for item in q["items"] if item.get("sourceId")}
    reference_dispositions(seeds, decisions, archive, set(baseline) | search_sources)
    return {"schemaVersion": 1, "cutoff": capture_data["cutoff"], "queries": queries, "seeds": seeds,
            "referenceIdentityLookup": identity}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fetch", action="store_true", help="capture missing official responses")
    parser.add_argument("--catalog", action="store_true", help="rebuild source catalog from the baseline and recorded decisions")
    parser.add_argument("--validate", action="store_true", help="compare generated discovery record offline")
    args = parser.parse_args()
    if args.fetch:
        capture()
    if args.catalog:
        _, queries, _ = raw_sources()
        decisions = json.loads((DIRECTORY / "decisions.json").read_text())
        _, items = resolve_identity(decisions)
        apply_catalog(queries, decisions, items)
        return
    result = build()
    path = DIRECTORY / "discovery.json"
    if args.validate:
        if json.loads(path.read_text()) != result:
            raise ValueError("serialized discovery decisions are stale")
    else:
        dump(path, result)
    print("query_hits=", sum(row["returned"] for row in result["queries"]),
          "references=", sum(row["referenceCount"] for row in result["seeds"]))


if __name__ == "__main__":
    main()
