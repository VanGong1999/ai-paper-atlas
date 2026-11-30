import type { AppendixPackage, AppendixPaperPatch, AppendixUnit } from './types'
import type { ComparisonChart } from '../integration/comparisons'

function auditedUnits(sourceId: string, units: Omit<AppendixUnit, 'evidence'>[]): AppendixUnit[] {
  return units.map(unit => ({ ...unit, evidence: [{ sourceId, page: unit.page, locator: unit.locator }] }))
}

const qwen2_audio: AppendixPaperPatch = {
  sourceId: "qwen2-audio",
  chapterIds: ["audio", "evaluation", "multimodal-recipes"],
  details: [
    {
      id: "appendix-qwen2-audio-preference-triplet",
      topic: "音频输入在偏好对中保持一致",
      content: "DPO 的输入 x 含原音频，两个候选都是人工标记优劣的回答。优化目标相对参考模型比较这些回答的条件概率；文中以待优化策略的初始权重建立参考模型。",
      whyItMatters: "保持输入和参照模型可比，偏好差异才对应回答；只保存转写会丢失情绪和背景声。",
      scope: "§2 DPO 公式 (2)，在联合 SFT 之后",
      kind: "reported",
      newContribution: "原有条目只登记 DPO 顺序，这里补足三元组、音频条件与参照策略。",
      priorCoverage: ["交互模式与后训练"],
      evidence: [{"sourceId": "qwen2-audio", "page": 4, "locator": "§2 · 音频条件下的偏好对与参照策略"}],
    },
    {
      id: "appendix-qwen2-audio-asr-exposure",
      topic: "同张 ASR 表的零样本条件因数据集而异",
      content: "Fleurs 中文上 Whisper-large-v3 与 Qwen2-Audio 均按零样本评测，WER 为 7.7% 和 7.5%。Common Voice 15 上只有 Whisper 按零样本评测。",
      whyItMatters: "沿用一张表内的模型列，也要逐数据集记录训练暴露条件。",
      scope: "表 2 及 §3.2；转写错误率越低越好",
      kind: "reported",
      newContribution: "补入跨模型可比的测试集和不能直接对照的数据集。",
      priorCoverage: ["音频条件文字目标"],
      evidence: [{"sourceId": "qwen2-audio", "page": 6, "locator": "表 2 · 多任务和 AIR-Bench 结果"}],
    },
    {
      id: "appendix-qwen2-audio-air-coverage",
      topic: "对话裁判分还依赖实际返回的样本",
      content: "AIR-Bench 聊天按语音、声音、音乐、混合音频分组由 GPT-4 评分。Gemini-1.5 因部分请求未返回结果，实际评分样本减少约五分之一。",
      whyItMatters: "有效样本的难度分布可能改变均分，复核对话系统时须报告返回率。",
      scope: "AIR-Bench chat，区别于转写 WER 和分类准确率",
      kind: "reported",
      newContribution: "补入人工智能裁判、四个子集和缺失应答的分母。",
      priorCoverage: ["交互模式与后训练"],
      evidence: [{"sourceId": "qwen2-audio", "page": 5, "locator": "表 1 · 任务、划分与指标"}, {"sourceId": "qwen2-audio", "page": 6, "locator": "表 2 · 多任务和 AIR-Bench 结果"}],
    },
    {
      id: "appendix-qwen2-audio-sound-tasks",
      topic: "两类声音分类在同次模型更新中方向不同",
      content: "Qwen-Audio 至 Qwen2-Audio，MELD 情绪分类准确率由 0.557 到 0.553，VocalSound 发声分类由 0.9289 到 0.9392。",
      whyItMatters: "共享音频输入的两项任务依赖不同线索，报告各自变化才能发现退步。",
      scope: "原表准确率取值 0–1；模型代际比较，预训练数据和后训练同时可变",
      kind: "reported",
      newContribution: "补入分类子任务反向变化，不能归因于某档训练时长。",
      priorCoverage: ["audit-dsq-q2-audio-chart-hours"],
      evidence: [{"sourceId": "qwen2-audio", "page": 6, "locator": "表 2 · 多任务和 AIR-Bench 结果"}],
    },
  ],
  takeaways: [
    {
      idea: "为每个语音数据集标明是否零样本及返回率",
      whenToUse: "比较 API 与本地语音模型时。",
      howToApply: "按模型保存原题数、成功返回数、训练暴露条件和指标方向，另在两方均返回的题上评分。",
      howToCheck: "核对 Fleurs / Common Voice 的零样本列，并检查共同子集与完整集差值。",
      limit: "表 2 没有逐条未返回样本，无法重建共同集。",
      evidence: [{"sourceId": "qwen2-audio", "page": 5, "locator": "表 1 · 任务、划分与指标"}, {"sourceId": "qwen2-audio", "page": 6, "locator": "表 2 · 多任务和 AIR-Bench 结果"}],
    },
  ],
  units: auditedUnits("qwen2-audio", [
    {
      id: "appendix-qwen2-audio-f1", kind: "figure", page: 2, status: "excluded",
      locator: "图 1 · 结果雷达图",
      reason: "同一批结果的概览，可复核数值见表 2。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f2", kind: "figure", page: 3, status: "already-covered",
      locator: "图 2 · 三阶段训练",
      reason: "已记录音频条件文字预测、SFT 和 DPO 的顺序。",
      detailIds: [], priorCoverage: ["交互模式与后训练"],
    },
    {
      id: "appendix-qwen2-audio-f3", kind: "figure", page: 4, status: "already-covered",
      locator: "图 3 · 预训练时长",
      reason: "精确小时数已有抽取。",
      detailIds: [], priorCoverage: ["audit-dsq-q2-audio-chart-hours"],
    },
    {
      id: "appendix-qwen2-audio-t1", kind: "table", page: 5, status: "added",
      locator: "表 1 · 任务、划分与指标",
      reason: "对话裁判分还依赖实际返回的样本",
      detailIds: ["appendix-qwen2-audio-air-coverage"], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-t2", kind: "table", page: 6, status: "added",
      locator: "表 2 · 多任务和 AIR-Bench 结果",
      reason: "同张 ASR 表的零样本条件因数据集而异；对话裁判分还依赖实际返回的样本；两类声音分类在同次模型更新中方向不同",
      detailIds: ["appendix-qwen2-audio-asr-exposure", "appendix-qwen2-audio-air-coverage", "appendix-qwen2-audio-sound-tasks"], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f4", kind: "figure", page: 7, status: "excluded",
      locator: "图 4 · 语音对话一",
      reason: "该图展示一次交互，未给出重复样本或定量对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f5", kind: "figure", page: 8, status: "excluded",
      locator: "图 5 · 语音对话二",
      reason: "该图展示一次交互，未给出重复样本或定量对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f6", kind: "figure", page: 9, status: "excluded",
      locator: "图 6 · 语音与环境声",
      reason: "该图展示一次交互，未给出重复样本或定量对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f7", kind: "figure", page: 10, status: "excluded",
      locator: "图 7 · 语音分析",
      reason: "该图展示一次交互，未给出重复样本或定量对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f8", kind: "figure", page: 11, status: "excluded",
      locator: "图 8 · 声音分析",
      reason: "该图展示一次交互，未给出重复样本或定量对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f9", kind: "figure", page: 12, status: "excluded",
      locator: "图 9 · 音乐分析",
      reason: "该图展示一次交互，未给出重复样本或定量对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-f10", kind: "figure", page: 13, status: "excluded",
      locator: "图 10 · 混合音频分析",
      reason: "该图展示一次交互，未给出重复样本或定量对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-audio-s2", kind: "section", page: 4, status: "added",
      locator: "§2 · 音频条件下的偏好对与参照策略",
      reason: "音频输入在偏好对中保持一致",
      detailIds: ["appendix-qwen2-audio-preference-triplet"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["报告未给出三类时长对应的文本目标数、各任务采样率，以及 AIR-Bench 所有系统都成功响应的共同子集得分。"],
  coverageNote: "逐项核对第 3–6 页的训练和评估、图 1–10、表 1–2。第 7–13 页为交互案例，第 14–16 页为致谢与参考文献。",
}

const qwen1: AppendixPaperPatch = {
  sourceId: "qwen1",
  chapterIds: ["data", "objectives", "optimization", "evaluation"],
  details: [
    {
      id: "appendix-qwen1-code-cpt",
      topic: "代码继续预训练的 90B token 和分尺寸学习率",
      content: "从 7B、14B 通用基座接续约 900 亿代码 token，最长 8,192。14B、7B 学习率分别为 6×10⁻⁵、3×10⁻⁵，预热占更新次数的 3%，随后不衰减。",
      whyItMatters: "同代专用分支有自己的窗口和调度，按检查点分账才能估算增训代价。",
      scope: "§4.1 CODE-QWEN 的 CPT；后续 CODE-QWEN-CHAT SFT 单列",
      kind: "reported",
      newContribution: "区分代码专用分支与初代通用基座的训练参数。",
      priorCoverage: ["qwen-early-optimization"],
      evidence: [{"sourceId": "qwen1", "page": 17, "locator": "§4.1 · 代码继续预训练"}],
    },
    {
      id: "appendix-qwen1-chat-delimiters",
      topic: "ChatML 角色边界来自对齐阶段的专用符号",
      content: "对话将 system、user、assistant 消息放在专用起止 token 之间。附录说明这两个符号没有出现在基座预训练语料，用来避免普通角色字样与正文歧义。",
      whyItMatters: "重放指令数据时，若序列化器将边界符拆成普通字符，会改变模型看到的任务。",
      scope: "只描述 QWEN-CHAT 的 SFT / RLHF 格式",
      kind: "reported",
      newContribution: "由词表项数补到专用消息边界的使用阶段和设计理由。",
      priorCoverage: ["qwen-tokenizer-spending"],
      evidence: [{"sourceId": "qwen1", "page": 36, "locator": "附录 A.1.1 · 对话数据格式"}],
    },
    {
      id: "appendix-qwen1-fewshot",
      topic: "附录考试表的示例数与基线来源",
      content: "MMLU、C-Eval 和 CMMLU 用 5-shot；AGIEval、Gaokao-Bench 与 ARC 用零样本。基线分采用原报告与榜单中的较高结果。",
      whyItMatters: "同一套评估汇总有不同示例数，也可能汇入其他实验室的结果。",
      scope: "表 13–15 与附录 A.2.1，基础模型",
      kind: "reported",
      newContribution: "补入复跑所需的提示条件与非统一重跑的基线选择规则。",
      priorCoverage: ["污染审计有边界"],
      evidence: [{"sourceId": "qwen1", "page": 36, "locator": "附录 A.2.1 · 自动评估的 shot 数与基线来源"}, {"sourceId": "qwen1", "page": 37, "locator": "表 13 · MMLU 分科"}, {"sourceId": "qwen1", "page": 37, "locator": "表 14 · C-Eval 分科"}, {"sourceId": "qwen1", "page": 38, "locator": "表 15 · 其他考试集"}],
    },
    {
      id: "appendix-qwen1-tool-oracle",
      topic: "执行成功和满足可视化请求分别打分",
      content: "解释器先报告代码能否执行，再判最终输出。数学题核对执行输出和回答里是否均有标准数值；可视化题用 Qwen-VL 检查生成图。附录案例里的文件名无法透露真实列名。",
      whyItMatters: "运行成功只检验一段程序能结束，用户要的数值或图形仍要单独验证。",
      scope: "内部工具基准；附录 A.3 仅作失败过程示例",
      kind: "reported",
      newContribution: "补入报告内两种验收方式以及一次可解释的错例。",
      priorCoverage: [],
      evidence: [{"sourceId": "qwen1", "page": 14, "locator": "表 7 · 工具代码可执行性"}, {"sourceId": "qwen1", "page": 14, "locator": "表 8 · 工具最终回答正确性"}, {"sourceId": "qwen1", "page": 58, "locator": "附录 A.3 · 解释器分析"}, {"sourceId": "qwen1", "page": 59, "locator": "图 5 · 工具读取 CSV 的案例"}],
    },
    {
      id: "appendix-qwen1-length-switches",
      topic: "同一 7B 基座逐项叠加外推开关",
      content: "arXiv 文本上，7B 在 16,384 长度的 PPL 由原始 2,645.09 到动态 NTK 的 5.71，再加 LogN 为 4.62，再加窗口注意力为 4.32；四档在训练长度 2,048 的 PPL 都是 3.78。",
      whyItMatters: "逐项添加给出中间基线，能观察在前项已经启用时下一项带来的变化。",
      scope: "QWEN-7B 的 inference-only 消融，PPL 越低越好；训练上下文 2,048",
      kind: "reported",
      newContribution: "原有 14B 只有组合前后结果；补入 7B 的两个中间配置以判断增量。",
      priorCoverage: ["audit-dsq-q1-context-inference-control"],
      evidence: [{"sourceId": "qwen1", "page": 9, "locator": "表 3 · 推理外推组合"}],
    },
  ],
  takeaways: [
    {
      idea: "复现专用分支时从对应的基座继续记账",
      whenToUse: "规划已有通用模型的代码增训时。",
      howToApply: "把起始权重、继续训练 token、训练窗、预热比例与后续 SFT 分行，给两个尺寸分别建调度。",
      howToCheck: "由参数组日志对照 7B 与 14B 峰值和预热后的学习率轨迹。",
      limit: "两档设置属于原作者的代码分支，迁移到其他数据与规模需另测。",
      evidence: [{"sourceId": "qwen1", "page": 17, "locator": "§4.1 · 代码继续预训练"}],
    },
    {
      idea: "验收要覆盖程序输出的语义",
      whenToUse: "生成图表或执行多步工具操作时。",
      howToApply: "先取回表头并执行，再按请求检查目标列、单位和图形内容。",
      howToCheck: "分报调用成功率、代码执行率和最终答案正确率，人工复核自动图像裁判。",
      limit: "内部任务与自动裁判不能代表所有实际用户请求。",
      evidence: [{"sourceId": "qwen1", "page": 14, "locator": "表 7 · 工具代码可执行性"}, {"sourceId": "qwen1", "page": 14, "locator": "表 8 · 工具最终回答正确性"}, {"sourceId": "qwen1", "page": 58, "locator": "附录 A.3 · 解释器分析"}],
    },
  ],
  units: auditedUnits("qwen1", [
    {
      id: "appendix-qwen1-f1", kind: "figure", page: 3, status: "excluded",
      locator: "图 1 · 模型谱系",
      reason: "该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-f2", kind: "figure", page: 5, status: "excluded",
      locator: "图 2 · 发布基座综合表现",
      reason: "该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-f3", kind: "figure", page: 6, status: "already-covered",
      locator: "图 3 · 多语言压缩率",
      reason: "分词成本已有课程条目，图未控制语料外推。",
      detailIds: [], priorCoverage: ["qwen-tokenizer-spending"],
    },
    {
      id: "appendix-qwen1-t1", kind: "table", page: 7, status: "already-covered",
      locator: "表 1 · 主训练结构和更新参数",
      reason: "初代批量和优化器已有课程锚点。",
      detailIds: [], priorCoverage: ["qwen-early-optimization"],
    },
    {
      id: "appendix-qwen1-t2", kind: "table", page: 8, status: "excluded",
      locator: "表 2 · 基座综合成绩",
      reason: "OpenCompass/发布结果混合取强基线。提示条件已在附录 A.2.1 登记，完整排名留在原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t3", kind: "table", page: 9, status: "added",
      locator: "表 3 · 推理外推组合",
      reason: "同一 7B 基座逐项叠加外推开关",
      detailIds: ["appendix-qwen1-length-switches"], priorCoverage: ["audit-dsq-q1-context-inference-control"],
    },
    {
      id: "appendix-qwen1-t4", kind: "table", page: 11, status: "excluded",
      locator: "表 4 · 偏好预训练与奖励模型",
      reason: "偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t5", kind: "table", page: 12, status: "excluded",
      locator: "表 5 · 对齐后问答",
      reason: "偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-f4", kind: "figure", page: 13, status: "excluded",
      locator: "图 4 · 对话偏好人工比较",
      reason: "偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t6", kind: "table", page: 13, status: "excluded",
      locator: "表 6 · 中文工具调用",
      reason: "此表考查工具选择/格式；课程此次选有明确判分器的解释器表 7、8 及附录 A.3。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t7", kind: "table", page: 14, status: "added",
      locator: "表 7 · 工具代码可执行性",
      reason: "执行成功和满足可视化请求分别打分",
      detailIds: ["appendix-qwen1-tool-oracle"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t8", kind: "table", page: 14, status: "added",
      locator: "表 8 · 工具最终回答正确性",
      reason: "执行成功和满足可视化请求分别打分",
      detailIds: ["appendix-qwen1-tool-oracle"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t9", kind: "table", page: 15, status: "excluded",
      locator: "表 9 · Hugging Face Agent",
      reason: "此表考查工具选择/格式；课程此次选有明确判分器的解释器表 7、8 及附录 A.3。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t10", kind: "table", page: 18, status: "excluded",
      locator: "表 10 · 代码 pass@1",
      reason: "代码发布版或外部模型的 pass@1。训练条件由 §4.1 单列，表内未给同权重、同查询下的配方开关。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t11", kind: "table", page: 19, status: "excluded",
      locator: "表 11 · 多语代码生成",
      reason: "代码发布版或外部模型的 pass@1。训练条件由 §4.1 单列，表内未给同权重、同查询下的配方开关。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t12", kind: "table", page: 19, status: "excluded",
      locator: "表 12 · 数学专用模型",
      reason: "数学专用聊天模型的终点评分，混有提示及工具差别；第 5 节直接做数学 SFT，没有可分出的数学 CPT。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t13", kind: "table", page: 37, status: "added",
      locator: "表 13 · MMLU 分科",
      reason: "附录考试表的示例数与基线来源",
      detailIds: ["appendix-qwen1-fewshot"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t14", kind: "table", page: 37, status: "added",
      locator: "表 14 · C-Eval 分科",
      reason: "附录考试表的示例数与基线来源",
      detailIds: ["appendix-qwen1-fewshot"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t15", kind: "table", page: 38, status: "added",
      locator: "表 15 · 其他考试集",
      reason: "附录考试表的示例数与基线来源",
      detailIds: ["appendix-qwen1-fewshot"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t16", kind: "table", page: 39, status: "excluded",
      locator: "表 16 · 知识与理解任务",
      reason: "OpenCompass 的知识/自然推理细目。A.2.1 已说明不同任务的 shot 和基线选取；题级得分留原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-t17", kind: "table", page: 39, status: "excluded",
      locator: "表 17 · 自然语言推理",
      reason: "OpenCompass 的知识/自然推理细目。A.2.1 已说明不同任务的 shot 和基线选取；题级得分留原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-f5", kind: "figure", page: 59, status: "added",
      locator: "图 5 · 工具读取 CSV 的案例",
      reason: "执行成功和满足可视化请求分别打分",
      detailIds: ["appendix-qwen1-tool-oracle"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-s4-1", kind: "section", page: 17, status: "added",
      locator: "§4.1 · 代码继续预训练",
      reason: "代码继续预训练的 90B token 和分尺寸学习率",
      detailIds: ["appendix-qwen1-code-cpt"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-a1-1", kind: "appendix-section", page: 36, status: "added",
      locator: "附录 A.1.1 · 对话数据格式",
      reason: "ChatML 角色边界来自对齐阶段的专用符号",
      detailIds: ["appendix-qwen1-chat-delimiters"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-a2-1", kind: "appendix-section", page: 36, status: "added",
      locator: "附录 A.2.1 · 自动评估的 shot 数与基线来源",
      reason: "附录考试表的示例数与基线来源",
      detailIds: ["appendix-qwen1-fewshot"], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-a2-2", kind: "appendix-section", page: 40, status: "excluded",
      locator: "附录 A.2.2 · 人工评估及逐例 Elo",
      reason: "第 40–58 页给中文题及英译、各系统回答和评级，未构成训练对照。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen1-a3", kind: "appendix-section", page: 58, status: "added",
      locator: "附录 A.3 · 解释器分析",
      reason: "执行成功和满足可视化请求分别打分",
      detailIds: ["appendix-qwen1-tool-oracle"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["未分别披露代码继续预训练的语言配比、各模型实际更新次数及其独立通用能力保留对照。"],
  coverageNote: "核对第 4–20 页的基座、专用模型与工具实验，附录 A.1–A.3（第 36–59 页）及图 1–5、表 1–17。",
}

const qwen2: AppendixPaperPatch = {
  sourceId: "qwen2",
  chapterIds: ["data", "optimization", "evaluation", "recipes"],
  details: [
    {
      id: "appendix-qwen2-clean-human",
      topic: "严格匹配后 HumanEval 的题集发生明显变化",
      content: "任意 13-gram 与训练数据重合即标记，HumanEval 有 75.0% 被标记。7B-Instruct 在原集为 79.9，余集为 87.8；72B 对应 86.0 与 87.0。",
      whyItMatters: "余集分数上升可能来自保留下来的题不同；筛掉匹配题没有重新训练模型。",
      scope: "表 15 的测试集筛选，不同于训练集的双门槛 LCS 删除",
      kind: "reported",
      newContribution: "补入最显著的样本缩减及两尺寸的原集、余集行。",
      priorCoverage: ["audit-dsq-q2-lcs-decontamination", "integrated-qwen-lcs-filter"],
      evidence: [{"sourceId": "qwen2", "page": 19, "locator": "表 15 · 严格重叠测试子集"}],
    },
    {
      id: "appendix-qwen2-q2-window",
      topic: "7B 长窗检索与问答对外推配置的反应不同",
      content: "同一 Qwen2-7B-Instruct 开启 YaRN＋DCA 后，128K NeedleBench 从 38.77 到 66.32，128K LV-Eval 从 11.01 到 36.64；32K 内表注明行为不变。",
      whyItMatters: "同一配置和长度下，换任务会改变收益，不能把某一分数当作模型在该窗口的统一准确率。",
      scope: "Qwen2 7B 指令模型，推理时同时改变两项机制",
      kind: "reported",
      newContribution: "补入 Qwen2 本代 7B 的配对任务行，区别于已有 2.5 代 72B。",
      priorCoverage: ["audit-dsq-q2-wide-rope"],
      evidence: [{"sourceId": "qwen2", "page": 17, "locator": "表 12 · 长度分层与推理外推"}],
    },
    {
      id: "appendix-qwen2-instruction-in-base",
      topic: "基础预训练也混入多任务指令",
      content: "作者把高质量多任务指令样本混入 Qwen2 预训练，以促进上下文学习与按指令回答；另用小模型实验选择数据来源和领域混合。",
      whyItMatters: "看到指令样式需要再查起始权重和更新目标，才能判断样本属于哪个阶段。",
      scope: "§3.1；实际混入比例和各任务验证轨迹未给出",
      kind: "reported",
      newContribution: "指出基础模型使用指令数据的阶段，补足仅按数据外观判断的歧义。",
      priorCoverage: ["自举清洗与合成"],
      evidence: [{"sourceId": "qwen2", "page": 6, "locator": "§3.1 · 预训练数据来源与多任务指令"}],
    },
    {
      id: "appendix-qwen2-sft-boundary",
      topic: "指令微调有一套单独的更新配置",
      content: "超过 50 万条指令训练两轮，训练长 32,768；学习率从 7×10⁻⁶ 降至 7×10⁻⁷，权重衰减 0.1，梯度裁剪上限 1.0。",
      whyItMatters: "同样出现 32K 窗口时，起点和监督范围决定这些超参数适用的作业。",
      scope: "§4.2 SFT，不填入基座预训练优化器与批量空格",
      kind: "reported",
      newContribution: "核对模型发布报告中容易错填进基础配方的微调超参数。",
      priorCoverage: ["长期程适配"],
      evidence: [{"sourceId": "qwen2", "page": 8, "locator": "§4.2 · 监督微调的步长与长度"}],
    },
  ],
  takeaways: [
    {
      idea: "检查去污染是否改变题集难度",
      whenToUse: "严格 n-gram 筛查删掉大量代码题时。",
      howToApply: "固定模型，将原集、命中集、余集分别记数和打分，再人工检查模板与解题内容的重合。",
      howToCheck: "同时报告覆盖率、余集分数和难度构成，检查 7B 与 72B 差异。",
      limit: "表中没有逐题命中列表，无法效仿一次筛查证明训练集无泄漏。",
      evidence: [{"sourceId": "qwen2", "page": 19, "locator": "表 15 · 严格重叠测试子集"}],
    },
  ],
  units: auditedUnits("qwen2", [
    {
      id: "appendix-qwen2-t1", kind: "table", page: 5, status: "already-covered",
      locator: "表 1 · 稠密与稀疏配置",
      reason: "已有稠密转专家结构与随机重置比例。",
      detailIds: [], priorCoverage: ["qwen-upcycling-experts"],
    },
    {
      id: "appendix-qwen2-t2", kind: "table", page: 9, status: "excluded",
      locator: "表 2 · 70B 级基座",
      reason: "报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t3", kind: "table", page: 10, status: "excluded",
      locator: "表 3 · 中型基座",
      reason: "报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t4", kind: "table", page: 11, status: "excluded",
      locator: "表 4 · 7B 级基座",
      reason: "报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t5", kind: "table", page: 12, status: "excluded",
      locator: "表 5 · 小型基座",
      reason: "报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t6", kind: "table", page: 13, status: "excluded",
      locator: "表 6 · 70B 级指令模型",
      reason: "按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t7", kind: "table", page: 14, status: "excluded",
      locator: "表 7 · 中型指令模型",
      reason: "按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t8", kind: "table", page: 15, status: "excluded",
      locator: "表 8 · 7B 级指令模型",
      reason: "按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t9", kind: "table", page: 15, status: "excluded",
      locator: "表 9 · 小型指令模型",
      reason: "按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t10", kind: "table", page: 16, status: "excluded",
      locator: "表 10 · 内部中文自动评估",
      reason: "中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t11", kind: "table", page: 16, status: "excluded",
      locator: "表 11 · 内部英文自动评估",
      reason: "中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-f1", kind: "figure", page: 17, status: "excluded",
      locator: "图 1 · 单针按深度与长度测试",
      reason: "热力图测单事实检索；独立任务的精确结果见表 12。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t12", kind: "table", page: 17, status: "added",
      locator: "表 12 · 长度分层与推理外推",
      reason: "7B 长窗检索与问答对外推配置的反应不同",
      detailIds: ["appendix-qwen2-q2-window"], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t13", kind: "table", page: 18, status: "excluded",
      locator: "表 13 · 多语人工评分",
      reason: "中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t14", kind: "table", page: 19, status: "excluded",
      locator: "表 14 · 安全评估",
      reason: "安全评估仅报告各类有害回答比例，缺少同一基座开关训练措施的配对试验。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-t15", kind: "table", page: 19, status: "added",
      locator: "表 15 · 严格重叠测试子集",
      reason: "严格匹配后 HumanEval 的题集发生明显变化",
      detailIds: ["appendix-qwen2-clean-human"], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-s3-1", kind: "section", page: 6, status: "added",
      locator: "§3.1 · 预训练数据来源与多任务指令",
      reason: "基础预训练也混入多任务指令",
      detailIds: ["appendix-qwen2-instruction-in-base"], priorCoverage: [],
    },
    {
      id: "appendix-qwen2-s4-2", kind: "section", page: 8, status: "added",
      locator: "§4.2 · 监督微调的步长与长度",
      reason: "指令微调有一套单独的更新配置",
      detailIds: ["appendix-qwen2-sft-boundary"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["严格过滤会改变测试集构成；表 15 没有逐条标记、各子集的难度匹配结果或重复实验置信区间。"],
  coverageNote: "复核第 3–20 页的训练、长窗与污染分析，包括图 1 和表 1–15。第 21–26 页为文献。",
}

const qwen25: AppendixPaperPatch = {
  sourceId: "qwen25",
  chapterIds: ["systems", "evaluation", "recipes", "optimization"],
  details: [
    {
      id: "appendix-qwen25-first-token",
      topic: "稀疏注意力的算子缩减和首 token 加速不同",
      content: "作者在 Turbo 的 1M 输入上报告注意力计算量缩减 12.5 倍；相对全注意力，首 token 加速在 H20 上为 4.3 倍，在 A100 上为 3.2 倍。200K 输入对应 1.7 与 1.4 倍。",
      whyItMatters: "一次预填充还要做其他计算，核算收益要指明硬件、输入长度和计时终点。",
      scope: "2.5-Turbo-1M，图 3 的上排面板和第 16 页对稀疏推理的说明",
      kind: "reported",
      newContribution: "补上相同模型按硬件和长度分层的推理耗时结果。",
      priorCoverage: ["qwen-context-vocab"],
      evidence: [{"sourceId": "qwen25", "page": 18, "locator": "图 3 · 不同硬件下首次输出加速"}, {"sourceId": "qwen25", "locator": "§5.2.4 · sparse attention 计算量", "page": 16}],
    },
    {
      id: "appendix-qwen25-long-readout",
      topic: "检索命中与长文关键词召回采用不同判据",
      content: "Turbo 在 1M 的单密钥检索达到 100%；报告另用 LV-Eval 的关键词召回替代原评测指标，以减少假阴性。表 17 的 LongBench-Chat 又单列评分。",
      whyItMatters: "评估先确定答案格式；能找到数字、能命中关键词、能完整回答问题是不同要求。",
      scope: "1M passkey 只属于 Turbo。LV-Eval 采用本报告评分协议。",
      kind: "reported",
      newContribution: "旧条目记录 72B 外推得分，这里加入指标重定义和不同测试的验收边界。",
      priorCoverage: ["audit-dsq-q25-inference-context-control"],
      evidence: [{"sourceId": "qwen25", "page": 17, "locator": "图 2 · 1M passkey 检索"}, {"sourceId": "qwen25", "page": 17, "locator": "表 17 · LV-Eval 与长对话"}, {"sourceId": "qwen25", "locator": "§5.2.4 · keyword recall", "page": 16}],
    },
    {
      id: "appendix-qwen25-grpo-unit",
      topic: "GRPO 的批量按问答样本计",
      content: "同一查询采 8 个回答，奖励模型评分方差较高的查询优先。全局批量和每个 episode 的样本量均为 2,048，一对查询–回答算一个样本。",
      whyItMatters: "同一个数既可能表示序列对，也可能表示 token；沿用此数估算基座训练步数会混淆单位。",
      scope: "§4.3 在线 RL，奖励模型与 RL 用相同查询集",
      kind: "reported",
      newContribution: "补入后训练的明确计数单位，保留基座正式批量空缺。",
      priorCoverage: ["qwen-scale-hyperparameters"],
      evidence: [{"sourceId": "qwen25", "page": 7, "locator": "§4.3 · GRPO 的采样与更新计数"}],
    },
    {
      id: "appendix-qwen25-turbo-sft",
      topic: "Turbo 的长窗 SFT 与短指令 RL",
      content: "Turbo 先用至多 32,768 token 的短指令，第二段混合短指令和至多 262,144 token 的长指令。RL 只用短指令，作者给出的约束包括长序列成本与训练数据稀缺。",
      whyItMatters: "最大可读长度不能说明模型在同等长度接受过反馈。",
      scope: "仅后训练；Turbo 基座的渐进扩窗另计",
      kind: "reported",
      newContribution: "补足长上下文指令和奖励监督实际出现在哪些阶段。",
      priorCoverage: ["qwen-context-vocab"],
      evidence: [{"sourceId": "qwen25", "page": 7, "locator": "§4.4 · Turbo 的长窗监督与强化学习"}],
    },
    {
      id: "appendix-qwen25-tie-and-release",
      topic: "嵌入是否共享、可用上下文与输出上限要分列",
      content: "0.5B、1.5B、3B 均共享输入及输出嵌入，发布表列 32K 上下文；7B、14B、32B、72B 均不共享，列 128K。表中七档最大生成长度都是 8K。",
      whyItMatters: "模型能读取的上下文与一次回答可用的生成预算相异，权重加载还应检查输出层是否同一参数。",
      scope: "Qwen2.5 开放权重架构表，不含 Turbo；这些是发布规格，实际预训练窗口见 §3.3",
      kind: "reported",
      newContribution: "补全以模型尺寸为条件的嵌入共享和独立生成长度。",
      priorCoverage: ["qwen-tokenizer-spending", "qwen-context-vocab"],
      evidence: [{"sourceId": "qwen25", "page": 3, "locator": "表 1 · 各尺寸层数、注意力头与许可"}],
    },
  ],
  takeaways: [
    {
      idea: "单独量预填充端到端时间与注意力计算量",
      whenToUse: "准备把长窗稀疏推理移到另一代 GPU 时。",
      howToApply: "在目标硬件用同一模型、输入形状与批量跑全注意力和稀疏实现，记录 TTFT 与解码吞吐。",
      howToCheck: "按长度重画相对加速，分别核对算子计数和端到端时间。",
      limit: "图 3 的相对加速并非其他部署的预测值，也没有给每个算子的耗时分解。",
      evidence: [{"sourceId": "qwen25", "page": 18, "locator": "图 3 · 不同硬件下首次输出加速"}],
    },
  ],
  units: auditedUnits("qwen25", [
    {
      id: "appendix-qwen25-f1", kind: "figure", page: 1, status: "already-covered",
      locator: "图 1 · 历代数据规模",
      reason: "已有 7T 到 18T 的分阶段数据。",
      detailIds: [], priorCoverage: ["分阶段数据"],
    },
    {
      id: "appendix-qwen25-t1", kind: "table", page: 3, status: "added",
      locator: "表 1 · 各尺寸层数、注意力头与许可",
      reason: "嵌入是否共享、可用上下文与输出上限要分列",
      detailIds: ["appendix-qwen25-tie-and-release"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t2", kind: "table", page: 8, status: "excluded",
      locator: "表 2 · 70B 级基座",
      reason: "这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t3", kind: "table", page: 9, status: "excluded",
      locator: "表 3 · 14B–30B 级基座",
      reason: "这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t4", kind: "table", page: 9, status: "excluded",
      locator: "表 4 · 7B 级基座",
      reason: "这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t5", kind: "table", page: 10, status: "excluded",
      locator: "表 5 · 小型基座",
      reason: "这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t6", kind: "table", page: 11, status: "excluded",
      locator: "表 6 · 70B 级指令模型",
      reason: "不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t7", kind: "table", page: 11, status: "excluded",
      locator: "表 7 · 中型指令模型",
      reason: "不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t8", kind: "table", page: 12, status: "excluded",
      locator: "表 8 · 7B 指令模型",
      reason: "不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t9", kind: "table", page: 12, status: "excluded",
      locator: "表 9 · 2B–4B 指令模型",
      reason: "不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t10", kind: "table", page: 13, status: "excluded",
      locator: "表 10 · 0.5B–1.5B 指令模型",
      reason: "不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t11", kind: "table", page: 13, status: "excluded",
      locator: "表 11 · 内部英文自动评估",
      reason: "语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t12", kind: "table", page: 14, status: "excluded",
      locator: "表 12 · 内部中文自动评估",
      reason: "语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t13", kind: "table", page: 15, status: "excluded",
      locator: "表 13 · 70B 多语",
      reason: "语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t14", kind: "table", page: 15, status: "excluded",
      locator: "表 14 · 7B–14B 多语",
      reason: "语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t15", kind: "table", page: 16, status: "excluded",
      locator: "表 15 · 奖励模型多基准",
      reason: "这是奖励模型的多套外部测试；作者说明该排名不能可靠预测用相应奖励模型训练后的 RL 策略表现。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-t16", kind: "table", page: 17, status: "already-covered",
      locator: "表 16 · RULER 推理外推",
      reason: "已有 72B 在 32K/64K/128K 的同模型开关对照。",
      detailIds: [], priorCoverage: ["audit-dsq-q25-inference-context-control"],
    },
    {
      id: "appendix-qwen25-t17", kind: "table", page: 17, status: "added",
      locator: "表 17 · LV-Eval 与长对话",
      reason: "检索命中与长文关键词召回采用不同判据",
      detailIds: ["appendix-qwen25-long-readout"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-f2", kind: "figure", page: 17, status: "added",
      locator: "图 2 · 1M passkey 检索",
      reason: "检索命中与长文关键词召回采用不同判据",
      detailIds: ["appendix-qwen25-long-readout"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-f3", kind: "figure", page: 18, status: "added",
      locator: "图 3 · 不同硬件下首次输出加速",
      reason: "稀疏注意力的算子缩减和首 token 加速不同",
      detailIds: ["appendix-qwen25-first-token"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-s4-3", kind: "section", page: 7, status: "added",
      locator: "§4.3 · GRPO 的采样与更新计数",
      reason: "GRPO 的批量按问答样本计",
      detailIds: ["appendix-qwen25-grpo-unit"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-s4-4", kind: "section", page: 7, status: "added",
      locator: "§4.4 · Turbo 的长窗监督与强化学习",
      reason: "Turbo 的长窗 SFT 与短指令 RL",
      detailIds: ["appendix-qwen25-turbo-sft"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["稠密/MoE 缩放搜索范围与 Turbo 的训练长度公开，但最终各基座批量和优化器配置、稀疏内核对端到端成本的拆分未列出。"],
  coverageNote: "核对第 3–18 页方法、奖励模型、长上下文实验，覆盖图 1–3 和表 1–17。报告未设独立实验附录。",
}

const qwen3: AppendixPaperPatch = {
  sourceId: "qwen3",
  chapterIds: ["optimization", "evaluation", "recipes", "data"],
  details: [
    {
      id: "appendix-qwen3-eight-b",
      topic: "相同 8B 起点的在线蒸馏与强化学习",
      content: "从同一个离线蒸馏检查点，数学与代码查询上的强化学习耗 17,920 GPU 时，在线蒸馏耗 1,800。AIME 2025 的 pass@64 从起点 83.3% 分别到 83.3% 和 86.7%。",
      whyItMatters: "在大量采样后还能否找到正确解和单次回答质量是两种不同目标，成本须限定到分支。",
      scope: "Qwen3-8B 后训练，只计追加训练；表内括号才是 pass@64",
      kind: "reported",
      newContribution: "增加共同检查点下的分支成本、起点和高采样覆盖率。",
      priorCoverage: ["qwen-evaluation-budgets"],
      evidence: [{"sourceId": "qwen3", "page": 21, "locator": "表 21 · 8B 后训练分支"}],
    },
    {
      id: "appendix-qwen3-stage-tradeoff",
      topic: "通用 RL 改善模式切换时，部分思考任务回落",
      content: "32B 上，从后训练阶段 3 的模式融合到阶段 4 的通用 RL，按轮次插入开关的内部 ThinkFollow 从 88.7 到 98.9；思考模式的 LiveCodeBench v5 从 67.2 到 65.7。",
      whyItMatters: "只验收模式开关会漏掉代码能力变化；两类验收需同时挂在同一检查点。",
      scope: "后训练阶段 3→4，ThinkFollow 是模式切换总项；与预训练 S2 的推理语料不同",
      kind: "reported",
      newContribution: "新增模式控制指标与代码反例，以及阶段编号的范围。",
      priorCoverage: ["qwen3-staged-36t"],
      evidence: [{"sourceId": "qwen3", "page": 21, "locator": "表 22 · 32B 连续后训练阶段"}],
    },
    {
      id: "appendix-qwen3-language-denom",
      topic: "Belebele 的覆盖分母是 80 种受测语言",
      content: "附录剔除 42 种未经优化的语言，在余下 80 种上评测。其中印欧语系 40 种，汉藏语系列 3 种；表 37 按语族分列。",
      whyItMatters: "按语族取平均与按语言取平均可能相差很大，评测覆盖也不等于语料覆盖。",
      scope: "附录 A.1.2 的 Belebele 支持子集",
      kind: "reported",
      newContribution: "补入与 119 种训练语言及方言不同的评测子集、语族分母。",
      priorCoverage: ["qwen-instances-and-synthetic"],
      evidence: [{"sourceId": "qwen3", "page": 23, "locator": "附录 A.1.2 · 多语言评估"}, {"sourceId": "qwen3", "page": 30, "locator": "表 36 · Belebele 语种与语族"}, {"sourceId": "qwen3", "page": 30, "locator": "表 37 · Belebele 按语族评分"}],
    },
    {
      id: "appendix-qwen3-spanish-mode",
      topic: "同语种同模型下按任务检验推理模式",
      content: "西班牙语表里，235B-A22B 思考/非思考的 MT-AIME24 为 86.7/33.3，Multi-IF 为 74.2/71.7。应保留同语言的任务列和模式，不把这两项合成一个推理收益。",
      whyItMatters: "换一个任务，同一推理模式的差距就可能改变；语言覆盖不能只用总分表示。",
      scope: "附录表 24，发布模型两种推理模式，输出预算未做相等控制",
      kind: "reported",
      newContribution: "从附录取同语种、同尺寸、同题类的模式切片。",
      priorCoverage: ["qwen-evaluation-budgets"],
      evidence: [{"sourceId": "qwen3", "page": 24, "locator": "表 24 · 西班牙语分项（思考/非思考）"}],
    },
    {
      id: "appendix-qwen3-dense-sparse",
      topic: "同代稠密/稀疏基座在不同任务上互有得失",
      content: "14B Dense 与 30B-A3B MoE 用同代预训练数据和评估管线。MATH（4-shot CoT）为 62.02/59.04，而 MultiPL-E（0-shot）为 61.69/66.53。两者每 token 激活约 14B/3B，总参数约 14B/30B。",
      whyItMatters: "稀疏模型的存储、每步计算与不同能力切片各自变化，选型需要任务明确的门槛。",
      scope: "表 5 同代 Base，前述 §3.3 给任务提示；未报告这两次跑的等 FLOPs 或实测吞吐",
      kind: "reported",
      newContribution: "从总论约五分之一激活量补到两条方向相反的同代任务行及提示条件。",
      priorCoverage: ["qwen-evaluation-budgets", "qwen3-moe-and-qknorm"],
      evidence: [{"sourceId": "qwen3", "page": 7, "locator": "表 5 · 14B 和 30B 基座"}, {"sourceId": "qwen3", "page": 5, "locator": "§3.3 · 基础模型代码与多语评估协议"}, {"sourceId": "qwen3", "locator": "§3.3 · MATH 4-shot CoT", "page": 4}],
    },
    {
      id: "appendix-qwen3-dense-window",
      topic: "发布表的 32K 与 128K 随稠密型号而变",
      content: "Qwen3-0.6B 和 1.7B 列为 32K，4B、8B、14B、32B 列为 128K。4B 仍共享嵌入，8B 起不共享；两者同为 36 层、32 个 Q 头和 8 个 KV 头。",
      whyItMatters: "判断小型权重能否使用特定服务配置时，还要核对头组、嵌入共享和实际支持窗口。",
      scope: "表 1 稠密模型的发布上下文；预训练长窗阶段实际按 32,768 训练",
      kind: "reported",
      newContribution: "复核同样层数和头数的两档权重仍有不同参数共享约定，并补足小型号发布界限。",
      priorCoverage: ["架构数值变动", "qwen3-staged-36t"],
      evidence: [{"sourceId": "qwen3", "page": 3, "locator": "表 1 · 稠密结构"}],
    },
  ],
  takeaways: [
    {
      idea: "为分支比较固定起点并分账",
      whenToUse: "在小模型上选择强化学习或教师蒸馏时。",
      howToApply: "先保存同一个学生检查点，限定查询领域，记录教师服务和学生训练开销，再按相同采样次数评估。",
      howToCheck: "同时画 AIME 的单次表现和 pass@64，检查探索范围是否变化。",
      limit: "报告未给离线起点的 GPU 时，也没有证明其他任务的蒸馏同样省钱。",
      evidence: [{"sourceId": "qwen3", "page": 21, "locator": "表 21 · 8B 后训练分支"}],
    },
    {
      idea: "以旧任务的最低验收线选稠密或稀疏基座",
      whenToUse: "准备以较少激活参数替换现有基座时。",
      howToApply: "用相同 shot、相同测试集同时测数学和多语代码，然后单独测目标硬件上的权重驻留与延迟。",
      howToCheck: "保留两个方向变化的案例，检查是否满足业务最低分。",
      limit: "同代预训练语料一致仍未控制总参数、路由通信或训练计算量。",
      evidence: [{"sourceId": "qwen3", "page": 7, "locator": "表 5 · 14B 和 30B 基座"}, {"sourceId": "qwen3", "page": 5, "locator": "§3.3 · 基础模型代码与多语评估协议"}],
    },
  ],
  units: auditedUnits("qwen3", [
    {
      id: "appendix-qwen3-t1", kind: "table", page: 3, status: "added",
      locator: "表 1 · 稠密结构",
      reason: "发布表的 32K 与 128K 随稠密型号而变",
      detailIds: ["appendix-qwen3-dense-window"], priorCoverage: ["架构数值变动"],
    },
    {
      id: "appendix-qwen3-t2", kind: "table", page: 3, status: "already-covered",
      locator: "表 2 · MoE 配置",
      reason: "已有总量、激活量和路由参数。",
      detailIds: [], priorCoverage: ["qwen3-moe-and-qknorm"],
    },
    {
      id: "appendix-qwen3-t3", kind: "table", page: 6, status: "excluded",
      locator: "表 3 · 235B 基座",
      reason: "同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t4", kind: "table", page: 6, status: "excluded",
      locator: "表 4 · 32B 基座",
      reason: "同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t5", kind: "table", page: 7, status: "added",
      locator: "表 5 · 14B 和 30B 基座",
      reason: "同代稠密/稀疏基座在不同任务上互有得失",
      detailIds: ["appendix-qwen3-dense-sparse"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t6", kind: "table", page: 7, status: "excluded",
      locator: "表 6 · 8B 基座",
      reason: "同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t7", kind: "table", page: 8, status: "excluded",
      locator: "表 7 · 4B 基座",
      reason: "同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t8", kind: "table", page: 8, status: "excluded",
      locator: "表 8 · 小型基座",
      reason: "同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-f1", kind: "figure", page: 9, status: "excluded",
      locator: "图 1 · 后训练流程",
      reason: "用于解释后训练格式与步骤；阶段变化的实际效果已登记表 21、22。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t9", kind: "table", page: 11, status: "excluded",
      locator: "表 9 · 思考模式 SFT 样本",
      reason: "用于解释后训练格式与步骤；阶段变化的实际效果已登记表 21、22。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t10", kind: "table", page: 13, status: "excluded",
      locator: "表 10 · 多语评测语言范围",
      reason: "按多语基准列受测语言。附录另列实际纳入 Belebele 的语种与分母，未将不同基准覆盖数相加。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t11", kind: "table", page: 14, status: "excluded",
      locator: "表 11 · 235B 思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t12", kind: "table", page: 14, status: "excluded",
      locator: "表 12 · 235B 非思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t13", kind: "table", page: 16, status: "excluded",
      locator: "表 13 · 32B 思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t14", kind: "table", page: 16, status: "excluded",
      locator: "表 14 · 32B 非思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t15", kind: "table", page: 17, status: "excluded",
      locator: "表 15 · 中型模型思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t16", kind: "table", page: 17, status: "excluded",
      locator: "表 16 · 中型模型非思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t17", kind: "table", page: 18, status: "excluded",
      locator: "表 17 · 8B/4B 思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t18", kind: "table", page: 18, status: "excluded",
      locator: "表 18 · 8B/4B 非思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t19", kind: "table", page: 19, status: "excluded",
      locator: "表 19 · 小模型思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t20", kind: "table", page: 19, status: "excluded",
      locator: "表 20 · 小模型非思考",
      reason: "同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-f2", kind: "figure", page: 20, status: "excluded",
      locator: "图 2 · 推理输出预算扫描",
      reason: "显示推理输出预算与数学、代码、STEM 结果的关系；曲线没有独立给出对应预训练配方变化，保留原图。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t21", kind: "table", page: 21, status: "added",
      locator: "表 21 · 8B 后训练分支",
      reason: "相同 8B 起点的在线蒸馏与强化学习",
      detailIds: ["appendix-qwen3-eight-b"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t22", kind: "table", page: 21, status: "added",
      locator: "表 22 · 32B 连续后训练阶段",
      reason: "通用 RL 改善模式切换时，部分思考任务回落",
      detailIds: ["appendix-qwen3-stage-tradeoff"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t23", kind: "table", page: 23, status: "already-covered",
      locator: "表 23 · RULER 按模式与长度",
      reason: "已有两档 MoE 的 128K、YaRN 及思考预算。",
      detailIds: [], priorCoverage: ["audit-dsq-q3-ruler-yarn-controls"],
    },
    {
      id: "appendix-qwen3-t24", kind: "table", page: 24, status: "added",
      locator: "表 24 · 西班牙语分项（思考/非思考）",
      reason: "同语种同模型下按任务检验推理模式",
      detailIds: ["appendix-qwen3-spanish-mode"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t25", kind: "table", page: 24, status: "excluded",
      locator: "表 25 · 法语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t26", kind: "table", page: 25, status: "excluded",
      locator: "表 26 · 葡萄牙语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t27", kind: "table", page: 25, status: "excluded",
      locator: "表 27 · 意大利语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t28", kind: "table", page: 26, status: "excluded",
      locator: "表 28 · 阿拉伯语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t29", kind: "table", page: 26, status: "excluded",
      locator: "表 29 · 日语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t30", kind: "table", page: 27, status: "excluded",
      locator: "表 30 · 韩语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t31", kind: "table", page: 27, status: "excluded",
      locator: "表 31 · 印度尼西亚语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t32", kind: "table", page: 28, status: "excluded",
      locator: "表 32 · 俄语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t33", kind: "table", page: 28, status: "excluded",
      locator: "表 33 · 越南语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t34", kind: "table", page: 29, status: "excluded",
      locator: "表 34 · 德语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t35", kind: "table", page: 29, status: "excluded",
      locator: "表 35 · 泰语分项（思考/非思考）",
      reason: "与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t36", kind: "table", page: 30, status: "added",
      locator: "表 36 · Belebele 语种与语族",
      reason: "Belebele 的覆盖分母是 80 种受测语言",
      detailIds: ["appendix-qwen3-language-denom"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-t37", kind: "table", page: 30, status: "added",
      locator: "表 37 · Belebele 按语族评分",
      reason: "Belebele 的覆盖分母是 80 种受测语言",
      detailIds: ["appendix-qwen3-language-denom"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-s3-2", kind: "section", page: 4, status: "already-covered",
      locator: "§3.2 · 预训练三阶段",
      reason: "约 5T 推理数据的 S2 仍是预训练；已有独立条目。",
      detailIds: [], priorCoverage: ["qwen3-staged-36t"],
    },
    {
      id: "appendix-qwen3-a1-1", kind: "appendix-section", page: 23, status: "already-covered",
      locator: "附录 A.1.1 · 长上下文",
      reason: "长度、模式与开关已有抽取。",
      detailIds: [], priorCoverage: ["audit-dsq-q3-ruler-yarn-controls"],
    },
    {
      id: "appendix-qwen3-a1-2", kind: "appendix-section", page: 23, status: "added",
      locator: "附录 A.1.2 · 多语言评估",
      reason: "Belebele 的覆盖分母是 80 种受测语言",
      detailIds: ["appendix-qwen3-language-denom"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-s3-3", kind: "section", page: 5, status: "added",
      locator: "§3.3 · 基础模型代码与多语评估协议",
      reason: "同代稠密/稀疏基座在不同任务上互有得失",
      detailIds: ["appendix-qwen3-dense-sparse"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["8B 蒸馏分支提供增量 GPU 时，但表 21 未列共同起点、教师训练或端到端管线成本；119 种语言与方言也无逐语预训练 token。"],
  coverageNote: "核对第 3–22 页基座与后训练，附录 A.1.1–A.1.2、表 23–37（第 23–30 页）及正文表 1–22、图 1–2。",
}

const qwen25_omni: AppendixPaperPatch = {
  sourceId: "qwen25-omni",
  chapterIds: ["omni", "speech", "audio", "evaluation"],
  details: [
    {
      id: "appendix-qwen25-omni-decoder-lookahead",
      topic: "输出波形前需要下一个声码块",
      content: "滑窗 Flow-Matching DiT 把相邻声码分块，每个当前块能看前两块、当前块及后一块，生成 mel 后由改动过的 BigVGAN 还原波形。",
      whyItMatters: "分块解码能在线运行，但首次可播放时刻仍受未来块是否到齐约束。",
      scope: "§2.4 与图 4，输出端声码块；输入端音频块为另一计量单位",
      kind: "reported",
      newContribution: "补上四块感受野的方向及真实的前视依赖。",
      priorCoverage: ["流式编码"],
      evidence: [{"sourceId": "qwen25-omni", "page": 5, "locator": "图 4 · DiT 波形解码注意力窗口"}],
    },
    {
      id: "appendix-qwen25-omni-talker-pairs",
      topic: "Talker 的偏好排序如何对应难例",
      content: "同一输入和回复文字配参考音频，候选语音按词错率与标点停顿错误率排序做 DPO。SEED test-hard 上 ICL→RL 的 WER 为 7.97%→6.54%，音色相似度为 0.747→0.752。",
      whyItMatters: "字词和停顿能分别出错，两种监督条件都要保存在偏好对，另查音色是否被牺牲。",
      scope: "Talker ICL→RL，7B 零样本语音生成；未单独消融两种奖励",
      kind: "reported",
      newContribution: "补入语音偏好的两项标注依据及同系统的阶段对照。",
      priorCoverage: ["audit-dsq-q25omni-talker-continuation"],
      evidence: [{"sourceId": "qwen25-omni", "page": 7, "locator": "§4.3 · Talker 的偏好对与音色适配"}, {"sourceId": "qwen25-omni", "page": 13, "locator": "表 9 · 零样本语音合成"}],
    },
    {
      id: "appendix-qwen25-omni-voice-subset",
      topic: "指定音色后按说话人拆分难例",
      content: "SEED test-hard 上，表 10 的 RL 行 WER 6.54%，适配 A/B/C/D 的 WER 为 6.59%、7.25%、6.43%、7.16%。自然度 NMOS 另按中文/英文打分。",
      whyItMatters: "某个音色读得更自然，也可能在难读文本上犯更多错误，部署验收应逐声线进行。",
      scope: "表 10 定制音色；WER 越低越好，与主观 NMOS 分开",
      kind: "reported",
      newContribution: "增加说话人微调后的分人回归切片。",
      priorCoverage: ["audit-dsq-q25omni-talker-continuation"],
      evidence: [{"sourceId": "qwen25-omni", "page": 13, "locator": "表 10 · 定制音色合成"}],
    },
    {
      id: "appendix-qwen25-omni-spoken-subset",
      topic: "可朗读任务先筛题再与文本基座对照",
      content: "语音聊天评测只选约 90% 适合朗读的文本指令。表 4 对照列中 Qwen2-7B 用文字，Audio 和 Omni 用语音；同一 GSM8K 子集报告 82.3、18.4、85.4。",
      whyItMatters: "输入模态、模型代际与题目筛选共同改变，分差不能拆成单项语音编码损失。",
      scope: "Qwen2.5-Omni-7B 的聊天评估，非原版完整 GSM8K 基座评估",
      kind: "reported",
      newContribution: "补入语音化基准的保留比例、不同输入列和成绩解释。",
      priorCoverage: ["三阶段预训练"],
      evidence: [{"sourceId": "qwen25-omni", "page": 10, "locator": "表 4 · 可朗读指令子集"}],
    },
  ],
  takeaways: [
    {
      idea: "用难读文本、音色和停顿分项验收语音偏好训练",
      whenToUse: "计划用合成语音做自动打分时。",
      howToApply: "为同一文字和参考音频采不同读法，分开记转写误差、标点停顿及声线相似度。",
      howToCheck: "保留 DPO 前后检查点，在相同难例和各目标音色上复测。",
      limit: "表 9/10 使用不同评测条件，不能将两表全列拼为一条单变量学习曲线。",
      evidence: [{"sourceId": "qwen25-omni", "page": 13, "locator": "表 9 · 零样本语音合成"}, {"sourceId": "qwen25-omni", "page": 13, "locator": "表 10 · 定制音色合成"}, {"sourceId": "qwen25-omni", "page": 7, "locator": "§4.3 · Talker 的偏好对与音色适配"}],
    },
  ],
  units: auditedUnits("qwen25-omni", [
    {
      id: "appendix-qwen25-omni-f1", kind: "figure", page: 1, status: "excluded",
      locator: "图 1 · 输入输出示意",
      reason: "该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-f2", kind: "figure", page: 3, status: "already-covered",
      locator: "图 2 · Thinker–Talker 总览",
      reason: "已有 Thinker 与语音续写边界。",
      detailIds: [], priorCoverage: ["audit-dsq-q25omni-talker-continuation"],
    },
    {
      id: "appendix-qwen25-omni-f3", kind: "figure", page: 4, status: "already-covered",
      locator: "图 3 · 时间对齐位置与交织",
      reason: "已有真实时间格、分块和切换模态偏移。",
      detailIds: [], priorCoverage: ["qwen-omni-time-alignment", "audit-dsq-q25omni-position-offset"],
    },
    {
      id: "appendix-qwen25-omni-f4", kind: "figure", page: 5, status: "added",
      locator: "图 4 · DiT 波形解码注意力窗口",
      reason: "输出波形前需要下一个声码块",
      detailIds: ["appendix-qwen25-omni-decoder-lookahead"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t1", kind: "table", page: 8, status: "excluded",
      locator: "表 1 · 纯文本评测",
      reason: "表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t2", kind: "table", page: 9, status: "excluded",
      locator: "表 2 · 语音识别与翻译",
      reason: "ASR、翻译等任务需要各自计分；相同 Qwen 权重的等预算前后实验未列，保留原表的完整测试集拆分。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t3", kind: "table", page: 10, status: "excluded",
      locator: "表 3 · 音频理解与语音问答",
      reason: "表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t4", kind: "table", page: 10, status: "added",
      locator: "表 4 · 可朗读指令子集",
      reason: "可朗读任务先筛题再与文本基座对照",
      detailIds: ["appendix-qwen25-omni-spoken-subset"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t5", kind: "table", page: 11, status: "excluded",
      locator: "表 5 · 图像理解",
      reason: "表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t6", kind: "table", page: 11, status: "excluded",
      locator: "表 6 · 图像定位",
      reason: "表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t7", kind: "table", page: 12, status: "excluded",
      locator: "表 7 · 视频理解",
      reason: "表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t8", kind: "table", page: 12, status: "excluded",
      locator: "表 8 · 音视频联合理解",
      reason: "表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t9", kind: "table", page: 13, status: "added",
      locator: "表 9 · 零样本语音合成",
      reason: "Talker 的偏好排序如何对应难例",
      detailIds: ["appendix-qwen25-omni-talker-pairs"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-t10", kind: "table", page: 13, status: "added",
      locator: "表 10 · 定制音色合成",
      reason: "指定音色后按说话人拆分难例",
      detailIds: ["appendix-qwen25-omni-voice-subset"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-omni-s4-3", kind: "section", page: 7, status: "added",
      locator: "§4.3 · Talker 的偏好对与音色适配",
      reason: "Talker 的偏好排序如何对应难例",
      detailIds: ["appendix-qwen25-omni-talker-pairs"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["报告没有给出每个 DiT 块对应的固定毫秒数、DPO 两项奖励的权重和各音色适配的样本量。"],
  coverageNote: "核对第 3–13 页的时间交织、语音解码、Thinker 与 Talker 训练和输出评测，登记图 1–4、表 1–10。",
}

const qwen3_omni: AppendixPaperPatch = {
  sourceId: "qwen3-omni",
  chapterIds: ["omni", "audio", "evaluation", "multimodal-recipes"],
  details: [
    {
      id: "appendix-qwen3-omni-base-retention",
      topic: "受控早期混合下，视觉指标也会回落",
      content: "表 16 的同期 30B-A3B Base 中，从 VL 到 Omni，InfoVQA 81.17→83.31，RealWorldQA 73.98→71.89，MVBench 71.87→69.50，LVBench 48.61→51.07。",
      whyItMatters: "需要在图像文档、现实问答、不同视频任务分别定义保留条件。少量切片达标仍可能掩盖另一类失败。",
      scope: "202507 基座，等 FLOPs、同训练日程、既有模态同语料；采样率调整以匹配有效轮次",
      kind: "reported",
      newContribution: "既有条目谈 EvalPlus/MATH/MBPP/MMStar 等，新增同表内视觉和视频退步的原行与控制项。",
      priorCoverage: ["audit-dsq-q3omni-modal-nondegradation", "qwen-modal-loss-mix"],
      evidence: [{"sourceId": "qwen3-omni", "page": 15, "locator": "表 16 · 同期 Base 的早期模态混合"}],
    },
    {
      id: "appendix-qwen3-omni-asr-mode",
      topic: "思考版本在直接转写上的词错率较高",
      content: "30B-A3B Instruct/Thinking 在 LibriSpeech clean 上的 WER 分别为 1.22%/2.22%，other 为 2.48%/4.38%；Fleurs 19 语种平均 WER 为 5.33%/8.63%。",
      whyItMatters: "逐字复述任务应单设低错误率验收，额外推理可能改写或补充原语音。",
      scope: "只比较同 30B-A3B 型号两发布版本，未控制后训练语料、解码长度；作者将幻觉解释列为可能性",
      kind: "reported",
      newContribution: "将正文指令结果与附录思考结果对齐，补入轻任务的退步。",
      priorCoverage: ["Thinker–Talker 接口变化"],
      evidence: [{"sourceId": "qwen3-omni", "page": 10, "locator": "表 6 · 指令版本转写/翻译"}, {"sourceId": "qwen3-omni", "page": 17, "locator": "表 17 · 思考版本转写/翻译"}, {"sourceId": "qwen3-omni", "page": 17, "locator": "附录 9.1 · 思考版本的转写与音乐"}],
    },
    {
      id: "appendix-qwen3-omni-music-mode",
      topic: "音乐分类的指标随标签结构变化",
      content: "同一 30B-A3B 家族的 Instruct/Thinking，GTZAN 的准确率为 93.0/89.0，MTG Genre 的 micro-F1 为 39.0/32.5。",
      whyItMatters: "单一流派标签和多标签音乐分类需要不同评分器，跨表核对时首先配准任务和指标。",
      scope: "表 8 与附录表 18，分数按原表；两个发布版本的差异非等预算推理消融",
      kind: "reported",
      newContribution: "补入附录按任务标签类型与正文发布版本配对的结果。",
      priorCoverage: ["audit-dsq-q3omni-aut-supervised-mix"],
      evidence: [{"sourceId": "qwen3-omni", "page": 11, "locator": "表 8 · 指令版本音乐任务"}, {"sourceId": "qwen3-omni", "page": 17, "locator": "表 18 · 思考版本音乐任务"}, {"sourceId": "qwen3-omni", "page": 17, "locator": "附录 9.1 · 思考版本的转写与音乐"}],
    },
    {
      id: "appendix-qwen3-omni-module-cost",
      topic: "30B-A3B 标在 Thinker 上，Talker 自有规格",
      content: "表 1 的 Thinker 为 30B-A3B，Talker 为 3B-A0.3B，旁路 MTP 为 80M 稠密 Transformer，Code2wav 的 ConvNet 为 200M。",
      whyItMatters: "用 Thinker 激活数估语音系统内存和延迟会漏掉独立生成栈。",
      scope: "单独的模块规模，合计值与逐位置激活量使用不同分母",
      kind: "reported",
      newContribution: "补入 Talker、MTP 和声码解码器的独立参数量。",
      priorCoverage: ["多码本流式输出"],
      evidence: [{"sourceId": "qwen3-omni", "page": 6, "locator": "表 1 · 各模块规模与单流首包"}],
    },
    {
      id: "appendix-qwen3-omni-talker-curriculum",
      topic: "Talker 的 CPT 清理发生在多语偏好优化之前",
      content: "Talker 先学带多模态上下文的语音映射，再用高质量数据持续预训练并扩窗，第三步用多语语音偏好对做 DPO，最后针对指定说话人微调。",
      whyItMatters: "将数据噪声、通用读音偏好和指定音色分开处理，可以针对变更阶段构造回归集。",
      scope: "Qwen3-Omni Talker；第 8 页未给 CPT 样本数或窗口数值",
      kind: "reported",
      newContribution: "补入 3 代 Talker 自身的四步课程及数据质量与目标对齐关系。",
      priorCoverage: ["多码本流式输出", "qwen-omni-talker-rvq"],
      evidence: [{"sourceId": "qwen3-omni", "page": 8, "locator": "§4.2 · Talker 的四个训练步骤"}],
    },
  ],
  takeaways: [
    {
      idea: "用原模态难例约束早期多模态混训",
      whenToUse: "把音频接入已有视觉语言基座时。",
      howToApply: "固定原语料、有效轮次、模型规格和 FLOPs；按业务拆出文档、现实图和不同视频任务。",
      howToCheck: "查看增益同时复查 RealWorldQA 一类回退，保留每个任务的基线与新版成绩。",
      limit: "仅一个等算力尺寸；单表无统计显著性判断。",
      evidence: [{"sourceId": "qwen3-omni", "page": 15, "locator": "表 16 · 同期 Base 的早期模态混合"}],
    },
    {
      idea: "逐字转写和声音分类另验思考模式",
      whenToUse: "同一系列发布指令与思考权重时。",
      howToApply: "在相同样本与同一转写归一规则下输出两个版本，按原音回听添加词和漏词。",
      howToCheck: "报告 clean/other 和按语种的 WER，音乐多标签另报 micro-F1。",
      limit: "发布版后训练不同；差值不能直接解释为多生成一个推理 token 的因果效应。",
      evidence: [{"sourceId": "qwen3-omni", "page": 10, "locator": "表 6 · 指令版本转写/翻译"}, {"sourceId": "qwen3-omni", "page": 17, "locator": "表 17 · 思考版本转写/翻译"}, {"sourceId": "qwen3-omni", "page": 11, "locator": "表 8 · 指令版本音乐任务"}, {"sourceId": "qwen3-omni", "page": 17, "locator": "表 18 · 思考版本音乐任务"}],
    },
  ],
  units: auditedUnits("qwen3-omni", [
    {
      id: "appendix-qwen3-omni-f1", kind: "figure", page: 2, status: "excluded",
      locator: "图 1 · 模态任务总览",
      reason: "该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-f2", kind: "figure", page: 3, status: "already-covered",
      locator: "图 2 · 模型信息通路",
      reason: "既有条目列出 Thinker–Talker 接口和多码本流式输出。",
      detailIds: [], priorCoverage: ["Thinker–Talker 接口变化"],
    },
    {
      id: "appendix-qwen3-omni-f3", kind: "figure", page: 4, status: "already-covered",
      locator: "图 3 · AuT 编码器",
      reason: "已有监督数据配比、速率。",
      detailIds: [], priorCoverage: ["audit-dsq-q3omni-aut-supervised-mix"],
    },
    {
      id: "appendix-qwen3-omni-t1", kind: "table", page: 6, status: "added",
      locator: "表 1 · 各模块规模与单流首包",
      reason: "30B-A3B 标在 Thinker 上，Talker 自有规格",
      detailIds: ["appendix-qwen3-omni-module-cost"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t2", kind: "table", page: 6, status: "excluded",
      locator: "表 2 · 并发时延与生成速度",
      reason: "展示 30A3 的部署并发与流式延迟。课程同比例说明选用 3.5 报告的同型号并发行；两代端到端数值不能脱离硬件直接比较。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t3", kind: "table", page: 7, status: "excluded",
      locator: "表 3 · 语言/方言适用模态",
      reason: "表按文本输入、语音输入及语音输出列支持语言，属发布接口范围，不提供各语种训练权重。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t4", kind: "table", page: 10, status: "excluded",
      locator: "表 4 · 文本指令模型",
      reason: "发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t5", kind: "table", page: 10, status: "excluded",
      locator: "表 5 · 文本思考模型",
      reason: "发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t6", kind: "table", page: 10, status: "added",
      locator: "表 6 · 指令版本转写/翻译",
      reason: "思考版本在直接转写上的词错率较高",
      detailIds: ["appendix-qwen3-omni-asr-mode"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t7", kind: "table", page: 11, status: "excluded",
      locator: "表 7 · 语音交互和推理",
      reason: "该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t8", kind: "table", page: 11, status: "added",
      locator: "表 8 · 指令版本音乐任务",
      reason: "音乐分类的指标随标签结构变化",
      detailIds: ["appendix-qwen3-omni-music-mode"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t9", kind: "table", page: 12, status: "excluded",
      locator: "表 9 · 视觉指令模型",
      reason: "发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t10", kind: "table", page: 12, status: "excluded",
      locator: "表 10 · 视觉思考模型",
      reason: "发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t11", kind: "table", page: 13, status: "excluded",
      locator: "表 11 · 视听指令模型",
      reason: "发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t12", kind: "table", page: 13, status: "excluded",
      locator: "表 12 · 视听思考模型",
      reason: "发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t13", kind: "table", page: 13, status: "excluded",
      locator: "表 13 · 零样本合成",
      reason: "语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t14", kind: "table", page: 14, status: "excluded",
      locator: "表 14 · 多语言合成",
      reason: "语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t15", kind: "table", page: 14, status: "excluded",
      locator: "表 15 · 跨语音色合成",
      reason: "语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t16", kind: "table", page: 15, status: "added",
      locator: "表 16 · 同期 Base 的早期模态混合",
      reason: "受控早期混合下，视觉指标也会回落",
      detailIds: ["appendix-qwen3-omni-base-retention"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t17", kind: "table", page: 17, status: "added",
      locator: "表 17 · 思考版本转写/翻译",
      reason: "思考版本在直接转写上的词错率较高",
      detailIds: ["appendix-qwen3-omni-asr-mode"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-t18", kind: "table", page: 17, status: "added",
      locator: "表 18 · 思考版本音乐任务",
      reason: "音乐分类的指标随标签结构变化",
      detailIds: ["appendix-qwen3-omni-music-mode"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-a9-1", kind: "appendix-section", page: 17, status: "added",
      locator: "附录 9.1 · 思考版本的转写与音乐",
      reason: "思考版本在直接转写上的词错率较高；音乐分类的指标随标签结构变化",
      detailIds: ["appendix-qwen3-omni-asr-mode", "appendix-qwen3-omni-music-mode"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-a9-2", kind: "appendix-section", page: 17, status: "excluded",
      locator: "附录 9.2 · 音频描述案例",
      reason: "三个有原声音频的定性示例，未提供同输入基线或幻觉发生率。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-omni-s4-2", kind: "section", page: 8, status: "added",
      locator: "§4.2 · Talker 的四个训练步骤",
      reason: "Talker 的 CPT 清理发生在多语偏好优化之前",
      detailIds: ["appendix-qwen3-omni-talker-curriculum"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["表 16 未报告多随机种子方差或其他规模的等算力对照；附录也未量化思考模式中转写幻觉的频度。"],
  coverageNote: "复核第 3–16 页的组件、三个预训练阶段和基座受控实验，以及第 17–20 页附录 §9.1–9.2 的音频评测及实例，登记图 1–3、表 1–18。",
}

const qwen25_vl: AppendixPaperPatch = {
  sourceId: "qwen25-vl",
  chapterIds: ["data", "vision", "video", "multimodal-recipes"],
  details: [
    {
      id: "appendix-qwen25-vl-complement",
      topic: "相关性之外，还要看图文是否互补",
      content: "交错文档先做标准清洗，内部模型随后考察文本本身的质量、图文相关性、图文互补性和信息密度的平衡。",
      whyItMatters: "一张图和一段话可以讲同一主题，却只有重复内容；只用标题相似度会保留这种弱联合信号。",
      scope: "§2.2.1 交错图文预训练语料；四项分值阈值未给",
      kind: "reported",
      newContribution: "补入真实交错文档的四种筛选维度，区别于合成图表/表格过滤。",
      priorCoverage: ["audit-dsq-q25vl-charts-and-tables"],
      evidence: [{"sourceId": "qwen25-vl", "page": 6, "locator": "§2.2.1 · 交错图文的筛选与评分"}],
    },
    {
      id: "appendix-qwen25-vl-gui-transitions",
      topic: "动作前后截图为 GUI 轨迹补监督",
      content: "移动、Web、桌面动作先映射到共享的函数调用格式。标出标准动作，给标注者全局任务及动作前后的截图，让其解释该步意图，再用模型筛掉低质说明。",
      whyItMatters: "同样一次点击，在不同页面状态可能有不同意图；训练标签需连上状态变化和全局目标。",
      scope: "预训练数据 §2.2.1，第 7–8 页；未说明推理时可见动作后的画面",
      kind: "reported",
      newContribution: "从静态界面定位补到动作意图的监督来源和信息可见时间。",
      priorCoverage: ["audit-dsq-q25vl-grounding-absolute"],
      evidence: [{"sourceId": "qwen25-vl", "page": 8, "locator": "§2.2.1 · Agent Data，预训练 GUI 操作意图标注"}, {"sourceId": "qwen25-vl", "locator": "§2.2.1 · Agent Data，统一动作空间", "page": 7}],
    },
    {
      id: "appendix-qwen25-vl-sft-units",
      topic: "50% 的多模态样本占用更多 token",
      content: "SFT 约 200 万条，纯文本、多模态各占样本数的一半；多模态包括图文和视频文本，原文指出它们消耗的 token 与计算明显更多。",
      whyItMatters: "按样本均匀抽取不会得到相等的上下文负载或梯度贡献。",
      scope: "监督微调，不包含表 2 三段预训练 token",
      kind: "reported",
      newContribution: "从已收录的预训练 token 预算补到 SFT 条数的计量差异。",
      priorCoverage: ["qwen-vl-stage-gates"],
      evidence: [{"sourceId": "qwen25-vl", "page": 9, "locator": "§2.3.1 · 监督微调的数据构成"}],
    },
    {
      id: "appendix-qwen25-vl-video-caps",
      topic: "视频评测同时限制帧数与视觉 token",
      content: "第 14 页规定每段视频至多取 768 帧，视频 token 不超过 24,576。在这一预算下 72B 的 Charades-STA 时间定位 mIoU 为 50.9。",
      whyItMatters: "分配到单帧的 token 会限制小目标可见性；记录时长还不足以复现评测。",
      scope: "§3.3.4 表 8 视频基准；mIoU 衡量预测和标注时间区间的平均交并比",
      kind: "reported",
      newContribution: "将训练字幕采样与有明确双重上限的评估协议区分。",
      priorCoverage: ["audit-dsq-q25vl-long-video-captions"],
      evidence: [{"sourceId": "qwen25-vl", "page": 14, "locator": "表 8 · 视频预算与定位"}],
    },
  ],
  takeaways: [
    {
      idea: "将 GUI 标注者的特权信息和决策时输入分开",
      whenToUse: "用记录好的轨迹训练逐步操作模型时。",
      howToApply: "为每个动作保留之前和之后的界面，产出解释标签；给推理端的样本只暴露决策前可获得的状态。",
      howToCheck: "重放轨迹检查动作确实改变目标元素，测试前一帧单独输入的表现。",
      limit: "动作后的截图是标注意图的线索，论文没有给出单独消融。",
      evidence: [{"sourceId": "qwen25-vl", "page": 8, "locator": "§2.2.1 · Agent Data，预训练 GUI 操作意图标注"}],
    },
    {
      idea: "为视频评测保留两个输入上限",
      whenToUse: "视频长短差异大或正在更换视觉序列压缩器时。",
      howToApply: "同时记录采样帧数、每帧分辨率和最终视觉 token，按动作时长统计定位质量。",
      howToCheck: "检查长视频是否先撞上帧数上限或 token 上限，再看片段缺失和边界偏移。",
      limit: "768 帧和 24,576 token 是该报告的评测限制。",
      evidence: [{"sourceId": "qwen25-vl", "page": 14, "locator": "表 8 · 视频预算与定位"}],
    },
  ],
  units: auditedUnits("qwen25-vl", [
    {
      id: "appendix-qwen25-vl-f1", kind: "figure", page: 3, status: "already-covered",
      locator: "图 1 · 框架及视觉序列",
      reason: "输入尺寸、patch 和 merger 机制已有条目。",
      detailIds: [], priorCoverage: ["qwen-vl-image-budget"],
    },
    {
      id: "appendix-qwen25-vl-t1", kind: "table", page: 4, status: "already-covered",
      locator: "表 1 · ViT 与语言骨干",
      reason: "已有四个全局注意力层、窗口与 patch 参数。",
      detailIds: [], priorCoverage: ["audit-dsq-q25vl-window-indexes"],
    },
    {
      id: "appendix-qwen25-vl-t2", kind: "table", page: 8, status: "already-covered",
      locator: "表 2 · 三个预训练阶段的预算",
      reason: "已有 1.5T/2T/0.6T、更新模块与打包长度。",
      detailIds: [], priorCoverage: ["qwen-vl-stage-gates"],
    },
    {
      id: "appendix-qwen25-vl-t3", kind: "table", page: 11, status: "excluded",
      locator: "表 3 · 发布视觉任务",
      reason: "发布版通用视觉排行包含多任务，复现实例选用表 8 有明确输入上限的同源视频测试。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-t4", kind: "table", page: 12, status: "excluded",
      locator: "表 4 · 70B 纯文本任务",
      reason: "纯文本分数比较多个 70B 级发布模型；缺少同基座等 FLOPs 的独立视觉阶段开关，本轮另用 Qwen3-Omni 表 16 看原模态保留。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-t5", kind: "table", page: 13, status: "excluded",
      locator: "表 5 · 文档和图表理解",
      reason: "表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-t6", kind: "table", page: 14, status: "excluded",
      locator: "表 6 · 指代表达定位",
      reason: "表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-t7", kind: "table", page: 14, status: "excluded",
      locator: "表 7 · 计数",
      reason: "表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-t8", kind: "table", page: 14, status: "added",
      locator: "表 8 · 视频预算与定位",
      reason: "视频评测同时限制帧数与视觉 token",
      detailIds: ["appendix-qwen25-vl-video-caps"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-t9", kind: "table", page: 15, status: "excluded",
      locator: "表 9 · GUI 评测的离线与在线条件",
      reason: "屏幕元素定位、离线 Android Control 与在线 AndroidWorld/OSWorld 混列，指标的分母不同，不排序汇总。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-s2-2-1", kind: "section", page: 6, status: "added",
      locator: "§2.2.1 · 交错图文的筛选与评分",
      reason: "相关性之外，还要看图文是否互补",
      detailIds: ["appendix-qwen25-vl-complement"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-s2-2-1-agent", kind: "section", page: 8, status: "added",
      locator: "§2.2.1 · Agent Data，预训练 GUI 操作意图标注",
      reason: "动作前后截图为 GUI 轨迹补监督",
      detailIds: ["appendix-qwen25-vl-gui-transitions"], priorCoverage: [],
    },
    {
      id: "appendix-qwen25-vl-s2-3-1", kind: "section", page: 9, status: "added",
      locator: "§2.3.1 · 监督微调的数据构成",
      reason: "50% 的多模态样本占用更多 token",
      detailIds: ["appendix-qwen25-vl-sft-units"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["没有给不同视频长度、分辨率、采帧率在预训练中的联合分布；第 14 页测试上限不能反推训练平均开销。"],
  coverageNote: "复核第 3–10 页的图文、视频和 GUI 数据及预训练/SFT，第 11–15 页评估，覆盖图 1、表 1–9。",
}

const qwen3_vl: AppendixPaperPatch = {
  sourceId: "qwen3-vl",
  chapterIds: ["vision", "bridges", "video", "multimodal-recipes", "evaluation"],
  details: [
    {
      id: "appendix-qwen3-vl-document-schema",
      topic: "同一文档的 HTML 与 Markdown 监督边界不同",
      content: "抓取的 300 万份 PDF 均分到 10 种文档类型，另有 400 万份内部文档。先预测阅读顺序和区域框，再用 72B 视觉语言模型识别区域。HTML 标每个元素框，Markdown 只定位图像和表格，表格用 LaTeX 表达。",
      whyItMatters: "标注格式决定哪些位置应算对。把没有逐段边框的 Markdown 当成缺标会错误清洗样本。",
      scope: "§3.2.3 文档解析预训练；这里的 PDF 数量不是监督 token 数",
      kind: "reported",
      newContribution: "从书级拼接补入文档类型采样、区域识别顺序与双格式的框覆盖范围。",
      priorCoverage: ["audit-dsq-q3vl-page-join-curation"],
      evidence: [{"sourceId": "qwen3-vl", "page": 6, "locator": "§3.2.3 · 文档解析的两种标注格式"}],
    },
    {
      id: "appendix-qwen3-vl-camera-frames",
      topic: "三维框需要相机坐标和九个自由度",
      content: "单视图图像配指代表达与九自由度 3D 框；不同传感器的样本过滤重遮挡和不准标注，再统一到虚拟相机参考系。附录要求 JSON 给中心、三轴尺寸与 roll/pitch/yaw。",
      whyItMatters: "模型若没统一参考系，会把传感器差异学成物体运动，单纯缩放二维像素无法修正。",
      scope: "§3.2.5 的三维预训练和 B.5 的评估输出；二维 [0,1000] 只适用于对应二维标注",
      kind: "reported",
      newContribution: "在已有二维归一化之外补入相机内参差异、参考系及 3D 输出结构。",
      priorCoverage: ["audit-dsq-q3vl-grounding-scale"],
      evidence: [{"sourceId": "qwen3-vl", "page": 7, "locator": "§3.2.5 · 3D 定位监督与相机参考系"}, {"sourceId": "qwen3-vl", "page": 37, "locator": "附录 B.5 · 二维及三维定位"}],
    },
    {
      id: "appendix-qwen3-vl-video-needle",
      topic: "训练窗内与 YaRN 外推的单帧检索分开验收",
      content: "235B-A22B-Instruct 在不同时间深度插入单张含关键证据的帧，按 1 FPS 均匀采样并动态调节帧分辨率。30 分钟/256K 内准确率 100%，约两小时/1M 的 YaRN 外推实验报告 99.5%。",
      whyItMatters: "如果事件比采样周期短，插入显著帧的命中率不能替代连续动作或跨镜推理能力。",
      scope: "同一发布版本的图 3，256K 为实际最长预训练序列，1M 为专门的推理外推",
      kind: "reported",
      newContribution: "把输入采帧、评估任务、真实训练窗和外推长度四项对齐。",
      priorCoverage: ["上下文课程", "qwen-vl-stage-gates"],
      evidence: [{"sourceId": "qwen3-vl", "page": 25, "locator": "图 3 · 长视频插针的长度与深度"}],
    },
    {
      id: "appendix-qwen3-vl-sft-mix",
      topic: "指令样本比例与两轮 SFT 的长度课程",
      content: "约 120 万条 SFT 样本中三分之一为纯文本，其余为图文或视频文本。首轮 32K，第二轮到 256K，同时混入按 32K 采样的数据，长料包括多页文档和长视频。",
      whyItMatters: "用第二轮的最大长度乘总样本数会高估训练位置数；纯文本与视觉样本的目标密度也可能不同。",
      scope: "§4.2.1，监督微调；表 1 的 S0–S3 预训练另记",
      kind: "reported",
      newContribution: "补入 SFT 阶段的样本分母、轮数及短序列混入，而非再次登记预训练预算。",
      priorCoverage: ["qwen-vl-stage-gates"],
      evidence: [{"sourceId": "qwen3-vl", "page": 10, "locator": "§4.2.1 · SFT 的样本混合、轮次与长度"}],
    },
    {
      id: "appendix-qwen3-vl-video-questions",
      topic: "同一个教学视频的末帧在不同测试中有不同作用",
      content: "VideoMMMU 感知/理解提示要求忽略末帧的测验题；迁移子任务同时给视频和题图，要求应用视频内容解决问题。Charades-STA 的输出则要求用秒数定位事件。",
      whyItMatters: "测试管线若把最后一帧丢掉或总当答案，可能破坏任务；记录每个任务的可见信息与输出单位。",
      scope: "B.8 的逐基准推理提示，第 39 页，不作训练样本配比",
      kind: "reported",
      newContribution: "从训练中插入秒数的方式补到评估问题的证据可见性与输出单位。",
      priorCoverage: ["视频时间戳"],
      evidence: [{"sourceId": "qwen3-vl", "locator": "附录 B.8 · Charades-STA / VideoMMMU", "page": 39}],
    },
    {
      id: "appendix-qwen3-vl-gui-pixels",
      topic: "屏幕点击工具接收左上角原点的像素坐标",
      content: "附录的 computer_use 提示显式传入显示宽高，工具只允许移动鼠标和左键点击，位置是从左/上开始的像素坐标。",
      whyItMatters: "模型训练中的二维归一化标注与执行器接口需有一个变换及实际显示尺寸。",
      scope: "附录 B.11 的 ScreenSpot 类 GUI 提示；点击坐标与 B.5 的 3D JSON 各自定义",
      kind: "reported",
      newContribution: "补入部署端像素参考系和动作权限，防止套用训练框坐标尺度。",
      priorCoverage: ["audit-dsq-q3vl-grounding-scale"],
      evidence: [{"sourceId": "qwen3-vl", "page": 42, "locator": "附录 B.11 · GUI 动作"}],
    },
  ],
  takeaways: [
    {
      idea: "把坐标契约和答案格式一起加入数据集版本",
      whenToUse: "同时训练文档解析、三维定位和 GUI 点击时。",
      howToApply: "给每类监督记录参考系、框字段及未标注元素，并实现数据格式到评估端的往返转换。",
      howToCheck: "测试已知框的往返误差、图表以外的 Markdown 元素被忽略，以及屏幕四角的点击位置。",
      limit: "像素、归一化二维坐标和相机三维量需分别设测试，方位角单位应由实际数据接口核验。",
      evidence: [{"sourceId": "qwen3-vl", "page": 6, "locator": "§3.2.3 · 文档解析的两种标注格式"}, {"sourceId": "qwen3-vl", "page": 7, "locator": "§3.2.5 · 3D 定位监督与相机参考系"}, {"sourceId": "qwen3-vl", "page": 37, "locator": "附录 B.5 · 二维及三维定位"}, {"sourceId": "qwen3-vl", "page": 42, "locator": "附录 B.11 · GUI 动作"}],
    },
    {
      idea: "按证据占几帧来构造视频长窗测试",
      whenToUse: "要将单针结果迁移到长视频应用时。",
      howToApply: "固定采样和视觉预算，另造跨帧和瞬时事件；打乱镜头顺序、移动证据帧，观察结果是否依赖观看。",
      howToCheck: "分别画长度、帧深度和事件持续时间切片；注明是否启用 YaRN。",
      limit: "图 3 验证的是显著帧检索，未测试所有两小时视频任务。",
      evidence: [{"sourceId": "qwen3-vl", "page": 25, "locator": "图 3 · 长视频插针的长度与深度"}, {"sourceId": "qwen3-vl", "page": 38, "locator": "附录 B.8 · 视频理解"}],
    },
  ],
  units: auditedUnits("qwen3-vl", [
    {
      id: "appendix-qwen3-vl-f1", kind: "figure", page: 3, status: "excluded",
      locator: "图 1 · 特征接入和视觉塔",
      reason: "该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t1", kind: "table", page: 4, status: "already-covered",
      locator: "表 1 · S0–S3 预训练预算和窗口",
      reason: "已有准确 token、冻结对象和长度。",
      detailIds: [], priorCoverage: ["qwen-vl-stage-gates"],
    },
    {
      id: "appendix-qwen3-vl-t2", kind: "table", page: 15, status: "excluded",
      locator: "表 2 · 235B 视觉任务",
      reason: "发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t3", kind: "table", page: 16, status: "excluded",
      locator: "表 3 · 中型视觉模型",
      reason: "发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-f2", kind: "figure", page: 17, status: "excluded",
      locator: "图 2 · 自建多语 OCR 测试",
      reason: "自建多语言 OCR 的发布版分语种汇总。自建题集与公共文档问答不是同一测试协议，课程使用原文的标注数据构造条件。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t4", kind: "table", page: 18, status: "excluded",
      locator: "表 4 · 小型视觉模型",
      reason: "发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t5", kind: "table", page: 21, status: "excluded",
      locator: "表 5 · 235B 指令版文本任务",
      reason: "发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t6", kind: "table", page: 22, status: "excluded",
      locator: "表 6 · 235B 思考版文本任务",
      reason: "发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t7", kind: "table", page: 22, status: "excluded",
      locator: "表 7 · 中型指令版文本任务",
      reason: "发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t8", kind: "table", page: 23, status: "excluded",
      locator: "表 8 · 中型思考版文本任务",
      reason: "发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t9", kind: "table", page: 23, status: "excluded",
      locator: "表 9 · 小型指令版文本任务",
      reason: "发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t10", kind: "table", page: 24, status: "excluded",
      locator: "表 10 · 小型思考版文本任务",
      reason: "发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-t11", kind: "table", page: 24, status: "already-covered",
      locator: "表 11 · 视觉塔对照",
      reason: "已有相同 1.7B 底座和 1.5T 训练量下的视觉塔对照。",
      detailIds: [], priorCoverage: ["audit-dsq-q3vl-vision-encoder-control"],
    },
    {
      id: "appendix-qwen3-vl-t12", kind: "table", page: 24, status: "already-covered",
      locator: "表 12 · DeepStack 开关",
      reason: "已有同预算 15B-A2B 小跑和 InfoVQA、DocVQA、TVQA、均分。",
      detailIds: [], priorCoverage: ["audit-dsq-q3vl-deepstack-control"],
    },
    {
      id: "appendix-qwen3-vl-f3", kind: "figure", page: 25, status: "added",
      locator: "图 3 · 长视频插针的长度与深度",
      reason: "训练窗内与 YaRN 外推的单帧检索分开验收",
      detailIds: ["appendix-qwen3-vl-video-needle"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-s3-2-3", kind: "section", page: 6, status: "added",
      locator: "§3.2.3 · 文档解析的两种标注格式",
      reason: "同一文档的 HTML 与 Markdown 监督边界不同",
      detailIds: ["appendix-qwen3-vl-document-schema"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-s3-2-5", kind: "section", page: 7, status: "added",
      locator: "§3.2.5 · 3D 定位监督与相机参考系",
      reason: "三维框需要相机坐标和九个自由度",
      detailIds: ["appendix-qwen3-vl-camera-frames"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-s4-2-1", kind: "section", page: 10, status: "added",
      locator: "§4.2.1 · SFT 的样本混合、轮次与长度",
      reason: "指令样本比例与两轮 SFT 的长度课程",
      detailIds: ["appendix-qwen3-vl-sft-mix"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-a", kind: "appendix-section", page: 33, status: "excluded",
      locator: "附录 A · 评测清单",
      reason: "列出任务分类与文献，不单独重复正文同一组成绩。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-1", kind: "appendix-section", page: 34, status: "excluded",
      locator: "附录 B.1 · STEM 与谜题",
      reason: "按基准区分短选项与分步推理，未另构造一组训练实验。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-2", kind: "appendix-section", page: 35, status: "excluded",
      locator: "附录 B.2 · 通用 VQA",
      reason: "答案提示属于复跑模板，保留在附录。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-3", kind: "appendix-section", page: 36, status: "excluded",
      locator: "附录 B.3 · 对齐评测",
      reason: "HallusionBench 是单个提示模板。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-4", kind: "appendix-section", page: 36, status: "excluded",
      locator: "附录 B.4 · 文档理解",
      reason: "题目文本和选择题作答格式用于复跑，与标注语料分开。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-5", kind: "appendix-section", page: 37, status: "added",
      locator: "附录 B.5 · 二维及三维定位",
      reason: "三维框需要相机坐标和九个自由度",
      detailIds: ["appendix-qwen3-vl-camera-frames"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-6", kind: "appendix-section", page: 37, status: "excluded",
      locator: "附录 B.6 · 空间推理",
      reason: "逐任务开闭问答格式留在附录。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-7", kind: "appendix-section", page: 38, status: "excluded",
      locator: "附录 B.7 · 多图",
      reason: "多图问答输入示例，未变更模型结构。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-8", kind: "appendix-section", page: 38, status: "added",
      locator: "附录 B.8 · 视频理解",
      reason: "同一个教学视频的末帧在不同测试中有不同作用",
      detailIds: ["appendix-qwen3-vl-video-questions"], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-9", kind: "appendix-section", page: 40, status: "excluded",
      locator: "附录 B.9 · 带工具的感知",
      reason: "提示给出裁剪工具及图像索引，属于发布版评估。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-10", kind: "appendix-section", page: 41, status: "excluded",
      locator: "附录 B.10 · 代码",
      reason: "按任务规定图像到代码输出格式。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen3-vl-ab-11", kind: "appendix-section", page: 42, status: "added",
      locator: "附录 B.11 · GUI 动作",
      reason: "屏幕点击工具接收左上角原点的像素坐标",
      detailIds: ["appendix-qwen3-vl-gui-pixels"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["视觉针测试只覆盖显著单帧；缺少细小短时动作、多跳视频推理在 1M 的对照。SFT 的长/短重采样比例及各模态有效监督 token 未给。"],
  coverageNote: "核对第 3–13 页方法、14–25 页实验，附录 A（第 33 页）和 B.1–B.11（34–42 页）。阅读表 1–12、图 1–3，核对长视频热图、消融表及推理提示的坐标与时间格式。",
}

const qwen35_omni: AppendixPaperPatch = {
  sourceId: "qwen35-omni",
  chapterIds: ["audio", "speech", "omni", "systems", "evaluation"],
  details: [
    {
      id: "appendix-qwen35-omni-aut-window",
      topic: "音频编码器的动态窗口服务两种读法",
      content: "AuT 训练时动态改变注意力窗口，以兼顾实时预填充缓存和离线音频理解。正文没有披露 3.5 这一代的窗口范围。",
      whyItMatters: "编码输出的帧率决定单位时间的位置数，而能读取多远由注意力窗口决定；两者需独立验证。",
      scope: "3.5 代 AuT 编码器独立训练，与 Thinker 分模态 token 投入分账",
      kind: "reported",
      newContribution: "从已有语言比例与编码速率补到训练时可变的可见上下文。",
      priorCoverage: ["audit-dsq-q35omni-aut-language-mix"],
      evidence: [{"sourceId": "qwen35-omni", "page": 4, "locator": "图 3 · AuT 的训练与推理窗口"}],
    },
    {
      id: "appendix-qwen35-omni-paired-distill",
      topic: "让同一查询的文字条件指导音频条件",
      content: "Thinker 后训练先从领域教师蒸馏，再对成对的音频/文字查询，在文字条件下生成回答，以它为对应音频条件的目标，缩小音频交互的表达和完成任务差距。",
      whyItMatters: "训练对必须保持语义一致；对依赖语气或声音环境的任务，文本条件可能无法提供完整答案。",
      scope: "§4.1 的 Thinker 后训练，论文称 on-policy distillation；不是 Talker 的 64K CPT",
      kind: "reported",
      newContribution: "补入 Thinker 的配对方向与监督来源，以区分相邻的语音生成阶段。",
      priorCoverage: ["audit-dsq-q35omni-talker-cpt-captioning"],
      evidence: [{"sourceId": "qwen35-omni", "page": 8, "locator": "§4.1 · Thinker 的跨模态后训练蒸馏"}],
    },
    {
      id: "appendix-qwen35-omni-cer-wer",
      topic: "FLEURS 表中斜体语种按字、其余按词算错",
      content: "附录表 13 对斜体语种采用 CER。Plus 的中文为 2.9% CER、粤语 2.2% CER，英语为 3.2% WER、乌尔都语 20.8% WER。",
      whyItMatters: "词分隔和书写系统影响计数单位。横向比较前要确认替换、删除和插入是在字还是词上累计。",
      scope: "FLEURS test；均越低越好，但 WER 与 CER 的分母不同",
      kind: "reported",
      newContribution: "把附录字体编码的单位恢复为显式字段，保留低错与高错切片。",
      priorCoverage: ["audit-dsq-q35omni-aut-language-mix"],
      evidence: [{"sourceId": "qwen35-omni", "page": 25, "locator": "附录 8.1 · 多语言转写与定向翻译"}, {"sourceId": "qwen35-omni", "page": 26, "locator": "表 13 · FLEURS ASR 分语言"}],
    },
    {
      id: "appendix-qwen35-omni-translation-directions",
      topic: "翻译同一语种也需要标注音频源和目标文字",
      content: "在 FLEURS，Plus 的英语音频→粤语文本为 40.1 BLEU，粤语音频→英语文本为 30.3；中文→粤语为 36.7，粤语→中文为 36.8。",
      whyItMatters: "一条语言名称无法标明模型做的是听辨还是生成。按方向拆分后才能定位失败链路。",
      scope: "表 14 和 15，xx→en/zh 和 en/zh→xx 的分向 BLEU；原表称 Chinese。",
      kind: "reported",
      newContribution: "同语言对双向交叉读表；保留源/目标和任务单位，无跨方向平均。",
      priorCoverage: ["audit-dsq-q35omni-aut-language-mix"],
      evidence: [{"sourceId": "qwen35-omni", "page": 27, "locator": "表 14 · FLEURS 从英/中翻出"}, {"sourceId": "qwen35-omni", "page": 28, "locator": "表 15 · FLEURS 翻入英/中"}],
    },
    {
      id: "appendix-qwen35-omni-latency-path",
      topic: "同一 Plus 配置的并发与关键路径",
      content: "理论首包表中 Plus 从 1 到 8 并发，音频/视频整体延迟由 435/651 ms 到 955/1,980 ms。ARIA 将文本与语音交织调度，作者注明整体时延沿首个可播放包的关键路径统计。",
      whyItMatters: "多个模块能重叠工作，行延迟直接相加会重复计算；吞吐上升也不保证单请求更快。",
      scope: "内部 vLLM，MTP 与声码器启用 torch.compile 和 CUDA Graph；Plus/Flash 的部署资源和并行策略不同",
      kind: "reported",
      newContribution: "在已有单请求首包之外补入 8 并发同型号行与关键路径计时边界。",
      priorCoverage: ["qwen-omni-hybrid-attention", "qwen-omni-talker-rvq"],
      evidence: [{"sourceId": "qwen35-omni", "page": 6, "locator": "表 2 · 并发与首个可播放包"}],
    },
    {
      id: "appendix-qwen35-omni-talker-voice-condition",
      topic: "Talker 的音色提示可以同时容纳文字与声码",
      content: "Talker 配备独立 system prompt，用文字描述与 codec 序列规定目标声线。它还读取历史文本、多模态表示及当前轮已经流出的文字，以调整韵律、音量和情绪。",
      whyItMatters: "多轮语音数据既要指定说话内容，也要保留当时可见的声线条件和历史。",
      scope: "§2.4 Talker 的条件输入，零样本或受控语音合成；不是语音理解端的 ASR 标签",
      kind: "reported",
      newContribution: "在已有 ARIA 前缀约束外补入指定说话风格的输入通道。",
      priorCoverage: ["qwen-omni-talker-rvq", "audit-dsq-q35omni-talker-cpt-captioning"],
      evidence: [{"sourceId": "qwen35-omni", "page": 5, "locator": "§2.4 · Talker 音色条件和上下文"}],
    },
  ],
  takeaways: [
    {
      idea: "为多语音频评测建立方向与评分单位清单",
      whenToUse: "需要验收某种语言上线时。",
      howToApply: "每行保存音频源语、目标文字、转写或翻译、语料划分及 WER/CER/BLEU；按部署方向选题。",
      howToCheck: "用同一句双语内容分别发起两个方向，对照附录指标和真实失败类别。",
      limit: "语言对的训练量和难度不等，双向 BLEU 差异不能单独归因于编码器。",
      evidence: [{"sourceId": "qwen35-omni", "page": 26, "locator": "表 13 · FLEURS ASR 分语言"}, {"sourceId": "qwen35-omni", "page": 27, "locator": "表 14 · FLEURS 从英/中翻出"}, {"sourceId": "qwen35-omni", "page": 28, "locator": "表 15 · FLEURS 翻入英/中"}],
    },
  ],
  units: auditedUnits("qwen35-omni", [
    {
      id: "appendix-qwen35-omni-f1", kind: "figure", page: 2, status: "excluded",
      locator: "图 1 · 模态应用总览",
      reason: "该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-f2", kind: "figure", page: 3, status: "already-covered",
      locator: "图 2 · Thinker 与 Talker",
      reason: "原有条目覆盖 ARIA 与混合注意力。",
      detailIds: [], priorCoverage: ["qwen-omni-talker-rvq", "qwen-omni-hybrid-attention"],
    },
    {
      id: "appendix-qwen35-omni-f3", kind: "figure", page: 4, status: "added",
      locator: "图 3 · AuT 的训练与推理窗口",
      reason: "音频编码器的动态窗口服务两种读法",
      detailIds: ["appendix-qwen35-omni-aut-window"], priorCoverage: ["audit-dsq-q35omni-aut-language-mix", "qwen-omni-time-alignment"],
    },
    {
      id: "appendix-qwen35-omni-t1", kind: "table", page: 5, status: "already-covered",
      locator: "表 1 · 组件与首包",
      reason: "已有 Plus 单请求音频/视频端到端时延。",
      detailIds: [], priorCoverage: ["qwen-omni-talker-rvq"],
    },
    {
      id: "appendix-qwen35-omni-t2", kind: "table", page: 6, status: "added",
      locator: "表 2 · 并发与首个可播放包",
      reason: "同一 Plus 配置的并发与关键路径",
      detailIds: ["appendix-qwen35-omni-latency-path"], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t3", kind: "table", page: 7, status: "excluded",
      locator: "表 3 · 支持语言与任务方向",
      reason: "发布端文本、语音输入及输出覆盖按不同任务计数，不能当作全部语言均有等量训练数据。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t4", kind: "table", page: 10, status: "excluded",
      locator: "表 4 · 文本任务",
      reason: "发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t5", kind: "table", page: 11, status: "excluded",
      locator: "表 5 · 语音任务",
      reason: "发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t6", kind: "table", page: 12, status: "excluded",
      locator: "表 6 · 视觉任务",
      reason: "发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t7", kind: "table", page: 13, status: "excluded",
      locator: "表 7 · 音视频联合任务",
      reason: "发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t8", kind: "table", page: 13, status: "excluded",
      locator: "表 8 · 零样本合成",
      reason: "零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t9", kind: "table", page: 14, status: "excluded",
      locator: "表 9 · 多语合成",
      reason: "零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t10", kind: "table", page: 14, status: "excluded",
      locator: "表 10 · 内部多语合成",
      reason: "零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t11", kind: "table", page: 15, status: "excluded",
      locator: "表 11 · 跨语音色合成",
      reason: "零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t12", kind: "table", page: 16, status: "excluded",
      locator: "表 12 · 定制音色合成",
      reason: "零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。",
      detailIds: [], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t13", kind: "table", page: 26, status: "added",
      locator: "表 13 · FLEURS ASR 分语言",
      reason: "FLEURS 表中斜体语种按字、其余按词算错",
      detailIds: ["appendix-qwen35-omni-cer-wer"], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t14", kind: "table", page: 27, status: "added",
      locator: "表 14 · FLEURS 从英/中翻出",
      reason: "翻译同一语种也需要标注音频源和目标文字",
      detailIds: ["appendix-qwen35-omni-translation-directions"], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-t15", kind: "table", page: 28, status: "added",
      locator: "表 15 · FLEURS 翻入英/中",
      reason: "翻译同一语种也需要标注音频源和目标文字",
      detailIds: ["appendix-qwen35-omni-translation-directions"], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-s4-1", kind: "section", page: 8, status: "added",
      locator: "§4.1 · Thinker 的跨模态后训练蒸馏",
      reason: "让同一查询的文字条件指导音频条件",
      detailIds: ["appendix-qwen35-omni-paired-distill"], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-a8-1", kind: "appendix-section", page: 25, status: "added",
      locator: "附录 8.1 · 多语言转写与定向翻译",
      reason: "FLEURS 表中斜体语种按字、其余按词算错",
      detailIds: ["appendix-qwen35-omni-cer-wer"], priorCoverage: [],
    },
    {
      id: "appendix-qwen35-omni-s2-4", kind: "section", page: 5, status: "added",
      locator: "§2.4 · Talker 音色条件和上下文",
      reason: "Talker 的音色提示可以同时容纳文字与声码",
      detailIds: ["appendix-qwen35-omni-talker-voice-condition"], priorCoverage: [],
    },
  ]),
  remainingQuestions: ["AuT 动态窗口训练未给该代窗口尺寸/采样频率；报告也未逐语言给配对训练量或 Plus 与 Flash 等部署资源的实测时延。"],
  coverageNote: "复核第 3–9 页组件、预训练和后训练，第 10–16 页结果，以及附录 §8.1 与逐语言表 13–15（第 25–28 页）；核对正文表 1–12、图 1–3。",
}

const comparisons: ComparisonChart[] = [
  {
    "id": "appendix-qwen-student-branches",
    "title": "同一个 8B 学生继续训练，花了多少 GPU 时？",
    "question": "从同一离线蒸馏检查点出发，两种后训练怎样改变多次采样能解出的题？",
    "principle": "同一个起点消除初始能力差异。按追加分支记账，教师生成或共同起点的历史成本仍需另列。",
    "reading": "切换 GPU 时与 AIME 的 pass@64；起点的 GPU 时保持空缺。",
    "caution": "对照只覆盖数学和代码查询，每个分支的训练方法与实际计算量同时改变。",
    "chapterIds": [
      "optimization",
      "evaluation",
      "recipes"
    ],
    "domains": [
      "optimization",
      "evaluation"
    ],
    "kind": "post-training",
    "experiment": {
      "sourceId": "qwen3",
      "stage": "8B 后训练分支",
      "changed": "后续采用 RL 或在线蒸馏",
      "heldConstant": "相同离线蒸馏 8B 起点，数学/代码查询范围，AIME pass@64",
      "notControlled": "训练预算不等；未分解教师、数据生产与共同起点成本。"
    },
    "metrics": [
      {
        "id": "gpu",
        "label": "追加 GPU 时",
        "unit": "GPU·h",
        "direction": "lower"
      },
      {
        "id": "a24",
        "label": "AIME 2024 pass@64",
        "unit": "%",
        "direction": "higher"
      },
      {
        "id": "a25",
        "label": "AIME 2025 pass@64",
        "unit": "%",
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "start",
        "label": "离线蒸馏起点",
        "scope": "报告未给该阶段 GPU 时",
        "values": {
          "gpu": null,
          "a24": 90,
          "a25": 83.3
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen3",
            "page": 21,
            "locator": "表 21 · 8B 后训练分支"
          }
        ]
      },
      {
        "id": "rl",
        "label": "追加强化学习",
        "scope": "同一 8B 起点，额外 RL",
        "values": {
          "gpu": 17920,
          "a24": 90,
          "a25": 83.3
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen3",
            "page": 21,
            "locator": "表 21 · 8B 后训练分支"
          }
        ]
      },
      {
        "id": "opd",
        "label": "追加在线蒸馏",
        "scope": "同一 8B 起点，在学生轨迹上对齐教师",
        "values": {
          "gpu": 1800,
          "a24": 93.3,
          "a25": 86.7
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen3",
            "page": 21,
            "locator": "表 21 · 8B 后训练分支"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-qwen-talker-dpo",
    "title": "Talker 偏好训练改善了哪些读音？",
    "question": "把文字说准和把声音说像，会在同一个检查点变好吗？",
    "principle": "内容一致性通过转写错误率衡量，音色相似性使用独立指标。对同一组条件配对读数，才能看到语音生成的取舍。",
    "reading": "先看 test-hard 的 WER，再切到相似度或普通中文子集；两种单位和方向分别显示。",
    "caution": "表中只有阶段端点，未给训练计算量或逐项奖励消融。这组结果适合判断该评测条件下的内容与音色取舍，不能据此确定某一个奖励项的独立贡献，也不能推算单位算力收益。",
    "chapterIds": [
      "speech",
      "omni",
      "evaluation"
    ],
    "domains": [
      "evaluation",
      "architecture"
    ],
    "kind": "post-training",
    "experiment": {
      "sourceId": "qwen25-omni",
      "stage": "Talker 零样本语音生成",
      "changed": "从 ICL 检查点追加语音偏好训练",
      "heldConstant": "同一 7B 系统、SEED 数据集和零样本协议",
      "notControlled": "训练量、两个奖励的独立影响及误差区间未逐项控制。"
    },
    "metrics": [
      {
        "id": "hard",
        "label": "SEED test-hard 词错率",
        "unit": "%",
        "direction": "lower"
      },
      {
        "id": "zh",
        "label": "SEED test-zh 词错率",
        "unit": "%",
        "direction": "lower"
      },
      {
        "id": "similar",
        "label": "SEED test-hard 说话人相似度",
        "unit": "相似度",
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "icl",
        "label": "ICL",
        "scope": "Talker 语音续写后，尚未做偏好训练",
        "values": {
          "hard": 7.97,
          "zh": 1.7,
          "similar": 0.747
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen25-omni",
            "page": 13,
            "locator": "表 9 · 零样本语音合成"
          }
        ]
      },
      {
        "id": "rl",
        "label": "RL",
        "scope": "相同语音评测，Talker 偏好训练后",
        "values": {
          "hard": 6.54,
          "zh": 1.42,
          "similar": 0.752
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen25-omni",
            "page": 13,
            "locator": "表 9 · 零样本语音合成"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-qwen-early-audio",
    "title": "早期加入音频后，哪些原有能力回落？",
    "question": "同期 30A3 基座在相等计算量下，视觉文档、现实图和视频能一起保持吗？",
    "principle": "混入音频后测试同一份旧任务，可以发现正迁移与退步。逐项约束比设一个混合平均门槛更能保护重要用途。",
    "reading": "按表 16 的 Base 行读取四项图像或视频指标，另列同表的多语代码生成；纯文本基线的视觉列保持空缺。",
    "caution": "这是一组匹配的 30A3 检查点，不能据此外推所有规模或推断音频中哪个子域产生了影响。",
    "chapterIds": [
      "omni",
      "evaluation",
      "multimodal-recipes"
    ],
    "domains": [
      "data",
      "evaluation",
      "architecture"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "qwen3-omni",
      "stage": "早期模态联合预训练，202507 Base 对照",
      "changed": "比较文本基线、视觉基线（表头 Qwen3-VL）与加入音频/视听数据的 Omni",
      "heldConstant": "同期同规格 30A3、等 FLOPs 与日程；已有模态数据一致，按采样比匹配有效轮次、批量和学习率日程",
      "notControlled": "作者未给各指标区间、单一音频子域消融或其他规模对照。"
    },
    "metrics": [
      {
        "id": "real",
        "label": "RealWorldQA 平均得分",
        "unit": "分",
        "direction": "higher"
      },
      {
        "id": "mv",
        "label": "MVBench 得分",
        "unit": "分",
        "direction": "higher"
      },
      {
        "id": "info",
        "label": "InfoVQA test 得分",
        "unit": "分",
        "direction": "higher"
      },
      {
        "id": "lv",
        "label": "LVBench 得分",
        "unit": "分",
        "direction": "higher"
      },
      {
        "id": "code",
        "label": "MultiPL-E 得分",
        "unit": "分",
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "text",
        "label": "Qwen3 Base",
        "scope": "纯文本基线；视觉未测",
        "values": {
          "real": null,
          "mv": null,
          "info": null,
          "lv": null,
          "code": 65.75
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "page": 15,
            "locator": "表 16 · 同期 Base 的早期模态混合"
          }
        ]
      },
      {
        "id": "vl",
        "label": "Qwen3-VL Base",
        "scope": "作者称视觉基线，表头为 Qwen3-VL；本表未报告代码",
        "values": {
          "real": 73.98,
          "mv": 71.87,
          "info": 81.17,
          "lv": 48.61,
          "code": null
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "page": 15,
            "locator": "表 16 · 同期 Base 的早期模态混合"
          }
        ]
      },
      {
        "id": "omni",
        "label": "Qwen3-Omni Base",
        "scope": "通过采样配平旧模态，加音频及音视频",
        "values": {
          "real": 71.89,
          "mv": 69.5,
          "info": 83.31,
          "lv": 51.07,
          "code": 64.79
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "page": 15,
            "locator": "表 16 · 同期 Base 的早期模态混合"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-qwen-vl-sft-counts",
    "title": "图文指令数据中，有多少条纯文本和多模态样本？",
    "question": "两代 VL 的指令集合按条数如何构成？",
    "principle": "同一份 SFT 数据可以按条数、输入位置或有效回答位置计量。表格只换算论文给出的条数比例；含图条目可能需要更多输入位置。",
    "reading": "各行总样本量为原文约数；纯文本与多模态条数按原文比例乘总量，结果也取近似。",
    "caution": "仅比较 SFT 数据的组成。模型、实际序列长度、训练轮次与数据难度均可能不同；无法由条数推算 FLOPs、主干预训练量或两代能力差。",
    "chapterIds": [
      "multimodal-recipes",
      "data",
      "training-step"
    ],
    "domains": [
      "data",
      "context"
    ],
    "kind": "post-training",
    "experiment": {
      "sourceId": "qwen3-vl",
      "stage": "发布版 SFT 数据集合",
      "changed": "比较 2.5-VL 与 3-VL 的多模态/纯文本条目数",
      "heldConstant": "计数单位统一为百万条 SFT 样本，多模态口径均含图文及视频文本",
      "notControlled": "不同代模型、去重、序列长度、单例监督密度与训练轮次未对齐。"
    },
    "metrics": [
      {
        "id": "all",
        "label": "总样本（原文约数）",
        "unit": "百万条",
        "direction": "descriptive"
      },
      {
        "id": "text",
        "label": "纯文本（按比例估算）",
        "unit": "百万条",
        "direction": "descriptive"
      },
      {
        "id": "mm",
        "label": "图文或视频文本（按比例估算）",
        "unit": "百万条",
        "direction": "descriptive"
      }
    ],
    "rows": [
      {
        "id": "vl25",
        "label": "Qwen2.5-VL SFT",
        "scope": "约 2M 条，各 50%；估算 2×0.5",
        "values": {
          "all": 2,
          "text": 1,
          "mm": 1
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen25-vl",
            "page": 9,
            "locator": "§2.3.1 · 监督微调的数据构成"
          }
        ]
      },
      {
        "id": "vl3",
        "label": "Qwen3-VL SFT",
        "scope": "约 1.2M 条，纯文本 1/3，图文及视频文本 2/3",
        "values": {
          "all": 1.2,
          "text": 0.4,
          "mm": 0.8
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "page": 10,
            "locator": "§4.2.1 · SFT 的样本混合、轮次与长度"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-qwen-q1-inference-steps",
    "title": "固定初代 7B 权重，逐项叠加长窗推理方法",
    "question": "长度越过训练窗口后，三次设置变更分别改变多少困惑度？",
    "principle": "逐步施加的开关测量条件增量。先将训练窗口内的读数作为检查，再比较同长度的四个配置。",
    "reading": "依次切换长度。16K 原始值很大，查看表里的精确数值才能分辨已启用动态 NTK 后的细小改进。",
    "caution": "同一 arXiv 语料上的困惑度衡量下一词预测。结果不能替代业务检索、长指令遵循或延迟测量，表中也没有独立打开所有开关的全因子实验。",
    "chapterIds": [
      "architecture",
      "evaluation",
      "recipes"
    ],
    "domains": [
      "context",
      "architecture",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "qwen1",
      "stage": "冻结初代基座后的推理外推",
      "changed": "顺次开启动态 NTK、LogN 和窗口注意力",
      "heldConstant": "相同 7B 权重、arXiv 文本、每列相同推理长度与 PPL 口径",
      "notControlled": "未做所有组合、下游任务或延迟的对照，不能分离交互效应。"
    },
    "metrics": [
      {
        "id": "p8",
        "label": "8,192 token 困惑度",
        "unit": "PPL",
        "direction": "lower"
      },
      {
        "id": "p16",
        "label": "16,384 token 困惑度",
        "unit": "PPL",
        "direction": "lower"
      },
      {
        "id": "p2",
        "label": "2,048 token 困惑度",
        "unit": "PPL",
        "direction": "lower"
      }
    ],
    "rows": [
      {
        "id": "base",
        "label": "原始推理",
        "scope": "训练窗 2,048；未启用扩展",
        "values": {
          "p8": 469.81,
          "p16": 2645.09,
          "p2": 3.78
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen1",
            "page": 9,
            "locator": "表 3 · 推理外推组合"
          }
        ]
      },
      {
        "id": "ntk",
        "label": "动态 NTK",
        "scope": "改变位置插值",
        "values": {
          "p8": 3.66,
          "p16": 5.71,
          "p2": 3.78
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen1",
            "page": 9,
            "locator": "表 3 · 推理外推组合"
          }
        ]
      },
      {
        "id": "logn",
        "label": "动态 NTK＋LogN",
        "scope": "在动态 NTK 上添加 LogN",
        "values": {
          "p8": 3.56,
          "p16": 4.62,
          "p2": 3.78
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen1",
            "page": 9,
            "locator": "表 3 · 推理外推组合"
          }
        ]
      },
      {
        "id": "window",
        "label": "再加窗口注意力",
        "scope": "保持前两项设置，再增加分层窗口",
        "values": {
          "p8": 3.49,
          "p16": 4.32,
          "p2": 3.78
        },
        "organization": "qwen",
        "evidence": [
          {
            "sourceId": "qwen1",
            "page": 9,
            "locator": "表 3 · 推理外推组合"
          }
        ]
      }
    ]
  }
]

export const packageData: AppendixPackage = {
  papers: [qwen2_audio, qwen1, qwen2, qwen25, qwen3, qwen25_omni, qwen3_omni, qwen25_vl, qwen3_vl, qwen35_omni],
  comparisons,
  lessonSections: {
  "evaluation": [
    {
      "title": "删掉重合题后，分数为什么可能更高？",
      "body": "筛查首先改变的是考卷。Qwen2 用严格的连续片段匹配标记了 HumanEval 的四分之三，同一 7B 模型在原集和剩余题上得到不同成绩。剩余题可能更容易，常见代码模板也可能造成命中。要判断训练记忆的影响，应保留被删的数目和题目特征，给固定模型重跑可比较的题组，并记录匹配发生在题干、模板还是答案。",
      "level": "engineering",
      "example": "教学示例：假设 100 道题删去 75 道，余下 25 道多答对 1 道就改变 4 个百分点，报告时把这个分母写在分数旁。",
      "evidence": [
        {
          "sourceId": "qwen2",
          "page": 19,
          "locator": "表 15 · 严格重叠测试子集"
        }
      ]
    }
  ],
  "speech": [
    {
      "title": "从模型产出声码到用户听见第一段声音",
      "body": "流式服务的首包取决于可以播放的最早时刻。Qwen2.5-Omni 的 DiT 会让当前声码块看前两块和后一块。即便语言模型已经输出回复，声码器也要等一个未来块才能合成当前块。拆分延迟时应同时记录输入接收、首个声码就绪、未来块就绪及波形送出，才能分清是预填充慢、合成慢还是等待必要上下文。",
      "level": "engineering",
      "example": "教学示例：若教学系统每个声码块对应 80 ms，单块前视会增加约一块的等待；80 ms 是示例设定，原报告没有给该块的固定时长。",
      "evidence": [
        {
          "sourceId": "qwen25-omni",
          "page": 5,
          "locator": "图 4 · DiT 波形解码注意力窗口"
        },
        {
          "sourceId": "qwen25-omni",
          "page": 7,
          "locator": "§4.3 · Talker 的偏好对与音色适配"
        }
      ]
    }
  ],
  "video": [
    {
      "title": "长视频评测的帧数和 token 是两笔预算",
      "body": "从视频均匀取样只有在所需事件真正落入采样帧时才可能定位它。Qwen2.5-VL 的视频评测同时限制帧数和视觉 token。把帧数拉高会迫使一部分帧分到更少的视觉位置，把分辨率拉高又会减少可观察的时间点。比较模型时，保留输入时长、实际取到的帧和视觉位置，再用预测区间与标注区间的交并比判断边界偏差。",
      "level": "engineering",
      "example": "教学示例：若示例把 24,576 个视觉位置均分给 768 帧，每帧预算为 32 个位置；这是均摊算术，实际输入按视频形状决定。",
      "evidence": [
        {
          "sourceId": "qwen25-vl",
          "page": 14,
          "locator": "表 8 · 视频预算与定位"
        }
      ]
    }
  ],
  "bridges": [
    {
      "title": "让同一个位置经过训练标签和执行器之后仍然对得上",
      "body": "二维图像的一个框、三维相机里的一个框以及屏幕上的一次点击，都可以用数字表示。它们的原点、量纲、字段含义却各有约定。Qwen3-VL 先把多来源三维标注变换到虚拟相机参考系，评测读取中心、三轴尺寸和姿态；桌面工具则根据当前屏幕宽高接收像素位置。数据加载器要保存每次缩放、裁剪及参考系，才能把预测准确变回动作。",
      "level": "engineering",
      "example": "教学示例：给 1,920×1,080 屏幕上的中心点做往返测试，屏幕坐标应回到约 (960,540)；同一测试不适用于三维中心深度。",
      "evidence": [
        {
          "sourceId": "qwen3-vl",
          "page": 7,
          "locator": "§3.2.5 · 3D 定位监督与相机参考系"
        },
        {
          "sourceId": "qwen3-vl",
          "page": 37,
          "locator": "附录 B.5 · 二维及三维定位"
        },
        {
          "sourceId": "qwen3-vl",
          "page": 42,
          "locator": "附录 B.11 · GUI 动作"
        }
      ]
    }
  ],
  "multimodal-recipes": [
    {
      "title": "比较多模态指令集合时，先写下分母",
      "body": "两代 Qwen-VL 报告把微调数据按样本条数计量。Qwen2.5-VL 约两百万条，图文或视频文本与纯文本各半；Qwen3-VL 约一百二十万条，多模态占三分之二。同一输入里图像可能挤占许多上下文位置，而要预测的回答依然很短。要核算训练成本和监督强度，还须分别统计视觉位置、文本位置和参加损失的目标位置，并记录每轮如何抽样。",
      "level": "engineering",
      "example": "教学示例：按原文约数换算，后一代多模态占比更高，但样本数约 80 万，前一代约 100 万。两数均为估算，不能拿来代替训练 token。",
      "evidence": [
        {
          "sourceId": "qwen3-vl",
          "page": 10,
          "locator": "§4.2.1 · SFT 的样本混合、轮次与长度"
        },
        {
          "sourceId": "qwen25-vl",
          "page": 9,
          "locator": "§2.3.1 · 监督微调的数据构成"
        }
      ]
    }
  ],
  "audio": [
    {
      "title": "同一种语言需要几种不同的验收？",
      "body": "用户说粤语并要求中文字幕，与用户说中文并要求粤语字幕，考察不同方向。Qwen3.5-Omni 的附录把语音转写和定向翻译分表，并对若干语言按字符计算错率；例如粤语转写比较字符，英语转写比较词。设计评测集时，先写输入语音与目标文本，再选指标并保留归一化规则，便于判断问题出在听错内容、转写形式或目标语表达。",
      "level": "engineering",
      "example": "教学示例：若示例转写含 20 个参考字符、发生 2 次字符替换，CER 为 10%；改做英译时应重新配英文参考译文和翻译指标。",
      "evidence": [
        {
          "sourceId": "qwen35-omni",
          "page": 26,
          "locator": "表 13 · FLEURS ASR 分语言"
        },
        {
          "sourceId": "qwen35-omni",
          "page": 27,
          "locator": "表 14 · FLEURS 从英/中翻出"
        },
        {
          "sourceId": "qwen35-omni",
          "page": 28,
          "locator": "表 15 · FLEURS 翻入英/中"
        }
      ]
    }
  ]
}
}
