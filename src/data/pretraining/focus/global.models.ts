import type { EvidenceRef, Fact, ModelRecipe } from '../types'

const evidence = (sourceId: string, locator: string, page?: number): EvidenceRef => ({ sourceId, locator, page })
const reported = (value: string, at: EvidenceRef): Fact => ({ value, kind: 'reported', evidence: at })
const missing = (value: string, at: EvidenceRef): Fact => ({ value, kind: 'unreported', evidence: at })
const derived = (value: string, at: EvidenceRef, note: string): Fact => ({ value, kind: 'derived', evidence: at, note })

const seedVlArchitecture = evidence('seed15vl', '§2 Architecture / Fig. 1', 5)
const seedVlVision = evidence('seed15vl', '§2.1.1 Seed-ViT / 表 1', 6)
const seedVlRecipe = evidence('seed15vl', '§3.2 表 4 与 AdamW 配置', 13)
const seedVlSystems = evidence('seed15vl', '§5.1.1–5.1.4，H800 归一化口径见脚注 2', 21)
const seedThinking = evidence('seed15thinking', '摘要与 §1', 1)
const seedOssIntro = evidence('seedoss-card', 'Introduction / Research-Friendly / Native Long Context')
const seedOssArchitecture = evidence('seedoss-card', 'Model Summary')
const seedOssResults = evidence('seedoss-card', 'Evaluation Results / Seed-OSS-36B-Base / Seed-OSS-36B-Base-woSyn')
const seedOssInstruct = evidence('seedoss-instruct-card', 'Evaluation Results / Seed-OSS-36B-Instruct / Thinking Budget')
const bagelArchitecture = evidence('bagel', '§2.1–2.2 与 Fig. 2', 4)
const bagelRecipe = evidence('bagel', '§4 表 3', 10)

function seedOss(useSynthetic: boolean): ModelRecipe {
  return {
    id: useSynthetic ? 'seed-oss-36b-base' : 'seed-oss-36b-base-wosyn',
    name: useSynthetic ? 'Seed-OSS-36B-Base' : 'Seed-OSS-36B-Base-woSyn',
    family: 'Seed-OSS', modality: 'text', year: 2025, stage: '基础权重 / 预训练',
    summary: useSynthetic ? '在 36B 基础模型的预训练中加入合成指令数据，模型卡将该版本标为 Base。' : '发布的 36B 基础权重中用于隔离预训练合成指令这一变量的版本。',
    strengths: ['公开可下载权重与架构表', '原生训练长度上限为 512K'],
    tradeoffs: ['模型卡没有逐阶段长度比例与混料权重', '端点对照仍缺随机种子、数据替换细节等实验日志'],
    fields: {
      parameters: reported('36B', seedOssArchitecture),
      tokens: reported('12T（系列卡口径）', seedOssIntro),
      data: reported(useSynthetic ? '预训练含合成指令数据；其他构成未量化' : '预训练不含合成指令数据；其余构成未量化', seedOssResults),
      architecture: reported('因果语言模型；64 层，d_model=5120；RMSNorm、SwiGLU', seedOssArchitecture),
      attention: reported('RoPE、GQA；80 个 Q 头、8 个 K 头、8 个 V 头，头维 128', seedOssArchitecture),
      context: reported('原生训练至 512K token', seedOssIntro),
      tokenizer: reported('词表约 155K；模型卡架构表口径', seedOssArchitecture),
      objective: reported('因果语言模型架构', seedOssArchitecture),
      stages: reported('已发布基础权重；单独存在 Instruct 检查点', seedOssIntro),
      optimizer: missing('模型卡未列优化器、学习率、批量和步数。', seedOssIntro),
      hardware: missing('模型卡未列训练 GPU、并行拓扑或成本。', seedOssIntro),
      openness: reported('Apache-2.0 基础模型权重', seedOssIntro),
    },
    metrics: [], sources: ['seedoss-card'],
  }
}

const gpt3Architecture = evidence('gpt3', '§2.1 表 2.1', 8)
const gpt3Mixture = evidence('gpt3', '§2.2–2.3 表 2.2', 9)
const gpt3Schedule = evidence('gpt3', '附录 B Details of Model Training', 43)
const gpt4Boundary = evidence('gpt4', '§2 Scope and Limitations of this Technical Report', 2)
const gpt4oData = evidence('gpt4o', '§1–2 Introduction / Model data and training', 1)
const gpt5System = evidence('gpt5', '§1 Introduction，系统路由和模型组件', 5)
const gpt5Data = evidence('gpt5', '§2 Model Data and Training', 6)
const gptOssArchitecture = evidence('gptoss', '§2 表 1、§2.1–2.2（印刷页 4）', 5)
const gptOssTraining = evidence('gptoss', '§2.3–2.4（印刷页 5）', 6)
const gptOssPost = evidence('gptoss', '§2.5 Post-training（印刷页 6）', 7)
const instructRecipe = evidence('instructgpt', '§3.5 Models / PPO-ptx 目标', 9)

function gptOss(large: boolean): ModelRecipe {
  const label = large ? '120b' : '20b'
  return {
    id: 'gpt-oss-' + label, name: 'gpt-oss-' + label, family: 'gpt-oss', modality: 'text', year: 2025,
    stage: '发布后训练权重 / 推理模型',
    summary: '开放权重的稀疏文本推理模型，参数、训练硬件与部署量化各有明确口径。',
    strengths: ['开放权重和分词器', '官方卡给出总参数、激活参数、检查点大小及训练设备'],
    tradeoffs: ['语料只披露数量级和方向', '发布检查点的量化位宽不代表整个预训练精度'],
    fields: {
      parameters: reported(large ? '116.83B' : '20.91B', gptOssArchitecture),
      activeParameters: reported(large ? '5.13B / token' : '3.61B / token', gptOssArchitecture),
      tokens: reported('万亿级文本 token；未给精确值', gptOssTraining),
      data: reported('纯文本，重点为 STEM、代码、通识；知识截止 2024-06', gptOssTraining),
      curation: reported('预训练有害资料过滤；未发布数据清单与抽样权重', gptOssTraining),
      objective: reported('自回归语言模型；预训练之后采用链式推理与强化学习', gptOssPost),
      tokenizer: reported('o200k_harmony BPE；201,088 个 token', gptOssTraining),
      architecture: reported((large ? '128 专家/块' : '32 专家/块') + '；top-4；RMSNorm、SwiGLU', gptOssArchitecture),
      attention: reported('64Q/8KV GQA；128 token 带状层和全注意力层交替；RoPE、YaRN、可学习 softmax sink', gptOssArchitecture),
      extendedContext: reported('全局层以 YaRN 延伸至 131,072 token', gptOssArchitecture),
      stages: reported('文本预训练、链式推理强化学习后训练；发布 MXFP4 专家权重', gptOssPost),
      precision: reported('后训练阶段 MoE 权重量化至 MXFP4，含比例因子的均摊为 4.25 bit/参数', gptOssArchitecture),
      hardware: reported('NVIDIA H100；PyTorch、Triton 专家内核和 FlashAttention', gptOssTraining),
      gpuHours: reported(large ? '训练运行约 210 万 H100 小时' : '略多于 120b 的十分之一，官方卡给出相对量级', gptOssTraining),
      cost: reported(large ? '发布检查点 60.8 GiB；部署可容纳于 80 GB GPU' : '发布检查点 12.8 GiB；部署可使用约 16 GB 内存', gptOssArchitecture),
      batch: missing('未列每步 token、warmup 或梯度累积。', gptOssTraining),
      openness: reported('公开权重；分词器在 tiktoken 开放', gptOssTraining),
    },
    metrics: [{
      name: 'MMLU', value: large ? 90 : 85.3, unit: '%', stage: '发布后训练权重',
      protocol: '官方卡 Fig. 1，推理强度 high',
      evidence: evidence('gptoss', 'Fig. 1 Main capabilities evaluations', 6), higherIsBetter: true,
    }], sources: ['gptoss'],
  }
}

const palmArchitecture = evidence('palm', '§2、§2.1 表 1', 6)
const palmData = evidence('palm', '§3 表 2 与 §4，pod 内分片', 7)
const palmSystem = evidence('palm', '§4.1 两 pod 与 Fig. 2', 8)
const palmOptimizer = evidence('palm', '§5 Training Setup', 10)
const palm2Corpus = evidence('palm2', '§3 Training dataset / §4 变体口径', 9)
const gemmaArchitecture = evidence('gemma2', '§2 表 1–2', 2)
const gemmaTraining = evidence('gemma2', '§3.1–3.3 与表 3', 3)
const gemini1Architecture = evidence('gemini1', '§2 Model Architecture', 3)
const gemini1Data = evidence('gemini1', '§4 Training Dataset，续页', 6)
const gemini1Infra = evidence('gemini1', '§3 Training Infrastructure / goodput 脚注 2', 5)
const gemini15Infra = evidence('gemini15', '§4 Training Infrastructure and Dataset', 7)
const gemini25Architecture = evidence('gemini25', '§2.1 基础模型架构与表 1', 2)
const gemini25Data = evidence('gemini25', '§2.2 Dataset 与 §2.1 蒸馏续页', 3)
const gemini25Infra = evidence('gemini25', '§2.3 Training Infrastructure', 4)

function gemma2(size: '2b' | '9b' | '27b'): ModelRecipe {
  const isLargest = size === '27b'
  const sizes = {
    '2b': ['2.615B', '2T', '26 层 / 2304 宽', '8Q / 4KV', '512 TPUv5e 芯片', 'DP 512 × 模型切分 1'],
    '9b': ['9.242B', '8T', '42 层 / 3584 宽', '16Q / 8KV', '4096 TPUv4 芯片', 'DP 1024 × 模型切分 4'],
    '27b': ['27.228B', '13T', '46 层 / 4608 宽', '32Q / 16KV', '6144 TPUv5p 芯片', 'DP 768 × 模型切分 8'],
  } as const
  const [parameters, tokens, layers, heads, chips, mesh] = sizes[size]
  return {
    id: 'gemma2-' + size + '-pt', name: 'Gemma 2 ' + size.toUpperCase() + ' PT', family: 'Gemma', modality: 'text', year: 2024,
    stage: '基础权重 / 预训练',
    summary: isLargest ? '从头训练的 Gemma 2 大型基础模型。' : '使用教师分布蒸馏的 Gemma 2 基础模型。',
    strengths: ['公开分词配置与 TPU 分片表', '公开 GQA、深浅模型和蒸馏消融'],
    tradeoffs: ['主要为英语文本；缺数据源比例', '蒸馏需另计教师计算成本'],
    fields: {
      parameters: derived(parameters + '，含嵌入与非嵌入', gemmaArchitecture, '表 2 的嵌入与非嵌入两列求和，四舍五入至千分之一 B。'),
      tokens: reported(tokens + ' token', gemmaTraining),
      data: reported('主要为英语的网页、代码、科学文献；小模型消融确定配比', gemmaTraining),
      curation: reported('隐私、安全与评测去污染过滤', gemmaTraining),
      architecture: reported(layers + '；decoder-only、GeGLU、前后 RMSNorm', gemmaArchitecture),
      tokenizer: reported('SentencePiece 约 256K 条目；分数字、保留空白、字节回退', gemmaTraining),
      objective: reported(isLargest ? '从头做下一 token 预测' : '匹配教师条件 token 概率分布', isLargest ? evidence('gemma2', '摘要与 §1', 1) : gemmaTraining),
      attention: reported(heads + '；RoPE；4,096 局部与 8,192 全局交替；注意力/输出软限幅 50/30', gemmaArchitecture),
      context: reported('8,192 token', gemmaArchitecture),
      parallelism: reported(mesh + '；GSPMD；另对优化器状态分片', gemmaTraining),
      hardware: reported(chips, gemmaTraining),
      optimizer: missing('§3.3 给出状态切分；未给此次运行的优化器超参。', gemmaTraining),
      openness: reported('发布对应预训练模型与另行发布的 IT 模型', evidence('gemma2', '摘要 / §1', 1)),
    },
    metrics: [], sources: ['gemma2'],
  }
}

function gemini25(flash: boolean): ModelRecipe {
  const variant = flash ? 'Flash' : 'Pro'
  return {
    id: 'gemini25-' + variant.toLowerCase(), name: 'Gemini 2.5 ' + variant,
    family: 'Gemini', modality: 'multimodal', year: 2025, stage: '发布模型 / 含后训练',
    summary: flash ? 'Gemini 2.5 中采用蒸馏的 Flash，原生处理长上下文与多模态输入。' : '原生多模态稀疏 MoE，技术报告披露训练基础设施与发布后思考预算。',
    strengths: ['跨数据中心训练容错报告', '语言、视觉、音频输入和推理预算有实测'],
    tradeoffs: ['未公开专家数和训练总 token', '百万级输入和生成思考 token 属于不同口径'],
    fields: {
      parameters: missing('报告不列本变体参数总量。', gemini25Architecture),
      activeParameters: missing('报告未公布专家数、top-k 与逐 token 激活参数。', gemini25Architecture),
      tokens: missing('报告列数据大类和知识截止，未报告 token 总数。', gemini25Data),
      data: reported('文本、代码、图像、音频、视频；系列知识截止为 2025 年 1 月', gemini25Data),
      architecture: reported('原生多模态稀疏 MoE Transformer', gemini25Architecture),
      context: missing('预训练阶段各长度及比例未报告。', gemini25Data),
      extendedContext: reported('发布/测评口径约 1M token 输入；预训练批次长度另计', gemini25Architecture),
      stages: reported(flash ? '家族预训练，Flash 及更小型号使用蒸馏；另进行后训练' : '家族多模态预训练，随后整合推理能力、工具与代理能力', flash ? gemini25Data : evidence('gemini25', '§2.4–2.5 Post-training / Thinking', 5)),
      hardware: reported('家族在 TPUv5p 上训练；跨多个 8,960 芯片 pod', gemini25Infra),
      parallelism: reported('跨 pod 同步数据并行；支持弹性替换坏 TPU 切片', gemini25Infra),
      optimizer: missing('报告未给该变体优化器配方。', gemini25Data),
      openness: reported('报告含公开服务模型评测；未提供基础权重', gemini25Architecture),
    },
    metrics: [], sources: ['gemini25'],
  }
}

export const focusGlobalModels: ModelRecipe[] = [
  seedOss(true), seedOss(false),
  {
    id: 'seed-oss-36b-instruct', name: 'Seed-OSS-36B-Instruct', family: 'Seed-OSS', modality: 'text', year: 2025,
    stage: '发布指令权重 / 含后训练',
    summary: '开放对话检查点，模型卡演示思考预算标记和响应行为。',
    strengths: ['可独立比较三个发布权重', '显式思考预算与测试采样配置'],
    tradeoffs: ['思考长度和 512K 上下文使用不同口径', '未提供后训练样本数与优化器'],
    fields: {
      parameters: reported('36B', seedOssArchitecture),
      tokens: reported('12T，系列预训练口径；后训练曝光量未列。', seedOssIntro),
      data: missing('模型卡未为 Instruct 列后训练的抽样混料和样本量。', seedOssInstruct),
      tokenizer: reported('词表约 155K；报告另列思考控制标记。', evidence('seedoss-instruct-card', 'Model Summary / Thinking Budget')),
      architecture: reported('64 层因果语言模型；d_model=5120；RMSNorm、SwiGLU。', seedOssArchitecture),
      attention: reported('GQA 80Q / 8K / 8V；头维 128，RoPE。', seedOssArchitecture),
      context: reported('系列卡称原生训练至 512K token。', seedOssIntro),
      stages: reported('Instruct 是独立发布的指令版；带推理预算控制。', seedOssInstruct),
      objective: missing('模型卡描述交付行为，未发布具体后训练目标公式。', seedOssInstruct),
      optimizer: missing('未列后训练优化器、学习率与批量。', seedOssInstruct),
      openness: reported('Apache-2.0 模型权重。', evidence('seedoss-instruct-card', 'Introduction')),
    },
    metrics: [{
      name: 'MMLU', value: 87.4, unit: '%', stage: '发布 Instruct 权重',
      protocol: '官方 Instruct 卡知识评估，temperature=1.1，top_p=0.95',
      evidence: seedOssInstruct, higherIsBetter: true,
    }], sources: ['seedoss-card', 'seedoss-instruct-card'],
  },
  {
    id: 'seed15-thinking', name: 'Seed1.5-Thinking', family: 'Seed', modality: 'text', year: 2025,
    stage: '发布后训练模型 / 推理',
    summary: '从 MoE 基座进入长推理监督微调与大规模强化学习，报告重心在后训练和 rollout 系统。',
    strengths: ['可验证任务与开放式任务分别构造奖励', '公开动态 rollout、精度与训练系统边界'],
    tradeoffs: ['200B / 20B 是结构口径', '基础预训练 token 与训练预算未随推理报告公开'],
    fields: {
      parameters: reported('200B', seedThinking), activeParameters: reported('20B / token', seedThinking),
      architecture: reported('稀疏 MoE', seedThinking),
      tokens: missing('报告没有公开基础模型训练 token。', seedThinking),
      data: reported('后训练混合可验证题和开放式任务；SFT 为 40 万实例。', evidence('seed15thinking', '§4.1', 6)),
      objective: reported('SFT 后以 PPO 变体做强化学习；正样本另加 NLL。', evidence('seed15thinking', '§4.1–4.2', 6)),
      stages: reported('冷启动与拒绝采样、SFT、价值网络预热、RL。', evidence('seed15thinking', '§4.1–4.2', 6)),
      precision: reported('在线环境交互使用 FP8 策略权重；指 rollout 阶段。', evidence('seed15thinking', '§5.2', 8)),
      parallelism: reported('后训练系统组合 TP、EP、SP，使用分层重算和卸载。', evidence('seed15thinking', '§5.2–5.3', 8)),
      optimizer: missing('未给基座预训练优化器和调度。', seedThinking),
      hardware: missing('§5 给算法与后训练框架，未给基座训练硬件清单。', evidence('seed15thinking', '§5 Training Infrastructure', 8)),
    },
    metrics: [], sources: ['seed15thinking'],
  },
  {
    id: 'seed15-vl', name: 'Seed1.5-VL', family: 'Seed', modality: 'multimodal', year: 2025,
    stage: '发布视觉语言模型 / 含后训练',
    summary: '从内部文本基座继续训练，具备可分辨的视觉预训、桥接、联合训练及推理后训练阶段。',
    strengths: ['原生分辨率输入和动态视频 token 分配', '公开完整 VLM 阶段优化与并行策略'],
    tradeoffs: ['需要权衡视频时间采样与空间细节', '1.3M GPU 小时需按报告 H800 归一化口径比较'],
    fields: {
      parameters: missing('已给 532M 视觉编码器；全模型含多专家的总量未报。', seedVlVision),
      activeParameters: reported('约 20B（LLM 骨干），另有 532M Seed-ViT', seedVlRecipe),
      tokens: reported('阶段 0 / 1 / 2 分别为 16B / 3T / 240B；内部文本基座另计。', seedVlRecipe),
      data: reported('图文交错、OCR、定位，后期增加视频、编程与 3D。', seedVlRecipe),
      tokenizer: reported('视觉 14×14 patch，经 2×2 池化进入 MLP。', seedVlVision),
      objective: reported('VLM 阶段 1 监控分能力 token 负对数似然；SFT 与混合奖励 RL 单独开展。', evidence('seed15vl', '§3.3 Scaling Laws / 平均 NLL', 14)),
      architecture: reported('Seed-ViT + 两层 MLP + decoder-only MoE LLM', seedVlArchitecture),
      attention: reported('ViT 使用二维 RoPE 与同图隔离；LLM 具体位置编码未在该节列出。', evidence('seed15vl', '§2.1.1', 6)),
      context: reported('32,768 → 131,072 token（VLM 阶段 2 拉长）', seedVlRecipe),
      stages: reported('独立 ViT 预训、冻结双端桥接、全参阶段 1/2、SFT、RL', seedVlRecipe),
      batch: reported('全局 token 批量 8.4M / 71M / 71M', seedVlRecipe),
      optimizer: reported('AdamW β=(0.9, 0.95)，衰减 0.1，偏置与归一化豁免', seedVlRecipe),
      learningRate: reported('峰值 2.52e-4 / 5.22e-5 / 5.22e-6；warmup 100 / 500 / 0 步', seedVlRecipe),
      parallelism: reported('视觉 ZeRO DP；LLM 专家并行、交错流水、ZeRO-1 DP、上下文并行', seedVlSystems),
      gpuHours: reported('VLM 预训练约 130 万 H800 归一化 GPU 小时', seedVlSystems),
      hardware: missing('报告成本归一至 H800；未给实际芯片型号与数量清单。', seedVlSystems),
    },
    metrics: [], sources: ['seed15vl'],
  },
  {
    id: 'bagel-7b-mot', name: 'BAGEL-7B-MoT', family: 'BAGEL', modality: 'multimodal', year: 2025,
    stage: '公开统一理解/生成权重 / 含 SFT',
    summary: '文本、视觉理解特征与连续图像潜变量进入同一 Transformer；生成和理解使用不同参数分支与损失。',
    strengths: ['训练阶段、采样比例和损失权重逐项披露', '发布训练参考实现和权重'],
    tradeoffs: ['复现实例训练指南用小骨干和样例数据', '每秩打包总长与单样本上下文分别计量'],
    fields: {
      parameters: reported('14B 总参数', evidence('bagel', '摘要与 §1', 1)),
      activeParameters: reported('7B 激活参数（作者宣称的模型规格）', evidence('bagel', '摘要与 §1', 1)),
      tokens: reported('对齐 4.9B、预训练 2.5T、继续训练 2.6T、SFT 72.7B', bagelRecipe),
      data: reported('文本、图文对、视觉问答、交错网页与视频；表 3 按训练阶段给出采样比。', bagelRecipe),
      curation: reported('网页先轻量主题过滤再 LLM 精筛；视频去边框、质量过滤与 CLIP 去重。', evidence('bagel', '§3.3.2–3.3.3', 8)),
      tokenizer: reported('文本分词、SigLIP2 ViT 特征、FLUX VAE 连续潜变量三条路径。', bagelArchitecture),
      objective: reported('文本预测 CE；连续图像潜变量流匹配 MSE；PT/CT/SFT 权重 0.25:1。', bagelRecipe),
      architecture: reported('以 Qwen2.5-7B 为骨干的模态定向 MoT；理解和生成两专家。', bagelArchitecture),
      attention: reported('共享注意力计算，样本间隔离；噪声图像块内可双向。', evidence('bagel', '§2.3–2.4', 5)),
      context: reported('单样本最大窗口 16K → 40K；与每秩打包的 32–45K 区间分别计量。', bagelRecipe),
      optimizer: reported('AdamW β=(0.9,0.95)，ε=1e-15，权衰减 0，剪裁 1.0。', bagelRecipe),
      learningRate: reported('对齐 1e-3 余弦；后续恒定 1e-4 / 1e-4 / 2.5e-5。', bagelRecipe),
      steps: reported('5K / 200K / 100K / 15K 步', bagelRecipe),
      openness: reported('公开工程指南、少量示例数据与权重', evidence('bagel-code', 'Data prepration / Training')),
    },
    metrics: [], sources: ['bagel', 'bagel-code', 'bagel-model-code'],
  },
  {
    id: 'seed2-pro-2026-02', name: 'Seed2.0 Pro（首发模型卡）', family: 'Seed', modality: 'multimodal', year: 2026,
    stage: '发布模型 / 模型卡评测',
    summary: '按官方首发卡记录 Pro 的产品定位、任务评估和计价口径；不把业务指标填入预训练字段。',
    strengths: ['与 Lite/Mini 按同卡测试协议并列', '覆盖文档、视频、编程与工具工作流'],
    tradeoffs: ['原始训练配方公开范围有限', '首发卡独立于随后更新的在线模型'],
    fields: {
      parameters: missing('只列三个规模档位，未给 Pro 参数总量。', evidence('seed2', '§1 Introduction', 1)),
      activeParameters: missing('卡未给激活参数或专家细节。', evidence('seed2', '§1 Introduction', 1)),
      tokens: missing('模型卡未列预训练 token 总数。', evidence('seed2', '§1–§2 发布定位与评测', 1)),
      data: missing('测试任务不等同预训练数据配方。', evidence('seed2', '§3 Evaluation', 4)),
      architecture: missing('未列层数、注意力与路由结构。', evidence('seed2', '§1 Introduction', 1)),
      context: missing('有长文档/长视频评测，未给训练长度日程。', evidence('seed2', '§1 Introduction', 1)),
      optimizer: missing('未给优化器、学习率与批量。', evidence('seed2', '§1 Introduction', 1)),
      hardware: missing('未给训练硬件与节点拓扑。', evidence('seed2', '§1 Introduction', 1)),
      gpuHours: missing('未给训练设备时。', evidence('seed2', '§1 Introduction', 1)),
      stages: reported('发布系列 Pro/Lite/Mini，报告为端点评测；没有分阶段训练表。', evidence('seed2', '§1 Introduction', 1)),
      openness: reported('公开产品模型卡与 API，卡未给基础权重。', evidence('seed2', '§1–§2', 2)),
    },
    metrics: [], sources: ['seed2'],
  },
  {
    id: 'gpt3-13b', name: 'GPT-3 13B', family: 'GPT', modality: 'text', year: 2020,
    stage: '基础模型 / 预训练',
    summary: 'GPT-3 八个预训练规模中的 13B，用于在同 token 数下观测模型规模影响。',
    strengths: ['与 175B 共用 300B token 预算和语料规则', '公开优化器、暖启动与压实方式'],
    tradeoffs: ['同 token 预算并非同总计算预算', 'V100 集群没有给该检查点的单独运行成本'],
    fields: {
      parameters: reported('13.0B 可训练参数', gpt3Architecture),
      tokens: reported('300B token', gpt3Architecture),
      data: reported('过滤 Common Crawl、WebText2、Books1/2、Wikipedia；见表 2.2。', gpt3Mixture),
      curation: reported('质量评分、文档模糊去重、基准近似匹配去污染。', evidence('gpt3', '附录 A–C', 43)),
      tokenizer: reported('沿用 GPT-2 可逆分词。', gpt3Architecture),
      architecture: reported('40 层、40 头、头维 128；预归一化。', gpt3Architecture),
      attention: reported('全局密集与局部带状稀疏层交替。', gpt3Architecture),
      objective: reported('因果语言模型；跨文档用结束符分隔，未额外屏蔽。', gpt3Schedule),
      context: reported('2,048 token', gpt3Architecture),
      batch: reported('目标全局批量 2M token，起始为 32K，线性增加。', gpt3Architecture),
      optimizer: reported('Adam β=(0.9, 0.95)，ε=1e-8，全局剪裁 1.0，权衰减 0.1', gpt3Schedule),
      learningRate: reported('1.0e-4；前 375M token 线性暖启动；260B 时降至 10%。', gpt3Schedule),
      parallelism: reported('报告的大模型在矩阵乘法的宽度与网络深度上切分。', gpt3Mixture),
      hardware: reported('Microsoft 高带宽集群上的 NVIDIA V100。', gpt3Mixture),
    },
    metrics: [], sources: ['gpt3'],
  },
  {
    id: 'instructgpt-1p3b-ppo-ptx', name: 'InstructGPT 1.3B PPO-ptx', family: 'GPT', modality: 'text', year: 2022,
    stage: '研究后训练检查点 / PPO-ptx',
    summary: '由 1.3B GPT-3 初始化，用人工示范、偏好比较与混入预训练梯度的 PPO 训练。',
    strengths: ['同项目中比较 GPT、SFT、PPO 和 PPO-ptx', '公开三类训练数据用途与数量'],
    tradeoffs: ['用户提示分布和人工偏好切片影响排序', 'SFT 样本与预训练 token 总量分别核算'],
    fields: {
      parameters: reported('1.3B', evidence('instructgpt', '§1 Introduction 与 Fig. 1', 2)),
      tokens: reported('基础 GPT-3 预训练 300B；后训练提示数另列。', gpt3Architecture),
      data: reported('约 13K 示范提示、33K RM 提示、31K PPO 提示，分不同用途。', evidence('instructgpt', '§3.2 Dataset', 7)),
      objective: reported('人类排序奖励 + 每 token KL；PPO-ptx 追加预训练梯度。', instructRecipe),
      architecture: reported('采用 GPT-3 的模型架构。', evidence('instructgpt', '§1 / Fig. 2，三个 GPT-3 架构规模', 3)),
      tokenizer: reported('基座 GPT-3 延用 GPT-2 可逆分词。', gpt3Architecture),
      context: reported('基座 GPT-3 的预训练窗口 2,048 token。', gpt3Architecture),
      stages: reported('SFT → 偏好 RM → PPO-ptx。', evidence('instructgpt', '§3.1 High-level methodology', 6)),
      steps: reported('SFT 训练 16 轮；不是 PPO 的更新步数。', evidence('instructgpt', '§3.5 Models / SFT', 8)),
      learningRate: reported('SFT 采用余弦学习率衰减。', evidence('instructgpt', '§3.5 Models / SFT', 8)),
      gpuHours: missing('方法段未给该规模的整次预训练与后训练加总 GPU 时。', instructRecipe),
    },
    metrics: [], sources: ['instructgpt', 'gpt3'],
  },
  {
    id: 'gpt4-2023', name: 'GPT-4（2023 技术报告）', family: 'GPT', modality: 'multimodal', year: 2023,
    stage: '发布模型 / 预训练与 RLHF 报告',
    summary: '图像/文本输入和文本输出的大模型；用小规模训练预测终点损失与部分能力。',
    strengths: ['终点外推实验说明可预测扩展工作流', '区分底座能力、RLHF 和安全措施'],
    tradeoffs: ['架构、训练计算与硬件无复现数字', '单一模型能力不能由考试正确率反推参数量'],
    fields: {
      parameters: missing('§2 明确不披露模型规模。', gpt4Boundary),
      activeParameters: missing('§2 不披露细部架构，无激活参数统计。', gpt4Boundary),
      tokens: missing('§2 不给训练数据集配方及 token 量。', gpt4Boundary),
      data: reported('公开可用数据及第三方授权数据；比例未披露。', gpt4Boundary),
      objective: reported('下一 token 预测预训练；随后 RLHF。', gpt4Boundary),
      architecture: reported('Transformer 式；图像与文本输入、文本输出。', evidence('gpt4', '摘要与 §1 Introduction', 1)),
      tokenizer: missing('报告不列训练分词与视觉编码细节。', gpt4Boundary),
      context: missing('报告不列训练长度日程。', gpt4Boundary),
      optimizer: missing('报告不列优化器、学习率与批量。', gpt4Boundary),
      hardware: missing('§2 明确不披露训练硬件。', gpt4Boundary),
      flops: missing('小规模试验仅以相对研发计算给出；未给 GPT-4 绝对训练计算。', evidence('gpt4', '§3.1', 3)),
      stages: reported('训练底座、RLHF 后训练、安全评测和缓解', gpt4Boundary),
    },
    metrics: [], sources: ['gpt4'],
  },
  {
    id: 'gpt4o-2024', name: 'GPT-4o（首发系统卡）', family: 'GPT', modality: 'multimodal', year: 2024,
    stage: '发布原生多模态模型 / 系统卡',
    summary: '同一网络端到端处理模态输入输出；系统卡重心包括语音安全与风险评估。',
    strengths: ['公开输入输出模态边界', '区分预训练资料类别和部署干预'],
    tradeoffs: ['系统卡未给每模态 token 总量、混料比例或损失归一化', '音频响应时延属于服务表现'],
    fields: {
      parameters: missing('系统卡 §1–2 未报告参数。', gpt4oData),
      activeParameters: missing('系统卡未列按 token 激活的模块与参数量。', gpt4oData),
      tokens: missing('未给各模态 token 或累计训练量。', gpt4oData),
      data: reported('文本和语音能力预训练资料截止至 2023 年 10 月；来源含公开和授权资料等。', gpt4oData),
      architecture: reported('单一自回归 omni 神经网络，端到端训练；支持文本、音频、图像、视频输入。', gpt4oData),
      objective: missing('公布自回归形式；未给逐模态损失公式和权重。', gpt4oData),
      tokenizer: reported('o200k 文本分词器；音视频编码未在系统卡公开。', gptOssTraining),
      optimizer: missing('未给优化器、学习率与批量。', gpt4oData),
      context: missing('未给训练长度或各长度采样率。', gpt4oData),
      hardware: missing('系统卡未给训练设备与并行拓扑。', gpt4oData),
      stages: reported('端到端预训练，预训练筛选与后训练、上线保护分别叙述。', evidence('gpt4o', '§2–3', 2)),
    },
    metrics: [], sources: ['gpt4o', 'gptoss'],
  },
  {
    id: 'gpt5-thinking-2025', name: 'gpt-5-thinking（首发系统卡）', family: 'GPT', modality: 'multimodal', year: 2025,
    stage: 'GPT-5 系统中的推理模型 / 含后训练',
    summary: '按官方卡只记录 thinking 组件。GPT-5 整体还包含 main、mini 和实时路由器。',
    strengths: ['系统层路由与推理模型参数层概念分开', '明确 Pro 设定使用并行测试时计算'],
    tradeoffs: ['系统卡没有底座预训练规格', '不同路由设置下的推理预算不可直接当训练成本比较'],
    fields: {
      parameters: missing('§1 仅列组件及系统职责，没有参数量。', gpt5System),
      activeParameters: missing('系统路由训练不提供 token 级激活参数。', gpt5System),
      architecture: missing('§1 描述产品系统；组件底座模块结构未列出。', gpt5System),
      tokens: missing('§2 资料类型披露中没有 token 总量。', gpt5Data),
      data: reported('预训练资料含公开、第三方合作授权及用户或训练流程提供的数据类别。', gpt5Data),
      context: missing('训练上下文长度与调度未给。', gpt5System),
      objective: reported('系统卡披露用强化学习训练推理行为；底座预训练损失未给。', gpt5Data),
      optimizer: missing('未给优化器、学习率与批量。', gpt5System),
      hardware: missing('系统卡没有该组件的预训练硬件与拓扑。', gpt5System),
      stages: reported('组件置于上线后的实时路由体系；thinking-pro 使用并行测试时计算。', gpt5System),
    },
    metrics: [], sources: ['gpt5'],
  },
  gptOss(true), gptOss(false),
  {
    id: 'palm-540b', name: 'PaLM 540B', family: 'PaLM', modality: 'text', year: 2022,
    stage: '基础模型 / 预训练',
    summary: '使用双 TPUv4 pod 训练的稠密文本模型，报告给出通信、恢复、吞吐与优化的完整证据。',
    strengths: ['公开 data/model mesh 和 DCN 梯度交换', '报告 MFU、HFU 与 checkpoint 回放'],
    tradeoffs: ['跨 pod 梯度传输为 bursty 尾部负担', '稠密模型解码时参数与带宽负担大'],
    fields: {
      parameters: reported('540.35B', palmArchitecture),
      tokens: reported('780B token，三个模型均训练 1 epoch。', evidence('palm', '§3 Training Dataset', 6)),
      data: reported('社交对话、网页、书籍、代码、多语 Wikipedia、新闻；表 2 逐项。', palmData),
      curation: reported('网页按质量分重采样；代码按可用许可证和扩展名过滤。', evidence('palm', '§3 Training Dataset', 6)),
      tokenizer: reported('256k SentencePiece，空白保留、UTF-8 字节回退、数字拆分。', palmArchitecture),
      objective: reported('下一 token 平均 NLL，另加 1e-4·log²Z。', palmOptimizer),
      architecture: reported('decoder-only；118 层、48 个 Q 头、宽 18,432，SwiGLU。', palmArchitecture),
      attention: reported('Multi-query Attention、RoPE；注意力和 MLP 并行残差。', evidence('palm', '§2 Model Architecture', 5)),
      context: reported('2,048 token', palmOptimizer),
      batch: reported('512 → 1024 → 2048 条序列，分别在 50K、115K 步放大。', palmOptimizer),
      optimizer: reported('Adafactor 不做矩阵分解；β₁=0.9，β₂=1−step⁻⁰·⁸，全局梯度范数剪裁 1.0。', palmOptimizer),
      learningRate: reported('前 10K 步 0.01，其后按 1/√step；动态权衰减 lr²。', palmOptimizer),
      parallelism: reported('pod 内 12 路模型切分 × 256 路全分片 DP；pod 间 2 路同步 DP。', palmData),
      hardware: reported('6,144 TPUv4 芯片，分布在 2×3,072 芯片 pod。', palmSystem),
      cost: reported('训练平均 238.3K token/s；含注意力 MFU 46.2%，包含重算的 HFU 57.8%。', evidence('palm', '§4.2 表 3', 9)),
    },
    metrics: [{
      name: 'MFU', value: 46.2, unit: '%', stage: '预训练',
      protocol: '表 3，含注意力模型 FLOPs，2048 序列批，重算另计',
      evidence: evidence('palm', '§4.2 Training Efficiency / 表 3', 9), higherIsBetter: true,
    }], sources: ['palm', 'pathways', 'gspmd'],
  },
  {
    id: 'palm2-large', name: 'PaLM 2-L', family: 'PaLM', modality: 'text', year: 2023,
    stage: '研究基础模型 / 技术报告 L 变体',
    summary: 'PaLM 2 技术报告里的 Large 模型，方法包含等计算预算配比、多语言与混合目标。',
    strengths: ['研究对照逐步改变模型大小与数据量', '更丰富的非英语与平行文本'],
    tradeoffs: ['等 FLOP 小跑不提供 L 的实际预算', '缺 L 的具体训练 token 与优化器'],
    fields: {
      parameters: missing('报告区分 S/M/L；未给 L 的总参数。', palm2Corpus),
      tokens: missing('报告称语料显著大于 PaLM；L 的训练 token 未量化。', palm2Corpus),
      data: reported('网页、书、代码、数学、对话；覆盖数百语言的英语与其他语种平行对。', palm2Corpus),
      curation: reported('去重、敏感个人信息过滤及质量过滤。', palm2Corpus),
      objective: reported('受 UL2 启发的预训练目标混合；未公布权重。', evidence('palm2', '§1 Introduction / Architectural and objective improvements', 3)),
      architecture: reported('基于 Transformer；L 的层宽、头数与其他内部配置未列。', evidence('palm2', '§1 Introduction', 3)),
      context: reported('相较 PaLM 明显延长；§3 没有给长度。', palm2Corpus),
      optimizer: missing('同算力研究不提供 L 的具体优化器状态或超参。', evidence('palm2', '§2.1 Scaling law study / IsoFLOP', 7)),
      flops: missing('小模型 1e19–1e22 FLOPs 属于探索试验，L 的完整预算未披露。', evidence('palm2', '§2.1 Scaling law study / IsoFLOP', 7)),
      stages: reported('预训练之后对 L 的最后五个检查点平均结果。', palm2Corpus),
    },
    metrics: [], sources: ['palm2'],
  },
  {
    id: 'gemini10-ultra', name: 'Gemini 1.0 Ultra', family: 'Gemini', modality: 'multimodal', year: 2023,
    stage: '原生多模态家族 / 最大规模发布变体',
    summary: 'Ultra 按原始技术报告记录跨 SuperPod 同步训练和内存检查点恢复。',
    strengths: ['大规模同步 TPU 训练与可重放恢复', '分开报告模态、分辨率与上下文'],
    tradeoffs: ['不公开精确参数、token 量或设备总数', '97% goodput 是有效步时间占比'],
    fields: {
      parameters: missing('Ultra 在 §2 给规模定位；无确切参数总量。', evidence('gemini1', '§2 Model Architecture / Ultra', 4)),
      tokens: missing('无 Ultra 独立的训练 token 总量与采样率。', gemini1Data),
      data: reported('家族多语资料含网页、书、代码与图、音频、视频。', gemini1Infra),
      curation: reported('启发式及模型质量筛选、评测去污染；混配用小模型消融。', gemini1Data),
      tokenizer: reported('家族使用全语料大样本训练的 SentencePiece。', gemini1Infra),
      architecture: reported('原生图、视频、音频和文字交错；可变输入分辨率。', gemini1Architecture),
      attention: reported('家族 Transformer 使用 MQA 等针对 TPU 推理优化的设计。', gemini1Architecture),
      context: reported('训练序列 32,768 token；Ultra 使用全窗口检索评估。', evidence('gemini1', '§5.1.5 Long Context', 10)),
      hardware: reported('跨数据中心 TPUv4 SuperPods，每个完整 SuperPod 4,096 芯片。', gemini1Infra),
      parallelism: reported('SuperPod 内模型并行，跨 SuperPod 数据并行；单控制器。', gemini1Infra),
      optimizer: missing('无 Ultra 的优化器、学习率或 batch 表。', gemini1Data),
    },
    metrics: [{
      name: '合成全窗口检索准确率', value: 98, unit: '%', stage: 'Ultra 报告评估',
      protocol: '给定 key 后在所训练全窗口中合成检索正确 value',
      evidence: evidence('gemini1', '§5.1.5 Long Context', 10), higherIsBetter: true,
    }], sources: ['gemini1'],
  },
  {
    id: 'gemini10-nano2', name: 'Gemini 1.0 Nano-2', family: 'Gemini', modality: 'multimodal', year: 2023,
    stage: '蒸馏端侧模型 / 发布',
    summary: 'Gemini 1.0 家族中面向设备较高内存档的 3.25B 端侧模型。',
    strengths: ['参数、教师蒸馏和部署量化口径明确', '独立报告文本、代码、音频等评估'],
    tradeoffs: ['模型家族 token 上下文声明不等于端侧可服务的全部输入预算', '蒸馏教师身份和算力未逐个公布'],
    fields: {
      parameters: reported('3.25B', evidence('gemini1', '§2 Nano', 4)),
      architecture: reported('Gemini Transformer 家族的 Nano 系列，面向较高内存端侧设备。', evidence('gemini1', '§2 Nano', 4)),
      objective: reported('从更大的 Gemini 模型蒸馏。', evidence('gemini1', '§2 Nano', 4)),
      precision: reported('4-bit 是部署量化规格。', evidence('gemini1', '§2 Nano', 4)),
      tokenizer: reported('Gemini 1.0 家族使用 SentencePiece。', evidence('gemini1', '§4 Training Dataset', 5)),
      data: reported('家族联合语料含网页、书籍、代码、图像、音频、视频；未公布 Nano-2 子配方。', evidence('gemini1', '§4 Training Dataset', 5)),
      context: reported('家族训练 32,768 token；Nano-2 端侧窗口未在 §2 单独陈列。', evidence('gemini1', '§5.1.5 Long Context', 10)),
      tokens: missing('无 Nano-2 的训练 token 总量。', gemini1Data),
      hardware: missing('家族使用 TPUv4/TPUv5e，未为 Nano-2 单列规格。', evidence('gemini1', '§3 Training Infrastructure', 4)),
      stages: reported('从大型教师蒸馏；部署 4 bit。', evidence('gemini1', '§2 Nano', 4)),
      attention: reported('家族采用 MQA 等为 TPU 推理优化的设计。', gemini1Architecture),
    },
    metrics: [], sources: ['gemini1'],
  },
  {
    id: 'gemini15-pro', name: 'Gemini 1.5 Pro', family: 'Gemini', modality: 'multimodal', year: 2024,
    stage: '发布模型 / 指令与偏好后训练',
    summary: 'MoE 多模态 Transformer，原文对训练数据、生产模型与千万 token 分模态压力测试逐层标明。',
    strengths: ['长文档、代码、视频和音频用检索与 NLL 等多指标检查', '明确评测通常使用 instruction-tuned 检查点'],
    tradeoffs: ['10M 为部分实验序列长度', '专家配置和各长度训练预算未披露'],
    fields: {
      parameters: missing('§3.1 未给总模型大小。', evidence('gemini15', '§3.1', 5)),
      activeParameters: missing('未给 expert 数、top-k 与激活参数。', evidence('gemini15', '§3.1', 5)),
      tokens: missing('未给预训练 token 总数。', gemini15Infra),
      data: reported('网页、代码与跨语言材料，含图像、音频和视频。', gemini15Infra),
      architecture: reported('稀疏 MoE Transformer；支持交错多模态输入。', evidence('gemini15', '§3.1 Gemini 1.5 Pro', 5)),
      context: missing('训练分阶段长度与 token 比例未披露。', gemini15Infra),
      extendedContext: reported('报告描述 2M+ 服务；Pro 在专门评测中扩至 10M 文本 token。', evidence('gemini15', '§3.1–3.3', 6)),
      stages: reported('多模态预训练、指令—响应微调、偏好调整。', gemini15Infra),
      hardware: reported('多个 4,096 芯片 TPUv4 pod，跨数据中心。', gemini15Infra),
      optimizer: missing('报告未给 Pro 优化器、批量等细参。', gemini15Infra),
      objective: reported('后续指令微调与人类偏好调优；未给预训练逐模态损失。', gemini15Infra),
    },
    metrics: [], sources: ['gemini15'],
  },
  gemini25(false), gemini25(true),
  gemma2('2b'), gemma2('9b'), gemma2('27b'),
]
