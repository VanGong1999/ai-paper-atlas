# 推理 Infra 学院来源审计

检索与归档日期为 2026-11-29。范围是 LLM 推理和服务基础设施，从注意力、缓存与硬件一直到线上调度、多租户和生产测量。选题以课程种子和直接相关机制为起点，辅以主题检索和参考文献一跳。

## 系统检索与完整一跳快照

[发现记录](discovery/discovery.json)逐条保存了检索命中和参考书目中的 **744 条**候选及其判定。数据包含题名或完整引用、名次或 HTML anchor、纳入或排除理由，以及关联条目的归档状态。原始响应和 SHA-256 见[捕获清单](discovery/capture.json)。经过身份核对的同一作品归并至一个来源 ID。

### 检索快照

2026-11-29 15:24:12–15:24:45 UTC，通过官方 arXiv API 为 12 个主题各执行一次固定查询。所有查询将初次提交范围定为 2017-01-01 至 2026-11-29，按相关性降序取首 10 条（`start=0`、`max_results=10`，两端日期均用 UTC）。每主题的原样表达式、抓取时间、排序和 `totalResults` 均保存在快照。12 个主题的返回数均为 10，全部达到截断界限。本次逐条处理范围是各主题名次 1–10，后续名次未抓取。

| 主题 | API 报告总数 | 快照条数 |
| --- | ---: | ---: |
| 架构与缓存 | 132 | 10 |
| 算子与硬件 | 36 | 10 |
| 量化 | 101 | 10 |
| 调度与批处理 | 48 | 10 |
| 投机解码 | 537 | 10 |
| 通信与并行 | 14 | 10 |
| MoE 部署 | 66 | 10 |
| 预填充解码解耦 | 67 | 10 |
| 缓存与路由 | 18 | 10 |
| 多租户与公平 | 34 | 10 |
| 多模态 | 19 | 10 |
| 生产评测 | 16 | 10 |

120 条命中中，98 条新增归档，10 条归并到既有归档，1 条与另一主题命中重复，11 条超出范围。排除理由包括以模型答题能力为指标的 benchmark、卫星链路、无线边缘随机几何、特定应用及非自回归扩散缓存。排除以逐条保存在记录中的理由为准。

### 种子完整参考书目

2026-11-29 15:24:48–15:25:14 UTC，保存 9 篇固定版本的 arXiv 官方 HTML 原始响应。脚本将每个 `ltx_bibitem` 作为一条记录，逐篇对原始条目标签数量与解析记录数。逐条核对 arXiv ID、精确题名、复刊别名和出版方入口。记录保留官方 HTML 的原文、链接和 anchor。一跳只沿这 9 篇种子的完整书目，新增候选的参考文献不继续扩展。

| 种子 | 固定版本 | 引用数 |
| --- | --- | ---: |
| PagedAttention | [2309.06180v1](https://arxiv.org/html/2309.06180v1) | 64 |
| Sarathi-Serve | [2403.02310v3](https://arxiv.org/html/2403.02310v3) | 77 |
| DeepSeek-V2 | [2405.04434v5](https://arxiv.org/html/2405.04434v5) | 62 |
| SGLang | [2312.07104v2](https://arxiv.org/html/2312.07104v2) | 62 |
| DistServe | [2401.09670v3](https://arxiv.org/html/2401.09670v3) | 60 |
| Mooncake | [2407.00079v5](https://arxiv.org/html/2407.00079v5) | 69 |
| FlashInfer | [2501.01005v2](https://arxiv.org/html/2501.01005v2) | 78 |
| DeepSeek-V3 | [2412.19437v2](https://arxiv.org/html/2412.19437v2) | 104 |
| EAGLE-3 | [2503.01840v3](https://arxiv.org/html/2503.01840v3) | 48 |

624 条引用中，69 条新增归档，118 条匹配已经收录的论文，106 条是代码、文档或其他非论文资料，330 条超出范围。SGLang 的第 50 条引用只给出 Vivien Tran-Thien 和题名 Fast, High-Fidelity LLM Decoding with Regex Constraints。未找到可定位的公开论文或作者原文链接，保留为 1 条待核。

检索和一跳共新增 167 份公开论文。新增 arXiv 项依官方 Atom 保存的版本及更新时间核验至截止日，PetS 依 USENIX 论文版本；此前 80 份论文保留。全量为 **247 份 PDF、4,576 页、8 项官方参考、0 个归档失败**。

通过已保存的原始响应重建或校验逐条记录，均可离线运行。完整归档校验使用已有 PyMuPDF 环境。

```sh
python3 scripts/inference-discovery.py
python3 scripts/inference-discovery.py --validate
output/pretraining-sources/.venv/bin/python scripts/inference-sources.py --validate
```

`--fetch` 可联网补抓缺少的原始响应。联网重跑的排名可能随 arXiv 索引变动而改变，复现应使用随附快照。`--catalog` 以当前 TSV 中的初始 88 项及有界发现快照重建候选清单，再由归档脚本下载并核验。核心种子原有来源 ID 与引用路径保留。

## 初始选题过程

2026-11-29 15:03–15:12 UTC 通过联网搜索执行了下面七批选题查询和追加核对。查询字符串可原样重跑。候选从返回的 arXiv、作者实验室、会议出版方与项目官方页面取身份和版本。此节保留初始选题抽样记录，上方的官方快照是逐条可复现的完整审计范围。

| 批次 | 原样查询 |
| --- | --- |
| A · 架构与缓存 | `arxiv attention is all you need GQA MQA DeepSeek V2 MLA transformer KV cache architecture inference` |
| A · 算子 | `arxiv FlashAttention FlashInfer FlashDecoding FlashMLA FlashAttention 4 2025 2026 inference kernel` |
| A · 量化 | `arxiv LLM inference quantization SmoothQuant GPTQ AWQ KIVI KVQuant SlimAttention 2025 KV cache quantization` |
| A · 调度 | `arxiv LLM serving continuous batching Orca Sarathi Serve FastServe AlpaServe 2025 scheduling` |
| B · 投机 | `arxiv speculative decoding Leviathan SpecInfer Medusa EAGLE 3 2025 2026 speculative serving` |
| B · 通信 | `arxiv inference tensor parallel communication overlap Flux T3 FlashMoE MegaBlocks DeepEP 2025 MoE serving` |
| B · MoE | `arxiv DeepSeek V3 inference deployment MoE serving expert parallelism 2025 2026 Lina MoE` |
| B · 解耦 | `arxiv DistServe Splitwise Mooncake Dynamo 2025 2026 prefill decode disaggregation LLM serving` |
| C · 缓存与路由 | `arxiv Preble radix attention SGLang cache aware routing LLM serving 2025 2026 Dynamo` |
| C · 多租户 | `arxiv S-LoRA Punica dLoRA multi tenant adapter LLM serving 2024 2025` |
| C · 多模态 | `arxiv multimodal LLM inference serving ModServe Qwen3-VL Qwen2.5 Omni 2025 2026` |
| C · 生产评测 | `arxiv MLPerf inference LLM production workload benchmarking BurstGPT LLM serving benchmark 2025 2026` |
| D · 标题与出版方 | `site:usenix.org OSDI 2024 dLoRA dynamically orchestrating requests adapters Wu official source` |
| D · 标题与出版方 | `author Roofline an insightful visual performance model multicore architectures Williams Waterman Patterson paper eecs Berkeley original` |
| D · 标题与出版方 | `FlashAttention-4 Algorithm Kernel Pipelining arxiv 2603 2026 ModServe scalable multimodal arxiv` |
| D · 标题与出版方 | `arxiv FLUX kernel fusion communication overlap 2406.06858 QUIK quantization 2310.09259 TokenSelect 2411.02886` |
| E · 复核 | `"ModServe" site:arxiv.org paper multimodal serving` |
| E · 复核 | `"DuetServe" site:icml.cc OR site:arxiv.org Harmonizing Prefill Decode` |
| E · 复核 | `"Fast Inference of Mixture-of-Experts Language Models with Fused Kernels" OR "QUIK" site:arxiv.org` |
| E · 复核 | `"TokenSelect" "PyramidKV" site:arxiv.org` |
| F · 补充 | `Lina MoE serving inference all-to-all site:arxiv.org` |
| F · 补充 | `Tutel adaptive mixture experts MoE training inference site:arxiv.org` |
| F · 补充 | `FasterMoE efficient gigantic mixture experts training inference site:arxiv.org` |
| F · 补充 | `Comet computation communication overlap MoE inference site:arxiv.org` |
| G · 补充 | `DeepEP DeepSeek low latency expert parallel communication library site:github.com/deepseek-ai` |
| G · 补充 | `Reproducible LLM Inference Benchmarking A Sequential Isolation Protocol for Regression Testing site:arxiv.org` |
| G · 补充 | `"MLPerf Inference Benchmark" MLCommons arxiv 1911.02549` |
| G · 补充 | `"DFlash" speculative decoding block diffusion site:arxiv.org` |

### 准入与去重

完整入库清单及通过状态分别见 [候选清单](../../scripts/inference-source-list.tsv) 和 [来源元数据](../../src/data/inference/corpus.json)。具备公开可下载原文、可核验版本身份并直接解释课内机制或推理工作负载的论文进入 PDF 档案。项目官方资料单独以固定版本引用。

| 实际查看的候选 | 处理与依据 |
| --- | --- |
| KIVI、KVQuant、Sarathi-Serve、Throughput-Optimal Scheduling | 纳入。分别对应 KV 量化及吞吐、时延与稳定性条件。[KIVI](https://arxiv.org/abs/2402.02750) · [KVQuant](https://arxiv.org/abs/2401.18079) · [Sarathi-Serve](https://arxiv.org/abs/2403.02310) · [Throughput-Optimal Scheduling](https://arxiv.org/abs/2504.07347) |
| FlashAttention-4、QUIK、TokenSelect、ModServe | 纳入。对应 Blackwell 算子、端到端低位推理、可选取的 KV 缓存与多模态分阶段调度。arXiv 标题用于纠正初始别名。[FlashAttention-4](https://arxiv.org/abs/2603.05451) · [QUIK](https://arxiv.org/abs/2310.09259) · [TokenSelect](https://arxiv.org/abs/2411.02886) · [ModServe](https://arxiv.org/abs/2502.00937) |
| OverlapAdvisor、Comet、Lina、Scaling Multi-Node MoE Inference | 纳入。覆盖专家并行通信重叠、专家调度与多节点负载观察。[OverlapAdvisor](https://arxiv.org/abs/2611.11857) · [Comet](https://arxiv.org/abs/2502.19811) · [Lina](https://arxiv.org/abs/2210.17223) · [Scaling Multi-Node MoE Inference](https://arxiv.org/abs/2604.23150) |
| Speculative Decoding: Performance or Illusion?、DFlash | 纳入。补充真实引擎负载下的投机测量与块扩散草稿。[生产投机评测](https://arxiv.org/abs/2601.11580) · [DFlash](https://arxiv.org/abs/2602.06036) |
| DuetServe、Calibrate, Then Route | 纳入。分别覆盖同一 GPU 上的阶段资源隔离和解耦服务请求路由。DuetServe 的会议论文结果合并到 arXiv 记录。[DuetServe arXiv](https://arxiv.org/abs/2511.04791) · [ICML 2026](https://icml.cc/Downloads/2026) · [Calibrate, Then Route](https://arxiv.org/abs/2609.16206) |
| Punica、dLoRA | 纳入。前者为多适配器批处理和核函数，后者为合并策略及副本调度。dLoRA 的 USENIX 视频和论文合并为论文版本。[Punica](https://arxiv.org/abs/2310.18547) · [dLoRA](https://www.usenix.org/conference/osdi24/presentation/wu-bingyang) |
| M*、HeteroServe | 纳入。覆盖多组件服务及视觉编码和语言解码的异构布局。M* 的作者项目入口与 arXiv 结果合并。[M* 项目](https://mstar.stanford.edu/) · [M* arXiv](https://arxiv.org/abs/2606.12688) · [HeteroServe](https://arxiv.org/abs/2603.12707) |
| MLPerf Inference Benchmark、Systemic Measurement Bias、Sequential Isolation Protocol | 纳入。覆盖基准场景、负载生成偏差和隔离回归测量。Microsoft Research 的论文页面与 arXiv 合并。[MLPerf 论文](https://arxiv.org/abs/1911.02549) · [测量偏差](https://arxiv.org/abs/2605.24217) · [隔离测量](https://arxiv.org/abs/2610.09778) |
| Roofline | 纳入 UC Berkeley EECS 作者技术报告 UCB/EECS-2008-134。ACM DOI 返回 403，已采用公开的作者报告版本。UC eScholarship 结果与同报告合并。[Berkeley EECS](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-134.html) · [UC eScholarship](https://escholarship.org/uc/item/5tz795vq) |
| FlashMLA、DeepEP | 排除本轮论文归档。命中项为官方代码和实现说明，相关课程原文由 DeepSeek-V2/V3、FlashInfer 及通信论文覆盖。[FlashMLA](https://github.com/deepseek-ai/FlashMLA) · [DeepEP](https://github.com/deepseek-ai/DeepEP) |
| TransMLA、DFlare | 暂缓。本轮覆盖 MLA 的模型报告和块扩散投机基线，迁移训练及草稿容量扩展留给后续选读。[TransMLA](https://proceedings.neurips.cc/paper_files/paper/2025/file/75d13a472f570755af2a4ae4ac3d6724-Paper-Conference.pdf) · [DFlare](https://arxiv.org/abs/2606.02091) |
| Nathan Laoué 的投机教程、Harvard PD 讲义、MLPerf 6.1 发布博客 | 排除论文归档。已选对应方法论文和基准原始论文。[投机教程](https://naatyu.github.io/atlas/execution/speculation/) · [Harvard 讲义](https://cs2680.seas.harvard.edu/slides/11_llm_serving_basics_3.pdf) · [MLCommons 发布说明](https://mlcommons.org/2026/09/chairs-mlperf-inference-v6-1/) |

去重以 arXiv 基础 ID 为主，同一作品被种子、搜索结果或其他论文反复指向时使用同一个课程 ID。不同载体的同一论文只留一份，例如 PagedAttention 的 SOSP 正式论文与 arXiv 2309.06180。Sarathi 2308.16369 与 Sarathi-Serve 2403.02310 有不同题名、实验与出版记录，分别讲解 chunked prefill 提议与对应在线调度。Roofline、Orca、dLoRA 使用各自的出版项。MegaBlocks 的课程关联是稀疏计算与专家布局，档案将它放在 MoE 系统背景。

## 初始种子的 PDF 页码核对

从下列已核验原文读取参考文献页，在 PDF 文本层按候选题名和项目名匹配，人工确认相邻作者、题名和会议或 arXiv ID。页码为归档 PDF 的 1 起始物理页码。同一候选可从多篇种子取得，重复命中保留在此表以说明来源。同一行中只继续解析该种子的直接参考条目。

| 种子与物理页 | 实际确认的条目与处理 |
| --- | --- |
| [PagedAttention v1](https://arxiv.org/abs/2309.06180v1)，14–15 | FlashAttention（14）、AlpaServe（15）、Orca（15）纳入现有对应 ID。NCCL（15）落到固定版官方文档。FasterTransformer（15）是项目入口，作为历史比较项排除归档。Megatron-LM（15）的对应条目主要研究训练，排除本轮 PDF。 |
| [Sarathi-Serve v3](https://arxiv.org/abs/2403.02310v3)，15–18 | Sarathi 与 GQA（15）、FlashAttention 1/2 与 PagedAttention（16）、Splitwise、FlexGen、FastServe（17）、Orca 与 DistServe（18）纳入对应 ID。这里的 PagedAttention 会议条目并入 `vllm`。 |
| [DeepSeek-V2 v5](https://arxiv.org/abs/2405.04434v5)，21–25 | GQA（21）、DeepSeekMoE 与 FlashAttention-2（22）、PagedAttention（24）、MQA 与 Attention Is All You Need（25）纳入。Switch Transformers（23）集中于大规模训练，排除本轮 PDF。 |
| [SGLang v2](https://arxiv.org/abs/2312.07104v2)，11–13 | FlashAttention 和 PagedAttention（11）、FlexGen（12）、Preble、Attention Is All You Need 与 Orca（13）纳入对应 ID。FlashInfer（13）的早期引用归并到正式论文 arXiv 2501.01005。 |
| [DistServe v3](https://arxiv.org/abs/2401.09670v3)，14–16 | Sarathi、GQA、FlashAttention（14）、PagedAttention、AlpaServe、Splitwise、FlexGen（15）、FastServe、Orca（16）纳入现有对应 ID。PagedAttention 会议和 arXiv 的两条引用合并。 |
| [Mooncake v5](https://arxiv.org/abs/2407.00079v5)，19–21 | Splitwise 与 DistServe（19）、Orca、PagedAttention 与 Sarathi-Serve（20）、FlexGen、FastServe 与 Preble（21）纳入现有对应 ID。TensorRT-LLM 项目命中（21）只保留固定版官方文档。 |
| [FlashInfer v2](https://arxiv.org/abs/2501.01005v2)，12–14 | Sarathi-Serve、GQA、Medusa 与 FlashAttention 1/2（12）、DeepSeek-V2 与 PagedAttention（13）、SpecInfer（14）纳入。PyTorch FlexAttention 项目文章（13）排除论文归档。 |
| [DeepSeek-V3 v2](https://arxiv.org/abs/2412.19437v2)，37–43 | DeepSeekMoE 与 DeepSeek-V2（37）、原始投机解码与 EAGLE（40）、Attention Is All You Need（43）纳入。Switch Transformers（38）及 Qwen1.5 模型发布博客（41）排除本轮 PDF。 |
| [EAGLE-3 v3](https://arxiv.org/abs/2503.01840v3)，9–10 | Medusa 和 speculative sampling（9）、PagedAttention、Leviathan 等人的原始投机解码、EAGLE 与 EAGLE-2（10）纳入对应 ID。两篇独立发表的投机解码方法各用自己的 ID。 |

复查原文参考文献页可运行下面命令。将文件名与页码换成表中的归档版本即可复查其他种子。

```sh
output/pretraining-sources/.venv/bin/python - <<'PY'
import pymupdf

with pymupdf.open("public/article/inference/2309.06180v1.pdf") as paper:
    for page in (14, 15):
        print(page, paper[page - 1].get_text())
PY
```

## 版本与归档

arXiv 论文使用 `Submission history` 中 2026-11-29（UTC 日期）及以前的最大版本号。逐篇比较官方 citation ID 和题名、PDF 签名、PDF 首页或内嵌题名和首页版本水印。SpecInfer v4 与 MemServe v3 的 arXiv 摘要页和 PDF 首页使用不同题名，按该固定版本配置经过人工核查的 PDF 题名，同时仍检查水印。所有 PDF 以 SHA-256 和物理页数登记，每页文本单独保留其原始页码。已有同版本文件通过题名、水印、逐字节哈希、页数的一致性验证后可复用。八项官方参考采用发布标签、版本文档或归档版本，2026-11-29 均返回 HTTP 200。

完整离线核验会重新计算 SHA-256 并逐页抽取文本，直接校对版本身份、每篇 JSON 与索引清单。初始归档为 80 份 PDF 和 1,646 个物理页，扩展后的全量结果见本文开头。PDF 取自 arXiv、USENIX 和 UC Berkeley 的公开下载端点。

## 新环境复核

归档脚本只需 Python 标准库和固定版本 PyMuPDF。全新检出可建立独立环境，不依赖预训练专题的已有环境：

```sh
uv venv --python python3.12 output/inference-sources/.venv
uv pip install --python output/inference-sources/.venv/bin/python pymupdf==2.2
output/inference-sources/.venv/bin/python scripts/inference-sources.test.py
output/inference-sources/.venv/bin/python scripts/inference-sources.py --validate
output/inference-sources/.venv/bin/python scripts/inference-evidence.test.py --pdf
python3 scripts/inference-discovery.py --validate
```

首版实际复核复用了项目既有的 `output/pretraining-sources/.venv`，其 PyMuPDF 也是 2.2。普通刷新采用不可变内容分代；硬中断发生在两份元数据清单发布之间时，可用 `--repair-manifest` 从已经提交的 corpus 离线重建搜索清单，再运行 `--validate`。
