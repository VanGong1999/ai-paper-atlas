# 字节 / Seed、OpenAI 与 Google 预训练补提取

比对 23 个比较字段与原有团队档案，并检查固定 PDF 的正文、训练表和附录。补充 117 条证据记录，其中 39 条全新、40 条扩展、36 条将现有档案结构化、2 条修正。比较表涉及 21 个版本，补 15 个空位并细化或修正 43 项。PDF 采用文件页，模型卡和代码快照使用章节或符号定位。

## OpenAI

- **GPT-3 训练日程。** 附录 B（PDF p.43）称 “training continues at 10% of the original learning rate”。175B 用 Adam（β₁/β₂ 0.9/0.95、ε 10⁻⁸）、全局裁剪 1.0、权重衰减 0.1。先用 375M token 预热，到 260B 余弦降至峰值的 10% 后保持；满批 3.2M token，从 32K 起爬升。优化器和爬坡多数已在档案，这次补进字段并区分 13B 的 2M 批量和峰值。
- **GPT-3 计算与数据。** 附录 D（p.46）声明 “we ignore the attention operation”。175B 和 13B 分别为 3.14×10²³ 与 2.31×10²² FLOPs。表 2.2 的 WebText2 19B、22% 样本权重、2.9 轮与 300B 总曝光分别记录；附录 A/B/C 进一步给出 Pareto α=9、10 个 MinHashLSH 哈希和 13-gram 的 200 字符窗口。GPT-3 §2.1 沿用 GPT-2 残差初始化，公式在 GPT-2 PDF p.4。
- **gpt-oss 与闭源模型。** gpt-oss §2.4（p.6）报告 120b 约 210 万 H100 时，20b 约少一个数量级；§2.1（p.5）说 “We post-trained the models with quantization of the MoE weights to MXFP4 format”。GPT-4 用相对算力外推代码验证损失和 23 道 HumanEval 题的平均 log pass rate。GPT-4o 图像退出请求对应指纹过滤，GPT-5 披露家族数据筛选。
- **仍缺。** GPT-3 未给各规模爬坡终点、确切更新步数、训练 dropout、精度和 GPU 时。gpt-oss 未给精确 token、调度和预训练前反向精度。GPT-4、GPT-4o 与 GPT-5 的系统卡未列底座训练量表和完整方法。

## Google

- **PaLM 540B。** §5（PDF p.10）给 512→1,024→2,048 条序列，在 50K 与 115K 步切换，“training is complete at step 255k”。前 10K 步学习率固定 0.01；Adafactor 使用参数 RMS 缩放且无矩阵分解。§4 和附录 B 分别给 TPU Pod 并行和重算。每层保留一个分片激活，反向重做 75% 非注意力及全部注意力前向 FLOPs。表 22 给 2.56×10²⁴ FLOPs、29,600 PFLOP/s·天；另列 6,144 TPUv4 × 1,200 小时及 3,072 TPUv4 × 336 小时，其中包括部分停机和重复步。
- **PaLM 检查点修正。** 原 540B 比较字段和团队档案统一写成 780B。§6.8（p.34）说 62B 测试检查点为 795B，“due to an oversight in checkpoint selection”；附录 B 表 22 沿用这一例外。8B 与 540B 的评估检查点仍为 780B。正文共同语料的一轮与评估检查点分别陈述。
- **PaLM 2 与 Gemini。** PaLM 2 附录 A.1（p.42）以四档算力的验证损失二次拟合，使用三点留一估计误差。各试验的余弦学习率在最后一个 token 衰完，架构和混料与发布版不同。Gemini 1.0 的 HellaSwag 网页摘录消融是额外微调 100 步再做 1-shot 测试；Gemini 1.5 报告的 HumanEval 实验用 1.0 Ultra 继续预训练，混入一轮测试集后从 74.4% 到 89.0%。1.5 的 37,994 帧视频、9.9M token 与 10M 文本采用合成检索协议。2.5 在 n-gram 流程上加入语义相似度与模型辅助排查。
- **Gemma 2/3。** Gemma 2（p.3）补逐 token 教师分布交叉熵，表 6（p.5）的 500B token 控制组为三项基准均值 60.3→67.7。表 1–3 给逐尺寸头配置及优化器状态分片。Gemma 3（p.3）按教师概率采 256 个 logits，其余置零再归一化；量化权重 “obtained by fine-tuning each model for a small number of steps, typically 5,000”。原始 BF16 权重和量化衍生阶段各有口径。p.7 将末段 32K→128K 的 RoPE 缩放因子 8，与相对 Gemma 2 的架构差异分开说明：全局基频 1M，局部 10K；报告没有把基频变更绑定在扩窗时点。
- **仍缺。** PaLM 无完整算术精度表，PaLM 2 正式发布模型无绝对训练预算及优化器，Gemini 1.5/2.5 无逐阶段训练窗口和混合比例，Gemma 2/3 无底座优化器参数、显式 KD 系数与完整前反向 dtype。

## 字节 / Seed

- **Seed1.5-VL 的两个训练表。** 表 2（PDF p.6）独立列无标注图、图文对、视频音频文字三段，token 占 4.0%/91.2%/4.8%，预热 1,692/2,000/12,800 步。表 4（p.13）给 VLM 三段 16B/3T/240B，前两段最低学习率 4.50e−5/5.22e−6。p.13 说 “we load the optimizer states from stage 1” 后以 5.22e−6 继续，Stage 2 无预热。相对深度、绝对深度和 3D 定位各给 3.2B、28B、1.3B 数据 token。表 3 同为 12B token 时比较常见与稀有概念采样的得失。
- **BAGEL 时间步与掩码。** 表 3（p.10）的 PT/CT/SFT 时间步 shift 为 1/4/4，另给逐阶段预热与 EMA。公开 Bagel.forward 中速度目标为 noise − packed_latent_clean，与论文 rectified flow 目标相符。原 seed-bagel-mask 只写历史干净 VAE 条件。图 15 补齐两种机制：图文交错读取干净 VAE 与 ViT，多图或视频可对历史带噪图片做 diffusion forcing，同组共享噪声级并用组内全注意力。
- **Seed-OSS 与 VeOmni。** Seed-OSS 卡列 RoPE 基频 10⁷，有无合成指令的基础版对照给 MMLU-Pro 65.1/60.4；未给合成比。VeOmni §4.1 和附录 A 表 4（p.8、16）为框架的独立系统实验。Qwen3-30B-A3B 控制为 128 GPU、混合精度、全激活检查点、micro-batch 1、global batch 128。EP8 下 SP1 在 64K、128K 遇到 OOM，SP4 可运行。ByteCheckpoint 跨布局读取为框架功能，恢复用时无量测。原档案明确将基准归于 VeOmni。
- **仍缺。** Seed1.5-VL 的实际更新步数、前反向精度、主运行梯度裁剪、完整设备和网格规模未公布。BAGEL 的 GPU 时与并行拓扑、Seed-OSS 各变体精确曝光及训练日程仍无依据。
