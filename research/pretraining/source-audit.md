# 预训练资料库来源核对

## 归档结果

- 截止日期为 2026-11-29。固定清单包含 73 项，分 9 类。本地 73 份 PDF 均通过离线核验，共 2,443 页、337,300,297 字节。
- 72 条 arXiv 记录根据官方摘要页的提交历史固定修订版，记录版本链接、作者、PDF 路径、页数和 SHA-256。GPT-2 使用 OpenAI 2019-02-14 公告所链接的正式报告。
- 67 份新下载文件位于 `public/article/pretraining/`，其余 6 份使用现有 Transformer 和 DeepSeek 原始路径。与各自的官方版本化 PDF 重新比对后，6 份文件的 SHA-256 和逐页文本全部一致。
- GPipe 的 arXiv v5 目录使用论文题名 *GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism*，而同版本 PDF 封面使用旧题名 *GPipe: Easy Scaling with Micro-Batch Pipeline Parallelism*。重试时明确校验该封面题名及 `1811.06965v5` 水印。归档后离线核验也检查这一对照。
- 73 份原文的首尾页均完成渲染。MuPDF 对 T5 的书签树、SentencePiece 的旧版内容流指令和 DeepSeek-V4 的字体度量输出诊断；三份文件均完成读取、逐页文本提取及校验和核验。
- 关键后期报告的归档版本包括 DeepSeek-V3 `2412.19437v2`（2025-02-18）、DeepSeek-V4 `2606.19348v1`（官方历史与 PDF 水印均为 2026-04-26）、Olmo 3 `2512.13961v2`（2026-04-14）、Qwen3-VL `2511.21631v2`（2025-11-27）、Qwen3-Omni `2509.17765v1`（2025-09-22）。

## 配方记录抽查

对照表包含 33 个明确变体（17 个文本、16 个多模态），418 个附原文定位的字段和 13 条带任务、阶段、协议的评测观测。引文页码按 PDF 的第一页起算。训练范围、数据规模和模型阶段以各报告的表注或对应正文为准。部分字段仍待提取。

| 变体 | PDF 固定版本与位置 | 核对依据 |
| --- | --- | --- |
| GPT-3 175B | `2005.14165v4` p.8，表 2.1 | 175.0B、96 层、3.2M token 批量及 0.6 × 10⁻⁴ 学习率都在 175B 同行；表注给出 300B 训练 token。 |
| Chinchilla 70B | `2203.15556v1` p.9 表 4、p.11 表 6 | 表 4 给出 80 层及 1.5M → 3M token 批量；完整评测表和对应正文均给出五样本 MMLU 67.6%，摘要显示 67.5%。 |
| Llama 3.1 405B Base | `2407.21783v3` p.14，§3.4.1–2 | 初始批量 4M token，初始训练序列 4,096；随后升至 8,192，长上下文阶段继续扩展至 128K。 |
| DeepSeek-V3 Base | `2412.19437v2` p.5 表 1、p.22 §4.1、p.25 表 3 | 正式运行 GPU 时按 2.664M、0.119M、0.005M 分列；“do not incorporate cross-sample attention masking” 适用于该版本的预训练。表 3 的四个基础模型共享五样本 MMLU 精确匹配协议。 |
| DeepSeek-V4 Pro / Flash | `2606.19348v1` pp.24–26，§4.1–4.2 | “employ sample-level attention masking” 适用于 V4 数据打包。两型号分别是 1.6T/49B 和 284B/13B，总训练 token 分别是 33T 和 32T。 |
| Qwen3-235B-A22B-Base | `2505.09388v1` p.3 表 2、p.4 §3.2、p.6 表 3 | 94 层，头数 64/4，专家数 128/8。4,096 和 32,768 对应训练阶段；表头 128K 为推理上下文。 |
| Olmo 3 Base 32B | `2512.13961v2` p.7 §2.3、p.11 图 4 | “truncated at 5.5T tokens” 区分实际训练与 5.93T 调度。中期两条 100B 分支再合并，长上下文阶段单独训练 100B token。 |
| ALIGN EfficientNet-L2 + BERT-Large | `2102.05918v2` pp.3–5，§3、§4、表 4 | 1.8B 图文对；“total effective batch size is 16384”。ImageNet 零样本 76.4% 使用论文说明的文本模板集成。 |
| SigLIP 2 So400m/14 224px | `2502.14786v1` p.3 §2.1、p.5 表 1 | “total of 40B examples” 为训练示例访问量。83.2% 对应 So/14 224px 行的 ImageNet-1k 验证集列。 |
| Flamingo 80B | `2204.14198v2` p.29，附录 B.1.1–2 | “frozen Chinchilla 70B language model” 外加约 10B 可学习参数，报告 1,536 个 TPUv4 芯片和 15 天训练。 |
| BLIP-2 ViT-g + FlanT5-XXL | `2301.12597v3` p.4，§3.4 | 250K 和 80K 步对应两阶段；ViT-g 第一阶段批量 1,680，FlanT5 第二阶段批量 1,520。 |
| Whisper Large V1 | `2212.04356v1` p.28，表 17–19 | V1 批量 256、1,048,576 次更新、峰值 1.75 × 10⁻⁴；表 18 单列 V2 参数。 |
| Chameleon 34B | `2405.09818v2` pp.7–8，表 1–2 | 4.4T 为语料量，约 2.1 epoch 共访问 9.2T token；34B 预训练对应 3,072 张并发 A100 和 4,282,407 GPU 时。 |
| Emu3-Gen | `2409.18869v1` p.6，§2.4 | “a context length of 5120 for text and image data”；视频加入后训练长度为 131,072。 |
| Janus-Pro-7B | `2501.17811v1` p.5 表 2 与 §3.1、p.7 表 4 | 训练表列出三阶段批量 256/512/128，正文记录第二阶段提前停止于 270K 步；GenEval 80% 的图像分辨率为 384×384。 |
| Qwen3-VL 235B-A22B | `2511.21631v2` p.4 表 1 | 67B、约 1T、约 1T、100B 为四阶段预算；序列长度按 8,192、8,192、32,768、262,144 变化。 |
| Gemma 3 27B | `2503.19786v1` p.3 §2.2 与表 2、p.7 §5.3 | 14T token，6,144 个 TPUv5p 芯片；先训练 32K 序列，末段缩放至 128K。 |

## 复核与恢复命令

在仓库根目录执行以下命令。原始 PDF 使用本地公开资源路径，抽取全文与审计日志位于 Git 忽略的 `output/pretraining-sources/`。

```sh
uv venv --python python3.12 output/pretraining-sources/.venv
uv pip install --python output/pretraining-sources/.venv/bin/python pymupdf==2.2
output/pretraining-sources/.venv/bin/python scripts/pretraining-sources.py --validate
node --test scripts/pretraining-sources.test.mjs
```

运行 `scripts/pretraining-sources.py` 恢复完整下载或补齐抽取输出。可用 `--only gpipe` 指定论文，用 `--refresh-metadata` 重新读取官方版本历史。下载受并发和启动间隔限制，经过 PDF 打开、页数、标题／必要水印与提取验证后才替换目标文件。每条结束后原子写入来源清单和审计记录。

审计工作目录包含 `archive-audit.json`（73 条版本日期和来源记录）、`reused-comparison.json`（六份官方文件对照）、`text/<id>.txt`（按 PDF 页分隔的正文）以及初次下载和重试日志。


## 离线恢复回归

下载器在无忽略缓存的新检出中先校验已固定的本地 PDF，可以离线恢复文本抽取。显式刷新元数据失败时，保留已通过身份、页数和 SHA-256 核验的旧版本；失败独立写入审计并以非零状态退出。校验和损坏的旧文件不会作为有效来源保留。

```sh
output/pretraining-sources/.venv/bin/python scripts/pretraining-source-refresh.test.py -v
```

三项回归测试覆盖无缓存离线复用、刷新失败保留、损坏旧文件拒绝；第一项同时检查可重建抽取文本。
