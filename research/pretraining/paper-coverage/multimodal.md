# 多模态、GLM 与 MiniMax 逐来源审阅记录

## 审阅范围

本批严格对应 assignment-multimodal.json 的 41 项：35 篇 PDF 论文与 6 项一方发布/模型卡/代码参考。新增内容写入 multimodal.ts，每项至少 3 条具体细节和 2 条含适用条件、操作、检查、限制及证据的迁移经验。

证据来自本地 public/article/pretraining/text-index/<sourceId>.json 的逐页文本；无 PDF 的六项来自 public/<textPath> 冻结快照。页码是本地 PDF 索引的 1 基页码。审阅实际涉及以下表内节/图/表及相关上下文；未声称穷尽全部正文、附录或代码仓库。原文常未披露完整生产配置，迁移建议是由所述机制得到的工程建议，不冒充论文逐字结论。

## 逐篇覆盖

| 来源 | 类型 | 已回读定位 | 具体细节 / 迁移经验 | 边界与待补 |
|---|---|---|---:|---|
| vit | paper | p.3 块序列与分类头（§3.1 Vision Transformer）；p.4 跨分辨率迁移（§3.2 Fine-tuning and Higher Resolution）；p.4 数据规模对照（§4.1 Setup；§4.3 Pre-training Data Requirements） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| mae | paper | p.3 高比例随机遮挡（§3 Approach：Masking；Encoder）；p.4 目标位置与归一化（§3 Reconstruction target）；p.5 解码器成本对照（Table 1；Decoder design） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| dinov2 | paper | p.4 视觉检索数据整理（§3 Data Processing）；p.5 双层级自蒸馏（§4 Image-level objective；Patch-level objective）；p.6 防坍塌与末期分辨率（§4 Sinkhorn-Knopp；KoLeo；Adapting the resolution） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| clip | paper | p.4 成对识别目标（§2.3 Selecting an Efficient Pre-Training Method）；p.5 预算与通信（§2.5 Training）；p.6 零样本分类构造（§3.1.2 Using CLIP for Zero-Shot Transfer） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| align | paper | p.3 配对规模与过滤（§3 A Large-Scale Noisy Image-Text Dataset）；p.3 损失尺度（§4.1 Pre-training on Noisy Image-Text Pairs）；p.4 有效负样本批次（§5 Experiments and Results） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| siglip | paper | p.2 成对目标（Algorithm 1）；p.3 偏置初始化（§3 Sigmoid Loss：Bias term）；p.1–2 批次收益边界（Abstract；§2 Overview） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| siglip2 | paper | p.2 辅助监督的分期（Figure 1；§2 Training recipe）；p.2 架构兼容边界（§1 Contributions：Backward compatibility）；p.2 可变形状模型（§1 Native aspect ratio and variable resolution） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| flamingo | paper | p.5 固定视觉瓶颈（§2.1 Visual processing and the Perceiver Resampler）；p.5 零初始化门控（Figure 4；§2.2 Conditioning frozen language models）；p.6 交错样本构造（§2.3 M3W） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| blip2 | paper | p.3 查询瓶颈（§3.1 Q-Former）；p.3 第一阶段三目标与掩码（Figure 2；§3.2 Representation Learning）；p.4 第二阶段冻结边界（Figure 3；§3.3 Generative Learning） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| llava | paper | p.4 视觉投影接口（§4.1 Architecture）；p.5 对齐阶段（§4.2 Stage 1：Pre-training for Feature Alignment）；p.4 指令阶段与数据组成（§3 GPT-assisted data generation；§4.2 Stage 2） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| whisper | paper | p.2 弱监督及切片（§2.1 Data Processing）；p.3 声学输入单位（§2.2 Model）；p.3 控制 token 与损失（§2.3 Multitask Format） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| wav2vec2 | paper | p.4 遮挡单位（§4.2 Pre-training：Masking）；p.3 对比目标（§3.2 Contrastive Loss）；p.3 码本多样性（§3.2 Diversity Loss） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| hubert | paper | p.4 第一轮目标（§III-B Training Details：Target Generation）；p.4 迭代再聚类（§III-B Target Generation）；p.3 遮挡位置目标（§II-B Masked Prediction） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| encodec | paper | p.2 离散码流（Figure 1；§1 Overview）；p.1 梯度比例平衡（Abstract；§3.4 Loss Balancer）；p.4 流式因果性（§3.1 Streamable and Non-streamable） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| audiopalm | paper | p.4 扩词表而非替换（Figure 1；§3 Model）；p.2 统一任务格式（§1 Introduction）；p.4 语音渲染分工（Figure 1；§3.3 Audio decoding） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| qwen2-audio | paper | p.3 音频条件文字目标（§2 Methodology；Figure 2）；p.3 任务表达（§2 Pre-training；Figure 3）；p.4 交互模式与后训练（§2 Supervised Fine-tuning；Direct Preference Optimization） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| qwen25-omni | paper | p.4 时间坐标（§2.2 TMRoPE）；p.5 流式编码（§2.4 Designs for Streaming）；p.6 三阶段预训练（§3 Pre-training） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| qwen3-omni | paper | p.3 Thinker–Talker 接口变化（§2.1 Overview）；p.4 多码本流式输出（§2.1 Multi-codebook speech generation）；p.4 音频 encoder 来源（§2.2 Audio Transformer (AuT)） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| videomae | paper | p.4 时间捷径控制（Figure 2；§3.2 Characteristics of Video Data）；p.5 可见计算预算（§3.3 Video Masked Autoencoders）；p.5 域与数据大小（§4.1 Datasets；§4 Experiments） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| chameleon | paper | p.4 图像离散瓶颈（§2.1 Tokenization）；p.6 QK 稳定性（Figure 5；§2.3 Stable Training）；p.7 z-loss 与模型差异（§2.3 Softmax；Figure 6） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| emu3 | paper | p.6 视觉损失占比（§2.4 Pre-training：Training Objective）；p.6 两阶段上下文（§2.4 Training Details）；p.6 打包与并行（§2.4 Training Details；§2.5 Quality Fine-Tuning） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| janus | paper | p.4 分离视觉输入（§3.1 Architecture）；p.5 三阶段参数边界（Figure 3；§3.2 Training Procedure）；p.6 目标位置（§3.3 Training Objective） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| janus-pro | paper | p.3 结构沿用（§2.1 Architecture）；p.4 生成数据组成（§2.3 Data Scaling）；p.3 规模与阶段（§2.2 Optimized Training Strategy；§2.4 Model Scaling） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| videopoet | paper | p.3 模态词表接口（§3.1 Tokenization）；p.4 音频编码细节（§3.1 Audio tokenizer）；p.1 训练阶段（Abstract；§3 Pretraining） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| qwen25-vl | paper | p.3 输入尺寸与压缩（§2.1 Model Architecture）；p.3 视觉注意力（§2.1 Vision Encoder）；p.4 视觉 encoder 与基座阶段（§2.1.1 Vision Encoder；§2.1 Model Architecture） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| qwen3-vl | paper | p.4 多层注入（§2.2 DeepStack）；p.4 视频时间戳（§2.3 Video Timestamp）；p.2 上下文课程（§1 Training pipeline） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| gemma3 | paper | p.2 局部全局比例（§2.1 Local/Global Attention）；p.2 视觉冻结与裁剪边界（§2.2 Vision Encoder；Pan & Scan）；p.3 训练预算与 QAT（§3 Pre-training；§2.3 Quantization Aware Training） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| glm-infilling | paper | p.3 空白目标构造（§2.1.1 Autoregressive Blank Infilling）；p.3 二维位置编码（§2.2.1 2D Positional Encoding）；p.3 跨任务目标组合（§2.1.2 Multi-Task Pretraining） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| glm-130b-paper | paper | p.4 报告实际 DeepNorm 公式（§2.1 Layer Normalization：DeepNorm）；p.6 嵌入梯度缩小（§3 Embedding Layer Gradient Shrink (EGS)）；p.4 监督与序列组成（§2.2 Pre-training Setup；§2.2 Configurations）；p.5 精度与稳定性观察（§3 Mixed-Precision；Figure 4） | 4 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| chatglm-paper | paper | p.5 数据处理与权重（§3 Pre-Training Data）；p.5 合并词表（§3 Pre-Training Data：Tokenization）；p.6 长上下文并非单开配置（§3 Context Length；Alignment） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| glm-45-paper | paper | p.4 多阶段预算（Figure 3 Pre-training and mid-training stages）；p.5 保留完整推理与代码库（§2.3 Mid-Training）；p.5 Muon 与批次课程（§2.4 Hyper-Parameters） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| glm-5-paper | paper | p.36 正式模型尺寸（Appendix A Hyper-Parameters；Table 10）；p.5 MTP 参数共享（§2.1 Multi-token Prediction with Parameter Sharing；Table 2）；p.6 稀疏注意力适配（§2.1 DeepSeek Sparse Attention）；p.6 稀疏对照（Figure 6；Table 3） | 4 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| minimax-01-paper | paper | p.4 混合层序（§2.1 Model Architecture）；p.1 训练与外推长度（Abstract）；p.10 速度对照范围（§2.2.2.4 Speed；Figure 8） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| minimax-m1-paper | paper | p.4 继续预训练来源（§2.1 Continual Pre-Training）；p.6 CISPO 的裁剪对象（§3 CISPO；Equations 3–5）；p.3 预算与精度范围（§1 Introduction：RL efficiency） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| minimax-m2-paper | paper | p.3 正式基座结构（§2.1 Architecture；§2.2.1 MoE）；p.3 预训练与 MTP（§2.1 Architecture；§2.3 Training）；p.5 注意力质量控制（§2.2.2 Attention；Tables 2–3） | 3 / 2 | 尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。 |
| glm-45-release | model-card | 来源版本边界（Model Introduction：GLM-4.7 / GLM-4.6 / GLM-4.5）；最低与长上下文硬件（System Requirements：Inference with Nvidia GPUs）；硬件表的运行条件（System Requirements：conditions 1–5） | 3 / 2 | 官方发布页没有完整预训练数据/精度/并行配方；这些须回到技术报告和相应版本代码核实。 |
| minimax-01-inference | official-code | 量化排除清单（generate_quanto_config：modules_to_not_convert）；脚本的设备约束（check_params；main：device_map）；加载与生成边界（main：from_pretrained；GenerationConfig） | 3 / 2 | 脚本未披露预训练优化器、训练精度与生产分布式策略；也未提供长上下文性能测试。 |
| minimax-m2-release | model-card | 发布参数规模（Meet MiniMax-M2；Efficient Design）；SWE-bench 协议（Coding & Agentic Benchmarks：SWE-bench Verified footnote）；历史和采样协议（Inference Parameters） | 3 / 2 | 发布页没有足以重建预训练的损失、数据混合及优化器明细；需与 M2 系列论文分阶段对照。 |
| minimax-m25-card | model-card | 环境覆盖声明（Coding）；Forge 系统（RL Scaling：Forge –– Agent-Native RL Framework）；算法与时间信号（Agentic RL Algorithm and Reward Design；Cost）；上下文管理评估（Appendix：BrowseComp footnote） | 4 / 2 | 模型卡未给完整预训练配方；环境覆盖、40× 系统加速与价格声明缺少足够材料独立复现。 |
| minimax-m25-config | official-code | 张量与专家形状（JSON：num_hidden_layers / hidden_size / num_attention_heads / num_local_experts）；位置与 MTP（JSON：max_position_embeddings / rope_theta / num_mtp_modules）；发布 FP8 量化（JSON：quantization_config）；路由和 QK 归一化（JSON：scoring_func / use_routing_bias / qk_norm_type） | 4 / 2 | 配置不包含预训练数据、loss 权重、主训练精度、学习率日程或生产并行拓扑。 |
| glm-5-card | model-card | 发布规模声明（Introduction）；评测任务特定预算（Footnote：HLE；SWE-bench）；服务与解析器（Serve GLM-5 Locally：Deploy） | 3 / 2 | 模型卡缺少完整预训练消融和训练系统细节；正式架构维度应以论文 Appendix A 交叉核查。 |

## 重点防误读检查

- GLM-130B 使用本地 v2 正文 §2.1 实际公式：残差倍率 √(2N)，指定投影初始化倍率 (2N)^−1/2；没有按记忆替换为其他 DeepNorm 变体。
- GLM-5 Appendix A（p.36）的正式 QK=192、V=256 与正文 MLA-256 消融分开；DSA warm-up 和 20B 适配预算不当成全部预训练。
- MiniMax-M2 Table 2 为预训练 attention 对照，Table 3 为 SFT 后对照；保留 >32K 的差异边界。
- MiniMax-M1 的 512 H800/三周/约 0.53M 美元对应 RL run，不计作从零预训练和 7.5T 继续训练总成本。
- Qwen2-Audio 不猜 Figure 3 小时图未独立核对的数值；区分音频理解输出文字与语音生成。
- GLM-4.5 发布快照已同时含 4.6/4.7 内容，逐版本引用；MiniMax 和 GLM 推理 config 中的 dtype、FP8、TP、max_position_embeddings 不回填为生产预训练事实。
- Gemma 3 Pan & Scan 是推理期优化，QAT 是发布量化适配；二者不等于主预训练的数据或精度。

## 本批结构校验

41/41 sourceId 一一匹配、无重复；全部 chapterIds/organizations/domains 属于现有枚举；127 条细节、82 条迁移经验均含有效同源 evidence；35 篇 PDF 页码在本地索引范围，6 项非 PDF 使用章节/JSON 字段定位。内容证据只覆盖登记的重点，不构成每份附录均已穷尽的声明。
