import type { TeachingConcept } from '../../../components/paper/ConceptHelp'

export type R1Lesson = { id:string; title:string; source:string; page:number; scene:'pipeline'|'grpo'|'reward'|'evolution'|'data'|'evaluation'|'distillation'|'discussion'|'source'; question:string; intro:string; details:{title:string;body:string}[]; caution:string }
const d=(title:string,body:string)=>({title,body})
export const r1Pdf='article/deepseek/2501.12948v1.pdf'
export const r1Lessons:R1Lesson[]=[
 {id:'overview',title:'研究全景与三类模型',source:'Abstract · §1 · Figure 1',page:1,scene:'pipeline',question:'从普通基座，怎样得到会推理的模型？',intro:'论文探索 RL 能否在没有人工推理轨迹监督的条件下激发推理，并进一步通过冷启动与蒸馏获得更可读、可部署的模型。',details:[d('三类模型','DeepSeek-V3-Base 是起点；R1-Zero 直接进行推理 RL；R1 在冷启动数据后经历两轮 RL 与两轮 SFT；蒸馏模型由 R1 的样本监督训练。'),d('真实贡献','R1-Zero 展示纯 RL 可以显著提升可验证推理任务；R1 进一步改善可读性与综合能力；六个密集模型展示数据蒸馏收益。'),d('比较的边界','模型、采样策略、benchmark 与训练预算不同。Figure 1 是多指标原始比较，不能把这些指标平均成统一能力分数。')],caution:'这里的纯 RL 只指 R1-Zero 的训练路径；R1 和蒸馏模型有监督微调。'},
 {id:'zero',title:'R1-Zero：从基座直接做 RL',source:'§2.2 · Table 1',page:5,scene:'pipeline',question:'没有冷启动 SFT，模型从哪里获得推理能力？',intro:'DeepSeek-V3-Base 直接接受 GRPO 训练；同一道题生成多条回答，由可验证结果和格式规则提供反馈。',details:[d('训练模板','Table 1 要求先输出 <think> 推理过程，再给 <answer> 最终答案；只约束形式，没有预先指定“必须反思”的内容策略。'),d('学习信号','数学确定答案用格式化最终答案校验；代码问题可以用编译器与测试用例反馈。规则奖励并不提供逐步正确性标签。'),d('为什么叫 Zero','Zero 指没有在 RL 前用 SFT 推理样本冷启动，不意味着没有预训练基座、模板或奖励规则。')],caution:'R1-Zero 不使用冷启动 SFT；其基座已经完成大规模预训练。'},
 {id:'grpo',title:'GRPO：组内相对优势',source:'§2.2.1 · Eq. 1–3',page:5,scene:'grpo',question:'为什么同题多答后，能不用独立 critic 估计优势？',intro:'对同一问题采样 G 个响应，计算每条奖励相对组均值的标准化偏差，再用策略比值与裁剪目标更新策略。',details:[d('式(3)：优势','Aᵢ=(rᵢ−mean(r))/std(r)。同题组内比较，奖励高于同组平均者为正、低者为负；本页显示每项数值。'),d('式(1)：裁剪','对每条响应计算 πθ(oᵢ|q)/πold(oᵢ|q)，正负优势在越过裁剪边界时处理方式不同；再减去 β 加权的参考策略 KL。'),d('式(2)：KL','论文用非负的估计形式 πref/πθ−log(πref/πθ)−1。教学页可输入已抽象的概率值，不声称执行真实模型逐 token 训练。')],caution:'原文展示序列级简写；本页数值实验是单组教学演算，不是 671B 模型参数更新。'},
 {id:'rewards',title:'规则奖励与训练模板',source:'§2.2.2–2.2.3 · Table 1',page:6,scene:'reward',question:'奖励是模型判断，还是可验证规则？',intro:'R1-Zero 使用准确性与格式两类规则奖励；该阶段没有结果或过程神经奖励模型。',details:[d('准确性','可确定答案的数学题检查最终答案；代码题用编译与测试用例判定。奖励依据任务可验证结果，不检查每一个推理步骤。'),d('格式','检查推理内容是否处于 <think> 标签内。正确格式不保证答案正确，正确答案也不保证格式合格。'),d('神经奖励的阶段差异','R1-Zero 不用神经 reward model。后续 R1 的数据收集与全场景 RL 会用生成式或偏好奖励模型，不能混写成“整篇都不用”。')],caution:'这里的规则配置只对应 R1-Zero，后续 R1 阶段的奖励设计不同。'},
 {id:'evolution',title:'训练演化与 Aha Moment',source:'§2.2.4 · Figures 2–3 · Tables 2–3',page:7,scene:'evolution',question:'性能与思考长度如何变化？',intro:'原文报告 AIME 2024 pass@1 从 15.6% 到 71.0%，cons@64 为 86.7%；Figure 3 观察到训练中平均回答长度增长。',details:[d('原图而非猜值','Figure 2 是训练曲线，Figure 3 是平均响应长度。页面保留原图，除正文明确给出的端点外不补造每个训练步精确值。'),d('反思行为','Table 3 记录一个中间 checkpoint 的样例：回答重新审视之前的步骤。它是展示性案例，不是对所有题目的发生频率统计。'),d('代价和限制','R1-Zero 仍存在可读性差与语言混用；更长的 CoT 也增加推理时计算，不应直接等同于每条回答都更正确。')],caution:'“Aha Moment”是案例，不是模型自我意识或全局准确率的量化指标。'},
 {id:'pipeline',title:'R1 的四阶段训练',source:'§2.3 · Figure 1',page:9,scene:'pipeline',question:'冷启动、两轮 RL、两轮 SFT 各负责什么？',intro:'R1 从 DeepSeek-V3-Base 开始：冷启动 SFT → 推理 RL → 拒绝采样与混合数据 SFT → 全场景 RL。',details:[d('第一轮 SFT 与 RL','数千条可读长 CoT 冷启动样本构建推理种子；之后在数学、代码、科学和逻辑任务上进行推理 RL。'),d('第二轮 SFT','第一轮 RL 收敛后筛选正确推理回答，混合非推理数据，用约 800k 样本训练两轮；不是直接把所有 rollout 都喂入。'),d('第二轮 RL','最后对不同场景进一步用规则与偏好信号调整，兼顾推理、帮助性和安全性。')],caution:'四阶段是训练路径，不代表在网页中真实运行模型训练。'},
 {id:'cold',title:'冷启动与语言一致性',source:'§2.3.1–2.3.2',page:9,scene:'pipeline',question:'为什么在 R1-Zero 之后加入少量人工整理的数据？',intro:'冷启动改善输出结构与可读性；推理 RL 中还加入目标语言一致性奖励，论文称这使可读性提升但性能略降。',details:[d('冷启动数据','作者尝试 few-shot 示例、模型生成、R1-Zero 输出整理和人工后处理，最终收集“数千”条。论文没有给初版精确条数。'),d('可读输出','冷启动样本把推理过程与总结分开，并过滤不适合阅读的结果；这与 R1-Zero 的原始 <think>/<answer> 模板不相同。'),d('语言奖励','目标语言词占 CoT 的比例加入推理奖励，缓解多语提示时的语言混用；原文同时承认略微损害能力。')],caution:'可读性与推理性能存在权衡，不能将该奖励写成无代价改进。'},
 {id:'sampling',title:'拒绝采样与第二轮 SFT',source:'§2.3.3',page:10,scene:'data',question:'怎样把 RL 产生的回答变成监督样本？',intro:'从第一轮 RL checkpoint 对每题生成多个回答，仅保留正确且可读的推理轨迹，再混合非推理任务数据。',details:[d('推理数据','约 600k；先多次采样再留正确答案，同时过滤语言混合、过长段落和代码块。部分任务用 DeepSeek-V3 进行生成式判定。'),d('非推理数据','约 200k，来自写作、事实问答、自我认知和翻译等任务，沿用 DeepSeek-V3 数据流水线。'),d('微调','合计约 800k 样本，DeepSeek-V3-Base 训练两个 epoch；这是 R1 的第二轮 SFT，不是六个蒸馏模型的 RL。')],caution:'600k、200k、800k 都是原文约数；筛选过程与训练数据的完整原始列表未公开。'},
 {id:'all-rl',title:'全场景 RL 与偏好',source:'§2.3.4',page:11,scene:'reward',question:'最后一轮 RL 的奖励为什么与 R1-Zero 不同？',intro:'数学、代码与逻辑仍可用规则奖励；泛化任务需要更复杂的偏好奖励，以改善帮助性与安全性。',details:[d('推理任务','仍按可验证正确性提供规则反馈。'),d('一般任务','使用 reward models 捕捉复杂、主观的偏好。帮助性评估只关注最终总结；安全性评估整条回答，包括推理与总结。'),d('效果解释','本阶段混合了不同提示分布与奖励。它不等于“R1 全程只用规则奖励”，也无法从网页模拟器推断线上安全率。')],caution:'论文给出了方法描述，没有公开全部奖励模型权重和逐样本训练数据。'},
 {id:'distill',title:'蒸馏六个密集模型',source:'§2.4 · Table 5',page:11,scene:'distillation',question:'小模型能否直接学习大模型生成的推理轨迹？',intro:'从 R1 生成并筛选的约 800k 样本，对六个 Qwen/Llama 基座直接进行 SFT。发布的蒸馏模型在此阶段没有 RL。',details:[d('六个基座','Qwen2.5-Math 1.5B/7B、Qwen2.5 14B/32B、Llama3.1 8B、Llama3.3 70B Instruct。基座家族不同，不能简单画成同一个网络逐层复制。'),d('蒸馏方式','这是输出/推理轨迹层面的监督微调。原文不是教师与学生每一步 logits 的 KL 蒸馏，也没有在六个发布模型上再做 RL。'),d('结果','Table 5 报告各模型 AIME、MATH、GPQA、LiveCodeBench 等指标；14B、32B 等在不同指标上各有强弱，不能用参数量推断全部任务排名。')],caution:'原文说后续在蒸馏模型上应用 RL 还能提升，但本表只列 SFT 蒸馏结果。'},
 {id:'eval',title:'评测口径与主模型结果',source:'§3 · Table 4 · Figure 1',page:12,scene:'evaluation',question:'pass@1、cons@64 与不同任务指标如何读？',intro:'论文评估数学、代码、知识、指令跟随和长文档等任务；同一表中的指标、样本方式、对照模型与题集都不同。',details:[d('采样协议','一般温度 0.6、top-p 0.95，按测试规模采样 4–64 个答案，最大 32768 token；pass@1 为多次采样的平均正确率。'),d('多数投票','AIME 另报告 cons@64：64 次生成答案后按多数投票选最终答案。86.7% 不能与单次 pass@1 混为同一评价方式。'),d('基线与缺失','OpenAI-o1-1217 部分成绩基于官方报告；表中 “-” 表示无报告，不是 0。代码工程任务与算法题也不能互换。')],caution:'所有表格按照各自原始指标比较，不生成跨任务综合分数。'},
 {id:'small-eval',title:'蒸馏模型与小模型 RL 对照',source:'§3.2 · §4.1 · Tables 5–6',page:14,scene:'distillation',question:'32B 上，直接 RL 与接受 R1 蒸馏差在哪里？',intro:'Qwen-32B-Base 上训练超过 10k 步的纯 RL 模型，在 Table 6 的多个指标低于接受 R1 样本蒸馏的 32B 模型。',details:[d('受控边界','这项比较基座、训练数据、预算都有具体设置，不是“任何小模型都应该蒸馏”的普遍定律。'),d('具体值','AIME pass@1：纯 RL 47.0%，蒸馏 72.6%；MATH-500：91.6% 对 94.3%。这两列指标均为表6原值。'),d('何时需要大基座','作者认为突破新的推理边界仍依赖更强基座与大规模 RL；蒸馏可以更经济地传播已经发现的推理模式。')],caution:'Table 6 的 Qwen-32B 纯 RL 实验不是发布的六个蒸馏模型的后续训练阶段。'},
 {id:'failed',title:'未成功尝试：PRM 与 MCTS',source:'§4.2',page:15,scene:'discussion',question:'为什么这篇工作没有选择过程奖励或树搜索？',intro:'作者报告其工程尝试中的局限：PRM 的步骤定义和标注难，MCTS 的搜索空间及价值模型训练难。',details:[d('PRM','难统一定义细粒度推理步骤，自动或人工标注难以扩展；模型型 PRM 还可能出现 reward hacking。作者承认它可用于候选重排或引导搜索。'),d('MCTS','生成空间很大，节点扩展上限容易造成局部最优；价值模型左右每一步搜索质量，难以稳定迭代。'),d('结论边界','这些是本文实践中的失败经验，不是证明所有 PRM/MCTS 方法无效。')],caution:'不要把特定规模和设置下的失败泛化为算法不可能有效。'},
 {id:'limits',title:'局限、提示与后续方向',source:'§5',page:16,scene:'discussion',question:'本文成功后，哪些问题仍未解决？',intro:'作者列出工具调用、多轮、复杂角色、JSON、非中英语言混用、提示敏感和软件工程 RL 数据不足。',details:[d('一般能力','部分函数调用、多轮对话、复杂角色和 JSON 输出弱于 DeepSeek-V3。'),d('语言与提示','模型主要优化中英；其他语言可能出现英文推理。论文认为 few-shot 提示经常降低性能，建议清晰的零样本问题与输出格式。'),d('软件工程','评测耗时长，工程任务上的大规模 RL 覆盖不足；后续拒绝采样或异步评价是计划，不是 v1 已完成结果。')],caution:'本页只描述 2025 年 1 月 v1 的局限，不引用 2026 年 v2 后补内容。'},
 {id:'archive',title:'原文、参考文献与作者',source:'References · Appendix A',page:17,scene:'source',question:'怎样回到具体原文逐项核对？',intro:'22 页 v1 原图、全文检索、参考文献与附录作者贡献可逐页打开。',details:[d('版本','本页主来源是 arXiv v1，提交于 2025-01-22。项目原有 86 页 PDF 是 2026 年后续修订版本，不作为本页事实混合来源。'),d('证据层级','中文导读解释机制；表格和曲线按原文展示；完整引用与作者名单留在原页和 PDF 中。')],caution:'PDF 提取文字可能缺空格或打乱图中文字，请以原始页面图像为准。'}
]

export const sourceEntries=[
 {id:'abstract',title:'摘要 / Figure 1',page:1,description:'总体结果图'},
 {id:'contents',title:'目录',page:2,description:'初版完整结构'},
 {id:'grpo',title:'GRPO · Eq. 1–3',page:5,description:'组相对优势与裁剪'},
 {id:'template',title:'Table 1',page:6,description:'R1-Zero 格式模板'},
 {id:'zero-results',title:'Table 2 / Figure 2',page:7,description:'Zero 结果与训练曲线'},
 {id:'response-length',title:'Figure 3',page:8,description:'平均回答长度'},
 {id:'aha',title:'Table 3',page:9,description:'中间版本反思样例'},
 {id:'cold',title:'冷启动与第一轮 RL',page:10,description:'语言与奖励'},
 {id:'data',title:'数据与第二轮 RL',page:11,description:'600k / 200k / 蒸馏'},
 {id:'setup',title:'评测协议',page:12,description:'温度、top-p、pass@1'},
 {id:'table4',title:'Table 4',page:13,description:'主模型完整对照'},
 {id:'table5',title:'Table 5',page:14,description:'六个蒸馏模型'},
 {id:'table6',title:'Table 6',page:15,description:'32B 纯 RL vs 蒸馏'},
 {id:'limits',title:'局限与未来工作',page:16,description:'PRM/MCTS/提示'},
 {id:'references',title:'References',page:17,description:'原始参考文献'},
 {id:'appendix',title:'Appendix A',page:20,description:'作者贡献与致谢'}
]

const base='https://arxiv.org/pdf/2501.12948v1'
const c=(title:string,what:string,why:string,how:string,example:string,page:number,caution?:string):TeachingConcept=>({title,what,why,how,example,source:`DeepSeek-R1 v1 · PDF p.${page}`,href:`${base}#page=${page}`,caution})
export const concepts={
 base:c('DeepSeek-V3-Base','预训练后的基础模型，是两条 R1 训练路线的共同起点。','把后训练效果与预训练能力分开。','R1-Zero 从这里直接做 RL；R1 先做少量冷启动 SFT。','同一个起点导向不同的训练流水线。',3),
 zero:c('DeepSeek-R1-Zero','没有冷启动 SFT，直接用 GRPO 和规则奖励训练。','检验纯 RL 是否能激发可验证推理能力。','同题多答→规则打分→组内优势→策略更新。','AIME2024 pass@1 从 15.6% 升到 71.0%。',6,'Zero 不代表从随机权重开始。'),
 r1:c('DeepSeek-R1','经过两轮 SFT 与两轮 RL 的最终主模型。','同时改善推理、可读性与一般任务表现。','冷启动→推理 RL→混合数据 SFT→全场景 RL。','Table4 的 AIME pass@1 为79.8%。',9),
 distill:c('六个蒸馏小模型','以 R1 生成并筛选的数据监督微调不同 Qwen/Llama 基座。','把大模型发现的推理模式迁移到较小密集模型。','用约800k样本做 SFT；发布模型在此阶段没有 RL。','Qwen-32B 蒸馏模型 AIME pass@1 为72.6%。',11,'这里不是教师/学生 logits KL 蒸馏。'),
 reward:c('组内奖励 rᵢ','每个回答按准确性和格式等规则得到分数。','把能验证的任务结果变成学习信号。','先分别评分，再在同题组中求均值和标准差。','[1,0,1,0] 的平均是0.5。',6,'教学分数不代表论文真实训练奖励。'),
 advantage:c('相对优势 Aᵢ','奖励减同组均值后除以组标准差。','同一题内比较回答，省去独立的 critic baseline。','Aᵢ=(rᵢ−mean)/std；零方差时教学演示记0并说明无法区分。','[1,0,1,0] 得到 [1,-1,1,-1]。',5),
 ratio:c('策略比值 πθ/πold','当前策略相对采样时旧策略赋予同一响应的概率比。','衡量更新前后该响应的概率变化。','比值>1表示当前策略更偏好该响应；与优势同乘进入裁剪。','比值1.4、正优势1、ε=.2时裁剪项为1.2。',5,'教学按序列概率简写；实际训练按论文和实现处理。'),
 clip:c('裁剪目标','限制策略比值越界带来的有利更新。','避免单次更新过大。','min(ρA,clip(ρ,1−ε,1+ε)A)；正负优势边界不同。','ρ=.6、A=-1、ε=.2 时目标为-.8。',5),
 kl:c('参考策略 KL 惩罚','约束策略与参考模型不要偏离过远。','使优化不只追逐局部奖励。','D=πref/πθ−log(πref/πθ)−1，再乘 β 从目标中减去。','当两者概率相同，D=0。',5),
 format:c('格式奖励','检查推理和答案是否处于训练模板规定的位置。','使输出结构可解析。','Table1 要求 <think> 与 <answer>；格式正确与答案正确分别判断。','答案虽正确但缺少标记，格式奖励仍可能不满足。',6),
 sample:c('拒绝采样','一题生成多个候选，只保留符合正确性和可读性条件的结果。','为第二轮 SFT 构建更可靠的监督轨迹。','先采样，再校验答案与清理格式，最终约600k推理样本。','不是把所有生成结果都当成标签。',10),
 pass:c('pass@1','多次采样后的平均单次正确率。','降低长输出模型单次贪心评测的不稳定性。','每题采 k 次，计算各次正确指标的平均；论文通常 k=4–64。','4次中2次正确，教学 pass@1=.5。',12,'不等于 cons@64 多数投票。'),
 consensus:c('cons@64','同题采64个答案，按最终答案多数投票。','可利用多次尝试的共同答案。','先归并等价答案再计票；本页展示小组教学投票。','R1-Zero AIME2024 的 cons@64 为86.7%。',12,'不能与一次采样准确率混同。')
} satisfies Record<string,TeachingConcept>
