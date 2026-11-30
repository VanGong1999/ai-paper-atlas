# DeepSeek 与 Qwen 的预训练证据核对

来源截止 2026-11-29。补充清单有 9 份论文、4 个官方代码提交。DeepSeek-V3 Insights 与 V3.2 保留仓库已有版本，并核对封面水印、页数和 SHA-256。其余补充 PDF 和带行号的 MIT 代码快照保存在 `public/article/pretraining`。表中的页数均指从 1 开始的 PDF 物理页。

工程档案覆盖 DeepSeek 21 项、80 条带出处事实、7 个阶段和 9 个披露项。Qwen 覆盖 19 项、78 条带出处事实、9 个阶段和 9 个披露项。另有 8 张模型或受控实验配方卡。卡片把同报告的数据量、总参数、激活量、训练窗、推理窗及度量协议分别记录。

## DeepSeek

| 主题 | 原文锚点 | 原文短摘录与落地 |
| --- | --- | --- |
| 缩放 | LLM §3.3 表 4，p. 12 | “vary with training data distribution”。三套训练数据按模型指数与数据指数单独入表。 |
| 故障恢复 | LLM §2.4，p. 6 | “saved every 5 minutes asynchronously”。保存的是权重和优化器状态，单张量重算另在 V4 p. 21 定位。 |
| MLA | V2 §2.1.2–2.1.4，pp. 7–8 | “low-rank joint compression for keys and values”。在推理保留 latent 与 RoPE 键，V3 的尺寸另取 V3 p. 22。 |
| MoE | DeepSeekMoE §3.1–3.2，pp. 5–6 | “Shared Expert Isolation”。等中间宽度的专家组合数为教学计算。V3 的残差、路由偏置、节点约束、序列损失分别读 §§2.1.2、4.2。 |
| 打包与上下文 | V3 §4.1，p. 22；V4 §4.1，p. 24 | V3 “do not incorporate cross-sample attention masking”。V4 “employ sample-level attention masking during pre-training”。V3 SFT 的隔离在 p. 29。 |
| 主训练账单 | V3 表 1，p. 5 | “2664K … 119K … 5K … 2788K”。四列依次是正式主预训练、扩窗、后训练和总量。美元按 H800 $2／GPU 小时估计，先前研发和消融未包括。 |
| FP8 与流水级 | V3 §§3.2–3.3，pp. 12–18 | V3 的 1×128 activation、128×128 weight scale 与 FP32 主权重是训练配置。公开库的 dtype 和形状在各 commit 单独核对。 |
| 网络拓扑 | Insights §4，pp. 9–10 | “Multi-Plane Network Topology”。需结合图里的多平面组织及测试规模，机内带宽、跨机峰值和有效吞吐各有口径。 |
| 原生稀疏 | NSA §4.1，pp. 9–10；§5.1，p. 13 | “270B tokens of 8k-length texts”。选块、压缩及滑窗参数在 p. 10。9×/6× 属于 64K 的注意力算子测量。 |
| DSA 接续训练 | V3.2 §2.1.1，pp. 3–4 | “freeze all model parameters except for the lightning indexer”。两阶段的形态及主干和索引器各自 loss 在 p. 4。 |
| mHC | mHC §5.4，p. 14 | “20 iterations to obtain an approximate solution”。实验接近双随机，复合最大增益可略偏离 1。 |
| Engram | Engram 表 1、§4.1，pp. 9–10 | “matched in activated parameters (3.8B)”。表列 26.7B 总参数、无 token embedding 的激活口径、262B token 及 5.7B 查表参数。 |
| 长窗前向与优化器 | V4 §§3.4.1、3.4.3，pp. 19–21 | V4 发送尾部 m 个未压缩 KV、all-gather 压缩条目，再融合 select-and-pad；Muon 需保持完整矩阵，详见相邻页。 |
| 训练尖峰 | V4 §4.2.3，p. 26 | “triggers a short rollback”。触发后暂时启用预备路由；同时报告 SwiGLU 线性支限幅与门支上限。 |
| V4.1 新运行 | V4.1 §§3.1.2–3.1.3、4.2，pp. 17–18、22–23 | “fixed at 100.6 million tokens”。共享状态在最后消费者完成后释放。另列 64K 起步、34T 切到 1M、45T 正式训练和 47B 图文对的独立视觉初始化。 |

## 官方代码提交

| 项目 | Commit | 复核位置 |
| --- | --- | --- |
| DualPipe | `030ce4325f4ebeb437da4ebc6d00a70469dd58ae` | README L9、L28–35 对照微批与气泡。 `dualpipe/dualpipe.py` L294–443 对照 `step` 中的阶段、P2P 和权重反向。 |
| DeepEP | `091d508330867de3e77c00c2c1afda14bb6e1219` | README L120–124 缓冲容量，L169–177 training/prefill/decoding 共用接口，L292–300 前向 handle 及异步等待。 |
| DeepGEMM | `09e7d8e7edfb12b84042526bff814844b2c1dbbf` | README L65–74 布局与 scale，L80–88 的连续／掩码 grouped GEMM 分别绑定适用路径。 |
| FlashMLA | `bfba1fdfafc28fd9eb9b8e91319033976339940c` | README L75–95 的版本与部署硬件边界，L153–182 的稀疏 decode/prefill 形状和索引。公开的稠密反向接口也无法确认生产预训练的算子路径。 |

## Qwen

| 主题 | 原文锚点 | 原文短摘录与落地 |
| --- | --- | --- |
| 首版数据与优化 | Qwen §§2.1–2.4、表 1，pp. 5–7 | “exact-match deduplication after normalization”；“trained with BFloat16 mixed precision”。数字与词表取 p. 6，训练长度、AdamW 和表列批量取 p. 7。 |
| 稀疏初始化与追加训练 | Qwen2 表 1、§§2.2–3.2，pp. 5–6 | “50% of its parameters are randomly reinitialized”。4.5T 是起自 7B 的 MoE 后续训练，不是从头训练总量。 |
| 分布和批量扫描 | Qwen2.5 §§3.1–3.2，pp. 3–4 | “44M to 1B activated parameters”。报告分别公开 dense、MoE、token 三种代理实验范围。 |
| 语料与训练长窗 | Qwen3 §§2–3.2，pp. 3–4 | “from 4,096 to 32,768 tokens”；“four-fold increase … during inference”。约 36T 同时覆盖 119 种语言和方言；阶段数据量与总量保留原文近似口径。 |
| 视觉训练配方 | Qwen2.5-VL 表 2，p. 8 | “only the Vision Transformer (ViT) is trained”。首阶段只训 ViT，联合阶段解冻；早期和扩窗的 token 预算按表列值。 |
| 视觉对齐与集群 | Qwen3-VL 表 1，p. 4；§4.6，p. 13 | “only the parameters of the MLP merger are trained”；“up to 10,000 GPUs”。后者是 Qwen3-VL 所述扩展尺度，缺少各次训练的实卡分配。 |
| 音画时间坐标 | Qwen2.5-Omni §2.2，p. 4 | “one temporal ID corresponds to 40ms”。两秒块的顺序、输入音频的原始采样率与 mel 帧参数均可直接核对。 |
| 输入和输出音频 | Qwen3-Omni §§2.1–2.5，pp. 4–6；表 16，p. 15 | “the zeroth codebook”。主 Talker 与码本补全模块分工；同算力对照的 MMLU 与 MMMU 等指标逐行核对。 |
| Qwen3.5-Omni | Qwen3.5-Omni §§2.2、2.4、3、4.2，pp. 4–8 | “the cumulative speech-to-text token ratio must not exceed the corresponding item-level global ratio”。AuT 编码器、Thinker 与 Talker 的预算单位分别记录。覆盖正式 Omni 报告；文本 Qwen3.5 和 Qwen3-Next 的 release/config/model card 不补造训练数据、精度、集群。 |

## 离线校验

运行 `output/pretraining-sources/.venv/bin/python scripts/pretraining-focus-deepseek-qwen.py --verify` 可逐份核对原始 PDF 的签名、版本水印、标题、页数与 SHA-256，并核对代码快照的提交 pin 和 SHA-256。完整应用测试还会核对所有团队来源的唯一性、模型配方引用和证据索引。教学例子的公式/算术用于解释原理，作者报告的实测值另列适用范围。
