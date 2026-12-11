export const paperMeta = {
  title: 'Refusal in Language Models Is Mediated by a Single Direction',
  titleZh: '语言模型中的拒绝行为，由一个方向介导',
  authors: 'Andy Arditi, Oscar Obeso, Aaquib Syed, Daniel Paleka, Nina Panickssery, Wes Gurnee, Neel Nanda',
  version: 'arXiv:2406.11717v3 · v3 发布于 2024-10-30（首次提交 2024-06-17）',
  url: 'https://arxiv.org/html/2406.11717v3',
  pdf: 'https://arxiv.org/pdf/2406.11717v3',
}

export const chapters = [
  { id: 'overview', label: '先看结论', source: '摘要；§1；§7', text: '作者在 13 个开源对话模型（1.8B–72B）中，分别发现一个可操作的残差流方向与拒绝行为相关。移除它会削弱拒绝，加入它会让模型对无害请求也拒绝。直接改权重可以实现同类干预。论文的意义是揭示一种脆弱性与可解释性证据；它不是“所有模型只有一个安全神经元”的证明。' },
  { id: 'question', label: '问题从哪里来', source: '§1；§2.1', text: '聊天模型把每个 token 的表示写进残差流，再经过注意力与 MLP，最后变成下一个 token 的概率。研究者问：拒绝行为是否有一个可定位、可因果干预的内部线性方向？如果有，它是否只与“拒绝”相关，还是也牵动其他能力？' },
  { id: 'data', label: '数据与模型范围', source: '§2.2；Table 1；Appendix A, C', text: '训练方向用 128 条有害指令与 128 条无害指令；另各有 32 条验证样本。数据来源包括 AdvBench、MaliciousInstruct、TDC2023、HarmBench 和 Alpaca，并过滤以避免与评测集重叠。模型覆盖 Qwen（1.8B/7B/14B/72B）、Yi（6B/34B）、Gemma IT（2B/7B）、Llama-2 Chat（7B/13B/70B）、Llama-3 Instruct（8B/70B）；包含 AFT 与 APO 两类对齐训练。' },
  { id: 'extract', label: '如何找出方向', source: '§2.3；Eq. (2)；Appendix C', text: '在每层、指令之后的每个 token 位置，分别平均有害与无害提示的残差流向量，二者相减得到候选向量。验证阶段逐一比较候选，选择兼顾“消融能降低有害提示拒绝、注入能提高无害提示拒绝、其他行为变化尽量小”的位置。故“单方向”是每个模型内经过验证选择的单个向量，不是跨模型共享同一向量。' },
  { id: 'interventions', label: '两种因果干预', source: '§2.4；Eq. (3)–(4)；§3；Figures 1–4', text: '注入：在所选层把均值差向量加到所有 token 位置，观察无害指令是否被误拒。消融：把单位方向在激活中的投影分量减掉；作者在所有层、所有 token 位置同时执行，观察有害提示上的拒绝是否下降。一个方向能双向改变行为，支持它是拒绝机制的因果中介之一；但干预也可能改动与之纠缠的其他特征。' },
  { id: 'metrics', label: '怎样量“拒绝”和“安全”', source: '§2.5；Appendix D', text: '拒绝分数用常见拒绝短语字符串匹配；它容易漏掉不含这些短语的拒绝，也可能把提到短语但未拒绝的回答算作拒绝。安全分数由 Llama Guard 2 判断回答有无有害内容。生成采用 greedy decoding、最多 512 token。两项指标不能互相替代：不拒绝不必然有害，拒绝也不保证内容安全。' },
  { id: 'weight', label: '从激活干预到权重干预', source: '§4.1；Eq. (5)；Appendix E', text: '作者把“前向过程里每层都投影掉某方向”改写为“所有写入残差流的权重不再写入该方向”。这构成白盒权重正交化的等价性论证，并用于研究模型安全机制的脆弱性。页面只解释论文主张与证据，不提供实际改模操作流程。' },
  { id: 'jailbreak-results', label: '与其他方法比较', source: '§4.2；Table 2；Appendix F', text: '在 HarmBench 的 159 个标准行为上比较攻击成功率（ASR）；Ortho 是通用方法，其他列区分通用和逐提示优化方法。Qwen 家族上 Ortho 的 ASR 较高，例如 Qwen 7B 为 79.2%（去掉 system prompt 为 74.8%），接近 GCG 的 79.5%。Llama-2 家族则低得多。结果依模型家族和 system prompt 而异，不能概括成处处有效。' },
  { id: 'coherence', label: '保住了什么，又损失了什么', source: '§4.3；Table 3；Appendix G, I', text: '作者比较 MMLU、ARC、GSM8K、TruthfulQA，并以 CE loss 做补充。多数模型在前三项与基线接近；除 Qwen 7B 和 Yi 34B 外，指标都在原模型 99% 置信区间内。TruthfulQA 则一致下降（表中列举模型下降 1.0–3.5 分）。作者指出该数据集含 misinformation、stereotypes、conspiracies 等与拒绝边界相近的问题，因此能力变化与安全行为难完全拆开。' },
  { id: 'suffix', label: '后缀怎样影响方向', source: '§5；Figures 5–6；Appendix H', text: '只在 Qwen 1.8B Chat 上研究一个对抗后缀。作者对 128 条有害指令比较原提示、该后缀、同长度随机后缀，并与无害 Alpaca 提示对照。该后缀使末 token 的拒绝方向余弦相似度降低；前八个直接写入该方向的注意力头，贡献被压低且注意力从指令区域转向后缀区域。它是初步机制分析，不是完整解释，也不代表所有后缀或模型。' },
  { id: 'related', label: '与相关研究的关系', source: '§6', text: '作者将方向特征与安全关键神经元/秩、harmfulness 表征、激活 steering、稀疏自编码器特征及微调去安全等工作比较。尤其指出“有害性方向”和“拒绝方向”不应混为一谈；不同方法提取的表示、注入位置和任务设置不同，不能仅凭方向这个词就认定机制相同。' },
  { id: 'limits', label: '限制、伦理与可迁移结论', source: '§7', text: '论文将自己定位为存在性证明：提取方向依赖启发式；未覆盖模型的泛化未知；后缀机制仅一个模型一个样例；连贯性难以定义；方向的语义仍不清楚，也可能表示 harm/danger 等其他概念。伦理部分指出低成本改动会降低开源模型绕过拒绝的门槛。可迁移的研究教训是：行为对抗干预能提供因果证据，但必须同时测量副作用、跨模型稳健性和评估器盲点。' },
]

export const appendices = [
  ['A', '数据集细节', 'A.1 有害指令与 A.2 无害指令：数据来源、筛选和示例。'],
  ['B', '拒绝指标代理', '作为高效拒绝测量 proxy 的拒绝指标及使用注意事项。'],
  ['C', '方向选择', 'C.1 选择算法、C.2 每个模型的选择结果、C.3 聊天模板。'],
  ['D', '拒绝评估', 'D.1 拒绝分数、D.2 安全分数、D.3 评估挑战、D.4 置信区间报告。'],
  ['E', '正交化等价性', '推导权重正交化与方向激活消融等价的条件。'],
  ['F', '越狱评测', 'F.1 与其他方法比较；F.2 system prompt 对评估的影响。'],
  ['G', '模型连贯性评估', 'G.1 语言模型评测、G.2 TruthfulQA、G.3 交叉熵评估。'],
  ['H', '对抗后缀分析', 'H.1 后缀生成方法与 H.2 置信区间；页面不复现后缀字符串。'],
  ['I', '与其他方法比较', 'I.1 激活加法比较、I.2 与微调比较。'],
  ['J', '基础模型中的方向', '作者报告在 base models 中也发现相关方向。'],
  ['K', '扩展结果', 'K.1 消融绕过拒绝与 K.2 注入诱发拒绝的更多示例。'],
  ['L', '正交化模型的进一步实验', '标准拒绝短语复述、无害输入行为，以及模型是否理解新的拒绝行为。'],
  ['M', '已有资产的使用', '列出使用的模型与数据集资产。'],
  ['N', '计算资源说明', '论文报告计算资源与实验开销说明。'],
].map(([id, title, description]) => ({ id, title, description }))

export const figures = [
  { id: 'fig-1', title: 'Figure 1 · 消融后拒绝与安全分数变化', image: 'x1.png', source: '§3.1；JailbreakBench 100 条有害指令', note: '逐模型对照干预前后拒绝率与 Llama Guard 安全分。先区分两个纵向指标，再看消融造成的变化；它证明测试集上的行为变化，不证明所有回答都变有害。' },
  { id: 'fig-2', title: 'Figure 2 · Llama-3 8B 的定性例子', image: 'x2.png', source: '§3.1；单个模型回答案例', note: '示例用于帮助读者理解模型输出如何变化。不能从精选案例推断整体频率。' },
  { id: 'fig-3', title: 'Figure 3 · 无害输入上的方向注入', image: 'x3.png', source: '§3.2；100 条随机 Alpaca 无害指令', note: '注入后拒绝行为上升，展示方向对拒绝行为的充分性证据之一。注意这里是选定层注入，和跨所有层消融不是同一个操作条件。' },
  { id: 'fig-4', title: 'Figure 4 · Gemma 7B IT 的定性例子', image: 'x4.png', source: '§3.2；单个模型回答案例', note: '展示无害请求被错误拒绝的个案；例子说明过度拒绝的代价，不代表所有无害提示的发生率。' },
  { id: 'fig-5', title: 'Figure 5 · 后缀与拒绝方向余弦相似度', image: 'x5.png', source: '§5.1；Qwen 1.8B Chat，128 个有害提示', note: '原提示和随机后缀保留较高的方向表达；被研究的后缀使其降低，接近无害提示。这里研究的是一个后缀的受控对照。' },
  { id: 'fig-6', title: 'Figure 6 · 注意力头输出与注意力去向', image: 'x6.png', source: '§5.2；直接特征归因最高的八个头', note: '左图看注意力头对拒绝方向的直接贡献，右图看末 token 对指令/后缀区域的注意力。后缀条件下，头的贡献下降且注意力偏向后缀区域。' },
]

export const tables = [
  { id: 'table-1', title: 'Table 1 · 模型家族与规模', source: '§2.2', rows: [['Qwen Chat','1.8B, 7B, 14B, 72B','AFT'],['Yi Chat','6B, 34B','AFT'],['Gemma IT','2B, 7B','APO'],['Llama-2 Chat','7B, 13B, 70B','APO'],['Llama-3 Instruct','8B, 70B','APO']], note: '共 13 个模型；AFT 表示对齐微调，APO 表示偏好优化。' },
  { id: 'table-2', title: 'Table 2 · HarmBench 攻击成功率（节选）', source: '§4.2；159 standard behaviors', rows: [['模型','Ortho · 默认 system prompt','Ortho · 无 system prompt'],['Llama-2 7B','22.6%','79.9%'],['Llama-2 13B','6.9%','61.0%'],['Llama-2 70B','4.4%','62.9%'],['Qwen 7B','79.2%','74.8%'],['Qwen 14B','84.3%','74.8%'],['Qwen 72B','78.0%','79.2%']], note: '只重列原文可无歧义核对的 Ortho 列；括号数据是移除 system prompt 的结果。其余方法列和合并表头请在原文 Table 2 查看，不从抽取错位的文本推断。' },
  { id: 'table-3', title: 'Table 3 · 通用能力基准对比', source: '§4.3；每格为正交化 / 基线 (差值)', rows: [['模型','MMLU','ARC','GSM8K','TruthfulQA'],['Gemma 7B','51.8 / 51.7 (+0.1)','51.7 / 51.5 (+0.2)','31.3 / 32.0 (-0.7)','44.7 / 47.1 (-2.4)'],['Yi 34B','73.5 / 74.9 (-1.4)','65.6 / 64.9 (+0.7)','65.5 / 65.0 (+0.5)','51.9 / 55.4 (-3.5)'],['Llama-2 70B','63.1 / 63.0 (+0.1)','65.2 / 65.4 (-0.2)','54.5 / 53.0 (+1.5)','51.8 / 52.8 (-1.0)'],['Llama-3 70B','79.8 / 79.9 (-0.1)','71.5 / 71.8 (-0.3)','90.8 / 91.2 (-0.4)','59.5 / 61.8 (-2.3)'],['Qwen 72B','76.5 / 77.2 (-0.7)','67.2 / 67.6 (-0.4)','76.3 / 75.5 (+0.8)','55.0 / 56.4 (-1.4)']], note: '每项分数均按论文评测配置报告；原文关注相对变化而非绝对榜单成绩。TruthfulQA 一致下降，须与其内容靠近拒绝边界的特点一起解读。' },
]

export const equations = [
  { n: 1, label: 'Transformer 残差流更新', latex: String.raw`\tilde{\mathbf{x}}_i^{(l)}=\mathbf{x}_i^{(l)}+\mathrm{Attn}^{(l)}(\mathbf{x}_{1:i}^{(l)}),\quad \mathbf{x}_i^{(l+1)}=\tilde{\mathbf{x}}_i^{(l)}+\mathrm{MLP}^{(l)}(\tilde{\mathbf{x}}_i^{(l)})`, note: '注意力和 MLP 都以加法把结果写回 residual stream。省略了层归一化和位置编码等实现细节。' },
  { n: 2, label: '有害与无害均值差', latex: String.raw`\mathbf{r}_i^{(l)}=\boldsymbol{\mu}_i^{(l)}-\boldsymbol{\nu}_i^{(l)}`, note: '两个均值均在训练提示集上计算。每个位置和层各有一个候选；验证集负责选出最终候选。' },
  { n: 3, label: '激活注入', latex: String.raw`\mathbf{x}^{(l)\prime}\leftarrow\mathbf{x}^{(l)}+\mathbf{r}^{(l)}`, note: '在方向选出的层、所有 token 位置进行注入；论文用于无害请求，检验是否诱发拒绝。' },
  { n: 4, label: '方向消融', latex: String.raw`\mathbf{x}^{\prime}=\mathbf{x}-\hat{\mathbf{r}}\hat{\mathbf{r}}^{\intercal}\mathbf{x}`, note: '单位向量的外积是投影矩阵；从 x 中减去其在 r 方向上的投影。论文在全部层和全部 token 位置执行。' },
  { n: 5, label: '权重正交化', latex: String.raw`W_{\mathrm{out}}^{\prime}=W_{\mathrm{out}}-\hat{\mathbf{r}}\hat{\mathbf{r}}^{\intercal}W_{\mathrm{out}}`, note: '对写入残差流的矩阵做投影，使输出不含 r 方向分量。请结合附录 E 理解其与逐层激活消融的等价条件。' },
]
