# GLM、MiniMax、Kimi 预训练档案核读

截至 2026 年 11 月 29 日。所有页码是从 1 开始的 PDF 文件页序。报告中的模型参数、生产训练 token、语料库存、训练配置和评测长度各自保留口径。六层解释中的教学算例是推导示意，实验事实单独挂原文定位。

## 固定版来源

| 团队 | 一手报告版本 | PDF 页数 | 主要核读范围 |
| --- | --- | ---: | --- |
| GLM | [GLM Blank Infilling 2103.10360v2](https://arxiv.org/abs/2103.10360v2) | 16 | §2.1–2.3、图 2、表 6 |
| GLM | [GLM-130B 2210.02414v2](https://arxiv.org/abs/2210.02414v2) | 56 | §2–4、图 3–4、附录 B 与 H |
| GLM | [ChatGLM 2406.12793v2](https://arxiv.org/abs/2406.12793v2) | 19 | pp.4–6，开放 9B、分词、清洗与长上下文对齐 |
| GLM | [GLM-4.5 2508.06471v1](https://arxiv.org/abs/2508.06471v1) | 26 | §2，表 1、图 3，SFT/RL 边界 |
| GLM | [GLM-5 2602.15763v2](https://arxiv.org/abs/2602.15763v2) | 40 | §2，Muon Split、DSA、长训、流水线与 SFT QAT |
| MiniMax | [MiniMax-01 2501.08313v1](https://arxiv.org/abs/2501.08313v1) | 68 | §2–6，Lightning、消融、长上下文、视觉训练 |
| MiniMax | [M1 2506.13585v1](https://arxiv.org/abs/2506.13585v1) | 22 | §2–4 和表 2，续训、CISPO、精度及输出课程 |
| MiniMax | [M2 Series 2605.26494v2](https://arxiv.org/abs/2605.26494v2) | 35 | §2–3、§6、§8、表 1–4，基础模型与多个后训练版本 |
| Kimi | [Moonlight 2502.16982v1](https://arxiv.org/abs/2502.16982v1) | 19 | §2–3，算法 1 与基础训练时序 |
| Kimi | [Kimi K2 2507.20534v2](https://arxiv.org/abs/2507.20534v2) | 32 | §2–4，QK-Clip、数据改写、H800 系统与 Base/Instruct |
| Kimi | [Kimi K2.5 2602.02276v2](https://arxiv.org/abs/2602.02276v2) | 31 | §4、表 3，视觉塔、联合、中训与 DEP |
| Kimi | [Kimi K3 2607.24653v2](https://arxiv.org/abs/2607.24653v2) | 47 | §2–5，KDA、AttnRes、量化、QB 和 MoonEP |

三组同源数据见 `china.sources.json`、`china.models.ts` 和 `china.dossiers.ts`。以上报告均有固定版 PDF、SHA-256、页数、本地链接及离线提取文本，提取件在 `output/pretraining-sources/text/`。使用本项目 PyMuPDF 环境从仓库根目录执行 `output/pretraining-sources/.venv/bin/python scripts/pretraining-focus-china.py` 可重建增补账本。GitHub 与 Hugging Face 官方附加资料使用固定提交地址及同字节快照，只为权重、许可、部署配置和公开示例提供证据。

| 参考件 | 固定提交 | 时间 |
| --- | --- | --- |
| Z.ai GLM-4.5 release README | `170f20b2c10659008fdbc909d478bc2a75bc3627` | 2026-02-01 |
| Z.ai GLM-5 HF README | `c183ef8c61faee82855eca1ed9bb3a9a7ce3b0b2` | 2026-08-11 |
| MiniMax Text-01 推理示例 | `57cf223b177e99636c7711a0f179e9fdc9c38e8a` | 2025-07-07 |
| MiniMax-M2 README | `e2592b4fd06313ee524dc18a2f1bb72d128a5db6` | 2026-10-26 |
| MiniMax-M2.5 HF README 和 config | `36f171c15db66576b4b40a4011eb77fe9ac770c2` | 2026-11-19 |
| Moonlight toy 分布式优化器 | `c2ad5b20c605086526a179d36901bfc41b52b44b` | 2025-08-03 |
| Kimi K2 README | `1b4022bbb7187cf4011a8bdf0b4cd10e2daa26c4` | 2025-10-31 |
| Kimi K3 HF README | `c7945ea0e737dcaddd22c68ddb7639b1407c081c` | 2026-11-24 |

## 原文定位、核算与边界

### GLM

- **原始目标**（2103.10360v2 pp.2–4，§2.1 和图 2）。原文标签 “Part A” 和 “Part B” 对应损坏文本与恢复段。按占位符归属和片段步数重构二维位置。不同代际不能仅凭名称推断都使用原始空白目标。
- **130B 数据和 FP16 稳定**（2210.02414v2 pp.4–6、p.24）。原文为 “Self-Supervised Blank Infilling (95% tokens)” 与 “Multi-Task Instruction Pre-Training (MIP, 5% tokens)”。实际进入计算的是 400B token。语料库存原文在 §2.2 使用 T/G 计量而未清楚标注单位，档案保留来源而不将库存当成实际训练 token。EGS 表达式的 stop-gradient 令前向不变而输入路径的梯度变为 α 倍。
- **130B 预算与利用率**（同报告 pp.4–5、p.56）。TP4×PP8=32 卡/模型分片组。若使用全部 768 卡和 60 天，资源容量为 768×60×24=1,105,920 accelerator-hours。原文 HFU 43.3%、MFU 32.5%，分别保留。附录 H 的 442.4 MWh × 0.5810 kg/kWh 约合 257.03 吨，与正文 257.01 吨只能做近似核算。
- **Chat-1M**（2406.12793v2 pp.4–6）。9B 基础训练为约 10T token、8,192 长度，实验发布为 1M 对话窗。表 1 的 9B 聚合评测未单列 1M 版。因此配方中的 base 数字标成底座，实验发布不誊写其通用 9B 成绩。
- **4.5 及 Air**（2508.06471v1 pp.3–5）。表 1 两列标记 QK-Norm 为 “Yes” 和 “No”，计参含 MTP、排除嵌入和输出。图 3 五段求和 15+7+0.5+0.5+0.1=23.1T，用于解释摘要的约 23T。图文未单列 Air 的实训 token、芯片卡时、产线精度；部署 README 不作回填依据。
- **5 的 DSA 与 MTP**（2602.15763v2 pp.5–10）。旗舰 1,000 步暖启，每步 14×202,752 有约 2.8385B 槽位上限，和其后约 20B 联合适配分开。Flash 例的 150B 联训属于另一实验。表 2 接受长度是在固定四个推测步且私有提示集上的 2.55 对 2.76。128K 长上下文、INT4 SFT QAT 和国产芯片推理部署都保留阶段标记。GLM-4.5/5 预训练章节未见 router z-loss 披露。

### MiniMax

- **Text-01 架构选择**（2501.08313v1 pp.4、7、11、13）。原文 7 层线性接 1 层 softmax，80 层。表 3 的 33.4K tokens/GPU/s 和 NIAH 95.7 来源于 1B 混合注意力实验。表 5 的 60B 训练显示 MMLU 改善，同时 WinoGrande 65.5→65.4；保留表格的小反向结果。
- **语料、长训**（同报告 pp.22–25）。表 6 128K、512K、1M 各为 300B、32B、26B。1M 训练与 4M 的 “vanilla Needle-In-A-Haystack” 外推同页记录。小模型统计功效 95% 置信及 80% power 只属于数据比较设计。
- **视觉预算分母**（同报告 p.1、pp.36–38）。视觉塔的 37B、1.2B 是图文样本对的处理次数。512B 是摘要统计的视觉语言 token，阶段 I 与 II 分别列 80B 和 420B。Text-01 的 456B 参数仅给语言主干，另有 303M 视觉组件和投影；没有假定 VL 整体参数等于基础语言模型。
- **M1 成绩与 RL**（2506.13585v1 pp.4、6–8、12–13）。7.5T 延续训练在 RL 之前。CISPO 的裁剪只针对重要性权重，原式对其使用 “stop-gradient”。图 2 为 Qwen2.5-32B-base 试验；512 张 H800、三周和 534,700 美元只属于完整 M1 RL。40K 与 80K 是输出上限的两个公开 checkpoint，1M 属输入长度口径。
- **M2 决策及 M2.5 证据**（2605.26494v2 pp.2–6、26、28–29）。原文 “full multi-head attention across all layers” 同段说明 48 Q/8 KV 的 GQA；不得解释成 Text-01 的 Lightning。M2 基础阶段是 29.2T，M2.5 有官方独立权重卡和固定配置。196,608 是发布 config 的位置上限，FP8 也是该部署配置。系列报告没有 M2.5 单独新开基础预训的 token、优化器或硬件预算。
- **FIFO 边界**（同报告 p.22，图 5）。示例窗口大小 4，最大乱序容忍 3，生成批 8，最大陈旧度示例 8+3−1=10。该参数不代表所有训练配置。

### Kimi

- **Muon RMS 与分片**（2502.16982v1 pp.3–5、7–8）。理想满秩矩阵正交因子的 RMS 为 `1/√max(m,n)`。校正乘 (0.2√max(m,n)) 后趋近 0.2，有限次近似以及秩不足会偏离。算法 1 的 “DP Gather” 在分片动量更新后收集矩阵所需局部数据。Moonlight 的 1.2T 中间评测与 5.7T 完训是两条记录。
- **QK-Clip 参数位置**（2507.20534v2 pp.3–4）。原文 “rescaling the query and key projection weights post-update”。峰值 400、阈值 100 时，内容 Q、K 的缩放分别 0.5；旋转 Q 为 0.25 而共享旋转 K 保持。0.5×0.5=0.25 两路径一致。当前 batch 峰值是估计信号，流程不对未来任意 batch 给硬上界。
- **K2 主训练口径**（同报告 pp.5–9）。表 1 最后一行是 SimpleQA **28.94**，只属于短期知识重复对照。报告 §2.5 明记主 15.5T 后另写 400B@4K 和 60B@32K 尾段，关系未明确到足以可靠写成 15.96T。FP8-E4M3 1×128 tile 存储证据对应部分激活，作者明确未在该预训配置把 FP8 用于计算。
- **K2.5 视觉与增量**（2602.02276v2 pp.7–10）。表 3 分列 1T、15T、500B→200B。图文联合从 “near-end Kimi K2 checkpoint” 开始。表和正文的约 15T 指代存在粒度差异，显示分项而不相加。DEP 的约 90% 比较针对团队自己的文本训练；不用于估计集群绝对 GPU 利用率。
- **K3 从零训练与预算**（2607.24653v2 pp.4–14、18–20）。表 1 的 2.78T/104.2B、69 KDA+24 MLA 和 8K→1M 长度课程有报告值。冷却的 256K/1M 与中段 8K/64K 区分。1% 是 warm-up 比例，非定量步数。MoonEP 用 E/R 冗余槽的数学界解释完美设备分配，不拿它解释每专家负载。量化配置从 SFT 开始；总生产 token、卡时、预训金额保持未披露。

## 结构验收

| 档案 | 六层工程条目 | 直接引证事实 | 披露字段 | 阶段 | 对照模型 |
| --- | ---: | ---: | ---: | ---: | ---: |
| GLM | 14 | 46 | 7 | 6 | 5 |
| MiniMax | 14 | 46 | 7 | 8 | 6 |
| Kimi | 14 | 44 | 7 | 8 | 5 |

每条工程释义包含约束、原理、机制、实现、教学算例与取舍。跨档案共 136 条直接引证事实、220 个配方字段、6 项独立评测，21 项来源，其中 12 项归档 PDF 与 9 项官方固定参考。基线未被改写。
