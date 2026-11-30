import type { EvidenceRef, Fact, ModelRecipe, RecipeField } from '../types'

type LocatedValue = [value: string, locator: string, page: number]
type RecipeInput = Omit<ModelRecipe, 'fields' | 'metrics' | 'sources'> & {
  fields: Partial<Record<RecipeField, LocatedValue>>
  metrics?: ModelRecipe['metrics']
}

function recipe(sourceId: string, { fields, metrics = [], ...model }: RecipeInput): ModelRecipe {
  const facts = Object.entries(fields).map(([key, [value, locator, page]]) => {
    const evidence: EvidenceRef = { sourceId, locator, page }
    const fact: Fact = { value, kind: 'reported', evidence }
    return [key, fact]
  })
  return { ...model, fields: Object.fromEntries(facts), metrics, sources: [sourceId] }
}

export const focusDeepseekQwenModels: ModelRecipe[] = [
  recipe('deepseek-v32', {
    id: 'deepseek-v32-cpt', name: 'DeepSeek-V3.2 持续预训练', family: 'DeepSeek', modality: 'text',
    year: 2025, stage: '持续预训练产物',
    summary: '从 V3.1-Terminus 的 128K 基座接续训练，使主注意力适应稀疏选择，并单独监督索引器。',
    strengths: ['公开两个训练阶段的学习率、步数、序列数和 token 数', '索引器与语言模型的梯度路径单独定义'],
    tradeoffs: ['旧基座的原始训练成本需要另计', '索引器仍需扫描因果历史，主注意力与索引器分别计费'],
    fields: {
      architecture: ['V3.1-Terminus 架构接入 DSA，沿用 MLA 并在算子里按 MQA 模式共享潜变量', '§2.1 DeepSeek Sparse Attention', 3],
      tokens: ['预热约 2.1B token；稀疏持续预训练约 943.7B token', '§2.1.1 Continued Pre-Training', 4],
      objective: ['主模型的语言建模损失；索引器用与主注意力分布的 KL 散度', '§2.1.1 公式 3–4', 4],
      context: ['两阶段均使用 128K token 序列，起点已有 128K 上下文', '§2.1.1 Continued Pre-Training', 3],
      attention: ['Lightning Indexer 逐 query 选择最多 2,048 个 KV 位置', '§2.1.1 Sparse Training Stage', 4],
      batch: ['预热每步 16 条序列；稀疏阶段每步 480 条序列', '§2.1.1 Continued Pre-Training', 4],
      steps: ['索引器预热 1,000 步；稀疏全量适配 15,000 步', '§2.1.1 Continued Pre-Training', 4],
      learningRate: ['预热 10⁻³；稀疏阶段 7.3 × 10⁻⁶', '§2.1.1 Continued Pre-Training', 4],
      stages: ['冻结主模型并做稠密注意力预热；打开稀疏路径、同时用分离目标更新索引器和主模型', '§2.1.1 公式 3–4', 4],
    },
  }),
  recipe('deepseek-v41', {
    id: 'deepseek-v41-flash', name: 'DeepSeek-V4.1-Flash', family: 'DeepSeek', modality: 'multimodal',
    year: 2026, stage: '技术报告与最终权重',
    summary: '从头训练文本与视觉模型，编码器输入因果历史，解码器复用注意力状态并按供给方式运行。',
    strengths: ['公开多模态预训练的数据去重规则、视觉编码器阶段、文本与多模态配比', '披露稀疏训练起点和百万窗口的切换位置'],
    tradeoffs: ['Engram 与骨干参数的报告口径分别列出', 'KV 缓存节约属于服务部署口径'],
    fields: {
      parameters: ['552B 骨干参数（Engram 另计）', '§4.2.1 Model Setups', 22],
      activeParameters: ['8B / token（prefill）；16B / token（decode），骨干口径', '§4.2.1 Model Setups', 22],
      tokens: ['45T token，多模态预训练累计', '§4.2.2 Training Setups', 22],
      data: ['文本单模态与多模态按 token 计 7:1；重叠的纯文本样本替换为多模态对应样本', '§4.1 Data Integration and Deduplication', 21],
      curation: ['图文配对做相关性阈值和图像语义去重；图文交错文档先选文本再取图，末端由 SmolVLM 审核', '§4.1 Multimodal Data Curation', 21],
      architecture: ['40 层、宽度 5,120，因果编码器和解码器各 20 层；MoE 1 个共享专家与 384 个路由专家，激活 6 个路由专家', '§4.2.1 Model Setups', 22],
      attention: ['CSA2 + 局部滑窗；索引器最多 2,048 个八位置块，随后细选 512 个 KV', '§4.2.1 Model Setups', 22],
      context: ['64K token 从头使用稀疏注意力', '§4.2.2 Training Setups', 22],
      extendedContext: ['累计 34T 训练 token 时切换到 1M token 序列', '§4.2.2 Training Setups', 22],
      batch: ['100.6M token / 全局训练批，全程固定', '§4.2.2 Training Setups', 22],
      optimizer: ['线性变换参数用 Muon，RMSNorm 和其他非矩阵参数用 AdamW，嵌入与预测头用 Sinkhorn-balanced update', '§4.2.2 Training Setups', 22],
      learningRate: ['2,000 步预热；2.6 × 10⁻⁴ 恒定至 28T，余弦降至 2.6 × 10⁻⁵ 于 40T，最后 5T 恒定', '§4.2.2 Training Setups', 22],
      openness: ['报告与最终模型检查点', '摘要 Model checkpoints', 1],
    },
  }),
  recipe('deepseek-nsa', {
    id: 'deepseek-nsa-27b-research', name: 'DeepSeek NSA 27B 研究模型', family: 'DeepSeek', modality: 'text',
    year: 2025, stage: '控制预训练实验',
    summary: '用同一 GQA+MoE 主体比较原生分层稀疏与全注意力，先在 8K 语料上从头训练。',
    strengths: ['长序列微基准分别测训练前向、反向和解码', '明确报告预训练预算和分支的块大小'],
    tradeoffs: ['压缩、选择和滑窗的分支各自耗算力', '训练效果与硬件加速取决于掩码、块形状和组内共享'],
    fields: {
      parameters: ['27B', '§4.1 Pretraining Setup', 9],
      activeParameters: ['3B / token', '§4.1 Pretraining Setup', 9],
      tokens: ['270B token，初始预训练阶段', '§4.1 Pretraining Setup', 10],
      context: ['8K token', '§4.1 Pretraining Setup', 10],
      extendedContext: ['YaRN 配合 32K 文本持续训练与 SFT', '§4.1 Pretraining Setup', 10],
      architecture: ['30 层，宽度 2,560；每层 64 个 Q 头、4 个 GQA 组；72 路由、2 共享、Top-6，首层稠密 SwiGLU', '§4.1 Pretraining Setup', 9],
      attention: ['32 token 压缩块，步长 16；选 16 个 64-token 块，另配 512-token 滑窗', '§4.1 Pretraining Setup', 10],
    },
    metrics: [
      { name: 'GSM8K', value: 52.0, unit: '%', stage: '基础模型', protocol: '8-shot，准确率', higherIsBetter: true,
        evidence: { sourceId: 'deepseek-nsa', locator: '表 1 · NSA', page: 10 } },
    ],
  }),
  recipe('deepseek-engram', {
    id: 'deepseek-engram-27b-research', name: 'DeepSeek Engram-27B 研究模型', family: 'DeepSeek',
    modality: 'text', year: 2026, stage: '控制预训练实验',
    summary: '将 MoE-27B 中的部分专家容量挪给哈希短语查找表，对照保持参数、激活量和数据日程一致。',
    strengths: ['给出原始专家数和重新分配的嵌入表预算', '分别公开主干和嵌入表的优化规则'],
    tradeoffs: ['查找表增加容量、随机读取和分布式存放压力', '对照结论对应论文的模型和数据规模'],
    fields: {
      parameters: ['26.7B，含 5.7B Engram 查表参数', '表 1 · Engram-27B', 9],
      activeParameters: ['3.8B / token，不含 token embedding', '表 1 · # Activated (w/o token embed)', 9],
      tokens: ['262B token，和对照模型同序', '表 1；§4 Large Scale Pre-training', 9],
      tokenizer: ['DeepSeek-V3 tokenizer，128K', '§4.1 Experimental Setup', 10],
      architecture: ['30 层、宽度 2,560、32 个 MLA 头；第 2 和 15 层接入 Engram，最多 3-gram、8 个哈希头、维度 1,280', '§4.1 Experimental Setup', 10],
      optimizer: ['骨干 Muon；Engram 嵌入 Adam，5 倍学习率且不做权重衰减', '§4.1 Experimental Setup', 10],
    },
    metrics: [
      { name: 'MMLU', value: 60.4, unit: '%', stage: '研究基础模型', protocol: '5-shot，准确率，同表 MoE-27B 对照为 57.4%',
        higherIsBetter: true, evidence: { sourceId: 'deepseek-engram', locator: '表 1 · Engram-27B', page: 9 } },
    ],
  }),
  recipe('qwen1', {
    id: 'qwen1-14b-base', name: 'Qwen-14B Base', family: 'Qwen', modality: 'text', year: 2023, stage: '基础模型',
    summary: '早期稠密配方公开数据筛滤、逐字节 BPE、训练批、AdamW 及 BF16 混合精度。',
    strengths: ['给出可核对的训练量、峰值学习率与全局批量', '将训练窗与当时的纯推理外推分别描述'],
    tradeoffs: ['输入 embedding 与输出头分别存放', '长上下文推理依赖外推和注意力策略'],
    fields: {
      parameters: ['14B', '表 1 · 14B', 7], tokens: ['3.0T token', '表 1 · 14B', 7],
      tokenizer: ['byte-level BPE，约 152K 词表，数字逐位切分', '§2.2 Tokenization', 6],
      curation: ['正规化精确去重、MinHash/LSH 模糊去重、规则与模型过滤，抽样人工复查', '§2.1 Pretraining Data', 5],
      architecture: ['40 层，宽度 5,120，40 个注意力头，SwiGLU 与 RMSNorm', '表 1；§2.3 Architecture', 7],
      objective: ['自回归下一 token 预测', '§2.4 Training', 7],
      context: ['2,048 token', '§2.4 Training', 7],
      batch: ['4M token / 批', '表 1 · 14B', 7],
      optimizer: ['AdamW，β₁ 0.9，β₂ 0.95，ε 10⁻⁸', '§2.4 Training', 7],
      learningRate: ['峰值 3 × 10⁻⁴，余弦至峰值的 10%', '表 1；§2.4 Training', 7],
      precision: ['BF16 混合精度，RoPE 逆频率为 FP32', '§2.3 Architecture；§2.4 Training', 7],
    },
  }),
  recipe('qwen2', {
    id: 'qwen2-57b-a14b-base', name: 'Qwen2-57B-A14B Base', family: 'Qwen', modality: 'text', year: 2024,
    stage: '稠密初始化后 MoE 持续预训练',
    summary: '沿用 7B 稠密基座的初始化来源，通过切分和部分重初始化取得小专家。',
    strengths: ['给出稠密基座、专家形状和权重迁移步骤', '分开列出该 MoE 额外训练与稠密模型初始训练'],
    tradeoffs: ['总参数与激活量对应不同存储和计算预算', '专家初始化带来的收益受到稠密基座数据与权重的影响'],
    fields: {
      parameters: ['57B', '表 1 · 57B-A14B', 5], activeParameters: ['14B / token', '表 1 · 57B-A14B', 5],
      tokens: ['额外 4.5T token，接续 7B 稠密基座', '§3.1 Pre-training Data', 6],
      tokenizer: ['151,643 个普通 token + 3 个控制 token，嵌入有效行数因分布式训练对齐更大', '§2.1 Tokenizer', 3],
      architecture: ['28 层、宽度 3,584，64 个路由专家（Top-8）、8 个共享专家，专家中间维度 2,560', '表 1 · 57B-A14B', 5],
      attention: ['28 个 Q 头、4 个 KV 头，每头 128 维', '表 1 · 57B-A14B', 5],
      stages: ['稠密 FFN 权重复用与切分；专家部分重初始化；MoE 继续预训练', '§2.2.2 Expert Initialization；§2.2.3', 5],
    },
  }),
  recipe('qwen3', {
    id: 'qwen3-30b-a3b-base', name: 'Qwen3-30B-A3B Base', family: 'Qwen', modality: 'text', year: 2025, stage: '基础模型',
    summary: '同代低激活量 MoE，训练仍走通识、推理强化和长文本三个阶段。',
    strengths: ['同表可对照 235B 档位的模型深度、头数和参数预算'],
    tradeoffs: ['3B 激活量对应一条 token 路径，专家总权重另计', '128K 服务能力来自训练后外推策略'],
    fields: {
      parameters: ['30B', '§2 Architecture', 3], activeParameters: ['3B / token', '§2 Architecture', 3],
      tokens: ['约 36T token，覆盖 119 种语言及方言', '§3.1 Pre-training Data', 3],
      architecture: ['48 层、128 个路由专家、Top-8，取消共享专家', '§2 Architecture；表 2', 3],
      attention: ['32 个 Q / 4 个 KV 头，去 QKV bias 并加入 QK-Norm', '§2 Architecture；表 2', 3],
      context: ['S1/S2 4,096；S3 32,768 token', '§3.2 Pre-training Stage', 4],
      extendedContext: ['128K token 的推理窗口，报告描述 YaRN 和 DCA', '§3.2 Pre-training Stage；表 2', 4],
      tokenizer: ['151,669 个 byte-level BPE 词表项', '§2 Architecture', 3],
    },
  }),
  recipe('qwen35-omni', {
    id: 'qwen35-omni-plus', name: 'Qwen3.5-Omni-Plus', family: 'Qwen Omni', modality: 'multimodal', year: 2026,
    stage: '报告评测的最终版本',
    summary: 'Thinker 与 Talker 采用混合注意力 MoE，训练逐步扩大图像、音频、视频和联合序列预算。',
    strengths: ['披露 Thinker 的分模态 token 量与三阶段冻结策略', '给出 Talker 的长上下文训练和自适应文本-声音交织'],
    tradeoffs: ['Plus 单独的总参数、训练集群、GPU 时和完整配方未见该报告列出', '语音输出的 Talker 训练预算单独记账'],
    fields: {
      tokens: ['约 4T token（Thinker 的 S2，系列报告口径）；Talker 通用阶段超过 20M 小时语音', '§3 Pre-training；§4.2 Talker', 8],
      data: ['文本 0.92T、音频 1.99T、图片 0.95T、视频 0.14T、音视频 0.29T（Thinker S2）', '§3 Pre-training · S2', 7],
      architecture: ['Thinker 与 Talker 均应用含 Gated Delta Net 的 Hybrid Attention MoE', '§2.5 Designs for Streaming and Concurrency', 6],
      stages: ['Thinker 冻结 LLM 先训练适配器和编码器；解冻全参通用训练；补充长音视频扩窗', '§3 Pre-training', 7],
      context: ['Thinker 通用阶段 32,768 token', '§3 Pre-training · S2', 7],
      extendedContext: ['Thinker 长序列阶段 262,144 token；Talker 长上下文阶段 64K token', '§3 Pre-training · S3；§4.2 Talker', 8],
    },
  }),
]
