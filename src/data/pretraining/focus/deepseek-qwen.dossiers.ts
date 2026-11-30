import type { EngineeringClaim, OrganizationDossier } from '../focus-types'
import type { EvidenceRef } from '../types'

const cite = (sourceId: string, locator: string, page?: number): EvidenceRef => ({
  sourceId, locator, ...(page === undefined ? {} : { page }),
})

type ExplainedClaim = Omit<EngineeringClaim, 'example' | 'facts'> & {
  example: string
  facts: [label: string, value: string, scope: string, ...evidence: EvidenceRef[]][]
}

function claim({ example, facts, ...entry }: ExplainedClaim): EngineeringClaim {
  return {
    ...entry, example: `教学例子｜${example}`,
    facts: facts.map(([label, value, scope, ...evidence]) => ({
      label, value, scope, evidence: evidence.length ? evidence : [entry.evidence[0]],
    })),
  }
}

const llm = (locator: string, page: number) => cite('deepseek-llm', locator, page)
const moe = (locator: string, page: number) => cite('deepseek-moe', locator, page)
const v2 = (locator: string, page: number) => cite('deepseek-v2', locator, page)
const v3 = (locator: string, page: number) => cite('deepseek-v3', locator, page)
const v4 = (locator: string, page: number) => cite('deepseek-v4', locator, page)
const v41 = (locator: string, page: number) => cite('deepseek-v41', locator, page)
const v32 = (locator: string, page: number) => cite('deepseek-v32', locator, page)
const insight = (locator: string, page: number) => cite('deepseek-v3-insights', locator, page)
const nsa = (locator: string, page: number) => cite('deepseek-nsa', locator, page)
const mhc = (locator: string, page: number) => cite('deepseek-mhc', locator, page)
const engram = (locator: string, page: number) => cite('deepseek-engram', locator, page)
const gemm = (locator: string) => cite('deepseek-deepgemm', locator)
const ep = (locator: string) => cite('deepseek-deepep', locator)
const pipe = (locator: string) => cite('deepseek-dualpipe', locator)
const mla = (locator: string) => cite('deepseek-flashmla', locator)

const deepseekClaims = [
  claim({
    id: 'deepseek-data-mixture', title: '数据供给从语言覆盖扩展到代码、数学和长文', domain: 'data',
    constraint: '算力会把数据分布写进模型。模板堆积会让梯度反复训练同一个句式，而专业资料、少数语言和真实代码更难收集。高分分类器也可能只识别常见文风。',
    principle: '将预训练写为期望 E₍x∼p₎[−log Pθ(xₜ｜x₍<t₎)]。更改采样概率 p，就会改变每类误差在期望里的权重。多收不同网站并不足以确保内容多样，因为许多页面来自同一模板或转载。',
    mechanism: 'DeepSeek LLM 的早期流程用 MinHash 和 LSH 处理近重复，并对语种与质量分布迭代。V3 提高数学、代码与非中英多语言的比重。V4 进一步滤掉批量生成网页模板、精选有独立价值的长文，在中期加入智能体数据。',
    implementation: '把数据链拆成可统计的抽取、近重复聚类、打分、语种与领域分桶、混合和打包。报告披露各代调配方向。V4.1 图文交错先筛文档再下载图像，两轮去重后由 SmolVLM 严格评分。纯文本和多模态样本重叠时保留多模态版本，同时使用两配置中更大的 epoch 数。',
    example: '假设四个转载页和一个独家文档同长，逐页均匀采样给转载内容 80% 权重。把四页聚成一簇并按簇取样，独家文档能获得约 50%。真实比例由源混合和去重阈值共同决定。',
    tradeoff: '模板去除率过高会伤及合法平行文本，如日志、API 文档和定理格式。训练 token 总数本身无法说明唯一内容占比、语种均衡或每源重复轮次。',
    evidence: [llm('§2.1 Data', 4), v3('§4.1 Data Construction', 21), v4('§4.1 Data Construction', 24), v41('§4.1 Data Integration and Deduplication', 21)],
    facts: [
      ['早期语料', '2T token，以中英为主', 'DeepSeek LLM 预训练语料', llm('§1 Introduction；§2.1 Data', 3)],
      ['V3 用量', '14.8T token', 'V3 主预训练', v3('§4.1 Data Construction', 22)],
      ['V4 用量', 'Flash 32T；Pro 33T token', '两个独立训练运行', v4('§4.2.2 Training Setups', 25)],
      ['V4.1 混合', '7:1（按 token）', '文本单模态对多模态，在重叠替换后', v41('§4.1 Data Integration and Deduplication', 21)],
    ],
  }),
  claim({
    id: 'deepseek-document-packing', title: '文档打包、样本隔离和 FIM 属于三项独立决定', domain: 'data',
    constraint: '长度各异的文档难以填满固定张量。强行逐篇截断会损失尾部，按最长文档补零则让加速器把时间花在填充上。',
    principle: '训练批形状可以固定，注意力的可见区域仍可按样本变化。因果掩码是 j≤i，样本隔离再交上 doc(j)=doc(i)。标签移位和有效 loss 掩码也须分别核验，例如 padding 或样本连接处。',
    mechanism: 'V3 把文档装进同一序列，主预训练允许跨样本因果注意力；SFT 打包时改用样本隔离。V4 和 V4.1 在预训练启用样本级掩码。V3 的 FIM 在打包之前重排单个文档，把两侧上下文放到待预测中段前。',
    implementation: 'V3 的 PSM 序列按 fim_begin、前缀、fim_hole、后缀、fim_end、中段、EOS 排列。V3/V4 也继承拆分部分标点与换行合并 token 的做法，避免 few-shot 提示在缺终止换行时落入罕见切分。V4.1 用确定性预分割控制长文在数据分片和训练步间分布，再改进 best-fit 打包。',
    example: '长度 5、3、2 的三个文档装入两条长度 8 的序列，填充 6 个位置。把 5 和 3 拼装后，第二文档在 V3 主训练式因果掩码可读第一文档；样本隔离则让这 5 个键不可见。FIM 中段若是站在两个支撑点之间的第二行，先把首尾提供给模型再训练它补出第二行。',
    tradeoff: '隔离能让打包训练接近单文档语义，带来边界 bookkeeping。可见范围也会影响注意力内核能跳过哪些块。报告披露打包与掩码方向，样本连接位置的损失标签需要独立实现证据。',
    evidence: [v3('§4.1 Data Construction · FIM 与 tokenizer', 22), v3('§5.1 Supervised Fine-Tuning · sample masking', 29), v4('§4.1 Data Construction', 24), v41('§4.1 Data Integration and Deduplication', 21)],
    facts: [
      ['FIM 抽样', '0.1（10%）', 'V3，文档级 PSM', v3('§4.1 Data Construction', 22)],
      ['词表', '128K token', 'V3 及保留同大小的 V4', v3('§4.1 Data Construction', 22), v4('§4.1 Data Construction', 24)],
      ['打包填充率', '≤10⁻⁴', 'V4.1 的改进 best-fit', v41('§4.1 Data Integration and Deduplication', 21)],
    ],
  }),
  claim({
    id: 'deepseek-budget-scaling', title: '先在小模型上量出算力该投给参数还是数据', domain: 'optimization',
    constraint: '只有一次大跑的资金，试错样本却很少。堆参数会占去反复观看数据的预算，堆数据也可能让模型容量成为损失的瓶颈。',
    principle: '用 C≈κND 做粗账，N 表示参与主要计算的参数规模代理，D 表示训练消耗 token。固定 C 时把 N 增大一倍就近似让 D 减半。再用等算力曲线找损失最小处，以 N∝Cᵃ、D∝Cᵇ 拟合多个预算的最优点。',
    mechanism: 'DeepSeek LLM 先用预算与代理实验拟合批量、学习率，再用同算力的不同模型与 token 数寻找谷底。作者另外比较三个训练分布，显示数据变化同时移动最优容量和最优 token 用量。',
    implementation: '读论文 §3.2 的 N/M 定义与 FLOP 估计时，应一起记录哪些网络模块进估算，再把新数据重复同一小跑扫描。§3.1 将落在最优 loss 约 0.25% 内的组合视为近最优区域，因此有一组超参可生产使用。MoE、长窗和跨设备通信另行计时。',
    example: '取当前自有数据报告指数 a=0.524、b=0.476，预算放大 16 倍时，按拟合代数推得 N 约 4.28 倍、D 约 3.74 倍，两者相乘约 16。这个比例依赖所拟合的数据和训练目标。',
    tradeoff: '样本质量、分布和难度一起变化，指数差异不能单独识别因果。短的代理实验也量不到大训练的故障率、专家尾部、带宽和高上下文开销。',
    evidence: [llm('§3.1 Scaling Laws for Hyperparameters', 9), llm('§3.2 Estimating Optimal Model and Data Scaling', 9), llm('§3.3 · 表 4', 12)],
    facts: [
      ['早期训练数据指数', 'a=0.450，b=0.550', 'DeepSeek LLM 自有早期语料', llm('表 4', 12)],
      ['当前训练数据指数', 'a=0.524，b=0.476', 'DeepSeek LLM 自有较新语料', llm('表 4', 12)],
      ['OpenWebText2 指数', 'a=0.578，b=0.422', 'DeepSeek 使用该数据的拟合', llm('表 4', 12)],
    ],
  }),
  claim({
    id: 'deepseek-mla', title: 'MLA 把 K/V 共享潜向量留在推理缓存里', domain: 'architecture',
    constraint: '自回归解码每次产生一个 token，历史不变却反复读取。若存每个头扩张后的 K 和 V，缓存字节会随层数、历史长度和头数扩大。',
    principle: '用 c=Wᴰᴷⱽh 压缩当前隐藏向量，头 j 的内容键为 Kⱼ=Wᵁᴷⱼc。内积可改写为 qⱼᵀWᵁᴷⱼc=(Wᵁᴷⱼᵀqⱼ)ᵀc。V 的线性升维也可把加权和与投影交换，达到读取共享历史状态的目的。',
    mechanism: '旋转矩阵 Rₛ 依赖键的位置 s，混在头专用 K 提升矩阵里会破坏单次权重吸收路径。MLA 将内容部分与单独的 RoPE 通道分开，缓存压缩 c 与共享的位置键。训练需要对压缩与升维投影一起反传。',
    implementation: 'V3 用隐藏宽 7,168，128 头，头内容宽 128，KV latent 宽 512，Q latent 宽 1,536，解耦位置通道宽 64。在压缩 latent 后加 RMSNorm。FlashMLA 固定提交另列 token 稀疏预填充、量化 decode 和稠密前反向接口，支持的 GPU 和缓存布局有版本差异。',
    example: '假设一个同形状朴素 MHA 使用 BF16 内容缓存，单层每 token 需 2×128×128×2=65,536 字节。MLA 的 BF16 latent 及位置键合计 (512+64)×2=1,152 字节。两项都省略元数据、量化缩放和对齐，描述的是缓存体积。',
    tradeoff: '压缩维度把容量约束交给学得的升降维。推理更少读取 KV 与训练前反向的浮点量、通信占比和激活显存由不同账本解释。',
    evidence: [v2('§2.1.2 Low-Rank Key-Value Joint Compression', 7), v2('§2.1.3–2.1.4 · 解耦 RoPE 与 KV cache 表', 8), v3('§4.2 Model Hyper-Parameters', 22), mla('README.md L75–95、L153–182 · 部署定位与稀疏接口')],
    facts: [
      ['V3 KV latent', '512 维', '每层每 token，内容分支', v3('§4.2 Model Hyper-Parameters', 22)],
      ['V3 Q latent', '1,536 维', '当前 query 的中间投影', v3('§4.2 Model Hyper-Parameters', 22)],
      ['解耦位置键', '64 维', 'V3 单独 RoPE 通道', v3('§4.2 Model Hyper-Parameters', 22)],
      ['部署索引形状', '[batch, len_q, topk]', 'FlashMLA 中稀疏 decode 入口', mla('README.md L153–159')],
    ],
  }),
  claim({
    id: 'deepseek-expert-granularity', title: '专家拆成小块，共享专家每个 token 都计算', domain: 'architecture',
    constraint: '稠密 FFN 要用整张参数表计算每个 token。少数很大的专家虽然稀疏，路由可组合的模式少，各专家也会重复学习通用特征。',
    principle: '对专家 Eᵢ(x)=Wdownᵢ(SiLU(Wgateᵢx)⊙Wupᵢx)，固定模型宽 d 时，单专家权重近似 3dm。若关键计算只激活 k 个专家，FFN 的主要计算和中间激活近似随 km 增长，全部权重则随 Nm 增长。',
    mechanism: 'DeepSeekMoE 把原宽专家切窄，等预算下增加可选组合数；让共享专家完整服务各 token，稀疏组负责条件依赖。V3 改用 sigmoid 计算路由关联分数，归一化选中分数作输出权重，再合并共享专家与残差。',
    implementation: 'V3 61 层中前三层保留稠密 FFN。其余层的专家 SwiGLU 中间宽 2,048，输入与输出宽都为 7,168；每层 1 个共享专家加 256 个可选专家，每 token 选 8 个。估算路由参数存储时用整个专家阵列，估算当前 token 的乘加时只数选中的专家和共享路径。',
    example: '四个宽 4,096 专家任选一个，与八个宽 2,048 专家任选两个，路由 FFN 总中间宽均为 16,384，单 token 均计算 4,096。可选组合由 4 变为 C(8,2)=28，实际组合由训练出来的路由决定。',
    tradeoff: '小专家矩阵效率依赖合批的 token 数。稀疏参数省算力，仍要加载完整专家权重、交换 token、处理最忙专家并保存训练优化器状态。',
    evidence: [moe('§3.1 Fine-Grained Expert Segmentation；图 2', 5), moe('§3.2 Shared Expert Isolation', 6), v3('§2.1.2 · 公式 12–14', 8), v3('§4.2 Model Hyper-Parameters', 22)],
    facts: [
      ['稠密到稀疏', '61 层中的前 3 层保留稠密 FFN', 'V3 主模型', v3('§4.2', 22)],
      ['专家路由', '1 共享 + 256 路由，每 token 选 8 个路由专家', 'V3 每个 MoE 层', v3('§4.2', 22)],
      ['专家中间宽度', '2,048', 'V3 每个专家', v3('§4.2', 22)],
      ['参数口径', '671B 总量／37B 激活', 'V3 主模型', v3('§4.2', 22)],
    ],
  }),
  claim({
    id: 'deepseek-router-balance', title: '路由偏置给专家分配活，原始门分数给输出加权', domain: 'optimization',
    constraint: '一个专家过载会拉长整步时间，别的专家也会拿不到足够梯度。强辅助损失可以摊平计数，也可能迫使模型放弃自然域分工。',
    principle: '把选谁与给多少权重分开。令原始亲和为 sᵢ=σ(uᵀeᵢ)，用 sᵢ+bᵢ 的排序选择，用 sᵢ/Σselected sⱼ 形成门值。让 bᵢ 对负载产生反向反馈，有助于调整选择阈值。',
    mechanism: 'V3 在每个训练步统计专家负载，对过载、欠载专家用符号相反的步长改偏置。全局偏置机制与很小的单序列平衡损失并存。后一项防止长序列中的同域 token 过度集中到极少专家。',
    implementation: 'V2 有专家、设备和通信三种辅助损失，且可按亲和度丢弃超容量 token。V3 使用节点约束路由，最多让一个 token 去 4 个节点，训练采用无 token dropping 配方。V4.1 文本和图像分别追踪负载并以同一速度更新偏置，否则大量文本的平衡计数会掩盖图像专家拥塞。',
    example: '两个候选专家 s 分别 0.64、0.61，原本前者占优。偏置改到 −0.02 与 +0.02 后两者排序分成 0.62 和 0.63，第二个得到 top-1。若同时取两者，聚合仍按 0.64 和 0.61 归一化。',
    tradeoff: '偏置更新太慢会追不上数据域切换，太快会引发来回抖动。节点预算会丢掉一部分远端候选，节省的跨机通信要与路由效果一并测量。',
    evidence: [v2('§2.2.3–2.2.4 · Balance 与 Token-Dropping', 11), v3('§2.1.2 · 公式 15–17', 9), v3('§4.2 Training Hyper-Parameters', 23), v41('§2.1.1 Multimodal Architecture', 8), v41('§4.2.2 Training Setups', 22)],
    facts: [
      ['节点限制', '≤4 节点 / token', 'V3 训练的拓扑路由', v3('§4.2', 23)],
      ['偏置步长', '0.001 → 0', 'V3 前 14.3T 与最后 500B token', v3('§4.2', 23)],
      ['序列平衡权重', '0.0001', 'V3 微小的辅助项', v3('§4.2', 23)],
      ['两模态偏置步长', '0.001', 'V4.1 文本与图像各自计数', v41('§4.2.2', 22)],
    ],
  }),
  claim({
    id: 'deepseek-mtp-causal', title: '多 token 预测给同一个时刻的表示多一层监督', domain: 'architecture',
    constraint: '每个输入位置只预测下一 token 时，训练信号集中在最近一步。平行增加远期预测头会遇到未来真实 token 何时可见的问题。',
    principle: '自回归因子为 p(xₜ₊₁,xₜ₊₂｜x≤ₜ)=p(xₜ₊₁｜x≤ₜ)p(xₜ₊₂｜x≤ₜ₊₁)。辅助模块读取真值 xₜ₊₁ 后预测 xₜ₊₂，仍符合第二项的条件集合。',
    mechanism: 'V3 的深度 k 模块将前一深度的隐藏与已移位的给定 token embedding 各做 RMSNorm，再拼接投影，过独立 Transformer 块。嵌入矩阵和输出头在主网络与 MTP 间共享。',
    implementation: '每个模块的输入投影把 2d 合回 d。主头以位置 t 的前缀算目标 t+1；D=1 辅助头喂真实 t+1，从扩展前缀预测 t+2。两项交叉熵按 λ 合并，有效位置依各自目标范围定义。推理可去除辅助模块，或将其用作 speculative 解码草稿。',
    example: '序列「我 / 喝 / 茶 / 。」中，位置「我」的主头猜「喝」。辅助头得到真值「喝」，再猜「茶」。若错误地把「茶」的嵌入交给这个辅助头，模型可以直接抄目标。',
    tradeoff: '多监督会额外增加层、激活和输出计算。草稿解码还需要主模型验证。训练中的辅助 loss 改善、推理接受比例和线上速度应分别测量。',
    evidence: [v3('§2.2 Multi-Token Prediction · 图 3、公式 18–22', 10), v3('§4.2 Training Hyper-Parameters', 23), v3('§4.5.1 · MTP 消融', 26), v4('§4.2.2 · MTP loss weight', 25)],
    facts: [
      ['预测深度', 'D=1，即额外 1 个 token', 'V3 的 MTP 设置', v3('§4.2 Model Hyper-Parameters', 22)],
      ['前段权重', 'λ=0.3', 'V3 前 10T token', v3('§4.2', 23)],
      ['后段权重', 'λ=0.1', 'V3 后 4.8T token', v3('§4.2', 23)],
      ['V4 权重切换', '0.3 → 0.1', '开始降低学习率时切换', v4('§4.2.2 Training Setups', 25)],
    ],
  }),
  claim({
    id: 'deepseek-fp8', title: 'FP8 压乘数与缓存，FP32 留给累加和主权重', domain: 'precision',
    constraint: '一个全张量 scale 被少量异常大值拉高时，正常小值容易舍成零。矩阵乘法还会把几千乘积相加，累加器的有效位数决定小项能否保留。',
    principle: '对组 g 取 s_g≈max |x_g|/FP8_max，编码 q=round_FP8(x/s_g)，还原 x≈s_gq。两个乘数的 scale 在该小段内为常数，可把点积累加拆成 Σ_g(sᴀ,g sʙ,g Σᵢ∈g qᴀ,ᵢqʙ,ᵢ)。',
    mechanism: 'V3 前向、输入反传、权重反传的多数 GEMM 用 FP8，敏感模块留较高精度。激活一行一小段，权重二维成块，在线以每块最大绝对值求 scale。Tensor Core 局部累加定期转到 CUDA Core 的 FP32 寄存器累计。',
    implementation: 'V3 激活 1×128 tile，权重 128×128 block，部分和每 128 个 K 元素提升到 FP32。AdamW 一二阶矩 BF16，主权重与梯度跨小批累加仍 FP32。attention 后线性层需缓存在反传用到的输入，论文给出 E5M6 并用 2 的整数次幂缩放控制转置重分组误差。部分 SwiGLU 输入以低精度保存并重算输出。',
    example: 'K=4,096 划成 32 个 128 元素段。每段先做低精度乘、局部加，再乘两路 scale 投入 FP32 外累加。一个矩阵若有极值 256 和另一组典型值 0.125，组内缩放可给后者自己的量化步长。',
    tradeoff: '细粒度 scale 多读元数据并占用 FP32 / CUDA Core 资源。有效误差取决于组内分布与算子布局。模型发布文件为 FP8 也无法推导出主权重和优化器状态的训练精度。',
    evidence: [v3('§3.3.1 · 图 6', 15), v3('§3.3.2 · 细粒度量化与图 7', 17), v3('§3.3.3 Low-Precision Storage and Communication', 18), gemm('README.md L65–74 · scaling factor layout')],
    facts: [
      ['量化 tile', '1×128 元素', 'V3 激活在线缩放', v3('§3.3.2', 18)],
      ['量化 block', '128×128 元素', 'V3 权重在线缩放', v3('§3.3.2', 18)],
      ['累加提升间隔', 'K 维每 128 元素', 'V3 FP8 GEMM 部分和', v3('§3.3.2', 17)],
      ['AdamW 状态', 'BF16 一二阶矩；FP32 主权重和梯度累加', 'V3 训练', v3('§3.3.3', 18)],
    ],
  }),
  claim({
    id: 'deepseek-dualpipe', title: 'DualPipe 用双向小批和拆分反传覆盖流水线空档', domain: 'systems',
    constraint: '每个 microbatch 得按层走完整流水线才能传回梯度。流水线灌入、排出与同级通信会让 GPU 空转，并行规模越大则减少重叠的重要性越高。',
    principle: '让数据梯度 dX 尽早向前级传递，权重梯度 dW 可稍后计算，只须在更新前完成归约与积累。从流水线两端送 microbatch，有更多机会把另一方向的算子放进可用时间片。',
    mechanism: 'V3 把前后向 chunk 拆成注意力、分发 all-to-all、专家 MLP、合并 all-to-all，反向再拆输入梯度与权重梯度。发送与接收以及流水线通信尽量与矩阵运算重叠。',
    implementation: '报告图 4 展示一对前向与后向 chunk 的交错，图 5 展示 8 级和双向注入，表 2 比较 1F1B、ZB1P、DualPipe。公开参考实现 step 按预计算阶段执行 F/B/权重反传以及 P2P 操作，前后两套 module 按对称位置运行。V3 运行用 16 路 PP、64 路 EP（横跨 8 节点）与 ZeRO-1 DP。',
    example: '教学配对取前向专家 GEMM 5 ms、另一微批通信 3 ms，串行要 8 ms。若资源足够、依赖错开则关键路径约 5 ms；若两者争同一 GPU 资源，重叠后 GEMM 可能变为 6 ms。',
    tradeoff: '流水线泡沫公式需要稳定的 chunk 工作量和可调的计算通信划分。双向排程要管理更多激活及两份 stage 参数。公开实现是排程参考，生产期通信融合与参数放置由技术报告限定。',
    evidence: [v3('§3.2 Training Framework；图 4', 12), v3('§3.2.1 · 图 5、表 2', 13), pipe('README.md L7–13、L26–35 · schedule and bubbles'), pipe('dualpipe/dualpipe.py L294–443 · step')],
    facts: [
      ['PP', '16 路', 'V3 预训练模型流水级', v3('§3.2', 12)],
      ['EP', '64 路，跨 8 节点', 'V3 每层专家并行', v3('§3.2', 12)],
      ['DP', 'ZeRO-1', 'V3 优化器状态的数据并行分片', v3('§3.2', 12)],
      ['展示排程', '8 个 stage、20 个微批双向注入', '报告图示及参考仓库说明', v3('图 5', 13), pipe('README.md L9')],
    ],
  }),
  claim({
    id: 'deepseek-expert-network', title: 'Dispatch 送 token 给专家，combine 送加权结果回原位', domain: 'systems',
    constraint: '跨机 NIC 比机内 NVLink 慢。若同一个 token 发往同一远端节点的三个专家，三次全量跨机副本会提前撞上带宽上限。',
    principle: '以 destination node 去重跨机传输：token 与路由元数据跨机一次，再由快链路送到节点内专家。回程可先做节点内部分加权和。步骤延迟下界由最重节点的流量除以实际带宽决定。',
    mechanism: 'V3 dispatch 的 warp 分工为 IB 发送、IB→NVLink 转发、NVLink 接收，combine 反向减少跨机副本。多平面拓扑把机内同位置 GPU 的 NIC 布在不同网络平面，分散共享交换链路争用。',
    implementation: '报告称 IB 50 GB/s、NVLink 有效 160 GB/s，约 3.2:1，据此配节点上限。20 个 H800 SM 划为 10 条通信通道按流量更新 warp 资源。公开 DeepEP 另有同一 EP 组复用 buffer、各 rank 协商 token 容量、按专家前缀和切片和保存 EPHandle 反传。异步结果依 EventOverlap 等待后使用。',
    example: '一个 BF16 token 宽 7,168，载荷 14,336 B。三个同目的节点专家，直接复制是 43,008 B 跨机；去重节点后只发 14,336 B，余下两份在机内形成。这个差额省略 scale、索引、协议头和回传。',
    tradeoff: '限制节点数可能影响可选专家组合。到达负载不均时通信通道、接收缓冲和专家 GEMM 同时受压。开源 DeepEP 当前 API 是实现证据，不能直接换算成 V3 生产日志。',
    evidence: [v3('§3.2.2 Efficient Implementation of Cross-Node All-to-All', 13), v3('§3.2.2 Warp Specialization', 14), insight('§4 Multi-Plane Network Topology', 9), ep('README.md L120–124，L169–177，L292–296')],
    facts: [
      ['机内有效带宽', '160 GB/s', 'V3 报告中的 NVLink 路径'],
      ['跨机接口带宽', '50 GB/s', 'V3 报告中的 IB 路径'],
      ['通信预算', '20 SM、10 通道', 'V3 H800 节点互联内核', v3('§3.2.2', 14)],
      ['DeepEP 缓冲约束', 'EP 所有 rank 共用同一 num_max_tokens_per_rank', '固定提交 API', ep('README.md L120–124')],
    ],
  }),
  claim({
    id: 'deepseek-engineering-repos', title: '把通信输出的 token 排布接进专家矩阵乘法', domain: 'systems',
    constraint: '路由之后每个专家得到的 token 数不同。分别发几百个短 GEMM，调度和内存搬运可能压过矩阵乘法。静态 CUDA Graph 又要求地址和形状可复用。',
    principle: '固定权重矩阵的 N、K，按不同专家的 M 收到同一个矩阵中。记录每专家行起点，用块对齐让 Tensor Core 规整读取。动态有效长度可以单独放进 mask，无须让物理 buffer 随每 token 变化。',
    mechanism: 'DeepEP expanded layout 能按专家组织接收 token，DeepGEMM contiguous 路径将专家 token 串接，按 M block 对齐。masked 路径可配合设备端有效长度，在 CUDA Graph decode 中避免 CPU 预知动态路由计数。',
    implementation: '训练或预填充若做 CPU 同步，DeepEP 例子返回实际 expert counts。GPU 侧固定上界路径用 handle.psum_num_recv_tokens_per_expert 标识有效区域。DeepGEMM SM90 的 A @ Bᵀ 要按 NT 物理布局，SM100 支持四类布局。FlashMLA 的 paged KV 接口把 page×pageSize+offset 编入稀疏索引，−1 表示无效。',
    example: '假设专家 A、B、C 分到 13、30、1 个 token，若每段 M 对齐为 16，申请 16+32+16=64 行，44 行是真实载荷。启动次数减少，但填充率是 (64−44)/64=31.25%。该对齐只是演算值。',
    tradeoff: 'M 对齐扩大 padding 与容量，CPU 同步影响流水线，GPU 固定产物占用预留缓冲。追踪 commit、dtype 和内核的适用阶段可解释同一开源项目为什么既有训练用路径也有服务用路径。',
    evidence: [ep('README.md L169–177、L292–296'), gemm('README.md L65–88 · Dense 与 Grouped GEMMs'), mla('README.md L153–159 · Indices Tensor')],
    facts: [
      ['连续 grouped GEMM 分组轴', 'M 变化，N 与 K 固定', 'DeepGEMM 对等形状专家', gemm('README.md L80–84')],
      ['SM90 与 SM100 支持', 'SM90: NT；SM100: NT、TN、NN、TT', '固定版 DeepGEMM dense GEMM', gemm('README.md L65–74')],
      ['paged decode 无效索引', '−1', 'FlashMLA 稀疏 decode 的 indices', mla('README.md L153–159')],
    ],
  }),
  claim({
    id: 'deepseek-lr-batch-schedule', title: '以 token 进度调学习率，以同步步调批大小', domain: 'optimization',
    constraint: '大模型起跑时动量估计尚轻，陡升学习率或批量会改写信号与噪声尺度。以 step 划阶段在动态批大小时会改变真实数据预算。',
    principle: '学习率 η 决定单位更新幅度，批量 B 决定均值梯度的估计噪声与每步采样量。对近独立样本，梯度均值方差约按 1/B 缩小。若每步 Bᵢ 改变，进度应另外对 Σ Bᵢ 记账。',
    mechanism: 'V3 先预热，再长区间恒定、余弦衰减、最后两段恒定。较小序列批早期渐升，末段固定；V4.1 要确保 64K 到 1M 切换时，单步 token 总量几乎不变，使用固定 token 批。',
    implementation: 'V3 AdamW β₁=0.9、β₂=0.95，权重衰减 0.1，裁剪范数 1.0。最初 2K 步线性升至 2.2×10⁻⁴，至 10T 恒定，后 4.3T 余弦至 2.2×10⁻⁵，再走 333B 恒定和 167B 的 7.3×10⁻⁶。批量在头 469B 从 3,072 升到 15,360 条序列。',
    example: '满长 4,096 时，3,072 条约 12.58M token，而 15,360 条约 62.91M。若想计算真正消费量，应累加实际有效 token 与恢复后重跑位置，训练步总数乘最终批量只给出上界估计。',
    tradeoff: '平滑增长避免早期超大同步，代价是需维护 token 驱动的调度和吞吐仪表。调到更小的峰值可能更稳定，也可能拉长收敛时间。',
    evidence: [v3('§4.2 Training Hyper-Parameters', 22), v3('§4.2 Training Hyper-Parameters · batch warm-up', 23), v41('§4.2.2 Training Setups', 22)],
    facts: [
      ['AdamW', 'β₁=0.9、β₂=0.95，衰减 0.1', 'V3 主预算'],
      ['峰值预热', '2,000 步至 2.2×10⁻⁴', 'V3 4K 主训练'],
      ['全局批量日程', '3,072 → 15,360 序列在首 469B token', 'V3 批量渐升', v3('§4.2', 23)],
      ['固定全局批', '100.6M token', 'V4.1 全程', v41('§4.2.2', 22)],
    ],
  }),
  claim({
    id: 'deepseek-v3-context-cost', title: '用等 token 批分阶段扩窗，并把 GPU 时按阶段计费', domain: 'evaluation',
    constraint: '把 4K 窗一次拉到 128K，注意力和激活可能超内存。拿后训练模型的最终账单推断全项目投入，也会把研发与训练运行混在一起。',
    principle: '对固定形状，token 批量 B≈S×L。稠密注意力的计分工作量近似 S×L²=B×L。保持 B 可以稳定部分优化口径，注意力仍会随 L 变贵。GPU 时是 Σ 各 GPU 占用小时，与 FLOP、墙钟和现金记录各有边界。',
    mechanism: 'V3 先以 4K 训练，继承 V2 的 YaRN 扩窗思路，仅在解耦位置键的 RoPE 维度应用，并分 32K 与 128K 两次训练。报告表 1 逐项给出主训练、扩窗和后训练消耗。',
    implementation: '每次扩窗做 1,000 步，分别 1,920 和 480 条序列，学习率都为主训练末值 7.3×10⁻⁶，YaRN scale s=40。评估阶段表 3 的 MMLU 用五样本答案精确匹配，BPB 验证可减少不同 tokenizer 导致的直接 token loss 口径变化。',
    example: '以 32,768×1,920 与 131,072×480 相乘均得 62,914,560 token / 步。若单步 2,048 张 GPU 同时持续工作，2,664,000 H800 GPU 时除以 2,048 约等于 54.2 天，属于完全并发的估算。',
    tradeoff: '原报告 $2 每 H800 GPU 小时是租价假设。官方运行账本明确排除先前架构、算法与数据研究及消融。相同 GPU 时对不同 GPU、序列长度、运行退出规则和硬件利用率的解释有条件。',
    evidence: [v3('表 1 · Training costs', 5), v3('§4.3 Long Context Extension', 23), v3('表 3 · Base Models', 25)],
    facts: [
      ['主预训练', '2,664K H800 GPU·h', '仅 14.8T token 的正式主运行'],
      ['扩窗', '119K H800 GPU·h', '32K、128K 两个附加阶段'],
      ['后训练', '5K H800 GPU·h', '正式后训练'],
      ['合计与估价', '2,788K H800 GPU·h；$5.576M', 'GPU 时按 $2／小时估计，排除之前研究'],
      ['基础 MMLU', '87.1% EM', 'V3 Base，5-shot，与该表同协议', v3('表 3', 25)],
    ],
  }),
  claim({
    id: 'deepseek-checkpoint-stability', title: '故障恢复、激活重算和 loss 异常使用不同状态', domain: 'stability',
    constraint: '网络故障需要恢复参数及优化器历史，显存不足要重建中间激活，单纯从历史点重跑又可能复现同一 loss 尖峰。',
    principle: '恢复点是跨步持久状态，激活重算是一步内可重复子图。排查尖峰需要把数据批次、当时的路由选择、权重与数值舍入关联起来，才能决定重试同样的计算还是改变不稳定机制。',
    mechanism: '早期 DeepSeek LLM 异步写模型与优化器。V3 报告正式全程无不可恢复尖峰或回滚。V4 构建到单张量的激活重算，生产遇到尖峰时短回滚并启用延迟路由，再恢复常规模式。',
    implementation: 'V4 的 anticipate 路由预取第 t 步数据，用第 t−Δt 步权重做一次提前前向、缓存其专家索引，再用当前权重算表示和梯度。对 SwiGLU 的线性支做 [−10,10] 截断、门支上限 10。张量重算由 autograd 反向遍历找最小子图，合并共享存储的重算。',
    example: '每 5 分钟备份，故障均匀分布且瞬时写完时，平均丢约 2.5 分钟；发现相同 step 的 MoE 激活从 8 跳到 50 后，回滚本身不会限制它。激活截断可让线性支至多为 10。',
    tradeoff: '备份频繁增加 I/O，延迟路由在开启时多花相当于一次前向的资源，截断也改变模型可表达的幅度。报告披露预取策略与经验效果，自动检测阈值、可重复的全部恢复日志和生产存储读写开销仍缺。',
    evidence: [llm('§2.4 Infrastructures · asynchronous checkpoints', 6), v3('摘要 · Run Stability', 1), v4('§3.4.4 Extended Automatic Differentiation', 21), v4('§4.2.3 Mitigating Training Instability', 26)],
    facts: [
      ['点恢复间隔', '5 分钟', 'DeepSeek LLM 异步保存模型权重和优化器状态'],
      ['活动期间额外时间', '约 20% 墙钟', 'V4 预备路由开启时，已做通信重叠', v4('§4.2.3', 26)],
      ['SwiGLU 限幅', '线性分支 [−10,10]，门分支最大 10', 'V4 两个规格的整个训练', v4('§4.2.3', 26)],
    ],
  }),
  claim({
    id: 'deepseek-nsa-training', title: 'NSA 用三条稀疏分支从头训练，并按块组织内存', domain: 'context',
    constraint: '直接用稠密注意力先算所有分数再取 Top-k，稀疏输出的模型仍先付了大半成本。逐位置随机读取也容易把算力问题换成大量 HBM 访问。',
    principle: '用压缩表示找全局主题、用连续原始小块恢复精确细节、用滑窗保住邻域。设选中连续块数 n、块长 b，则细粒度只触及约 nb 个位置。共享同组查询的 K/V 读取能提高每字节计算量。',
    mechanism: 'NSA 对压缩、选择、滑窗三条注意力分支分别计算，再用 query 依赖门混合。对最近位置强保留，但因果可见性仍只允许历史。前反向都在同一稀疏布局训练。',
    implementation: '论文以 27B 总参数、3B 激活的 GQA+MoE 模型统一对照。压缩窗 32，步 16，选 16 个 64-token 块（含固定初始 1 块与局部 2 块），另有宽 512 的滑窗。Triton grid 按 GQA 与查询分组安排，KV 连续块载入 SRAM 后由组内多个 Q 复用。',
    example: '长度 8,192 时，选择分支最多直接看 16×64=1,024 个位置，另算压缩和局部。两分支可能覆盖同一 token，合计计算量应按各分支真实 tile 数，不能直接把覆盖位置数当 FLOP。',
    tradeoff: 'NSA 的稀疏模式速度与 GPU、头分组、序列长度和实现比较基线绑定。DSA 用单独可训练索引器在 V3.2 适配已有 MLA，生产路径另有章节。',
    evidence: [nsa('§3.2–3.4 · 三支、分块和图 3', 9), nsa('§4.1 Pretraining Setup', 10), nsa('§5.1 Training Speed · 图 6', 13)],
    facts: [
      ['实验模型', '27B 总量／3B 激活', 'NSA 对照的 GQA+MoE backbone'],
      ['压缩与选择', '窗 32、步 16；16×64 token 块；滑窗 512', '论文实验默认', nsa('§4.1', 10)],
      ['从头训练', '270B token，8K 长度', 'NSA 与全注意力对照', nsa('§4.1', 10)],
      ['训练算子提速', '9.0× 前向、6.0× 反向', '64K Triton 注意力算子相对 Triton FlashAttention-2，图 6', nsa('§5.1', 13)],
    ],
  }),
  claim({
    id: 'deepseek-dsa-indexer', title: 'V3.2 先教索引器找位置，再让主模型适应稀疏历史', domain: 'context',
    constraint: '已有稠密基座依赖完整历史。若随机初始化索引器后马上截成 Top-k，主模型会突然失去重要键，优化两个系统都很困难。',
    principle: '用主注意力作为软教师。对当前 query 把各头的注意力分布相加并 L1 归一得到 p；优化 KL(p∥softmax I)。部署期小索引器付较便宜的打分代价，主注意力只在候选位置运行。',
    mechanism: 'Lightning Indexer 以 ΣⱼwⱼReLU(qⱼ·kₛ) 对因果历史打分。稠密预热冻结主模型。稀疏阶段主模型用语言损失，索引器在交出的候选上用 KL，输入 detach 切断两条梯度。',
    implementation: 'V3.2 从已扩展到 128K 的 V3.1-Terminus 接续。第一阶段 1,000 步×16 条，学习率 10⁻³；第二阶段 15,000 步×480 条，学习率 7.3×10⁻⁶，每 query 只将 2,048 个 KV 给主注意力。MLA 以一条 latent 为所有 query 头共享。',
    example: '真值聚合注意力给三个历史位置 [0.1,0.7,0.2]，模型给 [0.4,0.2,0.4]。全量 KL 会显著惩罚第二位置概率过低。开始 Top-2 训练时只对选中位置重新归一，索引器和主干各自接收一条监督。',
    tradeoff: '主注意力降至约 O(Tk)，索引器朴素全历史打分仍是 O(T²) 且常数小。Top-k 选错会丢线索，故需比较同源长文本分布上的质量和整个训练流水线时间。',
    evidence: [v32('§2.1 Prototype of DSA；公式 1–2', 3), v32('§2.1.1 Continued Pre-Training；公式 3–4', 4)],
    facts: [
      ['稠密预热', '1,000 步×16 条 128K 序列，约 2.1B token', 'V3.2 只训练索引器', v32('§2.1.1', 4)],
      ['稀疏适配', '15,000 步×480 条 128K 序列，约 943.7B token', 'V3.2 主模型与索引器分别优化', v32('§2.1.1', 4)],
      ['主注意力候选', 'Top-2,048 个 KV', 'V3.2 稀疏阶段每 query', v32('§2.1.1', 4)],
      ['学习率', '10⁻³、7.3×10⁻⁶', 'V3.2 依次为预热、稀疏阶段', v32('§2.1.1', 4)],
    ],
  }),
  claim({
    id: 'deepseek-v4-context-parallel', title: 'V4 在百万窗口同时管理注意力压缩和序列并行', domain: 'systems',
    constraint: '长上下文激活无法让一张卡保存整条序列。压缩窗口在分片边界还需要两侧重叠或历史汇总，稀疏索引选中的键可能在远端。',
    principle: '先定义每条 query 依赖的最小状态。局部注意力只需要左边界的邻域，压缩全局分支传的是缩短后的状态，按序列切 query 后可共享稀疏位置。跳过高成本重算是显存、算力和通信三方平衡。',
    mechanism: 'V4 交错低比率压缩并稀疏选取的 CSA，与把长文大比例汇总的 HCA；另有细粒度滑窗。从 4K 经 16K、64K 到 1M，Flash 先用稠密注意力预热，再在 64K 引入稀疏机制和索引器热身。',
    implementation: 'V4 Flash 的 CSA 压缩率 4，选 512；HCA 压缩率 128，滑窗 128。Pro 的 CSA 选 1,024，其他这些率相同。上下文并行先传末尾 m 条未压缩 KV 到下一 rank，再 all-gather 各自压缩的条目，用融合 select-and-pad 把有效条目聚到前部。CSA 对各 query 显式传 top-k 索引。用 autograd 级别标注中间张量重算可避免整个注意力块重放。',
    example: '四张卡切一条 64K 序列，每卡约 16K query。局部窗 128 仅需前一分片尾部约 127 个键，压缩因子 128 时，全序列全局汇总约 512 条。稀疏选择流量还取决于各卡候选重合程度。',
    tradeoff: '大比例压缩减少远程状态，也可能丢掉小范围细节。上下文并行的稀疏索引、边界 mask 和缓冲生命周期必须与激活重算一致。线上 KV 存放策略单独按请求重放和容量衡量。',
    evidence: [v4('§2.3.1–2.3.3 · CSA、HCA 与 SWA', 11), v4('§3.4.3 Contextual Parallelism', 20), v4('§3.4.3 · all-gather, select-and-pad', 21), v4('§4.2.1 Model Setups', 24), v4('§4.2.2 Training Setups', 25)],
    facts: [
      ['训练阶段长度', '4K→16K→64K→1M token', 'V4 Flash、Pro 序列日程', v4('§4.2.2', 25)],
      ['Flash 稠密预热', '首 1T token', 'V4 Flash 注意力日程', v4('§4.2.2', 25)],
      ['CSA/HCA 压缩率', '4:1 与 128:1', 'V4 Flash 两注意力分支', v4('§4.2.1', 24)],
      ['Flash / Pro top-k', '512 / 1,024 个 KV 条目', 'V4 CSA，滑窗另计', v4('§4.2.1', 24), v4('§4.2.1', 25)],
    ],
  }),
  claim({
    id: 'deepseek-mhc-muon', title: '约束残差混合矩阵，按参数形状切分优化器', domain: 'stability',
    constraint: '多残差流的混合矩阵叠起来，一层只放大 3% 也会在几十层后明显改变尺度。矩阵型优化器还要看到完整矩阵轴，和按元素分片的优化器有不同依赖。',
    principle: 'mHC 对非负混合矩阵交替归一行列，使其近似双随机。理想情况下每行、每列和为 1，连续乘积仍在这个集合，谱范数≤1。Muon 则针对矩阵更新方向用近似正交化，归一更新 RMS 再乘学习率。',
    mechanism: 'mHC 将每位置残差扩成 4 条流，预测连接后执行 20 次 Sinkhorn-Knopp 迭代。V4 大多数矩阵用 Muon，embedding、预测头和 RMSNorm 用 AdamW。V4.1 研究了另一条 Sinkhorn 平衡更新用于嵌入与预测头，与 mHC 的残差混合位置不同。',
    implementation: 'mHC 论文融合映射、动态残差相乘和归一内核，重算部分张量并在 DualPipe 中错开通信。V4 的 Muon 用完整张量粒度做优化器分片，减少把一张二维更新矩阵在算子里跨 rank 重建的代价，报告用均衡分配控制显存冗余。',
    example: '两流矩阵 [[0.7,0.3],[0.3,0.7]] 反复混合时输入 [4,2] 得 [3.4,2.6]，总和 6 保持，差值缩小。每层把两流统一乘 1.03，60 层后共同分量会变成约原来的 5.89 倍。',
    tradeoff: '有限迭代只得到近似双随机，mHC 实验测到小于无约束 HC 但仍可偏离 1 的复合增益。多流激活和完整矩阵级优化增加内存/调度复杂性，需用端到端时间测量。',
    evidence: [mhc('§4.1–4.2 · 双随机约束与投影', 9), mhc('§5.4 Stability Analysis', 14), v4('§2.4 Muon Optimizer', 14), v4('§3.4.1 Efficient Implementation of Muon', 19), v41('§2.5 · Sinkhorn-Balanced Updates', 15)],
    facts: [
      ['残差扩张', '4 流、20 次 Sinkhorn-Knopp', 'V4 位置的 mHC 残差，Flash 与 Pro', v4('§4.2.1', 24), v4('§4.2.1', 25)],
      ['复合增益', '约 1.6 vs 近 3,000', 'mHC 论文 27B 示例，相对无约束 HC 的最大幅值', mhc('§5.4 · 图 7', 14)],
      ['Muon 超参', '动量 0.95、权重衰减 0.1、更新 RMS 0.18', 'V4 训练矩阵参数', v4('§4.2.2', 25)],
    ],
  }),
  claim({
    id: 'deepseek-engram-memory', title: 'Engram 让词组直接查表，查表和矩阵计算使用不同并行轴', domain: 'architecture',
    constraint: '让网络每次都用多层乘法复原常见词组耗算力。靠巨大查表扩大容量则受随机读取带宽、冲突和内存分片影响。',
    principle: '令 iₜ,h=hashₕ(xₜ₋ₙ₊₁…xₜ) mod Mₕ，每头只读少数行。多个哈希头可分散碰撞。把表值和动态隐藏状态比较后再门控，避免上下文不匹配时让静态记忆主导。',
    mechanism: 'Engram 先统一部分 token 表示，再用二元/三元短语哈希取得记忆，比较当前上下文向量与候选键，取门控后的输出并经过短卷积。MoE 用隐藏状态决定选择哪个专家，Engram 对给定 token 前缀可提前算出查表地址。',
    implementation: 'Engram-27B 从 72 路由专家减到 55，把参数放到 5.7B 表中，在第 2 和 15 层查表。V4.1 真正训练时按行切表，表副本之间再分优化器状态；整 local batch 提前取表，缓冲表梯度待骨干反向后发送给 owner。表值以 FP8 存和取，值与 scale 直接传给后续 GEMM。',
    example: '设有 1,000 万行、每行 256 个 FP8 数，裸表约 2.56 GB；制成 8 个均匀行分片，每设备约 320 MB。一次输入若查 16 行，只加载约 4 KB 主数据，远端消息粒度和热点仍会限制吞吐。',
    tradeoff: '哈希地址会碰撞，表预算能提高覆盖，也会加大通信和优化器占用。论文中 27B 对照控制激活量和数据顺序，报告的 V4.1 工程细节是另一个运行的实现。',
    evidence: [engram('§2.2–2.5 · N-gram、上下文门、系统效率', 6), engram('§4.1 Experimental Setup', 10), engram('表 1 · 同预算消融', 9), v41('§3.1.3 Engram', 18)],
    facts: [
      ['相同训练预算', '26.7B 总／3.8B 激活；262B token', 'Engram-27B 与 MoE-27B，激活量不含 token embedding', engram('表 1', 9)],
      ['路由与表容量', '72→55；5.7B 查表参数', 'Engram-27B 的重分配', engram('§4.1', 10)],
      ['查表位置', '第 2、15 层；最多 3-gram；8 个头；维度 1,280', 'Engram-27B 对照', engram('§4.1', 10)],
      ['训练表值精度', 'FP8 读取／存储', 'V4.1 的 Engram 实现，带 scale', v41('§3.1.3', 18)],
    ],
  }),
  claim({
    id: 'deepseek-v41-csa2', title: 'V4.1 分层复用查询候选，并管理跨级共享状态', domain: 'systems',
    constraint: '百万窗口若每层都独立扫描历史、生成索引与缓存 KV，计算、通信和存储一起增长。跨流水级复用又可能使不同时刻小批读到错误状态。',
    principle: '以一组层共享候选和状态，深层索引仅重排或复用候选，搜索上界从全部历史降到候选池。若共享源与消费者不在同一阶段，前传 payload 与反向梯度都要保持层和 microbatch 的一致性。',
    mechanism: 'V4.1-Flash CED 前 20 层构成因果编码，后 20 层解码。CSA2 有 Full、Reindex、Reuse 模式，先按 8 个位置一块粗筛，再在最多 2,048 块内精排至 512 个 KV。深层复用避免重复对全历史打分。',
    implementation: '训练侧以 shadow replica 表示跨级共享参数，原 owner 管更新/检查点，副本同步及梯度归集维持语义。共享张量经现有 P2P 通道随上下文并行一致分片，每 microbatch 到最后消费者用完后释放。模型从 64K 稀疏训练起步，34T token 后切到 1M。推理另用 bounded replay 回放局部状态。',
    example: '把 1,000,000 个历史位置限制到 2,048×8=16,384 个候选，再聚焦 512 个，第二轮只需考虑候选池。这个比例描述后级搜索范围，前级粗筛、局部注意力、模型其余算子仍有成本。',
    tradeoff: '上游候选遗漏可能传播给后层，缓存共享增加状态寿命和调度依赖。890 bytes/token 是持久全局 KV 的服务存储账本，不能当成训练激活或通信体积。',
    evidence: [v41('§2.3.2 Hierarchical Sparse Indexer', 11), v41('§3.1.2 Attention Sharing Training for CSA2', 18), v41('§4.2.1–4.2.2 · Shapes and Training Schedule', 22), v41('图 1 · Persistent Global KV Cache Bytes', 2)],
    facts: [
      ['模型形状', '20 层编码器＋20 层解码器，宽 5,120', 'V4.1-Flash backbone', v41('§4.2.1', 21)],
      ['索引池与精排', '2,048×8 个候选位置，精排 Top-512', 'V4.1 每 CSA2 层', v41('§4.2.1', 22)],
      ['训练窗切换', '64K→1M，在累计 34T token 时', 'V4.1，从头稀疏训练', v41('§4.2.2', 22)],
      ['持久全局 KV', '890 bytes/token', 'V4.1 部署口径，SWA replay 另计', v41('图 1', 2)],
    ],
  }),
  claim({
    id: 'deepseek-v41-vision-pretraining', title: 'DeepSeek-ViT 先在低分辨率学图文语义，再用文字目标学细节', domain: 'context',
    constraint: '把数百亿图片都从一开始以高分辨率训练，像素 I/O、视觉注意力和显存都会膨胀。仅做图文匹配又容易少训练小字、图表刻度与位置。',
    principle: '把全局图文相似度和局部可读性分成两个优化问题。对比阶段提高正确图文配对的分数，成本随图像网格上升。下一 token 训练使 OCR 和描述里的每个位置都能给编码器梯度。',
    mechanism: 'V4.1 的视觉编码器先以 SigLIP sigmoid 对比损失训练约 47B 图文对，在这步把输入上限限制到 224×224。第二阶段将 ViT 接到一个 4B MoE LLM，用文本标签、图表和 OCR 等数据做自回归微调，结束后丢掉这个临时 LLM，只保留 ViT。',
    implementation: '第二阶段消费 236B token，等比例缩放越界图像至报告的 544×544 到 1,344×1,344 分辨率范围，并沿用这套策略到后续多模态预训练。主模型所用 ViT 有 32 层、1,024 宽、16 头，patch 14；双层视觉投影接下游 5,120 宽骨干。编码器是单独初始化的训练链。',
    example: '正方形图像从 224 放大到 1,344 像素边长，在 14 像素 patch 的算术例里，从 16×16=256 个位置增到 96×96=9,216 个位置。高分辨率成本集中到第二阶段，可以让较小预算专门训练图表、公式等细节。',
    tradeoff: '对比阶段节省了像素算力，但低分辨率知识可能偏全局物体。后续生成式高分辨率训练需更多视觉内存、样本轮转与 CPU 预处理；图文对、预测 token 和整批 GPU 时使用不同单位。',
    evidence: [v41('§4.2.2 Vision Encoder Training', 23), v41('§4.2.1 Model Setups · vision encoder', 22)],
    facts: [
      ['视觉对比语料', '约 47B 图文对；上限 224×224 像素', 'DeepSeek-ViT 对比训练'],
      ['自回归视觉微调', '236B token，通过 4B MoE 临时 LLM', 'DeepSeek-ViT 二阶段，之后只保留编码器'],
      ['二阶段分辨率', '544×544 至 1,344×1,344 像素', '越界时保持宽高比缩放，正式多模态预训练沿用'],
      ['视觉骨干', '32 层、宽 1,024、16 头、14 像素 patch', 'V4.1-Flash 主训练用视觉编码器', v41('§4.2.1', 22)],
    ],
  }),
]
const deepseekDossier: OrganizationDossier = {
  id: 'deepseek',
  name: 'DeepSeek',
  thesis: '用数据质量确定算力配比，再用专家、低精度、并行和稀疏注意力共同压缩每个 token 的训练成本。V3、V4、V4.1 各自改变数据、目标、长序列和故障处理的边界。',
  readingOrder: [
  {
    "label": "deepseek-llm",
    "evidence": [
      {
        "sourceId": "deepseek-llm",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-moe",
    "evidence": [
      {
        "sourceId": "deepseek-moe",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-v2",
    "evidence": [
      {
        "sourceId": "deepseek-v2",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-v3",
    "evidence": [
      {
        "sourceId": "deepseek-v3",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-v3-insights",
    "evidence": [
      {
        "sourceId": "deepseek-v3-insights",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-dualpipe",
    "evidence": [
      {
        "sourceId": "deepseek-dualpipe",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-deepep",
    "evidence": [
      {
        "sourceId": "deepseek-deepep",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-nsa",
    "evidence": [
      {
        "sourceId": "deepseek-nsa",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-v32",
    "evidence": [
      {
        "sourceId": "deepseek-v32",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-mhc",
    "evidence": [
      {
        "sourceId": "deepseek-mhc",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-v4",
    "evidence": [
      {
        "sourceId": "deepseek-v4",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-engram",
    "evidence": [
      {
        "sourceId": "deepseek-engram",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "deepseek-v41",
    "evidence": [
      {
        "sourceId": "deepseek-v41",
        "locator": "完整原文 / 实现说明"
      }
    ]
  }
],
  modelIds: ['deepseek-v41-flash', 'deepseek-v4-pro-base', 'deepseek-v4-flash-base', 'deepseek-v32-cpt', 'deepseek-v3-base', 'deepseek-v2-base', 'deepseek-moe-16b', 'deepseek-llm-67b', 'deepseek-nsa-27b-research', 'deepseek-engram-27b-research'],
  stages: [
    { name: '早期小跑与数据配方', input: '多个版本的自有语料、OpenWebText2、不同规模的代理运行', objective: '固定算力拟合容量与数据量，并估计批量和学习率', trainable: '各尺度语言模型', output: '主训练的配方依据', evidence: [llm('§3.1–3.3 · Scaling Laws', 12)] },
    { name: 'V3 4K 主预训练', input: '14.8T token，逐文档 FIM 后按长度打包', objective: '自回归和 MTP，更新路由偏置并做轻量序列平衡', trainable: '主干、专家、路由和 MTP', output: '主训练骨干', evidence: [v3('§4.1–4.2', 22), v3('§4.2', 23)] },
    { name: 'V3 32K 和 128K 扩窗', input: '主训练检查点与长上下文样本', objective: '在解耦位置通道使用 YaRN 后依次适应两个长度', trainable: '继续训练模型', output: 'V3 Base 长上下文能力', evidence: [v3('§4.3 Long Context Extension', 23)] },
    { name: 'V3.2 索引器热身', input: 'V3.1-Terminus 128K 基座及同分布长样本', objective: '用稠密教师注意力分布监督索引器 KL', trainable: '仅 Lightning Indexer', output: '稠密模型与可用的稀疏位置评分器', evidence: [v32('§2.1.1 Dense Warm-up Stage', 4)] },
    { name: 'V3.2 稀疏持续预训练', input: '热身索引器和 128K 长数据', objective: '主模型 NTP；索引器单独用截断支持集上的 KL', trainable: '主模型与索引器，两条分离梯度路径', output: 'V3.2 稀疏基础检查点', evidence: [v32('§2.1.1 Sparse Training Stage', 4)] },
    { name: 'V4 从稠密向百万稀疏扩窗', input: '更长的数学、代码、科研文档和中期智能体数据', objective: '先短窗，再扩大序列并启用混合稀疏注意力', trainable: '骨干、专家、mHC、索引器和 MTP 各模块', output: 'V4 Flash / Pro Base', evidence: [v4('§4.1 Data Construction', 24), v4('§4.2.2 Training Setups', 25), v4('§4.2.2 Training Setups · Pro', 26)] },
    { name: 'V4.1 视觉编码器与稀疏多模态训练', input: '先单独训视觉编码器，再混合 7:1 的文本和多模态 token', objective: '64K 稀疏起步，在 34T 后切换百万长度，总量 45T', trainable: '视觉对齐组件、语言骨干、专家、CSA2 与 Engram', output: 'V4.1-Flash 多模态基座，另行后训练发布', evidence: [v41('§4.1 Data Integration', 21), v41('§4.2.2 Training Setups；Vision Encoder Training', 22), v41('§4.2.2 Vision Encoder Training', 23)] },
  ],
  claims: deepseekClaims,
  disclosures: [
    { field: 'Data mix 与逐来源清单', status: 'partial', detail: '公开改进方向、部分混合口径与总 token。语种/域采样表、逐来源重采样轮次和全量语料未披露。', evidence: [v3('§4.1', 22), v41('§4.1', 21)] },
    { field: '按样本注意力可见性', status: 'reported', detail: 'V3 主训练允许跨打包样本因果注意力，V3 SFT 与 V4/V4.1 预训练采用样本隔离。', evidence: [v3('§4.1', 22), v3('§5.1', 29), v4('§4.1', 24), v41('§4.2.2', 22)] },
    { field: '专家结构、门与平衡', status: 'reported', detail: 'V3 的专家数量、宽度、top-k、偏置、节点约束和轻量序列损失都有定位。', evidence: [v3('§2.1.2', 9), v3('§4.2', 22), v3('§4.2', 23)] },
    { field: 'FP8 与训练优化器精度', status: 'reported', detail: 'V3 量化尺度、分组和主权重/动量精度公开。', evidence: [v3('§3.3.2', 17), v3('§3.3.3', 18)] },
    { field: 'V3 生产并行和公开库', status: 'partial', detail: '主规格 PP/EP/DP 公开，四个开源仓库各有固定提交。实际训练内部框架的完整配置与所有版本组合仍缺。', evidence: [v3('§3.2', 12), pipe('README.md'), ep('README.md L169–177'), gemm('README.md L65–88'), mla('README.md L75–95')] },
    { field: '训练故障与恢复细节', status: 'partial', detail: '早期异步持久化与 V4 恢复算法可查，所有恢复日志、V4 回滚阈值与精确间隔未披露。', evidence: [llm('§2.4', 6), v4('§4.2.3', 26)] },
    { field: 'V3 成本边界', status: 'reported', detail: '表 1 分开主训练、扩窗和后训练时数，研发、试算和消融费用未包含。', evidence: [v3('表 1', 5)] },
    { field: 'V3.2 持续预训练阶段', status: 'reported', detail: '公开两阶段来源、目标、冻结/梯度路径、学习率、批长、步数和 token 量。', evidence: [v32('§2.1.1', 3), v32('§2.1.1', 4)] },
    { field: 'V4.1 GPU 时数与运维成本', status: 'unreported', detail: '报告公开 45T token 与序列/批日程，完整训练 GPU 时和成本明细未列出。', evidence: [v41('§4.2.2', 22)] },
  ],
  sources: ['deepseek-llm', 'deepseek-moe', 'deepseek-v2', 'deepseek-v3', 'deepseek-v3-insights', 'deepseek-dualpipe', 'deepseek-deepep', 'deepseek-deepgemm', 'deepseek-flashmla', 'deepseek-nsa', 'deepseek-v32', 'deepseek-mhc', 'deepseek-engram', 'deepseek-v4', 'deepseek-v41'],
}

const q1 = (locator: string, page: number) => cite('qwen1', locator, page)
const q2 = (locator: string, page: number) => cite('qwen2', locator, page)
const q25 = (locator: string, page: number) => cite('qwen25', locator, page)
const q3 = (locator: string, page: number) => cite('qwen3', locator, page)
const q25vl = (locator: string, page: number) => cite('qwen25-vl', locator, page)
const q3vl = (locator: string, page: number) => cite('qwen3-vl', locator, page)
const q25omni = (locator: string, page: number) => cite('qwen25-omni', locator, page)
const q3omni = (locator: string, page: number) => cite('qwen3-omni', locator, page)
const q35omni = (locator: string, page: number) => cite('qwen35-omni', locator, page)

const qwenClaims = [
  claim({
    id: 'qwen-quality-filters', title: '用质量、去重和覆盖率控制同一份数据预算', domain: 'data',
    constraint: '原始网页的样本数量容易被重复模板、高流量域或单一语种抬高。预训练消耗的是 GPU 能看到的 token，重复文档也会消耗相同乘加。',
    principle: '归一化后的精确 hash 删除相同字符串。近重复把文档视为 shingles 集合，用 MinHash 估计 Jaccard 交并比，LSH 先找候选减少全量比对。过滤与重新采样改变训练分布，并补入稀缺领域。',
    mechanism: 'Qwen 首版 HTML 抽取后做语言识别、精确/模糊去重、规则+多个模型筛滤，再抽样人工复核并上采样优质来源。早期预训练掺入多任务指令；报告对已报基准的指令子集做 13-gram 重叠筛查。',
    implementation: 'Qwen2 通过扩语种、代码/数学与增强过滤，将约 3T 迭代成 7T。放宽阈值可得到 12T，但报告的实验没有明显改善；大规格选 7T，0.5B 采用 12T，MoE 从现有稠密基座再吃 4.5T。指标最好与模型尺寸、数据阈值、训练轮数绑在一起读。',
    example: '假设每个文档的 shingles 数相近，两个文档交集 70、并集 100，Jaccard 是 0.70。选择 0.65 的阈值会把它们列入近重复候选。这个值仅演示决策，Qwen 的生产阈值在这些报告中未列出。',
    tradeoff: '过强的规则可能连低资源语种、模板化但权威的教材或 API 文档一起删。13-gram 检查的披露范围限于相应指令子集及已报任务，数据污染评估还要考察文档级传播与改写。',
    evidence: [q1('§2.1 Pretraining Data', 5), q1('§2.1 · n-gram overlap', 6), q2('§3.1 Pre-Training Data', 6)],
    facts: [
      ['相交筛查', '13-gram', 'Qwen 首版，报告评估任务的指令样本', q1('§2.1', 6)],
      ['大稠密语料', '约 7T token', 'Qwen2 大于 0.5B 的稠密模型', q2('§3.1', 6)],
      ['小模型宽筛语料', '12T token', 'Qwen2-0.5B 采用的版本', q2('§3.1', 6)],
      ['语言覆盖', '约 30 种', 'Qwen2 预训练数据所支持的语言', q2('§3.1', 6)],
    ],
  }),
  claim({
    id: 'qwen-instances-and-synthetic', title: '用实例标签混合领域，并用前代模型补足稀缺数据', domain: 'data',
    constraint: '只按网站归类会掩盖站内有价值内容，训练语料还要覆盖 PDF、长尾语言、数学/code 的特定形式。',
    principle: '令 x 有标签向量 z(x)，采样权重 w(z) 可细化到样本，不必把整站统一加权。根据代理模型在多个独立验证集的表现调 w，可以在固定总量 D 内替换重复梯度为稀缺梯度。',
    mechanism: 'Qwen2.5 让 Qwen2-Instruct 多维给网页打分，将电商、社交、娱乐的过量分布下调，提升科技与学术；用专门数学、代码数据和生成样本补领域。Qwen3 先用 VL 读 PDF 类内容，再让文本模型整理识别结果。',
    implementation: 'Qwen2.5 的生成模型包含 Qwen2-72B-Instruct 与 Qwen2-Math-72B-Instruct，用通用与数学奖励模型复筛。Qwen3 的数学、代码和多领域生成来自 Qwen2.5、Math、Coder，格式包括教材、问答、指令、代码片段。标注教育价值、学科、领域与安全后，用小代理跑大量实例级混合消融，再给生产阶段配置批次。',
    example: '若某站 100 页里只有 10 篇可验证的教程，把整站采样权重乘 4 会同步放大另外 90 页。若仅给教程乘 4，教程在该站候选权重占 40/(40+90)≈30.8%，仍可保留其他样本。',
    tradeoff: '教师打分会放大偏好，OCR 还可能改变公式和版面顺序。报告公开生成/筛选角色和千亿级到万亿级口径，实例级权重、精确阈值、各语言去重后的训练轮次仍有缺口。',
    evidence: [q25('§3.1 Pre-training Data', 3), q25('§3.1 · Better data mixture', 4), q3('§3.1 Pre-training Data', 4)],
    facts: [
      ['Qwen2.5 语料', '18T token', '对比 Qwen2 的 7T', q25('§3.1', 4)],
      ['Qwen3 标签覆盖', '超过 30T token', '数据标注范围，按样本供混合消融', q3('§3.1', 4)],
      ['语言和方言', '29 → 119', 'Qwen2.5 到 Qwen3 数据覆盖', q3('§3.1', 4)],
      ['PDF 识别产出', '万亿级 text token', 'Qwen3 报告称由识别与清洗获得', q3('§3.1', 4)],
    ],
  }),
  claim({
    id: 'qwen-tokenizer-spending', title: '分词决定一页内容要花多少训练 token', domain: 'data',
    constraint: '中英文、长尾文字与代码共享同一个 tokenizer，等 token 数下可见字符量和学习信号不同。大词表也会变大输入表和输出头。',
    principle: 'byte-level BPE 先把输入落到字节，再用学得的常见相邻单元 merge 规则折叠。长尾符号即使没有整字词条，也能通过字节拆分表示。相同序列长度下，常见组合用更少位置表示就能容纳更多内容。',
    mechanism: '首版以 tiktoken 的 cl100k_base 为起点增补中文和其他语种，数字逐位切。Qwen2 的普通词项基本沿用，分布式训练为 embedding 配额对齐。Qwen2.5 扩控制 token 以容纳工具等格式，Qwen3 报告总词表 151,669。',
    implementation: '分清普通词、控制 token、embedding 物理槽与输出头权重是否绑定。Qwen3 0.6B、1.7B、4B 报告绑定输入输出；8B、14B、32B 分开。比较 BPB 或原字符/字节吞吐时保持同一原始文本。数字逐位切分也会提高某些长数字串的占用。',
    example: '假设编码后同一语言文档由 250 token 降到 200，固定 4,000 token 能装 20 篇而原来 16 篇。若添加 8,000 行、隐藏宽 4,096，单张未绑定的 BF16 表新增约 65.5 MB 权重，优化器另算。',
    tradeoff: '大词表可能更快覆盖语义，却提高最后一层 logits 和许多低频行的训练成本。评估时应同时看同语种压缩率、内容量、分词边界和任务质量。',
    evidence: [q1('§2.2 Tokenization；图 3', 6), q2('§2.1 Tokenizer', 3), q25('§2 Architecture & Tokenizer', 3), q3('§2 Architecture；表 1', 3)],
    facts: [
      ['初代词表', '约 152K 条', '首版扩大后的 BBPE', q1('§2.2', 6)],
      ['普通词与控制项', '151,643＋3', 'Qwen2 逻辑词表', q2('§2.1', 3)],
      ['控制项增加', '3 → 22 项', 'Qwen2 到 Qwen2.5', q25('§2', 3)],
      ['Qwen3 词表', '151,669 条', 'Qwen3 BBPE', q3('§2', 3)],
    ],
  }),
  claim({
    id: 'qwen-early-optimization', title: '首版公开 AdamW、批大小和混合精度，由此可复核早期训练步', domain: 'optimization',
    constraint: '从头训练要同时处理随机梯度噪声、深层残差的尺度传播和半精度下的动态范围。批统计与学习率的组合决定训练步安全吗。',
    principle: 'AdamW 用过去梯度与平方梯度形成估计 m、v，更新形如 θ←(1−ηλ)θ−ηm̂/(√v̂+ε)。增大 B 通常降低均值梯度的噪声，余弦衰减使后期修改更细。RMSNorm 保留方向、把均方根拉到可用尺度。',
    mechanism: '初代把文档 shuffle、拼接后切成 2,048 token，并用 FlashAttention 控制显存。残差层走 pre-norm，QKV 仍有 bias，RoPE 的逆频率为 FP32，主要训练用 BF16 混合精度。',
    implementation: '1.8B、7B、14B 表列 4M token/批、峰值 3.0×10⁻⁴。AdamW β₁=0.9、β₂=0.95、ε=10⁻⁸，学习率余弦衰到峰值的 10%。14B 列 40 层、宽 5,120 和 40 头，稠密 SwiGLU FFN 的中间宽度目标约为原隐藏维度 8/3。Qwen3 后来改变了 QKV 和稳定性做法。',
    example: '若 14B 以恒定且精确的 4,000,000 个有效 token/步处理 3T token，算术估计约 750,000 个更新步；打包 padding、倍数对齐及恢复重跑可使实际步不同。峰值的 10% 是 3×10⁻⁵。',
    tradeoff: 'FP32 逆频率提高位置角度的数值准确性，仍须用更长训练数据建立长距离行为。Qwen1 配方不足以填补 Qwen3 的生产峰值、真实步数或优化器分片格式。',
    evidence: [q1('表 1；§2.3 Architecture；§2.4 Training', 7), q3('§2 Architecture · QK-Norm', 3)],
    facts: [
      ['训练上下文', '2,048 token', '首版 Qwen'],
      ['优化器', 'AdamW，β₁ 0.9、β₂ 0.95、ε 10⁻⁸', '首版 Qwen'],
      ['批与峰值', '4M token／批；3×10⁻⁴', '首版 Qwen 表 1 的三个规格'],
      ['14B 训练用量', '3.0T token', '首版 Qwen 14B 表 1'],
      ['精度', 'BF16 混合精度；RoPE 逆频率 FP32', '首版 Qwen'],
    ],
  }),
  claim({
    id: 'qwen-upcycling-experts', title: '从稠密 FFN 切出 MoE 专家，再打破复制对称性', domain: 'architecture',
    constraint: '从零训练大 MoE 代价高。直接把同一个稠密 FFN 整份复制给每个专家，早期专家多样性低，也限制专家宽度。',
    principle: 'SwiGLU 的中间维度可重新排序。若在 gate/up 同时换中间通道顺序，并在 down 执行对应逆排列，整份稠密映射保持等价。之后沿中间轴切小组并部分重初始化，可复用结构又分化专家。',
    mechanism: 'Qwen2 以稠密 FFN 参数做 upcycling。按 ⌈n×hE/hFFN⌉ 复制所需份数，在每份复制内部洗牌中间通道，再按 hE 抽取专家并丢掉剩余维度。对每个小专家随机重建 50% 参数。',
    implementation: '57B-A14B 起点是 Qwen2-7B，保持 28 层与 d=3,584，原中间宽 18,944，专家宽 2,560。每层 64 个路由、8 个共享、每 token 选 8 个可路由，另有 4.5T token 的持续训练。共享专家和路由专家的参数都影响总模型口径。',
    example: '若同样的 64 个路由专家全部按报告规则由 18,944 通道稠密 FFN 切、每个 2,560 通道，需 ⌈64×2560/18944⌉=9 份副本。该算数只针对 64 路由专家示意。改变共享专家的初始化路径会改变实际复制计划。',
    tradeoff: '部分重初始化会暂时改变已学函数，需要持续训练找回效果。更丰富的专家组合会带来 token 重排、负载不均和分布式通信，不能从 14B 激活量直接读出墙钟速度。',
    evidence: [q2('§2.2.2 · Expert Initialization；表 1', 5), q2('§3.1 Pre-Training Data', 6)],
    facts: [
      ['来源和结果', '7B 稠密 → 57B 总、14B 激活', 'Qwen2 旗舰 MoE'],
      ['专家数', '64 路由＋8 共享，Top-8 路由', 'Qwen2-57B-A14B 每层'],
      ['专家中间维度', '2,560', 'Qwen2-57B-A14B 单专家'],
      ['重初始化', '50%', '每个细粒度专家的参数'],
      ['持续训练', '4.5T token', '接续 7B 稠密基座之后', q2('§3.1', 6)],
    ],
  }),
  claim({
    id: 'qwen-scale-hyperparameters', title: '在稠密与 MoE 小跑上分别拟合批量和学习率', domain: 'optimization',
    constraint: '同一套步长搬到更深模型可能让更新不稳定。MoE 的总参数、激活参数、全局批和每专家局部批不同，强行共享单一超参曲线会漏掉路由噪声。',
    principle: '对候选规模 N、数据量 D，测损失曲面 L(N,D,η,B)。先在小预算训练上找到最优的 η、B，再用这些点拟合可外推的关系。MoE 要把不同的总专家规模与每 token 计算量作为独立量读。',
    mechanism: 'Qwen2.5 扫描 44M 到 14B 的稠密模型、44M 到 1B 激活参数的 MoE，配合 0.8B 到 600B token，拟合最优学习率与批量及训练末损失。再以拟合估计与 72B、14B 稠密档性能接近的 MoE 配置。',
    implementation: 'Qwen3 继续做此类代理实验，增加通识、推理和长窗三个阶段的条件。生产策略按 dense / MoE 及阶段分别预测，不同序列长度的全局 token 批与每设备序列数应同时记录。公开报告给了方法和代理范围，未写每个生产版本实际 η/B 的完整表。',
    example: '在 0.8B token 短跑，两个批为 100K 与 200K token，分别约 8,000 和 4,000 步。若同时比较相同 step 数，后者已看过两倍语料，不再是固定用量扫描。可先固定算力或有效 token 统计。',
    tradeoff: '曲线外推容易因突然改变路由格式、数据比例、长窗构成或网络拥塞失效。公开的小跑区间可以帮助复现实验方法，生产模型的 batch/peak 仍需单独证据。',
    evidence: [q25('§3.2 Scaling Law for Hyper-parameters', 4), q3('§3.2 Pre-training Stage · HP predictions', 4)],
    facts: [
      ['稠密小跑范围', '44M–14B 参数', 'Qwen2.5 超参拟合'],
      ['MoE 小跑范围', '44M–1B 激活参数', 'Qwen2.5 超参拟合'],
      ['数据扫描范围', '0.8B–600B token', 'Qwen2.5 实验语料规模'],
      ['分阶段调参', '3 个预训练阶段', 'Qwen3 学习率与批量策略拟合', q3('§3.2', 4)],
    ],
  }),
  claim({
    id: 'qwen3-staged-36t', title: '通识、推理和长窗给同一骨干不同数据与更新幅度', domain: 'optimization',
    constraint: '从第一步就把高比例长序列混进全部数据，计算会向少量文档倾斜；全程按通用网页混合，又让代码、数学和长距离联结样本出现不足。',
    principle: '写成分阶段损失 Lₛ=Eₓ∼pₛ CEθ(x)。换混合 pₛ 让梯度集中到阶段目标；同步降低 η 减少大步修改已有能力。固定每个阶段的序列长度有助于定位计算与数据策略带来的变化。',
    mechanism: 'Qwen3 S1 用 119 种语言/方言通识语料学语言和知识，S2 提高 STEM、代码、推理、合成料并加快学习率衰减，S3 用长文本扩大实际训练窗。',
    implementation: 'S1 超过 30T，S2 约 5T，均为 4,096 token 形状。S3 数千亿 token、长 32,768；其中 75% 长 16,384–32,768，25% 长 4,096–16,384。按总约 36T 阅读三项近似数，避免倒推一个精确的独立阶段 token 量。',
    example: '举例在 1,000 条长窗样本的队列里按 75/25 放 750 条长文和 250 条中长文。若长文平均 24K、中长文平均 10K，有效 token 约 18M 对 2.5M，长文的 token 权重约 88%。这个计算展示按样本与按 token 的区别。',
    tradeoff: '阶段最后表现同时受数据、学习率和上下文位置外推影响。保持中长文可帮助短任务能力，但会占用扩窗预算。阶段核对需注明抽样分母、有效 token 和最终评估窗口。',
    evidence: [q3('§3.1 Pre-training Data', 3), q3('§3.2 Pre-training Stage', 4)],
    facts: [
      ['骨干总量', '约 36T token', 'Qwen3 系列基础训练', q3('§3.1', 3)],
      ['S1', '>30T token，4,096 长度', '通识阶段', q3('§3.2', 4)],
      ['S2', '约 5T token，4,096 长度', '推理强化阶段', q3('§3.2', 4)],
      ['S3', '数千亿 token，32,768 长度', '长窗阶段', q3('§3.2', 4)],
      ['长语料长度分布', '75% 为 16,384–32,768；25% 为 4,096–16,384', 'Qwen3 S3 文本长度区间', q3('§3.2', 4)],
    ],
  }),
  claim({
    id: 'qwen3-moe-and-qknorm', title: 'QK-Norm 管住注意力尖峰，MoE 用全局批量做平衡', domain: 'stability',
    constraint: '若 q、k 的模长突然变大，softmax 的对数分数拉开会产生极尖的注意力。每序列强制专家均匀也会阻碍专家按语言或领域分工。',
    principle: '在 q·k/√d 里模长和夹角都影响结果。分别归一 q/k 会降低仅由长度放大引起的尖峰。路由负载可用全局批累计，让同域序列的偏好在更大批次里互相平衡。',
    mechanism: 'Qwen3 从 Qwen2/2.5 的 QKV bias 路线切到无 QKV bias 加 QK-Norm。MoE 保留细分专家，去掉共享专家，使用 global-batch load balancing loss 鼓励专精。',
    implementation: 'Qwen3 30B-A3B 为 48 层、Q/KV 32/4，235B-A22B 为 94 层、64/4，两档均 128 专家取 8。GQA 将多个 query 头共享同一个 KV，能够节约缓存；QK-Norm 作用在实际算分前。报告未给专门生产路由容量因子和每专家统计阈值。',
    example: '若语料 A 与 B 各 100 个 token，A 全给专家 0，B 全给专家 1，则逐样本看是 100:0 与 0:100，而全局批是 100:100。这个极端例子说明全局统计如何允许序列专精，真实负载还受 GPU expert placement 影响。',
    tradeoff: '全局均衡可容忍局部细分，单步某设备仍可能延迟。共享专家取消后通用能力需由共享主干与路由专家承担；实验比较应固定激活量、参数及语料。',
    evidence: [q3('§2 Architecture；表 1–2', 3), q2('§2.2.1 · Grouped Query Attention', 4)],
    facts: [
      ['路由稀疏度', '128 个中激活 8 个', 'Qwen3 两档 MoE，每 token'],
      ['30B-A3B', '48 层；32/4 Q/KV 头', 'Qwen3 表 2'],
      ['235B-A22B', '94 层；64/4 Q/KV 头', 'Qwen3 表 2'],
      ['共享专家', '0 个', 'Qwen3 MoE 的架构变化'],
    ],
  }),
  claim({
    id: 'qwen-context-vocab', title: '把 32K 训练窗口和 128K 推理外推分开记', domain: 'context',
    constraint: '长输入既要模型学会跨远距离聚合，也要求位置编码在超出训练区间时仍可用。若只扩大配置，软最大权重可能乱转，长文质量会退化。',
    principle: 'RoPE 的第 i 对通道用角度 p·θ⁻²ⁱ⁄ᵈ。调大 θ 会让部分频率旋转更慢；相对位置的有效范围扩大。DCA 通过区分同块和跨块的相对位置模式组织长文，YaRN 为外推重新分配位置尺度及注意力温度。',
    mechanism: 'Qwen2 和 Qwen3 先 4,096 训练，再以 32,768 token 做实质继续预训练，拉大 RoPE base；YaRN + DCA 用于扩展推理。Qwen2.5-Turbo 有自己的长训练日程，到 262,144 后再外推到约百万。',
    implementation: 'Qwen2.5 常规模型 base 10,000→1,000,000。Turbo 32,768→65,536→131,072→262,144，base 10,000,000；各段混 40% 当期最大长度与 60% 更短序列。Qwen3 表与正文给出 32K/128K 版的推理能力及总体方法，实际部署要读模型各自的窗口。',
    example: '训练窗 32,768 再 4 倍外推得到 131,072。若取一对角标 2i/d=1/2，base 从 10,000 到 1,000,000 则该对逆频率从 0.01 变为 0.001，同距离旋转幅度降为十分之一。最高频率对不按这个倍数变。',
    tradeoff: '外推可能保留短文样本易检索，却在多跳、跨段或长生成出现错误。需要按训练窗口、推理窗口、生成预算和推理配置读指标。',
    evidence: [q2('§3.2 Long-Context Training', 6), q25('§3.3 Long-context Pre-training', 4), q3('§3.2 Pre-training Stage', 4), q3('表 1–2 · Context Length', 3)],
    facts: [
      ['后段训练', '4,096→32,768 token', 'Qwen2、Qwen3，以及 Qwen2.5 常规扩窗路径', q2('§3.2', 6), q3('§3.2', 4), q25('§3.3', 4)],
      ['RoPE base', '10,000→1,000,000', 'Qwen2 与 Qwen3 长窗训练', q2('§3.2', 6), q3('§3.2', 4)],
      ['Turbo 训练上限', '262,144 token；base 10,000,000', 'Qwen2.5-Turbo 末段', q25('§3.3', 4)],
      ['Turbo 配比', '40% 当期最大长度＋60% 短序列', 'Qwen2.5-Turbo 各步扩窗数据配置', q25('§3.3', 4)],
    ],
  }),
  claim({
    id: 'qwen-evaluation-budgets', title: '同协议比较基础模型，把激活、总量和训练时数拆开', domain: 'evaluation',
    constraint: '比模型强弱经常把接近的名字和不同 stage 混用，例如拿 Base 对 Instruct，或把 one-shot 与思维链结果直接比较。激活参数也容易被误读成 GPU 小时。',
    principle: '将评估记录为有阶段和协议的函数 s(model, checkpoint, data, prompt, decode)。维持测量协议可判断相对效果。MoE 的 N_active 主要关联 token 路径矩阵乘，N_total 另决定完整权重与优化器，墙钟受 EP、网络与视觉分支等开销。',
    mechanism: 'Qwen3 §3.3 在同一流水线比较 Qwen2.5 与一组 Base，样本提示、CoT 或代码运行规则按任务分开。有同代对照，也有跨代数据和架构同时变化的结果。',
    implementation: '以同报告的 Qwen3-235B-A22B-Base 和 Qwen2.5-72B-Base 为例，先按上下文、提示和数据集读表，再看激活参数比和备份全量比。长上下文另查附录 RULER 16K/32K/64K/128K 的可用性能，标注 thinking/non-thinking，避免把检测到的上下文上限等同于可靠性。',
    example: '同样 1T token 下，按激活量做矩阵粗略代理，22/72≈30.6%。同为 BF16 存储完整权重的比例是 235/72≈3.26 倍。两数来自不同预算轴，都不能替代实测 H800／其他 GPU 时数。',
    tradeoff: '跨代比较同时改变数据用量、筛选、优化及架构。高速比也要声明训练或部署场景。Qwen3 报告描述优势，但无足够配置与整账复算预训练成本。',
    evidence: [q3('§3.3 Pre-training Evaluation', 4), q3('§3.3 · Evaluation Results', 5), q3('表 3 · Base comparison', 6), q3('附录 B · 表 23 Long Context', 23)],
    facts: [
      ['Qwen3-235B-A22B Base MMLU', '87.81%', '五样本，Qwen3 原报告同协议', q3('表 3', 6)],
      ['Qwen3-235B-A22B 参数口径', '235B 总／22B 激活', 'Qwen3 Base 所用架构', q3('§2', 3)],
      ['同代激活开销比较', '约 1/5 激活参数', '相同预训练数据下 MoE 与 Qwen3 稠密模型的相近表现，报告概括', q3('§3.3', 5)],
      ['RULER 长窗口长度', '16K、32K、64K、128K', 'Qwen3 附录，另列短窗口指标', q3('表 23', 23)],
    ],
  }),
  claim({
    id: 'qwen-vl-image-budget', title: '动态分辨率将像素预算转为视觉 token 与显存预算', domain: 'context',
    constraint: '把每张图压成同尺寸容易抹掉文档小字、细线和空间布局。原尺寸送进全局 ViT，又会让高分辨率样本拖慢整个并行步。',
    principle: '对高 H、宽 W 的图以 patch stride p 下采样，视觉网格约为 H/p×W/p。merger 合并相邻 2×2 网格后，LLM 只收原来约 1/4 个视觉 token。局部窗口将 ViT 每图的二次注意力拆成许多定长块。',
    mechanism: 'Qwen2.5-VL 将高宽调整到 28 的倍数，用步长 14 的 patch、2D-RoPE、窗口注意力和 MLP merger。视频还可按样本改变采帧率，避免每秒固定接收大量重复帧。',
    implementation: 'ViT 负责保空间网格，merger 将四个相邻位置对齐成 LLM 隐宽后拼进输入序列。按 LLM 看到的最终序列长动态打包，前两段填到 8,192，长阶段到 32,768。论文以 LLM 负载为优先，ViT 参数较少且窗口化，GPU 间的图像像素负载仍可能不同。',
    example: '一张 560×280 图先形成 40×20=800 个 patch，然后合并成 20×10=200 个 LLM 视觉 token。分辨率两轴翻倍令视觉 token 增至 800。若同一序列还需容纳 1,000 个文本 token，图像变化会把总输入从 1,200 提高到 1,800。',
    tradeoff: '窗口减少编码开销及重猜分辨率的失真。将图像压给 token 预算仍会丢小目标，动态 batching 要同时跟踪 pixels、视觉 token、文本 token 与有效 label 数。',
    evidence: [q25vl('§2.1 Model Architecture · ViT 与 Merger', 3), q25vl('§2.1.1 Vision Encoder', 4), q25vl('§2.2.2 Training Recipe · Dynamic Packing', 8), q3vl('§2 Model Architecture · Merger', 3)],
    facts: [
      ['图像尺寸对齐', '高宽为 28 的倍数', 'Qwen2.5-VL 训练和推理'],
      ['图像块步幅', '14 像素', 'Qwen2.5-VL vision encoder'],
      ['视觉合并', '2×2 → 1 token', 'Qwen2.5-VL / Qwen3-VL MLP merger', q25vl('§2.1 Model Architecture', 4), q3vl('§2 Model Architecture', 3)],
      ['动态打包', '前期 8,192；后期 32,768 token', 'Qwen2.5-VL LLM 训练序列', q25vl('§2.2.2', 8)],
    ],
  }),
  claim({
    id: 'qwen-vl-stage-gates', title: '先固定语言空间做视觉对齐，再解冻联合优化', domain: 'optimization',
    constraint: '随机接入尚未校准的视觉特征，语言骨干收到的梯度很大，易同时改变原有语言能力。一直冻结则让上游无法为复杂跨模态任务重组表示。',
    principle: '在 θLLM 固定时只学投影或视觉编码器，让输入分布靠近已知的隐藏空间。对齐后再解除优化变量限制，让上游和下游共同降低多模态损失。',
    mechanism: 'Qwen2.5-VL 以 DataComp 和自有数据从头训练 ViT 初始化，再用图片描述、视觉知识和 OCR 对齐时只更新 ViT。Qwen3-VL 以 SigLIP-2 做分辨率继续训练，但进入对齐 S0 时只更新 merger。',
    implementation: '2.5-VL 三阶段 1.5T/2T/0.6T、8,192/8,192/32,768。Qwen3-VL 让 S0 67B token、8,192，只更新 merger；S1 约 1T、8,192；S2 约 1T、32,768；S3 100B、262,144，后三段更新全参。观察每段文本 loss 与图像 OCR / VQA 的验证切片。',
    example: '若 merger 的最后一层将视觉向量变到 4,096 维，先训练它把截图读数投到语言骨干可识别的表示。随后解冻，可以让 ViT 保留数字字形，并让 LLM 头适应从多图找答案。',
    tradeoff: '冻结主干成本低、能保住原语言能力，受既有特征表达限制。全参适配成本高并可能扰动既有语言技能，按文本、短图文和长视频分别监控比只汇总 loss 更有解释力。',
    evidence: [q25vl('§2.2.2 Training Recipe · 表 2', 8), q3vl('§3.1 Training Recipe · 表 1', 4), q3vl('§3.1 · S2 与 S3', 5)],
    facts: [
      ['2.5-VL 预训练预算', '1.5T / 2.0T / 0.6T token', '视觉、联合、长窗三阶段'],
      ['3-VL 对齐阶段', '67B token，8,192 长度', '仅训 merger，冻结 ViT 与 LLM', q3vl('表 1 · S0', 4)],
      ['3-VL 中间全参阶段', '约 1T＋约 1T token，8,192 与 32,768 长度', 'S1/S2 全参', q3vl('表 1 · S1–S2', 4)],
      ['3-VL 超长阶段', '100B token，262,144 长度', 'S3 全参', q3vl('表 1 · S3', 4)],
    ],
  }),
  claim({
    id: 'qwen-vl-rope-and-deepstack', title: '用三轴位置编码、显式时间和多层视觉注入表达结构', domain: 'context',
    constraint: '展平图像网格会丢行列关系。如果用帧序号作时钟，同一动作以不同采样率输入会有不同时间间隔。只取 ViT 最末特征也会丢一些纹理与布局。',
    principle: 'RoPE 的 t、h、w 接收时间、行、列坐标。同模态文本把三轴同步为一维索引。让各轴都见到一部分高/低频通道可同时表达相邻变化与长期关系。沿模型深度把视觉残差加回，可在上下文长度不变时补细节。',
    mechanism: 'Qwen2.5-VL 把视频帧按真实时间差映射到 MRoPE t 轴。Qwen3-VL 把三轴的频率交错分配，并将显式 timestamp token 放在视频时域 patch 前；DeepStack 从三层视觉特征投影到前三层 LLM 的对应位置。',
    implementation: 'Qwen3-VL 训练时间码使用秒和时分秒两种格式。主 merger 合并 2×2 后输入骨干，DeepStack 各额外 merger 将同位置的三个中间特征投到对应 LLM 隐宽，逐层做残差相加。较长视频还通过数据抽样控制帧数和每帧预算。',
    example: '1 FPS 与 4 FPS 的视频，发生于第 3 秒的事件分别落在第约 3 与 12 个采样间隔。绑帧号看似不同，时间戳均可写为 3.0 seconds。给前三层同位置隐藏状态相加，token 长度仍为原来的 L。',
    tradeoff: '显式时间戳消耗输入 token，需要足够跨采样率数据。频谱交错必须与设备端 rotary 实现相符。DeepStack 使前反向要保留多个 ViT 中间状态，显存和通信随分布策略变化。',
    evidence: [q25vl('§2.1 · Multimodal Rotary Position Embedding Aligned to Absolute Time', 5), q3vl('§2.1 Interleaved MRoPE', 3), q3vl('§2.2 DeepStack；§2.3 Video Timestamp', 4), q3vl('§5.12.2 · DeepStack ablation', 24)],
    facts: [
      ['位置坐标', '时间 t、高 h、宽 w', 'Qwen2.5-VL 与 Qwen3-VL 的三轴 MRoPE'],
      ['DeepStack 特征入口', '3 个 ViT 深度 → 首 3 个 LLM 层', 'Qwen3-VL，对应隐藏位置相加', q3vl('§2.2', 4)],
      ['显式时间格式', '秒及 HMS（两种）', 'Qwen3-VL 的视频 patch 前缀', q3vl('§2.3', 4)],
    ],
  }),
  claim({
    id: 'qwen-vl-distributed-training', title: '确认 Qwen3-VL 的五种并行轴及部署边界', domain: 'systems',
    constraint: '多万亿 token、超长视听序列与 MoE 合在一起，单卡权重、激活、专家缓存和优化器状态都装不下。把所有通信放同组会争用链路。',
    principle: '按不同张量维度分工。TP 分矩阵，PP 分层，CP 分序列，EP 分专家，DP 让模型副本看不同样本。ZeRO-1 在 DP 组内拆优化器状态，状态内存随 DP 分片数下降。',
    mechanism: 'Qwen3-VL 披露了 PAI-Lingjun 计算服务和 Megatron-LM 上混合 TP/PP/CP/EP/ZeRO-1 DP。TP 需要合并分片投影结果，CP 交换可见上下文，EP 收发路由 token，PP 传送激活和梯度。',
    implementation: '报告称系统可在最多 10,000 GPU 级别保持吞吐与通信效率。读取这条正面披露时把它绑定到 Qwen3-VL 系列基础设施描述。并行组大小、拓扑图、每项目 GPU 型号和卡数仍需独立查版本。vLLM 与 SGLang 明确列为本地部署/评估。',
    example: '固定序列 262,144 由 CP=8 教学分片，每 rank 约持 32,768 个 query token。若某模型 DP=16，则 ZeRO-1 优化器状态的本地分片量理想情况下为全副本的 1/16，参数、梯度与其他并行另计。示例度数仅用于说明。',
    tradeoff: '分片数越多不一定越省时间。通信的启动、带宽和设备不平衡可能抵消显存收益。不同模型报告中没有对应证据的生产训练参数不跨代借用。',
    evidence: [q3vl('§4.6 Infrastructure', 13), q25vl('§2.2.2 Training Recipe · work balancing', 8), q3('§3.2 Pre-training Stage', 4)],
    facts: [
      ['框架与云', 'Megatron-LM；阿里云 PAI-Lingjun', 'Qwen3-VL 训练'],
      ['并行轴', 'TP、PP、CP、EP、ZeRO-1 DP', 'Qwen3-VL 预训练'],
      ['报告扩展口径', '最高约 10,000 GPU', '系统尺度描述，§4.6'],
      ['部署框架', 'vLLM / SGLang', 'Qwen3-VL 本地部署与性能评估'],
    ],
  }),
  claim({
    id: 'qwen-modal-loss-mix', title: '混合模态时，按样本与按 token 加权给出不同训练任务', domain: 'data',
    constraint: '一条短问答和一页图文长输出差很多倍。逐样本平均可能让少量有效 token 权重过高，逐 token 平均可能让长文把短问答信号盖掉。',
    principle: '设一条样本有 n 条有效预测，逐样本平均给每个有效 token 1/n 权重，逐 token 平均直接加相同权重。平方根折中可用 Σ loss / √n 表达直觉，梯度总权重随 √n 增长。',
    mechanism: 'Qwen3-VL 从 per-sample 变成 square-root-normalized per-token loss。数据方面又保留纯文本，在长阶段改高视频和长文的比例。Qwen3-Omni 作同规模对照时固定学习率、批和每模态有效轮数，用采样率调节同源用量。',
    implementation: '混合批的工程账本应保留 image/audio/video 输入数、编码后 token、有效 loss token、各任务采样概率和每模态有效 epoch。Qwen3-Omni 对照表 16 将文本模型、VL 和 Omni 选到当期 30B-A3B 系列，同调度、相应模态同数据和匹配 FLOPs。VL 报告给出平方根归一方向，训练代码分母细节未公开。',
    example: '长样本有 100 个预测，短样本有 4 个。逐样本总权重 1:1，逐 token 25:1，平方根折中 10:2=5:1。实际聚合还可能跨 rank 对各自的有效 token 做归约。',
    tradeoff: '长度权重改变模型关注的样本，不能排除混合、采样策略与训练预算的影响。对照表在这个规模实测有升有降，跨规格的效果仍需要同协议实验。',
    evidence: [q3vl('§1 Introduction · Square-root-normalized per-token loss', 2), q3vl('§3.1 Training Recipe', 5), q3omni('§6 Evaluating Non-Degradation Across Modalities · 表 16', 15)],
    facts: [
      ['归一口径', '平方根归一的逐 token loss', 'Qwen3-VL 框架描述'],
      ['对照共同尺度', '30B 总／3B 激活', 'Qwen3、Qwen3-VL、Qwen3-Omni 当期对照', q3omni('表 16 · 30A3', 15)],
      ['MMLU 对照', '81.24 → 81.69', 'Qwen3 文本 Base 对 Qwen3-Omni Base，表 16 的分数', q3omni('表 16 · MMLU', 15)],
      ['MMMUval 对照', '57.22 → 59.33', 'Qwen3-VL Base 对 Omni Base，表 16 的分数', q3omni('表 16 · MMMUval', 15)],
    ],
  }),
  claim({
    id: 'qwen-omni-time-alignment', title: '音频与画面按秒对齐，编码步长同时决定上下文开销', domain: 'context',
    constraint: '一段画面每秒可能有少数抽样帧，一段声音却有成千上万采样点，直接在模型序列按索引配对无法保持时间意义。',
    principle: '先将原始音频投成 log-mel 特征，再下采样成语义帧。令音频 token 间隔 Δt，时间 ID 可用真实时间除 Δt 后量化。视频帧按同一时间轴排布，算力大致随每秒编码 token 数而变化。',
    mechanism: 'Qwen2.5-Omni 先将 16kHz 音频变成 128-channel mel（25ms 窗、10ms hop），编码为约 40ms 一帧，音画按 2 秒块视觉在前、声音在后。Qwen3-Omni 改按 80ms 的实际时间 ID 直接对齐，TM-RoPE 的三轴交错分配 24/20/20 对旋转角。',
    implementation: 'Qwen3-Omni 的 AuT 动态注意力窗覆盖 1 至 8 秒。Qwen3.5-Omni 的 AuT 用四层 Conv2D 以 16× 下采样到 6.25Hz，编码器训练消耗 40M 小时音频文本对，音画共用 160ms 时间格，还加入显式时间戳。',
    example: '一段 20 秒音频按 40ms 需约 500 编码单位，80ms 约 250，160ms 约 125。若画面事件发生在 4 秒，于 160ms 格约为 ID25，输入起点和模态偏移仍须随序列记账。',
    tradeoff: '音频下采样有利于长序列和流式服务，可能损失瞬时细节。时间格是输入编码单位，Talker 输出码率和首包延迟另有独立定义。',
    evidence: [q25omni('§2.2 · Multimodal Inputs；TMRoPE；图 3', 4), q3omni('§2.2 AuT', 4), q3omni('§2.3 · TM-RoPE', 5), q35omni('§2.2 AuT', 4), q35omni('§2.3 · 160 ms alignment', 5)],
    facts: [
      ['2.5 输入音频', '16 kHz、128-channel mel；40 ms / 编码帧', 'Qwen2.5-Omni Thinker'],
      ['2.5 音画交织', '2 s / block', 'Qwen2.5-Omni 每块图像在音频前'],
      ['3 音画时间格', '80 ms，12.5Hz 音频输入 token', 'Qwen3-Omni，三轴旋转 24/20/20', q3omni('§2.3', 5)],
      ['3.5 AuT', '6.25Hz，16× 下采样；40M 小时训练音频', 'Qwen3.5-Omni 输入编码器', q35omni('§2.2', 4)],
      ['3.5 音画时间格', '160 ms', 'Qwen3.5-Omni 时空位置编码', q35omni('§2.3', 5)],
    ],
  }),
  claim({
    id: 'qwen-omni-thinker-stages', title: '分开训练音频与视觉适配器，再对所有模态联合扩窗', domain: 'optimization',
    constraint: '语言骨干已经能处理文本，初次将未校准的音频和视觉序列送入会产生失配。混合训练晚期再扩音视频，计算负担比保持全程最长窗低。',
    principle: '固定 LLM 时，先用桥接层把新特征投进同一隐藏空间。训练编码器和主干之前，通过只优化 adapter 施加渐进自由度。不同模态的 token 统计来自编码后长度，音频小时数需另外记。',
    mechanism: 'Qwen2.5-Omni 用 Qwen2.5 LLM、Qwen2.5-VL 图像编码器和 Whisper-large-v3 音频初始化，两个模态先训练各自适配器再训练编码器。随后全参混训与长视频/音频适配。Qwen3 与 3.5 的 Thinker 保留类似三阶段结构，编码器和预算随代变。',
    implementation: '2.5-Omni S2 加 0.8T 图像/视频、0.3T 音频、0.1T 视频带音频。3-Omni S2 分模态列 0.57T 文本、0.77T 音频、0.82T 图像、0.05T 视频、0.05T 音视频。3.5-Omni S2 列 0.92/1.99/0.95/0.14/0.29T，随后从 32,768 扩到 262,144。报告称总量约 2T／4T，分项为约数。',
    example: '若同一条一分钟视频额外含 3,750 个视觉 token 和 750 个声音 token，共占 4,500 个输入位置；加 2,000 个文本 token 可放入 8,192。长度变成十分钟时，需要更长窗口或更低的视觉采样率。',
    tradeoff: '对齐只训适配器初期能保留编码器和 LLM 能力，之后全参联合训练仍需防语言回退。把 S2 用量当全模型训练量会遗漏 S1、S3、编码器原先训练与 Talker 的独立训练。',
    evidence: [q25omni('§3 Pre-training · three stages', 6), q3omni('§3 Pre-training · S1–S3', 7), q35omni('§3 Pre-training · S1–S3', 7), q35omni('§4.2 Talker', 8)],
    facts: [
      ['新增模态 token', '0.8T 图像/视频＋0.3T 音频＋0.1T 含音视频', 'Qwen2.5-Omni S2 加入量'],
      ['3-Omni 阶段窗', '8,192→32,768 token', 'Thinker S3', q3omni('§3', 7)],
      ['3.5-Omni 分模态', '0.92 / 1.99 / 0.95 / 0.14 / 0.29T token', 'Thinker S2，按文本/音频/图像/视频/音视频', q35omni('§3', 7)],
      ['3.5-Omni 阶段窗', '32,768→262,144 token', 'Thinker S3', q35omni('§3', 7)],
    ],
  }),
  claim({
    id: 'qwen-omni-talker-rvq', title: 'Talker 先预测基础码本，再预测残差码本并交织文本', domain: 'architecture',
    constraint: '文字相同也可用不同韵律发音，语义接近的文字在声音上可能很不同。单一文本预测头很难直接生成波形，也难在流式场景里等整句结束。',
    principle: '残差向量量化先用基础码本对音频 latent 做粗近似，再对剩余残差逐层编码，可写 z≈Σᵢeᵢ[cᵢ]。同帧中的码本依序条件化，帧时间沿因果序列推进，训练目标依文本/语音 token 的有效位置计算。',
    mechanism: 'Qwen3-Omni 的 Talker 主体输出第零码本，MTP 子模块输出当前帧其余码本，因果 ConvNet 流式解码。Qwen3.5-Omni 用 ARIA 把文本与 RVQ 编码交织进单流，根据每条数据的总语音对文本比例约束任一前缀。',
    implementation: '在 ARIA 样本中设总量 r=audioTokens/textTokens；序列任一前缀的累计语音/文本 token 比不得超过 r。Thinker 通过文本流及多模态历史提供条件。3.5-Omni 的 Talker 通用阶段使用 >20M 小时多语音频，后续精选语音连续预训练到 64K，再做偏好和音色适配。',
    example: '对 4 个文本单元与 12 个语音单元，r=3。读到第 1 个文本后，可在其后放不超过 3 个语音单元；见到第 2 个文本后累计上限是 6 个。RVQ 若基础码表达元音、残差码修正音色，它们仍是同一个时间帧的不同码。',
    tradeoff: '单流交织减少两个通道失配，但会受文本分词压缩率及音频编码步长影响。合成优劣需用 WER、韵律、首包与稳态吞吐等任务指标共同评估。论文的内部 vLLM 并发/延迟结果属于部署。',
    evidence: [q3omni('§2.4 Speech Generation · Hierarchical Codec Prediction', 5), q3omni('§2.5 Streaming Multi-Codebook Codec Generation', 6), q35omni('§2.4 Speech Generation · ARIA', 5), q35omni('§4.2 Talker', 8), q35omni('表 2 · Theoretical First-Packet Latency', 6)],
    facts: [
      ['码本职责', '主体预测第 0 码本；MTP 预测残差码本', 'Qwen3-Omni 每帧输出', q3omni('§2.4', 5)],
      ['通用语音数据', '>20M 小时', 'Qwen3.5-Omni Talker 通用预训练', q35omni('§4.2', 8)],
      ['Talker 训练窗', '64K token', 'Qwen3.5-Omni Talker 长窗持续预训练', q35omni('§4.2', 8)],
      ['Plus First Packet', '435 ms 音频 / 651 ms 视频', '报告表 2，单并发的理论部署数据', q35omni('表 2', 6)],
    ],
  }),
  claim({
    id: 'qwen-omni-hybrid-attention', title: '混合注意力让处理长音视频的状态增长更慢', domain: 'architecture',
    constraint: '几十万音视频 token 若每层都缓存 K 和 V，显存和读取带宽会随着历史长度增加。完全压成固定状态又可能损失可直接检索的细节。',
    principle: '全注意力为每个历史 token 保持显式状态，适合精确检索。递推层将过去压到固定形状 Sₜ，并用当前门控保留、削弱或更新其中部分；同一历史长度下，两类层的缓存成本不同。',
    mechanism: 'Qwen3.5-Omni 的 Thinker 与 Talker 用 Hybrid Attention MoE，报告明确包含 Gated Delta Net。它把局部状态或递推更新与全局注意力功能结合，使长序列的 KV I/O 压力下降。',
    implementation: '输入端对音频用 AuT、视觉用 SigLIP2，骨干内部是 Hybrid MoE，Talker 的 MTP 是稠密 Transformer，末端 Code2Wav 是因果卷积网络。训练扩窗用 262,144，报告的延迟则来自内部 vLLM，其中 MTP 与 decoder 用 torch.compile 和 CUDA Graph；报告未公开 Plus 的每层稀疏/稠密比例和训练矩阵状态精度。',
    example: '一个假想模型的 32 层原来全缓存每个 token 的 K/V，改成 8 层注意力加 24 层固定状态，随长度线性增长的历史 KV 变为原来的 1/4，再加固定状态开销。该层数只用来演算混合收益，Qwen3.5-Omni 的比率不由此推出。',
    tradeoff: '固定状态会压缩长期信息，需要用混合配比及训练数据维持远距离检索；串流快不等于训练快。模态编码、预填充低延迟和输出合成也各自受不同内核限制。',
    evidence: [q35omni('表 1 · Architecture', 5), q35omni('§2.5 Designs for Streaming and Concurrency；表 2', 6), q35omni('§3 Pre-training', 7)],
    facts: [
      ['混合 MoE 模块', 'Thinker 和 Talker 两处', 'Qwen3.5-Omni 表 1'],
      ['最长训练序列', '262,144 token', 'Qwen3.5-Omni Thinker S3，§3', q35omni('§3', 7)],
      ['并发场景', '1、4、8 个请求', '表 2 理论部署测量，Flash/Plus 分列', q35omni('表 2', 6)],
    ],
  }),
]

const qwenDossier: OrganizationDossier = {
  id: 'qwen',
  name: 'Qwen / 阿里',
  thesis: 'Qwen 的公开方案从逐字节分词、质量筛选和稠密优化开始，逐步把文本预训练分成通识、推理和长窗，再用预初始化编码器、分阶段解冻和时间坐标接入视觉与声音。',
  readingOrder: [
  {
    "label": "qwen1",
    "evidence": [
      {
        "sourceId": "qwen1",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen2",
    "evidence": [
      {
        "sourceId": "qwen2",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen25",
    "evidence": [
      {
        "sourceId": "qwen25",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen3",
    "evidence": [
      {
        "sourceId": "qwen3",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen25-vl",
    "evidence": [
      {
        "sourceId": "qwen25-vl",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen3-vl",
    "evidence": [
      {
        "sourceId": "qwen3-vl",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen25-omni",
    "evidence": [
      {
        "sourceId": "qwen25-omni",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen3-omni",
    "evidence": [
      {
        "sourceId": "qwen3-omni",
        "locator": "完整原文 / 实现说明"
      }
    ]
  },
  {
    "label": "qwen35-omni",
    "evidence": [
      {
        "sourceId": "qwen35-omni",
        "locator": "完整原文 / 实现说明"
      }
    ]
  }
],
  modelIds: ['qwen35-omni-plus', 'qwen3-235b-a22b-base', 'qwen3-30b-a3b-base', 'qwen25-72b-base', 'qwen2-57b-a14b-base', 'qwen1-14b-base', 'qwen3-vl-235b-a22b', 'qwen25-vl-72b', 'qwen3-omni-30b-a3b', 'qwen25-omni-7b', 'qwen2-audio-7b-base'],
  stages: [
    { name: 'Qwen 语料和模型初始化', input: '经归一去重的网页、书籍、代码、部分指令数据', objective: '验证 2K 自回归稠密训练、分词效率和质量筛选', trainable: '从头训练 Qwen 的稠密骨干', output: 'Qwen 1.8B / 7B / 14B Base', evidence: [q1('§2.1 Pretraining Data', 5), q1('表 1；§2.4 Training', 7)] },
    { name: 'Qwen2 MoE 稠密起点', input: 'Qwen2-7B 稠密 FFN 权重与额外 4.5T token', objective: '切分、部分重新初始化并探索专家专门化', trainable: 'upcycling 后的 MoE', output: 'Qwen2-57B-A14B Base', evidence: [q2('§2.2.2 Expert Initialization；表 1', 5), q2('§3.1 Pre-Training Data', 6)] },
    { name: 'Qwen3 S1 通识', input: '>30T、119 种语言和方言的通用资料', objective: '4,096 token 位置范围内做下一 token 预测', trainable: '各档稠密或 MoE 骨干', output: '通识阶段检查点', evidence: [q3('§3.2 Pre-training Stage', 4)] },
    { name: 'Qwen3 S2 推理增强', input: '约 5T 较高质量 STEM、代码、推理与合成样本', objective: '保持 4,096 窗口，提升专门数据份额，加快学习率衰减', trainable: '从 S1 接续训练的语言模型', output: '专门域强化检查点', evidence: [q3('§3.2 Pre-training Stage', 4)] },
    { name: 'Qwen3 S3 长窗', input: '数千亿中长与长文本 token', objective: '提高实际训练窗到 32,768，扩大 RoPE base', trainable: '从 S2 接续训练的语言模型', output: 'Qwen3 Base；推理按模型配置使用 YaRN / DCA', evidence: [q3('§3.2 Pre-training Stage', 4)] },
    { name: 'Qwen3-VL S0 视觉对齐', input: 'SigLIP-2 编码器、Qwen3 基座、67B 的图文与 OCR', objective: '让视觉 token 落入语言隐藏空间', trainable: '只训练 MLP merger；编码器和 LLM 冻结', output: '已对齐的图像入口', evidence: [q3vl('§3.1 Training Recipe · 表 1', 4)] },
    { name: 'Qwen3-VL S1–S3 联训与扩窗', input: '短图文、纯文本、长图文与视频，按阶段加入', objective: '8,192→32,768→262,144 token，逐步提高长视觉数据', trainable: 'ViT、merger、LLM 全部', output: '视觉语言基座', evidence: [q3vl('§3.1 · 表 1', 4), q3vl('§3.1 · S2–S3', 5)] },
    { name: 'Qwen3.5-Omni Thinker 对齐、联训、扩窗', input: '先纯图文和音频文本对，再混通用多模态和长音视频', objective: '配齐语义空间，让同一骨干理解四种输入，32,768→262,144', trainable: '分别先适配器后编码器；随后全参', output: '长窗多模态 Thinker 基座', evidence: [q35omni('§3 Pre-training', 7)] },
    { name: 'Qwen3.5-Omni Talker', input: '超过 20M 小时多语语音及多模态上下文，选取后续高质子集', objective: '学习文本条件化语音及残差码本预测，扩至 64K', trainable: 'Talker 与语音生成组件', output: '语音生成基座，随后做偏好和说话人训练', evidence: [q35omni('§4.2 Talker', 8), q35omni('§4.2 Talker · Stages 3–4', 9)] },
  ],
  claims: qwenClaims,
  disclosures: [
    { field: '清洗、打分、混合与原始来源清单', status: 'partial', detail: '公开去重算法和质量模型方向、代理混合方法、部分数据分布。逐网站样本、语种份额、模型分数阈值以及全文原始语料无公开清单。', evidence: [q1('§2.1 Pretraining Data', 5), q25('§3.1', 3), q3('§3.1', 4)] },
    { field: 'Tokenizer 与控制 token', status: 'reported', detail: 'BBPE、初代词表扩容、数字切分、Qwen2/2.5 控制项和 Qwen3 词项数已披露。', evidence: [q1('§2.2', 6), q2('§2.1', 3), q25('§2', 3), q3('§2', 3)] },
    { field: '生产学习率与全局批', status: 'partial', detail: '首版 AdamW 和具体批量公开。Qwen2.5、Qwen3 披露代理扫描与调度方法；逐文本规格生产曲线、实际 batch、恢复后步数等仍有缺口。', evidence: [q1('表 1；§2.4 Training', 7), q25('§3.2', 4), q3('§3.2', 4)] },
    { field: '长窗与外推策略', status: 'reported', detail: 'Qwen2 和 Qwen3 的短/长训练窗、RoPE base 和推理外推路径有定位。Qwen2.5 Turbo、VL、Omni 的上下文训练各有独立阶段。', evidence: [q2('§3.2', 6), q25('§3.3', 4), q3('§3.2', 4), q3vl('表 1', 4), q35omni('§3', 7)] },
    { field: '专家形状、平衡与稠密初始化', status: 'partial', detail: 'Qwen2 upcycling 和 Qwen3 路由结构明确。Qwen3 生产期容量因子、逐步 top-k 日志和控制精度等未披露。', evidence: [q2('表 1；Expert Initialization', 5), q3('§2', 3)] },
    { field: '分布式集群证据', status: 'partial', detail: 'Qwen3-VL 明确列 Megatron-LM、PAI-Lingjun 及五类并行。各文本规格拓扑、并行度、GPU 型号或实际每次占用数不能从该段推得。', evidence: [q3vl('§4.6 Infrastructure', 13)] },
    { field: '恢复与实际成本', status: 'unreported', detail: 'Qwen3 文本报告没有生产故障、检查点间隔、GPU 时与价格组成。相对激活参数和同协议评估可查。', evidence: [q3('§3.2–3.3', 4), q3('§3.3 Evaluation Results', 5)] },
    { field: '图像和音频对齐步骤', status: 'reported', detail: '2.5-VL 与 3-VL 图像对齐阶段训练对象不同；Omni 公布 Thinker 的编码器和适配器冻结机制、时间网格及长序列窗口。', evidence: [q25vl('表 2', 8), q3vl('表 1', 4), q25omni('§2.2', 4), q3omni('§2.3', 5), q35omni('§3', 7)] },
    { field: 'Qwen3.5-Omni 统计范围', status: 'partial', detail: '报告给出 S2 分模态 token、AuT 小时、Talker 通用阶段小时和部署测试。Plus 专属完整参数表、生产预训练硬件时数与每层比例未列出。文本 Qwen3.5 和 Qwen3-Next 的发布入口不作为完整训练报告。', evidence: [q35omni('§2.2', 4), q35omni('表 1–2', 6), q35omni('§3', 7), q35omni('§4.2', 8)] },
  ],
  sources: ['qwen1', 'qwen2', 'qwen25', 'qwen3', 'qwen25-vl', 'qwen3-vl', 'qwen25-omni', 'qwen3-omni', 'qwen35-omni'],
}

export const focusDeepseekQwenDossiers: OrganizationDossier[] = [deepseekDossier, qwenDossier]
