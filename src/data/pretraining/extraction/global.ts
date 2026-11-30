import type { EvidenceRef, Fact } from '../types'
import type { ExtractionRecord, RecipePatch, SourceExtractionAudit } from './types'

const at = (sourceId: string, locator: string, page?: number): EvidenceRef =>
  page === undefined ? { sourceId, locator } : { sourceId, locator, page }

const reported = (value: string, evidence: EvidenceRef, note?: string): Fact =>
  note ? { value, kind: 'reported', evidence, note } : { value, kind: 'reported', evidence }

const prior: Partial<Record<string, { novelty: 'expanded' | 'structured' | 'corrected'; priorLocation: string }>> = {
  'gpt3-adam': { novelty: 'structured', priorLocation: 'openai-gpt3-adam-batch；gpt3-13b.optimizer' },
  'gpt3-decay': { novelty: 'structured', priorLocation: 'openai-gpt3-adam-batch' },
  'gpt3-clip': { novelty: 'structured', priorLocation: 'openai-gpt3-adam-batch' },
  'gpt3-warmup': { novelty: 'structured', priorLocation: 'openai-gpt3-adam-batch' },
  'gpt3-cosine': { novelty: 'expanded', priorLocation: 'openai-gpt3-adam-batch；补下限训练尾段行为' },
  'gpt3-batch-ramp': { novelty: 'structured', priorLocation: 'openai-gpt3-adam-batch；gpt3-13b.batch' },
  'gpt3-batch-choice': { novelty: 'structured', priorLocation: 'openai-gpt3-adam-batch' },
  'gpt3-packing': { novelty: 'structured', priorLocation: 'openai-gpt3-packing' },
  'gpt3-residual-init': { novelty: 'expanded', priorLocation: 'openai-gpt2-bytes-preln；补 GPT-3 继承关系的准确公式' },
  'gpt3-mix-rates': { novelty: 'expanded', priorLocation: 'openai-gpt3-mixture；补其余三个语料的样本比及轮数' },
  'gpt3-crawl-classifier': { novelty: 'expanded', priorLocation: 'openai-gpt3-mixture；补特征和 Pareto 参数' },
  'gpt3-minhash': { novelty: 'expanded', priorLocation: 'openai-gpt3-mixture；补 MinHashLSH 的哈希数' },
  'gpt3-13gram': { novelty: 'expanded', priorLocation: 'openai-gpt3-decontamination；补 200 字符窗和片段去除条件' },
  'gpt3-175b-compute': { novelty: 'expanded', priorLocation: 'openai-gpt3-distributed；补表 D.1 参数基数与 PFLOP/s·天表值' },
  'gptoss-training-kernel': { novelty: 'structured', priorLocation: 'openai-gptoss-train-deploy' },
  'gptoss-mxfp4-scope': { novelty: 'structured', priorLocation: 'openai-gptoss-train-deploy' },
  'gptoss-router-renorm': { novelty: 'expanded', priorLocation: 'openai-gptoss-routing-attention；补 SwiGLU 钳制与残差' },
  'gptoss-attention-sink': { novelty: 'structured', priorLocation: 'openai-gptoss-routing-attention' },
  'gpt4-loss-projection': { novelty: 'structured', priorLocation: 'openai-gpt4-predictable-scaling' },
  'gpt4-humaneval-projection': { novelty: 'expanded', priorLocation: 'openai-gpt4-predictable-scaling；补筛题条件' },
  'palm-adafactor-rms': { novelty: 'expanded', priorLocation: 'google-palm-optimizer-zloss；明确按参数矩阵的 RMS 缩放' },
  'palm-adaptive-beta2': { novelty: 'expanded', priorLocation: 'google-palm-optimizer-zloss；补与 β₂=0.99 的稳定性对照' },
  'palm-no-warmup': { novelty: 'structured', priorLocation: 'palm-540b.learningRate' },
  'palm-final-step': { novelty: 'structured', priorLocation: '档案 google-palm-optimizer-zloss 已给 50K、115K 切点与 255K 末步' },
  'palm-no-pipeline': { novelty: 'structured', priorLocation: 'google-palm-pathways-mesh' },
  'palm-activation-remat': { novelty: 'expanded', priorLocation: 'google-palm-pathways-mesh；补 75% 非注意力与 100% 注意力重算' },
  'palm-dcn-burst': { novelty: 'expanded', priorLocation: 'google-palm-pathways-mesh；补实验的主机数量' },
  'palm-bitwise-resume': { novelty: 'structured', priorLocation: 'google-palm-determinism' },
  'palm-spike-recovery': { novelty: 'structured', priorLocation: 'google-palm-determinism' },
  'palm-spike-ablation': { novelty: 'structured', priorLocation: 'google-palm-determinism' },
  'palm-token-scope': { novelty: 'corrected', priorLocation: 'palm-540b.tokens；google-palm-mixture-tokenizer' },
  'palm2-iso-flop': { novelty: 'expanded', priorLocation: 'google-palm2-isoflop；补各运行独立走完余弦' },
  'palm2-language-selection': { novelty: 'expanded', priorLocation: 'google-palm2-isoflop；补平行对语言方向及过滤口径' },
  'gemini1-ici-elastic': { novelty: 'structured', priorLocation: 'google-gemini1-resilience' },
  'gemini1-static-collectives': { novelty: 'structured', priorLocation: 'google-gemini1-resilience' },
  'gemini1-goodput': { novelty: 'structured', priorLocation: 'google-gemini1-resilience' },
  'gemini1-sdc-replay': { novelty: 'expanded', priorLocation: 'google-gemini1-resilience；补作者预期频率' },
  'gemini1-mix-anneal': { novelty: 'expanded', priorLocation: 'google-gemini1-native-mixture；补后期增权的方向' },
  'gemini1-window-eval': { novelty: 'expanded', priorLocation: 'google-gemini1-native-mixture；补 98% 准确率与长文 NLL 条件' },
  'gemini15-pod': { novelty: 'structured', priorLocation: 'gemini15-pro.hardware' },
  'gemini15-text-needle': { novelty: 'expanded', priorLocation: 'google-gemini15-long-eval；补 10M 条件和 99.2% 读数' },
  'gemini25-slice-elasticity': { novelty: 'structured', priorLocation: 'google-gemini25-elasticity-sdc' },
  'gemini25-sdc-checksums': { novelty: 'structured', priorLocation: 'google-gemini25-elasticity-sdc' },
  'gemini25-wall-compute': { novelty: 'structured', priorLocation: 'google-gemini25-elasticity-sdc' },
  'gemma2-distill-target': { novelty: 'expanded', priorLocation: 'google-gemma2-distillation-tpu；补损失公式及其优化变量' },
  'gemma2-logit-softcap': { novelty: 'structured', priorLocation: 'google-gemma-local-q-at' },
  'gemma2-rmsnorm': { novelty: 'structured', priorLocation: 'google-gemma-local-q-at' },
  'gemma2-gqa-ratios': { novelty: 'expanded', priorLocation: 'gemma2 各版本 attention；补逐规模头维' },
  'gemma2-optimizer-shard': { novelty: 'structured', priorLocation: 'google-gemma2-distillation-tpu' },
  'gemma3-teacher-renorm': { novelty: 'expanded', priorLocation: 'google-gemma-local-q-at；补按教师概率采样及未采位置置零' },
  'gemma3-rope-rescale': { novelty: 'expanded', priorLocation: 'google-gemma-local-q-at；补局部/全局基频及尺度因子' },
  'gemma3-qk-norm': { novelty: 'expanded', priorLocation: 'gemma3-27b-base.attention；补替换 soft-cap 的范围及保留双侧 RMSNorm' },
  'gemma3-precompute-vision': { novelty: 'structured', priorLocation: 'google-gemma-local-q-at' },
  'gemma3-sharded-optimizer': { novelty: 'expanded', priorLocation: 'gemma3-27b-base.parallelism；补带语义的分片和跨 Pod 实现' },
  'gemma3-qat-stage': { novelty: 'expanded', priorLocation: 'google-gemma-local-q-at；补微调数据分布和量化格式' },
  'seed15vit-masked-target': { novelty: 'structured', priorLocation: 'seed-vit-objectives' },
  'seed15vit-contrastive-pool': { novelty: 'expanded', priorLocation: 'seed-vit-objectives；补具体初始化、池化尺寸与两个损失' },
  'seed15vit-mico': { novelty: 'expanded', priorLocation: 'seed-vit-objectives；补四路模态及各编码器' },
  'seed15vit-native-packing': { novelty: 'structured', priorLocation: 'seed-native-resolution' },
  'seed15-video-fps': { novelty: 'structured', priorLocation: 'seed-frame-budget' },
  'seed15-video-token-budget': { novelty: 'structured', priorLocation: 'seed-frame-budget' },
  'seed15-rare-vis-ablation': { novelty: 'expanded', priorLocation: 'seed-ocr-grounding-data；补三组实测分与轮次' },
  'seed15-schedule-tail': { novelty: 'expanded', priorLocation: 'seed-stage-transitions；补前两阶段最小学习率' },
  'seed15-text-retention': { novelty: 'expanded', priorLocation: 'seed-stage-transitions；补文本混料例 5%' },
  'seed15-vision-load-balance': { novelty: 'structured', priorLocation: 'seed-vl-hybrid-mesh' },
  'seed15-pp-loader': { novelty: 'structured', priorLocation: 'seed-data-loading-restart' },
  'seed15-fault-resume': { novelty: 'structured', priorLocation: 'seed-data-loading-restart' },
  'bagel-mask-subdomains': { novelty: 'corrected', priorLocation: 'seed-bagel-mask；原机制只描述图文交错，缺多图带噪条件' },
  'bagel-flex-attention-speed': { novelty: 'structured', priorLocation: 'seed-bagel-mask' },
  'bagel-sampling-ratios': { novelty: 'expanded', priorLocation: 'seed-bagel-mixture；补分阶段六路权重' },
  'bagel-resolution-stages': { novelty: 'expanded', priorLocation: 'seed-bagel-mixture；补各阶段图像短边长边限制' },
  'bagel-generation-ratio-ablation': { novelty: 'expanded', priorLocation: 'seed-bagel-mixture；补 50%→80% 的 MSE 与 CE 读数' },
  'bagel-lr-ablation': { novelty: 'expanded', priorLocation: 'seed-bagel-mixture；补两损失对学习率的相反响应' },
  'seedoss-rope-base': { novelty: 'expanded', priorLocation: 'seed-oss-synthetic-control；补 RoPE 基频 10⁷' },
  'seedoss-synthetic-mix': { novelty: 'expanded', priorLocation: 'seed-oss-synthetic-control；补两版本实际成绩' },
  'veomni-modular-data-mesh': { novelty: 'expanded', priorLocation: 'seed-veomni-framework；补全局设备网格与视觉 DP/FSDP 选择' },
  'veomni-cross-layout-state': { novelty: 'expanded', priorLocation: 'seed-data-loading-restart；补异构组件与状态卸载' },
  'veomni-context-test-figure': { novelty: 'expanded', priorLocation: 'seed-veomni-framework；补 7B/72B 各自实测 MFU' },
}

export const records: ExtractionRecord[] = []

function detail(
  organization: ExtractionRecord['organization'],
  modelIds: string[],
  domain: ExtractionRecord['domain'],
  id: string,
  topic: string,
  value: string,
  scope: string,
  explanation: string,
  evidence: EvidenceRef[],
  gap: ExtractionRecord['gap'] = 'missing-detail',
) {
  const previous = prior[id]
  records.push({ id: 'audit-global-' + id, organization, modelIds, domain, topic, value, scope, explanation, evidence, gap, kind: 'reported', ...(previous ?? { novelty: 'new' }) })
}

const gpt3 = ['gpt3-175b', 'gpt3-13b']
const gptTraining = at('gpt3', '附录 B · Details of Model Training', 43)
const gptArchitecture = at('gpt3', '§2.1 · 表 2.1 与模型架构说明', 8)
const gptMix = at('gpt3', '§2.2 · 表 2.2', 9)
const gptFiltering = at('gpt3', '附录 A · Details of Common Crawl Filtering', 43)
const gptOverlap = at('gpt3', '附录 C · Initial training set filtering', 43)
const gptCompute = at('gpt3', '附录 D · 表 D.1', 46)
const gpt3Scope = 'GPT-3 全系列预训练，包含 13B 和 175B'
detail('openai', gpt3, 'optimization', 'gpt3-adam', 'Adam 动量系数与 epsilon', 'β₁=0.9，β₂=0.95，ε=10⁻⁸', gpt3Scope, '二阶动量决定优化器用多长的梯度历史估计波动，epsilon 避免分母过小。', [gptTraining], 'missing-field')
detail('openai', gpt3, 'optimization', 'gpt3-decay', '权重衰减', '权重衰减 0.1', gpt3Scope, '它给权重增长施加轻度约束，报告未详列哪些参数张量有豁免。', [gptTraining])
detail('openai', gpt3, 'stability', 'gpt3-clip', '全局梯度裁剪', '全局梯度范数上限 1.0', gpt3Scope, '一次异常大梯度会被整体缩小，保留梯度方向。', [gptTraining])
detail('openai', gpt3, 'optimization', 'gpt3-warmup', '按已见 token 预热', '前 3.75 亿 token 线性升学习率', gpt3Scope, '批大小会变动，按 token 描述才能清楚说明启动阶段的样本曝光。', [gptTraining])
detail('openai', gpt3, 'optimization', 'gpt3-cosine', '余弦调度与学习率下限', '到 260B token 降至峰值的 10%，余下训练保持该比例。峰值 175B 为 6×10⁻⁵，13B 为 10⁻⁴。', gpt3Scope, '余弦调度用一段时间逐步减小更新幅度，预训练末段仍以固定的低学习率更新。', [gptTraining, gptArchitecture])
detail('openai', gpt3, 'optimization', 'gpt3-batch-ramp', '全局 token 批线性升载', '从 32K token 起，在前 4B–12B token 内线性增至各模型目标批量。175B 目标 3.2M，13B 目标 2M。', '4B–12B 为全系列范围，附录未逐个绑定模型', '用目标批量除总 token 会漏掉小批阶段的更新。', [gptTraining, gptArchitecture])
detail('openai', gpt3, 'systems', 'gpt3-batch-choice', '梯度噪声量测指导批量', '训练时测量 gradient noise scale 选择批大小', gpt3Scope, '以梯度的观测波动判断增加样本能否继续改善一次更新的估计。', [at('gpt3', '§2.3 · Training Process', 9)])
detail('openai', gpt3, 'context', 'gpt3-packing', '定长文档打包与注意力掩码', '全程使用 2,048 token 序列。同窗口内用结束符分隔文档，不额外加跨文档掩码。', gpt3Scope, '拼接短文档能把窗口填满，模型可借结束符学习文档边界。', [gptTraining])
detail('openai', gpt3, 'architecture', 'gpt3-residual-init', '沿用 GPT-2 残差初始化', '残差层初始权重乘 1/√N，N 是残差层数；子块输入采用预归一化。', 'GPT-3 §2.1 明确沿用 GPT-2 改进初始化，公式见 GPT-2 §2.3', '深度越大，每层初始残差贡献越小，缓解残差信号逐层累积。', [gptArchitecture, at('gpt2', '§2.3 · Model, 残差初始化', 4)])
detail('openai', gpt3, 'data', 'gpt3-without-replacement', '语料内无放回采样', '语料采样在到达 epoch 边界之前无放回', gpt3Scope, '一轮内避免重复抽到同一条样本，混采仍可让优质小语料跨轮重复。', [gptTraining])
detail('openai', gpt3, 'data', 'gpt3-mix-rates', '五路语料抽样与实际曝光', 'Common Crawl / WebText2 / Books1 / Books2 / Wikipedia 库存 410 / 19 / 12 / 55 / 3B；表列权重 60 / 22 / 8 / 8 / 3%；300B token 对应 0.44 / 2.9 / 1.9 / 0.43 / 3.4 轮。', '表 2.2 权重为样本比例和约数，库存及曝光为 token 口径', 'WebText2 和 Wikipedia 因采样倾斜被看到多轮；单看库存会低估其训练作用。', [gptMix])
detail('openai', gpt3, 'data', 'gpt3-crawl-classifier', 'Common Crawl 质量重采样', 'Spark tokenizer + HashingTF 特征训练逻辑回归；文档仅在 Pareto(α=9) 样本大于 1−质量分时保留。', 'GPT-3 Common Crawl 子语料在去重前的清洗步骤', '高分文档更易留下，同时保留一些分布外内容。', [gptFiltering])
detail('openai', gpt3, 'data', 'gpt3-minhash', '模糊文档去重配置', '使用 Spark MinHashLSH，10 个哈希；另在 Common Crawl 模糊移除 WebText，数据集平均减小约 10%。', 'GPT-3 附录 A 预训练语料', '近似哈希能聚合同一内容的小改版，比只去掉完全相同的文档覆盖更广。', [gptFiltering])
detail('openai', gpt3, 'data', 'gpt3-13gram', '基准污染切除窗口', '搜索基准的 13-gram 碰撞，移除命中及周围 200 字符窗口；舍弃短于 200 字符的片段；被分成超过 10 片的文档整篇丢弃。', 'GPT-3 附录 C 的拟用过滤规则，§2.2 承认实现缺陷漏掉部分重合', '保留长文档不相交的部分可以降低误去除成本，需结合残留污染分析读成绩。', [gptOverlap, gptMix])
detail('openai', ['gpt3-175b'], 'evaluation', 'gpt3-175b-compute', '175B 预训练计算估计', '3.14×10²³ FLOPs，3.64×10³ PFLOP/s·天', '附录 D 表用 174.6B 参数、300B token 和每参数每 token 6 FLOPs，忽略注意力运算', '这是模型计算工作量的估算；表格也列出用于计算的参数与 token 口径。', [gptCompute], 'missing-field')
detail('openai', ['gpt3-13b'], 'evaluation', 'gpt3-13b-compute', '13B 预训练计算估计', '2.31×10²² FLOPs，2.68×10² PFLOP/s·天', '附录 D 表用 12.85B 参数、300B token 和每参数每 token 6 FLOPs，忽略注意力运算', '用相同近似可比较 GPT-3 不同尺寸训练的计算规模。', [gptCompute], 'missing-field')

const gptoss = ['gpt-oss-120b', 'gpt-oss-20b']
const ossTrain = at('gptoss', '§2.4 · Pretraining, Training', 6)
const ossQuant = at('gptoss', '§2.1 · Quantization；表 1', 5)
const ossArchitecture = at('gptoss', '§2.2 · Architecture', 5)
detail('openai', gptoss, 'systems', 'gptoss-training-kernel', 'H100 预训练专家和注意力内核', 'PyTorch、为专家优化的 Triton 内核及 FlashAttention。120b 约 210 万 H100 小时，20b 约少一个数量级。', '§2.4 预训练计算设备和运行口径', '专家投影和注意力各有专用内核以减小运行时间及显存开销。', [ossTrain])
detail('openai', gptoss, 'precision', 'gptoss-mxfp4-scope', 'MXFP4 出现在后训练', '后训练专家权重使用 MXFP4，含块比例开销为 4.25 bit/专家权重参数。', '模型卡 §2.1 后训练及发布权重；§2.4 只列预训练设备与内核', '专家权重占两版参数的九成以上，因此压缩它们可大幅降低部署显存。', [ossQuant, ossTrain])
detail('openai', gptoss, 'architecture', 'gptoss-router-renorm', '入选专家的路由分数再归一化', '线性路由选 top-4，对这 4 个投影分数计算 softmax 权重；专家 SwiGLU 带钳制与残差连接。', '120b 和 20b 的 MoE block，专家池分别 128 和 32', '只对入选专家归一化，输出可直接按四个专家的权重混合。', [ossArchitecture])
detail('openai', gptoss, 'architecture', 'gptoss-attention-sink', '每头可学习 softmax sink', '注意力每头在 softmax 分母中加入可学习偏置项。', '两版模型每个注意力头，既有局部 128 token 层也有全局层', '一部分注意力质量可流向无值项，使该头有能力近似跳过读词。', [ossArchitecture])

const gpt4Scope = at('gpt4', '§2 · Scope and Limitations of this Technical Report', 2)
detail('openai', ['gpt4-2023'], 'evaluation', 'gpt4-loss-projection', '小模型外推代码验证损失', 'GPT-4 同方法小模型进行最高约 10,000 倍计算跨度的 L(C)=aCᵇ+c 外推；内部代码验证集排除于训练。', '技术报告 §3.1 与图 1，横轴归一化至 GPT-4', '训练初期即可用较便宜的运行检查终点损失是否符合预期。', [at('gpt4', '§3.1 · Loss Prediction', 2), at('gpt4', '图 1 · Internal codebase final loss', 3)])
detail('openai', ['gpt4-2023'], 'evaluation', 'gpt4-humaneval-projection', 'HumanEval 子集能力外推', '约 1,000 倍计算跨度，拟合 23 道题的平均 log pass rate；只选在一定采样量下所有研究模型都能至少解出一次的题。', '技术报告 §3.2 与图 2，计算量轴相对 GPT-4 归一化', '过低的通过率难估计，所以作者用可测子集来拟合而非逐题外推。', [at('gpt4', '§3.2 · HumanEval；图 2 及筛题条件', 3), at('gpt4', '§3.2 · HumanEval 筛题条件', 4)])

export const patches: RecipePatch[] = []
export const coverage: SourceExtractionAudit[] = []

const palm = ['palm-540b']
const palmSetup = at('palm', '§5 · Training Setup', 10)
const palmCompute = at('palm', '附录 B · 表 22，Compute Usage and Environmental Impact', 66)
const palmCheckpoints = at('palm', '§6.8 · Analysis, 评估检查点选择', 34)
const palmMesh = [at('palm', '§4 · 2D finalized Pod 内并行', 7), at('palm', '§4 · 图 2，Pathways 跨 Pod 同步', 8)]
const palmRun = 'PaLM 540B 预训练'
detail('google', palm, 'optimization', 'palm-adafactor-rms', 'Adafactor 参数相对缩放', '二阶状态不做矩阵分解；按各参数矩阵的 RMS 缩放该矩阵的学习率。', palmRun, '词嵌入与归一化尺度可采用各自的更新尺度，减少为所有张量手工改同一学习率的需要。', [palmSetup])
detail('google', palm, 'stability', 'palm-adaptive-beta2', '随步数变化的二阶动量', 'β₁=0.9，β₂(k)=1−k⁻⁰·⁸；全局梯度裁剪 1.0。', palmRun, '作者报告该 β₂ 比常值 0.99 更稳定，特别是训练低频嵌入时。', [palmSetup])
detail('google', palm, 'optimization', 'palm-no-warmup', '初段恒定调度与动态权衰减', '前 10K 步学习率固定 0.01；其后按步数的倒数平方根调度。权衰减取当前学习率平方。', palmRun, '开始阶段每步学习率一致，后期随学习率降低也减弱正则强度。', [palmSetup])
detail('google', palm, 'stability', 'palm-init', '分张量初始化及共享 logit 缩放', '核权重采用 fan-in 方差缩放；输入嵌入 N(0,1)，共享输出嵌入的 logits 乘 1/√嵌入维度。', palmRun, '嵌入输入未做层归一化，输出端另外缩放共享矩阵产生的 logits。', [palmSetup])
detail('google', palm, 'optimization', 'palm-final-step', '逐步放大全局批量至 255K 步', '前 50K 步为 512 条，之后 1,024 条至 115K，随后 2,048 条至 255K；每条 2,048 token。', palmRun, '小批量有利于前段样本利用，放大后 TPU 矩阵更大、吞吐更高。', [palmSetup], 'missing-field')
detail('google', palm, 'context', 'palm-packed-eod', '固定窗口切分与填充消除', '先拼接样本，由 [eod] 区分，再切分为恰好 2,048 token；可从文档中间切断，无 padding。', palmRun, '固定窗口每位都放真实 token，避免把计算用于填充位。', [palmSetup])
detail('google', palm, 'optimization', 'palm-pretrain-dropout', '预训练关闭 dropout', 'PaLM 预训练不用 dropout；大部分微调使用 0.1。', '§5 预训练与微调的对比', '把两阶段参数分开，才能复现基础模型的前向计算。', [palmSetup])
detail('google', palm, 'systems', 'palm-no-pipeline', '两 Pod 无流水线同步数据并行', '每 Pod 12 路模型切分×256 路全分片 DP；每个 Pod 汇聚自己的半批梯度，再与另一 Pod 对应主机 1:1 同步。', palmRun, '重分片和跨 Pod 梯度交换支持 6,144 个芯片，无需将批次拆成流水线微批。', [...palmMesh, at('palm', '§4 · Pathways Networking Stack', 9)])
detail('google', palm, 'systems', 'palm-activation-remat', '每层激活保留与重计算比例', '每层保留一个全分片激活张量；反向重算约 75% 的非注意力前向 FLOPs 和全部注意力前向 FLOPs。', palmRun, '用额外计算换可容纳更大的批量，实际提高整体吞吐。', [...palmMesh, palmCompute])
detail('google', palm, 'systems', 'palm-dcn-burst', '跨 Pod 每对主机单步梯度传输', '约 1.3 GB/主机对/步，所有主机对同时交换约形成 81 Tbps 突发流量。', '6,144 TPUv4 芯片接入 1,536 主机，Pod 间梯度同步', '高峰集中在反向完成以后，因此网络拥塞会直接拖延下一更新。', [at('palm', '§4 · Pathways Networking Stack', 9)])
detail('google', palm, 'stability', 'palm-bitwise-resume', '按步复现数据与运算', 'JAX + XLA + T5X 提供逐位确定性；打乱数据写入随机访问格式，每步的批内容仅取决于步号。', palmRun, '恢复时可以重放同一批，验证异常是否能准确重现。', [palmSetup])
detail('google', palm, 'stability', 'palm-spike-recovery', '损失尖峰回滚与跳过批次', '540B 约出现 20 次尖峰，回到尖峰开始约 100 步之前，并跳过约 200–500 批。', '较小 PaLM 未见同类尖峰；此处记录 540B 主运行', '替换异常点附近的数据后仍从有效参数恢复，作者报告同一位置未再尖峰。', [at('palm', '§5.1 · Training Instability', 11)])
detail('google', palm, 'stability', 'palm-spike-ablation', '尖峰附近批次的复跑条件', '用同一组邻近尖峰的数据，从更早的不同检查点重跑，未见尖峰。', 'PaLM 540B 损失不稳定性消融', '报告据此怀疑数据与当时的参数状态共同触发尖峰。', [at('palm', '§5.1 · Training Instability', 11)], 'missing-ablation')
detail('google', palm, 'evaluation', 'palm-flops', 'PaLM 540B 计算量与重算口径', '表列 Train FLOPs 2.56×10²⁴（29,600 PFLOP/s·天）；每 token 带注意力 3.28 TFLOPs，加重算后 4.10 TFLOPs。', '表 22，540B/780B token；训练总量列对应 3.28 TFLOPs/token', '每 token 两种列口径能把有效模型计算与为节省显存的额外计算区分开。', [palmCompute], 'missing-field')
detail('google', palm, 'evaluation', 'palm-hours', '分两种 TPU 配置记录时间和排放', '6,144 个 TPUv4 芯片用 1,200 小时，3,072 芯片用 336 小时，含部分停机与重复训练步；报告净排放 271.43 tCO₂e。', 'PaLM 540B，附录 B 的系统运行与排放口径', '芯片数与对应时长必须成对读取，避免将两个配置误当作同一集群配置。', [palmCompute])
detail('google', palm, 'evaluation', 'palm-token-scope', '表 22 的 780B 只适用于 540B 与 8B', '540B / 8B 评估检查点为 780B token，62B 误选了 795B 检查点；附录表 22 的计算估计沿用该曝光。', 'PaLM 540B 的训练 token 字段原来将三种尺寸均写为 780B', '复现实验时保留 62B 的计算口径例外，避免低估其 token 曝光。', [palmCheckpoints, palmCompute], 'correction')

const palm2 = ['palm2-large']
const palm2Scale = at('palm2', '§2.1 · 图 4；附录 A.1 见 PDF p.42', 7)
const palm2Appendix = at('palm2', '附录 A.1 · Scaling laws', 42)
const palm2Data = at('palm2', '§3 · Training dataset', 9)
detail('google', palm2, 'optimization', 'palm2-iso-flop', '等 FLOPs 试验的 token 与余弦控制', '四档 10¹⁹、10²⁰、10²¹、10²² FLOPs；D≈C/(6N)，每次运行的余弦学习率在最后一个训练 token 衰减完。', 'PaLM 2 报告缩放研究；专用试验模型与数据混合', '不同长度的训练都走完自己的调度，减少比较终点损失时的调度偏差。', [palm2Scale, palm2Appendix])
detail('google', palm2, 'evaluation', 'palm2-nonemb-fit', '拟合使用非嵌入参数数', '6ND 计算估计使用总参数 N；等 FLOPs 曲线拟合最优规模时使用非嵌入参数，三点留一估计外推误差。', 'PaLM 2 附录 A.1 缩放试验', '分清横轴与计算估计的参数口径有利于复现拟合。', [palm2Appendix])
detail('google', palm2, 'evaluation', 'palm2-loss-downstream', '损失最优尺寸与下游最优对照', '10²² FLOPs 对照中约 9.5B 得到最低验证损失；1-shot 多任务评估略逊于约 16.1B。', '表 1、§2.2、表 15 的缩放试验模型；架构和配料与发布版不同', '选择参数规模也需同时看下游目标、吞吐和服务延迟。', [at('palm2', '§2.2 · 表 1 与 downstream metric evaluations', 8), at('palm2', '附录 A.1 · 表 15', 43)], 'missing-ablation')
detail('google', palm2, 'data', 'palm2-language-selection', '平行配对方向与语言采样约束', '数百语言的平行对均有一侧是英语，另混入非英语单语文本；未设置显式的语言保留或删除过滤。', 'PaLM 2 预训练语料，表 21 只统计多语言网页子集', '可解释英语与其他语言的翻译覆盖，网页份额不能直接充当总配料。', [palm2Data])
detail('google', palm2, 'data', 'palm2-condition-tags', '少量预训练资料加入控制标签', '固定版本 Perspective API 给小部分文本标记毒性控制 token，供推理时调节生成。', 'PaLM 2 §3 训练语料，不含确切比例', '对部分样本显式记录一个属性，可让模型学习有条件地生成。', [palm2Data])

const gemini1 = ['gemini10-ultra']
const gemini1Mesh = at('gemini1', '§3 · Training Infrastructure', 5)
const gemini1Mix = at('gemini1', '§4 · Pre-Training Dataset，阶段配比', 6)
detail('google', gemini1, 'systems', 'gemini1-ici-elastic', '光交换重构 TPU 三维环面', '每 SuperPod 4,096 TPUv4，光交换可在约 10 秒将 4×4×4 芯片立方块重构成三维环面；Ultra 保留少数立方块作热备。', 'Gemini 1.0 Ultra，SuperPod 内 ICI，跨 SuperPod 同步 DP', '拓扑可重组，硬件维护时可换入热备，减少整个作业暂停。', [gemini1Mesh])
detail('google', gemini1, 'systems', 'gemini1-static-collectives', '编译期重叠集合通信', 'JAX / Pathways 单 Python 控制器；GSPMD 分片后由 MegaScale XLA 静态安排集合通信与计算重叠。', 'Gemini 1.0 最大规模运行', '预排通信降低每步因集体等待产生的波动。', [gemini1Mesh])
detail('google', gemini1, 'stability', 'gemini1-goodput', '内存副本恢复与 goodput', '故障后直接由完整内存副本恢复，最大规模作业 goodput 从 85% 升到 97%。', 'goodput 定义为计算有效新步骤所耗时间除以作业经过时间', '避免等待持久存储读盘，缩短从机器失败到继续训练的时间。', [gemini1Mesh])
detail('google', gemini1, 'stability', 'gemini1-sdc-replay', '确定性重放定位静默数据损坏', '确定性重放隔离错误计算；在闲置机器及热备上主动运行 SDC 扫描器。', 'Gemini 1.0 Ultra 训练基础设施，作者估计大规模 SDC 周至双周出现一次', '机器即使没有崩溃也可能返回错误结果；复现异常可定位并移除坏硬件。', [gemini1Mesh])
detail('google', gemini1, 'data', 'gemini1-mix-anneal', '训练后期提升领域数据权重', '小模型消融决定最终配方及权重；训练分段，在末段提高相关领域数据采样份额。', 'Gemini 1.0 系列；阶段边界和具体数值未列', '训练末段接触更高比例的目标领域数据，能让最后的更新聚焦于这些任务。', [gemini1Mix])
detail('google', gemini1, 'evaluation', 'gemini1-hellaswag-leakage', 'HellaSwag 网页摘录污染实验', '在对应 HellaSwag 训练集的原先排除网页摘录上额外微调 100 步，1-shot 验证准确率达到 Pro 89.6%、Ultra 96.0%。', '§5.1.1 污染敏感性实验；报告主表只给去污染 10-shot HellaSwag', '接触与评测高度相关的网页可以抬高结果，需看训练重叠及提示样本数量。', [at('gemini1', '§5.1.1 · HellaSwag contamination discussion', 7)], 'missing-ablation')
detail('google', gemini1, 'evaluation', 'gemini1-window-eval', '32K 前置键值检索与验证损失', '键值放窗口开头、填充长文本后查询，Ultra 全窗准确率 98%；留出文档 NLL 随位置改善直至 32K。', '§5.1.5 · 合成检索与长文本验证，训练长度 32,768', '合成检索和分位置验证损失是两项互补的窗口使用证据。', [at('gemini1', '§5.1.5 · Long Context', 10), at('gemini1', '图 4 · held-out NLL', 11)], 'missing-ablation')

const gemini15 = ['gemini15-pro']
const gemini15Train = at('gemini15', '§4 · Training Infrastructure and Dataset', 7)
const gemini15Eval = at('gemini15', '§5.2.1.2 · 图 8，Text Haystack', 12)
detail('google', gemini15, 'systems', 'gemini15-pod', '跨数据中心 TPUv4 Pod', '使用多个由 4,096 个芯片组成的 TPUv4 Pod，分布在多个数据中心。', 'Gemini 1.5 家族，§4 设备配置；总 Pod 数未列', '4,096 是每 Pod 规模，研究单次训练占用量还需要知道 Pod 数。', [gemini15Train], 'missing-field')
detail('google', gemini15, 'evaluation', 'gemini15-text-needle', '10M 文本检索实测条件', '文本随机插入含秘密数字的针，1M 以上继续压测；1.5 Pro 截至 10M token 检索准确率 99.2%。', '任务为单针合成精确检索，图 8 灰项标为 API 错误', '可定位一条插入信息的实验结果用于衡量检索；多步推理有独立评测需求。', [gemini15Eval], 'missing-ablation')
detail('google', gemini15, 'evaluation', 'gemini15-video-needle', '长视频检索的采样率和帧数', '10.5 小时视频由七遍 AlphaGo 纪录片串接，1 FPS，共 37,994 帧、约 9.9M token，在随机单帧覆盖秘密词，再用文本提问。', '1.5 Pro 跨模态 Video Haystack 评估', '帧率和重复背景说明实际视觉负荷，也限定对真实长视频理解的外推。', [at('gemini15', '§5.2.1.3 · Video Haystack', 12), at('gemini15', '图 9 · 10.5 hours of video', 13)], 'missing-ablation')
detail('google', gemini15, 'evaluation', 'gemini15-audio-needle', '最长 107 小时多说话人音频检索', '在 VoxPopuli 多说话人无标签音频中嵌数秒秘密词语音，用文本问题请求该词。', 'Gemini 1.5 Pro 合成跨模态 Audio Haystack，最长 107 小时', '测试长音频中定位短语的能力，音频时长为评估输入。', [at('gemini15', '§5.2.1.4 · Audio Haystack', 13), at('gemini15', '图 10 · Audio Haystack', 14)], 'missing-ablation')
detail('google', gemini15, 'data', 'gemini15-ngram-holdout', 'n-gram 去污染与私有留出基准', '进行标准 n-gram 去污染；另测非公开的 PhysicsFinals、HiddenMath 和 Natural2Code。', 'Gemini 1.5 报告对 web-scale 预训练的评测完整性措施', '独立组织留出题能补足文本重合搜索对改写题目的漏检。', [at('gemini15', '§6.1 · Decontamination discussion', 29)], 'missing-field')
detail('google', gemini1, 'evaluation', 'gemini1-humaneval-contamination', '一轮 HumanEval 测试题的污染对照', 'Gemini 1.0 Ultra 在包含一轮 HumanEval 测试集的数据上继续预训练，成绩由 74.4% 升至 89.0%；将题包在 JSON/HTML 仍有明显增长。', 'Gemini 1.5 技术报告 §6.1.3 的 1.0 Ultra 污染消融', '同样的题即使换格式也可能被模型学到，评估隔离需考虑结构变体。', [at('gemini15', '§6.1.3 · HumanEval leakage', 32)], 'missing-ablation')

const gemini25 = ['gemini25-pro', 'gemini25-flash']
const gemini25Mesh = at('gemini25', '§2.3 · Training Infrastructure', 4)
const gemini25Data = at('gemini25', '§3 · Decontamination discussion', 11)
detail('google', gemini25, 'stability', 'gemini25-slice-elasticity', 'TPU slice 故障弹性缩容', '局部硬件故障时用更少 TPU slice 自动继续训练，损失数十秒；坏 slice 恢复时约保持原吞吐的 97%。', 'Gemini 2.x 报告 §2.3 典型大规模运行；无弹性等待为 10 分钟以上', '单 slice 暂停时其他机器可继续更新，缩短因等待调度造成的空闲。', [gemini25Mesh])
detail('google', gemini25, 'stability', 'gemini25-sdc-checksums', '可疑步重放与每设备校验和', '实时重放可疑步并对比每设备中间校验和；约 0.25% 步被重放，其中约 6% 确认为硬件损坏。', '§2.3 单次运行的可疑 SDC 重放统计', '从浮动指标中区分真正坏设备，可以用分钟级排查替代长时间停机。', [gemini25Mesh])
detail('google', gemini25, 'evaluation', 'gemini25-wall-compute', '设备忙碌时间与计算步骤的回放份额', 'TPU 实际计算占 93.4% 作业经过时间；约 4.5% 已计算步骤是调试用回放或回滚。', '§2.3 代表性运行；时间和步骤是两个单位', '硬件有在运算也可能是在重做旧步，因此不能直接把 93.4% 当有效新步 goodput。', [at('gemini25', '§2.3 · Aggregate run statistics', 5)])
detail('google', gemini25, 'data', 'gemini25-semantic-decontamination', '新增语义及模型去污染', '在 Gemini 1.5 的 n-gram 流程上，加入语义相似度与模型辅助排查；另保留 HiddenMath 等内部基准。', 'Gemini 2.5 开发时对预训练和后训练评估泄露的处理', '换说法的题可能避开字面匹配，语义信号扩展可发现的重叠类型。', [gemini25Data], 'missing-field')
detail('google', gemini25, 'context', 'gemini25-video-budget', '每帧 66 / 258 视觉 token 的两种负荷', '模型经训练能在每帧 66 个视觉 token 的低媒体分辨率下保持有竞争力的性能；1M 服务窗口可从约一小时视频扩至约三小时。', 'Gemini 2.5 §2.6 Video；API 低媒体分辨率，非训练窗口统计', '每帧表示更短，给同一窗口留出更多时序位置。', [at('gemini25', '§2.6 · Video；脚注 3', 8)])

const gemma2 = ['gemma2-2b-pt', 'gemma2-9b-pt', 'gemma2-27b-pt']
const gemma2Students = gemma2.slice(0, 2)
const gemma2Arch = at('gemma2', '§2 · 表 1，Model Architecture', 2)
const gemma2Distill = at('gemma2', '§3.2 · Knowledge Distillation', 3)
const gemma2Mesh = at('gemma2', '§3.3 · 表 3，Compute Infrastructure', 3)
const gemma2Ablation = at('gemma2', '§5 · Ablations，表 6–11', 5)
detail('google', gemma2Students, 'architecture', 'gemma2-distill-target', '逐 token 教师分布交叉熵', '在上下文 x_c 上最小化 −∑ₓ P_T(x｜x_c)log P_S(x｜x_c)，只对学生分布 P_S 求最小。', 'Gemma 2 2B/9B 基座蒸馏；教师是优化定义中的给定目标', '真实 token 的 one-hot 只提示一个词，教师分布还能提示其他合理词的相对概率。', [gemma2Distill])
detail('google', gemma2, 'architecture', 'gemma2-logit-softcap', '注意力和输出 logits 的 soft-cap 常数', '用 c·tanh(logits/c)；每层自注意力 c=50.0，最终输出 c=30.0。', 'Gemma 2 三种尺寸的架构；用于基础训练前向', '极端 logit 被平滑限制，可降低注意力或输出分布过早饱和。', [gemma2Arch])
detail('google', gemma2, 'architecture', 'gemma2-rmsnorm', '子层输入和输出都用 RMSNorm', '注意力与前馈子层各自的输入、输出均做 RMSNorm。', 'Gemma 2 基座架构', '双侧归一化缓和每个子层内部及输出给下一层的数值幅度。', [gemma2Arch])
detail('google', gemma2, 'architecture', 'gemma2-gqa-ratios', '模型表的 Q 头、KV 头和头维', '2B 8Q/4KV、头维 256；9B 16Q/8KV、头维 256；27B 32Q/16KV、头维 128。', 'Gemma 2 表 1；两 Q 头对应一 KV 头', '共享 KV 的组大小相同，但模型尺寸之间改变了头数和单头维度。', [gemma2Arch])
detail('google', gemma2, 'systems', 'gemma2-optimizer-shard', 'ZeRO-3 类优化器状态分片', '分别采取 512×1、1,024×4、768×8 数据复制×模型分片；优化器状态进一步分片，跨 Pod 用 Pathways 做数据副本归约。', 'Gemma 2 表 3 各尺寸依次为 512 TPUv5e、4,096 TPUv4、6,144 TPUv5p', '大积累状态由多设备分摊，扩至多个 TPU Pod 后仍合并数据并行的梯度。', [gemma2Mesh])
detail('google', ['gemma2-2b-pt'], 'evaluation', 'gemma2-2b-distillation-ablation', '固定 500B token 的 2B 蒸馏对照', '从头训练 60.3，7B 教师蒸馏 67.7，取三项基准平均。', '表 6，2B 研究运行均为 500B token，约为该尺寸计算最优 token 的 10 倍', '控制 token 曝光后，教师带来的新增监督可单独观察。', [gemma2Ablation], 'missing-ablation')
detail('google', gemma2Students, 'evaluation', 'gemma2-distillation-size-ablation', '固定 7B 教师跨学生尺寸的困惑度', '200M / 400M / 1B 验证 PPL：从头为 23 / 19 / 17，蒸馏为 21 / 17 / 15。', '表 7 小规模消融，发布的 2B/9B 训练规模更大', '随着学生尺寸变化，蒸馏改善在三档都有观察到。', [gemma2Ablation], 'missing-ablation')
detail('google', ['gemma2-9b-pt'], 'evaluation', 'gemma2-gqa-ablation', '9B 的 MHA/GQA 消融', 'MHA 50.3，GQA 50.8，四项基准平均。', '表 8，9B 容量，改变多头类型', '在报告任务上差异小，作者因此优先采用 KV 参数占用更少的 GQA。', [gemma2Ablation], 'missing-ablation')
detail('google', ['gemma2-9b-pt'], 'evaluation', 'gemma2-depth-ablation', '固定 9B 的深窄与浅宽对照', '较宽 50.8、较深 52.0，四项基准平均。', '表 9，相同参数量 9B', '在固定参数下分配更多层可改善这组基准，启发了最终的深层布局。', [gemma2Ablation], 'missing-ablation')
detail('google', ['gemma2-9b-pt'], 'evaluation', 'gemma2-window-inference', '推理时缩短局部滑窗的验证损失', '滑窗 4,096 / 2,048 / 1,024 时 PPL 为 1.63 / 1.63 / 1.64。', '表 10，在训练好的 9B 上只改推理局部滑窗', '展示已有模型部署时的速度权衡，改变训练滑窗需要独立实验。', [gemma2Ablation], 'missing-ablation')

const gemma3 = ['gemma3-27b-base']
const gemma3Data = at('gemma3', '§2.2 · Pre-training，distillation', 3)
const gemma3Rope = at('gemma3', '§5.3 · 图 7，Enabling long context', 7)
const gemma3Arch = at('gemma3', '§2 · 表 1，Model Architecture', 2)
const gemma3Mesh = at('gemma3', '§2.4 · 表 2，Compute Infrastructure', 3)
const gemma3Qat = at('gemma3', '§2.3 · 表 3，Quantization Aware Training', 3)
detail('google', gemma3, 'architecture', 'gemma3-teacher-renorm', '概率采样 256 个教师 logits 后重归一化', '每 token 按教师概率采样 256 个 logits；其余目标概率置零，采到的概率重归一化后与学生算交叉熵。', 'Gemma 3 基座蒸馏，非固定 top-256', '保留教师供给的概率信号，同时减少每位置保存完整词表分布的需要。', [gemma3Data])
detail('google', gemma3, 'context', 'gemma3-rope-rescale', '末段扩窗与跨代 RoPE 基频分别记录', '4B/12B/27B 在预训练末段从 32K 到 128K，RoPE 缩放因子 8；相对 Gemma 2，全局层基频由 10K 提高为 1M，局部仍为 10K。报告未将基频变化绑定在扩窗时点。', 'Gemma 3 非 1B 变体预训练；图 7 观察到 128K 以外迅速退化', '全局层承担当远位置匹配需求，保留局部 RoPE 有利于继续读近处的 token。', [gemma3Arch, gemma3Rope])
detail('google', gemma3, 'architecture', 'gemma3-qk-norm', 'QK-Norm 替换 Gemma 2 soft-cap', '保留子层前后 RMSNorm；报告说明以 QK-Norm 替换 Gemma 2 的 soft-capping。', 'Gemma 3 架构差异，§2', '可在内积之前直接控制查询和键的尺度。', [gemma3Arch])
detail('google', gemma3, 'systems', 'gemma3-precompute-vision', '离线计算冻结视觉塔的图像嵌入', '4B/12B/27B 共用冻结 SigLIP，训练语言模型时读取预先计算的嵌入。', '§2.1 / §2.4 的预训练实现', '冻结模块输出可复用，不需要随语言模型的每次更新反复运行视觉塔。', [at('gemma3', '§2.1 · Vision Modality', 2), gemma3Mesh])
detail('google', gemma3, 'systems', 'gemma3-sharded-optimizer', '序列轴与 ZeRO-3 优化器状态分片', '27B 网格是数据 24×序列 8×副本 32，6,144 TPUv5p，优化器状态进一步用 ZeRO-3 分片。', 'Gemma 3 27B §2.4；跨 Pod 以 Pathways 归约数据副本', '单条长序列可分给多个设备处理，优化器内存也可切分。', [gemma3Mesh, at('gemma3', '§2.4 · 跨 Pod 归约与编译', 4)])
detail('google', gemma3, 'precision', 'gemma3-qat-stage', '发布量化权重的 QAT 追加阶段', '从原始权重通常再微调约 5,000 步；用未量化模型概率为目标，数据适配预训练/后训练分布，格式为 per-channel int4、per-block int4 或 SFP8。', 'Gemma 3 §2.3 量化衍生版本；表 3 raw 格式 BF16', '量化微调让发布模型适应离散权重误差；原始检查点的存储类型也在表中分列。', [gemma3Qat], 'missing-field')
detail('google', gemma3, 'evaluation', 'gemma3-teacher-horizon', '教师强度取决于学生训练时长', '用大小两种教师训练同一学生，短训练跨度较小教师更好，拉长训练后趋势反转。', '图 8，学生困惑度相对差；教师身份与具体尺寸未列', '如果只用短试验选老师，可能错过完整训练预算下效果更好的模型。', [at('gemma3', '§5.4 · 图 8，Small versus large teacher', 8)], 'missing-ablation')
detail('google', gemma3, 'evaluation', 'gemma3-encoder-res-ablation', '固定 256 软 token 的视觉分辨率测试', '256 / 448 / 896 输入下 DocVQA 31.9 / 45.4 / 59.8，InfoVQA 23.1 / 31.6 / 33.7，TextVQA 44.1 / 53.5 / 58.0。', '表 7，短日程 2B Gemma 测试；冻结 SigLIP，仅训语言模型；896 时用 4×4 平均池化', '将语言模型看到的 token 数控制一致，可更准确观察视觉塔输入细节的贡献。', [at('gemma3', '§5.5 · 表 7，Impact of image resolution', 8)], 'missing-ablation')

const seedVL = ['seed15-vl']
const seedVLTable = at('seed15vl', '§3.2 · 表 4，Training Recipe', 13)
const seedViTTable = at('seed15vl', '§2.1.1–2.1.2 · 表 1–2', 6)
const seedViT = at('seed15vl', '§2.1.2 · ViT Pre-training Stage', 7)
const seedVideo = at('seed15vl', '§2.2 · Dynamic Frame-Resolution Sampling', 8)
const seedSystems = at('seed15vl', '§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2', 21)
detail('bytedance', seedVL, 'data', 'seed15vit-phase-ratios', '视觉塔独立预训练的三路样本与 token 比例', '无标注图 2.2B 样本 / 4.0%；图文对 4.8B / 91.2%；视频音频文字元组 65M / 4.8%。', '表 2 三个 Seed-ViT 阶段的样本与 token 比例，独立于 VLM 表 4', '图文对贡献大部分 token，后续联合音视频小阶段以更少预算补充时序信号。', [seedViTTable, seedViT])
detail('bytedance', seedVL, 'optimization', 'seed15vit-phase-hparams', '视觉塔独立训练的三阶段超参', '无标注图 / 图文对 / 音视频批量为 55,296 / 32,768 / 1,024；预热为 1,692 / 2,000 / 12,800 步。学习率峰值→最小值依次 7.06e−3→1.05e−5、1e−4→1.2e−6、5e−5→2.02e−7。', '表 2，Seed-ViT 独立阶段', '从重建改成图文或音视频对齐时，批量和学习率都重新配置。', [seedViTTable])
detail('bytedance', seedVL, 'architecture', 'seed15vit-masked-target', '75% 遮挡与 EVA02 特征目标', '随机初始化学生；遮挡 75% 图像 patch 和对应 2D RoPE，重建 EVA02-CLIP-E 的被遮挡 CLIP 特征，使用余弦相似度损失。', 'Seed-ViT 独立预训练第一阶段 MIM', '学生学习预测被藏起的语义和结构表征，同时保留原生分辨率位置表示。', [seedViT])
detail('bytedance', seedVL, 'architecture', 'seed15vit-contrastive-pool', '图文对比阶段的池化与双损失', 'MIM 初始化视觉塔、EVA02-CLIP-E 初始化文本塔；注意力池化把图像压成单个 1,280 维向量，联合优化 SigLIP 与 SuperClass。', 'Seed-ViT 独立预训练第二阶段', '图文匹配目标考察整图表征，两个塔可从已有视觉及文本特征继续学习。', [seedViT])
detail('bytedance', seedVL, 'architecture', 'seed15vit-mico', 'MiCo 四路音视频对齐', 'ViT 编码视频帧和音频，独立文本编码器编码视觉字幕和音频字幕，四类数据构成对齐元组。', 'Seed-ViT 独立预训练第三阶段', '同一视频的图像、声轨和描述在训练中给彼此提供监督。', [seedViT])
detail('bytedance', seedVL, 'context', 'seed15vit-native-packing', '按 28 像素网格对齐并打包图像', '双线性缩放至最邻近的 28 像素倍数；切 14×14 非重叠 patch，不同图像自注意力隔离；输出 2×2 平均池化。', 'Seed-ViT §2.1.1，输入长度可随每图的实际分辨率变化', '可以同批容纳形状不同的图，并使每四个邻近视觉 patch 压成后端一个输入。', [seedViTTable])
detail('bytedance', seedVL, 'context', 'seed15-video-fps', '按任务变换帧率并编码时间', '一般 1 FPS、细粒度时序 2 FPS、计数或跟踪 5 FPS；每帧前置时间戳 token。', 'Seed1.5-VL §2.2 视频编码策略；按任务选择', '时间戳将帧与原始时间轴对齐，帧率增加时仍能定位事件发生时间。', [seedVideo])
detail('bytedance', seedVL, 'context', 'seed15-video-token-budget', '单视频 81,920 token 的层级预算', '每帧候选 640/512/384/256/160/128 token；即使按 128 仍超总预算时，对全视频均匀减少帧数。', 'Seed1.5-VL §2.2 输入编码上限，非 VLM 训练总序列长度', '优先调整帧分辨率以保留时间覆盖，极长视频进一步降低采样密度。', [seedVideo])
detail('bytedance', seedVL, 'data', 'seed15-3d-exposures', '三个 3D 空间任务的预训练数据规模', '相对深度 2M 网图 → 3.2B token，按平均深度差超过 20% 采样；绝对深度 18M 指令对 → 28B token；3D 定位 770K 指令对 → 1.3B token。', 'Seed1.5-VL §3.1.4 的 3D 数据构建，阶段 2 引入 3D 领域', '三个构建任务给模型提供对象相对关系、实测深度和坐标定位三类监督。', [at('seed15vl', '§3.1.4 · 3D Spatial Understanding', 11), seedVLTable])
detail('bytedance', seedVL, 'data', 'seed15-ocr-volume', 'OCR 语料的标注与合成规模', '内部 OCR 训练集超过 10 亿样本；含文档、街景文字、表格、图表和流程图；合成超过 2 亿文本密集图像。', 'Seed1.5-VL §3.1.2 数据构造，非阶段实际曝光量', '结构化合成覆盖多字体和文字形态，配合图像失真增强适应真实拍摄。', [at('seed15vl', '§3.1.2 · Optical Character Recognition', 9)])
detail('bytedance', seedVL, 'evaluation', 'seed15-rare-vis-ablation', '固定 12B token 的常见与稀有视觉概念采样', 'Random-46M / Max1k-46M / Max100-15M 的 Balanced10k 为 78.92 / 79.17 / 60.31，Rare2k 为 10.46 / 44.85 / 89.41。', '表 3 开放问答由 LLM 判分；前两组各跑 1 轮，Max100 组跑 3 轮', '压低头部类别采样能提升尾部少见类，但太强会损及常见类。', [at('seed15vl', '§3.1.1 · 表 3，Balanced10k / Rare2k', 9)], 'missing-ablation')
detail('bytedance', seedVL, 'evaluation', 'seed15-stage0-freeze-ablation', '桥接阶段冻结方案的对照', 'Stage 0 只训 MLP 的方案优于同时训练 MLP 与视觉塔的方案；省掉整个 Stage 0 略升损失且使表现变差。', 'VLM §3.2 桥接消融；文本塔在两个桥接方案均冻结；未列数值', '固定两端已有表征主要由投影学习对齐，减少早期对视觉塔能力的干扰。', [seedVLTable], 'missing-ablation')
detail('bytedance', seedVL, 'optimization', 'seed15-schedule-tail', '阶段最低学习率、余弦曲线与优化器继承', '阶段 0/1 最小学习率 4.50e−5 / 5.22e−6，使用完整余弦衰减。阶段 2 载入阶段 1 优化器状态，5.22e−6 恒定，无预热。', 'VLM 表 4，三阶段训练', '继承动量与二阶状态，扩大窗口时可延续低幅度更新。', [seedVLTable])
detail('bytedance', seedVL, 'data', 'seed15-text-retention', '阶段 1 少量纯文本维持语言表现', 'Stage 1 多模态配方中少量纯文本（例：5%）有助保持语言能力；另加少量指令数据让评估更可靠。', '§3.2 的配料经验，5% 是报告举例', '对齐视觉后仍保留纯语言更新，减轻新增数据类型对原有能力的挤占。', [seedVLTable])
detail('bytedance', seedVL, 'systems', 'seed15-vision-load-balance', '按视算量重分配图片的局部贪心', '图像按 FLOPs 降序，每次给累计算量最低的 GPU；只在 128–256 GPU 小组内重分配。', 'VLM §5.1.2，视觉塔和连接器', '图像 token 数差异会累积成整步等待，限制组规模在负载均衡与传输之间取舍。', [seedSystems])
detail('bytedance', seedVL, 'systems', 'seed15-pp-loader', '流水线组数据读取与图像过滤', 'PP 组选一张 GPU 读样本并广播元数据；每个视觉 DP rank 传输前滤掉其它 rank 的图片；预取并行于运算。', 'VLM §5.1.3 并行感知数据加载', '减少同组重复读文件和 PCIe 无用传输，降低微批等待。', [seedSystems])
detail('bytedance', seedVL, 'stability', 'seed15-fault-resume', '故障后从成功检查点恢复', 'MegaScale 检测软硬件故障，ByteCheckpoint 保存并恢复最近的成功检查点。', 'Seed1.5-VL §5.1.4；§5.1 另列选择性激活重算及卸载', '有统一可读状态即可在掉卡后缩小返工范围。', [seedSystems, at('seed15vl', '§5.1.4 · Fault Tolerance，续页', 22)])

const bagel = ['bagel-7b-mot']
const bagelRecipe = at('bagel', '§4 · 表 3，Training', 10)
const bagelAttn = at('bagel', '§2.3 · Generalized Causal Attention', 5)
const bagelCode = at('bagel-model-code', 'modeling/bagel/bagel.py · Bagel.forward, packed_timesteps、target、ce')
detail('bytedance', bagel, 'architecture', 'bagel-flow-path', '流匹配路径及速度目标', '公开 forward 先变换时间步，再线性混合干净潜变量 z 与噪声 ε，xₜ=(1−t)z+tε；预测目标 ε−z，仅在 t>0 的选中潜变量位算 MSE。', '冻结 BAGEL 公开 forward 代码可观察逻辑，论文图 15 规定 t=0 是干净位', '网络学习的是潜变量沿插值轨迹的方向，避免把用作条件的干净图当生成目标。', [bagelCode, at('bagel', '附录 · 图 15，Causal mask', 31)])
detail('bytedance', bagel, 'optimization', 'bagel-flow-time-shift', '流匹配 timestep shift 从 1 调到 4', 'Align 无；PT 取 1.0，CT 和 SFT 取 4.0；公开实现先做 sigmoid，再计算 shift·t/[1+(shift−1)t]。', '表 3 的训练配置与开源 forward 的公式；推理求解器另外选步长', '把 shift 增大可把内部时间步更多移向高噪端。', [bagelRecipe, bagelCode])
detail('bytedance', bagel, 'architecture', 'bagel-modality-position', 'ViT/VAE 二维位置与时间步加法', '两类图像 token 入 LLM 前各自加 2D 位置表示；VAE token 另外直接加 diffusion timestep embedding。', 'BAGEL §2.2–2.3 连续潜变量编码；VAE 下采样率 8、16 通道、2×2 patch', '空间位置反映图中坐标，噪声时间嵌入提供同一空间内容的破坏程度。', [bagelAttn, bagelCode])
detail('bytedance', bagel, 'context', 'bagel-mask-subdomains', '两类交错任务的历史条件掩码', '图文交错后续 token 可看此前干净 VAE 与 ViT；多图生成采用 diffusion forcing，能看此前带噪潜变量，随机连续图组内部双向且同噪声级。', 'BAGEL 训练掩码。样本内文本块因果，视觉块内全注意力；图 15(a)/(b) 分列两类', '同一训练序列可分别表示已知图像及同时需生成的画面，避免混用看得见的信息。', [bagelAttn, at('bagel', '附录 · 图 15，Causal mask', 31)], 'correction')
detail('bytedance', bagel, 'systems', 'bagel-flex-attention-speed', '广义因果掩码的 FlexAttention', '以 PyTorch FlexAttention 实现，相对朴素 scaled dot-product attention 约 2 倍加速。', 'BAGEL §2.3 的内核对照，未列可泛化的设备和序列条件', '自定义块掩码直接进入注意力实现，减少处理大量不会互相读取的位置。', [bagelAttn])
detail('bytedance', bagel, 'data', 'bagel-sampling-ratios', '六路语料的分阶段抽样权重', '文本/T2I/I2T/交错理解/交错视频生成/交错网页生成：PT 5/60/10/10/10/5%；CT 5/40/10/15/15/15%；SFT 5/30/5/20/20/20%。', 'BAGEL 表 3，比例是抽样权重；Alignment 为 100% I2T', '继续训练提高交错任务的抽样频率，让模型多练跨模态依赖。', [bagelRecipe])
detail('bytedance', bagel, 'context', 'bagel-resolution-stages', '继续训练提升视觉分辨率', '生成图短边下限/长边上限从 PT 256/512 到 CT 512/1024；理解输入从 224/980 到 378/980。', '表 3；对齐图固定 378×378；CT 与 SFT 使用相同分辨范围', '先学低分辨率通用生成，再加大细节学习预算。', [bagelRecipe])
detail('bytedance', bagel, 'optimization', 'bagel-warmup-ema', '预热步数与 EMA 参数', 'Alignment/PT/CT/SFT 预热 250 / 2,500 / 2,500 / 500 步；后 3 阶段 EMA 为 0.9999 / 0.9999 / 0.995。', 'BAGEL 表 3，Alignment 无 EMA 比例', '学习率上升与 EMA 平滑各控制起始更新和输出参数随训练步变化的幅度。', [bagelRecipe])
detail('bytedance', bagel, 'evaluation', 'bagel-mot-ablation', '固定 1.5B 骨干的 Dense、MoE、MoT 对照', '三架构比较保持相同超参与语料，作者报告训练与推理 FLOPs 相同；MoT 生成 MSE 降得最快且终点最低。', 'BAGEL §2.4 图 3，研究用 Qwen2.5 1.5B', '隔离架构后观察到理解和生成分别使用参数能缓解任务之间的争用。', [at('bagel', '§2.4 · 图 3，Loss curves of various designs', 6)], 'missing-ablation')
detail('bytedance', bagel, 'evaluation', 'bagel-generation-ratio-ablation', '生成样本比例 50%→80% 的损失变化', 'MSE 降约 0.4%（绝对）；CE 最大差 0.07，出现在第 14,000 步的 4g1u vs 2g1u，报告下游差异可忽略。', 'BAGEL §4.1 图 5，Qwen2.5 1.5B 控制实验', '生成更依赖多看生成样本，理解 CE 没有随同一方向单调变化。', [at('bagel', '§4.1 · 图 5，Data Sampling Ratio', 11)], 'missing-ablation')
detail('bytedance', bagel, 'evaluation', 'bagel-lr-ablation', '学习率对 CE 与 MSE 的相反作用', '较高学习率使生成 MSE 更快收敛，较低学习率利于理解 CE；配方据此用 CE:MSE=0.25:1。', 'BAGEL §4.2 图 6，和数据比消融相同的 1.5B 研究设置', '两类目标的学习速度不同，可通过损失权重分配梯度影响。', [at('bagel', '§4.2 · 图 6，Learning Rate', 12), bagelRecipe], 'missing-ablation')

const seedOSS = ['seed-oss-36b-base', 'seed-oss-36b-base-wosyn', 'seed-oss-36b-instruct']
const seedBaseCard = at('seedoss-card', 'Model Summary · RoPE Base Frequency')
const seedBaseComparison = at('seedoss-card', 'Evaluation Results · Seed-OSS-36B-Base，w/ syn. 与 w/o syn.')
detail('bytedance', seedOSS, 'context', 'seedoss-rope-base', '512K 原生上下文和 RoPE 基频', '基频 10⁷；架构表同时列面向 512K 的原生长上下文训练。', 'Seed-OSS-36B 卡的系列架构行；不提供长度课程序列', '基频决定不同通道在位置变化时的旋转快慢，长窗口训练才提供长距离样本。', [seedBaseCard])
detail('bytedance', seedOSS.slice(0, 2), 'evaluation', 'seedoss-synthetic-mix', '有无合成指令的基础版表格对照', 'w/ syn. / w/o syn. 的 MMLU-Pro 65.1 / 60.4，MMLU 84.9 / 84.8，GSM8K 90.8 / 90.3。', '两套基础权重的卡片对照；约 12T 是系列口径，卡未列合成比例或逐版本精确 token', '对照同架构的开放底座可帮助判断下游研究起点，但不能根据结果反推混入了多少合成例。', [seedBaseComparison], 'missing-ablation')

const veomniSetup = at('veomni', '§4.1 · Experimental Setup', 8)
const veomniSystems = at('veomni', '§3.2.4–3.2.5 · Device mesh and other system optimization strategies', 7)
const veomniBenchmark = at('veomni', '附录 A · 表 4，128 GPU Qwen3-30B-A3B', 16)
detail('bytedance', [], 'systems', 'veomni-modular-data-mesh', '一张设备网格里挂不同模态的并行策略', '视觉编码器可选 FSDP 或 DP，MoE 骨干可组合 EP 和 SP；全局 device mesh 统一管理进程组。', 'VeOmni 框架可用机制；基准运行使用 Qwen 和研究自定义底座', '模块的内存和通信特性不同，可分别切分并在同一网格上共享配置。', [veomniSystems])
detail('bytedance', [], 'systems', 'veomni-dynamic-pack', '缓冲区动态打包逼近目标序列长', '缓冲样本并拼到目标长度附近；FlashAttention 执行独立样本边界的注意力。', 'VeOmni §3.2.5 所述实现；固定窗口填充会浪费变长模态的算力', '用有效 token 填满批次，减少不参与损失的填充及冗余注意力运算。', [veomniSystems])
detail('bytedance', [], 'stability', 'veomni-cross-layout-state', '检查点跨并行配置恢复', 'ByteCheckpoint 保存、加载异构模态组件状态，支持不同的分布式布局；另可把优化器状态和激活卸载。', 'VeOmni 框架具备的基础设施功能；论文未定量报告此功能的恢复耗时', '布局改变后仍可读回多模态模型状态，重排设备时减少手工迁移。', [veomniSystems])
detail('bytedance', [], 'context', 'veomni-frozen-benchmark', '收敛实验的冻结与数据边界', '实验冻结各模态的编码器和解码器，仅更新基座与投影；文本/图/视频/音频/图生成使用五套独立来源。', 'VeOmni §4.1 系统实验的受训模块；§4.3 损失分别是文本及图像 token CE', '声明可训练部分便于解释图 6 的收敛与吞吐，避免把它当作全参数训练的同等负荷。', [veomniSetup, at('veomni', '§4.3 · 图 6(b)，Convergence Study', 9)])
detail('bytedance', [], 'evaluation', 'veomni-sp-oom-comparison', '128 GPU 下 SP 改变可跑的序列长度', '表 4 为混合精度、全激活检查点、micro-batch 1、global batch 128。EP8 下 SP1 在 64K 与 128K OOM；SP4 跑通，分别为 1,716/1,075 token/s/GPU，MFU 15.65%/17.92%。', 'VeOmni 附录 Qwen3-30B-A3B 128 GPU 基准；图 6 为另一组并行配置', '序列切到更多设备后显存允许训练更长单条样本，同时单位设备通信成本上升。', [veomniBenchmark], 'missing-ablation')
detail('bytedance', [], 'evaluation', 'veomni-context-test-figure', 'FSDP 与序列并行的可达窗口和 MFU', 'Qwen2-VL 7B 在 8 GPU 测到 192K、MFU 61.5%；72B 在 128 GPU 测到 96K、MFU 54.82%；Qwen3 系多模态 30B 三维并行可达 160K。', 'VeOmni 图 4–6 与 §4.2，实验长度上限随拓扑变化', '可达长度与 MFU 要同时读出，理解多进程切分何时值得额外通信。', [at('veomni', '§4.2 · 图 4–5 和 Qwen2-VL 结果', 8), at('veomni', '§4.2 · 图 6，3D parallelism', 9)], 'missing-ablation')

const gpt4oData = at('gpt4o', '§2 · Model Data and Training', 2)
const gpt5Data = at('gpt5', '§2 · Model Data and Training', 6)
detail('openai', ['gpt4o-2024'], 'data', 'gpt4o-opt-out', '训练数据按图像指纹落实退出请求', '将已提出退出的图像计算指纹，在 GPT-4o 系列训练数据中过滤其匹配实例。', 'GPT-4o 系统卡 §2 预训练过滤', '目标是识别同一图像在多个来源的副本，减少只从单个地址移除后仍出现的风险。', [gpt4oData], 'missing-field')
detail('openai', ['gpt5-thinking-2025'], 'data', 'gpt5-training-filtering', '训练资料的敏感信息和质量过滤', '系统卡列出个人信息削减，并使用 Moderation API 加安全分类器辅助训练语料筛选。', '系统卡 §2 家族级数据处理；未给具体量化指标、去重或取样权重', '筛选是处理已收集的数据；需要另有样本配额才能量化不同来源的训练贡献。', [gpt5Data], 'missing-field')

patches.push(
  {
    modelId: 'gpt3-175b',
    reason: '从附录 A/B/D 补到比较表，保留架构、数据源和目标批量的原口径。',
    fields: {
      optimizer: reported('Adam β₁=0.9、β₂=0.95、ε=10⁻⁸；全局范数裁剪 1.0，权重衰减 0.1。', gptTraining),
      learningRate: reported('峰值 6×10⁻⁵；前 375M token 线性预热，至 260B 余弦降到峰值 10%，余下固定。', gptTraining, '峰值为表 2.1 的 175B 行。'),
      batch: reported('目标全局批量 3.2M token；从 32K 线性增到满批，系列按规模用前 4B–12B token 完成。', gptTraining, '附录未逐个给爬坡结束 token；3.2M 为表 2.1 的 175B 行。'),
      data: reported('Common Crawl / WebText2 / Books1 / Books2 / 英文 Wikipedia，样本权重依次为 60/22/8/8/3%（表列约数）；对应 0.44/2.9/1.9/0.43/3.4 轮。', gptMix),
      curation: reported('Common Crawl 质量分类器评分后按 Pareto(α=9) 重采样，再做 MinHashLSH（10 个哈希）文档模糊去重。', gptFiltering, '附录 C 另有 13-gram 基准去污染，论文承认实现漏掉部分重合。'),
      objective: reported('自回归预测下一 token；长 2,048 的序列可拼接多文档，用结束符分隔，无额外文档级注意力掩码。', gptTraining),
      flops: reported('约 3.14×10²³ FLOPs（3.64×10³ PFLOP/s·天）。', gptCompute, '表 D.1 模型估计忽略注意力运算。'),
    },
  },
  {
    modelId: 'gpt3-13b',
    reason: '补表 D.1，并补齐模型对应的整段调度与明确的采样配方。',
    fields: {
      learningRate: reported('峰值 1×10⁻⁴；前 375M token 线性预热，至 260B 余弦降到峰值 10%，余下固定。', gptTraining, '峰值为表 2.1 的 13B 行。'),
      batch: reported('目标全局批量 2M token；从 32K 线性增到满批，系列按规模用前 4B–12B token 完成。', gptTraining, '附录未逐个给爬坡结束 token；2M 为表 2.1 的 13B 行。'),
      data: reported('Common Crawl / WebText2 / Books1 / Books2 / 英文 Wikipedia，样本权重依次为 60/22/8/8/3%（表列约数）；对应 0.44/2.9/1.9/0.43/3.4 轮。', gptMix),
      flops: reported('约 2.31×10²² FLOPs（268 PFLOP/s·天）。', gptCompute, '表 D.1 模型估计忽略注意力运算。'),
    },
  },
  ...gptoss.map((modelId): RecipePatch => ({
    modelId,
    reason: '将预训练设备和后训练 MXFP4 的计量范围写清，并补充专家权重口径。',
    fields: {
      precision: reported('后训练量化 MoE 专家权重（占总参数九成以上）至 MXFP4，均摊 4.25 bit/专家参数；预训练运算、梯度和状态精度未列。', ossQuant),
    },
  })),
  {
    modelId: 'gpt4o-2024',
    reason: '系统卡给出了图像退出请求的训练语料去重处理。',
    fields: { curation: reported('训练数据通过隐私过滤削减个人信息，并按图像指纹移除提出退出请求的匹配图像。', gpt4oData) },
  },
  {
    modelId: 'gpt5-thinking-2025',
    reason: '保留系统卡披露的家族级资料筛选。',
    fields: { curation: reported('训练数据过滤削减个人信息，并采用 Moderation API 与安全分类器。', gpt5Data, '报告未提供各资料来源的抽样比例或去重阈值。') },
  },
  {
    modelId: 'palm-540b',
    reason: '核对 §5 与附录 B 的完整训练步数、重算 FLOPs、实际 TPU 时段及不同尺寸 token 范围。',
    fields: {
      tokens: reported('540B 评估检查点为 780B token；8B 同为 780B，62B 因检查点误选使用 795B。', palmCheckpoints, '正文 §3.1 描述共同语料顺序和一轮训练；附录表 22 的估算沿用评估检查点口径。'),
      steps: reported('255K 个训练步（540B 结束点）；批量在 50K 和 115K 步翻倍。', palmSetup),
      optimizer: reported('Adafactor 不分解矩阵，按参数 RMS 缩放更新；β₁=0.9，β₂(k)=1−k⁻⁰·⁸，全局剪裁 1.0。', palmSetup),
      context: reported('固定 2,048 token；[eod] 分隔拼接样本再定长切块，不填充，允许从文档内截断。', palmSetup),
      objective: reported('标准下一 token NLL（无标签平滑）外加 10⁻⁴·log² Z，约束软最大化归一化项。', palmSetup),
      parallelism: reported('Pod 内 12 路模型切分 × 256 路全分片 DP；两 Pod 各算半批，再同步对应梯度；不使用流水线。', palmMesh[1], '前向每层保留一个全分片激活，其余反向重算。'),
      flops: reported('约 2.56×10²⁴ FLOPs（29,600 PFLOP/s·天），含注意力；每 token 为 3.28 TFLOPs，计重算为 4.10。', palmCompute),
      cost: reported('6,144 TPUv4 × 1,200 小时与 3,072 TPUv4 × 336 小时，含部分停机和重复步。满批量时 238.3K token/s，含注意力 MFU 46.2%，含重算 HFU 57.8%。', palmCompute),
    },
  },
  {
    modelId: 'palm2-large',
    reason: '补 §3 公开文本的语言筛选与控制标记，保留原有敏感信息过滤与去重条目。',
    fields: { curation: reported('去重、敏感个人信息与质量过滤；未显式按语言保留/剔除样本。少量文本用固定版 Perspective API 标记控制 token。', palm2Data) },
  },
  {
    modelId: 'gemini10-ultra',
    reason: '补数据课程与复用已有训练运行数字到字段。',
    fields: {
      data: reported('多语网页、书、代码及图、音频、视频；小模型消融决定最终配方，训练末段加重目标领域。', gemini1Mix),
      cost: reported('最大规模运行内存副本恢复后 goodput 从 85% 升至 97%。', gemini1Mesh, 'goodput 为有效新步计算时间占比。'),
      parallelism: reported('SuperPod 内模型并行、跨 SuperPod 同步 DP；JAX / Pathways 单控制器，GSPMD 分片后由 XLA 静态安排集合通信与计算重叠。', gemini1Mesh),
    },
  },
  {
    modelId: 'gemini15-pro',
    reason: '精确记录分布的 Pod 范围，补去污染流程。',
    fields: {
      hardware: reported('跨数据中心使用多个 TPUv4 Pod，每 Pod 4,096 芯片；总 Pod 数未列。', gemini15Train),
      curation: reported('标准 n-gram 去污染，并用 PhysicsFinals、HiddenMath、Natural2Code 等非公开测试补足留出。', at('gemini15', '§6.1 · Decontamination discussion', 29)),
    },
  },
  ...gemini25.map((modelId): RecipePatch => ({
    modelId,
    reason: '追加相对 Gemini 1.5 新增的去污染方式和系统弹性策略。',
    fields: {
      curation: reported('在 n-gram 去污染之外新增语义相似度和模型辅助检查；保留 HiddenMath 等非公开评估。', gemini25Data),
      parallelism: reported('多个 8,960 芯片 TPUv5p Pod 跨数据中心同步数据并行；局部故障时自动缩减 slice，恢复期间继续更新。', gemini25Mesh),
    },
  })),
  ...gemma2.map((modelId, index): RecipePatch => ({
    modelId,
    reason: '把定长注意力、soft-cap 与子层 RMSNorm 的具体值，以及第二层优化器分片加入比较。',
    fields: {
      attention: reported(
        ['8Q / 4KV，头维 256', '16Q / 8KV，头维 256', '32Q / 16KV，头维 128'][index]
        + '；4,096 局部与 8,192 全局交错，RoPE；自注意力 soft-cap 50、输出 soft-cap 30，各子层前后用 RMSNorm。',
        gemma2Arch,
      ),
      parallelism: reported(
        (modelId === 'gemma2-2b-pt' ? '512 路数据复制 × 1 路模型切分'
          : modelId === 'gemma2-9b-pt' ? '1,024 路数据复制 × 4 路模型切分'
            : '768 路数据复制 × 8 路模型切分')
        + '；GSPMD，优化器状态以 ZeRO-3 类方式进一步分片，跨 Pod 使用 Pathways 归约。',
        gemma2Mesh,
      ),
      ...(gemma2Students.includes(modelId) ? {
        objective: reported('蒸馏教师逐 token 分布，最小化 −∑ₓP_T(x｜上下文)log P_S(x｜上下文)，其中学生是优化变量。', gemma2Distill),
      } : {}),
    },
  })),
  {
    modelId: 'gemma3-27b-base',
    reason: '补概率采样、长位置调度和原始/量化权重范围，保留视觉和文本架构原口径。',
    fields: {
      objective: reported('按教师概率对每位置抽样 256 个 logits，未样中的目标概率置零，对其余归一化，以交叉熵蒸馏。', gemma3Data),
      extendedContext: reported('末段 32K→128K，RoPE 缩放因子 8；全局层基频 1M（相对 Gemma 2 的 10K），局部 10K。跨代基频差异不等于扩窗时改动。', gemma3Rope),
      precision: reported('原始发布权重为 BF16；量化版通常在其上追加约 5,000 步 QAT，目标来自原始模型。', gemma3Qat, 'INT4、分块 INT4 和 SFP8 为量化衍生版本的权重表示；报告未给主预训练前反向精度。'),
      parallelism: reported('数据 24 × 序列 8 × 副本 32；ZeRO-3 分片优化器状态，跨 Pod 以 Pathways 做数据副本归约。', gemma3Mesh),
    },
  },
  ...seedOSS.map((modelId): RecipePatch => ({
    modelId,
    reason: '源模型卡架构表还有可验证的 RoPE 基频。',
    fields: { attention: reported('GQA 80Q/8K/8V，头维 128；RoPE 基频 10⁷。', seedBaseCard) },
  })),
  {
    modelId: 'seed15-vl',
    reason: '将独立视觉与 VLM 调度、视觉窗口与系统实现写进比较字段。',
    fields: {
      tokenizer: reported('图像双线性插值到最邻近 28 像素倍数，再切 14×14 patch；视觉塔输出依 2×2 平均池化，再入 MLP。视频逐帧前加时间戳。', seedViTTable, '视频时间戳详见 §2.2。'),
      extendedContext: reported('Stage 2 从 32,768 扩至 131,072 训练 token/序列。视频输入侧另有 81,920 视觉 token/视频的上限。', seedVLTable, '视频预算见 §2.2。'),
      learningRate: reported('Stage 0/1 先预热 100/500 步，再按余弦从 2.52e−4/5.22e−5 衰至 4.50e−5/5.22e−6。Stage 2 载入优化器状态，以 5.22e−6 恒定训练，无预热。', seedVLTable),
      parallelism: reported('视觉/适配器 ZeRO DP；语言端 EP、交错 PP、ZeRO-1 DP、CP。视觉负载以 FLOPs 降序做小组贪心平衡，每组 128–256 GPU。', seedSystems),
    },
  },
  {
    modelId: 'bagel-7b-mot',
    reason: '表 3 增补分阶段真实权重、预热、冻结范围和继续预训练窗口。',
    fields: {
      data: reported('文本/T2I/I2T/交错理解/交错视频生成/交错网页生成抽样比：PT 5/60/10/10/10/5%，CT 5/40/10/15/15/15%，SFT 5/30/5/20/20/20%；对齐仅 I2T。', bagelRecipe),
      stages: reported('桥接 4.9B token 仅训 MLP 并冻结视觉与语言；PT 2.5T 除 VAE 皆可训；CT 2.6T 提高图像分辨与交错比；SFT 72.7B 用精选语料。', bagelRecipe),
      extendedContext: reported('CT 把单样本从 PT 的 16K 拉至 40K；每 rank 物理打包由 32–36K 到 40–45K，SFT 沿用 CT。', bagelRecipe),
      learningRate: reported('Alignment/PT/CT/SFT 预热 250/2,500/2,500/500 步；对齐 LR 1e−3 后余弦，后三段保持 1e−4/1e−4/2.5e−5。', bagelRecipe),
      objective: reported('文本预测 CE、图像潜变量 rectified-flow MSE；PT/CT/SFT 的 CE:MSE=0.25:1，timestep shift 分别 1.0/4.0/4.0。', bagelRecipe),
      attention: reported('样本间隔离；文本块因果，视觉块内双向。图文交错以过去干净 VAE 与 ViT 为图像条件；多图生成允许读取以 diffusion forcing 设置的历史带噪潜变量。', bagelAttn),
    },
  },
)

function audit(
  sourceId: string,
  reviewedLocators: string[],
  scopeNote: string,
  remainingGaps: SourceExtractionAudit['remainingGaps'] = [],
) {
  coverage.push({
    sourceId,
    reviewedLocators,
    scopeNote,
    remainingGaps,
    recordIds: records.filter(record => record.evidence.some(ref => ref.sourceId === sourceId)).map(record => record.id),
  })
}

audit('gpt3', ['PDF p.8–9 §2.1–2.3、表 2.1–2.2', 'PDF p.43–44 附录 A–C', 'PDF p.46 附录 D、表 D.1'],
  '附录调度可补比较；表 D.1 是作者用参数与 token 估计的运算次数。',
  [
    { topic: '实际更新次数和每规模批量爬坡边界', reason: '附录给 4B–12B token 的家族范围，未列 175B 或 13B 的单独结束点与总步数。', evidence: [gptTraining, gptArchitecture] },
    { topic: '训练数值精度与 dropout', reason: '§2、附录 B 未列精度或 dropout 配置；致谢只谈 loss scaling 的试验。', evidence: [gptTraining, at('gpt3', 'Acknowledgements · loss scaling experiments', 42)] },
    { topic: 'GPU 时、运行总时长和完整并行份额', reason: '按模型估算的 FLOPs 与 V100 集群描述不能给出完整机器时和分片配置。', evidence: [gptArchitecture, gptCompute] },
  ],
)
audit('gpt2', ['PDF p.4 §2.3 · Model，残差初始化'],
  '用被 GPT-3 §2.1 明确引用的 GPT-2 残差初始化手法核对公式。')
audit('gptoss', ['PDF p.5 表 1、§2.1–2.2', 'PDF p.6 §2.3–2.4'],
  '预训练在 H100，MXFP4 是专家权重的后训练与发布口径。',
  [{ topic: '精确 token、预训练 dtype 与调度', reason: '§2.4 只披露文本量级、硬件和内核，未列梯度/权重 dtype、批量、学习率或精确 token 数。', evidence: [ossTrain, ossQuant] }],
)
audit('gpt4', ['PDF p.2 §2、§3.1', 'PDF p.3–4 §3.2、图 1–2'],
  '外推有相对算力轴，内部代码是留出集，HumanEval 子集单独选题。',
  [{ topic: '正式底座规模、优化方法和绝对算力', reason: '报告 §2 明确省略训练方法、硬件、规模、数据构造及算力。', evidence: [gpt4Scope] }],
)
audit('gpt4o', ['PDF p.1–2 §1–2 端到端模态、训练数据和过滤'],
  '图像指纹用于训练资料退出请求；资料截止范围为文本和语音能力。',
  [{ topic: '基础训练规模与各模态日程', reason: '系统卡没有给参数、精确 token、模态配比、上下文课程或优化器。', evidence: [gpt4oData] }],
)
audit('gpt5', ['PDF p.5 §1、表 1', 'PDF p.6 §2 Model Data and Training'],
  '面向组件和发布系统的系统卡，预训练披露限于大类资料和处理。',
  [{ topic: 'Thinking 底座参数及训练配方', reason: '报告 §1 介绍路由与推理配置，§2 只给来源类别和过滤；底座参数、窗口、优化器、算量未列。', evidence: [at('gpt5', '§1 · Thinking、main 与表 1', 5), gpt5Data] }],
)
audit('palm', ['PDF p.7–9 §4、图 2、表 3', 'PDF p.10–11 §5–5.1', 'PDF p.34 评估检查点选择', 'PDF p.66 附录 B、表 22'],
  '保留训练与评估检查点的 token 口径、实际 TPU 配置时段及有无重算的 FLOPs。',
  [{ topic: '训练算术精度及尖峰机制', reason: '§5 未列完整算子、梯度和优化器状态精度；回放排查了条件作用，未定出唯一机制。', evidence: [palmSetup, at('palm', '§5.1 · Training Instability', 11)] }],
)
audit('palm2', ['PDF p.3 §1', 'PDF p.7–9 §2–3、图 4–5、表 1', 'PDF p.42–43 附录 A.1、表 15'],
  '等 FLOP 曲线、余弦调度和下游评分属于等计算试验，发布模型细节另看 §1、§3。',
  [{ topic: 'PaLM 2-L 主运行参数、token、配方和算力', reason: '报告只给相对规模、预算趋势和数据大类；表 1 特别限定为缩放试验。', evidence: [at('palm2', '§1 · Introduction，2-L 相对 PaLM', 3), at('palm2', '表 1 · Scaling runs only', 8), palm2Data] }],
)
audit('gemini1', ['PDF p.3–6 §2–4、表 1、脚注 2', 'PDF p.7 §5.1.1', 'PDF p.10–11 §5.1.5、图 4'],
  'Gemini 1.0 Ultra 的训练系统、后期数据加权和 32K 窗口证据分别保留。',
  [{ topic: '各段权重和各变体训练超参数', reason: '报告仅述小模型消融选配方，未列权重、阶段边界、优化器或模态目标配比。', evidence: [gemini1Mix] }],
)
audit('gemini15', ['PDF p.5–7 §3–4、脚注 5', 'PDF p.10–16 §5.2.1、图 7–12', 'PDF p.29 §6.1', 'PDF p.32 §6.1.3'],
  '预训练硬件是家族级 Pod 规格；各输入模态的极限来自评估协议。',
  [{ topic: '正式训练窗口、混料比和 Pro 优化器', reason: '报告给输入支持与检索测试，未列分段训练窗口、token 配方或 Pro 优化器。', evidence: [gemini15Train, gemini15Eval] }],
)
audit('gemini25', ['PDF p.3–5 §2.1–2.4', 'PDF p.7–8 §2.6、脚注 3', 'PDF p.11–13 §3、表 2–3'],
  '避免把代表性 TPU 运行效率和推理窗口误标成所有尺寸的训练配方。',
  [{ topic: '各尺寸的训练上下文、资源和超参数', reason: '报告未分列 Pod 总数、窗口长度课程序列、分阶段 token/专家配置、精确优化器参数。', evidence: [gemini25Mesh, at('gemini25', '§2.1 · Model Architecture', 3)] }],
)
audit('gemma2', ['PDF p.2 §2、表 1–2', 'PDF p.3 §3.1–3.3、表 3', 'PDF p.5 §5、表 6–11'],
  '区分发布学生、从头训练 27B、消融教师 7B，及研究运行 token 预算。',
  [{ topic: '优化器数学参数、训练精度与蒸馏实现', reason: '给出目标函数和状态分片，未列训练优化器超参、教师计算图的 stop-gradient 实现、额外 KD 加权或前反向 dtype。', evidence: [gemma2Distill, gemma2Mesh] }],
)
audit('gemma3', ['PDF p.2 §2–2.1、表 1', 'PDF p.3–4 §2.2–2.4、表 2–3', 'PDF p.7–8 §5.3–5.5、图 7–8、表 7'],
  '原始 BF16 权重格式和追加 QAT 有披露，长文末段窗口与 RoPE 缩放可引用。',
  [{ topic: '主预训练 optimizer、精度和教师细节', reason: '未给主运行的优化器 beta、学习率、clip、前反向 dtype、教师身份、额外 KD 权重与长窗阶段 token 预算。', evidence: [gemma3Data, gemma3Mesh, gemma3Qat, gemma3Rope] }],
)
audit('seed15vl', ['PDF p.6–8 §2.1–2.2、表 1–2', 'PDF p.8–13 §3.1–3.2、表 3–4', 'PDF p.21–22 §5.1、脚注 2'],
  '独立视觉塔与 VLM 各自成阶段表，SFT、RL 和内部语言基座单独计量。',
  [{ topic: '各阶段实际步数、完整并行尺寸和混合精度', reason: '表 4 只列约数 token 和 token 批量，不给更新步；主预训练没有精度、clip、实际芯片 SKU 或各轴总数。', evidence: [seedVLTable, seedSystems] }],
)
audit('bagel', ['PDF p.4–6 §2.2–2.4、图 3', 'PDF p.10–12 §4.1–4.2、表 3、图 5–6', 'PDF p.31 附录图 15'],
  'PT、CT、SFT 的抽样比与时间步是表值；研究消融使用 1.5B 骨干。',
  [{ topic: '已发表主运行的 GPU 时和精度配置', reason: '表 3 未列设备总数和集群占用时长；公开示范代码不能证成实际主运行精度或并行尺寸。', evidence: [bagelRecipe, bagelCode] }],
)
audit('bagel-model-code', ['Bagel.forward · packed_latents、timestep_shift、mse_loss_indexes、ce_loss_indexes'],
  '用固定快照核对公开实现的流匹配时间和速度目标。')
audit('seedoss-card', ['Introduction、Key Features、Model Summary', 'Evaluation Results · Seed-OSS-36B-Base'],
  'Base 与 Base-woSyn 的合成指令用法明确；12T 是系列卡口径，512K 是原生长文上限声明。',
  [{ topic: '逐版本合成比例、优化器和长窗口日程', reason: '卡片未量化不同训练资料的权重、独立变体的精确 token、梯度更新参数、最大窗采样比或设备。', evidence: [seedBaseCard, seedBaseComparison] }],
)
audit('seedoss-instruct-card', ['Introduction、Key Features、Model Summary、Evaluation Results'],
  '发布对话模型及推理预算；预训练配方仍由基础模型卡限定。',
  [{ topic: 'Instruct 训练曝光和模型版本的基础数据继承', reason: '专卡未列逐阶段数据混配和曝光量，亦未给出其基础权重到底采用哪个合成变体的可核对映射。', evidence: [at('seedoss-instruct-card', 'Introduction · Seed-OSS-36B-Instruct')] }],
)
audit('veomni', ['PDF p.5–7 §3.2 Device mesh、分布式与恢复', 'PDF p.8–9 §4.1–4.3、图 4–6', 'PDF p.15–16 附录 A、表 1–4', 'PDF p.17–21 附录 B · API listings'],
  'ByteDance 框架与 Qwen 骨干的独立系统基准；代码片段展示适用能力，表 4 展示真实吞吐。',
  [{ topic: '各训练作业的硬件 SKU、完整配方和恢复开销', reason: '系统测试列 GPU 数、窗口、批量和吞吐；未给生产种子模型的优化器、设备代际或实际恢复用时。', evidence: [veomniSetup, veomniSystems, veomniBenchmark] }],
)
