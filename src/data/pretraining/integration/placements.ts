import { extractionRecords } from '../extraction/index.ts'
import type { ExtractionRecord } from '../extraction/types'

export type ChapterGuide={chapterId:string;reason:string;check:string;bridge:string}
export const chapterGuides:ChapterGuide[]=[
  {chapterId:'overview',reason:'先把一次训练说成四件事：从哪份权重出发、读什么数据、怎样计算错误、保存什么权重。知道阶段边界，后面的数字才不会串台。',check:'拿任一模型，能否说清“从零训练”和“继续训练”的起点？',bridge:'接着把文本变成模型能计算的 token。'},
  {chapterId:'foundations',reason:'模型无法直接运算文字，必须把文字编码成编号，再把编号变成向量。词表压缩率会改变同一段内容消耗的窗口和计算预算。',check:'同样一万字，为什么两个分词器可能产生不同的 token 数？',bridge:'有了输入和目标，才能走完一次真实的参数更新。'},
  {chapterId:'training-step',reason:'训练步把“读一批样本”变成一次可重复的更新。先算每个目标位置的损失，再合并梯度，最后只执行一次优化器更新；微批数与更新数不能混算。',check:'8 卡各读 2,048 token、累积 4 次，为什么是一次 65,536 token 更新？',bridge:'接着看损失到底要求模型学什么。'},
  {chapterId:'data',reason:'训练最小化的是被采样内容的平均错误，重复和加权都会改变它。数据池大小、抽样概率、实际见过的 token 是不同的账本。',check:'一个小语料被重复三轮后，独立内容是否也增加了三倍？',bridge:'选择数据后，要选择从数据中产生监督的方式。'},
  {chapterId:'objectives',reason:'损失函数定义什么算错，注意力掩码定义预测时允许知道什么。目标、可见信息、损失位置必须配套，才能避免把答案泄漏给模型。',check:'把 padding 和输入提示都计入平均损失，会怎样改变梯度权重？',bridge:'接着选择在这个目标下工作的网络结构。'},
  {chapterId:'architecture',reason:'参数提供容量，每 token 实际经过的路径决定一部分运算。稀疏专家、共享 KV、线性注意力分别改动不同环节，节约的资源也不同。',check:'MoE 总参数变大时，为什么显存和通信可能增加而激活参数不同比例增加？',bridge:'结构确定后，用预算判断规模是否合算。'},
  {chapterId:'scaling',reason:'预算不能只按参数量估计。训练曝光、激活运算、注意力、重算和设备利用率共同决定时间；缩放律是在特定实验范围内拟合的经验关系。',check:'同样训练 FLOPs，增加参数和增加 token 分别牺牲什么？',bridge:'固定预算后，决定每步应该怎样更新。'},
  {chapterId:'optimization',reason:'梯度是当前批的局部方向，动量和尺度统计决定如何使用它。学习率、批大小、裁剪和衰减会一起改变更新幅度，任何数字都应附带阶段。',check:'为什么不能把两个不同优化器的峰值学习率直接排成好坏？',bridge:'算法更新明确后，才讨论如何在很多设备上执行。'},
  {chapterId:'systems',reason:'设备既要做矩阵运算，也要保存和搬运状态。切分参数、数据、专家、序列解决的瓶颈不同，通信、重算和低精度是为了让计算尽量持续。',check:'FP8 权重、FP8 激活缓存和 FP32 求和为什么能同时存在？',bridge:'接着用可靠评估判断节约资源后是否仍学会了任务。'},
  {chapterId:'evaluation',reason:'一个分数只回答一个协议下的问题。训练损失、短题成绩、长文检索和真实多步任务不能互相替代；消融需要说明哪些条件匹配。',check:'短窗口成绩相同时，能否推断 128K 下两种注意力一样好？',bridge:'带着这些原则，把输入扩展到图像。'},
  {chapterId:'vision',reason:'图像也要变成有限长度的表示。分辨率、patch 和裁剪控制细节与 token 开销；表示预训练还要定义图文怎样算匹配。',check:'同样一张图，增加裁剪数量为什么会同时改变监督细节和序列长度？',bridge:'视觉表示学好后，还要接到能生成文字的语言模型。'},
  {chapterId:'bridges',reason:'两个已训练模块的向量空间未必对齐。先训练连接器再联合更新，是对稳定性、可训练参数和跨模态适应能力的折中。',check:'仅训练投影器时，视觉塔和语言主干会不会跟着变化？',bridge:'接着理解用同一网络原生处理多种目标的方式。'},
  {chapterId:'native',reason:'统一序列并不意味着所有位置执行同一任务。文字预测和图像去噪需要不同输入角色、可见边和损失权重，才能共享上下文又保持正确条件。',check:'BAGEL 图文交错与多图 diffusion forcing 的历史图像条件有什么差别？',bridge:'把相同问题延伸到随时间变化的声音。'},
  {chapterId:'audio',reason:'声音先被切成帧或编码为表示，时间压缩决定模型需要读多少位置。理解声音与生成声音的监督不同，不能把小时数直接当文字 token。',check:'一小时音频经不同帧率编码，是否一定产生相同的训练序列长度？',bridge:'接着看生成语音时怎样保持因果和实时输出。'},
  {chapterId:'speech',reason:'语音输出要兼顾内容与时间连续性。多码本、分组预测和流式分块改变等待时间与生成质量，生成头的续训预算须与理解主干分列。',check:'为什么 Talker 单独续训的 token 不能直接加到 Thinker 的原始预训练量？',bridge:'再把时间顺序扩展到视频和连续画面。'},
  {chapterId:'video',reason:'视频需要同时处理每帧空间细节与帧间时间。抽帧、时间戳和位置编码决定模型是否能知道先后、持续时间和动作变化。',check:'同样 32 帧，均匀抽帧与固定帧率会让模型看到相同时间跨度吗？',bridge:'接着把声音、视频和文字放进同一训练流水线。'},
  {chapterId:'omni',reason:'全模态系统要让多个时间尺度和输出通路协作。对齐时间、可训练模块和采样权重，才能判断能力来自哪一段训练。',check:'把音视频同步输入改成两个独立样本，会失去哪类监督？',bridge:'接着学会为多个模态记清统一账本。'},
  {chapterId:'multimodal-recipes',reason:'样本、token、损失和 FLOPs 各有分母。长视频即使样本占比小，也可能消耗大部分 token；混比与损失权重不能互相替代。',check:'为什么 10% 图文样本不等于 10% token 或 10% 计算？',bridge:'最后把各部分连成可执行的完整训练配方。'},
  {chapterId:'recipes',reason:'完整配方是数据、目标、可训练参数、批量、学习率和上下文随进度变化的联合安排。单列最终超参会遗漏许多阶段切换。',check:'扩窗时应同步核对哪些数据、优化器状态和计量单位？',bridge:'把配方缩小成能运行、能恢复、能检查的实验。'},
  {chapterId:'practice',reason:'可复现实验需要留出集、可比较指标和可恢复状态。先验证一个小训练闭环，再扩大规模，能更早发现数据泄漏和状态恢复错误。',check:'恢复权重而不恢复优化器和数据位置，是否算准确续训？',bridge:'回到工程全景，独立解释一个团队为何做出这些取舍。'},
]

export function chapterForRecord(r:ExtractionRecord):string {
  const text=`${r.id} ${r.topic} ${r.scope}`.toLowerCase()
  if(/m1-pretrain-domain|gemma3-qat-stage/.test(text))return 'overview'
  if(/palm-token-scope|评估检查点/.test(text))return 'evaluation'
  if(/bagel.*mask|bagel.*attention|广义因果|diffusion forcing/.test(text))return 'native'
  if(/batch|批量|批大小|微批|更新步|step-estimate|final-step|样本热身|gradient.accum|梯度累积/.test(text)&&!['systems','precision'].includes(r.domain))return 'training-step'
  if(/checkpoint|resume|recovery|恢复|回滚|快照|故障|损失尖峰/.test(text))return 'practice'
  if(/iso.?flop|scaling|缩放律|计算最优|计算量|gpu.?时|flops|卡时|排放/.test(text))return 'scaling'
  if(/tokenizer|分词|词表|byte|字节回退/.test(text))return 'foundations'
  if(r.domain==='systems'||r.domain==='precision')return 'systems'
  if(r.domain==='optimization'||r.domain==='stability')return 'optimization'
  if(r.domain==='evaluation')return 'evaluation'
  if(/talker|speech|语音生成|流式语音|声码/.test(text))return 'speech'
  if(/omni|全模态/.test(text))return /比例|配比|mixture|采样|权重/.test(text)?'multimodal-recipes':'omni'
  if(/audio|音频|音声/.test(text))return 'audio'
  if(/video|视频|时间戳|帧率/.test(text))return 'video'
  if(/bagel|原生多模态|去噪|rectified/.test(text))return 'native'
  if(/caption|对齐|alignment|投影|projector|vit-loss|vl-align|冻结/.test(text))return 'bridges'
  if(/多模态|图文|vl-|vision|siglip|clip|视觉|image|vit|分辨率|patch/.test(text))return /比例|配比|mixture|采样|预算/.test(text)?'multimodal-recipes':'vision'
  if(r.domain==='data')return 'data'
  if(/mtp|loss|损失|目标|packing|掩码|蒸馏|distill/.test(text))return 'objectives'
  if(/stage|阶段|日程|curriculum/.test(text))return 'recipes'
  if(r.domain==='context')return 'architecture'
  return 'architecture'
}
export const placedRecords=extractionRecords.map(record=>({record,chapterId:chapterForRecord(record)}))
export function recordsForChapter(chapterId:string):ExtractionRecord[]{return placedRecords.filter(p=>p.chapterId===chapterId).map(p=>p.record)}
export function recordsForEngineering(org:string='all',domain:string='all'):ExtractionRecord[]{return extractionRecords.filter(r=>(org==='all'||r.organization===org)&&(domain==='all'||r.domain===domain))}
