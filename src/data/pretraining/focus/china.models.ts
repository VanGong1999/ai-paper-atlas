import type { EvidenceRef, Fact, ModelRecipe, RecipeField } from '../types'

const ref = (sourceId: string, locator: string, page?: number): EvidenceRef => ({ sourceId, locator, page })
const report = (value: string, evidence: EvidenceRef, note?: string): Fact => ({ value, evidence, note, kind: 'reported' })
const unknown = (value: string, evidence: EvidenceRef): Fact => ({ value, evidence, kind: 'unreported' })
const derived = (value: string, evidence: EvidenceRef, note: string): Fact => ({ value, evidence, note, kind: 'derived' })

function model(
  identification: Pick<ModelRecipe, 'id'|'name'|'family'|'modality'|'year'|'stage'>,
  summary: string, strengths: string[], tradeoffs: string[],
  fields: Partial<Record<RecipeField, Fact>>, metrics: ModelRecipe['metrics'] = [],
): ModelRecipe {
  const sourceIds = new Set([
    ...Object.values(fields).map(fact => fact.evidence?.sourceId).filter(id => id !== undefined),
    ...metrics.map(metric => metric.evidence.sourceId),
  ])
  return { ...identification, summary, strengths, tradeoffs, fields, metrics, sources: [...sourceIds] }
}

const g13Setup = ref('glm-130b-paper', '§2.3 Parallelism and Configurations', 5)
const g13Data = ref('glm-130b-paper', '§2.2 Pre-Training Setup', 4)
const g13Arch = ref('glm-130b-paper', '§2.1 Architecture', 4)
const g13Precision = ref('glm-130b-paper', '§3 Mixed-Precision', 5)
const g13Cluster = ref('glm-130b-paper', '§2.3 A100 资源', 4)
const g4Size = ref('chatglm-paper', '开放版 GLM-4-9B 与 1M 实验 variant', 4)
const g4Data = ref('chatglm-paper', '§2 Dataset and Architecture', 5)
const g4Align = ref('chatglm-paper', '§2 Context Extension and Alignment', 6)
const g45Table = ref('glm-45-paper', '表 1 两种 GLM-4.5 架构', 3)
const g45Data = ref('glm-45-paper', '§2.2、图 3', 4)
const g45Schedule = ref('glm-45-paper', '§2.3–2.4', 5)
const g45Release = ref('glm-45-release', 'Model Download / MIT license')
const g5Scale = ref('glm-5-paper', '§2–2.1 Training Tokens and Model Size', 4)
const g5Mla = ref('glm-5-paper', '§2.1; Table 1 MLA, Muon Split and MTP', 5)
const g5Mid = ref('glm-5-paper', '§2.2–2.3', 8)
const g5Layout = ref('glm-5-paper', '§2.4 Training Infrastructure', 9)
const g5Sft = ref('glm-5-paper', '§2.4.3–3', 10)
const g5Card = ref('glm-5-card', 'YAML license；GLM-5 weights')

const m01Arch = ref('minimax-01-paper', '§2 Text-01 architecture', 4)
const m01Schedule = ref('minimax-01-paper', '§4.2 Initial Pre-training', 24)
const m01Context = ref('minimax-01-paper', '图 14、表 6 长窗课程', 25)
const m01Token = ref('minimax-01-paper', '§4.1.2 Tokenization', 22)
const m01Inference = ref('minimax-01-inference', 'inference/minimax-text-01.py')
const m01Vision = ref('minimax-01-paper', '§6.2.1 模型组件与动态分辨率', 36)
const m01VisionStages = ref('minimax-01-paper', '§6.2.2–6.3 视觉塔与训练阶段', 37)
const m1Abstract = ref('minimax-m1-paper', '摘要与发布范围', 1)
const m1Continue = ref('minimax-m1-paper', '§2.1–2.2', 4)
const m1Output = ref('minimax-m1-paper', '§4.3 长生成预算课程', 12)
const m1Benchmark = ref('minimax-m1-paper', '表 2，M1-40K 与 M1-80K', 13)
const m2Arch = ref('minimax-m2-paper', '§2.1 M2 架构与基础预训练', 3)
const m2Mtp = ref('minimax-m2-paper', '§2.3 MTP 时序及权重', 5)
const m2Data = ref('minimax-m2-paper', '§3 Pre-Training Data', 6)
const m2Series = ref('minimax-m2-paper', '§1 M2 家族预训练与后训练边界', 2)
const m25Card = ref('minimax-m25-card', 'Model Overview, Training and Model Weights')
const m25Config = ref('minimax-m25-config', 'config.json，开放 checkpoint 配置')

const moonArch = ref('moonlight-muon', '§3.3 Moonlight 架构与预训练', 7)
const moonSchedule = ref('moonlight-muon', '§3.3 后续训练阶段', 8)
const moonOptimizer = ref('moonlight-muon', '§2.3–2.4 Weight Decay and RMS', 4)
const k2Arch = ref('kimi-k2-paper', '§2.3、表 2', 6)
const k2Opt = ref('kimi-k2-paper', '算法 1 与图 2', 4)
const k2Schedule = ref('kimi-k2-paper', '§2.5 Training Recipe', 9)
const k2H800 = ref('kimi-k2-paper', '§2.4.1–2.4.2', 7)
const k2Prec = ref('kimi-k2-paper', '§2.4.2–2.4.3', 8)
const k2Release = ref('kimi-k2-release', 'Base/Instruct release and license')
const k25Table = ref('kimi-k25-paper', '表 3、§4.2–4.3', 7)
const k25Arch = ref('kimi-k25-paper', '§4.1 Kimi K2 Backbone', 6)
const k25Joint = ref('kimi-k25-paper', '§4.3 Joint Training, §4.4 SFT & RL', 8)
const k3Arch = ref('kimi-k3-paper', '表 1、§3.3', 11)
const k3Context = ref('kimi-k3-paper', '§3.4 Long-Context Extension', 12)
const k3Qat = ref('kimi-k3-paper', '§4.1.4 MXFP4 quantization-aware post-training', 14)
const k3Data = ref('kimi-k3-paper', '§3.1 Pre-Training Data', 10)
const k3Release = ref('kimi-k3-card', 'YAML license metadata and Model Overview')

export const focusChinaModels: ModelRecipe[] = [
  model({ id:'focus-glm-130b', name:'GLM-130B Base', family:'GLM', modality:'text', year:2022, stage:'中英预训练' },
    '单 Transformer 的双向已知上下文与自回归空白生成，在 40GB A100 集群上验证 DeepNorm 与嵌入梯度缩放。',
    ['95% 自监督和 5% 多任务共享训练','提供并行、显存与故障观察'],
    ['MIP 训练任务不能当严格零样本','集群预留上限不等于卡时使用记录'],
    {
      parameters: report('约 130B 稠密参数', g13Setup),
      activeParameters: report('稠密模型，报告以约 130B 总参数计', g13Setup),
      tokens: report('400B token，约中英各 200B', g13Setup),
      data: report('英文 Pile；中文 Wudao 和额外网页，MIP 74 个任务数据集', g13Data),
      tokenizer: report('icetk 文本段约 130,000 项，并加入训练目标的专用标记', ref('glm-130b-paper','附录 B.1 Tokenization',24)),
      objective: report('95% 自回归空白填充，5% 多任务指令预训练', g13Data),
      architecture: report('70 层，宽 12,288，DeepNorm、GeGLU', g13Setup, 'DeepNorm 和 GeGLU 见 p.4 §2.1。'),
      attention: report('未被破坏的内容双向可见，缺口生成按因果顺序；RoPE', g13Arch, '双向和因果可见性的规则见 p.3 §2.1。'),
      context: report('物理 2,048；短目标 512，四条拼接', g13Setup),
      batch: report('全局 192→4,224 样本，首 2.5% 样本提批', g13Setup),
      optimizer: report('AdamW β=(0.9,0.95)，WD=0.1，grad clip=1.0', g13Setup),
      learningRate: report('首 0.5% 样本 1e-7→8e-5，之后余弦降 10 倍', g13Setup),
      precision: report('FP16 前反向与 FP32 主权重/优化器状态', g13Precision),
      parallelism: report('TP4、PP8、DP，PipeDream-Flush；HFU 43.3%，MFU 32.5%', g13Setup),
      hardware: report('96 台 DGX A100，每节点 8×40GB；60 天访问额度', g13Cluster),
      gpuHours: derived('最多约 110.6 万卡时的资源容量', g13Cluster, '96×8×60×24；上限，非实测繁忙时间。'),
      openness: report('权重、代码和部分日志开放', ref('glm-130b-paper','发布范围',3)),
    }, [{ name:'LAMBADA', value:80.2, unit:'%', stage:'GLM-130B Base', protocol:'zero-shot，报告采用双向上下文设置', evidence:ref('glm-130b-paper','图 2',3), higherIsBetter:true }]),
  model({ id:'focus-glm4-9b-chat-1m', name:'GLM-4-9B-Chat-1M', family:'GLM', modality:'text', year:2024, stage:'实验长上下文 Chat' },
    '在约 10T、多语 8K 基础训练上加入扩窗与长上下文对齐，形成实验 1M 聊天版。',
    ['区分基础 8K 与实验 1M','报告说明中英词表、网页去重及对齐'],
    ['1M 是指定发布形态','论文表 1 的 GLM-4-9B 综合分数不专属于 1M 实验版'],
    {
      parameters: report('9B 级语言模型', g4Size),
      tokens: report('约 10T token', g4Size, '9B 多语基础预训量；没有 1M 版本的独立 token 账本。'),
      data: report('多语网页、书籍、维基、代码、论文；优质教育源重加权', g4Data),
      curation: report('精确和模糊去重、网页去噪、分词', g4Data),
      tokenizer: report('代际报告描述的 byte BPE 及 150,000 项合并词表', g4Data),
      architecture: report('GLM-4 框架采用 RMSNorm、SwiGLU 和 GQA', g4Data),
      attention: report('GLM-4 架构使用 GQA，保留 QKV bias，报告描述二维 RoPE', g4Data),
      context: report('基础训练 8,192 token', g4Size),
      extendedContext: report('实验开放版支持 1M token', g4Size),
      stages: report('预训→位置扩展和长文本续训→长窗口对齐及聊天后训', g4Align),
      optimizer: unknown('没有 1M 检查点逐阶段优化器与学习率表', g4Align),
      openness: report('开放 GLM-4-9B 与实验 Chat-1M checkpoint', g4Size),
    }),
  model({ id:'focus-glm45-base', name:'GLM-4.5-Base', family:'GLM', modality:'text', year:2025, stage:'预训练 + 中训' },
    '保留 4.5 主型号的基础配方。FIM、仓库/合成推理后续阶段与专家后训分别建账。',
    ['图 3 给各个阶段量','Muon、路由和 MTP 调度同时公开'],
    ['参数计数含 MTP，以词嵌入和输出为例外','报告没有可核的总生产卡时'],
    {
      parameters: report('355B，含 MTP，排除词嵌入与输出层', g45Table),
      activeParameters: report('32B，表 1 计数口径', g45Table),
      tokens: report('约 23T；明细 15T+7T+500B+500B+100B', g45Data),
      data: report('网页、书籍、论文、代码，随后仓库、合成推理及长序列', g45Data),
      curation: report('质量分桶、SemDedup、语言特定代码模型与解析', g45Data),
      objective: report('主语言建模，全部源代码用 FIM，MTP 权重分阶段 0.3→0.1', g45Schedule, '代码 FIM 与数据处理见 §2.2。'),
      architecture: report('3 稠密 + 89 MoE 层，另 1 MTP；160 路由专家 top-8，加 1 共享', g45Table),
      attention: report('96 Q / 8 KV，头维 128，QK-Norm、partial RoPE', g45Table),
      context: report('4,096 token', g45Schedule),
      extendedContext: report('32,768→131,072，首个扩窗把 RoPE base 调到 1,000,000', g45Schedule),
      stages: report('通用预训→领域续训→repo、合成推理、长上下文中训', g45Data),
      batch: report('16M→64M token/步，头 500B 逐步增加', g45Schedule),
      optimizer: report('Muon：5 次 Newton–Schulz、动量 0.95、RMS 0.2，WD 0.1', g45Schedule),
      learningRate: report('warm-up 至 2.5e-4，再余弦到 2.5e-5', g45Schedule),
      openness: report('开放 Base 权重，官方发布给出 MIT 许可', g45Release),
    }),
  model({ id:'focus-glm45-air', name:'GLM-4.5-Air', family:'GLM', modality:'text', year:2025, stage:'轻量 MoE 助手' },
    '由表 1 单独定义的小型版本，仍保留 96 个 Q 头；与主版的 QK-Norm、层数、专家数不同。',
    ['12B 激活模型保留混合思考服务','同时可下载 Air-Base'],
    ['Air 独立实训 token 和集群账本未列','权重包 dtype 与训练计算 dtype 分开'],
    {
      parameters: report('106B；含 MTP，排除词嵌入与输出层', g45Table),
      activeParameters: report('12B', g45Table),
      architecture: report('1 稠密 + 45 MoE 层，另 1 MTP；128 路由专家 top-8，加 1 共享', g45Table),
      attention: report('96 查询头和 8 KV 头，头维 128；Air 无 QK-Norm', g45Table),
      objective: report('报告给两款均添加 MTP 层；发布形态支持思考和直接答复', ref('glm-45-paper','§2.1 MTP for both models',3)),
      stages: report('发布对齐版 Air 和独立 Air-Base；对齐版具有两个生成模式', g45Release),
      precision: report('发布提供 BF16 与 FP8 权重包', g45Release, '不推断 Air 的预训练精度。'),
      openness: report('官方发布开放权重，MIT 许可', g45Release),
      tokens: unknown('图 3 为 GLM-4.5 课程；未单列 Air 消耗', g45Data),
      hardware: unknown('不使用官方部署示例反推 Air 预训练 GPU', g45Release),
    }),
  model({ id:'focus-glm5', name:'GLM-5', family:'GLM', modality:'text', year:2026, stage:'基础/中训 + 助手后训' },
    '将 4.5 的 GQA 变更为 MLA+DSA，加入 Muon Split，后训练采用分步专家 RL 和交叉蒸馏。',
    ['预训、中训与 DSA 适配有分期证据','可按层定位内存和通信优化'],
    ['部署芯片支持范围不用于估算生产训练集群','QAT 作用于指定后训练阶段'],
    {
      parameters: report('744B', g5Scale),
      activeParameters: report('40B', g5Scale),
      tokens: report('28.5T token，基础预训练及中训', g5Scale),
      data: report('网页、代码、数学科学；另构建仓库与 issue–PR 长序列', g5Mid),
      curation: report('DCLM/Web Knowledge 筛选，代码模糊去重，长文本分块打分', g5Mid),
      objective: report('主语言建模、参数共享 MTP，并做 DSA 索引器适配', g5Mla),
      architecture: report('80 层和 256 专家，MTP 多步共享权重', g5Scale),
      attention: report('MLA 头维 256，DSA 按 token 选择', g5Mla),
      context: report('基础到中训从 4K 扩到 200K', ref('glm-5-paper','方法综述与阶段',3)),
      extendedContext: report('32K: 1T；128K: 500B；200K: 50B token', g5Mid),
      stages: report('预训→中训/DSA→多任务 SFT→推理、Agent、通用 RL 与蒸馏', g5Sft),
      optimizer: report('Muon Split 逐头正交化 Q/K/V 上投影', g5Mla),
      parallelism: report('交错 PP、DP 梯度分片、流水线 double buffer 与长序列 CP', g5Layout),
      precision: report('SFT 引入 INT4 QAT', g5Sft, '不代表全量基础预训练 dtype。'),
      openness: report('官方 MIT 权重', g5Card),
    }),
  model({ id:'focus-minimax-text01', name:'MiniMax-Text-01', family:'MiniMax', modality:'text', year:2025, stage:'语言模型及对齐' },
    '用七层 Lightning 加一层 softmax 组成混合主干，公开从初始训练到百万 token 扩窗的运行细节。',
    ['持续预算、训练批量及 RoPE 扩窗有表可查','动态 H800 训练规模有范围'],
    ['4M 外推来自 vanilla NIAH','总处理量按阶段保留'],
    {
      parameters: report('456B', m01Arch),
      activeParameters: report('45.9B', m01Arch),
      tokens: report('初训 LR 阶段 7.2T、3.2T、1T；另列长训分期 300B/32B/26B token', m01Schedule, '长训量详见 p.25 表 6。'),
      data: report('用短、中、长不同跨度数据和长问答扩展上下文', m01Context),
      tokenizer: report('200K 词表，byte BPE 与 pre-tokenizer，多语上采样', m01Token),
      objective: report('语言预训、长窗口续训，随后 SFT 与离线/在线 RL', m01Context),
      architecture: report('80 层，6,144 宽，32 专家 top-2，FFN 宽 9,216', m01Arch),
      attention: report('7 Lightning : 1 softmax，softmax 部分 RoPE 与 GQA', m01Arch),
      context: report('初始 8,192 token', m01Schedule),
      extendedContext: report('预训扩至 1M；4M 为 NIAH 外推', m01Context),
      batch: report('16M/32M/64M/128M token，全局批渐进加倍', m01Schedule),
      optimizer: report('AdamW β=(0.9,0.95)，WD=0.1', m01Schedule),
      learningRate: report('500 步热身至 2e-4，后段 1.3e-4，快衰减到 3e-5', m01Schedule),
      parallelism: report('EP/ETP/EDP；Varlen Ring 和 LASP+', ref('minimax-01-paper','§3.1–3.2，长序列与专家并行',16)),
      hardware: report('训练动态集群约 1,500–2,500 张 H800', ref('minimax-01-paper','§3 Runtime optimization',14)),
      openness: report('开放 MiniMax-Text-01 推理示例', m01Inference),
    }),
  model({ id:'focus-minimax-vl01', name:'MiniMax-VL-01', family:'MiniMax', modality:'multimodal', year:2025, stage:'视觉塔 + 模态续训' },
    '独立训练的视觉塔及两层 MLP 衔接 Text-01，随后做全参数视觉指令训练与偏好对齐。',
    ['分开报告图文样本对、视觉 token 和模态对齐','高分辨率 tiles 与缩略图互补'],
    ['Text-01 的参数量只对应文本主干','分别计数图文 pair 和多模态 token'],
    {
      parameters: report('303M 参数视觉塔；另有两层 MLP 和 Text-01 主干', m01Vision),
      tokens: report('512B 视觉语言续训 token，视觉塔 pairs 另计', ref('minimax-01-paper','摘要：VL-01 vision-language tokens',1)),
      data: report('图像描述、视觉指令、真实场景及多轮标注，混合 Text-01 后训练数据', m01VisionStages),
      tokenizer: report('336×336 tiles 与整图缩略图单独编码，连接特征', m01Vision),
      objective: report('视觉塔先对比+caption CE；对齐用 caption，再视觉指令/偏好', m01VisionStages),
      architecture: report('ViT-L/14、二层 MLP projector、MiniMax-Text-01', m01Vision),
      attention: report('视觉塔多头残差 attention；语言端复用 Text-01', m01Vision),
      stages: report('视觉塔 224→336 像素；视觉对齐→视觉指令→用户体验→偏好', m01VisionStages),
      context: unknown('§6.3 未给每个视觉训练阶段的 token 级最大窗口', m01VisionStages),
      batch: unknown('§6.3 未提供每阶段生产全局 batch', m01VisionStages),
      openness: report('官方报告发布视觉语言模型', ref('minimax-01-paper','简介、发布链接',3)),
    }),
  model({ id:'focus-minimax-m1-40k', name:'MiniMax-M1-40K', family:'MiniMax', modality:'text', year:2025, stage:'中间 RL checkpoint' },
    'M1 混合注意力路线的 40K 生成预算模型，来源为 Text-01 续训和带反思示范的冷启动。',
    ['保留训练中间检查点','明确 40K 属于生成预算'],
    ['全量 80K 运行资源不能归给 40K','续训 token 与 RL 生成量分开'],
    {
      parameters: report('456B，M1 架构继承自 Text-01', m1Abstract),
      activeParameters: report('45.9B 激活参数（M1）', m1Abstract),
      tokens: report('在 Text-01 基础上继续预训练 7.5T token', m1Continue),
      data: report('自然 QA 与网页/PDF；STEM、代码、书籍和推理占续训约 70%', m1Continue),
      curation: report('解析与规则清理升级，QA 语义去重', m1Continue),
      objective: report('续训→长 CoT SFT→CISPO 强化学习', ref('minimax-m1-paper','§2–3 训练流程',4)),
      architecture: report('来自 Text-01 的混合注意力 MoE', m1Abstract),
      attention: report('Lightning 与常规注意力交替', m1Abstract),
      context: report('续训长窗由 32K 扩至 1M token', m1Continue),
      stages: report('40K 最大生成预算的中间分支，后续扩到 80K', m1Output),
      learningRate: report('续训 2.5T @8e-5，后 5T 降至 8e-6', m1Continue),
      openness: report('官方发布 40K 和 80K checkpoint', m1Abstract),
    }, [{ name:'AIME 2024', value:83.3, unit:'%', stage:'M1-40K RL', protocol:'表 2，40K extended-thinking 预算', evidence:m1Benchmark, higherIsBetter:true }]),
  model({ id:'focus-minimax-m1-80k', name:'MiniMax-M1-80K', family:'MiniMax', modality:'text', year:2025, stage:'扩长思考 RL' },
    '从 40K 中间版分期伸展到 80K 生成预算，结合旧路线的百万 token 输入窗口。',
    ['独立记录训练和生成预算','定位输出头数值精度不一致'],
    ['RL 三周租金不含预训','80K 输出不表示每题都用足'],
    {
      parameters: report('456B', m1Abstract),
      activeParameters: report('45.9B', m1Abstract),
      tokens: report('7.5T token 续训；独立 RL token 数未给', m1Continue),
      data: report('继续使用 40K 版辅助过滤长 RL 任务，并分难度调整数据', m1Output),
      objective: report('CISPO 裁剪重要性权重，保留 token 梯度贡献', ref('minimax-m1-paper','§3.1 式 4–5',6)),
      architecture: report('继承 MiniMax-Text-01 的混合注意力 MoE', m1Abstract),
      attention: report('Lightning 和 softmax 混合', m1Abstract),
      context: report('M1 续训依次扩窗至 1M token', m1Continue),
      extendedContext: report('发布最大输入 1M，最大输出 80K token', ref('minimax-m1-paper','表 1',3)),
      stages: report('输出预算 40K→48K→56K→64K→72K→80K', m1Output),
      precision: report('M1 RL 提高至 FP32 的是 LM output head', ref('minimax-m1-paper','§3.2 Precision Mismatch',7)),
      hardware: report('完整 M1 RL 运行 512 张 H800，约 3 周', m1Abstract),
      cost: report('完整 M1 RL GPU 租金约 534,700 美元', m1Abstract),
      openness: report('开放 80K、40K 两种权重', m1Abstract),
    }, [{ name:'AIME 2024', value:86.0, unit:'%', stage:'M1-80K RL', protocol:'表 2，80K extended-thinking 预算', evidence:m1Benchmark, higherIsBetter:true }]),
  model({ id:'focus-minimax-m2', name:'MiniMax-M2', family:'MiniMax', modality:'text', year:2025, stage:'全 GQA 预训练与初始发布' },
    '采用全局 GQA 与细粒度专家，公开 SWA 预训和 SFT 的对照，以及 MTP 扩展时的冻结步骤。',
    ['29.2T 基础模型口径','长距离消融保留短任务的反向结果'],
    ['正式基础训练时数未披露','后续 M2.5 版本不能套用 M2 的独立预算'],
    {
      parameters: report('229.9B', m2Arch),
      activeParameters: report('每 token 激活 9.8B', m2Arch),
      tokens: report('29.2T 预训练 token', m2Arch),
      data: report('网页、学术、书籍、代码与结构化问答', m2Data),
      curation: report('模型打分及辅助分类器筛选，高质量数据加权', m2Data),
      tokenizer: report('词表 200,064', m2Arch),
      objective: report('下一 token + MTP，MTP λ=0.3 降至 0.1', m2Mtp),
      architecture: report('62 层，宽 3,072，256 路由专家 top-8', m2Arch),
      attention: report('全局注意力，48 Q / 8 KV GQA，RoPE', m2Arch),
      context: report('基础预训练最大 192K token', m2Arch),
      stages: report('MTP 1→3，复制主模型初始化，先冻结主干再联训', m2Mtp),
      optimizer: unknown('报告 §2–3 未给基础模型完整优化器及超参数表', m2Data),
      openness: report('发布 M2 权重与使用示例', ref('minimax-m2-release','发布和下载链接')),
    }),
  model({ id:'focus-minimax-m25', name:'MiniMax-M2.5', family:'MiniMax', modality:'text', year:2026, stage:'M2 系列后训练迭代' },
    '系列报告把 M2.5 纳入同一基座和后训练迭代脉络，配置和后训练说明按 M2.5 一手材料单列。',
    ['同一报告含 M2/M2.5/M2.7 的重叠评估','公开配置独立验证头和专家设定'],
    ['没有 M2.5 独立重启预训的预算表','推理位置上限与预训窗口独立'],
    {
      tokens: unknown('29.2T 属于报告的 M2 系列基础阶段，未给 M2.5 专属新增预训 token', m2Series),
      data: report('RL 使用大量真实任务环境，涉及代码、工具、搜索与办公', m25Card),
      tokenizer: report('发布配置 vocab_size=200,064', m25Config),
      architecture: report('MiniMaxM2ForCausalLM，62 层，3,072 宽，256 本地专家 top-8', m25Config),
      attention: report('发布配置 48 Q 头 / 8 KV 头', m25Config),
      context: unknown('该后训练版的独立预训练窗未披露', m2Series),
      extendedContext: report('发布配置 max_position_embeddings=196,608', m25Config),
      stages: report('继 M2、M2.1 后发布；大规模 RL、过程奖励与任务时间目标', m25Card),
      objective: report('后训练采用 CISPO、过程奖励和时间效率口径', m25Card),
      precision: report('发布 config 使用 FP8 量化设置', m25Config, '权重部署配置；不用于推断预训算子 dtype。'),
      openness: report('官方开放权重，卡片标为 Modified MIT', m25Card),
    }, [{ name:'SWE-bench Pro', value:55.4, unit:'%', stage:'M2.5（thinking）', protocol:'表 4，启用思考与交错协议；同 scaffold 和工具环境', evidence:ref('minimax-m2-paper','表 4；协议 §8.1 PDF p.26',28), higherIsBetter:true }]),
  model({ id:'focus-moonlight-base', name:'Moonlight-16B-A3B Base', family:'Kimi', modality:'text', year:2025, stage:'矩阵 Muon 基础模型' },
    '以小型 MoE 验证 Muon 的形状缩放、优化器通信与从预训衰减到冷却的生产配方。',
    ['同时提供含嵌入与不含嵌入参数数','训练表给 token 分界、批量和 LR'],
    ['约 2 倍缩放效率来自特定验证协议','中间 1.2T checkpoint 与 5.7T 完成版分开'],
    {
      parameters: report('16B 含嵌入；15.29B 不含嵌入', moonArch),
      activeParameters: report('3B 含嵌入；2.24B 不含嵌入', moonArch),
      tokens: report('5.7T token 总量，尾部 cooldown 500B', moonSchedule),
      data: report('正文将基础数据回引到 Kimi 前期工作；尾段调整样本分布', moonSchedule),
      objective: report('语言预训练，先温升、再主衰减、后 cooldown', moonSchedule),
      architecture: report('基于 DeepSeek-V3-small、按附录 C 作小改动的 MoE', moonArch),
      context: report('预训练最大 8K token', moonArch),
      stages: report('0–33B warm-up，33B–5.2T decay，5.2T–5.7T cooldown', moonSchedule),
      batch: report('2,048 样本至 200B；之后 4,096', moonSchedule),
      optimizer: report('加权重衰减的 Muon，矩阵更新 RMS 目标 0.2', moonOptimizer),
      learningRate: report('热身 4.2e-4，余弦到 4.2e-5，cooldown 先升 1e-4 再线性降至 0', moonSchedule, '初次 warm-up 细节见 p.7。'),
      parallelism: report('ZeRO-1 DP，梯度 reduce-scatter，局部矩阵动量 gather', ref('moonlight-muon','算法 1',5)),
      openness: report('基础、指令与中间 checkpoints；含分布式 Muon 实现', ref('moonlight-muon','摘要',1)),
    }),
  model({ id:'focus-kimi-k2-base', name:'Kimi-K2-Base', family:'Kimi', modality:'text', year:2025, stage:'MuonClip 基础预训练' },
    '1.04T MoE 的基础权重，公开 MuonClip 的顺序、前向峰值与 4K/32K 分期训练。',
    ['并行和低精激活细节可追溯','明确 K2-Base 单独评测'],
    ['主 15.5T 与尾段 460B 不机械加总','FP8 存储不等于用于该套预训计算'],
    {
      parameters: report('1.04T', k2Arch),
      activeParameters: report('约 32B', k2Arch),
      tokens: report('主训练报 15.5T；另列退火 400B 和长窗 60B token', k2Schedule, '两局部量与报告总量的加总关系未明示。'),
      data: report('Web、知识、代码、数学；知识与数学重表述', ref('kimi-k2-paper','§2.2',4)),
      curation: report('分块改写、语义保真验证，生产知识语料各至多改写两次', ref('kimi-k2-paper','§2.2、表 1',5)),
      objective: report('自回归基础训练，分阶段退火及长窗激活', k2Schedule),
      architecture: report('61 层、宽 7,168、384 路由 top-8，加 1 共享', k2Arch),
      attention: report('MLA，64 个查询头；逐头 QK-Clip 区分内容与旋转分量', k2Arch),
      context: report('基础 4,096 token，尾部训练 32K', k2Schedule),
      extendedContext: report('YaRN 至 128K', k2Schedule),
      batch: report('67M token/步', k2Schedule),
      optimizer: report('MuonClip：RMS、WD、每头 QK-Clip，τ=100', k2Opt),
      learningRate: report('500 步升至 2e-4，恒定约 10T，余弦到 2e-5，尾段降至 7e-6', k2Schedule),
      precision: report('BF16 权重与 FP32 梯度累积；部分激活以 FP8-E4M3 存储', k2Prec),
      parallelism: report('模型组 256 张卡，PP16、EP16、ZeRO-1 DP', k2Prec),
      hardware: report('H800，每节点 8 GPU、2 TB RAM、8×400Gbps RoCE', k2H800),
      openness: report('开放 Base 权重，Modified MIT', k2Release),
    }, [{ name:'GSM8K', value:92.12, unit:'%', stage:'K2 Base', protocol:'8-shot，基础模型表 4', evidence:ref('kimi-k2-paper','表 4',18), higherIsBetter:true }]),
  model({ id:'focus-kimi-k2-instruct', name:'Kimi-K2-Instruct', family:'Kimi', modality:'text', year:2025, stage:'工具助手后训练' },
    '从 K2 基础权重进入 SFT 与 RL，发布卡将其定位为即时型 Instruct。',
    ['训练报告单列 Base 和 Instruct 评估','SFT 与 RL 数据按域设计'],
    ['基础 15.5T 不视为后训数据量','与后续 K2 Thinking 的生成模式不同'],
    {
      parameters: report('1.04T，继承论文所述 K2 主干', k2Arch),
      activeParameters: report('约 32B，K2 系列相同主干', k2Arch),
      tokens: unknown('SFT/RL token 总数未披露，15.5T 属基础阶段', k2Schedule),
      data: report('SFT 含人工、教师示范、验证；工具轨迹以互动信号筛选', ref('kimi-k2-paper','§3.1 SFT',9)),
      curation: report('各任务域采用教师生成、自动或人工评分过滤', ref('kimi-k2-paper','§3.1 数据构造',9)),
      objective: report('SFT 建立指令基线，RL 使用可验证结果和自评反馈', ref('kimi-k2-paper','§3.1–3.2',11)),
      architecture: report('K2 MoE 文本主干', k2Arch),
      attention: report('MLA，64 头，K2 架构', k2Arch),
      extendedContext: report('128K 发布上下文', k2Release),
      stages: report('Base→SFT→RL→Instruct 发布', ref('kimi-k2-paper','§3 Post-Training',9)),
      optimizer: report('报告在 K2 后训练中使用 Muon，继承矩阵优化', ref('kimi-k2-paper','§3.1',9)),
      precision: report('发布 checkpoint 采用 block-FP8 格式', k2Release, '发布权重格式和预训练计算分开。'),
      openness: report('官方开放 Instruct 权重，Modified MIT', k2Release),
    }, [{ name:'SWE-bench Verified', value:65.8, unit:'%', stage:'K2 Instruct', protocol:'Agentic Single Attempt Pass@1，表 3', evidence:ref('kimi-k2-paper','表 3',16), higherIsBetter:true }]),
  model({ id:'focus-kimi-k25', name:'Kimi K2.5', family:'Kimi', modality:'multimodal', year:2026, stage:'视觉联合预训 / 多模态助手' },
    '从近末端 K2 文本权重继续图文混训，经 MoonViT-3D 配准后扩窗与多模态后训练。',
    ['表 3 分开视觉、联合与中训','公开解耦视觉计算的三段调度'],
    ['1.04T 是主干口径而非视觉塔加总','报告不同段落用近似 15T 和分列值，保留各自口径'],
    {
      parameters: report('继承 1.04T K2 文本主干；图文模型还含视觉塔及投影', k25Arch),
      activeParameters: report('约 32B 激活，K2 语言主干口径', k25Arch),
      tokens: report('视觉塔 1T，联合 15T，中训 500B→200B token', k25Table),
      data: report('caption/OCR/grounding/视频→交错图文、OS 截图→高质长文长视频', k25Table),
      curation: report('配比偏向代码、限制各来源 epoch，续接 K2 数据分布', k25Joint),
      tokenizer: report('原生分辨率 patch-to-pack，4 帧时空块与 4×时间池化', k25Table),
      objective: report('视觉单独 caption CE→联合建模→SFT 与多模态 RL', k25Joint, 'caption loss 见 p.7。'),
      architecture: report('MoonViT-3D + MLP projector + K2 MoE', k25Table),
      context: report('视觉与联合两阶段均 4,096 token', k25Table),
      extendedContext: report('中训由 32,768 逐步至 262,144 token', k25Table),
      stages: report('视觉对齐、投影短训、联合预训、长窗中训、SFT、联合 RL', k25Joint),
      optimizer: report('后训练策略优化中使用 MuonClip', k25Joint),
      parallelism: report('视觉各卡复制，前向均衡后汇 PP-0、主干正反、视觉重算反传', ref('kimi-k25-paper','§4.5.1 DEP',10)),
      openness: report('正式报告指向开放权重', ref('kimi-k25-paper','摘要页与模型链接',1)),
    }),
  model({ id:'focus-kimi-k3', name:'Kimi K3', family:'Kimi', modality:'multimodal', year:2026, stage:'原生图文预训 + 后训练' },
    '2.78T Sparse MoE 以图文统一目标起训，混用 KDA 与 MLA；在 SFT 开始使用专家权重量化感知训练。',
    ['分开报告状态 CP 与专家负载均衡','训练长度课程直接到 1M'],
    ['相对缩放效率非生产总算力','预训练总 token、训练卡时未给'],
    {
      parameters: report('2.78T；视觉塔另列约 401M', k3Arch),
      activeParameters: report('104.2B', k3Arch),
      tokens: unknown('§3.3–3.4 没有生产总 token', k3Context),
      data: report('Web、代码、数学、知识和大型视觉语料，含 OCR、视频、可渲染代码', k3Data),
      curation: report('规则、模型质量评分、去重，知识与数学重述和对源校验', k3Data),
      tokenizer: report('词表 160K；视觉 patch size 14', k3Arch),
      objective: report('从首步视觉与文本交错的 next-token 目标', k3Arch),
      architecture: report('93 层；896 路由 top-16、2 共享，latent 维度 3,584', k3Arch),
      attention: report('69 KDA + 24 MLA，使用 NoPE', k3Arch, 'NoPE 及位置机制见 p.12。'),
      context: report('主预训 8K→64K token', k3Context),
      extendedContext: report('cooldown 256K→1M token', k3Context),
      stages: report('原生联合预训→长窗 cooldown→SFT→分领域专家 RL→多教师蒸馏', k3Context),
      optimizer: report('Per-Head Muon + K2 风格权重裁剪；QB 均衡', k3Arch),
      learningRate: report('cosine decay，1% 线性 warmup，WD 0.1', k3Arch),
      precision: report('后训练专家 MXFP4 权重、MXFP8 输入激活', k3Qat),
      parallelism: report('虚拟 PP、EP、ZeRO-1 DP、流水线 ZeRO-2、CP/KCP', ref('kimi-k3-paper','§5.1.2、§5.2',18)),
      openness: report('开放权重，附 Kimi K3 许可', k3Release),
    }),
]
