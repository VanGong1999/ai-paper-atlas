# 团队来源逐篇复核

以仓库冻结 PDF text-index 与 official-code/model-card 文本为证据，不以摘要替代完整配方。每篇新增 3 个正文细节与 2 条迁移经验；迁移操作和验收属于建议，报告结论限于原实验。预训练与后训练预算分开，公开内核版本不倒推历史生产训练。

## deepseek-llm

复核位置：PDF p.5 · §2.3 Hyper-Parameters；Fig.1（p.6）；PDF p.4 · §2.1 Data；§3（p.8）；PDF p.9 · §3.1 Scaling Laws of Hyperparameters。

- 可复用调度：预热 2000 步，处理 80% token 后降到峰值的 31.6%，90% 后降到 10%；1.6B/100B-token 对照显示最终性能与 cosine 接近。 恒定前段使不同训练总量可以共享起点。
- 配比是质量的函数：数据清洗包含去重、过滤和 remixing；研究指出数据质量会改变最优参数量与数据量分配。 旧语料上的规模拟合不能无条件迁移到新质量分布。
- 近优区域：小预算先网格搜索 batch 与学习率，把相对最佳误差不超过 0.25% 的设置视作近优，再拟合随计算预算变化的范围。 选择稳健区间比追逐单个噪声最低点可复现。

可迁移：先保留可续训的平坦前段（验收：比较等 token 验证损失和末段曲线。）；换数据质量后重拟合小预算曲线（验收：检查最优参数分配是否随质量改变。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 各数据域的清洗阈值和 remix 权重不能由公开总 token 数恢复。

## deepseek-moe

复核位置：PDF p.6 · §3.1 Fine-Grained Expert Segmentation；PDF p.5 · Fig.2；§3.2；PDF p.7 · §3.3 Load Balance Consideration。

- 等预算结构对照：把每个专家分为 m 个更小专家，同时激活数乘 m；总专家参数与激活计算保持不变。 收益需和扩大专家容量的收益区分。
- 共享与路由分工：共享专家始终激活以吸收公共知识，路由专家减少重复学习；图2在相同总/激活参数下比较两项改动。 共享路径改变专家专门化条件。
- 双层平衡：负载失衡既会造成专家训练不足，也会形成设备计算瓶颈；分别讨论专家级和设备级平衡。 专家利用率均匀与设备完成时间均匀是两项约束。

可迁移：用等激活预算验证专家粒度（验收：同时报验证损失、专家分配熵和路由开销。）；分别监测专家与设备负载（验收：检查不活跃专家数及最慢设备时间。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 公开实验不能证明所有规模下的最佳共享专家比例。

## deepseek-v2

复核位置：PDF p.8 · §2.1.3 Decoupled Rotary Position Embedding；PDF p.10 · §2.2.2 Device-Limited Routing；§2.2.3（p.11）；PDF p.13 · §3.3 Long Context Extension。

- 位置解耦：直接在压缩内容键上应用 RoPE 会阻碍上投影矩阵吸收到查询投影；独立 RoPE key/query 分支保留吸收路径。 KV 压缩不仅是降维，还要让推理代数成立。
- 通信双向约束：先按设备分数选择 M 个设备，再在其中挑专家；M≥3 的实验接近无限制路由。通信平衡损失还约束接收端。 限制发送扇出不能自动保证接收均衡。
- 训练与测试长度：长上下文扩展使用 YaRN，在 32K 长度继续训练并评估到 128K。 支持长度与每步实际训练长度必须分别计费。

可迁移：逐步验证 MLA 的等价实现（验收：检查 logits 误差、缓存元素数和长位置误差。）；同时限制扇出和接收拥塞（验收：对比不限设备路由的损失和 all-to-all 尾延迟。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 32K 扩展训练不表示 128K 全长训练；具体迁移仍需长文档分布。

## deepseek-v3

复核位置：PDF p.9 · §2.1.2 Auxiliary-Loss-Free Load Balancing；PDF p.11 · §2.2 Multi-Token Prediction；PDF p.15 · §3.3 FP8 Training（pp.15–18）。

- 偏置只管选择：专家偏置加到 affinity 后选 Top-K，但门权重仍来自原始 affinity；偏置按负载过重/过轻调整，另保留小的序列级平衡损失。 无辅助损失策略并不表示彻底没有任何平衡损失。
- 多步预测链：每个 MTP 深度把前一深度表示与后续 token 嵌入融合，使用共享 embedding/output head，保留因果预测链。 训练中的额外监督与推理时投机解码是两个使用方式。
- 混合精度边界：FP8 用于大部分 GEMM；embedding、输出头、MoE gate、归一化和注意力等敏感部分保留高精度；细粒度量化与提高累加精度共同控制误差。 不能把 FP8 训练理解为整个计算图和优化器状态全是 FP8。

可迁移：拆开路由选择和输出缩放的消融（验收：检查设备尾负载、专家活跃率及主验证损失。）；用算子白名单迁移 FP8（验收：同初始化比较损失偏差与异常值率。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 冻结报告描述历史训练；后续开源内核版本不等于当时生产栈。

## deepseek-v4

复核位置：PDF p.4 · §1 Introduction；§2.2；PDF p.7 · §2 Architecture；PDF p.8 · §2.1 Manifold-Constrained Hyper-Connections。

- 两种压缩职责：CSA 对序列 KV 压缩后再作稀疏选择；HCA 更激进地压缩 KV 并对压缩条目保留全局注意力。 压缩率与选择机制是独立设计轴。
- 输入端 hash 路由：初始若干层用基于输入 token ID 的预定义 hash 路由 MoE，替代此前的 dense FFN 起始层。 早期路由不都由上下文表示学习得到。
- 残差受约束：mHC 残差映射约束为非负、行列和均为1的双随机矩阵；门控因子采用小值初始化。 扩大残差流宽度需要控制层间信号增益。

可迁移：分开评测压缩遗漏与选择遗漏（验收：比较检索、跨段推理和每 token 缓存字节数。）；监测残差映射约束而非只盯 loss（验收：对比无约束 HC 的梯度范数与异常步。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 尚不能从总预算独立分解 CSA、HCA、Muon 与数据变化的贡献。

## deepseek-v41

复核位置：PDF p.8 · §2.1 Causal Encoder-Decoder；§2.1.1（p.9）；PDF p.8 · §2 Architecture；§2.2；PDF p.12 · §2.3 Hierarchical Sparse Indexer。

- 预填充短路：20 层因果 encoder 与20层 decoder；全局 KV 从 encoder 输出构造，使多数 prompt token 跳过完整 decoder，但局部滑窗仍保留逐层计算。 预填充减算力不等于所有层都无需局部状态。
- 全局状态复用：CSA2 跨层共享 global KV 并复用稀疏选择，减少缓存与重复索引。 减少缓存和减少索引计算可通过不同复用层级实现。
- 候选集有训练约束：较早 indexer 建大候选池，后续 indexer 只在该池搜索；该限制在后训练和推理中相同，候选池大小与最终 Top-K 不同。 推理时临时删候选会引入训练/服务搜索域偏差。

可迁移：分别测 prefill 和 decode 的状态账本（验收：比较未缓存长 prompt 的时间和持续生成缓存曲线。）；候选裁剪必须纳入优化过程（验收：检查关键证据召回率及多跳任务回归。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 本轮仅核对架构与索引范围，未复核所有 RL 和评测附录。

## deepseek-nsa

复核位置：PDF p.6 · §3.2 Overall Architecture；PDF p.7 · §3.3.2 Token Selection；PDF p.10 · §4.1 Experimental Setup。

- 三分支门控：compression、selection、window 各自产生注意力结果，以 MLP+sigmoid 从输入计算分支门。 局部模式与全局检索不必争用一套选择策略。
- 选择重用压缩分数：用压缩分支已有注意力分数推导块重要性，选择连续的 token 块而不是零散逐 token gather。 选择器开销与内存连续性会抵消理论稀疏收益。
- 显式配置与长度阶段：压缩块32/stride16，选择块64共16块（含首块及2局部块），滑窗512；先270B token的8K预训练，再32K继续训练/SFT。 64K 检索评测不等于64K初始预训练。

可迁移：用块布局验证稀疏收益（验收：报告选择器加主注意力总耗时及有效带宽。）；让局部与全局分工可观测（验收：检查长程证据召回与门控分布。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 未覆盖全部 kernel 微架构和所有长上下文任务。

## deepseek-v32

复核位置：PDF p.3 · §2.1 DeepSeek Sparse Attention；§2.3（p.5）；PDF p.5 · §2.2 Evaluation of DSA；PDF p.7 · §3.1 Unbiased KL Estimate。

- 轻量索引与主注意力：indexer 按 query 与先前 token 计算分数，再选择 Top-K KV 给 MLA；主注意力变为 O(Lk)，indexer 本身仍是低成本 O(L²)。 不能把整个系统复杂度直接写成完全线性。
- 相同后训练对照：V3.1-Terminus 与 V3.2-Exp 用相同后训练策略，通过 ChatbotArena 间接比较基础模型的人类偏好表现。 对齐后训练有助于隔离底座改动。
- 策略分布修正：RL 部分针对由旧策略采样的响应，用重要性采样比修正 K3 KL 估计。 稀疏结构与强化学习估计器属于不同实验因素。

可迁移：预算包含索引器本身（验收：检查随长度增长的索引耗时占比。）；底座改动统一后训练和提示协议（验收：同时看 base loss 与相同 posttrain 后的任务分。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 RL 计算不计入预训练 token；未审查全部环境合成附录。

## deepseek-mhc

复核位置：PDF p.8 · §4.1 Manifold Constraint；PDF p.9 · §4.2 Parameterization；Eq.8；PDF p.10 · §4.3 Infrastructure Optimization。

- 约束的对象：mHC 约束跨流残差映射为非负且行列和为1的双随机矩阵，保留流间混合。 既保留混合能力又控制残差路径传播。
- 近似投影算法：先指数变为正矩阵，再用 Sinkhorn-Knopp 交替归一化行和列；pre 用 sigmoid，post 用2倍 sigmoid。 不同映射不共享相同数值范围约束。
- 系统共设计：融合映射的 bias、线性投影与 RMSNorm；Sinkhorn 迭代单 kernel，反向片上重算中间量。 低参数开销不代表低 HBM 访问开销。

可迁移：对映射约束加数值监控（验收：比较相同训练预算下 HC 与 mHC 异常步。）；把残差扩展的读写算进成本（验收：检查 HBM 流量、峰值显存和 step time。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 本轮未逐项复核所有规模外推和内核代码。

## deepseek-engram

复核位置：PDF p.4 · §2.2 Retrieval via Scalable Lookup；PDF p.8 · §3.1 Sparsity Allocation；PDF p.12 · §4.3 Long-Context Extension；Iso-Loss Setting。

- 查表前规范化：tokenizer compression 合并语义等价 token 表面形式；多 hash head 缓解 N-gram 哈希冲突。 字面 tokenizer ID 的差异不应耗尽记忆槽。
- 稀疏预算不是全给记忆：固定稀疏预算，MoE 与记忆分配的验证损失呈 U 形；约75%–80%分给 MoE 的区域较优。 容量扩展需与计算专家保持互补。
- 长上下文控制起点：选 Engram 的46K步 checkpoint 与 MoE的50K步达到相同预训练损失，再用相同长上下文扩展协议比较。 相同训练步数会混入底座初始质量差异。

可迁移：新模块既做等 FLOPs 也做等起始 loss 对照（验收：检查两种控制下长程检索与困惑度是否仍改善。）；扫描记忆与专家容量分配（验收：验证 U 形是否在新数据和部署吞吐上存在。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 内存卸载位置同时受早层建模收益与预取延迟约束，不能只按显存决定。

## deepseek-v3-insights

复核位置：PDF p.6 · §3.1 Numerical Precision；PDF p.7 · §3.2.1 Limitations；PDF p.9 · §5.1 Multi-Plane Fat-Tree；§5.1.2（p.10）。

- 量化先做分尺度控制：FP8 在16B与230B DeepSeek-V2上做细粒度消融，再少量大规模调参并集成到完整训练。 工程加速需先确认质量偏差的尺度依赖。
- 通信编码不是免费压缩：LogFMT 与 FP8 同位宽但精度更高，仍需转回 BF16/FP8；log/exp带宽和寄存器压力会抵消收益。 传输节省必须减去编解码开销。
- 网络平面约束：MPFT 每节点8 GPU/NIC对分属网络平面，另设400Gbps存储网；当前跨平面需节点内转发，增加推理延迟。 训练与服务对同一拓扑可能有不同偏好。

可迁移：按小/中规模逐级引入低精度（验收：检查尺度扩大后误差是否放大。）；压缩通信核算编解码（验收：对比总延迟和有效 payload 带宽。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 硬件建议与已实施生产配置分开；不把推理通信计算当预训练成本。

## qwen1

复核位置：PDF p.5 · §2.1 Data；PDF p.6 · §2.1 Data；Decontamination；PDF p.7 · §2.3 Model。

- 去重分层：归一化后 exact-match 去重，再用 MinHash/LSH 模糊去重；质量过滤结合规则与多个模型打分。 相似文章与重复格式不能只靠 URL 排除。
- 污染审计有边界：移除与评测集有13-gram重叠的样本，但明确不可能对所有下游任务重复过滤。 报告分数需要保留审计覆盖列表。
- bias 的例外：大多数层去掉 bias，但 attention QKV 保留 bias，理由是改善长度外推。 不能从“无 bias”简写重建完整网络。

可迁移：把去重和质量过滤分开验收（验收：人工抽查边界案例与保留域分布。）；污染结论附任务覆盖清单（验收：区分已审计、未审计和新发布任务。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 未把后训练超参数当作预训练配置。

## qwen2

复核位置：PDF p.4 · §2 Architecture；PDF p.5 · §3 Pre-training；Quality Enhancement；PDF p.6 · §3.2 Long Context Training。

- 架构继承项：保留 SwiGLU、RoPE、QKV bias、RMSNorm和pre-norm，系列使用GQA。 版本间架构差异需要逐项比较而非按名称推断。
- 自举清洗与合成：Qwen 模型既用于过滤低质量数据，也用于合成高质量预训练数据。 筛选器和生成器共享来源可能带来相关偏差。
- 长期程适配：长上下文预训练使用更长序列，并结合 YaRN、Dual Chunk Attention 支持更长上下文。 服务支持范围不能简单等同初始训练序列长度。

可迁移：模型清洗保留独立抽检（验收：检查合成占比增加时事实性和多样性回归。）；版本迁移逐项锁定架构（验收：用同参数量短训剥离架构与数据增益。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 长上下文细节仅覆盖正文披露，不补写未公开数据配比。

## qwen25

复核位置：PDF p.4 · §3.2 Scaling Laws；PDF p.2 · §1 Introduction；§3；PDF p.6 · §4.1 Supervised Fine-tuning；Response Filtering。

- 规模拟合范围：用44M至14B dense和多种MoE架构研究最优学习率与batch对参数量和数据量的关系。 拟合适用域应明确包含哪些稀疏结构。
- 分阶段数据：预训练从7T扩至18T token，强调知识、代码、数学，并分阶段过渡不同混合。 同样总量下不同阶段顺序仍可能改变结果。
- 后训练过滤门槛：SFT候选响应经critic和多agent评分，要求多个评估均认为无缺陷才保留；SFT独立于18T预训练预算。 高质量示范与预训练文档不能使用同一个预算口径。

可迁移：按模型族重估学习率和batch（验收：检查大模型短跑是否落入预测损失区间。）；让阶段混合可回放（验收：对照固定混合与阶段混合的同预算结果。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 不由总token扩展归因于某单个数据域。

## qwen3

复核位置：PDF p.3 · §2 Architecture；PDF p.4 · §3.1 Pre-training Data；PDF p.4 · §3.1 Pre-training Data；§3.2 Pre-training Stages。

- 架构数值变动：移除Qwen2的QKV bias，加入QK-Norm以保证训练稳定，保留GQA/SwiGLU/RoPE/RMSNorm。 代际迁移不能默认继承所有数值部件。
- 实例级配方：对超过30T token按教育价值、领域和安全等维度注释，通过消融优化实例级混合而非仅来源权重。 来源名称相同不代表样本价值相同。
- 合成与抽取分工：Qwen2.5-VL抽取PDF文本，Math/Coder专家分别生成数学和代码；预训练分通用、推理强化（仍为预训练）、长上下文三阶段。 OCR抽取与生成合成数据应分开标记。

可迁移：把过滤单位细化到实例（验收：检查高分子集的领域覆盖与独立验证收益。）；QK-Norm迁移做单因素验证（验收：监控logit极值、梯度与验证损失。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 思考模式RL/SFT预算与预训练三阶段分别登记。

## qwen35-omni

复核位置：PDF p.4 · §2.2 Audio Encoder；PDF p.5 · §2.3 Temporal Alignment；PDF p.7 · §3.1 Pre-training。

- 音频时间分辨率：音频filter-bank经4个Conv2D块下采样16倍，形成6.25Hz token；encoder用40M小时由Qwen3-ASR生成的音文对训练。 token速率决定时长与上下文预算映射。
- 时间戳对齐：音频每160ms有时间ID，视频按实际时间戳赋单调ID；音频另随机插入时间戳强化对齐。 不能用视频帧编号替代真实秒数。
- 训练分三段：先锁LLM训练视觉/音频编码器，再全参数32,768长度多模态训练，最终长上下文阶段。 阶段应登记可训练模块而不只登记token量。

可迁移：按真实时间审计音视频样本（验收：用跨模态事件定位测试时间漂移。）；分阶段解冻独立验收（验收：检查encoder语义对齐、文本能力与长音频理解。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 编码器音频小时数不直接换算为主干预训练token。

## moonlight-muon

复核位置：PDF p.3 · §2.2 Weight Decay；PDF p.6 · §3.1 Consistent Update RMS；Table1；PDF p.5 · Algorithm1 Distributed Muon。

- 长训权重漂移：800M/100B token 对照中，无衰减Muon早期快但权重和输出RMS持续增大；加入AdamW式衰减改善后期验证损失。 优化器只看早期下降速度可能选错。
- 形状校准：Muon理论更新RMS为1/√max(A,B)；按0.2√max(A,B)缩放学习率，相比只按hidden size缩放更适合非方矩阵。 MLP矩阵与attention矩阵不能用同一隐式更新幅度。
- 分布式完整矩阵：ZeRO-1分片动量，先reduce-scatter梯度，gather动量更新成完整矩阵做Newton-Schulz，再仅取本地更新分片。 对各分片独立正交化会改变优化器。

可迁移：比较优化器时联合调参并延长观察（验收：检查MLP/attention权重RMS及长训收益。）；把矩阵语义与分布式切片分开（验收：比较单卡与分片更新数值和额外通信时间。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 toy代码与报告分布式算法不是同一规模的性能证据。

## kimi-k2-paper

复核位置：PDF p.3 · §2.1 MuonClip；Algorithm1（p.4）；PDF p.3 · §2.1 Taming Muon with QK-Clip；PDF p.5 · §2.2.1 Knowledge Rephrasing；Discussion（p.6）。

- 裁剪发生时机：QK-Clip在optimizer更新后重缩放投影权重，当前步前反向保持不变；每头max logit超过阈值才干预。 与直接在前向soft-cap logits不同。
- MLA共享分支例外：head-specific qC/kC各乘√γh，qR乘γh，共享kR不动，避免一个异常头影响全部头。 稳定机制需匹配共享参数结构。
- 改写而非简单复读：知识数据采用多种风格/视角的合成改写，报告同时指出事实偏差、幻觉和跨域泛化仍是挑战。 增加token利用率须控制语义漂移。

可迁移：按head记录异常并在共享边界止步（验收：检查异常头占比、裁剪频率和基线能力回归。）；改写数据建立事实守恒检查（验收：检查独立知识测试及原文外幻觉率。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 agent轨迹SFT和RL不合并计入15.5T预训练。

## kimi-k25-paper

复核位置：PDF p.3 · §2.1 Native Multimodal Pre-training；PDF p.2 · §1；§2.2 Zero-Vision SFT；PDF p.10 · §3.3 Decoupled Encoder Process。

- 固定预算早融合控制：固定总视觉-文本token预算时，较低视觉比例从早期混合比末期集中视觉训练更好，采用全程恒定比例。 比较接入时间必须匹配总视觉暴露。
- 零视觉SFT消融：联合预训练后文本-only SFT激活视觉推理；加入人工设计视觉轨迹反而损害泛化。 视觉推理增益不必都来自视觉CoT示范。
- 视觉encoder独立平衡：DEP先对全局视觉输入做平衡forward，再执行主干并最后处理视觉backward，以缓解多模态大小差异。 按文本序列分配视觉计算会造成负载尾巴。

可迁移：视觉接入对照锁定总视觉token（验收：同时测文本保留与视觉泛化。）；先验收文本监督的跨模态转移（验收：检查人工轨迹是否降低分布外表现。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 已核对联合训练15T额外token与DEP；未逐项覆盖agent swarm RL。

## kimi-k3-paper

复核位置：PDF p.4 · §2.1 Kimi Delta Attention；PDF p.6 · §2.2 Block Attention Residuals；PDF p.10 · §2.5 Per-Head Muon。

- KDA状态更新：通道级decay先衰减递归状态，再以delta-rule写入；query/key经过ShortConv+Swish并归一化。 递归记忆的保留与写入是两项独立门控。
- 跨层残差分块：完整AttnRes需保留各层输出，算术成本相对可接受，但活跃输出存储和PP跨阶段通信昂贵；因此将层划成块。 跨深度连接首先可能受内存而非FLOPs限制。
- 按头Muon：对attention Q/K/V动量沿head维分割，分别Newton-Schulz正交化，而非对完整投影矩阵统一正交化。 优化器的矩阵分组也是架构假设。

可迁移：分清状态型与全局检索能力（验收：检查相同上下文长度下不同任务失效模式。）；优化器分组应纳入消融（验收：检查头间梯度尺度与后期验证表现。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 Quantile Balancing、LatentMoE与完整RL附录尚未穷尽。

## moonlight-toy-train

复核位置：MoonDataset._tokenize_texts / __getitem__；get_optimizer；Muon.adjust_lr_for_muon；zeropower_via_newtonschulz5。

- 数据缓存和切块：MoonDataset将所有文本编码后串接，缓存为dataset_name.bin，按512长度连续切片，长度向下取整。 数据源同名但tokenizer改变时缓存会过期。
- 矩阵参数白名单：除embed_tokens与lm_head外二维矩阵进入Muon，其他参数走内部AdamW；形状缩放为0.2√max(A,B)。 二维embedding不应该仅因维数被误分到Muon。
- 近似正交化：BF16 Newton-Schulz先Frobenius归一化，使用(3.4445,-4.7750,2.0315)五阶多项式，默认5次；注释明确不是精确UVᵀ。 近似迭代数与误差应独立验收。

可迁移：toy先检查缓存和参数覆盖（验收：确认无漏参、无重复，解码切块边界。）；对NS更新用数值参考（验收：检查更新RMS、奇异值范围和训练曲线。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方toy代码；静态核对，不声称执行大规模训练。 不能把toy默认batch与学习率当作Moonlight正式配方。

## kimi-k2-release

复核位置：§1 Model Introduction / Model Variants；§2 Model Summary；§3 Evaluation Results / Coding Tasks。

- 变体目的不同：Base面向自定义微调；Instruct是post-trained、无需长思考的reflex-grade聊天/agent版本。 不能用Instruct工具能力推断Base同样具备。
- 专家路由结构：结构表列61层（1个dense层）、384 routed experts、每token选8、1 shared expert与MLA。 活跃参数和总参数之间还包含共享和注意力部分。
- 能力口径含工具预算：发布表区分Agentless Coding与Agentic Coding，并区分Single Attempt与Multiple Attempts。 相同benchmark名称下仍有不同采样和工具成本。

可迁移：从Base建立微调因果链（验收：分别比较Base能力保留和聊天任务增益。）；评测表先拆尝试次数（验收：同时报成功率和总生成/执行预算。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方发布文本；非完整训练日志。 模型卡用于发布边界，预训练算法详见独立K2报告。

## kimi-k3-card

复核位置：§1 Key Features / New Architecture；§2 Model Summary / Precision；§1 Native Multimodality；§2 Modality。

- 结构的组合声明：卡片明确KDA、AttnRes和Stable LatentMoE组合，16/896专家激活。 2.5倍总体效率是组合结果，不能分配给单项。
- 量化感知训练披露：结构表列MXFP4 weights / MXFP8 activations并标明quantization-aware training。 发布精度不应反推出所有算子或状态同精度。
- 模态与窗口边界：简介声明text/images/video与1M上下文，结构表Modality显示Text, Image。 不同位置措辞需保留，视频可能经帧输入不能臆造独立视频编码器。

可迁移：为部署精度锁定卡片版本（验收：检查支持算子与数值回归。）；从原报告拆解组合效率（验收：只有匹配预算的消融才归因单项。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方模型卡；不代填未公开训练预算。 卡片比方法报告简略；模态措辞差异仅作披露边界。

## seed15vl

复核位置：PDF p.6 · §2.1.1 Seed-ViT Architecture；PDF p.9 · §2.2 Visual Knowledge；Table3；PDF p.8 · §2.1.3 Video Processing。

- 打包隔离与降采样：NaViT式将多图patch串接，但attention mask阻止不同图互看；输出经2×2平均池化再到MLP adaptor与LLM。 计算打包不应引入跨图语义泄漏。
- 长尾对照固定token：12B token预算下比较Random-46M、Max1k-46M与Max100-15M；更强限制常见概念改善稀有类但损害常见类。 平均分增加可能掩盖头部能力损失。
- 长视频降级策略：即使每帧最低128 token仍超编码上限时，对全视频均匀降帧，保留全程覆盖。 先减空间token与再减时间帧数有不同信息损失。

可迁移：打包mask做跨样本隔离检查（验收：检查mask边界和pooling前后的token对应。）；长尾采样必须分别报头部和尾部（验收：检查常见/罕见类别与整体均值。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 本轮聚焦ViT结构、长尾控制、视频预算；未覆盖77页全部任务。

## seed15thinking

复核位置：PDF p.4 · §2.1 Verifiable Tasks；PDF p.5 · §3 Reward Modeling；§3.2（p.6）；PDF p.7 · §4 Length-adaptive GAE。

- 任务生成器与验证器：每个可验证任务配置生成器与答案验证器，并按模型能力逐步调整难度。 难度变化是训练分布变化，需与算法收益区分。
- 奖励分工：可验证问题采用验证信号，非可验证问题训练reward model，不能把两者准确性视为相同。 错误奖励的来源和验收方法不同。
- 响应长度与优势估计：Length-adaptive GAE令λpolicy=1−1/(αl)，使短长序列的TD误差分布更均匀。 长输出不是只提高max length即可稳定训练。

可迁移：分开验收验证器和奖励模型（验收：检查误奖率、难度轨迹和泛化集。）；长短轨迹分桶监测优势（验收：检查奖励提升是否仅来自更长响应。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 与预训练的关联是底座后续可塑性和评估设计；RL token/rollout预算不并入预训练。

## bagel

复核位置：PDF p.5 · §2.3 Generalized Causal Attention；PDF p.10 · §3.3 Training Schedule；Table3；PDF p.12 · §4.2 Learning Rate；Fig.6。

- 广义因果边界：样本按模态切连续split，各split看此前split；text内部causal，vision内部bidirectional。 视觉块内部双向并不授权看到未来图文split。
- 冻结边界与阶段：alignment仅训练MLP connector，ViT/LLM冻结；pretraining加入QK-Norm，除VAE外参数可训练。 同一模型各阶段的可训练参数不同。
- 目标步长冲突：受控学习率实验中大LR让MSE更快收敛，小LR有利CE，因此对两目标设置不同权重。 联合训练总loss下降可能掩盖理解与生成竞争。

可迁移：按split而非单个模态写mask规范（验收：用最小图文序列检查泄漏和视觉块内双向。）；CE和MSE分别画曲线与验收（验收：检查一项改善是否以另一项退化为代价。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 多模态混合总量不等于纯文本token；未覆盖全部生成采样配置。

## veomni

复核位置：PDF p.4 · §3.1 Model-Centric Design；PDF p.5 · §3.2.1 Fully Sharded Data Parallel；PDF p.7 · §3.2.4 Device Mesh；Fig.4（p.6）。

- 模块协议：encoder/decoder继承HuggingFace PreTrainedModel及任务mixin，经统一接口注册、初始化和执行。 新模态接入应保持组件契约而非复制训练器。
- FSDP边界：FSDP对参数、梯度和优化器状态进行分片，其非侵入设计与模型结构解耦。 降低单卡状态显存与拆attention序列不是同一机制。
- 统一mesh组合：以全局device mesh组合n-D并行，避免手工维护多种process group；图示分别覆盖SP与EP通信。 并行维度的交叠关系需要显式一致。

可迁移：先写组件输入输出契约（验收：用相同样本对齐单卡与分布式输出/梯度。）；用mesh账本检查通信组（验收：检查数值一致性、通信量与负载尾延迟。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 本轮核对设计与并行方法段，未审查所有recipe zoo配置。

## seed2

复核位置：PDF p.5 · §3.1.1 Encyclo-K；PDF p.4 · §3.1 Fundamental Language Capacity；PDF p.7 · §3.3 Agentic Capacity。

- 知识掌握的组合评测：Encyclo-K从书提取原子知识并动态组合实例，支持zero-shot与few-shot以区分内化知识与上下文学习。 单一静态问答不能覆盖整书知识结构。
- 图任务token口径：报告明确Graphwalks采用自家tokenization pipeline，与OpenAI官方计数/评分设置不一致。 同名长上下文任务可有不同长度分母。
- agent环境过滤：排除参考解不通过、非确定、网络不稳定或异常磁盘等问题；Terminal-Bench2.0另排除三项并保留说明。 环境改动会改变测试集，需可追溯。

可迁移：用原子知识组合测继续预训练（验收：比较知识准确性与来源覆盖。）；评测过滤保留完整差异表（验收：重复运行稳定性与原协议结果并列。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 仅新增实际披露的评估方法；模型规模、训练token和系统配置保持未知。

## bagel-code

复核位置：Training Guide / Pre-training command；Pre-training / --max_latent_size；Fine-tuning command。

- 分布式入口：torchrun每节点8进程，入口train/pretrain_unified_navit.py，dataset_config_file指向example.yaml。 节点参数与数据配置是重现入口的一部分。
- 分辨率阶段开关：max_latent_size设置64，注释说明低分辨率预训练用32。 同样图像数量下latent token成本不同。
- 恢复与微调开关：微调例同时列auto_resume、resume-model-only、finetune-from-ema；expected_num_tokens10240与max_num_tokens11520。 加载模型、EMA权重与恢复优化器不是同一动作。

可迁移：恢复流程用状态清单验收（验收：检查首步LR、状态步数和权重哈希。）；按latent大小核算视觉预算（验收：检查溢出率、每步视觉token和吞吐。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结训练指南。 静态审查官方指南，未执行大规模torchrun；示例参数不替代论文正式配方。

## bagel-model-code

复核位置：Bagel.forward signature；Bagel.forward docstring / nested_attention_masks；Bagel.forward / ce_loss_indexes / mse_loss_indexes。

- 打包输入分离索引：forward接收packed_text_ids、packed_text_indexes、sample_lens和packed_position_ids，视觉token另有独立索引。 packed位置不是原始文本索引。
- 可见性独立描述：nested_attention_masks是各样本二维mask，0表示允许attention，负无穷表示屏蔽；另可传split_lens/attn_modes。 布尔mask约定不可凭库经验猜测。
- 目标位置独立：ce_loss_indexes与packed_label_ids指定文本监督，mse_loss_indexes用于生成视觉位置。 参与attention的token未必参与任一目标。

可迁移：用最小packed样本检查轴和索引（验收：检查目标数、mask图和打乱另一个样本后的不变性。）；CE与MSE各记有效分母（验收：改变padding后确认loss不因无效位置改变。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方实现的静态阅读。 仅审查冻结forward接口与相关目标路径；不把部署接口当生产预训练全流程。

## seedoss-card

复核位置：Key Features / Research-Friendly；Model Summary；Model Introduction；Key Features / Native Long Context。

- 数据变体控制：卡片明确合成instruction进入预训练可能影响后训练研究，因此发布包含与不包含instruction数据的预训练模型。 Base标签不保证数据完全没有指令结构。
- 基础架构披露：使用causal LM、RoPE、GQA、RMSNorm与SwiGLU。 可由卡片确认结构家族但不能恢复未披露超参数。
- 长度与目标用户：声明原生训练到512K，并说明主要优化国际化使用场景；总训练12T token。 域适配结论应带语言分布与实际长度边界。

可迁移：后训练研究选择明确的底座变体（验收：报告父检查点与同预算后的任务增益。）；长上下文验收超出单点检索（验收：记录长度、tokenizer和首尾位置表现。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结Base模型卡。 卡片总训练量不提供逐阶段采样比例；不臆造数据质量阈值。

## seedoss-instruct-card

复核位置：Usage / thinking_budget example；Usage / model.generate；Key Features / Research-Friendly；Enhanced Reasoning。

- 模板预算接口：示例tokenizer.apply_chat_template传thinking_budget=512，同时add_generation_prompt=True。 思考预算通过提示格式进入模型，不是optimizer训练参数。
- 输出上限独立：示例model.generate另设max_new_tokens=2048。 总输出上限与内部思考预算并不是同一个值。
- 变体来源边界：卡片同样说明发布带/不带instruction预训练版本，Instruct面向reasoning和agentic能力。 不能把指令模型评测当未对齐基座能力。

可迁移：预算评测锁定模板与上限（验收：画任务准确率与总生成token/延迟曲线。）；Base与Instruct分阶段验收（验收：分别报底座任务和指令任务变化。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结Instruct模型卡。 本条聚焦公开部署/评测接口，不将思考预算计入预训练。

## gpt4

复核位置：PDF p.2 · §2 Scope and Limitations of this Technical Report；PDF p.3 · §3.1 Loss Prediction；Fig.1；PDF p.4 · §3.2 Scaling of Capabilities on HumanEval。

- 不公开配方的边界：报告不披露架构（包括模型大小）、硬件、训练计算、数据集构造与训练方法等细节。 不得以外界猜测补齐训练账本。
- 低噪声外推目标：用未进入训练的内部代码库最终loss拟合小模型计算规模曲线，排除GPT-4再预测其最终loss。 独立holdout和预测冻结时间比事后拟合更有说服力。
- 任务预测的适用区间：HumanEval除15个最难题外按小模型表现分6个桶，训练完成前登记预测；最易桶出现GPT-4低于预测。 整体趋势不保证每个难度层都成立。

可迁移：训练前冻结损失预测（验收：比较最终loss与预登记预测，而非重拟合后的曲线。）；对任务能力按可测难度分桶（验收：分别检查各桶预测残差。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 只补实际披露的方法与局限，不编造GPT-4训练参数。

## gpt4o

复核位置：PDF p.2 · §2 Data and Training；PDF p.4 · §3.1 Evaluation Methodology；PDF p.5 · §3.1 Limitations of TTS-based Evaluation。

- 预训练过滤不充分：报告指出多数有效测试和缓解在预训练后进行，单靠预训练数据过滤无法处理细粒度上下文风险。 数据管道与后训练/评测各有职责。
- TTS评测桥接：用Voice Engine等TTS把已有文本任务转成语音；数学、代码、空白和符号格式可能丢失或不适合。 语音失败可能来自转换器而非被测模型。
- 合成音频覆盖限制：TTS测试不能充分覆盖语调、情绪、背景噪声和串音；文本转写还会漏掉输出音效等属性。 同样文字内容不等于同样音频任务。

可迁移：把TTS转换器纳入误差归因（验收：按转换失败与模型失败分别统计。）；建立真实音频维度回归集（验收：比较TTS集与真实录音集的差距。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 音频评测与安全后训练不计入预训练预算；不补写未公开网络或训练token。

## gpt5

复核位置：PDF p.5 · §1 Introduction；PDF p.5 · §1 Introduction / Router；PDF p.6 · §2 Model Data and Training。

- 系统路由不是专家路由：GPT-5由快速模型、深度推理模型与实时router组成；router按对话类型、复杂度、工具需求和显式意图选择模型。 该router不能解释成单个Transformer内的MoE门控。
- 路由训练信号：router持续使用用户切换模型、响应偏好率与测得正确性等真实信号更新。 评测系统版本会随路由更新而改变。
- 数据和推理监督披露：数据来自公开网络、合作来源及用户/训练者提供生成内容，含过滤流程；thinking系列通过RL学习推理。 数据来源类别不是配比，RL也不是初始预训练目标。

可迁移：系统评测同时锁定模型与路由版本（验收：分路由桶统计准确率、延迟和成本。）；将路由反馈与模型优化反馈分账（验收：检查router改善是否仅改变难题分配。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 只新增实际披露的系统方法，不把服务router当预训练MoE。

## gptoss

复核位置：PDF p.5 · §2.2 Architecture / Mixture-of-Experts；PDF p.5 · §2.2 Attention；PDF p.5 · §2.1 Quantization。

- 门权重归一化范围：120b有128 experts，20b有32；均Top-4，softmax只在被选专家上归一化。 与全专家softmax后截断的缩放不同。
- 注意力可不读取token：交替128窗口与dense层；64 query heads、8KV heads；softmax分母有学习bias，使头可以不给任何token分配注意力。 窗口长度和模型支持上下文不能混淆。
- 量化阶段与对象：后训练阶段把MoE权重量化为MXFP4（4.25bit/参数），MoE占90%以上；不是声明初始预训练全图FP4。 部署权重精度不等于梯度和optimizer状态精度。

可迁移：重现router先匹配softmax范围（验收：检查门权重和、logits误差与专家负载。）；量化成本按组件拆分（验收：以实际checkpoint与长上下文峰值显存验收。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 模型卡未披露完整预训练数据/预算；不据可下载权重倒推所有训练精度。

## instructgpt

复核位置：PDF p.7 · §3.2 Dataset；PDF p.9 · §3.5 Reward Modeling；PDF p.8 · §3.3 Human Data Collection；§4.1（p.12）。

- 三种数据承担不同目标：约13K示范用于SFT，比较排序用于RM，无人工标签的prompt用于PPO；不是同一数据集反复改名。 每阶段监督来源与样本分母不同。
- 奖励零点规范化：RM目标对整体平移不变，RL前加bias使labeler示范的平均reward为0。 奖励数值尺度/零点会影响后续优化解释。
- 独立标注者控制：另招未贡献训练数据的labelers评估，观察到偏好增益仍保持。 避免仅拟合原训练标注者的判断。

可迁移：对齐验收同时看偏好与底座任务（验收：检查偏好提升是否伴随通用任务损失。）；用未参与训练的评审组复核（验收：分别报两组胜率和分歧。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 该文为后训练方法，纳入以解释预训练底座后续目标及能力保留；不混算token。

## palm

复核位置：PDF p.5 · §2 Model Architecture；No Biases（p.6）；PDF p.8 · §4.1 Training Infrastructure；PDF p.11 · §5.1 Training Instability。

- 并行层结构：同一归一化输入并行计算attention与MLP再加到残差，替代串行依赖；多数dense与layernorm不用bias以改善稳定性。 改层依赖会改变融合与通信可重叠空间。
- 跨pod映射：单Python client向两个pod各分一半batch，各pod内执行模型/数据并行，再同步梯度。 跨pod的数据并行与pod内模型切分有不同通信形态。
- 梯度裁剪不能杜绝spike：540B训练约20次loss spike；回滚到约100步前并跳过200–500批次可缓解，但未确定原则性原因。 恢复成功不是证明数据是根因。

可迁移：回滚记录必须保存数据与硬件轨迹（验收：检查同批数据在同/异硬件上能否复现。）；跨pod先画collective边界（验收：比较有效训练吞吐与尾部同步时间。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 本轮核对架构、系统和失败控制，未穷尽87页所有任务与数据附录。

## palm2

复核位置：PDF p.8 · §2 Compute-Optimal Scaling；Fig.1；PDF p.9 · §2 Discussion；PDF p.9 · §3 Training Dataset。

- 固定计算对照：报告在多个计算预算下改变参数量与训练token，检查compute-optimal参数趋势。 需要实际等FLOPs对照而非只比模型大小。
- 目标函数不一致：明确指出训练loss最优不必然使任务表现最优，还需考虑训练吞吐和服务延迟。 低loss不能作为所有产品决策的唯一代理。
- 多语混合扩大：数据含web、books、code、math、conversation，提高非英语比例并开展去重和质量过滤。 多语能力结果应与混合变化关联但不等同单项因果。

可迁移：为模型尺寸选择画多目标曲线（验收：检查同一最低loss点是否也满足服务约束。）；多语增量先审计语言覆盖（验收：避免英语均值掩盖低资源退化。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 不凭未公开规模填入预算；只保留公开对照与数据设计原则。

## gemini1

复核位置：PDF p.5 · §3.1 Training Infrastructure；PDF p.6 · §3.2 Training Dataset；PDF p.4 · §2 Model Architecture / Table1。

- 硬件错误检测：规模下预期每一两周出现SDC；用deterministic replay隔离错误计算，并主动扫描空闲机器与热备。 训练平稳并不等于硬件计算始终正确。
- 混合与去污染：训练前搜索并移除evaluation数据，小模型消融确定最终混合与权重，训练末期提高域相关数据比重。 训练顺序属于配方，去污染要在采样之前落实。
- 小模型并非同配方缩小：Nano从更大Gemini蒸馏，部署用4bit；不能当成Ultra从头训练的等比例缩放。 同一家族不同尺寸可能监督目标不同。

可迁移：将确定性重放用于SDC归因（验收：检查同输入结果是否只在特定硬件异常。）；小模型配比实验记录阶段（验收：对比静态混合与阶段混合的多模态回归。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 不补写Gemini Ultra参数、token或私有配比；蒸馏与原生预训练分开。

## gemini15

复核位置：PDF p.6 · §3 Model Architecture / Gemini1.5 Flash；PDF p.7 · §4 Training Infrastructure and Dataset；PDF p.11 · §5.2.1.1 Long Context Language Modeling。

- 尺寸对应不同机制：Pro是稀疏MoE，Flash并行计算attention与FFN，并从Pro在线蒸馏，采用高阶预条件优化。 家族成员不是只改层数。
- 预训练与对齐数据分账：多4096芯片TPUv4 pod跨数据中心训练，多模态/多语预训练含web/code/image/audio/video；instruction阶段用配对响应与偏好。 跨模态来源存在不意味着知道其采样权重。
- 长上下文曲线的有效域：长文档loss随长度的power-law拟合至约1M token，代码约2M较准确，更长代码区间出现变化。 支持窗口上限和稳定收益区间不同。

可迁移：长上下文验收测连续loss与离散任务（验收：观察收益饱和或转折，避免只看needle单点。）；蒸馏模型评估锁定教师来源（验收：用同工具和上下文设置比较质量/成本。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 本轮聚焦架构、训练范围和长程loss；未覆盖154页全部任务。

## gemini25

复核位置：PDF p.3 · §2.1 Model Architecture / Distillation；PDF p.4 · §2.2 Training Data；PDF p.5 · §2.3 Training Infrastructure。

- 稀疏教师目标：Flash及以下用词表k-sparse分布近似教师下一token分布；仍使训练数据吞吐/存储增加约k倍。 蒸馏减少学生推理成本却增加训练数据成本。
- 数据管道变动：预训练继续使用多模态/多语数据，并引入改进过滤和去重；instruction数据经过收集与审核。 具体过滤阈值未公开，不能从总质量结论反推。
- 恢复成本披露：remote python监控straggler和SDC；运行93.4%时间做TPU计算，约4.5%计算步用于调试重放/回滚。 硬件计算时间和有效新训练进展不同。

可迁移：蒸馏账本包含教师分布I/O（验收：对比质量收益与数据管道是否成为瓶颈。）；训练利用率分开报重放（验收：核对有效token进展与总计算时间。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 精确预训练规模与私有数据配比未知；Deep Think推理预算不并入预训练。

## gemma2

复核位置：PDF p.2 · §2 Model Architecture / Local Sliding Window and Global Attention；PDF p.2 · §2 Logit Soft-Capping；PDF p.3 · §3.2 Knowledge Distillation；Table7（p.5）。

- 局部全局交替：交替局部滑窗与全局attention，局部窗口4096，全局上下文8192。 窗口大小不是整个模型最长输入长度。
- 软截断公式：attention和最终logit采用soft_cap·tanh(logit/soft_cap)，限制范围但保留平滑梯度。 它与硬裁剪或QK权重裁剪不同。
- 教师概率监督：较小模型以teacher每token分布为目标最小化交叉熵，而非只监督原文硬标签；报告比较蒸馏和从头训练。 读入token相同但监督信息量不同。

可迁移：等读入token比较蒸馏与硬标签（验收：比较验证loss和下游任务，注明监督目标。）；soft-cap验证数值与任务共同变化（验收：检查梯度、损失和长程注意力退化。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议 不把Gemma2结果当作Gemma3跨代上下文扩展因果证据。

## deepseek-dualpipe

复核位置：README.md upstream L3–11 / Schedules；README.md upstream L24–31 / Pipeline Bubbles and Memory Usage；README.md upstream L47 / Usage。

- 双向调度示例：README用8个PP rank、两个方向各20 microbatch展示调度，并将反向方向标为对称。 microbatch数和调度方向是时序分析输入。
- 内存对照：同PP stages比较中DualPipe每设备参数2倍、activation为PP+1，而1F1B参数1倍、activation为PP。 减少bubble会改变参数放置和显存需求。
- 并非开箱全重叠：官方说明实际应用必须为具体module实现custom overlapped_forward_backward。 只有调度器代码不能自动使任意模型通信重叠。

可迁移：先算内存再选流水线方案（验收：用峰值显存和实际step time共同验收。）；为真实module实现重叠再谈收益（验收：检查通信是否仍在关键路径及反向梯度一致性。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码快照；未执行多节点profile。 只描述冻结代码和README，不能把示例调度视为所有规模已验证。

## deepseek-deepep

复核位置：README.md upstream L19–26 / News；README.md upstream L21 / Expert load balancing；README.md upstream L19；L304–309 / BucketBuffer。

- 版本后端变更：V2重构使用NCCL Gin；V2.3声明移除V1 API与NVSHMEM后端，因此旧安装要求不能直接套用。 通信库名称相同不代表接口与依赖稳定。
- 冗余专家的梯度语义：lb_prefetch_weights预取专家权重和量化scale；lb_reduce_grads在反向把冗余专家FP32梯度累加到原专家。 复制专家负载均衡必须保持更新一致。
- 对称缓冲区计划：BufferAllocator在创建buffer前规划对称tensor分配；BucketBuffer普通用法要求输入位于其自身storage。 普通PyTorch tensor与通信buffer视图不能混用假设。

可迁移：将版本与内存所有权写进集成契约（验收：测试重分配、图捕获与跨rank布局一致性。）；冗余专家检查权重和梯度同步（验收：和无复制参考比较一次更新及负载尾延迟。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码快照；静态复核。 本轮只核对README接口和版本差异；不把新API当历史预训练配方。

## deepseek-deepgemm

复核位置：README.md upstream L80–82 / Grouped GEMMs contiguous；README.md upstream L84；README.md upstream L86–90 / Grouped GEMMs masked。

- 前向M轴分组：contiguous grouped GEMM只在M轴分组，N/K固定；把各专家不同token数拼接，expert段需按M block对齐。 它依赖同形专家，不是任意形状batched GEMM。
- 权重反向K轴分组：k_grouped_fp8_gemm_tn_contiguous针对MoE权重反向，固定M/N而沿K分组。 前向与wgrad的归约轴/布局不同。
- 解码masked布局：CUDA graph解码时CPU不知道各专家token数，用mask只算有效部分，可衔接DeepEP low-latency输出。 服务动态shape控制与训练前向布局属于不同路径。

可迁移：按算子语义选择grouped API（验收：小尺寸逐专家参考对比结果和梯度。）；训练与解码分开选布局（验收：检查空专家、极端负载和mask边界。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码README；无多GPU执行。 冻结快照的SM/CUDA要求属于该版本；未把新内核追溯为历史生产训练。

## deepseek-flashmla

复核位置：README.md upstream L3；L25–27 / Breaking change；README.md upstream L43–49 / Fused kernel；README.md upstream L142–151 / FP8 FP4 KV Cache Format。

- 明确破坏兼容：2026-09-30版移除Hopper及V3/V3.2/V4.0支持并更改FP8/FP4 KV格式；旧模型需切历史commit。 不能拿当前README给旧模型部署或倒推训练栈。
- 融合有权重变换前提：融合Q-norm、Q-RoPE、attention、O-RoPE与FP8 cast；Q-norm仅V4需要，CUDA需预先permute q_b_proj/wv_proj权重。 融合收益需要正确的权重布局迁移。
- 缓存格式即接口：V4.1 FP8每token528 bytes含512数据+16 scales；FP4为288 bytes且仅可用于extra_k_cache，decode不接受BF16 KV。 主KV和额外压缩KV有不同精度约束。

可迁移：缓存ABI与模型版本一起锁定（验收：对比参考attention输出、长上下文与MTP路径。）；测融合前后完整调用链（验收：检查数值误差、寄存器spill和总延迟。）。

范围与待查：逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码快照。 仅审查冻结README列出的版本与KV约束；不将推理kernel性能转写成预训练效率。

## 结构验证

47/47 assigned sourceId 完全匹配且无重复；141 条正文细节、94 条迁移经验；每条迁移含适用场景、操作、验收、限制与证据。所有章节 ID 属于现有20章，PDF页码均存在于冻结text-index，11个官方非PDF文本均已核对文件存在。类型检查在关闭仓库现有未使用符号检查后通过；默认 tsc 当前受 ArchitecturePlate.tsx 既有未使用导入/声明阻断，未修改该文件。
