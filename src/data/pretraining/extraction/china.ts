import type { EvidenceRef, Fact } from '../types'
import type { ExtractionRecord, RecipePatch, SourceExtractionAudit } from './types'

const cite = (sourceId: string, page: number, locator: string): EvidenceRef => ({ sourceId, page, locator })
const g13 = (page: number, locator: string) => cite('glm-130b-paper', page, locator)
const g4 = (page: number, locator: string) => cite('chatglm-paper', page, locator)
const g45 = (page: number, locator: string) => cite('glm-45-paper', page, locator)
const g5 = (page: number, locator: string) => cite('glm-5-paper', page, locator)
const m01 = (page: number, locator: string) => cite('minimax-01-paper', page, locator)
const m1 = (page: number, locator: string) => cite('minimax-m1-paper', page, locator)
const m2 = (page: number, locator: string) => cite('minimax-m2-paper', page, locator)
const moon = (page: number, locator: string) => cite('moonlight-muon', page, locator)
const k2 = (page: number, locator: string) => cite('kimi-k2-paper', page, locator)
const k25 = (page: number, locator: string) => cite('kimi-k25-paper', page, locator)
const k3 = (page: number, locator: string) => cite('kimi-k3-paper', page, locator)
const m25Config = { sourceId:'minimax-m25-config', locator:'config.json · head_dim / rotary_dim / qk_norm_type / quantization_config / num_mtp_modules' }

const glm130 = ['focus-glm-130b']
const glm4 = ['focus-glm4-9b-chat-1m']
const glm45 = ['focus-glm45-base']
const glm45Both = [...glm45, 'focus-glm45-air']
const glm5 = ['focus-glm5']
const text01 = ['focus-minimax-text01']
const vl01 = ['focus-minimax-vl01']
const minimax1 = ['focus-minimax-m1-40k', 'focus-minimax-m1-80k']
const minimax2 = ['focus-minimax-m2']
const minimax25 = ['focus-minimax-m25']
const moonlight = ['focus-moonlight-base']
const kimi2 = ['focus-kimi-k2-base']
const kimi2Both = [...kimi2, 'focus-kimi-k2-instruct']
const k2Card = { sourceId:'kimi-k2-release', locator:'Model Variants / Model Summary · Vocabulary Size' }
const kimi25 = ['focus-kimi-k25']
const kimi3 = ['focus-kimi-k3']

const priorDetails: Record<string, { novelty: 'structured' | 'expanded'; priorLocation: string }> = {
  'g13-init': { novelty:'expanded', priorLocation:'档案 glm-deepnorm-egs 的初始化方法' },
  'g13-bf16-transition': { novelty:'expanded', priorLocation:'档案 glm-deepnorm-egs 的 BF16 显存对照' },
  'g13-mip-switch': { novelty:'expanded', priorLocation:'GLM-130B 比较 · data 的 MIP 来源' },
  'g13-tokenizer-unigram': { novelty:'expanded', priorLocation:'GLM-130B 比较 · tokenizer' },
  'g4-ffn-compensation': { novelty:'expanded', priorLocation:'档案 glm-chatglm-data 的 GLM-4 GQA / QKV 描述' },
  'g45-seq-balancing': { novelty:'structured', priorLocation:'档案 glm-45-muon-routing 的路由事实' },
  'g45-reg': { novelty:'expanded', priorLocation:'档案 glm-45-muon-routing 的 Muon 矩阵范围与比较 optimizer' },
  'g45-cosine-control': { novelty:'expanded', priorLocation:'档案 glm-45-muon-routing 的早期调度试验' },
  'g5-mla-score': { novelty:'expanded', priorLocation:'档案 GLM-5 的 MLA / Muon Split 消融' },
  'g5-mla-dim': { novelty:'expanded', priorLocation:'档案 GLM-5 的 MLA / Muon Split 消融' },
  'g5-mtp-three': { novelty:'structured', priorLocation:'档案 glm-5-mtp-sharing 的共享深度和接受长度' },
  'g5-dsa-warmup': { novelty:'structured', priorLocation:'档案 glm-5-dsa 的旗舰热身' },
  'g5-dsa-lr-complete': { novelty:'expanded', priorLocation:'档案 glm-5-dsa 已给 5e-3 峰值；本轮补 2e-4 终点与联合适配 1e-5' },
  'g5-dsa-adapt': { novelty:'expanded', priorLocation:'档案 glm-5-dsa 的旗舰联合适配' },
  'g5-flash-dsa': { novelty:'structured', priorLocation:'档案 glm-5-dsa 的 GLM-4.7-Flash 对照' },
  'g5-output-chunk': { novelty:'structured', priorLocation:'档案 glm-5-pipeline 的输出分块说明' },
  'g5-mtp-placement': { novelty:'structured', priorLocation:'档案 glm-5-pipeline 的 MTP 尾部放置' },
  'g5-offload': { novelty:'expanded', priorLocation:'档案 glm-5-pipeline 的按层卸载和总线竞争' },
  'm01-batch-turns': { novelty:'structured', priorLocation:'档案 minimax-01-curriculum 的全局提批节点' },
  'm01-grad-norm': { novelty:'expanded', priorLocation:'档案 minimax-01-curriculum 的异常梯度与学习率日程' },
  'm01-aux': { novelty:'structured', priorLocation:'档案 minimax-01-balance 的 0.01 辅助项' },
  'm01-routed-mesh': { novelty:'expanded', priorLocation:'档案 minimax-01-balance 的并行网格' },
  'm01-router-counts': { novelty:'structured', priorLocation:'档案 minimax-01-balance 的跨 EP 路由计数' },
  'm01-varlen-offset': { novelty:'expanded', priorLocation:'档案 minimax-01-long-parallel 的 Varlen Ring' },
  'm01-lasp-varlen': { novelty:'expanded', priorLocation:'档案 minimax-01-long-parallel 的 LASP+ 和 minimax-lightning-kernels 的训练块大小' },
  'm01-long-ratios': { novelty:'expanded', priorLocation:'档案 minimax-01-curriculum 与 Text-01 比较 · tokens / extendedContext' },
  'm01-long-qa': { novelty:'expanded', priorLocation:'档案 minimax-01-curriculum 的长问答混入' },
  'm01-vl-res': { novelty:'expanded', priorLocation:'VL-01 比较 · tokenizer 的分片与缩略图' },
  'm01-vl-vit-pairs': { novelty:'expanded', priorLocation:'档案 minimax-vl-stages 的视觉塔分辨率与图文对' },
  'm01-vl-align': { novelty:'expanded', priorLocation:'档案 minimax-vl-stages 的 80B 视觉对齐' },
  'm01-vl-inst': { novelty:'structured', priorLocation:'档案 minimax-vl-stages 的视觉指令与 20:1 文本混入比' },
  'm1-aux-adjust': { novelty:'structured', priorLocation:'档案 minimax-m1-continual 的辅助损失和微批说明' },
  'm1-four-context': { novelty:'expanded', priorLocation:'档案 minimax-m1-continual 的四档续训窗口' },
  'm1-pretrain-domain': { novelty:'structured', priorLocation:'档案 minimax-m1-continual 的续训与冷启动域比例' },
  'm2-token-split': { novelty:'expanded', priorLocation:'MiniMax-M2 比较 · tokens / context 的总量与最大窗口' },
  'm2-router': { novelty:'expanded', priorLocation:'档案 minimax-m2-moe-mtp 的 sigmoid 路由与专家 bias' },
  'm2-grain-control': { novelty:'expanded', priorLocation:'档案 minimax-m2-moe-mtp 的细粒度专家试验' },
  'm2-mtp-control': { novelty:'expanded', priorLocation:'档案 minimax-m2-moe-mtp 的 MTP 试验' },
  'm2-swa-lc': { novelty:'expanded', priorLocation:'档案 minimax-m2-full 的 128K/32K RULER-CWE' },
  'm2-swa-sft': { novelty:'expanded', priorLocation:'档案 minimax-m2-full 的 IFBench 反例' },
  'm2-mtp-frozen': { novelty:'structured', priorLocation:'档案 minimax-m2-moe-mtp 的训练与冻结顺序' },
  'm25-config-head': { novelty:'expanded', priorLocation:'M2.5 比较 · attention / architecture' },
  'm25-config-quant': { novelty:'expanded', priorLocation:'M2.5 比较 · precision' },
  'moon-ns': { novelty:'expanded', priorLocation:'档案 kimi-muon-spectral 的约五次迭代' },
  'moon-rms-shape': { novelty:'expanded', priorLocation:'档案 kimi-muon-spectral 的 RMS 形状公式和矩阵参数分配' },
  'moon-dp-volume': { novelty:'expanded', priorLocation:'档案 kimi-moonlight-distributed 的 BF16 正交化' },
  'moon-schedule-steps': { novelty:'expanded', priorLocation:'档案 kimi-moonlight-distributed 的初始热身' },
  'k2-active-exact': { novelty:'expanded', priorLocation:'K2-Base 比较 · activeParameters 的摘要近似' },
  'k2-qk-rescale': { novelty:'structured', priorLocation:'档案 kimi-k2-qkclip 的 γ 与内容/旋转分量' },
  'k25-vit-loss': { novelty:'structured', priorLocation:'档案 kimi-k25-native-resolution 和 K2.5 视觉衔接阶段' },
  'k25-mid-yarn': { novelty:'expanded', priorLocation:'档案 K2.5 图文联合预训练和中训阶段' },
  'k3-vision-downsample': { novelty:'expanded', priorLocation:'Kimi K3 比较 · tokenizer 的视觉 patch' },
  'k3-schedule-control': { novelty:'expanded', priorLocation:'档案 kimi-k3-train-boundary 的独立 LR 曲线搜索' },
  'k3-kcp-fragments': { novelty:'expanded', priorLocation:'档案 kimi-k3-kda 的仿射状态前缀扫描' },
  'k3-activation-dtypes': { novelty:'expanded', priorLocation:'档案 kimi-k3-train-boundary 和 kimi-k3-situ 的预训练精度叙述' },
  'k3-kda-bf16': { novelty:'expanded', priorLocation:'档案 kimi-k3-kda 的 decay 下界概述' },
  'k3-moon-ep-static': { novelty:'expanded', priorLocation:'档案 kimi-k3-qb 的 S×K 通信缓冲' },
}

const correctedDetails: Record<string, string> = {
  'g13-fp32-softmax': 'GLM-130B 比较 · precision 的 FP16 前后向缺少 FP32 例外',
  'g5-head-dim-correction': 'GLM-5 比较 · attention 将 V 头维写作整个 MLA 头维',
  'g5-depth-table': 'GLM-5 比较 · architecture 仅收录 §2.1 的层数，遗漏表 10 的不同分项口径',
}

function detail(
  id: string, organization: ExtractionRecord['organization'], modelIds: string[], domain: ExtractionRecord['domain'],
  gap: ExtractionRecord['gap'], topic: string, value: string, scope: string, explanation: string, ...evidence: EvidenceRef[]
): ExtractionRecord {
  const novelty = gap === 'correction'
    ? { novelty:'corrected' as const, priorLocation:correctedDetails[id] }
    : priorDetails[id] ?? { novelty:'new' as const }
  return { id: `audit-cn-${id}`, organization, modelIds, domain, gap, topic, value, scope, explanation, evidence, kind:'reported', ...novelty }
}

const glmRecords: ExtractionRecord[] = [
  detail('g13-adam-epsilon','glm',glm130,'optimization','missing-detail','AdamW 数值稳定项','ε=1e-8','GLM-130B 基础预训配置','ε 给自适应分母提供下限，需与动量、衰减和裁剪一起复现。',g13(48,'表 11 · adam_eps')),
  detail('g13-lr-samples','glm',glm130,'optimization','missing-detail','按累计样本计的学习率曲线','warm-up 样本 1,098,632；余弦衰减样本设置 197,753,905；最低 LR 8e-6','GLM-130B 调度器配置','调度计数的是累计样本，期间全局批会变化。',g13(48,'表 11 · lr_warmup_samples / lr_decay_samples / min_lr')),
  detail('g13-microbatch','glm',glm130,'systems','missing-detail','每卡流水线微批与提批粒度','micro_batch_size=1；全局批从 192 开始按 24 递增；ramp-up 5,493,164 样本','GLM-130B 表 11 发布配置','单卡微批决定一份激活的规模，全局提批通过增加累积量完成。',g13(48,'表 11 · micro_batch_size / rampup_batch_size')),
  detail('g13-dp-shard','glm',glm130,'systems','missing-detail','DP 分组和优化器分片','DP24，ZeRO-1，NCCL；激活按单层重算，并启用 partition_activations','GLM-130B 768 卡生产配置','优化器状态按副本切分，激活重算单独控制流水线显存。',g13(48,'表 11 · data_parallel_size / zero_stage / checkpoint_num_layers')),
  detail('g13-init','glm',glm130,'stability','missing-detail','DeepNorm 缩放初始化的具体矩阵','FFN、V 和输出投影 Xavier 正态乘 (2N)^−1/2；bias 全为 0；表中 init_method_std=0.0052','GLM-130B；N=70','缩小指定分支的初始权重，使初始深层残差更新更平缓。',g13(4,'§2.1 Layer Normalization'),g13(48,'表 11 · init_method_std / num_layers')),
  detail('g13-fp32-softmax','glm',glm130,'precision','correction','训练中的 FP32 注意力 softmax','Apex O2 用 FP16 前后向与 FP32 主权重和优化器状态，注意力 softmax 设 FP32；成功启用后移除 PB-Relax','GLM-130B 训练算子精度例外','将 softmax 升精度有助于处理大注意力分数，省去 PB-Relax 对整张分数矩阵的额外操作。',g13(5,'§3 Mixed-Precision'),g13(48,'表 11 · attention_softmax_in_fp32'),g13(54,'图 21 · 2022.5–6')),
  detail('g13-loss-scale','glm',glm130,'precision','missing-detail','FP16 动态损失缩放','初始 scale=65,536、最小=1，window=2,000、hysteresis=2，loss_scale=0','GLM-130B 混精配置','动态缩放帮助窄精度表示小梯度，检测到溢出时可以退回更小比例。',g13(48,'表 11 · initial_loss_scale / min_loss_scale / loss_scale_window / hysteresis')),
  detail('g13-resume-seed','glm',glm130,'stability','missing-detail','流水线随机状态与输入标签错位','不同 PP 阶段的数据加载种子未统一，导致输入与标签不匹配及训练发散；早期断点恢复也发现加载器种子状态未妥善保存','GLM-130B 开发试跑','相同优化器和权重也需要读到相同样本；检查恢复后的样本序列可发现这类故障。',g13(54,'图 21 · 2022.3–4')),
  detail('g13-outlier-profile','glm',glm130,'precision','missing-detail','激活异常值的两个统计口径','跨位置和层可涉及约 30% 特征维度；例中单个隐状态 99.98% 坐标低于 6，两个极端维度达 50 甚至超过 100','GLM-130B 已训练模型的激活量化分析','异常维度的并集可以很大，但每个隐状态内部极端值仍较稀少，二者关系决定量化时分解矩阵是否划算。',g13(27,'附录 B.6、图 12'),g13(28,'附录 B.6、图 13')),
  detail('g13-tokenizer-unigram','glm',glm130,'data','missing-detail','双语 Unigram 词表和换行','icetk 文本部分用 SentencePiece Unigram 在 25GB 中英均分语料上拟合；训练使用后 130,000 项；换行映射到 20,004','GLM-130B 文本分词','保留换行使代码和文档布局可预测，单独训练双语词表可为汉字和英文保留容量。',g13(23,'附录 B.1'),g13(24,'附录 B.1'),g13(54,'图 21 · 2022.2')),
  detail('g13-mip-switch','glm',glm130,'data','missing-detail','生产多任务数据约 23K 步更正','早期误混入 T0 零样本迁移组并漏掉 DeepStruct，约第 23,000 步更正；报告估计每个数据集约 36% 的样本被看到','GLM-130B 附录 C.1；后续继续训练','更正前读取过的迁移任务仍会影响后续测分口径。',g13(32,'附录 C.1、表 12')),
  detail('g4-ffn-compensation','glm',glm4,'architecture','missing-detail','GQA 节约的参数移到 FFN','FFN 中间宽设为 10/3 × hidden size；只在 QKV 投影保留 bias','ChatGLM 报告 GLM-4 家族架构','减少 KV 投影参数后，扩大 FFN 以维持模型规模，同时缩短推理 KV 缓存。',g4(5,'§2 Architecture')),
  detail('g45-widths','glm',glm45Both,'architecture','missing-detail','两款模型的主干与 FFN 宽度','GLM-4.5 hidden/dense FFN/MoE FFN 为 5120/12288/1536；Air 为 4096/10944/1408','GLM-4.5 表 1 主模型与 Air','在保持同样查询头数时，改变主干与单专家宽度可以调节每层的激活计算。',g45(3,'表 1 · Hidden Dim / Intermediate Dim')),
  detail('g45-seq-balancing','glm',glm45,'architecture','missing-detail','序列级路由均衡损失系数','序列级辅助均衡 λ=0.0001；专家偏置更新率 15T 前为 0.001，之后为 0','GLM-4.5 §2.4 生产配方','即使全局负载接近平均，单条序列仍可能挤向少量专家，辅助项约束这一更局部的偏差。',g45(5,'§2.4 Hyper-Parameters')),
  detail('g45-reg','glm',glm45,'optimization','missing-detail','预训正则化与 Muon 参数分配','WD=0.1、dropout=0；词嵌入、bias、RMSNorm 权重排除在 Muon 更新之外','GLM-4.5 §2.4','向量和标量参数与矩阵的更新规则分开，避免把矩阵方向约束套到所有参数。',g45(5,'§2.4 Hyper-Parameters')),
  detail('g45-cosine-control','glm',glm45,'evaluation','missing-ablation','早期学习率曲线对照的评价口径','早期 WSD 在 SimpleQA 和 MMLU 上低于 cosine；报告未列两组分数和受控预算','GLM-4.5 前期实验，生产采用 cosine','这项观察支持报告的调度选择，绝对分差仍无从核算。',g45(5,'§2.4 Hyper-Parameters')),
  detail('g45-tokenizer-size','glm',glm45,'data','missing-field','GLM-4.5 词表大小','151,552 项','GLM-5 报告附录 A 对比中明确列出的 GLM-4.5 主模型列','词表维度影响 embedding 和输出层的形状，词表大小本身未给出分词算法。',g5(36,'附录 A、表 10 · Vocabulary Size')),
  detail('g5-main-lr','glm',glm5,'optimization','missing-field','GLM-5 主预训学习率','从 0 热身到 2e-4，余弦降到 4e-5 至预训结束','GLM-5 生产预训练，报告附录 A','基座峰值和结束值和 GLM-4.5 有差别，需单独引用正式设置。',g5(36,'附录 A · Hyper-Parameters')),
  detail('g5-mid-lr','glm',glm5,'optimization','missing-field','GLM-5 中训学习率','中训从 4e-5 线性降至 1e-5','GLM-5 生产中训','主预训是余弦曲线，到长文本中训后切换成线性。',g5(36,'附录 A · Hyper-Parameters')),
  detail('g5-dsa-lr-complete','glm',glm5,'optimization','missing-detail','DSA 适配两段的完整 LR','索引器热身 5e-3→2e-4；联合稀疏适配用固定 1e-5','GLM-5 中训后的 DSA 生产适配','索引器独立训练的峰值与联合适配的低恒定学习率分别服务于不同可训练参数。',g5(36,'附录 A · Hyper-Parameters'),g5(6,'§2.1.1 Continued Pre-Training with DSA')),
  detail('g5-recipe-transfer','glm',glm5,'optimization','missing-detail','附录明确引用 GLM-4.5 超参','沿用 GLM-4.5 的 Muon、cosine 和 batch warm-up；附录说明其余超参同 4.5，单列 GLM-5 的学习率例外','GLM-5 附录 A 对 GLM-4.5 §2.4 的显式引用','允许读出来源明确的继承关系，同时将缺少独立数值表的实现细节标明。',g5(36,'附录 A · Hyper-Parameters'),g45(5,'§2.4 Hyper-Parameters')),
  detail('g5-head-dim-correction','glm',glm5,'architecture','correction','GLM-5 的 QK、V 和索引器头维','MLA 64 头，QK 头维 192、V 头维 256，Q/KV LoRA 2048/512；DSA 索引器 32 头、头维 128','GLM-5 表 10 正式架构，区别于表 1 的筛选变体','QK、V 和轻量索引器会调用不同矩阵形状，分开可正确核算点积和状态成本。',g5(36,'附录 A、表 10 · QK Head Dim / V Head Dim / Indexer')),
  detail('g5-depth-table','glm',glm5,'architecture','correction','正文与架构表的层数口径','正文称 80 层；表 10 分项列 3 稠密 +75 MoE、另计 1 MTP；主干宽 6,144、稠密 FFN 12,288、MoE FFN 2,048','GLM-5 固定报告版本的两处原文','架构分项直接对应模型配置；两处层数未给统一定义，保留各自口径。',g5(4,'§2.1 Model size scaling'),g5(36,'附录 A、表 10 · Dense / MoE / MTP Layers')),
  detail('g5-tokenizer-size','glm',glm5,'data','missing-field','GLM-5 词表大小','154,880 项','GLM-5 表 10 正式架构','词表大小可用于估算 embedding 和输出矩阵开销。',g5(36,'附录 A、表 10 · Vocabulary Size')),
  detail('g5-mla-score','glm',glm5,'evaluation','missing-ablation','Muon Split 的 MLA 对照分数','MLA→MLA+Split：MMLU 61.5→62.5、BBH 48.9→51.8、HumanEval 33.5→36.7、GSM8K 46.2→45.0；GQA-8 依次为 61.2/53.3/38.5/47.6','GLM-5 架构筛选，表 1','组间对照显示部分基础能力恢复，同时数学分数下降。',g5(5,'表 1 · GQA-8 / MLA / MLA + Muon Split')),
  detail('g5-mla-dim','glm',glm5,'architecture','missing-detail','扩大 MLA 头维的对照','头维 192→256，头数减少三分之一，维持训练计算与参数量；MLA-256+Split 的 GSM8K 47.5、HumanEval 36.6','GLM-5 §2.1、表 1 中标作 MLA-256 的架构试验；正式 QK/V 分项以附录 A 表 10 为准','在训练规模接近时压低解码的多头计算，测试结果也能检验重新分配维度后的能力。',g5(5,'§2.1 Multi-Latent Attention、表 1')),
  detail('g5-mtp-three','glm',glm5,'architecture','missing-detail','共享三个 MTP 层的权重','3 个训练预测位置共享层参数；同用 4 个推测步时，私有提示集接受长度 2.76，DeepSeek-V3.2 为 2.55','GLM-5 MTP 训练及私有推理对照','对更多预测位置施加监督时仍保留一个权重副本，实际投机解码收益依据给定提示集评估。',g5(5,'§2.1 Multi-token Prediction、表 2')),
  detail('g5-dsa-warmup','glm',glm5,'optimization','missing-field','DSA 索引器热身的步、批和峰值学习率','1,000 步，每步 14 条 × 202,752 token；最大 LR=5e-3','GLM-5 中训结束后的生产 DSA warm-up','单列索引器热身能避免把短适配的高 LR 和小序列批误作主预训超参。',g5(6,'§2.1.1 Continued Pre-Training with DSA')),
  detail('g5-dsa-adapt','glm',glm5,'optimization','missing-detail','GLM-5 稀疏阶段预算','索引器热身后联合稀疏适配 20B token，沿用中训数据与超参','GLM-5 正式基座适配','直接接入中训数据保留原有任务分布，有限新增量主要用于适应稀疏选词。',g5(6,'§2.1.1 Continued Pre-Training with DSA')),
  detail('g5-base-dsa-score','glm',glm5,'evaluation','missing-ablation','生产基座的 MLA 与 DSA 分项对照','MLA→DSA：MQ-NIAH 100.0→100.0、MV-NIAH 95.5→97.0、SQuAD 79.7→86.0、HotpotQA 66.3→63.0','GLM-5 基座，均为 128K 测试','不同任务的变化方向不一致，能定位 token 级稀疏适配的得失。',g5(5,'表 3 · MLA and DSA base models')),
  detail('g5-untrained-swa','glm',glm5,'evaluation','missing-ablation','无需额外训练的 SWA 布局试验','GLM-9B，4,096 SWA 窗、全注意力和 SWA 层 1:1；RULER@128K 全注意力 75.28、交替 6.51、搜索布局 53.95','GLM-5 报告中的 GLM-9B 试验，表 4','两种 SWA 计算范围相同，选择哪些层保留全注意力会显著改变长程召回。',g5(6,'§2.1.2 · Beam Search'),g5(7,'表 4 · without any additional training')),
  detail('g5-trained-swa','glm',glm5,'evaluation','missing-ablation','SWA 与线性注意力固定预算续训','64K 续训 190B、替换一半层；RULER@128K 全注意力 75.28 / SWA 交替 44.93 / SWA 搜索 69.59 / GDN 64.00 / SimpleGDN 67.03；HELMET-ICL 为 77.36/63.52/74.60/74.84/81.84','GLM-9B 缩小规模试验，表 5','保留同样的续训量可以区分层布局和线性化设计对不同能力的影响。',g5(7,'§2.1.2、表 5')),
  detail('g5-flash-dsa','glm',glm5,'evaluation','missing-ablation','Flash 模型的 DSA 两阶段控制组','只训索引器 1,000 步、batch=16；联合训练 150B。RULER@128K：基线 79.21、只热身 71.35、联合 78.86','GLM-4.7-Flash 小规模试验，GLM-5 的生产适配为 20B','冻结主干时可单独观察索引器变化，随后联合更新检验是否弥补最长窗口的差距。',g5(7,'§2.1.2 · Small-scale DSA'),g5(8,'表 6')),
  detail('g5-repo-corpus','glm',glm5,'data','missing-detail','软件工程中训数据规模','约 1,000 万 issue–PR 对；过滤后的该段语料约 160B 唯一 token','GLM-5 软件工程中训语料库存','先放宽仓库级入口、再加严单 issue 级质量过滤，增加覆盖同时限制噪声。',g5(8,'§2.3 Software engineering data')),
  detail('g5-output-chunk','glm',glm5,'systems','missing-detail','输出投影与交叉熵沿序列分块','各块分别完成 projection、loss 的前反向，再释放块激活','GLM-5 基础训练内存优化','词表 logits 及升精度损失的瞬时内存随块长度下降。',g5(9,'§2.4.1 Sequence-chunked output projection')),
  detail('g5-mtp-placement','glm',glm5,'systems','missing-detail','MTP 跨流水线两级分布','MTP embedding 与 transformer 放倒数第二级，MTP 与主模型输出放最后一级并共享','GLM-5 交错流水线','把高显存模块分散到相邻 rank，仍保留输出权重共享。',g5(9,'§2.4.1 Flexible MTP placement')),
  detail('g5-offload','glm',glm5,'systems','missing-detail','训练激活卸载与通信调度','按层卸载至主机，反传前预取，搭配细粒度重算并避开 P2P 与 MoE dispatch/combine','GLM-5 流水线 warm-up','流水早期积累的前向激活可以用空闲传输时间换出，协调时序避免争用同一链路。',g5(9,'§2.4.1 Pipeline activation offloading')),
]

const minimaxRecords: ExtractionRecord[] = [
  detail('m01-init','minimax',text01,'optimization','missing-detail','Xavier 与 DeepNorm 初始化','参数用 Xavier 初始化；DeepNorm α=(2N)^0.25、β=(8N)^−0.25','MiniMax-Text-01 初训，N 为层数','按深度缩放残差和初始化，有助于控制深层梯度随网络加深的变化。',m01(24,'§4.2 Initial Pre-training')),
  detail('m01-batch-turns','minimax',text01,'optimization','missing-detail','按训练 token 计的提批节点','16M 起步，69B→32M，790B→64M，4.7T→128M token/步','MiniMax-Text-01 初始预训','训练推进之后再增加一步看见的 token 数，减少大批更新次数。',m01(24,'§4.2 Initial Pre-training')),
  detail('m01-critical-batch','minimax',text01,'optimization','missing-ablation','临界批量拟合的损失阈值','用 50M/150M/600M 激活参数模型拟合；16M/32M/64M/128M 分别对应 loss 2.22/1.98/1.77/1.58','MiniMax-Text-01 提批决策依据，图 13 小模型拟合','把小模型测得的损失与临界批量关系转用到生产日程，阈值与已消耗 token 可交叉核查。',m01(24,'图 13 · loss and critical batch size')),
  detail('m01-grad-norm','minimax',text01,'stability','missing-detail','梯度异常触发实际降学习率','热身 500 步峰值 2e-4，保持 7.2T；梯度范数异常后 3.2T 使用 1.3e-4；末段 1T 指数衰减至 3e-5','MiniMax-Text-01 初训','报告将降率归因于梯度异常，并给出最后衰减的形状，能辨别原定日程和实际干预。',m01(24,'§4.2 Initial Pre-training')),
  detail('m01-aux','minimax',text01,'architecture','missing-detail','生产 MoE 均衡辅助项','MoE auxiliary loss 系数=0.01','MiniMax-Text-01 初训','总目标同时看语言误差与负载分布，系数决定前者会让出多少优化容量。',m01(24,'§4.2 Initial Pre-training')),
  detail('m01-routed-mesh','minimax',text01,'systems','missing-detail','同一集群的稠密与专家并行网格','全局卡数=PP×DP×CP×TP=PP×EDP×ETP×EP，专家的 ZeRO 独立配置','MiniMax-Text-01 专家训练','同一批设备可在专家子层和其他子层使用不同划分，避免过细的专家矩阵切片拖慢 GEMM。',m01(15,'§3.1 MoE Optimization、式 15–16')),
  detail('m01-router-counts','minimax',text01,'systems','missing-detail','路由在派发前同步专家 token 计数','跨 EP 组增一次 all-gather，再分派专家 token，以相同容量降低全局 token dropping','MiniMax-Text-01 Global Router','让路由器提前知道其它组的需求，可以减少局部容量已满时截掉的 token。',m01(5,'§2.1 Global Router'),m01(6,'§2.1 Global Router 续')),
  detail('m01-varlen-offset','minimax',text01,'systems','missing-detail','可变长度 Ring 的掩码偏移','对整条打包序列跑 ring；按原样本偏移选择可变长因果／非因果子计算，避开每条样本向 2×CP 倍数对齐','MiniMax-Text-01 的 softmax 层','长批中原样本长度分散，逐条补齐会模糊边界并浪费算力，掩码偏移可保留真实文档边界。',m01(17,'§3.2.1 Varlen Ring Attention、图 11')),
  detail('m01-lasp-varlen','minimax',text01,'systems','missing-detail','LASP+ 打包粒度与跨卡扫描','每条内部样本 pad 到 256 的倍数再顺接；CP rank 本地算 KV 前缀并 all-gather，选所需片段形成全局前缀','MiniMax-Text-01 Lightning Attention 训练','块内工作在本地并行，跨卡只交换状态；选取对应前缀可以消除逐 rank 接力。',m01(18,'§3.2.2、图 12'),m01(19,'§3.2.2 LASP+ varlen')),
  detail('m01-long-ratios','minimax',text01,'context','missing-detail','百万窗三阶段的长短混比','128K/5M RoPE/300B：30/70/0%；512K/10M/32B：35/35/30%；1M/10M/26B：30/30/40%','短 <32K；中 32K–128K；长 >128K；三行各有独立 token 预算','窗口增长时仍留出至少 30% 的短数据份额，兼顾短任务和远距条件。',m01(25,'表 6 · Long-Context Extension Recipe')),
  detail('m01-long-qa','minimax',text01,'context','missing-detail','阶段尾部长问答混入与分布渐变','每段最后 20% 训练周期混入 10% 高质量长问答；过渡阶段按来源线性插值采样权重','MiniMax-Text-01 长上下文续训','把样本混合分布逐步推向目标，减轻长窗切换造成的突变。',m01(24,'§4.2 Long-Context Extension')),
  detail('m01-vl-res','minimax',vl01,'context','missing-detail','视觉端可变分辨率网格和缩略图','输入网格从 336×336 至 2016×2016、固定 336×336 缩略图；336×336 无重叠 tile 分别编码','MiniMax-VL-01 图像编码架构','大图 tile 提供局部细节，缩略图给同一序列提供全局布局。',m01(36,'§6.2.1 Overall Architecture')),
  detail('m01-vl-vit-pairs','minimax',vl01,'data','missing-detail','从头训练视觉塔的样本对账本','224×224 训练 37B image-caption pairs，再用 336×336 的 1.2B pairs；两阶段 caption 截至 76 token','MiniMax-VL-01 独立 ViT-L/14；按图文对计数','分辨率进阶和图文对数量可独立复现，计量单位与图文 LLM 的 token 不同。',m01(37,'§6.2.2 Vision Encoder')),
  detail('m01-vl-align','minimax',vl01,'architecture','missing-detail','视觉投影对齐训练','80B caption token、训练图像适配器和 ViT，图像统一 336×336','MiniMax-VL-01 §6.3 Stage I','先使视觉向量接上语言模型，再在下一阶段更新所有参数；报告称该阶段提高分辨率未改善评分。',m01(37,'§6.3 Stage I · Modality alignment')),
  detail('m01-vl-inst','minimax',vl01,'data','missing-detail','视觉指令与文本回放混比','420B 多模态指令 token，和 Text-01 后训数据按 20:1 混合，全参数更新','MiniMax-VL-01 §6.3 Stage II','保留一小部分文本任务回放，可以在习得视觉指令时继续练习纯语言输出。',m01(37,'§6.3 Stage II · Enhancement of Vision Understanding')),
  detail('m01-vl-later','minimax',vl01,'data','missing-detail','视觉用户体验与偏好阶段的独立预算','Stage III 数据集 44.8B 多模态 token，训练 1 epoch；Stage IV DPO 数据 40,000 图文对','MiniMax-VL-01 后续对齐；与摘要的 512B 保留各自口径','三类训练预算的样本单位不同，分开记录才不会把偏好对或后续数据当成预训总量。',m01(37,'§6.3 Stage III–IV')),
  detail('m1-aux-adjust','minimax',minimax1,'optimization','missing-field','M1 续训改小路由损失并增加微批','降低 MoE 辅助损失系数，调整并行以支持更大训练微批','M1 共用续训基座，系数与微批绝对值未列','并行重排与路由损失配合，让预训阶段可控制专家集中度与训练吞吐。',m1(4,'§2.1 Training Recipe')),
  detail('m1-four-context','minimax',minimax1,'context','missing-detail','M1 四阶段渐进扩窗的稳定性观察','32K 起步，经四阶段到 1M；快速扩长曾触发突然梯度爆炸','M1 共用续训，报告未列中间两档长度','浅层 Lightning 更关注局部，平滑扩窗留出时间让不同衰减速率的层适应。',m1(4,'§2.1 Long Context Extension')),
  detail('m1-pretrain-domain','minimax',minimax1,'data','missing-detail','M1 续训 QA 与冷启动的域比例','续训语料 STEM、代码、书籍和推理合计约 70%，保留自然 QA 并语义去重；独立 SFT 中数学和代码约 60%','M1 共用基座 §2.1 与冷启动 §2.2','两个比例控制不同的数据流，便于理解基础能力增强和反思 CoT 示范如何接续。',m1(4,'§2.1 Training Data、§2.2 Supervised Fine-Tuning')),
  detail('m2-token-split','minimax',minimax2,'data','missing-field','M2 基础预训恒定与衰减预算','恒定阶段 19.9T，衰减阶段 9.3T；窗口 8K→32K→192K','M2 29.2T 基础预训','长样本集中混入衰减阶段，9.3T 也含短文本衰减数据。',m2(6,'§3 Data Distribution、Long-Context Extension'),m2(7,'§3 Long-Context Extension 续')),
  detail('m2-router','minimax',minimax2,'architecture','missing-detail','M2 专家门控和偏置更新','top-8、256 专家使用 sigmoid；按专家的路由偏置作为得分偏移，与模型参数一起优化','M2 基础预训 §2.2.1','独立 sigmoid 避免专家必须共享总和为 1 的得分，偏置用于调节被选概率。',m2(3,'§2.2.1 · Sigmoid Gating / Expert Bias'),m2(4,'§2.2.1 续')),
  detail('m2-grain-control','minimax',minimax2,'evaluation','missing-ablation','同参量的专家粒度对照','17.8B/2B 激活/500B token 均固定；32 专家 top-2→128 top-8，MATH 19.6→24.1、HumanEval 29.7→32.5','M2 表 1 小规模研究 · Baseline / w/ Fine-Grained','参数与训练量一致时，更多小专家改变路由组合和单专家负载。',m2(4,'表 1 · Fine-Grained Experts')),
  detail('m2-mtp-control','minimax',minimax2,'evaluation','missing-ablation','同参量的单 MTP 对照','17.8B/2B 激活/500B token，32 专家 top-2 固定；加 MTP：MATH 19.6→21.3、KorBench 14.1→15.0、MMLU 39.8→39.7','M2 表 1 小规模研究 · Baseline / w/ MTP','额外预测目标的收益因任务而异，表中 MMLU 略有下降。',m2(4,'表 1 · Multi-Token Prediction')),
  detail('m2-swa-lc','minimax',minimax2,'evaluation','missing-ablation','M2 尺度 SWA 的长度对照','全注意力→混合 SWA：RULER@128K CWE 90.0→72.0、MQ 99.0→93.0；32K 两项均 99.0；MTOB e-k ChrF 44.8→27.2','M2 架构尺度的预训练对照，报告另有多种变体实验','长距检索和上下文翻译对可见范围更敏感，短窗检索与 MMLU 变化小。',m2(5,'表 2 · Pretraining evaluation at the M2 architecture scale')),
  detail('m2-swa-sft','minimax',minimax2,'evaluation','missing-ablation','M2 尺度 SWA 的后训复核','全注意力→混合 SWA：SWE-verified 54.7→50.2、τ2 telecom 32.5→21.0；IFBench 23.1→27.2、XBench-ds 58.0→63.0','M2 架构尺度 SFT 对照，训练阶段与表 2 不同','用独立 SFT 测试检验长程影响，同时保留短程任务转好的实测结果。',m2(6,'表 3 · SFT benchmark at the M2 architecture scale')),
  detail('m2-mtp-frozen','minimax',minimax2,'optimization','missing-detail','MTP 新模块仅短期冻结主干','衰减中复制主干权重、从 K=1 扩至 K=3；短期只训 MTP 至 loss 稳定后全模块联训；全程冻结版本最终质量较低','M2 继续预训练、MTP 扩展试验','短期冻结可隔离新模块不稳定的梯度，后续联训能让草稿预测和主干表征适配。',m2(5,'§2.3 Expansion via Weight Copying'),m2(6,'§2.3 续')),
  detail('m25-config-head','minimax',minimax25,'architecture','missing-detail','M2.5 checkpoint 的位置与专家配置','head_dim=128、rotary_dim=64、rope_theta=5,000,000，per_layer QK norm；专家 FFN 1,536，shared_intermediate_size=0','M2.5 开放权重 config.json','每头仅部分维度旋转，专家宽度与共享路径配置可用于核对实际载入的架构。',m25Config),
  detail('m25-config-quant','minimax',minimax25,'precision','missing-detail','M2.5 权重的量化块与例外','E4M3FN、128×128 权重块、动态 activation scheme；gate、e_score_correction_bias、lm_head 排除在转换之外','M2.5 checkpoint 部署配置','排除路由和输出层能避免量化影响 token 选择；部署配置只描述发布模型。',m25Config),
]

const kimiRecords: ExtractionRecord[] = [
  detail('moon-ns','kimi',moonlight,'optimization','missing-detail','Moonlight Muon 正交化迭代','Newton–Schulz 5 步，μ=0.95；三系数 (3.4445, −4.7750, 2.0315)，Nesterov 风格 μM+G','Moonlight 矩阵优化器的方法参数','用少量矩阵乘近似极分解，作者观察 10 步更接近正交但模型性能并未更好。',moon(2,'§2.1 · Eq. 1 footnote'),moon(3,'§2.1 Newton–Schulz Iterations'),moon(4,'Other Hyper-parameters')),
  detail('moon-rms-shape','kimi',moonlight,'optimization','missing-detail','矩阵形状如何进入更新 RMS','A×B 矩阵方向乘 0.2√max(A,B)；AdamW 负责 RMSNorm、LM head 和 embedding 等例外','Moonlight Muon Eq. 4 与混合优化','对较大矩阵使用长度补偿，可减轻矩阵形状导致的逐元素更新尺度差异。',moon(4,'§2.2 Matching update RMS of AdamW、式 4')),
  detail('moon-rms-ablation','kimi',moonlight,'evaluation','missing-ablation','目标 RMS 的小规模消融','约 2B token、2K 步；AdamW 验证损失 3.679，Muon RMS 0.1/0.2/0.4/0.8 分别 3.374/3.325/3.314/3.543','Moonlight 报告附录 A，RMS 网格；生产选 0.2','更大更新不保证更小损失，0.2 与 0.4 的邻近效果解释了实际选点。',moon(14,'附录 A · 表 8')),
  detail('moon-dp-volume','kimi',moonlight,'systems','missing-detail','分布式 Muon 的 BF16 gather 增量','以每参数传输字节计，Muon 4+2+4 对 AdamW 4+4；正交化只需 BF16；启用 TP 另作一次 BF16 TP gather','Moonlight Distributed Muon / ZeRO-1 算法账本','只收集给本 rank 完成正交化的矩阵片段，避免通信随全模型状态冗余增长。',moon(5,'§2.3 Method、算法 1 及脚注 5')),
  detail('moon-route-rate','kimi',moonlight,'optimization','missing-detail','Moonlight 路由偏置预训时序','前两阶段 auxfree 更新率 1e-3，末 500B cooldown 置 0；更新符号去掉跨专家均值','Moonlight §3.3 与附录 C，基础训练','减去共同分量保留 top-k 相对排名，同时减少全部偏置一起漂移。',moon(7,'§3.3 Pretraining'),moon(15,'附录 C · Auxfree Bias Update')),
  detail('moon-schedule-steps','kimi',moonlight,'optimization','missing-detail','两次学习率抬升分别耗时','初始 2,000 步线性升至 4.2e-4；5.2T 处 cooldown 再用 100 步升至 1e-4，随后线性降 0','Moonlight 生产预训的已披露步数','初始热身与尾端高质量数据冷却属于不同调度。',moon(7,'§3.3 Pretraining Stage 1'),moon(8,'§3.3 Pretraining Stage 3')),
  detail('moon-no-mtp','kimi',moonlight,'architecture','missing-detail','Moonlight 架构移除 MTP','实验中 MTP 未显示明显预训练收益，因此基座没有 MTP 层；路由门输出缩放 2.446','Moonlight 对 DeepSeek-V3-Small 的修改','按实验结果减少额外训练支路，门控缩放则用于将专家输出 RMS 与稠密模型对齐。',moon(15,'附录 C · Multi-token Prediction / Gate Scaling Factor')),
  detail('moon-gamma-decay','kimi',moonlight,'stability','missing-detail','RMSNorm 的 γ 也做权重衰减','对 RMSNorm γ 施加权重衰减，以限制逐层输出 RMS','Moonlight 附录 D 稳定性','可学习增益会逐层放大激活，对增益衰减可抑制其持续增长。',moon(16,'附录 D · RMSNorm Gamma Weight Decay')),
  detail('moon-attn-outlier','kimi',moonlight,'stability','missing-detail','Moonlight 记录到的注意力极端值比例','训练初期部分层最大注意力 logit 超过 100；超过 100 的比例约 1e-4，之后最大值逐渐降低','Moonlight 生产曲线与 Moonlight-A 对照，附录 D','损失和梯度范数稳定时仍可能出现稀有大分数；独立跟踪这一统计量可以发现问题。',moon(15,'附录 D · Max Attention Logit'),moon(16,'附录 D · Large Attention Logits Ratio'),moon(17,'图 7')),
  detail('k2-card-vocab','kimi',kimi2Both,'data','missing-field','K2 Base 与 Instruct 词表大小','官方发布 Model Summary 列 160K；模型卡同页定义 Base 和 Instruct 变体','K2 初始发布权重，模型卡口径','词表大小可用于比较输出投影尺寸，具体分词算法仍需查 tokenizer 资产。',k2Card),
  detail('k2-qk-rescale','kimi',kimi2,'optimization','missing-detail','MLA 逐头裁剪的显式权重规则','γh=min(1,100/Sh_max)；每头内容 qC/kC 各乘 √γh，旋转 qR 乘 γh，共享 kR 不变；Muon 更新后施加','K2 MuonClip §2.1、算法 1','缩放作用于权重来控制下一轮的打分幅度，共享位置键保持原值可避免影响其余头。',k2(3,'§2.1 Taming Muon with QK-Clip'),k2(4,'算法 1')),
  detail('k2-qk-small','kimi',kimi2,'evaluation','missing-ablation','小规模裁剪阈值对照','0.5B 激活/3B 总 MoE，阈值 τ=30，对 vanilla Muon，验证 loss 曲线近似，报告称未见显著下游退化','K2 附录 D 小规模试验；生产 τ=100','用更激进阈值检验裁剪本身是否扰动收敛。',k2(30,'附录 D · Small-Scale Ablations、图 12')),
  detail('k2-qk-triggers','kimi',kimi2,'stability','missing-detail','生产头部裁剪的活跃比例','前 70,000 步，12.7% 注意力头至少触发一次；此后所有头的 Smax 均曾降到 100 以下','K2 生产 QK-Clip，附录 D','逐头计数对应异常头的覆盖率，显示干预集中在训练早期。',k2(30,'附录 D · Self-deactivation')),
  detail('k2-active-exact','kimi',kimi2,'architecture','missing-detail','K2 表 2 激活参数精确口径','32.6B 激活、1.04T 总；首 1 层稠密、无专家分组','K2 基础预训练架构，表 2；摘要约称 32B','用于对比时保留表格的有效数字和计量来源，允许摘要沿用整数近似。',k2(6,'表 2 · Architectural comparison')),
  {
    ...detail('k2-step-estimate','kimi',kimi2,'optimization','missing-field','K2 主曲线更新步数估算','约 23.1 万次更新','K2 §2.5 以 15.5T 主曲线计，按公布的四舍五入 token 量和全局批估算','为比较更新次数提供数量级；热身与尾段是否纳入相同总量依原文口径单列。',k2(9,'§2.5 Training recipe')),
    kind:'derived',
    derivation:'15.5×10^12 token ÷ (67×10^6 token/更新) ≈ 231,343；输入量均为报告近似，未再加尾段。',
  },
  detail('k25-vit-loss','kimi',kimi25,'architecture','missing-detail','MoonViT-3D 训练损失及冻结边界','从 SigLIP 继续，以 Moonlight-16B-A3B 做桥接，仅用 caption CE，约 1T；随后短训仅更新 MLP 投影，接 K2 主干','K2.5 §4.3 ViT Training Stage，两个视觉对齐子阶段','先让塔学会生成可被语言模型用来读图的特征，再低成本对齐不同尺寸的主干。',k25(7,'§4.3 ViT Training Stage、表 3')),
  detail('k25-vision-ratio-control','kimi',kimi25,'evaluation','missing-ablation','固定视觉与文本预算的融入时机对照','早 0%＋10:90、中 50%＋20:80、晚 80%＋50:50；OCR 65.7/64.1/61.5，视觉推理 43.8/40.7/39.0，文本推理 58.5/58.6/57.8','K2.5 §2.1 表 1 的联合预训试验；不是生产数据配比','不同设置匹配相同的视觉及文本预算，但改变比例和时机两个变量，结果只支持组合比较。',k25(3,'§2.1、表 1'),k25(22,'附录 B.1、图 9')),
  detail('k25-mid-yarn','kimi',kimi25,'context','missing-detail','K2.5 长窗中训插值与可训练模块','ViT 和 LLM 同步更新；以 YaRN 逐级 32,768→262,144，并混入长文本、长视频和高质量推理','K2.5 表 3 Joint Long-context Mid-training','插值扩展位置覆盖，训练材料让模型在扩出的窗口内遇到跨距离依赖。',k25(7,'表 3 · Joint Long-context Mid-training'),k25(8,'§4.3 Joint Training Stages')),
  detail('k25-hardware','kimi',kimi25,'systems','missing-field','K2.5 训练节点与并行规模','NVIDIA H800、节点间 8×400 Gbps RoCE；PP16（含虚拟 stage）×EP16、ZeRO-1 DP；节点数可取 32 的倍数','K2.5 附录 C 训练基础设施','给出已披露的机型和拓扑粒度，能估计模型组组织方式。',k25(23,'附录 C · Infra')),
  detail('k25-activations','kimi',kimi25,'precision','missing-field','K2.5 训练激活重算与压缩','LayerNorm、SwiGLU 和 MLA 上投影选择性重算；不敏感激活用 FP8-E4M3 保存，剩余激活流式 CPU 卸载','K2.5 附录 C 的训练激活策略','显存压力由重算、低位宽保存和主机存储共同承担，前后向算子精度另需单独证据。',k25(23,'附录 C · Infra')),
  detail('k25-loader-resume','kimi',kimi25,'systems','missing-detail','K2.5 数据加载确定性','S3 兼容存储保留视觉原件，加载时动态分词、混配、loss mask 和拼接；恢复随机种子与 worker 状态后数据序列一致','K2.5 附录 C.1 数据基础设施','按训练需求做变换，也保留可重放的数据位置，重启后可以继续同一条优化轨迹。',k25(23,'附录 C.1 · Data Storage and Loading')),
  detail('k3-vision-ablation','kimi',kimi3,'evaluation','missing-ablation','K3 视觉塔初始化的梯度对照','SigLIP 初始化 MoonViT-3D 的视觉梯度范数更高、尖峰更频繁；从头训练的 MoonViT-V2 维持较低值，图中放大 14K–16K 步','K3 §2.4 预训架构消融，图 6；定性图示','联合从头训练让视觉表示直接适应 next-token 梯度，报告另称视觉评估可匹配 SigLIP 初始化对照。',k3(9,'§2.4 MoonViT-V2、图 6')),
  detail('k3-vision-downsample','kimi',kimi3,'context','missing-detail','视觉投影前的空间压缩','移除视觉线性和注意力投影 bias；2×2 pixel shuffle 压到 1/4 token；报告最高可处理 3584×3584 图像','K3 MoonViT-V2 架构，1M 训练窗口','局部聚合能保留通道信息并缩短序列，给大图和长视频留出联合上下文。',k3(10,'§2.4 MoonViT-V2 续')),
  detail('k3-schedule-control','kimi',kimi3,'evaluation','missing-ablation','K3 独立调参的 WSD 对照','最低 LR 固定，各自搜索峰值 LR、batch 等参数，cosine 在各自最优点的最终验证 loss 更低','K3 §3.2 缩放验证；未给生产峰值 LR 和精确批量','共享相同峰值和批量可能偏向其中一种曲线，独立搜索可以减少这一比较偏差。',k3(10,'§3.2 Scaling Law')),
  detail('k3-kcp-fragments','kimi',kimi3,'systems','missing-detail','KCP 为每段广播的两块状态','交换累积转移矩阵 M（dk×dk）与零入态生成的 S̃（dk×dv），单次 all-gather；每 rank 只沿同文档前序片段做扫描','K3 训练 KDA 跨 rank 上下文并行','交换量按状态维度计算，前缀扫描能在段进入态未知时先算完每段摘要。',k3(18,'§5.1.2、式 17')),
  detail('k3-activation-dtypes','kimi',kimi3,'precision','missing-field','K3 预训练激活精度和输出精度','多数保留激活以块 FP8 量化后卸载；Gated MLA 注意力输出保持 FP32；SFT 起的 MXFP4/MXFP8 属另一阶段','K3 基础训练系统与后训练 QAT','区分保存格式、注意力输出和后训专家量化三种精度口径。',k3(6,'§2.1.2 Gated MLA'),k3(20,'§5.2.2 Unified activation manager'),k3(14,'§4.1.4 QAT')),
  detail('k3-grad-offload','kimi',kimi3,'systems','missing-detail','流水线梯度的 GPU/CPU 放置','GPU 保持双梯度缓冲，跨 DP reduce 后累加到 CPU 梯度分片；Muon 仅用 P2P 收本 rank 所拥有矩阵的其他块','K3 §5.2.2 大模型预训','降低常驻 GPU 梯度和全模型 gather 内存峰，通信可按模型块流水化。',k3(20,'§5.2.2 Pipeline ZeRO-2 gradient sharding and offloading / P2P-based Muon')),
  detail('k3-attnres-memory','kimi',kimi3,'systems','missing-detail','训练 AttnRes 的跨 rank 激活核算','块表示在边界只生成一次且驻 GPU；对 AttnRes 整体 checkpointing；PP 仅增量发新块，并在微批结束释放','K3 §5.2.2 Block AttnRes 实现','避免每层重复保存同一块的历史向量；报告称逐层反向保存与标准残差相同。',k3(20,'§5.2.2 Memory-efficient Attention residual')),
  detail('k3-vision-cp','kimi',kimi3,'systems','missing-detail','视觉负载的子 CP 与流水空泡','大图按 patch 多卡分片并 gather-KV；CP 组再切子组分摊多图；首批视觉前向先行，其余前向和反向分别排入空泡','K3 长上下文多模态训练','把异常大的视觉样本拆开并错峰执行，减少语言流水线因 ViT 负载而停顿。',k3(21,'§5.2.3 Dynamic CP / Encoder computation in PP bubbles')),
]

const verifiedBoundaries: ExtractionRecord[] = [
  detail('g13-bf16-transition','glm',glm130,'precision','missing-detail','BF16 对照显存与生产精度选择','BF16 实验运行显存约高 15%，归因于梯度累积转 FP32；最终由 FP16 全局路径配合 FP32 softmax','GLM-130B 当时的开发实现与最终配置','较大的指数位有利于避免溢出，实际显存却取决于累积缓冲区精度与平台实现。',g13(5,'§3 Mixed-Precision'),g13(6,'§3 续'),g13(54,'图 21 · 2022.5–6')),
  detail('m01-research-config','minimax',text01,'optimization','missing-detail','注意力缩放试验的优化设置','小模型统一 4M token 全局批、Adam LR 3e-4、WD 0.1；报告称固定学习率调度','MiniMax-01 §2.2.2.1 缩放研究，模型量级 70M–7B；独立于正式初训','控制试验优化器与批量有助于分辨注意力结构在不同算力预算下的影响。',m01(9,'§2.2.2.1 Experimental Setup、图 6')),
  detail('k3-kda-bf16','kimi',kimi3,'precision','missing-detail','KDA 对数衰减下界和 BF16 内核','g_min=−5、头部 log scale A 初值 0；16-token tile 累积 log-decay 在 (−80,0)，倒数小于 e^80，可在 BF16 范围内使用 Tensor Core','K3 §2.1.1 KDA 块内训练算子','限制倒数幅度可以让对角和非对角 tile 都走稠密矩阵乘，免去逐位置对的计算路径。',k3(5,'§2.1.1 Lower-bounded decay、式 5、图 3')),
  detail('k3-moon-ep-static','kimi',kimi3,'systems','missing-detail','MoonEP 静态缓冲和在线规划','每 rank 严格 S×K token；与最坏失衡的 DeepEP 零拷贝路径 S×K×R 缓冲相比，MoonEP 固定 S×K；离线 ILP 为参考、在线 GPU 近似规划','K3 §5.2.1，R 为 EP 规模','固定形状能保留零拷贝跨卡通信，并减少因显存碎片和主机同步造成的停顿。',k3(19,'§5.2.1 Online planning / Zero-copy communication')),
]

export const records: ExtractionRecord[] = [...glmRecords, ...minimaxRecords, ...kimiRecords, ...verifiedBoundaries]

const reported = (value: string, evidence: EvidenceRef, note?: string): Fact => ({ value, evidence, note, kind:'reported' })

export const patches: RecipePatch[] = [
  {
    modelId:'focus-glm-130b',
    reason:'表 11 补充生产训练配置。图 21 明确记载 FP32 softmax 替代 PB-Relax，附录 C.1 记载 MIP 数据更正。',
    fields:{
      data:reported('英文 Pile；中文 Wudao 与网页；约 5% MIP。MIP 早期误混 T0 零样本迁移组并漏掉 DeepStruct，约第 23K 步更正，完整任务清单见表 12。',g13(32,'附录 C.1；主语料见 p.4 §2.2')),
      tokenizer:reported('icetk 的约 130,000 项文本词表，SentencePiece Unigram（25GB 中英均分语料）；换行用 20,004，另增任务标记。',g13(24,'附录 B.1；语料见 p.23、Unigram 见 p.54 图 21')),
      architecture:reported('70 层，主干宽 12,288，FFN 32,768，96 个注意力头；DeepNorm + GeGLU。',g13(48,'表 11；DeepNorm 初始化见 p.4 §2.1')),
      batch:reported('全局批 192→4,224 样本，首约 2.5% 样本提批；步进 24，rampup 5,493,164 累计样本，每卡 micro-batch=1。',g13(48,'表 11；比例见 p.5 §2.3')),
      optimizer:reported('AdamW β=(0.9,0.95)，ε=1e-8，WD=0.1，grad clip=1.0；attention / hidden dropout 均 0.1。',g13(48,'表 11；AdamW 见 p.5 §2.3')),
      learningRate:reported('LR 1e-7→8e-5，热身 1,098,632 样本（约 0.5%）；余弦降至 8e-6，lr_decay_samples=197,753,905。',g13(48,'表 11；首段起始值见 p.5 §2.3'),'累计样本是调度单位。'),
      precision:reported('Apex O2：FP16 前后向，注意力 softmax FP32，FP32 主权重和优化器状态；动态 loss scale 初值 65,536，最低 1。',g13(48,'表 11；混精见 p.5 §3，softmax 恢复见 p.54 图 21')),
      parallelism:reported('TP4×PP8×DP24，ZeRO-1，PipeDream-Flush，单层激活重算；HFU 43.3%，MFU 32.5%。',g13(48,'表 11；PipeDream-Flush 和 FLOPs 利用率见 p.5 §2.3')),
    },
  },
  {
    modelId:'focus-glm4-9b-chat-1m',
    reason:'ChatGLM 报告给出 GLM-4 家族为补偿 GQA 参数变化而设置的 FFN 宽度比例。',
    fields:{
      architecture:reported('GLM-4 架构采用 RMSNorm、SwiGLU 和 GQA；报告设 FFN 中间宽度为主干隐藏宽的 10/3，只保留 QKV bias。',g4(5,'§2 Architecture')),
    },
  },
  {
    modelId:'focus-glm45-base',
    reason:'架构表补齐宽度，§2.4 给出序列级均衡、MTP 的生效边界和 Muon 的参数范围。',
    fields:{
      tokenizer:reported('词表 151,552 项（GLM-4.5 主模型列）。',g5(36,'附录 A、表 10 · GLM-4.5 Vocabulary Size')),
      objective:reported('主语言建模，全部源代码用 FIM；MTP λ 为前 15T 的 0.3、之后 0.1；序列级辅助均衡系数 0.0001。',g45(5,'§2.4；代码 FIM 见 §2.2')),
      architecture:reported('主干宽 5,120；3 层稠密（FFN 12,288）、89 MoE（单专家 FFN 1,536），另 1 MTP；160 路由专家 top-8，加 1 共享。',g45(3,'表 1')),
      optimizer:reported('Muon：5 次 Newton–Schulz、动量 0.95、更新 RMS 0.2；词嵌入、bias、RMSNorm 权重排除；WD 0.1，dropout 0。',g45(5,'§2.4 Hyper-Parameters')),
      learningRate:reported('从 0 热身到 2.5e-4，随后余弦衰减至中训结束的 2.5e-5。',g45(5,'§2.4 Hyper-Parameters'),'报告未给主模型热身的步数或 token 数。'),
    },
  },
  {
    modelId:'focus-glm45-air',
    reason:'表 1 独立列出 Air 的主干、稠密 FFN 及每专家宽度。',
    fields:{
      architecture:reported('主干宽 4,096；1 层稠密（FFN 10,944）、45 MoE（单专家 FFN 1,408），另 1 MTP；128 路由专家 top-8，加 1 共享。',g45(3,'表 1')),
    },
  },
  {
    modelId:'focus-glm5',
    reason:'附录 A 补全主预训、中训与 DSA 学习率；表 10 校正 QK/V 头维与层数分项，同时保留正文层数口径。',
    fields:{
      tokenizer:reported('词表 154,880 项。',g5(36,'附录 A、表 10 · GLM-5 Vocabulary Size')),
      architecture:reported('正文称 80 层；表 10 分项为 3 稠密 +75 MoE、另列 1 MTP，主干宽 6,144；256 路由专家取 8，另 1 共享。MTP 多步共享参数。',g5(36,'附录 A、表 10；正文计数见 p.4 §2.1')),
      attention:reported('64 头 MLA，QK 头维 192、V 头维 256，Q/KV LoRA 维 2,048/512；DSA 索引器 32 头、头维 128，按 token 选择。',g5(36,'附录 A、表 10')),
      optimizer:reported('Muon Split 逐头正交化 Q/K/V 上投影；附录 A 明确预训沿用 GLM-4.5 Muon 及未另列的超参。',g5(36,'附录 A · Hyper-Parameters；拆头见 p.5 §2.1')),
      objective:reported('主语言建模；3 个 MTP 预测层共享参数；后续先适配 DSA 索引器，再进入稀疏联合续训。',g5(5,'§2.1 Multi-token Prediction；DSA 适配见 p.6 §2.1.1')),
      extendedContext:reported('中训 32K: 1T、128K: 500B、200K: 50B token；之后生产 DSA 热身用 202,752 token 的序列。',g5(8,'§2.3 Extended context and training scale；DSA 长度见 p.6 §2.1.1')),
      batch:reported('主训沿用 GLM-4.5 的 batch warm-up；中训后 DSA 索引器热身每步 14 条 × 202,752 token。',g5(36,'附录 A · Hyper-Parameters；DSA 每步序列数见 p.6 §2.1.1'),'附录以继承关系描述主训提批，未另列 GLM-5 独立的批量曲线。'),
      learningRate:reported('预训从 0 热身至 2e-4，余弦降到 4e-5；中训线性至 1e-5；DSA 热身 5e-3→2e-4，稀疏适配恒定 1e-5。',g5(36,'附录 A · Hyper-Parameters'),'主预训热身步数未列；DSA 热身独立为 1,000 步。'),
      steps:reported('中训后 DSA 索引器热身 1,000 步，随后稀疏适配以 20B token 计。',g5(6,'§2.1.1 Continued Pre-Training with DSA'),'生产全部阶段的更新步数未列。'),
      parallelism:reported('交错 PP，流水线 ZeRO-2 梯度 DP 分片和双缓冲；按层激活卸载/重算；长序列灵活 CP 分组、QKV 分层 all-to-all。',g5(9,'§2.4.1；CP 见 p.10 §2.4.2')),
    },
  },
  {
    modelId:'focus-minimax-text01',
    reason:'初训正文和表 6 明确全局提批节点、实际学习率干预与长窗课程，系统式 15–16 定义并行网格。',
    fields:{
      objective:reported('语言预训与长窗口续训，其中初训 MoE 辅助项系数 0.01；后续 SFT 与离线/在线 RL。',m01(24,'§4.2 Initial Pre-training；后训见 p.25 §5')),
      optimizer:reported('初训 AdamW β=(0.9,0.95)，WD=0.1；Xavier 初始化，DeepNorm α=(2N)^0.25、β=(8N)^−0.25。',m01(24,'§4.2 Initial Pre-training')),
      batch:reported('初训全局 16M，69B 后 32M、790B 后 64M、4.7T 后 128M token/步；调度参考临界批量拟合。',m01(24,'§4.2 Initial Pre-training、图 13')),
      learningRate:reported('线性热身 500 步至 2e-4，7.2T token 恒定；梯度异常后再用 1.3e-4 训 3.2T，快衰减段 1T 指数降至 3e-5。',m01(24,'§4.2 Initial Pre-training')),
      extendedContext:reported('长窗续训依次 128K（RoPE base 5M）、512K、1M（后两段 base 10M）；4M 来自 vanilla NIAH 外推。',m01(25,'表 6、图 14')),
      parallelism:reported('两套设备网格 PP×DP×CP×TP 与 PP×EDP×ETP×EP；专家独立 ZeRO。长窗用 Varlen Ring 和 LASP+，后者对样本按 256 token pad。',m01(15,'§3.1 式 15–16；长窗口见 p.17–19 §3.2')),
    },
  },
  {
    modelId:'focus-minimax-vl01',
    reason:'附录式视觉配方按图文对和 token 分账，补充独立训练预算和更新模块。',
    fields:{
      data:reported('视觉塔训练 37B（224²）和 1.2B（336²）图文对，caption 截至 76 token；主模型视觉指令段 420B 多模态 token，以 20:1 混 Text-01 后训数据。',m01(37,'§6.2.2 Vision Encoder、§6.3 Stage II')),
      tokenizer:reported('输入网格 336×336 至 2016×2016；独立编码 336×336 tiles 与整图 336×336 缩略图后串联。',m01(36,'§6.2.1 Overall Architecture')),
      stages:reported('视觉塔 224→336 像素；视觉对齐 80B token（更新 ViT 与 adapter），视觉指令 420B（全参数）；用户体验数据 44.8B 用一轮，偏好 DPO 40K 图文对。',m01(37,'§6.2.2、§6.3 Stage I–IV')),
    },
  },
  {
    modelId:'focus-minimax-m1-40k',
    reason:'明确 40K 和 80K 权重共用的续训细节，单列训练微批和生成预算。',
    fields:{
      batch:reported('M1 共用续训重排并行以支持更大的训练微批。',m1(4,'§2.1 Training Recipe'),'微批数值、全局批量未列。'),
      context:reported('M1 共用续训按四阶段从 32K 扩到 1M token。',m1(4,'§2.1 Long Context Extension'),'40K 是该发布分支的最大生成预算。'),
      parallelism:reported('M1 共用续训调整了并行策略，以允许更大的训练微批并减轻路由辅助损失负担。',m1(4,'§2.1 Training Recipe'),'未列并行各维度。'),
    },
  },
  {
    modelId:'focus-minimax-m1-80k',
    reason:'§2.1 给共用续训微批调整、学习率与四阶段扩窗。保留已记录的 RL 生成配置。',
    fields:{
      data:reported('共用续训中，STEM、代码、书籍与推理约 70%，自然 QA 做语义去重；长 RL 任务用 40K 分支辅助过滤并按难度调混。',m1(4,'§2.1 Training Data；RL 任务过滤见 p.12 §4.3')),
      batch:reported('M1 共用续训重排并行以支持更大的训练微批。',m1(4,'§2.1 Training Recipe'),'微批数值、全局批量未列。'),
      context:reported('M1 共用续训按四阶段从 32K 扩到 1M token。',m1(4,'§2.1 Long Context Extension'),'80K 是该发布分支的最大生成预算。'),
      learningRate:reported('M1 共用续训前 2.5T token 恒定 8e-5，后 5T 随调度衰减至 8e-6。',m1(4,'§2.1 Training Recipe')),
      parallelism:reported('M1 共用续训调整了并行策略，以允许更大的训练微批并减轻路由辅助损失负担。',m1(4,'§2.1 Training Recipe'),'未列并行各维度。'),
    },
  },
  {
    modelId:'focus-minimax-m2',
    reason:'§3 将 29.2T 预训拆解为恒定与衰减阶段，并列出由 8K 开始的三档窗口和阶段数据。',
    fields:{
      tokens:reported('基础预训 29.2T token，其中恒定段 19.9T，衰减段 9.3T（短文本与长上下文混合）。',m2(6,'§3 Data Distribution / Long-Context Extension')),
      context:reported('基础预训窗口 8K→32K→192K；衰减段同时放入长上下文与短文本数据。',m2(6,'§3 Long-Context Extension')),
      data:reported('网页、学术、书籍、代码与结构化 QA；上采样代码、数学、STEM。长文样本用关联文档打包、长 PDF 和高质代码串联。',m2(7,'§3 Long-Context Extension；基础配比见 p.6 §3')),
      architecture:reported('62 层，主干宽 3,072，256 个路由专家 top-8；sigmoid 门控与模型联训的专家路由偏置。',m2(3,'§2.1–2.2.1 architecture and routing')),
      stages:reported('恒定段 19.9T→衰减段 9.3T；衰减期 MTP 1→3，复制主模型初始化，短期只训 MTP 再联训；全程冻结效果较差。',m2(5,'§2.3；全程冻结结果和预算见 p.6 §2.3、§3')),
    },
  },
  {
    modelId:'focus-minimax-m25',
    reason:'发布配置补充 M2.5 权重可验证的算子尺寸和量化范围，阶段保持为发布 checkpoint。',
    fields:{
      attention:reported('发布配置 48 Q / 8 KV 头，头维 128；64 个旋转维，RoPE θ=5,000,000，per_layer QK norm。',m25Config),
      architecture:reported('MiniMaxM2ForCausalLM，62 层、3,072 主干宽，256 本地专家 top-8、专家 FFN 宽 1,536；发布配置 MTP 模块 3 个。',m25Config),
      precision:reported('发布 config 使用 E4M3FN FP8、128×128 权重块、动态 activation scheme；gate、e_score_correction_bias、lm_head 排除转换。',m25Config,'部署权重设置。'),
    },
  },
  {
    modelId:'focus-moonlight-base',
    reason:'生产配方明确两次热身和矩阵超参，附录 C、D 记载删掉 MTP 和 RMSNorm γ 权重衰减。',
    fields:{
      architecture:reported('基于 DeepSeek-V3-Small 的 MoE；生产未加 MTP 层，路由门控输出 scale=2.446。',moon(15,'附录 C；生产架构见 p.7 §3.3')),
      objective:reported('语言预训练；无 MTP 附加层。训练分热身、主衰减和 cooldown。',moon(15,'附录 C · Multi-token Prediction；课程见 p.7–8 §3.3')),
      optimizer:reported('矩阵 Muon（Newton–Schulz 5 步、动量 0.95、RMS 0.2），AdamW 处理嵌入、LM head 等例外；WD 0.1，RMSNorm γ 也衰减。',moon(4,'§2.2、Other Hyper-parameters；WD 见 p.7 §3.3 和 p.16 附录 D')),
      learningRate:reported('0–33B 中 2,000 步线性热身至 4.2e-4，33B–5.2T 余弦降至 4.2e-5；末 500B 先用 100 步升至 1e-4 再线性降至 0。',moon(8,'§3.3 Pretraining Stages 2–3；首次热身见 p.7')),
    },
  },
  {
    modelId:'focus-kimi-k2-base',
    reason:'保留表 2 的 32.6B 精度，用已披露 token 和批量计算更新步数量级，并保留基数与尾段关系限制。',
    fields:{
      activeParameters:reported('32.6B 激活（表 2）；摘要约称 32B。',k2(6,'表 2 · Architectural comparison')),
      tokenizer:reported('官方模型卡词表 160K。',k2Card),
      steps:{value:'约 23.1 万步，按 §2.5 主曲线的近似 15.5T token ÷ 67M token/步。',kind:'derived',evidence:k2(9,'§2.5 Training recipe'),note:'估算约 231,343 次。保留报告四舍五入精度，未另加尾段。'},
      optimizer:reported('MuonClip：矩阵更新 RMS 0.2、WD=0.1，2D 更新按 √max(n,m) 调尺度；Muon 更新后逐头裁剪，τ=100。',k2(4,'算法 1；主预训 WD 见 p.9 §2.5')),
    },
  },
  {
    modelId:'focus-kimi-k2-instruct',
    reason:'初始 K2 模型卡同时定义 Base 与 Instruct 版本，模型表给两者使用的词表大小。',
    fields:{ tokenizer:reported('官方模型卡词表 160K。',k2Card) },
  },
  {
    modelId:'focus-kimi-k25',
    reason:'补入附录 C 明确披露的训练硬件、并行布局与激活存储，保持视觉单训和投影短训边界。',
    fields:{
      hardware:reported('NVIDIA H800，节点间 8×400 Gbps RoCE；训练布局支持节点数是 32 的倍数。',k25(23,'附录 C · Infra'),'未列生产总节点数与累计卡时。'),
      precision:reported('选择性重算 LayerNorm、SwiGLU、MLA 上投影；不敏感激活以 FP8-E4M3 保存，其余卸载至 CPU。',k25(23,'附录 C · Infra')),
      parallelism:reported('PP16（带虚拟 stage）、EP16、ZeRO-1 DP，交错 1F1B 重叠 EP all-to-all；DEP 分视觉前向、主干训练、视觉重算反传。',k25(23,'附录 C · Infra；DEP 见 p.10 §4.5.1')),
      stages:reported('MoonViT-3D 先对齐 Moonlight、仅 caption CE；短训只更新 MLP 投影，接 K2 后联合预训与长窗中训更新 ViT+LLM；再 SFT、联合 RL。',k25(7,'表 3、§4.3；后训见 p.8 §4.4')),
      extendedContext:reported('中训 32,768→262,144 token，用 YaRN 逐级激活；表 3 给出 500B→200B 对应阶段口径。',k25(8,'§4.3 Joint Training Stages；阶段与 token 见 p.7 表 3')),
    },
  },
  {
    modelId:'focus-kimi-k3',
    reason:'基础训练的 FP8 激活存储与 FP32 Gated MLA 输出被先前只列 QAT 的精度字段遗漏，补足两套口径。',
    fields:{
      precision:reported('预训练多数激活按块 FP8 存储后卸载、Gated MLA 输出保留 FP32；SFT 起 QAT 专家权重 MXFP4、输入激活 MXFP8。',k3(20,'§5.2.2；MLA 输出见 p.6 §2.1.2，QAT 见 p.14 §4.1.4')),
      tokenizer:reported('词表 160K；视觉 patch=14，投影前 2×2 下采样，视觉 token 数缩为 1/4。',k3(10,'§2.4 MoonViT-V2；词表与 patch size 见 p.11 表 1')),
      parallelism:reported('虚拟 PP、EP、ZeRO-1 DP、流水线 ZeRO-2（GPU 双梯度缓冲、CPU 分片），CP/KCP；KCP 单次 all-gather 交换段状态与转移矩阵。',k3(20,'§5.2.2；布局和 KCP 见 p.18 §5.1.2–5.2')),
      learningRate:reported('cosine decay，1% 线性热身，WD 0.1；cosine 与 WSD 在同最低 LR 下独立搜索峰值和 batch 后比较。',k3(11,'§3.3 Training Recipe；对照见 p.10 §3.2')),
    },
  },
]

function remaining(topic: string, reason: string, ...evidence: EvidenceRef[]): SourceExtractionAudit['remainingGaps'][number] {
  return { topic, reason, evidence }
}

function review(
  sourceId: string, reviewedLocators: string[], scopeNote: string, ...remainingGaps: SourceExtractionAudit['remainingGaps']
): SourceExtractionAudit {
  return {
    sourceId, reviewedLocators, scopeNote, remainingGaps,
    recordIds: records.filter(record => record.evidence.some(evidence => evidence.sourceId === sourceId)).map(record => record.id),
  }
}

const official = (sourceId: string, locator: string): EvidenceRef => ({ sourceId, locator })

export const coverage: SourceExtractionAudit[] = [
  review('glm-infilling',['§2.1.1–2.2 pp.2–4', '实验基础设置 §3.1 p.5'],
    '核对原始 GLM 的目标和位置编码，用于区分 GLM-130B 的生产配置。§3.1 的 30K BERT WordPiece 归原始实验。'),
  review('glm-130b-paper',['§2.1–3 pp.3–6', '附录 B.1–B.6 pp.23–28', '附录 C.1 与表 12 pp.32–33', '表 11 p.48', '图 21 p.54', '附录 H p.56'],
    '表 11 给精确配置，图 21 分开发试跑和最后的精度改动，附录 C 记载生产数据更换。',
    remaining('最终更新步数和累计卡时','表 11 的 lr_decay_samples 是调度器的样本参数，附录 C 只给一次中途步数。60 天访问限额无法复原设备实忙时间。',g13(5,'§2.3'),g13(32,'附录 C.1'),g13(48,'表 11'),g13(56,'附录 H'))),
  review('chatglm-paper',['开放 9B 说明 p.4', '§2 Pre-Training Data / Architecture pp.5–6'],
    '9B 基础与 1M 实验形态同页说明，架构段落明确描述 GLM-4 家族。',
    remaining('GLM-4-9B-Chat-1M 的逐阶段训练账本','相关段落只给 9B 基础 10T、8,192 基础长度及扩窗方法，无法确定 1M 专属批量、LR、优化器、生产设备或训练步数。',g4(4,'GLM-4-9B open models'),g4(6,'§2 Context length / Alignment'))),
  review('glm-45-paper',['§2.1、表 1 p.3', '§2.2–2.4、图 3 pp.4–5', '后训练 BF16/FP8 rollout'],
    '分开主款的配方、表 1 的 Air 参数及后训练精度。',
    remaining('主款 LR 热身长度、router z-loss 与生产集群','§2.4 给热身起止值、序列级均衡和偏置，不给热身长度、z-loss 使用情况、主预训 dtype、总卡时和集群拓扑。',g45(5,'§2.4 Hyper-Parameters')),
    remaining('Air 独立生产配方','§2.1 架构表分两款；图 3 和 §2.4 未给 Air 独立 token、批量、精度或设备。',g45(3,'表 1'),g45(4,'图 3'),g45(5,'§2.4 Hyper-Parameters'))),
  review('glm-5-paper',['§2.1、表 1–3 pp.4–5', '§2.1.1–2.1.2、表 4–6 pp.6–8', '§2.2–2.4 pp.8–10', '附录 A、表 10 p.36'],
    '分开生产 DSA 数据、GLM-9B 缩比试验、GLM-4.7-Flash adaptation 和 QAT。',
    remaining('基础训练详细日志和设备','附录 A 披露各阶段 LR，并回引 GLM-4.5 的其他超参。未单列主训 warm-up 步数、独立批量曲线、MTP 损失的 GLM-5 专属表、router z-loss、完整 dtype 和总卡时。',g5(5,'§2.1 Multi-token Prediction'),g5(9,'§2.4'),g5(36,'附录 A'))),
  review('minimax-01-paper',['§2.1–2.2.2 pp.4–9', '§3.1–3.2、式 15–16 / 图 9–12 pp.14–19', '§4.1–4.2、图 13–14、表 6 pp.22–25', '§6.2–6.3 pp.36–37'],
    '初始文本预训、小模型注意力控制试验、长窗续训和视觉塔分别按报告口径。',
    remaining('Text-01 与 VL-01 的完整优化账本','Text-01 初训段列 β 和 WD，未列 ε、梯度裁剪阈值或逐阶段设备并行度。VL-01 仅列阶段数据和训练模块，缺优化器、各阶段 LR / batch / 最大文本窗口。',m01(15,'§3.1'),m01(24,'§4.2'),m01(37,'§6.3'))),
  review('minimax-m1-paper',['表 1 p.3', '§2.1–2.2 p.4', '§3.2 p.7', '§4.3 p.12'],
    '续训按 7.5T、SFT 按数据比例，RL 设备和生成预算按独立阶段记录。',
    remaining('共用续训的批量和设备','§2.1 只报告微批增大、辅助系数调小，未列实际批量、并行度、优化器或 checkpoint 的续训卡数；512 张 H800 对应 RL。',m1(4,'§2.1 Training Recipe'),m1(5,'§3 Efficient RL Scaling')),
    remaining('四阶段扩窗中点','§2.1 仅列起点 32K、终点 1M 及阶段数。表 1 的生成预算来自另一阶段。',m1(3,'表 1'),m1(4,'§2.1 Long Context Extension'))),
  review('minimax-m2-paper',['§2.1–2.2、表 1 pp.3–4', '§2.2.2–2.3、表 2–3 pp.5–6', '§3 数据与窗 pp.6–7'],
    '恒定与衰减使用 M2 基座口径；SWA 表 2 为预训对照，表 3 是 SFT 对照，表 1 是 17.8B 研究模型。',
    remaining('M2 生产优化器、数值 LR、全局批和卡时','§2–3 给训练阶段、MTP 损失权重和数据体量，未给主模型优化器、绝对学习率、全局批量或基座训练系统拓扑。',m2(3,'§2.1 Overall Architecture'),m2(5,'§2.3'),m2(6,'§3 Data Distribution'))),
  review('moonlight-muon',['§2.1–2.3 pp.2–5、式 4、算法 1', '§3.3 pp.7–8', '附录 A、表 8 p.14', '附录 C–D、图 7 pp.15–17'],
    '矩阵更新与生产课程有直接依据；表 8 为小模型 RMS 对照。',
    remaining('生产 tokenizer、卡数及累计卡时','生产节回引前期数据与 DeepSeek-V3-Small 架构，未列生产分词词表或算法、硬件卡数、最终总步数。官方 toy 用另一数据和配置。',moon(7,'§3.3 Pretraining Data'),moon(8,'§3.3'),moon(15,'附录 C'),official('moonlight-toy-train','main · toy dataset / tokenizer'))),
  review('kimi-k2-paper',['§2.1–2.2、算法 1 pp.3–6', '§2.3–2.5、表 2 pp.6–9', '附录 D–E p.30'],
    '比较中的推导步数以报告主曲线为分母，同时保留文末局部 token 口径。',
    remaining('生产分词方法、全组卡数与尾段总量关系','发布卡给 160K 词表，未给具体分词算法；256 GPU 是模型并行组，报告不列生产并行组总数；400B+60B 和声明的 15.5T 未明确展开一张合计表。',k2Card,k2(8,'§2.4.2'),k2(9,'§2.5'))),
  review('kimi-k25-paper',['§2.1 与表 1 p.3', '表 3 与 §4.2–4.4 pp.7–8', '§4.5.1 p.10', '附录 B–C.1 pp.22–23'],
    '核对 ViT/Tower、投影短训、图文联合和长窗，加入训练系统附录。',
    remaining('生产混合权重、优化器与集群卡时','联合配方只给编码语料的相对提高与配源 epoch 控制，未列比例、损失权重、各阶段 batch 或主训 LR；附录 C 给机型和节点倍数，未给节点总数。',k25(8,'§4.3 Joint Training Stages'),k25(23,'附录 C'))),
  review('kimi-k3-paper',['§2.1–2.5、图 3 和图 6 pp.4–10', '§3.1–3.4、表 1 pp.10–12', '§5.1.2–5.2.3 pp.18–21'],
    '标出 KDA 块内和跨 rank 状态、视觉初始化对照、激活压缩与 MoonEP 缓冲界。',
    remaining('生产预算和完整内存消融','§3.2 只报相对缩放结果，§3.3 给日程形状，§5.2 给机制及理论缓存界；未列生产 token、准确 LR 与 batch、训练硬件/卡时，亦无逐项内存对照整表。',k3(10,'§3.2 Scaling Law'),k3(11,'§3.3 Training Recipe'),k3(19,'§5.2.1'),k3(20,'§5.2.2'))),
  review('glm-45-release',['模型下载表', '本地 BF16/FP8 部署 GPU 表', 'LoRA 训练示例'],
    'H100 数量用于服务和 LoRA 示例，保留 Air-Base 与 Air 聊天量化版本的对应关系。'),
  review('glm-5-card',['Introduction', 'Benchmark footnotes', 'Serve GLM-5 Locally'],
    '模型卡的部署参数归服务口径，主训练的 DSA 和 INT4 边界回到论文。'),
  review('minimax-01-inference',['torch_dtype / quantization_config', 'device_map', 'generate 调用'],
    '官方脚本按推理解读取 BF16 dtype、INT8 权重量化选项与设备数量。'),
  review('minimax-m2-release',['At a glance', 'Local Deployment Guide / Inference Parameters'],
    '发布和服务的量化口径保留，基础训练策略以系列论文 §2–3 为准。'),
  review('minimax-m25-card',['Overview', 'Training / Forge', 'Model Weights'],
    '模型卡训练段的 Forge、CISPO 和过程反馈归 RL 迭代。'),
  review('minimax-m25-config',['head_dim / rotary_dim / rope_theta', 'num_mtp_modules', 'quantization_config'],
    '记录发布 checkpoint 的可执行架构与权重量化配置。'),
  review('moonlight-toy-train',['Muon 参数筛选及 AdamW backup', 'Qwen2Tokenizer / DataLoader', 'get optimizer'],
    '开源 toy 脚本可验证参数分派和调用，词表、训练 batch 只适用于脚本。'),
  review('kimi-k2-release',['Model Variants', 'Model Summary', 'Deployment'],
    '卡片区分 Base 与 Instruct，报告摘要式约 32B；比较采用技术报告表 2 的细化值。'),
  review('kimi-k3-card',['Model Summary', 'Native MXFP4 Quantization', 'Deployment'],
    '模型卡确认 QAT 从 SFT 开始；预训练精度与硬件仍以报告系统节为准。'),
]
