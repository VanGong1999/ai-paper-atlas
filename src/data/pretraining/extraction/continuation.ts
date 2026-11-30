import type { EvidenceRef, Fact } from '../types'
import type { ExtractionRecord, RecipePatch, SourceExtractionAudit } from './types'

const at = (sourceId:string, page:number, locator:string):EvidenceRef => ({sourceId,page,locator})
const fact = (value:string,evidence:EvidenceRef,note?:string):Fact => ({value,kind:'reported',evidence,...(note?{note}:{})})
export const records:ExtractionRecord[] = []
function add(source:string,page:number,locator:string,id:string,domain:ExtractionRecord['domain'],topic:string,value:string,scope:string,explanation:string,options:Partial<Pick<ExtractionRecord,'gap'|'kind'|'novelty'|'priorLocation'|'derivation'>>={}) {
  records.push({id:`audit-next-${id}`,organization:source==='clip'?'openai':'google',modelIds:source==='siglip'?[]:[source==='clip'?'clip-vit-l14':source==='chinchilla'?'chinchilla-70b':source==='flamingo'?'flamingo-80b':'siglip2-so400m14-224'],domain,topic,value,scope,explanation,gap:'missing-detail',kind:'reported',evidence:[at(source,page,locator)],novelty:'new',...options})
}
const cscope='Chinchilla 论文的缩放实验；数值不自动当作 70B 主运行超参数'
add('chinchilla',5,'§3.1 Approach 1','chinchilla-envelope-tail','optimization','最优包络实际取自训练尾段','所有被选入最优包络的点都在各次训练最后 15% 内',cscope,'用长周期运行的早期检查点比较模型，可能混入尚未完成学习率衰减的影响。')
add('chinchilla',6,'§3.2 IsoFLOP profiles','chinchilla-isoflop-fit','evaluation','等算力谷底的拟合过程','每条等算力曲线先用抛物线估计损失最低的模型规模，再拟合算力与最优参数/数据量的幂律',cscope,'谷底位置来自拟合；不是只挑所有离散试验中的最低读数。')
add('chinchilla',6,'§3.3 Model fitting；式 (3)','chinchilla-huber-fit','evaluation','对数损失的稳健拟合','以 L-BFGS 最小化预测/观测 log loss 的 Huber 损失，δ=10⁻³，并从初始化网格选择最佳拟合',cscope,'这约束了缩放律参数是如何从有噪观测中估计的，不能把训练优化器 AdamW 与拟合算法混为一谈。')
add('chinchilla',22,'附录 A · 表 A1','chinchilla-mixture','data','MassiveText 抽样概率与重复次数','MassiveWeb/Books/C4/News/GitHub/Wikipedia 比例为 45/30/10/10/4/1%；对应 1.4T token 中轮数为 1.24/0.75/0.77/0.21/0.13/3.40','Chinchilla 70B 与本论文缩放运行的数据混合','抽样比例和独立语料规模共同决定重复曝光；Wikipedia 的 1% 权重仍对应多轮。')
add('chinchilla',24,'附录 B · 图 A1 续页说明；曲线见p23','chinchilla-cosine-overrun','optimization','余弦周期不能明显长于实际预算','比较周期为目标步数 1、1.1、1.25、1.5、2、5 倍的运行；高估超过 25% 出现明显性能下降',cscope,'最终训练长度必须参与调度设计，不能把未衰减完的运行等同于相同预算最优模型。',{gap:'missing-ablation'})
add('chinchilla',22,'附录 B · 脚注 9','chinchilla-cosine-floor','optimization','衰减下限的控制实验','同一训练长度下，降至峰值的 1/10 与降到零差别很小，前者略好；仅降 5 倍明显更差',cscope,'余弦曲线的下限和周期是两个不同控制变量。',{gap:'missing-ablation'})
add('chinchilla',24,'附录 C 表 A2；附录 D.1','chinchilla-cross-corpus','evaluation','跨语料缩放验证的边界','C4 的参数/数据指数为 0.50/0.50；GitHub 为 0.53/0.47；文中将相近行为的结论限制在不超过一轮数据的条件','C4、GitHub 独立缩放实验；不是主混合中所有子集只训练一轮','扩数据与重复现有数据不可直接套用同一拟合。')
add('chinchilla',27,'附录 E Curvature of the FLOP-loss frontier','chinchilla-frontier-curvature','evaluation','小模型外推存在曲率','损失前沿前/中/后三分之一分别拟合给出不同外推；主分析未建模该曲率，作者指出大预算可能适合更小模型',cscope,'拟合区间会改变预测，报告的最优参数/token 比例并非跨尺度定律。')
add('chinchilla',28,'附录 F FLOPs computation','chinchilla-flops-convention','evaluation','报告算力包含哪些操作','计入 embedding 与最终 logits；乘加计 2 FLOPs，反向假设为前向 2 倍；按更精确算法，原 Gopher 预算从 5.76×10²³ 调整为 6.3×10²³ FLOPs','Chinchilla 与 Gopher 等算力预算口径','先说明操作计数约定，才能比较 6ND 估算与论文表值。',{gap:'missing-field'})
add('chinchilla',29,'附录 G · 图 A6–A7；§4.1 脚注 8','chinchilla-adamw-late','optimization','AdamW 的收益可能很晚才出现','417M 与 1.4B 控制实验支持 AdamW 优于 Adam；§4.1 注明其训练表现约到余弦周期 80% 才超过 Adam','优化器对照实验，不是 70B 全因子实验','短试跑可能给优化器排序带来偏差；末期验证比只看早期 loss 更可靠。',{gap:'missing-ablation'})

const clscope='原始 CLIP ViT-L/14 224px 主训练；不含追加的 336px 一轮'
add('clip',48,'附录 F · 表 18','clip-adam-specific','optimization','CLIP ViT 专用 Adam 参数','β₁=0.9，β₂=0.98，ε=10⁻⁶；ResNet 则为 β₂=0.999、ε=10⁻⁸',clscope,'同一论文的两个骨干家族不能共用一套二阶动量配置。')
add('clip',48,'附录 F · 表 18；§2.5','clip-decay-exemptions','optimization','衰减值与参数豁免','解耦权重衰减 0.2，排除 gain 与 bias 参数',clscope,'是否对归一化缩放和偏置施加衰减是可复现配方的一部分。')
add('clip',48,'附录 F · 表 18、20','clip-lr-warmup','optimization','大 ViT 学习率与预热','ViT-L/14 学习率 4×10⁻⁴，预热 2,000 次迭代，再按余弦调度',clscope,'附录补全了原比较卡中仅列余弦调度的实际峰值与启动长度。')
add('clip',5,'§2.5 Training','clip-temperature-clamp','stability','可学习 logit 尺度约束','温度 τ 初始化为 0.07，限制相似度 logits 的乘数不超过 100',clscope,'论文称此限制是防训练不稳定所必需；表中 maximum temperature 不应误读为 τ=100。')
add('clip',5,'§2.5 Training','clip-checkpointing','systems','激活重算减少内存','训练使用 gradient checkpointing，配合半精度优化器统计等降低内存',clscope,'这是计算换内存的激活重算，不能解释为磁盘训练检查点或恢复协议。')
add('clip',5,'§2.4 Choosing and Scaling a Model','clip-text-boundary','context','文本长度、读出位置与 mask','正文写最大文本序列长度 76，并以 SOS/EOS 包围文本；从末层 EOS 激活读出特征，文本编码器使用 masked self-attention',clscope,'这里保留论文长度原文口径；不把实现中的特殊 token 计数默认为相同定义。',{gap:'missing-field'})
add('clip',48,'附录 F · 表 20','clip-tower-shapes','architecture','ViT-L 两塔配置','图像塔 24 层/宽 1,024/16 头；文本塔 12 层/宽 768/12 头；联合 embedding 维度 768',clscope,'联合投影维度与两塔内部宽度是不同内存和计算维度。')
add('clip',5,'§2.5 Training；附录 F 表 20','clip-resolution-budget','context','336px 版本有额外曝光预算','224px 主训练 32 epoch；336px 变体另加 1 epoch，学习率 2×10⁻⁵','CLIP 224px 与 336px 变体比较','分辨率提升的结果同时包含额外训练，不能当作只改变推理分辨率的纯消融。')
add('clip',1,'摘要；§2.2 与 §2.5','clip-open-scope','data','公开产物范围','论文明确发布代码和预训练权重；WIT 是约 400M 互联网图文对','CLIP 发布范围与训练数据口径','代码/权重开放不能推出 WIT 原始数据或完整训练可复现。',{gap:'missing-field'})

const sscope='2023 SigLIP 方法论文控制实验；作为 SigLIP 2 的方法前序，数值不继承为 SigLIP 2 主运行'
add('siglip',3,'§3.2；Algorithm 1','siglip-loss-normalization','architecture','逐对损失的归一化单位','对批中所有图文组合求 sigmoid 损失，再除以 |B|，不是除以 |B|²',sscope,'改变负例数量时，损失总尺度也受归一化约定影响；逐对独立不代表天然不受 batch 影响。')
add('siglip',3,'§3.2 Sigmoid loss','siglip-bias-init','stability','正负不均衡的初始校准','可学习 logit 尺度用 exp(t′) 参数化；t′=log 10，偏置 b=−10 初始化',sscope,'让初始分数接近大量负例的先验，避免训练开始发生巨大纠偏更新。')
add('siglip',4,'§3.3；图 1','siglip-ring-chunks','systems','分块负例计算的内存范围','逐设备交换文本表示并累计局部损失，最终跨设备求和；单次仅物化 b×b 矩阵，代替全局 |B|×|B| 矩阵',sscope,'通信没有消失；避免全量 all-gather 和全局相似度物化，换成 collective permute。')
add('siglip',8,'§4.7；图 5','siglip-beta-spikes','stability','大批次尖峰对二阶动量的影响','将 Adam/AdaFactor β₂ 从 0.999 降至 0.95 稳定大批训练；偶尔仍有梯度尖峰，但更新不再导致训练失稳',sscope,'梯度尖峰的频率、幅度与优化器状态的反应速度需一起看。',{gap:'missing-ablation'})
add('siglip',7,'§4.4；图 4','siglip-unlocked-decay','optimization','解冻视觉塔时的衰减策略','预训练图像塔使用 0.1 倍学习率；禁用其权重衰减后改善零样本表现，衰减仅施加到随机初始化的文本塔',sscope,'训练从头开始与加载预训练权重时，正则化策略未必可直接复用。',{gap:'missing-ablation'})
add('siglip',4,'图 2；§4.1–4.3','siglip-batch-saturation','evaluation','更大负例池并非单调改善','SigLiT/SigLIP/mSigLIP 批大小收益约在 32K 饱和；多语设置进一步增大 batch 会降低跨语言检索表现',sscope,'该结论来自固定示例访问预算等具体实验，并非所有数据与训练长度都以 32K 为最优。',{gap:'missing-ablation'})
add('siglip',8,'§4.8；图 6','siglip-negative-controls','data','负例裁剪实验控制了什么','比较随机、最难、最易负例掩码；另将训练长度按掩码比例放大，匹配累计图文对数',sscope,'固定更新步数时减少负例也减少总配对曝光，匹配总配对数才能检查收益来源。',{gap:'missing-ablation'})
add('siglip',7,'§4.6 Scaling up SigLIP','siglip-resolution-continuation','context','初代分辨率适配的独立预算','大规模版本先见 40B 示例，再在目标分辨率见额外 5B；学习率降 100 倍且不使用权重衰减',sscope,'这是初代适配配方；SigLIP 2 改用未结束主训练的检查点恢复，不能混记成同一阶段。')

const s2scope='SigLIP 2；固定分辨率 So400m/14 224px，涉及其他变体时明确标注'
add('siglip2',3,'§2.1 Architecture, training data, optimizer','siglip2-tokenizer','data','多语文本编码细节','文本先转小写；采用 256K 词表的 Gemma tokenizer，长度 64',s2scope,'补充原卡只列图像 patch 的文本侧编码，编码长度不等于训练总文本 token 数。')
add('siglip2',3,'§2.2 Training with Sigmoid loss and decoder','siglip2-decoder-targets','architecture','LocCa 三路目标及计算次数','每个样本预测图注、指代表达坐标、给定框的区域图注，共三次 decoder 前向；图注以 50% 概率采用无因果 mask 的并行预测',s2scope,'相同图文对访问数下，辅助 decoder 会带来额外前向计算。')
add('siglip2',3,'§2.2 Training with Sigmoid loss and decoder','siglip2-decoder-memory','systems','训练专用 decoder 与损失分块','decoder 层数为文本编码器一半，额外交叉注意力；大词表 decoder loss 分块实现，decoder 不随模型发布',s2scope,'训练图与部署图不同，参数及 FLOPs 估算必须明确是否计入 decoder。')
add('siglip2',4,'§2.3 Training with self-distillation and masked prediction','siglip2-aux-switch','optimization','辅助目标启动的检查点状态','训练到 80% 时加入自蒸馏和遮挡预测；教师从学生参数初始化，新增 head、mask token 和相应优化器参数随机初始化',s2scope,'恢复训练不能只加载已有模型权重；目标切换会引入新的参数和优化器状态。')
add('siglip2',4,'§2.3 Training with self-distillation and masked prediction','siglip2-local-masked-budget','context','局部视图与遮挡监督预算','自蒸馏用 1 个全局教师视图、8 个局部学生视图；遮挡任务替换学生 50% patch，两者损失基础权重为 1 与 0.25，So400m 的额外规模系数为 1',s2scope,'辅助视图不等于新增独立网页图像，样本访问量也不足以单独确定图像塔计算量。')
add('siglip2',4,'§2.4.1 Fixed-resolution variant','siglip2-fixed-resume','context','固定分辨率分支从何时恢复','从 95% 完成度、16×16 patch、256 序列长度的检查点恢复；位置 embedding 调整到目标网格，需要时用 PI-resize 将 patch 16 改为 14，并保留全部损失',s2scope,'224px/14 配置并非全程从第一个训练样本都使用 14 patch。')
add('siglip2',5,'§2.4.2 NaFlex','siglip2-naflex-separate','context','NaFlex 是独立的适配分支','NaFlex 从 90% 完成度切换，序列长度均匀取 128/256/576/784/1024；末段调度拉长 3.75 倍，最长序列 batch 减半、步数加倍；不启用自蒸馏与遮挡预测','SigLIP 2 NaFlex 分支；不是当前固定 224px So/14 配方','可变分辨率训练的总访问量、目标集合和更新次数都变了，不能直接沿用固定分辨率 40B 的预算解释。')

const fscope='Flamingo 视觉语言融合训练；不含此前 Chinchilla 与视觉塔的独立预训练预算'
add('flamingo',6,'§2.4 Multi-objective training','flamingo-gradient-accum','optimization','跨数据源梯度累积','每个数据集各计算梯度，再按数据集权重累计后更新；作者称优于逐数据集 round-robin 更新',fscope,'各数据源损失权重不能当作数据抽样比例；一次参数更新也不等于一次数据源梯度计算。')
add('flamingo',29,'附录 B.1.2 Loss and optimisation','flamingo-mixture-weights','data','四路目标权重','M3W/ALIGN/LTIP/VTP 的 λ 分别为 1.0/0.2/0.2/0.03，在小规模上选定后保持',fscope,'权重控制每个源对更新的贡献，并不说明四个源分别占多少已见 token。')
add('flamingo',35,'附录 B.3.1 Ablation study experimental setup','flamingo-ablation-update-count','optimization','梯度计算次数与参数更新次数','3B 消融的四路 batch 为 256/512/512/64；100 万次梯度计算对应 25 万次参数更新','Flamingo-3B 短训练消融；不得填成 80B 主运行批大小或步数','这是显式四源累积的计数例子，也解释论文中 gradient steps 一词的歧义。',{gap:'missing-ablation'})
add('flamingo',37,'附录 B.3.2 表 11','flamingo-contrastive-mixing','evaluation','累积、混批和轮转有可测差异','NFNet-F0+BERT-mini 小模型中，ALIGN+LTIP 的 ImageNet top-1：累积 45.6，混批 38.6，轮转 41.2','视觉编码器对比预训练的混合策略消融；不是 Flamingo-80B 成绩','累积和混批在含批内负例的目标下并不等价，比较需要记录目标及数据分组。',{gap:'missing-ablation'})
add('flamingo',27,'附录 A.3.1 M3W collection','flamingo-m3w-filters','data','交错网页的图像质量门槛','过滤非英语与低质量/重复文本；图像任一边<64px、宽高比任一方向>3、单色等低质图像被移除，移除后无图的文档丢弃',fscope,'交错语料质量控制同时约束文本、图片和保留下来的跨模态结构。')
add('flamingo',28,'附录 A.3.4 Dataset deduplication','flamingo-dedup-exceptions','data','去污染并非覆盖每个训练源','LTIP/ALIGN 经视觉 embedding 近邻检索去重；M3W 未执行移除，185M 图像检查发现 1,314 个潜在重复，其中 125 个为精确重复；VTP 未去重',fscope,'作者依据来源与抽样单位给出例外，不能将统一“已去污染”标签推广到全部数据。')
add('flamingo',29,'附录 B.1.2 Data augmentation','flamingo-token-space-augment','data','分词器边界的文本增强','配对数据文本以 0.5 概率前置一个空格，使模型适应词首有无空格造成的不同 subword token',fscope,'数据增强可针对编码器边界伪影，而不仅是图像裁剪。')
add('flamingo',29,'附录 B.1.2 Data augmentation','flamingo-video-budget','context','视频训练与评估不是同一帧预算','训练取 8 帧、1fps；推理输入 30 帧、3fps，通过线性插值 Resampler 时间位置 embedding 适配',fscope,'帧数、采样间隔和视觉编码成本应按阶段分别记账。')
add('flamingo',30,'附录 B.1.3 Contrastive model details','flamingo-vision-pretrain-budget','optimization','冻结视觉塔此前也有独立训练预算','NFNet-F6 与 BERT 在 ALIGN+LTIP 对比预训：288px、batch 16,384、120 万次参数更新，每更新两次梯度计算，512 TPUv4；学习率 10⁻³ 线性降至零','Flamingo 视觉塔前序训练，不含融合阶段的 1,536 芯片×15天','冻结模型只免去当前阶段反向，不代表它的表示训练没有上游预算。')
add('flamingo',30,'附录 B.1.3 Contrastive model details','flamingo-vision-loss-controls','stability','视觉前序训练的模态专属裁剪','对比预训 label smoothing=0.1；NFNet 用 10⁻² adaptive gradient clipping，BERT 用全局范数裁剪 10','Flamingo 视觉塔前序训练；融合阶段另用全局范数 1','不同模块采用不同梯度尺度控制；前序超参数不能抄入融合阶段。')
add('flamingo',6,'§2.4 M3W','flamingo-training-context','context','交错训练样本的实际截断预算','M3W 随机采样 256 个文本 token 子序列，只取其中前 5 张图，额外图丢弃',fscope,'训练样本长度与冻结语言模型原有 2,048 窗口、评估时 32 shots 是不同口径。',{gap:'missing-field'})

// Additional pages support multi-page claims without inflating the record count.
records.find(r=>r.id==='audit-next-chinchilla-cross-corpus')!.evidence.push(at('chinchilla',22,'附录 C Consistency of scaling results across datasets'))
records.find(r=>r.id==='audit-next-chinchilla-adamw-late')!.evidence.push(at('chinchilla',9,'§4.1 脚注 8：80% cosine cycle'))
records.find(r=>r.id==='audit-next-clip-decay-exemptions')!.evidence.push(at('clip',5,'§2.5：weights that are not gains or biases'))
records.find(r=>r.id==='audit-next-clip-resolution-budget')!.evidence.push(at('clip',48,'附录 F 表 20：336px learning rate'))

// Empty comparison fields are populated separately; derived exposures retain their assumptions.
const ce=at('clip',5,'§2.4–2.5 Training')
const cc=at('chinchilla',28,'附录 F FLOPs computation')
const fs=at('flamingo',29,'附录 B.1.2 Infrastructure and implementation')
const nominal=(value:string,evidence:EvidenceRef,note:string):Fact=>({value,kind:'derived',evidence,note})
export const patches:RecipePatch[] = [
  {modelId:'chinchilla-70b',reason:'补充明确披露的计算量口径及分布式优化器状态；实际并行度仍待披露。',fields:{
    flops:fact('与 Gopher 同预算；附录 F 精确计数口径约 6.3×10²³ FLOPs（此前口径 5.76×10²³）',cc),
    parallelism:fact('优化器状态分布式保存 FP32 权重副本；未披露数据/张量/流水线轴的具体度数',at('chinchilla',9,'§4.1 Model and training details')),
    context:fact('冻结 Chinchilla 语言模型的原始预训练最大序列长度 2,048',at('flamingo',38,'附录 D.1 Legacies of language models；引 Chinchilla [42]'),'由 Flamingo 对所用冻结语言模型训练窗口的明确说明补证；不是 Flamingo 的 256-token M3W 样本长度。'),
  }},
  {modelId:'clip-vit-l14',reason:'补正文文本编码与公开产物范围；访问量/步数/GPU时只给可复核的名义估算。',fields:{
    context:fact('正文：文本最大序列长度 76，另描述 SOS/EOS 包围；图像 224px/14=16×16 patch',ce,'保留正文长度口径，不隐含断定特殊 token 是否计入 76。'),
    attention:fact('文本塔采用 masked self-attention；末层 EOS 表示经 LayerNorm 与线性投影读出',ce),
    openness:fact('发布代码与预训练模型权重',at('clip',1,'摘要')),
    tokens:nominal('约 12.8B 图文对访问（400M×32 epoch）；不是文本 token 总量',ce,'数据规模本身为约数；不含 336px 追加一轮。'),
    steps:nominal('名义约 0.39M 更新：400M×32÷32,768',ce,'按近似数据规模与完整批次估算；尾批处理及实际更新次数未披露，不能称精确步数。'),
    gpuHours:nominal('约 73,728 V100 GPU·时（256×12×24）',ce,'使用论文约 12 天的历时推算名义占卡时间；非测得 GPU 忙碌时间，不含其他模型和 336px 追加训练。'),
  }},
  {modelId:'flamingo-80b',reason:'把交错融合阶段的局部序列预算和 TPU 占用量明确分开。',fields:{
    context:fact('M3W 每样本 256 文本 token、最多 5 图；冻结 LM 原预训练窗口 2,048',at('flamingo',6,'§2.4 M3W'),'2,048 的补证见附录 D.1 p.38；不能把评估 32 shots 当作训练窗口。'),
    gpuHours:nominal('约 552,960 TPUv4 芯片·时（1,536×15×24），不是 GPU 时',fs,'仅 80B 融合运行名义占用，不含冻结 Chinchilla、视觉塔预训练或消融。'),
  }},
  {modelId:'siglip2-so400m14-224',reason:'对已有数据字段中的样本曝光量补独立预算字段，避免被当成独立图像数或文本 token。',fields:{
    tokens:fact('固定分辨率训练共 40B 个图文示例访问；不是 40B 独立图像或文本 token',at('siglip2',3,'§2.1 Architecture, training data, optimizer')),
  }},
]

// 将已补入比较器的四个预算推导也放进课程案例；它们不是原文实测统计。
for(const item of [
  {modelId:'clip-vit-l14',field:'tokens' as const,id:'clip-nominal-exposure',topic:'CLIP 的名义图文对访问量',domain:'data' as const,scope:'CLIP ViT-L/14 224px 主训练；不含336px追加训练',why:'独立样本库存和重复访问量是两个数；这仍不是文本token预算。',formula:'约400M图文对 × 32轮 ≈ 12.8B访问'},
  {modelId:'clip-vit-l14',field:'steps' as const,id:'clip-nominal-steps',topic:'CLIP 固定全局批下的更新次数估算',domain:'optimization' as const,scope:'CLIP ViT-L/14 224px；完整批次的名义估算',why:'用曝光量除全局批量得到更新数量级；尾批与实际运行日志未披露，不能冒充精确更新次数。',formula:'400×10^6 ×32 ÷32768 ≈390625次'},
  {modelId:'clip-vit-l14',field:'gpuHours' as const,id:'clip-nominal-device-hours',topic:'CLIP 名义 GPU 时与实测忙碌时间的差别',domain:'evaluation' as const,scope:'仅ViT-L/14约12天的256张V100名义占用',why:'设备数乘历时给占用预算，不说明利用率、有效FLOPs或商业价格。',formula:'256 GPU ×12天 ×24小时/天 =73728 GPU·小时'},
  {modelId:'flamingo-80b',field:'gpuHours' as const,id:'flamingo-nominal-device-hours',topic:'Flamingo 融合运行的 TPU 芯片时估算',domain:'evaluation' as const,scope:'仅Flamingo80B融合阶段；不含冻结LM和视觉塔的先前训练',why:'TPU芯片时不能记成GPU时；冻结模块的上游预算也不会因为当前不更新而消失。',formula:'1536 TPU芯片 ×15天 ×24小时/天 =552960 TPU芯片·小时'},
]){
  const patch=patches.find(p=>p.modelId===item.modelId)!,f=patch.fields[item.field]!
  records.push({id:`audit-next-${item.id}`,organization:item.modelId==='clip-vit-l14'?'openai':'google',modelIds:[item.modelId],domain:item.domain,topic:item.topic,value:f.value,scope:item.scope,explanation:item.why,gap:'missing-detail',kind:'derived',evidence:[f.evidence!],derivation:`${item.formula}；${f.note}`,novelty:'new'})
}

export const coverage:SourceExtractionAudit[] = [
  {sourceId:'chinchilla',reviewedLocators:['§3.1–3.3 p.5–6','§4.1 p.9','附录 A–D p.22–24','附录 E–G p.27–29'],recordIds:records.filter(r=>r.evidence[0].sourceId==='chinchilla').map(r=>r.id),remainingGaps:[
    {topic:'70B 主运行精确优化与步数',reason:'当前报告未给完整 beta/epsilon/衰减豁免、精确更新步数、microbatch、累积步数和并行轴度数；缩放小模型配置不能填成 70B 配方。',evidence:[at('chinchilla',9,'§4.1；表 4'),at('chinchilla',24,'附录 D.1')]},
    {topic:'完整语料过滤与运行成本',reason:'继承 MassiveText/Gopher 不等于本归档已提供全部去重阈值；未披露精确 70B 芯片时、商业租赁价与失败重跑成本。',evidence:[at('chinchilla',22,'附录 A 表 A1')]},
  ],scopeNote:'以附录方法为主，控制实验、理论拟合与 70B 主运行严格分开；不把 20 token/参数视为普适定律。'},
  {sourceId:'clip',reviewedLocators:['§2.4–2.5 p.5','附录 F 表 18–20 p.48','摘要 p.1'],recordIds:records.filter(r=>r.evidence[0].sourceId==='clip').map(r=>r.id),remainingGaps:[
    {topic:'词表计数口径不一致',reason:'正文 p.5 为 49,152，附录表 18 为 49,408；本次保留已存在 tokenizer 值，不用未解释的差异直接判错。',evidence:[ce,at('clip',48,'附录 F 表 18')]},
    {topic:'精确成本与失败恢复',reason:'GPU 天数是约数；精确更新/尾批处理、checkpoint 周期、恢复状态、实际利用率与美元成本未在所审训练章节披露。',evidence:[ce]},
  ],scopeNote:'224px 32 epoch 与 336px 追加一轮分开；3 个预算字段明确标为推导，非新增原文精确统计。'},
  {sourceId:'siglip',reviewedLocators:['§3.2–3.3 p.3–4','§4.4–4.8 p.7–8；图 2、4–6'],recordIds:records.filter(r=>r.evidence[0].sourceId==='siglip').map(r=>r.id),remainingGaps:[
    {topic:'初代与二代运行不可互填',reason:'本论文中的 β₂、初始化、40B+5B 适配与 SigLiT 冻结塔实验不等同于 SigLIP 2 的正式训练配置。',evidence:[at('siglip',7,'§4.4–4.6'),at('siglip',8,'§4.7')]},
  ],scopeNote:'所有记录显式标为初代 SigLIP 方法实验，modelIds 留空作为独立实践；不得把数值关联为 SigLIP 2 实际运行配置。'},
  {sourceId:'siglip2',reviewedLocators:['§2.1–2.4 p.3–5'],recordIds:records.filter(r=>r.evidence[0].sourceId==='siglip2').map(r=>r.id),remainingGaps:[
    {topic:'实际训练算力与精度',reason:'最多 2,048 TPUv5e 是系列上限，不足以确定 So/14 的精确芯片数/历时；未给完整前反向 dtype、beta、microbatch、累积与恢复周期。',evidence:[at('siglip2',3,'§2.1')]},
    {topic:'NaFlex 总预算',reason:'末段拉长且最长序列 batch/步数改变；不能把固定版本 40B 直接填给 NaFlex，需按分支曝光和辅助视图另计。',evidence:[at('siglip2',5,'§2.4.2 NaFlex')]},
  ],scopeNote:'固定版本、80% 辅助目标启动、95% 分辨率恢复、90% NaFlex 分支分别记账。'},
  {sourceId:'flamingo',reviewedLocators:['§2.3–2.4 p.6','附录 A.3 p.27–28','附录 B.1.2–B.1.3 p.29–30','附录 B.3 p.35–37','附录 D.1 p.38'],recordIds:records.filter(r=>r.evidence[0].sourceId==='flamingo').map(r=>r.id),remainingGaps:[
    {topic:'80B 主运行批量与完整曝光',reason:'p.35 四源 batch 与 250K 更新只属于 3B 消融，不能填成 80B 主运行；数据源权重不能反推出各源实际访问量。',evidence:[at('flamingo',29,'附录 B.1.2'),at('flamingo',35,'附录 B.3.1')]},
    {topic:'恢复策略与端到端成本',reason:'未披露融合运行的 checkpoint 间隔和状态恢复协议；1,536×15天不含冻结语言/视觉模型预训练，不能当总项目成本。',evidence:[fs,at('flamingo',30,'附录 B.1.3')]},
  ],scopeNote:'单独标注视觉塔预训、80B 融合、3B 消融和推理帧预算；去重例外优先于概括性“全部去污染”表述。'},
]
