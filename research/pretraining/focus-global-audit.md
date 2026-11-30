# 字节 Seed、OpenAI 与 Google 训练资料审计

截面为 2026-11-29。新增 24 项一手资料，分别为 19 篇版本固定的 arXiv 报告、1 份字节官网 PDF 和 4 份官方仓库或权重模型卡的固定快照。20 份 PDF 共 1,162 个物理页。复用基础库 GPT-2、GPT-3 与 Gemma 3。

## 固定来源

版本后的日期是 arXiv 修订日。Seed2.0 的日期对应官方首发资料系列。同一张 PDF 的页码均从封面算作第 1 页，印刷页可能偏移。清单记录 SHA-256、页数、来源 URL 和离线路径。

| ID | 官方版本 | 日期 | PDF 物理页 |
| --- | --- | --- | ---: |
| `seed15vl` | [2505.07062v1](https://arxiv.org/abs/2505.07062v1) | 2025-05-11 | 77 |
| `seed15thinking` | [2504.13914v3](https://arxiv.org/abs/2504.13914v3) | 2025-04-29 | 19 |
| `bagel` | [2505.14683v3](https://arxiv.org/abs/2505.14683v3) | 2025-07-27 | 37 |
| `veomni` | [2508.02317v3](https://arxiv.org/abs/2508.02317v3) | 2025-08-07 | 23 |
| `gpt4` | [2303.08774v6](https://arxiv.org/abs/2303.08774v6) | 2024-03-04 | 100 |
| `gpt4o` | [2410.21276v1](https://arxiv.org/abs/2410.21276v1) | 2024-10-25 | 33 |
| `gpt5` | [2601.03267v2](https://arxiv.org/abs/2601.03267v2) | 2026-05-01 | 63 |
| `gptoss` | [2508.10925v1](https://arxiv.org/abs/2508.10925v1) | 2025-08-08 | 35 |
| `instructgpt` | [2203.02155v1](https://arxiv.org/abs/2203.02155v1) | 2022-03-04 | 68 |
| `palm` | [2204.02311v5](https://arxiv.org/abs/2204.02311v5) | 2022-10-05 | 87 |
| `palm2` | [2305.10403v3](https://arxiv.org/abs/2305.10403v3) | 2023-09-13 | 93 |
| `gemini1` | [2312.11805v5](https://arxiv.org/abs/2312.11805v5) | 2025-05-09 | 90 |
| `gemini15` | [2403.05530v5](https://arxiv.org/abs/2403.05530v5) | 2024-12-16 | 154 |
| `gemini25` | [2507.06261v6](https://arxiv.org/abs/2507.06261v6) | 2025-12-19 | 73 |
| `gemma2` | [2408.00118v3](https://arxiv.org/abs/2408.00118v3) | 2024-10-02 | 21 |
| `switch` | [2101.03961v3](https://arxiv.org/abs/2101.03961v3) | 2022-06-16 | 40 |
| `gshard` | [2006.16668v1](https://arxiv.org/abs/2006.16668v1) | 2020-06-30 | 35 |
| `gspmd` | [2105.04663v2](https://arxiv.org/abs/2105.04663v2) | 2021-12-23 | 16 |
| `pathways` | [2203.12533v1](https://arxiv.org/abs/2203.12533v1) | 2022-03-23 | 20 |
| `seed2` | [2026-02-14](https://seed.bytedance.com/en/seed2) | 2026-02-14 | 78 |
| `bagel-code` | [a2fa77dd8cae](https://github.com/ByteDance-Seed/Bagel/blob/a2fa77dd8caeefc41e6607ae0ec17408d3f4ee9f/TRAIN.md) |  | 网页或代码 |
| `bagel-model-code` | [a2fa77dd8cae](https://github.com/ByteDance-Seed/Bagel/blob/a2fa77dd8caeefc41e6607ae0ec17408d3f4ee9f/modeling/bagel/bagel.py) |  | 网页或代码 |
| `seedoss-card` | [aab1180ff0c0](https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Base/blob/aab1180ff0c04932273ba590c10a9cfc8358248c/README.md) |  | 网页或代码 |
| `seedoss-instruct-card` | [1f44e2ee2b9d](https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Instruct/blob/1f44e2ee2b9d3b6a953c88afb2c84b4110635e73/README.md) |  | 网页或代码 |

Seed2.0 的 [官方产品页](https://seed.bytedance.com/en/seed2) 中的 Model Card 指向已存档的同一静态 PDF。 [官方首发公告](https://seed.bytedance.com/en/blog/seed-2-0-official-launch) 日期为 2026-02-14，PDF 封面脚注采用截至 2 月 16 日的榜单，因而这个日期不作为 PDF 的最后修改时间。GPT-5 的 [系统卡发布页](https://openai.com/index/gpt-5-system-card/) 指向 arXiv 2601.03267，2025 首发模型的存档选择最新可用报告 v2，正文从 PDF 第 5 页起，§2 在第 6 页。

## 字节 / Seed 核对

- Seed1.5-VL §2.1.1，第 6 页源文有 “a 2 × 2 average pooling operation”，表 1 核对 14 像素 patch、2D RoPE、27 层。第 7 页独立视觉预训包含 MIM、对比、omni-modal。第 8 页视频上限 “81,920 tokens per video”。此数与阶段 2 序列的 131,072 token 独立。
- 同一报告表 4 在第 13 页，确认 16B / 3T / 240B 是 VLM 三阶段曝光预算；32,768 / 32,768 / 131,072 是序列上限；全局 batch 8.4M / 71M / 71M token。Stage 2 恢复优化器并以 5.22e-6 恒定续训。ViT 和内部文本模型在此之前有单独训练。
- §4.1.2 第 16–17 页披露 SFT 冻结 ViT，约 50K 多模态样本再混纯文本和长推理，2 轮，batch 为长度 16 倍。§4.4 第 20 页另记录 PPO 的 context / max output 为 8192 / 16384，4,096 rollouts 每轮。§5 第 21–22 页确认 1.3M / 60K / 24K 分别用于预训练、RL 与奖励模型，报告脚注用 H800 归一化。
- Seed1.5-Thinking 摘要披露 “20B activated parameters and 200B total parameters”，§4.1 第 6 页的 40 万是 SFT **样本**数。§5 第 8 页的 FP8 是交互 rollout 配置；200B 整体规模仅记入 Thinking 变体。
- BAGEL §2.3，第 5 页将 “Clean VAE tokens” 和带噪目标分开；§2.4–2.5，第 6 页描述模态硬路由与消融。表 3 第 10 页 “CE : MSE” 的 0.25:1、PT/CT 的 2.5T/2.6T、最大单样本 16K/40K 与每秩打包 32–36K/40–45K 分别入账。公开训练指南的例子用 Qwen2.5-0.5B-Instruct 骨干及示例数据。固定代码快照提供 Bagel.forward 的两个监督位置索引，在正文中的观察明确归于发布代码。
- Seed-OSS 官方 Base 和 Instruct 模型卡列 36B、64 层、80 Q / 8 K / 8 V、约 155K 词表及 512K 原生上下文。12T 为系列预训练口径，未公布 Instruct 后训练曝光量和长样本比例。Base / Base-woSyn 都是发布检查点，两者以合成指令数据区别。Instruct MMLU 87.4 取此发布卡的知识评估；MMLU-Pro 是另一行。
- VeOmni Fig. 6(a)，第 9 页的 128 GPU、约 160K 来自基于 Qwen3-30B-A3B 的系统实验。横轴 192K 是实验网格边界。该项与 Seed1.5-VL 的 4-D 语言网格无继承假设。Seed2.0 Pro 权重参数、预训练数据、精度、硬件和优化器在当前 PDF 没有逐项披露。

## OpenAI 核对

- GPT-2 第 3–4 页核实 Reddit 至少 3 karma、约 4,500 万候选外链、正式 WebText 略超 800 万文档及 40 GB、字节 BPE 与 50,257 词表。
- GPT-3 第 8 页表 2.1 的八个规模统一训练 300B token；第 9 页表 2.2 的 “fraction of examples” 是抽样例占比。第 43 页核实 “we clip the global norm of the gradient at 1.0” 和跨文档无额外训练 mask；附录 D 第 46 页估计 175B 为 3.14e23 FLOPs。V100 硬件已证实，设备时和具体并行维度没有数字。
- InstructGPT §3.2，第 7 页的 13K / 33K / 31K 是 SFT/RM/PPO 的提示计数。第 8–9 页将 16 epochs 的 SFT 与后续 KL、PPO-ptx 分开。1.3B 的偏好评测不能替代规模消融。
- GPT-4 §2，第 2 页原文 “contains no further details about the architecture (including model size), hardware, training compute” 划定公开边界。第 2–3 页的终点损失拟合和 HumanEval 分桶提供可检验的方法证据，横轴是相对参考算力。
- GPT-4o §1–2，第 1 页记录 “trained end-to-end across text, vision, and audio” 及资料截至 2023 年 10 月的具体能力范围。232/320 ms 是系统卡音频响应口径。GPT-5 §1 第 5 页列实时 router、main、thinking 与并行测试时设定。§2 第 6 页仅给数据类别和推理强化学习。两份系统卡的未披露训练条目均有独立定位。
- gpt-oss 表 1 第 5 页确认 116.83B/20.91B、5.13B/3.61B，活跃参数含输出投影。§2.1 的 “4.25 bits per parameter” 是后训练专家权重含比例因子的平均位数。§2.3–2.4 第 6 页另给 201,088 词表、H100 训练资源与 Triton / FlashAttention。模型比较的 MMLU 取 Fig. 1 同一推理设置。

## Google / DeepMind 核对

- PaLM §3 表 2，第 7 页确认 780B 语料与占比，§4 同页记录单 pod 12 路模型并行、256 路全分片 DP。第 8 页两个 pod 交换梯度；第 9 页表 3 区分 MFU 46.2% 和含 remat 的 HFU 57.8%。第 10 页 “without factorization” 是 Adafactor 是否矩阵分解，另有 β₁=0.9，且训练可检查点位级重放。第 11 页约 20 次尖峰属于 540B 运行。
- PaLM 2 第 7 页 Fig. 4 画小模型 IsoFLOP 曲线；第 9 页披露多语资料并明确报告的 S、M、L 选择。L 的五次结果来自最后五个检查点的平均，不能把研究小模型的算力与 L 的配方相等同。
- GShard §2.2 的至多 top-2 与本地容量在第 6–7 页；Switch §2.2 的容量与负载辅助项在第 7 页，§2.4.1 第 10 页有选择性 FP32 的对照。GSPMD 第 3、7–8 页给布局、collective 与 resharding；Pathways 第 6 页给异步分发和运行时。
- Gemini 1.0 第 5 页脚注将 goodput 定义为 “time spent computing useful new steps over the elapsed time of the training job”。同页 85%→97% 是最大规模作业对较早世代的比较。第 10 页合成 key-value 检索约 98%，与训练长度 32,768 token 同节。
- Gemini 1.5 Pro 第 6、10 页：2M+ 为报告描述的服务能力，10M 是选定实验长度。第 7 页脚注 5 指大多数报告结果使用经指令调优的固定检查点。1M 文本 needle 召回约 99.7%，不能代替所有长上下文任务。
- Gemini 2.5 §2.3 第 4 页列 TPUv5p 上的 8,960 枚芯片/pod、局部失败时几十秒的重配与约 97% 暂时吞吐；约 0.25% 步为疑似 SDC 重放，其中 6% 确认为硬件。第 5 页的 93.4% 是 TPU 计算时间，含一部分回放；与晚期调试 4.5% 和旧报告 goodput 各自为独立统计。
- Gemma 2 表 1–3，第 2–3 页确认 PT 的模型与数据分片、2B/9B 蒸馏、27B 从头做预测。2.615B、9.242B 和 27.228B 从表 2 两列相加。Gemma 3 第 3 页表 3 的 KV 是 32,768 上下文的 8-bit 缓存，QAT 通常 5K 步属于量化适配。

## 重做核验

在项目目录使用原来 PyMuPDF 的虚拟环境。

```bash
output/pretraining-sources/.venv/bin/python scripts/pretraining-focus-global.py
output/pretraining-sources/.venv/bin/python scripts/pretraining-focus-validate.py
node --test scripts/pretraining-focus.test.mjs
```

下载器从提交历史选择截面以内最新修订，经标题和 arXiv 版本核验，保存页文本到 `output/pretraining-sources/text/`；新清单在整组通过时写入。离线脚本再独立检验 PDF 签名、固定版本号、物理页数、哈希与官方快照哈希。所有算例均为带单位的教学计算，方程结果和实测数字有独立口径。
