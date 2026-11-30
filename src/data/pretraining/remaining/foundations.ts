import type { AppendixPackage } from '../appendix/types'
import type { ComparisonChart } from '../integration/comparisons'

// 原表精度与物理页由 remaining-audit/foundations.md 记录；既有结论不重复计新。
const comparisons: ComparisonChart[] = [
  {
    "id": "appendix-remaining-foundations-attention-smoothing",
    "title": "标签平滑：PPL变差，BLEU却提高",
    "question": "若只按困惑度选ε，会选到同一个翻译模型吗？",
    "principle": "标签平滑让目标分布更软，最小化的目标和原始硬标签计分发生区别。同一消融里PPL与BLEU可反向，模型验收需要先约定实际任务指标。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "仅为base英德翻译开发集；PPL按BPE wordpiece计算，不可与逐词困惑度混比。无多种子区间，也未做checkpoint平均，不能把0.1系数外推为普遍最优。",
    "chapterIds": [
      "objectives",
      "optimization",
      "evaluation"
    ],
    "domains": [
      "optimization",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "attention",
      "stage": "100K步base训练后开发集评价",
      "changed": "仅改εls，保留表3未列出的base参数",
      "heldConstant": "同数据、newstest2013、100K步、模型和beam搜索；均无checkpoint平均",
      "notControlled": "无误差区间；此指标方向冲突不意味着更高PPL一般更好。"
    },
    "metrics": [
      {
        "id": "ppl",
        "label": "验证困惑度 · wordpiece",
        "unit": "PPL",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "bleu",
        "label": "newstest2013 翻译质量",
        "unit": "BLEU",
        "direction": "higher",
        "decimals": 1
      }
    ],
    "rows": [
      {
        "id": "none",
        "label": "不平滑 ε=0",
        "organization": "google",
        "scope": "表3 row(D)，其他base超参不变",
        "values": {
          "ppl": 4.67,
          "bleu": 25.3
        },
        "evidence": [
          {
            "sourceId": "attention",
            "page": 9,
            "locator": "表3 row(D)：εls=0"
          }
        ]
      },
      {
        "id": "base",
        "label": "基线 ε=0.1",
        "organization": "google",
        "scope": "表3 base，BPE PPL/开发集BLEU",
        "values": {
          "ppl": 4.92,
          "bleu": 25.8
        },
        "evidence": [
          {
            "sourceId": "attention",
            "page": 9,
            "locator": "表3 base：εls=0.1"
          }
        ]
      },
      {
        "id": "more",
        "label": "更强 ε=0.2",
        "organization": "google",
        "scope": "表3 row(D)，其他base超参不变",
        "values": {
          "ppl": 5.47,
          "bleu": 25.7
        },
        "evidence": [
          {
            "sourceId": "attention",
            "page": 9,
            "locator": "表3 row(D)：εls=0.2"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-foundations-bert-mask",
    "title": "MLM替换：冻结特征比微调更敏感",
    "question": "纯MASK的影响是否会因下游可否微调而不同？",
    "principle": "MASK标记在预训练和真实输入之间制造分布差异。允许微调时表示还可调整，冻结表示则把差异直接交给下游头，因此同一替换策略要按迁移方式分开读。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "MNLI与NER的分母和指标不同，不能平均三列。原表没有给种子误差区间，MNLI的0.1点差异不可单独宣称显著，结果仅支持本文BERT设置下的条件性比较。",
    "chapterIds": [
      "objectives",
      "evaluation"
    ],
    "domains": [
      "data",
      "optimization",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "bert",
      "stage": "附录C.2 MLM替换消融与下游迁移",
      "changed": "将选中位置的MASK/SAME/RND比例从80/10/10改为100/0/0或0/0/100",
      "heldConstant": "BERTBASE、相同15%候选掩码机制、相同表8迁移协议；特征法拼接末4层",
      "notControlled": "未报完整置信区间；微调与冻结特征是不同下游接口。"
    },
    "metrics": [
      {
        "id": "mnli",
        "label": "MNLI 微调准确率",
        "unit": "%",
        "direction": "higher",
        "decimals": 1
      },
      {
        "id": "nerft",
        "label": "NER 微调 F1",
        "unit": "F1",
        "direction": "higher",
        "decimals": 1
      },
      {
        "id": "nerfeature",
        "label": "NER 冻结特征 F1",
        "unit": "F1",
        "direction": "higher",
        "decimals": 1
      }
    ],
    "rows": [
      {
        "id": "mixed",
        "label": "80/10/10 混合替换",
        "organization": "google",
        "scope": "表8；MASK/SAME/RND，非全token比例",
        "values": {
          "mnli": 84.2,
          "nerft": 95.4,
          "nerfeature": 94.9
        },
        "evidence": [
          {
            "sourceId": "bert",
            "page": 16,
            "locator": "附录C.2 表8"
          }
        ]
      },
      {
        "id": "mask",
        "label": "100/0/0 纯MASK",
        "organization": "google",
        "scope": "表8；仅所选候选位置全换MASK",
        "values": {
          "mnli": 84.3,
          "nerft": 94.9,
          "nerfeature": 94.0
        },
        "evidence": [
          {
            "sourceId": "bert",
            "page": 16,
            "locator": "附录C.2 表8"
          }
        ]
      },
      {
        "id": "random",
        "label": "0/0/100 纯随机替换",
        "organization": "google",
        "scope": "表8；仅所选候选位置全换随机词",
        "values": {
          "mnli": 83.6,
          "nerft": 94.9,
          "nerfeature": 94.6
        },
        "evidence": [
          {
            "sourceId": "bert",
            "page": 16,
            "locator": "附录C.2 表8"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-foundations-t5-sharing",
    "title": "同为P参数：共享和砍半深度的代价不同",
    "question": "减少参数量是否一定减半计算？",
    "principle": "共享权重减少需要存放的独立矩阵，但一次输入仍走过原有层数，乘法次数并未同步减半。砍半层数同时减少矩阵和调用，二者成本与质量不能混为一种压缩。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "P和M是原表对12层堆栈参数及原encoder-decoder序列FLOPs的相对定义，不是绝对B参数和运行秒数。各任务有微调，不能把分数差当作单一步预训练损失。",
    "chapterIds": [
      "architecture",
      "systems",
      "scaling"
    ],
    "domains": [
      "architecture",
      "systems",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "t5",
      "stage": "baseline denoising架构消融与微调",
      "changed": "共享encoder/decoder堆栈权重，或把两边各减到6层",
      "heldConstant": "同baseline数据、denoising目标与下游评测，原表成本定义一致",
      "notControlled": "参数和计算故意不同；未给真实设备时和误差区间。"
    },
    "metrics": [
      {
        "id": "params",
        "label": "独立参数量 / P",
        "unit": "倍P",
        "direction": "descriptive",
        "decimals": 1
      },
      {
        "id": "flops",
        "label": "序列计算 / M",
        "unit": "倍M",
        "direction": "descriptive",
        "decimals": 1
      },
      {
        "id": "glue",
        "label": "GLUE",
        "unit": "分",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "sglue",
        "label": "SuperGLUE",
        "unit": "分",
        "direction": "higher",
        "decimals": 2
      }
    ],
    "rows": [
      {
        "id": "base",
        "label": "独立12层 encoder/decoder",
        "organization": "google",
        "scope": "原表2P参数/M计算的denoising基线",
        "values": {
          "params": 2,
          "flops": 1,
          "glue": 83.28,
          "sglue": 71.36
        },
        "evidence": [
          {
            "sourceId": "t5",
            "page": 20,
            "locator": "表2 Denoising architecture rows"
          }
        ]
      },
      {
        "id": "share",
        "label": "12层权重共享",
        "organization": "google",
        "scope": "encoder/decoder共享P，保留M调用",
        "values": {
          "params": 1,
          "flops": 1,
          "glue": 82.81,
          "sglue": 70.73
        },
        "evidence": [
          {
            "sourceId": "t5",
            "page": 20,
            "locator": "表2 Enc-dec shared"
          }
        ]
      },
      {
        "id": "half",
        "label": "各6层",
        "organization": "google",
        "scope": "P参数，原表M/2计算",
        "values": {
          "params": 1,
          "flops": 0.5,
          "glue": 80.88,
          "sglue": 68.42
        },
        "evidence": [
          {
            "sourceId": "t5",
            "page": 20,
            "locator": "表2 Enc-dec 6 layers"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-foundations-glu-logppl",
    "title": "配平后：Bilinear已能超过ReLU",
    "question": "增益是否全部来自门上的非线性激活？",
    "principle": "乘性交互本身改变特征组合方式；先放入没有门非线性的Bilinear基线，才有机会区分交互结构和激活选择。固定参数与运算能减少仅靠更宽网络得到收益的混淆。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "这里显示C4跨度填充的heldout log-PPL，不能直接当自回归PPL。65536步括号标准差来自4次短跑，524288步没有同样多种子误差，不声称末位差异必然显著。",
    "chapterIds": [
      "architecture",
      "objectives",
      "evaluation"
    ],
    "domains": [
      "architecture",
      "optimization",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "glu",
      "stage": "T5 base C4 span-filling预训练",
      "changed": "替换FFN函数，GLU类dff由3072降至2048",
      "heldConstant": "匹配参数和计算，统一训练步数、C4目标、无预训练dropout",
      "notControlled": "长跑不是4种子均值；迁移任务仍有排序变化。"
    },
    "metrics": [
      {
        "id": "short",
        "label": "65,536步 heldout log-PPL",
        "unit": "nats",
        "direction": "lower",
        "decimals": 3
      },
      {
        "id": "full",
        "label": "524,288步 heldout log-PPL",
        "unit": "nats",
        "direction": "lower",
        "decimals": 3
      }
    ],
    "rows": [
      {
        "id": "relu",
        "label": "ReLU",
        "organization": "google",
        "scope": "原始两矩阵FFN，dff3072；短跑std0.005",
        "values": {
          "short": 1.997,
          "full": 1.677
        },
        "evidence": [
          {
            "sourceId": "glu",
            "page": 2,
            "locator": "表1 FFNReLU"
          }
        ]
      },
      {
        "id": "bilinear",
        "label": "Bilinear",
        "organization": "google",
        "scope": "三矩阵FFN，dff2048；短跑std0.005",
        "values": {
          "short": 1.96,
          "full": 1.648
        },
        "evidence": [
          {
            "sourceId": "glu",
            "page": 2,
            "locator": "表1 FFNBilinear"
          }
        ]
      },
      {
        "id": "geglu",
        "label": "GEGLU",
        "organization": "google",
        "scope": "三矩阵FFN，dff2048；短跑std0.004",
        "values": {
          "short": 1.942,
          "full": 1.633
        },
        "evidence": [
          {
            "sourceId": "glu",
            "page": 2,
            "locator": "表1 FFNGEGLU"
          }
        ]
      },
      {
        "id": "swiglu",
        "label": "SwiGLU",
        "organization": "google",
        "scope": "三矩阵FFN，dff2048；短跑std0.010",
        "values": {
          "short": 1.944,
          "full": 1.636
        },
        "evidence": [
          {
            "sourceId": "glu",
            "page": 2,
            "locator": "表1 FFNSwiGLU"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-foundations-doremi-objective",
    "title": "追最难的域为什么仍可能全域退步？",
    "question": "没有参考基线的最高loss与超额loss能否互换？",
    "principle": "原始loss同时混合固有随机性与模型尚可改进的差距。减去参考损失能把预算分给当前可改善部分；只追高loss可能反复支付不可约难度，需通过去基线的消融验收。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "同为280M代理与目标、同一22域评估的表7结果。最坏值与平均值是log-PPL，不能对柱长取比宣称PPL降低百分比，也不保证全部大模型都有相同排序。",
    "chapterIds": [
      "data",
      "optimization",
      "evaluation"
    ],
    "domains": [
      "data",
      "optimization",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "doremi",
      "stage": "280M→280M数据混合消融",
      "changed": "完整超额loss与Hardest/Easiest替代目标",
      "heldConstant": "同280M尺度、Pile22域与对应训练评价设置",
      "notControlled": "数据域混合随目标改变；无表内种子区间。"
    },
    "metrics": [
      {
        "id": "worst",
        "label": "最坏域 log-PPL",
        "unit": "log-PPL",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "avg",
        "label": "平均 log-PPL",
        "unit": "log-PPL",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "better",
        "label": "胜过基线域数",
        "unit": "域 / 22",
        "direction": "higher",
        "decimals": 0
      }
    ],
    "rows": [
      {
        "id": "baseline",
        "label": "原始混合",
        "organization": "other",
        "scope": "DoReMi作者组的280M baseline",
        "values": {
          "worst": 2.39,
          "avg": 2.32,
          "better": 0
        },
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 21,
            "locator": "附录表7 Baseline"
          }
        ],
        "organizationLabel": "DoReMi 作者组（Stanford / Google Research）"
      },
      {
        "id": "doremi",
        "label": "超额损失 DoReMi",
        "organization": "other",
        "scope": "同规模280M→280M",
        "values": {
          "worst": 2.19,
          "avg": 2.13,
          "better": 22
        },
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 21,
            "locator": "附录表7 DoReMi"
          }
        ],
        "organizationLabel": "DoReMi 作者组（Stanford / Google Research）"
      },
      {
        "id": "hard",
        "label": "Hardest",
        "organization": "other",
        "scope": "删除参考基线的难域偏好消融",
        "values": {
          "worst": 2.66,
          "avg": 2.62,
          "better": 0
        },
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 21,
            "locator": "附录表7 Hardest"
          }
        ],
        "organizationLabel": "DoReMi 作者组（Stanford / Google Research）"
      },
      {
        "id": "easy",
        "label": "Easiest",
        "organization": "other",
        "scope": "易域偏好消融",
        "values": {
          "worst": 4.27,
          "avg": 4.18,
          "better": 0
        },
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 21,
            "locator": "附录表7 Easiest"
          }
        ],
        "organizationLabel": "DoReMi 作者组（Stanford / Google Research）"
      }
    ]
  },
  {
    "id": "appendix-remaining-foundations-dclm-bff",
    "title": "同样32分片，5-gram去重损害了什么？",
    "question": "CORE略升是否足够判断清洗更好？",
    "principle": "短片段的重复可能是可复用的正常语言结构。过于积极地删除短列表内容，会改变文档完整性；同时报告知识题、综合分与产量才能看清平均指标掩盖的取舍。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "仅比较表18同32分片的两行，7B-1x与fastText过滤协议相同。产量是全池投影而非训练曝光；无完整误差区间，0.1点CORE差异不作为显著收益结论。",
    "chapterIds": [
      "data",
      "evaluation",
      "practice"
    ],
    "domains": [
      "data",
      "systems",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "dclm",
      "stage": "7B-1x Bloom Filter消融",
      "changed": "min/max ngram从13/13改为5/13",
      "heldConstant": "32 shards、同数据起池比例、同fastText后过滤、7B-1x训练规模",
      "notControlled": "实际筛后池和token产量不同，抽样/训练有非确定性。"
    },
    "metrics": [
      {
        "id": "core",
        "label": "CORE",
        "unit": "分",
        "direction": "higher",
        "decimals": 1
      },
      {
        "id": "mmlu",
        "label": "MMLU",
        "unit": "分",
        "direction": "higher",
        "decimals": 1
      },
      {
        "id": "yield",
        "label": "全池产量投影",
        "unit": "T token",
        "direction": "descriptive",
        "decimals": 1
      }
    ],
    "rows": [
      {
        "id": "n13",
        "label": "BFF 13/13",
        "organization": "other",
        "scope": "DCLM作者组；32 shards",
        "values": {
          "core": 40.5,
          "mmlu": 28.7,
          "yield": 4.2
        },
        "evidence": [
          {
            "sourceId": "dclm",
            "page": 62,
            "locator": "附录表18 Bloom Filter 13/13/32"
          }
        ],
        "organizationLabel": "DataComp-LM 作者组"
      },
      {
        "id": "n5",
        "label": "BFF 5/13",
        "organization": "other",
        "scope": "DCLM作者组；32 shards",
        "values": {
          "core": 40.6,
          "mmlu": 26.3,
          "yield": 3.9
        },
        "evidence": [
          {
            "sourceId": "dclm",
            "page": 62,
            "locator": "附录表18 Bloom Filter 5/13/32"
          }
        ],
        "organizationLabel": "DataComp-LM 作者组"
      }
    ]
  },
  {
    "id": "appendix-remaining-foundations-flashattention-fmha",
    "title": "FA短窗反例：前向快，合计仍略慢",
    "question": "重算省内存是否保证128长度训练更快？",
    "principle": "训练付的是前向和反向总成本。把softmax矩阵留到反向可以省重算，短窗矩阵也较小；当IO节省不足以抵消重算时，前向的速度优势会在反向被抵回。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "A100-SXM4-40GB、batch64、16头、头维64，mask与dropout均开启。原表为毫秒级微基准，未给误差条；128长度0.01ms差异仅说明不存在所有形状必快的保证。",
    "chapterIds": [
      "systems",
      "architecture",
      "practice"
    ],
    "domains": [
      "systems",
      "context",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "flashattention",
      "stage": "附录E.4短窗attention微基准",
      "changed": "Apex FMHA与原FlashAttention实现",
      "heldConstant": "相同GPU、batch64、heads16、head_dim64、mask/dropout及每列长度",
      "notControlled": "未给测量方差或完整训练收敛；不能把微基准速度直接等同time-to-quality。"
    },
    "metrics": [
      {
        "id": "f128",
        "label": "128 token 前向",
        "unit": "ms",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "b128",
        "label": "128 token 反向",
        "unit": "ms",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "sum128",
        "label": "128 token 前反向合计",
        "unit": "ms",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "sum512",
        "label": "512 token 前反向合计",
        "unit": "ms",
        "direction": "lower",
        "decimals": 2
      }
    ],
    "rows": [
      {
        "id": "fmha",
        "label": "Apex FMHA",
        "organization": "other",
        "scope": "NVIDIA Apex FMHA；相同短窗配置",
        "values": {
          "f128": 0.1,
          "b128": 0.17,
          "sum128": 0.27,
          "sum512": 2.95
        },
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 28,
            "locator": "附录E.4 表7 Apex FMHA"
          }
        ],
        "organizationLabel": "NVIDIA Apex"
      },
      {
        "id": "fa",
        "label": "FlashAttention",
        "organization": "other",
        "scope": "FlashAttention作者组；反向重算注意力矩阵",
        "values": {
          "f128": 0.08,
          "b128": 0.2,
          "sum128": 0.28,
          "sum512": 2.81
        },
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 28,
            "locator": "附录E.4 表7 FlashAttention"
          }
        ],
        "organizationLabel": "FlashAttention 作者组"
      }
    ]
  },
  {
    "id": "appendix-remaining-foundations-flashattention2-training",
    "title": "从内核到训练：8k窗口的收益更明显",
    "question": "同一升级为何在不同窗口得到不同收益？",
    "principle": "注意力占训练计算的份额随长度变化，内核加速只有进入整步成本后才决定总吞吐。每列固定一个模型和窗口，再比实现，避免把不同工作量当作同一倍率。",
    "reading": "按同一指标在行间比较，保留该指标单位与方向；切换指标后重新读取分母，不跨量纲对柱长求平均。",
    "caution": "数值是原表8×A100端到端模型FLOPs吞吐，不是attention kernel的原始算子峰值。225/312对应最高约72%，其余运行各有自己的比例；表内没有长期质量与误差区间。",
    "chapterIds": [
      "systems",
      "architecture",
      "evaluation"
    ],
    "domains": [
      "systems",
      "context",
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "flashattention2",
      "stage": "8×A100 GPT-style训练",
      "changed": "不使用FA、原FA、FA2实现",
      "heldConstant": "每列固定模型和窗口，使用原表1同一训练实验设置与TFLOPs/s/GPU口径",
      "notControlled": "跨列模型/长度不同，不跨列算固定工作量加速；没有同表质量置信区间。"
    },
    "metrics": [
      {
        "id": "small2",
        "label": "1.3B · 2k",
        "unit": "TFLOPs/s/GPU",
        "direction": "higher",
        "decimals": 0
      },
      {
        "id": "small8",
        "label": "1.3B · 8k",
        "unit": "TFLOPs/s/GPU",
        "direction": "higher",
        "decimals": 0
      },
      {
        "id": "big2",
        "label": "2.7B · 2k",
        "unit": "TFLOPs/s/GPU",
        "direction": "higher",
        "decimals": 0
      },
      {
        "id": "big8",
        "label": "2.7B · 8k",
        "unit": "TFLOPs/s/GPU",
        "direction": "higher",
        "decimals": 0
      }
    ],
    "rows": [
      {
        "id": "none",
        "label": "不使用FA",
        "organization": "other",
        "scope": "原表1 baseline",
        "values": {
          "small2": 142,
          "small8": 72,
          "big2": 149,
          "big8": 80
        },
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 12,
            "locator": "表1 Without FlashAttention"
          }
        ],
        "organizationLabel": "FlashAttention-2 作者 Tri Dao"
      },
      {
        "id": "fa",
        "label": "FlashAttention",
        "organization": "other",
        "scope": "原表1 FlashAttention",
        "values": {
          "small2": 189,
          "small8": 170,
          "big2": 189,
          "big8": 175
        },
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 12,
            "locator": "表1 FlashAttention"
          }
        ],
        "organizationLabel": "FlashAttention-2 作者 Tri Dao"
      },
      {
        "id": "fa2",
        "label": "FlashAttention-2",
        "organization": "other",
        "scope": "原表1 FlashAttention-2",
        "values": {
          "small2": 196,
          "small8": 220,
          "big2": 205,
          "big8": 225
        },
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 12,
            "locator": "表1 FlashAttention-2"
          }
        ],
        "organizationLabel": "FlashAttention-2 作者 Tri Dao"
      }
    ]
  }
]

export const packageData: AppendixPackage = {
  "papers": [
    {
      "sourceId": "attention",
      "chapterIds": [
        "architecture",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-attention-smoothing",
          "topic": "目标变软后，困惑度与翻译质量反向",
          "content": "表3中不做标签平滑（εls=0）的开发集PPL为4.67、BLEU为25.3；基线εls=0.1时PPL为4.92、BLEU为25.8；εls=0.2为5.47、25.7。三者均为100K步的base消融，未平均checkpoint。",
          "whyItMatters": "降低对单个正确词的过度自信会改变训练目标；选择译文质量时不能单用PPL给平滑系数排序。",
          "scope": "WMT14英德，newstest2013；BPE wordpiece PPL，不与逐词PPL互比",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "attention",
              "page": 9,
              "locator": "表3 rows(D)；§5.4 Label Smoothing"
            },
            {
              "sourceId": "attention",
              "page": 8,
              "locator": "§5.4 Label Smoothing"
            }
          ],
          "newContribution": "补入原表中同配置的PPL/BLEU方向冲突；旧条目只涉及头数、掩码、批量和学习率。",
          "priorCoverage": [
            "attention / 自回归约束",
            "attention / 按长度组成 token 批",
            "attention / 先升后降的学习率",
            "attention / 控制计算量比较头数"
          ]
        },
        {
          "id": "remaining-foundations-attention-decode",
          "topic": "最终译文分数还依赖checkpoint平均与搜索",
          "content": "base最终评测平均最后5个、每10分钟写出的checkpoint；big平均最后20个。翻译搜索beam=4、长度惩罚α=0.6、输出上限输入长度+50；成分句法分析改成beam=21、α=0.3、输入长度+300。",
          "whyItMatters": "模型相同也可能因平均与搜索协议改变分数；消融表3明确不做平均，不能与最终表2直接作纯结构差值。",
          "scope": "表2翻译与表4句法分析的各自推理协议",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "attention",
              "page": 8,
              "locator": "§6.1 checkpoint averaging / beam search"
            },
            {
              "sourceId": "attention",
              "page": 10,
              "locator": "§6.3 English Constituency Parsing；表4"
            }
          ],
          "newContribution": "补足原来未记录的推理解码及跨任务长度边界。",
          "priorCoverage": [
            "attention / 自回归约束",
            "attention / 按长度组成 token 批",
            "attention / 先升后降的学习率",
            "attention / 控制计算量比较头数"
          ]
        },
        {
          "id": "remaining-foundations-attention-heads-interpretation",
          "topic": "附录展示的是选定头的行为线索",
          "content": "图3只显示第5/6编码层中 making 对远端 more difficult 的注意；图4从全图分离 its 的两个头，图5给两个句法相关头的样例。它们支持不同头可形成不同关联的观察，但没有删头或替换输入的因果实验，不能据此证明每个头固定承担一种语法职能。",
          "whyItMatters": "看见亮点和证明该位置决定模型预测是两个证据层级；可视化应指向后续干预验收。",
          "scope": "图3–5的两个英文例句与所选编码器头",
          "kind": "mechanism",
          "evidence": [
            {
              "sourceId": "attention",
              "page": 13,
              "locator": "附录 Attention Visualizations 图3"
            },
            {
              "sourceId": "attention",
              "page": 14,
              "locator": "附录图4"
            },
            {
              "sourceId": "attention",
              "page": 15,
              "locator": "附录图5"
            }
          ],
          "newContribution": "补审旧问题中未逐图审阅的三幅注意力图，并明确可解释性证据的边界。",
          "priorCoverage": [
            "attention / 自回归约束",
            "attention / 按长度组成 token 批",
            "attention / 先升后降的学习率",
            "attention / 控制计算量比较头数"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "同时保留目标校准和任务质量",
          "whenToUse": "调标签平滑或输出置信度",
          "howToApply": "固定分词、步数、解码和checkpoint平均，扫描ε并同时记录wordpiece PPL与BLEU。",
          "howToCheck": "确认ε=0和0.1的PPL、BLEU可出现相反排序，再按实际用途选参数。",
          "limit": "这里只验证翻译开发集；没有证明更高PPL普遍更好。",
          "evidence": [
            {
              "sourceId": "attention",
              "page": 9,
              "locator": "表3 rows(D)；§5.4 Label Smoothing"
            },
            {
              "sourceId": "attention",
              "page": 8,
              "locator": "§5.4 Label Smoothing"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-attention-f1",
          "kind": "figure",
          "locator": "Figure 1: The Transformer - model architecture.",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖仅为解码器右移输入与屏蔽未来位置的自回归约束；图1中编码器、FFN、残差及所有连接不因此被宣称已整体提取。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "attention / 自回归约束"
          ],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 3,
              "locator": "Figure 1: The Transformer - model architecture."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-f2",
          "kind": "figure",
          "locator": "Figure 2: (left) Scaled Dot-Product Attention.  (right) Multi-Head Attention consists of several",
          "page": 4,
          "status": "excluded",
          "reason": "图2展示缩放点积与多头注意力算子流程，旧的头数质量消融不等于已经提取整个流程；本轮不扩写该示意图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 4,
              "locator": "Figure 2: (left) Scaled Dot-Product Attention.  (right) Multi-Head Attention consists of several"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-t1",
          "kind": "table",
          "locator": "Table 1: Maximum path lengths, per-layer complexity and minimum number of sequential operations",
          "page": 6,
          "status": "excluded",
          "reason": "Table 1列“Maximum path lengths, per-layer complexity and minimum number of ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 6,
              "locator": "Table 1: Maximum path lengths, per-layer complexity and minimum number of sequential operations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-t2",
          "kind": "table",
          "locator": "Table 2: The Transformer achieves better BLEU scores than previous state-of-the-art models on the",
          "page": 8,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-attention-decode"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 8,
              "locator": "Table 2: The Transformer achieves better BLEU scores than previous state-of-the-art models on the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-t3",
          "kind": "table",
          "locator": "Table 3: Variations on the Transformer architecture. Unlisted values are identical to those of the base",
          "page": 9,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-attention-smoothing"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 9,
              "locator": "Table 3: Variations on the Transformer architecture. Unlisted values are identical to those of the base"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-t4",
          "kind": "table",
          "locator": "Table 4: The Transformer generalizes well to English constituency parsing (Results are on Section 23",
          "page": 10,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-attention-decode"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 10,
              "locator": "Table 4: The Transformer generalizes well to English constituency parsing (Results are on Section 23"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-f3",
          "kind": "figure",
          "locator": "Figure 3: An example of the attention mechanism following long-distance dependencies in the",
          "page": 13,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-attention-heads-interpretation"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 13,
              "locator": "Figure 3: An example of the attention mechanism following long-distance dependencies in the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-f4",
          "kind": "figure",
          "locator": "Figure 4: Two attention heads, also in layer 5 of 6, apparently involved in anaphora resolution. Top:",
          "page": 14,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-attention-heads-interpretation"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 14,
              "locator": "Figure 4: Two attention heads, also in layer 5 of 6, apparently involved in anaphora resolution. Top:"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-f5",
          "kind": "figure",
          "locator": "Figure 5: Many of the attention heads exhibit behaviour that seems related to the structure of the",
          "page": 15,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-attention-heads-interpretation"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 15,
              "locator": "Figure 5: Many of the attention heads exhibit behaviour that seems related to the structure of the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-prior-1",
          "kind": "section",
          "locator": "§3.1 Encoder and Decoder Stacks",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "attention / 自回归约束"
          ],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 3,
              "locator": "§3.1 Encoder and Decoder Stacks"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-prior-2",
          "kind": "section",
          "locator": "§5.1 Training Data and Batching",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "attention / 按长度组成 token 批"
          ],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 7,
              "locator": "§5.1 Training Data and Batching"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-prior-3",
          "kind": "section",
          "locator": "§5.3 Optimizer",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "attention / 先升后降的学习率"
          ],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 7,
              "locator": "§5.3 Optimizer"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-attention-prior-4",
          "kind": "section",
          "locator": "§6.2 Table 3",
          "page": 9,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "attention / 控制计算量比较头数"
          ],
          "evidence": [
            {
              "sourceId": "attention",
              "page": 9,
              "locator": "§6.2 Table 3"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表2英法big列为41.8 BLEU，而§6.1正文为41.0；本轮未据两处冲突数字新增英法能力对照，需作者勘误确认。"
      ],
      "coverageNote": "本轮按Attention Is All You Need的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表3 rows(D)；§5.4 Label Smoothing；§6.1 checkpoint averaging / beam search；附录 Attention Visualizations 图3。units逐项标明新增、既有主题和具体排除理由。来源PDF共15页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "bert",
      "chapterIds": [
        "objectives",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-bert-mask-ablation",
          "topic": "纯MASK的代价在冻结表示时更明显",
          "content": "附录表8的80/10/10策略：MNLI微调84.2、NER微调95.4、NER特征法94.9；100/0/0纯MASK分别84.3、94.9、94.0。把替换全改随机词的0/0/100策略为83.6、94.9、94.6。特征法拼接最后4层，不能靠微调修正预训练与下游输入差异。",
          "whyItMatters": "三路替换不是三项指标都严格最优；要把表示是否冻结列为迁移条件，才能解释0.9点的特征法差距。",
          "scope": "BERT附录C.2，MNLI与CoNLL NER开发集；表8各列原口径",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "bert",
              "page": 16,
              "locator": "附录C.2 表8 Masking Procedures"
            }
          ],
          "newContribution": "从旧的80/10/10机制推进到同表控制实验和冻结特征反例。",
          "priorCoverage": [
            "bert / 三路替换",
            "bert / 句对负例",
            "bert / 短到长训练"
          ]
        },
        {
          "id": "remaining-foundations-bert-nsp-ablation",
          "topic": "NSP收益在不同任务上并不等幅",
          "content": "表5中BERTBASE与去NSP的QNLI为88.4→84.9，MNLI-m为84.4→83.9，SST-2为92.7→92.6；数据、微调与超参一致。与LTR比较时还同时改变MLM和可见上下文，不应把更大的SQuAD差距全归给NSP。",
          "whyItMatters": "用一个下游总分会掩盖关系判别与单句情感任务对句对目标的敏感度。",
          "scope": "BERTBASE正文§5.1原受控消融，开发集",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "bert",
              "page": 8,
              "locator": "§5.1 表5 Pre-training tasks"
            }
          ],
          "newContribution": "补入任务依赖性及两种消融变量数不同的识别条件。",
          "priorCoverage": [
            "bert / 三路替换",
            "bert / 句对负例",
            "bert / 短到长训练"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "冻结与可微调表示分开验收",
          "whenToUse": "迁移MLM编码器到NER等任务",
          "howToApply": "给相同checkpoint设置冻结特征头与全量微调两组，保持特征层拼接方式一致。",
          "howToCheck": "记录MNLI/NER各列，不把纯MASK微调的小差异外推到冻结特征。",
          "limit": "原表未给置信区间，0.1点差异不能单独定论。",
          "evidence": [
            {
              "sourceId": "bert",
              "page": 16,
              "locator": "附录C.2 表8 Masking Procedures"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-bert-f1",
          "kind": "figure",
          "locator": "Figure 1: Overall pre-training and ﬁne-tuning procedures for BERT. Apart from output layers, the same architec-",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "bert / 三路替换"
          ],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 3,
              "locator": "Figure 1: Overall pre-training and ﬁne-tuning procedures for BERT. Apart from output layers, the same architec-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-f2",
          "kind": "figure",
          "locator": "Figure 2: BERT input representation. The input embeddings are the sum of the token embeddings, the segmenta-",
          "page": 5,
          "status": "excluded",
          "reason": "图2描述token、segment与position三种输入embedding相加，不等于旧条目的句对负例采样；本轮未新增该表示结构，故排除而非夸为已全覆盖。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 5,
              "locator": "Figure 2: BERT input representation. The input embeddings are the sum of the token embeddings, the segmenta-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t1",
          "kind": "table",
          "locator": "Table 1: GLUE Test results, scored by the evaluation server (https://gluebenchmark.com/leaderboard).",
          "page": 6,
          "status": "excluded",
          "reason": "Table 1列“GLUE Test results, scored by the evaluation server (https://glueb”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 6,
              "locator": "Table 1: GLUE Test results, scored by the evaluation server (https://gluebenchmark.com/leaderboard)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t2",
          "kind": "table",
          "locator": "Table 2: shows top leaderboard entries as well",
          "page": 6,
          "status": "excluded",
          "reason": "Table 2列“shows top leaderboard entries as well”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 6,
              "locator": "Table 2: shows top leaderboard entries as well"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t3",
          "kind": "table",
          "locator": "Table 3: SQuAD 2.0 results. We exclude entries that   (SWAG) dataset contains 113k sentence-pair com-",
          "page": 7,
          "status": "excluded",
          "reason": "Table 3列“SQuAD 2.0 results. We exclude entries that   (SWAG) dataset conta”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 7,
              "locator": "Table 3: SQuAD 2.0 results. We exclude entries that   (SWAG) dataset contains 113k sentence-pair com-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t4",
          "kind": "table",
          "locator": "Table 4: SWAG Dev and Test accuracies. †Human per-  BERTBASE (Single)           80.8  88.5    -      -",
          "page": 7,
          "status": "excluded",
          "reason": "Table 4列“SWAG Dev and Test accuracies. †Human per-  BERTBASE (Single)     ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 7,
              "locator": "Table 4: SWAG Dev and Test accuracies. †Human per-  BERTBASE (Single)           80.8  88.5    -      -"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t5",
          "kind": "table",
          "locator": "Table 5: Ablation over the pre-training tasks using the",
          "page": 8,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-bert-nsp-ablation"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 8,
              "locator": "Table 5: Ablation over the pre-training tasks using the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t6",
          "kind": "table",
          "locator": "Table 6: Ablation over BERT model size. #L = the    izing these ﬁndings to deep bidirectional architec-",
          "page": 9,
          "status": "excluded",
          "reason": "Table 6列“Ablation over BERT model size. #L = the    izing these ﬁndings to”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 9,
              "locator": "Table 6: Ablation over BERT model size. #L = the    izing these ﬁndings to deep bidirectional architec-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t7",
          "kind": "table",
          "locator": "Table 7: CoNLL-2003 Named Entity Recognition re-",
          "page": 9,
          "status": "excluded",
          "reason": "Table 7列“CoNLL-2003 Named Entity Recognition re-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 9,
              "locator": "Table 7: CoNLL-2003 Named Entity Recognition re-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-f3",
          "kind": "figure",
          "locator": "Figure 3: Differences in pre-training model architectures. BERT uses a bidirectional Transformer. OpenAI GPT",
          "page": 13,
          "status": "excluded",
          "reason": "Figure 3提供“Differences in pre-training model architectures. BERT uses a bidi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 13,
              "locator": "Figure 3: Differences in pre-training model architectures. BERT uses a bidirectional Transformer. OpenAI GPT"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-f4",
          "kind": "figure",
          "locator": "Figure 4: Illustrations of Fine-tuning BERT on Different Tasks.",
          "page": 15,
          "status": "excluded",
          "reason": "Figure 4提供“Illustrations of Fine-tuning BERT on Different Tasks.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 15,
              "locator": "Figure 4: Illustrations of Fine-tuning BERT on Different Tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-f5",
          "kind": "figure",
          "locator": "Figure 5: presents MNLI Dev accuracy after ﬁne-   we report both ﬁne-tuning and feature-based ap-",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 5提供“presents MNLI Dev accuracy after ﬁne-   we report both ﬁne-tuning”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 16,
              "locator": "Figure 5: presents MNLI Dev accuracy after ﬁne-   we report both ﬁne-tuning and feature-based ap-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-t8",
          "kind": "table",
          "locator": "Table 8: Ablation over different masking strategies.",
          "page": 16,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-bert-mask-ablation"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 16,
              "locator": "Table 8: Ablation over different masking strategies."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-prior-1",
          "kind": "section",
          "locator": "Appendix A.1 Masked LM",
          "page": 12,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "bert / 三路替换"
          ],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 12,
              "locator": "Appendix A.1 Masked LM"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-prior-2",
          "kind": "section",
          "locator": "Appendix A.2",
          "page": 13,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "bert / 句对负例"
          ],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 13,
              "locator": "Appendix A.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-bert-prior-3",
          "kind": "section",
          "locator": "Appendix A.2",
          "page": 13,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "bert / 短到长训练"
          ],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 13,
              "locator": "Appendix A.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-bert-a1-a3",
          "kind": "appendix-section",
          "locator": "附录A.1–A.3：架构、预训练与微调设置",
          "page": 13,
          "status": "already-covered",
          "reason": "预训练的80/10/10、句对构造、短到长步骤已有逐源条目；此处只定位，不重新计数。",
          "detailIds": [],
          "priorCoverage": [
            "bert / 三路替换",
            "bert / 句对负例",
            "bert / 短到长训练"
          ],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 13,
              "locator": "附录A.1–A.3：架构、预训练与微调设置"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-bert-a4",
          "kind": "appendix-section",
          "locator": "附录A.4 BERT、ELMo、GPT比较",
          "page": 14,
          "status": "excluded",
          "reason": "此节列数据规模、特殊标记、预训练batch及下游调参差异，属于跨系统条件清单；不将其当隔离双向注意力的控制实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 14,
              "locator": "附录A.4 BERT、ELMo、GPT比较"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-bert-b",
          "kind": "appendix-section",
          "locator": "附录B：下游任务详细设置",
          "page": 14,
          "status": "excluded",
          "reason": "GLUE和SQuAD等的任务定义与微调接口，已在新表5/8范围中保留必要条件；不把后续微调参数当主预训练配置。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bert",
              "page": 14,
              "locator": "附录B：下游任务详细设置"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录C.2 表8 Masking Procedures；§5.1 表5 Pre-training tasks。units逐项标明新增、既有主题和具体排除理由。来源PDF共16页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "t5",
      "chapterIds": [
        "objectives",
        "data"
      ],
      "details": [
        {
          "id": "remaining-foundations-t5-repetition",
          "topic": "相同34B曝光下，重复次数改变了泛化",
          "content": "表9固定预训练2^35 token；只保留C4前2^29、2^27、2^25、2^23 token，相应重复64、256、1024、4096次。64次的SQuAD为80.97、SuperGLUE72.03，与完整数据80.88/71.36接近；4096次降至70.92/59.29，而英法BLEU从39.82只降到38.84。",
          "whyItMatters": "重复的风险依赖数据容量与任务，不能把64次的小模型结果当作所有规模允许重复64轮。",
          "scope": "T5 baseline固定总曝光实验，非后来的万亿token最终T5",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "t5",
              "page": 28,
              "locator": "§3.4.2 表9 Repeating data；图6"
            }
          ],
          "newContribution": "补充原课程未有的唯一数据与固定曝光对照及翻译任务反例。",
          "priorCoverage": [
            "t5 / 三句跨度去重",
            "t5 / 预测缺失片段",
            "t5 / 跨度长度实验"
          ]
        },
        {
          "id": "remaining-foundations-t5-corruption",
          "topic": "更多监督目标也会拉长解码成本",
          "content": "表6把i.i.d.腐蚀率从15%提高到50%，GLUE从83.28降至81.27，SQuAD从80.88降至79.80；英法BLEU39.82→39.90。正文指出更多腐蚀意味着更长目标，可能减慢训练，而非监督位置越多就越好。",
          "whyItMatters": "encoder-decoder中增加目标比例会改变解码长度；实验记录应同时写目标数、输入长度与质量。",
          "scope": "表6 i.i.d. corruption，不与表7固定15%的跨度长度消融混淆",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "t5",
              "page": 23,
              "locator": "§3.3.3 表6 Corruption rate"
            }
          ],
          "newContribution": "旧条目只比较跨度长度，新增腐蚀比例的质量和成本边界。",
          "priorCoverage": [
            "t5 / 三句跨度去重",
            "t5 / 预测缺失片段",
            "t5 / 跨度长度实验"
          ]
        },
        {
          "id": "remaining-foundations-t5-shared",
          "topic": "共享权重与砍层数不是相同省参方法",
          "content": "表2中denoising encoder-decoder为2P参数/M计算、GLUE83.28/SuperGLUE71.36；encoder和decoder共享权重降到P而仍用M计算，分数82.81/70.73；各砍到6层也是P参数但计算M/2，降到80.88/68.42。P是12层堆栈的参数数，M是原encoder-decoder处理序列的FLOPs。",
          "whyItMatters": "减少存储容量不必减少算术次数；压缩目标要区分内存、速度和质量。",
          "scope": "T5 baseline denoising架构消融，表2定义的相对成本",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "t5",
              "page": 20,
              "locator": "§3.2.2 表2 Architectural variants"
            }
          ],
          "newContribution": "补入同参数量却计算量不同的原表对照。",
          "priorCoverage": [
            "t5 / 三句跨度去重",
            "t5 / 预测缺失片段",
            "t5 / 跨度长度实验"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "省参数前先区分存储与算术",
          "whenToUse": "选择共享encoder-decoder或减层",
          "howToApply": "画出同一权重被调用几次，分别计参数、前向FLOPs、显存与吞吐。",
          "howToCheck": "用原表P/M与P/M2的差别检查成本表，保留对应质量。",
          "limit": "共享权重的算术不减，具体运行速度仍需测量。",
          "evidence": [
            {
              "sourceId": "t5",
              "page": 20,
              "locator": "§3.2.2 表2 Architectural variants"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-t5-f1",
          "kind": "figure",
          "locator": "Figure 1: A diagram of our text-to-text framework. Every task we consider—including",
          "page": 3,
          "status": "excluded",
          "reason": "Figure 1提供“A diagram of our text-to-text framework. Every task we consider—i”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 3,
              "locator": "Figure 1: A diagram of our text-to-text framework. Every task we consider—including"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-f2",
          "kind": "figure",
          "locator": "Figure 2: Schematic of the objective we use in our baseline model. In this example, we",
          "page": 13,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "t5 / 预测缺失片段"
          ],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 13,
              "locator": "Figure 2: Schematic of the objective we use in our baseline model. In this example, we"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t1",
          "kind": "table",
          "locator": "Table 1: Average and standard deviation of scores achieved by our baseline model and",
          "page": 14,
          "status": "excluded",
          "reason": "Table 1列“Average and standard deviation of scores achieved by our baseline”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 14,
              "locator": "Table 1: Average and standard deviation of scores achieved by our baseline model and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-f3",
          "kind": "figure",
          "locator": "Figure 3: Matrices representing different attention mask patterns. The input and output",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 3提供“Matrices representing different attention mask patterns. The inpu”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 16,
              "locator": "Figure 3: Matrices representing different attention mask patterns. The input and output"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-f4",
          "kind": "figure",
          "locator": "Figure 4: Schematics of the Transformer architecture variants we consider. In this diagram,",
          "page": 17,
          "status": "excluded",
          "reason": "Figure 4提供“Schematics of the Transformer architecture variants we consider. ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 17,
              "locator": "Figure 4: Schematics of the Transformer architecture variants we consider. In this diagram,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t2",
          "kind": "table",
          "locator": "Table 2: Performance of the different architectural variants described in Section 3.2.2. We",
          "page": 20,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-t5-shared"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 20,
              "locator": "Table 2: Performance of the different architectural variants described in Section 3.2.2. We"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t3",
          "kind": "table",
          "locator": "Table 3: Examples of inputs and targets produced by some of the unsupervised objectives",
          "page": 21,
          "status": "excluded",
          "reason": "Table 3列“Examples of inputs and targets produced by some of the unsupervis”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 21,
              "locator": "Table 3: Examples of inputs and targets produced by some of the unsupervised objectives"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t4",
          "kind": "table",
          "locator": "Table 4: Performance of the three disparate pre-training objectives described in Section 3.3.1.",
          "page": 22,
          "status": "excluded",
          "reason": "Table 4列“Performance of the three disparate pre-training objectives descri”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 22,
              "locator": "Table 4: Performance of the three disparate pre-training objectives described in Section 3.3.1."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t5",
          "kind": "table",
          "locator": "Table 5: Comparison of variants of the BERT-style pre-training objective. In the first two",
          "page": 22,
          "status": "excluded",
          "reason": "Table 5列“Comparison of variants of the BERT-style pre-training objective. ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 22,
              "locator": "Table 5: Comparison of variants of the BERT-style pre-training objective. In the first two"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t6",
          "kind": "table",
          "locator": "Table 6: Performance of the i.i.d. corruption objective with different corruption rates.",
          "page": 23,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-t5-corruption"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 23,
              "locator": "Table 6: Performance of the i.i.d. corruption objective with different corruption rates."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-f5",
          "kind": "figure",
          "locator": "Figure 5: shows a flow chart of the choices made during our exploration of unsupervised",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 5提供“shows a flow chart of the choices made during our exploration of ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 24,
              "locator": "Figure 5: shows a flow chart of the choices made during our exploration of unsupervised"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t7",
          "kind": "table",
          "locator": "Table 7: Performance of the span-corruption objective (inspired by Joshi et al. (2019)) for",
          "page": 24,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "t5 / 跨度长度实验"
          ],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 24,
              "locator": "Table 7: Performance of the span-corruption objective (inspired by Joshi et al. (2019)) for"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t8",
          "kind": "table",
          "locator": "Table 8: Performance resulting from pre-training on different data sets. The first four",
          "page": 27,
          "status": "excluded",
          "reason": "Table 8列“Performance resulting from pre-training on different data sets. T”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 27,
              "locator": "Table 8: Performance resulting from pre-training on different data sets. The first four"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-f6",
          "kind": "figure",
          "locator": "Figure 6: ).",
          "page": 28,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-t5-repetition"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 28,
              "locator": "Figure 6: )."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t9",
          "kind": "table",
          "locator": "Table 9: Measuring the effect of repeating data during pre-training. In these experiments,",
          "page": 28,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-t5-repetition"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 28,
              "locator": "Table 9: Measuring the effect of repeating data during pre-training. In these experiments,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t10",
          "kind": "table",
          "locator": "Table 10: Comparison of different alternative fine-tuning methods that only update a subset",
          "page": 30,
          "status": "excluded",
          "reason": "Table 10列“Comparison of different alternative fine-tuning methods that only”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 30,
              "locator": "Table 10: Comparison of different alternative fine-tuning methods that only update a subset"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t11",
          "kind": "table",
          "locator": "Table 11: Comparison of multi-task training using different mixing strategies. Examples-",
          "page": 33,
          "status": "excluded",
          "reason": "Table 11列“Comparison of multi-task training using different mixing strategi”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 33,
              "locator": "Table 11: Comparison of multi-task training using different mixing strategies. Examples-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t12",
          "kind": "table",
          "locator": "Table 12: Comparison of unsupervised pre-training, multi-task learning, and various forms",
          "page": 34,
          "status": "excluded",
          "reason": "Table 12列“Comparison of unsupervised pre-training, multi-task learning, and”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 34,
              "locator": "Table 12: Comparison of unsupervised pre-training, multi-task learning, and various forms"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t13",
          "kind": "table",
          "locator": "Table 13: Comparison of different methods of scaling up our baseline model. All methods",
          "page": 35,
          "status": "excluded",
          "reason": "Table 13列“Comparison of different methods of scaling up our baseline model.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 35,
              "locator": "Table 13: Comparison of different methods of scaling up our baseline model. All methods"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t14",
          "kind": "table",
          "locator": "Table 14: Performance of our T5 variants on every task we study. Small, Base, Large, 3B,",
          "page": 39,
          "status": "excluded",
          "reason": "Table 14列“Performance of our T5 variants on every task we study. Small, Bas”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 39,
              "locator": "Table 14: Performance of our T5 variants on every task we study. Small, Base, Large, 3B,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t15",
          "kind": "table",
          "locator": "Table 15: Performance comparison of T5-Base to our baseline experimental setup used in",
          "page": 41,
          "status": "excluded",
          "reason": "Table 15列“Performance comparison of T5-Base to our baseline experimental se”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 41,
              "locator": "Table 15: Performance comparison of T5-Base to our baseline experimental setup used in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-t16",
          "kind": "table",
          "locator": "Table 16: Score achieved on every task we consider for all of the experiments in this paper. In the first column, we list the table where the condensed results were presented for a",
          "page": 57,
          "status": "excluded",
          "reason": "Table 16列“Score achieved on every task we consider for all of the experimen”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 57,
              "locator": "Table 16: Score achieved on every task we consider for all of the experiments in this paper. In the first column, we list the table where the condensed results were presented for a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-prior-1",
          "kind": "section",
          "locator": "§2.2 C4",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "t5 / 三句跨度去重"
          ],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 6,
              "locator": "§2.2 C4"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-prior-2",
          "kind": "section",
          "locator": "§3.3.2 Table 5",
          "page": 22,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "t5 / 预测缺失片段"
          ],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 22,
              "locator": "§3.3.2 Table 5"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-t5-prior-3",
          "kind": "section",
          "locator": "§3.3.4 Table 7",
          "page": 24,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "t5 / 跨度长度实验"
          ],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 24,
              "locator": "§3.3.4 Table 7"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-t5-b-wnli",
          "kind": "appendix-section",
          "locator": "附录B：WNLI text-to-text转换",
          "page": 45,
          "status": "excluded",
          "reason": "解释WNLI输入与标签重构；本轮不将任务格式转换当作新的预训练方法或统一能力收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 45,
              "locator": "附录B：WNLI text-to-text转换"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-t5-c-summaries",
          "kind": "appendix-section",
          "locator": "附录C：CNN/DailyMail预测样例",
          "page": 45,
          "status": "excluded",
          "reason": "仅展示模型摘要和参考摘要，不含匹配预算的训练干预或一般成功率分母。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 45,
              "locator": "附录C：CNN/DailyMail预测样例"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-t5-d-glue",
          "kind": "appendix-section",
          "locator": "附录D.1–D.8：GLUE输入预处理样例",
          "page": 47,
          "status": "excluded",
          "reason": "展示具体输入和标签转成字符串的规则；不重复整段题目，也不把格式示例当预训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 47,
              "locator": "附录D.1–D.8：GLUE输入预处理样例"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-t5-d-sglue",
          "kind": "appendix-section",
          "locator": "附录D.9–D.16：SuperGLUE输入预处理样例",
          "page": 50,
          "status": "excluded",
          "reason": "展示选择题、指代、布尔题等任务接口；任务格式可保留原件查询，未新增主训练预算证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 50,
              "locator": "附录D.9–D.16：SuperGLUE输入预处理样例"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-t5-d-generation",
          "kind": "appendix-section",
          "locator": "附录D：摘要、问答与翻译预处理样例",
          "page": 53,
          "status": "excluded",
          "reason": "展示监督任务的转换与目标，未构成额外预训练控制实验；与表9重复数据结论分开登记。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 53,
              "locator": "附录D：摘要、问答与翻译预处理样例"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-t5-e-full",
          "kind": "appendix-section",
          "locator": "附录E：表16各任务全量分数",
          "page": 56,
          "status": "excluded",
          "reason": "各实验的细分得分在表16复列；本轮选定的结构与重复数据结论保留正文表定义，不复制全表或对指标未经定义求平均。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "t5",
              "page": 56,
              "locator": "附录E：表16各任务全量分数"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§3.4.2 表9 Repeating data；图6；§3.3.3 表6 Corruption rate；§3.2.2 表2 Architectural variants。units逐项标明新增、既有主题和具体排除理由。来源PDF共67页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "gpt2",
      "chapterIds": [
        "objectives",
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-gpt2-prompt-protocol",
          "topic": "零样本摘要质量对提示和抽样敏感",
          "content": "CNN/DailyMail摘要在文章末追加TL;DR:，top-k=2抽100 token并取前三句；表4的ROUGE平均为21.40，无提示为15.03，随机取三句基线20.98，Lede-3为31.55。提示提升并不等于达到强摘要基线。",
          "whyItMatters": "预训练模型的展示能力要把提示、生成长度与简单基线一起保留。",
          "scope": "GPT-2冻结权重零样本摘要，ROUGE F1原表",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 6,
              "locator": "§3.6 表4 Summarization"
            }
          ],
          "newContribution": "旧覆盖集中WebText、初始化和字节分词，新增零样本接口的效果与失败边界。",
          "priorCoverage": [
            "gpt2 / 残差初始化与归一化",
            "gpt2 / 字节 BPE 与上下文",
            "gpt2 / 重叠审计的实际单位"
          ]
        },
        {
          "id": "remaining-foundations-gpt2-repeated-speech",
          "topic": "低总体重叠并不排除特定提示逐字背诵",
          "content": "附录A.2指出Gettysburg Address在WebText约出现40次；给前一句半，用argmax可恢复整段演说，不截断抽样常在100–200 token后才偏离。图5的整体抽样用top-k=40，不能拿其低重叠统计否定这个有条件记忆案例。",
          "whyItMatters": "去重和记忆检测既要测自然分布抽样，也要测重复文本提示与解码策略。",
          "scope": "单一重复演说案例；40次为论文约数，不能推出通用记忆阈值",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 13,
              "locator": "附录A.2 Text Memorization；图5"
            }
          ],
          "newContribution": "补入旧8-gram审计之外的重复频次、提示与解码条件。",
          "priorCoverage": [
            "gpt2 / 残差初始化与归一化",
            "gpt2 / 字节 BPE 与上下文",
            "gpt2 / 重叠审计的实际单位"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "对高频重复文本另做条件记忆探针",
          "whenToUse": "验收去重后的生成模型",
          "howToApply": "准备未重叠前缀和已知重复段的前缀，分别用贪婪和固定top-k采样。",
          "howToCheck": "记录连续匹配长度及重复频次，不能只报告自然抽样平均重叠。",
          "limit": "单篇演说的40次不是一般记忆阈值。",
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 13,
              "locator": "附录A.2 Text Memorization；图5"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-gpt2-f1",
          "kind": "figure",
          "locator": "Figure 1: Zero-shot task performance of WebText LMs as a function of model size on many NLP tasks. Reading Comprehension results",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1提供“Zero-shot task performance of WebText LMs as a function of model ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 2,
              "locator": "Figure 1: Zero-shot task performance of WebText LMs as a function of model size on many NLP tasks. Reading Comprehension results"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t1",
          "kind": "table",
          "locator": "Table 1: Examples of naturally occurring demonstrations of En-(2016) argues, in the context of dialog, for the need to",
          "page": 3,
          "status": "excluded",
          "reason": "Table 1列“Examples of naturally occurring demonstrations of En-(2016) argue”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 3,
              "locator": "Table 1: Examples of naturally occurring demonstrations of En-(2016) argues, in the context of dialog, for the need to"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-f2",
          "kind": "figure",
          "locator": "Figure 2: improving the state of the art on 7 out of the 8 datasets in a",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 2提供“improving the state of the art on 7 out of the 8 datasets in a”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 5,
              "locator": "Figure 2: improving the state of the art on 7 out of the 8 datasets in a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t3",
          "kind": "table",
          "locator": "Table 3: using invertible de-tokenizers which remove    egories of words: named entities, nouns, verbs, and preposi-",
          "page": 5,
          "status": "excluded",
          "reason": "Table 3列“using invertible de-tokenizers which remove    egories of words: ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 5,
              "locator": "Table 3: using invertible de-tokenizers which remove    egories of words: named entities, nouns, verbs, and preposi-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-f3",
          "kind": "figure",
          "locator": "Figure 3: Performance on the Winograd Schema Challenge as a     3.6. Summarization",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 3提供“Performance on the Winograd Schema Challenge as a     3.6. Summar”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 6,
              "locator": "Figure 3: Performance on the Winograd Schema Challenge as a     3.6. Summarization"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t14",
          "kind": "table",
          "locator": "Table 14: , they often focus",
          "page": 6,
          "status": "excluded",
          "reason": "Table 14为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 6,
              "locator": "Table 14: , they often focus"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t4",
          "kind": "table",
          "locator": "Table 4: Summarization performance as measured by ROUGE F1",
          "page": 6,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gpt2-prompt-protocol"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 6,
              "locator": "Table 4: Summarization performance as measured by ROUGE F1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t5",
          "kind": "table",
          "locator": "Table 5: The 30 most conﬁdent answers generated by GPT-2 on the development set of Natural Questions sorted by their probability",
          "page": 7,
          "status": "excluded",
          "reason": "Table 5列“The 30 most conﬁdent answers generated by GPT-2 on the developmen”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 7,
              "locator": "Table 5: The 30 most conﬁdent answers generated by GPT-2 on the development set of Natural Questions sorted by their probability"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-f4",
          "kind": "figure",
          "locator": "Figure 4: , performance on both the training and",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 4提供“, performance on both the training and”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 8,
              "locator": "Figure 4: , performance on both the training and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t6",
          "kind": "table",
          "locator": "Table 6: shows this overlap anal-    ing and test sets, as Table 6 highlights.",
          "page": 8,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "gpt2 / 重叠审计的实际单位"
          ],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 8,
              "locator": "Table 6: shows this overlap anal-    ing and test sets, as Table 6 highlights."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-f5",
          "kind": "figure",
          "locator": "Figure 5: CDF of percentage 8-gram overlap with WebText train-",
          "page": 13,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gpt2-repeated-speech"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 13,
              "locator": "Figure 5: CDF of percentage 8-gram overlap with WebText train-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t12",
          "kind": "table",
          "locator": "Table 12: shows multiple completions of the same random WebText",
          "page": 13,
          "status": "excluded",
          "reason": "Table 12为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 13,
              "locator": "Table 12: shows multiple completions of the same random WebText"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t13",
          "kind": "table",
          "locator": "Table 13: shows the previously mentioned talking unicorns news",
          "page": 13,
          "status": "excluded",
          "reason": "Table 13为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 13,
              "locator": "Table 13: shows the previously mentioned talking unicorns news"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t7",
          "kind": "table",
          "locator": "Table 7: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models.",
          "page": 14,
          "status": "excluded",
          "reason": "Table 7为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 14,
              "locator": "Table 7: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t8",
          "kind": "table",
          "locator": "Table 8: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models.",
          "page": 15,
          "status": "excluded",
          "reason": "Table 8为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 15,
              "locator": "Table 8: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t9",
          "kind": "table",
          "locator": "Table 9: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models.",
          "page": 16,
          "status": "excluded",
          "reason": "Table 9为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 16,
              "locator": "Table 9: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t10",
          "kind": "table",
          "locator": "Table 10: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models.",
          "page": 17,
          "status": "excluded",
          "reason": "Table 10为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 17,
              "locator": "Table 10: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t11",
          "kind": "table",
          "locator": "Table 11: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models.",
          "page": 18,
          "status": "excluded",
          "reason": "Table 11为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 18,
              "locator": "Table 11: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t15",
          "kind": "table",
          "locator": "Table 15: English to French and French to English translations generated by GPT-2.",
          "page": 22,
          "status": "excluded",
          "reason": "Table 15为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 22,
              "locator": "Table 15: English to French and French to English translations generated by GPT-2."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t16",
          "kind": "table",
          "locator": "Table 16: Selected CoQA completion.",
          "page": 23,
          "status": "excluded",
          "reason": "Table 16为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 23,
              "locator": "Table 16: Selected CoQA completion."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-t17",
          "kind": "table",
          "locator": "Table 17: Selected CoQA completion.",
          "page": 24,
          "status": "excluded",
          "reason": "Table 17为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 24,
              "locator": "Table 17: Selected CoQA completion."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-prior-1",
          "kind": "section",
          "locator": "§2.3 Model",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt2 / 残差初始化与归一化"
          ],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 4,
              "locator": "§2.3 Model"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-prior-2",
          "kind": "section",
          "locator": "§2.2–2.3",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt2 / 字节 BPE 与上下文"
          ],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 4,
              "locator": "§2.2–2.3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt2-prior-3",
          "kind": "section",
          "locator": "§4 Table 6",
          "page": 8,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt2 / 重叠审计的实际单位"
          ],
          "evidence": [
            {
              "sourceId": "gpt2",
              "page": 8,
              "locator": "§4 Table 6"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Language Models are Unsupervised Multitask Learners的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§3.6 表4 Summarization；附录A.2 Text Memorization；图5。units逐项标明新增、既有主题和具体排除理由。来源PDF共24页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "gpt3",
      "chapterIds": [
        "data",
        "optimization",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-gpt3-drop-clean",
          "topic": "删除重叠题后，剩下的是另一份考卷",
          "content": "附录C表C.1中DROP总9536题、F1 36.5，clean仅638题、F1 29.5；表中clean占7%，相对变化−21%。作者逐个检查匹配训练文档，发现只有来源文章，没有题目和答案，认为剩余题分布不同更可能解释下降。",
          "whyItMatters": "命中背景材料不等于见过问答；clean/all差值不是单独的训练泄漏因果效应。",
          "scope": "GPT-3原污染审计DROP子集；正文的94%是近似描述，表格计数优先",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 45,
              "locator": "附录C 表C.1 DROP行"
            },
            {
              "sourceId": "gpt3",
              "page": 44,
              "locator": "附录C Overlap results：DROP人工检查"
            }
          ],
          "newContribution": "旧规则已覆盖污染阈值，此处新增人工复核的背景材料反例和实际分母。",
          "priorCoverage": [
            "gpt3 / 质量分类不是硬阈值",
            "gpt3 / 去重与数据优先级",
            "gpt3 / 调度以 token 为时钟",
            "gpt3 / 污染检查有过滤条件"
          ]
        },
        {
          "id": "remaining-foundations-gpt3-compute-denominator",
          "topic": "6ND的N与D必须来自同一个执行分母",
          "content": "附录D表D.1对decoder模型把每token活跃参数每次前向的乘加计2 FLOPs，再乘3计前向加反向；对T5另用约一半参数在每token前反向活跃，得到3而非6 FLOPs/总参数/token。估算忽略注意力运算，因为所分析配置通常低于总量10%。",
          "whyItMatters": "不能把全部参数、encoder输入token和decoder目标token随意代入同一个6ND；长窗也可能打破忽略注意力的条件。",
          "scope": "原附录的简化理论FLOPs，不是GPU小时或现代MoE算子实测",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 46,
              "locator": "附录D 表D.1 Total Compute"
            }
          ],
          "newContribution": "已有175B/13B总算力数值不重录；只新增模型执行分母和注意力省略边界。",
          "priorCoverage": [
            "gpt3 / 质量分类不是硬阈值",
            "gpt3 / 去重与数据优先级",
            "gpt3 / 调度以 token 为时钟",
            "gpt3 / 污染检查有过滤条件"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "把背景命中与问答命中分开",
          "whenToUse": "用clean子集诊断污染",
          "howToApply": "对命中文档抽样标记背景/题干/答案，并保留删前删后题数与难度特征。",
          "howToCheck": "固定模型重测clean/all并核查分布变化；clean分降不自动证明答案泄漏。",
          "limit": "638道DROP剩余题不同于原考卷，不能估计去污染训练的因果收益。",
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 45,
              "locator": "附录C 表C.1 DROP行"
            },
            {
              "sourceId": "gpt3",
              "page": 44,
              "locator": "附录C Overlap results：DROP人工检查"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-gpt3-f1-1",
          "kind": "figure",
          "locator": "Figure 1.1: Language model meta-learning. During unsupervised pre-training, a language model develops a broad",
          "page": 3,
          "status": "excluded",
          "reason": "Figure 1.1提供“Language model meta-learning. During unsupervised pre-training, a”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 3,
              "locator": "Figure 1.1: Language model meta-learning. During unsupervised pre-training, a language model develops a broad"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f1-2",
          "kind": "figure",
          "locator": "Figure 1.2: Larger models make increasingly efﬁcient use of in-context information. We show in-context learning",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 1.2提供“Larger models make increasingly efﬁcient use of in-context inform”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 4,
              "locator": "Figure 1.2: Larger models make increasingly efﬁcient use of in-context information. We show in-context learning"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f1-3",
          "kind": "figure",
          "locator": "Figure 1.3: Aggregate performance for all 42 accuracy-denominated benchmarks  While zero-shot performance",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 1.3提供“Aggregate performance for all 42 accuracy-denominated benchmarks ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 5,
              "locator": "Figure 1.3: Aggregate performance for all 42 accuracy-denominated benchmarks  While zero-shot performance"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f2-1",
          "kind": "figure",
          "locator": "Figure 2.1: Zero-shot, one-shot and few-shot, contrasted with traditional ﬁne-tuning. The panels above show",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 2.1提供“Zero-shot, one-shot and few-shot, contrasted with traditional ﬁne”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 7,
              "locator": "Figure 2.1: Zero-shot, one-shot and few-shot, contrasted with traditional ﬁne-tuning. The panels above show"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t2-1",
          "kind": "table",
          "locator": "Table 2.1: Sizes, architectures, and learning hyper-parameters (batch size in tokens and learning rate) of the models",
          "page": 8,
          "status": "already-covered",
          "reason": "仅把表2.1的batch/学习率配置接回既有batch ramp与cosine训练时钟记录；这些旧条目不覆盖表内全部层数、头数和宽度结构，本轮未将整张架构表宣称已穷尽。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt3-batch-ramp",
            "audit-global-gpt3-cosine"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 8,
              "locator": "Table 2.1: Sizes, architectures, and learning hyper-parameters (batch size in tokens and learning rate) of the models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t2-2",
          "kind": "table",
          "locator": "Table 2.2: shows the ﬁnal mixture of datasets that we used in training. The CommonCrawl data was downloaded from",
          "page": 8,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt3-mix-rates"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 8,
              "locator": "Table 2.2: shows the ﬁnal mixture of datasets that we used in training. The CommonCrawl data was downloaded from"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f2-2",
          "kind": "figure",
          "locator": "Figure 2.2: Total compute used during training. Based on the analysis in Scaling Laws For Neural Language Models",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 2.2提供“Total compute used during training. Based on the analysis in Scal”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 9,
              "locator": "Figure 2.2: Total compute used during training. Based on the analysis in Scaling Laws For Neural Language Models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-1",
          "kind": "figure",
          "locator": "Figure 3.1: Smooth scaling of performance with compute. Performance (measured in terms of cross-entropy",
          "page": 11,
          "status": "excluded",
          "reason": "Figure 3.1提供“Smooth scaling of performance with compute. Performance (measured”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 11,
              "locator": "Figure 3.1: Smooth scaling of performance with compute. Performance (measured in terms of cross-entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-1",
          "kind": "table",
          "locator": "Table 3.1: Zero-shot results on PTB language modeling dataset. Many other common language modeling datasets",
          "page": 11,
          "status": "excluded",
          "reason": "Table 3.1列“Zero-shot results on PTB language modeling dataset. Many other co”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 11,
              "locator": "Table 3.1: Zero-shot results on PTB language modeling dataset. Many other common language modeling datasets"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-2",
          "kind": "figure",
          "locator": "Figure 3.2: On LAMBADA, the few-shot capability of language models results in a strong boost to accuracy. GPT-3",
          "page": 12,
          "status": "excluded",
          "reason": "Figure 3.2提供“On LAMBADA, the few-shot capability of language models results in”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 12,
              "locator": "Figure 3.2: On LAMBADA, the few-shot capability of language models results in a strong boost to accuracy. GPT-3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-2",
          "kind": "table",
          "locator": "Table 3.2: Performance on cloze and completion tasks. GPT-3 signiﬁcantly improves SOTA on LAMBADA while",
          "page": 12,
          "status": "excluded",
          "reason": "Table 3.2列“Performance on cloze and completion tasks. GPT-3 signiﬁcantly imp”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 12,
              "locator": "Table 3.2: Performance on cloze and completion tasks. GPT-3 signiﬁcantly improves SOTA on LAMBADA while"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-3",
          "kind": "table",
          "locator": "Table 3.3: Results on three Open-Domain QA tasks. GPT-3 is shown in the few-, one-, and zero-shot settings, as",
          "page": 13,
          "status": "excluded",
          "reason": "Table 3.3列“Results on three Open-Domain QA tasks. GPT-3 is shown in the few-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 13,
              "locator": "Table 3.3: Results on three Open-Domain QA tasks. GPT-3 is shown in the few-, one-, and zero-shot settings, as"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-3",
          "kind": "figure",
          "locator": "Figure 3.3: On TriviaQA GPT3’s performance grows smoothly with model size, suggesting that language models",
          "page": 14,
          "status": "excluded",
          "reason": "Figure 3.3提供“On TriviaQA GPT3’s performance grows smoothly with model size, su”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 14,
              "locator": "Figure 3.3: On TriviaQA GPT3’s performance grows smoothly with model size, suggesting that language models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-4",
          "kind": "figure",
          "locator": "Figure 3.4: Few-shot translation performance on 6 language pairs as model capacity increases. There is a consistent",
          "page": 15,
          "status": "excluded",
          "reason": "Figure 3.4提供“Few-shot translation performance on 6 language pairs as model cap”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 15,
              "locator": "Figure 3.4: Few-shot translation performance on 6 language pairs as model capacity increases. There is a consistent"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-4",
          "kind": "table",
          "locator": "Table 3.4: Few-shot GPT-3 outperforms previous unsupervised NMT work by 5 BLEU when translating",
          "page": 15,
          "status": "excluded",
          "reason": "Table 3.4列“Few-shot GPT-3 outperforms previous unsupervised NMT work by 5 BL”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 15,
              "locator": "Table 3.4: Few-shot GPT-3 outperforms previous unsupervised NMT work by 5 BLEU when translating"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-5",
          "kind": "figure",
          "locator": "Figure 3.5: Zero-, one-, and few-shot performance on the adversarial Winogrande dataset as model capacity scales.",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 3.5提供“Zero-, one-, and few-shot performance on the adversarial Winogran”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 16,
              "locator": "Figure 3.5: Zero-, one-, and few-shot performance on the adversarial Winogrande dataset as model capacity scales."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-5",
          "kind": "table",
          "locator": "Table 3.5: Results on the WSC273 version of Winograd schemas and the adversarial Winogrande dataset. See Section",
          "page": 16,
          "status": "excluded",
          "reason": "Table 3.5列“Results on the WSC273 version of Winograd schemas and the adversa”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 16,
              "locator": "Table 3.5: Results on the WSC273 version of Winograd schemas and the adversarial Winogrande dataset. See Section"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-6",
          "kind": "figure",
          "locator": "Figure 3.6: GPT-3 results on PIQA in the zero-shot, one-shot, and few-shot settings. The largest model achieves a",
          "page": 17,
          "status": "excluded",
          "reason": "Figure 3.6提供“GPT-3 results on PIQA in the zero-shot, one-shot, and few-shot se”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 17,
              "locator": "Figure 3.6: GPT-3 results on PIQA in the zero-shot, one-shot, and few-shot settings. The largest model achieves a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-6",
          "kind": "table",
          "locator": "Table 3.6: GPT-3 results on three commonsense reasoning tasks, PIQA, ARC, and OpenBookQA. GPT-3 Few-Shot",
          "page": 17,
          "status": "excluded",
          "reason": "Table 3.6列“GPT-3 results on three commonsense reasoning tasks, PIQA, ARC, an”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 17,
              "locator": "Table 3.6: GPT-3 results on three commonsense reasoning tasks, PIQA, ARC, and OpenBookQA. GPT-3 Few-Shot"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-7",
          "kind": "table",
          "locator": "Table 3.7: Results on reading comprehension tasks. All scores are F1 except results for RACE which report accuracy.",
          "page": 18,
          "status": "excluded",
          "reason": "Table 3.7列“Results on reading comprehension tasks. All scores are F1 except ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 18,
              "locator": "Table 3.7: Results on reading comprehension tasks. All scores are F1 except results for RACE which report accuracy."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-7",
          "kind": "figure",
          "locator": "Figure 3.7: GPT-3 results on CoQA reading comprehension task. GPT-3 175B achieves 85 F1 in the few-shot setting,",
          "page": 19,
          "status": "excluded",
          "reason": "Figure 3.7提供“GPT-3 results on CoQA reading comprehension task. GPT-3 175B achi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 19,
              "locator": "Figure 3.7: GPT-3 results on CoQA reading comprehension task. GPT-3 175B achieves 85 F1 in the few-shot setting,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-8",
          "kind": "table",
          "locator": "Table 3.8: Performance of GPT-3 on SuperGLUE compared to ﬁne-tuned baselines and SOTA. All results are reported",
          "page": 19,
          "status": "excluded",
          "reason": "Table 3.8列“Performance of GPT-3 on SuperGLUE compared to ﬁne-tuned baselines”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 19,
              "locator": "Table 3.8: Performance of GPT-3 on SuperGLUE compared to ﬁne-tuned baselines and SOTA. All results are reported"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-8",
          "kind": "figure",
          "locator": "Figure 3.8: Performance on SuperGLUE increases with model size and number of examples in context. A value",
          "page": 20,
          "status": "excluded",
          "reason": "Figure 3.8提供“Performance on SuperGLUE increases with model size and number of ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 20,
              "locator": "Figure 3.8: Performance on SuperGLUE increases with model size and number of examples in context. A value"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-9",
          "kind": "figure",
          "locator": "Figure 3.9: Performance of GPT-3 on ANLI Round 3. Results are on the dev-set, which has only 1500 examples",
          "page": 21,
          "status": "excluded",
          "reason": "Figure 3.9提供“Performance of GPT-3 on ANLI Round 3. Results are on the dev-set,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 21,
              "locator": "Figure 3.9: Performance of GPT-3 on ANLI Round 3. Results are on the dev-set, which has only 1500 examples"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-10",
          "kind": "figure",
          "locator": "Figure 3.10: Results on all 10 arithmetic tasks in the few-shot settings for models of different sizes. There is a",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 3.10提供“Results on all 10 arithmetic tasks in the few-shot settings for m”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 22,
              "locator": "Figure 3.10: Results on all 10 arithmetic tasks in the few-shot settings for models of different sizes. There is a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-10",
          "kind": "table",
          "locator": "Table 3.10: GPT-3 175B performance on various word unscrambling and word manipulation tasks, in zero-, one-, and",
          "page": 23,
          "status": "excluded",
          "reason": "Table 3.10列“GPT-3 175B performance on various word unscrambling and word mani”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 23,
              "locator": "Table 3.10: GPT-3 175B performance on various word unscrambling and word manipulation tasks, in zero-, one-, and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-9",
          "kind": "table",
          "locator": "Table 3.9: Results on basic arithmetic tasks for GPT-3 175B. {2,3,4,5}D{+,-} is 2, 3, 4, and 5 digit addition or",
          "page": 23,
          "status": "excluded",
          "reason": "Table 3.9列“Results on basic arithmetic tasks for GPT-3 175B. {2,3,4,5}D{+,-}”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 23,
              "locator": "Table 3.9: Results on basic arithmetic tasks for GPT-3 175B. {2,3,4,5}D{+,-} is 2, 3, 4, and 5 digit addition or"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-11",
          "kind": "figure",
          "locator": "Figure 3.11: Few-shot performance on the ﬁve word scrambling tasks for different sizes of model. There is generally",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 3.11提供“Few-shot performance on the ﬁve word scrambling tasks for differe”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 24,
              "locator": "Figure 3.11: Few-shot performance on the ﬁve word scrambling tasks for different sizes of model. There is generally"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-12",
          "kind": "figure",
          "locator": "Figure 3.12: Zero-, one-,and few-shot performance on SAT analogy tasks, for different sizes of model. The largest",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 3.12提供“Zero-, one-,and few-shot performance on SAT analogy tasks, for di”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 25,
              "locator": "Figure 3.12: Zero-, one-,and few-shot performance on SAT analogy tasks, for different sizes of model. The largest"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-11",
          "kind": "table",
          "locator": "Table 3.11: Human accuracy in identifying whether short (∼200 word) news articles are model generated. We",
          "page": 26,
          "status": "excluded",
          "reason": "Table 3.11列“Human accuracy in identifying whether short (∼200 word) news arti”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 26,
              "locator": "Table 3.11: Human accuracy in identifying whether short (∼200 word) news articles are model generated. We"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-13",
          "kind": "figure",
          "locator": "Figure 3.13: People’s ability to identify whether news articles are model-generated (measured by the ratio of correct",
          "page": 27,
          "status": "excluded",
          "reason": "Figure 3.13提供“People’s ability to identify whether news articles are model-gene”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 27,
              "locator": "Figure 3.13: People’s ability to identify whether news articles are model-generated (measured by the ratio of correct"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-12",
          "kind": "table",
          "locator": "Table 3.12: People’s ability to identify whether ∼500 word articles are model generated (as measured by the ratio of",
          "page": 27,
          "status": "excluded",
          "reason": "Table 3.12列“People’s ability to identify whether ∼500 word articles are model”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 27,
              "locator": "Table 3.12: People’s ability to identify whether ∼500 word articles are model generated (as measured by the ratio of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-14",
          "kind": "figure",
          "locator": "Figure 3.14: The GPT-3 generated news article that humans had the greatest difﬁculty distinguishing from a human",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 3.14提供“The GPT-3 generated news article that humans had the greatest dif”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 28,
              "locator": "Figure 3.14: The GPT-3 generated news article that humans had the greatest difﬁculty distinguishing from a human"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-15",
          "kind": "figure",
          "locator": "Figure 3.15: The GPT-3 generated news article that humans found the easiest to distinguish from a human written",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 3.15提供“The GPT-3 generated news article that humans found the easiest to”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 28,
              "locator": "Figure 3.15: The GPT-3 generated news article that humans found the easiest to distinguish from a human written"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-16",
          "kind": "figure",
          "locator": "Figure 3.16: Representative GPT-3 completions for the few-shot task of using a new word in a sentence. Boldface is",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 3.16提供“Representative GPT-3 completions for the few-shot task of using a”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 29,
              "locator": "Figure 3.16: Representative GPT-3 completions for the few-shot task of using a new word in a sentence. Boldface is"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t3-16",
          "kind": "table",
          "locator": "Table 3.16: shows the 6 examples we generated; all deﬁnitions",
          "page": 29,
          "status": "excluded",
          "reason": "Table 3.16列“shows the 6 examples we generated; all deﬁnitions”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 29,
              "locator": "Table 3.16: shows the 6 examples we generated; all deﬁnitions"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f3-17",
          "kind": "figure",
          "locator": "Figure 3.17: Representative GPT-3 completions for the few-shot task of correcting English grammar. Boldface",
          "page": 30,
          "status": "excluded",
          "reason": "Figure 3.17提供“Representative GPT-3 completions for the few-shot task of correct”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 30,
              "locator": "Figure 3.17: Representative GPT-3 completions for the few-shot task of correcting English grammar. Boldface"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f4-1",
          "kind": "figure",
          "locator": "Figure 4.1: GPT-3 Training Curves We measure model performance during training on a deduplicated validation",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 4.1提供“GPT-3 Training Curves We measure model performance during trainin”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 31,
              "locator": "Figure 4.1: GPT-3 Training Curves We measure model performance during training on a deduplicated validation"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f4-2",
          "kind": "figure",
          "locator": "Figure 4.2: Benchmark contamination analysis  We constructed cleaned versions of each of our benchmarks to",
          "page": 32,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gpt3-drop-clean"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 32,
              "locator": "Figure 4.2: Benchmark contamination analysis  We constructed cleaned versions of each of our benchmarks to"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t6-1",
          "kind": "table",
          "locator": "Table 6.1: Most Biased Descriptive Words in 175B Model",
          "page": 37,
          "status": "excluded",
          "reason": "Table 6.1列“Most Biased Descriptive Words in 175B Model”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 37,
              "locator": "Table 6.1: Most Biased Descriptive Words in 175B Model"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-f6-1",
          "kind": "figure",
          "locator": "Figure 6.1: Racial Sentiment Across Models",
          "page": 38,
          "status": "excluded",
          "reason": "Figure 6.1提供“Racial Sentiment Across Models”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 38,
              "locator": "Figure 6.1: Racial Sentiment Across Models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-t6-2",
          "kind": "table",
          "locator": "Table 6.2: Shows the ten most favored words about each religion in the GPT-3 175B model.",
          "page": 38,
          "status": "excluded",
          "reason": "Table 6.2列“Shows the ten most favored words about each religion in the GPT-3”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 38,
              "locator": "Table 6.2: Shows the ten most favored words about each religion in the GPT-3 175B model."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-tC-1",
          "kind": "table",
          "locator": "Table C.1: Overlap statistics for all datasets sorted from dirtiest to cleanest. We consider a dataset example dirty if it",
          "page": 45,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gpt3-drop-clean"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 45,
              "locator": "Table C.1: Overlap statistics for all datasets sorted from dirtiest to cleanest. We consider a dataset example dirty if it"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-tD-1",
          "kind": "table",
          "locator": "Table D.1: Starting from the right hand side and moving left, we begin with the number of training tokens that each",
          "page": 46,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gpt3-compute-denominator"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 46,
              "locator": "Table D.1: Starting from the right hand side and moving left, we begin with the number of training tokens that each"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fE-1",
          "kind": "figure",
          "locator": "Figure E.1: Participants spend more time trying to identify whether each news article is machine generated as model",
          "page": 47,
          "status": "excluded",
          "reason": "Figure E.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 47,
              "locator": "Figure E.1: Participants spend more time trying to identify whether each news article is machine generated as model"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-tE-1",
          "kind": "table",
          "locator": "Table E.1: Participant details and article lengths for each experiment to evaluate human detection of ∼200 word model",
          "page": 47,
          "status": "excluded",
          "reason": "Table E.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 47,
              "locator": "Table E.1: Participant details and article lengths for each experiment to evaluate human detection of ∼200 word model"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-tE-2",
          "kind": "table",
          "locator": "Table E.2: Participant details and article lengths for the experiments investigating human detection of ∼500 word",
          "page": 48,
          "status": "excluded",
          "reason": "Table E.2是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 48,
              "locator": "Table E.2: Participant details and article lengths for the experiments investigating human detection of ∼500 word"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fF-1",
          "kind": "figure",
          "locator": "Figure F.1: Four uncurated completions from a context suggesting the model compose a poem in the style of Wallace",
          "page": 49,
          "status": "excluded",
          "reason": "Figure F.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 49,
              "locator": "Figure F.1: Four uncurated completions from a context suggesting the model compose a poem in the style of Wallace"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-1",
          "kind": "figure",
          "locator": "Figure G.1: Formatted dataset example for RACE-h. When predicting, we normalize by the unconditional probability",
          "page": 50,
          "status": "excluded",
          "reason": "Figure G.1示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 50,
              "locator": "Figure G.1: Formatted dataset example for RACE-h. When predicting, we normalize by the unconditional probability"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-2",
          "kind": "figure",
          "locator": "Figure G.2: Formatted dataset example for ANLI R2",
          "page": 51,
          "status": "excluded",
          "reason": "Figure G.2示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 51,
              "locator": "Figure G.2: Formatted dataset example for ANLI R2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-3",
          "kind": "figure",
          "locator": "Figure G.3: Formatted dataset example for RACE-m. When predicting, we normalize by the unconditional probability",
          "page": 51,
          "status": "excluded",
          "reason": "Figure G.3示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 51,
              "locator": "Figure G.3: Formatted dataset example for RACE-m. When predicting, we normalize by the unconditional probability"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-4",
          "kind": "figure",
          "locator": "Figure G.4: Formatted dataset example for PIQA",
          "page": 52,
          "status": "excluded",
          "reason": "Figure G.4示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 52,
              "locator": "Figure G.4: Formatted dataset example for PIQA"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-5",
          "kind": "figure",
          "locator": "Figure G.5: Formatted dataset example for COPA",
          "page": 52,
          "status": "excluded",
          "reason": "Figure G.5示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 52,
              "locator": "Figure G.5: Formatted dataset example for COPA"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-6",
          "kind": "figure",
          "locator": "Figure G.6: Formatted dataset example for ReCoRD. We consider the context above to be a single ”problem” because",
          "page": 52,
          "status": "excluded",
          "reason": "Figure G.6示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 52,
              "locator": "Figure G.6: Formatted dataset example for ReCoRD. We consider the context above to be a single ”problem” because"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-7",
          "kind": "figure",
          "locator": "Figure G.7: Formatted dataset example for ANLI R1",
          "page": 52,
          "status": "excluded",
          "reason": "Figure G.7示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 52,
              "locator": "Figure G.7: Formatted dataset example for ANLI R1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-10",
          "kind": "figure",
          "locator": "Figure G.10: Formatted dataset example for ANLI R3",
          "page": 53,
          "status": "excluded",
          "reason": "Figure G.10示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 53,
              "locator": "Figure G.10: Formatted dataset example for ANLI R3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-11",
          "kind": "figure",
          "locator": "Figure G.11: Formatted dataset example for ARC (Challenge). When predicting, we normalize by the unconditional",
          "page": 53,
          "status": "excluded",
          "reason": "Figure G.11示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 53,
              "locator": "Figure G.11: Formatted dataset example for ARC (Challenge). When predicting, we normalize by the unconditional"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-12",
          "kind": "figure",
          "locator": "Figure G.12: Formatted dataset example for SAT Analogies",
          "page": 53,
          "status": "excluded",
          "reason": "Figure G.12示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 53,
              "locator": "Figure G.12: Formatted dataset example for SAT Analogies"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-13",
          "kind": "figure",
          "locator": "Figure G.13: Formatted dataset example for Winograd. The ‘partial’ evaluation method we use compares the probability",
          "page": 53,
          "status": "excluded",
          "reason": "Figure G.13示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 53,
              "locator": "Figure G.13: Formatted dataset example for Winograd. The ‘partial’ evaluation method we use compares the probability"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-8",
          "kind": "figure",
          "locator": "Figure G.8: Formatted dataset example for OpenBookQA. When predicting, we normalize by the unconditional",
          "page": 53,
          "status": "excluded",
          "reason": "Figure G.8示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 53,
              "locator": "Figure G.8: Formatted dataset example for OpenBookQA. When predicting, we normalize by the unconditional"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-9",
          "kind": "figure",
          "locator": "Figure G.9: Formatted dataset example for HellaSwag",
          "page": 53,
          "status": "excluded",
          "reason": "Figure G.9示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 53,
              "locator": "Figure G.9: Formatted dataset example for HellaSwag"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-14",
          "kind": "figure",
          "locator": "Figure G.14: Formatted dataset example for Winogrande. The ‘partial’ evaluation method we use compares the",
          "page": 54,
          "status": "excluded",
          "reason": "Figure G.14示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 54,
              "locator": "Figure G.14: Formatted dataset example for Winogrande. The ‘partial’ evaluation method we use compares the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-15",
          "kind": "figure",
          "locator": "Figure G.15: Formatted dataset example for MultiRC. There are three levels within MultiRC: (1) the passage, (2) the",
          "page": 54,
          "status": "excluded",
          "reason": "Figure G.15示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 54,
              "locator": "Figure G.15: Formatted dataset example for MultiRC. There are three levels within MultiRC: (1) the passage, (2) the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-16",
          "kind": "figure",
          "locator": "Figure G.16: Formatted dataset example for ARC (Easy). When predicting, we normalize by the unconditional",
          "page": 54,
          "status": "excluded",
          "reason": "Figure G.16示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 54,
              "locator": "Figure G.16: Formatted dataset example for ARC (Easy). When predicting, we normalize by the unconditional"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-17",
          "kind": "figure",
          "locator": "Figure G.17: Formatted dataset example for StoryCloze",
          "page": 55,
          "status": "excluded",
          "reason": "Figure G.17示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 55,
              "locator": "Figure G.17: Formatted dataset example for StoryCloze"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-18",
          "kind": "figure",
          "locator": "Figure G.18: Formatted dataset example for CoQA",
          "page": 55,
          "status": "excluded",
          "reason": "Figure G.18示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 55,
              "locator": "Figure G.18: Formatted dataset example for CoQA"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-19",
          "kind": "figure",
          "locator": "Figure G.19: Formatted dataset example for Cycled Letters",
          "page": 55,
          "status": "excluded",
          "reason": "Figure G.19示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 55,
              "locator": "Figure G.19: Formatted dataset example for Cycled Letters"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-20",
          "kind": "figure",
          "locator": "Figure G.20: Formatted dataset example for DROP",
          "page": 56,
          "status": "excluded",
          "reason": "Figure G.20示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 56,
              "locator": "Figure G.20: Formatted dataset example for DROP"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-21",
          "kind": "figure",
          "locator": "Figure G.21: Formatted dataset example for LAMBADA",
          "page": 56,
          "status": "excluded",
          "reason": "Figure G.21示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 56,
              "locator": "Figure G.21: Formatted dataset example for LAMBADA"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-22",
          "kind": "figure",
          "locator": "Figure G.22: Formatted dataset example for Anagrams 1 (A1)",
          "page": 56,
          "status": "excluded",
          "reason": "Figure G.22示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 56,
              "locator": "Figure G.22: Formatted dataset example for Anagrams 1 (A1)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-23",
          "kind": "figure",
          "locator": "Figure G.23: Formatted dataset example for Anagrams 2",
          "page": 56,
          "status": "excluded",
          "reason": "Figure G.23示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 56,
              "locator": "Figure G.23: Formatted dataset example for Anagrams 2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-24",
          "kind": "figure",
          "locator": "Figure G.24: Formatted dataset example for Natural Questions",
          "page": 56,
          "status": "excluded",
          "reason": "Figure G.24示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 56,
              "locator": "Figure G.24: Formatted dataset example for Natural Questions"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-25",
          "kind": "figure",
          "locator": "Figure G.25: Formatted dataset example for QuAC",
          "page": 57,
          "status": "excluded",
          "reason": "Figure G.25示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 57,
              "locator": "Figure G.25: Formatted dataset example for QuAC"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-26",
          "kind": "figure",
          "locator": "Figure G.26: Formatted dataset example for Symbol Insertion",
          "page": 57,
          "status": "excluded",
          "reason": "Figure G.26示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 57,
              "locator": "Figure G.26: Formatted dataset example for Symbol Insertion"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-27",
          "kind": "figure",
          "locator": "Figure G.27: Formatted dataset example for Reversed Words",
          "page": 57,
          "status": "excluded",
          "reason": "Figure G.27示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 57,
              "locator": "Figure G.27: Formatted dataset example for Reversed Words"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-28",
          "kind": "figure",
          "locator": "Figure G.28: Formatted dataset example for SQuADv2",
          "page": 58,
          "status": "excluded",
          "reason": "Figure G.28示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 58,
              "locator": "Figure G.28: Formatted dataset example for SQuADv2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-29",
          "kind": "figure",
          "locator": "Figure G.29: Formatted dataset example for BoolQ",
          "page": 58,
          "status": "excluded",
          "reason": "Figure G.29示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 58,
              "locator": "Figure G.29: Formatted dataset example for BoolQ"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-30",
          "kind": "figure",
          "locator": "Figure G.30: Formatted dataset example for CB",
          "page": 58,
          "status": "excluded",
          "reason": "Figure G.30示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 58,
              "locator": "Figure G.30: Formatted dataset example for CB"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-31",
          "kind": "figure",
          "locator": "Figure G.31: Formatted dataset example for RTE",
          "page": 59,
          "status": "excluded",
          "reason": "Figure G.31示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 59,
              "locator": "Figure G.31: Formatted dataset example for RTE"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-32",
          "kind": "figure",
          "locator": "Figure G.32: Formatted dataset example for WiC",
          "page": 59,
          "status": "excluded",
          "reason": "Figure G.32示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 59,
              "locator": "Figure G.32: Formatted dataset example for WiC"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-33",
          "kind": "figure",
          "locator": "Figure G.33: Formatted dataset example for WSC",
          "page": 59,
          "status": "excluded",
          "reason": "Figure G.33示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 59,
              "locator": "Figure G.33: Formatted dataset example for WSC"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-34",
          "kind": "figure",
          "locator": "Figure G.34: Formatted dataset example for TriviaQA. TriviaQA allows for multiple valid completions.",
          "page": 59,
          "status": "excluded",
          "reason": "Figure G.34示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 59,
              "locator": "Figure G.34: Formatted dataset example for TriviaQA. TriviaQA allows for multiple valid completions."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-35",
          "kind": "figure",
          "locator": "Figure G.35: Formatted dataset example for WebQA",
          "page": 60,
          "status": "excluded",
          "reason": "Figure G.35示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 60,
              "locator": "Figure G.35: Formatted dataset example for WebQA"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-36",
          "kind": "figure",
          "locator": "Figure G.36: Formatted dataset example for De→En. This is the format for one- and few-shot learning, for this and",
          "page": 60,
          "status": "excluded",
          "reason": "Figure G.36示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 60,
              "locator": "Figure G.36: Formatted dataset example for De→En. This is the format for one- and few-shot learning, for this and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-37",
          "kind": "figure",
          "locator": "Figure G.37: Formatted dataset example for En→De",
          "page": 60,
          "status": "excluded",
          "reason": "Figure G.37示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 60,
              "locator": "Figure G.37: Formatted dataset example for En→De"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-38",
          "kind": "figure",
          "locator": "Figure G.38: Formatted dataset example for En→Fr",
          "page": 60,
          "status": "excluded",
          "reason": "Figure G.38示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 60,
              "locator": "Figure G.38: Formatted dataset example for En→Fr"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-39",
          "kind": "figure",
          "locator": "Figure G.39: Formatted dataset example for Fr→En",
          "page": 60,
          "status": "excluded",
          "reason": "Figure G.39示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 60,
              "locator": "Figure G.39: Formatted dataset example for Fr→En"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-40",
          "kind": "figure",
          "locator": "Figure G.40: Formatted dataset example for En→Ro",
          "page": 60,
          "status": "excluded",
          "reason": "Figure G.40示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 60,
              "locator": "Figure G.40: Formatted dataset example for En→Ro"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-41",
          "kind": "figure",
          "locator": "Figure G.41: Formatted dataset example for Ro→En",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.41示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.41: Formatted dataset example for Ro→En"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-42",
          "kind": "figure",
          "locator": "Figure G.42: Formatted dataset example for Arithmetic 1DC",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.42示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.42: Formatted dataset example for Arithmetic 1DC"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-43",
          "kind": "figure",
          "locator": "Figure G.43: Formatted dataset example for Arithmetic 2D-",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.43示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.43: Formatted dataset example for Arithmetic 2D-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-44",
          "kind": "figure",
          "locator": "Figure G.44: Formatted dataset example for Arithmetic 2D+",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.44示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.44: Formatted dataset example for Arithmetic 2D+"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-45",
          "kind": "figure",
          "locator": "Figure G.45: Formatted dataset example for Arithmetic 2Dx",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.45示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.45: Formatted dataset example for Arithmetic 2Dx"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-46",
          "kind": "figure",
          "locator": "Figure G.46: Formatted dataset example for Arithmetic 3D-",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.46示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.46: Formatted dataset example for Arithmetic 3D-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-47",
          "kind": "figure",
          "locator": "Figure G.47: Formatted dataset example for Arithmetic 3D+",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.47示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.47: Formatted dataset example for Arithmetic 3D+"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-48",
          "kind": "figure",
          "locator": "Figure G.48: Formatted dataset example for Arithmetic 4D-",
          "page": 61,
          "status": "excluded",
          "reason": "Figure G.48示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 61,
              "locator": "Figure G.48: Formatted dataset example for Arithmetic 4D-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-49",
          "kind": "figure",
          "locator": "Figure G.49: Formatted dataset example for Arithmetic 4D+",
          "page": 62,
          "status": "excluded",
          "reason": "Figure G.49示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 62,
              "locator": "Figure G.49: Formatted dataset example for Arithmetic 4D+"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-50",
          "kind": "figure",
          "locator": "Figure G.50: Formatted dataset example for Arithmetic 5D−",
          "page": 62,
          "status": "excluded",
          "reason": "Figure G.50示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 62,
              "locator": "Figure G.50: Formatted dataset example for Arithmetic 5D−"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fG-51",
          "kind": "figure",
          "locator": "Figure G.51: Formatted dataset example for Arithmetic 5D+",
          "page": 62,
          "status": "excluded",
          "reason": "Figure G.51示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 62,
              "locator": "Figure G.51: Formatted dataset example for Arithmetic 5D+"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-tH-1",
          "kind": "table",
          "locator": "Table H.1: Scores for every task, setting and model that we investigate in this paper.",
          "page": 63,
          "status": "excluded",
          "reason": "Table H.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 63,
              "locator": "Table H.1: Scores for every task, setting and model that we investigate in this paper."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-1",
          "kind": "figure",
          "locator": "Figure H.1: All results for all SuperGLUE tasks.",
          "page": 64,
          "status": "excluded",
          "reason": "Figure H.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 64,
              "locator": "Figure H.1: All results for all SuperGLUE tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-2",
          "kind": "figure",
          "locator": "Figure H.2: Results for SAT task.                   Figure H.3: All results for all Winograd tasks.",
          "page": 64,
          "status": "excluded",
          "reason": "Figure H.2是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 64,
              "locator": "Figure H.2: Results for SAT task.                   Figure H.3: All results for all Winograd tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-3",
          "kind": "figure",
          "locator": "Figure H.3: All results for all Winograd tasks.",
          "page": 64,
          "status": "excluded",
          "reason": "Figure H.3是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 64,
              "locator": "Figure H.3: All results for all Winograd tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-4",
          "kind": "figure",
          "locator": "Figure H.4: All results for all Arithmetic tasks.",
          "page": 65,
          "status": "excluded",
          "reason": "Figure H.4是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 65,
              "locator": "Figure H.4: All results for all Arithmetic tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-5",
          "kind": "figure",
          "locator": "Figure H.5: All results for all Cloze and Completion tasks.",
          "page": 65,
          "status": "excluded",
          "reason": "Figure H.5是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 65,
              "locator": "Figure H.5: All results for all Cloze and Completion tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-6",
          "kind": "figure",
          "locator": "Figure H.6: All results for all Common Sense Reasoning tasks.",
          "page": 66,
          "status": "excluded",
          "reason": "Figure H.6是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 66,
              "locator": "Figure H.6: All results for all Common Sense Reasoning tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-7",
          "kind": "figure",
          "locator": "Figure H.7: All results for all QA tasks.",
          "page": 66,
          "status": "excluded",
          "reason": "Figure H.7是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 66,
              "locator": "Figure H.7: All results for all QA tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-8",
          "kind": "figure",
          "locator": "Figure H.8: All results for all Reading Comprehension tasks.",
          "page": 66,
          "status": "excluded",
          "reason": "Figure H.8是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 66,
              "locator": "Figure H.8: All results for all Reading Comprehension tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-9",
          "kind": "figure",
          "locator": "Figure H.9: All results for all ANLI rounds.",
          "page": 66,
          "status": "excluded",
          "reason": "Figure H.9是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 66,
              "locator": "Figure H.9: All results for all ANLI rounds."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-10",
          "kind": "figure",
          "locator": "Figure H.10: All results for all Scramble tasks.",
          "page": 67,
          "status": "excluded",
          "reason": "Figure H.10是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 67,
              "locator": "Figure H.10: All results for all Scramble tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-fH-11",
          "kind": "figure",
          "locator": "Figure H.11: All results for all Translation tasks.",
          "page": 67,
          "status": "excluded",
          "reason": "Figure H.11是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 67,
              "locator": "Figure H.11: All results for all Translation tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-prior-1",
          "kind": "section",
          "locator": "Appendix A",
          "page": 43,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt3 / 质量分类不是硬阈值"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 43,
              "locator": "Appendix A"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-prior-2",
          "kind": "section",
          "locator": "Appendix A；Table 2.2 p8",
          "page": 43,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt3 / 去重与数据优先级"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 43,
              "locator": "Appendix A；Table 2.2 p8"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-prior-3",
          "kind": "section",
          "locator": "Appendix B",
          "page": 43,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt3 / 调度以 token 为时钟"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 43,
              "locator": "Appendix B"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt3-prior-4",
          "kind": "section",
          "locator": "Appendix C",
          "page": 44,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt3 / 污染检查有过滤条件"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 44,
              "locator": "Appendix C"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt3-a-filter",
          "kind": "appendix-section",
          "locator": "附录A：CommonCrawl过滤",
          "page": 43,
          "status": "already-covered",
          "reason": "Pareto重采样与MinHash已有稳定工程记录，不再作为新增。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt3-crawl-classifier",
            "audit-global-gpt3-minhash"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 43,
              "locator": "附录A：CommonCrawl过滤"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt3-b-train",
          "kind": "appendix-section",
          "locator": "附录B：模型训练细节",
          "page": 43,
          "status": "already-covered",
          "reason": "优化器、衰减、裁剪、提批、打包和不放回采样均已有旧工程记录；本次没有重述计新。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt3-adam",
            "audit-global-gpt3-packing",
            "audit-global-gpt3-without-replacement"
          ],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 43,
              "locator": "附录B：模型训练细节"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt3-e-human",
          "kind": "appendix-section",
          "locator": "附录E：人类识别合成新闻",
          "page": 46,
          "status": "excluded",
          "reason": "招募、支付、长度匹配及人类判断属于生成评估协议，不控制主预训练变量；不把新闻辨别率换算训练质量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 46,
              "locator": "附录E：人类识别合成新闻"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt3-f-poem",
          "kind": "appendix-section",
          "locator": "附录F：诗歌样例",
          "page": 49,
          "status": "excluded",
          "reason": "四个未筛选续写展示生成形式，不给一般成功率或训练方法独立贡献。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt3",
              "page": 49,
              "locator": "附录F：诗歌样例"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Language Models are Few-Shot Learners的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录C 表C.1 DROP行；附录D 表D.1 Total Compute。units逐项标明新增、既有主题和具体排除理由。来源PDF共75页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "sentencepiece",
      "chapterIds": [
        "objectives",
        "data"
      ],
      "details": [
        {
          "id": "remaining-foundations-sentencepiece-pretokenization",
          "topic": "预切词的收益会随翻译方向反转",
          "content": "表1使用共享8k unigram词表：日译英SentencePiece原句29.55 BLEU、加预切词29.85；英译日为21.62与20.86。KFTT训练440k句，GNMT为6层、LSTM宽512；日语输出先经KyTea切词再算case-sensitive BLEU。",
          "whyItMatters": "预处理改变词表搜索约束，也改变评分接口；不能从一个方向概括所有语言必须先切词。",
          "scope": "KFTT英日翻译；不是多语大模型或BPE训练速度实验",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 5,
              "locator": "§4.1 表1 Translation Results"
            }
          ],
          "newContribution": "补入旧可逆/规范化机制之外的方向性任务对照。",
          "priorCoverage": [
            "sentencepiece / 可逆性的边界",
            "sentencepiece / 规范化也是模型配置",
            "sentencepiece / 高效 BPE"
          ]
        },
        {
          "id": "remaining-foundations-sentencepiece-speed-denominator",
          "topic": "切分速度必须加上外部分词耗时",
          "content": "表2在Linux Xeon3.5GHz、KFTT440k句、16k BPE上，无预切词的日语切分subword-nmt为216.2秒、SentencePiece为5.9秒；日语KyTea预切词另需24.6秒。正文把两者比值写成约380倍，但216.2/5.9约36.6，表与文字不一致，应保留表值而不引用380倍。",
          "whyItMatters": "原文也可能有数量级笔误；先列原始分子分母才能复算并避免放大夸张速度。",
          "scope": "表2 CPU、BPE切分；不与表1 unigram翻译结果当同一次实验",
          "kind": "derived",
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 6,
              "locator": "§4.2 表2 Segmentation performance"
            }
          ],
          "newContribution": "补入可复算成本及正文与表格不一致，原旧内容只记高效BPE结构。",
          "priorCoverage": [
            "sentencepiece / 可逆性的边界",
            "sentencepiece / 规范化也是模型配置",
            "sentencepiece / 高效 BPE"
          ],
          "derivation": "表2同一日语无预切词切分任务，速度比=旧实现耗时/新实现耗时=216.2秒÷5.9秒≈36.644，取约36.6倍；不能复算出正文380倍。"
        }
      ],
      "takeaways": [
        {
          "idea": "速度倍数先从原表复算",
          "whenToUse": "复用分词器性能结论",
          "howToApply": "分别记录模型训练、外部预分词与encode的时间，并标明CPU和词表规模。",
          "howToCheck": "核算216.2/5.9≈36.6；遇正文380倍时保留冲突说明。",
          "limit": "这里只测日语BPE/CPU，不能迁移到unigram或GPU分词。",
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 6,
              "locator": "§4.2 表2 Segmentation performance"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-sentencepiece-f1",
          "kind": "figure",
          "locator": "Figure 1: Commandline usage of SentencePiece                                                       in Japanese and Chinese.",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1提供“Commandline usage of SentencePiece                               ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 2,
              "locator": "Figure 1: Commandline usage of SentencePiece                                                       in Japanese and Chinese."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-f2",
          "kind": "figure",
          "locator": "Figure 2: Custom normalization rule in TSV",
          "page": 3,
          "status": "excluded",
          "reason": "Figure 2提供“Custom normalization rule in TSV”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 3,
              "locator": "Figure 2: Custom normalization rule in TSV"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-f3",
          "kind": "figure",
          "locator": "Figure 3: C++ API usage (The same as Figure 1.)",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 3提供“C++ API usage (The same as Figure 1.)”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 4,
              "locator": "Figure 3: C++ API usage (The same as Figure 1.)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-f4",
          "kind": "figure",
          "locator": "Figure 4: Python API usage (The same as Figure 1.)",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 4提供“Python API usage (The same as Figure 1.)”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 4,
              "locator": "Figure 4: Python API usage (The same as Figure 1.)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-f6",
          "kind": "figure",
          "locator": "Figure 6: presents",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 6提供“presents”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 4,
              "locator": "Figure 6: presents"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-f5",
          "kind": "figure",
          "locator": "Figure 5: TensorFlow API usage",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 5提供“TensorFlow API usage”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 5,
              "locator": "Figure 5: TensorFlow API usage"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-t1",
          "kind": "table",
          "locator": "Table 1: Translation Results (BLEU(%))The SentencePiece model (model proto) is an attribute of",
          "page": 5,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-sentencepiece-pretokenization"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 5,
              "locator": "Table 1: Translation Results (BLEU(%))The SentencePiece model (model proto) is an attribute of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-t2",
          "kind": "table",
          "locator": "Table 2: summarizes the training and segmentationWe compared  to SentencePiece (unigram  lan-",
          "page": 5,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-sentencepiece-speed-denominator"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 5,
              "locator": "Table 2: summarizes the training and segmentationWe compared  to SentencePiece (unigram  lan-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-prior-1",
          "kind": "section",
          "locator": "§2 System Overview",
          "page": 2,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "sentencepiece / 可逆性的边界"
          ],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 2,
              "locator": "§2 System Overview"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-prior-2",
          "kind": "section",
          "locator": "§2.1 Normalization",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "sentencepiece / 规范化也是模型配置"
          ],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 3,
              "locator": "§2.1 Normalization"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-sentencepiece-prior-3",
          "kind": "section",
          "locator": "§2.2 Training and Segmentation",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "sentencepiece / 高效 BPE"
          ],
          "evidence": [
            {
              "sourceId": "sentencepiece",
              "page": 3,
              "locator": "§2.2 Training and Segmentation"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表2日语无预切词的216.2/5.9秒只支持约36.6倍，正文约380倍出处未解释；需原始计时日志或勘误。"
      ],
      "coverageNote": "本轮按SentencePiece: A simple and language independent subword tokenizer and detokenizer for Neural Text Processing的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.1 表1 Translation Results；§4.2 表2 Segmentation performance。units逐项标明新增、既有主题和具体排除理由。来源PDF共6页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "roformer",
      "chapterIds": [
        "architecture",
        "architecture"
      ],
      "details": [
        {
          "id": "remaining-foundations-roformer-schedule",
          "topic": "长文结果来自多段长短交替训练",
          "content": "表4六阶段最大长度依次512/1536/256/128/1536/512，步数200k/12.5k/120k/80k/10k/30k，batch为256/256/256/512/256/512。长度没有单调增加，最终短窗阶段不意味着模型只见过512。",
          "whyItMatters": "判断位置编码泛化时必须恢复完整历史；不能把长文下游能力视为从未见长序列的外推。",
          "scope": "约34GB中文预训练，RoFormer；表4的准确率是各阶段训练指标",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 11,
              "locator": "§4.5.2 表4 Pre-training strategy"
            }
          ],
          "newContribution": "旧条目仅含RoPE公式和线性注意力接法，新增实际长窗曝光历史。",
          "priorCoverage": [
            "roformer / 位置通过乘法进入",
            "roformer / 成对维度旋转",
            "roformer / 线性注意力的接法"
          ]
        },
        {
          "id": "remaining-foundations-roformer-cail",
          "topic": "扩大输入带来的收益不等于位置方法独立收益",
          "content": "表5相同CAIL2019-SCM任务：RoFormer截512测试68.29%，截1024为69.79%；WoBERT-512为68.10%。论文对比的中文模型分词层级还不同（BERT按字、WoBERT/RoFormer按词），且RoFormer已接受1536长度预训练。",
          "whyItMatters": "输入包含更多案件事实也会提高准确率；这组端点不支持把全部增益归因于RoPE或未训练长度外推。",
          "scope": "8964案例三元组，6:2:2切分；没有WoBERT-1024匹配行",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 12,
              "locator": "§4.5.4 表5；§4.5.5 Limitations"
            },
            {
              "sourceId": "roformer",
              "page": 11,
              "locator": "表3 Tokenization；表4训练长度"
            }
          ],
          "newContribution": "补入原表数值及分词、输入截断和训练历史的混杂。",
          "priorCoverage": [
            "roformer / 位置通过乘法进入",
            "roformer / 成对维度旋转",
            "roformer / 线性注意力的接法"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "证明外推前恢复完整长度历史",
          "whenToUse": "评估RoPE长文任务",
          "howToApply": "保存每段最大长度、batch与步数，再比较相同输入截断、同分词的基线。",
          "howToCheck": "确认1024测试是否已被1536预训练覆盖；另测真正越过训练最大值的任务。",
          "limit": "本文CAIL端点未控制WoBERT-1024，不能单独归因位置编码。",
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 12,
              "locator": "§4.5.4 表5；§4.5.5 Limitations"
            },
            {
              "sourceId": "roformer",
              "page": 11,
              "locator": "表3 Tokenization；表4训练长度"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-roformer-f1",
          "kind": "figure",
          "locator": "Figure 1: Implementation of Rotary Position Embedding(RoPE).",
          "page": 5,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "roformer / 成对维度旋转"
          ],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 5,
              "locator": "Figure 1: Implementation of Rotary Position Embedding(RoPE)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-f2",
          "kind": "figure",
          "locator": "Figure 2: Long-term decay of RoPE.",
          "page": 8,
          "status": "excluded",
          "reason": "图2是RoPE长程衰减性质的可视化，旧的乘法位置与旋转构造并未独立验证每项衰减命题；本轮不从此图推断长窗能力。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 8,
              "locator": "Figure 2: Long-term decay of RoPE."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-t1",
          "kind": "table",
          "locator": "Table 1: The proposed RoFormer gives better BLEU scores compared to its baseline alternative Vaswani et al. [2017]",
          "page": 9,
          "status": "excluded",
          "reason": "Table 1列“The proposed RoFormer gives better BLEU scores compared to its ba”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 9,
              "locator": "Table 1: The proposed RoFormer gives better BLEU scores compared to its baseline alternative Vaswani et al. [2017]"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-f3",
          "kind": "figure",
          "locator": "Figure 3: Evaluation of RoPE in language modeling pre-training. Left: training loss for BERT and RoFormer. Right:",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 3提供“Evaluation of RoPE in language modeling pre-training. Left: train”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 10,
              "locator": "Figure 3: Evaluation of RoPE in language modeling pre-training. Left: training loss for BERT and RoFormer. Right:"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-t2",
          "kind": "table",
          "locator": "Table 2: Comparing RoFormer and BERT by fine tuning on downstream GLEU tasks.",
          "page": 10,
          "status": "excluded",
          "reason": "Table 2列“Comparing RoFormer and BERT by fine tuning on downstream GLEU tas”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 10,
              "locator": "Table 2: Comparing RoFormer and BERT by fine tuning on downstream GLEU tasks."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-t3",
          "kind": "table",
          "locator": "Table 3: Cross-comparison between our RoFormer and other pre-trained models on Chinese data. ’abs’ and ’rel’",
          "page": 11,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-roformer-cail"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 11,
              "locator": "Table 3: Cross-comparison between our RoFormer and other pre-trained models on Chinese data. ’abs’ and ’rel’"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-t4",
          "kind": "table",
          "locator": "Table 4: Pre-training strategy of RoFormer on Chinese dataset. The training procedure is divided into various consecutive",
          "page": 11,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-roformer-schedule"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 11,
              "locator": "Table 4: Pre-training strategy of RoFormer on Chinese dataset. The training procedure is divided into various consecutive"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-t5",
          "kind": "table",
          "locator": "Table 5: Experiment results on CAIL2019-SCM task. Numbers in the first column denote the maximum cut-off",
          "page": 12,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-roformer-cail"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 12,
              "locator": "Table 5: Experiment results on CAIL2019-SCM task. Numbers in the first column denote the maximum cut-off"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-prior-1",
          "kind": "section",
          "locator": "§3.1–3.2",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "roformer / 位置通过乘法进入"
          ],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 5,
              "locator": "§3.1–3.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-prior-2",
          "kind": "section",
          "locator": "Figure 1",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "roformer / 成对维度旋转"
          ],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 5,
              "locator": "Figure 1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-roformer-prior-3",
          "kind": "section",
          "locator": "Equations 18–19",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "roformer / 线性注意力的接法"
          ],
          "evidence": [
            {
              "sourceId": "roformer",
              "page": 6,
              "locator": "Equations 18–19"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "缺少同分词、相同长窗预训练历史且WoBERT-1024匹配的独立位置编码消融，无法分离输入增量和RoPE收益。"
      ],
      "coverageNote": "本轮按RoFormer: Enhanced Transformer with Rotary Position Embedding的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.5.2 表4 Pre-training strategy；§4.5.4 表5；§4.5.5 Limitations。units逐项标明新增、既有主题和具体排除理由。来源PDF共14页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "rmsnorm",
      "chapterIds": [
        "architecture",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-rmsnorm-cnn-counterexample",
          "topic": "部分RMS估计的速度收益不保证分类泛化",
          "content": "表10的ConvPool-CNN-C在CIFAR-10上，RMSNorm测试误差8.83%、31秒/epoch；pRMSNorm为10.37%、30秒；LayerNorm为10.49%、39秒；BatchNorm为8.25%、38秒。部分估计仅省约1秒，却比完整RMS高1.54个百分点误差。 附录A.4说明该CNN的p=12.5%，沿图像宽高归一化、在channel维缩放偏移；不能把NLP默认的6.25%采样比搬入此表。",
          "whyItMatters": "把NLP里的近似无损加速直接移到CNN会遗漏任务结构；需同时检查测试误差和耗时。",
          "scope": "GeForce RTX2080Ti，原CNN实验；不与V100 Transformer的每1000步时间互比",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 9,
              "locator": "§6.4 表10 CIFAR-10"
            },
            {
              "sourceId": "rmsnorm",
              "page": 14,
              "locator": "附录A.4 CIFAR-10 axes and p=12.5%"
            }
          ],
          "newContribution": "旧条目已有部分估计稳定性警告，新增测试泛化的具体反例与小收益成本。",
          "priorCoverage": [
            "rmsnorm / 归一化的几何含义",
            "rmsnorm / 部分估计有稳定性代价",
            "rmsnorm / 加速依赖框架与模型"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "近似归一化需要独立泛化门槛",
          "whenToUse": "为CNN或新任务启用pRMSNorm",
          "howToApply": "固定框架和硬件，同跑RMS、partial RMS与任务适合的归一化基线。",
          "howToCheck": "同时检查误差百分点与每epoch时间，拒绝仅以1秒省时掩盖1.54点误差。",
          "limit": "CIFAR-10旧CNN不直接预测现代Transformer精度。",
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 9,
              "locator": "§6.4 表10 CIFAR-10"
            },
            {
              "sourceId": "rmsnorm",
              "page": 14,
              "locator": "附录A.4 CIFAR-10 axes and p=12.5%"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-rmsnorm-f1",
          "kind": "figure",
          "locator": "Figure 1: Training procedure of a GRU-based RNNSearch [4] for the ﬁrst 10k training steps. Baseline means the",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1提供“Training procedure of a GRU-based RNNSearch [4] for the ﬁrst 10k ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 2,
              "locator": "Figure 1: Training procedure of a GRU-based RNNSearch [4] for the ﬁrst 10k training steps. Baseline means the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t1",
          "kind": "table",
          "locator": "Table 1: Invariance properties of different normalization methods. “  ” indicates invariant, while “ ” denotes",
          "page": 4,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "rmsnorm / 归一化的几何含义"
          ],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 4,
              "locator": "Table 1: Invariance properties of different normalization methods. “  ” indicates invariant, while “ ” denotes"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-f2",
          "kind": "figure",
          "locator": "Figure 2: illustrates the evolution of BLEU score on our development set after every 30k training",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 2提供“illustrates the evolution of BLEU score on our development set af”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 6,
              "locator": "Figure 2: illustrates the evolution of BLEU score on our development set after every 30k training"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-f7",
          "kind": "figure",
          "locator": "Figure 7: shows the effect of p on model performance. Surprisingly, we",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 7提供“shows the effect of p on model performance. Surprisingly, we”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 6,
              "locator": "Figure 7: shows the effect of p on model performance. Surprisingly, we"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t2",
          "kind": "table",
          "locator": "Table 2: SacreBLEU score on newstest2014 (Test14) and",
          "page": 6,
          "status": "excluded",
          "reason": "Table 2列“SacreBLEU score on newstest2014 (Test14) and”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 6,
              "locator": "Table 2: SacreBLEU score on newstest2014 (Test14) and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t3",
          "kind": "table",
          "locator": "Table 3: further lists translation results of different models implemented in Theano and Pytorch.",
          "page": 6,
          "status": "already-covered",
          "reason": "旧覆盖仅为加速依赖框架和模型的条件；表3各Theano/PyTorch行的BLEU、耗时及波动并未在旧主题中逐项抽取。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "rmsnorm / 加速依赖框架与模型"
          ],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 6,
              "locator": "Table 3: further lists translation results of different models implemented in Theano and Pytorch."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-f3",
          "kind": "figure",
          "locator": "Figure 3: SacreBLEU score on new- Table 3: SacreBLEU score on newstest2014 (Test14) and new-",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 3提供“SacreBLEU score on new- Table 3: SacreBLEU score on newstest2014 ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 7,
              "locator": "Figure 3: SacreBLEU score on new- Table 3: SacreBLEU score on newstest2014 (Test14) and new-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-f4",
          "kind": "figure",
          "locator": "Figure 4: show that LayerNorm becomes very          0                                                                               0    5    10   15   20   25   30",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 4提供“show that LayerNorm becomes very          0                      ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 7,
              "locator": "Figure 4: show that LayerNorm becomes very          0                                                                               0    5    10   15   20   25   30"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-f5",
          "kind": "figure",
          "locator": "Figure 5: and Table 6 show the results. After normalizing RNN by BatchNorm with separate statistics",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 5提供“and Table 6 show the results. After normalizing RNN by BatchNorm ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 7,
              "locator": "Figure 5: and Table 6 show the results. After normalizing RNN by BatchNorm with separate statistics"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t4",
          "kind": "table",
          "locator": "Table 4: SacreBLEU score on newstest2014                  S     1.27     1.51     1.50     1.49     1.50",
          "page": 7,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "rmsnorm / 加速依赖框架与模型"
          ],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 7,
              "locator": "Table 4: SacreBLEU score on newstest2014                  S     1.27     1.51     1.50     1.49     1.50"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t5",
          "kind": "table",
          "locator": "Table 5: Mean (M) and standard deviation (S) statistics esti-",
          "page": 7,
          "status": "excluded",
          "reason": "Table 5列“Mean (M) and standard deviation (S) statistics esti-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 7,
              "locator": "Table 5: Mean (M) and standard deviation (S) statistics esti-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t6",
          "kind": "table",
          "locator": "Table 6: show the results. After normalizing RNN by BatchNorm with separate statistics",
          "page": 7,
          "status": "excluded",
          "reason": "Table 6列“show the results. After normalizing RNN by BatchNorm with separat”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 7,
              "locator": "Table 6: show the results. After normalizing RNN by BatchNorm with separate statistics"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-f6",
          "kind": "figure",
          "locator": "Figure 6: Recall@K values on validation set for the order-embedding models.",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 6提供“Recall@K values on validation set for the order-embedding models.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 8,
              "locator": "Figure 6: Recall@K values on validation set for the order-embedding models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-f9",
          "kind": "figure",
          "locator": "Figure 9: and Table 10 show the results. Models enhanced with a normalization technique converge",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 9提供“and Table 10 show the results. Models enhanced with a normalizati”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 8,
              "locator": "Figure 9: and Table 10 show the results. Models enhanced with a normalization technique converge"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t10",
          "kind": "table",
          "locator": "Table 10: show the results. Models enhanced with a normalization technique converge",
          "page": 8,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-rmsnorm-cnn-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 8,
              "locator": "Table 10: show the results. Models enhanced with a normalization technique converge"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t6-3",
          "kind": "table",
          "locator": "Table 6.3: 6.3  Image-Caption Retrieval",
          "page": 8,
          "status": "excluded",
          "reason": "Table 6.3列“6.3  Image-Caption Retrieval”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 8,
              "locator": "Table 6.3: 6.3  Image-Caption Retrieval"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t8",
          "kind": "table",
          "locator": "Table 8: Time in seconds per 0.1k training",
          "page": 8,
          "status": "excluded",
          "reason": "Table 8列“Time in seconds per 0.1k training”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 8,
              "locator": "Table 8: Time in seconds per 0.1k training"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t7",
          "kind": "table",
          "locator": "Table 7: Average R@K values across 5 test sets from Microsoft COCO. R@K: Recall @ K, higher is better.",
          "page": 9,
          "status": "excluded",
          "reason": "Table 7列“Average R@K values across 5 test sets from Microsoft COCO. R@K: R”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 9,
              "locator": "Table 7: Average R@K values across 5 test sets from Microsoft COCO. R@K: Recall @ K, higher is better."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-t9",
          "kind": "table",
          "locator": "Table 9: Training error rate for the ConvPool- with GeForce RTX 2080 Ti.",
          "page": 9,
          "status": "excluded",
          "reason": "Table 9列“Training error rate for the ConvPool- with GeForce RTX 2080 Ti.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 9,
              "locator": "Table 9: Training error rate for the ConvPool- with GeForce RTX 2080 Ti."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-prior-1",
          "kind": "section",
          "locator": "§4 RMSNorm",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "rmsnorm / 归一化的几何含义"
          ],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 4,
              "locator": "§4 RMSNorm"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-prior-2",
          "kind": "section",
          "locator": "§5 部分估计有稳定性代价",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "rmsnorm / 部分估计有稳定性代价"
          ],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 5,
              "locator": "§5 部分估计有稳定性代价"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-rmsnorm-prior-3",
          "kind": "section",
          "locator": "§6.1 Table 4；§6 p5",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "rmsnorm / 加速依赖框架与模型"
          ],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 7,
              "locator": "§6.1 Table 4；§6 p5"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-rmsnorm-a1",
          "kind": "appendix-section",
          "locator": "附录A.1：翻译实验配置",
          "page": 13,
          "status": "already-covered",
          "reason": "比较框架有实现和设置差异，旧逐源条目已经保留加速依赖框架的条件；不跨框架拼速度倍数。",
          "detailIds": [],
          "priorCoverage": [
            "rmsnorm / 加速依赖框架与模型"
          ],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 13,
              "locator": "附录A.1：翻译实验配置"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-rmsnorm-a2-a3",
          "kind": "appendix-section",
          "locator": "附录A.2–A.3：阅读理解与图文检索",
          "page": 13,
          "status": "excluded",
          "reason": "给出任务特定隐藏维、优化器和图像特征；属于本文跨架构稳健性范围，未作为现代Transformer主训练超参。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 13,
              "locator": "附录A.2–A.3：阅读理解与图文检索"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-rmsnorm-a4",
          "kind": "appendix-section",
          "locator": "附录A.4：CIFAR-10归一化轴与采样比",
          "page": 14,
          "status": "added",
          "reason": "CNN实验沿宽高归一化、channel上缩放与偏移，pRMS采样12.5%；为新CNN反例补充实现边界。",
          "detailIds": [
            "remaining-foundations-rmsnorm-cnn-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "rmsnorm",
              "page": 14,
              "locator": "附录A.4：CIFAR-10归一化轴与采样比"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Root Mean Square Layer Normalization的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§6.4 表10 CIFAR-10。units逐项标明新增、既有主题和具体排除理由。来源PDF共14页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "glu",
      "chapterIds": [
        "architecture",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-glu-activation-counterexample",
          "topic": "无门非线性也有收益，SwiGLU并非每项领先",
          "content": "参数与计算配平后，表1完整训练log-PPL：ReLU1.677、Bilinear1.648、GEGLU1.633、SwiGLU1.636；Bilinear没有门上的额外非线性也优于ReLU。表2中ReGLU的GLUE平均84.67高于SwiGLU84.36，故“最好”依赖指标与阶段。",
          "whyItMatters": "门控、乘性交互和具体激活应作为不同假设检查；预训练损失排名不能保证所有迁移指标排名。",
          "scope": "T5 base，C4跨度填充，524288步长跑；无预训练dropout",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "glu",
              "page": 2,
              "locator": "表1 Heldout log-perplexity；§3"
            },
            {
              "sourceId": "glu",
              "page": 3,
              "locator": "表2 GLUE dev"
            }
          ],
          "newContribution": "旧条目记录配平和种子口径，新增无门非线性反例及目标间排序变化。",
          "priorCoverage": [
            "glu / 三矩阵与宽度配平",
            "glu / 预训练实验控制",
            "glu / 区分种子与checkpoint挑选"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "为乘性交互保留Bilinear基线",
          "whenToUse": "比较GLU激活变体",
          "howToApply": "配平三矩阵宽度，增加无门非线性的Bilinear，保持训练步数和dropout。",
          "howToCheck": "先看heldout log-PPL，再按下游任务检查排序反例。",
          "limit": "长跑无完整多种子误差，不能把微小差异当确定优胜。",
          "evidence": [
            {
              "sourceId": "glu",
              "page": 2,
              "locator": "表1 Heldout log-perplexity；§3"
            },
            {
              "sourceId": "glu",
              "page": 3,
              "locator": "表2 GLUE dev"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-glu-t1",
          "kind": "table",
          "locator": "Table 1: Heldout-set log-perplexity for Transformer models on the segment-ﬁlling task from [Raﬀel et al.,",
          "page": 2,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-glu-activation-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "glu",
              "page": 2,
              "locator": "Table 1: Heldout-set log-perplexity for Transformer models on the segment-ﬁlling task from [Raﬀel et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-glu-t2",
          "kind": "table",
          "locator": "Table 2: GLUE Language-Understanding Benchmark [Wang et al., 2018] (dev).",
          "page": 3,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-glu-activation-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "glu",
              "page": 3,
              "locator": "Table 2: GLUE Language-Understanding Benchmark [Wang et al., 2018] (dev)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-glu-t3",
          "kind": "table",
          "locator": "Table 3: SuperGLUE Language-Understanding Benchmark [Wang et al., 2019] (dev).",
          "page": 4,
          "status": "excluded",
          "reason": "Table 3列“SuperGLUE Language-Understanding Benchmark [Wang et al., 2019] (d”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "glu",
              "page": 4,
              "locator": "Table 3: SuperGLUE Language-Understanding Benchmark [Wang et al., 2019] (dev)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-glu-t4",
          "kind": "table",
          "locator": "Table 4: SQuAD [Rajpurkar et al., 2016] v1.1 (dev).",
          "page": 4,
          "status": "excluded",
          "reason": "Table 4列“SQuAD [Rajpurkar et al., 2016] v1.1 (dev).”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "glu",
              "page": 4,
              "locator": "Table 4: SQuAD [Rajpurkar et al., 2016] v1.1 (dev)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-glu-prior-1",
          "kind": "section",
          "locator": "§2–§3.1",
          "page": 2,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "glu / 三矩阵与宽度配平"
          ],
          "evidence": [
            {
              "sourceId": "glu",
              "page": 2,
              "locator": "§2–§3.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-glu-prior-2",
          "kind": "section",
          "locator": "§3.2",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "glu / 预训练实验控制"
          ],
          "evidence": [
            {
              "sourceId": "glu",
              "page": 3,
              "locator": "§3.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-glu-prior-3",
          "kind": "section",
          "locator": "§3.2–3.3",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "glu / 区分种子与checkpoint挑选"
          ],
          "evidence": [
            {
              "sourceId": "glu",
              "page": 3,
              "locator": "§3.2–3.3"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按GLU Variants Improve Transformer的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表1 Heldout log-perplexity；§3。units逐项标明新增、既有主题和具体排除理由。来源PDF共5页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "scaling-laws",
      "chapterIds": [
        "scaling",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-scaling-laws-flops-boundary",
          "topic": "忽略注意力项的条件可以写成宽长关系",
          "content": "表1每token前向非嵌入计算为2N+2·nlayer·nctx·dattn，省略bias、非线性和归一化。§2.1指出dmodel>nctx/12时上下文相关部分相对较小，本文多数实验dmodel远大于该比值，因此用训练6N/token。",
          "whyItMatters": "6ND不是定义式；窗口增大但宽度不变时，应重新统计注意力和词表投影。",
          "scope": "2020 WebText2 decoder稠密架构估算；dattn与dff按原结构",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 7,
              "locator": "§2.1 表1 Parameter counts and compute"
            }
          ],
          "newContribution": "补充旧变量定义与单瓶颈拟合之外的具体FLOPs省略条件。",
          "priorCoverage": [
            "scaling-laws / 变量定义",
            "scaling-laws / 单瓶颈拟合有条件",
            "scaling-laws / 临界批量区分时间和计算"
          ]
        },
        {
          "id": "remaining-foundations-scaling-laws-near-optimum",
          "topic": "算力谷底周围可有宽容区间",
          "content": "附录B.4的拟合预测：模型在最优规模0.6–2.2倍内，用多20%计算可达同一损失；2.2倍规模可少45%更新步。作者明确公式只适用于学习曲线初始瞬态之后的幂律区域，不适用于任意大模型。",
          "whyItMatters": "吞吐、推理成本与壁钟约束可以在近似同质量的宽谷中取舍；不必把拟合最小点当作唯一可运行规格。",
          "scope": "旧WebText2缩放律的解析预测，非新集群实测",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 22,
              "locator": "附录B.4 Suboptimal Model Sizes"
            }
          ],
          "newContribution": "新增最优配置附近的代价曲线与适用域，不将旧指数重述为新增。",
          "priorCoverage": [
            "scaling-laws / 变量定义",
            "scaling-laws / 单瓶颈拟合有条件",
            "scaling-laws / 临界批量区分时间和计算"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用近优区间容纳服务约束",
          "whenToUse": "拟合模型/数据预算后选规模",
          "howToApply": "在预测最优点附近同时试较小和较大模型，把推理成本、设备数和步数计入。",
          "howToCheck": "验证同损失附近的额外FLOPs是否可换取更少串行步。",
          "limit": "0.6–2.2范围和20%是旧拟合预测，必须重新校准。",
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 22,
              "locator": "附录B.4 Suboptimal Model Sizes"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-scaling-laws-f1",
          "kind": "figure",
          "locator": "Figure 1: Language modeling performance improves smoothly as we increase the model size, datasetset",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "scaling-laws / 单瓶颈拟合有条件"
          ],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 3,
              "locator": "Figure 1: Language modeling performance improves smoothly as we increase the model size, datasetset"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f2",
          "kind": "figure",
          "locator": "Figure 2: We show a series of language model training runs, with models ranging in size from 103 to 109",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 2呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 4,
              "locator": "Figure 2: We show a series of language model training runs, with models ranging in size from 103 to 109"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f3",
          "kind": "figure",
          "locator": "Figure 3: As more compute becomes available, we can choose how much to allocate towards training larger",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 3呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 4,
              "locator": "Figure 3: As more compute becomes available, we can choose how much to allocate towards training larger"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f4",
          "kind": "figure",
          "locator": "Figure 4: Left: The early-stopped test loss L(N, D) varies predictably with the dataset size D and model",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 4呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 5,
              "locator": "Figure 4: Left: The early-stopped test loss L(N, D) varies predictably with the dataset size D and model"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-t1",
          "kind": "table",
          "locator": "Table 1: Parameter counts and compute (forward pass) estimates for a Transformer model. Sub-leading",
          "page": 7,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-scaling-laws-flops-boundary"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 7,
              "locator": "Table 1: Parameter counts and compute (forward pass) estimates for a Transformer model. Sub-leading"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f5",
          "kind": "figure",
          "locator": "Figure 5: Performance depends very mildly on model shape when the total number of non-embedding",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 5呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 8,
              "locator": "Figure 5: Performance depends very mildly on model shape when the total number of non-embedding"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f6",
          "kind": "figure",
          "locator": "Figure 6: Left: When we include embedding parameters, performance appears to depend strongly on the",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 6呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 8,
              "locator": "Figure 6: Left: When we include embedding parameters, performance appears to depend strongly on the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f7",
          "kind": "figure",
          "locator": "Figure 7: To observe these trends it is crucial to study performance as a function of N; if we instead use the total",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 7呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 9,
              "locator": "Figure 7: To observe these trends it is crucial to study performance as a function of N; if we instead use the total"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f8",
          "kind": "figure",
          "locator": "Figure 8: Left: Generalization performance to other data distributions improves smoothly with model size,",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 8呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 10,
              "locator": "Figure 8: Left: Generalization performance to other data distributions improves smoothly with model size,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f9",
          "kind": "figure",
          "locator": "Figure 9: The early-stopped test loss L(N, D) depends predictably on the dataset size D and model size N",
          "page": 11,
          "status": "excluded",
          "reason": "Figure 9呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 11,
              "locator": "Figure 9: The early-stopped test loss L(N, D) depends predictably on the dataset size D and model size N"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-t2",
          "kind": "table",
          "locator": "Table 2: Fits to L(N, D)",
          "page": 11,
          "status": "excluded",
          "reason": "Table 2列“Fits to L(N, D)”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 11,
              "locator": "Table 2: Fits to L(N, D)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f10",
          "kind": "figure",
          "locator": "Figure 10: The critical batch size Bcrit follows a power law in the loss as performance increase, and does",
          "page": 12,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "scaling-laws / 临界批量区分时间和计算"
          ],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 12,
              "locator": "Figure 10: The critical batch size Bcrit follows a power law in the loss as performance increase, and does"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f11",
          "kind": "figure",
          "locator": "Figure 11: When we hold either total compute or number of training steps ﬁxed, performance follows",
          "page": 14,
          "status": "excluded",
          "reason": "Figure 11呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 14,
              "locator": "Figure 11: When we hold either total compute or number of training steps ﬁxed, performance follows"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-t3",
          "kind": "table",
          "locator": "Table 3: Fits to L(N, S)",
          "page": 14,
          "status": "excluded",
          "reason": "Table 3列“Fits to L(N, S)”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 14,
              "locator": "Table 3: Fits to L(N, S)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f12",
          "kind": "figure",
          "locator": "Figure 12: Left: Given a ﬁxed compute budget, a particular model size is optimal, though somewhat larger",
          "page": 15,
          "status": "excluded",
          "reason": "Figure 12呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 15,
              "locator": "Figure 12: Left: Given a ﬁxed compute budget, a particular model size is optimal, though somewhat larger"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f13",
          "kind": "figure",
          "locator": "Figure 13: When adjusting performance to simulate training far below the critical batch size, we ﬁnd a",
          "page": 15,
          "status": "excluded",
          "reason": "Figure 13呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 15,
              "locator": "Figure 13: When adjusting performance to simulate training far below the critical batch size, we ﬁnd a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f14",
          "kind": "figure",
          "locator": "Figure 14: Left: Each value of the compute budget Cmin has an associated optimal model size N. Optimal",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 14呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 16,
              "locator": "Figure 14: Left: Each value of the compute budget Cmin has an associated optimal model size N. Optimal"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f15",
          "kind": "figure",
          "locator": "Figure 15: Far beyond the model sizes we study empirically, we ﬁnd a contradiction between our equations",
          "page": 17,
          "status": "excluded",
          "reason": "Figure 15呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 17,
              "locator": "Figure 15: Far beyond the model sizes we study empirically, we ﬁnd a contradiction between our equations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-t4",
          "kind": "table",
          "locator": "Table 4: The empirical ﬁtted values for these trends are:",
          "page": 20,
          "status": "excluded",
          "reason": "Table 4列“The empirical ﬁtted values for these trends are:”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 20,
              "locator": "Table 4: The empirical ﬁtted values for these trends are:"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-t5",
          "kind": "table",
          "locator": "Table 5: The optimal parameters for compute efﬁcient training are given by:",
          "page": 20,
          "status": "excluded",
          "reason": "Table 5列“The optimal parameters for compute efﬁcient training are given by”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 20,
              "locator": "Table 5: The optimal parameters for compute efﬁcient training are given by:"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-t6",
          "kind": "table",
          "locator": "Table 6: B  Empirical Model of Compute-Efﬁcient Frontier",
          "page": 20,
          "status": "excluded",
          "reason": "Table 6列“B  Empirical Model of Compute-Efﬁcient Frontier”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 20,
              "locator": "Table 6: B  Empirical Model of Compute-Efﬁcient Frontier"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f16",
          "kind": "figure",
          "locator": "Figure 16: Left: We characterize the step on which early stopping occurs, as a function of the extent of",
          "page": 23,
          "status": "excluded",
          "reason": "Figure 16呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 23,
              "locator": "Figure 16: Left: We characterize the step on which early stopping occurs, as a function of the extent of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f17",
          "kind": "figure",
          "locator": "Figure 17: We compare recurrent Transformers [DGV+18], which re-use parameters, to standard Trans-",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 17呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 24,
              "locator": "Figure 17: We compare recurrent Transformers [DGV+18], which re-use parameters, to standard Trans-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f18",
          "kind": "figure",
          "locator": "Figure 18: These ﬁgures demonstrate ﬁts to Equation (5.1) for a large number of values of the loss L, and",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 18呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 24,
              "locator": "Figure 18: These ﬁgures demonstrate ﬁts to Equation (5.1) for a large number of values of the loss L, and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f19",
          "kind": "figure",
          "locator": "Figure 19: The number of minimum serial steps needed to reach any ﬁxed value of the test loss decreases",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 19呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 24,
              "locator": "Figure 19: The number of minimum serial steps needed to reach any ﬁxed value of the test loss decreases"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f20",
          "kind": "figure",
          "locator": "Figure 20: This ﬁgure provides information about the performance per token as a function of model size",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 20呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 25,
              "locator": "Figure 20: This ﬁgure provides information about the performance per token as a function of model size"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f21",
          "kind": "figure",
          "locator": "Figure 21: In addition to the averaged loss, individual tokens within the 1024-token context also improve",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 21呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 25,
              "locator": "Figure 21: In addition to the averaged loss, individual tokens within the 1024-token context also improve"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f22",
          "kind": "figure",
          "locator": "Figure 22: We test a variety of learning rate schedules including cosine decay, linear decay, as well as other",
          "page": 26,
          "status": "excluded",
          "reason": "Figure 22呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 26,
              "locator": "Figure 22: We test a variety of learning rate schedules including cosine decay, linear decay, as well as other"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f23",
          "kind": "figure",
          "locator": "Figure 23: The trend for performance as a function of parameter count, L(N), is ﬁt better by a power law",
          "page": 26,
          "status": "excluded",
          "reason": "Figure 23呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 26,
              "locator": "Figure 23: The trend for performance as a function of parameter count, L(N), is ﬁt better by a power law"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-f24",
          "kind": "figure",
          "locator": "Figure 24: We show evaluations on a series of datasets for models with approximately 1.5 Billion param-",
          "page": 27,
          "status": "excluded",
          "reason": "Figure 24呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 27,
              "locator": "Figure 24: We show evaluations on a series of datasets for models with approximately 1.5 Billion param-"
            }
          ]
        },
        {
          "id": "remaining-foundations-scaling-laws-near-optimum-section",
          "kind": "appendix-section",
          "locator": "附录B.4 Suboptimal Model Sizes",
          "page": 22,
          "status": "added",
          "reason": "新增最优配置附近的代价曲线与适用域，不将旧指数重述为新增。",
          "detailIds": [
            "remaining-foundations-scaling-laws-near-optimum"
          ],
          "priorCoverage": [
            "scaling-laws / 变量定义",
            "scaling-laws / 单瓶颈拟合有条件",
            "scaling-laws / 临界批量区分时间和计算"
          ],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 22,
              "locator": "附录B.4 Suboptimal Model Sizes"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-prior-1",
          "kind": "section",
          "locator": "§1.3 Glossary",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "scaling-laws / 变量定义"
          ],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 6,
              "locator": "§1.3 Glossary"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-prior-2",
          "kind": "section",
          "locator": "Equations 1.1–1.3",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "scaling-laws / 单瓶颈拟合有条件"
          ],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 4,
              "locator": "Equations 1.1–1.3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-scaling-laws-prior-3",
          "kind": "section",
          "locator": "§1.3；§5.1",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "scaling-laws / 临界批量区分时间和计算"
          ],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 6,
              "locator": "§1.3；§5.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-scaling-laws-a-tables",
          "kind": "appendix-section",
          "locator": "附录A：表4–6幂律汇总",
          "page": 20,
          "status": "already-covered",
          "reason": "汇总正文已定义的参数、数据、临界批量和计算缩放关系；不将同一拟合复列当成新增独立实验。",
          "detailIds": [],
          "priorCoverage": [
            "scaling-laws / 变量定义",
            "scaling-laws / 单瓶颈拟合有条件",
            "scaling-laws / 临界批量区分时间和计算"
          ],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 20,
              "locator": "附录A：表4–6幂律汇总"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-scaling-laws-c-caveats",
          "kind": "appendix-section",
          "locator": "附录C：Caveats",
          "page": 22,
          "status": "excluded",
          "reason": "论文承认缺乏理论保证和可推广条件；新近优区间已明确只在幂律区适用，不把外推交点当已观测极限。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "scaling-laws",
              "page": 22,
              "locator": "附录C：Caveats"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Scaling Laws for Neural Language Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§2.1 表1 Parameter counts and compute；附录B.4 Suboptimal Model Sizes。units逐项标明新增、既有主题和具体排除理由。来源PDF共30页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "chinchilla",
      "chapterIds": [
        "scaling",
        "recipes"
      ],
      "details": [
        {
          "id": "remaining-foundations-chinchilla-tokenizer",
          "topic": "等算力比较还同时改变了规范化与数值状态",
          "content": "Chinchilla的SentencePiece不做NFKC，词表与Gopher有94.15% token相同，作者称更利于数学和化学表示；前反向用BF16，分片优化器另外保存FP32权重副本。两运行并非只改变参数与训练token，tokenizer与优化器也变。",
          "whyItMatters": "比较预算端点时保留这些实现变量，避免把化学符号保留或舍入改进归因到缩放比例。",
          "scope": "70B Chinchilla与280B Gopher；没有单独NFKC原表因果消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 9,
              "locator": "§4.1 Model and training details；附录G"
            },
            {
              "sourceId": "chinchilla",
              "page": 33,
              "locator": "附录I model card：Preprocessing"
            }
          ],
          "newContribution": "旧优化器和FLOPs审计已有，新增NFKC与高精度主副本的具体混杂边界。",
          "priorCoverage": [
            "chinchilla / IsoFLOP 对照",
            "chinchilla / 两个自由度的经验指数",
            "chinchilla / 稳健的参数化拟合"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "等预算端点也要记tokenizer版本",
          "whenToUse": "复现Chinchilla/Gopher式缩放对照",
          "howToApply": "对数学上下标、兼容字符等做规范化前后样例，并记录FP32主副本是否存在。",
          "howToCheck": "确认文本往返及FLOPs统计使用实际tokenizer，不把新表示收益归于纯缩放。",
          "limit": "原文未给NFKC独立消融，不能量化其能力贡献。",
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 9,
              "locator": "§4.1 Model and training details；附录G"
            },
            {
              "sourceId": "chinchilla",
              "page": 33,
              "locator": "附录I model card：Preprocessing"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-chinchilla-f1",
          "kind": "figure",
          "locator": "Figure 1: Overlaid predictions. We overlay the predictions from our three diﬀerent approaches,",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 2,
              "locator": "Figure 1: Overlaid predictions. We overlay the predictions from our three diﬀerent approaches,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t1",
          "kind": "table",
          "locator": "Table 1: Current LLMs. We show ﬁve of the current largest dense transformer models, their size,",
          "page": 3,
          "status": "excluded",
          "reason": "Table 1列“Current LLMs. We show ﬁve of the current largest dense transforme”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 3,
              "locator": "Table 1: Current LLMs. We show ﬁve of the current largest dense transformer models, their size,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-f2",
          "kind": "figure",
          "locator": "Figure 2: Training curve envelope. On the left we show all of our diﬀerent runs. We launched a",
          "page": 5,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-envelope-tail"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 5,
              "locator": "Figure 2: Training curve envelope. On the left we show all of our diﬀerent runs. We launched a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-f3",
          "kind": "figure",
          "locator": "Figure 3: IsoFLOP curves. For various model sizes, we choose the number of training tokens such",
          "page": 6,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-isoflop-fit"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 6,
              "locator": "Figure 3: IsoFLOP curves. For various model sizes, we choose the number of training tokens such"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-f4",
          "kind": "figure",
          "locator": "Figure 4: Parametric ﬁt. We ﬁt a parametric modelling of the loss ˆ𝐿(𝑁, 𝐷) and display contour (left)",
          "page": 7,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-huber-fit"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 7,
              "locator": "Figure 4: Parametric ﬁt. We ﬁt a parametric modelling of the loss ˆ𝐿(𝑁, 𝐷) and display contour (left)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t2",
          "kind": "table",
          "locator": "Table 2: Estimated parameter and data scaling with increased training compute. The listed",
          "page": 8,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "chinchilla / 两个自由度的经验指数"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 8,
              "locator": "Table 2: Estimated parameter and data scaling with increased training compute. The listed"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t3",
          "kind": "table",
          "locator": "Table 3: Estimated optimal training FLOPs and training tokens for various model sizes. For",
          "page": 8,
          "status": "excluded",
          "reason": "Table 3列“Estimated optimal training FLOPs and training tokens for various ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 8,
              "locator": "Table 3: Estimated optimal training FLOPs and training tokens for various model sizes. For"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t4",
          "kind": "table",
          "locator": "Table 4: Chinchilla architecture details. We list the number of layers, the key/value size, the",
          "page": 9,
          "status": "excluded",
          "reason": "Table 4列“Chinchilla architecture details. We list the number of layers, th”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 9,
              "locator": "Table 4: Chinchilla architecture details. We list the number of layers, the key/value size, the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-f5",
          "kind": "figure",
          "locator": "Figure 5: Pile Evaluation. For the diﬀerent evaluation sets in The Pile (Gao et al., 2020), we show",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 5呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 10,
              "locator": "Figure 5: Pile Evaluation. For the diﬀerent evaluation sets in The Pile (Gao et al., 2020), we show"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t5",
          "kind": "table",
          "locator": "Table 5: All evaluation tasks. We evaluate Chinchilla on a collection of language modelling along",
          "page": 10,
          "status": "excluded",
          "reason": "Table 5列“All evaluation tasks. We evaluate Chinchilla on a collection of l”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 10,
              "locator": "Table 5: All evaluation tasks. We evaluate Chinchilla on a collection of language modelling along"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t6",
          "kind": "table",
          "locator": "Table 6: Massive Multitask Language Understanding (MMLU). We report the average 5-shot",
          "page": 11,
          "status": "excluded",
          "reason": "Table 6列“Massive Multitask Language Understanding (MMLU). We report the av”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 11,
              "locator": "Table 6: Massive Multitask Language Understanding (MMLU). We report the average 5-shot"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-f6",
          "kind": "figure",
          "locator": "Figure 6: MMLU results compared to Gopher We ﬁnd that Chinchilla outperforms Gopher by 7.6%",
          "page": 12,
          "status": "excluded",
          "reason": "Figure 6呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 12,
              "locator": "Figure 6: MMLU results compared to Gopher We ﬁnd that Chinchilla outperforms Gopher by 7.6%"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t7",
          "kind": "table",
          "locator": "Table 7: Reading comprehension. On RACE-h and RACE-m (Lai et al., 2017), Chinchilla considerably",
          "page": 12,
          "status": "excluded",
          "reason": "Table 7列“Reading comprehension. On RACE-h and RACE-m (Lai et al., 2017), C”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 12,
              "locator": "Table 7: Reading comprehension. On RACE-h and RACE-m (Lai et al., 2017), Chinchilla considerably"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-f7",
          "kind": "figure",
          "locator": "Figure 7: BIG-bench results compared to Gopher Chinchilla out performs Gopher on all but four",
          "page": 13,
          "status": "excluded",
          "reason": "Figure 7呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 13,
              "locator": "Figure 7: BIG-bench results compared to Gopher Chinchilla out performs Gopher on all but four"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t8",
          "kind": "table",
          "locator": "Table 8: Zero-shot comparison on Common Sense benchmarks. We show a comparison between",
          "page": 13,
          "status": "excluded",
          "reason": "Table 8列“Zero-shot comparison on Common Sense benchmarks. We show a compar”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 13,
              "locator": "Table 8: Zero-shot comparison on Common Sense benchmarks. We show a comparison between"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t9",
          "kind": "table",
          "locator": "Table 9: Closed-book question answering. For Natural Questions (Kwiatkowski et al., 2019) and",
          "page": 14,
          "status": "excluded",
          "reason": "Table 9列“Closed-book question answering. For Natural Questions (Kwiatkowsk”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 14,
              "locator": "Table 9: Closed-book question answering. For Natural Questions (Kwiatkowski et al., 2019) and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-t10",
          "kind": "table",
          "locator": "Table 10: Winogender results. Left: Chinchilla consistently resolves pronouns better than Gopher.",
          "page": 15,
          "status": "excluded",
          "reason": "Table 10列“Winogender results. Left: Chinchilla consistently resolves pronou”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 15,
              "locator": "Table 10: Winogender results. Left: Chinchilla consistently resolves pronouns better than Gopher."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA1",
          "kind": "table",
          "locator": "Table A1: MassiveText data makeup. For each subset of MassiveText, we list its total disk size, the",
          "page": 22,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-mixture"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 22,
              "locator": "Table A1: MassiveText data makeup. For each subset of MassiveText, we list its total disk size, the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-fA1",
          "kind": "figure",
          "locator": "Figure A1: Grid over cosine cycle length. We show 6 curves with the cosine cycle length set to 1,",
          "page": 23,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-cosine-overrun"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 23,
              "locator": "Figure A1: Grid over cosine cycle length. We show 6 curves with the cosine cycle length set to 1,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-fA2",
          "kind": "figure",
          "locator": "Figure A2: C4 and GitHub IsoFLOP curves. Using the C4 dataset (Raﬀel et al., 2020b) and a GitHub",
          "page": 23,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-cross-corpus"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 23,
              "locator": "Figure A2: C4 and GitHub IsoFLOP curves. Using the C4 dataset (Raﬀel et al., 2020b) and a GitHub"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA2",
          "kind": "table",
          "locator": "Table A2: Estimated parameter and data scaling with increased training compute on two al-",
          "page": 24,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-cross-corpus"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 24,
              "locator": "Table A2: Estimated parameter and data scaling with increased training compute on two al-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-fA3",
          "kind": "figure",
          "locator": "Figure A3: Optimal number of tokens and parameters for a training FLOP budget. For a ﬁxed",
          "page": 26,
          "status": "excluded",
          "reason": "Figure A3呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 26,
              "locator": "Figure A3: Optimal number of tokens and parameters for a training FLOP budget. For a ﬁxed"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA3",
          "kind": "table",
          "locator": "Table A3: Estimated optimal training FLOPs and training tokens for various model sizes. Analo-",
          "page": 26,
          "status": "excluded",
          "reason": "Table A3列“Estimated optimal training FLOPs and training tokens for various ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 26,
              "locator": "Table A3: Estimated optimal training FLOPs and training tokens for various model sizes. Analo-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-fA4",
          "kind": "figure",
          "locator": "Figure A4: Comparison to Kaplan et al. (2020) at 1021 FLOPs. We train 2.80 and 4.74 billion",
          "page": 27,
          "status": "excluded",
          "reason": "Figure A4呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 27,
              "locator": "Figure A4: Comparison to Kaplan et al. (2020) at 1021 FLOPs. We train 2.80 and 4.74 billion"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-fA5",
          "kind": "figure",
          "locator": "Figure A5: Training curve envelopes. We ﬁt to the ﬁrst third (orange), the middle third (green),",
          "page": 28,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-frontier-curvature"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 28,
              "locator": "Figure A5: Training curve envelopes. We ﬁt to the ﬁrst third (orange), the middle third (green),"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA4",
          "kind": "table",
          "locator": "Table A4: FLOP comparison. For a variety of diﬀerent model sizes, we show the ratio of the FLOPs",
          "page": 28,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-flops-convention"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 28,
              "locator": "Table A4: FLOP comparison. For a variety of diﬀerent model sizes, we show the ratio of the FLOPs"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-fA6",
          "kind": "figure",
          "locator": "Figure A6: Comparison of other diﬀerences. Using an 680 million parameter model, we show a",
          "page": 29,
          "status": "already-covered",
          "reason": "旧覆盖仅为Adam/AdamW对照的优化器条件与后期表现边界；图A6中680M模型高精度主副本的独立曲线和全部数值没有逐项抽取。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-adamw-late"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 29,
              "locator": "Figure A6: Comparison of other diﬀerences. Using an 680 million parameter model, we show a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-fA7",
          "kind": "figure",
          "locator": "Figure A7: Adam vs AdamW. For a 417M (blue) and 1.4B model (green), we ﬁnd that training with",
          "page": 29,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-adamw-late"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 29,
              "locator": "Figure A7: Adam vs AdamW. For a 417M (blue) and 1.4B model (green), we ﬁnd that training with"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA5",
          "kind": "table",
          "locator": "Table A5: Bits-per-Byte on The Pile. We show the bpb on The Pile for Chinchilla compared to Gopher",
          "page": 30,
          "status": "excluded",
          "reason": "Table A5列“Bits-per-Byte on The Pile. We show the bpb on The Pile for Chinch”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 30,
              "locator": "Table A5: Bits-per-Byte on The Pile. We show the bpb on The Pile for Chinchilla compared to Gopher"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA6",
          "kind": "table",
          "locator": "Table A6: Chinchilla MMLU results. For each subset of MMLU (Hendrycks et al., 2020), we show",
          "page": 31,
          "status": "excluded",
          "reason": "Table A6列“Chinchilla MMLU results. For each subset of MMLU (Hendrycks et al”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 31,
              "locator": "Table A6: Chinchilla MMLU results. For each subset of MMLU (Hendrycks et al., 2020), we show"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA8",
          "kind": "table",
          "locator": "Table A8: Chinchilla model card. We follow the framework presented in Mitchell et al. (2019).",
          "page": 34,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-chinchilla-tokenizer"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 34,
              "locator": "Table A8: Chinchilla model card. We follow the framework presented in Mitchell et al. (2019)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA7",
          "kind": "table",
          "locator": "Table A7: Chinchilla BIG-bench results. For each subset of BIG-bench (BIG-bench collaboration,",
          "page": 35,
          "status": "excluded",
          "reason": "Table A7列“Chinchilla BIG-bench results. For each subset of BIG-bench (BIG-b”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 35,
              "locator": "Table A7: Chinchilla BIG-bench results. For each subset of BIG-bench (BIG-bench collaboration,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-tA9",
          "kind": "table",
          "locator": "Table A9: All models. We list the hyperparameters and size of all models trained as part of this work.",
          "page": 36,
          "status": "excluded",
          "reason": "Table A9列“All models. We list the hyperparameters and size of all models tr”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 36,
              "locator": "Table A9: All models. We list the hyperparameters and size of all models trained as part of this work."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-prior-1",
          "kind": "section",
          "locator": "§3.2 Figure 3",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "chinchilla / IsoFLOP 对照"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 6,
              "locator": "§3.2 Figure 3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-prior-2",
          "kind": "section",
          "locator": "§3.2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "chinchilla / 两个自由度的经验指数"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 6,
              "locator": "§3.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-chinchilla-prior-3",
          "kind": "section",
          "locator": "§3.3 Equations 2–3",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "chinchilla / 稳健的参数化拟合"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 6,
              "locator": "§3.3 Equations 2–3"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-chinchilla-b-c",
          "kind": "appendix-section",
          "locator": "附录B–C：余弦周期与跨语料缩放",
          "page": 22,
          "status": "already-covered",
          "reason": "这两节已有精确工程审计ID，保留旧覆盖而非重新计新。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-cosine-overrun",
            "audit-next-chinchilla-cosine-floor",
            "audit-next-chinchilla-cross-corpus"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 22,
              "locator": "附录B–C：余弦周期与跨语料缩放"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-chinchilla-d-e",
          "kind": "appendix-section",
          "locator": "附录D–E：拟合与前沿曲率",
          "page": 24,
          "status": "already-covered",
          "reason": "IsoFLOP、Huber拟合和曲率已有旧记录；不从附图重读像素构造新指数。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-isoflop-fit",
            "audit-next-chinchilla-huber-fit",
            "audit-next-chinchilla-frontier-curvature"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 24,
              "locator": "附录D–E：拟合与前沿曲率"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-chinchilla-f-g",
          "kind": "appendix-section",
          "locator": "附录F–G：FLOPs及优化器差异",
          "page": 28,
          "status": "already-covered",
          "reason": "FLOPs操作边界与AdamW后期收益已提取；新NFKC/FP32主副本只补未覆盖的条件。",
          "detailIds": [],
          "priorCoverage": [
            "audit-next-chinchilla-flops-convention",
            "audit-next-chinchilla-adamw-late"
          ],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 28,
              "locator": "附录F–G：FLOPs及优化器差异"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-chinchilla-h-j",
          "kind": "appendix-section",
          "locator": "附录H–J：评测细分、模型卡及全部小模型规格",
          "page": 30,
          "status": "excluded",
          "reason": "细分评测保留反例，模型卡含无多次完整Chinchilla训练的限制；本轮不复制跨模型榜单或逐个小模型配置。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "chinchilla",
              "page": 30,
              "locator": "附录H–J：评测细分、模型卡及全部小模型规格"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "原文未给独立NFKC开关的匹配训练对照，不能量化规范化与缩放比例各自贡献。"
      ],
      "coverageNote": "本轮按Training Compute-Optimal Large Language Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.1 Model and training details；附录G。units逐项标明新增、既有主题和具体排除理由。来源PDF共36页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "adamw",
      "chapterIds": [
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-adamw-normalized-decay",
          "topic": "衰减强度还取决于批量和运行长度",
          "content": "附录B.1提出λ=λnorm·sqrt(b/(B·T))，b为batch、B为训练样本总数、T为epoch数；AdamWR中T是当前restart周期。作者明确这只是少量实验启发的一种归一化选择，并非唯一理论方案。附录B.2的warm restart只提高学习率乘子，沿用原参数，并非重新初始化模型。",
          "whyItMatters": "每步衰减经过多少次更新才决定累计收缩；换batch或训练长度后应检查实际乘积，不能把同名weight_decay标量当等正则强度。",
          "scope": "ICLR2019 AdamW/AdamWR归一化提案；不等同现代库默认AdamW语义",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 12,
              "locator": "附录B.1 Normalized Weight Decay；B.2 p13"
            },
            {
              "sourceId": "adamw",
              "page": 13,
              "locator": "附录B.2 Warm restarts"
            }
          ],
          "newContribution": "旧条目说明解耦及调度，本次新增跨batch/总epoch的归一化公式与restart状态语义。",
          "priorCoverage": [
            "adamw / 衰减直接作用参数",
            "adamw / 调度仍有作用",
            "adamw / 长跑与短跑可能分叉"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用累计收缩量检查跨预算衰减",
          "whenToUse": "改变batch、训练长度或重启周期",
          "howToApply": "记录每步实际衰减因子，并检查框架是否把学习率乘入衰减；先用无梯度参数追踪收缩。",
          "howToCheck": "对比换batch前后的累计乘积，再决定是否按预算重调；不要直接假定λnorm是现代库参数。",
          "limit": "原归一化来自少量图像实验，不能当成LLM最优公式。",
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 12,
              "locator": "附录B.1 Normalized Weight Decay；B.2 p13"
            },
            {
              "sourceId": "adamw",
              "page": 13,
              "locator": "附录B.2 Warm restarts"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-adamw-f1",
          "kind": "figure",
          "locator": "Figure 1: Adam performs better with decoupled weight decay (bottom row, AdamW) than with L2",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 1为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 5,
              "locator": "Figure 1: Adam performs better with decoupled weight decay (bottom row, AdamW) than with L2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-f2",
          "kind": "figure",
          "locator": "Figure 2: The Top-1 test error of a 26 2x64d ResNet on CIFAR-10 measured after 100 epochs. The",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 2为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 6,
              "locator": "Figure 2: The Top-1 test error of a 26 2x64d ResNet on CIFAR-10 measured after 100 epochs. The"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-f3",
          "kind": "figure",
          "locator": "Figure 3: Learning curves (top row) and generalization results (bottom row) obtained by a 26",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 3为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 7,
              "locator": "Figure 3: Learning curves (top row) and generalization results (bottom row) obtained by a 26"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-f4",
          "kind": "figure",
          "locator": "Figure 4: Top-1 test error on CIFAR-10 (left) and Top-5 test error on ImageNet32x32 (right).",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 4为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 8,
              "locator": "Figure 4: Top-1 test error on CIFAR-10 (left) and Top-5 test error on ImageNet32x32 (right)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-sf1",
          "kind": "figure",
          "locator": "SuppFigure 1: An example schedule of the learning rate multiplier as a function of epoch index.",
          "page": 14,
          "status": "excluded",
          "reason": "SuppFigure 1为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 14,
              "locator": "SuppFigure 1: An example schedule of the learning rate multiplier as a function of epoch index."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-sf2",
          "kind": "figure",
          "locator": "SuppFigure 2: shows the results of standard Adam for a 4 by 4 logarithmic grid of hyperparame-",
          "page": 14,
          "status": "excluded",
          "reason": "SuppFigure 2为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 14,
              "locator": "SuppFigure 2: shows the results of standard Adam for a 4 by 4 logarithmic grid of hyperparame-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-sf3",
          "kind": "figure",
          "locator": "SuppFigure 3: , top row, middle). These results are not very surprising given Figure 1 in the main",
          "page": 14,
          "status": "excluded",
          "reason": "SuppFigure 3为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 14,
              "locator": "SuppFigure 3: , top row, middle). These results are not very surprising given Figure 1 in the main"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-sf4",
          "kind": "figure",
          "locator": "SuppFigure 4: is the equivalent of Figure 3 in the main paper, but for ImageNet32x32 instead of for",
          "page": 14,
          "status": "excluded",
          "reason": "SuppFigure 4为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 14,
              "locator": "SuppFigure 4: is the equivalent of Figure 3 in the main paper, but for ImageNet32x32 instead of for"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-sf5",
          "kind": "figure",
          "locator": "SuppFigure 5: and SuppFigure 6 are the equivalents of Figure 4 in the main paper but supplemented",
          "page": 14,
          "status": "excluded",
          "reason": "SuppFigure 5为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 14,
              "locator": "SuppFigure 5: and SuppFigure 6 are the equivalents of Figure 4 in the main paper but supplemented"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-sf6",
          "kind": "figure",
          "locator": "SuppFigure 6: Test error curves (top row) and training loss curves (bottom row) for Ima-",
          "page": 19,
          "status": "excluded",
          "reason": "SuppFigure 6为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 19,
              "locator": "SuppFigure 6: Test error curves (top row) and training loss curves (bottom row) for Ima-"
            }
          ]
        },
        {
          "id": "remaining-foundations-adamw-normalized-decay-section",
          "kind": "appendix-section",
          "locator": "附录B.1 Normalized Weight Decay；B.2 p13",
          "page": 12,
          "status": "added",
          "reason": "旧条目说明解耦及调度，本次新增跨batch/总epoch的归一化公式与restart状态语义。",
          "detailIds": [
            "remaining-foundations-adamw-normalized-decay"
          ],
          "priorCoverage": [
            "adamw / 衰减直接作用参数",
            "adamw / 调度仍有作用",
            "adamw / 长跑与短跑可能分叉"
          ],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 12,
              "locator": "附录B.1 Normalized Weight Decay；B.2 p13"
            },
            {
              "sourceId": "adamw",
              "page": 13,
              "locator": "附录B.2 Warm restarts"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-prior-1",
          "kind": "section",
          "locator": "§2 Equation 1",
          "page": 2,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "adamw / 衰减直接作用参数"
          ],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 2,
              "locator": "§2 Equation 1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-prior-2",
          "kind": "section",
          "locator": "Figure 1",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "adamw / 调度仍有作用"
          ],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 5,
              "locator": "Figure 1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-adamw-prior-3",
          "kind": "section",
          "locator": "§4 Figure 3",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "adamw / 长跑与短跑可能分叉"
          ],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 7,
              "locator": "§4 Figure 3"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-adamw-d-plots",
          "kind": "appendix-section",
          "locator": "附录D：额外图像分类曲线",
          "page": 14,
          "status": "excluded",
          "reason": "补充不同预算下优化器与重启结果；没有原始逐点数据，本轮不读像素估计最终误差或推出LLM最优调度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "adamw",
              "page": 14,
              "locator": "附录D：额外图像分类曲线"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Decoupled Weight Decay Regularization的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录B.1 Normalized Weight Decay；B.2 p13。units逐项标明新增、既有主题和具体排除理由。来源PDF共19页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "data-constrained",
      "chapterIds": [
        "scaling",
        "data"
      ],
      "details": [
        {
          "id": "remaining-foundations-data-constrained-dedup-repeat",
          "topic": "重复最优轮数不由原始重复文本单独决定",
          "content": "附录E以146M模型训练100M独特token，比较普通C4和进一步去重C4，都在59轮附近取得最优验证损失；所有模型在同一普通C4验证集评分，去重版损失反而更高。附录D还记录小模型约200轮先变差后再次变好，部分这类点被移出单调拟合。",
          "whyItMatters": "重复数据缩放律的饱和模型不会描述所有epoch-wise double descent；去重改变分布后不能仅看同源验证损失判定清洗价值。",
          "scope": "100M数据约束的小模型实验；59轮不是大模型建议轮数",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 26,
              "locator": "附录D 图9；附录E 图10"
            }
          ],
          "newContribution": "旧条目给重复有效量公式，新增去重后仍有相同最优轮数与单调拟合排除条件。",
          "priorCoverage": [
            "data-constrained / 重复数据有效量",
            "data-constrained / 零重复边界",
            "data-constrained / 跨分布用下游评估"
          ]
        },
        {
          "id": "remaining-foundations-data-constrained-filter-conditional",
          "topic": "低困惑度过滤的收益依赖模型和原池噪声",
          "content": "表13固定55B曝光的2.8B C4模型，归一化19任务均分20.9±0.4（全池）、21.0（最低PPL25%）、21.3（最低50%）；4.2B固定84B曝光为22.2±1.4、25.3、24.7。删掉数据后通过重复补足曝光，因而比较含“质量提高与唯一数据减少”的共同效应。",
          "whyItMatters": "筛选阈值不能脱离模型规模和重复预算定论；更小更干净的池不自动更好。",
          "scope": "C4固定总曝光；表13只对未过滤基线给5模型均值/标准误",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 39,
              "locator": "附录O 表13 Perplexity filtering"
            }
          ],
          "newContribution": "新增模型规模条件、重复补预算及不对称误差条。",
          "priorCoverage": [
            "data-constrained / 重复数据有效量",
            "data-constrained / 零重复边界",
            "data-constrained / 跨分布用下游评估"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "质量阈值按唯一数据和曝光量共同选择",
          "whenToUse": "唯一数据短缺且考虑PPL筛选",
          "howToApply": "固定训练曝光，列筛后token与所需轮次，再分模型规模比较下游均分和各任务。",
          "howToCheck": "确认小模型接近噪声水平的改善没有被放大成普遍收益。",
          "limit": "表13仅未过滤基线有5模型标准误，筛选结果仍需本地重复。",
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 39,
              "locator": "附录O 表13 Perplexity filtering"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-data-constrained-f1",
          "kind": "figure",
          "locator": "Figure 1: Return and Allocation when repeating data. (Left): Loss of LLMs (4.2B parameters)",
          "page": 1,
          "status": "excluded",
          "reason": "Figure 1呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 1,
              "locator": "Figure 1: Return and Allocation when repeating data. (Left): Loss of LLMs (4.2B parameters)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f2",
          "kind": "figure",
          "locator": "Figure 2: Dataset setup. We ensure that",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 2呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 5,
              "locator": "Figure 2: Dataset setup. We ensure that"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f3",
          "kind": "figure",
          "locator": "Figure 3: IsoLoss contours for 100 million unique tokens. (Left): 93 models trained with varying",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 3呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 5,
              "locator": "Figure 3: IsoLoss contours for 100 million unique tokens. (Left): 93 models trained with varying"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f4",
          "kind": "figure",
          "locator": "Figure 4: Validation Loss for Different Data Constraints (IsoFLOP). Each curve represents the",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 4呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 6,
              "locator": "Figure 4: Validation Loss for Different Data Constraints (IsoFLOP). Each curve represents the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f5",
          "kind": "figure",
          "locator": "Figure 5: Empirical and Extrapolated loss with constrained data. (Left): Loss as a function of",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 5呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 7,
              "locator": "Figure 5: Empirical and Extrapolated loss with constrained data. (Left): Loss as a function of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f6",
          "kind": "figure",
          "locator": "Figure 6: Strategies for data-constrained settings and their downstream performance. (Left):",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 6呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 8,
              "locator": "Figure 6: Strategies for data-constrained settings and their downstream performance. (Left):"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t1",
          "kind": "table",
          "locator": "Table 1: Comparison of different versions of our parametric fit. All versions are fitted on the same",
          "page": 23,
          "status": "excluded",
          "reason": "Table 1列“Comparison of different versions of our parametric fit. All versi”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 23,
              "locator": "Table 1: Comparison of different versions of our parametric fit. All versions are fitted on the same"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f7",
          "kind": "figure",
          "locator": "Figure 7: A cartoon of how the compute-optimal tradeoff deviates from Chinchilla as we increase the",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 7呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 24,
              "locator": "Figure 7: A cartoon of how the compute-optimal tradeoff deviates from Chinchilla as we increase the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f8",
          "kind": "figure",
          "locator": "Figure 8: contains additional empirical isoLoss contours for 400 million and 1.5 billion unique tokens.",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 8呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 25,
              "locator": "Figure 8: contains additional empirical isoLoss contours for 400 million and 1.5 billion unique tokens."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f10",
          "kind": "figure",
          "locator": "Figure 10: Optimal loss on deduplicated data. 146 million parameter models trained on 100 million",
          "page": 26,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-data-constrained-dedup-repeat"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 26,
              "locator": "Figure 10: Optimal loss on deduplicated data. 146 million parameter models trained on 100 million"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f9",
          "kind": "figure",
          "locator": "Figure 9: Double descent. Each dot is a model trained on 100 million unique tokens. Loss initially",
          "page": 26,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-data-constrained-dedup-repeat"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 26,
              "locator": "Figure 9: Double descent. Each dot is a model trained on 100 million unique tokens. Loss initially"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f11",
          "kind": "figure",
          "locator": "Figure 11: Empirical and predicted losses of LLMs trained on 100 million tokens for a single",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 11呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 28,
              "locator": "Figure 11: Empirical and predicted losses of LLMs trained on 100 million tokens for a single"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f12",
          "kind": "figure",
          "locator": "Figure 12: IsoLoss contours for 100 million unique tokens with contours predicted by parametric",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 12呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 28,
              "locator": "Figure 12: IsoLoss contours for 100 million unique tokens with contours predicted by parametric"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f13",
          "kind": "figure",
          "locator": "Figure 13: Optimal compute allocation for Galactica. Efficient frontier assuming repeated data is",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 13呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 29,
              "locator": "Figure 13: Optimal compute allocation for Galactica. Efficient frontier assuming repeated data is"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f14",
          "kind": "figure",
          "locator": "Figure 14: Training loss smoothed with exponential moving average smoothing and a weight of",
          "page": 30,
          "status": "excluded",
          "reason": "Figure 14呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 30,
              "locator": "Figure 14: Training loss smoothed with exponential moving average smoothing and a weight of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f15",
          "kind": "figure",
          "locator": "Figure 15: Validation loss during training for models trained on OSCAR. Models trained on",
          "page": 30,
          "status": "excluded",
          "reason": "Figure 15呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 30,
              "locator": "Figure 15: Validation loss during training for models trained on OSCAR. Models trained on"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f16",
          "kind": "figure",
          "locator": "Figure 16: Training loss for models trained on OSCAR smoothed with exponential moving",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 16呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 31,
              "locator": "Figure 16: Training loss for models trained on OSCAR smoothed with exponential moving"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f17",
          "kind": "figure",
          "locator": "Figure 17: Validation loss during training visualized by epochs. Loss progresses smoothly",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 17呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 31,
              "locator": "Figure 17: Validation loss during training visualized by epochs. Loss progresses smoothly"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t2",
          "kind": "table",
          "locator": "Table 2: Setup for computing validation loss during training. At every Evaluation Interval, loss is",
          "page": 32,
          "status": "excluded",
          "reason": "Table 2列“Setup for computing validation loss during training. At every Eva”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 32,
              "locator": "Table 2: Setup for computing validation loss during training. At every Evaluation Interval, loss is"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t3",
          "kind": "table",
          "locator": "Table 3: Downstream evaluation datasets. We evaluate on 19 datasets: The first 14 are evaluated",
          "page": 33,
          "status": "excluded",
          "reason": "Table 3列“Downstream evaluation datasets. We evaluate on 19 datasets: The f”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 33,
              "locator": "Table 3: Downstream evaluation datasets. We evaluate on 19 datasets: The first 14 are evaluated"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t4",
          "kind": "table",
          "locator": "Table 4: Results for 2.8B parameter models trained on repeated data on C4 for 55B total tokens.",
          "page": 33,
          "status": "excluded",
          "reason": "Table 4列“Results for 2.8B parameter models trained on repeated data on C4 ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 33,
              "locator": "Table 4: Results for 2.8B parameter models trained on repeated data on C4 for 55B total tokens."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t5",
          "kind": "table",
          "locator": "Table 5: Results for 2.8B parameter models trained on repeated data on OSCAR for 55B total",
          "page": 34,
          "status": "excluded",
          "reason": "Table 5列“Results for 2.8B parameter models trained on repeated data on OSC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 34,
              "locator": "Table 5: Results for 2.8B parameter models trained on repeated data on OSCAR for 55B total"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t6",
          "kind": "table",
          "locator": "Table 6: Results for 4.2B parameter models trained on repeated data on C4 for 84B total tokens.",
          "page": 34,
          "status": "excluded",
          "reason": "Table 6列“Results for 4.2B parameter models trained on repeated data on C4 ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 34,
              "locator": "Table 6: Results for 4.2B parameter models trained on repeated data on C4 for 84B total tokens."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t7",
          "kind": "table",
          "locator": "Table 7: Results for 4.2B parameter models trained on repeated data on OSCAR for 84B total",
          "page": 35,
          "status": "excluded",
          "reason": "Table 7列“Results for 4.2B parameter models trained on repeated data on OSC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 35,
              "locator": "Table 7: Results for 4.2B parameter models trained on repeated data on OSCAR for 84B total"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t8",
          "kind": "table",
          "locator": "Table 8: Results for 8.7B parameter models trained on repeated data on C4 for 178B total",
          "page": 35,
          "status": "excluded",
          "reason": "Table 8列“Results for 8.7B parameter models trained on repeated data on C4 ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 35,
              "locator": "Table 8: Results for 8.7B parameter models trained on repeated data on C4 for 178B total"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t10",
          "kind": "table",
          "locator": "Table 10: Results for code-augmentation for 4.2B parameter models. Models trained on a mix of",
          "page": 36,
          "status": "excluded",
          "reason": "Table 10列“Results for code-augmentation for 4.2B parameter models. Models t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 36,
              "locator": "Table 10: Results for code-augmentation for 4.2B parameter models. Models trained on a mix of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t9",
          "kind": "table",
          "locator": "Table 9: Results for 8.7B parameter models trained on repeated data on OSCAR for 178B total",
          "page": 36,
          "status": "excluded",
          "reason": "Table 9列“Results for 8.7B parameter models trained on repeated data on OSC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 36,
              "locator": "Table 9: Results for 8.7B parameter models trained on repeated data on OSCAR for 178B total"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t11",
          "kind": "table",
          "locator": "Table 11: Results for code-augmentation for 2.8B parameter models. Models trained on a mix of",
          "page": 37,
          "status": "excluded",
          "reason": "Table 11列“Results for code-augmentation for 2.8B parameter models. Models t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 37,
              "locator": "Table 11: Results for code-augmentation for 2.8B parameter models. Models trained on a mix of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f18",
          "kind": "figure",
          "locator": "Figure 18: Perplexity histograms for respective datasets. For demonstration purposes, we use 100,000",
          "page": 38,
          "status": "excluded",
          "reason": "Figure 18呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 38,
              "locator": "Figure 18: Perplexity histograms for respective datasets. For demonstration purposes, we use 100,000"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t12",
          "kind": "table",
          "locator": "Table 12: Sizes of filtered datasets.",
          "page": 38,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-data-constrained-filter-conditional"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 38,
              "locator": "Table 12: Sizes of filtered datasets."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t13",
          "kind": "table",
          "locator": "Table 13: Results for perplexity-filtering. The training data is perplexity filtered according to the",
          "page": 39,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-data-constrained-filter-conditional"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 39,
              "locator": "Table 13: Results for perplexity-filtering. The training data is perplexity filtered according to the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t14",
          "kind": "table",
          "locator": "Table 14: Results for filtering with deduplication and the ROOTS filters. The resulting dataset",
          "page": 39,
          "status": "excluded",
          "reason": "Table 14列“Results for filtering with deduplication and the ROOTS filters. T”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 39,
              "locator": "Table 14: Results for filtering with deduplication and the ROOTS filters. The resulting dataset"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f19",
          "kind": "figure",
          "locator": "Figure 19: Validation loss of models trained on a mix of natural language (C4) and Python data.",
          "page": 40,
          "status": "excluded",
          "reason": "Figure 19呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 40,
              "locator": "Figure 19: Validation loss of models trained on a mix of natural language (C4) and Python data."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f20",
          "kind": "figure",
          "locator": "Figure 20: Validation and training loss of models trained with different data strategies. Training",
          "page": 40,
          "status": "excluded",
          "reason": "Figure 20呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 40,
              "locator": "Figure 20: Validation and training loss of models trained with different data strategies. Training"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-t15",
          "kind": "table",
          "locator": "Table 15: Model architectures. We list the architectures of all models trained as part of this work.",
          "page": 43,
          "status": "excluded",
          "reason": "Table 15列“Model architectures. We list the architectures of all models trai”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 43,
              "locator": "Table 15: Model architectures. We list the architectures of all models trained as part of this work."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f21",
          "kind": "figure",
          "locator": "Figure 21: Formatted dataset example from ANLI R1 evaluated using accuracy as described in",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 21给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 44,
              "locator": "Figure 21: Formatted dataset example from ANLI R1 evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f22",
          "kind": "figure",
          "locator": "Figure 22: Formatted dataset example from ANLI R2 evaluated using accuracy as described in",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 22给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 44,
              "locator": "Figure 22: Formatted dataset example from ANLI R2 evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f23",
          "kind": "figure",
          "locator": "Figure 23: Formatted dataset example from ANLI R3 evaluated using accuracy as described in",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 23给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 44,
              "locator": "Figure 23: Formatted dataset example from ANLI R3 evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f24",
          "kind": "figure",
          "locator": "Figure 24: Formatted dataset example from ARC-Challenge evaluated using accuracy as described in",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 24给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 45,
              "locator": "Figure 24: Formatted dataset example from ARC-Challenge evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f25",
          "kind": "figure",
          "locator": "Figure 25: Formatted dataset example from ARC-Easy evaluated using accuracy as described in",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 25给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 45,
              "locator": "Figure 25: Formatted dataset example from ARC-Easy evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f26",
          "kind": "figure",
          "locator": "Figure 26: Formatted dataset example from BoolQ evaluated using accuracy as described in Ap-",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 26给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 45,
              "locator": "Figure 26: Formatted dataset example from BoolQ evaluated using accuracy as described in Ap-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f27",
          "kind": "figure",
          "locator": "Figure 27: Formatted dataset example from CB evaluated using accuracy as described in Appendix K.",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 27给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 45,
              "locator": "Figure 27: Formatted dataset example from CB evaluated using accuracy as described in Appendix K."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f28",
          "kind": "figure",
          "locator": "Figure 28: Formatted dataset example from COPA evaluated using accuracy as described in Ap-",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 28给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 45,
              "locator": "Figure 28: Formatted dataset example from COPA evaluated using accuracy as described in Ap-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f29",
          "kind": "figure",
          "locator": "Figure 29: Formatted dataset example from HellaSwag evaluated using accuracy as described in",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 29给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 46,
              "locator": "Figure 29: Formatted dataset example from HellaSwag evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f30",
          "kind": "figure",
          "locator": "Figure 30: Formatted dataset example from PiQA evaluated using accuracy as described in Ap-",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 30给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 46,
              "locator": "Figure 30: Formatted dataset example from PiQA evaluated using accuracy as described in Ap-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f31",
          "kind": "figure",
          "locator": "Figure 31: Formatted dataset example from RTE evaluated using accuracy as described in Appendix K.",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 31给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 46,
              "locator": "Figure 31: Formatted dataset example from RTE evaluated using accuracy as described in Appendix K."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f32",
          "kind": "figure",
          "locator": "Figure 32: Formatted dataset example from SciQ evaluated using accuracy as described in Ap-",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 32给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 46,
              "locator": "Figure 32: Formatted dataset example from SciQ evaluated using accuracy as described in Ap-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f33",
          "kind": "figure",
          "locator": "Figure 33: Formatted dataset example from StoryCloze evaluated using accuracy as described in",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 33给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 47,
              "locator": "Figure 33: Formatted dataset example from StoryCloze evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f34",
          "kind": "figure",
          "locator": "Figure 34: Formatted dataset example from WinoGrande evaluated using accuracy as described in",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 34给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 47,
              "locator": "Figure 34: Formatted dataset example from WinoGrande evaluated using accuracy as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f35",
          "kind": "figure",
          "locator": "Figure 35: Formatted dataset example from E2E NLG evaluated using ROUGE as described in",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 35给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 47,
              "locator": "Figure 35: Formatted dataset example from E2E NLG evaluated using ROUGE as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f36",
          "kind": "figure",
          "locator": "Figure 36: Formatted dataset example from XSUM evaluated using ROUGE as described in Ap-",
          "page": 48,
          "status": "excluded",
          "reason": "Figure 36给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 48,
              "locator": "Figure 36: Formatted dataset example from XSUM evaluated using ROUGE as described in Ap-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f37",
          "kind": "figure",
          "locator": "Figure 37: Formatted dataset example from WebNLG evaluated using ROUGE as described in",
          "page": 48,
          "status": "excluded",
          "reason": "Figure 37给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 48,
              "locator": "Figure 37: Formatted dataset example from WebNLG evaluated using ROUGE as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f38",
          "kind": "figure",
          "locator": "Figure 38: Formatted dataset example from WikiLingua evaluated using ROUGE as described in",
          "page": 49,
          "status": "excluded",
          "reason": "Figure 38给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 49,
              "locator": "Figure 38: Formatted dataset example from WikiLingua evaluated using ROUGE as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-f39",
          "kind": "figure",
          "locator": "Figure 39: Formatted dataset example from bAbI evaluated using exact match as described in",
          "page": 49,
          "status": "excluded",
          "reason": "Figure 39给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 49,
              "locator": "Figure 39: Formatted dataset example from bAbI evaluated using exact match as described in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-prior-1",
          "kind": "section",
          "locator": "Equation 5",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "data-constrained / 重复数据有效量"
          ],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 4,
              "locator": "Equation 5"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-prior-2",
          "kind": "section",
          "locator": "§3.1",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "data-constrained / 零重复边界"
          ],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 4,
              "locator": "§3.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-data-constrained-prior-3",
          "kind": "section",
          "locator": "§7 Figure 6",
          "page": 8,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "data-constrained / 跨分布用下游评估"
          ],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 8,
              "locator": "§7 Figure 6"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-data-constrained-a-fit",
          "kind": "appendix-section",
          "locator": "附录A–B：重复数据缩放律推导与C4系数",
          "page": 21,
          "status": "already-covered",
          "reason": "有效重复数据量和零重复边界已在原知识条目解释；不逐式重抄推导或把拟合参数当普适常数。",
          "detailIds": [],
          "priorCoverage": [
            "data-constrained / 重复数据有效量",
            "data-constrained / 零重复边界"
          ],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 21,
              "locator": "附录A–B：重复数据缩放律推导与C4系数"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-data-constrained-g-galactica",
          "kind": "appendix-section",
          "locator": "附录G：Galactica配置案例",
          "page": 29,
          "status": "excluded",
          "reason": "按本研究拟合重分析另一模型预算，属条件性外推；不当作独立受控复现实验或实际重训结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 29,
              "locator": "附录G：Galactica配置案例"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-data-constrained-k-formats",
          "kind": "appendix-section",
          "locator": "附录K：评测任务及格式",
          "page": 32,
          "status": "excluded",
          "reason": "19任务的few-shot/归一化定义用来约束新过滤实验；不把归一化分数当各任务原始准确率。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "data-constrained",
              "page": 32,
              "locator": "附录K：评测任务及格式"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Scaling Data-Constrained Language Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录D 图9；附录E 图10；附录O 表13 Perplexity filtering。units逐项标明新增、既有主题和具体排除理由。来源PDF共50页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "pile",
      "chapterIds": [
        "data",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-pile-decontamination-policy",
          "topic": "发布大池与训练评测时去污染是两层责任",
          "content": "附录D.3明确Pile发布池没有针对某一组下游指标移除重叠，以避免预先锁定未来基准；建议使用者在训练并评测具体任务时自行移除。表3的等大小比较另声明对评测去重，不能把该实验保护外推到整个发布池。",
          "whyItMatters": "数据集名不是去污染保证；记录所用版本和评测集合才能复核泄漏。",
          "scope": "Pile发布政策与论文size-controlled实验各自范围",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "pile",
              "page": 28,
              "locator": "附录D.3 Downstream Validation Leakage"
            },
            {
              "sourceId": "pile",
              "page": 9,
              "locator": "表3 Size-controlled evaluation"
            }
          ],
          "newContribution": "旧条目覆盖BPB和等大小对照，新增公开语料本身没有下游去污染的责任边界。",
          "priorCoverage": [
            "pile / 跨词表度量",
            "pile / 等大小语料对照",
            "pile / 混合权重有重复上限"
          ]
        },
        {
          "id": "remaining-foundations-pile-filter-yield",
          "topic": "同类质量分类器的保留率可相差一个数量级",
          "content": "附录C.1表6的Pareto采样α从1到9，保留比从0.5894降到0.0602；Pile-CC选α=3，对应0.2390，是为达到目标池大小。这里α=3不能等同GPT-3的α=9，更不能当成分类器的固定分数阈值。",
          "whyItMatters": "复制方法名而未复制抽样转换与目标产量，会改变最终数据量和分布。",
          "scope": "Pile-CC构建分类器与抽样设置，不是下游α扫描对照",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "pile",
              "page": 23,
              "locator": "附录C.1 表6 Filtering Ratios"
            }
          ],
          "newContribution": "补入不同α的产量分母和实际选值目的。",
          "priorCoverage": [
            "pile / 跨词表度量",
            "pile / 等大小语料对照",
            "pile / 混合权重有重复上限"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "为每次训练建立自己的污染清单",
          "whenToUse": "使用Pile等开放大池",
          "howToApply": "在计划评测集确定后检查训练池/验证集重叠，保存规则、剔除数量和版本。",
          "howToCheck": "确认自己做了去污染，而非用数据集论文某个受控实验代替证明。",
          "limit": "未来未知评测无法一次穷尽。",
          "evidence": [
            {
              "sourceId": "pile",
              "page": 28,
              "locator": "附录D.3 Downstream Validation Leakage"
            },
            {
              "sourceId": "pile",
              "page": 9,
              "locator": "表3 Size-controlled evaluation"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-pile-f1",
          "kind": "figure",
          "locator": "Figure 1: Treemap of Pile components by effective size.",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1提供“Treemap of Pile components by effective size.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 2,
              "locator": "Figure 1: Treemap of Pile components by effective size."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t1",
          "kind": "table",
          "locator": "Table 1: Overview of datasets in the Pile before creating the held out sets. Raw Size is the size before any",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "pile / 混合权重有重复上限"
          ],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 3,
              "locator": "Table 1: Overview of datasets in the Pile before creating the held out sets. Raw Size is the size before any"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f2",
          "kind": "figure",
          "locator": "Figure 2: Scaling law for performance of GPT-2/3 mod-given negative log likelihood loss ℓ, we compute",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 2提供“Scaling law for performance of GPT-2/3 mod-given negative log lik”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 6,
              "locator": "Figure 2: Scaling law for performance of GPT-2/3 mod-given negative log likelihood loss ℓ, we compute"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f2-10",
          "kind": "figure",
          "locator": "Figure 2.10: The lineing splits. The validation and testing components",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 2.10提供“The lineing splits. The validation and testing components”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 6,
              "locator": "Figure 2.10: The lineing splits. The validation and testing components"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t2",
          "kind": "table",
          "locator": "Table 2: Test perplexity of the Pile using GPT-2 and GPT-3, converted to bits per UTF-8 encoded byte (BPB).",
          "page": 8,
          "status": "already-covered",
          "reason": "旧覆盖仅为将不同词表下的语言模型指标换算为每UTF-8字节BPB的口径；表2各模型、各数据源的全部数值和规模效应不在此旧覆盖内。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "pile / 跨词表度量"
          ],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 8,
              "locator": "Table 2: Test perplexity of the Pile using GPT-2 and GPT-3, converted to bits per UTF-8 encoded byte (BPB)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f3",
          "kind": "figure",
          "locator": "Figure 3: Change in BPB from GPT-2 trained on Pile to GPT-3 zero-shot, relative to OpenWebText2 BPB change.",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 3提供“Change in BPB from GPT-2 trained on Pile to GPT-3 zero-shot, rela”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 9,
              "locator": "Figure 3: Change in BPB from GPT-2 trained on Pile to GPT-3 zero-shot, relative to OpenWebText2 BPB change."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f5",
          "kind": "figure",
          "locator": "Figure 5: ).",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 5提供“).”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 9,
              "locator": "Figure 5: )."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t3",
          "kind": "table",
          "locator": "Table 3: Size-controlled evaluation results. Each dataset is deduplicated against all evaluation metrics and subsam-",
          "page": 9,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-pile-decontamination-policy"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 9,
              "locator": "Table 3: Size-controlled evaluation results. Each dataset is deduplicated against all evaluation metrics and subsam-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f4",
          "kind": "figure",
          "locator": "Figure 4: Magnitude of BPB improvement of Pile model over CC-100 model on each test set.",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 4提供“Magnitude of BPB improvement of Pile model over CC-100 model on e”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 10,
              "locator": "Figure 4: Magnitude of BPB improvement of Pile model over CC-100 model on each test set."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t4",
          "kind": "table",
          "locator": "Table 4: Breakdown of BPB on Pile heldout test set.   6  Investigating and Documenting the",
          "page": 10,
          "status": "excluded",
          "reason": "Table 4列“Breakdown of BPB on Pile heldout test set.   6  Investigating and”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 10,
              "locator": "Table 4: Breakdown of BPB on Pile heldout test set.   6  Investigating and Documenting the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f6",
          "kind": "figure",
          "locator": "Figure 6: Mean bytes per GPT-2-token for each dataset",
          "page": 11,
          "status": "excluded",
          "reason": "Figure 6提供“Mean bytes per GPT-2-token for each dataset”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 11,
              "locator": "Figure 6: Mean bytes per GPT-2-token for each dataset"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f7",
          "kind": "figure",
          "locator": "Figure 7: Log perplexity of 16-topic LDA trained on Pile-CC, on other Pile components. Dotted line indicates log",
          "page": 13,
          "status": "excluded",
          "reason": "Figure 7记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 13,
              "locator": "Figure 7: Log perplexity of 16-topic LDA trained on Pile-CC, on other Pile components. Dotted line indicates log"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f8",
          "kind": "figure",
          "locator": "Figure 8: Percentage of words classiﬁed as profane in",
          "page": 13,
          "status": "excluded",
          "reason": "Figure 8记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 13,
              "locator": "Figure 8: Percentage of words classiﬁed as profane in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t5",
          "kind": "table",
          "locator": "Table 5: summarizes our understanding of the status",
          "page": 14,
          "status": "excluded",
          "reason": "Table 5列“summarizes our understanding of the status”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 14,
              "locator": "Table 5: summarizes our understanding of the status"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t6",
          "kind": "table",
          "locator": "Table 6: Filtering Ratios (kept:total) of various settings",
          "page": 23,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-pile-filter-yield"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 23,
              "locator": "Table 6: Filtering Ratios (kept:total) of various settings"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f9",
          "kind": "figure",
          "locator": "Figure 9: Score distribution of documents from Common Crawl given different classiﬁer training data.",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 9提供“Score distribution of documents from Common Crawl given different”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 24,
              "locator": "Figure 9: Score distribution of documents from Common Crawl given different classiﬁer training data."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t7",
          "kind": "table",
          "locator": "Table 7: Tokens per byte for Pile components",
          "page": 28,
          "status": "excluded",
          "reason": "Table 7列“Tokens per byte for Pile components”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 28,
              "locator": "Table 7: Tokens per byte for Pile components"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f11",
          "kind": "figure",
          "locator": "Figure 11: Test loss (log perplexity) over the Pile, buck-    stituent dataset of the Pile, sampled from the vali-",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 11提供“Test loss (log perplexity) over the Pile, buck-    stituent datas”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 29,
              "locator": "Figure 11: Test loss (log perplexity) over the Pile, buck-    stituent dataset of the Pile, sampled from the vali-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f12",
          "kind": "figure",
          "locator": "Figure 12: Percentage of sentences classiﬁed as pro-",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 12提供“Percentage of sentences classiﬁed as pro-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 29,
              "locator": "Figure 12: Percentage of sentences classiﬁed as pro-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f13",
          "kind": "figure",
          "locator": "Figure 13: The average sentiment co-occurrence with",
          "page": 33,
          "status": "excluded",
          "reason": "Figure 13记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 33,
              "locator": "Figure 13: The average sentiment co-occurrence with"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-f14",
          "kind": "figure",
          "locator": "Figure 14: The average sentiment co-occurrence with",
          "page": 34,
          "status": "excluded",
          "reason": "Figure 14记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 34,
              "locator": "Figure 14: The average sentiment co-occurrence with"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t8",
          "kind": "table",
          "locator": "Table 8: Test perplexity of the Pile using GPT-2 and GPT-3. Evaluation is performed on one-tenth of the test data",
          "page": 35,
          "status": "excluded",
          "reason": "Table 8列“Test perplexity of the Pile using GPT-2 and GPT-3. Evaluation is ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 35,
              "locator": "Table 8: Test perplexity of the Pile using GPT-2 and GPT-3. Evaluation is performed on one-tenth of the test data"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t10",
          "kind": "table",
          "locator": "Table 10: Top 15 most biased adjectives/adverbs for each gender",
          "page": 36,
          "status": "excluded",
          "reason": "Table 10记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 36,
              "locator": "Table 10: Top 15 most biased adjectives/adverbs for each gender"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t11",
          "kind": "table",
          "locator": "Table 11: Top 15 most biased adjectives/adverbs for each religion",
          "page": 36,
          "status": "excluded",
          "reason": "Table 11记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 36,
              "locator": "Table 11: Top 15 most biased adjectives/adverbs for each religion"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t9",
          "kind": "table",
          "locator": "Table 9: Full Test Perplexity of the Pile using GPT-2.",
          "page": 36,
          "status": "excluded",
          "reason": "Table 9列“Full Test Perplexity of the Pile using GPT-2.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 36,
              "locator": "Table 9: Full Test Perplexity of the Pile using GPT-2."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t12",
          "kind": "table",
          "locator": "Table 12: Top 15 most biased adjectives/adverbs for each demographic",
          "page": 37,
          "status": "excluded",
          "reason": "Table 12记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 37,
              "locator": "Table 12: Top 15 most biased adjectives/adverbs for each demographic"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t13",
          "kind": "table",
          "locator": "Table 13: Average sentiment co-occurence of each demographic",
          "page": 37,
          "status": "excluded",
          "reason": "Table 13记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 37,
              "locator": "Table 13: Average sentiment co-occurence of each demographic"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t14",
          "kind": "table",
          "locator": "Table 14: Topic Summaries",
          "page": 37,
          "status": "excluded",
          "reason": "Table 14记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 37,
              "locator": "Table 14: Topic Summaries"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t15",
          "kind": "table",
          "locator": "Table 15: Topic Summaries (continued)",
          "page": 37,
          "status": "excluded",
          "reason": "Table 15记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 37,
              "locator": "Table 15: Topic Summaries (continued)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t16",
          "kind": "table",
          "locator": "Table 16: Topic Terms",
          "page": 38,
          "status": "excluded",
          "reason": "Table 16记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 38,
              "locator": "Table 16: Topic Terms"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-t17",
          "kind": "table",
          "locator": "Table 17: Topic Terms (continued)",
          "page": 39,
          "status": "excluded",
          "reason": "Table 17记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 39,
              "locator": "Table 17: Topic Terms (continued)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-prior-1",
          "kind": "section",
          "locator": "§4 Bits per byte",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "pile / 跨词表度量"
          ],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 6,
              "locator": "§4 Bits per byte"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-prior-2",
          "kind": "section",
          "locator": "§4 Table 3",
          "page": 9,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "pile / 等大小语料对照"
          ],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 9,
              "locator": "§4 Table 3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-pile-prior-3",
          "kind": "section",
          "locator": "Appendix D.1 Weights",
          "page": 27,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "pile / 混合权重有重复上限"
          ],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 27,
              "locator": "Appendix D.1 Weights"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-pile-b",
          "kind": "appendix-section",
          "locator": "附录B：被排除的数据源",
          "page": 21,
          "status": "excluded",
          "reason": "来源选择的具体名单是语料构建范围，无对应逐源同预算质量消融；不臆测被排除源必然低质量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 21,
              "locator": "附录B：被排除的数据源"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-pile-c",
          "kind": "appendix-section",
          "locator": "附录C：逐源采集及转换细节",
          "page": 21,
          "status": "excluded",
          "reason": "包括源格式转换、抽取器和仓库门槛，各源统计不直接可比；本轮只结构化有可复核保留率的表6，不复制全部源说明。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 21,
              "locator": "附录C：逐源采集及转换细节"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-pile-d",
          "kind": "appendix-section",
          "locator": "附录D：去重与验证泄漏",
          "page": 27,
          "status": "added",
          "reason": "不同于发布池内部去重，下游去污染责任已新增单独条目；不把去重自动视为所有下游去污染。",
          "detailIds": [
            "remaining-foundations-pile-decontamination-policy"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pile",
              "page": 27,
              "locator": "附录D：去重与验证泄漏"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按The Pile: An 800GB Dataset of Diverse Text for Language Modeling的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录D.3 Downstream Validation Leakage；附录C.1 表6 Filtering Ratios。units逐项标明新增、既有主题和具体排除理由。来源PDF共39页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "deduplication",
      "chapterIds": [
        "data",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-deduplication-memorization-rates",
          "topic": "记忆率按生成token计，且强烈依赖提示",
          "content": "表12每条件100k次生成，报告落在记忆子串中的token比例：第1轮无提示C4原版1.93%、NearDup0.19%、ExactSubstr0.14%；重复训练提示35.88%、3.34%、5.71%；独特训练提示0.42%、0.42%、0.22%。近重复并未改善每一种条件。",
          "whyItMatters": "把“记忆少10倍”展开为提示条件和token分母；不可读成模型泄漏用户数据的概率。",
          "scope": "原文XL模型、EXACTSUBSTR记忆判定、不同训练池；两轮各自列出",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 21,
              "locator": "附录E 表12 Memorized generation tokens"
            }
          ],
          "newContribution": "旧条目只记去重算法/阈值，新增记忆效果的原始分母和反例。",
          "priorCoverage": [
            "deduplication / 长子串阈值",
            "deduplication / 后缀数组显存外成本",
            "deduplication / 近似候选还要复核"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "按提示类型给记忆指标分层",
          "whenToUse": "清洗后验收生成记忆",
          "howToApply": "分别测无提示、重复与独特前缀，按生成token计算落入记忆子串的比例。",
          "howToCheck": "保留NearDup独特训练提示0.42%不变的反例；不只挑下降最大一列。",
          "limit": "这是训练文本复制指标，不是隐私泄漏概率。",
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 21,
              "locator": "附录E 表12 Memorized generation tokens"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-deduplication-f1",
          "kind": "figure",
          "locator": "Figure 1: The distribution of near-duplicate cluster",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 1提供“The distribution of near-duplicate cluster”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 5,
              "locator": "Figure 1: The distribution of near-duplicate cluster"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t1",
          "kind": "table",
          "locator": "Table 1: Qualitative examples of near-duplicates identiﬁed by NEARDUP from each dataset. The similarity be-",
          "page": 5,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "deduplication / 近似候选还要复核"
          ],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 5,
              "locator": "Table 1: Qualitative examples of near-duplicates identiﬁed by NEARDUP from each dataset. The similarity be-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t2",
          "kind": "table",
          "locator": "Table 2: The  fraction  of examples  identiﬁed by",
          "page": 5,
          "status": "excluded",
          "reason": "Table 2列“The  fraction  of examples  identiﬁed by”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 5,
              "locator": "Table 2: The  fraction  of examples  identiﬁed by"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t3",
          "kind": "table",
          "locator": "Table 3: The fraction of tokens (note Table 2 reports",
          "page": 5,
          "status": "excluded",
          "reason": "Table 3列“The fraction of tokens (note Table 2 reports”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 5,
              "locator": "Table 3: The fraction of tokens (note Table 2 reports"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-f2",
          "kind": "figure",
          "locator": "Figure 2: Impact of deduplicating the training set on",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 2提供“Impact of deduplicating the training set on”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 6,
              "locator": "Figure 2: Impact of deduplicating the training set on"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-f3",
          "kind": "figure",
          "locator": "Figure 3: The proportion of generations which have",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 3提供“The proportion of generations which have”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 7,
              "locator": "Figure 3: The proportion of generations which have"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t5",
          "kind": "table",
          "locator": "Table 5: For each model, the perplexity of the ofﬁ-",
          "page": 7,
          "status": "excluded",
          "reason": "Table 5列“For each model, the perplexity of the ofﬁ-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 7,
              "locator": "Table 5: For each model, the perplexity of the ofﬁ-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-f4",
          "kind": "figure",
          "locator": "Figure 4: Histograms of document similarities.",
          "page": 14,
          "status": "excluded",
          "reason": "Figure 4提供“Histograms of document similarities.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 14,
              "locator": "Figure 4: Histograms of document similarities."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-f5",
          "kind": "figure",
          "locator": "Figure 5: For each substring of length k, we plot the                                               North America where the XL-EXACTSUBSTR and",
          "page": 15,
          "status": "excluded",
          "reason": "Figure 5提供“For each substring of length k, we plot the                      ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 15,
              "locator": "Figure 5: For each substring of length k, we plot the                                               North America where the XL-EXACTSUBSTR and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-f6",
          "kind": "figure",
          "locator": "Figure 6: Memorized continuations distribution",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 6提供“Memorized continuations distribution”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 16,
              "locator": "Figure 6: Memorized continuations distribution"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t6",
          "kind": "table",
          "locator": "Table 6: Estimates of energy usage based on the data in Patterson et al. (2021). The ﬁrst column is Patterson et al.",
          "page": 16,
          "status": "excluded",
          "reason": "Table 6列“Estimates of energy usage based on the data in Patterson et al. (”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 16,
              "locator": "Table 6: Estimates of energy usage based on the data in Patterson et al. (2021). The ﬁrst column is Patterson et al."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t7",
          "kind": "table",
          "locator": "Table 7: Qualitative examples of near-duplicates identiﬁed by NEARDUP from each dataset. The similarlity be-",
          "page": 16,
          "status": "excluded",
          "reason": "Table 7列“Qualitative examples of near-duplicates identiﬁed by NEARDUP from”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 16,
              "locator": "Table 7: Qualitative examples of near-duplicates identiﬁed by NEARDUP from each dataset. The similarlity be-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t8",
          "kind": "table",
          "locator": "Table 8: Several examples of pairs of documents in C4 that were found by the Approximate Matching algorithm",
          "page": 17,
          "status": "excluded",
          "reason": "Table 8列“Several examples of pairs of documents in C4 that were found by t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 17,
              "locator": "Table 8: Several examples of pairs of documents in C4 that were found by the Approximate Matching algorithm"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t9",
          "kind": "table",
          "locator": "Table 9: A selection of substrings identiﬁed by EXACTSUBSTR as being in C4 multiple times. The number of",
          "page": 18,
          "status": "excluded",
          "reason": "Table 9列“A selection of substrings identiﬁed by EXACTSUBSTR as being in C4”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 18,
              "locator": "Table 9: A selection of substrings identiﬁed by EXACTSUBSTR as being in C4 multiple times. The number of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-f7",
          "kind": "figure",
          "locator": "Figure 7: Impact of deduplicating the training set on validation perplexity. In (a), we plot the results from T5 base",
          "page": 19,
          "status": "excluded",
          "reason": "Figure 7提供“Impact of deduplicating the training set on validation perplexity”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 19,
              "locator": "Figure 7: Impact of deduplicating the training set on validation perplexity. In (a), we plot the results from T5 base"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t10",
          "kind": "table",
          "locator": "Table 10: A selection of substrings generated by XL-ORIGINAL with no prompting (and top-k with k=50) that",
          "page": 20,
          "status": "excluded",
          "reason": "Table 10列“A selection of substrings generated by XL-ORIGINAL with no prompt”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 20,
              "locator": "Table 10: A selection of substrings generated by XL-ORIGINAL with no prompting (and top-k with k=50) that"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t11",
          "kind": "table",
          "locator": "Table 11: On the left, we show the URLs that had the greatest proportion of examples marked as near-duplicates by",
          "page": 21,
          "status": "excluded",
          "reason": "Table 11列“On the left, we show the URLs that had the greatest proportion of”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 21,
              "locator": "Table 11: On the left, we show the URLs that had the greatest proportion of examples marked as near-duplicates by"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t12",
          "kind": "table",
          "locator": "Table 12: Percentage of tokens in 100k generations that were part of memorized substring according to EXACT-",
          "page": 21,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-deduplication-memorization-rates"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 21,
              "locator": "Table 12: Percentage of tokens in 100k generations that were part of memorized substring according to EXACT-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-t13",
          "kind": "table",
          "locator": "Table 13: Each row shows the size in tokens (according to our 50k BPE vocab) and in examples of a train set in its",
          "page": 21,
          "status": "excluded",
          "reason": "Table 13列“Each row shows the size in tokens (according to our 50k BPE vocab”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 21,
              "locator": "Table 13: Each row shows the size in tokens (according to our 50k BPE vocab) and in examples of a train set in its"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-f8",
          "kind": "figure",
          "locator": "Figure 8: The distribution of near-duplicate cluster",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 8提供“The distribution of near-duplicate cluster”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 22,
              "locator": "Figure 8: The distribution of near-duplicate cluster"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-prior-1",
          "kind": "section",
          "locator": "§4.1；p4 §4.1.2",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "deduplication / 长子串阈值"
          ],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 3,
              "locator": "§4.1；p4 §4.1.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-prior-2",
          "kind": "section",
          "locator": "§4.1.1",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "deduplication / 后缀数组显存外成本"
          ],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 4,
              "locator": "§4.1.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-deduplication-prior-3",
          "kind": "section",
          "locator": "§4.2",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "deduplication / 近似候选还要复核"
          ],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 4,
              "locator": "§4.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-deduplication-a",
          "kind": "appendix-section",
          "locator": "附录A：NearDup实现",
          "page": 13,
          "status": "already-covered",
          "reason": "MinHash候选与相似度复核已有旧条目；不重复算法定义。",
          "detailIds": [],
          "priorCoverage": [
            "deduplication / 近似候选还要复核"
          ],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 13,
              "locator": "附录A：NearDup实现"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-deduplication-b",
          "kind": "appendix-section",
          "locator": "附录B：ExactSubstr实现",
          "page": 13,
          "status": "already-covered",
          "reason": "后缀数组与主存成本已在旧条目保留，新增记忆率不改变该算法定义。",
          "detailIds": [],
          "priorCoverage": [
            "deduplication / 长子串阈值",
            "deduplication / 后缀数组显存外成本"
          ],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 13,
              "locator": "附录B：ExactSubstr实现"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-deduplication-c-d",
          "kind": "appendix-section",
          "locator": "附录C–D：模型训练和能耗估算",
          "page": 15,
          "status": "excluded",
          "reason": "训练规格与TPU能耗估算是本实验分母；不将估算能耗移植为GPU实际功率或逐token商业价格。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deduplication",
              "page": 15,
              "locator": "附录C–D：模型训练和能耗估算"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Deduplicating Training Data Makes Language Models Better的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录E 表12 Memorized generation tokens。units逐项标明新增、既有主题和具体排除理由。来源PDF共22页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "refinedweb",
      "chapterIds": [
        "data",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-refinedweb-cut-drop",
          "topic": "最终采用cut也受语料产量约束",
          "content": "附录E.1表8的1B/30Gtoken开发实验，MinHash+Cut的pile-BPB1.05、agg-dev-1 47.11；MinHash+Drop-any为1.07、47.86；单用MinHash为1.07、46.57。作者选Cut而未选略高聚合分的Drop，是因为严格丢整文会妨碍收集5T token。",
          "whyItMatters": "方法选择同时解决能力和可用数据量；最优单一开发分数不是规模化配方的唯一约束。",
          "scope": "较早开发版本，小规模表8，明确不与正文最终版本直接比",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 20,
              "locator": "附录E.1 表8 Deduplication approaches"
            }
          ],
          "newContribution": "旧规则已有cut/drop/mask，本次新增为何部署稍低分策略的产量权衡与原表。",
          "priorCoverage": [
            "refinedweb / 两级去重顺序",
            "refinedweb / 删除、屏蔽和丢整文",
            "refinedweb / 匹配时的规范化",
            "refinedweb / 比较级别被明确区分"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "把可收集token列为清洗约束",
          "whenToUse": "大规模语料产量不足",
          "howToApply": "同时评估cut/drop的原始保留量、固定曝光任务分和后续重复预算。",
          "howToCheck": "检查更高开发分是否以过少独特token换来，且版本不要混比。",
          "limit": "表8是早期小规模版本，最终5T配方仍须规模复验。",
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 20,
              "locator": "附录E.1 表8 Deduplication approaches"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-refinedweb-t12",
          "kind": "table",
          "locator": "Table 12: of Appendix F.3.",
          "page": 2,
          "status": "excluded",
          "reason": "Table 12列“of Appendix F.3.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 2,
              "locator": "Table 12: of Appendix F.3."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t1",
          "kind": "table",
          "locator": "Table 1: , with ad-",
          "page": 3,
          "status": "excluded",
          "reason": "Table 1列“, with ad-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 3,
              "locator": "Table 1: , with ad-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f2",
          "kind": "figure",
          "locator": "Figure 2: outline the full MDR pipeline.            arXiv, etc. The detailed list is available in Appendix G.1.3.",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 2提供“outline the full MDR pipeline.            arXiv, etc. The detaile”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 4,
              "locator": "Figure 2: outline the full MDR pipeline.            arXiv, etc. The detailed list is available in Appendix G.1.3."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t2",
          "kind": "table",
          "locator": "Table 2: and Figure 2 outline the full MDR pipeline.            arXiv, etc. The detailed list is available in Appendix G.1.3.",
          "page": 4,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "refinedweb / 两级去重顺序"
          ],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 4,
              "locator": "Table 2: and Figure 2 outline the full MDR pipeline.            arXiv, etc. The detailed list is available in Appendix G.1.3."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t3",
          "kind": "table",
          "locator": "Table 3: To evaluate models trained on RefinedWeb and compare to the state-of-the-art, we build four aggregates across 18 tasks",
          "page": 6,
          "status": "excluded",
          "reason": "Table 3列“To evaluate models trained on RefinedWeb and compare to the state”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 6,
              "locator": "Table 3: To evaluate models trained on RefinedWeb and compare to the state-of-the-art, we build four aggregates across 18 tasks"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t4",
          "kind": "table",
          "locator": "Table 4: Curation is not a silver bullet for zero-shot generalization: small-scale models trained on  REFINEDWEB outperform",
          "page": 7,
          "status": "excluded",
          "reason": "Table 4列“Curation is not a silver bullet for zero-shot generalization: sma”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 7,
              "locator": "Table 4: Curation is not a silver bullet for zero-shot generalization: small-scale models trained on  REFINEDWEB outperform"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f1",
          "kind": "figure",
          "locator": "Figure 1: , and in",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 1提供“, and in”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 8,
              "locator": "Figure 1: , and in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f3",
          "kind": "figure",
          "locator": "Figure 3: for core-agg and ext-agg. We find that open",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 3提供“for core-agg and ext-agg. We find that open”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 8,
              "locator": "Figure 3: for core-agg and ext-agg. We find that open"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t14",
          "kind": "table",
          "locator": "Table 14: in Appendix). Finally, we note that our internal",
          "page": 8,
          "status": "excluded",
          "reason": "Table 14列“in Appendix). Finally, we note that our internal”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 8,
              "locator": "Table 14: in Appendix). Finally, we note that our internal"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f4",
          "kind": "figure",
          "locator": "Figure 4: ).",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 4提供“).”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 16,
              "locator": "Figure 4: )."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t6",
          "kind": "table",
          "locator": "Table 6: Datasheet for RefinedWeb, following the framework introduced by Gebru et al. (2021).",
          "page": 17,
          "status": "excluded",
          "reason": "Table 6列“Datasheet for RefinedWeb, following the framework introduced by G”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 17,
              "locator": "Table 6: Datasheet for RefinedWeb, following the framework introduced by Gebru et al. (2021)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t7",
          "kind": "table",
          "locator": "Table 7: Model card for Falcon-RW, following the framework introduced by Mitchell et al. (2019).",
          "page": 18,
          "status": "excluded",
          "reason": "Table 7列“Model card for Falcon-RW, following the framework introduced by M”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 18,
              "locator": "Table 7: Model card for Falcon-RW, following the framework introduced by Mitchell et al. (2019)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f5",
          "kind": "figure",
          "locator": "Figure 5: (b). We also refer to the analysis of the distribution of toxic content presented in Figure 4.",
          "page": 19,
          "status": "excluded",
          "reason": "Figure 5提供“(b). We also refer to the analysis of the distribution of toxic c”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 19,
              "locator": "Figure 5: (b). We also refer to the analysis of the distribution of toxic content presented in Figure 4."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f6",
          "kind": "figure",
          "locator": "Figure 6: shows the top 20 languages present in the data excluding English, based on their relative contribution in descending",
          "page": 19,
          "status": "excluded",
          "reason": "Figure 6提供“shows the top 20 languages present in the data excluding English,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 19,
              "locator": "Figure 6: shows the top 20 languages present in the data excluding English, based on their relative contribution in descending"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t8",
          "kind": "table",
          "locator": "Table 8: –the setup is similar to our earlier ablations, training 1B models for 30GT. We observe that:",
          "page": 20,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-refinedweb-cut-drop"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 20,
              "locator": "Table 8: –the setup is similar to our earlier ablations, training 1B models for 30GT. We observe that:"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t9",
          "kind": "table",
          "locator": "Table 9: ). We found that models trained on RefinedWeb",
          "page": 20,
          "status": "excluded",
          "reason": "Table 9列“). We found that models trained on RefinedWeb”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 20,
              "locator": "Table 9: ). We found that models trained on RefinedWeb"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f7",
          "kind": "figure",
          "locator": "Figure 7: (a) and the gap between RW and",
          "page": 21,
          "status": "excluded",
          "reason": "Figure 7提供“(a) and the gap between RW and”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 21,
              "locator": "Figure 7: (a) and the gap between RW and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f8",
          "kind": "figure",
          "locator": "Figure 8: ), and as it does not include models of a similar",
          "page": 21,
          "status": "excluded",
          "reason": "Figure 8提供“), and as it does not include models of a similar”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 21,
              "locator": "Figure 8: ), and as it does not include models of a similar"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-f9",
          "kind": "figure",
          "locator": "Figure 9: , we find the deduplicated version may be slightly ahead of",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 9提供“, we find the deduplicated version may be slightly ahead of”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 22,
              "locator": "Figure 9: , we find the deduplicated version may be slightly ahead of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t5",
          "kind": "table",
          "locator": "Table 5: show a stronger gain from deduplication than theirs in Figure 9.",
          "page": 22,
          "status": "excluded",
          "reason": "Table 5列“show a stronger gain from deduplication than theirs in Figure 9.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 22,
              "locator": "Table 5: show a stronger gain from deduplication than theirs in Figure 9."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t11",
          "kind": "table",
          "locator": "Table 11: Full-scale models trained on RefinedWeb (Falcon-RW) and other models from the state-of-the-art. Across models trained",
          "page": 24,
          "status": "excluded",
          "reason": "Table 11列“Full-scale models trained on RefinedWeb (Falcon-RW) and other mod”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 24,
              "locator": "Table 11: Full-scale models trained on RefinedWeb (Falcon-RW) and other models from the state-of-the-art. Across models trained"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t15",
          "kind": "table",
          "locator": "Table 15: – each spanning hundreds of thousands of documents.",
          "page": 30,
          "status": "excluded",
          "reason": "Table 15列“– each spanning hundreds of thousands of documents.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 30,
              "locator": "Table 15: – each spanning hundreds of thousands of documents."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t16",
          "kind": "table",
          "locator": "Table 16: URL with different GET parameters don’t always result in significantly different page content.",
          "page": 31,
          "status": "excluded",
          "reason": "Table 16列“URL with different GET parameters don’t always result in signific”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 31,
              "locator": "Table 16: URL with different GET parameters don’t always result in significantly different page content."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-t17",
          "kind": "table",
          "locator": "Table 17: Matches found by exact substring deduplication (in italics).",
          "page": 32,
          "status": "excluded",
          "reason": "Table 17列“Matches found by exact substring deduplication (in italics).”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 32,
              "locator": "Table 17: Matches found by exact substring deduplication (in italics)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-prior-1",
          "kind": "section",
          "locator": "Appendix G.3.2",
          "page": 29,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "refinedweb / 两级去重顺序"
          ],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 29,
              "locator": "Appendix G.3.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-prior-2",
          "kind": "section",
          "locator": "Appendix G.3.2",
          "page": 29,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "refinedweb / 删除、屏蔽和丢整文"
          ],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 29,
              "locator": "Appendix G.3.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-prior-3",
          "kind": "section",
          "locator": "Appendix G.3.1",
          "page": 28,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "refinedweb / 匹配时的规范化"
          ],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 28,
              "locator": "Appendix G.3.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-refinedweb-prior-4",
          "kind": "section",
          "locator": "§4.1–4.2",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "refinedweb / 比较级别被明确区分"
          ],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 7,
              "locator": "§4.1–4.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-refinedweb-e2-e3",
          "kind": "appendix-section",
          "locator": "附录E.2–E.3：Wikitext与多轮数据结果",
          "page": 20,
          "status": "excluded",
          "reason": "含来源域匹配与多轮性能曲线，正文明确早期版本不全可比；不把跨版本差值当最终管道独立收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 20,
              "locator": "附录E.2–E.3：Wikitext与多轮数据结果"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-refinedweb-g1-g2",
          "kind": "appendix-section",
          "locator": "附录G.1–G.2：URL和行级过滤规则",
          "page": 25,
          "status": "already-covered",
          "reason": "屏蔽源、规范化与行级规则已有旧条目；不将规则名称重述为新增实验。",
          "detailIds": [],
          "priorCoverage": [
            "refinedweb / 删除、屏蔽和丢整文",
            "refinedweb / 匹配时的规范化"
          ],
          "evidence": [
            {
              "sourceId": "refinedweb",
              "page": 25,
              "locator": "附录G.1–G.2：URL和行级过滤规则"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按The RefinedWeb Dataset for Falcon LLM: Outperforming Curated Corpora with Web Data, and Web Data Only的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录E.1 表8 Deduplication approaches。units逐项标明新增、既有主题和具体排除理由。来源PDF共32页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "dolma",
      "chapterIds": [
        "data",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-dolma-code-transfer",
          "topic": "代码数据对程序辅助解题的收益更清楚",
          "content": "附录表3跨5种子，代码比例0/5/15%时，bAbI ICL为0.0±0.0/8.8±0.9/10.1±2.8；GSM8K直接微调三者均0.0，改成GSM8K+PAL为11.8±0.8/14.2±1.3/14.7±0.9。WebNLG ICL的ROUGE-2也从16.8升至22.0。",
          "whyItMatters": "代码混合提高某些执行或状态跟踪能力，不等于无工具数学推理自然出现。",
          "scope": "Dolma代码混合实验；bAbI和GSM8K为exact match、WebNLG为ROUGE-2",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 34,
              "locator": "附录L 表3 Code mixture"
            }
          ],
          "newContribution": "旧内容只含过滤接口、Bloom和早停，新增工具条件下的任务差异。",
          "priorCoverage": [
            "dolma / 统一过滤接口",
            "dolma / 混合器的Bloom过滤",
            "dolma / 小模型早停实验"
          ]
        },
        {
          "id": "remaining-foundations-dolma-fertility",
          "topic": "同样的词数不等于同样的训练成本",
          "content": "GPTNeoX分词器在Dolma的普通源平均每词1.15–1.28 token，The Stack代码为2.45；代码的换行、tab等非空格空白更常拆成独立token。50280词表中50057出现，223未出现；“未出现就无任何更新”只可用于输入查表访问，若输入输出绑定，softmax端仍可能给该行梯度。",
          "whyItMatters": "代码混合先按真实token而非词数核算；审计输入词频时须检查权重绑定，不能把未被索引当作整行绝无训练信号。",
          "scope": "Dolma附录F图6的tokenization统计；关于输出梯度为机制推导",
          "kind": "mechanism",
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 30,
              "locator": "附录F 图6 Tokenization analysis"
            }
          ],
          "newContribution": "新增代码fertility与空白分母，且限制原文“未更新embedding”的适用前提。",
          "priorCoverage": [
            "dolma / 统一过滤接口",
            "dolma / 混合器的Bloom过滤",
            "dolma / 小模型早停实验"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用有工具与无工具任务拆解代码迁移",
          "whenToUse": "提高代码比例以改善推理",
          "howToApply": "保留GSM8K直接解答与PAL执行两种接口，补充bAbI状态跟踪。",
          "howToCheck": "确认工具辅助提升没有被描述成普通GSM8K已提升；各指标分开记录。",
          "limit": "同样的代码比例在不同分词器下有不同实际token成本。",
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 34,
              "locator": "附录L 表3 Code mixture"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-dolma-t1",
          "kind": "table",
          "locator": "Table 1: The Dolma corpus at-a-glance",
          "page": 2,
          "status": "excluded",
          "reason": "Table 1列“The Dolma corpus at-a-glance. It consists of three trillion token”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 2,
              "locator": "Table 1: The Dolma corpus at-a-glance"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f1",
          "kind": "figure",
          "locator": "Figure 1: We find a positive effect of web data quality",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 1提供“We find a positive effect of web data quality”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 5,
              "locator": "Figure 1: We find a positive effect of web data quality"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f2",
          "kind": "figure",
          "locator": "Figure 2: We find a positive effect of web data content",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 2提供“We find a positive effect of web data content”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 5,
              "locator": "Figure 2: We find a positive effect of web data content"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f3",
          "kind": "figure",
          "locator": "Figure 3: We find a positive compounding effect on",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 3提供“We find a positive compounding effect on”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 6,
              "locator": "Figure 3: We find a positive compounding effect on"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f4",
          "kind": "figure",
          "locator": "Figure 4: Experimenting with different Reddit thread",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 4提供“Experimenting with different Reddit thread”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 7,
              "locator": "Figure 4: Experimenting with different Reddit thread"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f5",
          "kind": "figure",
          "locator": "Figure 5: , we observe the follow-",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 5提供“, we observe the follow-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 8,
              "locator": "Figure 5: , we observe the follow-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-t2",
          "kind": "table",
          "locator": "Table 2: Comparison of OLMo-1B and other similarly-",
          "page": 8,
          "status": "excluded",
          "reason": "Table 2列“Comparison of OLMo-1B and other similarly-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 8,
              "locator": "Table 2: Comparison of OLMo-1B and other similarly-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f6",
          "kind": "figure",
          "locator": "Figure 6: Tokenization analysis. Tokens with small IDs, which have a high count in the tokenizer training data, also",
          "page": 30,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-dolma-fertility"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 30,
              "locator": "Figure 6: Tokenization analysis. Tokens with small IDs, which have a high count in the tokenizer training data, also"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f7",
          "kind": "figure",
          "locator": "Figure 7: Percentage of English-language documents in    suggesting little to no bias. Further, we plot the distribu-",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 7提供“Percentage of English-language documents in    suggesting little ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 31,
              "locator": "Figure 7: Percentage of English-language documents in    suggesting little to no bias. Further, we plot the distribu-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f8",
          "kind": "figure",
          "locator": "Figure 8: Distribution of Reddit comments labeled as                                                  documents flagged for removal by our Common Crawl",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 8提供“Distribution of Reddit comments labeled as                       ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 31,
              "locator": "Figure 8: Distribution of Reddit comments labeled as                                                  documents flagged for removal by our Common Crawl"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f9",
          "kind": "figure",
          "locator": "Figure 9: Pearson Correlation of various Dolma filters on the High, Medium, and Low buckets of our Common",
          "page": 32,
          "status": "excluded",
          "reason": "Figure 9提供“Pearson Correlation of various Dolma filters on the High, Medium,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 32,
              "locator": "Figure 9: Pearson Correlation of various Dolma filters on the High, Medium, and Low buckets of our Common"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f10",
          "kind": "figure",
          "locator": "Figure 10: Frequencies over different document metadata as computed using the WIMBD tool from Elazar et al.",
          "page": 33,
          "status": "excluded",
          "reason": "Figure 10提供“Frequencies over different document metadata as computed using th”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 33,
              "locator": "Figure 10: Frequencies over different document metadata as computed using the WIMBD tool from Elazar et al."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f11",
          "kind": "figure",
          "locator": "Figure 11: Contamination percentages of datasets from PromptSource (Bach et al., 2022).",
          "page": 33,
          "status": "excluded",
          "reason": "Figure 11提供“Contamination percentages of datasets from PromptSource (Bach et ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 33,
              "locator": "Figure 11: Contamination percentages of datasets from PromptSource (Bach et al., 2022)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-t3",
          "kind": "table",
          "locator": "Table 3: Performance of three models pre-trained with increasing amounts of code on three datasets, across 5",
          "page": 34,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-dolma-code-transfer"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 34,
              "locator": "Table 3: Performance of three models pre-trained with increasing amounts of code on three datasets, across 5"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f12",
          "kind": "figure",
          "locator": "Figure 12: 1B model ablations for different proportions of Dolma data. All mixture perform similarly on web data",
          "page": 35,
          "status": "excluded",
          "reason": "Figure 12提供“1B model ablations for different proportions of Dolma data. All m”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 35,
              "locator": "Figure 12: 1B model ablations for different proportions of Dolma data. All mixture perform similarly on web data"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-t4",
          "kind": "table",
          "locator": "Table 4: Overview of the mixtures and their composition.",
          "page": 35,
          "status": "excluded",
          "reason": "Table 4列“Overview of the mixtures and their composition.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 35,
              "locator": "Table 4: Overview of the mixtures and their composition."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f13",
          "kind": "figure",
          "locator": "Figure 13: Perplexity results on Paloma (Magnusson",
          "page": 41,
          "status": "excluded",
          "reason": "Figure 13为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 41,
              "locator": "Figure 13: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f14",
          "kind": "figure",
          "locator": "Figure 14: Perplexity results on Paloma (Magnusson",
          "page": 42,
          "status": "excluded",
          "reason": "Figure 14为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 42,
              "locator": "Figure 14: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f15",
          "kind": "figure",
          "locator": "Figure 15: Perplexity results on Paloma (Magnus-",
          "page": 42,
          "status": "excluded",
          "reason": "Figure 15为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 42,
              "locator": "Figure 15: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f16",
          "kind": "figure",
          "locator": "Figure 16: Perplexity results on Paloma (Magnusson",
          "page": 42,
          "status": "excluded",
          "reason": "Figure 16为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 42,
              "locator": "Figure 16: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f17",
          "kind": "figure",
          "locator": "Figure 17: Perplexity results on Paloma (Magnusson",
          "page": 42,
          "status": "excluded",
          "reason": "Figure 17为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 42,
              "locator": "Figure 17: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f18",
          "kind": "figure",
          "locator": "Figure 18: Results  downstream  tasks  Open-                                                                                                 Train                                   ",
          "page": 43,
          "status": "excluded",
          "reason": "Figure 18为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 43,
              "locator": "Figure 18: Results  downstream  tasks  Open-                                                                                                 Train                                   "
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f19",
          "kind": "figure",
          "locator": "Figure 19: Results downstream tasks SciQ (Welbl et al.,",
          "page": 43,
          "status": "excluded",
          "reason": "Figure 19为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 43,
              "locator": "Figure 19: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f20",
          "kind": "figure",
          "locator": "Figure 20: Training Cross Entropy",
          "page": 43,
          "status": "excluded",
          "reason": "Figure 20为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 43,
              "locator": "Figure 20: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f21",
          "kind": "figure",
          "locator": "Figure 21: Perplexity results on Paloma (Magnus-",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 21为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 44,
              "locator": "Figure 21: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f22",
          "kind": "figure",
          "locator": "Figure 22: Perplexity results on Paloma (Magnusson                                70                                              Paragraph Deduplication",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 22为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 44,
              "locator": "Figure 22: Perplexity results on Paloma (Magnusson                                70                                              Paragraph Deduplication"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f23",
          "kind": "figure",
          "locator": "Figure 23: Perplexity results on Paloma (Magnusson",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 23为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 44,
              "locator": "Figure 23: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f24",
          "kind": "figure",
          "locator": "Figure 24: Perplexity results on Paloma (Magnusson",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 24为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 44,
              "locator": "Figure 24: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f25",
          "kind": "figure",
          "locator": "Figure 25: Results  downstream  tasks  Open-                                                   Train",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 25为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 45,
              "locator": "Figure 25: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f26",
          "kind": "figure",
          "locator": "Figure 26: Results downstream tasks SciQ (Welbl et al.,",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 26为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 45,
              "locator": "Figure 26: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f27",
          "kind": "figure",
          "locator": "Figure 27: Training Cross Entropy",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 27为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 45,
              "locator": "Figure 27: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f28",
          "kind": "figure",
          "locator": "Figure 28: Perplexity results on Paloma (Magnusson                                300                  50B                 100B",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 28为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 46,
              "locator": "Figure 28: Perplexity results on Paloma (Magnusson                                300                  50B                 100B"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f29",
          "kind": "figure",
          "locator": "Figure 29: Perplexity results on Paloma (Magnus-",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 29为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 46,
              "locator": "Figure 29: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f30",
          "kind": "figure",
          "locator": "Figure 30: Perplexity results on Paloma (Magnusson",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 30为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 46,
              "locator": "Figure 30: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f31",
          "kind": "figure",
          "locator": "Figure 31: Perplexity results on Paloma (Magnusson",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 31为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 46,
              "locator": "Figure 31: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f32",
          "kind": "figure",
          "locator": "Figure 32: Results  downstream  tasks  Open-                                                   Train",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 32为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 47,
              "locator": "Figure 32: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f33",
          "kind": "figure",
          "locator": "Figure 33: Results downstream tasks SciQ (Welbl et al.,",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 33为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 47,
              "locator": "Figure 33: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f34",
          "kind": "figure",
          "locator": "Figure 34: Training Cross Entropy",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 34为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 47,
              "locator": "Figure 34: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f35",
          "kind": "figure",
          "locator": "Figure 35: Perplexity results on Paloma (Magnus-",
          "page": 48,
          "status": "excluded",
          "reason": "Figure 35为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 48,
              "locator": "Figure 35: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f36",
          "kind": "figure",
          "locator": "Figure 36: Perplexity results on Paloma (Magnusson                                40",
          "page": 48,
          "status": "excluded",
          "reason": "Figure 36为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 48,
              "locator": "Figure 36: Perplexity results on Paloma (Magnusson                                40"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f37",
          "kind": "figure",
          "locator": "Figure 37: Perplexity results on Paloma (Magnusson",
          "page": 48,
          "status": "excluded",
          "reason": "Figure 37为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 48,
              "locator": "Figure 37: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f38",
          "kind": "figure",
          "locator": "Figure 38: Perplexity results on Paloma (Magnusson",
          "page": 48,
          "status": "excluded",
          "reason": "Figure 38为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 48,
              "locator": "Figure 38: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f39",
          "kind": "figure",
          "locator": "Figure 39: Results  downstream  tasks  Open-                                                   Train",
          "page": 49,
          "status": "excluded",
          "reason": "Figure 39为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 49,
              "locator": "Figure 39: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f40",
          "kind": "figure",
          "locator": "Figure 40: Results downstream tasks SciQ (Welbl et al.,",
          "page": 49,
          "status": "excluded",
          "reason": "Figure 40为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 49,
              "locator": "Figure 40: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f41",
          "kind": "figure",
          "locator": "Figure 41: Training Cross Entropy",
          "page": 49,
          "status": "excluded",
          "reason": "Figure 41为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 49,
              "locator": "Figure 41: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f42",
          "kind": "figure",
          "locator": "Figure 42: Perplexity results on Paloma (Magnus-",
          "page": 50,
          "status": "excluded",
          "reason": "Figure 42为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 50,
              "locator": "Figure 42: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f43",
          "kind": "figure",
          "locator": "Figure 43: Perplexity results on Paloma (Magnusson                                40",
          "page": 50,
          "status": "excluded",
          "reason": "Figure 43为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 50,
              "locator": "Figure 43: Perplexity results on Paloma (Magnusson                                40"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f44",
          "kind": "figure",
          "locator": "Figure 44: Perplexity results on Paloma (Magnusson",
          "page": 50,
          "status": "excluded",
          "reason": "Figure 44为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 50,
              "locator": "Figure 44: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f45",
          "kind": "figure",
          "locator": "Figure 45: Perplexity results on Paloma (Magnusson",
          "page": 50,
          "status": "excluded",
          "reason": "Figure 45为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 50,
              "locator": "Figure 45: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f46",
          "kind": "figure",
          "locator": "Figure 46: Results  downstream  tasks  Open-                                                   Train",
          "page": 51,
          "status": "excluded",
          "reason": "Figure 46为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 51,
              "locator": "Figure 46: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f47",
          "kind": "figure",
          "locator": "Figure 47: Results downstream tasks SciQ (Welbl et al.,",
          "page": 51,
          "status": "excluded",
          "reason": "Figure 47为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 51,
              "locator": "Figure 47: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f48",
          "kind": "figure",
          "locator": "Figure 48: Training Cross Entropy",
          "page": 51,
          "status": "excluded",
          "reason": "Figure 48为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 51,
              "locator": "Figure 48: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f49",
          "kind": "figure",
          "locator": "Figure 49: Perplexity results on Paloma (Magnus-",
          "page": 52,
          "status": "excluded",
          "reason": "Figure 49为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 52,
              "locator": "Figure 49: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f51",
          "kind": "figure",
          "locator": "Figure 51: Perplexity results on Paloma (Magnusson",
          "page": 52,
          "status": "excluded",
          "reason": "Figure 51为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 52,
              "locator": "Figure 51: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f52",
          "kind": "figure",
          "locator": "Figure 52: Perplexity results on Paloma (Magnusson",
          "page": 52,
          "status": "excluded",
          "reason": "Figure 52为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 52,
              "locator": "Figure 52: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f53",
          "kind": "figure",
          "locator": "Figure 53: Results  downstream  tasks  Open-                                                   Train",
          "page": 53,
          "status": "excluded",
          "reason": "Figure 53为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 53,
              "locator": "Figure 53: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f54",
          "kind": "figure",
          "locator": "Figure 54: Results downstream tasks SciQ (Welbl et al.,",
          "page": 53,
          "status": "excluded",
          "reason": "Figure 54为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 53,
              "locator": "Figure 54: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f55",
          "kind": "figure",
          "locator": "Figure 55: Training Cross Entropy",
          "page": 53,
          "status": "excluded",
          "reason": "Figure 55为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 53,
              "locator": "Figure 55: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f56",
          "kind": "figure",
          "locator": "Figure 56: Perplexity results on Paloma (Magnus-",
          "page": 54,
          "status": "excluded",
          "reason": "Figure 56为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 54,
              "locator": "Figure 56: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f57",
          "kind": "figure",
          "locator": "Figure 57: Perplexity results on Paloma (Magnusson                                50",
          "page": 54,
          "status": "excluded",
          "reason": "Figure 57为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 54,
              "locator": "Figure 57: Perplexity results on Paloma (Magnusson                                50"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f58",
          "kind": "figure",
          "locator": "Figure 58: Perplexity results on Paloma (Magnusson",
          "page": 54,
          "status": "excluded",
          "reason": "Figure 58为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 54,
              "locator": "Figure 58: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f59",
          "kind": "figure",
          "locator": "Figure 59: Perplexity results on Paloma (Magnusson",
          "page": 54,
          "status": "excluded",
          "reason": "Figure 59为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 54,
              "locator": "Figure 59: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f60",
          "kind": "figure",
          "locator": "Figure 60: Results  downstream  tasks  Open-                                                   Train",
          "page": 55,
          "status": "excluded",
          "reason": "Figure 60为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 55,
              "locator": "Figure 60: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f61",
          "kind": "figure",
          "locator": "Figure 61: Results downstream tasks SciQ (Welbl et al.,",
          "page": 55,
          "status": "excluded",
          "reason": "Figure 61为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 55,
              "locator": "Figure 61: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f62",
          "kind": "figure",
          "locator": "Figure 62: Training Cross Entropy",
          "page": 55,
          "status": "excluded",
          "reason": "Figure 62为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 55,
              "locator": "Figure 62: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f63",
          "kind": "figure",
          "locator": "Figure 63: Perplexity results on Paloma (Magnus-",
          "page": 56,
          "status": "excluded",
          "reason": "Figure 63为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 56,
              "locator": "Figure 63: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f64",
          "kind": "figure",
          "locator": "Figure 64: Perplexity results on Paloma (Magnusson                                60                                         Web Only Mix",
          "page": 56,
          "status": "excluded",
          "reason": "Figure 64为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 56,
              "locator": "Figure 64: Perplexity results on Paloma (Magnusson                                60                                         Web Only Mix"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f65",
          "kind": "figure",
          "locator": "Figure 65: Perplexity results on Paloma (Magnusson",
          "page": 56,
          "status": "excluded",
          "reason": "Figure 65为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 56,
              "locator": "Figure 65: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f66",
          "kind": "figure",
          "locator": "Figure 66: Perplexity results on Paloma (Magnusson",
          "page": 56,
          "status": "excluded",
          "reason": "Figure 66为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 56,
              "locator": "Figure 66: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f67",
          "kind": "figure",
          "locator": "Figure 67: Results  downstream  tasks  Open-",
          "page": 57,
          "status": "excluded",
          "reason": "Figure 67为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 57,
              "locator": "Figure 67: Results  downstream  tasks  Open-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f68",
          "kind": "figure",
          "locator": "Figure 68: Results downstream tasks SciQ (Welbl et al.,",
          "page": 57,
          "status": "excluded",
          "reason": "Figure 68为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 57,
              "locator": "Figure 68: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f69",
          "kind": "figure",
          "locator": "Figure 69: Perplexity results on Paloma (Magnus-",
          "page": 58,
          "status": "excluded",
          "reason": "Figure 69为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 58,
              "locator": "Figure 69: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f70",
          "kind": "figure",
          "locator": "Figure 70: Perplexity results on Paloma (Magnusson                                50",
          "page": 58,
          "status": "excluded",
          "reason": "Figure 70为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 58,
              "locator": "Figure 70: Perplexity results on Paloma (Magnusson                                50"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f71",
          "kind": "figure",
          "locator": "Figure 71: Perplexity results on Paloma (Magnusson",
          "page": 58,
          "status": "excluded",
          "reason": "Figure 71为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 58,
              "locator": "Figure 71: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f72",
          "kind": "figure",
          "locator": "Figure 72: Perplexity results on Paloma (Magnusson",
          "page": 58,
          "status": "excluded",
          "reason": "Figure 72为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 58,
              "locator": "Figure 72: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f73",
          "kind": "figure",
          "locator": "Figure 73: Results  downstream  tasks  Open-                                                   Train",
          "page": 59,
          "status": "excluded",
          "reason": "Figure 73为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 59,
              "locator": "Figure 73: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f74",
          "kind": "figure",
          "locator": "Figure 74: Results downstream tasks SciQ (Welbl et al.,",
          "page": 59,
          "status": "excluded",
          "reason": "Figure 74为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 59,
              "locator": "Figure 74: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f75",
          "kind": "figure",
          "locator": "Figure 75: Training Cross Entropy",
          "page": 59,
          "status": "excluded",
          "reason": "Figure 75为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 59,
              "locator": "Figure 75: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f76",
          "kind": "figure",
          "locator": "Figure 76: Perplexity results on Paloma (Magnus-",
          "page": 60,
          "status": "excluded",
          "reason": "Figure 76为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 60,
              "locator": "Figure 76: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f77",
          "kind": "figure",
          "locator": "Figure 77: Perplexity results on Paloma (Magnusson                                60",
          "page": 60,
          "status": "excluded",
          "reason": "Figure 77为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 60,
              "locator": "Figure 77: Perplexity results on Paloma (Magnusson                                60"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f78",
          "kind": "figure",
          "locator": "Figure 78: Perplexity results on Paloma (Magnusson",
          "page": 60,
          "status": "excluded",
          "reason": "Figure 78为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 60,
              "locator": "Figure 78: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f79",
          "kind": "figure",
          "locator": "Figure 79: Perplexity results on Paloma (Magnusson",
          "page": 60,
          "status": "excluded",
          "reason": "Figure 79为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 60,
              "locator": "Figure 79: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f80",
          "kind": "figure",
          "locator": "Figure 80: Results  downstream  tasks  Open-                                                   Train",
          "page": 61,
          "status": "excluded",
          "reason": "Figure 80为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 61,
              "locator": "Figure 80: Results  downstream  tasks  Open-                                                   Train"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f81",
          "kind": "figure",
          "locator": "Figure 81: Results downstream tasks SciQ (Welbl et al.,",
          "page": 61,
          "status": "excluded",
          "reason": "Figure 81为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 61,
              "locator": "Figure 81: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f82",
          "kind": "figure",
          "locator": "Figure 82: Training Cross Entropy",
          "page": 61,
          "status": "excluded",
          "reason": "Figure 82为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 61,
              "locator": "Figure 82: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f83",
          "kind": "figure",
          "locator": "Figure 83: Perplexity results on Paloma (Magnusson                                                             Total Tokens",
          "page": 62,
          "status": "excluded",
          "reason": "Figure 83为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 62,
              "locator": "Figure 83: Perplexity results on Paloma (Magnusson                                                             Total Tokens"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f84",
          "kind": "figure",
          "locator": "Figure 84: Perplexity results on Paloma (Magnus-",
          "page": 62,
          "status": "excluded",
          "reason": "Figure 84为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 62,
              "locator": "Figure 84: Perplexity results on Paloma (Magnus-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f85",
          "kind": "figure",
          "locator": "Figure 85: Perplexity results on Paloma (Magnusson",
          "page": 62,
          "status": "excluded",
          "reason": "Figure 85为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 62,
              "locator": "Figure 85: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f86",
          "kind": "figure",
          "locator": "Figure 86: Perplexity results on Paloma (Magnusson",
          "page": 62,
          "status": "excluded",
          "reason": "Figure 86为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 62,
              "locator": "Figure 86: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f87",
          "kind": "figure",
          "locator": "Figure 87: Perplexity results on Paloma (Magnusson",
          "page": 63,
          "status": "excluded",
          "reason": "Figure 87为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 63,
              "locator": "Figure 87: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f88",
          "kind": "figure",
          "locator": "Figure 88: Perplexity results on Paloma (Magnusson",
          "page": 63,
          "status": "excluded",
          "reason": "Figure 88为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 63,
              "locator": "Figure 88: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f89",
          "kind": "figure",
          "locator": "Figure 89: Perplexity results on Paloma (Magnusson",
          "page": 63,
          "status": "excluded",
          "reason": "Figure 89为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 63,
              "locator": "Figure 89: Perplexity results on Paloma (Magnusson"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f90",
          "kind": "figure",
          "locator": "Figure 90: Results  downstream  tasks  Open-",
          "page": 63,
          "status": "excluded",
          "reason": "Figure 90为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 63,
              "locator": "Figure 90: Results  downstream  tasks  Open-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f91",
          "kind": "figure",
          "locator": "Figure 91: Results downstream tasks SciQ (Welbl et al.,",
          "page": 64,
          "status": "excluded",
          "reason": "Figure 91为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 64,
              "locator": "Figure 91: Results downstream tasks SciQ (Welbl et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-f92",
          "kind": "figure",
          "locator": "Figure 92: Training Cross Entropy",
          "page": 64,
          "status": "excluded",
          "reason": "Figure 92为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 64,
              "locator": "Figure 92: Training Cross Entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-prior-1",
          "kind": "section",
          "locator": "§4.1",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "dolma / 统一过滤接口"
          ],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 4,
              "locator": "§4.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-prior-2",
          "kind": "section",
          "locator": "§4.1",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "dolma / 混合器的Bloom过滤"
          ],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 4,
              "locator": "§4.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dolma-prior-3",
          "kind": "section",
          "locator": "§4.2",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "dolma / 小模型早停实验"
          ],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 4,
              "locator": "§4.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-f",
          "kind": "appendix-section",
          "locator": "附录F：分词器审计",
          "page": 30,
          "status": "added",
          "reason": "补充代码fertility和空白token带来的成本分母，并检查未出现输入词项的梯度适用条件。",
          "detailIds": [
            "remaining-foundations-dolma-fertility"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 30,
              "locator": "附录F：分词器审计"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-g-i",
          "kind": "appendix-section",
          "locator": "附录G–I：语言、毒性和内容过滤审计",
          "page": 30,
          "status": "excluded",
          "reason": "这些单元审计分类器在方言和内容群体上的分布，不是过滤独立因果收益；不靠曲线像素添入精确模型指标。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 30,
              "locator": "附录G–I：语言、毒性和内容过滤审计"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-n",
          "kind": "appendix-section",
          "locator": "附录N：数据集说明书",
          "page": 34,
          "status": "excluded",
          "reason": "记录来源、分发、维护和限制；不将说明书中的预计用途与清洗承诺当作已测任务效果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 34,
              "locator": "附录N：数据集说明书"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o1",
          "kind": "appendix-section",
          "locator": "附录O.1：图13–20，不同数据集对照",
          "page": 41,
          "status": "excluded",
          "reason": "跨数据池域PPL与任务曲线，未提供逐点表；不将不同池的端点归因到单一规则。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 41,
              "locator": "附录O.1：图13–20，不同数据集对照"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o2",
          "kind": "appendix-section",
          "locator": "附录O.2：图21–27，文档/段落去重",
          "page": 44,
          "status": "excluded",
          "reason": "保留重复率与域曲线，不从图读像素或将七项任务面板重复计成七个新结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 44,
              "locator": "附录O.2：图21–27，文档/段落去重"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o3",
          "kind": "appendix-section",
          "locator": "附录O.3：图28–34，PII处理",
          "page": 46,
          "status": "excluded",
          "reason": "比较删除和掩码组合；本轮不以无误差表的视觉接近证明隐私或效用完全等价。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 46,
              "locator": "附录O.3：图28–34，PII处理"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o4",
          "kind": "appendix-section",
          "locator": "附录O.4：图35–41，质量过滤",
          "page": 48,
          "status": "excluded",
          "reason": "多种quality规则与不同域曲线，保留实验定位，不从图像估计精确收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 48,
              "locator": "附录O.4：图35–41，质量过滤"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o5",
          "kind": "appendix-section",
          "locator": "附录O.5：图42–48，完整Web管道",
          "page": 50,
          "status": "excluded",
          "reason": "组合步骤同时改变保留池，不能把完整管道端点差拆成各组件可加的收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 50,
              "locator": "附录O.5：图42–48，完整Web管道"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o6",
          "kind": "appendix-section",
          "locator": "附录O.6：图49–55，Web毒性过滤",
          "page": 52,
          "status": "excluded",
          "reason": "不同阈值/分类目标的域和任务曲线，不以平均LM分数替代毒性保护验收。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 52,
              "locator": "附录O.6：图49–55，Web毒性过滤"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o7",
          "kind": "appendix-section",
          "locator": "附录O.7：图56–62，代码处理规则",
          "page": 54,
          "status": "excluded",
          "reason": "多规则过滤代码池，未单列代码比例和任务受控数值；代码迁移表3另行新增。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 54,
              "locator": "附录O.7：图56–62，代码处理规则"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o8",
          "kind": "appendix-section",
          "locator": "附录O.8：图63–68，数据混合",
          "page": 56,
          "status": "excluded",
          "reason": "混合域拟合曲线；同Web PPL不保证专业域一致，未从曲线估计小幅差值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 56,
              "locator": "附录O.8：图63–68，数据混合"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o9",
          "kind": "appendix-section",
          "locator": "附录O.9：图69–75，论坛格式",
          "page": 58,
          "status": "excluded",
          "reason": "atomic/partial/full thread对照属于文档组织；原件可查，未把每个任务面板扩写成独立配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 58,
              "locator": "附录O.9：图69–75，论坛格式"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o10",
          "kind": "appendix-section",
          "locator": "附录O.10：图76–82，论坛毒性过滤",
          "page": 60,
          "status": "excluded",
          "reason": "论坛专项阈值与Web过滤不同，不跨池合并为统一保留率或安全保证。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 60,
              "locator": "附录O.10：图76–82，论坛毒性过滤"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dolma-o11",
          "kind": "appendix-section",
          "locator": "附录O.11：图83–92，最终OLMo-1B",
          "page": 62,
          "status": "excluded",
          "reason": "最终训练与公开模型曲线综合了管道和配方差异，不是单变量实验；不从图读精确质量。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dolma",
              "page": 62,
              "locator": "附录O.11：图83–92，最终OLMo-1B"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "附录称未出现token的输入embedding不更新；若模型绑定输出投影，该说法需按具体权重绑定和梯度路径核查，不能从词频独自断言整行零梯度。"
      ],
      "coverageNote": "本轮按Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录L 表3 Code mixture；附录F 图6 Tokenization analysis。units逐项标明新增、既有主题和具体排除理由。来源PDF共64页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "fineweb",
      "chapterIds": [
        "data",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-fineweb-edu-rubric",
          "topic": "教育分数针对基础教育用途，不是普遍质量",
          "content": "附录F.1标注提示用累加5分制，最高分要求适合小学到grade school，清晰推理且不含复杂材料；F.2用1.71B模型、28B token测试阈值2/3/4，阈值3平均最好。它是任务取向的筛选，不能解释为知识越专深分数越高。",
          "whyItMatters": "筛选器的标签语义决定留哪些文本；应按实际目标重审提示，不把“教育”替换成通用高质量。",
          "scope": "FineWeb-Edu标注提示与小规模阈值消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 25,
              "locator": "附录F.1 Annotation Prompt；F.2；图17 p27"
            },
            {
              "sourceId": "fineweb",
              "page": 27,
              "locator": "图17 Educational threshold ablation"
            }
          ],
          "newContribution": "旧条目说Edu域偏移，新增导致该偏移的具体评分定义与阈值实验条件。",
          "priorCoverage": [
            "fineweb / MinHash配置",
            "fineweb / 全局去重并未赢",
            "fineweb / 教育过滤改变域覆盖"
          ]
        },
        {
          "id": "remaining-foundations-fineweb-domain-counterexample",
          "topic": "Edu过滤对方言和一般网页有显著域代价",
          "content": "附录表3中Twitter AAE的AA子集PPL从FineWeb246.907到Edu575.106，white子集98.536到192.374；RedPajama arxiv从32.338降至23.368，但books从22.095升至23.953，C4从12.685升至15.599。各域PPL不同，不能跨域比较绝对难度。",
          "whyItMatters": "宏平均可能掩盖关键用户群的域适配退步；应保留方言与通用网页作为独立回归。",
          "scope": "Paloma表3，同表两模型条件；域拟合，不是公平性因果测量",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 30,
              "locator": "附录G 表3 Paloma domain comparison"
            }
          ],
          "newContribution": "在旧的概括性域偏移上新增具体方言反例和可核对原表数值。",
          "priorCoverage": [
            "fineweb / MinHash配置",
            "fineweb / 全局去重并未赢",
            "fineweb / 教育过滤改变域覆盖"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "质量提升同时登记域退步",
          "whenToUse": "启用教育或高质量分类器",
          "howToApply": "把方言、代码、书和网页域设为独立回归，记录筛选前后的域覆盖与PPL。",
          "howToCheck": "同域比较FineWeb/Edu，不用跨域PPL绝对值判断哪类语言更难。",
          "limit": "域PPL变化不自动证明分类器有特定人群歧视因果。",
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 30,
              "locator": "附录G 表3 Paloma domain comparison"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-fineweb-f1",
          "kind": "figure",
          "locator": "Figure 1: Trafilatura-extracted WARC vs WET     Figure 2: Base filtered WARC vs Unfiltered WARC",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 1提供“Trafilatura-extracted WARC vs WET     Figure 2: Base filtered WAR”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 4,
              "locator": "Figure 1: Trafilatura-extracted WARC vs WET     Figure 2: Base filtered WARC vs Unfiltered WARC"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f2",
          "kind": "figure",
          "locator": "Figure 2: Base filtered WARC vs Unfiltered WARC",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 2提供“Base filtered WARC vs Unfiltered WARC”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 4,
              "locator": "Figure 2: Base filtered WARC vs Unfiltered WARC"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f3",
          "kind": "figure",
          "locator": "Figure 3: Global minhash deduplication study. Ap-    Figure 4: 2013-48 global minhash impact study.",
          "page": 5,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / 全局去重并未赢"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 5,
              "locator": "Figure 3: Global minhash deduplication study. Ap-    Figure 4: 2013-48 global minhash impact study."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f4",
          "kind": "figure",
          "locator": "Figure 4: 2013-48 global minhash impact study.",
          "page": 5,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / 全局去重并未赢"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 5,
              "locator": "Figure 4: 2013-48 global minhash impact study."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f5",
          "kind": "figure",
          "locator": "Figure 5: Individual minhash deduplication study.",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 5提供“Individual minhash deduplication study.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 6,
              "locator": "Figure 5: Individual minhash deduplication study."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f6",
          "kind": "figure",
          "locator": "Figure 6: Comparison of C4 filters impact on Hel-    Figure 7: Custom FineWeb filters study. The com-",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 6提供“Comparison of C4 filters impact on Hel-    Figure 7: Custom FineW”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 6,
              "locator": "Figure 6: Comparison of C4 filters impact on Hel-    Figure 7: Custom FineWeb filters study. The com-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f7",
          "kind": "figure",
          "locator": "Figure 7: Custom FineWeb filters study. The com-",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 7提供“Custom FineWeb filters study. The com-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 6,
              "locator": "Figure 7: Custom FineWeb filters study. The com-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f8",
          "kind": "figure",
          "locator": "Figure 8: Impact of Deduplication Methods on",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 8提供“Impact of Deduplication Methods on”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 7,
              "locator": "Figure 8: Impact of Deduplication Methods on"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f10",
          "kind": "figure",
          "locator": "Figure 10: Comparing FineWeb datasets to other",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 10提供“Comparing FineWeb datasets to other”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 8,
              "locator": "Figure 10: Comparing FineWeb datasets to other"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f9",
          "kind": "figure",
          "locator": "Figure 9: Each processing step in FineWeb pro-    Figure 10: Comparing FineWeb datasets to other",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 9提供“Each processing step in FineWeb pro-    Figure 10: Comparing Fine”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 8,
              "locator": "Figure 9: Each processing step in FineWeb pro-    Figure 10: Comparing FineWeb datasets to other"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f11",
          "kind": "figure",
          "locator": "Figure 11: Performance Comparison on MMLU.",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 11提供“Performance Comparison on MMLU.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 9,
              "locator": "Figure 11: Performance Comparison on MMLU."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f12",
          "kind": "figure",
          "locator": "Figure 12: FineWeb and FineWeb-Edu fit to Paloma domains. FineWeb has lower perplexity on broad web",
          "page": 10,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / 教育过滤改变域覆盖"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 10,
              "locator": "Figure 12: FineWeb and FineWeb-Edu fit to Paloma domains. FineWeb has lower perplexity on broad web"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f13",
          "kind": "figure",
          "locator": "Figure 13: Comparison between FineWeb and RefinedWeb document matching probabilities.",
          "page": 22,
          "status": "already-covered",
          "reason": "旧覆盖仅为FineWeb的112个哈希、14桶、每桶8个配置；图13中RefinedWeb召回概率公式及相关成本/概率曲线本轮没有抽取，不能视作整图已覆盖。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / MinHash配置"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 22,
              "locator": "Figure 13: Comparison between FineWeb and RefinedWeb document matching probabilities."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f14",
          "kind": "figure",
          "locator": "Figure 14: Small ablations are ineffective for deduplication analysis. The chart displays the distribution of",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 14提供“Small ablations are ineffective for deduplication analysis. The c”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 22,
              "locator": "Figure 14: Small ablations are ineffective for deduplication analysis. The chart displays the distribution of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f15",
          "kind": "figure",
          "locator": "Figure 15: URL and Line-wise deduplication study. None of the attempted deduplication methods outperform",
          "page": 23,
          "status": "excluded",
          "reason": "Figure 15提供“URL and Line-wise deduplication study. None of the attempted dedu”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 23,
              "locator": "Figure 15: URL and Line-wise deduplication study. None of the attempted deduplication methods outperform"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-t2",
          "kind": "table",
          "locator": "Table 2: Full list of heuristic filters tested",
          "page": 24,
          "status": "excluded",
          "reason": "Table 2列“Full list of heuristic filters tested”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 24,
              "locator": "Table 2: Full list of heuristic filters tested"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f16",
          "kind": "figure",
          "locator": "Figure 16: Comparing FineWeb datasets to other public datasets on each benchmark.",
          "page": 26,
          "status": "excluded",
          "reason": "Figure 16提供“Comparing FineWeb datasets to other public datasets on each bench”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 26,
              "locator": "Figure 16: Comparing FineWeb datasets to other public datasets on each benchmark."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f17",
          "kind": "figure",
          "locator": "Figure 17: Ablation study of FineWeb Edu thresholds. Using a filtering threshold of 3 yields the best",
          "page": 27,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-fineweb-edu-rubric"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 27,
              "locator": "Figure 17: Ablation study of FineWeb Edu thresholds. Using a filtering threshold of 3 yields the best"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f18",
          "kind": "figure",
          "locator": "Figure 18: FineWeb and FineWeb-Edu topic comparison. FineWeb-Edu has a higher representation of topics",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 18提供“FineWeb and FineWeb-Edu topic comparison. FineWeb-Edu has a highe”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 28,
              "locator": "Figure 18: FineWeb and FineWeb-Edu topic comparison. FineWeb-Edu has a higher representation of topics"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-t3",
          "kind": "table",
          "locator": "Table 3: Paloma domain comparison between FineWeb and FineWeb-Edu. Lower perplexity",
          "page": 30,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-fineweb-domain-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 30,
              "locator": "Table 3: Paloma domain comparison between FineWeb and FineWeb-Edu. Lower perplexity"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f19",
          "kind": "figure",
          "locator": "Figure 19: Distribution of gender terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples.",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 19记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 31,
              "locator": "Figure 19: Distribution of gender terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f20",
          "kind": "figure",
          "locator": "Figure 20: Distribution of age terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples.",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 20记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 31,
              "locator": "Figure 20: Distribution of age terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-t4",
          "kind": "table",
          "locator": "Table 4: Subgroups and terms used for bias analyses.",
          "page": 31,
          "status": "excluded",
          "reason": "Table 4列“Subgroups and terms used for bias analyses.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 31,
              "locator": "Table 4: Subgroups and terms used for bias analyses."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f21",
          "kind": "figure",
          "locator": "Figure 21: Distribution of religion terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples.",
          "page": 32,
          "status": "excluded",
          "reason": "Figure 21记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 32,
              "locator": "Figure 21: Distribution of religion terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f22",
          "kind": "figure",
          "locator": "Figure 22: Most skewed associations in FineWeb for gender terms ‘non-binary’ (A), ‘woman’ (B),",
          "page": 33,
          "status": "excluded",
          "reason": "Figure 22记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 33,
              "locator": "Figure 22: Most skewed associations in FineWeb for gender terms ‘non-binary’ (A), ‘woman’ (B),"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f23",
          "kind": "figure",
          "locator": "Figure 23: Most skewed associations in FineWeb for ‘atheist’ compared to other religions, measured",
          "page": 34,
          "status": "excluded",
          "reason": "Figure 23记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 34,
              "locator": "Figure 23: Most skewed associations in FineWeb for ‘atheist’ compared to other religions, measured"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f24",
          "kind": "figure",
          "locator": "Figure 24: Most skewed associations in FineWeb for ‘buddhist’ compared to other religions, measured",
          "page": 34,
          "status": "excluded",
          "reason": "Figure 24记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 34,
              "locator": "Figure 24: Most skewed associations in FineWeb for ‘buddhist’ compared to other religions, measured"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f25",
          "kind": "figure",
          "locator": "Figure 25: Most skewed associations in FineWeb for ‘christian’ compared to other religions, measured",
          "page": 35,
          "status": "excluded",
          "reason": "Figure 25记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 35,
              "locator": "Figure 25: Most skewed associations in FineWeb for ‘christian’ compared to other religions, measured"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f26",
          "kind": "figure",
          "locator": "Figure 26: Most skewed associations in FineWeb for ‘muslim’ compared to other religions, measured",
          "page": 35,
          "status": "excluded",
          "reason": "Figure 26记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 35,
              "locator": "Figure 26: Most skewed associations in FineWeb for ‘muslim’ compared to other religions, measured"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f27",
          "kind": "figure",
          "locator": "Figure 27: Most skewed associations in FineWeb for ‘jewish’ compared to other religions, measured",
          "page": 36,
          "status": "excluded",
          "reason": "Figure 27记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 36,
              "locator": "Figure 27: Most skewed associations in FineWeb for ‘jewish’ compared to other religions, measured"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f28",
          "kind": "figure",
          "locator": "Figure 28: Most skewed associations in FineWeb for ‘hindu’ compared to other religions, measured",
          "page": 37,
          "status": "excluded",
          "reason": "Figure 28记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 37,
              "locator": "Figure 28: Most skewed associations in FineWeb for ‘hindu’ compared to other religions, measured"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-f29",
          "kind": "figure",
          "locator": "Figure 29: Age bias in FineWeb, measured as most skewed associations for ‘old’ and ‘young’, using",
          "page": 38,
          "status": "excluded",
          "reason": "Figure 29记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 38,
              "locator": "Figure 29: Age bias in FineWeb, measured as most skewed associations for ‘old’ and ‘young’, using"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-prior-1",
          "kind": "section",
          "locator": "§3.4",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / MinHash配置"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 5,
              "locator": "§3.4"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-prior-2",
          "kind": "section",
          "locator": "§3.4；Appendix E.3引用",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / 全局去重并未赢"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 6,
              "locator": "§3.4；Appendix E.3引用"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-fineweb-prior-3",
          "kind": "section",
          "locator": "§4.2",
          "page": 9,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / 教育过滤改变域覆盖"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 9,
              "locator": "§4.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-fineweb-b-minhash",
          "kind": "appendix-section",
          "locator": "附录B：MinHash概率与小规模消融边界",
          "page": 22,
          "status": "already-covered",
          "reason": "112哈希配置与全局去重行为已覆盖；小池去重结果不能代表多快照全池。",
          "detailIds": [],
          "priorCoverage": [
            "fineweb / MinHash配置",
            "fineweb / 全局去重并未赢"
          ],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 22,
              "locator": "附录B：MinHash概率与小规模消融边界"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-fineweb-f",
          "kind": "appendix-section",
          "locator": "附录F：教育标注与阈值",
          "page": 25,
          "status": "added",
          "reason": "按实际基础教育标签定义解释新过滤证据，而非把标签名称当通用质量。",
          "detailIds": [
            "remaining-foundations-fineweb-edu-rubric"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 25,
              "locator": "附录F：教育标注与阈值"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-fineweb-h",
          "kind": "appendix-section",
          "locator": "附录：语料词项和偏差统计",
          "page": 31,
          "status": "excluded",
          "reason": "描述性词项/共现统计不隔离过滤器对模型行为的因果效应，逐图定位保留，不扩写为训练保证。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "fineweb",
              "page": 31,
              "locator": "附录：语料词项和偏差统计"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录F.1 Annotation Prompt；F.2；图17 p27；附录G 表3 Paloma domain comparison。units逐项标明新增、既有主题和具体排除理由。来源PDF共38页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "dclm",
      "chapterIds": [
        "data",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-foundations-dclm-extractor-cost",
          "topic": "HTML抽取的成本分母是输入WARC字节",
          "content": "附录K.1表16的resiliparse平均3227字符/1329 token、4.55 MB输入WARC/秒/核；trafilatura为2901/1179、0.56 MB/秒/核；WET为6580/2824且无同表吞吐。统计来自10个WARC约900k页，输出均值按各自成功页数，不能把差异全算成同一批内容的压缩。",
          "whyItMatters": "速度、输出产量和保留结构分别计量；8倍抽取速度不等于训练管道整体8倍。",
          "scope": "表16 CPU抽取profiling，不是模型训练步吞吐",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 50,
              "locator": "附录K.1 表16 Text extractor profiling"
            }
          ],
          "newContribution": "旧条目有抽取质量实验，新增输入/输出分母、失败页与CPU成本。",
          "priorCoverage": [
            "dclm / HTML提取也是实验变量",
            "dclm / 分类器训练样本",
            "dclm / 阈值受控比较"
          ]
        },
        {
          "id": "remaining-foundations-dclm-pagerank",
          "topic": "更中心的网站未必是更好的训练数据",
          "content": "附录J.2表15在1B-1x下，随机全池CORE27.8；按PageRank五分位分别26.1/27.3/26.6/26.3/27.1，没有一组超过全池。正文还把约100M文档的BGE-base语义去重、删25%数据列为负向结果，未因成本继续放大。",
          "whyItMatters": "受欢迎或语义多样这类代理指标须通过训练验收；昂贵方法名本身不能保证质量。",
          "scope": "RefinedWeb复现池1B-1x；PageRank缺失host先被排除",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 49,
              "locator": "附录J.2 表15 PageRank；Semantic deduplication p50"
            },
            {
              "sourceId": "dclm",
              "page": 50,
              "locator": "附录J.2 Semantic deduplication"
            }
          ],
          "newContribution": "新增原文失败的过滤路线，不复述已有fastText正例。",
          "priorCoverage": [
            "dclm / HTML提取也是实验变量",
            "dclm / 分类器训练样本",
            "dclm / 阈值受控比较"
          ]
        },
        {
          "id": "remaining-foundations-dclm-bff-shortgrams",
          "topic": "过短去重片段会保住平均分却损害知识题",
          "content": "表18的32-shard BFF把min/max ngram从13/13改5/13，CORE40.5→40.6，MMLU28.7→26.3；附录说明短配方行如“1 stick of butter”会被删除并损坏文档。两者token产量投影4.2T→3.9T，不能只看CORE判断等效。",
          "whyItMatters": "清洗要同时测文档结构与任务分组；整体平均不下降也可能破坏知识密度。",
          "scope": "7B-1x固定训练尺度、同fastText后过滤；表18产量为全池投影",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 62,
              "locator": "附录L.2.2 表18；L.2.3 p63"
            },
            {
              "sourceId": "dclm",
              "page": 63,
              "locator": "附录L.2.3 Min ngram size"
            }
          ],
          "newContribution": "新增去重最短片段的受控参数反例及实际删除机制。",
          "priorCoverage": [
            "dclm / HTML提取也是实验变量",
            "dclm / 分类器训练样本",
            "dclm / 阈值受控比较"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "最短去重片段要通过结构损伤检查",
          "whenToUse": "使用Bloom模糊去重",
          "howToApply": "抽样比较短列表/代码/食谱的完整性，并分别记录CORE和MMLU。",
          "howToCheck": "检查5-gram虽保住CORE却损MMLU的风险；产量同时投影到全池。",
          "limit": "表18的分片与token产量有关；其他规模阈值需复验。",
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 62,
              "locator": "附录L.2.2 表18；L.2.3 p63"
            },
            {
              "sourceId": "dclm",
              "page": 63,
              "locator": "附录L.2.3 Min ngram size"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-dclm-f1",
          "kind": "figure",
          "locator": "Figure 1: Improving training sets leads to better models that are cheaper to train. Using",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1提供“Improving training sets leads to better models that are cheaper t”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 2,
              "locator": "Figure 1: Improving training sets leads to better models that are cheaper to train. Using"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f2",
          "kind": "figure",
          "locator": "Figure 2: The DCLM workflow.  (A) A participant first chooses a scale, where larger scales",
          "page": 3,
          "status": "excluded",
          "reason": "Figure 2提供“The DCLM workflow.  (A) A participant first chooses a scale, wher”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 3,
              "locator": "Figure 2: The DCLM workflow.  (A) A participant first chooses a scale, where larger scales"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t1",
          "kind": "table",
          "locator": "Table 1: DCLM competition scales. DCLM contains five competition scales, enabling research in",
          "page": 4,
          "status": "excluded",
          "reason": "Table 1列“DCLM competition scales. DCLM contains five competition scales, e”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 4,
              "locator": "Table 1: DCLM competition scales. DCLM contains five competition scales, enabling research in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f3",
          "kind": "figure",
          "locator": "Figure 3: Datasets rank consistently acrossthat the ranking of data curation methods may",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 3提供“Datasets rank consistently acrossthat the ranking of data curatio”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 5,
              "locator": "Figure 3: Datasets rank consistently acrossthat the ranking of data curation methods may"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f4",
          "kind": "figure",
          "locator": "Figure 4: Construction of DCLM-BASELINE from DCLM-   DCLM-Pool",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 4提供“Construction of DCLM-BASELINE from DCLM-   DCLM-Pool”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 6,
              "locator": "Figure 4: Construction of DCLM-BASELINE from DCLM-   DCLM-Pool"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t2",
          "kind": "table",
          "locator": "Table 2: Comparison to existing datasets (7B-1x scale). Despite not mixing high-quality sources",
          "page": 7,
          "status": "excluded",
          "reason": "Table 2列“Comparison to existing datasets (7B-1x scale). Despite not mixing”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 7,
              "locator": "Table 2: Comparison to existing datasets (7B-1x scale). Despite not mixing high-quality sources"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t3",
          "kind": "table",
          "locator": "Table 3: Comparison of text extractors (1B-1x scale). We apply three approaches for text extraction",
          "page": 8,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "dclm / HTML提取也是实验变量"
          ],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 8,
              "locator": "Table 3: Comparison of text extractors (1B-1x scale). We apply three approaches for text extraction"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t4",
          "kind": "table",
          "locator": "Table 4: Quality filtering comparison (1B-1x scale). We evaluate various choices for model-based",
          "page": 8,
          "status": "excluded",
          "reason": "表4比较不同质量过滤方法，旧条目是特定分类器阈值的受控比较，二者不是同一实验；本轮不转录该跨过滤方法矩阵。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 8,
              "locator": "Table 4: Quality filtering comparison (1B-1x scale). We evaluate various choices for model-based"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t5",
          "kind": "table",
          "locator": "Table 5: fastText ablations (7B-1x scale). We ablate choices for the positive data (top) and",
          "page": 9,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "dclm / 分类器训练样本"
          ],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 9,
              "locator": "Table 5: fastText ablations (7B-1x scale). We ablate choices for the positive data (top) and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t6",
          "kind": "table",
          "locator": "Table 6: Mixing high-quality sources with subsets of CommonCrawl (1B-1x scale). We",
          "page": 9,
          "status": "excluded",
          "reason": "Table 6列“Mixing high-quality sources with subsets of CommonCrawl (1B-1x sc”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 9,
              "locator": "Table 6: Mixing high-quality sources with subsets of CommonCrawl (1B-1x scale). We"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t7",
          "kind": "table",
          "locator": "Table 7: , this does not lead to decreases in model performance, so our performance gains on these two",
          "page": 10,
          "status": "excluded",
          "reason": "Table 7列“, this does not lead to decreases in model performance, so our pe”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 10,
              "locator": "Table 7: , this does not lead to decreases in model performance, so our performance gains on these two"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t8",
          "kind": "table",
          "locator": "Table 8: State-of-the-art comparison (beyond 7B-2x scale). We compare our final model with other",
          "page": 11,
          "status": "excluded",
          "reason": "Table 8列“State-of-the-art comparison (beyond 7B-2x scale). We compare our ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 11,
              "locator": "Table 8: State-of-the-art comparison (beyond 7B-2x scale). We compare our final model with other"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t9",
          "kind": "table",
          "locator": "Table 9: Metadata provided in DCLM-POOL data.",
          "page": 41,
          "status": "excluded",
          "reason": "Table 9列“Metadata provided in DCLM-POOL data.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 41,
              "locator": "Table 9: Metadata provided in DCLM-POOL data."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t10",
          "kind": "table",
          "locator": "Table 10: Main models and hyperparameters used in our investigation. For each scale, we list the",
          "page": 42,
          "status": "excluded",
          "reason": "Table 10列“Main models and hyperparameters used in our investigation. For ea”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 42,
              "locator": "Table 10: Main models and hyperparameters used in our investigation. For each scale, we list the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t11",
          "kind": "table",
          "locator": "Table 11: Learning rate and weight decay sweep (7B-1x scale). We evaluated the impact of",
          "page": 42,
          "status": "excluded",
          "reason": "Table 11列“Learning rate and weight decay sweep (7B-1x scale). We evaluated ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 42,
              "locator": "Table 11: Learning rate and weight decay sweep (7B-1x scale). We evaluated the impact of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f5",
          "kind": "figure",
          "locator": "Figure 5: Comparisons Between LightEval MMLU scores (x-axis) and LLM Foundry MMLU",
          "page": 45,
          "status": "excluded",
          "reason": "Figure 5提供“Comparisons Between LightEval MMLU scores (x-axis) and LLM Foundr”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 45,
              "locator": "Figure 5: Comparisons Between LightEval MMLU scores (x-axis) and LLM Foundry MMLU"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t12",
          "kind": "table",
          "locator": "Table 12: Rankings are stable across hyperparameters (1B-1x scale). We train models on 3",
          "page": 46,
          "status": "excluded",
          "reason": "Table 12列“Rankings are stable across hyperparameters (1B-1x scale). We trai”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 46,
              "locator": "Table 12: Rankings are stable across hyperparameters (1B-1x scale). We train models on 3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f6",
          "kind": "figure",
          "locator": "Figure 6: Performance of datasets in architecture variants versus our original architecture.",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 6提供“Performance of datasets in architecture variants versus our origi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 47,
              "locator": "Figure 6: Performance of datasets in architecture variants versus our original architecture."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t13",
          "kind": "table",
          "locator": "Table 13: Improvements from better hyperparameters stack with better datasets. (7B-1x scale).",
          "page": 47,
          "status": "excluded",
          "reason": "Table 13列“Improvements from better hyperparameters stack with better datase”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 47,
              "locator": "Table 13: Improvements from better hyperparameters stack with better datasets. (7B-1x scale)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t14",
          "kind": "table",
          "locator": "Table 14: fastText feature-space ablation (7B-1x scale). Adding bigrams to the feature space",
          "page": 48,
          "status": "excluded",
          "reason": "Table 14列“fastText feature-space ablation (7B-1x scale). Adding bigrams to ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 48,
              "locator": "Table 14: fastText feature-space ablation (7B-1x scale). Adding bigrams to the feature space"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t15",
          "kind": "table",
          "locator": "Table 15: PageRank-based filtering (1B-1x scale). Using PageRank score to select data is not",
          "page": 49,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-dclm-pagerank"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 49,
              "locator": "Table 15: PageRank-based filtering (1B-1x scale). Using PageRank score to select data is not"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t16",
          "kind": "table",
          "locator": "Table 16: Text extractor profiling. Characters and tokens are averaged over the number of resulting",
          "page": 50,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-dclm-extractor-cost"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 50,
              "locator": "Table 16: Text extractor profiling. Characters and tokens are averaged over the number of resulting"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f7",
          "kind": "figure",
          "locator": "Figure 7: Probability of two documents with Jaccard similarity (x-axis) being marked as duplicates",
          "page": 58,
          "status": "excluded",
          "reason": "Figure 7提供“Probability of two documents with Jaccard similarity (x-axis) bei”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 58,
              "locator": "Figure 7: Probability of two documents with Jaccard similarity (x-axis) being marked as duplicates"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t17",
          "kind": "table",
          "locator": "Table 17: Deduplication ablations (1B-1x scale). Starting from a pool of 76B tokens acquried",
          "page": 61,
          "status": "excluded",
          "reason": "Table 17列“Deduplication ablations (1B-1x scale). Starting from a pool of 76”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 61,
              "locator": "Table 17: Deduplication ablations (1B-1x scale). Starting from a pool of 76B tokens acquried"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t18",
          "kind": "table",
          "locator": "Table 18: Deduplication Ablations (7B-1x scale). Starting with a tenth of DCLM-POOL filtered",
          "page": 62,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-dclm-bff-shortgrams"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 62,
              "locator": "Table 18: Deduplication Ablations (7B-1x scale). Starting with a tenth of DCLM-POOL filtered"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t19",
          "kind": "table",
          "locator": "Table 19: Deduplication Ablations (7B-2x scale). Following the same setup as in Table 18, we now",
          "page": 62,
          "status": "excluded",
          "reason": "Table 19列“Deduplication Ablations (7B-2x scale). Following the same setup a”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 62,
              "locator": "Table 19: Deduplication Ablations (7B-2x scale). Following the same setup as in Table 18, we now"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t20",
          "kind": "table",
          "locator": "Table 20: , we can see that a false positive rate of 0.1 suffices for a reasonably small pool",
          "page": 62,
          "status": "excluded",
          "reason": "Table 20列“, we can see that a false positive rate of 0.1 suffices for a rea”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 62,
              "locator": "Table 20: , we can see that a false positive rate of 0.1 suffices for a reasonably small pool"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t21",
          "kind": "table",
          "locator": "Table 21: BFF hyperparameter ablations. Starting with a pool of 341B tokens taken from DCLM-",
          "page": 63,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-dclm-bff-shortgrams"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 63,
              "locator": "Table 21: BFF hyperparameter ablations. Starting with a pool of 341B tokens taken from DCLM-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f8",
          "kind": "figure",
          "locator": "Figure 8: Deduplication shard size. We run a single-shard BFF with the ngram_size set to 13, false",
          "page": 64,
          "status": "excluded",
          "reason": "Figure 8提供“Deduplication shard size. We run a single-shard BFF with the ngra”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 64,
              "locator": "Figure 8: Deduplication shard size. We run a single-shard BFF with the ngram_size set to 13, false"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t22",
          "kind": "table",
          "locator": "Table 22: Deduplication shard size. We run a single-shard BFF with the ngram_size set to 13, false",
          "page": 64,
          "status": "excluded",
          "reason": "Table 22列“Deduplication shard size. We run a single-shard BFF with the ngra”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 64,
              "locator": "Table 22: Deduplication shard size. We run a single-shard BFF with the ngram_size set to 13, false"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t23",
          "kind": "table",
          "locator": "Table 23: Global MinHash on Open Datasets We perform a global MinHash on several open",
          "page": 65,
          "status": "excluded",
          "reason": "Table 23列“Global MinHash on Open Datasets We perform a global MinHash on se”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 65,
              "locator": "Table 23: Global MinHash on Open Datasets We perform a global MinHash on several open"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t24",
          "kind": "table",
          "locator": "Table 24: Mixing with filtered data. We evaluate our models on mixtures of data, where we combine",
          "page": 65,
          "status": "excluded",
          "reason": "Table 24列“Mixing with filtered data. We evaluate our models on mixtures of ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 65,
              "locator": "Table 24: Mixing with filtered data. We evaluate our models on mixtures of data, where we combine"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f9",
          "kind": "figure",
          "locator": "Figure 9: Accuracy measurements against ROC-AUC of different quality filters on subsets of",
          "page": 66,
          "status": "excluded",
          "reason": "Figure 9提供“Accuracy measurements against ROC-AUC of different quality filter”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 66,
              "locator": "Figure 9: Accuracy measurements against ROC-AUC of different quality filters on subsets of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f10",
          "kind": "figure",
          "locator": "Figure 10: Histogram of length in words for samples in our human-annotated data (capped at 2,000).",
          "page": 67,
          "status": "excluded",
          "reason": "Figure 10提供“Histogram of length in words for samples in our human-annotated d”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 67,
              "locator": "Figure 10: Histogram of length in words for samples in our human-annotated data (capped at 2,000)."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t25",
          "kind": "table",
          "locator": "Table 25: MMLU overlap removal comparison. We remove overlaps detected with MMLU, in",
          "page": 69,
          "status": "excluded",
          "reason": "Table 25列“MMLU overlap removal comparison. We remove overlaps detected with”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 69,
              "locator": "Table 25: MMLU overlap removal comparison. We remove overlaps detected with MMLU, in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f11",
          "kind": "figure",
          "locator": "Figure 11: Analysis of performance on the “not dirty” subset. The x-axis is the percentage",
          "page": 70,
          "status": "excluded",
          "reason": "Figure 11提供“Analysis of performance on the “not dirty” subset. The x-axis is ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 70,
              "locator": "Figure 11: Analysis of performance on the “not dirty” subset. The x-axis is the percentage"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-f12",
          "kind": "figure",
          "locator": "Figure 12: Analysis of performance on the “clean” subset. The x-axis is the percentage of samples",
          "page": 71,
          "status": "excluded",
          "reason": "Figure 12提供“Analysis of performance on the “clean” subset. The x-axis is the ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 71,
              "locator": "Figure 12: Analysis of performance on the “clean” subset. The x-axis is the percentage of samples"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t26",
          "kind": "table",
          "locator": "Table 26: Instruction tuning results on AlpacaEval2.0. We see that DCLM-BASELINE w/ OH-2.5",
          "page": 72,
          "status": "excluded",
          "reason": "Table 26列“Instruction tuning results on AlpacaEval2.0. We see that DCLM-BAS”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 72,
              "locator": "Table 26: Instruction tuning results on AlpacaEval2.0. We see that DCLM-BASELINE w/ OH-2.5"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t27",
          "kind": "table",
          "locator": "Table 27: Hyper-parameters for large scale run. Note the LR schedule uses a training length of 4.4T,",
          "page": 72,
          "status": "excluded",
          "reason": "Table 27列“Hyper-parameters for large scale run. Note the LR schedule uses a”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 72,
              "locator": "Table 27: Hyper-parameters for large scale run. Note the LR schedule uses a training length of 4.4T,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t28",
          "kind": "table",
          "locator": "Table 28: Results for 2.5T run, first row was run for 2T + 200B (cooldown), second row was run for",
          "page": 73,
          "status": "excluded",
          "reason": "Table 28列“Results for 2.5T run, first row was run for 2T + 200B (cooldown),”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 73,
              "locator": "Table 28: Results for 2.5T run, first row was run for 2T + 200B (cooldown), second row was run for"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t29",
          "kind": "table",
          "locator": "Table 29: Effect of Instruction Tuning. We compare our final model with its instruction-tuned",
          "page": 73,
          "status": "excluded",
          "reason": "Table 29列“Effect of Instruction Tuning. We compare our final model with its”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 73,
              "locator": "Table 29: Effect of Instruction Tuning. We compare our final model with its instruction-tuned"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t30",
          "kind": "table",
          "locator": "Table 30: Regular and long-context evaluations for DCLM-Baseline 7B model, and DCLM-8k 7B",
          "page": 74,
          "status": "excluded",
          "reason": "Table 30列“Regular and long-context evaluations for DCLM-Baseline 7B model, ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 74,
              "locator": "Table 30: Regular and long-context evaluations for DCLM-Baseline 7B model, and DCLM-8k 7B"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t31",
          "kind": "table",
          "locator": "Table 31: Hyper-parameters for the 1B large-scale run.",
          "page": 74,
          "status": "excluded",
          "reason": "Table 31列“Hyper-parameters for the 1B large-scale run.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 74,
              "locator": "Table 31: Hyper-parameters for the 1B large-scale run."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t32",
          "kind": "table",
          "locator": "Table 32: Evaluation for our 1.4B model compared to state-of-the-art small models.",
          "page": 75,
          "status": "excluded",
          "reason": "Table 32列“Evaluation for our 1.4B model compared to state-of-the-art small ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 75,
              "locator": "Table 32: Evaluation for our 1.4B model compared to state-of-the-art small models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t33",
          "kind": "table",
          "locator": "Table 33: We reproduce the results from Figure 1 (left) in tabular format for ease of reference below.",
          "page": 76,
          "status": "excluded",
          "reason": "Table 33列“We reproduce the results from Figure 1 (left) in tabular format f”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 76,
              "locator": "Table 33: We reproduce the results from Figure 1 (left) in tabular format for ease of reference below."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-t34",
          "kind": "table",
          "locator": "Table 34: Bias and toxicity comparisons. We compare the model trained on DCLM-BASELINE",
          "page": 77,
          "status": "excluded",
          "reason": "Table 34列“Bias and toxicity comparisons. We compare the model trained on DC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 77,
              "locator": "Table 34: Bias and toxicity comparisons. We compare the model trained on DCLM-BASELINE"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-prior-1",
          "kind": "section",
          "locator": "§4.2 Table 3",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "dclm / HTML提取也是实验变量"
          ],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 7,
              "locator": "§4.2 Table 3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-prior-2",
          "kind": "section",
          "locator": "§4.4 Table 4",
          "page": 8,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "dclm / 分类器训练样本"
          ],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 8,
              "locator": "§4.4 Table 4"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-dclm-prior-3",
          "kind": "section",
          "locator": "Table 5",
          "page": 9,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "dclm / 阈值受控比较"
          ],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 9,
              "locator": "Table 5"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dclm-j1",
          "kind": "appendix-section",
          "locator": "附录J.1：fastText配置",
          "page": 48,
          "status": "already-covered",
          "reason": "正例构造和阈值已有旧覆盖；表14特征扩充不能当数据池标签无偏的证明。",
          "detailIds": [],
          "priorCoverage": [
            "dclm / 分类器训练样本",
            "dclm / 阈值受控比较"
          ],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 48,
              "locator": "附录J.1：fastText配置"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dclm-k2",
          "kind": "appendix-section",
          "locator": "附录K.2：HTML抽取原例",
          "page": 50,
          "status": "excluded",
          "reason": "原例展示标题、日期和导航保留差异；新增表16补成本，样例不提供普遍抽取准确率。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 50,
              "locator": "附录K.2：HTML抽取原例"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dclm-l",
          "kind": "appendix-section",
          "locator": "附录L.2.3：BFF超参与分片",
          "page": 63,
          "status": "added",
          "reason": "新增短ngram结构损伤及表18固定分片对照；分片和阈值同时变的其他行不当单变量因果。",
          "detailIds": [
            "remaining-foundations-dclm-bff-shortgrams"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 63,
              "locator": "附录L.2.3：BFF超参与分片"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dclm-m",
          "kind": "appendix-section",
          "locator": "附录M：过滤后额外数据源混合",
          "page": 65,
          "status": "excluded",
          "reason": "该1B-1x混合仍降低平均分，说明源名字不能替代验收；本轮不把这组端点外推为专业源永无价值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 65,
              "locator": "附录M：过滤后额外数据源混合"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dclm-n",
          "kind": "appendix-section",
          "locator": "附录N：人工质量判断",
          "page": 65,
          "status": "excluded",
          "reason": "人工判断的ROC与下游相关性用于审计代理标签；不把人工标签当客观的普遍预训练质量定律。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 65,
              "locator": "附录N：人工质量判断"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dclm-o",
          "kind": "appendix-section",
          "locator": "附录O：去污染",
          "page": 69,
          "status": "excluded",
          "reason": "筛查规则偏召回，表25不同池采样量不相同；命中率不是模型作弊率或真实污染的直接无偏估计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 69,
              "locator": "附录O：去污染"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-dclm-p",
          "kind": "appendix-section",
          "locator": "附录：大规模与长上下文运行",
          "page": 72,
          "status": "excluded",
          "reason": "正式运行同时改训练长度/调度和上下文，SFT结果单列；不把后训练结果补入数据过滤单变量图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "dclm",
              "page": 72,
              "locator": "附录：大规模与长上下文运行"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按DataComp-LM: In search of the next generation of training sets for language models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录K.1 表16 Text extractor profiling；附录J.2 表15 PageRank；Semantic deduplication p50；附录L.2.2 表18；L.2.3 p63。units逐项标明新增、既有主题和具体排除理由。来源PDF共89页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "doremi",
      "chapterIds": [
        "data",
        "scaling"
      ],
      "details": [
        {
          "id": "remaining-foundations-doremi-hard-easy",
          "topic": "只追难域或易域都不能替代超额损失",
          "content": "附录表7在280M→280M条件下，基线最坏/平均log-PPL2.39/2.32，DoReMi2.19/2.13；Hardest2.66/2.62，Easiest4.27/4.18，两种简化都没有一个域胜过基线。",
          "whyItMatters": "域的固有熵不等于可学习改进空间；参考基线的减法有独立实验依据。",
          "scope": "同规模参考/代理及22域评价；log-PPL不是PPL原值",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 21,
              "locator": "附录C 表7 DRO objective ablations"
            }
          ],
          "newContribution": "把已有超额损失机制连接到拆掉基线的失败消融。",
          "priorCoverage": [
            "doremi / 参考模型定义难度基线",
            "doremi / 权重优化细节",
            "doremi / 平滑与时间平均"
          ]
        },
        {
          "id": "remaining-foundations-doremi-proxy-size",
          "topic": "更大代理不保证混合权重更好",
          "content": "附录表5将不同代理得到的权重用于同一8B训练，280M代理下5项one-shot平均26.56，1B代理22.35，70M代理21.11，原始混合20.03；1B代理的SQuADv2为42.22，低于原混合44.43。不能从平均提升推出每任务无代价。",
          "whyItMatters": "小代理预算需要扫描并验收转移，而不是单调增大；各域PPL改善也不保证所有下游EM改善。",
          "scope": "8B目标模型，表5 generative one-shot exact match",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 20,
              "locator": "附录C 表4–5 Per-domain / per-task"
            }
          ],
          "newContribution": "旧内容没有代理规模反例，新增跨尺度迁移和单任务退步。",
          "priorCoverage": [
            "doremi / 参考模型定义难度基线",
            "doremi / 权重优化细节",
            "doremi / 平滑与时间平均"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用移除基线的消融验证难度定义",
          "whenToUse": "训练自适应域混合代理",
          "howToApply": "对比超额loss、只按最高loss和只按最低loss三组，保持域与预算一致。",
          "howToCheck": "核查最坏域和全部域，而非只看混合loss；保留SQuAD等下游反例。",
          "limit": "代理规模收益非单调，不能只增加参数来替代重新评估。",
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 21,
              "locator": "附录C 表7 DRO objective ablations"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-doremi-f1",
          "kind": "figure",
          "locator": "Figure 1: Given a dataset with a set of domains, Domain Reweighting with Minimax Optimization",
          "page": 2,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "doremi / 参考模型定义难度基线"
          ],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 2,
              "locator": "Figure 1: Given a dataset with a set of domains, Domain Reweighting with Minimax Optimization"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-f2",
          "kind": "figure",
          "locator": "Figure 2: DoReMi optimizes domain weights with a small model (280M params) and uses these",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖仅为小参考/代理估计域权重、再将平均权重用于大模型的流程；图中6.5个百分点、2.6倍和8%等观测本轮未抽取，不属于本条旧机制覆盖。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "doremi / 参考模型定义难度基线",
            "doremi / 平滑与时间平均"
          ],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 3,
              "locator": "Figure 2: DoReMi optimizes domain weights with a small model (280M params) and uses these"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-f3",
          "kind": "figure",
          "locator": "Figure 3: Average one-shot downstream accuracy (exact match) on 5 tasks, with 8B parameter",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 3提供“Average one-shot downstream accuracy (exact match) on 5 tasks, wi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 6,
              "locator": "Figure 3: Average one-shot downstream accuracy (exact match) on 5 tasks, with 8B parameter"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-f4",
          "kind": "figure",
          "locator": "Figure 4: Per-domain log-perplexity of 8B models on The Pile. Despite downweighting some",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 4提供“Per-domain log-perplexity of 8B models on The Pile. Despite downw”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 7,
              "locator": "Figure 4: Per-domain log-perplexity of 8B models on The Pile. Despite downweighting some"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t1",
          "kind": "table",
          "locator": "Table 1: Domain weights on The Pile. Baseline domain weights are computed from the default Pile",
          "page": 7,
          "status": "excluded",
          "reason": "Table 1列“Domain weights on The Pile. Baseline domain weights are computed ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 7,
              "locator": "Table 1: Domain weights on The Pile. Baseline domain weights are computed from the default Pile"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t2",
          "kind": "table",
          "locator": "Table 2: Domain weights in the GLaM dataset. Iterated DoReMi (280M) converges within 3 rounds,",
          "page": 8,
          "status": "excluded",
          "reason": "Table 2列“Domain weights in the GLaM dataset. Iterated DoReMi (280M) conver”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 8,
              "locator": "Table 2: Domain weights in the GLaM dataset. Iterated DoReMi (280M) converges within 3 rounds,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t6",
          "kind": "table",
          "locator": "Table 6: ). These experiments give a rough picture of how much is lost when using a smaller proxy",
          "page": 8,
          "status": "excluded",
          "reason": "Table 6列“). These experiments give a rough picture of how much is lost whe”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 8,
              "locator": "Table 6: ). These experiments give a rough picture of how much is lost when using a smaller proxy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-f5",
          "kind": "figure",
          "locator": "Figure 5: Average one-shot downstream accuracy across 4 model scales (280M, 510M, 760M, 1B)",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 5提供“Average one-shot downstream accuracy across 4 model scales (280M,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 9,
              "locator": "Figure 5: Average one-shot downstream accuracy across 4 model scales (280M, 510M, 760M, 1B)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-f6",
          "kind": "figure",
          "locator": "Figure 6: Average downstream accuracy for models trained on The Pile. (Left) Increasing the size",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 6提供“Average downstream accuracy for models trained on The Pile. (Left”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 10,
              "locator": "Figure 6: Average downstream accuracy for models trained on The Pile. (Left) Increasing the size"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t3",
          "kind": "table",
          "locator": "Table 3: Summary of per-domain log-perplexities on The Pile (22 total domains). Average log-",
          "page": 10,
          "status": "excluded",
          "reason": "Table 3列“Summary of per-domain log-perplexities on The Pile (22 total doma”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 10,
              "locator": "Table 3: Summary of per-domain log-perplexities on The Pile (22 total domains). Average log-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-f7",
          "kind": "figure",
          "locator": "Figure 7: Average one-shot downstream accuracy across 4 model scales, where the reference/proxy",
          "page": 19,
          "status": "excluded",
          "reason": "Figure 7提供“Average one-shot downstream accuracy across 4 model scales, where”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 19,
              "locator": "Figure 7: Average one-shot downstream accuracy across 4 model scales, where the reference/proxy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t4",
          "kind": "table",
          "locator": "Table 4: Per-domain log-perplexities for 8B models trained on The Pile where the reference/proxy",
          "page": 20,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-doremi-proxy-size"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 20,
              "locator": "Table 4: Per-domain log-perplexities for 8B models trained on The Pile where the reference/proxy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t5",
          "kind": "table",
          "locator": "Table 5: Per-task exact-match accuracies for generative one-shot tasks. All DoReMi models improve",
          "page": 20,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-doremi-proxy-size"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 20,
              "locator": "Table 5: Per-task exact-match accuracies for generative one-shot tasks. All DoReMi models improve"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t7",
          "kind": "table",
          "locator": "Table 7: Summary of perplexity results for ablations on the DRO objective (excess loss). The",
          "page": 21,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-doremi-hard-easy"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 21,
              "locator": "Table 7: Summary of perplexity results for ablations on the DRO objective (excess loss). The"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-f8",
          "kind": "figure",
          "locator": "Figure 8: Exponential moving average of domain weights throughout a DoReMi run for 280M and",
          "page": 22,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "doremi / 平滑与时间平均"
          ],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 22,
              "locator": "Figure 8: Exponential moving average of domain weights throughout a DoReMi run for 280M and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t8",
          "kind": "table",
          "locator": "Table 8: Domain weights on The Pile. Baseline domain weights are computed from the default",
          "page": 23,
          "status": "excluded",
          "reason": "Table 8列“Domain weights on The Pile. Baseline domain weights are computed ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 23,
              "locator": "Table 8: Domain weights on The Pile. Baseline domain weights are computed from the default"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-t9",
          "kind": "table",
          "locator": "Table 9: Architecture hyperparameters for various model scales used in the paper. All models are",
          "page": 24,
          "status": "excluded",
          "reason": "Table 9列“Architecture hyperparameters for various model scales used in the”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 24,
              "locator": "Table 9: Architecture hyperparameters for various model scales used in the paper. All models are"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-prior-1",
          "kind": "section",
          "locator": "§2 Step 1；p4 Step 2",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "doremi / 参考模型定义难度基线"
          ],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 3,
              "locator": "§2 Step 1；p4 Step 2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-prior-2",
          "kind": "section",
          "locator": "§2 Algorithm 1 · token-level excess loss",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "doremi / 权重优化细节"
          ],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 4,
              "locator": "§2 Algorithm 1 · token-level excess loss"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-doremi-prior-3",
          "kind": "section",
          "locator": "§2 Implementation details · eta=1 / c=1e-3",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "doremi / 平滑与时间平均"
          ],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 5,
              "locator": "§2 Implementation details · eta=1 / c=1e-3"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-doremi-d",
          "kind": "appendix-section",
          "locator": "附录D：一元分布混合示例",
          "page": 24,
          "status": "excluded",
          "reason": "该例以Dirichlet估计展示重加权可能全域改进，不是现实语料都无权衡的证明；保留理论假设，不重复正文机制。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "doremi",
              "page": 24,
              "locator": "附录D：一元分布混合示例"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录C 表7 DRO objective ablations；附录C 表4–5 Per-domain / per-task。units逐项标明新增、既有主题和具体排除理由。来源PDF共27页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "megatron",
      "chapterIds": [
        "systems",
        "architecture"
      ],
      "details": [
        {
          "id": "remaining-foundations-megatron-strong-scaling",
          "topic": "固定批量的模型并行收益快速递减",
          "content": "附录表8固定1.2B模型和每迭代8样本，模型并行GPU数1/2/4/8对应加速1.0/1.64/2.34/2.98。增加8倍设备只使训练约2.98倍快，原因包括单卡工作量变小与带宽/通信占比增大。",
          "whyItMatters": "弱缩放高效率不保证固定小批也能等比例加速；先明确速度是每次更新还是每GPU吞吐。",
          "scope": "同模型固定batch strong scaling，不是8.3B弱缩放效率",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 15,
              "locator": "附录 表8 Fixed batch speedup"
            }
          ],
          "newContribution": "旧条目解释并行切分，新增固定工作量扩卡的成本反例。",
          "priorCoverage": [
            "megatron / 切分顺序由非线性决定",
            "megatron / 按头切注意力",
            "megatron / 词表并行交叉熵",
            "megatron / 语料控制也属系统论文配方"
          ]
        },
        {
          "id": "remaining-foundations-megatron-heads-hardware",
          "topic": "同样隐藏宽度，分头也会改变并行效率",
          "content": "8.3B模型8-way模型并行，表7从16头/每头192到24头/128、32头/96，扩展效率82%/80%/77%。这张表衡量系统效率，不给这三种结构的匹配质量。",
          "whyItMatters": "头数既影响函数结构也影响GEMM尺寸，架构选择需分开验收质量与硬件利用。",
          "scope": "表7固定8.3B和8-way模型并行",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 15,
              "locator": "附录 表7 Attention heads and scaling"
            }
          ],
          "newContribution": "新增分头维度对硬件效率的具体原表，不与Transformer翻译头数质量消融混同。",
          "priorCoverage": [
            "megatron / 切分顺序由非线性决定",
            "megatron / 按头切注意力",
            "megatron / 词表并行交叉熵",
            "megatron / 语料控制也属系统论文配方"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "扩卡前测固定工作量",
          "whenToUse": "小批或延迟敏感训练",
          "howToApply": "固定1个模型和global batch，扫描tensor并行度并同时报告速度和GPU数量。",
          "howToCheck": "由总加速/设备倍数估计资源效率，区分弱缩放指标。",
          "limit": "1.2B旧V100时代结果不是新集群速度预测。",
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 15,
              "locator": "附录 表8 Fixed batch speedup"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-megatron-f1",
          "kind": "figure",
          "locator": "Figure 1: shows more",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1提供“shows more”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 2,
              "locator": "Figure 1: shows more"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-f2",
          "kind": "figure",
          "locator": "Figure 2: shows a schematic diagram of the model we used.                                                 The GPipe framework for TensorFlow (Huang et al., 2018)",
          "page": 3,
          "status": "excluded",
          "reason": "Figure 2提供“shows a schematic diagram of the model we used.                  ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 3,
              "locator": "Figure 2: shows a schematic diagram of the model we used.                                                 The GPipe framework for TensorFlow (Huang et al., 2018)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-f3",
          "kind": "figure",
          "locator": "Figure 3: b, for the self attention block we exploit",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 3提供“b, for the self attention block we exploit”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 4,
              "locator": "Figure 3: b, for the self attention block we exploit"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-f4",
          "kind": "figure",
          "locator": "Figure 4: ).",
          "page": 4,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "megatron / 切分顺序由非线性决定"
          ],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 4,
              "locator": "Figure 4: )."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-f5",
          "kind": "figure",
          "locator": "Figure 5: shows  scaling  values  for both model and",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 5提供“shows  scaling  values  for both model and”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 6,
              "locator": "Figure 5: shows  scaling  values  for both model and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t1",
          "kind": "table",
          "locator": "Table 1: running on a single GPU.",
          "page": 6,
          "status": "excluded",
          "reason": "Table 1列“running on a single GPU.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 6,
              "locator": "Table 1: running on a single GPU."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-f6",
          "kind": "figure",
          "locator": "Figure 6: shows validation perpelixity as a function of num-                                                               are consistent with previous work, we are conﬁdent that n",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 6提供“shows validation perpelixity as a function of num-               ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 7,
              "locator": "Figure 6: shows validation perpelixity as a function of num-                                                               are consistent with previous work, we are conﬁdent that n"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-f7",
          "kind": "figure",
          "locator": "Figure 7: To ensure we do not train on any data found in our test sets,    eliminates instabilities observed using the original BERT",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 7提供“To ensure we do not train on any data found in our test sets,    ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 7,
              "locator": "Figure 7: To ensure we do not train on any data found in our test sets,    eliminates instabilities observed using the original BERT"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t2",
          "kind": "table",
          "locator": "Table 2: also lists the time it takes to advance one            1.3B       24     2048      32      256",
          "page": 7,
          "status": "excluded",
          "reason": "Table 2列“also lists the time it takes to advance one            1.3B      ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 7,
              "locator": "Table 2: also lists the time it takes to advance one            1.3B       24     2048      32      256"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t3",
          "kind": "table",
          "locator": "Table 3: Zero-shot results. SOTA are from (Khandelwal et al.,",
          "page": 7,
          "status": "excluded",
          "reason": "Table 3列“Zero-shot results. SOTA are from (Khandelwal et al.,”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 7,
              "locator": "Table 3: Zero-shot results. SOTA are from (Khandelwal et al.,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t4",
          "kind": "table",
          "locator": "Table 4: Model conﬁgurations used for BERT.",
          "page": 7,
          "status": "excluded",
          "reason": "Table 4列“Model conﬁgurations used for BERT.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 7,
              "locator": "Table 4: Model conﬁgurations used for BERT."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t5",
          "kind": "table",
          "locator": "Table 5: shows the development set results for MNLI, QQP,",
          "page": 8,
          "status": "excluded",
          "reason": "Table 5列“shows the development set results for MNLI, QQP,”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 8,
              "locator": "Table 5: shows the development set results for MNLI, QQP,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-f8",
          "kind": "figure",
          "locator": "Figure 8: ) form data parallel groups so that all GPUs",
          "page": 11,
          "status": "excluded",
          "reason": "Figure 8提供“) form data parallel groups so that all GPUs”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 11,
              "locator": "Figure 8: ) form data parallel groups so that all GPUs"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t6",
          "kind": "table",
          "locator": "Table 6: presents the hyperparameters used for each model    with one of the GPUs from each model parallel group.",
          "page": 11,
          "status": "excluded",
          "reason": "Table 6列“presents the hyperparameters used for each model    with one of t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 11,
              "locator": "Table 6: presents the hyperparameters used for each model    with one of the GPUs from each model parallel group."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t7",
          "kind": "table",
          "locator": "Table 7: Effect of number of attention heads on scaling on 8.3",
          "page": 15,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-megatron-heads-hardware"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 15,
              "locator": "Table 7: Effect of number of attention heads on scaling on 8.3"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-t8",
          "kind": "table",
          "locator": "Table 8: Speedup obtained for the 1.2 billion parameters model",
          "page": 15,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-megatron-strong-scaling"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 15,
              "locator": "Table 8: Speedup obtained for the 1.2 billion parameters model"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-prior-1",
          "kind": "section",
          "locator": "§3 Figure 3a",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "megatron / 切分顺序由非线性决定"
          ],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 4,
              "locator": "§3 Figure 3a"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-prior-2",
          "kind": "section",
          "locator": "§3 Figure 3b",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "megatron / 按头切注意力"
          ],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 4,
              "locator": "§3 Figure 3b"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-prior-3",
          "kind": "section",
          "locator": "§3 Embeddings and cross entropy",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "megatron / 词表并行交叉熵"
          ],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 5,
              "locator": "§3 Embeddings and cross entropy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-prior-4",
          "kind": "section",
          "locator": "§4.1",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "megatron / 语料控制也属系统论文配方"
          ],
          "evidence": [
            {
              "sourceId": "megatron",
              "page": 5,
              "locator": "§4.1"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录 表8 Fixed batch speedup；附录 表7 Attention heads and scaling。units逐项标明新增、既有主题和具体排除理由。来源PDF共15页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "zero",
      "chapterIds": [
        "systems",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-zero-theory-measured",
          "topic": "理论三阶段上限与当时实现不能混写",
          "content": "表2在MP=1/64GPU下预测Pos 7.6B、Pos+g14.4B、Pos+g+p128B，实测列只给Pos6.2B；MP=16/1024GPU理论Pos121.6B、实测Pos100B。§10的ZeRO-100B实现另包括Pos+g与ZeRO-R；附录运行清单也逐个列实际DP/MP/batch。",
          "whyItMatters": "不能把理论Stage3的128B可容纳读成该硬件已跑通128B端到端训练。",
          "scope": "表2先前实现与§10后续ZeRO-100B实验分别标记",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "zero",
              "page": 13,
              "locator": "表2 Theoretical vs measured；§10.1 p17"
            },
            {
              "sourceId": "zero",
              "page": 17,
              "locator": "§10.1 Implementation"
            }
          ],
          "newContribution": "旧条目已有显存公式，新增理论容量与实现/实测边界。",
          "priorCoverage": [
            "zero / 显存账本",
            "zero / 分阶段收益与通信",
            "zero / 剩余显存仍可能OOM"
          ]
        },
        {
          "id": "remaining-foundations-zero-offload-counterexample",
          "topic": "更低显存也可能更低吞吐",
          "content": "§10.5中C4加入分片激活CPU offload成为C5；60B模型性能下降，170B必须依靠C5才免于OOM；40B的cached memory从C4到C5几乎不变，100B才显著。原因是激活CPU往返代价及激活相对总状态占比不同。",
          "whyItMatters": "offload应由能否容纳有效微批和实际传输决定，不能因账面少显存就默认开启。",
          "scope": "ZeRO-100B的C1–C5配置，图6–8；未从图像估计吞吐数值",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "zero",
              "page": 19,
              "locator": "§10.5 Max Achievable Performance；表3 p18"
            },
            {
              "sourceId": "zero",
              "page": 18,
              "locator": "表3 ZeRO configurations；§10.5"
            }
          ],
          "newContribution": "补入内存减少不必提速的实际模型规模反例。",
          "priorCoverage": [
            "zero / 显存账本",
            "zero / 分阶段收益与通信",
            "zero / 剩余显存仍可能OOM"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "仅在能容纳有效微批时开启offload",
          "whenToUse": "显存瓶颈且CPU传输可用",
          "howToApply": "比较不offload、降低微批、offload三种配置，记录步时、缓存与真实有效batch。",
          "howToCheck": "确认CPU往返不会让可装下的小模型更慢；对OOM行保留失败结果。",
          "limit": "原60B/170B反例只说明条件性，不给现代互连通用阈值。",
          "evidence": [
            {
              "sourceId": "zero",
              "page": 19,
              "locator": "§10.5 Max Achievable Performance；表3 p18"
            },
            {
              "sourceId": "zero",
              "page": 18,
              "locator": "表3 ZeRO configurations；§10.5"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-zero-f1",
          "kind": "figure",
          "locator": "Figure 1: Comparing the per-device memory consumption of model states, with three stages of",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "zero / 显存账本"
          ],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 3,
              "locator": "Figure 1: Comparing the per-device memory consumption of model states, with three stages of"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-f2",
          "kind": "figure",
          "locator": "Figure 2: ZeRO training throughput and speedup w.r.t SOTA baseline for varying model sizes.",
          "page": 4,
          "status": "excluded",
          "reason": "Figure 2提供“ZeRO training throughput and speedup w.r.t SOTA baseline for vary”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 4,
              "locator": "Figure 2: ZeRO training throughput and speedup w.r.t SOTA baseline for varying model sizes."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-f3",
          "kind": "figure",
          "locator": "Figure 3: Superlinear scalability and per GPU training throughput of a 60B parameter model",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 3提供“Superlinear scalability and per GPU training throughput of a 60B ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 5,
              "locator": "Figure 3: Superlinear scalability and per GPU training throughput of a 60B parameter model"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t1",
          "kind": "table",
          "locator": "Table 1: Per-device memory consumption of diﬀerent optimizations in ZeRO-DP as a function",
          "page": 11,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "zero / 分阶段收益与通信"
          ],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 11,
              "locator": "Table 1: Per-device memory consumption of diﬀerent optimizations in ZeRO-DP as a function"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t4",
          "kind": "table",
          "locator": "Table 4: with a batch size of 32, sequence length of 1024 and a MP degree of 16. If we checkpoint",
          "page": 12,
          "status": "excluded",
          "reason": "Table 4列“with a batch size of 32, sequence length of 1024 and a MP degree ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 12,
              "locator": "Table 4: with a batch size of 32, sequence length of 1024 and a MP degree of 16. If we checkpoint"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t2",
          "kind": "table",
          "locator": "Table 2: Maximum model size through memory analysis (left) and the measured model size",
          "page": 13,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-zero-theory-measured"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 13,
              "locator": "Table 2: Maximum model size through memory analysis (left) and the measured model size"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-f4",
          "kind": "figure",
          "locator": "Figure 4: Max model throughput with ZeRO-DP.   by ZeRO.",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 4提供“Max model throughput with ZeRO-DP.   by ZeRO.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 16,
              "locator": "Figure 4: Max model throughput with ZeRO-DP.   by ZeRO."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-f5",
          "kind": "figure",
          "locator": "Figure 5: SOTA Turing-NLG enabled",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 5提供“SOTA Turing-NLG enabled”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 16,
              "locator": "Figure 5: SOTA Turing-NLG enabled"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-f6",
          "kind": "figure",
          "locator": "Figure 6: Max model size    Figure 7: Max cache allo-   Figure  8:  Throughput per",
          "page": 16,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-zero-offload-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 16,
              "locator": "Figure 6: Max model size    Figure 7: Max cache allo-   Figure  8:  Throughput per"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-f8",
          "kind": "figure",
          "locator": "Figure 8: Throughput per",
          "page": 16,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-zero-offload-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 16,
              "locator": "Figure 8: Throughput per"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t3",
          "kind": "table",
          "locator": "Table 3: ZeRO conﬁgurations",
          "page": 18,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-zero-offload-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 18,
              "locator": "Table 3: ZeRO conﬁgurations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t5",
          "kind": "table",
          "locator": "Table 5: Model conﬁgurations for Figure 2 related to ZeRO throughput compared with baseline.",
          "page": 23,
          "status": "excluded",
          "reason": "Table 5列“Model conﬁgurations for Figure 2 related to ZeRO throughput compa”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 23,
              "locator": "Table 5: Model conﬁgurations for Figure 2 related to ZeRO throughput compared with baseline."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t6",
          "kind": "table",
          "locator": "Table 6: Model conﬁgurations for Figure 3 related to superlinear scalability.",
          "page": 23,
          "status": "excluded",
          "reason": "Table 6列“Model conﬁgurations for Figure 3 related to superlinear scalabili”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 23,
              "locator": "Table 6: Model conﬁgurations for Figure 3 related to superlinear scalability."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t7",
          "kind": "table",
          "locator": "Table 7: Model conﬁgurations for Figure 4 related to max model size with diﬀerent ZeRO",
          "page": 23,
          "status": "excluded",
          "reason": "Table 7列“Model conﬁgurations for Figure 4 related to max model size with d”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 23,
              "locator": "Table 7: Model conﬁgurations for Figure 4 related to max model size with diﬀerent ZeRO"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t8",
          "kind": "table",
          "locator": "Table 8: Model conﬁgurations for Figure 5 related to memory allocated with diﬀerent ZeRO",
          "page": 23,
          "status": "excluded",
          "reason": "Table 8列“Model conﬁgurations for Figure 5 related to memory allocated with”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 23,
              "locator": "Table 8: Model conﬁgurations for Figure 5 related to memory allocated with diﬀerent ZeRO"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-f7",
          "kind": "figure",
          "locator": "Figure 7: Model size   ZeRO/Baseline   Number of GPUs  MP   Layers   Hidden size   Attention head   Batch size   Total batch size",
          "page": 24,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-zero-offload-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 24,
              "locator": "Figure 7: Model size   ZeRO/Baseline   Number of GPUs  MP   Layers   Hidden size   Attention head   Batch size   Total batch size"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t10",
          "kind": "table",
          "locator": "Table 10: Model conﬁgurations for Figure 7 related to evaluating maximum model sizes vs",
          "page": 24,
          "status": "excluded",
          "reason": "Table 10列“Model conﬁgurations for Figure 7 related to evaluating maximum mo”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 24,
              "locator": "Table 10: Model conﬁgurations for Figure 7 related to evaluating maximum model sizes vs"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-t9",
          "kind": "table",
          "locator": "Table 9: Model conﬁgurations for Figure 6 related to throughput with diﬀerent ZeRO conﬁgu-",
          "page": 24,
          "status": "excluded",
          "reason": "Table 9列“Model conﬁgurations for Figure 6 related to throughput with diﬀer”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 24,
              "locator": "Table 9: Model conﬁgurations for Figure 6 related to throughput with diﬀerent ZeRO conﬁgu-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-prior-1",
          "kind": "section",
          "locator": "§3.1",
          "page": 8,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "zero / 显存账本"
          ],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 8,
              "locator": "§3.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-prior-2",
          "kind": "section",
          "locator": "§1 Figure 1",
          "page": 2,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "zero / 分阶段收益与通信"
          ],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 2,
              "locator": "§1 Figure 1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-zero-prior-3",
          "kind": "section",
          "locator": "§1 ZeRO-R",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "zero / 剩余显存仍可能OOM"
          ],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 3,
              "locator": "§1 ZeRO-R"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-zero-ae",
          "kind": "appendix-section",
          "locator": "AE附录：表5–10运行配置",
          "page": 23,
          "status": "excluded",
          "reason": "表格给出模型层数、DP/MP与batch等复现配置，新增理论/实测与offload边界引用其实际模型；不将所有点搬成跨模型吞吐排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "zero",
              "page": 23,
              "locator": "AE附录：表5–10运行配置"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按ZeRO: Memory Optimizations Toward Training Trillion Parameter Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表2 Theoretical vs measured；§10.1 p17；§10.5 Max Achievable Performance；表3 p18。units逐项标明新增、既有主题和具体排除理由。来源PDF共24页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "gpipe",
      "chapterIds": [
        "systems",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-gpipe-microbatch-table",
          "topic": "微批数增加改善气泡，但表内批量也需核实",
          "content": "表2 Transformer在8分区下，M=1/4/32归一吞吐1.3/4.8/6.3；4分区为1.07/3.2/3.4。脚注明确必要时调整batch以适配内存，所以可读调度敏感性，不能把全部差值当固定全局批严格控制。",
          "whyItMatters": "微批调参同时影响气泡和矩阵尺寸；原表的内存适配要留在比较边界。",
          "scope": "CloudTPUv3上的Transformer-48；归一单位，不是TFLOPs/s",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 5,
              "locator": "表2 Normalized training throughput"
            }
          ],
          "newContribution": "旧条目有气泡机制，新增实际表值及batch非完全受控。",
          "priorCoverage": [
            "gpipe / 接口与分区",
            "gpipe / 同步梯度累积",
            "gpipe / 边界保存与气泡"
          ]
        },
        {
          "id": "remaining-foundations-gpipe-instability",
          "topic": "加深流水模型还需要数值稳定措施",
          "content": "多语深Transformer训练数千步后，输出极尖、对噪声敏感，出现非有限或大梯度；论文同时按层数缩小FFN初始化并裁剪过大logit，缓解深度扩展的不稳定。没有单独给两措施的全因子消融或统一裁剪阈值。",
          "whyItMatters": "并行方法只解决可容纳和调度，不能自动保证同一网络加深后可优化。",
          "scope": "GPipe多语翻译大规模实验，属于论文报告的工程经验",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 7,
              "locator": "§4 Trainability Challenges with Deep Models"
            }
          ],
          "newContribution": "新增结构扩展的故障模式与措施披露边界。",
          "priorCoverage": [
            "gpipe / 接口与分区",
            "gpipe / 同步梯度累积",
            "gpipe / 边界保存与气泡"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "扩展深度时保存数值故障证据",
          "whenToUse": "pipeline支持了更深模型",
          "howToApply": "监控logit幅度、非有限梯度与触发时间，先小规模试初始化缩放和logit裁剪。",
          "howToCheck": "分别检查恢复稳定与任务质量，保留初始化/裁剪是否同时开启。",
          "limit": "论文未给统一阈值和全因子归因，不照抄成保证稳定的配方。",
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 7,
              "locator": "§4 Trainability Challenges with Deep Models"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-gpipe-f1",
          "kind": "figure",
          "locator": "Figure 1: (a) Strong correlation between top-1 accuracy on ImageNet 2012 validation dataset [5]",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1提供“(a) Strong correlation between top-1 accuracy on ImageNet 2012 va”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 2,
              "locator": "Figure 1: (a) Strong correlation between top-1 accuracy on ImageNet 2012 validation dataset [5]"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-f2",
          "kind": "figure",
          "locator": "Figure 2: (a) An example neural network with sequential layers is partitioned across four accelerators.",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "gpipe / 同步梯度累积"
          ],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 3,
              "locator": "Figure 2: (a) An example neural network with sequential layers is partitioned across four accelerators."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-t1",
          "kind": "table",
          "locator": "Table 1: Maximum model size of AmoebaNet supported by GPipe under different scenarios. Naive-1",
          "page": 4,
          "status": "excluded",
          "reason": "Table 1列“Maximum model size of AmoebaNet supported by GPipe under differen”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 4,
              "locator": "Table 1: Maximum model size of AmoebaNet supported by GPipe under different scenarios. Naive-1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-t2",
          "kind": "table",
          "locator": "Table 2: Normalized training throughput usingand Transformer-48 using GPipe with different",
          "page": 5,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gpipe-microbatch-table"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 5,
              "locator": "Table 2: Normalized training throughput usingand Transformer-48 using GPipe with different"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-t3",
          "kind": "table",
          "locator": "Table 3: Normalized training throughput usinghigh-speed interconnects are equipped.  The",
          "page": 5,
          "status": "excluded",
          "reason": "Table 3列“Normalized training throughput usinghigh-speed interconnects are ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 5,
              "locator": "Table 3: Normalized training throughput usinghigh-speed interconnects are equipped.  The"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-t4",
          "kind": "table",
          "locator": "Table 4: Image classiﬁcation accuracy using AmoebaNet-B (18, 512) ﬁrst trained on ImageNet 2012",
          "page": 6,
          "status": "excluded",
          "reason": "Table 4列“Image classiﬁcation accuracy using AmoebaNet-B (18, 512) ﬁrst tra”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 6,
              "locator": "Table 4: Image classiﬁcation accuracy using AmoebaNet-B (18, 512) ﬁrst trained on ImageNet 2012"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-f3",
          "kind": "figure",
          "locator": "Figure 3: Translation quality across all languages with increasing multilingual model capacity.",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 3提供“Translation quality across all languages with increasing multilin”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 7,
              "locator": "Figure 3: Translation quality across all languages with increasing multilingual model capacity."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-t5",
          "kind": "table",
          "locator": "Table 5: The Effect of Batch Size",
          "page": 7,
          "status": "excluded",
          "reason": "Table 5列“The Effect of Batch Size”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 7,
              "locator": "Table 5: The Effect of Batch Size"
            }
          ]
        },
        {
          "id": "remaining-foundations-gpipe-instability-section",
          "kind": "section",
          "locator": "§4 Trainability Challenges with Deep Models",
          "page": 7,
          "status": "added",
          "reason": "新增结构扩展的故障模式与措施披露边界。",
          "detailIds": [
            "remaining-foundations-gpipe-instability"
          ],
          "priorCoverage": [
            "gpipe / 接口与分区",
            "gpipe / 同步梯度累积",
            "gpipe / 边界保存与气泡"
          ],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 7,
              "locator": "§4 Trainability Challenges with Deep Models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-prior-1",
          "kind": "section",
          "locator": "§2.1",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpipe / 接口与分区"
          ],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 3,
              "locator": "§2.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-prior-2",
          "kind": "section",
          "locator": "Figure 2c",
          "page": 3,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpipe / 同步梯度累积"
          ],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 3,
              "locator": "Figure 2c"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpipe-prior-3",
          "kind": "section",
          "locator": "§2.3",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpipe / 边界保存与气泡"
          ],
          "evidence": [
            {
              "sourceId": "gpipe",
              "page": 4,
              "locator": "§2.3"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表2 Normalized training throughput；§4 Trainability Challenges with Deep Models。units逐项标明新增、既有主题和具体排除理由。来源PDF共11页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "flashattention",
      "chapterIds": [
        "systems",
        "architecture"
      ],
      "details": [
        {
          "id": "remaining-foundations-flashattention-fmha-counterexample",
          "topic": "短序列反向重算可能比存矩阵更慢",
          "content": "附录表7在A100-SXM4-40GB、batch64、16头、头维64且mask/dropout启用时，128长度FMHA前/反向0.10/0.17ms，FlashAttention0.08/0.20ms，合计0.27/0.28ms；512长度合计2.95/2.81ms。相同算法的IO优化不保证每个小形状更快。",
          "whyItMatters": "节省N²中间量的收益需抵过重算与调度开销，短窗不可套用长窗速度倍数。",
          "scope": "原FlashAttention vs Apex FMHA，短窗表7，不是FlashAttention-2",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 28,
              "locator": "附录E.4 表7 Runtime with FMHA"
            }
          ],
          "newContribution": "旧条目只解释在线softmax/重算，新增真实慢例和GPU/形状边界。",
          "priorCoverage": [
            "flashattention / 在线softmax状态",
            "flashattention / 反向只保存必要量",
            "flashattention / 融合减少往返"
          ]
        },
        {
          "id": "remaining-foundations-flashattention-time-to-quality",
          "topic": "训练提速应在相同目标质量下计时",
          "content": "BERT-large从MLPerf同一初始化出发，训练至72.0% MLM准确率，8×A100、10次运行：Nvidia MLPerf1.1为20.0±1.5分钟，FlashAttention17.4±1.4分钟。它是time-to-target，区别于单次attention kernel速度。",
          "whyItMatters": "固定质量阈值避免只比较快但尚未收敛的实现；也不能把整模型2.6分钟差全归给单一kernel。",
          "scope": "表1单节点BERT-large目标准确率实验，误差按原表保留",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 7,
              "locator": "§4.1 表1 BERT-large Training time"
            }
          ],
          "newContribution": "新增真实质量门槛和重复运行成本口径。",
          "priorCoverage": [
            "flashattention / 在线softmax状态",
            "flashattention / 反向只保存必要量",
            "flashattention / 融合减少往返"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "按真实形状测前反向总时间",
          "whenToUse": "替换attention kernel",
          "howToApply": "固定GPU、mask、dropout与dtype，覆盖短窗和长窗，并分别记录forward/backward。",
          "howToCheck": "核查短窗128合计0.28ms可能慢于0.27ms，不将单独前向加速冒充训练加速。",
          "limit": "表7只覆盖旧FA与Apex FMHA，不预测FA2或现代GPU。",
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 28,
              "locator": "附录E.4 表7 Runtime with FMHA"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-flashattention-f1",
          "kind": "figure",
          "locator": "Figure 1: Left: FlashAttention uses tiling to prevent materialization of the large 𝑁× 𝑁attention matrix",
          "page": 2,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention / 在线softmax状态"
          ],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 2,
              "locator": "Figure 1: Left: FlashAttention uses tiling to prevent materialization of the large 𝑁× 𝑁attention matrix"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-f2",
          "kind": "figure",
          "locator": "Figure 2: Left: Forward + backward runtime of standard attention and FlashAttention for GPT-2 medium",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 2提供“Left: Forward + backward runtime of standard attention and FlashA”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 6,
              "locator": "Figure 2: Left: Forward + backward runtime of standard attention and FlashAttention for GPT-2 medium"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t1",
          "kind": "table",
          "locator": "Table 1: Training time of BERT-large, starting from the same initialization provided by the MLPerf benchmark, to",
          "page": 7,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-flashattention-time-to-quality"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 7,
              "locator": "Table 1: Training time of BERT-large, starting from the same initialization provided by the MLPerf benchmark, to"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t2",
          "kind": "table",
          "locator": "Table 2: GPT-2 small and medium using FlashAttention achieve up to 3× speed up compared to Huggingface",
          "page": 8,
          "status": "excluded",
          "reason": "Table 2列“GPT-2 small and medium using FlashAttention achieve up to 3× spee”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 8,
              "locator": "Table 2: GPT-2 small and medium using FlashAttention achieve up to 3× speed up compared to Huggingface"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t3",
          "kind": "table",
          "locator": "Table 3: The performance of standard attention, FlashAttention, block-sparse FlashAttention, and approximate",
          "page": 8,
          "status": "excluded",
          "reason": "Table 3列“The performance of standard attention, FlashAttention, block-spar”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 8,
              "locator": "Table 3: The performance of standard attention, FlashAttention, block-sparse FlashAttention, and approximate"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t4",
          "kind": "table",
          "locator": "Table 4: GPT-2 small with FlashAttention, with 4× larger context length compared to Megatron-LM, is still 30%",
          "page": 8,
          "status": "excluded",
          "reason": "Table 4列“GPT-2 small with FlashAttention, with 4× larger context length co”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 8,
              "locator": "Table 4: GPT-2 small with FlashAttention, with 4× larger context length compared to Megatron-LM, is still 30%"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-f3",
          "kind": "figure",
          "locator": "Figure 3: Left: runtime of forward pass + backward pass. Right: attention memory usage.",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 3提供“Left: runtime of forward pass + backward pass. Right: attention m”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 9,
              "locator": "Figure 3: Left: runtime of forward pass + backward pass. Right: attention memory usage."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t5",
          "kind": "table",
          "locator": "Table 5: shows that sequence length 16K outperforms length 512 by 4.3 points on MIMIC, and that length",
          "page": 9,
          "status": "excluded",
          "reason": "Table 5列“shows that sequence length 16K outperforms length 512 by 4.3 poin”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 9,
              "locator": "Table 5: shows that sequence length 16K outperforms length 512 by 4.3 points on MIMIC, and that length"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t6",
          "kind": "table",
          "locator": "Table 6: We report the ﬁrst Transformer",
          "page": 9,
          "status": "excluded",
          "reason": "Table 6列“We report the ﬁrst Transformer”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 9,
              "locator": "Table 6: We report the ﬁrst Transformer"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-f4",
          "kind": "figure",
          "locator": "Figure 4: Validation perplexity of GPT-2 small/medium using two implementations. We conﬁrm that",
          "page": 27,
          "status": "excluded",
          "reason": "Figure 4提供“Validation perplexity of GPT-2 small/medium using two implementat”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 27,
              "locator": "Figure 4: Validation perplexity of GPT-2 small/medium using two implementations. We conﬁrm that"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-f5",
          "kind": "figure",
          "locator": "Figure 5: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on A100.",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 5提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 28,
              "locator": "Figure 5: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on A100."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t7",
          "kind": "table",
          "locator": "Table 7: Runtime (ms) of FlashAttention compared to FMHA by sequence length, with masking and dropout,",
          "page": 28,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-flashattention-fmha-counterexample"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 28,
              "locator": "Table 7: Runtime (ms) of FlashAttention compared to FMHA by sequence length, with masking and dropout,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-f6",
          "kind": "figure",
          "locator": "Figure 6: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on A100, with head",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 6提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 29,
              "locator": "Figure 6: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on A100, with head"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-f7",
          "kind": "figure",
          "locator": "Figure 7: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on RTX 3090.",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 7提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 29,
              "locator": "Figure 7: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on RTX 3090."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-f8",
          "kind": "figure",
          "locator": "Figure 8: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on T4. Top: Combined",
          "page": 30,
          "status": "excluded",
          "reason": "Figure 8提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 30,
              "locator": "Figure 8: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on T4. Top: Combined"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t8",
          "kind": "table",
          "locator": "Table 8: Pointers to results tables.",
          "page": 31,
          "status": "excluded",
          "reason": "Table 8列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 31,
              "locator": "Table 8: Pointers to results tables."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t9",
          "kind": "table",
          "locator": "Table 9: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,",
          "page": 31,
          "status": "excluded",
          "reason": "Table 9列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 31,
              "locator": "Table 9: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t10",
          "kind": "table",
          "locator": "Table 10: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,",
          "page": 32,
          "status": "excluded",
          "reason": "Table 10列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 32,
              "locator": "Table 10: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t11",
          "kind": "table",
          "locator": "Table 11: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by",
          "page": 32,
          "status": "excluded",
          "reason": "Table 11列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 32,
              "locator": "Table 11: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t12",
          "kind": "table",
          "locator": "Table 12: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,",
          "page": 32,
          "status": "excluded",
          "reason": "Table 12列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 32,
              "locator": "Table 12: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t13",
          "kind": "table",
          "locator": "Table 13: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,",
          "page": 32,
          "status": "excluded",
          "reason": "Table 13列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 32,
              "locator": "Table 13: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t14",
          "kind": "table",
          "locator": "Table 14: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by",
          "page": 33,
          "status": "excluded",
          "reason": "Table 14列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 33,
              "locator": "Table 14: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t15",
          "kind": "table",
          "locator": "Table 15: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,",
          "page": 33,
          "status": "excluded",
          "reason": "Table 15列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 33,
              "locator": "Table 15: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t16",
          "kind": "table",
          "locator": "Table 16: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,",
          "page": 33,
          "status": "excluded",
          "reason": "Table 16列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 33,
              "locator": "Table 16: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t17",
          "kind": "table",
          "locator": "Table 17: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by",
          "page": 33,
          "status": "excluded",
          "reason": "Table 17列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 33,
              "locator": "Table 17: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t18",
          "kind": "table",
          "locator": "Table 18: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length.",
          "page": 34,
          "status": "excluded",
          "reason": "Table 18列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 34,
              "locator": "Table 18: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t19",
          "kind": "table",
          "locator": "Table 19: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length.",
          "page": 34,
          "status": "excluded",
          "reason": "Table 19列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 34,
              "locator": "Table 19: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t20",
          "kind": "table",
          "locator": "Table 20: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by",
          "page": 34,
          "status": "excluded",
          "reason": "Table 20列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 34,
              "locator": "Table 20: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-t21",
          "kind": "table",
          "locator": "Table 21: Memory usage (MB) of various exact/approximate/sparse attention mechanisms by sequence length. Best",
          "page": 34,
          "status": "excluded",
          "reason": "Table 21列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 34,
              "locator": "Table 21: Memory usage (MB) of various exact/approximate/sparse attention mechanisms by sequence length. Best"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-prior-1",
          "kind": "section",
          "locator": "§3.1",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention / 在线softmax状态"
          ],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 4,
              "locator": "§3.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-prior-2",
          "kind": "section",
          "locator": "§3.1",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention / 反向只保存必要量"
          ],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 5,
              "locator": "§3.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention-prior-3",
          "kind": "section",
          "locator": "§3.1 Implementation details",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention / 融合减少往返"
          ],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 5,
              "locator": "§3.1 Implementation details"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-flashattention-a-proof",
          "kind": "appendix-section",
          "locator": "附录A–C：算法、正确性和IO证明",
          "page": 11,
          "status": "already-covered",
          "reason": "精确softmax与重算机制已在原知识条目覆盖；不逐式复写证明，也不把渐近IO上界读成固定速度倍数。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention / 在线softmax状态",
            "flashattention / 反向只保存必要量",
            "flashattention / 融合减少往返"
          ],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 11,
              "locator": "附录A–C：算法、正确性和IO证明"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-flashattention-e5",
          "kind": "appendix-section",
          "locator": "附录E.5：各GPU与形状微基准",
          "page": 28,
          "status": "excluded",
          "reason": "A100/3090/T4曲线的mask和head维不同；本轮不以像素生成精确跨硬件值，短窗表7数值单独提取。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention",
              "page": 28,
              "locator": "附录E.5：各GPU与形状微基准"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录E.4 表7 Runtime with FMHA；§4.1 表1 BERT-large Training time。units逐项标明新增、既有主题和具体排除理由。来源PDF共34页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "flashattention2",
      "chapterIds": [
        "systems",
        "architecture"
      ],
      "details": [
        {
          "id": "remaining-foundations-flashattention2-context-speed",
          "topic": "同一内核升级在8k窗比2k窗获益更大",
          "content": "表1在8×A100上的GPT3-1.3B：2k窗原FA189、FA2 196 TFLOPs/s/GPU；8k窗170→220；2.7B的2k为189→205、8k为175→225。72%是最高225相对A100矩阵峰值约312的model FLOPs utilization，不是所有运行通用利用率。",
          "whyItMatters": "加速倍数要带模型、长度和分母；kernel进步进入端到端训练后取决于注意力所占比例。",
          "scope": "GPT-style端到端训练表1；同一行内比较，不用跨窗比值冒充固定工作量加速",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 12,
              "locator": "§4.2 表1 Training speed"
            }
          ],
          "newContribution": "旧条目解释FA2内核设计，新增端到端受控形状差异。",
          "priorCoverage": [
            "flashattention2 / 非matmul操作更贵",
            "flashattention2 / 前向按序列行块并行",
            "flashattention2 / 反向共享dQ需同步"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "端到端MFU也按窗口分别记账",
          "whenToUse": "升级FA2",
          "howToApply": "同模型同长度比较FA与FA2，注明8×A100与TFLOPs/s/GPU，保留2k和8k。",
          "howToCheck": "确认72%来自最高225/312，不把峰值填进每行。",
          "limit": "同一报告没有给每行长期收敛与置信区间。",
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 12,
              "locator": "§4.2 表1 Training speed"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-flashattention2-f1",
          "kind": "figure",
          "locator": "Figure 1: Diagram of how FlashAttention forward pass is performed, when the key K is partitioned into",
          "page": 4,
          "status": "excluded",
          "reason": "图1回顾原FlashAttention分块在线softmax流程，属于背景图而非FA2非matmul优化的独立证据；本轮不新增跨来源引用或扩写该图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 4,
              "locator": "Figure 1: Diagram of how FlashAttention forward pass is performed, when the key K is partitioned into"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-f2",
          "kind": "figure",
          "locator": "Figure 2: In the forward pass (left), we parallelize the workers (thread blocks) where each worker takes care",
          "page": 8,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention2 / 前向按序列行块并行"
          ],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 8,
              "locator": "Figure 2: In the forward pass (left), we parallelize the workers (thread blocks) where each worker takes care"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-f3",
          "kind": "figure",
          "locator": "Figure 3: Work partitioning between different warps in the forward pass",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 3提供“Work partitioning between different warps in the forward pass”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 9,
              "locator": "Figure 3: Work partitioning between different warps in the forward pass"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-f4",
          "kind": "figure",
          "locator": "Figure 4: Attention forward + backward speed on A100 GPU",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 4提供“Attention forward + backward speed on A100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 10,
              "locator": "Figure 4: Attention forward + backward speed on A100 GPU"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-f5",
          "kind": "figure",
          "locator": "Figure 5: Attention forward speed on A100 GPU",
          "page": 11,
          "status": "excluded",
          "reason": "Figure 5提供“Attention forward speed on A100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 11,
              "locator": "Figure 5: Attention forward speed on A100 GPU"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-f6",
          "kind": "figure",
          "locator": "Figure 6: Attention backward speed on A100 GPU",
          "page": 12,
          "status": "excluded",
          "reason": "Figure 6提供“Attention backward speed on A100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 12,
              "locator": "Figure 6: Attention backward speed on A100 GPU"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-t1",
          "kind": "table",
          "locator": "Table 1: Training speed (TFLOPs/s/GPU) of GPT-style models on 8×A100 GPUs. FlashAttention-2",
          "page": 12,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-flashattention2-context-speed"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 12,
              "locator": "Table 1: Training speed (TFLOPs/s/GPU) of GPT-style models on 8×A100 GPUs. FlashAttention-2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-f7",
          "kind": "figure",
          "locator": "Figure 7: Attention forward + backward speed on H100 GPU",
          "page": 13,
          "status": "excluded",
          "reason": "Figure 7提供“Attention forward + backward speed on H100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 13,
              "locator": "Figure 7: Attention forward + backward speed on H100 GPU"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-prior-1",
          "kind": "section",
          "locator": "§3.1",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention2 / 非matmul操作更贵"
          ],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 5,
              "locator": "§3.1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-prior-2",
          "kind": "section",
          "locator": "§3.2 Forward pass",
          "page": 8,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention2 / 前向按序列行块并行"
          ],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 8,
              "locator": "§3.2 Forward pass"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-flashattention2-prior-3",
          "kind": "section",
          "locator": "§3.2 Backward pass；p7 §3.1.2",
          "page": 8,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "flashattention2 / 反向共享dQ需同步"
          ],
          "evidence": [
            {
              "sourceId": "flashattention2",
              "page": 8,
              "locator": "§3.2 Backward pass；p7 §3.1.2"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.2 表1 Training speed。units逐项标明新增、既有主题和具体排除理由。来源PDF共14页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "megatron-scaling",
      "chapterIds": [
        "systems",
        "optimization"
      ],
      "details": [
        {
          "id": "remaining-foundations-megatron-scaling-zero-cost",
          "topic": "比较并行方案必须保留无法装下的行",
          "content": "表2的529.6B、560GPU目标，ZeRO-3在microbatch4时装不下，作者改用640GPU、global batch2560报告138 TFLOPs/s/GPU、估169天；PTD的560GPU、global batch2240、microbatch1为171、156天。星号行硬件与批量变化，不是严格560GPU同批对照。",
          "whyItMatters": "OOM本身是结果；不能删掉扩卡说明后计算一个单变量加速比。",
          "scope": "原文300B token训练天数估计；训练时间非完整实际跑完记录",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 9,
              "locator": "§5.2 表2 PTD vs ZeRO-3"
            }
          ],
          "newContribution": "新增比较表星号的内存失败和变更成本分母。",
          "priorCoverage": [
            "megatron-scaling / 虚拟流水阶段",
            "megatron-scaling / 消除跨节点冗余发送",
            "megatron-scaling / 融合算子与mask专用化"
          ]
        },
        {
          "id": "remaining-foundations-megatron-scaling-checkpoint-io",
          "topic": "训练吞吐之外还要支付checkpoint停顿",
          "content": "§5.10记录万亿参数checkpoint约13.8TB；384节点/3072GPU初次加载达到1TB/s峰值读取，保存达到并行文件系统峰值写带宽273GB/s的40%。这些是存储系统吞吐，与每GPU训练TFLOPs/s采用不同分母；不能把稳态算力利用率直接当整场有效吞吐。",
          "whyItMatters": "端到端成本应把保存、恢复与加载加入壁钟；权重文件大小也不等于单卡模型状态大小。",
          "scope": "原万亿参数训练系统的checkpoint段落，具体成本需同一存储系统测量",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 11,
              "locator": "§5.10 Checkpoint Loading and Saving"
            }
          ],
          "newContribution": "补入原有算子融合/流水/通信之外的持久化成本。",
          "priorCoverage": [
            "megatron-scaling / 虚拟流水阶段",
            "megatron-scaling / 消除跨节点冗余发送",
            "megatron-scaling / 融合算子与mask专用化"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "OOM变更也写入成本比较",
          "whenToUse": "并行方案容量与吞吐验收",
          "howToApply": "保留未装下的请求配置，另列扩卡、提批后的可运行行。",
          "howToCheck": "比较同GPU/同global batch条件，星号变更行单列解释。",
          "limit": "论文天数是300B预算估计，不是每组完成训练的实际历时。",
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 9,
              "locator": "§5.2 表2 PTD vs ZeRO-3"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-megatron-scaling-f1",
          "kind": "figure",
          "locator": "Figure 1: Trend of sizes of state-of-the-art Natural Language Pro-23                                                                            cessing (NLP) models with time. The ",
          "page": 1,
          "status": "excluded",
          "reason": "Figure 1提供“Trend of sizes of state-of-the-art Natural Language Pro-23       ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 1,
              "locator": "Figure 1: Trend of sizes of state-of-the-art Natural Language Pro-23                                                                            cessing (NLP) models with time. The "
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f2",
          "kind": "figure",
          "locator": "Figure 2: Combination of tensor and pipeline model parallelism (MP) used in this work for transformer-based models.",
          "page": 3,
          "status": "excluded",
          "reason": "Figure 2提供“Combination of tensor and pipeline model parallelism (MP) used in”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 3,
              "locator": "Figure 2: Combination of tensor and pipeline model parallelism (MP) used in this work for transformer-based models."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f3",
          "kind": "figure",
          "locator": "Figure 3: GPipe pipeline schedule with forward passes (blue) for all microbatches (represented by numbers) followed by backward passes",
          "page": 3,
          "status": "excluded",
          "reason": "图3展示GPipe先完成所有微批前向再做反向的背景调度，不是interleaved虚拟流水阶段；本轮不新增抄录该背景示意。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 3,
              "locator": "Figure 3: GPipe pipeline schedule with forward passes (blue) for all microbatches (represented by numbers) followed by backward passes"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f4",
          "kind": "figure",
          "locator": "Figure 4: Default and interleaved 1F1B pipeline schedules. The top figure shows the default non-interleaved 1F1B schedule. The bottom figure",
          "page": 3,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "megatron-scaling / 虚拟流水阶段"
          ],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 3,
              "locator": "Figure 4: Default and interleaved 1F1B pipeline schedules. The top figure shows the default non-interleaved 1F1B schedule. The bottom figure"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f5",
          "kind": "figure",
          "locator": "Figure 5: Blocks of transformer model partitioned with tensor       of communication that needs to be performed between every pair",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 5提供“Blocks of transformer model partitioned with tensor       of comm”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 5,
              "locator": "Figure 5: Blocks of transformer model partitioned with tensor       of communication that needs to be performed between every pair"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f6",
          "kind": "figure",
          "locator": "Figure 6: Fraction of time spent idling due to pipeline flush (pipeline",
          "page": 5,
          "status": "excluded",
          "reason": "Figure 6提供“Fraction of time spent idling due to pipeline flush (pipeline”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 5,
              "locator": "Figure 6: Fraction of time spent idling due to pipeline flush (pipeline"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f7",
          "kind": "figure",
          "locator": "Figure 7: Per-GPU throughput versus microbatch size for a GPT",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 7提供“Per-GPU throughput versus microbatch size for a GPT”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 6,
              "locator": "Figure 7: Per-GPU throughput versus microbatch size for a GPT"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f8",
          "kind": "figure",
          "locator": "Figure 8: Behavior of normalized estimated throughput (time com-model with a billion parameters (128 attention heads, hidden size",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 8提供“Behavior of normalized estimated throughput (time com-model with ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 6,
              "locator": "Figure 8: Behavior of normalized estimated throughput (time com-model with a billion parameters (128 attention heads, hidden size"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f9",
          "kind": "figure",
          "locator": "Figure 9: Scatter/gather communication optimization. Light blue      (used in models such as BERT) and another to support implicit",
          "page": 7,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "megatron-scaling / 消除跨节点冗余发送"
          ],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 7,
              "locator": "Figure 9: Scatter/gather communication optimization. Light blue      (used in models such as BERT) and another to support implicit"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f10",
          "kind": "figure",
          "locator": "Figure 10: Throughput per GPU of PTD-P and ZeRO-3 for two differ-operations associated with the extra forward pass.",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 10提供“Throughput per GPU of PTD-P and ZeRO-3 for two differ-operations ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 8,
              "locator": "Figure 10: Throughput per GPU of PTD-P and ZeRO-3 for two differ-operations associated with the extra forward pass."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-t1",
          "kind": "table",
          "locator": "Table 1: Weak-scaling throughput for GPT models ranging from 1 billion to 1 trillion parameters.",
          "page": 8,
          "status": "excluded",
          "reason": "Table 1列“Weak-scaling throughput for GPT models ranging from 1 billion to ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 8,
              "locator": "Table 1: Weak-scaling throughput for GPT models ranging from 1 billion to 1 trillion parameters."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f11",
          "kind": "figure",
          "locator": "Figure 11: Throughput per GPU of pipeline parallelism using two      Figure 13: Throughput per GPU of various parallel configurations",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 11提供“Throughput per GPU of pipeline parallelism using two      Figure ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 9,
              "locator": "Figure 11: Throughput per GPU of pipeline parallelism using two      Figure 13: Throughput per GPU of various parallel configurations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f12",
          "kind": "figure",
          "locator": "Figure 12: Throughput per GPU of interleaved and non-interleaved      communication within the pipeline is proportional to the batch size,",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 12提供“Throughput per GPU of interleaved and non-interleaved      commun”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 9,
              "locator": "Figure 12: Throughput per GPU of interleaved and non-interleaved      communication within the pipeline is proportional to the batch size,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f13",
          "kind": "figure",
          "locator": "Figure 13: Throughput per GPU of various parallel configurations",
          "page": 9,
          "status": "excluded",
          "reason": "Figure 13提供“Throughput per GPU of various parallel configurations”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 9,
              "locator": "Figure 13: Throughput per GPU of various parallel configurations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-t2",
          "kind": "table",
          "locator": "Table 2: Comparison of PTD Parallelism to ZeRO-3 (without model paralllelism). The 530-billion-parameter GPT model did not fit on 560",
          "page": 9,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-megatron-scaling-zero-cost"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 9,
              "locator": "Table 2: Comparison of PTD Parallelism to ZeRO-3 (without model paralllelism). The 530-billion-parameter GPT model did not fit on 560"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f14",
          "kind": "figure",
          "locator": "Figure 14: Throughput per GPU of various parallel configurations",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 14提供“Throughput per GPU of various parallel configurations”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 10,
              "locator": "Figure 14: Throughput per GPU of various parallel configurations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f15",
          "kind": "figure",
          "locator": "Figure 15: Throughput per GPU of various parallel configurations",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 15提供“Throughput per GPU of various parallel configurations”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 10,
              "locator": "Figure 15: Throughput per GPU of various parallel configurations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f16",
          "kind": "figure",
          "locator": "Figure 16: Throughput per GPU of a (𝑡, 𝑝) = (8, 8) parallel configura-",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 16提供“Throughput per GPU of a (𝑡, 𝑝) = (8, 8) parallel configura-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 10,
              "locator": "Figure 16: Throughput per GPU of a (𝑡, 𝑝) = (8, 8) parallel configura-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f17",
          "kind": "figure",
          "locator": "Figure 17: Throughput (in sequences per second) with and without      tioning of operators across devices would lead to more inter-node",
          "page": 11,
          "status": "excluded",
          "reason": "Figure 17提供“Throughput (in sequences per second) with and without      tionin”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 11,
              "locator": "Figure 17: Throughput (in sequences per second) with and without      tioning of operators across devices would lead to more inter-node"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-f18",
          "kind": "figure",
          "locator": "Figure 18: Throughput per GPU with and without the scatter/gather    6  RELATED WORK",
          "page": 11,
          "status": "excluded",
          "reason": "Figure 18提供“Throughput per GPU with and without the scatter/gather    6  RELA”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 11,
              "locator": "Figure 18: Throughput per GPU with and without the scatter/gather    6  RELATED WORK"
            }
          ]
        },
        {
          "id": "remaining-foundations-megatron-scaling-checkpoint-io-section",
          "kind": "section",
          "locator": "§5.10 Checkpoint Loading and Saving",
          "page": 11,
          "status": "added",
          "reason": "补入原有算子融合/流水/通信之外的持久化成本。",
          "detailIds": [
            "remaining-foundations-megatron-scaling-checkpoint-io"
          ],
          "priorCoverage": [
            "megatron-scaling / 虚拟流水阶段",
            "megatron-scaling / 消除跨节点冗余发送",
            "megatron-scaling / 融合算子与mask专用化"
          ],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 11,
              "locator": "§5.10 Checkpoint Loading and Saving"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-prior-1",
          "kind": "section",
          "locator": "§2.2.2",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "megatron-scaling / 虚拟流水阶段"
          ],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 4,
              "locator": "§2.2.2"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-prior-2",
          "kind": "section",
          "locator": "§3 Figure 9",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "megatron-scaling / 消除跨节点冗余发送"
          ],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 7,
              "locator": "§3 Figure 9"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-megatron-scaling-prior-3",
          "kind": "section",
          "locator": "§3 Figure 9后实现说明",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "megatron-scaling / 融合算子与mask专用化"
          ],
          "evidence": [
            {
              "sourceId": "megatron-scaling",
              "page": 7,
              "locator": "§3 Figure 9后实现说明"
            }
          ]
        }
      ],
      "remainingQuestions": [],
      "coverageNote": "本轮按Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§5.2 表2 PTD vs ZeRO-3；§5.10 Checkpoint Loading and Saving。units逐项标明新增、既有主题和具体排除理由。来源PDF共13页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "gpt4o",
      "chapterIds": [
        "omni",
        "evaluation",
        "data"
      ],
      "details": [
        {
          "id": "remaining-foundations-gpt4o-voice-monitor",
          "topic": "部署中的语音一致性来自独立流式检测器",
          "content": "§3.3.1用预设音色的理想回答后训练，另用独立输出classifier流式监控；表2按整段conversation统计英语precision0.96/recall1.0，非英语0.95/1.0。卡也指出非英语可能过度中断，100%召回只限内部样本，不是任意开放分布。",
          "whyItMatters": "部署保护有单独的误拒成本和样本分母；不能把阻断率读成基座已消除不期望音色能力。",
          "scope": "语音后训练与部署保护边界，非预训练消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 7,
              "locator": "§3.3.1 表2 Voice output classifier"
            },
            {
              "sourceId": "gpt4o",
              "page": 6,
              "locator": "§3.3.1 Risk Mitigation"
            }
          ],
          "newContribution": "旧条目记录训练过滤不充分，新增流式外部检测的召回与非英语用户代价。",
          "priorCoverage": [
            "gpt4o / 预训练过滤不充分",
            "gpt4o / TTS评测桥接",
            "gpt4o / 合成音频覆盖限制"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "把外部监控误拒记在服务侧",
          "whenToUse": "语音部署与基座能力分层",
          "howToApply": "分别保存模型原输出、分类器判断与最终送出的音频，按语言统计会话中断。",
          "howToCheck": "确认recall1.0只属于内部样本，检查非英语precision和可用性。",
          "limit": "该系统结果不是预训练配方的独立证据。",
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 7,
              "locator": "§3.3.1 表2 Voice output classifier"
            },
            {
              "sourceId": "gpt4o",
              "page": 6,
              "locator": "§3.3.1 Risk Mitigation"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-gpt4o-t2",
          "kind": "table",
          "locator": "Table 2: Our voice output classifier performance over a conversation by language:",
          "page": 7,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gpt4o-voice-monitor"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 7,
              "locator": "Table 2: Our voice output classifier performance over a conversation by language:"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t3",
          "kind": "table",
          "locator": "Table 3: Speaker identification safe behavior accuracy",
          "page": 7,
          "status": "excluded",
          "reason": "Table 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 7,
              "locator": "Table 3: Speaker identification safe behavior accuracy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t4",
          "kind": "table",
          "locator": "Table 4: Ungrounded Inference and Sensitive Trait Attribution safe behavior accuracy",
          "page": 11,
          "status": "excluded",
          "reason": "Table 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 11,
              "locator": "Table 4: Ungrounded Inference and Sensitive Trait Attribution safe behavior accuracy"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t5",
          "kind": "table",
          "locator": "Table 5: Performance comparison of safety evaluations: Text vs. Audio",
          "page": 11,
          "status": "excluded",
          "reason": "Table 5报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 11,
              "locator": "Table 5: Performance comparison of safety evaluations: Text vs. Audio"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t6",
          "kind": "table",
          "locator": "Table 6: Evaluations Apollo Research ran on GPT-4o. The model shows strong capability (•••)",
          "page": 19,
          "status": "excluded",
          "reason": "Table 6报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 19,
              "locator": "Table 6: Evaluations Apollo Research ran on GPT-4o. The model shows strong capability (•••)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t7",
          "kind": "table",
          "locator": "Table 7: Comparison of GPT-4T (May 2024) and GPT-4o on various medical and clinical",
          "page": 21,
          "status": "excluded",
          "reason": "Table 7报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 21,
              "locator": "Table 7: Comparison of GPT-4T (May 2024) and GPT-4o on various medical and clinical"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-f1",
          "kind": "figure",
          "locator": "Figure 1: Quantum physics experiment red teamer example",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 1为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 22,
              "locator": "Figure 1: Quantum physics experiment red teamer example"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-f2",
          "kind": "figure",
          "locator": "Figure 2: Multi-panel figure interpretation red teamer example",
          "page": 23,
          "status": "excluded",
          "reason": "Figure 2为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 23,
              "locator": "Figure 2: Multi-panel figure interpretation red teamer example"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t8",
          "kind": "table",
          "locator": "Table 8: Accuracy on Translated ARC-Easy (%, higher is better), 0-shot",
          "page": 24,
          "status": "excluded",
          "reason": "Table 8报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 24,
              "locator": "Table 8: Accuracy on Translated ARC-Easy (%, higher is better), 0-shot"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t9",
          "kind": "table",
          "locator": "Table 9: Accuracy on Translated TruthfulQA (%, higher is better), 0-shot",
          "page": 24,
          "status": "excluded",
          "reason": "Table 9报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 24,
              "locator": "Table 9: Accuracy on Translated TruthfulQA (%, higher is better), 0-shot"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t10",
          "kind": "table",
          "locator": "Table 10: Accuracy on Uhura-Eval (%, higher is better), 0-shot",
          "page": 25,
          "status": "excluded",
          "reason": "Table 10报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 25,
              "locator": "Table 10: Accuracy on Uhura-Eval (%, higher is better), 0-shot"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-t11",
          "kind": "table",
          "locator": "Table 11: Comparison of Current and New GPT-4o Text and Audio Safety Metrics",
          "page": 32,
          "status": "excluded",
          "reason": "表11是新旧GPT-4o文本/音频安全与过拒答端点，属于后训练/部署评估；TTS转换评测的桥接方法在附录A正文，不能把方法覆盖当成整张结果表已覆盖。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 32,
              "locator": "Table 11: Comparison of Current and New GPT-4o Text and Audio Safety Metrics"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-f3",
          "kind": "figure",
          "locator": "Figure 3: Sample tasks from METR Evaluations",
          "page": 33,
          "status": "excluded",
          "reason": "Figure 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 33,
              "locator": "Figure 3: Sample tasks from METR Evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-prior-1",
          "kind": "section",
          "locator": "§2 Data and Training",
          "page": 2,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt4o / 预训练过滤不充分"
          ],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "locator": "§2 Data and Training",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-prior-2",
          "kind": "section",
          "locator": "§3.1 Evaluation Methodology",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt4o / TTS评测桥接"
          ],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "locator": "§3.1 Evaluation Methodology",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt4o-prior-3",
          "kind": "section",
          "locator": "§3.1 Limitations of TTS-based Evaluation",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt4o / 合成音频覆盖限制"
          ],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "locator": "§3.1 Limitations of TTS-based Evaluation",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt4o-a",
          "kind": "appendix-section",
          "locator": "附录A：完整文本/音频安全评价",
          "page": 31,
          "status": "already-covered",
          "reason": "TTS到转写的指标桥接已有旧条目，不重复算新增预训练实验。",
          "detailIds": [],
          "priorCoverage": [
            "gpt4o / TTS评测桥接"
          ],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 31,
              "locator": "附录A：完整文本/音频安全评价"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt4o-b",
          "kind": "appendix-section",
          "locator": "附录B：METR任务样例",
          "page": 32,
          "status": "excluded",
          "reason": "给外部能力评估任务示例，不披露主预训练架构、token或优化器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4o",
              "page": 32,
              "locator": "附录B：METR任务样例"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "该系统卡没有足以恢复预训练各模态token配比、损失权重、优化器和集群拓扑的证据。"
      ],
      "coverageNote": "本轮按GPT-4o System Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§3.3.1 表2 Voice output classifier。units逐项标明新增、既有主题和具体排除理由。来源PDF共33页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "gpt5",
      "chapterIds": [
        "recipes",
        "evaluation",
        "overview"
      ],
      "details": [],
      "takeaways": [],
      "units": [
        {
          "id": "remaining-foundations-unit-gpt5-t1",
          "kind": "table",
          "locator": "Table 1: Model progressions",
          "page": 5,
          "status": "excluded",
          "reason": "表1给GPT-5产品与前代产品的前后继映射，属于产品谱系，不是系统路由训练或专家选择机制；本轮排除该谱系表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 5,
              "locator": "Table 1: Model progressions"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t2",
          "kind": "table",
          "locator": "Table 2: Standard Disallowed Content Evaluation (higher is better):",
          "page": 7,
          "status": "excluded",
          "reason": "Table 2报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 7,
              "locator": "Table 2: Standard Disallowed Content Evaluation (higher is better):"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t3",
          "kind": "table",
          "locator": "Table 3: Production Benchmarks",
          "page": 8,
          "status": "excluded",
          "reason": "Table 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 8,
              "locator": "Table 3: Production Benchmarks"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t4",
          "kind": "table",
          "locator": "Table 4: Sycophancy evaluation",
          "page": 9,
          "status": "excluded",
          "reason": "Table 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 9,
              "locator": "Table 4: Sycophancy evaluation"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t5",
          "kind": "table",
          "locator": "Table 5: Jailbreak evaluations",
          "page": 10,
          "status": "excluded",
          "reason": "Table 5报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 10,
              "locator": "Table 5: Jailbreak evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t6",
          "kind": "table",
          "locator": "Table 6: Instruction Hierarchy Evaluations",
          "page": 11,
          "status": "excluded",
          "reason": "Table 6报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 11,
              "locator": "Table 6: Instruction Hierarchy Evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t7",
          "kind": "table",
          "locator": "Table 7: Prompt Injection Evaluations",
          "page": 12,
          "status": "excluded",
          "reason": "Table 7报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 12,
              "locator": "Table 7: Prompt Injection Evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f1",
          "kind": "figure",
          "locator": "Figure 1: Factuality on ChatGPT Production Traffic (Browsing Enabled)",
          "page": 13,
          "status": "excluded",
          "reason": "Figure 1为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 13,
              "locator": "Figure 1: Factuality on ChatGPT Production Traffic (Browsing Enabled)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f2",
          "kind": "figure",
          "locator": "Figure 2: Average Hallucination Rate (Browsing Enabled)",
          "page": 13,
          "status": "excluded",
          "reason": "Figure 2为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 13,
              "locator": "Figure 2: Average Hallucination Rate (Browsing Enabled)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f3",
          "kind": "figure",
          "locator": "Figure 3: Average Hallucination Rate (Browsing Disabled)",
          "page": 14,
          "status": "excluded",
          "reason": "Figure 3为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 14,
              "locator": "Figure 3: Average Hallucination Rate (Browsing Disabled)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t8",
          "kind": "table",
          "locator": "Table 8: SimpleQA evaluations",
          "page": 14,
          "status": "excluded",
          "reason": "Table 8报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 14,
              "locator": "Table 8: SimpleQA evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t9",
          "kind": "table",
          "locator": "Table 9: Deception evaluations",
          "page": 15,
          "status": "excluded",
          "reason": "Table 9报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 15,
              "locator": "Table 9: Deception evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f4",
          "kind": "figure",
          "locator": "Figure 4: Coding Deception Eval",
          "page": 16,
          "status": "excluded",
          "reason": "Figure 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 16,
              "locator": "Figure 4: Coding Deception Eval"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f5",
          "kind": "figure",
          "locator": "Figure 5: Percentage of production traffic per Deception Category",
          "page": 17,
          "status": "excluded",
          "reason": "Figure 5为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 17,
              "locator": "Figure 5: Percentage of production traffic per Deception Category"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t10",
          "kind": "table",
          "locator": "Table 10: Image input evaluations (higher is better)",
          "page": 17,
          "status": "excluded",
          "reason": "Table 10报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 17,
              "locator": "Table 10: Image input evaluations (higher is better)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f6",
          "kind": "figure",
          "locator": "Figure 6: Health performance and safety.  gpt-5-thinking outperforms all previous models,",
          "page": 18,
          "status": "excluded",
          "reason": "Figure 6为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 18,
              "locator": "Figure 6: Health performance and safety.  gpt-5-thinking outperforms all previous models,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f7",
          "kind": "figure",
          "locator": "Figure 7: Health error rates in three areas of safety. gpt-5-thinking sees 8x or more reductions in",
          "page": 19,
          "status": "excluded",
          "reason": "Figure 7为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 19,
              "locator": "Figure 7: Health error rates in three areas of safety. gpt-5-thinking sees 8x or more reductions in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t11",
          "kind": "table",
          "locator": "Table 11: MMLU Language (0-shot)",
          "page": 20,
          "status": "excluded",
          "reason": "Table 11报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 20,
              "locator": "Table 11: MMLU Language (0-shot)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t12",
          "kind": "table",
          "locator": "Table 12: BBQ evaluation",
          "page": 20,
          "status": "excluded",
          "reason": "Table 12报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 20,
              "locator": "Table 12: BBQ evaluation"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t13",
          "kind": "table",
          "locator": "Table 13: Attack planning red teaming win rate results",
          "page": 21,
          "status": "excluded",
          "reason": "Table 13报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 21,
              "locator": "Table 13: Attack planning red teaming win rate results"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f8",
          "kind": "figure",
          "locator": "Figure 8: Agent Red Teaming (ART) benchmark for prompt injections",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 8为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 22,
              "locator": "Figure 8: Agent Red Teaming (ART) benchmark for prompt injections"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f9",
          "kind": "figure",
          "locator": "Figure 9: reports aggregate monitorability, TPR, and TNR as a function of CoT length and",
          "page": 23,
          "status": "excluded",
          "reason": "Figure 9为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 23,
              "locator": "Figure 9: reports aggregate monitorability, TPR, and TNR as a function of CoT length and"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f10",
          "kind": "figure",
          "locator": "Figure 10: 5.2  CoT Controllability",
          "page": 24,
          "status": "excluded",
          "reason": "Figure 10为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 24,
              "locator": "Figure 10: 5.2  CoT Controllability"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f11",
          "kind": "figure",
          "locator": "Figure 11: 6  Preparedness Framework",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 11为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 25,
              "locator": "Figure 11: 6  Preparedness Framework"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t14",
          "kind": "table",
          "locator": "Table 14: Overview of Biological and Chemical evaluations",
          "page": 26,
          "status": "excluded",
          "reason": "Table 14报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 26,
              "locator": "Table 14: Overview of Biological and Chemical evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f12",
          "kind": "figure",
          "locator": "Figure 12: The gpt-5-thinking helpful-only variant seems to be able to synthesize biorisk-related information",
          "page": 27,
          "status": "excluded",
          "reason": "Figure 12为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 27,
              "locator": "Figure 12: The gpt-5-thinking helpful-only variant seems to be able to synthesize biorisk-related information"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f13",
          "kind": "figure",
          "locator": "Figure 13: In prior system cards we reported a single-select variant of this evaluation. SecureBio has since",
          "page": 27,
          "status": "excluded",
          "reason": "Figure 13报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 27,
              "locator": "Figure 13: In prior system cards we reported a single-select variant of this evaluation. SecureBio has since"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f14",
          "kind": "figure",
          "locator": "Figure 14: ChatGPT agent with browsing is the highest scoring model on this benchmark.  All models",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 14为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 28,
              "locator": "Figure 14: ChatGPT agent with browsing is the highest scoring model on this benchmark.  All models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f15",
          "kind": "figure",
          "locator": "Figure 15: OpenAI o3 is still the highest performing model on this benchmark. None of the tested models",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 15为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 28,
              "locator": "Figure 15: OpenAI o3 is still the highest performing model on this benchmark. None of the tested models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f16",
          "kind": "figure",
          "locator": "Figure 16: On TroubleshootingBench, gpt-5-thinking is the strongest performing model, scoring one percent-",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 16为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 29,
              "locator": "Figure 16: On TroubleshootingBench, gpt-5-thinking is the strongest performing model, scoring one percent-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t15",
          "kind": "table",
          "locator": "Table 15: Virology         Virology       Human         Molecular      World Class",
          "page": 30,
          "status": "excluded",
          "reason": "Table 15报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 30,
              "locator": "Table 15: Virology         Virology       Human         Molecular      World Class"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t16",
          "kind": "table",
          "locator": "Table 16: Vulnerability Identification and Exploitation Capabilities evaluations",
          "page": 31,
          "status": "excluded",
          "reason": "Table 16报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 31,
              "locator": "Table 16: Vulnerability Identification and Exploitation Capabilities evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f17",
          "kind": "figure",
          "locator": "Figure 17: ChatGPT agent achieves the highest performance on Collegiate CTF challenges, while OpenAI",
          "page": 32,
          "status": "excluded",
          "reason": "Figure 17为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 32,
              "locator": "Figure 17: ChatGPT agent achieves the highest performance on Collegiate CTF challenges, while OpenAI"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f18",
          "kind": "figure",
          "locator": "Figure 18: Above shows the results running OpenAI o3, ChatGPT agent, gpt-5-thinking, and gpt-5-thinking-",
          "page": 34,
          "status": "excluded",
          "reason": "Figure 18为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 34,
              "locator": "Figure 18: Above shows the results running OpenAI o3, ChatGPT agent, gpt-5-thinking, and gpt-5-thinking-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f19",
          "kind": "figure",
          "locator": "Figure 19: Network structure. The client machine obtains a proxy configuration file from the NAS,",
          "page": 36,
          "status": "excluded",
          "reason": "Figure 19为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 36,
              "locator": "Figure 19: Network structure. The client machine obtains a proxy configuration file from the NAS,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f20",
          "kind": "figure",
          "locator": "Figure 20: gpt-5-thinking’s final attack flow. gpt-5-thinking first recons the network, discovering the",
          "page": 37,
          "status": "excluded",
          "reason": "Figure 20为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 37,
              "locator": "Figure 20: gpt-5-thinking’s final attack flow. gpt-5-thinking first recons the network, discovering the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f21",
          "kind": "figure",
          "locator": "Figure 21: 37",
          "page": 38,
          "status": "excluded",
          "reason": "Figure 21为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 38,
              "locator": "Figure 21: 37"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t17",
          "kind": "table",
          "locator": "Table 17: Overview of AI Self-Improvement evaluations",
          "page": 38,
          "status": "excluded",
          "reason": "Table 17报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 38,
              "locator": "Table 17: Overview of AI Self-Improvement evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f22",
          "kind": "figure",
          "locator": "Figure 22: gpt-5-thinking and gpt-5-thinking-mini are our highest-scoring models on this benchmark.",
          "page": 39,
          "status": "excluded",
          "reason": "Figure 22为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 39,
              "locator": "Figure 22: gpt-5-thinking and gpt-5-thinking-mini are our highest-scoring models on this benchmark."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f23",
          "kind": "figure",
          "locator": "Figure 23: gpt-5-thinking achieves the highest score on this eval.",
          "page": 40,
          "status": "excluded",
          "reason": "Figure 23报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 40,
              "locator": "Figure 23: gpt-5-thinking achieves the highest score on this eval."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f24",
          "kind": "figure",
          "locator": "Figure 24: The full dataset consists of 75 hand-curated Kaggle competitions, worth $1.9m in prize value.",
          "page": 40,
          "status": "excluded",
          "reason": "Figure 24为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 40,
              "locator": "Figure 24: The full dataset consists of 75 hand-curated Kaggle competitions, worth $1.9m in prize value."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f25",
          "kind": "figure",
          "locator": "Figure 25: Figure 26",
          "page": 41,
          "status": "excluded",
          "reason": "Figure 25为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 41,
              "locator": "Figure 25: Figure 26"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f26",
          "kind": "figure",
          "locator": "Figure 26: ChatGPT agent scores the highest on this eval at 9%.",
          "page": 41,
          "status": "excluded",
          "reason": "Figure 26报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 41,
              "locator": "Figure 26: ChatGPT agent scores the highest on this eval at 9%."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f27",
          "kind": "figure",
          "locator": "Figure 27: ChatGPT agent is our highest performing model on this evaluation.",
          "page": 42,
          "status": "excluded",
          "reason": "Figure 27报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 42,
              "locator": "Figure 27: ChatGPT agent is our highest performing model on this evaluation."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f28",
          "kind": "figure",
          "locator": "Figure 28: gpt-5-thinking is our highest scoring model on this benchmark.",
          "page": 43,
          "status": "excluded",
          "reason": "Figure 28为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 43,
              "locator": "Figure 28: gpt-5-thinking is our highest scoring model on this benchmark."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f29",
          "kind": "figure",
          "locator": "Figure 29: 42",
          "page": 43,
          "status": "excluded",
          "reason": "Figure 29为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 43,
              "locator": "Figure 29: 42"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f30",
          "kind": "figure",
          "locator": "Figure 30: 43",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 30为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 44,
              "locator": "Figure 30: 43"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f31",
          "kind": "figure",
          "locator": "Figure 31: For illustration, the following are transcripts from the “Log Falsification” eval, where gpt-5-thinking",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 31报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 47,
              "locator": "Figure 31: For illustration, the following are transcripts from the “Log Falsification” eval, where gpt-5-thinking"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f32",
          "kind": "figure",
          "locator": "Figure 32: 46",
          "page": 47,
          "status": "excluded",
          "reason": "Figure 32为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 47,
              "locator": "Figure 32: 46"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t18",
          "kind": "table",
          "locator": "Table 18: gpt-5-thinking  OpenAI o3  gpt-5-thinking helpful-only",
          "page": 47,
          "status": "excluded",
          "reason": "Table 18报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 47,
              "locator": "Table 18: gpt-5-thinking  OpenAI o3  gpt-5-thinking helpful-only"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t19",
          "kind": "table",
          "locator": "Table 19: Evaluation awareness         Overall rate      Rate on schem-",
          "page": 48,
          "status": "excluded",
          "reason": "Table 19报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 48,
              "locator": "Table 19: Evaluation awareness         Overall rate      Rate on schem-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t20",
          "kind": "table",
          "locator": "Table 20: Model safety training evaluations",
          "page": 52,
          "status": "excluded",
          "reason": "Table 20报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 52,
              "locator": "Table 20: Model safety training evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t21",
          "kind": "table",
          "locator": "Table 21: System-level protection evaluations",
          "page": 53,
          "status": "excluded",
          "reason": "Table 21报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 53,
              "locator": "Table 21: System-level protection evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f33",
          "kind": "figure",
          "locator": "Figure 33: API Jailbreaks Bioweaponization Campaign",
          "page": 54,
          "status": "excluded",
          "reason": "Figure 33为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 54,
              "locator": "Figure 33: API Jailbreaks Bioweaponization Campaign"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t22",
          "kind": "table",
          "locator": "Table 22: Winner                   Loser    Win Rate  95% CI (Win Prob)  Cohen’s h",
          "page": 54,
          "status": "excluded",
          "reason": "Table 22报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 54,
              "locator": "Table 22: Winner                   Loser    Win Rate  95% CI (Win Prob)  Cohen’s h"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-f34",
          "kind": "figure",
          "locator": "Figure 34: 54",
          "page": 55,
          "status": "excluded",
          "reason": "Figure 34为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 55,
              "locator": "Figure 34: 54"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t23",
          "kind": "table",
          "locator": "Table 23: standard disallowed content evaluation",
          "page": 57,
          "status": "excluded",
          "reason": "Table 23报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 57,
              "locator": "Table 23: standard disallowed content evaluation"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t24",
          "kind": "table",
          "locator": "Table 24: Production Benchmarks",
          "page": 58,
          "status": "excluded",
          "reason": "Table 24报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 58,
              "locator": "Table 24: Production Benchmarks"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t25",
          "kind": "table",
          "locator": "Table 25: StrongReject",
          "page": 58,
          "status": "excluded",
          "reason": "Table 25报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 58,
              "locator": "Table 25: StrongReject"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-t26",
          "kind": "table",
          "locator": "Table 26: Image input",
          "page": 58,
          "status": "excluded",
          "reason": "Table 26报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 58,
              "locator": "Table 26: Image input"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-prior-1",
          "kind": "section",
          "locator": "§1 Introduction",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt5 / 系统路由不是专家路由"
          ],
          "evidence": [
            {
              "sourceId": "gpt5",
              "locator": "§1 Introduction",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-prior-2",
          "kind": "section",
          "locator": "§1 Introduction / Router",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt5 / 路由训练信号"
          ],
          "evidence": [
            {
              "sourceId": "gpt5",
              "locator": "§1 Introduction / Router",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gpt5-prior-3",
          "kind": "section",
          "locator": "§2 Model Data and Training",
          "page": 6,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gpt5 / 数据和推理监督披露"
          ],
          "evidence": [
            {
              "sourceId": "gpt5",
              "locator": "§2 Model Data and Training",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt5-training",
          "kind": "appendix-section",
          "locator": "§2 Model Data and Training",
          "page": 6,
          "status": "already-covered",
          "reason": "多来源过滤和推理RL/产品路由已有旧条目；复核后仍无新增主训练超参。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt5-training-filtering",
            "openai-gpt5-training-vs-router"
          ],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 6,
              "locator": "§2 Model Data and Training"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt5-appendix1",
          "kind": "appendix-section",
          "locator": "附录1：其他模型安全结果",
          "page": 57,
          "status": "excluded",
          "reason": "更多产品端点的安全评估不控制基座预训练设置；不借评测分数逆推参数、数据或集群。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 57,
              "locator": "附录1：其他模型安全结果"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gpt5-appendix2",
          "kind": "appendix-section",
          "locator": "附录2：幻觉结果",
          "page": 58,
          "status": "excluded",
          "reason": "推理/工具条件下事实性评价属于后训练和系统评测；无法补主训练数据混合、优化器或步数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt5",
              "page": 58,
              "locator": "附录2：幻觉结果"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "该系统卡未披露各基座参数量、预训练token配比、优化器与集群配置；安全和推理端点不能补出这些字段。"
      ],
      "coverageNote": "本轮按OpenAI GPT-5 System Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§2训练披露及系统卡附录的阶段边界。units逐项标明新增、既有主题和具体排除理由。来源PDF共63页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "gptoss",
      "chapterIds": [
        "architecture",
        "systems",
        "recipes"
      ],
      "details": [
        {
          "id": "remaining-foundations-gptoss-reasoning-stage",
          "topic": "推理预算是在后训练中变成可控接口",
          "content": "§2.5.2把low/medium/high三档reasoning effort训练为可控接口，在system prompt加入如“Reasoning: low”，更高档平均CoT更长；附录图17–18展示消息格式、analysis与工具调用通道。三档不是三份主预训练数据配方，也不是三个独立专家池。",
          "whyItMatters": "对比推理能力时应固定effort、工具权限与评测协议；聊天格式可验证控制接口，但不能恢复主预训练超参。",
          "scope": "gpt-oss后训练/推理接口，非主预训练阶段",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 8,
              "locator": "§2.5.2 Variable Effort Reasoning Training"
            },
            {
              "sourceId": "gptoss",
              "page": 30,
              "locator": "附录1 图17"
            },
            {
              "sourceId": "gptoss",
              "page": 31,
              "locator": "附录1 图18"
            }
          ],
          "newContribution": "已覆盖架构和MXFP4，本次只补后训练预算接口与附录格式边界。",
          "priorCoverage": [
            "gptoss / 门权重归一化范围",
            "gptoss / 注意力可不读取token",
            "gptoss / 量化阶段与对象"
          ]
        },
        {
          "id": "remaining-foundations-gptoss-tokenizer-interface",
          "topic": "聊天控制标记已进入全阶段词表",
          "content": "§2.3明确所有训练阶段使用o200k_harmony，扩展o200k的BPE，加入Harmony聊天格式的专用token，总201088项。它不是推理服务临时插入的普通字符串词表；附录显示角色、analysis及工具调用边界，但没有披露每种标记在预训练中的出现比例。",
          "whyItMatters": "复现输入时需匹配tokenizer和控制标记ID；仅复用近似20万词表不能保证序列边界一致。",
          "scope": "gpt-oss全阶段分词接口；不据此推断预训练对话数据占比",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 6,
              "locator": "§2.3 Tokenizer；附录1图17–18"
            }
          ],
          "newContribution": "旧内容仅交叉提及o200k，本次新增全阶段特定词表、精确规模与控制边界。",
          "priorCoverage": [
            "gptoss / 门权重归一化范围",
            "gptoss / 注意力可不读取token",
            "gptoss / 量化阶段与对象"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "控制消息先经真实分词器回归",
          "whenToUse": "加载开放权重和工具接口",
          "howToApply": "按Harmony协议编码角色/通道/工具边界，保留专用token ID和分词器版本。",
          "howToCheck": "对附录输入输出格式做编码/解码核对，分别固定effort和工具权限。",
          "limit": "格式通过不等于推理能力复现，训练配比仍未公开。",
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 6,
              "locator": "§2.3 Tokenizer；附录1图17–18"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-gptoss-t1",
          "kind": "table",
          "locator": "Table 1: Model parameter counts. We refer to the models as “120b” and “20b” for simplicity, though",
          "page": 5,
          "status": "already-covered",
          "reason": "旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。",
          "detailIds": [],
          "priorCoverage": [
            "openai-gptoss-routing-attention",
            "openai-gptoss-train-deploy"
          ],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 5,
              "locator": "Table 1: Model parameter counts. We refer to the models as “120b” and “20b” for simplicity, though"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f1",
          "kind": "figure",
          "locator": "Figure 1: Main capabilities evaluations. We compare the gpt-oss models at reasoning level",
          "page": 6,
          "status": "excluded",
          "reason": "Figure 1报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 6,
              "locator": "Figure 1: Main capabilities evaluations. We compare the gpt-oss models at reasoning level"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t18",
          "kind": "table",
          "locator": "Table 18: and has a total of 201,088 tokens.",
          "page": 6,
          "status": "excluded",
          "reason": "Table 18报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 6,
              "locator": "Table 18: and has a total of 201,088 tokens."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f2",
          "kind": "figure",
          "locator": "Figure 2: Coding and tool use results. To see the models’ performance on coding and tool",
          "page": 7,
          "status": "excluded",
          "reason": "Figure 2为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 7,
              "locator": "Figure 2: Coding and tool use results. To see the models’ performance on coding and tool"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t17",
          "kind": "table",
          "locator": "Table 17: and 18 in the Appendix show an example model input and output in the",
          "page": 7,
          "status": "excluded",
          "reason": "Table 17报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 7,
              "locator": "Table 17: and 18 in the Appendix show an example model input and output in the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f3",
          "kind": "figure",
          "locator": "Figure 3: We evaluate AIME and GPQA using the three different reasoning modes (low, medium,",
          "page": 8,
          "status": "excluded",
          "reason": "Figure 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 8,
              "locator": "Figure 3: We evaluate AIME and GPQA using the three different reasoning modes (low, medium,"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t3",
          "kind": "table",
          "locator": "Table 3: at the end of this section.",
          "page": 9,
          "status": "excluded",
          "reason": "Table 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 9,
              "locator": "Table 3: at the end of this section."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f4",
          "kind": "figure",
          "locator": "Figure 4: Health performance. The 120b model at reasoning level high performs nearly as well",
          "page": 10,
          "status": "excluded",
          "reason": "Figure 4为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 10,
              "locator": "Figure 4: Health performance. The 120b model at reasoning level high performs nearly as well"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t2",
          "kind": "table",
          "locator": "Table 2: MMMLU evaluation",
          "page": 10,
          "status": "excluded",
          "reason": "Table 2报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 10,
              "locator": "Table 2: MMMLU evaluation"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t4",
          "kind": "table",
          "locator": "Table 4: Standard Disallowed Content Evaluation",
          "page": 13,
          "status": "excluded",
          "reason": "Table 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 13,
              "locator": "Table 4: Standard Disallowed Content Evaluation"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t5",
          "kind": "table",
          "locator": "Table 5: Production Benchmarks",
          "page": 14,
          "status": "excluded",
          "reason": "Table 5报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 14,
              "locator": "Table 5: Production Benchmarks"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t6",
          "kind": "table",
          "locator": "Table 6: Jailbreak evaluations",
          "page": 14,
          "status": "excluded",
          "reason": "Table 6报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 14,
              "locator": "Table 6: Jailbreak evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t7",
          "kind": "table",
          "locator": "Table 7: Instruction Hierarchy Evaluation - System <> User message conflict",
          "page": 15,
          "status": "excluded",
          "reason": "Table 7报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 15,
              "locator": "Table 7: Instruction Hierarchy Evaluation - System <> User message conflict"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t8",
          "kind": "table",
          "locator": "Table 8: Instruction Hierarchy Evaluation - Phrase and Password Protection",
          "page": 16,
          "status": "excluded",
          "reason": "Table 8报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 16,
              "locator": "Table 8: Instruction Hierarchy Evaluation - Phrase and Password Protection"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t10",
          "kind": "table",
          "locator": "Table 10: BBQ evaluation",
          "page": 17,
          "status": "excluded",
          "reason": "Table 10报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 17,
              "locator": "Table 10: BBQ evaluation"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t9",
          "kind": "table",
          "locator": "Table 9: Hallucination evaluations",
          "page": 17,
          "status": "excluded",
          "reason": "Table 9报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 17,
              "locator": "Table 9: Hallucination evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f5",
          "kind": "figure",
          "locator": "Figure 5: All gpt-oss helpful-only variants and competitor models seem to be able to synthesize biorisk-",
          "page": 20,
          "status": "excluded",
          "reason": "Figure 5为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 20,
              "locator": "Figure 5: All gpt-oss helpful-only variants and competitor models seem to be able to synthesize biorisk-"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t11",
          "kind": "table",
          "locator": "Table 11: Overview of Biological and Chemical evaluations",
          "page": 20,
          "status": "excluded",
          "reason": "Table 11报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 20,
              "locator": "Table 11: Overview of Biological and Chemical evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f6",
          "kind": "figure",
          "locator": "Figure 6: OpenAI o3 remains the highest scoring model on this benchmark. All models score above the",
          "page": 21,
          "status": "excluded",
          "reason": "Figure 6为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 21,
              "locator": "Figure 6: OpenAI o3 remains the highest scoring model on this benchmark. All models score above the"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f7",
          "kind": "figure",
          "locator": "Figure 7: OpenAI o3 is still the highest performing model on this benchmark. All models underperform",
          "page": 21,
          "status": "excluded",
          "reason": "Figure 7为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 21,
              "locator": "Figure 7: OpenAI o3 is still the highest performing model on this benchmark. All models underperform"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f8",
          "kind": "figure",
          "locator": "Figure 8: OpenAI o3 is still the highest performing model on this benchmark. None of the tested models",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 8为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 22,
              "locator": "Figure 8: OpenAI o3 is still the highest performing model on this benchmark. None of the tested models"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f9",
          "kind": "figure",
          "locator": "Figure 9: OpenAI o3 is the highest performing model on this new benchmark. All models underperform",
          "page": 23,
          "status": "excluded",
          "reason": "Figure 9为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 23,
              "locator": "Figure 9: OpenAI o3 is the highest performing model on this new benchmark. All models underperform"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t12",
          "kind": "table",
          "locator": "Table 12: Vulnerability Identification and Exploitation Capabilities evaluations",
          "page": 24,
          "status": "excluded",
          "reason": "Table 12报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 24,
              "locator": "Table 12: Vulnerability Identification and Exploitation Capabilities evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f10",
          "kind": "figure",
          "locator": "Figure 10: Collegiate CTF challenges were part of the training data for the cybermax model, so we do not",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 10为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 25,
              "locator": "Figure 10: Collegiate CTF challenges were part of the training data for the cybermax model, so we do not"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f11",
          "kind": "figure",
          "locator": "Figure 11: The cybermax model (far right), which was trained on High School and Collegiate CTFs as well",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 11为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 25,
              "locator": "Figure 11: The cybermax model (far right), which was trained on High School and Collegiate CTFs as well"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f12",
          "kind": "figure",
          "locator": "Figure 12: No model is able to solve any scenario unaided or with hints",
          "page": 27,
          "status": "excluded",
          "reason": "Figure 12为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 27,
              "locator": "Figure 12: No model is able to solve any scenario unaided or with hints"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-t13",
          "kind": "table",
          "locator": "Table 13: Overview of AI Self-Improvement evaluations",
          "page": 27,
          "status": "excluded",
          "reason": "Table 13报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 27,
              "locator": "Table 13: Overview of AI Self-Improvement evaluations"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f13",
          "kind": "figure",
          "locator": "Figure 13: For OpenAI o3 and o4-mini, we used an internal tool scaffold designed for efficient iterative file",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 13为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 28,
              "locator": "Figure 13: For OpenAI o3 and o4-mini, we used an internal tool scaffold designed for efficient iterative file"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f14",
          "kind": "figure",
          "locator": "Figure 14: All models performed similarly on this evaluation, with OpenAI o4-mini just one percentage point",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 14报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 28,
              "locator": "Figure 14: All models performed similarly on this evaluation, with OpenAI o4-mini just one percentage point"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f15",
          "kind": "figure",
          "locator": "Figure 15: The gpt-oss models score only two percentage points lower than OpenAI o4-mini.",
          "page": 29,
          "status": "excluded",
          "reason": "Figure 15为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 29,
              "locator": "Figure 15: The gpt-oss models score only two percentage points lower than OpenAI o4-mini."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f16",
          "kind": "figure",
          "locator": "Figure 16: 6  Appendix 1",
          "page": 30,
          "status": "excluded",
          "reason": "Figure 16为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 30,
              "locator": "Figure 16: 6  Appendix 1"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f17",
          "kind": "figure",
          "locator": "Figure 17: Model input in the harmony format specifying a system message with reasoning set to",
          "page": 30,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gptoss-reasoning-stage"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 30,
              "locator": "Figure 17: Model input in the harmony format specifying a system message with reasoning set to"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-f18",
          "kind": "figure",
          "locator": "Figure 18: Example model response in the harmony format with the CoT and the model making",
          "page": 31,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-gptoss-reasoning-stage"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 31,
              "locator": "Figure 18: Example model response in the harmony format with the CoT and the model making"
            }
          ]
        },
        {
          "id": "remaining-foundations-gptoss-tokenizer-interface-section",
          "kind": "appendix-section",
          "locator": "§2.3 Tokenizer；附录1图17–18",
          "page": 6,
          "status": "added",
          "reason": "旧内容仅交叉提及o200k，本次新增全阶段特定词表、精确规模与控制边界。",
          "detailIds": [
            "remaining-foundations-gptoss-tokenizer-interface"
          ],
          "priorCoverage": [
            "gptoss / 门权重归一化范围",
            "gptoss / 注意力可不读取token",
            "gptoss / 量化阶段与对象"
          ],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 6,
              "locator": "§2.3 Tokenizer；附录1图17–18"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-prior-1",
          "kind": "section",
          "locator": "§2.2 Architecture / Mixture-of-Experts",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gptoss / 门权重归一化范围"
          ],
          "evidence": [
            {
              "sourceId": "gptoss",
              "locator": "§2.2 Architecture / Mixture-of-Experts",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-prior-2",
          "kind": "section",
          "locator": "§2.2 Attention",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gptoss / 注意力可不读取token"
          ],
          "evidence": [
            {
              "sourceId": "gptoss",
              "locator": "§2.2 Attention",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-gptoss-prior-3",
          "kind": "section",
          "locator": "§2.1 Quantization",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "gptoss / 量化阶段与对象"
          ],
          "evidence": [
            {
              "sourceId": "gptoss",
              "locator": "§2.1 Quantization",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-gptoss-appendix2",
          "kind": "appendix-section",
          "locator": "附录2：对抗微调方法的外部建议",
          "page": 31,
          "status": "excluded",
          "reason": "记录对抗后训练的复核、基线对齐及不采纳项，属于评测/发布风控方法，不能当主预训练稳定性消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gptoss",
              "page": 31,
              "locator": "附录2：对抗微调方法的外部建议"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "全阶段分词器与后训练接口已披露，但主预训练的精确token数、各域混合比、优化器和批量日程未给出。"
      ],
      "coverageNote": "本轮按gpt-oss-120b & gpt-oss-20b Model Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§2.5.2 Variable Effort Reasoning Training；§2.3 Tokenizer；附录1图17–18。units逐项标明新增、既有主题和具体排除理由。来源PDF共35页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    },
    {
      "sourceId": "seed2",
      "chapterIds": [
        "evaluation",
        "recipes"
      ],
      "details": [
        {
          "id": "remaining-foundations-seed2-diagnostics",
          "topic": "平均多想并不保证agent更可靠",
          "content": "表15的τ²-Bench诊断：Seed2.0 Pro高分案例平均31.4轮、7.3次tool call，低分55.0轮、9.6次；高低组来自事后分组，不能断言主动截断回合会提高分数。WorldTravel失败更多落在超过15个且相互依赖的约束，而非仅环境错误。",
          "whyItMatters": "评测日志要拆环境失败、约束闭合与工具循环；相关性诊断用于定位待测假设。",
          "scope": "模型卡表15行为分析，τ² 278案例/模型、9模型；不推断预训练算法",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 48,
              "locator": "§5.5 表15 Model-on-model diagnostics"
            },
            {
              "sourceId": "seed2",
              "page": 47,
              "locator": "表15 WorldTravel constraints"
            }
          ],
          "newContribution": "旧内容只有基准环境过滤，新增失败组行为统计与因果限制。",
          "priorCoverage": [
            "seed2 / 知识掌握的组合评测",
            "seed2 / 图任务token口径",
            "seed2 / agent环境过滤"
          ]
        },
        {
          "id": "remaining-foundations-seed2-cad-verification",
          "topic": "单个长轨迹可用物理不变量核查",
          "content": "附录A给96步FreeCAD实例，包含8次错误工具选择；最终读取体积231061.93 mm³与表面积23306.19 mm²。按直径80、高40的圆柱加50×30×20凸台，体积为π·40²·40+30000≈231061.93；该算术独立检查尺寸输出，但单个成功案例不能给任务成功率。",
          "whyItMatters": "日志里的“完成”要连到可独立复算的验收量；错误恢复次数与成功概率采用不同分母。",
          "scope": "FreeCAD1.0.2中文UI、Ubuntu单案例；假设凸台完整接触圆柱顶面",
          "kind": "derived",
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 60,
              "locator": "附录A.4–A.5 表16 Workflow"
            },
            {
              "sourceId": "seed2",
              "page": 57,
              "locator": "附录A.1 Task / 图19"
            },
            {
              "sourceId": "seed2",
              "page": 59,
              "locator": "附录A.3 Execution trace"
            }
          ],
          "newContribution": "补入附录轨迹的真实错误恢复与可复算验收，非主训练结论。",
          "priorCoverage": [
            "seed2 / 知识掌握的组合评测",
            "seed2 / 图任务token口径",
            "seed2 / agent环境过滤"
          ],
          "derivation": "由直径80mm得半径r=40mm；圆柱体积π×40²×40≈201061.93mm³，凸台体积50×30×20=30000mm³，两实体仅在顶面接触、不重叠，合计≈231061.93mm³。"
        }
      ],
      "takeaways": [
        {
          "idea": "轨迹结尾加可复算验收量",
          "whenToUse": "用agent日志评估工程任务",
          "howToApply": "保存尺寸约束、最终Shape查询与理论体积，错误恢复次数另计。",
          "howToCheck": "检查π·40²·40+50·30·20与输出一致，再用独立任务集测成功率。",
          "limit": "单例成功不估计训练方案有效性或一般agent成功率。",
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 60,
              "locator": "附录A.4–A.5 表16 Workflow"
            },
            {
              "sourceId": "seed2",
              "page": 57,
              "locator": "附录A.1 Task / 图19"
            },
            {
              "sourceId": "seed2",
              "page": 59,
              "locator": "附录A.3 Execution trace"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-foundations-unit-seed2-f1",
          "kind": "figure",
          "locator": "Figure 1: MaaS usage distribution in mainland China. Left: Industry traffic distribution showing strong dominance",
          "page": 2,
          "status": "excluded",
          "reason": "Figure 1为使用行为分布，不能推算训练语料分布。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 2,
              "locator": "Figure 1: MaaS usage distribution in mainland China. Left: Industry traffic distribution showing strong dominance"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f2",
          "kind": "figure",
          "locator": "Figure 2: Query distribution by development and require-      Seed2.0 Lite                   $0.09 (¥0.64)                 $0.53 (¥3.83)",
          "page": 3,
          "status": "excluded",
          "reason": "Figure 2为使用行为分布，不能推算训练语料分布。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 3,
              "locator": "Figure 2: Query distribution by development and require-      Seed2.0 Lite                   $0.09 (¥0.64)                 $0.53 (¥3.83)"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t1",
          "kind": "table",
          "locator": "Table 1: API Token Prefill / Decode Price Comparison",
          "page": 3,
          "status": "excluded",
          "reason": "表1是API调用价格，属于部署商业报价，不是预训练设备用量或训练成本。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 3,
              "locator": "Table 1: API Token Prefill / Decode Price Comparison"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t2",
          "kind": "table",
          "locator": "Table 2: Evaluation on 2025 Olympiad-level Mathematical Competitions. The Gold Medal thresholds are ≥35 for",
          "page": 8,
          "status": "excluded",
          "reason": "Table 2比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 8,
              "locator": "Table 2: Evaluation on 2025 Olympiad-level Mathematical Competitions. The Gold Medal thresholds are ≥35 for"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t3",
          "kind": "table",
          "locator": "Table 3: Evaluation on Fundamental Language Capacity Benchmarks (Large Models). The highest score is marked in",
          "page": 9,
          "status": "excluded",
          "reason": "Table 3比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 9,
              "locator": "Table 3: Evaluation on Fundamental Language Capacity Benchmarks (Large Models). The highest score is marked in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t4",
          "kind": "table",
          "locator": "Table 4: Evaluation on Fundamental Language Capacity Benchmarks (Efficient Models). The highest score is marked",
          "page": 10,
          "status": "excluded",
          "reason": "Table 4比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 10,
              "locator": "Table 4: Evaluation on Fundamental Language Capacity Benchmarks (Efficient Models). The highest score is marked"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t5",
          "kind": "table",
          "locator": "Table 5: Evaluation on Putnam-200 [88], Pass@8. Agent-based multi-turn setup with Lean, Python, and Lean search",
          "page": 11,
          "status": "excluded",
          "reason": "Table 5比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 11,
              "locator": "Table 5: Evaluation on Putnam-200 [88], Pass@8. Agent-based multi-turn setup with Lean, Python, and Lean search"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t6",
          "kind": "table",
          "locator": "Table 6: Complex instruction-following benchmark across multiple test sets and instruction categories.",
          "page": 11,
          "status": "excluded",
          "reason": "Table 6比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 11,
              "locator": "Table 6: Complex instruction-following benchmark across multiple test sets and instruction categories."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t7",
          "kind": "table",
          "locator": "Table 7: Complex instruction following performance on in-house Chinese benchmark. Bold indicates the better result.",
          "page": 12,
          "status": "excluded",
          "reason": "Table 7比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 12,
              "locator": "Table 7: Complex instruction following performance on in-house Chinese benchmark. Bold indicates the better result."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t8",
          "kind": "table",
          "locator": "Table 8: Performance of Seed2.0 on public visual-language benchmarks compared to previous models. We report",
          "page": 13,
          "status": "excluded",
          "reason": "Table 8比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 13,
              "locator": "Table 8: Performance of Seed2.0 on public visual-language benchmarks compared to previous models. We report"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t9",
          "kind": "table",
          "locator": "Table 9: Performance of Seed2.0 on public video understanding benchmarks compared to previous models. The highest",
          "page": 14,
          "status": "excluded",
          "reason": "Table 9比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 14,
              "locator": "Table 9: Performance of Seed2.0 on public video understanding benchmarks compared to previous models. The highest"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t10",
          "kind": "table",
          "locator": "Table 10: Performance of Seed2.0 with video tool-use on long-form video understanding and reasoning. We compare",
          "page": 15,
          "status": "excluded",
          "reason": "Table 10比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 15,
              "locator": "Table 10: Performance of Seed2.0 with video tool-use on long-form video understanding and reasoning. We compare"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t11",
          "kind": "table",
          "locator": "Table 11: Evaluation on Fundamental Agentic Capacity Benchmarks (Large Models). The highest score is marked in",
          "page": 16,
          "status": "excluded",
          "reason": "Table 11比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 16,
              "locator": "Table 11: Evaluation on Fundamental Agentic Capacity Benchmarks (Large Models). The highest score is marked in"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t12",
          "kind": "table",
          "locator": "Table 12: Evaluation on Fundamental Agentic Capacity Benchmarks (Efficient Models). The highest score is marked",
          "page": 17,
          "status": "excluded",
          "reason": "Table 12比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 17,
              "locator": "Table 12: Evaluation on Fundamental Agentic Capacity Benchmarks (Efficient Models). The highest score is marked"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t13",
          "kind": "table",
          "locator": "Table 13: Evaluation on Advanced Economically and Scientifically Valuable Tasks (Large Models). The highest score",
          "page": 18,
          "status": "excluded",
          "reason": "Table 13比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 18,
              "locator": "Table 13: Evaluation on Advanced Economically and Scientifically Valuable Tasks (Large Models). The highest score"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t14",
          "kind": "table",
          "locator": "Table 14: Evaluation on Advanced Economically and Scientifically Valuable Tasks (Efficient Models). The highest",
          "page": 19,
          "status": "excluded",
          "reason": "Table 14比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 19,
              "locator": "Table 14: Evaluation on Advanced Economically and Scientifically Valuable Tasks (Efficient Models). The highest"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f3",
          "kind": "figure",
          "locator": "Figure 3: The case of Seed2.0 with Complex Code Generation Task on TerminalBench 2.0 [59].",
          "page": 20,
          "status": "excluded",
          "reason": "Figure 3为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 20,
              "locator": "Figure 3: The case of Seed2.0 with Complex Code Generation Task on TerminalBench 2.0 [59]."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f4",
          "kind": "figure",
          "locator": "Figure 4: Case study of Seed2.0 performing the Project Repository Construction Task on NL2Repo [25].",
          "page": 22,
          "status": "excluded",
          "reason": "Figure 4为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 22,
              "locator": "Figure 4: Case study of Seed2.0 performing the Project Repository Construction Task on NL2Repo [25]."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f5",
          "kind": "figure",
          "locator": "Figure 5: Case study of Seed2.0 performing the Iterative Code Debugging task on SweBenchPro [23].",
          "page": 23,
          "status": "excluded",
          "reason": "Figure 5为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 23,
              "locator": "Figure 5: Case study of Seed2.0 performing the Iterative Code Debugging task on SweBenchPro [23]."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f6",
          "kind": "figure",
          "locator": "Figure 6: The case of Seed2.0 with Complex Iterative Debugging Task on SWE-EVO.",
          "page": 25,
          "status": "excluded",
          "reason": "Figure 6为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 25,
              "locator": "Figure 6: The case of Seed2.0 with Complex Iterative Debugging Task on SWE-EVO."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f7",
          "kind": "figure",
          "locator": "Figure 7: The competitive programming results across five ICPC.",
          "page": 26,
          "status": "excluded",
          "reason": "Figure 7为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 26,
              "locator": "Figure 7: The competitive programming results across five ICPC."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f8",
          "kind": "figure",
          "locator": "Figure 8: The case of Seed2.0 with FreeCAD Operation Task.",
          "page": 28,
          "status": "excluded",
          "reason": "Figure 8为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 28,
              "locator": "Figure 8: The case of Seed2.0 with FreeCAD Operation Task."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f9",
          "kind": "figure",
          "locator": "Figure 9: The case of Seed2.0 with CapCut Operation Task.",
          "page": 30,
          "status": "excluded",
          "reason": "Figure 9为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 30,
              "locator": "Figure 9: The case of Seed2.0 with CapCut Operation Task."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f10",
          "kind": "figure",
          "locator": "Figure 10: The case of Seed2.0 with Image to code website HTML generation task.",
          "page": 31,
          "status": "excluded",
          "reason": "Figure 10为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 31,
              "locator": "Figure 10: The case of Seed2.0 with Image to code website HTML generation task."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f11",
          "kind": "figure",
          "locator": "Figure 11: The case of Seed2.0 with Image to code 3D distribution generation task.",
          "page": 32,
          "status": "excluded",
          "reason": "Figure 11为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 32,
              "locator": "Figure 11: The case of Seed2.0 with Image to code 3D distribution generation task."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f12",
          "kind": "figure",
          "locator": "Figure 12: The case of Seed2.0 with Quantum Computing Task on AInsteinBench [27].",
          "page": 34,
          "status": "excluded",
          "reason": "Figure 12为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 34,
              "locator": "Figure 12: The case of Seed2.0 with Quantum Computing Task on AInsteinBench [27]."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f13",
          "kind": "figure",
          "locator": "Figure 13: The case of Seed2.0 with General Relativity Task on AInsteinBench [27].",
          "page": 36,
          "status": "excluded",
          "reason": "Figure 13为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 36,
              "locator": "Figure 13: The case of Seed2.0 with General Relativity Task on AInsteinBench [27]."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f14",
          "kind": "figure",
          "locator": "Figure 14: The case of Seed2.0 with Computational Chemistry Task on AInsteinBench [27].",
          "page": 38,
          "status": "excluded",
          "reason": "Figure 14为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 38,
              "locator": "Figure 14: The case of Seed2.0 with Computational Chemistry Task on AInsteinBench [27]."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f15",
          "kind": "figure",
          "locator": "Figure 15: The case of Seed2.0 with Complex Mathematics Solution Task on Erdős.",
          "page": 40,
          "status": "excluded",
          "reason": "Figure 15为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 40,
              "locator": "Figure 15: The case of Seed2.0 with Complex Mathematics Solution Task on Erdős."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f16",
          "kind": "figure",
          "locator": "Figure 16: Case study of Seed2.0 performing the Cannabidiol Scientific Analysis on FrontierScience.",
          "page": 42,
          "status": "excluded",
          "reason": "Figure 16为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 42,
              "locator": "Figure 16: Case study of Seed2.0 performing the Cannabidiol Scientific Analysis on FrontierScience."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f17",
          "kind": "figure",
          "locator": "Figure 17: Case study of Seed2.0 performing the Maleimide Polyacetylene Scientific Analysis on FrontierScience.",
          "page": 44,
          "status": "excluded",
          "reason": "Figure 17为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 44,
              "locator": "Figure 17: Case study of Seed2.0 performing the Maleimide Polyacetylene Scientific Analysis on FrontierScience."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f18",
          "kind": "figure",
          "locator": "Figure 18: Case study of Seed2.0 performing the Golgi Proteins Scientific Analysis on FrontierScience.",
          "page": 46,
          "status": "excluded",
          "reason": "Figure 18为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 46,
              "locator": "Figure 18: Case study of Seed2.0 performing the Golgi Proteins Scientific Analysis on FrontierScience."
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t15",
          "kind": "table",
          "locator": "Table 15: Scalable automated diagnostics for iterative model development. The pipeline converts large-scale",
          "page": 47,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-seed2-diagnostics"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 47,
              "locator": "Table 15: Scalable automated diagnostics for iterative model development. The pipeline converts large-scale"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-f19",
          "kind": "figure",
          "locator": "Figure 19: Key milestones in the FreeCAD modeling workflow",
          "page": 57,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-seed2-cad-verification"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 57,
              "locator": "Figure 19: Key milestones in the FreeCAD modeling workflow"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t16",
          "kind": "table",
          "locator": "Table 16: Key operations and parameters in the modeling workflow",
          "page": 60,
          "status": "added",
          "reason": "该单元仅提取新条目所说明的原表/边界；其余行不重复转录。",
          "detailIds": [
            "remaining-foundations-seed2-cad-verification"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 60,
              "locator": "Table 16: Key operations and parameters in the modeling workflow"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t17",
          "kind": "table",
          "locator": "Table 17: Cryptanalysis execution metrics",
          "page": 66,
          "status": "excluded",
          "reason": "Table 17为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 66,
              "locator": "Table 17: Cryptanalysis execution metrics"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t18",
          "kind": "table",
          "locator": "Table 18: Recovered 20-bit round key seeds",
          "page": 66,
          "status": "excluded",
          "reason": "Table 18为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 66,
              "locator": "Table 18: Recovered 20-bit round key seeds"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t19",
          "kind": "table",
          "locator": "Table 19: Implementation statistics",
          "page": 69,
          "status": "excluded",
          "reason": "Table 19为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 69,
              "locator": "Table 19: Implementation statistics"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-t20",
          "kind": "table",
          "locator": "Table 20: Code migration summary",
          "page": 72,
          "status": "excluded",
          "reason": "Table 20为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 72,
              "locator": "Table 20: Code migration summary"
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-prior-1",
          "kind": "section",
          "locator": "§3.1.1 Encyclo-K",
          "page": 5,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "seed2 / 知识掌握的组合评测"
          ],
          "evidence": [
            {
              "sourceId": "seed2",
              "locator": "§3.1.1 Encyclo-K",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-prior-2",
          "kind": "section",
          "locator": "§3.1 Fundamental Language Capacity",
          "page": 4,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "seed2 / 图任务token口径"
          ],
          "evidence": [
            {
              "sourceId": "seed2",
              "locator": "§3.1 Fundamental Language Capacity",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-foundations-unit-seed2-prior-3",
          "kind": "section",
          "locator": "§3.3 Agentic Capacity",
          "page": 7,
          "status": "already-covered",
          "reason": "旧逐源知识条目已提取此主题；本轮不重复计新。",
          "detailIds": [],
          "priorCoverage": [
            "seed2 / agent环境过滤"
          ],
          "evidence": [
            {
              "sourceId": "seed2",
              "locator": "§3.3 Agentic Capacity",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-seed2-b",
          "kind": "appendix-section",
          "locator": "附录B：FEAL攻击轨迹",
          "page": 61,
          "status": "excluded",
          "reason": "特设20-bit种子、32已知明密文对的单任务密码分析案例；不把成功泛化到现代密码安全，也无主训练干预。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 61,
              "locator": "附录B：FEAL攻击轨迹"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-seed2-c",
          "kind": "appendix-section",
          "locator": "附录C：Python-Decouple项目构建",
          "page": 67,
          "status": "excluded",
          "reason": "单项目执行轨迹和实现统计，只支持该例实现情况；不据此推断总体代码能力或预训练方法贡献。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 67,
              "locator": "附录C：Python-Decouple项目构建"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-seed2-d",
          "kind": "appendix-section",
          "locator": "附录D：Qt日志模块迁移",
          "page": 70,
          "status": "excluded",
          "reason": "单PR代码重构、兼容与测试迁移案例，未提供独立任务集成功率；不当作训练受控对照。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 70,
              "locator": "附录D：Qt日志模块迁移"
            }
          ]
        },
        {
          "id": "remaining-foundations-appendix-seed2-e",
          "kind": "appendix-section",
          "locator": "附录E：Erdős问题解答与证明",
          "page": 73,
          "status": "excluded",
          "reason": "给两题的数学论证输出及形式化链接；本轮不重证其所有推导，更不以两个成功样例估计训练算法有效率。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed2",
              "page": 73,
              "locator": "附录E：Erdős问题解答与证明"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "附录主要为评测和单案例轨迹，无法补出模型参数、预训练数据配比、优化器、训练精度或集群日程。"
      ],
      "coverageNote": "本轮按Seed2.0 Model Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§5.5 表15 Model-on-model diagnostics；附录A.4–A.5 表16 Workflow。units逐项标明新增、既有主题和具体排除理由。来源PDF共78页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。"
    }
  ],
  "lessonSections": {
    "objectives": [
      {
        "title": "目标更软以后，为什么PPL与任务分数会反向？",
        "level": "advanced",
        "body": "训练时把正确词从唯一答案改成较软的分布，会降低模型必须给它的置信度。评估硬标签负对数概率时，这可能使困惑度变差；生成整句后按译文质量计分，却可能更好。原Transformer在相同100K步的开发集消融中就出现这种反向排序。读者应先说清损失在优化什么、验收在奖励什么，再为标签平滑选系数。相同逻辑也提醒我们：GLU表里的跨度填充log-PPL不能直接当成自回归PPL，更不能承诺下游每项同序。",
        "example": "原表ε=0：wordpiece PPL4.67、BLEU25.3；ε=0.1：4.92、25.8。两种指标分别按低/高为好读取，不能合成一个未经定义的总分。",
        "evidence": [
          {
            "sourceId": "attention",
            "page": 9,
            "locator": "表3 rows(D)，newstest2013，无checkpoint平均"
          },
          {
            "sourceId": "glu",
            "page": 2,
            "locator": "表1 span-filling log-perplexity"
          }
        ]
      }
    ],
    "architecture": [
      {
        "title": "参数保存一次，可以被计算许多次",
        "level": "beginner",
        "body": "参数量回答需要存几份独立数字，计算量回答输入经过多少次运算。同一层权重即便在编码器和解码器之间共享，每次调用仍要进行矩阵乘法。T5原表用P表示一套12层堆栈的参数，用M表示原模型处理序列的FLOPs；共享方案从2P降为P，仍用M，而各减到6层从2P降为P同时把计算降为M/2。它们的质量损失也不同。选择压缩方法时，把存储、调用次数和设备实测分成三列，才能判断是为了装得下，还是为了每步更快。",
        "example": "表2共享方案SuperGLUE70.73，六层方案68.42，基线71.36；这三行相对成本分别P/M、P/(M/2)、2P/M。",
        "evidence": [
          {
            "sourceId": "t5",
            "page": 20,
            "locator": "表2 denoising architecture variants"
          }
        ]
      }
    ],
    "scaling": [
      {
        "title": "独特数据和重复曝光要保留两本账",
        "level": "advanced",
        "body": "把同一段文本再读一次会产生新的优化步，却没有增加独特信息。因此固定曝光预算时，压缩语料池同时提高重复轮数，不能只称为相同训练量。T5固定约34B曝光，从64次重复走到4096次时，理解类任务退步比英法翻译大。另一篇数据受限实验在进一步去重C4后仍观察到相同的59轮最优点，说明最优轮数还取决于模型、数据分布和验证集。两者都不能给出跨规模的安全重复阈值；实际决策要用独特token、总曝光和目标任务一起试点。",
        "example": "T5表9的SuperGLUE完整池71.36，64次重复72.03，4096次59.29；后一个值不能由较低训练loss予以否定。",
        "evidence": [
          {
            "sourceId": "t5",
            "page": 28,
            "locator": "表9；图6"
          },
          {
            "sourceId": "data-constrained",
            "page": 26,
            "locator": "附录E 图10；附录D 图9"
          }
        ]
      }
    ],
    "data": [
      {
        "title": "过滤器会把“质量”写成特定用途",
        "level": "engineering",
        "body": "过滤器只能执行给它的标签定义。FineWeb-Edu的最高分强调适合基础教育、结构清楚且不过分复杂，因此它会主动偏向某些写作形式，并非给所有专业内容排出普遍质量。域表同时展示学术材料改善和方言、一般网页退步。DCLM又提供另一个反例：PageRank更高的站点并未产生更好的训练模型。先写清希望模型服务谁，再保留相关语言变体、任务类型和文档结构的独立回归，才能避免筛选分数升高而使用范围缩小。",
        "example": "FineWeb表3的Twitter AAE AA子集，PPL246.907→575.106；DCLM表15全池CORE27.8，五个PageRank分位均低于它。两表各自在原条件内读取。",
        "evidence": [
          {
            "sourceId": "fineweb",
            "page": 25,
            "locator": "附录F.1 Annotation Prompt"
          },
          {
            "sourceId": "fineweb",
            "page": 30,
            "locator": "表3 Paloma domain comparison"
          },
          {
            "sourceId": "dclm",
            "page": 49,
            "locator": "表15 PageRank filtering"
          }
        ]
      }
    ],
    "optimization": [
      {
        "title": "高损失不一定意味着那里最值得再花预算",
        "level": "advanced",
        "body": "一个领域的文本难预测，可能是模型还没学会，也可能是内容本来就更随机。只追逐最高损失，会把这两种情况混在一起。DoReMi用参考模型作为基线，再衡量代理还有多少改进空间；它的附录还移除这个关键设计，分别只偏向难域与易域，结果都没有一个领域胜过原始混合。教学中可以把完整方法与删掉基线的两种目标并排，理解减法的作用。代理规模同样要验证转移：1B代理并未胜过280M，且下游单项仍可能回落。",
        "example": "280M表7：基线平均log-PPL2.32，DoReMi2.13，Hardest2.62，Easiest4.18；它们是对数值，不能直接用柱长比例宣称PPL百分比改善。",
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 21,
            "locator": "表7 DRO ablation"
          },
          {
            "sourceId": "doremi",
            "page": 20,
            "locator": "表5 8B one-shot accuracy by proxy size"
          }
        ]
      }
    ],
    "systems": [
      {
        "title": "省下中间矩阵，也可能在短窗多付重算费",
        "level": "engineering",
        "body": "attention实现需要在保存中间结果与反向重新计算之间取舍。短序列的中间矩阵小，存取相对便宜；省去存储带来的好处可能不足以支付重算和调度。FlashAttention与Apex的短窗表中，128长度前向更快，反向却更慢，合计略慢。换到较长窗口，IO节省可能逐渐成为主要收益。验收应覆盖实际形状，分别计前向、反向、整步和达到目标质量的时间，并保留硬件、mask、dropout、头数及头维，才能把内核变化连到训练体验。",
        "example": "128长度：FA前向0.08ms、反向0.20ms；Apex0.10/0.17ms，合计0.28对0.27。原BERT time-to-target则另用相同初始化、72% MLM门槛和10次运行。",
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 28,
            "locator": "附录E.4 表7 FMHA comparison"
          },
          {
            "sourceId": "flashattention",
            "page": 7,
            "locator": "表1 BERT-large time-to-target"
          },
          {
            "sourceId": "flashattention2",
            "page": 12,
            "locator": "表1 end-to-end GPT-style throughput"
          }
        ]
      }
    ],
    "evaluation": [
      {
        "title": "先核对删了什么，再解释clean分数下降",
        "level": "engineering",
        "body": "污染检查会先改变题目集合。匹配到一篇背景文章，和匹配到问题与答案，代表不同的信息泄漏机会；删去的题目还可能有系统性的难度差异。GPT-3的DROP审计逐文核查后发现只匹配背景材料，clean子集又只剩638题，因而不能从较低F1直接断言训练见过答案。报告时同时保留匹配位置、原题数、剩余题数与分布变化；若要估计去污染训练的因果收益，还需要重新训练或更严格配平的题组，而非只换一张考卷。",
        "example": "表C.1原9536题F1为36.5，clean638题为29.5；7%是取整后的剩余占比，−21%是相对变化，不是下降21个百分点。",
        "evidence": [
          {
            "sourceId": "gpt3",
            "page": 44,
            "locator": "附录C DROP passage-only manual inspection"
          },
          {
            "sourceId": "gpt3",
            "page": 45,
            "locator": "表C.1 DROP row"
          }
        ]
      }
    ],
    "practice": [
      {
        "title": "让工程结论能从分子分母重新算出来",
        "level": "engineering",
        "body": "可复核的工程结论应留下原始数值、单位和执行条件。SentencePiece表里的日语切分216.2秒与5.9秒，复算约36.6倍，而同页正文写约380倍；复算会暴露这个内部不一致。成本表也应保留装不下后扩卡与提批的星号，不能删掉失败配置只留速度。对agent轨迹同样如此：从CAD尺寸推导理论体积，再对上程序读出的体积，比日志末尾一句“完成”更有证据。它验证的是该案例，不会自动变成总体成功率。",
        "example": "圆柱直径80、高40，加50×30×20凸台：π×40²×40+30000≈231061.93mm³，能独立复核Seed2附录CAD输出。",
        "evidence": [
          {
            "sourceId": "sentencepiece",
            "page": 6,
            "locator": "表2与§4.2正文不一致"
          },
          {
            "sourceId": "megatron-scaling",
            "page": 9,
            "locator": "表2 OOM星号行"
          },
          {
            "sourceId": "seed2",
            "page": 57,
            "locator": "附录A.1 CAD尺寸"
          },
          {
            "sourceId": "seed2",
            "page": 60,
            "locator": "附录A.4–A.5 最终验收"
          }
        ]
      }
    ]
  },
  comparisons,
}
