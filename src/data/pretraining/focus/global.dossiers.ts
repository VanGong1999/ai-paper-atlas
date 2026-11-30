import type { EngineeringClaim, OrganizationDossier } from '../focus-types'
import type { EvidenceRef } from '../types'

const e = (sourceId: string, locator: string, page?: number): EvidenceRef => ({ sourceId, locator, page })
const fact = (label: string, value: string, scope: string, ...evidence: EvidenceRef[]): EngineeringClaim['facts'][number] => ({ label, value, scope, evidence })

const seedViT = e('seed15vl', '§2.1.1 表 1 与 §2.1.2 表 2', 6)
const seedVisionStages = e('seed15vl', '§2.1.2 Seed-ViT Pre-training', 7)
const seedVideo = e('seed15vl', '§2.2 Video Encoding，动态帧率和分辨率', 8)
const seedData = e('seed15vl', '§3.1.1–3.1.2、Fig. 2 与表 3', 9)
const seedRecipe = e('seed15vl', '§3.2 Training Recipe / 表 4', 13)
const seedScaling = e('seed15vl', '§3.3 Scaling Laws / Fig. 3', 14)
const seedParallel = e('seed15vl', '§5.1.1–5.1.3，GPU 时见 §5.1 脚注 2', 21)
const seedRecovery = e('seed15vl', '§5.1.4–5.2，恢复与后训练框架', 22)
const seedVlSft = e('seed15vl', '§4.1.2 Training Recipe，SFT 冻结 ViT', 16)
const seedVlRl = e('seed15vl', '§4.4 Hybrid Reinforcement Learning，续页与训练配方', 20)
const seedThinking = e('seed15thinking', '摘要与 §1', 1)
const seedRollouts = e('seed15thinking', '§5.1–5.3，HybridFlow 与 SRS', 8)
const seedOss = e('seedoss-card', 'Introduction / Model Summary / Evaluation Results')
const seedOssInstruct = e('seedoss-instruct-card', 'Thinking Budget')
const bagelRecipe = e('bagel', '§4 Training / 表 3', 10)
const bagelMask = e('bagel', '§2.3 Generalized Causal Attention', 5)
const bagelArchitecture = e('bagel', '§2.4–2.5 与 Fig. 3', 6)
const bagelAblation = e('bagel', '§4.1 Data Sampling Ratio / Fig. 5–6', 11)
const bagelCode = e('bagel-model-code', 'Bagel.forward / ce_loss_indexes / mse_loss_indexes')
const bagelGuide = e('bagel-code', 'Data prepration / Training / baseline recipe')
const veomniPerf = e('veomni', '§4.2 Fig. 4–6，扩展与吞吐', 9)
const seed2Card = e('seed2', '§1 Introduction / Pro、Lite、Mini', 1)

const seedClaims: EngineeringClaim[] = [
  {
    id: 'seed-native-resolution', title: '原生分辨率、二维位置与视觉 token 压缩', domain: 'architecture',
    constraint: '票据的小字、全景图与标准照片有完全不同的纵横比。统一缩成固定正方形会删除细节，保持所有细粒度 patch 又会把本来昂贵的语言模型序列变长；视觉端还要批量计算不等长图片。',
    principle: '先保留输入几何并在视觉端融合局部证据，再缩短进入语言端的序列。二维相对位置表征能让同一组注意力权重识别不同大小图像上的相似空间关系；批内打包需隔离图片边界。',
    mechanism: 'Seed-ViT 将长宽插值到最近的 28 倍数，切成 14×14 patch，以 2D RoPE 表示行列。多个不同形状的图像打包进入 ViT，自注意力限制在同一张图，随后将相邻 2×2 特征平均池化，经两层 MLP 投至语言模型。',
    implementation: '保存每图高宽、序列累积偏移与行列坐标，再构造每图块隔离。先在未池化网格完成视觉注意力，再按原网格邻接关系聚合，避免把序列边界两侧误算成同一个池化块。向语言模型层只发送拼入正文的压缩后向量。',
    example: '一张 448×280 像素图先变成 32×20＝640 个 patch，池化后是 16×10＝160 个语言端 token。视觉端此时已对 640 项做上下文融合；在同一查看范围里，可把省出的 480 个序列位置给文字或另一个视角。',
    tradeoff: '池化后的每个向量覆盖更大的图像区域，更小的文字仍可能丢失。批内隔离保留样本语义，但实际运行还要避免在密集掩码里为跨图的零权重浪费计算，否则压实吞吐收益会被抵消。',
    evidence: [seedViT, e('seed15vl', '§2 Fig. 1，两层 MLP', 5)],
    facts: [
      fact('视觉编码器', '532M 参数，27 层，20 头', '仅 Seed-ViT；不含 MLP、LLM', seedViT),
      fact('压缩单元', '14×14 像素 patch；2×2 特征池化', 'ViT 到适配器之间', seedViT),
    ],
  },
  {
    id: 'seed-vit-objectives', title: '独立视觉预训练依次学习结构、语义与视频', domain: 'architecture',
    constraint: '从文字监督的整图描述学习，较小模型容易找到全局主题线索，忽略字符、边缘与空间组织。训练目标直接跳到多模态自回归，又需要视觉端一开始就给出有意义的特征。',
    principle: '在不同监督粒度上建立可迁移的能力。局部缺失位置的特征重建引导空间表示，全局图文对比引导语义对齐，文本生成与视频监督把这些表示连接到下游用途。',
    mechanism: '先随机遮掉 75% 图像 patch 和相应位置输入，由随机初始化学生恢复 EVA02-CLIP-E 教师的特征，优化遮盖位置的余弦距离。之后以原生分辨率做图文对比，再以加入视频和图文的数据进行 omni-modal 预训练。',
    implementation: '三段都保留动态分辨率、二维位置和视觉编码主干。对比阶段从前段权重初始化编码器，将 patch 聚合成整图描述，与文本表示计算对齐。后段接入解码组件，用文本监督视觉表示，最终向正式 VLM 转移的是编码器。',
    example: '100 个 patch 中保留 25 个可见块。若遮盖点的教师向量为 (1,0)，学生为 (0.6,0.8)，归一余弦距离为 0.4；若学生只缩小向量到 (0.3,0.4)，距离仍是 0.4，目标优先校准方向。',
    tradeoff: '局部表征会承袭教师的感知偏向；整图对比可能把细粒度对象归为同类。多阶段需要分开记录各自预算，ViT 处理过的图文规模与随后语言序列的 token 不能直接按同单位相加。',
    evidence: [seedViT, seedVisionStages],
    facts: [fact('掩码训练', '75% 的图像 patch', '独立视觉预训练的首段 MIM；非 VLM 的语言 loss mask', seedVisionStages)],
  },
  {
    id: 'seed-frame-budget', title: '视频用同一预算换取空间或时间分辨率', domain: 'context',
    constraint: '视频长度、动作速度和可见文字的精细度相互独立。恒定帧率与画质会使短片留出大量余量，长片超过窗口；均匀剪下开头一段又丢失后半段关键事件。',
    principle: '将视觉预算写成帧数乘以每帧空间代价，时域和空域分别建模。每帧明确携带时间坐标，模型才能区分同一动作间隔一秒与间隔五秒。',
    mechanism: 'Seed1.5-VL 普通任务采用 1 FPS，需要时间细节的任务采用 2 FPS，计数或运动追踪可到 5 FPS。单视频编码的视觉预算上限为 81,920 token，设置从每帧 640 到 128 的六档。仍超配额时在全片上均匀降采样。',
    implementation: '在解码图像前先估算目标帧数，按任务选择时间粒度，分配可接受的单帧分辨率档，然后对选定帧做视觉编码并插入类似 [1.5 second] 的时间戳。组合样本时同时记录帧向量数、时间戳和文本占用。',
    example: '300 秒视频按 1 FPS 为 300 帧，每帧 256 token 共 76,800，满足 81,920 的视觉限制。若升至 2 FPS，600 帧只能选 128 档，恰为 76,800；升至 5 FPS，最低档也达 192,000，需要均匀减少帧数。',
    tradeoff: '更多帧能看清快速变化，却可能看不清计分牌或仪表读数。时间戳能让模型推理间隔，但无法找回被跳过的事件；评估短动作与细图章需要分别控制 FPS 和分辨率。',
    evidence: [seedVideo, seedRecipe],
    facts: [
      fact('单视频视觉配额', '81,920 token', '空间采样和回退逻辑的阈值；非整个 VLM 上下文', seedVideo),
      fact('可用空间档位', '640 / 512 / 384 / 256 / 160 / 128 token/帧', '按帧分配；合计须满足视频预算', seedVideo),
    ],
  },
  {
    id: 'seed-ocr-grounding-data', title: '按能力组织 OCR、图表、定位和交错训练数据', domain: 'data',
    constraint: '随机收集的图文对大量描述常见场景，但很少写出量纲、坐标、表格单元格与长尾概念。同一张图的 OCR、定位、解读需要不同可验证标签；简单追加同源样本可能只增加重复。',
    principle: '先声明要提升的技能，再选择对应的监督、分组损失和验证集。对于程序能生成准确答案的任务，合成同时产生图和结构化真值；对于开放图片，依靠多阶段模型和规则过滤降低弱标污染。',
    mechanism: '报告披露针对通用图文的描述精炼与长尾平衡。图表可先生成标题、图例等文本成分，再由代码渲染，以记录数字和答案；真实文档可结合 OCR 构造问答，再使用内部模型剔除低对齐样本。定位另收边框、点与计数数据。',
    implementation: '保留来源类别和标签类型，用图表/文本质量校验和图像描述消融分别验收。边框语料结合公开集合和自动标注，使用 CLIP 相似度、非极大值抑制等剔除低质量、重叠标注。训练标签分开记录坐标、类别名、对象计数与解释。',
    example: '渲染代码设 A＝18、B＝12，可生成“差值多少”、图例定位、横轴识别三种独立标签。若 1,000 条样本中 900 条是描述整图、100 条是读数，整体准确率提升 2 点可能来自描述；检查读数切片才能归因。',
    tradeoff: '合成图表真值干净且可控，视觉分布却可能过于规整；真实网页监督覆盖更广但标注噪声更大。将能力数据等权混合会跨任务改变 token 分配，宜同时测每组真实样本的迁移。',
    evidence: [seedData, e('seed15vl', '§3.1.2–3.1.4，OCR、框点与计数', 11)],
    facts: [
      fact('框与定位开源语料', '约 4,800 万样本、410 亿 token', '报告所列定位语料；后续自动标注规模另计', e('seed15vl', '§3.1.3 Grounding Data', 11)),
      fact('通用图文消融预算', '每个实验 12B token', '数据选择消融，不是 VLM 完整训练预算', seedData),
    ],
  },
  {
    id: 'seed-stage-transitions', title: '双端冻结桥接、全参阶段和无重启的长序列续训', domain: 'optimization',
    constraint: '视觉特征投影初始随机，直接解冻大模型会让所有模块共同吸收无意义输入误差。早期把跨模态上下文开到最大，每步成本很高；后期完全重置优化器又丢掉累计的梯度尺度。',
    principle: '先解决跨模块表示空间不匹配，再放宽模型的训练自由度。把短样本关键能力建立和长序列分布迁移拆成两个优化区间，在续训边界保留 AdamW 的矩估计。',
    mechanism: '阶段 0 冻结视觉与语言模型，只训 MLP。阶段 1 全参学习多模态语料，少量纯文本维持语言能力、小量指令集提高预训练阶段评测信号。阶段 2 仍全参，加入视频、编程与 3D 等数据，将序列扩到 131,072，承接阶段 1 优化器状态。',
    implementation: '建两个不同的参数组以排除 bias、norm 的权衰减；用 β₁=0.9、β₂=0.95 的 AdamW。前两阶段做余弦调度，第三段从前一阶段结束学习率固定续训；有切换时同步记录 token 计数、优化器步数、冻结状态和采样配方。',
    example: '用标称 240B÷71M 得阶段 2 约 3,380 次更新；取整、有效 token 和不满批会改变真实步数。长度从 32,768 乘四，若同批 token 数且全注意力无稀疏，则每批理论注意力 FLOPs 约增加四倍而非十六倍。',
    tradeoff: '冻结双端降低初段成本并保护基础表示，但桥接器必须承担全部适配压力。长阶段同时改变数据比例和窗口长度，所以终点收益不能纯归于其一；可做固定长度或固定组成的两条检查路径。',
    evidence: [seedRecipe],
    facts: [
      fact('阶段 token 预算', '16B / 3T / 240B', 'VLM 三个阶段；内部纯文本基座与独立视觉预训不入表 4', seedRecipe),
      fact('全局批量', '8.4M / 71M / 71M token', '阶段 0 / 1 / 2', seedRecipe),
      fact('峰值学习率与暖启动', '2.52e-4 / 5.22e-5 / 5.22e-6；100 / 500 / 0 步', '阶段 2 固定在上一段结束值，恢复优化器状态', seedRecipe),
    ],
  },
  {
    id: 'seed-capability-curves', title: '用分能力损失规划多模态预算', domain: 'evaluation',
    constraint: '图文、OCR 与定位同时训练时，整体损失可能被长文本或常见任务主导。训练变快不等于某个数据切片值得扩量，接近任务上限时在平均准确率上的信号也会消失。',
    principle: '在基座和任务定义固定的条件下，先用每一类的参与 token 拟合该类损失，再检验损失和下游指标的局部关联。对数坐标中近似直线适合制定数据投入点；跨分布迁移需要重新验证。',
    mechanism: '报告对阶段 1 的 OCR 与 grounding 分别绘制 token 数和损失的对数关系，并将 OCR 损失与 ChartQA、InfographicVQA 对齐；定位用 RefCOCO、RefCOCO+ 的 IoU 阈值准确率检查。',
    implementation: '为每个数据源保存累计有效 token 和 held-out loss，在对应检查点跑固定协议下游评估。负对数损失下降后记录每十亿 token 的分项收益，选择新增数据边际收益高的类别。区分预训练曲线及后来经强化学习的终点成绩。',
    example: '设某类 L(D)=0.8D⁻⁰·²。在相同单位下把 D 扩四倍，损失约为初值的 0.758；若另一个类指数只有 0.08，四倍数据约只减到 0.895。若后者是主要业务瓶颈，应同时考虑改善标注和模型分配。',
    tradeoff: '局部对数线性不保证高分边界或新评测难度仍符合直线。小能力数据分组时，抽样波动可能超过曲线间距；变更初始化、重复率、标签形式或后训练评测脚本后应重新拟合。',
    evidence: [seedScaling, seedRecipe],
    facts: [
      fact('定位评估阈值', 'IoU=0.5', 'Fig. 3 的 RefCOCO / RefCOCO+ 预训练评估', seedScaling),
      fact('拟合斜率示例', 'OCR loss 对训练 token 的 log–log 斜率约 −0.1817', 'Fig. 3(a) 所示局部拟合，勿混同其他模型或后训练', seedScaling),
    ],
  },
  {
    id: 'seed-vl-hybrid-mesh', title: '视觉 ZeRO 与语言四维并行分别编排', domain: 'systems',
    constraint: '一个样本可能没有图片，也可能携带多帧高分辨率视频。若把视觉模块当语言流水线首段，最慢的视觉微批会拖慢后续专家和上下文并行；单纯用样本数平分无法匹配各卡负载。',
    principle: '训练步由最慢参与者决定，在费用主导的维度上分片并负载均衡。视觉和语言的状态量、激活量、通信拓扑有差异，分别选择并行后再交换按样本索引组织的视觉 token。',
    mechanism: '视觉编码器和 MLP 使用 ZeRO 数据并行，语言端组合专家并行、交错流水、ZeRO-1 数据并行和上下文并行。视觉负载按估计 FLOPs 降序分配给当前最轻设备，并限制在 128–256 张卡的局部分组内交换。',
    implementation: '根据图像 patch 网格估算耗时，分组排序并保留样本和帧的原始顺序索引；编码结束后按索引恢复视觉 token 所属序列。交错流水要区分真实 stage 与虚拟 stage；EP 的 token 派送和 CP 的序列通信应分别观测尾延迟。',
    example: '两卡和四张估算代价为 10、8、6、4 的图，连续分配得 18 对 10。降序填最轻卡得到 14 对 14；忽略重排费用时并行段耗时比例是 14/18。若交换耗 5 个单位，节省的 4 个单位便被抵消。',
    tradeoff: '缩小均衡组能减少网络搬运，剩余的跨组长尾更难抹平。报告列了组合维度与分组经验值，实际复现仍需匹配集群拓扑、专家负载、每箱显存、序列长度分布与每阶段调度。',
    evidence: [seedParallel, seedRecovery],
    facts: [
      fact('视觉均衡分组', '128–256 GPU/组', 'Seed1.5-VL 预训练里视觉数据重分配的经验值', seedParallel),
      fact('预训练资源', '约 130 万 H800 等效 GPU 小时', '按报告脚注折算；不对应实际芯片 SKU/数量或美元金额', seedParallel),
    ],
  },
  {
    id: 'seed-data-loading-restart', title: '数据读取配合流水线，故障从已提交检查点恢复', domain: 'stability',
    constraint: '同一流水组成员为相同样本同时读取图片，会重复打满分布式存储与 PCIe。大训练横跨许多节点，单设备故障可能中断整个作业；从不完整快照接续还会混入错误状态。',
    principle: '只在真正不同的数据副本上独立读取。读取、广播、预取和拷贝应与设备计算排成流水；容错快照以已提交的一致训练步为界，重建优化器和样本位置以控制回滚影响。',
    mechanism: 'Seed1.5-VL 报告一个 PP rank 负责读取，其他 rank 通过广播取得必要元数据。在复制视觉模型的 rank 上先排除本卡不用的图再搬入 GPU，使用预取重叠 IO。MegaScale 检测故障，ByteCheckpoint 保存并恢复上次成功检查点。',
    implementation: '将图像、样本 ID、rank 间广播结果和对齐的训练步一起追踪；把预取慢、传输慢和计算慢分拆统计。模拟任一 rank 故障时检查最近成功快照能否读回。VeOmni 的 ByteCheckpoint 另展示异步分布式状态保存与跨配置恢复能力。',
    example: '一个 8 阶段流水组每个 rank 都读 60 MB 样本会发出 480 MB 存储读取；单一读取 rank 只需从存储拉取 60 MB，仍需消费本地缓存、广播与预取资源。每 500 步存快照，故障时平均回滚约 250 步是均匀到达假设。',
    tradeoff: '单 rank 读取减少冗余但也易成为组内单点瓶颈，元数据广播须保持流水节奏。异步保存节省停顿，需区分内存拷贝成功与持久化提交成功；Seed 报告没有给本次检查点间隔和确定性回放等级。',
    evidence: [seedParallel, seedRecovery, e('veomni', '§3.2.5 Efficient Distributed Checkpointing', 7)],
    facts: [
      fact('发布模型 RL 时耗', '约 60K H800 等效 GPU 小时', '强化学习阶段，单列；§5.1 脚注的归一口径', seedRecovery, seedParallel),
      fact('奖励模型资源', '约 24K H800 等效 GPU 小时', '奖励模型训练；与 60K RL、1.3M VLM 预训练分开', seedRecovery, seedParallel),
    ],
  },
  {
    id: 'seed-vl-hybrid-posttraining', title: 'Seed1.5-VL 的视觉 SFT、混合奖励和共用 critic', domain: 'optimization',
    constraint: '多模态底座需要学习解题形式和对应人类偏好，同时要防止主观奖励模型把冗长推理误判为质量。客观能核验的题目能利用更多尝试；开放生成的标注代价及分数不确定性更高。',
    principle: '冻结已建立的视觉表征，先使输出格式与文字推理适应指令分布，再让终点监督优化成功率。合并训练的奖励尺度应对齐；策略参考的 KL 约束独立控制空泛偏好和可验证任务的探索。',
    mechanism: 'Seed1.5-VL 的两轮 SFT 用约 50K 高质量多模态样本再混入纯文本、长推理数据，冻结 ViT。RL 对一般提示用偏好模型、可验证提示用 verifier，两类奖励归一至 [0,1]，共享一个价值模型，只把最终解答给偏好模型评分。',
    implementation: '先用 SFT rollout 预热由奖励模型初始化的 critic，再使两类提示混合进入 PPO。一般提示只采样一次、可验证提示采样四或八次；分别记录输入与完成长度、奖励来源及策略/价值学习率。SFT 的 131,072 长度与较短 RL 训练配置独立。',
    example: '一轮 4,096 个 rollout 除以 512 每小批是八次更新。若一个难题采样八条轨迹，八条均占 rollout 配额；固定 rollout 数时，不同题型比率会直接改变覆盖到多少独立提示及其方差。',
    tradeoff: '只奖励终点允许多种推理过程，也增加辨别偶然成功的难度。共享 critic 节省额外网络，但两类同区间奖励仍可能分布不同。可验证题允许低 KL 的个案策略不能泛化到主观任务。',
    evidence: [seedVlSft, e('seed15vl', '§4.1.2 SFT 学习率续页', 17), seedVlRl, seedRecovery],
    facts: [
      fact('SFT 配置', '131,072 token，batch 为序列长度的 16 倍，2 epochs', '§4.1.2；约 50K 多模态样本之外另混合其他数据', seedVlSft),
      fact('RL 输入与输出', '8,192 context；16,384 max output；4,096 rollouts/episode', '§4.4 的 PPO 阶段，分别记录输入与生成上限', seedVlRl),
      fact('PPO 更新与奖励差异', 'mini-batch 512；8 步/episode；clip 0.2；一般/可验证 KL 为 1e-5/0', '独立于 Seed1.5-Thinking 训练方案', seedVlRl),
    ],
  },
  {
    id: 'seed-thinking-srs', title: '长推理后训练的奖励、调度和分阶段精度', domain: 'optimization',
    constraint: '可验证题与开放式回复的奖励分布不同，混合后可能有梯度偏斜。推理 rollout 长短悬殊，最慢样本可长期占用一组 GPU；全程等待同一策略版本齐步会降低设备利用。',
    principle: '用适合该样本的监督信号，同时管理策略落后程度。可核验题由结果核实，创作等任务用偏好模型；系统上追踪 rollout 的权重版本、生成长度与完成比例，才能估计 off-policy 偏差。',
    mechanism: 'Seed1.5-Thinking 先拒绝采样构建高质量长推理并做 SFT，再预热价值网络，训练时用分离系数 GAE、上界放宽的非对称 PPO 剪裁边界、正样本语言 NLL 与 token 级损失。SRS 让部分长尾生成在独立资源上从带版本快照继续。',
    implementation: '对准确率全 0 或全 1、组内缺差异的提示做动态调整；用训练和生成共驻的 HybridFlow 管理角色。系统报告在交互阶段用 FP8 策略网络并补偿范围，通过 TP、动态 EP 与 SP 编排专家和长上下文。',
    example: '同题十个答复都是正确，组内成败差异无法提供排序；若六个过验证、四个没过，才可估计相对优势。若允许 80% rollout 用最新权重完成，剩余 20% 可转独立节点；要记录其旧策略版本及平均延迟。',
    tradeoff: '更多旧版本 rollout 能减少闲置，却可能偏离更新后的策略分布。按 token 求均值会使长回复贡献更多项，仍需看长度和探索行为；FP8 指生成阶段的软件配置，不能当成底座优化器或权重精度。',
    evidence: [seedThinking, e('seed15thinking', '§4.1–4.2，SFT、优势估计与 PPO', 6), e('seed15thinking', '§4.2，公式 (1)–(2)', 7), seedRollouts],
    facts: [
      fact('稀疏模型规格', '200B 总参数；20B 激活参数', 'Seed1.5-Thinking 的报告，不能转记为 Seed1.5-VL 完整结构', seedThinking),
      fact('SFT 数据', '40 万实例，30 万可验证 + 10 万不可验证', '后训练样本数，单位为实例', e('seed15thinking', '§4.1 Supervised Fine-Tuning', 6)),
    ],
  },
  {
    id: 'seed-bagel-routed-loss', title: 'BAGEL 把离散文本与连续图像损失放进同一个序列', domain: 'architecture',
    constraint: '理解侧需要高层语义和有序词序；生成侧需要像素级纹理与纹理间的联合结构。单离散词表会改变后者的训练目标；两个完全隔离的模型又不能方便地共享跨模态上下文。',
    principle: '共享信息流，同时保留合适的目标空间。文本位置预测离散下一个符号，图像潜变量拟合连续速度场。可用模态定向的参数分支降低目标梯度的直接竞争。',
    mechanism: '图像理解取 SigLIP2 特征，生成取 FLUX VAE 连续潜变量。BAGEL 在 MoT 中把生成侧 Transformer 参数分支复制，按 token 类型确定分支。不同来源的 Q/K/V 在共享注意力计算中交互；文本头算交叉熵，图像头算 rectified flow MSE。',
    implementation: '公开 Bagel.forward 用 ce_loss_indexes 和 mse_loss_indexes 为输出分派损失，以 packed 指针找到 ViT、VAE 或文本位置。训练图像目标为加噪连续 latent 的速度预测，用 QK-Norm、单独 text/latent 域的指针和步长嵌入组合前向。',
    example: '文本 CE 为 2.4，图像 MSE 为 0.3，按表 3 的 0.25∶1 权重得到 0.9。将 CE 权重增至 0.5 会把标量改成 1.5；这说明权重独立改变梯度，在定量对照时还需记录各目标的有效位置数与归一方式。',
    tradeoff: '增加参数分支会扩大常驻权重与优化器状态，实际每 token 计算取决于跑哪条分支。固定路由操作简单，不会自动分配专家处理新的模态；图文共享注意力仍需约束掩码以防训练时看到答案。',
    evidence: [e('bagel', '§2.1–2.2 / Fig. 2', 4), bagelArchitecture, bagelRecipe, bagelCode],
    facts: [
      fact('发布模型规模', '14B 总 / 7B 激活', 'BAGEL-7B-MoT 标称规格；不是学习式 top-k 专家数量', e('bagel', '摘要', 1)),
      fact('预训与续训损失权重', 'CE:MSE = 0.25:1', '表 3 的 PT/CT/SFT；对齐阶段另列', bagelRecipe),
    ],
  },
  {
    id: 'seed-bagel-mask', title: '广义因果掩码保护混合序列中的时序因果', domain: 'precision',
    constraint: '语言位置要阻止看未来，生成的图像 latent 需要同一图块内互相协调。把所有位置都做三角掩码不能充分利用生成空间；全局双向则会让文本或上一幅图的预测读取未来监督。',
    principle: '因果性以片段为单位处理，每段内部仍可选择因果或双向。训练前定义输入角色、可见边和监督索引；稀疏掩码如果能让硬件跳过整块，才有机会降低真实计算量。',
    mechanism: 'BAGEL 文本段内部因果、视觉块内部双向。图文交错生成仅以历史干净 VAE 与 ViT 为图像条件；多图或视频片段使用 diffusion forcing，可读取历史带噪 latent。连续图像随机分组，同组共享噪声级并全注意力；不同样本隔离。',
    implementation: '用 FlexAttention 按任务选择可见边：图文交错生成屏蔽历史带噪 VAE，多图或视频的 diffusion forcing 则允许历史噪声条件与组内全注意力。训练与推理缓存必须匹配对应掩码，不能将一种任务的干净条件规则套用于另一种。',
    example: '输入为“原图、描述、输出图 A、再描述、输出图 B”。预测 B 可读取干净 A 和两段历史描述，不能直接读取干净 B；B 的 64 个噪声 latent 块可以彼此可见。把所有图片都设置为互可见将泄漏未来目标。',
    tradeoff: '复杂掩码允许统一建模，执行上需要能识别块稀疏结构的内核。公开论文的速度收益相对于其朴素对照，无法外推至所有窗口或硬件；要看块密度、批内打包和内核调度开销。',
    evidence: [bagelMask, e('bagel', '附录图 9，多图与视频的 diffusion forcing 掩码', 31), bagelCode],
    facts: [fact('注意力实现对照', '约 2 倍加速', '论文 FlexAttention 相对朴素 scaled dot-product attention；不是端到端部署加速', bagelMask)],
  },
  {
    id: 'seed-bagel-mixture', title: 'BAGEL 按阶段重配图文交错比例、分辨率与位置预算', domain: 'data',
    constraint: '从大量单图文对可以尽快学会生成，但复杂编辑需要理解前一帧和跨图推理。图像分辨率越高，潜变量数越多；初期计算贸然用长序列容易损耗吞吐。',
    principle: '先学单一基本技能，再把训练预算移向组合任务。采样比改变进入训练的样本方向，损失权重改变监督强度；两者同时影响共享注意力中的梯度。',
    mechanism: 'BAGEL 先固定分辨率、训练 MLP 对齐；预训练与续训保持文本 5% 抽样，T2I 抽样由 60% 改成 40%，三类交错数据总占比从 25% 增至 45%。续训扩大生成图像分辨率并将最大单样本上下文增至 40K，后续做精选 SFT。',
    implementation: '网页流先轻量分类后用 LLM 做精细主题筛选并补图注；视频经镜头分段、去边框、质量过滤与 CLIP 去重，再生成有时间约束的描述。用于混合批的文本与图像组分别记录长度和目标位；样本压实到每 rank 的 token 区间。',
    example: '为便于说明，把 100 次采样当 100 个单位。PT 约有 25 单位取三种交错数据，CT 约有 45 个；若交错样本平均长度 4,000、其他平均 1,000，CT 的交错 token 份额约 76.6%。样本、token、FLOPs 三个配比都该单列。',
    tradeoff: '继续训练同时改变了分辨率与交错比例，真实能力变化需要有控制的消融理解。项目公开训练指南给小骨干和示例集；其训练成本和吞吐不可填进论文完整版的实际配置。',
    evidence: [bagelRecipe, bagelAblation, e('bagel', '§3.3.2–3.3.3，交错数据过滤与图注', 8), bagelGuide],
    facts: [
      fact('四阶段见过 token 数', '4.9B / 2.5T / 2.6T / 72.7B', 'Alignment / PT / CT / SFT', bagelRecipe),
      fact('单样本与物理打包长度', '16K→40K；每 rank 打包 32–36K→40–45K', '单样本上限与由多个样本压实的区间各计量', bagelRecipe),
      fact('配比与学习率消融', '1.5B LLM 作为受控实验骨干', 'Fig. 5–6；与 14B 完整模型最终发布成绩分开', bagelAblation),
    ],
  },
  {
    id: 'seed-oss-synthetic-control', title: 'Seed-OSS 的有无合成指令对照和原生长文', domain: 'context',
    constraint: '基础权重如果预先接触合成指令，就更像一种已注入任务格式的起点。后训练实验如果把两组起点混用，很难判断收益来自新算法还是已有指令能力。512K 长文又可能受 KV 容量限制。',
    principle: '用对应发布版本比较合成指令影响，同时固定提示、聊天模板与推理配置。长文从位置表示和缓存资源两个层面检查；先用 GQA 降低 KV 的重复存储，再测远距离读写、推理与延迟。',
    mechanism: 'Seed-OSS-36B 公开含合成指令的 Base 与不含此类数据的 Base-woSyn；Instruct 是另外的对话权重。模型卡给出 64 层、80 个 Q 头与 8 个 KV 头，模型原生训练可到 512K。',
    implementation: '实验记录检查点、模板启用状态、评测截断和上下文长度。64 层里的 GQA 用十个查询头共享一对 K/V 头；只分离比较推理阶段的缓存，不将发布 512K 的长度数字直接用作整批训练目标。',
    example: '每个位置、单层 BF16 保存 KV 约 2×8×128×2＝4,096 字节。若 64 层都保留 524,288 个位置、忽略压缩，则纯 KV 约 128 GiB；改用 80 个 KV 头会是十倍。这是容量估算，未含权重、缓冲或分片。',
    tradeoff: '共享 KV 降低缓存，却让组内头共同依赖同一份键值。对照的合成指令效果需看具体任务和模板；公开卡没有随机种子、替代样本清单和长序列比例，端点比较不能补出这些训练因素。',
    evidence: [seedOss, seedOssInstruct],
    facts: [
      fact('家族自述训练规模', '12T token', '系列模型卡；本次不推断最长序列比例或每变体抽样权重', seedOss),
      fact('长文与头数', '至 512K token；80 Q / 8 KV 头，头维 128', '原生训练长度声明与公开架构；服务预算会另有限制', seedOss),
    ],
  },
  {
    id: 'seed-veomni-framework', title: 'VeOmni 的模块化三维并行与长文试验', domain: 'systems',
    constraint: '不同模型同时有视觉编码器、稀疏语言层和生成模块。把并行分片权重、数据重排和网络调用写死在每个模型，会把一组实验的系统约束固化进算法实现。',
    principle: '固有的模型拓扑和设备上的分布策略可分层。FSDP 节省参数、梯度和状态副本，序列并行切长上下文激活，专家并行分专家权重；选取度数时要看通信临界段与数据峰值。',
    mechanism: 'VeOmni 从模型接口外应用并行配置。Ulysses 类序列并行先沿序列切 token，再用 all-to-all 做头维布局变换让每 rank 看到完整序列的一部分头。EP 将路由的 token 送往持有专家的 rank，并通过重排还原输出。',
    implementation: '按模态做打包和动态批次，使用 FlashAttention 或专家内核，重算节省激活内存，ByteCheckpoint 支持高效分片保存恢复。异步 SP 将通信与 Q/K/V 等计算排入独立流，必须用事件确保消费状态已准备。',
    example: '8 张卡可设数据维 2×序列维 2×专家维 2；每个维度通信限定在对应拓扑。把 64K token 分给两 SP rank，每 rank 先持 32K；交换后每 rank 处理少一半的注意力头，但这部分头可见完整 64K 整体上下文。',
    tradeoff: '某种通信可能与另一种共享带宽而相互拖累。过高 EP 让专家小批矩阵吞吐下降，过高 SP 增大序列重排开销；用表中 Qwen 骨干系统实验可复核效果，不能将这些卡数归给 Seed1.5-VL 或 Seed2。',
    evidence: [e('veomni', '§3.2.1–3.2.3，FSDP / SP / EP', 5), e('veomni', '§3.2.4–3.2.5，组合并行、内核与检查点', 7), veomniPerf],
    facts: [
      fact('三维并行实验', '基于 Qwen3-30B-A3B，128 GPU，支持约 160K 序列', 'Fig. 6(a) 系统实验可达组合；横轴上界 192K 不等于所有组合都可完成', veomniPerf),
    ],
  },
  {
    id: 'seed2-disclosure-scope', title: 'Seed2.0 模型卡如何界定端点和工程证据', domain: 'evaluation',
    constraint: '一个模型系列可能有多个实际端点和更新日期。同名产品的吞吐、定价、视觉输入范围和评测成绩会随具体端点变化；从发布对比中无法确定训练规模、损失与基础硬件。',
    principle: '评估层记录模型卡版本、端点、采样协议与计分单位，复现层记录具体配方。只有报告直接描述的训练阶段或独立系统试验可填训练工程比较。',
    mechanism: '首发 PDF 主要说明 Pro、Lite、Mini 三档及长文档、长视频、指令遵循、代码和代理工作流的评测。首发卡的性能/价格比较关注上线任务；这类单位用于产品推理成本，不是训练 token 或 GPU 小时。',
    implementation: '固定 PDF 散列和本地页码，在团队档案把 Seed2.0 Pro 标为发布端点。架构、专家、训练上下文日程、优化器、采样混料与硬件写为该卡未披露。需研究字节训练的数值层时检查 Seed1.5-VL、BAGEL 与 VeOmni 的阶段表及系统论文。',
    example: '报告若给每百万输入 token 的 API 价 P，把 4,000 输入 token 计费为 0.004P。这个值包含上线系统的商业定价，无法据此推出训练计算量；需要另外获取每阶段设备时与芯片计费依据。',
    tradeoff: '模型卡有效说明可用任务与业务边界，同时省略了足以做等算力预训练实验的信息。按报告和变体比较可追踪证据，但长期延续性需要保留不同日期的卡和检验协议。',
    evidence: [seed2Card, e('seed2', '§2 生产任务与成本对比', 3), seedRecipe, bagelRecipe],
    facts: [fact('首发档位', 'Pro / Lite / Mini，三个档位', '官方首发模型卡服务变体；参数规模值未列', seed2Card)],
  },
]

const seedDossier: OrganizationDossier = {
  id: 'bytedance', name: '字节 / Seed',
  thesis: '用 Seed-OSS 看纯文本基础权重与合成指令对照，用 Seed1.5-VL 看真实多模态训练跨度，用 BAGEL 看理解与生成的联合算法，用 VeOmni 读独立系统实现。Seed2.0 首发卡记录产品端点及任务表现。',
  readingOrder: [
  {
    "label": "Seed1.5-VL §2 与表 4：原生视觉编码及多模态阶段",
    "evidence": [
      {
        "sourceId": "seed15vl",
        "locator": "Seed1.5-VL §2 与表 4：原生视觉编码及多模态阶段"
      }
    ]
  },
  {
    "label": "Seed1.5-VL §5 和 VeOmni §3–4：通信与恢复",
    "evidence": [
      {
        "sourceId": "seed15vl",
        "locator": "Seed1.5-VL §5 和 VeOmni §3–4：通信与恢复"
      },
      {
        "sourceId": "veomni",
        "locator": "Seed1.5-VL §5 和 VeOmni §3–4：通信与恢复"
      }
    ]
  },
  {
    "label": "BAGEL §2–4：联合目标、掩码和混合比例",
    "evidence": [
      {
        "sourceId": "bagel",
        "locator": "BAGEL §2–4：联合目标、掩码和混合比例"
      }
    ]
  },
  {
    "label": "Seed-OSS 卡与 Seed1.5-Thinking §4–5：文本预训对照和推理后训",
    "evidence": [
      {
        "sourceId": "seedoss-card",
        "locator": "Seed-OSS 卡与 Seed1.5-Thinking §4–5：文本预训对照和推理后训"
      },
      {
        "sourceId": "seed15thinking",
        "locator": "Seed-OSS 卡与 Seed1.5-Thinking §4–5：文本预训对照和推理后训"
      }
    ]
  },
  {
    "label": "Seed2.0 模型卡：按端点读报告",
    "evidence": [
      {
        "sourceId": "seed2",
        "locator": "Seed2.0 模型卡：按端点读报告"
      }
    ]
  }
],
  modelIds: ['seed15-vl', 'seed15-thinking', 'seed-oss-36b-base', 'seed-oss-36b-base-wosyn', 'seed-oss-36b-instruct', 'bagel-7b-mot', 'seed2-pro-2026-02'],
  stages: [
    { name: 'Seed-ViT 独立视觉预训练', input: '无标签图像、图文对、带描述的视频', objective: '遮盖特征重建 → 原生分辨率对比 → omni-modal', trainable: '独立视觉学生；教师特征固定', output: '保持原生分辨率几何的视觉权重', evidence: [seedViT, seedVisionStages] },
    { name: 'Seed1.5-VL 阶段 0 / 桥接', input: '16B multimodal token、两个预训练端点', objective: '把视觉向量投到语言模型空间', trainable: '仅两层 MLP', output: '对齐初始化', evidence: [seedRecipe] },
    { name: 'Seed1.5-VL 阶段 1 / 混合训练', input: '3T token，图文交错、OCR、定位及少量纯文本', objective: '视觉知识、高精度读图与定位', trainable: 'ViT、MLP、稀疏 LLM 全参', output: '32,768 token 训练检查点', evidence: [seedRecipe] },
    { name: 'Seed1.5-VL 阶段 2 / 长序列训练', input: '240B token，平衡混料并增加视频、编程与 3D', objective: '延拓到 131,072 token、强化长依赖', trainable: '全参；保留 AdamW 状态', output: '多模态底座', evidence: [seedRecipe] },
    { name: 'Seed1.5-VL 后训练 / SFT', input: '通用指令、纯文本与长推理示范', objective: '拒绝采样后做监督微调', trainable: '冻结视觉编码器，训练其他模块', output: '支持 131,072 token 的 SFT 检查点', evidence: [e('seed15vl', '§4 与 Fig. 4', 15), seedVlSft] },
    { name: 'Seed1.5-VL 后训练 / 混合 RL', input: '开放偏好与可验证任务；SFT 生成的 rollout', objective: 'PPO，按提示类型分流奖励与 KL', trainable: '分别调度策略和价值；奖励模型先训练', output: '发布视觉推理模型', evidence: [seedVlRl, seedRecovery] },
    { name: 'BAGEL 联合理解/生成', input: '从 image-text 对齐到混合交错、续训和高质量 SFT', objective: '文本 CE + 连续 latent flow MSE', trainable: '对齐仅 MLP；预训练阶段除了 VAE 的全参', output: '开源权重 BAGEL-7B-MoT', evidence: [bagelRecipe] },
  ],
  claims: seedClaims,
  disclosures: [
    { field: '阶段预算与训练长度', status: 'reported', detail: 'Seed1.5-VL 三阶段有官方 token、上下文、批量和 warmup。BAGEL 分四阶段列训练步、曝光量与上下文。', evidence: [seedRecipe, bagelRecipe] },
    { field: '基础文本模型规模', status: 'partial', detail: 'Seed-OSS-36B 有正式模型表，Seed1.5-Thinking 公开 200B/20B；Seed1.5-VL 报告所接文本基座仅列约 20B 激活数。', evidence: [seedOss, seedThinking, seedRecipe] },
    { field: '合成指令与语料清单', status: 'partial', detail: 'Seed-OSS 的两个 Base 声明有无合成指令，配料具体取样比例、逐阶段样本与数据许可证清单没有公开。', evidence: [seedOss] },
    { field: '训练精度', status: 'partial', detail: 'Seed1.5-Thinking FP8 明确是 rollout 阶段；Seed1.5-VL §5 列出重算、卸载和内核，未列每模块训练精度表。', evidence: [seedRollouts, seedParallel] },
    { field: '并行拓扑与时耗', status: 'partial', detail: 'VLM 披露视觉/语言的并行维度及 H800 归一时耗；报告未列完整硬件和各维度卡数。VeOmni 集群实验单独计量。', evidence: [seedParallel, veomniPerf] },
    { field: '稳定与数据恢复', status: 'reported', detail: 'MegaScale 和 ByteCheckpoint 处理异常恢复；公开了预取、广播和选择性重算。', evidence: [seedParallel, seedRecovery] },
    { field: 'Seed2.0 预训练配方', status: 'unreported', detail: '当前固定版面是产品模型卡，未列逐变体参数、数据混比、优化器、硬件与训练预算。', evidence: [seed2Card] },
    { field: 'BAGEL 权重与复现范围', status: 'partial', detail: '发布权重及训练指南；样例工程不是原 5T 规模训练数据、运行状态或性能快照。', evidence: [bagelRecipe, bagelGuide] },
  ],
  sources: ['seed15vl', 'seed15thinking', 'seedoss-card', 'seedoss-instruct-card', 'bagel', 'bagel-code', 'bagel-model-code', 'veomni', 'seed2'],
}


const gpt2Data = e('gpt2', '§2.1 Training Dataset', 3)
const gpt2Model = e('gpt2', '§2.2 Input Representation、§2.3 Model / 表 2', 4)
const gpt3Model = e('gpt3', '§2.1 Model and Architectures / 表 2.1', 8)
const gpt3Mix = e('gpt3', '§2.2–2.3 / 表 2.2，样本权重与轮次', 9)
const gpt3Filter = e('gpt3', '附录 A Common Crawl Filtering', 43)
const gpt3Train = e('gpt3', '附录 B Details of Model Training', 43)
const gpt3Contam = e('gpt3', '§4 与 Fig. 4.1，13-gram 污染审计', 31)
const gpt3Cost = e('gpt3', '附录 D Total Compute Used to Train Language Models / 表 D.1', 46)
const instructSteps = e('instructgpt', '§3.1 High-level Methodology 与 Fig. 2', 6)
const instructData = e('instructgpt', '§3.2 Dataset', 7)
const instructFit = e('instructgpt', '§3.5 Models，SFT 和 RM', 8)
const instructPpo = e('instructgpt', '§3.5 Models，PPO-ptx 目标', 9)
const gpt4Scope = e('gpt4', '§2 Scope and Limitations of this Technical Report', 2)
const gpt4Scaling = e('gpt4', '§3 Predictable Scaling / Fig. 1–2', 3)
const gpt4oModel = e('gpt4o', '§1 Introduction / §2 Model data and training', 1)
const gpt4oSafety = e('gpt4o', '§2.1–3.1，数据筛选与多阶段评估', 2)
const gpt5Model = e('gpt5', '§1 Introduction，组件与路由（印刷页 4）', 5)
const gpt5Training = e('gpt5', '§2 Model data and training（印刷页 5）', 6)
const gptOssSpecs = e('gptoss', '§2 表 1 / §2.1–2.2（印刷页 4）', 5)
const gptOssTrain = e('gptoss', '§2.3–2.4（印刷页 5）', 6)
const gptOssPost = e('gptoss', '§2.5 Post-training（印刷页 6）', 7)

const openAiClaims: EngineeringClaim[] = [
  {
    id: 'openai-webtext', title: 'GPT-2 用链接代理信号得到 WebText', domain: 'data',
    constraint: '通用网页爬取包含广告、重复导航、薄内容和机器生成页，字节规模不能代表学习价值。逐文章人工评价的成本极高，质量代理信号又受平台用户与语言分布偏差影响。',
    principle: '用可扩展而有解释性的质量代理做第一层抽样，再抽取正文并去重。记录候选链接、提取后的文档与最终字节体积，可以分清每一步如何改变数据分布。',
    mechanism: 'GPT-2 从达到至少三个 karma 的 Reddit 外链构建候选。抽出的正文经过启发式清洗和去重，从 WebText 排除 Wikipedia，以降低常见评测资源重叠风险。报告明确区分约 4,500 万候选链接和正式语料文档。',
    implementation: '可按链接建立文档表，登记域名、链接时间和正文状态，清理模板和重复文本；清洗后再统计站点与语言占比分布。在验收时核对与任务数据的同源转载匹配情况，避免仅删掉一个域名就视为完全去污染。',
    example: '100 条合格链接中有 35 条转载、10 条页面无法抽正文，清理后最多 55 篇。若训练把三份转载都保留，同一段概率质量会增加，模型可能在评估中背出文章标题而不能泛化到新事件。',
    tradeoff: '人气代理倾向社区认可、网页存活且语言适配的材料，冷门知识、新作者及少数语言覆盖会不足。文档样本对文本数量提供量纲，但无法从 40 GB 唯一确定训练 token 曝光量。',
    evidence: [gpt2Data, gpt2Model],
    facts: [
      fact('候选来源阈值', '至少 3 karma', 'Reddit 外链被纳入候选的条件', gpt2Data),
      fact('最终 WebText', '略超 800 万文档、约 40 GB 文本', '清洗去重后的语料体积，区别于训练 token 总量', gpt2Data),
    ],
  },
  {
    id: 'openai-gpt2-bytes-preln', title: 'GPT-2 可逆字节分词和深层残差路径', domain: 'architecture',
    constraint: '跨网页、语言和代码域会遇到训练词表未覆盖的字符。若将未知字符替换成同一标志，模型失去原文区分；层数增加时，多路残差相加也会放大激活尺度。',
    principle: '字节级基本表给 Unicode 字符可逆的路径，常见片段靠合并减少序列长度。深残差模型需要让梯度沿相对平滑的主路径传播，并控制每层加进主路径的初始化幅度。',
    mechanism: 'GPT-2 在字节上做 BPE，限制跨字符类别的不必要合并，词表为 50,257。Transformer 把归一化移动到子块输入，最后再归一化，并缩放初始化时的残差层权重。GPT-3 继承可逆分词和预归一化。',
    implementation: '建立可逆字节映射，分别测试解码能够恢复换行、空格和罕见文字；保存合并表与版本，避免不同字节处理导致每 token 成本失去可比性。模型初始化时辨明 residual branch 与 embedding、输出头等参数。',
    example: '一个未见字符占三个 UTF-8 字节，最坏可分成三项且可以复原。若残差路径近似叠加 n 个方差相同、互不相关的分量，把每个幅度除以 √n 后总体方差仍近似同阶。',
    tradeoff: '可逆字节分词在高频语言通常紧凑，罕见字符仍可能被碎切，令相同文字长度消耗更多 token。预归一化有利于梯度传播，仍需优化器、初始化与数据尺度共同控制稳定性。',
    evidence: [gpt2Model, gpt3Model],
    facts: [
      fact('GPT-2 分词词表', '50,257 项', '官方报告的字节级 BPE 配置', gpt2Model),
      fact('GPT-2 上下文与批量', '1,024 token；batch size 512', '§2.3 的报告口径；与 GPT-3 全局 token 批量的单位分开', gpt2Model),
    ],
  },
  {
    id: 'openai-gpt3-mixture', title: 'GPT-3 区分语料池容量、取样权重和曝光轮次', domain: 'data',
    constraint: '大的网页池能提供规模和广覆盖，但每单位文本质量高度不均；小容量的书籍、精选站点和百科包含高信息密度内容，也有过采样与记忆风险。按数据池等比例随机采样会由大来源支配。',
    principle: '语料容量是库存，采样权重是每步抽样分布，轮次等于看到的该来源 token 数除以库存。不同样本平均长度、权重取整和实际打包形态会让抽样比例与 token 曝光比例分开。',
    mechanism: 'GPT-3 对公共爬取以高质量库作正例、原始 Common Crawl 作负例，训练逻辑回归质量评分器做重采样。用基于文档特征的 MinHash 做模糊去重，清除语料内部和跨语料重叠，再按表 2.2 设置多来源权重。',
    implementation: '保留每来源过滤后池大小、固定来源采样配置、抽样计数、有效 token 上账与过轮标记。报告的训练在单个来源轮次用尽前无放回。用独立验证集测每个来源 loss，辅助判断更多同一数据是学习或记忆。',
    example: '20B token 语料池，若实际投喂 50B token 是 2.5 个池轮次。设两来源抽到的样本数相同，平均长度分别 200 和 800 token，长来源会贡献 80% token。报告表格各列应按本身定义读取。',
    tradeoff: '质量重采样相当于重定义目标分布，会降低低资源语言和非典型文风权重。模糊去重能消除转载，也可能把同一概念的独立表达当重复；判定阈值需与下游评估隔离测试。',
    evidence: [gpt3Mix, gpt3Filter, gpt3Train],
    facts: [
      fact('Common Crawl 条目', '410B 池 token、60% 抽样权重、0.44 轮', '表 2.2 过滤来源；轮次为 300B 总训练口径', gpt3Mix),
      fact('Wikipedia 条目', '3B 池 token、3% 抽样权重、3.4 轮', '表 2.2 权重为抽样例占比，四舍五入；保留原报告轮次', gpt3Mix),
      fact('模糊去重规模影响', '语料平均减少约 10%', '附录 A 的文档级去重，区别于基准清理', gpt3Filter),
    ],
  },
  {
    id: 'openai-gpt3-packing', title: 'GPT-3 固定长度打包与文档隔离的选择', domain: 'architecture',
    constraint: '文档长度跨度大，把每条短文补至完整窗口浪费算力；将多篇相邻放入同一行虽然减少填充，却会给模型跨文档的可见历史。是否切断它会影响模型看到的前缀分布。',
    principle: '训练的原子单位是有损失的 token 及可见上下文。打包器负责排列和边界符，注意力掩码决定可以读什么，损失掩码决定哪些位置反馈梯度；三者应独立记录。',
    mechanism: 'GPT-3 始终使用完整 2,048 token 窗口，把多份短文档接到同一序列，以文末特殊 token 分隔；附录 B 明说未为跨文档位置添加特别屏蔽。模型可以学习从分隔符判断前后无关。',
    implementation: '同一训练序列按 next-token shift 产生标签，保留文末标志，因果掩码仍防止读取未来。独立复现实验可分别测试历史可见和按文档块隔离两种，固定 token 数、分词、位置编号、优化器与数据顺序。',
    example: '四份 512 token 文档各自补齐到 2,048 会用 8,192 个槽，只带 2,048 真实 token。打包至一行接近满载；准确算入文末符后可能留一个短尾。后一文档起点是否能看前文由掩码决定。',
    tradeoff: '跨文档历史可使模型练习断开上下文，但也可能引入无关邻接和文档间统计关系。局部窗口层减少部分无关对；全局层仍能跨到前文，评估续写或文档级困惑度时要说明这项选择。',
    evidence: [gpt3Train, gpt3Model],
    facts: [
      fact('训练窗口', '2,048 token', 'GPT-3 八个规模，预训练序列', gpt3Model),
      fact('跨文档规则', '文末 token 分隔；无额外文档级 mask', '附录 B 所述压实训练', gpt3Train),
    ],
  },
  {
    id: 'openai-gpt3-adam-batch', title: 'GPT-3 暖启动、批量爬坡与 Adam 动量', domain: 'optimization',
    constraint: '训练初期参数和矩估计未稳定，大步长容易放大极端梯度；固定大批次也可能算了很多近似重复梯度。训练后期梯度信号较弱，需要更多样本压低噪声并维持并行效率。',
    principle: '把学习率和批大小作为两个独立控制量。学习率控制单次更新幅度，批量影响估计方差和每步吞吐；使用 token 作时钟，可比较不同全局批下的学习率阶段。',
    mechanism: 'GPT-3 报告通过梯度噪声尺度指导批量选择。每个规模用 Adam、全局范数截断和正则化；线性学习率暖启动后按余弦衰至峰值十分之一。全局批从 32K token 逐渐到各规模的上限。',
    implementation: '在累积微批梯度、跨数据副本汇总后再做全局裁剪，将累积步数与有效 token 区分。维护已见训练 token 计数以计算学习率和 batch ramp；恢复时需要同步矩估计、计步器、数据采样状态。',
    example: '梯度向量 (3,4) 的全局 L2 范数为 5，剪到 1 时乘 0.2 得 (0.6,0.8)。175B 峰值 6e-5，报告余弦终值约 6e-6。若误用固定 3.2M token 带入 300B÷3.2M，就遗漏训练早期批量爬坡。',
    tradeoff: '大批量降低噪声，但每个语料 token 获得的优化步减少，可能错过早期探索。过小学习率难适应新区域，过大则增加损失尖峰。固定峰值比例的结论只适用于已列规模和优化配方。',
    evidence: [gpt3Model, gpt3Mix, gpt3Train],
    facts: [
      fact('大规模全局批与峰值', '3.2M token / 更新；6e-5', 'GPT-3 175B 的满批目标和表 2.1 最高学习率', gpt3Model),
      fact('调度', '375M token 暖启动；约 260B token 衰到 10%；4–12B token 批量爬坡', '全规模配方，批量爬坡范围取决于模型大小', gpt3Train),
      fact('优化超参', 'β₁=0.9，β₂=0.95，ε=1e-8；剪裁 1.0；权衰减 0.1', '按附录 B 记录为 Adam 与所述衰减', gpt3Train),
    ],
  },
  {
    id: 'openai-gpt3-distributed', title: 'GPT-3 宽度与深度切分，计算量和设备时分开', domain: 'systems',
    constraint: '175B 参数、梯度与优化器状态无法简单放进单卡。跨所有设备复制或由一个节点频繁搬整个大矩阵都容易被通信压垮。若只给芯片数，仍未知有效计算和数据等待占比。',
    principle: '矩阵维度切片解决单层不适配，依深度把不同块放到不同设备组。跨层转激活，跨张量并行组交换部分乘积；应优先把频繁集体通信留在高速互连区域。',
    mechanism: '论文披露大模型把矩阵乘宽度与网络深度一起切分，以降低跨节点传输；在 Microsoft 高带宽 V100 上训练。报告用模型参数和 token 等估计总 FLOPs，并给各规模同表；不包含可逐项复现的节点网格。',
    implementation: '教学复现可把列分片层输出各自留本地，完成行分片层后用规约相加；深度组只传边界激活。测服务时间时把算子耗时、通信、流水闲置和数据 IO 分开。报告未列具体微批和调度，台阶气泡只能作为教学模型。',
    example: '理想均匀流水有 4 段与 8 个微批，单向全填排理论利用率为 8/(8+4−1)≈72.7%。计算 6ND 用 175B×300B×6 得 3.15×10²³ FLOPs 量级，接近表 D.1；它不等于 V100 小时。',
    tradeoff: '较多张量切分降低单卡计算，却会提高通信占比；较多深度段增加流水气泡和在途激活数。次序、互连、累积精度和硬件峰值不能从论文估计 FLOPs 逆推。',
    evidence: [gpt3Model, gpt3Mix, gpt3Cost],
    facts: [
      fact('175B 计算', '3.14×10²³ FLOPs', '表 D.1 的预训练模型计算估计，不是硬件计量', gpt3Cost),
      fact('训练设备', 'Microsoft 高带宽 NVIDIA V100 集群', '所有 GPT-3 规模；报告未列运行 GPU 时', gpt3Mix),
    ],
  },
  {
    id: 'openai-gpt3-decontamination', title: 'GPT-3 用重叠子集诊断评估污染', domain: 'evaluation',
    constraint: '公开抓取和基准集都可能收录同一段网页文本。模型越大，可能越擅长记忆测试原句；若训练后才发现去污染错误，重新从头训练代价巨大。',
    principle: '训练前匹配移除和训练后重叠审计承担不同任务。若正文真实能力提高，干净子集也应提升；同时清洁子集与全体可能难度不同，需要报告保留率与统计不确定性。',
    mechanism: 'GPT-3 对预训练数据与开发/测试基准寻找近似重叠，附录 C 以连续词片段匹配构造检查。报告承认过滤实现使部分重叠遗漏，训练后按全量与 clean subset 分开分析效果。',
    implementation: '构造统一规范化和 N-gram 索引，审计时对极短问题调整最大 n 并对常见短语做复核。每个任务记录命中例数量、阈值、人工复核规则，以及 clean subset 准确率与原始样本难度。',
    example: '100 道题里 20 道标记重叠，原全体正确 70；干净 80 道正确 50，得 62.5%。剩余 20 道全对提示可疑，但若重叠组恰好是难度最低的题，差异仍不足以单独确认记忆。',
    tradeoff: '严格匹配捕获翻印和原句，对改写、翻译和编码变形敏感度低；短片段匹配又容易误报。把评估污染设为字段有助于面对方法局限，同时不能据一次筛查宣布所有数据洁净。',
    evidence: [gpt3Contam, e('gpt3', '附录 C Contamination Studies，过滤与审计细节', 44), gpt3Mix],
    facts: [
      fact('重叠审计粒度', '上限 13-gram；短样本可更短', '§4 及附录 C 的条件', gpt3Contam),
      fact('训练前过滤局限', '报告确认有实现遗漏；未从头重训', '§2.2 污染说明', gpt3Mix),
    ],
  },
  {
    id: 'openai-instructgpt-posttraining', title: 'InstructGPT 的 SFT、偏好奖励与 PPO-ptx', domain: 'optimization',
    constraint: '语言预训练拟合语料分布，对用户是否接受回答没有直接反馈。单独优化一个奖励模型，又可能利用其盲点、过度偏离 SFT 或让原有 NLP 能力下降。',
    principle: '把示范、偏好评分和在线策略探索拆开。SFT 提供输出分布起点，奖励模型用相对排序取代逐字符真值，策略梯度控制奖励和相对固定起点的漂移。',
    mechanism: '标注人员先写示范做 SFT，再比较同一提示的多条生成回复，从成对差值训练奖励模型。PPO 对生成策略施加相对 SFT 的逐 token KL。PPO-ptx 额外混入旧预训练分布的语言建模梯度，缓解部分公共任务回退。',
    implementation: '对 prompt 与回复存边界，SFT 监督示范输出；偏好阶段保存同提示组以免拆分导致数据泄漏。PPO 追踪固定参考模型、在线策略、奖励模型和价值更新，按预训练/后训练分别统计 tokens、评估和 GPU 时。',
    example: '两答案的奖励预测为 1.2 与 0.2，则较高者胜出的 sigmoid 概率约 0.731。若策略奖励增加 0.40 但累计 KL 增加 0.50，取系数 0.2，净收益约 0.30；实际报告使用更完整目标。',
    tradeoff: '人类排序反映特定标注规范和提示集合，不能代表所有用户；匹配旧数据梯度需要额外算力。1.3B 后训练偏好胜 175B 基座是对应提示分布的人评，不用于推断前者的预训练规模更优。',
    evidence: [instructSteps, instructData, instructFit, instructPpo],
    facts: [
      fact('训练提示规模', 'SFT 约 13K、RM 约 33K、PPO 约 31K', '训练提示数，不是 token 或相互独立的用户数', instructData),
      fact('SFT 训练', '16 epochs，余弦调度，残差 dropout 0.2', 'InstructGPT 的 SFT 阶段配置；与 GPT-4 或 GPT-5 无直接配方传递证据', instructFit),
    ],
  },
  {
    id: 'openai-gpt4-predictable-scaling', title: 'GPT-4 用小训练预测终点，并冻结预测协议', domain: 'evaluation',
    constraint: '前沿整次训练难以多次重跑；继续数月之后才发现优化或数据错误，损失巨大。只用某一答题分数外推容易被任务的阈值效应、尝试次数和评估噪声误导。',
    principle: '让小规模与目标运行在可比的数据、优化和语料切片下，拟合随算力的剩余损失，再提前承诺预测及区间。loss 较连续、统计利用率高；能力指标更离散，需按任务校准。',
    mechanism: 'GPT-4 用内部代码库的 held-out next-token loss，以 L(C)=aC⁻ᵇ+c 外推训练终点。另在 HumanEval 子集上按题目难度分桶，用对数通过率的聚合关系作能力预测；报告另列有不按预期扩展的现象。',
    implementation: '固定 eval 文档、分词、损失归一化与小跑超参规则，保存独立拟合记录，提前写入预测再读取目标终点。训练运行中仍需监控是否偏离计划；用早期目标曲线更新拟合属于另一种实验方式。',
    example: '若 L(C)=1+2C⁻¹ᐟ²，C=16 时是 1.5，C=64 时是 1.25；增四倍计算使超出不可约项的损失减半。把 c 错当 0 会把同一曲线外推到不合理下界。',
    tradeoff: '预测终点技术可减少大实验，但折算算力、数据和硬件仍有条件。GPT-4 报告以相对算力说明验证，不公开绝对 FLOPs、硬件和架构；也无法据一项代码成绩倒推参数。',
    evidence: [gpt4Scope, e('gpt4', '§3.1 Loss Prediction 与 §3.2 Capability Prediction', 2), gpt4Scaling, e('gpt4', '§3.2–4，预测式评估的偏差', 4)],
    facts: [
      fact('损失预测小跑', '计算差距约达 10,000 倍', '§3.1 的代码库 held-out 损失外推训练点；仅给相对计算量', e('gpt4', '§3.1 Loss Prediction', 2)),
      fact('能力图示', '23 道编程题', 'Fig. 2 的一个 HumanEval 分桶，仅是图示子集', gpt4Scaling),
    ],
  },
  {
    id: 'openai-gpt4o-omni', title: 'GPT-4o 的端到端多模态与时间量纲', domain: 'context',
    constraint: '串联语音识别、文本模型与语音合成，会在中间文字接口丢失声音节律、语调或重叠声，延迟还要跨多个阶段。端到端网络仍需要同时处理输入输出模态和可测服务边界。',
    principle: '让统一网络从多模态上下文直接给出目标输出，以避免强制文字中间瓶颈。训练侧记录训练样本角色、目标和人类反馈；服务侧记录首音响应、总响应、解码吞吐和输入条件。',
    mechanism: 'GPT-4o 系统卡确认一个自回归 omni 模型端到端训练，输入可组合文本、音频、图像和视频，输出可组合文本、音频和图像。系统卡报告文本与语音能力的资料截止期，并分别记录训练数据筛选、后训练和部署保护。',
    implementation: '只根据卡建立输入和输出能力矩阵。o200k 文本编码可由 gpt-oss 卡 §2.3 交叉确认。音画编码、码率、帧间采样、文本和音频损失权重、长序列排程都需额外证据，服务延迟统计应留在独立字段。',
    example: '若串联系统首段 140 毫秒、推理首字 180 毫秒、语音合成首片段 120 毫秒，则顺序开销约 440 毫秒。端到端系统可省部分阶段等待，但不代表前向 FLOPs 或每个请求都更少。',
    tradeoff: '端到端数据质量和可用监督覆盖不同通道，训练失败也更难定位到明确模块。系统卡的真实音频时延来自运行设置，配额、流式算法和网络处理会影响公平对比，不能当芯片利用率。',
    evidence: [gpt4oModel, gpt4oSafety, gptOssTrain],
    facts: [
      fact('首音响应描述', '最快 232 ms、平均 320 ms', '系统卡所述音频响应表现，推理体验口径', gpt4oModel),
      fact('预训练数据截止', '2023 年 10 月', '系统卡明确指文本和语音能力的数据时间边界，非整个系统的版本日期', gpt4oModel),
    ],
  },
  {
    id: 'openai-gpt5-training-vs-router', title: 'GPT-5 产品分流、模型后训练和并行推理', domain: 'evaluation',
    constraint: '短问答、视觉理解与工具任务对延迟容忍度不同。一项平均得分可能混有路由器分配、推理时预算、工具调用及安全行为，不能直接说明基础模型训练变化。',
    principle: '先明确计算发生的时刻和尺度。请求级路由决定哪条服务路径处理整次请求；MoE token 路由在每次前向的局部层选择专家；训练预算、推理预算和并行重采样各有明确定义。',
    mechanism: 'GPT-5 发布系统包含 main、thinking、mini 和实时路由器。路由参考请求类型、难度、工具需求与明确意图，并持续训练。thinking-pro 是使用并行测试时计算的设置；系统卡另述资料类别和思考/安全后训。',
    implementation: '评测登记组件名、默认路由是否启用、思考预算、并行采样次数、工具和最大 token；对底座披露栏只填卡中可直接验证的项目。工程估计若需区分服务开销，按路由决策、模型首 token、工具等待和输出分别记时。',
    example: '100 个请求有 80 个进入 1 单位成本的 fast、20 个进入 5 单位成本的 thinking，平均为 1.8 单位。若路由把 10 个简单题改走 thinking，均值涨到 2.2；参数规模和预训练预算即使没变也会出现这个差异。',
    tradeoff: '自适应分流改善质量与响应时间，但请求难度分布变化会使端到端平均值不可直接比较。系统卡可支持组件关系与服务评估，架构、数据量和训练集群依然缺可复现记录。',
    evidence: [gpt5Model, gpt5Training],
    facts: [
      fact('报告主测组件', 'gpt-5-main 与 gpt-5-thinking', '官方 §1；mini 等在附录单列，Pro 设置为并行测试时计算', gpt5Model),
      fact('数据披露粒度', '公开源、合作许可及训练流程相关来源类别', '§2；无底座 token 总量和变体混合比例', gpt5Training),
    ],
  },
  {
    id: 'openai-gptoss-routing-attention', title: 'gpt-oss 开放权重的 top-4 专家、GQA 与注意力 sink', domain: 'architecture',
    constraint: '提高参数容量会抬高每 token 计算和常驻存储。全局注意力对长上下文成本高，局部窗口又容易丢失远端信息；softmax 以单位和为约束会迫使模型关注某些输入，即使都无关。',
    principle: '专家容量和活跃计算可分开，局部/全局交替保留信息通路，GQA 降低 K/V 重复。增加学得的 softmax 分母槽，让“当前其实无须读任何历史”可以通过小的聚合权重表示。',
    mechanism: 'gpt-oss 两规模都按线性 router 选 top-4 SwiGLU 专家，再对所选分数归一。64 查询头共享 8 个 KV 头，128 token 带状层和全局层交替；长全局层用 RoPE/YaRN。每头有一个学得的分母偏置。',
    implementation: '按激活后的专家索引分桶计算，再聚合回 token 顺序，保留每层专家数、top-k 与共享注意力参数。实现时分别核对局部 mask、全局长度、长上下文缩放和 sink 项；活跃参数统计按表 1 计入输出投影。',
    example: '已有两个可见分数均为 0，若 sink 也为 0，每个实际 token 只拿 1/3 权重，两者和 2/3。没有 sink 时各占 1/2，必须使用完整注意力质量。更高 sink 逐渐降低有效历史的聚合幅度。',
    tradeoff: '较少专家激活减每 token 算术，但训练和部署仍要保存所有专家，路由负载不均也会产生通信尾部。KV 共享和局部窗口提速有硬件与序列边界，公开权重可验证结构但不能复盘所有训练超参。',
    evidence: [gptOssSpecs, gptOssTrain],
    facts: [
      fact('120b', '116.83B 总、5.13B 激活、128 专家/块', '表 1 参数口径含输出权重、不计输入嵌入为激活', gptOssSpecs),
      fact('20b', '20.91B 总、3.61B 激活、32 专家/块', '两模型均 top-4，激活口径同表', gptOssSpecs),
      fact('位置与窗口', '128 token 带状；全局 131,072 token', '注意力模式和 YaRN 扩展；不代表每步训练序列长度', gptOssSpecs),
    ],
  },
  {
    id: 'openai-gptoss-train-deploy', title: 'gpt-oss 区分 H100 训练与 MXFP4 部署成本', domain: 'precision',
    constraint: '专家大多不参加每个 token 运算，但仍要驻存权重；训练还持有梯度、状态和中间激活。相同显存标称值能否容纳权重取决于量化分组和实际缓存。',
    principle: '按权重、在线激活、优化器状态和服务 KV 分列。GPU 小时乘的是实际持有资源时间，发布权重体积乘的是每个参数编码位宽，两个量纲不能互换。',
    mechanism: '模型卡披露预训练在 H100 上用 PyTorch、专家优化 Triton 内核和 FlashAttention；数据为万亿级文本。后训练阶段将 MoE 权重量化到 MXFP4，含尺度平均 4.25 bit/参数；MoE 权重占总量九成以上。',
    implementation: '归档时保留模型卡实际的 60.8 GiB / 12.8 GiB 检查点体积、部署容量条件和独立 GPU 时间。不用发布矩阵导出格式推断注意力、优化器状态或预训练权重精度，也不以卡时估计某站点商业成本。',
    example: '1B 个权重，纯 BF16 为 2 GB；按 4.25 bit 约 0.531 GB，省约 1.47 GB。若 90% 权重用该策略，其余 10% 保持 BF16，理想总约 0.678 GB/B，还需计元数据、临时反量化和 KV。',
    tradeoff: '低位权重能使部署更经济，但容易损害数值敏感通道，必须核查实际量化范围和当前内核。公开总 GPU 时和相对缩放强于可用估算，仍不足以恢复绝对 FLOPs、训练时长或节点数。',
    evidence: [gptOssSpecs, gptOssTrain, gptOssPost],
    facts: [
      fact('120b 训练用量', '约 210 万 H100 小时', '卡 §2.4 训练运行资源；20b 约少近一个数量级', gptOssTrain),
      fact('发布检查点体积', '60.8 GiB / 12.8 GiB', '表 1，120b/20b 的发布权重文件；不是训练峰值显存', gptOssSpecs),
      fact('量化权重位宽', '4.25 bit/参数（含尺度）', '后训练 MoE 部分 MXFP4，非整模型预训练精度', gptOssSpecs),
    ],
  },
]

const openAiDossier: OrganizationDossier = {
  id: 'openai', name: 'OpenAI',
  thesis: 'GPT-2 到 GPT-3 提供数据、目标、架构、优化和算力的可复现线索，InstructGPT 划出后训练链条。GPT-4 给扩展方法及披露边界，GPT-4o 和 GPT-5 系统卡记录各自发布形态；gpt-oss 则重新披露具体工程量。',
  readingOrder: [
  {
    "label": "GPT-2 §2 → GPT-3 §2 与附录 A–D：从配料、分词到优化和计算",
    "evidence": [
      {
        "sourceId": "gpt2",
        "locator": "GPT-2 §2 → GPT-3 §2 与附录 A–D：从配料、分词到优化和计算"
      },
      {
        "sourceId": "gpt3",
        "locator": "GPT-2 §2 → GPT-3 §2 与附录 A–D：从配料、分词到优化和计算"
      }
    ]
  },
  {
    "label": "InstructGPT §3：监督、偏好及 PPO-ptx",
    "evidence": [
      {
        "sourceId": "instructgpt",
        "locator": "InstructGPT §3：监督、偏好及 PPO-ptx"
      }
    ]
  },
  {
    "label": "GPT-4 §2–3：终点预测和报告边界",
    "evidence": [
      {
        "sourceId": "gpt4",
        "locator": "GPT-4 §2–3：终点预测和报告边界"
      }
    ]
  },
  {
    "label": "GPT-4o 与 GPT-5 §1–2：模态端点与部署路由",
    "evidence": [
      {
        "sourceId": "gpt4o",
        "locator": "GPT-4o 与 GPT-5 §1–2：模态端点与部署路由"
      },
      {
        "sourceId": "gpt5",
        "locator": "GPT-4o 与 GPT-5 §1–2：模态端点与部署路由"
      }
    ]
  },
  {
    "label": "gpt-oss §2：专家、位宽与 H100 时耗",
    "evidence": [
      {
        "sourceId": "gptoss",
        "locator": "gpt-oss §2：专家、位宽与 H100 时耗"
      }
    ]
  }
],
  modelIds: ['gpt3-175b', 'gpt3-13b', 'instructgpt-1p3b-ppo-ptx', 'gpt4-2023', 'gpt4o-2024', 'gpt5-thinking-2025', 'gpt-oss-120b', 'gpt-oss-20b'],
  stages: [
    { name: 'GPT-2 / GPT-3 因果预训练', input: 'WebText 或 GPT-3 五大来源配方', objective: '从左侧历史预测下一个文本 token', trainable: '语言模型全参，GPT-3 从多个规模独立训练', output: '可用 zero-/few-shot 提示的基础模型', evidence: [gpt2Model, gpt3Model, gpt3Mix] },
    { name: 'InstructGPT SFT', input: '人工示范与用户任务提示', objective: '学习示范回复分布', trainable: '从 GPT-3 权重初始化的策略模型', output: 'SFT 检查点、后续 KL 参考', evidence: [instructSteps, instructFit] },
    { name: 'InstructGPT 偏好奖励建模', input: '同提示下多条候选回复的人类排序', objective: '成对偏好概率最大化', trainable: '奖励模型，学习相对分数', output: '供 PPO 使用的标量奖励', evidence: [instructFit] },
    { name: 'InstructGPT PPO / PPO-ptx', input: '未标注提示、在线生成与奖励、可选预训练混料', objective: '受 KL 约束的策略优化，PPO-ptx 加预训练梯度', trainable: '在线策略与价值估计；SFT 作参照', output: '适配指令和偏好的后训练模型', evidence: [instructPpo] },
    { name: 'GPT-4o 端到端与发布', input: '组合模态样本、后训练信号与部署保护', objective: '单个自回归模型处理输入/输出多模态', trainable: '公开到单网络端到端粒度；各模块冻结表未披露', output: '图文、音频和视频输入的发布模型', evidence: [gpt4oModel, gpt4oSafety] },
    { name: 'gpt-oss 预训练与量化后训练', input: '万亿级文本、后续链式推理强化信号', objective: '自回归基础学习和推理后训', trainable: 'MoE Transformer；后训练用 MXFP4 专家权重', output: '120b 和 20b 的发布权重', evidence: [gptOssSpecs, gptOssTrain, gptOssPost] },
  ],
  claims: openAiClaims,
  disclosures: [
    { field: 'GPT-3 架构与计划', status: 'reported', detail: '八个规模，训练窗口、全局 batch、token 调度、Adam 和语料权重有正式表；V100 执行拓扑的精确维度未列。', evidence: [gpt3Model, gpt3Train, gpt3Mix] },
    { field: 'GPT-4 模型参数和绝对算力', status: 'unreported', detail: '论文 §2 明确排除模型大小、硬件、训练计算和数据构建等完整细节；小跑计算比无法推出目标值。', evidence: [gpt4Scope, gpt4Scaling] },
    { field: 'GPT-4o 多模态编码和混合比', status: 'partial', detail: '公开统一端到端网络和数据来源类别；未列各模态训练曝光量、编码器内部与损失权重。', evidence: [gpt4oModel, gpt4oSafety] },
    { field: 'GPT-5 底座训练细节', status: 'unreported', detail: '系统卡给组件行为、资料类别和安全后训，未拆各底座参数量、训练 token、学习率或设备数。', evidence: [gpt5Model, gpt5Training] },
    { field: 'GPT-5 路由和推理模式', status: 'reported', detail: 'main 与 thinking、实时路由、mini 和 Pro 并行测试时计算有明确名称和粒度。', evidence: [gpt5Model] },
    { field: 'gpt-oss 训练计算和格式', status: 'partial', detail: 'H100 GPU 小时、内核、分词与后训 MXFP4 有正式记录；预训练 token 仅数量级，未给完整并行与 batch。', evidence: [gptOssSpecs, gptOssTrain] },
    { field: '训练恢复与容错日志', status: 'unreported', detail: 'GPT-3 和 GPT-4 的相关节未给 bitwise 复现承诺、失败率、检查点频率和整体恢复代价。', evidence: [gpt3Mix, gpt3Train, gpt4Scope] },
    { field: 'InstructGPT 后训练数据单位', status: 'reported', detail: 'SFT、奖励模型和 PPO 分别报告训练提示数，公开训练流程与数据用途。', evidence: [instructData, instructFit, instructPpo] },
  ],
  sources: ['gpt2', 'gpt3', 'instructgpt', 'gpt4', 'gpt4o', 'gpt5', 'gptoss'],
}

const palmArchitecture = e('palm', '§2 Model Architecture / 并行块、MQA、SwiGLU', 5)
const palmScale = e('palm', '§2.1 表 1 与 §3 语料', 6)
const palmData = e('palm', '§3 表 2 与 §4 Training Infrastructure', 7)
const palmMesh = e('palm', '§4.1 跨 pod 梯度交换 / Fig. 2', 8)
const palmMfu = e('palm', '§4.2 Training Efficiency / 表 3', 9)
const palmOptimize = e('palm', '§5 Training Setup', 10)
const palmSpike = e('palm', '§6 Training Instability', 11)
const palm2Scale = e('palm2', '§2.1 IsoFLOP 曲线 Fig. 4；§2.2 消融见下一页', 7)
const palm2Data = e('palm2', '§3 Training dataset', 9)
const gShard = e('gshard', '§2.2 / group-level top-2 gating / Algorithm 1', 7)
const switchRoute = e('switch', '§2.2 Expert Capacity / Eq. 4–6', 7)
const switchPrecision = e('switch', '§2.4.1 Selective Precision / 表 2', 10)
const gspmdLayouts = e('gspmd', '§3.1–3.3，张量 layout 和网格', 3)
const gspmdCollectives = e('gspmd', '§4.2 Cross-partition Communications / §4.5', 7)
const pathwaysDataflow = e('pathways', '§4.4–4.6 异步调度与运行时', 6)
const geminiOneArch = e('gemini1', '§2 Model Architecture', 3)
const geminiOneInfra = e('gemini1', '§3 Training Infrastructure，goodput 单位见脚注 2', 5)
const geminiOneData = e('gemini1', '§4 Pre-Training Dataset，续页', 6)
const geminiOneLong = e('gemini1', '§5.1.5 Long Context', 10)
const gemini15Model = e('gemini15', '§3.1–3.3 Pro / Flash / 服务；2M+ 与 10M 测试', 6)
const gemini15Long = e('gemini15', '§5.2.1 Long Context / Fig. 6–7', 10)
const gemini25Arch = e('gemini25', '§2–2.1 / 表 1，发布输入窗口与架构', 2)
const gemini25Dataset = e('gemini25', '§2.2 Dataset', 3)
const gemini25Infra = e('gemini25', '§2.3 Training Infrastructure', 4)
const gemini25Post = e('gemini25', '§2.3–2.5，运行统计、SFT/RM/RL 与思考', 5)
const gemma2Architecture = e('gemma2', '§2 Model Architecture / 表 1–2', 2)
const gemma2Train = e('gemma2', '§3.1–3.3 / 表 3', 3)
const gemma3Architecture = e('gemma3', '§2 Model Architecture，局部层与全局层', 2)
const gemma3Train = e('gemma3', '§2.2–2.4 / 表 2–3', 3)

const googleClaims: EngineeringClaim[] = [
  {
    id: 'google-palm-mixture-tokenizer', title: 'PaLM 一轮去重混料与可逆多语分词', domain: 'data',
    constraint: '训练集里语种、代码和对话长度分布差异大。假如空白被丢弃，代码缩进会含混；分词词表对稀有文字切得过碎，会让同样窗口读到更少内容。重采样出版资料也可能造成重复曝光。',
    principle: '分词要保持原文可恢复，再按整套训练目标平衡覆盖。数据工程同时约束来源比例、复用次数和清洗质量，不能把跨来源重复当独立信息。',
    mechanism: 'PaLM 正文称三个规模以同一顺序训练 780B token 语料一轮；§9.2 另说明评测采用 8B/540B 的 780B 检查点、62B 的 795B 检查点，后者源于检查点选择疏漏，附录 B 也按 795B 列账。网页按质量分抽样，代码按许可证类型、语言扩展名和 Levenshtein 相似度去重。SentencePiece 用 256K 表，保留空白、数字分位、UTF-8 字节回退。',
    implementation: '训练索引按语种和来源分列 token 数与独立文档数，保留排序和不可重复抽样约束；针对程序代码验收解码往返一致、换行和缩进；长尾语言独立检查 token/字符长度，防词表平均值掩盖低资源域。',
    example: '780B token 中按表 2 的 5% 估算，代码约 39B token，两数有舍入。若同样 10 万字符的语料由每字符 0.6 token 变成 0.9，每预期可读的字符就少三分之一；跨语言 benchmark 需报告分词等效长度。',
    tradeoff: '大词表提升许多语种和代码压缩率，也增加 embedding 和输出 softmax 计算。完整一轮有利于避免重复，却要求来源体积足够，不能像重复采样那样快速放大稀缺优质样本。',
    evidence: [palmScale, palmData, e('palm', '§9.2，评测检查点选择说明', 34), e('palm', '附录 B 表 22，计算量口径', 66)],
    facts: [
      fact('语料与检查点', '正文 780B 语料一轮；评测 8B/540B 780B、62B 795B', '§9.2 明示 62B 检查点选择疏漏；附录 B 按该检查点计算', e('palm', '§9.2，评测检查点选择说明', 34)),
      fact('语料比例', '社交 50%、网页 27%、书 13%、代码 5%、百科 4%、新闻 1%', '表 2，PaLM 训练数据', palmData),
      fact('分词结构', '约 256K SentencePiece 条目', '保留空白、数字各位和字节回退', palmScale),
    ],
  },
  {
    id: 'google-palm-parallel-layers-mqa', title: 'PaLM 并行残差块、SwiGLU 和多查询头', domain: 'architecture',
    constraint: '传统 Transformer 先注意力再 MLP，后者等待前者；自回归每生成一词都需要加载前文 K/V。若每查询头保存独立 K/V，长序列尤其容易受内存带宽限制。',
    principle: '共享同一归一化输入，可让不同子层同一阶段计算后再相加。多查询依然保留多视角 Q，但共用可读记忆，K/V 保存量与读取量随 KV 头数降低。',
    mechanism: 'PaLM 使用 decoder-only、SwiGLU、RoPE、逐层 MQA 与输入/输出词嵌入绑定。块内按 x + Attn(Norm(x)) + MLP(Norm(x)) 并行残差，稠密核与归一层没有偏置。',
    implementation: '在 XLA 中把共用输入的注意力投影和 MLP 投影调度到同一执行路径，检查张量 layout 是否避免额外规约。MQA 只缓存一个 K 头和一个 V 头，然后多个 Q 拿同一缓存计算各自的注意力分布。',
    example: '48 头若各有一对 K/V，共 96 个宽度 d 的向量/位置；MQA 只需两个宽度 d 的向量，KV 项理论少 48 倍。查询投影仍保留 48 路，权重、激活、网络和算力不会整体降至四十八分之一。',
    tradeoff: '并行残差会改变每层的信息路径，两个子层不能在同一个块内依次利用对方最新结果；MQA 的 KV 共享可能牺牲表现细节。收益来自解码带宽和块融合，速度数字依赖编译器与硬件。',
    evidence: [palmArchitecture, palmScale],
    facts: [
      fact('大规模训练速度变化', '约 +15%', 'PaLM §2 的并行块对串行块观察，非整个方案的通用速度承诺', palmArchitecture),
      fact('540B 模型规格', '540.35B、118 层、48 头、宽 18,432', '§2.1 表 1，稠密模型参数', palmScale),
    ],
  },
  {
    id: 'google-palm-optimizer-zloss', title: 'PaLM 的参数尺度优化、动态批与 logZ 约束', domain: 'optimization',
    constraint: '归一化参数、核权重与词嵌入的数值尺度不同，固定外部学习率下有效步长不同。softmax 只关心 logit 差，全部 logits 可共同漂移，造成数值问题而训练损失无明显预警。',
    principle: '用按参数 RMS 缩放的更新量适配不同类别权重。给 softmax 的归一化常数增加小惩罚来约束整体浮动；加减所有 logits 时分类概率相同，logZ 却相应增加或减少。',
    mechanism: 'PaLM 用不做矩阵分解的 Adafactor 加参数尺度，β₁=0.9、β₂=1−step⁻⁰·⁸。头 10K 步学习率 0.01，之后逆平方根衰减，global grad clip 1.0。基础 next-token 目标外追加 1e-4·log²(Z)。',
    implementation: '移动平均统计用确实参与更新的 step 编号，恢复后保留动量、批量段和采样顺序。按长度 2,048 压实，540B 的全局批为 512→1024→2048 序列；早期较多更新便于利用样本，后期增加 TPU 单步矩阵效率。',
    example: '两个 logits 为 (0,0)，logZ≈0.693，z-loss≈4.8e-5。都加 5 之后输出概率仍 0.5/0.5，logZ≈5.693，附加惩罚变为 0.00324；模型因此有动力避免整体漂高。',
    tradeoff: '局部参数尺度、批变化与 z-loss 都影响优化轨迹，单独移植一个超参可能不适配不同分词和层宽。固定长度压实改单位为实际监督 token 前，应核对边界和文档结束符行为。',
    evidence: [palmOptimize],
    facts: [
      fact('540B 全局批日程', '512 → 1024 → 2048 序列；切点 50K、115K，末步 255K', '每序列 2,048 token；报告阶段粒度有取整', palmOptimize),
      fact('参数更新与稳定', 'Adafactor 无因子分解、β₁=0.9、梯度裁剪 1.0、z-loss 系数 1e-4', '§5 PaLM 预训练；矩估计不等于训练状态切分', palmOptimize),
    ],
  },
  {
    id: 'google-palm-pathways-mesh', title: 'PaLM 两级 TPU 网格、跨 pod 梯度与无流水训练', domain: 'systems',
    constraint: '单 TPU pod 互连快但有设备上限；跨数据中心网络带宽和路由不同。如果把逐层高频通信跨过 pod，延迟会贯穿所有层。流水线也会引入填排空闲与权重重复读。',
    principle: '把强耦合模型并行留在 pod 内，跨 pod 只做低频梯度聚合。单控制器可提前调度设备组、传输和未来数据依赖，减小由 Python 往返造成的等待。',
    mechanism: '每个 3,072 芯片 pod 做 12 路模型切分和 256 路全分片数据并行。前向在数据轴 all-gather 权重，保存一组切分激活，其他激活在反向重算。两个 pod 各算一半样本，按对应分片交换梯度，然后同时更新。',
    implementation: 'Pathways 的单 Python 客户通过异步图调度 pod 工作与传输，梯度路径把 burst 分为上多条 DCN 流。GPU/TPU 通讯测量要区分全局、pod 内和 host 对交换；PaLM 在该配置没有跨层流水 stage，因此勿套深度气泡计算。',
    example: '两个 pod 各给同一参数分片的等权梯度 2 和 6，平均后两端都用 4 更新。假设单 pod 同批吞吐 100K token/s，1.95 倍纳入另一个 pod 时可达约 195K；代表弱扩展，因为 batch 同时翻倍。',
    tradeoff: '无流水消除流水填排，却用 pod 内前向权重收集、反向 remat 和跨 pod 完整梯度段换资源。跨 pod 规约突发负载难完全覆盖，有用时间跟最后一个 host 到达速度相关。',
    evidence: [palmData, palmMesh, pathwaysDataflow],
    facts: [
      fact('pod 内/外规模', '2×3,072 TPUv4；pod 内 12 路模型并行 × 256 路全分片 DP', 'PaLM 540B 的公开网格；跨 pod 另做 2 路同步 DP', palmData, palmMesh),
      fact('两 pod 弱扩展', '约 1.95 倍吞吐；约 1.3 GB 梯度/对应 host 对/步', 'global batch 翻倍；DCN 聚合突发约 81 Tbps', palmMesh),
    ],
  },
  {
    id: 'google-palm-mfu-remat', title: '重算使 HFU 和有效 token 吞吐成为两种指标', domain: 'evaluation',
    constraint: '层级保存所有激活会限制全局 batch，解出显存瓶颈可提高矩阵利用。若统计把重复求的算术也当成模型进展，硬件利用看起来更高却不一定更快。',
    principle: 'MFU 的分子是模型真正需要的计算率，可由 token/s×标准每 token 算力定义；HFU 可以把重算等设备执行加入。两者都除以理论硬件峰值，但回答的是不同资源问题。',
    mechanism: 'PaLM 重算一部分激活，让更大 batch 可运行。表 3 同时记录含注意力的模型 FLOPs 利用率和估计硬件 FLOPs 利用率，附录 B 解释是否计入重算。',
    implementation: '从计时器采集持续吞吐，标定理论峰值和注意力 FLOPs 的公式，另记复算、通信和检查点期间。跨项目对照要控制精度、芯片数量、序列长、是否是最大稳定 batch 与用时取样窗口。',
    example: '设备峰值 100 单位/s，有用模型工作 46 单位/s、重复激活 12 单位/s，MFU 为 46%，含该重算的 HFU 为 58%。若提高重算后有用工作只有 40，即使 HFU 升到 65 也变慢。',
    tradeoff: '若跳过重算可能让理论硬件 FLOPs 较低，但显存压力使可用 batch 变小并降低有效吞吐。等量 MFU 无法说明运行时间、成本、实际质量或故障率相同。',
    evidence: [palmMfu, palmMesh],
    facts: [
      fact('PaLM 540B 性能', '平均 238.3K token/s；MFU 46.2%；HFU 57.8%', '表 3：batch 2048；MFU 含自注意力，HFU 含重算', palmMfu),
    ],
  },
  {
    id: 'google-palm-determinism', title: 'PaLM 用确定数据位置回放损失尖峰', domain: 'stability',
    constraint: '长训练偶尔出现 loss spike，同一值可能因最后一批资料、参数状态或设备异常共同出现。若不能重放模型、随机性和批内容，恢复后只知道继续了，难以定位原因。',
    principle: '把可重复性落实为同检查点、同训练步、同输入算出同一结果。控制模型状态与数据窗口两个变量后，才能区分孤立问题批和依赖训练轨迹的异常。',
    mechanism: 'PaLM 用 JAX/XLA/T5X 的确定执行与随机访问的已洗牌数据，按步号唯一确定批。最大规模观察到约二十次不规律尖峰；报告采取回到较早检查点并跳过附近一段批，较早状态重放同数据时没有重现。',
    implementation: '把 checkpoint ID、计步器、样本迭代顺序与随机源绑定。排查时从同一检查点正常重放，再从更早 checkpoint 重放疑似样本以隔离条件；记录绕过了哪些批，避免把继续跑当已证明根因。',
    example: '在步 10,200 异常，恢复 10,100，并暂跳过随后 300 批。若在另一稳定检查点组合重跑这些批没有异常，只能得到“这批资料单独不足以触发”的结果；仍需比较两个运行状态。',
    tradeoff: '确定性实现可能限制部分非确定高性能算子，完整回放还会消耗算力。跳批改变语料轨迹，是恢复策略；各设备故障日志和策略阈值仍应独立维护。',
    evidence: [palmOptimize, palmSpike],
    facts: [
      fact('尖峰处理', '约 20 次；回滚约 100 步；跳过约 200–500 批', '540B 的观测和实际缓解范围；论文没有据此确定唯一原因', palmSpike),
      fact('可重复性', '从检查点位级可重现', 'PaLM 报告框架和确定的数据批索引组合', palmOptimize),
    ],
  },
  {
    id: 'google-palm2-isoflop', title: 'PaLM 2 在固定 FLOPs 下改参数/数据分配和训练目标', domain: 'evaluation',
    constraint: '总训练计算预算固定时，大模型见的 token 更少；一味增加参数可能欠训。单语网页难充分覆盖翻译和跨语言任务；纯因果目标也不能直接训练在给定前后文中补缺。',
    principle: '用 C≈6ND 固定近似算力，沿模型规模和训练数据双轴运行小模型并拟合 held-out 最优点。再用任务验证是否符合最终需求；预训练目的和数据语言是独立的可控因素。',
    mechanism: 'PaLM 2 在四个预算拟合 IsoFLOP 二次曲线，验证模型和数据量随预算近似一起增大。正式数据混入更丰富的非英文、双语对齐、数学与代码，经过去重与敏感信息过滤；报告采用受 UL2 启发的多目标混合。',
    implementation: '在每个假定尺寸固定目标 FLOPs，以预算除以 6N 设训练 token。先看 loss 按算力的拟合，再独立比较下游围绕点，记录哪些检查点及几次采样；多任务 loss mask 和比率如果文献缺条件，就保留边界。',
    example: 'C=6×10²¹ FLOPs 时，10B 模型可处理约 100B token，5B 则约 200B。前者速度和下游能力未必一致占优，实验需要保持语料质量和序列口径后检验两个候选。',
    tradeoff: '近似公式忽略注意力、嵌入、重算和通信，适合预算实验的同校准对比。报告曲线上小模型的最优点不能填作发布版参数；选择可部署模型还要考虑吞吐、延迟和多语能力。',
    evidence: [palm2Scale, e('palm2', '§2.2 与表 1：等 FLOP 预算消融', 8), e('palm2', '§1 Introduction：UL2 式目标混合', 3), palm2Data],
    facts: [
      fact('等算力拟合范围', '10¹⁹、10²⁰、10²¹、10²² FLOPs', 'PaLM 2 方法研究使用的小模型预算，不是发布模型总算力', palm2Scale),
      fact('多语言配料', '数百语言的平行文本，另有非英语单语、代码和数学', '报告披露大类，未给发布版各源总 token 与混比', palm2Data),
    ],
  },
  {
    id: 'google-gshard-switch-routing', title: '从 GShard top-2 到 Switch top-1 的容量与精度', domain: 'systems',
    constraint: '稀疏专家用较少算术激活更大模型，但 token 路由偏斜会把少数专家的队列塞满。专家需要固定并行容量时，留出过多空间浪费填充，少了又产生跳过或只走残差。',
    principle: '路由代价由选中专家数、专家当批容量和集体通信决定。为每组到达率加负载均衡损失，选择容量系数并区分 dropped tokens。路由 softmax 用更高精度可以保护离散选择边界。',
    mechanism: 'GShard 在局部分组做 top-2，首选受容量限制，次选概率依门权。Switch 每 token 选择一个专家，容量约等于每批 token/专家数乘 capacity factor，辅损由实际分配比例 f 与平均概率 P 的内积得到。',
    implementation: 'GShard 把分发与加权合并编码成 einsum 及专家布局变换；Switch 将局部路由升至 FP32 并把输出张量转换回 BF16，再跨设备传输。报告强调该 selective precision 用低开销缓解低精度路由不稳定。',
    example: '1,024 token、16 个专家、容量系数 1.25，则每专家约 80 个位置。若 120 token 都选专家 0，40 个会超容量；如果强行扩出 120，其他专家若仍多数只有 60 个 token，每卡都要为很多空槽留显存。',
    tradeoff: 'top-1 减少路由和通信，专长学习与负载可能受影响；top-2 可共享梯度但消耗更多容量。两论文是可读的公开 MoE 示例，不能由此断言 Gemini 的专家数、top-k 或路由公式。',
    evidence: [e('gshard', '§2.2 Expert capacity / local group dispatch', 6), gShard, switchRoute, switchPrecision],
    facts: [
      fact('路由分支数', 'GShard 至多 2；Switch 1 专家/token', '各自论文结构；非 Gemini 模型配置', gShard, switchRoute),
      fact('局部路由精度', 'FP32 路由；保持 BF16 的跨设备通信张量', 'Switch 选择性精度消融；表 2', switchPrecision),
    ],
  },
  {
    id: 'google-gspmd-sharding', title: 'GSPMD 用张量布局生成实际 collective 通信', domain: 'systems',
    constraint: '把所有设备并行细节写入模型会限制试验，尤其是同时有数据、模型、序列和专家轴时。一致的数学结果可以有多种分片方式，它们的通信量和余量相差很大。',
    principle: '把张量逻辑形状与设备网格布局分离。收缩轴被切分时各卡只有部分和，需要规约；输出轴被切分时可直接留下局部片；相邻算子布局不匹配时必须重分片。',
    mechanism: 'GSPMD 从用户给的一部分布局传播到图中的其它张量，并把同一个 XLA 图编译为所有设备执行的 SPMD 程序。支持 tiled、replicated、partial tiled；根据算子插入 AllReduce、ReduceScatter、AllGather、AllToAll 或 CollectivePermute。',
    implementation: '以数据、模型轴名标注 embedding、注意力和矩阵，检查生成 HLO 图通信与实际拓扑。路径上若下游要切分后的结果，选择规约散发比先规约再保留完整结果更节省带宽；部分算子需要显式标注以约束开销。',
    example: 'A 为 64×128，B 为 128×256。将收缩轴 128 切到四个设备，每个只算自己 32 项贡献，四个局部 64×256 矩阵需要求和。如果切输出 256 维，矩阵乘本身就得到 64×64 切片，整合前不一定通信。',
    tradeoff: '少量布局标签降低编写成本，但编译器传播未必找到最快方案。嵌套轴与不对齐分片可触发 re-shard，超出显存或通信门槛时仍需检查编译输出。',
    evidence: [gspmdLayouts, gspmdCollectives, e('gspmd', '§4.5 Resharding', 8)],
    facts: [
      fact('布局模式', '复制、分块、部分分块三类表示', '§3.1 与 Fig. 1', gspmdLayouts),
      fact('流水在布局中的表达', '可对 layer/stage 轴切分，用 CollectivePermute 交换', 'GSPMD 方法；不表示 PaLM 540B 用流水', e('gspmd', '§3.3 Pipeline parallelism reduced to tensor sharding', 4)),
    ],
  },
  {
    id: 'google-gemini1-native-mixture', title: 'Gemini 1.0 从预训练阶段组织交错模态', domain: 'data',
    constraint: '串行的独立语言和图像模型难以让图文音视频在同一上下文里随顺序自然推理。大量同质图文对也难代表有多张图、对话和声音的真实序列。',
    principle: '在基础阶段让不同模态共同参与学习，评估的任务与样本构成应反映模态顺序。混合配比可通过小模型消融确定并随训练阶段改变，分词器同时检查非拉丁文字效率。',
    mechanism: 'Gemini 1.0 从网页、书、代码与图像、音频、视频构造预训练资料；输入可原生交错，视觉输入分辨率可变，家族训练目标窗口为 32,768。采用 SentencePiece，词表训练用全语料大样本，阶段改变混料。',
    implementation: '按文本、画面与音频段记录顺序、预算和分项质量，运行规则加分类器过滤和验证去污染。模型小型试验使用同协议跑不同混合并看每类能力；发布附录另分出 Ultra、Pro、Nano 的评估和蒸馏。',
    example: '同一页面包括 200 个字词 token 和 900 个图像 token；若训练有十页文字、两页图，相同样本数的视觉贡献会更大。将例数和实际编码 token 各计量能解释通过率变化的来源。',
    tradeoff: '共同训练能在模态之间传递上下文，但需要更复杂的样本吞吐、编码和负载控制。报告没有提供精确语料混合表和模态输出的损失校准，对小模型上最好的配方也不能直接预测集群训练效果。',
    evidence: [geminiOneArch, geminiOneInfra, geminiOneData, geminiOneLong],
    facts: [
      fact('家族训练序列', '32,768 token', 'Gemini 1.0 家族报告，不能自动当成端侧每个变体的服务限制', geminiOneLong),
      fact('Gemini Nano 端侧规格', 'Nano-1 1.8B、Nano-2 3.25B；4-bit 部署', 'Gemini 1.0 知识蒸馏端侧分支', e('gemini1', '§2 Nano', 4)),
    ],
  },
  {
    id: 'google-gemini1-resilience', title: 'Gemini 1.0 的内存冗余、热备与有效进度', domain: 'stability',
    constraint: '数千芯片的大作业中，平均单芯片极少失效也会累积成频繁训练打断。若每个失效都从共享存储读取巨量 checkpoint，恢复停顿吞掉增长的训练吞吐。',
    principle: '同步数据副本天然持有同一状态，故障时可以用仍存活副本恢复。将训练时钟区分有用新步、回放、等待与恢复，并保留热备用于快速重新编排。',
    mechanism: 'Gemini Ultra 训练跨多个数据中心使用 4,096 芯片 SuperPod；留一部分 4×4×4 芯片立方作热备，光交换可重组拓扑。多余模型状态保存在内存，硬件故障后由完整副本恢复，SDC 用确定重放和空闲设备扫描定位。',
    implementation: '在单 Python 控制器统一处理训练和恢复，XLA/GSPMD 静态排 collective 与计算重叠。故障注入应覆盖链路故障、设备退出与静默数据错误；内存副本不是唯一恢复终点，应理解与持久化快照的差异。',
    example: '作业墙钟 100 小时，8 小时在排资源、5 小时回放、2 小时加载，其余 85 小时为有效新步，则 goodput=85%。若有 98 小时 GPU 仍在执行含回放的核，也不能报告 98% 的有效进度。',
    tradeoff: '热备与冗余需要额外资源，恢复速度的提升依赖是否还有健康副本。确定性回放能发现不一致，位级不同并不自动证明硬件原因，还需排除合法的随机路径和软件变化。',
    evidence: [geminiOneInfra, pathwaysDataflow],
    facts: [
      fact('最大训练作业 goodput', '85% → 97%', 'Gemini 1.0 报告对较早训练世代的进展比较，有用新步时间/墙钟时间', geminiOneInfra),
      fact('光交换重组粒度', '4×4×4 chip cube；约 10 秒', 'Ultra SuperPod 的预备和拓扑重组，非整个作业所有恢复用时', geminiOneInfra),
    ],
  },
  {
    id: 'google-gemini15-long-eval', title: 'Gemini 1.5 的百万 token、千万 token 与长程评估', domain: 'context',
    constraint: '窗口能读入一百万 token，和能高准确率找回事实或将多个证据综合起来，是三种问题。长输入模型还可能只记开头结尾，看似高困惑度改善但无法跨位置信息融合。',
    principle: '分别验证访问、语言损失与组合推理。在可控文本、音频和视频中植入答案改变位置，另用 NLL 和多证据真实题；服务应记录限制的端点和编码单位。',
    mechanism: 'Gemini 1.5 Pro 使用稀疏 MoE，Flash 用 Transformer decoder，并在线从较大的 Pro 蒸馏及采用较高阶预条件优化。报告描述两者百万级服务能力，Pro 在选定测试扩至 10M 文本，并按模态单列结果。',
    implementation: '固定指令微调检查点、greedy 或其他明确解码、needle 位置与多模态编码率；扫描长度与位置，计算分层召回。对接视频等单位时记录 FPS、压缩与实际序列 token 数，不能把小时和文本 token 看成相同处理成本。',
    example: '在 10%、50%、90% 位置各做 10 次，结果为 10、6、10 条，平均 86.7% 仍掩盖中间位置只有 60%。加入两条证据必须同时检索完成的任务，可进一步发现组合推理缺口。',
    tradeoff: '单 needle 分数容易饱和，真实多跳和开放问题的成功率通常需另外验证。报告的服务长度、复制实验最长通过长度和实际训练阶段的上下文安排分开；TPU 数和数据大类公开，但后者的全配置仍未列。',
    evidence: [e('gemini15', '§3.1 Gemini 1.5 Pro', 5), gemini15Model, e('gemini15', '§4 Training Infrastructure and Dataset，脚注 5', 7), gemini15Long],
    facts: [
      fact('服务与实验', '报告描述 2M+ 服务；Pro 在部分文本实验至 10M', '版本化 Gemini 1.5 报告；不是预训练固定上下文', gemini15Model, gemini15Long),
      fact('文本检索读数', '1M 时约 99.7% 召回', '特定实验协议的结果；与综合长程任务不同', gemini15Long),
    ],
  },
  {
    id: 'google-gemini25-elasticity-sdc', title: 'Gemini 2.5 的 slice 弹性与分阶段静默错误检查', domain: 'stability',
    constraint: '大规模同步 DP 一台设备坏就能挡住全部 worker；静默错误没有硬退出，还会把错误梯度扩散到其它副本。恢复若只能整体等数分钟，常见故障会明显降低新步速率。',
    principle: '弹性编排把局部故障隔离在 slice。逐设备中间校验值配合确定性回放可快速缩小 SDC 范围；区分疑似、确诊、恢复时间与新步产出，不把所有异常混入同一比率。',
    mechanism: 'Gemini 2.5 在多个 TPUv5p 8,960 芯片 pod 上跨数据中心做同步数据并行。局部故障时暂缩训练切片并运行，疑似静默错误立即重放同一步，比较每设备中间校验和，定位硬件后快速排除。',
    implementation: 'Pathways 单控制器全局观察并远程采集异常性能和设备指标。跟踪重配前后的 batch 大小、进度和优化器状态，记录静默错误触发的重放和其他调试回滚；报告后者的比率不同于真正硬件 SDC 的比例。',
    example: '100,000 步按报告比例约有 250 步因疑似 SDC 重放，其中约 15 步确认为硬件问题。若把怀疑即当确诊，会夸大约 16.7 倍。另 4.5% 的全部计算步被调试回放或回滚，二者分母和类别需分开。',
    tradeoff: '弹性使设备短缺期间仍前进，吞吐和混料/批量管理更复杂。校验和要覆盖能定位的状态，又不能成为常态通信瓶颈。93.4% 是执行 TPU 计算的时间，仍含重放，不能与 Gemini 1.0 的 goodput 直接等同。',
    evidence: [gemini25Infra, gemini25Post, pathwaysDataflow],
    facts: [
      fact('失败时重新编排', '几十秒；少 slice 时约 97% 原吞吐', '比无弹性等待至少 10 分钟短；指定运行观测', gemini25Infra),
      fact('疑似与确诊 SDC', '约 0.25% 步为疑似而重放，其中 6% 为确实硬件错误', '§2.3，同一已披露运行', gemini25Infra),
      fact('TPU 计算占墙钟', '93.4%；约 4.5% 已计算步被回放或回滚', '后者为模型调试统计，计算时间包含无净进展步', gemini25Post),
    ],
  },
  {
    id: 'google-gemini25-thinking', title: 'Gemini 2.5 区分基础 MoE、蒸馏和推理思考预算', domain: 'optimization',
    constraint: '代码、工具、多模态理解和可选择长思考是不同系统能力。便宜学生要降低上线延迟，仍尽量保留教师覆盖；在短问题里让模型固定思考很多 token 会提高成本。',
    principle: '训练将基础下一步预测和后续任务探索分开，推理再按问题分配计算。蒸馏改变学习信号的分布，RL 改善可验证行为，思考预算是上线生成时的上限或策略变量。',
    mechanism: 'Gemini 2.5 家族用原生多模态稀疏 MoE，Flash 及更小版本使用蒸馏。后训练报告披露 SFT、奖励建模、RL 和可验证/模型生成奖励，并测试不同思考预算的能力折线。工具和多步任务纳入训练评估。',
    implementation: '比较 Pro、Flash 和无思考设置时保持发布变体、工具可用性、生成上限与上下文一致，记录输入 token、思考 token 和对用户可见输出分别多少。预训练数据包含多源模态，报告只给分类和更好的过滤方法。',
    example: '输入 50,000 token、思考 4,000、最终答案 500。上下文承载、总生成及可见答案是三个数字。把 500 当作生成算力会漏 4,000 思考 token；改变思考额度没有重新训练底座。',
    tradeoff: '较大测试时计算可以改善硬任务但拉长等待、带来更高均值和尾部成本；蒸馏可改善小模型对齐但教师推断也算成本。只公开百万级输入上限、基础类结构和数据大类，没有专家、分片级别或在训窗口表。',
    evidence: [gemini25Arch, gemini25Dataset, gemini25Post, e('gemini25', '§2.5 Thinking / Fig. 4', 6)],
    facts: [
      fact('公开入口与知识截止', '约 1M 输入 token；2.5 数据截止为 2025 年 1 月', '表 1 端点上限与 §2.2 家族截止期；不是训练预算', gemini25Arch, gemini25Dataset),
      fact('学生范围', 'Flash 级及以下使用蒸馏', 'Gemini 2.5 架构段公开；未定量给教师端成本', gemini25Dataset),
    ],
  },
  {
    id: 'google-gemma2-distillation-tpu', title: 'Gemma 2 的教师分布蒸馏与开权重 TPU 网格', domain: 'optimization',
    constraint: '小模型只学单个真实下一个 token 时，原始标签没提供替代词汇的相对置信度。学生和教师词表/分词要兼容，向小模型提供条件分布又需要额外计算和缓存。',
    principle: '以教师分布代替 one-hot，学习同上下文多项的相对概率。模型规模不同，训练预算与设备分片可独立选择；与同精度相匹配的从头训练对照才能估计蒸馏收益。',
    mechanism: 'Gemma 2 的 2B/9B 预训练匹配教师条件分布，27B 用真实 token 从零训练。数据以英文为主，包含网页、代码及科学文献；不同规模 2T/8T/13T token。优化器状态另外按类似 ZeRO-3 切分。',
    implementation: '对齐学生和教师的输入切分和目标位置，再归一化概率，比较 teacher CE 和 ground-truth NLL。9B 在 1,024 路数据复制和 4 路模型切分；27B 为 768 路数据和 8 路模型，跨 pod 用 Pathways 还原梯度。',
    example: '老师给“红、蓝、绿”概率 0.6、0.3、0.1，学生为 0.5、0.4、0.1。按教师分布交叉熵约 0.921；若真值“红”硬标签，损失只算 −ln 0.5≈0.693，蓝与绿的分差不单独得到教师监督。',
    tradeoff: '蒸馏的目标可更密集，学生也会承接教师偏差；达成相同质量可能节约学生预算，仍需计教师训练和产生分布成本。报告列学生 TPU 拓扑与 token，未完整给教师往返成本。',
    evidence: [gemma2Architecture, gemma2Train, e('gemma2', '§5 消融表 5–11，教师、学生与结构', 5)],
    facts: [
      fact('预训练曝光', '2B 2T / 9B 8T / 27B 13T token', '2B/9B 蒸馏，27B 从头训练；§3.1–3.2', gemma2Train),
      fact('设备数和轴', '512 TPUv5e；4,096 TPUv4；6,144 TPUv5p', '表 3，逐规模模型切分为 1/4/8；数据复制为 512/1024/768', gemma2Train),
    ],
  },
  {
    id: 'google-gemma-local-q-at', title: 'Gemma 2 的软限幅与 Gemma 3 的 KV、QAT 取舍', domain: 'precision',
    constraint: '注意力 logits 太大使 softmax 近乎 one-hot，过度裁剪又压低可学习梯度。部署时长文 KV 和模型权重分别占空间，只有量化权重也不保证峰值足够低。',
    principle: '在高分处用平滑饱和值控制数值，并用交错局部和全局层提供长程通路。评估量化时把整权重、KV、临时缓存和序列长分别结算，必要时做量化感知短调。',
    mechanism: 'Gemma 2 每隔一层交替 4,096 局部与 8,192 全局，GQA 且前后 RMSNorm；以 s·tanh(x/s) 软限幅，注意力和输出分别用 50、30。Gemma 3 改为 5:1 局部/全局，并在长全局层提高 RoPE 基数。',
    implementation: 'Gemma 3 抽教师每位置 256 logits，重归一后蒸馏；发布量化版本通过短 QAT 用非量化教师目标适配。训练基础分片表与压缩发布文件各自归档，视觉大模型另预计算图像嵌入供语言端训练。',
    example: '最终 logit 原为 60，s=30，则输出约 28.9；小 logit 3 变约 2.99。27B 的 int4 纯权重在表 3 为 14.1 GB，加入 32K 8-bit KV 到 32.8 GB，差 18.7 GB。',
    tradeoff: '更少全局层降低大窗口平均成本，长距离依赖需要经过较稀疏通路；量化短调改善部署质量，不能当所有预训练算子都用量化精度。视觉预计算降低语言训练重复工作，但视觉侧与预处理仍消耗资源。',
    evidence: [gemma2Architecture, gemma3Architecture, gemma3Train],
    facts: [
      fact('Gemma 2 窗口和限幅', '4,096/8,192 token，注意力 50、输出 30', '§2，局部/全局与光滑限幅分别定义', gemma2Architecture),
      fact('Gemma 3 规模与 QAT', '27B 预训练 14T token；QAT 通常 5,000 步', '§2.2–2.3 基础预训练与发布量化适配的不同阶段', gemma3Train),
      fact('Gemma 3 27B 显存', 'BF16 54.0 / 72.7 GB；int4 14.1 / 32.8 GB', '表 3 先列纯权重再列含 32,768 上下文的 8-bit KV；部署估算', gemma3Train),
    ],
  },
]

const googleDossier: OrganizationDossier = {
  id: 'google', name: 'Google / DeepMind',
  thesis: 'PaLM 解释大规模密集训练的完整账本，PaLM 2 展开等算力最优和多目标；GShard、Switch、GSPMD、Pathways 各解决路由、编译和队列；Gemini 给跨 TPU 集群与多模态长文证据，Gemma 提供可读权重和受控消融。',
  readingOrder: [
  {
    "label": "PaLM §2–6：数据、Adafactor、TPU 分片、MFU 与故障回放",
    "evidence": [
      {
        "sourceId": "palm",
        "locator": "PaLM §2–6：数据、Adafactor、TPU 分片、MFU 与故障回放"
      }
    ]
  },
  {
    "label": "PaLM 2 §2–3：等算力预算和多语混料",
    "evidence": [
      {
        "sourceId": "palm2",
        "locator": "PaLM 2 §2–3：等算力预算和多语混料"
      }
    ]
  },
  {
    "label": "GShard 与 Switch：稀疏专家；GSPMD 与 Pathways：编译和调度",
    "evidence": [
      {
        "sourceId": "gshard",
        "locator": "GShard 与 Switch：稀疏专家；GSPMD 与 Pathways：编译和调度"
      },
      {
        "sourceId": "switch",
        "locator": "GShard 与 Switch：稀疏专家；GSPMD 与 Pathways：编译和调度"
      },
      {
        "sourceId": "gspmd",
        "locator": "GShard 与 Switch：稀疏专家；GSPMD 与 Pathways：编译和调度"
      },
      {
        "sourceId": "pathways",
        "locator": "GShard 与 Switch：稀疏专家；GSPMD 与 Pathways：编译和调度"
      }
    ]
  },
  {
    "label": "Gemini 1.0 → 1.5 → 2.5：原生模态、长文、slice 弹性和思考",
    "evidence": [
      {
        "sourceId": "gemini1",
        "locator": "Gemini 1.0 → 1.5 → 2.5：原生模态、长文、slice 弹性和思考"
      },
      {
        "sourceId": "gemini15",
        "locator": "Gemini 1.0 → 1.5 → 2.5：原生模态、长文、slice 弹性和思考"
      },
      {
        "sourceId": "gemini25",
        "locator": "Gemini 1.0 → 1.5 → 2.5：原生模态、长文、slice 弹性和思考"
      }
    ]
  },
  {
    "label": "Gemma 2 → 3：蒸馏、窗口、分片和 QAT",
    "evidence": [
      {
        "sourceId": "gemma2",
        "locator": "Gemma 2 → 3：蒸馏、窗口、分片和 QAT"
      },
      {
        "sourceId": "gemma3",
        "locator": "Gemma 2 → 3：蒸馏、窗口、分片和 QAT"
      }
    ]
  }
],
  modelIds: ['palm-540b', 'palm2-large', 'gemini10-ultra', 'gemini10-nano2', 'gemini15-pro', 'gemini25-pro', 'gemini25-flash', 'gemma2-2b-pt', 'gemma2-9b-pt', 'gemma2-27b-pt', 'gemma3-27b-base'],
  stages: [
    { name: 'PaLM / 全参预训练', input: '正文 780B 语料一轮；62B 评测检查点另为 795B（§9.2）', objective: '因果 NLL 及 z-loss', trainable: '全参稠密 Transformer', output: '8B/62B/540B 基础检查点', evidence: [palmScale, palmOptimize] },
    { name: 'PaLM 2 / 等算力设计与多目标', input: '不同尺寸的等算力小实验与多语语料', objective: '选择计算最优参数/数据分配，混合训练目标', trainable: '公开小实验和未公布完整规格的成品', output: 'PaLM 2 系列基础模型', evidence: [palm2Scale, e('palm2', '§1，目标混合', 3), palm2Data] },
    { name: 'Gemini 1.0 原生多模态预训练', input: '网页、书籍、代码、图像、音频、视频', objective: '原生交错输入的 Transformer 学习', trainable: 'Gemini 模型；未给逐模态头的独立配置', output: '各规模多模态底座；Nano 另行蒸馏', evidence: [geminiOneArch, geminiOneData] },
    { name: 'Gemini 1.5 / 长文端点与蒸馏', input: '跨模态长文、指令与偏好数据；Flash 有在线教师', objective: '长文理解、蒸馏和指令行为', trainable: 'Pro 底座与 Flash 学生各自更新', output: '经指令调优的 Pro/Flash 和长文实验', evidence: [gemini15Model, e('gemini15', '§4，模型基座、指令与偏好', 7)] },
    { name: 'Gemini 2.5 / SFT、RM、RL', input: '多模态指令、偏好、工具交互与可验证任务', objective: '高质量响应、额外测试时时间与工具调用', trainable: '发布模型与奖励模型；算法细参未报', output: '可动态思考的 Pro / Flash', evidence: [gemini25Infra, gemini25Post] },
    { name: 'Gemma / 学生训练及可选部署压缩', input: '教师 token 分布及混合语料；Gemma 3 再用非量化教师', objective: '匹配软标签，后续适配量化', trainable: '学生和量化版独立训练；Gemma 2 27B 不蒸馏', output: 'PT、IT 与 Gemma 3 量化选项', evidence: [gemma2Train, gemma3Train] },
  ],
  claims: googleClaims,
  disclosures: [
    { field: 'PaLM 完整训练表', status: 'reported', detail: '稠密模型参数、数据总体和比率、batch、优化器、TPU 网格与吞吐均公开。', evidence: [palmScale, palmData, palmMesh, palmMfu, palmOptimize] },
    { field: 'PaLM 2 发布版模型/计算', status: 'partial', detail: '已报告数据与目标改进、小模型等算力试验；正式型号的精确参数、训练 token、各损失权重和算力没有同时出版。', evidence: [palm2Scale, palm2Data] },
    { field: 'Gemini 稀疏参数与路由', status: 'partial', detail: 'Gemini 1.5 Pro 与 2.5 公开稀疏 MoE；专家数、每 token 活跃参数与容量表未给。GShard/Switch 的公式有独立实验边界。', evidence: [e('gemini15', '§3.1', 5), gemini25Arch, gShard, switchRoute] },
    { field: 'Gemini 模态 token 与阶段训练窗口', status: 'partial', detail: '1.0 报告家族训练长度，1.5/2.5 报服务与实验窗口。后两代无混料 token 总量、阶段窗口比例和每模态 loss 权重。', evidence: [geminiOneLong, gemini15Model, gemini25Arch, gemini25Dataset] },
    { field: 'Pathways、TPU 和故障运行统计', status: 'reported', detail: '跨 pod 同步 DP、内存冗余、热备、确定回放、slice 弹性与 SDC 定位分别有版本化证据。', evidence: [palmMesh, geminiOneInfra, gemini25Infra, gemini25Post] },
    { field: 'Gemini 优化器、GPU 时与成本', status: 'unreported', detail: 'Gemini 1.5 Flash 有高阶预条件方法描述；2.5 不列可复现的优化器、学习率、每变体 token/LR 日程和 GPU 时。TPU 算子时间占比是另一单位。', evidence: [gemini15Model, gemini25Infra, gemini25Post] },
    { field: 'Gemma 结构、资源、近似预算', status: 'reported', detail: 'Gemma 2/3 公开厚度、窗口、teacher 训练目标、token、TPU 分片与部署量化；各训练阶段不能用部署格式替代。', evidence: [gemma2Architecture, gemma2Train, gemma3Architecture, gemma3Train] },
    { field: '数据可用性', status: 'partial', detail: '报告提供来源框架和质量过程，未提供完整集合、版权/许可清单或抽样与 RNG 状态；开放权重的 Gemma 可检验架构。', evidence: [palm2Data, geminiOneData, gemini25Dataset, gemma2Train] },
  ],
  sources: ['palm', 'palm2', 'gshard', 'switch', 'gspmd', 'pathways', 'gemini1', 'gemini15', 'gemini25', 'gemma2', 'gemma3'],
}

export const focusGlobalDossiers: OrganizationDossier[] = [seedDossier, openAiDossier, googleDossier]
