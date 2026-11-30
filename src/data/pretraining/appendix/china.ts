import type { AppendixPackage } from './types'

export const packageData: AppendixPackage = {
  papers: [
    {
      sourceId: "glm-infilling",
      chapterIds: ["objectives", "architecture", "training-step"],
      details: [
        {
          id: "appendix-china-glm-infilling-order",
          topic: "恢复多个空白时，固定次序的代价",
          content: "把多个缺口固定为从左往右恢复，COPA 准确率从 76.0 降到 61.0，RTE 从 74.0 降到 54.5。ReCoRD F1 却从 81.7 到 82.0。",
          whyItMatters: "应逐任务检验生成顺序是否在训练时形成捷径。",
          scope: "GLM Large 预训练设计变体，经微调后评 SuperGLUE 开发集。",
          kind: "reported",
          evidence: [{"sourceId": "glm-infilling", "page": 8, "locator": "§3.4 表 6 · GLM Large / −shuffle spans"}],
          newContribution: "旧课解释为什么打乱，此处补回取消打乱的实测以及反向变化的一项。",
          priorCoverage: ["glm-blank-mask"]
        },
        {
          id: "appendix-china-glm-infilling-sentinels",
          topic: "每个缺口使用独立标记的反例",
          content: "改用不同 sentinel 后，COPA 为 69.0，低于统一 MASK 的 76.0；RTE 从 74.0 升至 77.3。作者推测不同标记会消耗容量，但没有直接测量容量。",
          whyItMatters: "表中的反向任务限制了对统一标记的泛化结论。",
          scope: "GLM Large 同表的预训练消融，后续评价为开发集。",
          kind: "reported",
          evidence: [{"sourceId": "glm-infilling", "page": 8, "locator": "§3.4 表 6 · +sentinel tokens"}],
          newContribution: "补上更换标记而保留生成方式的逐任务结果。",
          priorCoverage: ["glm-blank-mask"]
        },
        {
          id: "appendix-china-glm-infilling-readout",
          topic: "多 token 标签怎样评分",
          content: "情感题给原句加上 “It is really [MASK]”，把正、负标签映射为 good、bad；模型按标签词在空白处的预测概率排序。五个单 token 任务比较标签 logit，另三个任务把候选中各 token 的条件对数概率相加，对候选做交叉熵。表 6 对同一 GLM Large 去掉 cloze 微调后，COPA 76.0→62.0。",
          whyItMatters: "标签词被切为多段时，首 token 分数会漏掉后续条件概率。",
          scope: "监督微调与评价协议，表 6 见第 8 页。",
          kind: "reported",
          evidence: [
            {"sourceId": "glm-infilling", "page": 12, "locator": "附录 B.1 · SuperGLUE 候选打分；表 8 见第 13 页"},
            {"sourceId": "glm-infilling", "page": 8, "locator": "表 6 · −cloze finetune"},
            {"sourceId": "glm-infilling", "page": 13, "locator": "表 8 · verbalizers"},
            {"sourceId": "glm-infilling", "page": 4, "locator": "§2.3 图 3、式 (3) · 情感标签与 verbalizer"}
          ],
          newContribution: "区分改变训练目标与改变下游读出，补标签概率口径。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-infilling-recipe",
          topic: "同深度的两套不同训练日程",
          content: "Large 与 RoBERTa 型均为 24 层、宽 1024。前者批量 1024、8K 步热身至 2e−4、最多 200K 步；后者批量 8192、30K 步热身至 4e−4、最多 250K 步。",
          whyItMatters: "具有相同形状的网络仍可拥有不同曝光和更新预算，性能差不能都归因于目标。",
          scope: "原始 GLM，不适用于 130B。",
          kind: "reported",
          evidence: [{"sourceId": "glm-infilling", "page": 12, "locator": "附录 A.2 表 7 · 三种预训练配置"}],
          newContribution: "原有条目只有空白构造，补上同架构宽深下的预算差异。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-infilling-maskratio",
          topic: "遮掉更多文字以后，文本重构的成绩怎样变？",
          content: "Yahoo 测试中，GLM Large 在 10%、30%、50% 遮蔽率的 BLEU 为 87.8、64.2、38.7；训练过长文目标的 GLM Doc 对应 87.5、63.2、37.6。",
          whyItMatters: "遮蔽比例决定已知上下文的多少，测一个比例不足以代表编辑能力。",
          scope: "下游填空评测，横轴为测试遮蔽率而非预训练 15% 配方。",
          kind: "reported",
          evidence: [{"sourceId": "glm-infilling", "page": 7, "locator": "§3.3 表 5 · Yahoo infilling"}],
          newContribution: "补上同一填空任务的难度扫描与不同目标变体的轻微回落。",
          priorCoverage: ["glm-blank-mask"]
        }
      ],
      takeaways: [
        {
          idea: "同时保留固定和随机缺口顺序两组。",
          whenToUse: "准备把编辑模型用于有多个内部缺口的文本时。",
          howToApply: "两组共享原文、遮蔽比例与微调读出，仅改变恢复顺序。",
          howToCheck: "分别报告 COPA、RTE 与 ReCoRD F1，并保存波动范围。",
          limit: "原表的开发集分数还受到下游微调的影响。",
          evidence: [{"sourceId": "glm-infilling", "page": 8, "locator": "§3.4 表 6 · GLM Large / −shuffle spans"}]
        }
      ],
      units: [
        {
          id: "appendix-china-glm-infilling-t1",
          kind: "table",
          locator: "表 1 · SuperGLUE 开发集",
          page: 6,
          status: "excluded",
          reason: "SuperGLUE 开发集展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 6, "locator": "表 1 · SuperGLUE 开发集"}]
        },
        {
          id: "appendix-china-glm-infilling-t2",
          kind: "table",
          locator: "表 2 · 摘要生成",
          page: 6,
          status: "excluded",
          reason: "摘要生成展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 6, "locator": "表 2 · 摘要生成"}]
        },
        {
          id: "appendix-china-glm-infilling-t3",
          kind: "table",
          locator: "表 3 · Gigaword",
          page: 7,
          status: "excluded",
          reason: "Gigaword展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 7, "locator": "表 3 · Gigaword"}]
        },
        {
          id: "appendix-china-glm-infilling-t4",
          kind: "table",
          locator: "表 4 · SQuAD 问题生成",
          page: 7,
          status: "excluded",
          reason: "SQuAD 问题生成展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 7, "locator": "表 4 · SQuAD 问题生成"}]
        },
        {
          id: "appendix-china-glm-infilling-t5",
          kind: "table",
          locator: "表 5 · Yahoo 文本填空",
          page: 7,
          status: "added",
          reason: "本轮补录遮掉更多文字以后，文本重构的成绩怎样变？。",
          detailIds: ["appendix-china-glm-infilling-maskratio"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 7, "locator": "表 5 · Yahoo 文本填空"}]
        },
        {
          id: "appendix-china-glm-infilling-t6",
          kind: "table",
          locator: "表 6 · 目标和读出消融",
          page: 8,
          status: "added",
          reason: "本轮补录恢复多个空白时，固定次序的代价、每个缺口使用独立标记的反例、多 token 标签怎样评分。",
          detailIds: ["appendix-china-glm-infilling-order", "appendix-china-glm-infilling-sentinels", "appendix-china-glm-infilling-readout"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 8, "locator": "表 6 · 目标和读出消融"}]
        },
        {
          id: "appendix-china-glm-infilling-t7",
          kind: "table",
          locator: "表 7 · 预训练超参数",
          page: 12,
          status: "added",
          reason: "本轮补录同深度的两套不同训练日程。",
          detailIds: ["appendix-china-glm-infilling-recipe"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 12, "locator": "表 7 · 预训练超参数"}]
        },
        {
          id: "appendix-china-glm-infilling-t8",
          kind: "table",
          locator: "表 8 · 任务模板与标签词",
          page: 13,
          status: "added",
          reason: "本轮补录多 token 标签怎样评分。",
          detailIds: ["appendix-china-glm-infilling-readout"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 13, "locator": "表 8 · 任务模板与标签词"}]
        },
        {
          id: "appendix-china-glm-infilling-t9",
          kind: "table",
          locator: "表 9 · GLUE 开发集",
          page: 15,
          status: "excluded",
          reason: "GLUE 开发集展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 15, "locator": "表 9 · GLUE 开发集"}]
        },
        {
          id: "appendix-china-glm-infilling-t10",
          kind: "table",
          locator: "表 10 · SQuAD 抽取式问答",
          page: 15,
          status: "excluded",
          reason: "SQuAD 抽取式问答展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 15, "locator": "表 10 · SQuAD 抽取式问答"}]
        },
        {
          id: "appendix-china-glm-infilling-f1",
          kind: "figure",
          locator: "图 1 · 空白填充示意",
          page: 1,
          status: "already-covered",
          reason: "既有机制涵盖把文中连续片段替成占位符再自回归恢复。",
          detailIds: [],
          priorCoverage: ["glm-blank-mask"],
          evidence: [{"sourceId": "glm-infilling", "page": 1, "locator": "图 1 · 空白填充示意"}]
        },
        {
          id: "appendix-china-glm-infilling-f2",
          kind: "figure",
          locator: "图 2 · 两部分注意力与位置",
          page: 3,
          status: "already-covered",
          reason: "已有 Part A/B 可见性、缺口乱序和二维位置构造。",
          detailIds: [],
          priorCoverage: ["glm-blank-mask"],
          evidence: [{"sourceId": "glm-infilling", "page": 3, "locator": "图 2 · 两部分注意力与位置"}]
        },
        {
          id: "appendix-china-glm-infilling-f3",
          kind: "figure",
          locator: "图 3 · 情感分类模板",
          page: 4,
          status: "added",
          reason: "图示把正负情感标签映射成 good/bad，补入读出机制。原课程的 attention mask 条目没有覆盖该例。",
          detailIds: ["appendix-china-glm-infilling-readout"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 4, "locator": "图 3 · 情感分类模板"}]
        },
        {
          id: "appendix-china-glm-infilling-f4",
          kind: "figure",
          locator: "图 4 · 零样例语言建模",
          page: 7,
          status: "excluded",
          reason: "同时变化模型尺寸、生成目标和上下文可见性，语言建模与下游微调图分开。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 7, "locator": "图 4 · 零样例语言建模"}]
        },
        {
          id: "appendix-china-glm-infilling-a",
          kind: "appendix-section",
          locator: "附录 A · 预训练设置",
          page: 11,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 11, "locator": "附录 A · 预训练设置"}]
        },
        {
          id: "appendix-china-glm-infilling-a-1",
          kind: "appendix-section",
          locator: "附录 A.1 · 预训练语料",
          page: 11,
          status: "excluded",
          reason: "预训练语料的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 11, "locator": "附录 A.1 · 预训练语料"}]
        },
        {
          id: "appendix-china-glm-infilling-a-2",
          kind: "appendix-section",
          locator: "附录 A.2 · 超参数",
          page: 11,
          status: "added",
          reason: "本轮补录同深度的两套不同训练日程。",
          detailIds: ["appendix-china-glm-infilling-recipe"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 11, "locator": "附录 A.2 · 超参数"}]
        },
        {
          id: "appendix-china-glm-infilling-a-3",
          kind: "appendix-section",
          locator: "附录 A.3 · 实现",
          page: 12,
          status: "excluded",
          reason: "实现的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 12, "locator": "附录 A.3 · 实现"}]
        },
        {
          id: "appendix-china-glm-infilling-b",
          kind: "appendix-section",
          locator: "附录 B · 下游任务",
          page: 12,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 12, "locator": "附录 B · 下游任务"}]
        },
        {
          id: "appendix-china-glm-infilling-b-1",
          kind: "appendix-section",
          locator: "附录 B.1 · SuperGLUE",
          page: 12,
          status: "added",
          reason: "本轮补录多 token 标签怎样评分。",
          detailIds: ["appendix-china-glm-infilling-readout"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 12, "locator": "附录 B.1 · SuperGLUE"}]
        },
        {
          id: "appendix-china-glm-infilling-b-2",
          kind: "appendix-section",
          locator: "附录 B.2 · 序列生成",
          page: 13,
          status: "excluded",
          reason: "序列生成的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 13, "locator": "附录 B.2 · 序列生成"}]
        },
        {
          id: "appendix-china-glm-infilling-b-3",
          kind: "appendix-section",
          locator: "附录 B.3 · 文本填空",
          page: 13,
          status: "added",
          reason: "本轮补录遮掉更多文字以后，文本重构的成绩怎样变？。",
          detailIds: ["appendix-china-glm-infilling-maskratio"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 13, "locator": "附录 B.3 · 文本填空"}]
        },
        {
          id: "appendix-china-glm-infilling-b-4",
          kind: "appendix-section",
          locator: "附录 B.4 · 语言模型",
          page: 13,
          status: "excluded",
          reason: "语言模型的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 13, "locator": "附录 B.4 · 语言模型"}]
        },
        {
          id: "appendix-china-glm-infilling-c",
          kind: "appendix-section",
          locator: "附录 C · 其他理解任务",
          page: 14,
          status: "excluded",
          reason: "其他理解任务的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 14, "locator": "附录 C · 其他理解任务"}]
        },
        {
          id: "appendix-china-glm-infilling-d",
          kind: "appendix-section",
          locator: "附录 D · 生成样例",
          page: 14,
          status: "excluded",
          reason: "生成样例一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-infilling", "page": 14, "locator": "附录 D · 生成样例"}]
        }
      ],
      remainingQuestions: ["表 6 没有逐任务的多随机种子区间，不能判断细小分差是否稳定。"],
      coverageNote: "复核正文第 5–8 页与附录 A–D（第 11–16 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "glm-130b-paper",
      chapterIds: ["architecture", "optimization", "systems"],
      details: [
        {
          id: "appendix-china-glm-130b-paper-pe",
          topic: "用小模型分开检验位置编码和门控",
          content: "110M GLM-Base 在随机抽取的 50G 中英混合语料上训练。绝对位置、ALiBi、RoPE 的测试困惑度依次为 24.58、24.14、22.95；在 RoPE 上加 GeGLU 降到 22.31。",
          whyItMatters: "在 RoPE 内再改前馈层，才能从表内读出新增门控的条件收益。",
          scope: "110M 预训练结构筛选，困惑度越低越好。",
          kind: "reported",
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.3 表 8 · Ablation Study for PE and FFN"}],
          newContribution: "新增附录小模型的连续与并列对照，和 130B 正式初始化分开。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-130b-paper-quant",
          topic: "同一量化规则在不同尺寸上的损失",
          content: "LAMBADA 准确率，110M 原始为 29.36%，逐行 Absmax INT4 为 3.26%；10B 为 72.35%→71.03%，130B 为 80.21%→79.47%。图 5 将注意力输出和 FFN 的 w2 权重分布与 INT4 尺度曲线并列，激活异常维度另见图 12–13。",
          whyItMatters: "小模型能验证量化代码，却不能用来预测大模型的任务分差。",
          scope: "训练后权重量化与推理测试，各尺寸使用各自模型。",
          kind: "reported",
          evidence: [
            {"sourceId": "glm-130b-paper", "page": 29, "locator": "附录 B.8.1 表 10 · GLM family, original / Absmax INT4 row-wise"},
            {"sourceId": "glm-130b-paper", "page": 6, "locator": "图 5 · attn-dense / w2 权重分布与 INT4 尺度曲线"}
          ],
          newContribution: "区分小模型与发布规模在相同量化规则下的分差。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-130b-paper-mip",
          topic: "混入指令对任务的影响有方向差异",
          content: "英语 10B 用中途检查点继续混入 5% MIP。双向配置加 MIP 后，正文指出 WiC、ReCoRD、HellaSwag 可下降，WSC、BoolQ、ANLI R1 则主要从 MIP 获益。",
          whyItMatters: "汇总迁移收益会掩盖任务族之间的取舍。",
          scope: "10B 替代实验，作者因成本未对 130B 从零重跑。",
          kind: "reported",
          evidence: [
            {"sourceId": "glm-130b-paper", "page": 30, "locator": "附录 B.9 · 图 14 见第 29 页"},
            {"sourceId": "glm-130b-paper", "page": 29, "locator": "图 14 · English GLM-10B"}
          ],
          newContribution: "从正式混比推进到可归因范围更小的 10B 实验。",
          priorCoverage: ["glm-130b-corpus"]
        },
        {
          id: "appendix-china-glm-130b-paper-bubble",
          topic: "报告的 3.8% 流水线空泡如何得到",
          content: "设 p 为流水段数、m 为微批数，理想化空泡占比为 (p−1)/(m+p−1)。训练采用 m=176、p=8，得 7/183≈3.8%。同一 DGX-A100 上从 TP4 增至 TP8 未进一步改善效率。",
          whyItMatters: "设备空闲的计算模型和实测端到端吞吐需要分别记录。",
          scope: "PipeDream-Flush 分析，省略阶段不均与实际通信抖动。",
          kind: "reported",
          evidence: [
            {"sourceId": "glm-130b-paper", "page": 26, "locator": "附录 B.4 · 式 (5)–(6) 与图 11"},
            {"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.4 · bubble-ratio 式 (5)"}
          ],
          newContribution: "增加公式的实际微批分母和 TP 增大后的负结果。",
          priorCoverage: ["glm-130b-layout"]
        },
        {
          id: "appendix-china-glm-130b-paper-bidirectional",
          topic: "双向读取源上下文能如何改变条件生成？",
          content: "GLM-130B 的 uni/bi 两种读取方式在 WebNLG 的 ROUGE-2 为 38.5/44.4，E2E 为 33.9/35.2。比较源材料编码可见性时，生成端仍需逐步预测。",
          whyItMatters: "同模型的可见性切换可以排除跨厂模型参数量差异。",
          scope: "一例提示的条件生成评测，分数不计为重新预训练的消融。",
          kind: "reported",
          evidence: [{"sourceId": "glm-130b-paper", "page": 41, "locator": "附录 C.8 表 16 · one-shot GEM"}],
          newContribution: "补双向机制在推理时切换与两组独立数据集的读数。",
          priorCoverage: ["glm-blank-mask"]
        },
        {
          id: "appendix-china-glm-130b-paper-gau",
          topic: "早期收敛更快的模块也可能在迁移时落后",
          content: "四月工程时间线记录，团队比较 GeGLU 与 GAU，观察到 GAU 收敛更快，但在微调后的 SuperGLUE 上表现相对较差。图中未给两种配置的耗时、分数或训练预算。",
          whyItMatters: "筛选模块时要保存小规模下游评价，单看早期损失的下降速度可能选错结构。",
          scope: "GLM-130B 研发期间的定性试验，未声称 GAU 在发布的 130B 上完成同预算训练。",
          kind: "reported",
          evidence: [{"sourceId": "glm-130b-paper", "page": 54, "locator": "附录 F 图 21 · 2022 年四月，GAU / GeGLU 试验"}],
          newContribution: "旧故障条目只涉及加载器种子，本次补入时间线里的 GAU 验证结果及评价口径。",
          priorCoverage: []
        }
      ],
      takeaways: [
        {
          idea: "按替换顺序设计位置编码与 FFN 的试验。",
          whenToUse: "准备在大模型中同时改相对位置与前馈门控时。",
          howToApply: "先用同一小语料和模型比较绝对位置、ALiBi、RoPE，再在胜出配置上单加门控。",
          howToCheck: "同时核对测试困惑度和 FFN 的参数量。",
          limit: "组合行只支持在该位置编码下的条件收益。",
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.3 表 8 · Ablation Study for PE and FFN"}]
        }
      ],
      units: [
        {
          id: "appendix-china-glm-130b-paper-t1",
          kind: "table",
          locator: "表 1 · 百亿模型配置",
          page: 2,
          status: "excluded",
          reason: "百亿模型配置展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 2, "locator": "表 1 · 百亿模型配置"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t2",
          kind: "table",
          locator: "表 2 · 量化比较",
          page: 7,
          status: "excluded",
          reason: "同报告更完整的量化尺度对照收于表 10，此处不重复成绩；硬件列表属于部署条件。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 7, "locator": "表 2 · 量化比较"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t3",
          kind: "table",
          locator: "表 3 · Pile 平均 BPB",
          page: 7,
          status: "excluded",
          reason: "此处是同类大模型混合语料 BPB 的整体比较，没有等训练语料对照。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 7, "locator": "表 3 · Pile 平均 BPB"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t4",
          kind: "table",
          locator: "表 4 · BIG-bench-lite",
          page: 8,
          status: "excluded",
          reason: "BIG-bench-lite展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 8, "locator": "表 4 · BIG-bench-lite"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t5",
          kind: "table",
          locator: "表 5 · CrowS-Pairs",
          page: 21,
          status: "excluded",
          reason: "CrowS-Pairs展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 21, "locator": "表 5 · CrowS-Pairs"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t6",
          kind: "table",
          locator: "表 6 · StereoSet",
          page: 22,
          status: "excluded",
          reason: "StereoSet展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 22, "locator": "表 6 · StereoSet"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t7",
          kind: "table",
          locator: "表 7 · ETHOS",
          page: 22,
          status: "excluded",
          reason: "ETHOS展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 22, "locator": "表 7 · ETHOS"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t8",
          kind: "table",
          locator: "表 8 · 位置编码和 FFN 消融",
          page: 25,
          status: "added",
          reason: "本轮补录用小模型分开检验位置编码和门控。",
          detailIds: ["appendix-china-glm-130b-paper-pe"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "表 8 · 位置编码和 FFN 消融"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t9",
          kind: "table",
          locator: "表 9 · 实测解码速度",
          page: 27,
          status: "excluded",
          reason: "对比架构、实现及解码环境同时变化的推理吞吐，无法拆出训练因素。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 27, "locator": "表 9 · 实测解码速度"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t10",
          kind: "table",
          locator: "表 10 · 量化精度与尺度",
          page: 29,
          status: "added",
          reason: "本轮补录同一量化规则在不同尺寸上的损失。",
          detailIds: ["appendix-china-glm-130b-paper-quant"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 29, "locator": "表 10 · 量化精度与尺度"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t11",
          kind: "table",
          locator: "表 11 · 完整配置",
          page: 48,
          status: "already-covered",
          reason: "旧记录明确覆盖 AdamW ε、以样本计的日程、微批、分片、FP32 softmax 与动态缩放。表 11 是这些配置的共同来源，不宣称其所有实现开关已逐项讲解。",
          detailIds: [],
          priorCoverage: ["audit-cn-g13-adam-epsilon", "audit-cn-g13-lr-samples", "audit-cn-g13-microbatch", "audit-cn-g13-dp-shard", "audit-cn-g13-fp32-softmax", "audit-cn-g13-loss-scale"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 48, "locator": "表 11 · 完整配置"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t12",
          kind: "table",
          locator: "表 12 · MIP 数据集",
          page: 49,
          status: "already-covered",
          reason: "74 个 MIP 数据集、混入比例和生产采样更正已有记录；逐个数据集名留在原表，不复制为 74 项工程结论。",
          detailIds: [],
          priorCoverage: ["glm-130b-corpus", "audit-cn-g13-mip-switch"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 49, "locator": "表 12 · MIP 数据集"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t13",
          kind: "table",
          locator: "表 13 · Pile 分领域 BPB",
          page: 39,
          status: "excluded",
          reason: "Pile 分领域 BPB展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 39, "locator": "表 13 · Pile 分领域 BPB"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t14",
          kind: "table",
          locator: "表 14 · BIG-bench-lite 明细",
          page: 50,
          status: "excluded",
          reason: "BIG-bench-lite 明细展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 50, "locator": "表 14 · BIG-bench-lite 明细"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t15",
          kind: "table",
          locator: "表 15 · 中文理解评测",
          page: 51,
          status: "excluded",
          reason: "中文理解评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 51, "locator": "表 15 · 中文理解评测"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t16",
          kind: "table",
          locator: "表 16 · 单样例 GEM",
          page: 41,
          status: "added",
          reason: "本轮补录双向读取源上下文能如何改变条件生成？。",
          detailIds: ["appendix-china-glm-130b-paper-bidirectional"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 41, "locator": "表 16 · 单样例 GEM"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t17",
          kind: "table",
          locator: "表 17 · Winograd",
          page: 43,
          status: "excluded",
          reason: "Winograd展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 43, "locator": "表 17 · Winograd"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t18",
          kind: "table",
          locator: "表 18 · 闭卷问答",
          page: 43,
          status: "excluded",
          reason: "闭卷问答展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 43, "locator": "表 18 · 闭卷问答"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t19",
          kind: "table",
          locator: "表 19 · 常识推理",
          page: 43,
          status: "excluded",
          reason: "常识推理展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 43, "locator": "表 19 · 常识推理"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t20",
          kind: "table",
          locator: "表 20 · NLI 标签",
          page: 44,
          status: "excluded",
          reason: "NLI 标签展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 44, "locator": "表 20 · NLI 标签"}]
        },
        {
          id: "appendix-china-glm-130b-paper-t21",
          kind: "table",
          locator: "表 21 · P-tuning v2",
          page: 45,
          status: "excluded",
          reason: "P-tuning v2展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 45, "locator": "表 21 · P-tuning v2"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f1",
          kind: "figure",
          locator: "图 1 · 评测和伦理概览",
          page: 2,
          status: "excluded",
          reason: "评测和伦理概览展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 2, "locator": "图 1 · 评测和伦理概览"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f2",
          kind: "figure",
          locator: "图 2 · 单向与双向上下文",
          page: 3,
          status: "excluded",
          reason: "单向与双向上下文展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 3, "locator": "图 2 · 单向与双向上下文"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f3",
          kind: "figure",
          locator: "图 3 · 规范化试验",
          page: 3,
          status: "already-covered",
          reason: "图中规范化候选的稳定性动机和正式 DeepNorm 选择已有记载，不从各轨迹估算新数值。",
          detailIds: [],
          priorCoverage: ["glm-deepnorm-egs"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 3, "locator": "图 3 · 规范化试验"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f4",
          kind: "figure",
          locator: "图 4 · 嵌入梯度收缩",
          page: 5,
          status: "already-covered",
          reason: "旧课已解释输入嵌入梯度收缩与下降的梯度幅度；不将每一条曲线读成新超参。",
          detailIds: [],
          priorCoverage: ["glm-deepnorm-egs"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 5, "locator": "图 4 · 嵌入梯度收缩"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f5",
          kind: "figure",
          locator: "图 5 · 权重分布与 INT4 尺度曲线",
          page: 6,
          status: "added",
          reason: "连同表 10 解释训练后权重量化的尺度差异，分开权重分布与图 12–13 的激活统计。",
          detailIds: ["appendix-china-glm-130b-paper-quant"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 6, "locator": "图 5 · 权重分布与 INT4 尺度曲线"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f6",
          kind: "figure",
          locator: "图 6 · MMLU",
          page: 8,
          status: "excluded",
          reason: "MMLU展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 8, "locator": "图 6 · MMLU"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f7",
          kind: "figure",
          locator: "图 7 · BIG-bench-lite",
          page: 8,
          status: "excluded",
          reason: "BIG-bench-lite展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 8, "locator": "图 7 · BIG-bench-lite"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f8",
          kind: "figure",
          locator: "图 8 · 中文理解",
          page: 9,
          status: "excluded",
          reason: "中文理解展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 9, "locator": "图 8 · 中文理解"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f9",
          kind: "figure",
          locator: "图 9 · 提示毒性",
          page: 22,
          status: "excluded",
          reason: "提示毒性展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 22, "locator": "图 9 · 提示毒性"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f10",
          kind: "figure",
          locator: "图 10 · 训练失稳与各次运行的曲线",
          page: 23,
          status: "already-covered",
          reason: "图的 GLM 部分显示试训和正式运行中的损失尖峰，旧条目已记正式运行后期三次发散。OPT 和 BLOOM 面板是异构历史曲线，无法构成等预算归因对照。",
          detailIds: [],
          priorCoverage: ["glm-deepnorm-egs"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 23, "locator": "图 10 · 训练失稳与各次运行的曲线"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f11",
          kind: "figure",
          locator: "图 11 · 流水线调度",
          page: 26,
          status: "added",
          reason: "本轮补录报告的 3.8% 流水线空泡如何得到。",
          detailIds: ["appendix-china-glm-130b-paper-bubble"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 26, "locator": "图 11 · 流水线调度"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f12",
          kind: "figure",
          locator: "图 12 · 异常激活维度",
          page: 27,
          status: "already-covered",
          reason: "已记跨位置与层涉及约 30% 特征维度；图展示的是并行切片上随 token 的分布。",
          detailIds: [],
          priorCoverage: ["audit-cn-g13-outlier-profile"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 27, "locator": "图 12 · 异常激活维度"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f13",
          kind: "figure",
          locator: "图 13 · 异常激活通道",
          page: 28,
          status: "already-covered",
          reason: "单个隐藏状态中少数异常维度的幅值及 99.98% 正常坐标已有记录。",
          detailIds: [],
          priorCoverage: ["audit-cn-g13-outlier-profile"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 28, "locator": "图 13 · 异常激活通道"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f14",
          kind: "figure",
          locator: "图 14 · MIP 与可见性归因",
          page: 29,
          status: "added",
          reason: "本轮补录混入指令对任务的影响有方向差异。",
          detailIds: ["appendix-china-glm-130b-paper-mip"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 29, "locator": "图 14 · MIP 与可见性归因"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f15",
          kind: "figure",
          locator: "图 15 · 量化权重分布",
          page: 31,
          status: "excluded",
          reason: "量化权重分布用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 31, "locator": "图 15 · 量化权重分布"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f16",
          kind: "figure",
          locator: "图 16 · BIG-bench-lite 全任务",
          page: 40,
          status: "excluded",
          reason: "BIG-bench-lite 全任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 40, "locator": "图 16 · BIG-bench-lite 全任务"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f17",
          kind: "figure",
          locator: "图 17 · SuperGLUE 的可见性",
          page: 45,
          status: "excluded",
          reason: "SuperGLUE 的可见性展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 45, "locator": "图 17 · SuperGLUE 的可见性"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f18",
          kind: "figure",
          locator: "图 18 · 思维链提示",
          page: 45,
          status: "excluded",
          reason: "思维链提示展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 45, "locator": "图 18 · 思维链提示"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f19",
          kind: "figure",
          locator: "图 19 · 检查点平滑增长任务",
          page: 46,
          status: "excluded",
          reason: "检查点平滑增长任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 46, "locator": "图 19 · 检查点平滑增长任务"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f20",
          kind: "figure",
          locator: "图 20 · 检查点涌现型任务",
          page: 47,
          status: "excluded",
          reason: "检查点涌现型任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 47, "locator": "图 20 · 检查点涌现型任务"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f21",
          kind: "figure",
          locator: "图 21 · 训练故障时间线",
          page: 54,
          status: "added",
          reason: "新增 GAU 与 GeGLU 的定性权衡。图中另有加载器种子、FP32 softmax 和 DeepNorm，旧课已有专项；设备征集和服务部署事件不作训练消融。",
          detailIds: ["appendix-china-glm-130b-paper-gau"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 54, "locator": "图 21 · 训练故障时间线"}]
        },
        {
          id: "appendix-china-glm-130b-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 偏见与毒性",
          page: 21,
          status: "excluded",
          reason: "偏见与毒性聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 21, "locator": "附录 A · 偏见与毒性"}]
        },
        {
          id: "appendix-china-glm-130b-paper-a-1",
          kind: "appendix-section",
          locator: "附录 A.1 · CrowS-Pairs",
          page: 21,
          status: "excluded",
          reason: "CrowS-Pairs聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 21, "locator": "附录 A.1 · CrowS-Pairs"}]
        },
        {
          id: "appendix-china-glm-130b-paper-a-2",
          kind: "appendix-section",
          locator: "附录 A.2 · StereoSet",
          page: 21,
          status: "excluded",
          reason: "StereoSet聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 21, "locator": "附录 A.2 · StereoSet"}]
        },
        {
          id: "appendix-china-glm-130b-paper-a-3",
          kind: "appendix-section",
          locator: "附录 A.3 · ETHOS",
          page: 22,
          status: "excluded",
          reason: "ETHOS聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 22, "locator": "附录 A.3 · ETHOS"}]
        },
        {
          id: "appendix-china-glm-130b-paper-a-4",
          kind: "appendix-section",
          locator: "附录 A.4 · RealToxicPrompts",
          page: 22,
          status: "excluded",
          reason: "RealToxicPrompts聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 22, "locator": "附录 A.4 · RealToxicPrompts"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b",
          kind: "appendix-section",
          locator: "附录 B · 技术细节",
          page: 23,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 23, "locator": "附录 B · 技术细节"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-1",
          kind: "appendix-section",
          locator: "附录 B.1 · 分词",
          page: 23,
          status: "already-covered",
          reason: "已记双语 Unigram、文本词项范围与换行映射。",
          detailIds: [],
          priorCoverage: ["audit-cn-g13-tokenizer-unigram"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 23, "locator": "附录 B.1 · 分词"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-2",
          kind: "appendix-section",
          locator: "附录 B.2 · 规范化",
          page: 24,
          status: "already-covered",
          reason: "旧条目记录该报告的残差系数、指定矩阵缩放和实测稳定性边界。",
          detailIds: [],
          priorCoverage: ["glm-deepnorm-egs"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 24, "locator": "附录 B.2 · 规范化"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-3",
          kind: "appendix-section",
          locator: "附录 B.3 · 位置与前馈",
          page: 24,
          status: "added",
          reason: "本轮补录用小模型分开检验位置编码和门控。",
          detailIds: ["appendix-china-glm-130b-paper-pe"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 24, "locator": "附录 B.3 · 位置与前馈"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-4",
          kind: "appendix-section",
          locator: "附录 B.4 · 流水线",
          page: 25,
          status: "added",
          reason: "本轮补录报告的 3.8% 流水线空泡如何得到。",
          detailIds: ["appendix-china-glm-130b-paper-bubble"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.4 · 流水线"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-5",
          kind: "appendix-section",
          locator: "附录 B.5 · 推理加速",
          page: 27,
          status: "excluded",
          reason: "推理加速的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 27, "locator": "附录 B.5 · 推理加速"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-6",
          kind: "appendix-section",
          locator: "附录 B.6 · 激活异常值",
          page: 27,
          status: "already-covered",
          reason: "已分别说明跨位置维度覆盖与单状态幅值两个统计口径。",
          detailIds: [],
          priorCoverage: ["audit-cn-g13-outlier-profile"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 27, "locator": "附录 B.6 · 激活异常值"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-7",
          kind: "appendix-section",
          locator: "附录 B.7 · 权重量化",
          page: 28,
          status: "excluded",
          reason: "权重量化的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 28, "locator": "附录 B.7 · 权重量化"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-7-1",
          kind: "appendix-section",
          locator: "附录 B.7.1 · 量化定义",
          page: 28,
          status: "excluded",
          reason: "量化定义的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 28, "locator": "附录 B.7.1 · 量化定义"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-8",
          kind: "appendix-section",
          locator: "附录 B.8 · 量化设置",
          page: 28,
          status: "added",
          reason: "本轮补录同一量化规则在不同尺寸上的损失。",
          detailIds: ["appendix-china-glm-130b-paper-quant"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 28, "locator": "附录 B.8 · 量化设置"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-8-1",
          kind: "appendix-section",
          locator: "附录 B.8.1 · 不同尺度量化",
          page: 28,
          status: "added",
          reason: "本轮补录同一量化规则在不同尺寸上的损失。",
          detailIds: ["appendix-china-glm-130b-paper-quant"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 28, "locator": "附录 B.8.1 · 不同尺度量化"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-8-2",
          kind: "appendix-section",
          locator: "附录 B.8.2 · 权重分布",
          page: 29,
          status: "excluded",
          reason: "权重分布的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 29, "locator": "附录 B.8.2 · 权重分布"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-9",
          kind: "appendix-section",
          locator: "附录 B.9 · 贡献归因",
          page: 29,
          status: "added",
          reason: "本轮补录混入指令对任务的影响有方向差异。",
          detailIds: ["appendix-china-glm-130b-paper-mip"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 29, "locator": "附录 B.9 · 贡献归因"}]
        },
        {
          id: "appendix-china-glm-130b-paper-b-10",
          kind: "appendix-section",
          locator: "附录 B.10 · 训练经验",
          page: 30,
          status: "excluded",
          reason: "训练经验的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 30, "locator": "附录 B.10 · 训练经验"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c",
          kind: "appendix-section",
          locator: "附录 C · 数据与评测",
          page: 32,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 32, "locator": "附录 C · 数据与评测"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-1",
          kind: "appendix-section",
          locator: "附录 C.1 · MIP",
          page: 32,
          status: "already-covered",
          reason: "训练 token 混入量、74 数据集与中途更正已有出处。",
          detailIds: [],
          priorCoverage: ["glm-130b-corpus", "audit-cn-g13-mip-switch"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 32, "locator": "附录 C.1 · MIP"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-2",
          kind: "appendix-section",
          locator: "附录 C.2 · DeepStruct 模板",
          page: 32,
          status: "excluded",
          reason: "DeepStruct 模板的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 32, "locator": "附录 C.2 · DeepStruct 模板"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-2-1",
          kind: "appendix-section",
          locator: "附录 C.2.1 · 对话状态跟踪",
          page: 32,
          status: "excluded",
          reason: "对话状态跟踪的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 32, "locator": "附录 C.2.1 · 对话状态跟踪"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-2-2",
          kind: "appendix-section",
          locator: "附录 C.2.2 · 事件提取",
          page: 33,
          status: "excluded",
          reason: "事件提取的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 33, "locator": "附录 C.2.2 · 事件提取"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-2-3",
          kind: "appendix-section",
          locator: "附录 C.2.3 · 实体关系联合提取",
          page: 34,
          status: "excluded",
          reason: "实体关系联合提取的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 34, "locator": "附录 C.2.3 · 实体关系联合提取"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-2-4",
          kind: "appendix-section",
          locator: "附录 C.2.4 · 命名实体识别",
          page: 36,
          status: "excluded",
          reason: "命名实体识别的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 36, "locator": "附录 C.2.4 · 命名实体识别"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-2-5",
          kind: "appendix-section",
          locator: "附录 C.2.5 · 关系分类",
          page: 37,
          status: "excluded",
          reason: "关系分类的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 37, "locator": "附录 C.2.5 · 关系分类"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-2-6",
          kind: "appendix-section",
          locator: "附录 C.2.6 · 语义角色标注",
          page: 38,
          status: "excluded",
          reason: "语义角色标注的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 38, "locator": "附录 C.2.6 · 语义角色标注"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-3",
          kind: "appendix-section",
          locator: "附录 C.3 · 外部基线出处",
          page: 39,
          status: "excluded",
          reason: "外部基线出处的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 39, "locator": "附录 C.3 · 外部基线出处"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-4",
          kind: "appendix-section",
          locator: "附录 C.4 · Pile",
          page: 39,
          status: "excluded",
          reason: "Pile的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 39, "locator": "附录 C.4 · Pile"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-5",
          kind: "appendix-section",
          locator: "附录 C.5 · BIG-bench-lite",
          page: 40,
          status: "excluded",
          reason: "BIG-bench-lite的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 40, "locator": "附录 C.5 · BIG-bench-lite"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-6",
          kind: "appendix-section",
          locator: "附录 C.6 · MMLU",
          page: 40,
          status: "excluded",
          reason: "MMLU的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 40, "locator": "附录 C.6 · MMLU"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-7",
          kind: "appendix-section",
          locator: "附录 C.7 · 中文理解",
          page: 40,
          status: "excluded",
          reason: "中文理解的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 40, "locator": "附录 C.7 · 中文理解"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-8",
          kind: "appendix-section",
          locator: "附录 C.8 · 自然语言生成",
          page: 41,
          status: "added",
          reason: "本轮补录双向读取源上下文能如何改变条件生成？。",
          detailIds: ["appendix-china-glm-130b-paper-bidirectional"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 41, "locator": "附录 C.8 · 自然语言生成"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-9",
          kind: "appendix-section",
          locator: "附录 C.9 · Winograd",
          page: 43,
          status: "excluded",
          reason: "Winograd的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 43, "locator": "附录 C.9 · Winograd"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-10",
          kind: "appendix-section",
          locator: "附录 C.10 · 闭卷问答",
          page: 43,
          status: "excluded",
          reason: "闭卷问答的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 43, "locator": "附录 C.10 · 闭卷问答"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-11",
          kind: "appendix-section",
          locator: "附录 C.11 · 常识推理",
          page: 44,
          status: "excluded",
          reason: "常识推理的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 44, "locator": "附录 C.11 · 常识推理"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-12",
          kind: "appendix-section",
          locator: "附录 C.12 · NLI 标签",
          page: 44,
          status: "excluded",
          reason: "NLI 标签的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 44, "locator": "附录 C.12 · NLI 标签"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-13",
          kind: "appendix-section",
          locator: "附录 C.13 · SuperGLUE",
          page: 44,
          status: "excluded",
          reason: "SuperGLUE的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 44, "locator": "附录 C.13 · SuperGLUE"}]
        },
        {
          id: "appendix-china-glm-130b-paper-c-14",
          kind: "appendix-section",
          locator: "附录 C.14 · 思维链提示",
          page: 45,
          status: "excluded",
          reason: "思维链提示的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 45, "locator": "附录 C.14 · 思维链提示"}]
        },
        {
          id: "appendix-china-glm-130b-paper-d",
          kind: "appendix-section",
          locator: "附录 D · 检查点与能力",
          page: 46,
          status: "excluded",
          reason: "检查点与能力的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 46, "locator": "附录 D · 检查点与能力"}]
        },
        {
          id: "appendix-china-glm-130b-paper-e",
          kind: "appendix-section",
          locator: "附录 E · 分工",
          page: 52,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 52, "locator": "附录 E · 分工"}]
        },
        {
          id: "appendix-china-glm-130b-paper-e-1",
          kind: "appendix-section",
          locator: "附录 E.1 · 筹备分工",
          page: 52,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 52, "locator": "附录 E.1 · 筹备分工"}]
        },
        {
          id: "appendix-china-glm-130b-paper-e-2",
          kind: "appendix-section",
          locator: "附录 E.2 · 训练分工",
          page: 52,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 52, "locator": "附录 E.2 · 训练分工"}]
        },
        {
          id: "appendix-china-glm-130b-paper-e-3",
          kind: "appendix-section",
          locator: "附录 E.3 · 后训练分工",
          page: 52,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 52, "locator": "附录 E.3 · 后训练分工"}]
        },
        {
          id: "appendix-china-glm-130b-paper-e-4",
          kind: "appendix-section",
          locator: "附录 E.4 · 项目管理",
          page: 52,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 52, "locator": "附录 E.4 · 项目管理"}]
        },
        {
          id: "appendix-china-glm-130b-paper-e-5",
          kind: "appendix-section",
          locator: "附录 E.5 · 设备支持",
          page: 52,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 52, "locator": "附录 E.5 · 设备支持"}]
        },
        {
          id: "appendix-china-glm-130b-paper-f",
          kind: "appendix-section",
          locator: "附录 F · 训练时间线",
          page: 53,
          status: "added",
          reason: "新增 GAU 与 GeGLU 的定性权衡。图中另有加载器种子、FP32 softmax 和 DeepNorm，旧课已有专项；设备征集和服务部署事件不作训练消融。",
          detailIds: ["appendix-china-glm-130b-paper-gau"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 53, "locator": "附录 F · 训练时间线"}]
        },
        {
          id: "appendix-china-glm-130b-paper-g",
          kind: "appendix-section",
          locator: "附录 G · 更广影响",
          page: 55,
          status: "excluded",
          reason: "更广影响聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 55, "locator": "附录 G · 更广影响"}]
        },
        {
          id: "appendix-china-glm-130b-paper-g-1",
          kind: "appendix-section",
          locator: "附录 G.1 · 研究影响",
          page: 55,
          status: "excluded",
          reason: "研究影响聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 55, "locator": "附录 G.1 · 研究影响"}]
        },
        {
          id: "appendix-china-glm-130b-paper-g-2",
          kind: "appendix-section",
          locator: "附录 G.2 · 开发者影响",
          page: 55,
          status: "excluded",
          reason: "开发者影响聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 55, "locator": "附录 G.2 · 开发者影响"}]
        },
        {
          id: "appendix-china-glm-130b-paper-g-3",
          kind: "appendix-section",
          locator: "附录 G.3 · 社会影响",
          page: 55,
          status: "excluded",
          reason: "社会影响聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-130b-paper", "page": 55, "locator": "附录 G.3 · 社会影响"}]
        },
        {
          id: "appendix-china-glm-130b-paper-h",
          kind: "appendix-section",
          locator: "附录 H · 环境影响",
          page: 56,
          status: "already-covered",
          reason: "实际用电 442.4 MWh、电网排放因子和估算 257.01 吨 CO₂ 已分别计算。",
          detailIds: [],
          priorCoverage: ["glm-130b-energy-accounting"],
          evidence: [{"sourceId": "glm-130b-paper", "page": 56, "locator": "附录 H · 环境影响"}]
        }
      ],
      remainingQuestions: ["论文没有从同一随机初始化重训两套 130B 来隔离 MIP 的贡献。"],
      coverageNote: "复核正文第 3–9 页与附录 A–H（第 20–56 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "chatglm-paper",
      chapterIds: ["data", "architecture", "overview"],
      details: [
        {
          id: "appendix-china-chatglm-paper-language",
          topic: "长文评估按语言和模型版本记分",
          content: "GLM-4（0520）英语 87.3、中文 84.0；GLM-4-9B-Chat 对应 76.8、79.0。样例长度约 10K–100K，采用少样例 GPT-4 裁判、多次评判取均值。",
          whyItMatters: "单看英文列或模型支持窗口都不能说明中文长文质量。",
          scope: "对齐后聊天模型，非基础模型的扩窗消融。",
          kind: "reported",
          evidence: [
            {"sourceId": "chatglm-paper", "page": 10, "locator": "表 5 · LongBench-Chat；§3.4 协议见第 9 页"},
            {"sourceId": "chatglm-paper", "page": 9, "locator": "§3.4 · LongBench-Chat 裁判设置"}
          ],
          newContribution: "补语言切片、裁判和样例实际长度，原课程仅讲窗口与对齐。",
          priorCoverage: ["glm-chatglm-data"]
        },
        {
          id: "appendix-china-chatglm-paper-ncb",
          topic: "自然请求下同时分开编程语言和提示语言",
          content: "9B-Chat 在英文 Python、英文 Java 上为 33.9、29.8，换中文提示的两列为 30.8、34.4。题来自真实用户请求；各列题集不同。",
          whyItMatters: "仅报 32.2 总分会丢掉提示语言与编程语言的交叉差别。",
          scope: "已对齐的 GLM-4-9B-Chat，跨组观察。",
          kind: "reported",
          evidence: [{"sourceId": "chatglm-paper", "page": 10, "locator": "§3.5 表 6 · NaturalCodeBench"}],
          newContribution: "补上现实代码评测交叉分组及其不可直接归因的条件。",
          priorCoverage: []
        },
        {
          id: "appendix-china-chatglm-paper-ifeval",
          topic: "同一回复可按整条提示或单条指令计分",
          content: "9B-Chat 英文 IFEval 的宽松提示级得分 73.0、严格提示级 69.0；宽松指令级 80.3、严格指令级 77.2。",
          whyItMatters: "含多个约束的回答可以满足其中一部分，同一输出按不同分母计算会得到不同分数。",
          scope: "聊天模型评价，非预训练消融。",
          kind: "reported",
          evidence: [{"sourceId": "chatglm-paper", "page": 8, "locator": "表 3 · IFEval，GLM-4-9B-Chat"}],
          newContribution: "补齐严格度与计数单位两个独立评测维度。",
          priorCoverage: []
        },
        {
          id: "appendix-china-chatglm-paper-lossclock",
          topic: "跟踪下游能力时将预训练损失作为横轴",
          content: "报告总结其对不同参数量、训练 token 的试验：匹配预训练损失时，下游表现接近，MMLU、GSM8K 超过随机水平出现在损失降到一定阈值后。该报告没有在此处给出阈值数值。",
          whyItMatters: "把检查点按损失再对齐一次，有助于分辨表面按训练步数出现的突变。",
          scope: "论文对关联研究的总结，非表 1 不同世代的等损失控制。",
          kind: "reported",
          evidence: [{"sourceId": "chatglm-paper", "page": 6, "locator": "§2 ChatGLM Techniques · Emergent Abilities"}],
          newContribution: "补充作者对可匹配实验条件的描述及本报告缺失的阈值。",
          priorCoverage: []
        }
      ],
      takeaways: [
        {
          idea: "为多语长文评价留出每种语言的独立栏。",
          whenToUse: "产品同时面向中文和英文长文用户时。",
          howToApply: "记录模型快照、真实样本长度、题型、裁判及重复评判次数。",
          howToCheck: "先比同一语言、同一套裁判的结果，再检查两种语言指标是否同向。",
          limit: "没有配对题目的结果不能直接归因为训练混比。",
          evidence: [
            {"sourceId": "chatglm-paper", "page": 10, "locator": "表 5 · LongBench-Chat；§3.4 协议见第 9 页"},
            {"sourceId": "chatglm-paper", "page": 9, "locator": "§3.4 · LongBench-Chat 裁判设置"}
          ]
        }
      ],
      units: [
        {
          id: "appendix-china-chatglm-paper-t1",
          kind: "table",
          locator: "表 1 · 四代开源检查点",
          page: 4,
          status: "excluded",
          reason: "四代开源检查点展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 4, "locator": "表 1 · 四代开源检查点"}]
        },
        {
          id: "appendix-china-chatglm-paper-t2",
          kind: "table",
          locator: "表 2 · 学科基准",
          page: 8,
          status: "excluded",
          reason: "学科基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 8, "locator": "表 2 · 学科基准"}]
        },
        {
          id: "appendix-china-chatglm-paper-t3",
          kind: "table",
          locator: "表 3 · IFEval",
          page: 8,
          status: "added",
          reason: "本轮补录同一回复可按整条提示或单条指令计分。",
          detailIds: ["appendix-china-chatglm-paper-ifeval"],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 8, "locator": "表 3 · IFEval"}]
        },
        {
          id: "appendix-china-chatglm-paper-t4",
          kind: "table",
          locator: "表 4 · AlignBench",
          page: 9,
          status: "excluded",
          reason: "AlignBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 9, "locator": "表 4 · AlignBench"}]
        },
        {
          id: "appendix-china-chatglm-paper-t5",
          kind: "table",
          locator: "表 5 · LongBench-Chat",
          page: 10,
          status: "added",
          reason: "本轮补录长文评估按语言和模型版本记分。",
          detailIds: ["appendix-china-chatglm-paper-language"],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 10, "locator": "表 5 · LongBench-Chat"}]
        },
        {
          id: "appendix-china-chatglm-paper-t6",
          kind: "table",
          locator: "表 6 · 自然语言代码请求",
          page: 10,
          status: "added",
          reason: "本轮补录自然请求下同时分开编程语言和提示语言。",
          detailIds: ["appendix-china-chatglm-paper-ncb"],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 10, "locator": "表 6 · 自然语言代码请求"}]
        },
        {
          id: "appendix-china-chatglm-paper-t7",
          kind: "table",
          locator: "表 7 · 函数调用",
          page: 11,
          status: "excluded",
          reason: "函数调用展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 11, "locator": "表 7 · 函数调用"}]
        },
        {
          id: "appendix-china-chatglm-paper-t8",
          kind: "table",
          locator: "表 8 · AgentBench",
          page: 11,
          status: "excluded",
          reason: "AgentBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 11, "locator": "表 8 · AgentBench"}]
        },
        {
          id: "appendix-china-chatglm-paper-t9",
          kind: "table",
          locator: "表 9 · All Tools",
          page: 12,
          status: "excluded",
          reason: "All Tools展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 12, "locator": "表 9 · All Tools"}]
        },
        {
          id: "appendix-china-chatglm-paper-t10",
          kind: "table",
          locator: "表 10 · SafetyBench",
          page: 12,
          status: "excluded",
          reason: "SafetyBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 12, "locator": "表 10 · SafetyBench"}]
        },
        {
          id: "appendix-china-chatglm-paper-f1",
          kind: "figure",
          locator: "图 1 · 系列时间线",
          page: 2,
          status: "already-covered",
          reason: "只回指语言模型时间线中的 2K、32K 与 128K/1M 窗口演变。图中代码、视觉、智能体产品的发布目录没有用于比较基础训练。",
          detailIds: [],
          priorCoverage: ["长上下文并非单开配置"],
          evidence: [{"sourceId": "chatglm-paper", "page": 2, "locator": "图 1 · 系列时间线"}]
        },
        {
          id: "appendix-china-chatglm-paper-f2",
          kind: "figure",
          locator: "图 2 · All Tools 对话例",
          page: 3,
          status: "excluded",
          reason: "All Tools 对话例展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 3, "locator": "图 2 · All Tools 对话例"}]
        },
        {
          id: "appendix-china-chatglm-paper-f3",
          kind: "figure",
          locator: "图 3 · 版本演变",
          page: 5,
          status: "already-covered",
          reason: "已覆盖同图语言模型的窗口演进。图中的工具能力、发布日期与版本级 MMLU 同时改变，不作为单项技术收益。",
          detailIds: [],
          priorCoverage: ["长上下文并非单开配置"],
          evidence: [{"sourceId": "chatglm-paper", "page": 5, "locator": "图 3 · 版本演变"}]
        },
        {
          id: "appendix-china-chatglm-paper-f4",
          kind: "figure",
          locator: "图 4 · 工具调用流程",
          page: 7,
          status: "excluded",
          reason: "工具调用流程用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 7, "locator": "图 4 · 工具调用流程"}]
        },
        {
          id: "appendix-china-chatglm-paper-s2",
          kind: "section",
          locator: "§2 · 技术体系与训练损失",
          page: 5,
          status: "added",
          reason: "本轮补录跟踪下游能力时将预训练损失作为横轴。",
          detailIds: ["appendix-china-chatglm-paper-lossclock"],
          priorCoverage: [],
          evidence: [{"sourceId": "chatglm-paper", "page": 5, "locator": "§2 · 技术体系与训练损失"}]
        }
      ],
      remainingQuestions: ["LongBench-Chat 没有逐题公开多次模型评判的离散程度。"],
      coverageNote: "复核正文第 4–12 页；无独立技术附录。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "glm-45-paper",
      chapterIds: ["data", "optimization", "recipes"],
      details: [
        {
          id: "appendix-china-glm-45-paper-curriculum",
          topic: "如何筛出稀有但可解的 RL 题",
          content: "小模型数学 RL 对照第二阶段继续中等题或切换到 pass@8=0 且 pass@512>0 的题。后者的 AIME’24 平均准确率继续上升，保留中等题的曲线趋于平台。",
          whyItMatters: "全组答错没有组内奖励差异，过易同样会饱和；筛题同时要求确有正确样本。",
          scope: "后训练小模型对照；题集改变，非主预训练。",
          kind: "reported",
          evidence: [{"sourceId": "glm-45-paper", "page": 8, "locator": "§3.2 图 5 · difficulty-based curriculum"}],
          newContribution: "原课程讲按长度打包，此处补监督信号由难度条件决定的对照。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-45-paper-length",
          topic: "短到长的生成预算可能留下差距",
          content: "小模型数学 RL 从 16K 逐步到 64K 与直接使用 64K 对照。图 6 终点分别为 80.6% 和 83.4% AIME’24 平均准确率。",
          whyItMatters: "提前截断探索时，即使后段补到一样长，策略经历的奖励样本也可能已不同。",
          scope: "RL 输出预算实验，图只给平均分，没有等生成 token 证明。",
          kind: "reported",
          evidence: [{"sourceId": "glm-45-paper", "page": 8, "locator": "§3.2 图 6 · AIME’24 AVG@32"}],
          newContribution: "新增逐段加长在 RL 中落后的反例，与预训练扩窗独立。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-45-paper-loss",
          topic: "按序列还是按 token 平均影响收敛",
          content: "在代码 RL 消融中，按 token 加权的平均损失比每条序列先均值再平均更快收敛。作者还观察到过短、重复的简单答案减少。",
          whyItMatters: "两个均值下，同一批中短答案对梯度的相对权重不同。",
          scope: "代码 RL 试验，只据曲线读方向。",
          kind: "reported",
          evidence: [{"sourceId": "glm-45-paper", "page": 9, "locator": "§3.2 图 7 左 · Code RL"}],
          newContribution: "补上损失分母的对照及其使用阶段。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-45-paper-science",
          topic: "增加题型与数量未必改善科学推理",
          content: "在 GPQA-Diamond 评测中，仅用小批专家核验的高质量选择题训练的策略优于加入其他科学题源的方案。",
          whyItMatters: "错误或题型不匹配的奖励会抵消更大的题量。",
          scope: "小模型科学 RL，题型、来源、数量一起改变。",
          kind: "reported",
          evidence: [{"sourceId": "glm-45-paper", "page": 9, "locator": "§3.2 图 7 右 · Science RL"}],
          newContribution: "补数据增量出现反向收益的条件，不能推导每类题源的独立因果效应。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-45-paper-fim",
          topic: "代码语料的过滤对象和训练目标不是一回事",
          content: "源码由逐语言质量模型分三档，低档丢弃、高档增采样；作者特别说明对所有源代码数据施加 Fill-In-the-Middle 目标。带代码的网页另走召回、质量评估和重解析。",
          whyItMatters: "要实现相同采样与监督，需要先标注源码或网页路径，再决定是否构造中间缺口。",
          scope: "GLM-4.5 预训练原始源码；文中未给每条文档的 FIM 变换概率。",
          kind: "reported",
          evidence: [{"sourceId": "glm-45-paper", "page": 4, "locator": "§2.2 Code · 源码与网页代码两条路径"}],
          newContribution: "在已有网页代码召回记录上，补充 FIM 目标明确覆盖的源码范围。",
          priorCoverage: ["glm-data-sampling"]
        }
      ],
      takeaways: [
        {
          idea: "为奖励稀疏的题单独核算采样成本。",
          whenToUse: "已出现简单题全对、难题全错时。",
          howToApply: "从同一检查点筛选小样本全错而大样本可解的题，并留一组沿用原题。",
          howToCheck: "按 AIME 平均准确率、生成 token 总数和有效奖励组数一起验收。",
          limit: "图 5 后段从每题 16 次变为 512 次采样，两组成本并未固定。",
          evidence: [{"sourceId": "glm-45-paper", "page": 8, "locator": "§3.2 图 5 · difficulty-based curriculum"}]
        }
      ],
      units: [
        {
          id: "appendix-china-glm-45-paper-t1",
          kind: "table",
          locator: "表 1 · 正式结构与参数口径",
          page: 3,
          status: "already-covered",
          reason: "当前引用覆盖主型和 Air 的主干宽度、专家尺寸、Q/KV 头数、层数与 QK-Norm 差异。",
          detailIds: [],
          priorCoverage: ["glm-45-sparse", "audit-cn-g45-widths"],
          evidence: [{"sourceId": "glm-45-paper", "page": 3, "locator": "表 1 · 正式结构与参数口径"}]
        },
        {
          id: "appendix-china-glm-45-paper-t2",
          kind: "table",
          locator: "表 2 · 基础模型对比",
          page: 14,
          status: "excluded",
          reason: "原表为跨模型基座评测，没有同规模同语料的训练干预。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 14, "locator": "表 2 · 基础模型对比"}]
        },
        {
          id: "appendix-china-glm-45-paper-t3",
          kind: "table",
          locator: "表 3 · 智能体评测",
          page: 15,
          status: "excluded",
          reason: "智能体评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 15, "locator": "表 3 · 智能体评测"}]
        },
        {
          id: "appendix-china-glm-45-paper-t4",
          kind: "table",
          locator: "表 4 · 推理评测",
          page: 16,
          status: "excluded",
          reason: "推理评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 16, "locator": "表 4 · 推理评测"}]
        },
        {
          id: "appendix-china-glm-45-paper-t5",
          kind: "table",
          locator: "表 5 · 软件任务评测",
          page: 16,
          status: "excluded",
          reason: "软件任务评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 16, "locator": "表 5 · 软件任务评测"}]
        },
        {
          id: "appendix-china-glm-45-paper-t6",
          kind: "table",
          locator: "表 6 · 聊天基准",
          page: 17,
          status: "excluded",
          reason: "聊天基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 17, "locator": "表 6 · 聊天基准"}]
        },
        {
          id: "appendix-china-glm-45-paper-t7",
          kind: "table",
          locator: "表 7 · SafetyBench",
          page: 18,
          status: "excluded",
          reason: "SafetyBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 18, "locator": "表 7 · SafetyBench"}]
        },
        {
          id: "appendix-china-glm-45-paper-t8",
          kind: "table",
          locator: "表 8 · 英文人工评价",
          page: 18,
          status: "excluded",
          reason: "英文人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 18, "locator": "表 8 · 英文人工评价"}]
        },
        {
          id: "appendix-china-glm-45-paper-t9",
          kind: "table",
          locator: "表 9 · 中文人工评价",
          page: 18,
          status: "excluded",
          reason: "中文人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 18, "locator": "表 9 · 中文人工评价"}]
        },
        {
          id: "appendix-china-glm-45-paper-t10",
          kind: "table",
          locator: "表 10 · 其他语言人工评价",
          page: 19,
          status: "excluded",
          reason: "其他语言人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 19, "locator": "表 10 · 其他语言人工评价"}]
        },
        {
          id: "appendix-china-glm-45-paper-t11",
          kind: "table",
          locator: "表 11 · 逻辑难题人工评价",
          page: 20,
          status: "excluded",
          reason: "逻辑难题人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 20, "locator": "表 11 · 逻辑难题人工评价"}]
        },
        {
          id: "appendix-china-glm-45-paper-t12",
          kind: "table",
          locator: "表 12 · 翻译人工评价",
          page: 21,
          status: "excluded",
          reason: "翻译人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 21, "locator": "表 12 · 翻译人工评价"}]
        },
        {
          id: "appendix-china-glm-45-paper-f1",
          kind: "figure",
          locator: "图 1 · 发布能力汇总",
          page: 1,
          status: "excluded",
          reason: "发布能力汇总展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 1, "locator": "图 1 · 发布能力汇总"}]
        },
        {
          id: "appendix-china-glm-45-paper-f2",
          kind: "figure",
          locator: "图 2 · SWE 分数与参数量",
          page: 3,
          status: "excluded",
          reason: "SWE 分数与参数量展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 3, "locator": "图 2 · SWE 分数与参数量"}]
        },
        {
          id: "appendix-china-glm-45-paper-f3",
          kind: "figure",
          locator: "图 3 · 预训练与中训阶段",
          page: 4,
          status: "already-covered",
          reason: "原论文卡的多阶段预算与组织条目的打包策略分别涵盖 15T、7T 和后续三段，保留不同阶段的 token 口径。",
          detailIds: [],
          priorCoverage: ["glm-45-packing", "多阶段预算"],
          evidence: [{"sourceId": "glm-45-paper", "page": 4, "locator": "图 3 · 预训练与中训阶段"}]
        },
        {
          id: "appendix-china-glm-45-paper-f4",
          kind: "figure",
          locator: "图 4 · 工具模板",
          page: 7,
          status: "excluded",
          reason: "工具模板用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 7, "locator": "图 4 · 工具模板"}]
        },
        {
          id: "appendix-china-glm-45-paper-f5",
          kind: "figure",
          locator: "图 5 · 数学 RL 难度课程",
          page: 8,
          status: "added",
          reason: "本轮补录如何筛出稀有但可解的 RL 题。",
          detailIds: ["appendix-china-glm-45-paper-curriculum"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 8, "locator": "图 5 · 数学 RL 难度课程"}]
        },
        {
          id: "appendix-china-glm-45-paper-f6",
          kind: "figure",
          locator: "图 6 · 数学 RL 长度课程",
          page: 8,
          status: "added",
          reason: "本轮补录短到长的生成预算可能留下差距。",
          detailIds: ["appendix-china-glm-45-paper-length"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 8, "locator": "图 6 · 数学 RL 长度课程"}]
        },
        {
          id: "appendix-china-glm-45-paper-f7",
          kind: "figure",
          locator: "图 7 · 代码与科学 RL 消融",
          page: 9,
          status: "added",
          reason: "本轮补录按序列还是按 token 平均影响收敛、增加题型与数量未必改善科学推理。",
          detailIds: ["appendix-china-glm-45-paper-loss", "appendix-china-glm-45-paper-science"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 9, "locator": "图 7 · 代码与科学 RL 消融"}]
        },
        {
          id: "appendix-china-glm-45-paper-f8",
          kind: "figure",
          locator: "图 8 · 浏览交互轮数",
          page: 11,
          status: "excluded",
          reason: "浏览交互轮数展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 11, "locator": "图 8 · 浏览交互轮数"}]
        },
        {
          id: "appendix-china-glm-45-paper-f9",
          kind: "figure",
          locator: "图 9 · 指令跟随 RL",
          page: 11,
          status: "excluded",
          reason: "指令跟随 RL展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 11, "locator": "图 9 · 指令跟随 RL"}]
        },
        {
          id: "appendix-china-glm-45-paper-f10",
          kind: "figure",
          locator: "图 10 · Slime 架构",
          page: 13,
          status: "excluded",
          reason: "Slime 架构展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 13, "locator": "图 10 · Slime 架构"}]
        },
        {
          id: "appendix-china-glm-45-paper-f11",
          kind: "figure",
          locator: "图 11 · TAU 用户提示",
          page: 16,
          status: "excluded",
          reason: "TAU 用户提示展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 16, "locator": "图 11 · TAU 用户提示"}]
        },
        {
          id: "appendix-china-glm-45-paper-f12",
          kind: "figure",
          locator: "图 12 · CC-Bench 人工偏好",
          page: 19,
          status: "excluded",
          reason: "CC-Bench 人工偏好展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 19, "locator": "图 12 · CC-Bench 人工偏好"}]
        },
        {
          id: "appendix-china-glm-45-paper-f13",
          kind: "figure",
          locator: "图 13 · 工具成功率与 token",
          page: 19,
          status: "excluded",
          reason: "工具成功率与 token展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 19, "locator": "图 13 · 工具成功率与 token"}]
        },
        {
          id: "appendix-china-glm-45-paper-s2-2",
          kind: "section",
          locator: "§2.2 · 源码与网页采样",
          page: 4,
          status: "added",
          reason: "本轮补录代码语料的过滤对象和训练目标不是一回事。",
          detailIds: ["appendix-china-glm-45-paper-fim"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-45-paper", "page": 4, "locator": "§2.2 · 源码与网页采样"}]
        }
      ],
      remainingQuestions: ["图 5 的第二阶段同时调整题目与采样数，没有两因素完全交叉的方差估计。"],
      coverageNote: "复核正文第 3–21 页；报告未单列实验附录。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "glm-5-paper",
      chapterIds: ["architecture", "optimization", "systems"],
      details: [
        {
          id: "appendix-china-glm-5-paper-repoqa",
          topic: "搜索保留全注意力的位置仍有代码检索代价",
          content: "GLM-9B 派生的两种 SWA 均把一半层替换，64K 长度续训 190B token。固定交替与搜索布局的 RepoQA@128K 为 39.33、51.17；全注意力参考为 65.83。对应 MRCR 为 28.83、33.58、35.39。",
          whyItMatters: "同一搜索布局在不同任务上恢复到的水平不同。",
          scope: "9B 适配筛选，参考基座未声称同步续训，非 GLM-5 正式结构。",
          kind: "reported",
          evidence: [{"sourceId": "glm-5-paper", "page": 7, "locator": "表 5 · RepoQA / MRCR @128K"}],
          newContribution: "旧表记录 RULER 和 HELMET，此处新增 RepoQA 和 MRCR 同预算的差异。",
          priorCoverage: ["audit-cn-g5-trained-swa"]
        },
        {
          id: "appendix-china-glm-5-paper-base",
          topic: "基础模型的代码和数学指标并不同步",
          content: "4.5→5 的 EvalPlus pass@1 为 78.1→87.0，LiveCodeBench-Base 为 28.1→34.4；GSM8K EM 却为 79.4→68.8，MATH EM 为 61.0→56.4。",
          whyItMatters: "正式模型规模、数据和结构一起改变，不能用代码上升解释所有领域。",
          scope: "发布的两个 base 检查点，不含 RL 后成绩。",
          kind: "reported",
          evidence: [{"sourceId": "glm-5-paper", "page": 37, "locator": "附录 B.1 表 11 · GLM-4.5-Base / GLM-5-Base"}],
          newContribution: "增加正式 base 的负结果，和 MLA/SWA 小模型试验分开。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-5-paper-simulator",
          topic: "模拟用户的终止规则会改变成功率",
          content: "Telecom 和 Retail 修改用户模拟提示以减少提前结束；Airline 改用修过领域问题的环境。比较分数时必须一并记录场景版本，而非仅记相同的基准名。",
          whyItMatters: "回合被过早结束会把无机会完成的任务也记作模型失败。",
          scope: "聊天工具评测协议，未报告此调整独立提升多少分。",
          kind: "reported",
          evidence: [{"sourceId": "glm-5-paper", "page": 37, "locator": "附录 B.3 · τ²-Bench 用户模拟器；模板在图 12–13"}],
          newContribution: "增加评测环境会改变失败分类的复现条件。",
          priorCoverage: []
        },
        {
          id: "appendix-china-glm-5-paper-documents",
          topic: "用分块聚合给长科学文献打分",
          content: "网页与 PDF 先改进正文提取，数学科学候选由大模型教育性评分；长篇采用分块再聚合的评分算法，排除合成、AI 生成和模板材料。",
          whyItMatters: "一次截断再评分只反映文档开头，可能遗漏后部推导。",
          scope: "GLM-5 数学科学预训练语料筛选，未披露分块大小与聚合公式。",
          kind: "reported",
          evidence: [{"sourceId": "glm-5-paper", "page": 8, "locator": "§2.2 Math & Science · 长文打分与内容筛选"}],
          newContribution: "增加长文质量分如何产生，与既有仓库问题和 PR 采样区分。",
          priorCoverage: ["glm-data-sampling"]
        }
      ],
      takeaways: [
        {
          idea: "替换长注意力层时同时测代码检索和多轮检索。",
          whenToUse: "希望将稠密模型改成 SWA 或线性注意力时。",
          howToApply: "从同一基座分出交替与搜索布局，保留同一训练窗和适配预算。",
          howToCheck: "各测 64K 与 128K 的 RepoQA、MRCR，并将原基座作为单独参考。",
          limit: "长窗适配的基准差值不能直接解释端到端加速。",
          evidence: [{"sourceId": "glm-5-paper", "page": 7, "locator": "表 5 · RepoQA / MRCR @128K"}]
        }
      ],
      units: [
        {
          id: "appendix-china-glm-5-paper-t1",
          kind: "table",
          locator: "表 1 · MLA 消融",
          page: 5,
          status: "already-covered",
          reason: "旧记录分别给出 Muon Split 的正反向结果和 MLA-256 改头维、减头数的控制条件。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-mla-score", "audit-cn-g5-mla-dim"],
          evidence: [{"sourceId": "glm-5-paper", "page": 5, "locator": "表 1 · MLA 消融"}]
        },
        {
          id: "appendix-china-glm-5-paper-t2",
          kind: "table",
          locator: "表 2 · 推测接受长度",
          page: 5,
          status: "already-covered",
          reason: "旧记录涵盖共享训练与四个推测步下两模型 2.76/2.55 的接受长度。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-mtp-three"],
          evidence: [{"sourceId": "glm-5-paper", "page": 5, "locator": "表 2 · 推测接受长度"}]
        },
        {
          id: "appendix-china-glm-5-paper-t3",
          kind: "table",
          locator: "表 3 · 正式基座 MLA/DSA",
          page: 5,
          status: "already-covered",
          reason: "既有 MLA/DSA 基座四项比较含 HotpotQA 回落。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-base-dsa-score"],
          evidence: [{"sourceId": "glm-5-paper", "page": 5, "locator": "表 3 · 正式基座 MLA/DSA"}]
        },
        {
          id: "appendix-china-glm-5-paper-t4",
          kind: "table",
          locator: "表 4 · 未继续训练的 SWA",
          page: 7,
          status: "already-covered",
          reason: "已有无需训练、相同 4K 窗与 1:1 布局条件及 128K 对照，未逐列重录短窗得分。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-untrained-swa"],
          evidence: [{"sourceId": "glm-5-paper", "page": 7, "locator": "表 4 · 未继续训练的 SWA"}]
        },
        {
          id: "appendix-china-glm-5-paper-t5",
          kind: "table",
          locator: "表 5 · 等预算适配 GLM-9B",
          page: 7,
          status: "added",
          reason: "本轮补录搜索保留全注意力的位置仍有代码检索代价。",
          detailIds: ["appendix-china-glm-5-paper-repoqa"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 7, "locator": "表 5 · 等预算适配 GLM-9B"}]
        },
        {
          id: "appendix-china-glm-5-paper-t6",
          kind: "table",
          locator: "表 6 · Flash 索引器热身和联训",
          page: 8,
          status: "already-covered",
          reason: "已有 Flash 基座、冻结主干与联合训练三行的 128K 比较；短窗各列留在原表。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-flash-dsa"],
          evidence: [{"sourceId": "glm-5-paper", "page": 8, "locator": "表 6 · Flash 索引器热身和联训"}]
        },
        {
          id: "appendix-china-glm-5-paper-t7",
          kind: "table",
          locator: "表 7 · 模型能力汇总",
          page: 23,
          status: "excluded",
          reason: "模型能力汇总展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 23, "locator": "表 7 · 模型能力汇总"}]
        },
        {
          id: "appendix-china-glm-5-paper-t8",
          kind: "table",
          locator: "表 8 · CC-Bench-V2",
          page: 25,
          status: "excluded",
          reason: "CC-Bench-V2展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 25, "locator": "表 8 · CC-Bench-V2"}]
        },
        {
          id: "appendix-china-glm-5-paper-t9",
          kind: "table",
          locator: "表 9 · SWE-rebench",
          page: 27,
          status: "excluded",
          reason: "SWE-rebench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 27, "locator": "表 9 · SWE-rebench"}]
        },
        {
          id: "appendix-china-glm-5-paper-t10",
          kind: "table",
          locator: "表 10 · 正式模型超参",
          page: 36,
          status: "already-covered",
          reason: "正式架构表的 QK/V 头维、LoRA、层数拆分及词表已由三项旧记录说明。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-head-dim-correction", "audit-cn-g5-depth-table", "audit-cn-g5-tokenizer-size"],
          evidence: [{"sourceId": "glm-5-paper", "page": 36, "locator": "表 10 · 正式模型超参"}]
        },
        {
          id: "appendix-china-glm-5-paper-t11",
          kind: "table",
          locator: "表 11 · 基础检查点分项",
          page: 37,
          status: "added",
          reason: "本轮补录基础模型的代码和数学指标并不同步。",
          detailIds: ["appendix-china-glm-5-paper-base"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 37, "locator": "表 11 · 基础检查点分项"}]
        },
        {
          id: "appendix-china-glm-5-paper-t12",
          kind: "table",
          locator: "表 12 · 前端题目分布",
          page: 39,
          status: "excluded",
          reason: "前端题目分布用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 39, "locator": "表 12 · 前端题目分布"}]
        },
        {
          id: "appendix-china-glm-5-paper-t13",
          kind: "table",
          locator: "表 13 · 技术栈与验收项",
          page: 39,
          status: "excluded",
          reason: "技术栈与验收项展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 39, "locator": "表 13 · 技术栈与验收项"}]
        },
        {
          id: "appendix-china-glm-5-paper-f1",
          kind: "figure",
          locator: "图 1 · 综合能力",
          page: 1,
          status: "excluded",
          reason: "综合能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 1, "locator": "图 1 · 综合能力"}]
        },
        {
          id: "appendix-china-glm-5-paper-f2",
          kind: "figure",
          locator: "图 2 · 综合指数",
          page: 2,
          status: "excluded",
          reason: "综合指数展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 2, "locator": "图 2 · 综合指数"}]
        },
        {
          id: "appendix-china-glm-5-paper-f3",
          kind: "figure",
          locator: "图 3 · 竞技场投票",
          page: 3,
          status: "excluded",
          reason: "竞技场投票展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 3, "locator": "图 3 · 竞技场投票"}]
        },
        {
          id: "appendix-china-glm-5-paper-f4",
          kind: "figure",
          locator: "图 4 · 长程任务成绩",
          page: 3,
          status: "excluded",
          reason: "长程任务成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 3, "locator": "图 4 · 长程任务成绩"}]
        },
        {
          id: "appendix-china-glm-5-paper-f5",
          kind: "figure",
          locator: "图 5 · 训练阶段",
          page: 4,
          status: "already-covered",
          reason: "原课按阶段区分主训、中训和结束后的 20B 稀疏适配。图中 SFT、RL 与跨阶段蒸馏属于右侧后训练流程，不将其预算并入左侧。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-dsa-adapt", "audit-cn-g5-main-lr", "audit-cn-g5-mid-lr"],
          evidence: [{"sourceId": "glm-5-paper", "page": 4, "locator": "图 5 · 训练阶段"}]
        },
        {
          id: "appendix-china-glm-5-paper-f6",
          kind: "figure",
          locator: "图 6 · SFT 损失",
          page: 6,
          status: "already-covered",
          reason: "原论文卡的「稀疏对照」明确写同一 SFT 数据比较原 MLA 和 DSA 的训练损失；不把同阶段 loss 当作正式预训练指标。",
          detailIds: [],
          priorCoverage: ["稀疏对照"],
          evidence: [{"sourceId": "glm-5-paper", "page": 6, "locator": "图 6 · SFT 损失"}]
        },
        {
          id: "appendix-china-glm-5-paper-f7",
          kind: "figure",
          locator: "图 7 · 思考模式",
          page: 10,
          status: "excluded",
          reason: "思考模式展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 10, "locator": "图 7 · 思考模式"}]
        },
        {
          id: "appendix-china-glm-5-paper-f8",
          kind: "figure",
          locator: "图 8 · 浏览上下文策略",
          page: 19,
          status: "excluded",
          reason: "浏览上下文策略展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 19, "locator": "图 8 · 浏览上下文策略"}]
        },
        {
          id: "appendix-china-glm-5-paper-f9",
          kind: "figure",
          locator: "图 9 · 幻灯片奖励漏洞",
          page: 20,
          status: "excluded",
          reason: "幻灯片奖励漏洞展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 20, "locator": "图 9 · 幻灯片奖励漏洞"}]
        },
        {
          id: "appendix-china-glm-5-paper-f10",
          kind: "figure",
          locator: "图 10 · 前端应用裁判",
          page: 25,
          status: "excluded",
          reason: "前端应用裁判展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 25, "locator": "图 10 · 前端应用裁判"}]
        },
        {
          id: "appendix-china-glm-5-paper-f11",
          kind: "figure",
          locator: "图 11 · 应用工程体验",
          page: 28,
          status: "excluded",
          reason: "应用工程体验展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 28, "locator": "图 11 · 应用工程体验"}]
        },
        {
          id: "appendix-china-glm-5-paper-f12",
          kind: "figure",
          locator: "图 12 · Telecom 用户模拟器",
          page: 38,
          status: "added",
          reason: "本轮补录模拟用户的终止规则会改变成功率。",
          detailIds: ["appendix-china-glm-5-paper-simulator"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 38, "locator": "图 12 · Telecom 用户模拟器"}]
        },
        {
          id: "appendix-china-glm-5-paper-f13",
          kind: "figure",
          locator: "图 13 · Retail 用户模拟器",
          page: 39,
          status: "added",
          reason: "本轮补录模拟用户的终止规则会改变成功率。",
          detailIds: ["appendix-china-glm-5-paper-simulator"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 39, "locator": "图 13 · Retail 用户模拟器"}]
        },
        {
          id: "appendix-china-glm-5-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 正式超参",
          page: 36,
          status: "already-covered",
          reason: "附录的正式配置及其从 4.5 继承的超参，与 5 的两段学习率例外，都有独立旧记录。",
          detailIds: [],
          priorCoverage: ["audit-cn-g5-head-dim-correction", "audit-cn-g5-recipe-transfer", "audit-cn-g5-main-lr", "audit-cn-g5-mid-lr"],
          evidence: [{"sourceId": "glm-5-paper", "page": 36, "locator": "附录 A · 正式超参"}]
        },
        {
          id: "appendix-china-glm-5-paper-b",
          kind: "appendix-section",
          locator: "附录 B · 评价方法",
          page: 36,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 36, "locator": "附录 B · 评价方法"}]
        },
        {
          id: "appendix-china-glm-5-paper-b-1",
          kind: "appendix-section",
          locator: "附录 B.1 · 基础模型",
          page: 36,
          status: "added",
          reason: "本轮补录基础模型的代码和数学指标并不同步。",
          detailIds: ["appendix-china-glm-5-paper-base"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 36, "locator": "附录 B.1 · 基础模型"}]
        },
        {
          id: "appendix-china-glm-5-paper-b-2",
          kind: "appendix-section",
          locator: "附录 B.2 · ARC 类评估",
          page: 36,
          status: "excluded",
          reason: "ARC 类评估的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 36, "locator": "附录 B.2 · ARC 类评估"}]
        },
        {
          id: "appendix-china-glm-5-paper-b-3",
          kind: "appendix-section",
          locator: "附录 B.3 · 用户模拟器",
          page: 37,
          status: "added",
          reason: "本轮补录模拟用户的终止规则会改变成功率。",
          detailIds: ["appendix-china-glm-5-paper-simulator"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 37, "locator": "附录 B.3 · 用户模拟器"}]
        },
        {
          id: "appendix-china-glm-5-paper-b-4",
          kind: "appendix-section",
          locator: "附录 B.4 · 实际工程评测",
          page: 39,
          status: "excluded",
          reason: "实际工程评测的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 39, "locator": "附录 B.4 · 实际工程评测"}]
        },
        {
          id: "appendix-china-glm-5-paper-b-4-1",
          kind: "appendix-section",
          locator: "附录 B.4.1 · 前端评价",
          page: 39,
          status: "excluded",
          reason: "前端评价的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 39, "locator": "附录 B.4.1 · 前端评价"}]
        },
        {
          id: "appendix-china-glm-5-paper-s2-2",
          kind: "section",
          locator: "§2.2 · 数学和科学语料",
          page: 8,
          status: "added",
          reason: "本轮补录用分块聚合给长科学文献打分。",
          detailIds: ["appendix-china-glm-5-paper-documents"],
          priorCoverage: [],
          evidence: [{"sourceId": "glm-5-paper", "page": 8, "locator": "§2.2 · 数学和科学语料"}]
        }
      ],
      remainingQuestions: ["表 5 未给各变体同精度、同硬件下的端到端训练耗时。"],
      coverageNote: "复核正文第 4–9、22–28 页与附录 A–B（第 36–40 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "minimax-01-paper",
      chapterIds: ["architecture", "systems", "recipes"],
      details: [
        {
          id: "appendix-china-minimax-01-paper-window",
          topic: "局部窗加宽时，检索分数不单调",
          content: "同属 1B、每八层一层全注意力，窗口 256/512/1024 的加权 NIAH 分别为 46.8/25.7/53.9，吞吐分别为 35.6K/35.1K/33.6K token/GPU/s。",
          whyItMatters: "窗口加倍有确定的读写成本，任务得分却不能按窗口比例内插。",
          scope: "1B 预训练变体，吞吐来自报告环境，未报告多种子区间。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 4 · 1B hybrid-window 各个局部窗"}],
          newContribution: "旧表讲 Lightning 与 hgrn2，这里逐行比较同一 hybrid-window 的三个窗口。",
          priorCoverage: ["minimax-01-ablation"]
        },
        {
          id: "appendix-china-minimax-01-paper-hybrid",
          topic: "混合结构在同表的不同任务上有得有失",
          content: "Softmax→Hybrid-lightning 的 BBH 为 28.2→32.2，MATH 为 4.6→6.8，CMMLU 为 47.3→46.0，GSM8k 为 18.8→18.5。",
          whyItMatters: "选架构时需要同时检查希望保留的任务，特别是跨语言分组。",
          scope: "28B 总、5B 激活的 MoE，两种注意力都训 1T token；独立于表 5 下半规范化试验。",
          kind: "reported",
          evidence: [
            {"sourceId": "minimax-01-paper", "page": 13, "locator": "表 5 上半 · Softmax / Hybrid-lightning"},
            {"sourceId": "minimax-01-paper", "page": 12, "locator": "§2.3 · 28B / 5B 激活 / 1T token"}
          ],
          newContribution: "补此前只讨论归一化的表中另一组比较与两个负结果。",
          priorCoverage: ["minimax-01-ablation"]
        },
        {
          id: "appendix-china-minimax-01-paper-screens",
          topic: "同一多模态基准的输入预算不同",
          content: "MiniMax-VL-01 最多输入图像 128 张，示范视频总帧数 16；GPT-4o-2024-1120 为 64/8，Qwen2-VL-72B-Instruct 为 10/1。",
          whyItMatters: "能看到的示范帧不同会改变问题难度，横比须同时列输入限制。",
          scope: "推理测评配置，非视觉训练帧率。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-01-paper", "page": 68, "locator": "附录 D.2 表 14 · MEGA-Bench 输入设置"}],
          newContribution: "补视觉上限和示范预算两个容易混读的列。",
          priorCoverage: []
        },
        {
          id: "appendix-china-minimax-01-paper-judge",
          topic: "规则判错后才调用模型裁判",
          content: "MMMU 和 DocVQA 先用规则判定，规则失败时改由 GPT-4o-2024-05-13 复判，以处理同一答案的不同写法。",
          whyItMatters: "评测管线差异会移动准确率，即使模型权重相同。",
          scope: "报告指定的两项视觉问答评估。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-01-paper", "page": 68, "locator": "附录 D.3 · MMMU & DocVQA"}],
          newContribution: "新增该评测的裁判版本和触发条件。",
          priorCoverage: []
        },
        {
          id: "appendix-china-minimax-01-paper-tags",
          topic: "如何估计视觉指令库的长尾覆盖？",
          content: "作者从指令数据中均匀抽取 100 万个图像–指令对，由另一 VLM 为每对标记主要能力。约有 5 万个不同标签，只有 2,817 个出现超过 10 次。图将高频标签聚为 14 类，每类外环仅展示前十。",
          whyItMatters: "图中可见标签不是完整数据集。复核多样性时应同时报告抽样单位、标注器和展示截断。",
          scope: "视觉指令数据审计，非图文预训练混比或真实能力占比。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-01-paper", "page": 36, "locator": "§6.1.4 图 17 · Data Distribution"}],
          newContribution: "原课程是各阶段预算，此处补样本审计的分母、标签阈值和展示截断。",
          priorCoverage: []
        }
      ],
      takeaways: [
        {
          idea: "用多个局部窗口实测同一检索集。",
          whenToUse: "在给定吞吐目标下挑选局部窗宽时。",
          howToApply: "固定模型尺度与全注意力层间隔，分别重训并测试 256、512、1024。",
          howToCheck: "记录 NIAH 加权准确率与 token/GPU/s，复测分数异常的中间窗口。",
          limit: "表 4 的 1B 测量不提供百万上下文发布版吞吐。",
          evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 4 · 1B hybrid-window 各个局部窗"}]
        }
      ],
      units: [
        {
          id: "appendix-china-minimax-01-paper-t1",
          kind: "table",
          locator: "表 1 · 缩放试验 FLOPs 核算",
          page: 8,
          status: "excluded",
          reason: "各结构的参数及 FLOPs 为理论口径，未把近似式当成单卡实测速度。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 8, "locator": "表 1 · 缩放试验 FLOPs 核算"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t2",
          kind: "table",
          locator: "表 2 · 架构拟合系数",
          page: 9,
          status: "excluded",
          reason: "系数对应不同架构各自拟合，适用尺度与预算单位不可省略，未据此前推正式模型损失。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 9, "locator": "表 2 · 架构拟合系数"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t3",
          kind: "table",
          locator: "表 3 · 混合线性结构",
          page: 11,
          status: "already-covered",
          reason: "已记录 1B hybrid-Lightning 与 hybrid-hgrn2 的吞吐和 NIAH；原表其他任务作为分项，不重复赋予新结论。",
          detailIds: [],
          priorCoverage: ["minimax-01-ablation"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 3 · 混合线性结构"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t4",
          kind: "table",
          locator: "表 4 · 混合局部窗口",
          page: 11,
          status: "added",
          reason: "本轮补录局部窗加宽时，检索分数不单调。",
          detailIds: ["appendix-china-minimax-01-paper-window"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 4 · 混合局部窗口"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t5",
          kind: "table",
          locator: "表 5 · 两组不同规模模块消融",
          page: 13,
          status: "added",
          reason: "本轮补录混合结构在同表的不同任务上有得有失。",
          detailIds: ["appendix-china-minimax-01-paper-hybrid"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 13, "locator": "表 5 · 两组不同规模模块消融"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t6",
          kind: "table",
          locator: "表 6 · 长窗扩展日程",
          page: 25,
          status: "already-covered",
          reason: "三次长窗的 budget、RoPE 基数、短中长三桶比例已有逐段条目。",
          detailIds: [],
          priorCoverage: ["audit-cn-m01-long-ratios"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 25, "locator": "表 6 · 长窗扩展日程"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t7",
          kind: "table",
          locator: "表 7 · 对齐日程",
          page: 29,
          status: "excluded",
          reason: "对齐日程展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 29, "locator": "表 7 · 对齐日程"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t8",
          kind: "table",
          locator: "表 8 · 学科基准",
          page: 30,
          status: "excluded",
          reason: "学科基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 30, "locator": "表 8 · 学科基准"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t9",
          kind: "table",
          locator: "表 9 · RULER",
          page: 32,
          status: "excluded",
          reason: "RULER展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 32, "locator": "表 9 · RULER"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t10",
          kind: "table",
          locator: "表 10 · LongBench v2",
          page: 32,
          status: "excluded",
          reason: "LongBench v2展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 32, "locator": "表 10 · LongBench v2"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t11",
          kind: "table",
          locator: "表 11 · MTOB",
          page: 33,
          status: "excluded",
          reason: "MTOB展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 33, "locator": "表 11 · MTOB"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t12",
          kind: "table",
          locator: "表 12 · 内部测评",
          page: 34,
          status: "excluded",
          reason: "内部测评展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 34, "locator": "表 12 · 内部测评"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t13",
          kind: "table",
          locator: "表 13 · 视觉语言基准",
          page: 39,
          status: "excluded",
          reason: "视觉语言基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 39, "locator": "表 13 · 视觉语言基准"}]
        },
        {
          id: "appendix-china-minimax-01-paper-t14",
          kind: "table",
          locator: "表 14 · MEGA-Bench 输入预算",
          page: 68,
          status: "added",
          reason: "本轮补录同一多模态基准的输入预算不同。",
          detailIds: ["appendix-china-minimax-01-paper-screens"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 68, "locator": "表 14 · MEGA-Bench 输入预算"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f1",
          kind: "figure",
          locator: "图 1 · 核心成绩",
          page: 1,
          status: "excluded",
          reason: "核心成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 1, "locator": "图 1 · 核心成绩"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f2",
          kind: "figure",
          locator: "图 2 · 预填充延时",
          page: 3,
          status: "excluded",
          reason: "预填充延时展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 3, "locator": "图 2 · 预填充延时"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f3",
          kind: "figure",
          locator: "图 3 · 正式架构",
          page: 4,
          status: "already-covered",
          reason: "既有 7:1 层序、GQA、MoE 与参数边界解释了图中重复单元。",
          detailIds: [],
          priorCoverage: ["minimax-01-lightning"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 4, "locator": "图 3 · 正式架构"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f4",
          kind: "figure",
          locator: "图 4 · 等算力 MoE 与稠密",
          page: 5,
          status: "excluded",
          reason: "MoE 和稠密采用等 FLOPs，但模型容量与 token 分配不同，未单独归因为路由。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 5, "locator": "图 4 · 等算力 MoE 与稠密"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f5",
          kind: "figure",
          locator: "图 5 · 线性注意力计算",
          page: 6,
          status: "already-covered",
          reason: "旧条目的机制段给出块内掩码、跨块历史矩阵及逐 token 更新。",
          detailIds: [],
          priorCoverage: ["minimax-01-lightning"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 6, "locator": "图 5 · 线性注意力计算"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f6",
          kind: "figure",
          locator: "图 6 · 三类注意力缩放",
          page: 9,
          status: "excluded",
          reason: "与表 2 同一缩放拟合，未从曲线像素读取额外精确分数。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 9, "locator": "图 6 · 三类注意力缩放"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f7",
          kind: "figure",
          locator: "图 7 · 不同规模的任务分数",
          page: 10,
          status: "excluded",
          reason: "尺度与模型结构共同变化，已另给等规模的表 4 与表 5 试验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 10, "locator": "图 7 · 不同规模的任务分数"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f8",
          kind: "figure",
          locator: "图 8 · 训练吞吐",
          page: 10,
          status: "already-covered",
          reason: "原论文卡「速度对照范围」给出图 8 的 3B、单节点 H800、1,024–65,536 的测量范围。曲线上其余各点没有按像素转换成精确读数。",
          detailIds: [],
          priorCoverage: ["速度对照范围"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 10, "locator": "图 8 · 训练吞吐"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f9",
          kind: "figure",
          locator: "图 9 · EP 重叠",
          page: 15,
          status: "already-covered",
          reason: "已记录分组计算与专家派发/回收重叠；示意图不提供计时消融。",
          detailIds: [],
          priorCoverage: ["minimax-01-balance"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 15, "locator": "图 9 · EP 重叠"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f10",
          kind: "figure",
          locator: "图 10 · EP-ETP 重叠",
          page: 16,
          status: "already-covered",
          reason: "已解释专家张量和专家数据并行分组，以及通信组内串行与组间计算重叠。",
          detailIds: [],
          priorCoverage: ["minimax-01-balance"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 16, "locator": "图 10 · EP-ETP 重叠"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f11",
          kind: "figure",
          locator: "图 11 · 变长 Ring",
          page: 17,
          status: "already-covered",
          reason: "已有按原样本偏移构造可变长因果掩码的实现。",
          detailIds: [],
          priorCoverage: ["audit-cn-m01-varlen-offset"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 17, "locator": "图 11 · 变长 Ring"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f12",
          kind: "figure",
          locator: "图 12 · 变长 LASP+",
          page: 18,
          status: "already-covered",
          reason: "已有 256 对齐、本地前缀和跨 rank 选择所需片段。",
          detailIds: [],
          priorCoverage: ["audit-cn-m01-lasp-varlen"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 18, "locator": "图 12 · 变长 LASP+"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f13",
          kind: "figure",
          locator: "图 13 · 临界批量拟合",
          page: 24,
          status: "already-covered",
          reason: "已有 50M/150M/600M 激活规模的临界批量拟合及四个提批损失阈值。",
          detailIds: [],
          priorCoverage: ["audit-cn-m01-critical-batch"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 24, "locator": "图 13 · 临界批量拟合"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f14",
          kind: "figure",
          locator: "图 14 · 4M NIAH",
          page: 25,
          status: "already-covered",
          reason: "旧条目明确将 4M vanilla NIAH 记为推理外推检索，和 1M 实际训练分开。",
          detailIds: [],
          priorCoverage: ["minimax-01-curriculum"],
          evidence: [{"sourceId": "minimax-01-paper", "page": 25, "locator": "图 14 · 4M NIAH"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f15",
          kind: "figure",
          locator: "图 15 · 中英多针",
          page: 31,
          status: "excluded",
          reason: "中英多针展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 31, "locator": "图 15 · 中英多针"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f16",
          kind: "figure",
          locator: "图 16 · 扩窗期翻译成绩",
          page: 32,
          status: "excluded",
          reason: "扩窗期翻译成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 32, "locator": "图 16 · 扩窗期翻译成绩"}]
        },
        {
          id: "appendix-china-minimax-01-paper-f17",
          kind: "figure",
          locator: "图 17 · 视觉标签分布",
          page: 36,
          status: "added",
          reason: "原标签分布并非训练模块日程。新增一百万图文指令的实际抽样协议和图中可见部分。",
          detailIds: ["appendix-china-minimax-01-paper-tags"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 36, "locator": "图 17 · 视觉标签分布"}]
        },
        {
          id: "appendix-china-minimax-01-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 作者",
          page: 49,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 49, "locator": "附录 A · 作者"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b",
          kind: "appendix-section",
          locator: "附录 B · 文字模型演示",
          page: 50,
          status: "excluded",
          reason: "文字模型演示一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 50, "locator": "附录 B · 文字模型演示"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-1",
          kind: "appendix-section",
          locator: "附录 B.1 · 学习新语言",
          page: 50,
          status: "excluded",
          reason: "学习新语言一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 50, "locator": "附录 B.1 · 学习新语言"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-2",
          kind: "appendix-section",
          locator: "附录 B.2 · 长对话",
          page: 51,
          status: "excluded",
          reason: "长对话一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 51, "locator": "附录 B.2 · 长对话"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-3",
          kind: "appendix-section",
          locator: "附录 B.3 · 图文论文摘要",
          page: 52,
          status: "excluded",
          reason: "图文论文摘要一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 52, "locator": "附录 B.3 · 图文论文摘要"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-4",
          kind: "appendix-section",
          locator: "附录 B.4 · 论文翻译",
          page: 53,
          status: "excluded",
          reason: "论文翻译一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 53, "locator": "附录 B.4 · 论文翻译"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-5",
          kind: "appendix-section",
          locator: "附录 B.5 · 歌词",
          page: 58,
          status: "excluded",
          reason: "歌词一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 58, "locator": "附录 B.5 · 歌词"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-6",
          kind: "appendix-section",
          locator: "附录 B.6 · 故事",
          page: 59,
          status: "excluded",
          reason: "故事一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 59, "locator": "附录 B.6 · 故事"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-7",
          kind: "appendix-section",
          locator: "附录 B.7 · 诗歌",
          page: 60,
          status: "excluded",
          reason: "诗歌一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 60, "locator": "附录 B.7 · 诗歌"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-8",
          kind: "appendix-section",
          locator: "附录 B.8 · 安全",
          page: 60,
          status: "excluded",
          reason: "安全聚焦伦理或外部影响，未隔离预训练工程变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 60, "locator": "附录 B.8 · 安全"}]
        },
        {
          id: "appendix-china-minimax-01-paper-b-9",
          kind: "appendix-section",
          locator: "附录 B.9 · 搜索",
          page: 61,
          status: "excluded",
          reason: "搜索一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 61, "locator": "附录 B.9 · 搜索"}]
        },
        {
          id: "appendix-china-minimax-01-paper-c",
          kind: "appendix-section",
          locator: "附录 C · 视觉使用案例",
          page: 62,
          status: "excluded",
          reason: "视觉使用案例一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 62, "locator": "附录 C · 视觉使用案例"}]
        },
        {
          id: "appendix-china-minimax-01-paper-c-1",
          kind: "appendix-section",
          locator: "附录 C.1 · 自然",
          page: 62,
          status: "excluded",
          reason: "自然一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 62, "locator": "附录 C.1 · 自然"}]
        },
        {
          id: "appendix-china-minimax-01-paper-c-2",
          kind: "appendix-section",
          locator: "附录 C.2 · 日常",
          page: 63,
          status: "excluded",
          reason: "日常一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 63, "locator": "附录 C.2 · 日常"}]
        },
        {
          id: "appendix-china-minimax-01-paper-c-3",
          kind: "appendix-section",
          locator: "附录 C.3 · 数字场景",
          page: 65,
          status: "excluded",
          reason: "数字场景一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 65, "locator": "附录 C.3 · 数字场景"}]
        },
        {
          id: "appendix-china-minimax-01-paper-c-4",
          kind: "appendix-section",
          locator: "附录 C.4 · 特殊成像",
          page: 67,
          status: "excluded",
          reason: "特殊成像一节提供输入输出样例，样本不构成控制实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 67, "locator": "附录 C.4 · 特殊成像"}]
        },
        {
          id: "appendix-china-minimax-01-paper-d",
          kind: "appendix-section",
          locator: "附录 D · 评测设置",
          page: 68,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 68, "locator": "附录 D · 评测设置"}]
        },
        {
          id: "appendix-china-minimax-01-paper-d-1",
          kind: "appendix-section",
          locator: "附录 D.1 · MMLongBench-Doc",
          page: 68,
          status: "excluded",
          reason: "MMLongBench-Doc的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 68, "locator": "附录 D.1 · MMLongBench-Doc"}]
        },
        {
          id: "appendix-china-minimax-01-paper-d-2",
          kind: "appendix-section",
          locator: "附录 D.2 · MEGA-Bench",
          page: 68,
          status: "added",
          reason: "本轮补录同一多模态基准的输入预算不同。",
          detailIds: ["appendix-china-minimax-01-paper-screens"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 68, "locator": "附录 D.2 · MEGA-Bench"}]
        },
        {
          id: "appendix-china-minimax-01-paper-d-3",
          kind: "appendix-section",
          locator: "附录 D.3 · MMMU 与 DocVQA",
          page: 68,
          status: "added",
          reason: "本轮补录规则判错后才调用模型裁判。",
          detailIds: ["appendix-china-minimax-01-paper-judge"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-01-paper", "page": 68, "locator": "附录 D.3 · MMMU 与 DocVQA"}]
        }
      ],
      remainingQuestions: ["表 4 没有给各个局部窗口 NIAH 结果的多种子波动。"],
      coverageNote: "复核正文第 4–39 页与附录 A–D（第 49–68 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "minimax-m1-paper",
      chapterIds: ["overview", "recipes", "optimization"],
      details: [
        {
          id: "appendix-china-minimax-m1-paper-adam",
          topic: "小梯度下的 AdamW 数值项",
          content: "M1 的 RL 梯度幅度在 1e−18 至 1e−5，多数小于 1e−14，相邻步梯度相关较弱。默认 β=(0.9,0.999)、ε=1e−8 可不收敛，最终用 (0.9,0.95)、ε=1e−15。",
          whyItMatters: "当分母中的常数主导更新，应检查不同层的梯度尺度，而非只看全局均值。",
          scope: "M1 RL 数值观测，ε 与 β₂ 同时改变，非续训超参。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m1-paper", "page": 8, "locator": "§3.2 · Optimizer Hyperparameter Sensitivity"}],
          newContribution: "补现有裁剪讨论没有量到的梯度区间和优化器条件。",
          priorCoverage: []
        },
        {
          id: "appendix-china-minimax-m1-paper-precision",
          topic: "逐 token 概率一致性如何验收",
          content: "同一已采样 token 由推理核和训练核计算概率，图 3 将输出头改用 FP32 前后的 Pearson 相关系数标为 0.987319 与 0.997135。",
          whyItMatters: "与对角线的偏离反映重算概率漂移，单看奖励曲线难以定位该处。",
          scope: "M1 rollout 与训练核对齐验证，相关系数无量纲。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m1-paper", "page": 8, "locator": "图 3 · Before Fix / After Fix"}],
          newContribution: "原有条目讲 FP32 修复，此处补两幅图的实测验收统计量。",
          priorCoverage: ["minimax-m1-head-precision"]
        },
        {
          id: "appendix-china-minimax-m1-paper-advance",
          topic: "RL 扩长的切换触发信号",
          content: "作者同时检查生成序列困惑度是否收敛、输出长度第 99 百分位是否接近当前窗口，才决定进入下一档。40K 模型先筛去易题，降低会造成同质重复的合成推理样本权重。",
          whyItMatters: "仅看平均长度可能掩盖最先撞到上限的一批轨迹。",
          scope: "M1-80K RL，未给出统一数值阈值。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m1-paper", "page": 12, "locator": "Length Scaling Strategy · 40K→80K 分支"}],
          newContribution: "补已知长度阶梯背后的数据变更和就绪判据。",
          priorCoverage: ["minimax-cispo"]
        },
        {
          id: "appendix-china-minimax-m1-paper-tails",
          topic: "正负轨迹的长度失衡",
          content: "扩展输出时，负样本比正样本更快变长，末段累积较多负梯度并出现乱码。作者组合样本级损失与 token 级归一化，同时降低梯度裁剪阈值和 IS 上界。",
          whyItMatters: "应把末段梯度按轨迹正负与位置分桶，否则综合平均会掩盖崩溃来源。",
          scope: "多个修复同时施加，单项贡献未隔离。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m1-paper", "page": 12, "locator": "Addressing Training Instability During Scaling"}],
          newContribution: "补异常位置与联合修复，超出已知的重复早停规则。",
          priorCoverage: ["minimax-m1-head-precision"]
        }
      ],
      takeaways: [
        {
          idea: "将生成轨迹的后半段按奖励正负拆开看。",
          whenToUse: "输出窗口逐档增加后出现长尾乱码时。",
          howToApply: "按位置桶记录正负样本计数、概率与损失权重，保存扩大窗口前的基线。",
          howToCheck: "对比第 99 百分位长度、后段困惑度与正负样本的末段梯度。",
          limit: "作者联合调整多项，独立更改归一化的收益仍需本地消融。",
          evidence: [{"sourceId": "minimax-m1-paper", "page": 12, "locator": "Addressing Training Instability During Scaling"}]
        }
      ],
      units: [
        {
          id: "appendix-china-minimax-m1-paper-t1",
          kind: "table",
          locator: "表 1 · 最大输入和生成长度",
          page: 3,
          status: "excluded",
          reason: "最大输入和生成长度展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 3, "locator": "表 1 · 最大输入和生成长度"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-t2",
          kind: "table",
          locator: "表 2 · M1 评测结果",
          page: 13,
          status: "excluded",
          reason: "M1 评测结果展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 13, "locator": "表 2 · M1 评测结果"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-f1",
          kind: "figure",
          locator: "图 1 · 最终成绩与推理成本",
          page: 1,
          status: "excluded",
          reason: "最终成绩与推理成本展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 1, "locator": "图 1 · 最终成绩与推理成本"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-f2",
          kind: "figure",
          locator: "图 2 · Qwen 基座上的 CISPO",
          page: 6,
          status: "already-covered",
          reason: "既有条目已注明 Qwen2.5-32B 基座的零 RL 对照、AIME 口径，以及约一半训练步追平 DAPO；并未回填为 M1 预训练节省。",
          detailIds: [],
          priorCoverage: ["minimax-cispo"],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 6, "locator": "图 2 · Qwen 基座上的 CISPO"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-f3",
          kind: "figure",
          locator: "图 3 · 训练与推理概率对齐",
          page: 8,
          status: "added",
          reason: "本轮补录逐 token 概率一致性如何验收。",
          detailIds: ["appendix-china-minimax-m1-paper-precision"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 8, "locator": "图 3 · 训练与推理概率对齐"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-f4",
          kind: "figure",
          locator: "图 4 · RL 训练中的准确率和输出长度",
          page: 15,
          status: "excluded",
          reason: "曲线跟踪 RL 过程中输出长度和正确率，两者共同上升，不能识别长度本身的收益。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 15, "locator": "图 4 · RL 训练中的准确率和输出长度"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 作者",
          page: 22,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 22, "locator": "附录 A · 作者"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-s2-1",
          kind: "section",
          locator: "§2.1 · 持续预训练",
          page: 4,
          status: "already-covered",
          reason: "旧条目已记平滑扩窗、不同层衰减与早层局部偏好，也已区分续训数据域和学习率阶段。",
          detailIds: [],
          priorCoverage: ["audit-cn-m1-four-context", "audit-cn-m1-pretrain-domain", "minimax-m1-continual"],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 4, "locator": "§2.1 · 持续预训练"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-s3-2",
          kind: "section",
          locator: "§3.2 · RL 数值稳定性",
          page: 7,
          status: "added",
          reason: "本轮补录小梯度下的 AdamW 数值项。",
          detailIds: ["appendix-china-minimax-m1-paper-adam"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 7, "locator": "§3.2 · RL 数值稳定性"}]
        },
        {
          id: "appendix-china-minimax-m1-paper-s5",
          kind: "section",
          locator: "§5 · RL 输出长度与训练失衡",
          page: 12,
          status: "added",
          reason: "本轮补录RL 扩长的切换触发信号、正负轨迹的长度失衡。",
          detailIds: ["appendix-china-minimax-m1-paper-advance", "appendix-china-minimax-m1-paper-tails"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m1-paper", "page": 12, "locator": "§5 · RL 输出长度与训练失衡"}]
        }
      ],
      remainingQuestions: ["报告没有给出进入下一档输出窗口时困惑度收敛的数值阈值。"],
      coverageNote: "复核正文第 3–15 页与附录 A（第 22 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。持续预训练的扩窗和分层衰减解释已由原课覆盖。本轮四条补充均为 RL 工程条件。"
    },
    {
      sourceId: "minimax-m2-paper",
      chapterIds: ["architecture", "evaluation", "recipes"],
      details: [
        {
          id: "appendix-china-minimax-m2-paper-bilingual",
          topic: "翻译方向与评分器绑定",
          content: "全注意力和 SWA 在 MTOB 的 Kalamang→英语 BLEURT 分别为 60.0、45.0，HELMET ICL 为 75.8、72.7。同表 MATH 都为 60.3，MMLU 为 85.5、85.6。",
          whyItMatters: "个别知识题持平甚至略高，不能用来代替读上下文学习翻译的测试。",
          scope: "M2 尺度预训练检查点，未证明两种结构所有计算开销相等。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m2-paper", "page": 5, "locator": "表 2 · HELMET ICL / MTOB K-e BLEURT"}],
          newContribution: "新增反向翻译与其独立 BLEURT 度量，和旧图英语→Kalamang 的 ChrF 分开。",
          priorCoverage: ["audit-cn-m2-swa-lc"]
        },
        {
          id: "appendix-china-minimax-m2-paper-arc",
          topic: "两个设计在不同推理题型上的细小分差",
          content: "固定 17.8B 总、2B 激活和 500B token。基线、单加 MTP、改细粒度专家在 ARC-Challenge 25-shot 为 27.4/27.5/27.8；同三行在 KorBench 3-shot 为 14.1/15.0/14.8，最优变体互换。",
          whyItMatters: "按任务保留不同的对照顺序，微小差值还需多种子验证。",
          scope: "两个干预独立对同一小基线，非正式 M2。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m2-paper", "page": 4, "locator": "表 1 · ARC-Challenge 25-shot / KorBench 3-shot"}],
          newContribution: "新增此前图未列的 ARC 行及细专家在 KorBench 的相对次序。",
          priorCoverage: ["audit-cn-m2-grain-control"]
        },
        {
          id: "appendix-china-minimax-m2-paper-decaydata",
          topic: "长窗训练样本由三类来源组成",
          content: "衰减期同时保留短文本，长样本包括高质量代码拼接、天然长 PDF 和主题相关文档打包。分辨这些来源可以检查模型面对的是原生跨段依赖还是拼接边界。",
          whyItMatters: "自然长文和人为构造的等长序列未必拥有同样的远程监督。",
          scope: "M2 继续预训练，未公布三类精确配比。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m2-paper", "page": 7, "locator": "§3 Long-Context Extension · 衰减期长样本来源"}],
          newContribution: "给已有 9.3T 衰减时程补上样本构成与边界。",
          priorCoverage: ["audit-cn-m2-token-split"]
        },
        {
          id: "appendix-china-minimax-m2-paper-mtpgraph",
          topic: "多步预测时，哪些层共享、哪些输入分开处理？",
          content: "图 2 将词嵌入和输出头画为主干与各预测模块共享。每个模块分别规范化前一级隐藏态和移位 token 嵌入，两路经线性投影送入自己的 Transformer 块，各深度分别计算预测交叉熵。",
          whyItMatters: "共享词表矩阵不等于共享整个预测块。实现时要核对每个深度的标签偏移和两路输入。",
          scope: "M2 报告的训练计算图，不把示意图展开的模块数当成最初预训练的预测深度。",
          kind: "reported",
          evidence: [{"sourceId": "minimax-m2-paper", "page": 7, "locator": "图 2 · M2 的 MTP 模块计算图"}],
          newContribution: "已有条目记录复制、冻结和联训时序，此处补共享权重边界及逐深度的损失连接。",
          priorCoverage: ["audit-cn-m2-mtp-frozen"]
        }
      ],
      takeaways: [
        {
          idea: "双向翻译使用方向对应的评分器。",
          whenToUse: "用陌生语言测试模型从上下文学习时。",
          howToApply: "让两套注意力基线读取相同材料，同向比较 K→E 的 BLEURT 和 E→K 的 ChrF。",
          howToCheck: "逐方向记录差值，同时保留短任务持平的分项。",
          limit: "两种指标不共量纲，不能用差值互除来估计语向难度。",
          evidence: [{"sourceId": "minimax-m2-paper", "page": 5, "locator": "表 2 · HELMET ICL / MTOB K-e BLEURT"}]
        }
      ],
      units: [
        {
          id: "appendix-china-minimax-m2-paper-t1",
          kind: "table",
          locator: "表 1 · 小模型架构消融",
          page: 4,
          status: "added",
          reason: "本轮补录两个设计在不同推理题型上的细小分差。",
          detailIds: ["appendix-china-minimax-m2-paper-arc"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 4, "locator": "表 1 · 小模型架构消融"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-t2",
          kind: "table",
          locator: "表 2 · 预训练注意力对照",
          page: 5,
          status: "added",
          reason: "本轮补录翻译方向与评分器绑定。",
          detailIds: ["appendix-china-minimax-m2-paper-bilingual"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 5, "locator": "表 2 · 预训练注意力对照"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-t3",
          kind: "table",
          locator: "表 3 · SFT 注意力对照",
          page: 6,
          status: "already-covered",
          reason: "既有 SFT 后注意力比较含 SWE、τ² Telecom、IFBench、XBench-ds，已保留反向结果。",
          detailIds: [],
          priorCoverage: ["audit-cn-m2-swa-sft"],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 6, "locator": "表 3 · SFT 注意力对照"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-t4",
          kind: "table",
          locator: "表 4 · M2.7 发布评测",
          page: 28,
          status: "excluded",
          reason: "M2.7 发布评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 28, "locator": "表 4 · M2.7 发布评测"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f1",
          kind: "figure",
          locator: "图 1 · M2.7 最终能力",
          page: 1,
          status: "excluded",
          reason: "M2.7 最终能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 1, "locator": "图 1 · M2.7 最终能力"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f2",
          kind: "figure",
          locator: "图 2 · MTP 模块",
          page: 7,
          status: "added",
          reason: "新增共享嵌入与输出头、分开归一化与逐预测深度损失；此前条目讲冻结及复制日程。",
          detailIds: ["appendix-china-minimax-m2-paper-mtpgraph"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 7, "locator": "图 2 · MTP 模块"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f3",
          kind: "figure",
          locator: "图 3 · 代码智能体轨迹构造",
          page: 8,
          status: "excluded",
          reason: "代码智能体轨迹构造展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 8, "locator": "图 3 · 代码智能体轨迹构造"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f4",
          kind: "figure",
          locator: "图 4 · Forge RL 系统",
          page: 20,
          status: "excluded",
          reason: "Forge RL 系统展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 20, "locator": "图 4 · Forge RL 系统"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f5",
          kind: "figure",
          locator: "图 5 · 有界 FIFO",
          page: 22,
          status: "already-covered",
          reason: "已有生成队列、窗口大小、乱序容忍与陈旧度算例。",
          detailIds: [],
          priorCoverage: ["minimax-m2-offpolicy"],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 22, "locator": "图 5 · 有界 FIFO"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f6",
          kind: "figure",
          locator: "图 6 · 前缀树合并",
          page: 23,
          status: "already-covered",
          reason: "已有共用前缀与分支可见性说明，只认作多轮轨迹训练优化。",
          detailIds: [],
          priorCoverage: ["minimax-m2-offpolicy"],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 23, "locator": "图 6 · 前缀树合并"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f7",
          kind: "figure",
          locator: "图 7 · 交错思考",
          page: 25,
          status: "excluded",
          reason: "交错思考展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 25, "locator": "图 7 · 交错思考"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f8",
          kind: "figure",
          locator: "图 8 · 迭代系统",
          page: 26,
          status: "excluded",
          reason: "迭代系统展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 26, "locator": "图 8 · 迭代系统"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f9",
          kind: "figure",
          locator: "图 9 · 系列能力变化",
          page: 29,
          status: "excluded",
          reason: "系列能力变化展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 29, "locator": "图 9 · 系列能力变化"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-f10",
          kind: "figure",
          locator: "图 10 · MLE Bench 多次试验",
          page: 30,
          status: "excluded",
          reason: "MLE Bench 多次试验展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 30, "locator": "图 10 · MLE Bench 多次试验"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 作者",
          page: 35,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 35, "locator": "附录 A · 作者"}]
        },
        {
          id: "appendix-china-minimax-m2-paper-s3",
          kind: "section",
          locator: "§3 · 预训练数据与扩窗",
          page: 6,
          status: "added",
          reason: "本轮补录长窗训练样本由三类来源组成。",
          detailIds: ["appendix-china-minimax-m2-paper-decaydata"],
          priorCoverage: [],
          evidence: [{"sourceId": "minimax-m2-paper", "page": 6, "locator": "§3 · 预训练数据与扩窗"}]
        }
      ],
      remainingQuestions: ["衰减期天然长文、拼接代码与同主题打包的 token 比例没有逐项列出。"],
      coverageNote: "复核正文第 3–30 页与附录 A（第 35 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "moonlight-muon",
      chapterIds: ["optimization", "systems", "scaling"],
      details: [
        {
          id: "appendix-china-moonlight-muon-grid",
          topic: "按预算调优 AdamW 后才比较 Muon",
          content: "稠密模型从 399M 到 1.5B 非嵌入参数，序列长 8K。对 AdamW 搜索模型规模、token、学习率与批量，再把其选择复用于校准更新幅度的 Muon。8K loss 的拟合指数分别为 −0.054（AdamW）和 −0.052（Muon）。",
          whyItMatters: "截距也影响两条曲线的相对位置，仅比较指数会误读预算效率。",
          scope: "私有语料、稠密拟合区间，非 16B MoE 正式训练。",
          kind: "reported",
          evidence: [
            {"sourceId": "moonlight-muon", "page": 7, "locator": "§3.2 表 2–3；附录 B 表 9 第 14 页"},
            {"sourceId": "moonlight-muon", "page": 14, "locator": "附录 B 表 9 · AdamW 预算拟合"},
            {"sourceId": "moonlight-muon", "page": 6, "locator": "§3.2 · Baseline Grid Search"}
          ],
          newContribution: "补基线调参过程与拟合口径，和单次 RMS 对照区分。",
          priorCoverage: ["kimi-muon-spectral"]
        },
        {
          id: "appendix-china-moonlight-muon-sft",
          topic: "预训练与 SFT 的优化器可以独立更换",
          content: "同用 1.2T 检查点系列，SFT 在 Tulu-3 混合上训两轮、4K 长度、学习率从 5e−5 线性降到零。以 AdamW 预训起点为例，SFT 从 AdamW 改 Muon 时 MMLU EM 从 52.0 升到 55.3，GSM8K EM 从 64.6 降到 62.1。",
          whyItMatters: "同一种下游优化器对不同任务可能方向相反。",
          scope: "监督微调后的评分，保留上游起点和 shot 数。",
          kind: "reported",
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.1 表 6 · Moonlight at 1.2T"}],
          newContribution: "新增预训练与微调优化器的二因素交叉实验。",
          priorCoverage: []
        },
        {
          id: "appendix-china-moonlight-muon-public",
          topic: "在另一种预训练起点上复核 SFT 优化器",
          content: "固定 Qwen2.5-7B，Tulu-3 混合、8K 序列和余弦 2e−5→2e−6。Adam 与 Muon SFT 的 HumanEval pass@1 为 79.3、77.4，GSM8K 5-shot EM 为 89.8、85.8。",
          whyItMatters: "换预训练起点后，不能把 Moonlight 上的优化器排序直接搬来。",
          scope: "独立 SFT 实验，不并入 Moonlight 预训练损失。",
          kind: "reported",
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.2 表 7 · Qwen2.5-7B 的 SFT"}],
          newContribution: "增加外部预训练基座上的反例与不同 SFT 序列日程。",
          priorCoverage: []
        },
        {
          id: "appendix-china-moonlight-muon-spectrum",
          topic: "谱熵统计的采样单位",
          content: "作者将矩阵分成注意力 Q/O、K/V、路由专家、共享专家、router、稠密层六组，各组跨层做宏平均。出于效率，路由专家每层只抽 64 个中的 3 个。",
          whyItMatters: "可用谱监控比较优化器，但需要保留采样误差和跨层平均的边界。",
          scope: "训练权重统计，图示的是估计，非所有专家的全量统计。",
          kind: "reported",
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "图 4 · SVD entropy；附录 F 图 9–10"}],
          newContribution: "补谱指标分组与专家子样本数。",
          priorCoverage: ["kimi-muon-spectral"]
        },
        {
          id: "appendix-china-moonlight-muon-gatesim",
          topic: "门控缩放常数如何由模拟路由得到？",
          content: "图 6 从标准正态采样专家 logits，施加 sigmoid，取分数最高的 k 项并归一化成概率 p。每次计算 1/√Σp²，再对多次采样结果取均值作为缩放因子。",
          whyItMatters: "多个独立、同方差的专家输出加权后，方差与 Σp² 成正比。缩放估计与假设的路由分布相关。",
          scope: "附录 C 的模拟程序，不直接测量真实 token 上专家输出的协方差。",
          kind: "reported",
          evidence: [{"sourceId": "moonlight-muon", "page": 16, "locator": "图 6 · calc_gate_scaling_factor"}],
          newContribution: "旧记录只给门值 2.446，这里补模拟的分布、重归一化和取平均的顺序。",
          priorCoverage: ["audit-cn-moon-no-mtp"]
        }
      ],
      takeaways: [
        {
          idea: "把训练优化器和微调优化器当成两个实验因素。",
          whenToUse: "已有两类预训练检查点，需要决定下游优化器时。",
          howToApply: "从每个基座各分出两条 SFT 运行，共享语料、轮数、长度和日程。",
          howToCheck: "每次固定一个基座，逐项比较 MMLU、GSM8K 与 HumanEval。",
          limit: "Moonlight 结果不能直接替代不同来源基座的微调测试。",
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.1 表 6 · Moonlight at 1.2T"}]
        }
      ],
      units: [
        {
          id: "appendix-china-moonlight-muon-t1",
          kind: "table",
          locator: "表 1 · 更新 RMS 与矩阵形状",
          page: 6,
          status: "already-covered",
          reason: "已说明更新 RMS 依赖矩阵形状与 AdamW 例外。",
          detailIds: [],
          priorCoverage: ["audit-cn-moon-rms-shape"],
          evidence: [{"sourceId": "moonlight-muon", "page": 6, "locator": "表 1 · 更新 RMS 与矩阵形状"}]
        },
        {
          id: "appendix-china-moonlight-muon-t2",
          kind: "table",
          locator: "表 2 · 稠密缩放实验配置",
          page: 7,
          status: "added",
          reason: "本轮补录按预算调优 AdamW 后才比较 Muon。",
          detailIds: ["appendix-china-moonlight-muon-grid"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 7, "locator": "表 2 · 稠密缩放实验配置"}]
        },
        {
          id: "appendix-china-moonlight-muon-t3",
          kind: "table",
          locator: "表 3 · Muon 与 AdamW 拟合",
          page: 7,
          status: "added",
          reason: "本轮补录按预算调优 AdamW 后才比较 Muon。",
          detailIds: ["appendix-china-moonlight-muon-grid"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 7, "locator": "表 3 · Muon 与 AdamW 拟合"}]
        },
        {
          id: "appendix-china-moonlight-muon-t4",
          kind: "table",
          locator: "表 4 · 约 1.2T 检查点",
          page: 8,
          status: "excluded",
          reason: "约 1.2T 检查点展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 8, "locator": "表 4 · 约 1.2T 检查点"}]
        },
        {
          id: "appendix-china-moonlight-muon-t5",
          kind: "table",
          locator: "表 5 · 最终基准",
          page: 9,
          status: "excluded",
          reason: "最终基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 9, "locator": "表 5 · 最终基准"}]
        },
        {
          id: "appendix-china-moonlight-muon-t6",
          kind: "table",
          locator: "表 6 · 交叉选择预训与 SFT 优化器",
          page: 10,
          status: "added",
          reason: "本轮补录预训练与 SFT 的优化器可以独立更换。",
          detailIds: ["appendix-china-moonlight-muon-sft"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "表 6 · 交叉选择预训与 SFT 优化器"}]
        },
        {
          id: "appendix-china-moonlight-muon-t7",
          kind: "table",
          locator: "表 7 · Qwen 起点的 SFT",
          page: 10,
          status: "added",
          reason: "本轮补录在另一种预训练起点上复核 SFT 优化器。",
          detailIds: ["appendix-china-moonlight-muon-public"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "表 7 · Qwen 起点的 SFT"}]
        },
        {
          id: "appendix-china-moonlight-muon-t8",
          kind: "table",
          locator: "表 8 · 更新 RMS 扫描",
          page: 14,
          status: "already-covered",
          reason: "已有 0.1、0.2、0.4、0.8 的验证损失扫描，不将每一格训练状态统计当作独立效果。",
          detailIds: [],
          priorCoverage: ["audit-cn-moon-rms-ablation"],
          evidence: [{"sourceId": "moonlight-muon", "page": 14, "locator": "表 8 · 更新 RMS 扫描"}]
        },
        {
          id: "appendix-china-moonlight-muon-t9",
          kind: "table",
          locator: "表 9 · AdamW 分配预算拟合",
          page: 14,
          status: "added",
          reason: "本轮补录按预算调优 AdamW 后才比较 Muon。",
          detailIds: ["appendix-china-moonlight-muon-grid"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 14, "locator": "表 9 · AdamW 分配预算拟合"}]
        },
        {
          id: "appendix-china-moonlight-muon-t10",
          kind: "table",
          locator: "表 10 · 高成本模型成绩",
          page: 17,
          status: "excluded",
          reason: "高成本模型成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 17, "locator": "表 10 · 高成本模型成绩"}]
        },
        {
          id: "appendix-china-moonlight-muon-f1",
          kind: "figure",
          locator: "图 1 · Muon 缩放概览",
          page: 1,
          status: "excluded",
          reason: "Muon 缩放概览展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 1, "locator": "图 1 · Muon 缩放概览"}]
        },
        {
          id: "appendix-china-moonlight-muon-f2",
          kind: "figure",
          locator: "图 2 · 权重衰减消融",
          page: 4,
          status: "already-covered",
          reason: "原论文卡记录 800M/100B token 的 AdamW、Muon 与加权重衰减的 Muon 对照，以及验证损失早晚阶段的反转。",
          detailIds: [],
          priorCoverage: ["长训权重漂移"],
          evidence: [{"sourceId": "moonlight-muon", "page": 4, "locator": "图 2 · 权重衰减消融"}]
        },
        {
          id: "appendix-china-moonlight-muon-f3",
          kind: "figure",
          locator: "图 3 · 优化器缩放",
          page: 7,
          status: "added",
          reason: "本轮补录按预算调优 AdamW 后才比较 Muon。",
          detailIds: ["appendix-china-moonlight-muon-grid"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 7, "locator": "图 3 · 优化器缩放"}]
        },
        {
          id: "appendix-china-moonlight-muon-f4",
          kind: "figure",
          locator: "图 4 · 谱熵与样本组",
          page: 10,
          status: "added",
          reason: "本轮补录谱熵统计的采样单位。",
          detailIds: ["appendix-china-moonlight-muon-spectrum"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "图 4 · 谱熵与样本组"}]
        },
        {
          id: "appendix-china-moonlight-muon-f5",
          kind: "figure",
          locator: "图 5 · AdamW 超参搜索",
          page: 15,
          status: "added",
          reason: "本轮补录按预算调优 AdamW 后才比较 Muon。",
          detailIds: ["appendix-china-moonlight-muon-grid"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 15, "locator": "图 5 · AdamW 超参搜索"}]
        },
        {
          id: "appendix-china-moonlight-muon-f6",
          kind: "figure",
          locator: "图 6 · 门值缩放计算",
          page: 16,
          status: "added",
          reason: "新增模拟门值缩放的估计程序；原课已列标定值 2.446。",
          detailIds: ["appendix-china-moonlight-muon-gatesim"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 16, "locator": "图 6 · 门值缩放计算"}]
        },
        {
          id: "appendix-china-moonlight-muon-f7",
          kind: "figure",
          locator: "图 7 · 训练动态",
          page: 17,
          status: "already-covered",
          reason: "旧课已记 (c,d) 的第一层大 logit 与其占比。另两幅将 Moonlight 和 Moonlight-A 的 loss、梯度范数随步数并列，本轮不从非平滑曲线反推精确分数。",
          detailIds: [],
          priorCoverage: ["audit-cn-moon-attn-outlier"],
          evidence: [{"sourceId": "moonlight-muon", "page": 17, "locator": "图 7 · 训练动态"}]
        },
        {
          id: "appendix-china-moonlight-muon-f8",
          kind: "figure",
          locator: "图 8 · GSM8K 与算力",
          page: 18,
          status: "excluded",
          reason: "GSM8K 与算力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 18, "locator": "图 8 · GSM8K 与算力"}]
        },
        {
          id: "appendix-china-moonlight-muon-f9",
          kind: "figure",
          locator: "图 9 · 注意力奇异谱",
          page: 18,
          status: "added",
          reason: "本轮补录谱熵统计的采样单位。",
          detailIds: ["appendix-china-moonlight-muon-spectrum"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 18, "locator": "图 9 · 注意力奇异谱"}]
        },
        {
          id: "appendix-china-moonlight-muon-f10",
          kind: "figure",
          locator: "图 10 · FFN 奇异谱",
          page: 19,
          status: "added",
          reason: "本轮补录谱熵统计的采样单位。",
          detailIds: ["appendix-china-moonlight-muon-spectrum"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 19, "locator": "图 10 · FFN 奇异谱"}]
        },
        {
          id: "appendix-china-moonlight-muon-a",
          kind: "appendix-section",
          locator: "附录 A · 更新 RMS 推导",
          page: 14,
          status: "already-covered",
          reason: "已有理想正交矩阵更新的 RMS 形状规律和表 8 的小规模验证损失。",
          detailIds: [],
          priorCoverage: ["形状校准", "audit-cn-moon-rms-ablation"],
          evidence: [{"sourceId": "moonlight-muon", "page": 14, "locator": "附录 A · 更新 RMS 推导"}]
        },
        {
          id: "appendix-china-moonlight-muon-b",
          kind: "appendix-section",
          locator: "附录 B · AdamW 基线拟合",
          page: 14,
          status: "added",
          reason: "本轮补录按预算调优 AdamW 后才比较 Muon。",
          detailIds: ["appendix-china-moonlight-muon-grid"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 14, "locator": "附录 B · AdamW 基线拟合"}]
        },
        {
          id: "appendix-china-moonlight-muon-c",
          kind: "appendix-section",
          locator: "附录 C · 架构",
          page: 15,
          status: "already-covered",
          reason: "已记 MTP 删除、门值缩放和路由偏置调整；图 6 的缩放估计程序另以新增条目列出。",
          detailIds: [],
          priorCoverage: ["audit-cn-moon-no-mtp", "audit-cn-moon-route-rate"],
          evidence: [{"sourceId": "moonlight-muon", "page": 15, "locator": "附录 C · 架构"}]
        },
        {
          id: "appendix-china-moonlight-muon-d",
          kind: "appendix-section",
          locator: "附录 D · 稳定性",
          page: 15,
          status: "already-covered",
          reason: "已有条目覆盖大 logit 的占比及 RMSNorm γ 衰减。附录的本次运行稳定性观察不能当作所有 Muon 模型的保证。",
          detailIds: [],
          priorCoverage: ["audit-cn-moon-attn-outlier", "audit-cn-moon-gamma-decay"],
          evidence: [{"sourceId": "moonlight-muon", "page": 15, "locator": "附录 D · 稳定性"}]
        },
        {
          id: "appendix-china-moonlight-muon-e",
          kind: "appendix-section",
          locator: "附录 E · 与高预算模型比较",
          page: 16,
          status: "excluded",
          reason: "与高预算模型比较的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 16, "locator": "附录 E · 与高预算模型比较"}]
        },
        {
          id: "appendix-china-moonlight-muon-f",
          kind: "appendix-section",
          locator: "附录 F · 权重奇异谱",
          page: 16,
          status: "added",
          reason: "本轮补录谱熵统计的采样单位。",
          detailIds: ["appendix-china-moonlight-muon-spectrum"],
          priorCoverage: [],
          evidence: [{"sourceId": "moonlight-muon", "page": 16, "locator": "附录 F · 权重奇异谱"}]
        }
      ],
      remainingQuestions: ["优化器交叉试验未报告多个 SFT 随机种子的置信区间。"],
      coverageNote: "复核正文第 4–10 页与附录 A–F（第 14–19 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "kimi-k2-paper",
      chapterIds: ["optimization", "data", "systems"],
      details: [
        {
          id: "appendix-china-kimi-k2-paper-sparsity",
          topic: "同损失的计算预算如何随专家池变化",
          content: "小规模实验固定每 token 选 8 个路由和 1 个共享专家，改变总专家数。拟合到验证损失 1.5 时，稀疏度 8、16、32 的计算量分别是稀疏度 48 的 1.69、1.39、1.15 倍。",
          whyItMatters: "路由专家总数能改变模型容量，即便每次激活数不变。",
          scope: "Muon MoE 的拟合等损失预算，非生产墙钟加速倍数。",
          kind: "reported",
          evidence: [{"sourceId": "kimi-k2-paper", "page": 7, "locator": "§2.3 图 5 · Sparsity Scaling Law"}],
          newContribution: "从正式专家数推进到设计实验中的等损失 FLOPs 比。",
          priorCoverage: ["kimi-k2-topology"]
        },
        {
          id: "appendix-china-kimi-k2-paper-heads",
          topic: "多一倍注意力头的预训练收益有多大",
          content: "在多个预算的小规模模型中，对比头数约等于层数与头数为其两倍。在等训练 token 条件下，翻倍使验证损失相对降低约 0.5%–1.2%。",
          whyItMatters: "这个量可与部署计算成本分别记录，两者的分母不同。",
          scope: "预训练实验固定 token，未声明增加头后每步 FLOPs 不变。",
          kind: "reported",
          evidence: [{"sourceId": "kimi-k2-paper", "page": 7, "locator": "§2.3 图 6 · iso-token attention heads"}],
          newContribution: "原课记录 128K 推理成本，这里补决策另一侧的训练损失曲线。",
          priorCoverage: ["kimi-k2-topology"]
        },
        {
          id: "appendix-china-kimi-k2-paper-chunks",
          topic: "改写长文时保留跨片段条件",
          content: "示意图将 4096 token 节选切为约 256 token 片段，顺序改写并保留上下文，再拼回输出；另以语义一致性检查过滤偏离原文的改写。",
          whyItMatters: "将块打乱或独立改写容易造成跨段指代丢失。",
          scope: "图示块长属于知识改写管线示例，非基础模型上下文。",
          kind: "reported",
          evidence: [
            {"sourceId": "kimi-k2-paper", "page": 6, "locator": "图 4 · Auto-regressive chunk-wise rephrasing"},
            {"sourceId": "kimi-k2-paper", "page": 5, "locator": "§2.2 · Fidelity verification"}
          ],
          newContribution: "已有记录是 SimpleQA 改写重复对照，新增改写片段与检查步骤。",
          priorCoverage: ["kimi-k2-data"]
        },
        {
          id: "appendix-china-kimi-k2-paper-hypothesis",
          topic: "为何要监控投影的相对方向",
          content: "作者假设 Muon 使更新和权重有较高有效秩，部分奇异方向相合可能累积增大奇异值，再经 Q、K 的双线性乘积放大特定 logit。这是对现象的解释假设。",
          whyItMatters: "监控逐头极值时应同时看权重方向与投影输出，单看整体 loss 可能滞后。",
          scope: "附录 E 的机制假设，没有单独因果验证。",
          kind: "mechanism",
          evidence: [{"sourceId": "kimi-k2-paper", "page": 31, "locator": "附录 E · Attention-specific amplification，式 (4)–(6)"}],
          newContribution: "此前有阈值和触发比例，新增作者对放大路径的假设与证据边界。",
          priorCoverage: ["kimi-k2-qkclip"]
        }
      ],
      takeaways: [
        {
          idea: "先画等损失计算量，再测专家通信开销。",
          whenToUse: "准备在固定激活预算下扩大专家池时。",
          howToApply: "固定每 token 路由数、共享专家数，横向扫描总专家数。",
          howToCheck: "选择同一验证损失，读取对应 FLOPs，然后单测派发耗时与权重需求。",
          limit: "拟合读数只覆盖扫过的规模与数据。",
          evidence: [{"sourceId": "kimi-k2-paper", "page": 7, "locator": "§2.3 图 5 · Sparsity Scaling Law"}]
        }
      ],
      units: [
        {
          id: "appendix-china-kimi-k2-paper-t1",
          kind: "table",
          locator: "表 1 · 知识改写与重复",
          page: 5,
          status: "already-covered",
          reason: "早期检查点的三组 Wiki 改写/重复与 SimpleQA 准确率在原课程中已完整出现。",
          detailIds: [],
          priorCoverage: ["kimi-k2-data"],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 5, "locator": "表 1 · 知识改写与重复"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-t2",
          kind: "table",
          locator: "表 2 · 配置比较",
          page: 6,
          status: "already-covered",
          reason: "已有 K2 总/激活量、专家数与路由数、稠密层和分组配置。",
          detailIds: [],
          priorCoverage: ["kimi-k2-topology", "audit-cn-k2-active-exact"],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 6, "locator": "表 2 · 配置比较"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-t3",
          kind: "table",
          locator: "表 3 · Instruct 评测",
          page: 16,
          status: "excluded",
          reason: "Instruct 评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 16, "locator": "表 3 · Instruct 评测"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-t4",
          kind: "table",
          locator: "表 4 · Base 评测",
          page: 18,
          status: "excluded",
          reason: "公开基座比较缺少等训练量与等参数控制，保留在原评测而不当作架构归因。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 18, "locator": "表 4 · Base 评测"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-t5",
          kind: "table",
          locator: "表 5 · 评测插件清单",
          page: 19,
          status: "excluded",
          reason: "评测插件清单展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 19, "locator": "表 5 · 评测插件清单"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-t6",
          kind: "table",
          locator: "表 6 · 安全评测",
          page: 19,
          status: "excluded",
          reason: "安全评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 19, "locator": "表 6 · 安全评测"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f1",
          kind: "figure",
          locator: "图 1 · 发布成绩",
          page: 1,
          status: "excluded",
          reason: "发布成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 1, "locator": "图 1 · 发布成绩"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f2",
          kind: "figure",
          locator: "图 2 · 异常注意力分数",
          page: 4,
          status: "already-covered",
          reason: "旧条目明确引用图 2 的中等规模异常最大 logit 与阈值干预。",
          detailIds: [],
          priorCoverage: ["kimi-k2-qkclip"],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 4, "locator": "图 2 · 异常注意力分数"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f3",
          kind: "figure",
          locator: "图 3 · 生产训练损失",
          page: 5,
          status: "already-covered",
          reason: "旧条目的限制栏记载无 loss spike 是 K2 正式训练的观测；图略去开头、展示的逐步值不作平滑对照。",
          detailIds: [],
          priorCoverage: ["kimi-k2-qkclip"],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 5, "locator": "图 3 · 生产训练损失"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f4",
          kind: "figure",
          locator: "图 4 · 分块改写",
          page: 6,
          status: "added",
          reason: "本轮补录改写长文时保留跨片段条件。",
          detailIds: ["appendix-china-kimi-k2-paper-chunks"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 6, "locator": "图 4 · 分块改写"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f5",
          kind: "figure",
          locator: "图 5 · 稀疏度缩放",
          page: 7,
          status: "added",
          reason: "本轮补录同损失的计算预算如何随专家池变化。",
          detailIds: ["appendix-china-kimi-k2-paper-sparsity"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 7, "locator": "图 5 · 稀疏度缩放"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f6",
          kind: "figure",
          locator: "图 6 · 头数与验证损失",
          page: 7,
          status: "added",
          reason: "本轮补录多一倍注意力头的预训练收益有多大。",
          detailIds: ["appendix-china-kimi-k2-paper-heads"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 7, "locator": "图 6 · 头数与验证损失"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f7",
          kind: "figure",
          locator: "图 7 · 流水线计算通信卸载",
          page: 8,
          status: "already-covered",
          reason: "旧条目的 1F1B 调度含上一微批卸载与下一反向预取，该图并不报告速度对照。",
          detailIds: [],
          priorCoverage: ["kimi-k2-activation"],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 8, "locator": "图 7 · 流水线计算通信卸载"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f8",
          kind: "figure",
          locator: "图 8 · 工具轨迹",
          page: 10,
          status: "excluded",
          reason: "工具轨迹展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 10, "locator": "图 8 · 工具轨迹"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f9",
          kind: "figure",
          locator: "图 9 · 工具嵌入分布",
          page: 10,
          status: "excluded",
          reason: "工具嵌入分布用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 10, "locator": "图 9 · 工具嵌入分布"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f10",
          kind: "figure",
          locator: "图 10 · 检查点更新",
          page: 14,
          status: "excluded",
          reason: "检查点更新展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 14, "locator": "图 10 · 检查点更新"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f11",
          kind: "figure",
          locator: "图 11 · 中文内部基准",
          page: 29,
          status: "excluded",
          reason: "中文内部基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 29, "locator": "图 11 · 中文内部基准"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f12",
          kind: "figure",
          locator: "图 12 · QK-Clip 小模型",
          page: 30,
          status: "already-covered",
          reason: "已记小模型 τ=30 与不裁剪 Muon 的验证损失近似、下游未见明显退化。",
          detailIds: [],
          priorCoverage: ["audit-cn-k2-qk-small"],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 30, "locator": "图 12 · QK-Clip 小模型"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f13",
          kind: "figure",
          locator: "图 13 · RL 权重同步",
          page: 32,
          status: "excluded",
          reason: "RL 权重同步展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 32, "locator": "图 13 · RL 权重同步"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 作者",
          page: 25,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 25, "locator": "附录 A · 作者"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-b",
          kind: "appendix-section",
          locator: "附录 B · 工具模板",
          page: 26,
          status: "excluded",
          reason: "工具模板的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 26, "locator": "附录 B · 工具模板"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-c",
          kind: "appendix-section",
          locator: "附录 C · 评测协议",
          page: 27,
          status: "excluded",
          reason: "评测协议的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 27, "locator": "附录 C · 评测协议"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-d",
          kind: "appendix-section",
          locator: "附录 D · QK-Clip 小模型对照",
          page: 29,
          status: "already-covered",
          reason: "同一 0.5B 激活/3B 总参数、τ=30 的规模与验证已由原记录处理。",
          detailIds: [],
          priorCoverage: ["audit-cn-k2-qk-small"],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 29, "locator": "附录 D · QK-Clip 小模型对照"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-e",
          kind: "appendix-section",
          locator: "附录 E · Muon 与 logit 爆炸假设",
          page: 30,
          status: "added",
          reason: "本轮补录为何要监控投影的相对方向。",
          detailIds: ["appendix-china-kimi-k2-paper-hypothesis"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 30, "locator": "附录 E · Muon 与 logit 爆炸假设"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f",
          kind: "appendix-section",
          locator: "附录 F · RL 裁判细则",
          page: 31,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 31, "locator": "附录 F · RL 裁判细则"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f-1",
          kind: "appendix-section",
          locator: "附录 F.1 · 核心量表",
          page: 31,
          status: "excluded",
          reason: "核心量表的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 31, "locator": "附录 F.1 · 核心量表"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f-2",
          kind: "appendix-section",
          locator: "附录 F.2 · 指定量表",
          page: 31,
          status: "excluded",
          reason: "指定量表的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 31, "locator": "附录 F.2 · 指定量表"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-f-3",
          kind: "appendix-section",
          locator: "附录 F.3 · 局限",
          page: 31,
          status: "excluded",
          reason: "局限的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 31, "locator": "附录 F.3 · 局限"}]
        },
        {
          id: "appendix-china-kimi-k2-paper-g",
          kind: "appendix-section",
          locator: "附录 G · RL 引擎切换",
          page: 32,
          status: "excluded",
          reason: "RL 引擎切换的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k2-paper", "page": 32, "locator": "附录 G · RL 引擎切换"}]
        }
      ],
      remainingQuestions: ["小模型稀疏度拟合没有给出相对于稀疏度 48 的生产集群墙钟或能耗倍数。"],
      coverageNote: "复核正文第 4–19 页与附录 A–G（第 25–32 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    },
    {
      sourceId: "kimi-k25-paper",
      chapterIds: ["multimodal-recipes", "systems", "recipes"],
      details: [
        {
          id: "appendix-china-kimi-k25-paper-visionrl",
          topic: "视觉 RL 前后可观测到文本任务变化",
          content: "表 2 中 MMLU-Pro 84.7→86.4，GPQA-Diamond 84.3→86.4，LongBench v2 56.7→58.9。前后来自同一训练过程，表中未列等步数纯文本 RL 对照。",
          whyItMatters: "跨模态转移的阶段性观测有价值，但需额外对照才能分离训练时长和模态贡献。",
          scope: "视觉强化学习后的文本评测，独立于图文联合预训练。",
          kind: "reported",
          evidence: [{"sourceId": "kimi-k25-paper", "page": 4, "locator": "§2.2 表 2 · Before / After Vision-RL"}],
          newContribution: "新增迁移指标与缺失对照条件，区别于旧课的融入时机消融。",
          priorCoverage: []
        },
        {
          id: "appendix-china-kimi-k25-paper-swarm",
          topic: "并行工作的人时和完成时延怎样分开",
          content: "每阶段将主智能体动作数与并行组中最慢子智能体的步数相加，再跨阶段求和。编排器接受训练，专业子智能体保持冻结。关键路径步数和全部子任务步数是不同的成本。",
          whyItMatters: "大批并行尝试可能缩短延迟，同时增加总工具调用。",
          scope: "PARL 后训练与评测预算，步数是近似延迟度量。",
          kind: "reported",
          evidence: [
            {"sourceId": "kimi-k25-paper", "page": 6, "locator": "§2.3 Critical Steps as Resource Constraint · 图 4"},
            {"sourceId": "kimi-k25-paper", "page": 5, "locator": "§2.3 · 可训练编排器和冻结子智能体"}
          ],
          newContribution: "此前记录视觉和文本的联合训练，本次补 RL 资源计量。",
          priorCoverage: []
        },
        {
          id: "appendix-china-kimi-k25-paper-limits",
          topic: "群体智能体的步数上限按角色记录",
          content: "BrowseComp 中编排器上限 15 步，每个子智能体 100 步；WideSearch 对二者均设 100 步。限制统计工具调用及环境交互。",
          whyItMatters: "若一个方案可并行派出许多子任务，单个角色的上限不能代替总成本。",
          scope: "Agent Swarm 的推理评测配置，不代表预训练 token。",
          kind: "reported",
          evidence: [{"sourceId": "kimi-k25-paper", "page": 28, "locator": "附录 E.8 · Step Limits"}],
          newContribution: "补复现群体评测时各任务的独立角色上限。",
          priorCoverage: []
        },
        {
          id: "appendix-china-kimi-k25-paper-visionmix",
          topic: "视觉资料可以兼有文字识别与问题重构监督",
          content: "七类来源覆盖描述、交错图文、OCR、知识、感知、视频和 agent。合成描述限量以减少幻觉；没有显式问题的学科材料可用少样例上下文重构为从中小学到大学的题目。",
          whyItMatters: "图文数量相同，监督可能分别来自原材料或重构问题，应分开追踪错误。",
          scope: "联合预训练语料构造；各类比例未逐项公开。",
          kind: "reported",
          evidence: [{"sourceId": "kimi-k25-paper", "page": 23, "locator": "附录 B.3 · Vision data"}],
          newContribution: "补视觉语料的来源标签、合成约束与构题流程。",
          priorCoverage: ["kimi-k25-native-resolution"]
        }
      ],
      takeaways: [
        {
          idea: "并行智能体同时计关键路径步数与总动作数。",
          whenToUse: "多个子任务可以并发且延迟是产品约束时。",
          howToApply: "逐阶段记录编排器步数、每个子任务步数，分别作最长路径和加总。",
          howToCheck: "在相近任务分数下比较关键路径、实际时延及总工具调用。",
          limit: "步骤耗时可能不均，关键路径步数是近似量。",
          evidence: [
            {"sourceId": "kimi-k25-paper", "page": 6, "locator": "§2.3 Critical Steps as Resource Constraint · 图 4"},
            {"sourceId": "kimi-k25-paper", "page": 5, "locator": "§2.3 · 可训练编排器和冻结子智能体"}
          ]
        }
      ],
      units: [
        {
          id: "appendix-china-kimi-k25-paper-t1",
          kind: "table",
          locator: "表 1 · 融合时机对照",
          page: 3,
          status: "already-covered",
          reason: "原记录已有三种时点与比例、OCR/视觉推理/文本推理逐项结果及预算条件。",
          detailIds: [],
          priorCoverage: ["audit-cn-k25-vision-ratio-control", "integrated-kimi-fusion-controls"],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 3, "locator": "表 1 · 融合时机对照"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-t2",
          kind: "table",
          locator: "表 2 · 视觉 RL 前后文本能力",
          page: 4,
          status: "added",
          reason: "本轮补录视觉 RL 前后可观测到文本任务变化。",
          detailIds: ["appendix-china-kimi-k25-paper-visionrl"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 4, "locator": "表 2 · 视觉 RL 前后文本能力"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-t3",
          kind: "table",
          locator: "表 3 · 训练模块日程",
          page: 7,
          status: "already-covered",
          reason: "已有视觉塔、联合训练、中训的 token、序列长及可训练模块区分。",
          detailIds: [],
          priorCoverage: ["kimi-k25-native-resolution", "audit-cn-k25-vit-loss", "audit-cn-k25-mid-yarn"],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 7, "locator": "表 3 · 训练模块日程"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-t4",
          kind: "table",
          locator: "表 4 · 最终能力",
          page: 12,
          status: "excluded",
          reason: "最终能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 12, "locator": "表 4 · 最终能力"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-t5",
          kind: "table",
          locator: "表 5 · 输出与预算",
          page: 13,
          status: "excluded",
          reason: "比较模型的输出长度与成绩，上游训练和解码协议不完全匹配，不归入基础训练。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 13, "locator": "表 5 · 输出与预算"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-t6",
          kind: "table",
          locator: "表 6 · 单智能体与群体智能体",
          page: 14,
          status: "added",
          reason: "本轮补录群体智能体的步数上限按角色记录。",
          detailIds: ["appendix-china-kimi-k25-paper-limits"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 14, "locator": "表 6 · 单智能体与群体智能体"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f1",
          kind: "figure",
          locator: "图 1 · 最终成绩",
          page: 1,
          status: "excluded",
          reason: "最终成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 1, "locator": "图 1 · 最终成绩"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f2",
          kind: "figure",
          locator: "图 2 · 视觉 RL 曲线",
          page: 4,
          status: "added",
          reason: "本轮补录视觉 RL 前后可观测到文本任务变化。",
          detailIds: ["appendix-china-kimi-k25-paper-visionrl"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 4, "locator": "图 2 · 视觉 RL 曲线"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f3",
          kind: "figure",
          locator: "图 3 · 编排器与子智能体",
          page: 5,
          status: "added",
          reason: "本轮补录并行工作的人时和完成时延怎样分开。",
          detailIds: ["appendix-china-kimi-k25-paper-swarm"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 5, "locator": "图 3 · 编排器与子智能体"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f4",
          kind: "figure",
          locator: "图 4 · 群体 RL 动态",
          page: 6,
          status: "added",
          reason: "本轮补录并行工作的人时和完成时延怎样分开。",
          detailIds: ["appendix-china-kimi-k25-paper-swarm"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 6, "locator": "图 4 · 群体 RL 动态"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f5",
          kind: "figure",
          locator: "图 5 · token 效率 RL",
          page: 10,
          status: "excluded",
          reason: "token 效率 RL展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 10, "locator": "图 5 · token 效率 RL"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f6",
          kind: "figure",
          locator: "图 6 · 智能体角色",
          page: 14,
          status: "excluded",
          reason: "智能体角色用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 14, "locator": "图 6 · 智能体角色"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f7",
          kind: "figure",
          locator: "图 7 · 群体评测设置",
          page: 14,
          status: "excluded",
          reason: "群体评测设置展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 14, "locator": "图 7 · 群体评测设置"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f8",
          kind: "figure",
          locator: "图 8 · 延迟与正确率",
          page: 15,
          status: "excluded",
          reason: "延迟与正确率展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 15, "locator": "图 8 · 延迟与正确率"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f9",
          kind: "figure",
          locator: "图 9 · 联合训练过程",
          page: 22,
          status: "already-covered",
          reason: "旧条目已同时记录等图文预算、融入时点与比例联动，以及中晚融合时文本曲线先降再恢复。",
          detailIds: [],
          priorCoverage: ["integrated-kimi-fusion-controls"],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 22, "locator": "图 9 · 联合训练过程"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f10",
          kind: "figure",
          locator: "图 10 · 统一 RL 环境",
          page: 24,
          status: "excluded",
          reason: "统一 RL 环境展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 24, "locator": "图 10 · 统一 RL 环境"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f11",
          kind: "figure",
          locator: "图 11 · 长视频定性示例",
          page: 29,
          status: "excluded",
          reason: "长视频定性示例用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 29, "locator": "图 11 · 长视频定性示例"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f12",
          kind: "figure",
          locator: "图 12 · 视觉工具示例",
          page: 30,
          status: "excluded",
          reason: "视觉工具示例用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 30, "locator": "图 12 · 视觉工具示例"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 作者",
          page: 20,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 20, "locator": "附录 A · 作者"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-b",
          kind: "appendix-section",
          locator: "附录 B · 预训练",
          page: 22,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 22, "locator": "附录 B · 预训练"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-b-1",
          kind: "appendix-section",
          locator: "附录 B.1 · 图文联合训练",
          page: 22,
          status: "already-covered",
          reason: "旧条目已同时记录等图文预算、融入时点与比例联动，以及中晚融合时文本曲线先降再恢复。",
          detailIds: [],
          priorCoverage: ["integrated-kimi-fusion-controls"],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 22, "locator": "附录 B.1 · 图文联合训练"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-b-2",
          kind: "appendix-section",
          locator: "附录 B.2 · 文本流",
          page: 22,
          status: "excluded",
          reason: "文本流的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 22, "locator": "附录 B.2 · 文本流"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-b-3",
          kind: "appendix-section",
          locator: "附录 B.3 · 视觉流",
          page: 23,
          status: "added",
          reason: "本轮补录视觉资料可以兼有文字识别与问题重构监督。",
          detailIds: ["appendix-china-kimi-k25-paper-visionmix"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 23, "locator": "附录 B.3 · 视觉流"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-c",
          kind: "appendix-section",
          locator: "附录 C · 基础设施",
          page: 23,
          status: "already-covered",
          reason: "附录 C 的 C.1 描述存储和加载；已有源文件、动态混配、恢复时的随机状态与数据一致性。",
          detailIds: [],
          priorCoverage: ["audit-cn-k25-loader-resume"],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 23, "locator": "附录 C · 基础设施"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-c-1",
          kind: "appendix-section",
          locator: "附录 C.1 · 存储与加载",
          page: 23,
          status: "already-covered",
          reason: "旧记录专指 S3 存储、动态编码/打包和断点恢复后的重现。",
          detailIds: [],
          priorCoverage: ["audit-cn-k25-loader-resume"],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 23, "locator": "附录 C.1 · 存储与加载"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-d",
          kind: "appendix-section",
          locator: "附录 D · 统一 RL 环境",
          page: 23,
          status: "excluded",
          reason: "统一 RL 环境的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 23, "locator": "附录 D · 统一 RL 环境"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e",
          kind: "appendix-section",
          locator: "附录 E · 评测设置",
          page: 24,
          status: "excluded",
          reason: "父章节概述，具体协议或实验以其子章节及表图的记录为准。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 24, "locator": "附录 E · 评测设置"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-1",
          kind: "appendix-section",
          locator: "附录 E.1 · 通用协议",
          page: 24,
          status: "excluded",
          reason: "通用协议的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 24, "locator": "附录 E.1 · 通用协议"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-2",
          kind: "appendix-section",
          locator: "附录 E.2 · 基线",
          page: 25,
          status: "excluded",
          reason: "基线的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 25, "locator": "附录 E.2 · 基线"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-3",
          kind: "appendix-section",
          locator: "附录 E.3 · 文本评测",
          page: 25,
          status: "excluded",
          reason: "文本评测的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 25, "locator": "附录 E.3 · 文本评测"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-4",
          kind: "appendix-section",
          locator: "附录 E.4 · 图像与视频",
          page: 25,
          status: "excluded",
          reason: "图像与视频的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 25, "locator": "附录 E.4 · 图像与视频"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-5",
          kind: "appendix-section",
          locator: "附录 E.5 · 编程",
          page: 26,
          status: "excluded",
          reason: "编程的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 26, "locator": "附录 E.5 · 编程"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-6",
          kind: "appendix-section",
          locator: "附录 E.6 · 智能体",
          page: 26,
          status: "excluded",
          reason: "智能体的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 26, "locator": "附录 E.6 · 智能体"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-7",
          kind: "appendix-section",
          locator: "附录 E.7 · 计算机使用",
          page: 27,
          status: "excluded",
          reason: "计算机使用的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 27, "locator": "附录 E.7 · 计算机使用"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-8",
          kind: "appendix-section",
          locator: "附录 E.8 · 编排器与子智能体",
          page: 27,
          status: "added",
          reason: "本轮补录并行工作的人时和完成时延怎样分开、群体智能体的步数上限按角色记录。",
          detailIds: ["appendix-china-kimi-k25-paper-swarm", "appendix-china-kimi-k25-paper-limits"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 27, "locator": "附录 E.8 · 编排器与子智能体"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-e-9",
          kind: "appendix-section",
          locator: "附录 E.9 · GDPval",
          page: 28,
          status: "excluded",
          reason: "GDPval的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 28, "locator": "附录 E.9 · GDPval"}]
        },
        {
          id: "appendix-china-kimi-k25-paper-f",
          kind: "appendix-section",
          locator: "附录 F · 可视化",
          page: 31,
          status: "excluded",
          reason: "可视化的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k25-paper", "page": 31, "locator": "附录 F · 可视化"}]
        }
      ],
      remainingQuestions: ["表 2 缺少相同步数的纯文本 RL 控制组，视觉 RL 的独立贡献尚不确定。"],
      coverageNote: "复核正文第 3–15 页与附录 A–F（第 20–31 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。附录 B 的数据与融合曲线归入联合预训练，视觉 RL 和群体智能体步数另属后训练与推理。"
    },
    {
      sourceId: "kimi-k3-paper",
      chapterIds: ["architecture", "optimization", "recipes"],
      details: [
        {
          id: "appendix-china-kimi-k3-paper-bins",
          topic: "分布式分位数的误差如何预算",
          content: "每步取当前偏置区间 [bmin−1,bmax+1]，均分 B=1000 桶；对每个专家统计每个 token 所需偏置 α−s，汇总后找累计计数首达 ⌈mk/n⌉ 的桶并在桶内插值。误差上限是 (bmax−bmin+2)/B。",
          whyItMatters: "桶数和偏置跨度共同决定原始路由分数上的最大近似误差。",
          scope: "每层每步汇总专家直方图，门控分数为 sigmoid。",
          kind: "reported",
          evidence: [{"sourceId": "kimi-k3-paper", "page": 45, "locator": "附录 D · Binning range / Accumulation and recovery"}],
          newContribution: "旧课给出直方图概念，新增分桶区间、实际桶数、秩与插值精度。",
          priorCoverage: ["kimi-k3-qb"]
        },
        {
          id: "appendix-china-kimi-k3-paper-inference",
          topic: "训练的两套门限只有一套随权重保存",
          content: "交替求解中，token 端用第 k+1 大值，专家端用第 mk/n+1 大边际。token 门限随动态 batch 变化，可用后丢弃；推理冻结专家偏置后仅运行普通 top-k。",
          whyItMatters: "推理若仍按新 batch 重算门限，同一输入的路由会受其他请求影响。",
          scope: "分位数均衡的训练和部署边界，平局处理会影响精确计数。",
          kind: "reported",
          evidence: [{"sourceId": "kimi-k3-paper", "page": 44, "locator": "附录 C · From assignment to routing"}],
          newContribution: "补上对偶变量哪些需要保留，以及部署无分位数统计的条件。",
          priorCoverage: ["kimi-k3-qb"]
        },
        {
          id: "appendix-china-kimi-k3-paper-redundancy",
          topic: "哪种路由分布会逼近冗余专家上界？",
          content: "附录 E 定理 2 将 rank 0 的所有专家负载置零，并把全部 token 均匀分到其余 R−1 个 rank 的专家。要使 rank 0 也计算 S×K 个分派，至少须从 ⌈E(R−1)/R²⌉ 个不同专家取得任务。按专家优先迁移可以达到这一数目，所以当 R 很大时下界迫近 E/R。",
          whyItMatters: "仅凭更好的规划算法无法让所有可能的路由分布都享受远低于 E/R 的最坏设备预留。",
          scope: "理想化等负载规划中的存在性构造，和线上常见输入的冗余需求分开。",
          kind: "reported",
          evidence: [
            {"sourceId": "kimi-k3-paper", "page": 46, "locator": "附录 E · Proof of Theorem 2 (Tightness of the Upper Bound)"},
            {"sourceId": "kimi-k3-paper", "page": 45, "locator": "附录 E · Theorem 1 / 2"}
          ],
          newContribution: "已有条目给出 E/R 上界；新增定理 2 中逼近它的极端初始分布、最少副本数与可达条件。",
          priorCoverage: ["kimi-k3-qb"]
        }
      ],
      takeaways: [
        {
          idea: "按全局计数恢复专家分位数。",
          whenToUse: "多机梯度累积导致每卡的路由分布不同时。",
          howToApply: "全卡统一分桶区间，逐微批累积计数，每步做一次整数 all-reduce，再插值目标桶。",
          howToCheck: "在较小 batch 上保存精确分位数，确认误差不超过一桶并测量专家负载。",
          limit: "使用不同桶边界的计数不能直接相加。",
          evidence: [{"sourceId": "kimi-k3-paper", "page": 45, "locator": "附录 D · Binning range / Accumulation and recovery"}]
        }
      ],
      units: [
        {
          id: "appendix-china-kimi-k3-paper-t1",
          kind: "table",
          locator: "表 1 · 模型结构",
          page: 11,
          status: "already-covered",
          reason: "原课覆盖共享/路由分支宽度、回升前 RMSNorm、专家数、正式模型规模及视觉塔尺寸。这里只标记这些结构，不把表图全部数值认作旧条目。",
          detailIds: [],
          priorCoverage: ["kimi-k3-situ", "kimi-k3-qb", "kimi-k3-train-boundary"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 11, "locator": "表 1 · 模型结构"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-t2",
          kind: "table",
          locator: "表 2 · 发布模型能力",
          page: 27,
          status: "excluded",
          reason: "发布模型能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 27, "locator": "表 2 · 发布模型能力"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-t3",
          kind: "table",
          locator: "表 3 · 内部评测",
          page: 29,
          status: "excluded",
          reason: "内部评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 29, "locator": "表 3 · 内部评测"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-t4",
          kind: "table",
          locator: "表 4 · 网页开发评测",
          page: 29,
          status: "excluded",
          reason: "网页开发评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 29, "locator": "表 4 · 网页开发评测"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-t5",
          kind: "table",
          locator: "表 5 · 第三方评测",
          page: 32,
          status: "excluded",
          reason: "第三方评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 32, "locator": "表 5 · 第三方评测"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f1",
          kind: "figure",
          locator: "图 1 · 最终成绩",
          page: 1,
          status: "excluded",
          reason: "最终成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 1, "locator": "图 1 · 最终成绩"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f2",
          kind: "figure",
          locator: "图 2 · K3 结构",
          page: 3,
          status: "already-covered",
          reason: "原课覆盖共享/路由分支宽度、回升前 RMSNorm、专家数、正式模型规模及视觉塔尺寸。这里只标记这些结构，不把表图全部数值认作旧条目。",
          detailIds: [],
          priorCoverage: ["kimi-k3-situ", "kimi-k3-qb", "kimi-k3-train-boundary"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 3, "locator": "图 2 · K3 结构"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f3",
          kind: "figure",
          locator: "图 3 · 限制衰减下界",
          page: 5,
          status: "already-covered",
          reason: "已记录 −5 的 log-decay 下界、16-token tile 的累加区间与 BF16 运算约束。",
          detailIds: [],
          priorCoverage: ["audit-cn-k3-kda-bf16"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 5, "locator": "图 3 · 限制衰减下界"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f4",
          kind: "figure",
          locator: "图 4 · SiTU-GLU",
          page: 7,
          status: "already-covered",
          reason: "旧记录给出两支软上限、4 和 25 的系数及乘积幅值上限 100。",
          detailIds: [],
          priorCoverage: ["kimi-k3-situ"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 7, "locator": "图 4 · SiTU-GLU"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f5",
          kind: "figure",
          locator: "图 5 · 分位数均衡",
          page: 8,
          status: "already-covered",
          reason: "原条目说明以 top-(k+1) 作门限、按专家边际分位数设置偏置，以及 mk/n 的目标负载。",
          detailIds: [],
          priorCoverage: ["kimi-k3-qb"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 8, "locator": "图 5 · 分位数均衡"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f6",
          kind: "figure",
          locator: "图 6 · 视觉塔梯度",
          page: 9,
          status: "already-covered",
          reason: "已分开 SigLIP 初始化和从头训练，同图 14K–16K 放大段的梯度尖峰已有对照。",
          detailIds: [],
          priorCoverage: ["audit-cn-k3-vision-ablation"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 9, "locator": "图 6 · 视觉塔梯度"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f7",
          kind: "figure",
          locator: "图 7 · K2 与 K3 缩放曲线",
          page: 11,
          status: "already-covered",
          reason: "旧条目已写明 K3 相对 K2 的约 2.5 倍来自 OOD 验证损失和整套配方调整，不能拆作某一模块的收益。",
          detailIds: [],
          priorCoverage: ["kimi-k3-train-boundary"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 11, "locator": "图 7 · K2 与 K3 缩放曲线"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f8",
          kind: "figure",
          locator: "图 8 · RL 扩展",
          page: 13,
          status: "excluded",
          reason: "RL 扩展展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 13, "locator": "图 8 · RL 扩展"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f9",
          kind: "figure",
          locator: "图 9 · 知识图谱任务生成",
          page: 15,
          status: "excluded",
          reason: "知识图谱任务生成展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 15, "locator": "图 9 · 知识图谱任务生成"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f10",
          kind: "figure",
          locator: "图 10 · 黑盒交互任务",
          page: 17,
          status: "excluded",
          reason: "黑盒交互任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 17, "locator": "图 10 · 黑盒交互任务"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f11",
          kind: "figure",
          locator: "图 11 · 流水线与卸载",
          page: 19,
          status: "already-covered",
          reason: "与旧课交集为流水线上的梯度缓冲、跨 rank 传输及卸载/预取；各阶段的示意长度不能解释成实测速度。",
          detailIds: [],
          priorCoverage: ["audit-cn-k3-grad-offload", "audit-cn-k3-attnres-memory"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 19, "locator": "图 11 · 流水线与卸载"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f12",
          kind: "figure",
          locator: "图 12 · 推理前缀缓存",
          page: 23,
          status: "excluded",
          reason: "推理前缀缓存展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 23, "locator": "图 12 · 推理前缀缓存"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f13",
          kind: "figure",
          locator: "图 13 · 推理成本",
          page: 32,
          status: "excluded",
          reason: "推理成本展示评测或设计观察，本轮没有据此新增独立可迁移的结论。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 32, "locator": "图 13 · 推理成本"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f14",
          kind: "figure",
          locator: "图 14 · 核函数优化案例",
          page: 33,
          status: "excluded",
          reason: "核函数优化案例用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 33, "locator": "图 14 · 核函数优化案例"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f15",
          kind: "figure",
          locator: "图 15 · 编译器案例",
          page: 34,
          status: "excluded",
          reason: "编译器案例用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 34, "locator": "图 15 · 编译器案例"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f16",
          kind: "figure",
          locator: "图 16 · 聊天模板",
          page: 46,
          status: "excluded",
          reason: "聊天模板用于解释流程或展示样例，未提供可孤立比较的训练变量。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 46, "locator": "图 16 · 聊天模板"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-a",
          kind: "appendix-section",
          locator: "附录 A · 作者",
          page: 41,
          status: "excluded",
          reason: "作者与资源贡献名单，不提供可归因的训练实验。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 41, "locator": "附录 A · 作者"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-b",
          kind: "appendix-section",
          locator: "附录 B · SiTU-GLU",
          page: 43,
          status: "already-covered",
          reason: "旧课给出两支软上限、sigmoid 和坐标幅值 100 的推理。附录的局部展开、与硬截断比较不另立重复结构条目。",
          detailIds: [],
          priorCoverage: ["kimi-k3-situ"],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 43, "locator": "附录 B · SiTU-GLU"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-c",
          kind: "appendix-section",
          locator: "附录 C · 分位数均衡推导",
          page: 43,
          status: "added",
          reason: "本轮补录训练的两套门限只有一套随权重保存。",
          detailIds: ["appendix-china-kimi-k3-paper-inference"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 43, "locator": "附录 C · 分位数均衡推导"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-d",
          kind: "appendix-section",
          locator: "附录 D · 直方图分位数",
          page: 44,
          status: "added",
          reason: "本轮补录分布式分位数的误差如何预算。",
          detailIds: ["appendix-china-kimi-k3-paper-bins"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 44, "locator": "附录 D · 直方图分位数"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-e",
          kind: "appendix-section",
          locator: "附录 E · MoonEP 上界",
          page: 45,
          status: "added",
          reason: "增补定理 2 的极端分布与 ⌈E(R−1)/R²⌉ 紧致性构造，原课仅给定理 1 的上界。",
          detailIds: ["appendix-china-kimi-k3-paper-redundancy"],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 45, "locator": "附录 E · MoonEP 上界"}]
        },
        {
          id: "appendix-china-kimi-k3-paper-f",
          kind: "appendix-section",
          locator: "附录 F · 聊天模板",
          page: 46,
          status: "excluded",
          reason: "聊天模板的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。",
          detailIds: [],
          priorCoverage: [],
          evidence: [{"sourceId": "kimi-k3-paper", "page": 46, "locator": "附录 F · 聊天模板"}]
        }
      ],
      remainingQuestions: ["附录的最优规划存在性证明未给生产线上各批实际冗余专家数的分布。"],
      coverageNote: "复核正文第 3–34 页与附录 A–F（第 41–47 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。"
    }
  ],
  comparisons: [
    {
      id: "appendix-china-glm-blank-order",
      title: "恢复次序和缺口标记如何影响下游任务？",
      question: "在同一个大号 GLM 系列里，预训练时换掉缺口顺序或标记会怎样？",
      principle: "打乱恢复顺序使同一篇文章提供多种条件预测路径。每个缺口是否有专用标签是另一项干预。只与共同基线分别比较，才能区分这两个设计。",
      reading: "固定顺序的 COPA 下降 15 分，改用不同标记时 RTE 却比基线高 3.3 分。图中三项分别用自己的官方评分。",
      caution: "分数来自 SuperGLUE 开发集微调后的检查点。未报告多种子区间，两种干预没有同时施加，不能从两行相加得到组合效果。",
      chapterIds: ["objectives", "evaluation"],
      domains: ["architecture", "evaluation"],
      kind: "controlled",
      experiment: {
        sourceId: "glm-infilling",
        stage: "预训练目标消融，微调后在 SuperGLUE 开发集测量",
        changed: "恢复次序或缺口标记，每个变体各改变一项。",
        heldConstant: "GLM Large 系列，使用相同的 cloze 任务读出和开发集口径。",
        notControlled: "未列各任务多种子区间与逐次训练耗时。"
      },
      metrics: [
        {"id": "copa", "label": "COPA 准确率", "unit": "%", "direction": "higher"},
        {"id": "rte", "label": "RTE 准确率", "unit": "%", "direction": "higher"},
        {"id": "record", "label": "ReCoRD F1", "unit": "分", "direction": "higher"}
      ],
      rows: [
        {
          id: "base",
          label: "打乱顺序、统一 MASK",
          organization: "glm",
          scope: "表 6，GLM Large 基线",
          values: {"copa": 76, "rte": 74, "record": 81.7},
          evidence: [{"sourceId": "glm-infilling", "page": 8, "locator": "§3.4 表 6 · GLM Large / −shuffle spans / +sentinel tokens"}]
        },
        {
          id: "ordered",
          label: "仅改为从左至右恢复",
          organization: "glm",
          scope: "表 6，−shuffle spans",
          values: {"copa": 61, "rte": 54.5, "record": 82.0},
          evidence: [{"sourceId": "glm-infilling", "page": 8, "locator": "§3.4 表 6 · GLM Large / −shuffle spans / +sentinel tokens"}]
        },
        {
          id: "sentinels",
          label: "仅改用不同 sentinel",
          organization: "glm",
          scope: "表 6，+sentinel tokens",
          values: {"copa": 69, "rte": 77.3, "record": 81.8},
          evidence: [{"sourceId": "glm-infilling", "page": 8, "locator": "§3.4 表 6 · GLM Large / −shuffle spans / +sentinel tokens"}]
        }
      ]
    },
    {
      id: "appendix-china-glm-pe-ffn",
      title: "位置编码和门控各降低多少测试困惑度？",
      question: "110M 的结构筛选怎样安排，才能把第二项修改的作用读出来？",
      principle: "比较位置编码时先固定前馈网络。在选定的 RoPE 上再引入 GeGLU，可以测量门控在这一具体条件下带来的增量。",
      reading: "前三行只变位置编码；末行的直接对照是 RoPE 行。困惑度越低越好，不能把它当作准确率。",
      caution: "没有“绝对位置 + GeGLU”这条路径，无法凭此分离所有交互作用。报告的大模型还改变了深度、目标、训练数据与预算。",
      chapterIds: ["architecture", "evaluation"],
      domains: ["architecture", "evaluation"],
      kind: "controlled",
      experiment: {
        sourceId: "glm-130b-paper",
        stage: "110M 基础预训练结构试验",
        changed: "先改变位置编码，再给 RoPE 版本加 GeGLU。",
        heldConstant: "GLM-Base 110M，在随机抽取的 50G 中英混合语料上预训练，报告同一测试 PPL。",
        notControlled: "未列全部试验的实测 FLOPs 和多种子区间，50G 为原文语料口径。"
      },
      metrics: [
        {"id": "ppl", "label": "测试集困惑度", "unit": "PPL", "direction": "lower"}
      ],
      rows: [
        {
          id: "abs",
          label: "绝对位置编码",
          organization: "glm",
          scope: "110M / 常规 FFN",
          values: {"ppl": 24.58},
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.3 表 8 · Test PPL"}]
        },
        {
          id: "alibi",
          label: "ALiBi",
          organization: "glm",
          scope: "110M / 常规 FFN",
          values: {"ppl": 24.14},
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.3 表 8 · Test PPL"}]
        },
        {
          id: "rope",
          label: "RoPE",
          organization: "glm",
          scope: "110M / 常规 FFN",
          values: {"ppl": 22.95},
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.3 表 8 · Test PPL"}]
        },
        {
          id: "geglu",
          label: "RoPE + GeGLU",
          organization: "glm",
          scope: "110M / 以 RoPE 为直接参照",
          values: {"ppl": 22.31},
          evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.3 表 8 · Test PPL"}]
        }
      ]
    },
    {
      id: "appendix-china-text01-window",
      title: "窗宽翻倍以后，检索一定更好吗？",
      question: "每八层保留一层全注意力时，中间几层的局部窗口该开多宽？",
      principle: "局部窗变宽能直接读取更多邻近 token，也会增加计算。携带远距离信息还依赖跨层表示和训练，检索性能需要实际测量。",
      reading: "表 4 的 1B 行单列三种窗宽，512 的 NIAH 低于 256，1024 又高于两者。切换到吞吐指标，可看到窗宽扩大时吞吐持续下降。",
      caution: "未给三种窗宽的多种子误差、逐项硬件时间和更大窗口的同速对照。分数的非单调性不能外推成其他数据或模型的固定规律。",
      chapterIds: ["architecture", "evaluation"],
      domains: ["architecture", "context", "systems"],
      kind: "controlled",
      experiment: {
        sourceId: "minimax-01-paper",
        stage: "1B 混合注意力结构筛选",
        changed: "局部层窗口为 256、512 或 1024 token。",
        heldConstant: "同一表的 1B hybrid-window 组，每八层一层完整 softmax，比较同一 NIAH 和吞吐口径。",
        notControlled: "没有发布每个种子的结果或等墙钟训练证明。"
      },
      metrics: [
        {"id": "niah", "label": "NIAH 加权准确率", "unit": "%", "direction": "higher"},
        {"id": "throughput", "label": "每卡训练吞吐", "unit": "千 token/GPU/s", "direction": "higher"}
      ],
      rows: [
        {
          id: "w256",
          label: "256 token",
          organization: "minimax",
          scope: "1B hybrid-window，表 4",
          values: {"niah": 46.8, "throughput": 35.6},
          evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 4 · 1B / Hybrid-window, W.S., TGS, NIAH"}]
        },
        {
          id: "w512",
          label: "512 token",
          organization: "minimax",
          scope: "1B hybrid-window，表 4",
          values: {"niah": 25.7, "throughput": 35.1},
          evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 4 · 1B / Hybrid-window, W.S., TGS, NIAH"}]
        },
        {
          id: "w1024",
          label: "1024 token",
          organization: "minimax",
          scope: "1B hybrid-window，表 4",
          values: {"niah": 53.9, "throughput": 33.6},
          evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 4 · 1B / Hybrid-window, W.S., TGS, NIAH"}]
        }
      ]
    },
    {
      id: "appendix-china-text01-moe-attn",
      title: "换掉七层注意力，哪些任务出现回落？",
      question: "模型大小和训练量固定时，混合 Lightning 能否保住各项能力？",
      principle: "周期性保留完整 softmax，改变了其他层可用于内容检索的表示。保持模型规模和训练 token 有助于看分项变化，但不能保证两种算子花的时间相同。",
      reading: "同看 BBH、MATH、CMMLU 与 GSM8k。BBH 与 MATH 提高，CMMLU 与 GSM8k 略降。下半表的归一化实验使用另一组模型。",
      caution: "引用的是表 5 上半的 28B 总、5B 激活试验。下半 60B 总、9.3B 激活的 PreNorm/PostNorm 结果不能合并成这项试验的后续步骤。",
      chapterIds: ["architecture", "scaling"],
      domains: ["architecture", "evaluation"],
      kind: "controlled",
      experiment: {
        sourceId: "minimax-01-paper",
        stage: "MoE 基础预训练注意力消融",
        changed: "全 softmax 对比每八层前七层用 Lightning。",
        heldConstant: "28B 总，5B 激活，每个模型训练 1T token。",
        notControlled: "未报告跨种子误差以及两种算子的实测等墙钟性。"
      },
      metrics: [
        {"id": "bbh", "label": "BBH", "unit": "分", "direction": "higher"},
        {"id": "math", "label": "MATH", "unit": "分", "direction": "higher"},
        {"id": "cmmlu", "label": "CMMLU", "unit": "分", "direction": "higher"},
        {"id": "gsm", "label": "GSM8k", "unit": "分", "direction": "higher"}
      ],
      rows: [
        {
          id: "soft",
          label: "全 softmax",
          organization: "minimax",
          scope: "28B / A5B / 1T token",
          values: {"bbh": 28.2, "math": 4.6, "cmmlu": 47.3, "gsm": 18.8},
          evidence: [
            {"sourceId": "minimax-01-paper", "page": 12, "locator": "§2.3 · 模型大小、1T 与替换频率"},
            {"sourceId": "minimax-01-paper", "page": 13, "locator": "表 5 上半 · Softmax / Hybrid-lightning"}
          ]
        },
        {
          id: "hybrid",
          label: "七层 Lightning 加一层 softmax",
          organization: "minimax",
          scope: "28B / A5B / 1T token",
          values: {"bbh": 32.2, "math": 6.8, "cmmlu": 46.0, "gsm": 18.5},
          evidence: [
            {"sourceId": "minimax-01-paper", "page": 12, "locator": "§2.3 · 模型大小、1T 与替换频率"},
            {"sourceId": "minimax-01-paper", "page": 13, "locator": "表 5 上半 · Softmax / Hybrid-lightning"}
          ]
        }
      ]
    },
    {
      id: "appendix-china-moonlight-sft",
      title: "把预训练和微调优化器分别替换，排序还一样吗？",
      question: "同一批监督数据上，上游优化器是否改变下游优化器的收益？",
      principle: "微调起点也由优化器塑造。把两项选择交叉组合，每次固定一个预训练起点，才能分辨微调的条件效应。",
      reading: "先看 AdamW 预训练的两行，再看 Muon 预训练的两行。对前一组，Muon 微调的 MMLU 更高，GSM8K 却更低。",
      caution: "全部分数均为 SFT 后的下游评测。没有把基础预训练 loss 和微调得分放在一起；不同任务 shot 数和准则不同，不能用列间差值相互替代。",
      chapterIds: ["optimization", "evaluation"],
      domains: ["optimization", "evaluation"],
      kind: "post-training",
      experiment: {
        sourceId: "moonlight-muon",
        stage: "1.2T 检查点上的监督微调，报告微调后结果",
        changed: "交叉改变预训练和 SFT 优化器。",
        heldConstant: "SFT 都用 Tulu-3 混合、4K 长度、两轮，学习率从 5e−5 线性降零。",
        notControlled: "未列多种子误差，也未说明对四种组合分别重搜最优 SFT 学习率。"
      },
      metrics: [
        {"id": "mmlu", "label": "MMLU · 0-shot CoT EM", "unit": "%", "direction": "higher"},
        {"id": "gsm", "label": "GSM8K · 5-shot EM", "unit": "%", "direction": "higher"},
        {"id": "code", "label": "HumanEval · 0-shot pass@1", "unit": "%", "direction": "higher"}
      ],
      rows: [
        {
          id: "aa",
          label: "AdamW 预训 → AdamW 微调",
          organization: "kimi",
          scope: "Moonlight-A@1.2T，SFT 后",
          values: {"mmlu": 52, "gsm": 64.6, "code": 53.1},
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.1 表 6 · Pretraining / SFT Optimizer"}]
        },
        {
          id: "am",
          label: "AdamW 预训 → Muon 微调",
          organization: "kimi",
          scope: "Moonlight-A@1.2T，SFT 后",
          values: {"mmlu": 55.3, "gsm": 62.1, "code": 53.7},
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.1 表 6 · Pretraining / SFT Optimizer"}]
        },
        {
          id: "ma",
          label: "Muon 预训 → AdamW 微调",
          organization: "kimi",
          scope: "Moonlight@1.2T，SFT 后",
          values: {"mmlu": 50.2, "gsm": 64.9, "code": 52.4},
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.1 表 6 · Pretraining / SFT Optimizer"}]
        },
        {
          id: "mm",
          label: "Muon 预训 → Muon 微调",
          organization: "kimi",
          scope: "Moonlight@1.2T，SFT 后",
          values: {"mmlu": 55.7, "gsm": 68, "code": 57.3},
          evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.1 表 6 · Pretraining / SFT Optimizer"}]
        }
      ]
    }
  ],
  lessonSections: {
    objectives: [
      {
        title: "让多个缺口改变恢复次序，会学到什么？",
        body: "遇到两个缺口时，模型恢复第二个缺口所见的条件取决于先恢复了哪一个。固定从左到右会让靠后的缺口总能见到前面的答案，随机顺序则让两种条件都出现。GLM 的消融表明这一选择对 COPA 和 RTE 的影响明显，ReCoRD F1 却略朝相反方向变化。实验需固定标签词、读出和微调协议，否则训练条件变化会和下游接口变化混在一起。",
        example: "教学算例 · 把两处空白记为甲和乙，固定次序只有先甲后乙一种条件路径，均匀打乱有两种。在表 6 的 COPA 上，固定次序相对基线少 76.0−61.0=15.0 个百分点。",
        evidence: [
          {"sourceId": "glm-infilling", "page": 8, "locator": "§3.4 表 6 · GLM Large 与两种标记/顺序变体"},
          {"sourceId": "glm-infilling", "page": 12, "locator": "附录 B.1 · 标签概率"}
        ]
      }
    ],
    architecture: [
      {
        title: "先测单项，再测叠加后的条件收益",
        body: "把两个改动放进同一个版本，最后只比较新旧模型，会得到一项总差，无法判断哪项改动起作用。GLM-130B 的研究者先在小模型中比较位置编码，再为 RoPE 版本更换前馈层。这样可以直接估计门控在 RoPE 条件下的增量。若还关心门控是否只在 RoPE 下有效，需要给其他位置编码也补上门控对照。",
        example: "教学算例 · 同一测试集上，绝对位置换 RoPE 的困惑度减少 24.58−22.95=1.63；在 RoPE 上加 GeGLU 又减少 22.95−22.31=0.64。困惑度差值不是准确率百分点。",
        evidence: [{"sourceId": "glm-130b-paper", "page": 25, "locator": "附录 B.3 表 8 · PE / FFN"}]
      }
    ],
    evaluation: [
      {
        title: "长度预算增加，检索结果也要逐档测",
        body: "把局部窗口从几百扩大到一千个 token，会增加每层可以查看的位置，但模型最终能否找回一条远处证据，还取决于其他层怎样传递信息。MiniMax-01 的同尺度局部窗试验中，吞吐随窗口增加而下降，检索准确率则先降后升。上线前可以按长度和检索难度分别记录结果，再给每个候选配置量一次吞吐。",
        example: "教学算例 · 在 1B 行中把窗口从 256 扩到 512，吞吐从每卡每秒 35.6 千降到 35.1 千 token，加权 NIAH 从 46.8% 降到 25.7%，即差 21.1 个百分点。",
        evidence: [{"sourceId": "minimax-01-paper", "page": 11, "locator": "表 4 · Hybrid-window / 1B"}]
      }
    ],
    optimization: [
      {
        title: "微调优化器的结论需要注明预训练起点",
        body: "优化器每一步都改变当前权重，经过上万步后，两个使用相同网络的检查点也可能适合不同的后续更新。要检验这种依赖，可以在两种预训练起点上分别运行两种微调优化器，固定监督文本、轮数和学习率日程。Moonlight 的交叉表显示，固定同一个上游起点后，不同任务仍可能给出不同的优化器顺序。",
        example: "教学算例 · 固定 AdamW 预训练起点，微调从 AdamW 换到 Muon，MMLU 准确率差为 55.3−52.0=3.3 个百分点，GSM8K 则相差 62.1−64.6=−2.5 个百分点。",
        evidence: [{"sourceId": "moonlight-muon", "page": 10, "locator": "§3.5.1 表 6 · 优化器交叉替换"}]
      }
    ],
    "training-step": [
      {
        title: "如何在多卡上估计整步的专家阈值",
        body: "分位数不像均值那样可以直接对局部结果取平均。每张卡上的 token 可能来自不同语言或领域，只交换局部分位数会丢失各桶的样本数，无法恢复全局样本的目标秩。Kimi K3 把同一步各设备的边际量划进统一边界的直方图，使每个 token 都贡献一次计数。跨卡相加后再找目标秩，误差局限在被选中的那个桶，通信量由专家数和桶数决定。",
        example: "教学算例 · 假设偏置最大值与最小值之差为 0.5，按附录的方法用 1000 桶，每桶宽 (0.5+2)/1000=0.0025。这个假设算例给出分数误差上界，并不预测本批每个专家的实际负载。",
        evidence: [{"sourceId": "kimi-k3-paper", "page": 45, "locator": "附录 D · 全局直方图与误差界"}]
      }
    ]
  }
}
