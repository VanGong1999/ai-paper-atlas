# GLM、MiniMax 与 Kimi 预训练原文复核

按仓库固定版本复核 12 篇论文与 9 个官方卡片或配置。对照 `before.json`，16 个模型的比较表补入 15 个空白字段并丰富 53 个已有字段。98 条可检索明细中，38 条为新增事实，42 条为已有信息的细化，15 条将档案中的事实转为结构化记录，3 条修正原有表述。部分新字段只适用于一个阶段，计算出的次数标记为推导。

## GLM

- GLM-130B 的原比较把前后向概括为 FP16。表 11 的 `attention_softmax_in_fp32=True` 和图 21 的 “Use FP32 in softmax of attention” 给出算子例外和恢复过程。表 11 同时给 Adam ε=1e-8、动态损失缩放初值 65,536、DP24、ZeRO-1、单卡微批 1 和按单层重算。§3 的 BF16 实验显存约多 15%，归因于该次实现将梯度累积转换为 FP32。附录 C.1 还记载多任务语料在约第 23K 步更换，可用于审查零样本评测污染。 [GLM-130B 固定报告，pp.5–6、32、48、54](https://arxiv.org/pdf/2210.02414v2)
- GLM-5 的主预训、中训和 DSA 学习率都在附录 A，预训 0→2e-4→4e-5、中训线性降至 1e-5、DSA 热身 5e-3→2e-4、稀疏适配恒定 1e-5。附录说 “including the Muon optimizer, cosine decay, and batch size warmup”，显式将其余超参回引 GLM-4.5。正式索引器热身的 1,000 步、每步 14 条、序列长 202,752 来自 §2.1.1，而表 6 的 batch 16 和 150B 属 GLM-4.7-Flash 试验。主模型 20B 适配的 128K 分项见表 3，SQuAD 79.7→86.0、HotpotQA 66.3→63.0。 [GLM-5 固定报告，pp.5–8、36](https://arxiv.org/pdf/2602.15763v2)
- GLM-5 表 10 将 MLA 的 QK/V 头维分别列为 192/256，并补足主干宽 6,144、DSA 索引器 32×128、词表 154,880。正文写 80 层，表 10 分列 3 稠密、75 MoE、1 MTP，报告未统一层数定义，比较栏保留两处。GLM-4.5 的主型号词表 151,552 同取表 10。 [GLM-5 固定报告，pp.4、36](https://arxiv.org/pdf/2602.15763v2)

仍缺 GLM-130B 的最终更新步数与累计繁忙卡时、GLM-4-9B-Chat-1M 独立生产配方、GLM-4.5 热身长度以及 Air 的独立训练设备和调度账本。GLM-5 主预训热身时长、独立提批曲线、精度矩阵、生产设备和总卡时仍无具体值。相关训练段落也没有单列 router z-loss 使用情况。 [ChatGLM 固定报告，pp.4–6](https://arxiv.org/pdf/2406.12793v2) [GLM-4.5 固定报告，pp.3–5](https://arxiv.org/pdf/2508.06471v1) [GLM-5 固定报告，pp.8–10、36](https://arxiv.org/pdf/2602.15763v2)

## MiniMax

- Text-01 初训的全局批量在累计 69B、790B、4.7T token 三次翻倍。原文将调整学习率归因于 “anomalous gradient norm values”，最后 1T 的衰减为指数。表 6 给三档长窗的数据混比、RoPE base 和 token 量。系统 §3.1 分列稠密与专家的设备网格，§3.2.2 的训练 LASP+ 每条内部样本按 256 token 补齐并交换 KV 前缀。 [MiniMax-01 固定报告，pp.15、18–19、24–25](https://arxiv.org/pdf/2501.08313v1)
- VL-01 独立 ViT 在两档分辨率使用 37B 和 1.2B 图文对，两组 caption 均截为 76 token。之后 80B token 更新 ViT 与 adapter，全参视觉指令用 420B 多模态 token 并按 20:1 混入 Text-01 后训数据。用户体验阶段另列 44.8B token，偏好阶段按 40K 对计。摘要的 512B 与这些小节按原口径留存，报告未给把所有阶段合并的统一覆盖定义。 [MiniMax-01 固定报告，pp.1、36–37](https://arxiv.org/pdf/2501.08313v1)
- M1 的额外 7.5T 续训由 2.5T 稳定段和 5T 衰减段组成。续训由 32K 经四阶段到 1M，同时调小 MoE 辅助损失、调大训练微批，报告未列这些值的绝对数。数学和代码约占独立冷启动 SFT 的 60%，40K/80K 是分支生成预算。 [MiniMax-M1 固定报告，表 1、§2.1–2.2](https://arxiv.org/pdf/2506.13585v1)
- M2 §3 披露 “19.9T tokens” 与 “9.3T tokens”，作为 29.2T 的恒定和衰减阶段；窗口 8K→32K→192K。表 1 的 MTP 和细粒度专家消融使用 17.8B 总参数、2B 激活与 500B token。表 2 的 MTOB e-k ChrF 在混合 SWA 下 44.8→27.2，表 3 后训 IFBench 23.1→27.2 的反向案例也保留。报告未给 M2 基座绝对 LR、优化器、批量和生产卡时。M2.5 `config.json` 提取的旋转维 64、头维 128、三 MTP 模块、FP8 量化例外属于开放权重形态。 [MiniMax-M2 固定报告，pp.3–7](https://arxiv.org/pdf/2605.26494v2)

## Kimi

- Moonlight 披露 5 次 Newton–Schulz、动量 0.95、三个迭代系数和矩阵形状缩放。生产末期 500B 的 cooldown 先抬升 100 步，再线性降至 0。表 8 的小规模 RMS 消融中，Muon 0.2/0.4 的验证损失为 3.325/3.314，相同报告列 AdamW 3.679。附录 C 还确认该基座无 MTP。 [Moonlight 固定报告，pp.2–5、7–8、14–16](https://arxiv.org/pdf/2502.16982v1)
- K2 附录 D 的 “Initial 70000 steps” 对应 12.7% 的头至少触发一次 QK-Clip。另一项小模型试验用 τ=30，生产用 τ=100。K2 的 15.5T÷67M 约为 23.1 万次更新，是用已披露预算和全局批量做的主曲线估算。原报告对尾部 400B 与额外 60B 单列，未明确怎样与主曲线合计。发布卡给 160K 词表，表 2 给 32.6B 激活参数。 [Kimi K2 固定报告，pp.6、9、30](https://arxiv.org/pdf/2507.20534v2) [Kimi K2 官方模型卡](https://huggingface.co/moonshotai/Kimi-K2-Base)
- K2.5 附录 C 明确写 “NVIDIA H800 GPU clusters” 和 “16-way Pipeline Parallelism”，也报告 EP16、ZeRO-1 和 FP8-E4M3 激活存储。视觉塔从 SigLIP 接入 Moonlight 用 caption CE，随后短训只更新 MLP 投影，再与 K2 联训。表 1 的三个视觉/文本比例与融入时机是固定两项模态预算的对照，早融 10:90 的 OCR 65.7，晚融 50:50 为 61.5。生产正文只说采用适度视觉比例，未公布同一口径的绝对混合权重和损失权重。 [K2.5 固定报告，pp.3、7–8、22–23](https://arxiv.org/pdf/2602.02276v2)
- K3 用图 6 对照 SigLIP 初始化和从头联合训练的视觉梯度。系统 §5.1.2 写 “exchanges both tensors with one all-gather”，即同一次交换 KDA 累积转移矩阵和零入态局部状态。KDA 用 g_min=−5 将 16-token tile 的倒数重标放进 BF16 动态范围，多数激活则按块 FP8 保存并卸载。MoonEP 给出静态 S×K 缓冲与最坏失衡的 S×K×R 比较，§5.2.2 另给梯度 GPU 双缓冲和 CPU 分片。专家 MXFP4/MXFP8 自 SFT 开始。 [Kimi K3 固定报告，pp.5–6、9、14、18–21](https://arxiv.org/pdf/2607.24653v2)

Moonlight 的生产 tokenizer、总卡数和总步数，K2 的总训练组数及精确总步数，K2.5 的全局批量和主预训 LR，以及 K3 的训练 token 总量、生产峰值 LR / 批量、设备和全量内存消融表继续保留为缺口。模型卡服务设备和官方 toy 的 batch 没有用来填生产账本。 [Moonlight 固定报告，§3.3 和附录 C](https://arxiv.org/pdf/2502.16982v1) [Kimi K2 固定报告，§2.4–2.5](https://arxiv.org/pdf/2507.20534v2) [K2.5 固定报告，§4.3 和附录 C](https://arxiv.org/pdf/2602.02276v2) [Kimi K3 固定报告，§3.2–3.4 和 §5.2](https://arxiv.org/pdf/2607.24653v2)
