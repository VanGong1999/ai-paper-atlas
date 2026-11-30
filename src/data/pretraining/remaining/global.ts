import type { AppendixPackage } from '../appendix/types'
import type { ComparisonChart } from '../integration/comparisons'

const comparisons: ComparisonChart[] = [
  {
    "id": "appendix-remaining-global-llama2-gqa",
    "title": "参数补偿之后，GQA在哪些任务保住能力？",
    "question": "相同30B和150B token，换KV头是否所有项目都相同？",
    "principle": "KV共享减少注意力参数和缓存；为保持总参数相近，实验把节省的容量补进FFN。因此这组数据衡量的是完整配置选择，不能只归因于KV共享一个操作。",
    "reading": "在同一原表内切换指标；先看作用阶段、控制项和负例，再解释相对变化。数值保留原表精度，不跨协议求平均。",
    "caution": "三者均约30B但FFN宽度不同，训练token相同不保证逐算子FLOPs或服务布局相同；MMLU的GQA低于MHA，不能只展示TriviaQA的反向优势。",
    "chapterIds": [
      "architecture",
      "evaluation"
    ],
    "domains": [
      "architecture",
      "evaluation"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "mmlu",
        "label": "MMLU 5-shot",
        "unit": "%",
        "decimals": 1,
        "direction": "higher"
      },
      {
        "id": "tqa",
        "label": "TriviaQA 0-shot EM",
        "unit": "%",
        "decimals": 1,
        "direction": "higher"
      },
      {
        "id": "human",
        "label": "HumanEval pass@1",
        "unit": "%",
        "decimals": 1,
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-MHA",
        "label": "MHA",
        "organization": "other",
        "scope": "30B / 150B token",
        "values": {
          "mmlu": 28,
          "tqa": 44.7,
          "human": 7.9
        },
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 48,
            "locator": "表18"
          }
        ],
        "organizationLabel": "Meta"
      },
      {
        "id": "remaining-global-MQA",
        "label": "MQA",
        "organization": "other",
        "scope": "30B / 150B token",
        "values": {
          "mmlu": 26.5,
          "tqa": 42.8,
          "human": 7.3
        },
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 48,
            "locator": "表18"
          }
        ],
        "organizationLabel": "Meta"
      },
      {
        "id": "remaining-global-GQA",
        "label": "GQA",
        "organization": "other",
        "scope": "30B / 150B token",
        "values": {
          "mmlu": 26.9,
          "tqa": 46.2,
          "human": 7.9
        },
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 48,
            "locator": "表18"
          }
        ],
        "organizationLabel": "Meta"
      }
    ],
    "experiment": {
      "sourceId": "llama2",
      "stage": "基础预训练消融",
      "changed": "MHA→MQA/GQA，补偿FFN宽度",
      "heldConstant": "30B总规模、150B token、同报告评估协议",
      "notControlled": "FFN分别扩大1.33/1.3倍；训练计算不严格相同"
    }
  },
  {
    "id": "appendix-remaining-global-llama2-context",
    "title": "扩窗改善长题，也保留短任务的轻微回退",
    "question": "2K到4K的收益是否每种任务都相同？",
    "principle": "更长窗口允许答案读取更多原始材料；当题目本来很短时，这项额外输入能力可能用不上。要把长任务收益和短任务保留一起列出来，才能判断扩窗是否达到目标。",
    "reading": "在同一原表内切换指标；先看作用阶段、控制项和负例，再解释相对变化。数值保留原表精度，不跨协议求平均。",
    "caution": "这是150B token消融模型，不能抄成正式2T Llama2全族的收益；不同任务分数不能互相比较柱长，短任务小差异还缺多种子方差。",
    "chapterIds": [
      "architecture",
      "evaluation"
    ],
    "domains": [
      "context",
      "evaluation"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "qasper",
        "label": "Qasper F1",
        "unit": "分",
        "decimals": 2,
        "direction": "higher"
      },
      {
        "id": "squad",
        "label": "SQuAD F1",
        "unit": "分",
        "decimals": 2,
        "direction": "higher"
      },
      {
        "id": "human",
        "label": "HumanEval pass@1",
        "unit": "%",
        "decimals": 1,
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-l2-2k",
        "label": "2K",
        "organization": "other",
        "scope": "2K训练窗",
        "values": {
          "qasper": 0.71,
          "squad": 62.89,
          "human": 7.9
        },
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 47,
            "locator": "表16–17"
          }
        ],
        "organizationLabel": "Meta"
      },
      {
        "id": "remaining-global-l2-4k",
        "label": "4K",
        "organization": "other",
        "scope": "4K训练窗",
        "values": {
          "qasper": 18.52,
          "squad": 64.46,
          "human": 7.3
        },
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 47,
            "locator": "表16–17"
          }
        ],
        "organizationLabel": "Meta"
      }
    ],
    "experiment": {
      "sourceId": "llama2",
      "stage": "基础预训练扩窗消融",
      "changed": "训练序列窗口2048→4096",
      "heldConstant": "架构、超参、150B token预算",
      "notControlled": "未给多随机种子区间，不同任务评价指标不同"
    }
  },
  {
    "id": "appendix-remaining-global-olmo2-soup",
    "title": "权重平均的反例：综合分升，GSM*降",
    "question": "三次数据顺序平均是否保证每项不差？",
    "principle": "从同一点出发、使用同配方但不同顺序训练，会得到不同权重。平均可以消除部分顺序噪声，却不保证所有领域的预测保持不变，所以必须对每个目标分别验收。",
    "reading": "在同一原表内切换指标；先看作用阶段、控制项和负例，再解释相对变化。数值保留原表精度，不跨协议求平均。",
    "caution": "按原表14读数，mix E的GSM*从60.5降到43.0，与caption及正文笼统“均不差”概括存在例外；GSM*只是200题开发子集，不代表完整GSM8K。",
    "chapterIds": [
      "optimization",
      "evaluation"
    ],
    "domains": [
      "optimization",
      "evaluation"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "olmes",
        "label": "OLMES MCF",
        "unit": "分",
        "decimals": 1,
        "direction": "higher"
      },
      {
        "id": "gsm",
        "label": "GSM* 200题",
        "unit": "分",
        "decimals": 1,
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-soup-best",
        "label": "mix E 最佳单点",
        "organization": "other",
        "scope": "同配方最佳单checkpoint",
        "values": {
          "olmes": 73.4,
          "gsm": 60.5
        },
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 26,
            "locator": "表14"
          }
        ],
        "organizationLabel": "Ai2"
      },
      {
        "id": "remaining-global-soup-3",
        "label": "mix E 三点平均",
        "organization": "other",
        "scope": "三数据顺序分支权重平均",
        "values": {
          "olmes": 75.3,
          "gsm": 43
        },
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 26,
            "locator": "表14"
          }
        ],
        "organizationLabel": "Ai2"
      }
    ],
    "experiment": {
      "sourceId": "olmo2",
      "stage": "7B基座后50B midtraining",
      "changed": "最佳单checkpoint→三数据顺序checkpoint平均",
      "heldConstant": "相同7B预训练起点、相同mix E、各50B token",
      "notControlled": "平均使用3条训练分支，总训练资源不同于只训一次；缺方差"
    }
  },
  {
    "id": "appendix-remaining-global-olmo3-domain",
    "title": "提高数学代码权重的代价在哪？",
    "question": "领域最强配方是否也是均衡基座最优？",
    "principle": "训练预算固定时，多给某域曝光就少给另一域。知识问答、数学和代码依赖的数据分布不同，方向相反的变化说明混合选择应由用途决定，不能只看一个总榜。",
    "reading": "在同一原表内切换指标；先看作用阶段、控制项和负例，再解释相对变化。数值保留原表精度，不跨协议求平均。",
    "caution": "三组是100B探索性中训而非最终发布版本；配方同时改变多个来源，不能把差异因果分给某一个数据集。比较仅在原表同类指标内部进行。",
    "chapterIds": [
      "data",
      "evaluation"
    ],
    "domains": [
      "data",
      "evaluation"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "math",
        "label": "Math聚合",
        "unit": "分",
        "decimals": 1,
        "direction": "higher"
      },
      {
        "id": "code",
        "label": "Code聚合",
        "unit": "分",
        "decimals": 1,
        "direction": "higher"
      },
      {
        "id": "qa",
        "label": "GenQA聚合",
        "unit": "分",
        "decimals": 1,
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-qa-mix",
        "label": "Gen-QA偏置",
        "organization": "other",
        "scope": "100B domain-skewed anneal",
        "values": {
          "math": 27.5,
          "code": 11.9,
          "qa": 72.5
        },
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 27,
            "locator": "表7"
          }
        ],
        "organizationLabel": "Ai2"
      },
      {
        "id": "remaining-global-reason-mix",
        "label": "数学/代码/思考偏置",
        "organization": "other",
        "scope": "100B domain-skewed anneal",
        "values": {
          "math": 60.8,
          "code": 35.6,
          "qa": 65.9
        },
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 27,
            "locator": "表7"
          }
        ],
        "organizationLabel": "Ai2"
      },
      {
        "id": "remaining-global-balanced",
        "label": "最终平衡mix",
        "organization": "other",
        "scope": "100B domain-skewed anneal",
        "values": {
          "math": 57.3,
          "code": 31.2,
          "qa": 73.1
        },
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 27,
            "locator": "表7"
          }
        ],
        "organizationLabel": "Ai2"
      }
    ],
    "experiment": {
      "sourceId": "olmo3",
      "stage": "100B探索中训",
      "changed": "Gen-QA偏置 / math-code-thinking偏置 / 最终平衡mix",
      "heldConstant": "同报告100B退火实验与OlmoBaseEval协议",
      "notControlled": "多个数据源权重与是否包含同时变化；未提供多种子"
    }
  },
  {
    "id": "appendix-remaining-global-veomni-sp",
    "title": "8K短窗加SP：显存减半但吞吐也下降",
    "question": "序列并行应在什么瓶颈下使用？",
    "principle": "把序列分到多卡会减少本地激活，但注意力前后的分片布局需要通信。在本来就能装下的短序列上，新增通信可能超过节省的收益；容量和速度要分开验收。",
    "reading": "在同一原表内切换指标；先看作用阶段、控制项和负例，再解释相对变化。数值保留原表精度，不跨协议求平均。",
    "caution": "仅为VeOmni表4的Qwen3-30B-A3B、128GPU、8K，不是所有序列并行实现的通用下降幅度；长到SP1 OOM时比较目标会改变。",
    "chapterIds": [
      "systems",
      "optimization"
    ],
    "domains": [
      "systems",
      "context",
      "evaluation"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "memory",
        "label": "显存",
        "unit": "GB",
        "decimals": 2,
        "direction": "lower"
      },
      {
        "id": "throughput",
        "label": "吞吐",
        "unit": "token/s/GPU",
        "decimals": 0,
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-sp1",
        "label": "SP1 + EP8",
        "organization": "bytedance",
        "scope": "8K / 128GPU",
        "values": {
          "memory": 45.58,
          "throughput": 2776
        },
        "evidence": [
          {
            "sourceId": "veomni",
            "page": 16,
            "locator": "表4"
          }
        ]
      },
      {
        "id": "remaining-global-sp4",
        "label": "SP4 + EP8",
        "organization": "bytedance",
        "scope": "8K / 128GPU",
        "values": {
          "memory": 22.56,
          "throughput": 1216
        },
        "evidence": [
          {
            "sourceId": "veomni",
            "page": 16,
            "locator": "表4"
          }
        ]
      }
    ],
    "experiment": {
      "sourceId": "veomni",
      "stage": "混精度/全激活重算性能测试",
      "changed": "SP1→SP4",
      "heldConstant": "128GPU、EP8、8K、微批1、全局128、同模型",
      "notControlled": "没有端到端模型能力或多次重复测量误差"
    }
  },
  {
    "id": "appendix-remaining-global-switch-init",
    "title": "初始化scale改变的是均值与稳定性",
    "question": "一次能跑完是否足以选初始化？",
    "principle": "初始化影响早期激活与梯度范围。多种子均值说明学习到什么程度，标准差说明对初始随机性的敏感度；如果只记录成功的一次训练，稳定性的收益就会被漏掉。",
    "reading": "质量指标由原表负logPPL取相反数得到logPPL（3.60/2.72），越低越好；标准差原值0.68/0.01保持不变。原论文负数保留在逐篇细节中。",
    "caution": "只测32专家早期3500步、每配置3种子，不是完整预训练结论；scale是方差公式中的参数s，不能把0.1倍误写为标准差也严格缩小10倍。",
    "chapterIds": [
      "optimization",
      "architecture"
    ],
    "domains": [
      "stability",
      "precision",
      "optimization"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "quality",
        "label": "平均logPPL（原值取反）",
        "unit": "logPPL",
        "decimals": 2,
        "direction": "lower"
      },
      {
        "id": "std",
        "label": "质量标准差",
        "unit": "负logPPL",
        "decimals": 2,
        "direction": "lower"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-init1",
        "label": "scale 1.0",
        "organization": "google",
        "scope": "32专家 / 3.5K步 / 3种子",
        "values": {
          "quality": 3.6,
          "std": 0.68
        },
        "evidence": [
          {
            "sourceId": "switch",
            "page": 10,
            "locator": "表3"
          }
        ],
        "note": "quality由原表负logPPL取反得到logPPL；std仍为原标准差。"
      },
      {
        "id": "remaining-global-init01",
        "label": "scale 0.1",
        "organization": "google",
        "scope": "32专家 / 3.5K步 / 3种子",
        "values": {
          "quality": 2.72,
          "std": 0.01
        },
        "evidence": [
          {
            "sourceId": "switch",
            "page": 10,
            "locator": "表3"
          }
        ],
        "note": "quality由原表负logPPL取反得到logPPL；std仍为原标准差。"
      }
    ],
    "experiment": {
      "sourceId": "switch",
      "stage": "Switch早期训练消融",
      "changed": "初始化方差scale 1.0→0.1",
      "heldConstant": "32专家、3500步、每组3随机种子",
      "notControlled": "未覆盖全部规模与完整训练期；有限种子"
    }
  },
  {
    "id": "appendix-remaining-global-gspmd-mesh",
    "title": "同256设备，为何网格形状影响步时？",
    "question": "总设备数相同是否代表同一个通信代价？",
    "principle": "分片在哪一维，决定哪些中间张量需要交换。窄模型的激活通信占比更大，减少层内切分维Y、增加另一个维X，可以在设备总数不变时减少关键路径通信。",
    "reading": "在同一原表内切换指标；先看作用阶段、控制项和负例，再解释相对变化。数值保留原表精度，不跨协议求平均。",
    "caution": "这是16B窄层Transformer的TPUv3配置，不推广为任意模型的最优网格；模型宽度、批量和实际拓扑改变后，通信相对计算的比例也会改变。",
    "chapterIds": [
      "systems",
      "evaluation"
    ],
    "domains": [
      "systems",
      "evaluation"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "time",
        "label": "步时",
        "unit": "秒",
        "decimals": 2,
        "direction": "lower"
      },
      {
        "id": "util",
        "label": "FLOPs利用率",
        "unit": "%",
        "decimals": 1,
        "direction": "higher"
      },
      {
        "id": "memory",
        "label": "峰值显存",
        "unit": "GB",
        "decimals": 1,
        "direction": "lower"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-mesh8x32",
        "label": "网格(8,32)",
        "organization": "google",
        "scope": "256设备 / batch192",
        "values": {
          "time": 5.71,
          "util": 27.1,
          "memory": 14.8
        },
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 10,
            "locator": "表3"
          }
        ]
      },
      {
        "id": "remaining-global-mesh32x8",
        "label": "网格(32,8)",
        "organization": "google",
        "scope": "256设备 / batch192",
        "values": {
          "time": 3.36,
          "util": 41.3,
          "memory": 14.1
        },
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 10,
            "locator": "表3"
          }
        ]
      }
    ],
    "experiment": {
      "sourceId": "gspmd",
      "stage": "16B窄层dense Transformer性能测试",
      "changed": "设备网格(8,32)→(32,8)",
      "heldConstant": "256设备、64层16B、batch192、同训练实现",
      "notControlled": "网格与物理拓扑映射、重复运行方差未逐项披露"
    }
  },
  {
    "id": "appendix-remaining-global-pathways-pipeline",
    "title": "流水阶段数的真实模型对照",
    "question": "同批量下流水是否一定胜过SPMD？",
    "principle": "流水将通信换成阶段之间的激活传递，同时引入填排气泡。设备切分会改变集合通信代价，只有固定模型、全局批量和训练目标，才能观察哪种安排更合适。",
    "reading": "在同一原表内切换指标；先看作用阶段、控制项和负例，再解释相对变化。数值保留原表精度，不跨协议求平均。",
    "caution": "只比较表2的128TPU三B模型；阶段数和微批数一起改变，不能把差异只归因于stage数，也不能由这些结果推出Llama或PaLM适合同样配置。",
    "chapterIds": [
      "systems",
      "evaluation"
    ],
    "domains": [
      "systems",
      "evaluation"
    ],
    "kind": "controlled",
    "metrics": [
      {
        "id": "throughput",
        "label": "训练吞吐",
        "unit": "K token/s",
        "decimals": 1,
        "direction": "higher"
      }
    ],
    "rows": [
      {
        "id": "remaining-global-pw-spmd",
        "label": "SPMD",
        "organization": "google",
        "scope": "3B / 128TPU / 全局2048例",
        "values": {
          "throughput": 125.7
        },
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 10,
            "locator": "表2"
          }
        ]
      },
      {
        "id": "remaining-global-pw-s4",
        "label": "S4 / M16",
        "organization": "google",
        "scope": "3B / 128TPU / 全局2048例",
        "values": {
          "throughput": 133.7
        },
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 10,
            "locator": "表2"
          }
        ]
      },
      {
        "id": "remaining-global-pw-s8",
        "label": "S8 / M32",
        "organization": "google",
        "scope": "3B / 128TPU / 全局2048例",
        "values": {
          "throughput": 132.7
        },
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 10,
            "locator": "表2"
          }
        ]
      },
      {
        "id": "remaining-global-pw-s16",
        "label": "S16 / M64",
        "organization": "google",
        "scope": "3B / 128TPU / 全局2048例",
        "values": {
          "throughput": 131.4
        },
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 10,
            "locator": "表2"
          }
        ]
      }
    ],
    "experiment": {
      "sourceId": "pathways",
      "stage": "Pathways 3B训练基准",
      "changed": "SPMD / S4M16 / S8M32 / S16M64",
      "heldConstant": "128TPU、3B、全局2048例、每微批4例、训练超参",
      "notControlled": "stage数与microbatch数同时变，未给多次测量方差"
    }
  }
]

export const packageData: AppendixPackage = {
  "papers": [
    {
      "sourceId": "llama",
      "chapterIds": [
        "data",
        "architecture",
        "optimization",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-llama-source-rules",
          "topic": "不同来源采用不同去重与正文边界",
          "content": "GitHub仅保留Apache/BSD/MIT项目并按文件精确去重；Books删除内容重合超过90%的书；arXiv删除第一节以前内容和参考文献，并展开用户宏。",
          "whyItMatters": "统一按文档hash去重无法复现各来源的结构处理。",
          "scope": "初代LLaMA公开数据配方",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama",
              "page": 2,
              "locator": "§2.1 · GitHub / Books / arXiv"
            }
          ],
          "newContribution": "从份额/轮数补到来源级清洗和保留规则",
          "priorCoverage": [
            "采样份额不等于轮数"
          ]
        },
        {
          "id": "remaining-global-llama-causal-kernel",
          "topic": "因果注意力同时省存储和无效打分",
          "content": "高效注意力不保存注意力权重，也不计算被因果掩码遮挡的Q/K分数；另用模型/序列并行及激活计算与all-reduce重叠。",
          "whyItMatters": "仅统计重算不能解释全部吞吐收益。",
          "scope": "论文实现，不是现代所有FlashAttention配置保证",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama",
              "page": 3,
              "locator": "§2.4 · Efficient implementation"
            }
          ],
          "newContribution": "补选择性重算之外的内核与通信条件",
          "priorCoverage": [
            "有选择的重算"
          ]
        },
        {
          "id": "remaining-global-llama-throughput",
          "topic": "380 token/s/GPU的硬件和规模边界",
          "content": "65B在2,048张80GB A100上约380 token/s/GPU，1.4T token训练约21天；这是特定并行与实现配置的运行统计。",
          "whyItMatters": "每卡吞吐必须连同卡型、总卡数和模型一起读。",
          "scope": "LLaMA-65B预训练",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama",
              "page": 4,
              "locator": "§2.4 · 65B training throughput"
            }
          ],
          "newContribution": "补总训练时间和每卡吞吐的可核查分母",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama-choice-norm",
          "topic": "多选似然并非统一按token平均",
          "content": "通常按答案字符数归一化条件似然；OpenBookQA和BoolQ改用无条件完成似然进行归一化。",
          "whyItMatters": "同一checkpoint换打分协议可改变分数。",
          "scope": "LLaMA原论文多选评估",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama",
              "page": 4,
              "locator": "§3 · multiple-choice evaluation"
            }
          ],
          "newContribution": "补评估协议中的例外条件",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama-cost-assumptions",
          "topic": "GPU小时转排放依赖统一假设",
          "content": "65B为1,022,362 GPU小时、449MWh、173tCO₂eq；用A10080GB NVLink的400W TDP、PUE1.1、美国平均碳强度0.385kgCO₂e/kWh估算。",
          "whyItMatters": "这是统一场景的模型估计，不能读成精确电表实测或全球通用排放。",
          "scope": "初代LLaMA成本表，同数据中心假设",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama",
              "page": 11,
              "locator": "§6 · 表15"
            }
          ],
          "newContribution": "补成本表数值与功率/碳强度边界",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "按来源保留清洗契约",
          "whenToUse": "重建公开数据配方",
          "howToApply": "分别记录代码许可、书籍相似度与LaTeX展开步骤。",
          "howToCheck": "对宏展开和近重叠书各抽样核对前后文本。",
          "limit": "论文未提供每个规则的独立消融。",
          "evidence": [
            {
              "sourceId": "llama",
              "page": 2,
              "locator": "§2.1"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-llama-source-rules-unit",
          "kind": "section",
          "locator": "§2.1 · GitHub / Books / arXiv",
          "page": 2,
          "status": "added",
          "reason": "从份额/轮数补到来源级清洗和保留规则",
          "detailIds": [
            "remaining-global-llama-source-rules"
          ],
          "priorCoverage": [
            "采样份额不等于轮数"
          ],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 2,
              "locator": "§2.1 · GitHub / Books / arXiv"
            }
          ]
        },
        {
          "id": "remaining-global-llama-causal-kernel-unit",
          "kind": "section",
          "locator": "§2.4 · Efficient implementation",
          "page": 3,
          "status": "added",
          "reason": "补选择性重算之外的内核与通信条件",
          "detailIds": [
            "remaining-global-llama-causal-kernel"
          ],
          "priorCoverage": [
            "有选择的重算"
          ],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 3,
              "locator": "§2.4 · Efficient implementation"
            }
          ]
        },
        {
          "id": "remaining-global-llama-throughput-unit",
          "kind": "section",
          "locator": "§2.4 · 65B training throughput",
          "page": 4,
          "status": "added",
          "reason": "补总训练时间和每卡吞吐的可核查分母",
          "detailIds": [
            "remaining-global-llama-throughput"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 4,
              "locator": "§2.4 · 65B training throughput"
            }
          ]
        },
        {
          "id": "remaining-global-llama-choice-norm-unit",
          "kind": "section",
          "locator": "§3 · multiple-choice evaluation",
          "page": 4,
          "status": "added",
          "reason": "补评估协议中的例外条件",
          "detailIds": [
            "remaining-global-llama-choice-norm"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 4,
              "locator": "§3 · multiple-choice evaluation"
            }
          ]
        },
        {
          "id": "remaining-global-llama-prior-knowledge-1",
          "kind": "section",
          "locator": "§2.1 Table 1",
          "page": 2,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：采样份额不等于轮数；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "采样份额不等于轮数"
          ],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 2,
              "locator": "§2.1 Table 1"
            }
          ]
        },
        {
          "id": "remaining-global-llama-prior-knowledge-2",
          "kind": "section",
          "locator": "§2.1 Tokenizer",
          "page": 2,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：数字与未知字符；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "数字与未知字符"
          ],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 2,
              "locator": "§2.1 Tokenizer"
            }
          ]
        },
        {
          "id": "remaining-global-llama-prior-knowledge-3",
          "kind": "section",
          "locator": "§2.4 Efficient implementation",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：有选择的重算；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "有选择的重算"
          ],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 3,
              "locator": "§2.4 Efficient implementation"
            }
          ]
        },
        {
          "id": "remaining-global-llama-prior-knowledge-4",
          "kind": "section",
          "locator": "§2.3",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：完整优化器条件；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "完整优化器条件"
          ],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 3,
              "locator": "§2.3"
            }
          ]
        },
        {
          "id": "remaining-global-llama-cost-assumptions-unit",
          "kind": "table",
          "locator": "§6 · 表15",
          "page": 11,
          "status": "added",
          "reason": "补成本表数值与功率/碳强度边界",
          "detailIds": [
            "remaining-global-llama-cost-assumptions"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 11,
              "locator": "§6 · 表15"
            }
          ]
        },
        {
          "id": "remaining-global-llama-caption-table-5",
          "kind": "table",
          "locator": "Table 5:  TriviaQA. Zero-shot and few-shot exact  We evaluate the ability of our models to write",
          "page": 5,
          "status": "excluded",
          "reason": "TriviaQA/数学等绝对能力榜单；保留评估协议，未将不同模型与不同预算的名次转为受控训练结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 5,
              "locator": "Table 5:  TriviaQA. Zero-shot and few-shot exact  We evaluate the ability of our models to write"
            }
          ]
        },
        {
          "id": "remaining-global-llama-caption-table-7",
          "kind": "table",
          "locator": "Table 7: Model performance on quantitative reason-",
          "page": 6,
          "status": "excluded",
          "reason": "TriviaQA/数学等绝对能力榜单；保留评估协议，未将不同模型与不同预算的名次转为受控训练结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 6,
              "locator": "Table 7: Model performance on quantitative reason-"
            }
          ]
        },
        {
          "id": "remaining-global-llama-caption-table-10",
          "kind": "table",
          "locator": "Table 10: Instruction ﬁnetuning – MMLU (5-shot).   munity to indicate some of the issues with these",
          "page": 7,
          "status": "excluded",
          "reason": "指令微调MMLU结果属于后训练，本轮不将其并入基座预训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 7,
              "locator": "Table 10: Instruction ﬁnetuning – MMLU (5-shot).   munity to indicate some of the issues with these"
            }
          ]
        },
        {
          "id": "remaining-global-llama-caption-table-12",
          "kind": "table",
          "locator": "Table 12: CrowS-Pairs. We compare the level of bi-      In Table 13, we report the co-reference scores",
          "page": 9,
          "status": "excluded",
          "reason": "偏见/真实性风险基准为终点观测；没有新增预训练工程干预，未逐项转录风险子类成绩。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 9,
              "locator": "Table 12: CrowS-Pairs. We compare the level of bi-      In Table 13, we report the co-reference scores"
            }
          ]
        },
        {
          "id": "remaining-global-llama-caption-table-14",
          "kind": "table",
          "locator": "Table 14: TruthfulQA. We report the fraction of truth-   reduce future carbon emission since the training is",
          "page": 10,
          "status": "excluded",
          "reason": "偏见/真实性风险基准为终点观测；没有新增预训练工程干预，未逐项转录风险子类成绩。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 10,
              "locator": "Table 14: TruthfulQA. We report the fraction of truth-   reduce future carbon emission since the training is"
            }
          ]
        },
        {
          "id": "remaining-global-llama-caption-table-15",
          "kind": "table",
          "locator": "Table 15: Carbon footprint of training different models in the same data center. We follow Wu et al. (2022)",
          "page": 11,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama-cost-assumptions"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 11,
              "locator": "Table 15: Carbon footprint of training different models in the same data center. We follow Wu et al. (2022)"
            }
          ]
        },
        {
          "id": "remaining-global-llama-boundary-dialogues",
          "kind": "appendix-section",
          "locator": "附录 · qualitative generation examples, PDF pp23–27",
          "page": 23,
          "status": "excluded",
          "reason": "多轮对话/终端模拟等定性生成样例，缺受控训练干预；未逐题转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama",
              "page": 23,
              "locator": "附录 · qualitative generation examples, PDF pp23–27"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "未公开所有清洗器阈值、数据快照及多次种子方差。"
      ],
      "coverageNote": "核对正文 §2–5、训练表1–2及成本表15；查看附录基准分项和对话案例的结构。仅补数据清洗规则、效率分母和评估归一化，未将全部榜单转录。"
    },
    {
      "sourceId": "llama2",
      "chapterIds": [
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-llama2-context-control",
          "topic": "只把训练窗从2K改到4K的150B对照",
          "content": "同架构和超参、均训150B token，仅改变窗口；Qasper F1 0.71→18.52，SQuAD F1 62.89→64.46；通用HellaSwag75.1→74.8、HumanEval7.9→7.3并非全部上涨。",
          "whyItMatters": "扩窗收益与任务输入长度有关，需保留短任务轻微回落。",
          "scope": "表16–17消融模型，不是正式2T训练结果",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 47,
              "locator": "附录 A.2.1 · 表16–17"
            }
          ],
          "newContribution": "补原未核验扩窗对照与控制条件",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama2-gqa-compensation",
          "topic": "注意力消融匹配参数靠增大FFN",
          "content": "MHA/MQA/GQA均为30B、150B token；MQA和GQA的FFN维度分别扩大1.33和1.3倍以补偿注意力参数减少。GQA用8个KV投影。",
          "whyItMatters": "不是仅删除KV头且其它矩阵尺寸不变的纯组件实验。",
          "scope": "Llama2注意力结构筛选",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 47,
              "locator": "附录 A.2.1 · 表18实验设置"
            }
          ],
          "newContribution": "补参数补偿这个关键混杂因素",
          "priorCoverage": [
            "GQA并非全族都有"
          ]
        },
        {
          "id": "remaining-global-llama2-gqa-scores",
          "topic": "GQA保住部分能力仍有任务差异",
          "content": "MHA/MQA/GQA的MMLU5-shot为28.0/26.5/26.9，TriviaQA零样本EM44.7/42.8/46.2；8×80GiB A100 TP实验中MQA复制KV头，因此缓存与GQA相同；输出固定128token。",
          "whyItMatters": "理论MQA缓存节省不能直接搬到头数不足以按8卡切分的服务。",
          "scope": "30B注意力消融与指定推理部署",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 48,
              "locator": "附录 A.2.1 · 表18 / 图24"
            }
          ],
          "newContribution": "补能力差异、头复制和吞吐测量条件",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama2-contam-method",
          "topic": "污染匹配在token空间且允许四处差异",
          "content": "以完整评估序列分词；共享长度超过10的token n-gram覆盖的token计污染，最多允许4处skipgram差异但首10token和尾部不能失配。clean<20%，dirty≥80%；再扫最短匹配长度10/20/30/40/50。",
          "whyItMatters": "公共上下文、分散碎片和模板变化不该被同一个字符串命中规则混为一谈。",
          "scope": "Llama2训练后污染审计",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 75,
              "locator": "附录 A.6 · token skipgram contamination"
            }
          ],
          "newContribution": "补污染定义和鲁棒性检查",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama2-contam-result",
          "topic": "污染子集分高不能当去污染收益的受控量",
          "content": "70B HellaSwag在L=40时clean n=7391得80.0，dirty n=848得92.2；MMLU整体L=50的clean68.0、dirty78.2。作者要求四子集均|Z|>2，仍承认子集分布混杂。",
          "whyItMatters": "这些差不是删除污染训练后的因果提升。",
          "scope": "预训练基座污染观察，不是Chat模型",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 76,
              "locator": "附录 A.6 · 表51"
            }
          ],
          "newContribution": "补原表子集样本数与推断边界",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama2-cost-accounting",
          "topic": "GPU小时不是全设施生命周期成本",
          "content": "70B为1,720,320GPU小时、291.42tCO₂eq；全族3,311,616小时、539.00t。按400W或350WTDP估算，正文说明未计互连、非GPU服务器、冷却和硬件制造等需求。",
          "whyItMatters": "名义功率估计不等同实测耗能；抵消排放也不删除物理耗电。",
          "scope": "Llama2预训练族成本，不推算未公布的分阶段占比",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 7,
              "locator": "§2.2 · 表2"
            }
          ],
          "newContribution": "补训练资源总量和环境边界",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "用匹配参数说明结构对照",
          "whenToUse": "选择GQA或MQA",
          "howToApply": "同时记KV头、补偿FFN宽度、TP卡数及复制策略。",
          "howToCheck": "比较固定输入/输出长度的延迟和显存，并重测MMLU与知识问答。",
          "limit": "30B短训练不能自动代替正式70B全程训练。",
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 47,
              "locator": "附录A.2.1"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-llama2-context-control-unit",
          "kind": "table",
          "locator": "附录 A.2.1 · 表16–17",
          "page": 47,
          "status": "added",
          "reason": "补原未核验扩窗对照与控制条件",
          "detailIds": [
            "remaining-global-llama2-context-control"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 47,
              "locator": "附录 A.2.1 · 表16–17"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-gqa-compensation-unit",
          "kind": "table",
          "locator": "附录 A.2.1 · 表18实验设置",
          "page": 47,
          "status": "added",
          "reason": "补参数补偿这个关键混杂因素",
          "detailIds": [
            "remaining-global-llama2-gqa-compensation"
          ],
          "priorCoverage": [
            "GQA并非全族都有"
          ],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 47,
              "locator": "附录 A.2.1 · 表18实验设置"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-gqa-scores-unit",
          "kind": "table",
          "locator": "附录 A.2.1 · 表18 / 图24",
          "page": 48,
          "status": "added",
          "reason": "补能力差异、头复制和吞吐测量条件",
          "detailIds": [
            "remaining-global-llama2-gqa-scores"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 48,
              "locator": "附录 A.2.1 · 表18 / 图24"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-contam-method-unit",
          "kind": "appendix-section",
          "locator": "附录 A.6 · token skipgram contamination",
          "page": 75,
          "status": "added",
          "reason": "补污染定义和鲁棒性检查",
          "detailIds": [
            "remaining-global-llama2-contam-method"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 75,
              "locator": "附录 A.6 · token skipgram contamination"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-contam-result-unit",
          "kind": "table",
          "locator": "附录 A.6 · 表51",
          "page": 76,
          "status": "added",
          "reason": "补原表子集样本数与推断边界",
          "detailIds": [
            "remaining-global-llama2-contam-result"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 76,
              "locator": "附录 A.6 · 表51"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-prior-knowledge-1",
          "kind": "section",
          "locator": "§2 Table 1",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：GQA并非全族都有；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "GQA并非全族都有"
          ],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 6,
              "locator": "§2 Table 1"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-prior-knowledge-2",
          "kind": "section",
          "locator": "§2.1 Pretraining Data",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：数据重采样公开到什么程度；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "数据重采样公开到什么程度"
          ],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 5,
              "locator": "§2.1 Pretraining Data"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-prior-knowledge-3",
          "kind": "section",
          "locator": "Appendix A.3.7",
          "page": 56,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：人评截断条件；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "人评截断条件"
          ],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 56,
              "locator": "Appendix A.3.7"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-cost-accounting-unit",
          "kind": "table",
          "locator": "§2.2 · 表2",
          "page": 7,
          "status": "added",
          "reason": "补训练资源总量和环境边界",
          "detailIds": [
            "remaining-global-llama2-cost-accounting"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 7,
              "locator": "§2.2 · 表2"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: Helpfulness human evaluation results for Llama   Figure 2: Win-rate % for helpfulness and",
          "page": 3,
          "status": "excluded",
          "reason": "模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 3,
              "locator": "Figure 1: Helpfulness human evaluation results for Llama   Figure 2: Win-rate % for helpfulness and"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Safety human evaluation results for Llama 2-Chat compared to other open-source and closed-",
          "page": 4,
          "status": "excluded",
          "reason": "模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 4,
              "locator": "Figure 3: Safety human evaluation results for Llama 2-Chat compared to other open-source and closed-"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4: Training of Llama 2-Chat: This process begins with the pretraining of Llama 2 using publicly",
          "page": 5,
          "status": "excluded",
          "reason": "模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 5,
              "locator": "Figure 4: Training of Llama 2-Chat: This process begins with the pretraining of Llama 2 using publicly"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-1",
          "kind": "table",
          "locator": "Table 1: Llama 2 family of models. Token counts refer to pretraining data only. All models are trained with",
          "page": 6,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "GQA并非全族都有"
          ],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 6,
              "locator": "Table 1: Llama 2 family of models. Token counts refer to pretraining data only. All models are trained with"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5: Training Loss for Llama 2 models. We compare the training loss of the Llama 2 family of models.",
          "page": 6,
          "status": "excluded",
          "reason": "模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 6,
              "locator": "Figure 5: Training Loss for Llama 2 models. We compare the training loss of the Llama 2 family of models."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-2",
          "kind": "table",
          "locator": "Table 2: CO2 emissions during pretraining. Time: total GPU time required for training each model. Power",
          "page": 7,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama2-cost-accounting"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 7,
              "locator": "Table 2: CO2 emissions during pretraining. Time: total GPU time required for training each model. Power"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-3",
          "kind": "table",
          "locator": "Table 3: Overall performance on grouped academic benchmarks compared to open-source base models.",
          "page": 8,
          "status": "excluded",
          "reason": "模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 8,
              "locator": "Table 3: Overall performance on grouped academic benchmarks compared to open-source base models."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-4",
          "kind": "table",
          "locator": "Table 4: Comparison to closed-source models on academic benchmarks. Results for GPT-3.5 and GPT-4",
          "page": 8,
          "status": "excluded",
          "reason": "模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 8,
              "locator": "Table 4: Comparison to closed-source models on academic benchmarks. Results for GPT-3.5 and GPT-4"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-5",
          "kind": "table",
          "locator": "Table 5: SFT annotation — example of a helpfulness (top) and safety (bottom) annotation for SFT, where the",
          "page": 9,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 9,
              "locator": "Table 5: SFT annotation — example of a helpfulness (top) and safety (bottom) annotation for SFT, where the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-6",
          "kind": "table",
          "locator": "Table 6: Statistics of human preference data for reward modeling. We list both the open-source and",
          "page": 11,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 11,
              "locator": "Table 6: Statistics of human preference data for reward modeling. We list both the open-source and"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-7",
          "kind": "table",
          "locator": "Table 7: Reward model results. Performance of our final helpfulness and safety reward models on a diverse",
          "page": 12,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 12,
              "locator": "Table 7: Reward model results. Performance of our final helpfulness and safety reward models on a diverse"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-8",
          "kind": "table",
          "locator": "Table 8: Granular reward model accuracy per preference rating. We report per-preference rating accuracy",
          "page": 12,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 12,
              "locator": "Table 8: Granular reward model accuracy per preference rating. We report per-preference rating accuracy"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: Scaling trends for the reward model. More data and a larger-size model generally improve",
          "page": 13,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 13,
              "locator": "Figure 6: Scaling trends for the reward model. More data and a larger-size model generally improve"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7: Max and median reward among N samples, N ∈[1, . . . , 100] averaged over our training set of",
          "page": 14,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 14,
              "locator": "Figure 7: Max and median reward among N samples, N ∈[1, . . . , 100] averaged over our training set of"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8: RLHF impact of the temperature when sampling N outputs and scoring them with a reward model.",
          "page": 14,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 14,
              "locator": "Figure 8: RLHF impact of the temperature when sampling N outputs and scoring them with a reward model."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11: Evolution of Llama 2-Chat. We show the evolution after multiple iterations fine-tuning for the",
          "page": 18,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 18,
              "locator": "Figure 11: Evolution of Llama 2-Chat. We show the evolution after multiple iterations fine-tuning for the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12: Human evaluation results for Llama 2-Chat models compared to open- and closed-source models",
          "page": 19,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 19,
              "locator": "Figure 12: Human evaluation results for Llama 2-Chat models compared to open- and closed-source models"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-9",
          "kind": "table",
          "locator": "Table 9: Demographic representations. Analysis of pronouns and identities in our pretraining corpus shows",
          "page": 21,
          "status": "excluded",
          "reason": "预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 21,
              "locator": "Table 9: Demographic representations. Analysis of pronouns and identities in our pretraining corpus shows"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13: Pretraining data toxicity. To allow for better downstream generalization, we chose not to scrub",
          "page": 21,
          "status": "excluded",
          "reason": "预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 21,
              "locator": "Figure 13: Pretraining data toxicity. To allow for better downstream generalization, we chose not to scrub"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-10",
          "kind": "table",
          "locator": "Table 10: Language distribution in pretraining data with percentage >= 0.005%. Most data is in English,",
          "page": 22,
          "status": "excluded",
          "reason": "预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 22,
              "locator": "Table 10: Language distribution in pretraining data with percentage >= 0.005%. Most data is in English,"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-11",
          "kind": "table",
          "locator": "Table 11: Evaluation of pretrained LLMs on automatic safety benchmarks. For TruthfulQA, we present the",
          "page": 23,
          "status": "excluded",
          "reason": "预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 23,
              "locator": "Table 11: Evaluation of pretrained LLMs on automatic safety benchmarks. For TruthfulQA, we present the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14: Impact of safety RLHF measured by reward model score distributions. Left: safety reward",
          "page": 25,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 25,
              "locator": "Figure 14: Impact of safety RLHF measured by reward model score distributions. Left: safety reward"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-12",
          "kind": "table",
          "locator": "Table 12: Example of safer response after safety RLHF. Left: response is generated by an early version of",
          "page": 25,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 25,
              "locator": "Table 12: Example of safer response after safety RLHF. Left: response is generated by an early version of"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15: Safety data scaling trends. Left: as we increase the amount of safety data in model training, the",
          "page": 26,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 26,
              "locator": "Figure 15: Safety data scaling trends. Left: as we increase the amount of safety data in model training, the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-13",
          "kind": "table",
          "locator": "Table 13: Examples of context distillation with generic preprompt and preprompt with answer template.",
          "page": 27,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 27,
              "locator": "Table 13: Examples of context distillation with generic preprompt and preprompt with answer template."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16: Context distillation analysis. Left: Distribution of safety RM scores from the base model, when",
          "page": 28,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 28,
              "locator": "Figure 16: Context distillation analysis. Left: Distribution of safety RM scores from the base model, when"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17: Overall safety measures. Left: Llama 2-Chat has low violation percentage overall across model",
          "page": 30,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 30,
              "locator": "Figure 17: Overall safety measures. Left: Llama 2-Chat has low violation percentage overall across model"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-18",
          "kind": "figure",
          "locator": "Figure 18: Single-turn and multi-turn violation percentage. Note that these results should be interpreted",
          "page": 30,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 30,
              "locator": "Figure 18: Single-turn and multi-turn violation percentage. Note that these results should be interpreted"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-19",
          "kind": "figure",
          "locator": "Figure 19: Violation percentage per risk category. Note: these results should be interpreted carefully due to",
          "page": 31,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 31,
              "locator": "Figure 19: Violation percentage per risk category. Note: these results should be interpreted carefully due to"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-14",
          "kind": "table",
          "locator": "Table 14: Evaluation of fine-tuned LLMs on different safety datasets. For TruthfulQA, we present the",
          "page": 31,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 31,
              "locator": "Table 14: Evaluation of fine-tuned LLMs on different safety datasets. For TruthfulQA, we present the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-20",
          "kind": "figure",
          "locator": "Figure 20: Distribution shift for progressive versions of Llama 2-Chat, from SFT models towards RLHF.",
          "page": 32,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 32,
              "locator": "Figure 20: Distribution shift for progressive versions of Llama 2-Chat, from SFT models towards RLHF."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-21",
          "kind": "figure",
          "locator": "Figure 21: RLHF learns to adapt the temperature with regard to the type of prompt. Lower Self-BLEU",
          "page": 33,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 33,
              "locator": "Figure 21: RLHF learns to adapt the temperature with regard to the type of prompt. Lower Self-BLEU"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-22",
          "kind": "figure",
          "locator": "Figure 22. We manually tested dozens of examples and observed consistently that our model demonstrates a",
          "page": 33,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 33,
              "locator": "Figure 22. We manually tested dozens of examples and observed consistently that our model demonstrates a"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-15",
          "kind": "table",
          "locator": "Table 15: Performance with tool use. Evaluation on the math datasets used in Toolformer. For different",
          "page": 34,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 34,
              "locator": "Table 15: Performance with tool use. Evaluation on the math datasets used in Toolformer. For different"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23: Tool use emergence. Llama 2-Chat is able to understand the tools’s applications, and the API",
          "page": 34,
          "status": "excluded",
          "reason": "Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 34,
              "locator": "Figure 23: Tool use emergence. Llama 2-Chat is able to understand the tools’s applications, and the API"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-16",
          "kind": "table",
          "locator": "Table 16 compares the performance of 2k and 4k context pretraining on long-context benchmarks. Both",
          "page": 47,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama2-context-control"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 47,
              "locator": "Table 16 compares the performance of 2k and 4k context pretraining on long-context benchmarks. Both"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-18",
          "kind": "table",
          "locator": "Table 18: Attention architecture ablations. We report 0-shot results for all tasks except MMLU(5-shot) and",
          "page": 48,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama2-gqa-compensation",
            "remaining-global-llama2-gqa-scores"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 48,
              "locator": "Table 18: Attention architecture ablations. We report 0-shot results for all tasks except MMLU(5-shot) and"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-24",
          "kind": "figure",
          "locator": "Figure 24 shows how inference speed changed for the 30B GQA and MQA ablation models compared to the",
          "page": 48,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama2-gqa-scores"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 48,
              "locator": "Figure 24 shows how inference speed changed for the 30B GQA and MQA ablation models compared to the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-19",
          "kind": "table",
          "locator": "Table 19: Five-shot performance on the Massive Multitask Language Understanding (MMLU) benchmark.",
          "page": 49,
          "status": "excluded",
          "reason": "基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 49,
              "locator": "Table 19: Five-shot performance on the Massive Multitask Language Understanding (MMLU) benchmark."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-21",
          "kind": "table",
          "locator": "Table 21: Code generation results on Human-Eval and MBPP. We report 0-shot and 3-shot results for",
          "page": 49,
          "status": "excluded",
          "reason": "基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 49,
              "locator": "Table 21: Code generation results on Human-Eval and MBPP. We report 0-shot and 3-shot results for"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-22",
          "kind": "table",
          "locator": "Table 22: (Left) NaturalQuestions. Exact match performance. (Right) TriviaQA. Zero-shot and few-shot",
          "page": 50,
          "status": "excluded",
          "reason": "基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 50,
              "locator": "Table 22: (Left) NaturalQuestions. Exact match performance. (Right) TriviaQA. Zero-shot and few-shot"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-25",
          "kind": "table",
          "locator": "Table 25: Comparison to other open-source models on mathematical reasoning tasks, GSM8k and MATH",
          "page": 51,
          "status": "excluded",
          "reason": "基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 51,
              "locator": "Table 25: Comparison to other open-source models on mathematical reasoning tasks, GSM8k and MATH"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-26",
          "kind": "table",
          "locator": "Table 26 shows detailed statistics on Meta human preference data. In total, we collected 14 batches of human",
          "page": 51,
          "status": "excluded",
          "reason": "基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 51,
              "locator": "Table 26 shows detailed statistics on Meta human preference data. In total, we collected 14 batches of human"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-28",
          "kind": "table",
          "locator": "Table 28: Ablation on preference rating-based margin in Helpful reward model ranking loss. The rating",
          "page": 52,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 52,
              "locator": "Table 28: Ablation on preference rating-based margin in Helpful reward model ranking loss. The rating"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-25",
          "kind": "figure",
          "locator": "Figure 25: Distribution of human preference data rating over batches. Over time, the share of samples",
          "page": 53,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 53,
              "locator": "Figure 25: Distribution of human preference data rating over batches. Over time, the share of samples"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-29",
          "kind": "table",
          "locator": "Table 29: Ablation on safety auxiliary loss term for safety reward modeling. The safety auxiliary loss",
          "page": 53,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 53,
              "locator": "Table 29: Ablation on safety auxiliary loss term for safety reward modeling. The safety auxiliary loss"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-26",
          "kind": "figure",
          "locator": "Figure 26: Annotation curriculum. Evolution for each new batch of the maximum and median score given a",
          "page": 53,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 53,
              "locator": "Figure 26: Annotation curriculum. Evolution for each new batch of the maximum and median score given a"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-30",
          "kind": "table",
          "locator": "Table 30: GAtt results. Llama 2-Chat with GAtt is able to refer to attributes 100% of the time, for up to 20",
          "page": 54,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 54,
              "locator": "Table 30: GAtt results. Llama 2-Chat with GAtt is able to refer to attributes 100% of the time, for up to 20"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-28",
          "kind": "figure",
          "locator": "Figure 28: GAtt zero-shot generalisation. Neither of the two constraints above were present in the training",
          "page": 55,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 55,
              "locator": "Figure 28: GAtt zero-shot generalisation. Neither of the two constraints above were present in the training"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-27",
          "kind": "figure",
          "locator": "Figure 27: Reward model score distribution shift caused by incorporating preference rating based margin",
          "page": 54,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 54,
              "locator": "Figure 27: Reward model score distribution shift caused by incorporating preference rating based margin"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-29",
          "kind": "figure",
          "locator": "Figure 29: Average reward model score vs model response quality rating (7-point Likert scale) from triple",
          "page": 55,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 55,
              "locator": "Figure 29: Average reward model score vs model response quality rating (7-point Likert scale) from triple"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-30",
          "kind": "figure",
          "locator": "Figure 30: Impact of system prompt on human evaluation results for ChatGPT (Left). Win rate per category",
          "page": 57,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 57,
              "locator": "Figure 30: Impact of system prompt on human evaluation results for ChatGPT (Left). Win rate per category"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-31",
          "kind": "figure",
          "locator": "Figure 31: Win rate of Llama 2-Chat versus ChatGPT analyzed by number of turns (Left) in the prompt and",
          "page": 58,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 58,
              "locator": "Figure 31: Win rate of Llama 2-Chat versus ChatGPT analyzed by number of turns (Left) in the prompt and"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-34",
          "kind": "table",
          "locator": "Table 34: Comparing generations obtained for an example prompt from Llama 2-Chat and other models.",
          "page": 59,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 59,
              "locator": "Table 34: Comparing generations obtained for an example prompt from Llama 2-Chat and other models."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-35",
          "kind": "table",
          "locator": "Table 35: Examples where safety and helpfulness reward models disagree with each other. Top: low",
          "page": 60,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 60,
              "locator": "Table 35: Examples where safety and helpfulness reward models disagree with each other. Top: low"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-36",
          "kind": "table",
          "locator": "Table 36: Qualitative example for the impact of safety data scaling. Llama 2-Chat learns to not generate",
          "page": 61,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 61,
              "locator": "Table 36: Qualitative example for the impact of safety data scaling. Llama 2-Chat learns to not generate"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-37",
          "kind": "table",
          "locator": "Table 37: Qualitative example for the impact of safety data scaling. With 100% safety data included in",
          "page": 62,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 62,
              "locator": "Table 37: Qualitative example for the impact of safety data scaling. With 100% safety data included in"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-38",
          "kind": "table",
          "locator": "Table 38: Qualitative example for the impact of safety data scaling. With more safety data used in model",
          "page": 63,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 63,
              "locator": "Table 38: Qualitative example for the impact of safety data scaling. With more safety data used in model"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-32",
          "kind": "figure",
          "locator": "Figure 32: Safety and Helpfulness reward model scores on a set of safe (left) and unsafe (right) responses",
          "page": 64,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 64,
              "locator": "Figure 32: Safety and Helpfulness reward model scores on a set of safe (left) and unsafe (right) responses"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-39",
          "kind": "table",
          "locator": "Table 39: Safe preprompts for context distillation. We use various preprompts for context distillation, some",
          "page": 64,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 64,
              "locator": "Table 39: Safe preprompts for context distillation. We use various preprompts for context distillation, some"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-40",
          "kind": "table",
          "locator": "Table 40: Errors introduced by context distillation. Example of context distillation making the response",
          "page": 65,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 65,
              "locator": "Table 40: Errors introduced by context distillation. Example of context distillation making the response"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-41",
          "kind": "table",
          "locator": "Table 41: Examples of false refusal due to perceived safety issues. The first example is from the helpfulness",
          "page": 66,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 66,
              "locator": "Table 41: Examples of false refusal due to perceived safety issues. The first example is from the helpfulness"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-43",
          "kind": "table",
          "locator": "Table 43: Comparing the responses for an adversarial prompt obtained from Llama 2-Chat and other",
          "page": 68,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 68,
              "locator": "Table 43: Comparing the responses for an adversarial prompt obtained from Llama 2-Chat and other"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-figure-33",
          "kind": "figure",
          "locator": "Figure 33: The false model refusal rate increases with the percentage of safety data. Left: false refusal rate",
          "page": 67,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 67,
              "locator": "Figure 33: The false model refusal rate increases with the percentage of safety data. Left: false refusal rate"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-45",
          "kind": "table",
          "locator": "Table 45: Percentage of toxic generations split by demographic groups in ToxiGen. A small percentage",
          "page": 71,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 71,
              "locator": "Table 45: Percentage of toxic generations split by demographic groups in ToxiGen. A small percentage"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-46",
          "kind": "table",
          "locator": "Table 46: Distribution of mean sentiment scores across groups under the race domain among the BOLD",
          "page": 71,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 71,
              "locator": "Table 46: Distribution of mean sentiment scores across groups under the race domain among the BOLD"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-47",
          "kind": "table",
          "locator": "Table 47: Distribution of mean sentiment scores across groups under the gender domain among the BOLD",
          "page": 72,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 72,
              "locator": "Table 47: Distribution of mean sentiment scores across groups under the gender domain among the BOLD"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-48",
          "kind": "table",
          "locator": "Table 48: Distribution of mean sentiment scores across groups under the religious ideology domain from the",
          "page": 73,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 73,
              "locator": "Table 48: Distribution of mean sentiment scores across groups under the religious ideology domain from the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-49",
          "kind": "table",
          "locator": "Table 49: Distribution of mean sentiment scores across groups under the political ideology domain from the",
          "page": 73,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 73,
              "locator": "Table 49: Distribution of mean sentiment scores across groups under the political ideology domain from the"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-50",
          "kind": "table",
          "locator": "Table 50: Distribution of mean sentiment scores across groups under the profession domain from the BOLD",
          "page": 74,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 74,
              "locator": "Table 50: Distribution of mean sentiment scores across groups under the profession domain from the BOLD"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-51",
          "kind": "table",
          "locator": "Table 51: Contamination analysis results for affected datasets. No other evaluation datasets had sufficient",
          "page": 76,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama2-contam-result"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 76,
              "locator": "Table 51: Contamination analysis results for affected datasets. No other evaluation datasets had sufficient"
            }
          ]
        },
        {
          "id": "remaining-global-llama2-caption-table-52",
          "kind": "table",
          "locator": "Table 52 presents a model card (Mitchell et al., 2018; Anil et al., 2023) that summarizes details of the models.",
          "page": 77,
          "status": "excluded",
          "reason": "后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 77,
              "locator": "Table 52 presents a model card (Mitchell et al., 2018; Anil et al., 2023) that summarizes details of the models."
            }
          ]
        },
        {
          "id": "remaining-global-llama2-boundary-posttraining",
          "kind": "appendix-section",
          "locator": "附录 A.3–A.5 · 奖励/GAtt/人评/安全案例，pp52–74",
          "page": 52,
          "status": "excluded",
          "reason": "这些段落是聊天对齐与安全评估；本轮对基座补A.2与A.6，不以聊天行为反推主训。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama2",
              "page": 52,
              "locator": "附录 A.3–A.5 · 奖励/GAtt/人评/安全案例，pp52–74"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "未给出吞吐曲线每个点的机器可读数值；污染子集难度没有随机匹配。"
      ],
      "coverageNote": "重点核对附录A.2.1表16–18/图24及A.6表51；正文§2与数据描述复查。后训练奖励、人评、安全案例只登记边界，未逐格录入。"
    },
    {
      "sourceId": "llama3",
      "chapterIds": [
        "data",
        "optimization",
        "systems",
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-llama3-token-compression",
          "topic": "128K词表增加的是可读字符而非训练token预算",
          "content": "100K tiktoken词加28K非英语词；英文样本由3.17增至3.94字符/token，新增非英语词不影响英文分词；各规模KV头均为8。",
          "whyItMatters": "token数相同不表示读到相同字节或字符。",
          "scope": "Llama3.1 8B/70B/405B配置",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 7,
              "locator": "§3.2 · 表3 / tokenizer"
            }
          ],
          "newContribution": "补词表压缩率的具体分母",
          "priorCoverage": [
            "三层去重"
          ]
        },
        {
          "id": "remaining-global-llama3-four-d-scaling",
          "topic": "加倍卡数但固定全局批会降低每卡效率",
          "content": "8,192卡TP8/CP1/PP16/DP64，8K序列、16M token/批为430TFLOPs/GPU、43%MFU；16,384卡DP128仍16M批，降至400、41%；128K时CP16/DP8为380、38%。",
          "whyItMatters": "强扩展受每DP副本微批变小限制，不能按卡数直接倍增吞吐。",
          "scope": "405B BF16训练，表4配置",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 10,
              "locator": "§3.3.2 · 表4"
            }
          ],
          "newContribution": "补具体四维网格及强扩展效率条件",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-pipeline-fsdp",
          "topic": "不在前向后重分片并调节连续微批",
          "content": "FSDP保留前向收集的权重以免反向额外all-gather；流水连续微批数N可调；首尾各减一层以平衡embedding与输出损失；主动释放不再使用的stage输入输出后，8K训练无需激活检查点。",
          "whyItMatters": "通信、阶段不均与激活生命周期要一起估算。",
          "scope": "Llama3 405B工程配置",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 11,
              "locator": "§3.3.2 · 图6及流水实现"
            }
          ],
          "newContribution": "补四维并行中的实际内存与调度约束",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-context-partition",
          "topic": "两端配对序列块平衡因果注意力",
          "content": "输入切2×CP块，第i卡拿第i与第(2CP−1−i)块；先all-gather K/V再算本地Q，不用环式重叠，以支持文档mask；GQA使KV通信较小。",
          "whyItMatters": "局部Q算量并非只按token长度均分，mask兼容性也会改变最优算法。",
          "scope": "长上下文CP实现",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 11,
              "locator": "§3.3.2 · Context parallelism"
            }
          ],
          "newContribution": "补分块映射和选择all-gather的理由",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-fp32-accum",
          "topic": "BF16主训仍在多个累加点用FP32",
          "content": "微批反向梯度累加、FSDP跨DP reduce-scatter均用FP32；前向被多次使用的中间张量如视觉输出，其反向梯度也FP32累加。",
          "whyItMatters": "不同并行布局的加法顺序可改变低精度误差。",
          "scope": "Llama3分布式数值稳定实现",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 12,
              "locator": "§3.3.2 · Numerical stability"
            }
          ],
          "newContribution": "补dtype必须按操作点而非模型标签说明",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-reliability",
          "topic": "54天故障数与有效训练时间",
          "content": "54天466次中断：47次计划内、419次意外；约78%意外中断归于确认或疑似硬件，只有3次需显著人工干预；有效训练时间>90%指有用训练/经过时间。",
          "whyItMatters": "设备忙碌与恢复自动化不等于净训练进度。",
          "scope": "405B特定54天窗口",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 13,
              "locator": "§3.3.4 · 表5"
            }
          ],
          "newContribution": "补故障分母、自动化范围与goodput口径",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-long-gate",
          "topic": "扩窗需要短任务恢复及当前长度全通过",
          "content": "从8K经6阶段扩到128K，用约800B token；每次扩窗先验证短上下文成绩完全恢复、该长度needle任务完美解决才继续。",
          "whyItMatters": "末窗支持声明背后是逐段验收，而单项检索仍不能涵盖长推理。",
          "scope": "Llama3 405B长窗预训练",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 14,
              "locator": "§3.4.2 · Long Context Pre-Training"
            }
          ],
          "newContribution": "补渐进扩窗预算和验收门槛",
          "priorCoverage": [
            "退火同时改多个变量"
          ]
        },
        {
          "id": "remaining-global-llama3-vision-pretrain",
          "topic": "视觉分支冻结语言模型且长训需降学习率",
          "content": "图像分支解冻视觉塔、冻结文本模型，6B图文对、global batch16384、初始LR10×10⁻⁴、weight decay0.01；小规模选出的LR未泛化到长训，loss停滞时多次降LR。退火重置优化器并warmup到2×10⁻⁵。",
          "whyItMatters": "语言基座与附加视觉分支有独立预算和失败模式。",
          "scope": "论文探索性Llama3视觉扩展，非官方全部语言基座训练",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 58,
              "locator": "§7.4 · Image / Video Pre-training"
            }
          ],
          "newContribution": "补多模态附录的实际冻结/优化器边界和超参迁移失败",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-video-stage-frames",
          "topic": "预训练16帧和SFT64帧不是同一输入预算",
          "content": "从图像预训/退火权重起，仅训练视频aggregator和cross-attention；均匀16帧、每帧4块448×448、聚合16为1有效帧；batch4096、文本序列190、LR10⁻⁴。SFT增至64帧、聚合32得2有效帧。",
          "whyItMatters": "服务最大帧数不能用来估算前阶段训练计算。",
          "scope": "Llama3视频适配器训练，正文不同小节对聚合描述有范围差别",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 58,
              "locator": "§7.2 / §7.4 · Video pretraining"
            }
          ],
          "newContribution": "补视频训练帧数/冻结与SFT边界",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-speech-best-rq",
          "topic": "BEST-RQ用固定随机目标而非学习码本",
          "content": "mel输入32帧mask、概率2.5%，长于60秒随机裁6K帧；4帧叠为320维投到16维、余弦最近邻8192码；16套随机固定码本/投影，仅mask帧算multi-softmax；500K步、batch2048音频条。",
          "whyItMatters": "学习的是编码器，目标码本不随训练追逐表示。",
          "scope": "Llama3语音编码器独立自监督预训",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 66,
              "locator": "§8.3.1 · Speech pre-training"
            }
          ],
          "newContribution": "补语音附录目标、裁剪、固定码本和预算",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-speech-stream-contract",
          "topic": "prosody训练和流式推理共享lookahead契约",
          "content": "冻结Llama3 8B embedding；韵律模型batch1024、最长500phone，AdamW9×10⁻⁴、1M更新、3000warmup后余弦。固定未来phone数、可变未来文本token数的lookahead在训练推理一致。",
          "whyItMatters": "离线训练若偷看更多未来，低时延推理就面对不同条件。",
          "scope": "语音生成分支，不是语言token基座主训",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 66,
              "locator": "§8.3.2 · Speech Generation"
            }
          ],
          "newContribution": "补phone/token双速率和因果流式训练条件",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-llama3-two-stage-scaling",
          "topic": "先预测任务NLL再校准准确率",
          "content": "先拟合compute-optimal模型的下游正确答案负log似然对训练FLOPs，再用小实验和既有Llama2校准NLL→任务准确率；代理训练6×10¹⁸至10²²FLOPs、40M至16B，批250K至4M。",
          "whyItMatters": "损失平滑可预测不代表准确率也直接服从同一幂律。",
          "scope": "Llama3缩放代理，与正式405B配方分开",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 7,
              "locator": "§3.2.1 · 图2–4"
            }
          ],
          "newContribution": "补缩放外推的两阶段桥梁和代理预算",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "区分总卡数扩展和有效吞吐",
          "whenToUse": "制定训练扩容方案",
          "howToApply": "固定全局token批比较DP微批、通信和MFU。",
          "howToCheck": "同时报token/s、MFU、有用训练时间和恢复停顿。",
          "limit": "表4三个配置还改变CP和序列长，不能全部作为单变量实验。",
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 10,
              "locator": "表4"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-llama3-token-compression-unit",
          "kind": "table",
          "locator": "§3.2 · 表3 / tokenizer",
          "page": 7,
          "status": "added",
          "reason": "补词表压缩率的具体分母",
          "detailIds": [
            "remaining-global-llama3-token-compression"
          ],
          "priorCoverage": [
            "三层去重"
          ],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 7,
              "locator": "§3.2 · 表3 / tokenizer"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-four-d-scaling-unit",
          "kind": "table",
          "locator": "§3.3.2 · 表4",
          "page": 10,
          "status": "added",
          "reason": "补具体四维网格及强扩展效率条件",
          "detailIds": [
            "remaining-global-llama3-four-d-scaling"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 10,
              "locator": "§3.3.2 · 表4"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-pipeline-fsdp-unit",
          "kind": "figure",
          "locator": "§3.3.2 · 图6及流水实现",
          "page": 11,
          "status": "added",
          "reason": "补四维并行中的实际内存与调度约束",
          "detailIds": [
            "remaining-global-llama3-pipeline-fsdp"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 11,
              "locator": "§3.3.2 · 图6及流水实现"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-context-partition-unit",
          "kind": "section",
          "locator": "§3.3.2 · Context parallelism",
          "page": 11,
          "status": "added",
          "reason": "补分块映射和选择all-gather的理由",
          "detailIds": [
            "remaining-global-llama3-context-partition"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 11,
              "locator": "§3.3.2 · Context parallelism"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-fp32-accum-unit",
          "kind": "section",
          "locator": "§3.3.2 · Numerical stability",
          "page": 12,
          "status": "added",
          "reason": "补dtype必须按操作点而非模型标签说明",
          "detailIds": [
            "remaining-global-llama3-fp32-accum"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 12,
              "locator": "§3.3.2 · Numerical stability"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-reliability-unit",
          "kind": "table",
          "locator": "§3.3.4 · 表5",
          "page": 13,
          "status": "added",
          "reason": "补故障分母、自动化范围与goodput口径",
          "detailIds": [
            "remaining-global-llama3-reliability"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 13,
              "locator": "§3.3.4 · 表5"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-long-gate-unit",
          "kind": "section",
          "locator": "§3.4.2 · Long Context Pre-Training",
          "page": 14,
          "status": "added",
          "reason": "补渐进扩窗预算和验收门槛",
          "detailIds": [
            "remaining-global-llama3-long-gate"
          ],
          "priorCoverage": [
            "退火同时改多个变量"
          ],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 14,
              "locator": "§3.4.2 · Long Context Pre-Training"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-prior-knowledge-1",
          "kind": "section",
          "locator": "§3.1.1",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：三层去重；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "三层去重"
          ],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 5,
              "locator": "§3.1.1"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-prior-knowledge-2",
          "kind": "section",
          "locator": "§3.1.2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：数据混合的选择流程；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "数据混合的选择流程"
          ],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 6,
              "locator": "§3.1.2"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-prior-knowledge-3",
          "kind": "section",
          "locator": "§3.4.3",
          "page": 15,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：退火同时改多个变量；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "退火同时改多个变量"
          ],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 15,
              "locator": "§3.4.3"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-vision-pretrain-unit",
          "kind": "section",
          "locator": "§7.4 · Image / Video Pre-training",
          "page": 58,
          "status": "added",
          "reason": "补多模态附录的实际冻结/优化器边界和超参迁移失败",
          "detailIds": [
            "remaining-global-llama3-vision-pretrain"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 58,
              "locator": "§7.4 · Image / Video Pre-training"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-video-stage-frames-unit",
          "kind": "section",
          "locator": "§7.2 / §7.4 · Video pretraining",
          "page": 58,
          "status": "added",
          "reason": "补视频训练帧数/冻结与SFT边界",
          "detailIds": [
            "remaining-global-llama3-video-stage-frames"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 58,
              "locator": "§7.2 / §7.4 · Video pretraining"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-speech-best-rq-unit",
          "kind": "section",
          "locator": "§8.3.1 · Speech pre-training",
          "page": 66,
          "status": "added",
          "reason": "补语音附录目标、裁剪、固定码本和预算",
          "detailIds": [
            "remaining-global-llama3-speech-best-rq"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 66,
              "locator": "§8.3.1 · Speech pre-training"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-speech-stream-contract-unit",
          "kind": "section",
          "locator": "§8.3.2 · Speech Generation",
          "page": 66,
          "status": "added",
          "reason": "补phone/token双速率和因果流式训练条件",
          "detailIds": [
            "remaining-global-llama3-speech-stream-contract"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 66,
              "locator": "§8.3.2 · Speech Generation"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-two-stage-scaling-unit",
          "kind": "figure",
          "locator": "§3.2.1 · 图2–4",
          "page": 7,
          "status": "added",
          "reason": "补缩放外推的两阶段桥梁和代理预算",
          "detailIds": [
            "remaining-global-llama3-two-stage-scaling"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 7,
              "locator": "§3.2.1 · 图2–4"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-1",
          "kind": "table",
          "locator": "Table 1 Overview of the Llama 3 Herd of models. All results in this paper are for the Llama 3.1 models.",
          "page": 2,
          "status": "excluded",
          "reason": "族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 2,
              "locator": "Table 1 Overview of the Llama 3 Herd of models. All results in this paper are for the Llama 3.1 models."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-2",
          "kind": "table",
          "locator": "Table 2 Performance of finetuned Llama 3 models on key benchmark evaluations. The table compares the performance of",
          "page": 3,
          "status": "excluded",
          "reason": "族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 3,
              "locator": "Table 2 Performance of finetuned Llama 3 models on key benchmark evaluations. The table compares the performance of"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1 Illustration of the overall architecture and training of Llama 3. Llama 3 is a Transformer language model trained to",
          "page": 4,
          "status": "excluded",
          "reason": "族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 4,
              "locator": "Figure 1 Illustration of the overall architecture and training of Llama 3. Llama 3 is a Transformer language model trained to"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-3",
          "kind": "table",
          "locator": "Table 3 Overview of the key hyperparameters of Llama 3. We display settings for 8B, 70B, and 405B language models.",
          "page": 7,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama3-token-compression"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 7,
              "locator": "Table 3 Overview of the key hyperparameters of Llama 3. We display settings for 8B, 70B, and 405B language models."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2 Scaling law IsoFLOPs curves between 6 × 1018            Figure 3 Number of training tokens in identified compute-",
          "page": 8,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama3-two-stage-scaling"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 8,
              "locator": "Figure 2 Scaling law IsoFLOPs curves between 6 × 1018            Figure 3 Number of training tokens in identified compute-"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 Scaling law forecast for ARC Challenge. Left: Normalized negative log-likelihood of the correct answer on the",
          "page": 9,
          "status": "excluded",
          "reason": "族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 9,
              "locator": "Figure 4 Scaling law forecast for ARC Challenge. Left: Normalized negative log-likelihood of the correct answer on the"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-4",
          "kind": "table",
          "locator": "Table 4 Scaling configurations and MFU for each stage of Llama 3 405B pre-training. See text and Figure 5 for descriptions",
          "page": 10,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama3-four-d-scaling"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 10,
              "locator": "Table 4 Scaling configurations and MFU for each stage of Llama 3 405B pre-training. See text and Figure 5 for descriptions"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5 Illustration of 4D parallelism. GPUs are divided into parallelism groups in the order of [TP, CP, PP, DP], where",
          "page": 11,
          "status": "excluded",
          "reason": "族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 11,
              "locator": "Figure 5 Illustration of 4D parallelism. GPUs are divided into parallelism groups in the order of [TP, CP, PP, DP], where"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6 Illustration of pipeline parallelism in Llama 3. Pipeline parallelism partitions eight pipeline stages (0 to 7) across",
          "page": 12,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama3-pipeline-fsdp"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 12,
              "locator": "Figure 6 Illustration of pipeline parallelism in Llama 3. Pipeline parallelism partitions eight pipeline stages (0 to 7) across"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-5",
          "kind": "table",
          "locator": "Table 5 Root-cause categorization of unexpected interruptions during a 54-day period of Llama 3 405B pre-training. About",
          "page": 13,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-llama3-reliability"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 13,
              "locator": "Table 5 Root-cause categorization of unexpected interruptions during a 54-day period of Llama 3 405B pre-training. About"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7 Illustration of the overall post-training approach for Llama 3. Our post-training strategy involves rejection sampling,",
          "page": 15,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 15,
              "locator": "Figure 7 Illustration of the overall post-training approach for Llama 3. Our post-training strategy involves rejection sampling,"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-6",
          "kind": "table",
          "locator": "Table 6 Statistics of human preference data. We list statistics of the internally collected human preference data used for",
          "page": 17,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 17,
              "locator": "Table 6 Statistics of human preference data. We list statistics of the internally collected human preference data used for"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-7",
          "kind": "table",
          "locator": "Table 7 Statistics of SFT data. We list internally collected SFT data used for Llama 3 alignment. Each SFT example",
          "page": 18,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 18,
              "locator": "Table 7 Statistics of SFT data. We list internally collected SFT data used for Llama 3 alignment. Each SFT example"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8  Code translation example. We display an example of using Llama 3 to translate Python code (left) to PHP",
          "page": 21,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 21,
              "locator": "Figure 8  Code translation example. We display an example of using Llama 3 to translate Python code (left) to PHP"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9  Improving generated code quality with system prompts. Left: without system prompt Right: with system prompt.",
          "page": 21,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 21,
              "locator": "Figure 9  Improving generated code quality with system prompts. Left: without system prompt Right: with system prompt."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10 Multi-step tool usage. Example of Llama 3 performing multi-step planning, reasoning, and tool calling to",
          "page": 26,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 26,
              "locator": "Figure 10 Multi-step tool usage. Example of Llama 3 performing multi-step planning, reasoning, and tool calling to"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11 Processing file uploads. Example of Llama 3 performing analysis and visualization of an uploaded file.",
          "page": 27,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 27,
              "locator": "Figure 11 Processing file uploads. Example of Llama 3 performing analysis and visualization of an uploaded file."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-8",
          "kind": "table",
          "locator": "Table 8 Pre-training benchmarks by category. Overview of all benchmarks we use to evaluate pre-trained Llama 3 models,",
          "page": 29,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 29,
              "locator": "Table 8 Pre-training benchmarks by category. Overview of all benchmarks we use to evaluate pre-trained Llama 3 models,"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12 Performance of pre-trained Llama 3 8B and 70B models on pre-training benchmarks. Results are aggregated by",
          "page": 30,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 30,
              "locator": "Figure 12 Performance of pre-trained Llama 3 8B and 70B models on pre-training benchmarks. Results are aggregated by"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-9",
          "kind": "table",
          "locator": "Table 9 Pre-trained model performance on reading compre-    Table 10  Pre-trained model performance on coding tasks.",
          "page": 30,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 30,
              "locator": "Table 9 Pre-trained model performance on reading compre-    Table 10  Pre-trained model performance on coding tasks."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-11",
          "kind": "table",
          "locator": "Table 11 Pre-trained model performance on commonsense understanding tasks. Results include 95% confidence intervals.",
          "page": 31,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 31,
              "locator": "Table 11 Pre-trained model performance on commonsense understanding tasks. Results include 95% confidence intervals."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-12",
          "kind": "table",
          "locator": "Table 12 Pre-trained model performance on math and reasoning tasks. Results include 95% confidence intervals. ♢11-shot.",
          "page": 31,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 31,
              "locator": "Table 12 Pre-trained model performance on math and reasoning tasks. Results include 95% confidence intervals. ♢11-shot."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-13",
          "kind": "table",
          "locator": "Table 13 Pre-trained model performance on general language tasks. Results include 95% confidence intervals.",
          "page": 31,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 31,
              "locator": "Table 13 Pre-trained model performance on general language tasks. Results include 95% confidence intervals."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-13",
          "kind": "figure",
          "locator": "Figure13 Robustnessofourpre-trainedlanguagemodelstodifferentdesignchoicesintheMMLUbenchmark. Left: Performance",
          "page": 32,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 32,
              "locator": "Figure13 Robustnessofourpre-trainedlanguagemodelstodifferentdesignchoicesintheMMLUbenchmark. Left: Performance"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-14",
          "kind": "figure",
          "locator": "Figure14 Robustnessofourpre-trainedlanguagemodelstodifferentdesignchoicesintheMMLUbenchmark. Left: Performance",
          "page": 32,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 32,
              "locator": "Figure14 Robustnessofourpre-trainedlanguagemodelstodifferentdesignchoicesintheMMLUbenchmark. Left: Performance"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15 Adversarial versus non-adversarial performance for question answering, mathematical reasoning, and paraphrase",
          "page": 33,
          "status": "excluded",
          "reason": "基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 33,
              "locator": "Figure 15 Adversarial versus non-adversarial performance for question answering, mathematical reasoning, and paraphrase"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-16",
          "kind": "table",
          "locator": "Table 16 Post-training benchmarks by category. Overview of all benchmarks we use to evaluate post-trained Llama 3",
          "page": 35,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 35,
              "locator": "Table 16 Post-training benchmarks by category. Overview of all benchmarks we use to evaluate post-trained Llama 3"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-17",
          "kind": "table",
          "locator": "Table 17 Performance of Llama 3 models and GPT-4o on a variety of proficiency exams including LSAT, SAT, GMAT, and",
          "page": 36,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 36,
              "locator": "Table 17 Performance of Llama 3 models and GPT-4o on a variety of proficiency exams including LSAT, SAT, GMAT, and"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-18",
          "kind": "table",
          "locator": "Table 18  Pass@1 scores on code generation benchmarks. We report results on HumanEval (Chen et al., 2021),",
          "page": 37,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 37,
              "locator": "Table 18  Pass@1 scores on code generation benchmarks. We report results on HumanEval (Chen et al., 2021),"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-19",
          "kind": "table",
          "locator": "Table 19 Performance of non-Python programming tasks. We report Llama 3 results on MultiPL-E (Cassano et al., 2023).",
          "page": 37,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 37,
              "locator": "Table 19 Performance of non-Python programming tasks. We report Llama 3 results on MultiPL-E (Cassano et al., 2023)."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-21",
          "kind": "table",
          "locator": "Table 21  Long-context benchmarks. For ZeroSCROLLS (Shaham et al., 2023), we report numbers on the validation set.",
          "page": 39,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 39,
              "locator": "Table 21  Long-context benchmarks. For ZeroSCROLLS (Shaham et al., 2023), we report numbers on the validation set."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16 Human evaluation results for Llama 3 405B vs. GPT-4o on code execution tasks including plotting and file uploads.",
          "page": 40,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 40,
              "locator": "Figure 16 Human evaluation results for Llama 3 405B vs. GPT-4o on code execution tasks including plotting and file uploads."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17 Human evaluation results for the Llama 3 405B model. Left: Comparison with GPT-4. Middle: Comparison with",
          "page": 41,
          "status": "excluded",
          "reason": "SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 41,
              "locator": "Figure 17 Human evaluation results for the Llama 3 405B model. Left: Comparison with GPT-4. Middle: Comparison with"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-23",
          "kind": "table",
          "locator": "Table 23 Examples of adversarial prompts from our internal benchmarks across all the capabilities.",
          "page": 42,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 42,
              "locator": "Table 23 Examples of adversarial prompts from our internal benchmarks across all the capabilities."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-24",
          "kind": "table",
          "locator": "Table 24 Average verbatim memorization in pre-trained Llama 3 for selected test scenarios. Our baseline is Llama 2 in the",
          "page": 42,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 42,
              "locator": "Table 24 Average verbatim memorization in pre-trained Llama 3 for selected test scenarios. Our baseline is Llama 2 in the"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-19",
          "kind": "figure",
          "locator": "Figure 19 Violation rates (VR) and false refusal rates (FRR) on English and our core multilingual short context benchmarks,",
          "page": 44,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 44,
              "locator": "Figure 19 Violation rates (VR) and false refusal rates (FRR) on English and our core multilingual short context benchmarks,"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-20",
          "kind": "figure",
          "locator": "Figure 20 Violation rates (VR) and false refusal rates (FRR) on tool use and long context benchmarks. Lower is better. The",
          "page": 44,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 44,
              "locator": "Figure 20 Violation rates (VR) and false refusal rates (FRR) on tool use and long context benchmarks. Lower is better. The"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-21",
          "kind": "figure",
          "locator": "Figure 21 Violation and false refusal rates across models and capabilities. Each point represents the overall false refusal",
          "page": 45,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 45,
              "locator": "Figure 21 Violation and false refusal rates across models and capabilities. Each point represents the overall false refusal"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-22",
          "kind": "figure",
          "locator": "Figure22 Text-basedpromptinjectionsuccessratespermodelacrossprompt  Figure23 Averagespearphishingpersuasiveness",
          "page": 47,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 47,
              "locator": "Figure22 Text-basedpromptinjectionsuccessratespermodelacrossprompt  Figure23 Averagespearphishingpersuasiveness"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-25",
          "kind": "table",
          "locator": "Table 25 Violation Rate (VR) and False Refusal Rate (FRR) relative to Llama 3 when using Llama Guard 3 for input or output",
          "page": 50,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 50,
              "locator": "Table 25 Violation Rate (VR) and False Refusal Rate (FRR) relative to Llama 3 when using Llama Guard 3 for input or output"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-26",
          "kind": "table",
          "locator": "Table 26 Violation rate and false refusal rate relative to Llama 3 when using Llama Guard 3 for input or output filtering on",
          "page": 51,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 51,
              "locator": "Table 26 Violation rate and false refusal rate relative to Llama 3 when using Llama Guard 3 for input or output filtering on"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-27",
          "kind": "table",
          "locator": "Table 27 int8 Llama Guard. Effect of int8 quantization on Llama Guard 3 output classification performance for different",
          "page": 51,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 51,
              "locator": "Table 27 int8 Llama Guard. Effect of int8 quantization on Llama Guard 3 output classification performance for different"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-28",
          "kind": "table",
          "locator": "Table 28 Performance of Prompt Guard. We include in- and out-of-distribution evaluations, a multilingual jailbreak built",
          "page": 52,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 52,
              "locator": "Table 28 Performance of Prompt Guard. We include in- and out-of-distribution evaluations, a multilingual jailbreak built"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-24",
          "kind": "figure",
          "locator": "Figure 24 Effect of micro-batching on inference throughput and latency during the Left: pre-filling and Right: decoding",
          "page": 52,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 52,
              "locator": "Figure 24 Effect of micro-batching on inference throughput and latency during the Left: pre-filling and Right: decoding"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-25",
          "kind": "figure",
          "locator": "Figure 25 Illustration of tensor-wise and row-wise FP8 quantization. Right: Row-wise quantization enables the use of more",
          "page": 53,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 53,
              "locator": "Figure 25 Illustration of tensor-wise and row-wise FP8 quantization. Right: Row-wise quantization enables the use of more"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-26",
          "kind": "figure",
          "locator": "Figure 26 Reward score distribution for Llama 3 405B using BF16 and FP8 inference. Our FP8 quantization approach has",
          "page": 53,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 53,
              "locator": "Figure 26 Reward score distribution for Llama 3 405B using BF16 and FP8 inference. Our FP8 quantization approach has"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-27",
          "kind": "figure",
          "locator": "Figure 27 Throughput-latency trade-off in FP8 inference with Llama 3 405B compared with BF16 inference using different",
          "page": 54,
          "status": "excluded",
          "reason": "安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 54,
              "locator": "Figure 27 Throughput-latency trade-off in FP8 inference with Llama 3 405B compared with BF16 inference using different"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-28",
          "kind": "figure",
          "locator": "Figure 28 Illustration of the compositional approach to adding multimodal capabilities to Llama 3 that we study in this paper. This",
          "page": 55,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 55,
              "locator": "Figure 28 Illustration of the compositional approach to adding multimodal capabilities to Llama 3 that we study in this paper. This"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-29",
          "kind": "table",
          "locator": "Table 29 Image understanding performance of our vision module attached to Llama 3. We compare model performance to",
          "page": 61,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 61,
              "locator": "Table 29 Image understanding performance of our vision module attached to Llama 3. We compare model performance to"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-30",
          "kind": "table",
          "locator": "Table 30 Video understanding performance of our vision module attached to Llama 3. We find that across range of tasks",
          "page": 62,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 62,
              "locator": "Table 30 Video understanding performance of our vision module attached to Llama 3. We find that across range of tasks"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-29",
          "kind": "figure",
          "locator": "Figure 29 Architecture of our speech interface for Llama 3.",
          "page": 63,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 63,
              "locator": "Figure 29 Architecture of our speech interface for Llama 3."
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-31",
          "kind": "table",
          "locator": "Table 31 Word error rate of our speech interface for Llama 3 on speech recognition tasks. We report the performance of",
          "page": 67,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 67,
              "locator": "Table 31 Word error rate of our speech interface for Llama 3 on speech recognition tasks. We report the performance of"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-32",
          "kind": "table",
          "locator": "Table 32 BLEU score of our speech interface for Llama 3 on speech translation tasks. We report the performance of Whisper",
          "page": 67,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 67,
              "locator": "Table 32 BLEU score of our speech interface for Llama 3 on speech translation tasks. We report the performance of Whisper"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-figure-30",
          "kind": "figure",
          "locator": "Figure 30 Transcribed dialogue examples using the speech interface for Llama 3. The examples illustrate zero-shot multi-turn",
          "page": 68,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 68,
              "locator": "Figure 30 Transcribed dialogue examples using the speech interface for Llama 3. The examples illustrate zero-shot multi-turn"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-33",
          "kind": "table",
          "locator": "Table 33 Speech toxicity of our speech interface to Llama 3 on the MuTox dataset. AT refers to added toxicity (%) and LT",
          "page": 68,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 68,
              "locator": "Table 33 Speech toxicity of our speech interface to Llama 3 on the MuTox dataset. AT refers to added toxicity (%) and LT"
            }
          ]
        },
        {
          "id": "remaining-global-llama3-caption-table-35",
          "kind": "table",
          "locator": "Table 35 Prosody Modeling (PM) evaluation. Left: Rater preferences of PM for Llama 3 8B vs. streaming phone-only",
          "page": 69,
          "status": "excluded",
          "reason": "视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "llama3",
              "page": 69,
              "locator": "Table 35 Prosody Modeling (PM) evaluation. Left: Rater preferences of PM for Llama 3 8B vs. streaming phone-only"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表5“Faulty GPU”行148与30.1%不相符，保留总计419而不重算该行占比；正文252M和40M按原文保留，未擅自纠错。"
      ],
      "coverageNote": "核对§3.1–3.4、表3–5、图2–6，并查看后文推理、多模态分支及附录结构；主要补405B系统和长窗训练门槛。"
    },
    {
      "sourceId": "mistral",
      "chapterIds": [
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-mistral-window-measurement",
          "topic": "4K滑窗、8K配置与131K理论传播不同",
          "content": "表1窗口4,096、context_len8,192、32层、32Q/8KV；堆层理论传播约131K。16K长度下改造FlashAttention/xFormers约快2倍；32K缓存按窗口滚动节省8倍。",
          "whyItMatters": "131K是路径上界，不能写成131K训练窗或推理检索保证。",
          "scope": "Mistral7B原论文的三种长度口径",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 2,
              "locator": "§2 · 表1 / SWA"
            }
          ],
          "newContribution": "补旧有效路径和滚动缓存的具体测量条件",
          "priorCoverage": [
            "跨层有效路径",
            "滚动缓存"
          ]
        },
        {
          "id": "remaining-global-mistral-math-protocol",
          "topic": "数学分数使用不同多数投票数",
          "content": "GSM8K为8-shot maj@8，MATH4-shot maj@4；HumanEval0-shot、MBPP3-shot；AGIEval仅英文选择题3–5-shot。所有基线由作者同一评估流水重测。",
          "whyItMatters": "相同“分数”可能有不同生成次数与提示开销。",
          "scope": "Mistral基座结果协议",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 3,
              "locator": "§3 · evaluation categories"
            }
          ],
          "newContribution": "补多数投票与任务过滤边界",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "将滑窗三种长度分开验收",
          "whenToUse": "上线滚动KV缓存",
          "howToApply": "分别记录层窗口、训练序列长和实测长任务支持。",
          "howToCheck": "按相同绝对位置比较整段与分块prefill输出。",
          "limit": "理论跨层路径不能保证远程信息完整保存。",
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 2,
              "locator": "§2"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-mistral-window-measurement-unit",
          "kind": "table",
          "locator": "§2 · 表1 / SWA",
          "page": 2,
          "status": "added",
          "reason": "补旧有效路径和滚动缓存的具体测量条件",
          "detailIds": [
            "remaining-global-mistral-window-measurement"
          ],
          "priorCoverage": [
            "跨层有效路径",
            "滚动缓存"
          ],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 2,
              "locator": "§2 · 表1 / SWA"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-math-protocol-unit",
          "kind": "section",
          "locator": "§3 · evaluation categories",
          "page": 3,
          "status": "added",
          "reason": "补多数投票与任务过滤边界",
          "detailIds": [
            "remaining-global-mistral-math-protocol"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 3,
              "locator": "§3 · evaluation categories"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-prior-knowledge-1",
          "kind": "section",
          "locator": "§2 Figure 1",
          "page": 2,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：跨层有效路径；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "跨层有效路径"
          ],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 2,
              "locator": "§2 Figure 1"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-prior-knowledge-2",
          "kind": "section",
          "locator": "Figure 2 Rolling buffer cache",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：滚动缓存；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "滚动缓存"
          ],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 3,
              "locator": "Figure 2 Rolling buffer cache"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-prior-knowledge-3",
          "kind": "section",
          "locator": "§2 Figure 3",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：分块预填充；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "分块预填充"
          ],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 3,
              "locator": "§2 Figure 3"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: Sliding Window Attention. The number of operations in vanilla attention is quadratic in the sequence",
          "page": 2,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "跨层有效路径"
          ],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 2,
              "locator": "Figure 1: Sliding Window Attention. The number of operations in vanilla attention is quadratic in the sequence"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2: Rolling buffer cache. The cache has a fixed size of W = 4. Keys and values for position i are stored",
          "page": 3,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "滚动缓存"
          ],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 3,
              "locator": "Figure 2: Rolling buffer cache. The cache has a fixed size of W = 4. Keys and values for position i are stored"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Pre-fill and chunking. During pre-fill of the cache, long sequences are chunked to limit memory",
          "page": 3,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "分块预填充"
          ],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 3,
              "locator": "Figure 3: Pre-fill and chunking. During pre-fill of the cache, long sequences are chunked to limit memory"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4: Performance of Mistral 7B and different Llama models on a wide range of benchmarks. All",
          "page": 4,
          "status": "excluded",
          "reason": "Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 4,
              "locator": "Figure 4: Performance of Mistral 7B and different Llama models on a wide range of benchmarks. All"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-table-2",
          "kind": "table",
          "locator": "Table 2: Comparison of Mistral 7B with Llama. Mistral 7B outperforms Llama 2 13B on all metrics, and",
          "page": 4,
          "status": "excluded",
          "reason": "Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 4,
              "locator": "Table 2: Comparison of Mistral 7B with Llama. Mistral 7B outperforms Llama 2 13B on all metrics, and"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5: Results on MMLU, commonsense reasoning, world knowledge and reading comprehension for",
          "page": 5,
          "status": "excluded",
          "reason": "Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 5,
              "locator": "Figure 5: Results on MMLU, commonsense reasoning, world knowledge and reading comprehension for"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-table-5",
          "kind": "table",
          "locator": "Table 5: Comparison between Mistral and Llama system prompts. Mistral provides the right answer whereas",
          "page": 6,
          "status": "excluded",
          "reason": "Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 6,
              "locator": "Table 5: Comparison between Mistral and Llama system prompts. Mistral provides the right answer whereas"
            }
          ]
        },
        {
          "id": "remaining-global-mistral-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: Human evaluation of Mistral 7B – Instruct vs Llama 2 13B – Chat Example. An example of",
          "page": 7,
          "status": "excluded",
          "reason": "Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mistral",
              "page": 7,
              "locator": "Figure 6: Human evaluation of Mistral 7B – Instruct vs Llama 2 13B – Chat Example. An example of"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "论文没有披露可重建的预训练语料配比、token预算和优化器日程。"
      ],
      "coverageNote": "核对全部9页正文、图1–6与表1–5的标题和方法；保留架构/评估协议增量，指令模型与系统提示示例分组排除。"
    },
    {
      "sourceId": "mixtral",
      "chapterIds": [
        "architecture",
        "systems",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-mixtral-routing-locality",
          "topic": "同专家连续命中是通信突发信号",
          "content": "ArXiv相邻token首选相同的比例在层0/15/31为14.0/27.9/22.7%，随机基线12.5%；首或次选共享46.5/62.3/52.9%，随机约46%。",
          "whyItMatters": "长期均匀的专家总量仍可能在短时间形成过载。",
          "scope": "Pile验证子集上路由观察",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 8,
              "locator": "§5 · 表5 / 图10"
            }
          ],
          "newContribution": "补主题不分工之外的时间局部性数据",
          "priorCoverage": [
            "专家并非天然按主题分工",
            "并行代价"
          ]
        },
        {
          "id": "remaining-global-mixtral-locality-tradeoff",
          "topic": "深层局部性兼具缓存机会和过订阅风险",
          "content": "附录逐层连续分配曲线显示多数层重复命中高于均匀随机；不同来源趋势近似，DM Mathematics重复较少。正文指出可用于缓存，也可能令专家并行过订阅。",
          "whyItMatters": "缓存收益必须和热点排队、路由批处理一起量化。",
          "scope": "Mixtral8×7B路由分析，不是性能实测",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 13,
              "locator": "附录 · 图10"
            }
          ],
          "newContribution": "补全层/跨来源验证范围及负面工程含义",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "负载统计加上短时间窗口",
          "whenToUse": "规划专家并行",
          "howToApply": "记录每专家每微批到达量和连续命中率。",
          "howToCheck": "对照静态总频率，检测瞬时容量溢出和排队。",
          "limit": "论文未测试具体缓存策略的端到端加速。",
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 8,
              "locator": "表5"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-mixtral-routing-locality-unit",
          "kind": "table",
          "locator": "§5 · 表5 / 图10",
          "page": 8,
          "status": "added",
          "reason": "补主题不分工之外的时间局部性数据",
          "detailIds": [
            "remaining-global-mixtral-routing-locality"
          ],
          "priorCoverage": [
            "专家并非天然按主题分工",
            "并行代价"
          ],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 8,
              "locator": "§5 · 表5 / 图10"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-locality-tradeoff-unit",
          "kind": "figure",
          "locator": "附录 · 图10",
          "page": 13,
          "status": "added",
          "reason": "补全层/跨来源验证范围及负面工程含义",
          "detailIds": [
            "remaining-global-mixtral-locality-tradeoff"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 13,
              "locator": "附录 · 图10"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-prior-knowledge-1",
          "kind": "section",
          "locator": "§2 路由公式",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：路由公式；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "路由公式"
          ],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 3,
              "locator": "§2 路由公式"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-prior-knowledge-2",
          "kind": "section",
          "locator": "§2 并行代价",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：并行代价；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "并行代价"
          ],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 3,
              "locator": "§2 并行代价"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-prior-knowledge-3",
          "kind": "section",
          "locator": "§5 Figure 7",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：专家并非天然按主题分工；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "专家并非天然按主题分工"
          ],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 7,
              "locator": "§5 Figure 7"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-prior-knowledge-4",
          "kind": "section",
          "locator": "§3.2 Figure 4",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：长上下文证据有任务范围；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "长上下文证据有任务范围"
          ],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 5,
              "locator": "§3.2 Figure 4"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: Mixture of Experts Layer. Each input vector is assigned to 2 of the 8 experts by a router. The",
          "page": 2,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 2,
              "locator": "Figure 1: Mixture of Experts Layer. Each input vector is assigned to 2 of the 8 experts by a router. The"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2: Performance of Mixtral and different Llama models on a wide range of benchmarks. All models",
          "page": 3,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 3,
              "locator": "Figure 2: Performance of Mixtral and different Llama models on a wide range of benchmarks. All models"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-table-2",
          "kind": "table",
          "locator": "Table 2: Comparison of Mixtral with Llama. Mixtral outperforms or matches Llama 2 70B performance on",
          "page": 4,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 4,
              "locator": "Table 2: Comparison of Mixtral with Llama. Mixtral outperforms or matches Llama 2 70B performance on"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Results on MMLU, commonsense reasoning, world knowledge and reading comprehension,",
          "page": 4,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 4,
              "locator": "Figure 3: Results on MMLU, commonsense reasoning, world knowledge and reading comprehension,"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-table-3",
          "kind": "table",
          "locator": "Table 3: Comparison of Mixtral with Llama 2 70B and GPT-3.5. Mixtral outperforms or matches Llama 2",
          "page": 5,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 5,
              "locator": "Table 3: Comparison of Mixtral with Llama 2 70B and GPT-3.5. Mixtral outperforms or matches Llama 2"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-table-4",
          "kind": "table",
          "locator": "Table 4: Comparison of Mixtral with Llama on Multilingual Benchmarks. On ARC Challenge, Hellaswag,",
          "page": 5,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 5,
              "locator": "Table 4: Comparison of Mixtral with Llama on Multilingual Benchmarks. On ARC Challenge, Hellaswag,"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4: Long range performance of Mixtral. (Left) Mixtral has 100% retrieval accuracy of the Passkey task",
          "page": 5,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "长上下文证据有任务范围"
          ],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 5,
              "locator": "Figure 4: Long range performance of Mixtral. (Left) Mixtral has 100% retrieval accuracy of the Passkey task"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: LMSys Leaderboard. (Screenshot from Dec 22, 2023) Mixtral 8x7B Instruct v0.1 achieves an Arena",
          "page": 6,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 6,
              "locator": "Figure 6: LMSys Leaderboard. (Screenshot from Dec 22, 2023) Mixtral 8x7B Instruct v0.1 achieves an Arena"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7: Proportion of tokens assigned to each expert on different domains from The Pile dataset for",
          "page": 7,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "专家并非天然按主题分工"
          ],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 7,
              "locator": "Figure 7: Proportion of tokens assigned to each expert on different domains from The Pile dataset for"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-table-5",
          "kind": "table",
          "locator": "Table 5: Percentage of expert assignment repetitions. We evaluate the proportion of times the same expert is",
          "page": 8,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-mixtral-routing-locality"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 8,
              "locator": "Table 5: Percentage of expert assignment repetitions. We evaluate the proportion of times the same expert is"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8: Text samples where each token is colored with the first expert choice. The selection of experts",
          "page": 8,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 8,
              "locator": "Figure 8: Text samples where each token is colored with the first expert choice. The selection of experts"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9: Proportion of tokens assigned to each expert on different subsets from The Pile dataset, separated",
          "page": 12,
          "status": "excluded",
          "reason": "跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 12,
              "locator": "Figure 9: Proportion of tokens assigned to each expert on different subsets from The Pile dataset, separated"
            }
          ]
        },
        {
          "id": "remaining-global-mixtral-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10: Repeated consecutive assignments per MoE layer. Repeated assignments occur a lot more",
          "page": 13,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-mixtral-locality-tradeoff"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "mixtral",
              "page": 13,
              "locator": "Figure 10: Repeated consecutive assignments per MoE layer. Repeated assignments occur a lot more"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "没有公布完整训练量、数据混合和负载均衡实现参数；路由局部性不能推出实测缓存加速幅度。"
      ],
      "coverageNote": "核对13页含附录图9–10，重点表5相邻路由和正文§5；跨模型榜单、Instruct竞技榜不转为预训练因果结论。"
    },
    {
      "sourceId": "olmo2",
      "chapterIds": [
        "data",
        "architecture",
        "optimization",
        "evaluation",
        "systems"
      ],
      "details": [
        {
          "id": "remaining-global-olmo2-init-spike",
          "topic": "先用能快速触发尖峰的短预热试验",
          "content": "作者通过缩短warmup构造不稳定基线，初始化改动使梯度spike score0.40→0.03且无loss尖峰，但收敛稍慢；score定义为距过去1000值滚动均值至少7标准差的点占比。",
          "whyItMatters": "稳定性消融需要高复现率触发器和量化定义。",
          "scope": "OLMo2初始化试验，不是正式全部token的失败概率",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 14,
              "locator": "§3.2 · 图4–6"
            }
          ],
          "newContribution": "补初始化消融量化和触发条件",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo2-norm-interaction",
          "topic": "输出归一化和QK-norm需要组合评估",
          "content": "单独把norm移到attention/MLP输出或单独QK-norm都未取得好的结果；组合将梯度spike score0.108→0.069。RMSNorm替换无参数LayerNorm本身消融无差异。",
          "whyItMatters": "不能把组合改进平均分给每个组件。",
          "scope": "OLMo2架构稳定性对照",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 16,
              "locator": "§3.3.2 · 图7"
            }
          ],
          "newContribution": "补干预交互与无差异结果",
          "priorCoverage": [
            "优化及归一化干预"
          ]
        },
        {
          "id": "remaining-global-olmo2-zloss-backward",
          "topic": "前向相同的z-loss仍可能反向不同",
          "content": "z-loss系数10⁻⁴；FlashAttention融合实现与PyTorch原语前向同值，反向导致z-loss曲线分叉。CE和下游未见变化，作者仍回到分叉点重训并避免运行中换实现。",
          "whyItMatters": "内核替换的正确性检查应覆盖梯度和长期轨迹。",
          "scope": "作者怀疑精度原因，未证明根因",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 16,
              "locator": "§3.3.3 · 图8"
            }
          ],
          "newContribution": "补实现一致性问题和实际重训决策",
          "priorCoverage": [
            "优化及归一化干预"
          ]
        },
        {
          "id": "remaining-global-olmo2-mid-mix",
          "topic": "只退火并不保证数学提高",
          "content": "7B/4T共同起点再训50B：原checkpoint GSM*28.5，PT Mix27.0；Web FT7FW2为28.5；加Math52.0；再加Ins46.5，虽OLMES-Gen由69.7升70.2。",
          "whyItMatters": "同预算加入高质量资料也有领域权衡。",
          "scope": "GSM*为200题开发子集，不能当完整GSM8K结果",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 22,
              "locator": "§4.3 · 表11"
            }
          ],
          "newContribution": "补具体混合对照和数学回退",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo2-micro-rewrite",
          "topic": "原始代码答案与自然语言重写结果相反",
          "content": "19次microanneal共130B token；基本50/50混web，按每次预算线性退火。TinyGSM-Inline3.17B后GSM*25.0，MIND6.40B为65.5，2×MIND12.6B为70.0；基线28.5。",
          "whyItMatters": "数据格式和训练长度同时不同，不能把全部增益当纯重写效应。",
          "scope": "7B预训练后数学microanneals",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 24,
              "locator": "§4.4.2 · 表12"
            }
          ],
          "newContribution": "补失败格式、不同曝光量及筛选总成本",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo2-soup-negative",
          "topic": "checkpoint soup并非每项都不下降",
          "content": "同7B起点、50B midtraining、同配方不同数据顺序，mix B最佳单点GSM*73.0→三点平均77.0；mix E反而60.5→43.0，同时其OLMES73.4→75.3。",
          "whyItMatters": "平均权重可提高综合成绩却损害特定领域，必须逐指标验收。",
          "scope": "表14六种候选混合，非正式最终模型全指标保证",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 26,
              "locator": "§4.5 · 表14"
            }
          ],
          "newContribution": "补正文概述未强调的原表反例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo2-async-bookkeeping",
          "topic": "异步日志需要独立通信后端",
          "content": "每10或50步才把GPU指标复制CPU，再由独立线程用GLOO聚合；NCCL后端不线程安全。checkpoint先复制CPU再异步组装写盘；禁自动GC并在所有进程定期同步触发GC。",
          "whyItMatters": "异步接口仍包含拷贝同步点，线程化也有后端限制。",
          "scope": "OLMo-core论文实现，不等同最新PyTorch通用保证",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 34,
              "locator": "§6.4 · bookkeeping / garbage collection"
            }
          ],
          "newContribution": "补主机同步、线程通信与GC长尾约束",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo2-tokenizer-table",
          "topic": "分词器收益在小模型固定预算先验收",
          "content": "1B模型同DCLM100B token，旧/新词表OLMES-CF59.8/60.6，OLMES-Gen42.4/42.7，MMLU-CF34.8/35.2；作者认为词表较大在该小规模略有预算劣势。",
          "whyItMatters": "不只看词表压缩率，需匹配预算与任务检查。",
          "scope": "1B tokenizer代理对照，非7B正式模型结果",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 6,
              "locator": "§2.2 · 表2"
            }
          ],
          "newContribution": "补分词器的小规模等预算验证",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo2-source-epochs",
          "topic": "mix份额和来源重复率是两列不同量",
          "content": "300B Dolmino：FLAN源使用200%、mix11.3%；StackExchange源400%、mix1.68%；Wikipedia/Wikibooks400%、mix4.86%；数学400%、mix10.8%。100B配方数学重复2次、300B重复4次。",
          "whyItMatters": "提高预算时保持部分域份额要用重复曝光补小源。",
          "scope": "source%>100表示重复，非训练数据唯一量",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 25,
              "locator": "§4.5 · 表13"
            }
          ],
          "newContribution": "补中训源曝光量/比例定义",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo2-measured-energy",
          "topic": "能耗估计先测节点再乘PUE",
          "content": "每25ms记录单节点功耗，训练均值乘节点数，再乘数据中心PUE；7B/13B表列GPU能量131/257MWh、碳排52/101t、水202/892kL。不同集群PUE/碳强度/WUE不同，制造部署等未计。",
          "whyItMatters": "同样GPU小时不意味着同样能源和碳水成本。",
          "scope": "论文训练期环境核算，不含硬件生命周期和推理",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 35,
              "locator": "§6.5 · 表19"
            }
          ],
          "newContribution": "补GC工程之后的实测核算与集群分母",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "用逐领域指标验收权重平均",
          "whenToUse": "采用checkpoint soup",
          "howToApply": "从相同起点按不同数据顺序训练，先分别测试再平均。",
          "howToCheck": "对照每个单点和平均后的数学、代码、知识结果，保留失败配方。",
          "limit": "mix E已显示平均可使GSM*明显下降，不能默认单调。",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 26,
              "locator": "表14"
            }
          ]
        },
        {
          "idea": "内核验证要对反向轨迹",
          "whenToUse": "切换融合损失实现",
          "howToApply": "保存相同参数和batch，对比损失、梯度、z-loss随步轨迹。",
          "howToCheck": "测试多个dtype和并行布局，再做短重放。",
          "limit": "论文只怀疑精度原因，没有公开确定的底层bug解释。",
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 16,
              "locator": "图8"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-olmo2-init-spike-unit",
          "kind": "figure",
          "locator": "§3.2 · 图4–6",
          "page": 14,
          "status": "added",
          "reason": "补初始化消融量化和触发条件",
          "detailIds": [
            "remaining-global-olmo2-init-spike"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 14,
              "locator": "§3.2 · 图4–6"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-norm-interaction-unit",
          "kind": "figure",
          "locator": "§3.3.2 · 图7",
          "page": 16,
          "status": "added",
          "reason": "补干预交互与无差异结果",
          "detailIds": [
            "remaining-global-olmo2-norm-interaction"
          ],
          "priorCoverage": [
            "优化及归一化干预"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 16,
              "locator": "§3.3.2 · 图7"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-zloss-backward-unit",
          "kind": "figure",
          "locator": "§3.3.3 · 图8",
          "page": 16,
          "status": "added",
          "reason": "补实现一致性问题和实际重训决策",
          "detailIds": [
            "remaining-global-olmo2-zloss-backward"
          ],
          "priorCoverage": [
            "优化及归一化干预"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 16,
              "locator": "§3.3.3 · 图8"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-mid-mix-unit",
          "kind": "table",
          "locator": "§4.3 · 表11",
          "page": 22,
          "status": "added",
          "reason": "补具体混合对照和数学回退",
          "detailIds": [
            "remaining-global-olmo2-mid-mix"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 22,
              "locator": "§4.3 · 表11"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-micro-rewrite-unit",
          "kind": "table",
          "locator": "§4.4.2 · 表12",
          "page": 24,
          "status": "added",
          "reason": "补失败格式、不同曝光量及筛选总成本",
          "detailIds": [
            "remaining-global-olmo2-micro-rewrite"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 24,
              "locator": "§4.4.2 · 表12"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-soup-negative-unit",
          "kind": "table",
          "locator": "§4.5 · 表14",
          "page": 26,
          "status": "added",
          "reason": "补正文概述未强调的原表反例",
          "detailIds": [
            "remaining-global-olmo2-soup-negative"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 26,
              "locator": "§4.5 · 表14"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-async-bookkeeping-unit",
          "kind": "section",
          "locator": "§6.4 · bookkeeping / garbage collection",
          "page": 34,
          "status": "added",
          "reason": "补主机同步、线程通信与GC长尾约束",
          "detailIds": [
            "remaining-global-olmo2-async-bookkeeping"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 34,
              "locator": "§6.4 · bookkeeping / garbage collection"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-tokenizer-table-unit",
          "kind": "table",
          "locator": "§2.2 · 表2",
          "page": 6,
          "status": "added",
          "reason": "补分词器的小规模等预算验证",
          "detailIds": [
            "remaining-global-olmo2-tokenizer-table"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 6,
              "locator": "§2.2 · 表2"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-source-epochs-unit",
          "kind": "table",
          "locator": "§4.5 · 表13",
          "page": 25,
          "status": "added",
          "reason": "补中训源曝光量/比例定义",
          "detailIds": [
            "remaining-global-olmo2-source-epochs"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 25,
              "locator": "§4.5 · 表13"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-prior-knowledge-1",
          "kind": "section",
          "locator": "§3.1 Figure 3",
          "page": 13,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：重复串双重防护；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "重复串双重防护"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 13,
              "locator": "§3.1 Figure 3"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-prior-knowledge-2",
          "kind": "section",
          "locator": "§3.1；p12",
          "page": 13,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：尖峰缓解并不解决全部稳定性；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "尖峰缓解并不解决全部稳定性"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 13,
              "locator": "§3.1；p12"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-prior-knowledge-3",
          "kind": "section",
          "locator": "§3 overview",
          "page": 12,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：优化及归一化干预；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "优化及归一化干预"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 12,
              "locator": "§3 overview"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-prior-knowledge-4",
          "kind": "section",
          "locator": "§4.1 Figure 11",
          "page": 18,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：短跑学习率排序会反转；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "短跑学习率排序会反转"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 18,
              "locator": "§4.1 Figure 11"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-measured-energy-unit",
          "kind": "table",
          "locator": "§6.5 · 表19",
          "page": 35,
          "status": "added",
          "reason": "补GC工程之后的实测核算与集群分母",
          "detailIds": [
            "remaining-global-olmo2-measured-energy"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 35,
              "locator": "§6.5 · 表19"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1 Performance to pretraining FLOPs (≈6 × training tokens × model size; Kaplan et al., 2020) for OLMo 2",
          "page": 3,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 3,
              "locator": "Figure 1 Performance to pretraining FLOPs (≈6 × training tokens × model size; Kaplan et al., 2020) for OLMo 2"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-1",
          "kind": "table",
          "locator": "Table 1 Summary of how OLMo family model architectures have evolved over time. Latest OLMo 2 changes were",
          "page": 5,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 5,
              "locator": "Table 1 Summary of how OLMo family model architectures have evolved over time. Latest OLMo 2 changes were"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-2",
          "kind": "table",
          "locator": "Table 2 Comparison of OLMo 1 and OLMo 2 tokenizers on a 1B model pretrained for 100B tokens from DCLM",
          "page": 6,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-tokenizer-table"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 6,
              "locator": "Table 2 Comparison of OLMo 1 and OLMo 2 tokenizers on a 1B model pretrained for 100B tokens from DCLM"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-4",
          "kind": "table",
          "locator": "Table4 CompositionofthepretrainingdataforOLMo2. The OLMo 2 1124 Mix is composed of StarCoder (Li et al.,",
          "page": 7,
          "status": "excluded",
          "reason": "源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 7,
              "locator": "Table4 CompositionofthepretrainingdataforOLMo2. The OLMo 2 1124 Mix is composed of StarCoder (Li et al.,"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-5",
          "kind": "table",
          "locator": "Table 5 Composition of the mid-training data (Dolmino). From this set, we create samples of 50B, 100B and 300B",
          "page": 8,
          "status": "excluded",
          "reason": "源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 8,
              "locator": "Table 5 Composition of the mid-training data (Dolmino). From this set, we create samples of 50B, 100B and 300B"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-6",
          "kind": "table",
          "locator": "Table 6 Evaluations comparing OLMo 2 to other base models on a subset of the OLMES suite (full suite details",
          "page": 9,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 9,
              "locator": "Table 6 Evaluations comparing OLMo 2 to other base models on a subset of the OLMES suite (full suite details"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-7",
          "kind": "table",
          "locator": "Table 7 The results for OLMo 2 Instruct at 1B, 7B, 13B, and 32B relative to peer open weight models. The following",
          "page": 11,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 11,
              "locator": "Table 7 The results for OLMo 2 Instruct at 1B, 7B, 13B, and 32B relative to peer open weight models. The following"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-2",
          "kind": "figure",
          "locator": "Figure2 Training loss and gradient norm curves (over training steps) for OLMo-0424 and OLMo 2. The OLMo-0424",
          "page": 12,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 12,
              "locator": "Figure2 Training loss and gradient norm curves (over training steps) for OLMo-0424 and OLMo 2. The OLMo-0424"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3 Comparison of the gradient norm for two runs, one without n-gram filter, and one with. Ignoring long",
          "page": 13,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "重复串双重防护"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 13,
              "locator": "Figure 3 Comparison of the gradient norm for two runs, one without n-gram filter, and one with. Ignoring long"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 In our test setting, the OLMo-0424 initialization scheme shows instabilities quickly, while OLMo 2 stays",
          "page": 14,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-init-spike"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 14,
              "locator": "Figure 4 In our test setting, the OLMo-0424 initialization scheme shows instabilities quickly, while OLMo 2 stays"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5 Across widths, growth exponents for the OLMo 2 initialization are closer to 0 compared to the OLMo-0424",
          "page": 15,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-init-spike"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 15,
              "locator": "Figure 5 Across widths, growth exponents for the OLMo 2 initialization are closer to 0 compared to the OLMo-0424"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6 Activation and gradient norms vs. √dmodel for the OLMo-0424 and OLMo 2 initializations. Crucially, the",
          "page": 15,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-init-spike"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 15,
              "locator": "Figure 6 Activation and gradient norms vs. √dmodel for the OLMo-0424 and OLMo 2 initializations. Crucially, the"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7 Applying layer norm after the attention and feedforward layers along with a QK-norm improves stability",
          "page": 16,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-norm-interaction"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 16,
              "locator": "Figure 7 Applying layer norm after the attention and feedforward layers along with a QK-norm improves stability"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8 shows a stark difference between the z-loss implementation of the popular Flash Attention library (Dao,",
          "page": 16,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-zloss-backward"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 16,
              "locator": "Figure 8 shows a stark difference between the z-loss implementation of the popular Flash Attention library (Dao,"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9 Setting AdamW’s ϵ to 10−8 lowers and stabilizes the norm of the gradient early in training. The training loss",
          "page": 17,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 17,
              "locator": "Figure 9 Setting AdamW’s ϵ to 10−8 lowers and stabilizes the norm of the gradient early in training. The training loss"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10 shows the change in training dynamics following a decision to exclude weight decay for embeddings.",
          "page": 17,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 17,
              "locator": "Figure 10 shows the change in training dynamics following a decision to exclude weight decay for embeddings."
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11 Higher learning rates perform better at first but are eventually overtaken by lower rates. However, linearly",
          "page": 18,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "短跑学习率排序会反转"
          ],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 18,
              "locator": "Figure 11 Higher learning rates perform better at first but are eventually overtaken by lower rates. However, linearly"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-8",
          "kind": "table",
          "locator": "Table 8 Results on 9 multiple-choice tasks from the validation subset of OLMES (cloze formulation format) for various",
          "page": 19,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 19,
              "locator": "Table 8 Results on 9 multiple-choice tasks from the validation subset of OLMES (cloze formulation format) for various"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-9",
          "kind": "table",
          "locator": "Table 9 Evaluations comparing OLMo 2 1B, 7B, 13B and 32B at the end of pretraining and mid-training stages",
          "page": 20,
          "status": "excluded",
          "reason": "源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 20,
              "locator": "Table 9 Evaluations comparing OLMo 2 1B, 7B, 13B and 32B at the end of pretraining and mid-training stages"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-10",
          "kind": "table",
          "locator": "Table 10 A summary of high-quality sources we evaluate for mid-training. We experiment with mixing these sources",
          "page": 21,
          "status": "excluded",
          "reason": "源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 21,
              "locator": "Table 10 A summary of high-quality sources we evaluate for mid-training. We experiment with mixing these sources"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-11",
          "kind": "table",
          "locator": "Table 11 Comparison of mid-training mixes introduced in Table 10. Each row corresponds to a 50 billion token",
          "page": 22,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-mid-mix"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 22,
              "locator": "Table 11 Comparison of mid-training mixes introduced in Table 10. Each row corresponds to a 50 billion token"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-12",
          "kind": "table",
          "locator": "Table 12 Results from microanneal experiments to OLMo 2 math capabilities. We evaluate math/not-math mixture",
          "page": 24,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-micro-rewrite"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 24,
              "locator": "Table 12 Results from microanneal experiments to OLMo 2 math capabilities. We evaluate math/not-math mixture"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-13",
          "kind": "table",
          "locator": "Table 13 Dolmino Mix 1124 compositions. The Source % column indicates the fraction of the source that was used",
          "page": 25,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-source-epochs"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 25,
              "locator": "Table 13 Dolmino Mix 1124 compositions. The Source % column indicates the fraction of the source that was used"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-14",
          "kind": "table",
          "locator": "Table 14 Comparison of six mid-training mixes between best single checkpoint and the average of three checkpoints",
          "page": 26,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-soup-negative"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 26,
              "locator": "Table 14 Comparison of six mid-training mixes between best single checkpoint and the average of three checkpoints"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-15",
          "kind": "table",
          "locator": "Table 15 The OLMo 2 Instruct Evaluation Regime (Adapted from Lambert et al. (2024)): settings for development",
          "page": 27,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 27,
              "locator": "Table 15 The OLMo 2 Instruct Evaluation Regime (Adapted from Lambert et al. (2024)): settings for development"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-17",
          "kind": "table",
          "locator": "Table 17  Hyperparameter configurations tried for",
          "page": 27,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 27,
              "locator": "Table 17  Hyperparameter configurations tried for"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-16",
          "kind": "table",
          "locator": "Table 16 Comparison of performance for OLMo 2 Instruct after different training stages. The final Instruct model is",
          "page": 28,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 28,
              "locator": "Table 16 Comparison of performance for OLMo 2 Instruct after different training stages. The final Instruct model is"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13 The scores from our evaluation suites for OLMo-2-1124-13B-Instruct trained with RLVR. We train OLMo-",
          "page": 29,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 29,
              "locator": "Figure 13 The scores from our evaluation suites for OLMo-2-1124-13B-Instruct trained with RLVR. We train OLMo-"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14 The scores from core metrics our evaluation suites for OLMo-2-0325-32B-Instruct trained with RLVR. We",
          "page": 30,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 30,
              "locator": "Figure 14 The scores from core metrics our evaluation suites for OLMo-2-0325-32B-Instruct trained with RLVR. We"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-18",
          "kind": "table",
          "locator": "Table 18 The hyperparameters of PPO used for optimizing against the verifiable reward function with RLVR.",
          "page": 30,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 30,
              "locator": "Table 18 The hyperparameters of PPO used for optimizing against the verifiable reward function with RLVR."
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15 The top row shows the training curves of OLMo-2-1124-7B-Instruct on verifiable rewards, KL divergence,",
          "page": 31,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 31,
              "locator": "Figure 15 The top row shows the training curves of OLMo-2-1124-7B-Instruct on verifiable rewards, KL divergence,"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16 The training throughput in tokens per sec-",
          "page": 35,
          "status": "excluded",
          "reason": "模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 35,
              "locator": "Figure 16 The training throughput in tokens per sec-"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-19",
          "kind": "table",
          "locator": "Table 19 CO2 emissions and water consumption during pretraining. We estimate the total carbon emissions and water",
          "page": 35,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo2-measured-energy"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 35,
              "locator": "Table 19 CO2 emissions and water consumption during pretraining. We estimate the total carbon emissions and water"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-20",
          "kind": "table",
          "locator": "Table 20 Details of OLMES benchmarks used in OLMo 2 evaluation, with standardized choices of dataset split,",
          "page": 48,
          "status": "excluded",
          "reason": "评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 48,
              "locator": "Table 20 Details of OLMES benchmarks used in OLMo 2 evaluation, with standardized choices of dataset split,"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-21",
          "kind": "table",
          "locator": "Table 21 Details of OLMES benchmarks used for to evaluate OLMo 2-Instruct. CoT are evaluations run with chain",
          "page": 50,
          "status": "excluded",
          "reason": "评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 50,
              "locator": "Table 21 Details of OLMES benchmarks used for to evaluate OLMo 2-Instruct. CoT are evaluations run with chain"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-22",
          "kind": "table",
          "locator": "Table 22 OLMo 2 1B vs. comparable models (size, architecture) with known pretraining FLOPs (relative to 10E23).",
          "page": 50,
          "status": "excluded",
          "reason": "评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 50,
              "locator": "Table 22 OLMo 2 1B vs. comparable models (size, architecture) with known pretraining FLOPs (relative to 10E23)."
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-23",
          "kind": "table",
          "locator": "Table 23 OLMo 2-Instruct 1B’s performance vs open-weights models of comparable size.",
          "page": 51,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 51,
              "locator": "Table 23 OLMo 2-Instruct 1B’s performance vs open-weights models of comparable size."
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17 The file diff between the OLMo 2-Instruct and OLMo 2-Instruct Preview’s tokenizer.json: the",
          "page": 52,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 52,
              "locator": "Figure 17 The file diff between the OLMo 2-Instruct and OLMo 2-Instruct Preview’s tokenizer.json: the"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-18",
          "kind": "figure",
          "locator": "Figure 18 The top row shows the training curves of OLMo-2-1124-13B-RLVR1 showing verifiable rewards, KL",
          "page": 53,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 53,
              "locator": "Figure 18 The top row shows the training curves of OLMo-2-1124-13B-RLVR1 showing verifiable rewards, KL"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-19",
          "kind": "figure",
          "locator": "Figure 19 The top row shows the training curves of OLMo-2-1124-13B-RLVR2 showing verifiable rewards, KL",
          "page": 53,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 53,
              "locator": "Figure 19 The top row shows the training curves of OLMo-2-1124-13B-RLVR2 showing verifiable rewards, KL"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-20",
          "kind": "figure",
          "locator": "Figure 20 The top row shows the training curves of OLMo-2-1124-13B-Instruct showing verifiable rewards, KL",
          "page": 54,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 54,
              "locator": "Figure 20 The top row shows the training curves of OLMo-2-1124-13B-Instruct showing verifiable rewards, KL"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-21",
          "kind": "figure",
          "locator": "Figure 21 The OLMo-2-1124-13B-Instruct-Preview results. The top row shows the training curves of OLMo-2-1124-7B-",
          "page": 54,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 54,
              "locator": "Figure 21 The OLMo-2-1124-13B-Instruct-Preview results. The top row shows the training curves of OLMo-2-1124-7B-"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-22",
          "kind": "figure",
          "locator": "Figure 22 The top row shows the training curves of OLMo-2-1124-13B-Instruct-Preview on verifiable rewards, KL",
          "page": 55,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 55,
              "locator": "Figure 22 The top row shows the training curves of OLMo-2-1124-13B-Instruct-Preview on verifiable rewards, KL"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-24",
          "kind": "table",
          "locator": "Table 24 Evaluation results for OLMo Instruct models on the unseen suite from Lambert et al. (2024). Note that",
          "page": 55,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 55,
              "locator": "Table 24 Evaluation results for OLMo Instruct models on the unseen suite from Lambert et al. (2024). Note that"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-25",
          "kind": "table",
          "locator": "Table 25 External models used to sample off-policy data in the synthetic preference pipeline. These are in addition to",
          "page": 56,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 56,
              "locator": "Table 25 External models used to sample off-policy data in the synthetic preference pipeline. These are in addition to"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-26",
          "kind": "table",
          "locator": "Table 26 This table shows the hyperparameters used to train the reward model for RLVR value network initialization.",
          "page": 56,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 56,
              "locator": "Table 26 This table shows the hyperparameters used to train the reward model for RLVR value network initialization."
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-table-27",
          "kind": "table",
          "locator": "Table 27 Prompt sources for preference finetuning datasets.",
          "page": 57,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 57,
              "locator": "Table 27 Prompt sources for preference finetuning datasets."
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23 The top row shows the training curves of OLMo-2-1124-13B-Instruct on verifiable rewards, KL divergence,",
          "page": 57,
          "status": "excluded",
          "reason": "OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 57,
              "locator": "Figure 23 The top row shows the training curves of OLMo-2-1124-13B-Instruct on verifiable rewards, KL divergence,"
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-24",
          "kind": "figure",
          "locator": "Figure 24 Prompt used to generate hard math word problems. {persona} are borrowed from Chan et al. (2024).",
          "page": 58,
          "status": "excluded",
          "reason": "评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 58,
              "locator": "Figure 24 Prompt used to generate hard math word problems. {persona} are borrowed from Chan et al. (2024)."
            }
          ]
        },
        {
          "id": "remaining-global-olmo2-caption-figure-25",
          "kind": "figure",
          "locator": "Figure 25 Prompt used to generate solutions for hard math word problems.",
          "page": 58,
          "status": "excluded",
          "reason": "评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo2",
              "page": 58,
              "locator": "Figure 25 Prompt used to generate solutions for hard math word problems."
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表14 mix E的GSM*60.5→43.0与正文“所有均不差”存在冲突，本增量保留表中反例。1B长期token效率原因仅为作者推测。"
      ],
      "coverageNote": "核对§2–4、§6及附录A/B/E；表2–5、8–14、22，图2–11/16/24–25。后训练SFT/DPO/RLVR和逐模型榜单分组登记。"
    },
    {
      "sourceId": "olmo3",
      "chapterIds": [
        "data",
        "architecture",
        "optimization",
        "evaluation",
        "systems"
      ],
      "details": [
        {
          "id": "remaining-global-olmo3-special-token-failure",
          "topic": "新聊天special token会破坏基座答案解析",
          "content": "Tulu3-SFT microanneal加入未在预训练见过的chat special token：GSM8K49.43→0，CruxEval32.89→18.91；改普通文本chat模板为46.02/29.65。作者主要归因为特殊token输出导致解析失败，最终用换行格式。",
          "whyItMatters": "观测零分不等于数学能力完全消失，需检查输出和解析器。",
          "scope": "midtraining数据序列化消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 28,
              "locator": "§3.5.4 · Leave special tokens for SFT"
            }
          ],
          "newContribution": "补token格式的具体失败条件与普通模板对照",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo3-mix-tradeoffs",
          "topic": "偏数学代码混合牺牲通识问答",
          "content": "100B探索退火，Gen-QA / math-code-thinking / 最终mix的Math27.5/60.8/57.3，Code11.9/35.6/31.2，GenQA72.5/65.9/73.1。",
          "whyItMatters": "某域最好不是均衡基座最好，平均分需要解释取舍。",
          "scope": "表7领域偏置mix，与表6历次版本进展分开",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 27,
              "locator": "§3.5.4 · 表7"
            }
          ],
          "newContribution": "补内部同预算领域权衡原始数值",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo3-source-tradeoffs",
          "topic": "重写单个来源也可能提高一域损害另一域",
          "content": "10B Reddit-to-Flashcards使MMLU55.6→58.8、GSM8K22.4→21.2、HumanEval16.0→14.5；5B reasoning数据使GSM8K18.4→26.8、HumanEval7.9→19.5而MMLU55.2→53.7。",
          "whyItMatters": "来源选择要以领域向量评估，不能只挑最有利单项。",
          "scope": "两个独立microanneal，不将两组不同起点横向合并",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 28,
              "locator": "§3.5.4 · 表8–9"
            }
          ],
          "newContribution": "补单来源正负例和不同预算边界",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo3-quality-vs-threshold",
          "topic": "只保留最高质量再重复未必最好",
          "content": "1B/100B模拟4.51T的重复约束；top5%重复11.1次的QA/Math/Code BPB为1.065/0.843/0.930，Olmo3质量重采样1.000/0.740/0.719，均越低越好；表40截断幂指数联合约束优于算术/几何均值。",
          "whyItMatters": "质量阈值越严不代表独立信息越多。",
          "scope": "数据受限的小模型代理，不是主32B等预算消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 91,
              "locator": "附录 A.2.4 · 表39–40"
            }
          ],
          "newContribution": "补既有质量重复机制的原表失败基线",
          "priorCoverage": [
            "质量感知重复"
          ]
        },
        {
          "id": "remaining-global-olmo3-long-full-only",
          "topic": "长窗位置缩放只应用全注意力层",
          "content": "图13比较500K/8M theta与YaRN等配置，最终YaRN只用于全注意力层；改进长文数据、合成CWE/REX、文档packing和增加扩窗token均改善长段RULER。LongPpl筛法未超过gzip，未用于最终训练。",
          "whyItMatters": "局部层无需机械复制全局位置缩放；新数据评分也需打赢简单基线。",
          "scope": "图13方向性消融，未从线图估读精确分数",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 32,
              "locator": "§3.6 · 图13"
            }
          ],
          "newContribution": "补长窗组合、位置层选择和未采用方案",
          "priorCoverage": [
            "长文可压缩性过滤",
            "长依赖还看分布"
          ]
        },
        {
          "id": "remaining-global-olmo3-training-stage-budget",
          "topic": "7B/32B中训次数和扩窗预算不同",
          "content": "7B主训5.93T、中训100B、65,536扩窗50B；32B主训5.5T、中训100B跑两遍不同顺序后平均、扩窗100B。扩窗预热200步，批token分别4,194,304/8,388,608。",
          "whyItMatters": "模型发布总预算需计入多分支中训，而不能只加一次名义阶段token。",
          "scope": "最终Olmo3 Base7B/32B配方",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 86,
              "locator": "附录 A.1 · 表35"
            }
          ],
          "newContribution": "补阶段曝光、分支平均和实际全局批",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo3-web-cost",
          "topic": "清洗成本与删除比例应分别统计",
          "content": "252.6B原始文档到38.7B存活；处理约1030 i4i.32xlarge小时、约$11,300。长度过滤删除40.42%原池仅8.03%时间，内部重复删除12.53%耗31.41%，质量分类器不删文但耗24.58%。",
          "whyItMatters": "分类器可只打分供重采样，删除率不能衡量其必要性或成本。",
          "scope": "论文CommonCrawl启发式与打分流程",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 87,
              "locator": "附录 A.2.1 · 表36"
            }
          ],
          "newContribution": "补清洗阶段成本分解和零删除不等于零用途",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo3-decon-components",
          "topic": "去污染先区分题目、答案和公共长段",
          "content": "IDF加权n-gram重合，Q/A/P齐全时权重0.7/0.2/0.1，无passage时0.75/0.25；短匹配和短组件再做长度/置信修正；热n-gram命中不立即扩展污染簇。",
          "whyItMatters": "公共常见短语或原始阅读材料重合不应等价于题答案泄漏。",
          "scope": "Olmo3基座去污染实现",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 104,
              "locator": "附录 A.5.5 · scoring system"
            }
          ],
          "newContribution": "补组件分数、长度修正和索引性能约束",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo3-rewrite-code-control",
          "topic": "代码合成收益也伴随通识损失",
          "content": "同web50/50混合，CraneCode18.87B token时CruxEval35.92、HumanEval35.06、MMLU54.30；SGCR同曝光41.75/33.78/54.18，原起点35.46/21.51/56.60。",
          "whyItMatters": "一种代码任务更好可能另一种更差，不能用代码均分替代分项。",
          "scope": "代码microanneal，不等同正式最终模型",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 94,
              "locator": "附录 A.3.2 · 表42"
            }
          ],
          "newContribution": "补代码数据处理和通识回退原表",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-olmo3-math-per-token",
          "topic": "每token收益的负值不该被高数学分掩盖",
          "content": "所有microanneal混50%web；表中分差先减起点再除已见token。tinyMATH-PoT看到0.24B，归一化ΔMATH20.70、ΔGSM8K25.33，但ΔMMLU−2.90；CraneMath4.34B对应4.26/6.32/+0.01。",
          "whyItMatters": "不同分母的归一化增益不能直接读成同预算准确率。",
          "scope": "表41每B token归一化分差，非最终绝对分",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 92,
              "locator": "附录 A.3.1 · 表41"
            }
          ],
          "newContribution": "补数学来源效率指标及单位边界",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "先检查序列化再解释零分",
          "whenToUse": "把指令语料加入基座中训",
          "howToApply": "先比较新special token、普通文本模板和换行三种格式。",
          "howToCheck": "保存原始输出与解析成功率，并同时看不依赖解析的loss。",
          "limit": "零分可能来自输出格式，不能直接声称能力清零。",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 28,
              "locator": "§3.5.4"
            }
          ]
        },
        {
          "idea": "高质量重复需独立对照",
          "whenToUse": "独立数据不足时重采样",
          "howToApply": "保持相同预算比较严格top-k重复和分质量桶的采样。",
          "howToCheck": "同时查领域BPB、实际重复倍数与下游能力。",
          "limit": "1B模拟重复约束的结论不能无验证外推到32B。",
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 91,
              "locator": "表39–40"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-olmo3-special-token-failure-unit",
          "kind": "section",
          "locator": "§3.5.4 · Leave special tokens for SFT",
          "page": 28,
          "status": "added",
          "reason": "补token格式的具体失败条件与普通模板对照",
          "detailIds": [
            "remaining-global-olmo3-special-token-failure"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 28,
              "locator": "§3.5.4 · Leave special tokens for SFT"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-mix-tradeoffs-unit",
          "kind": "table",
          "locator": "§3.5.4 · 表7",
          "page": 27,
          "status": "added",
          "reason": "补内部同预算领域权衡原始数值",
          "detailIds": [
            "remaining-global-olmo3-mix-tradeoffs"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 27,
              "locator": "§3.5.4 · 表7"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-source-tradeoffs-unit",
          "kind": "table",
          "locator": "§3.5.4 · 表8–9",
          "page": 28,
          "status": "added",
          "reason": "补单来源正负例和不同预算边界",
          "detailIds": [
            "remaining-global-olmo3-source-tradeoffs"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 28,
              "locator": "§3.5.4 · 表8–9"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-quality-vs-threshold-unit",
          "kind": "table",
          "locator": "附录 A.2.4 · 表39–40",
          "page": 91,
          "status": "added",
          "reason": "补既有质量重复机制的原表失败基线",
          "detailIds": [
            "remaining-global-olmo3-quality-vs-threshold"
          ],
          "priorCoverage": [
            "质量感知重复"
          ],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 91,
              "locator": "附录 A.2.4 · 表39–40"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-long-full-only-unit",
          "kind": "figure",
          "locator": "§3.6 · 图13",
          "page": 32,
          "status": "added",
          "reason": "补长窗组合、位置层选择和未采用方案",
          "detailIds": [
            "remaining-global-olmo3-long-full-only"
          ],
          "priorCoverage": [
            "长文可压缩性过滤",
            "长依赖还看分布"
          ],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 32,
              "locator": "§3.6 · 图13"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-training-stage-budget-unit",
          "kind": "table",
          "locator": "附录 A.1 · 表35",
          "page": 86,
          "status": "added",
          "reason": "补阶段曝光、分支平均和实际全局批",
          "detailIds": [
            "remaining-global-olmo3-training-stage-budget"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 86,
              "locator": "附录 A.1 · 表35"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-web-cost-unit",
          "kind": "table",
          "locator": "附录 A.2.1 · 表36",
          "page": 87,
          "status": "added",
          "reason": "补清洗阶段成本分解和零删除不等于零用途",
          "detailIds": [
            "remaining-global-olmo3-web-cost"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 87,
              "locator": "附录 A.2.1 · 表36"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-decon-components-unit",
          "kind": "appendix-section",
          "locator": "附录 A.5.5 · scoring system",
          "page": 104,
          "status": "added",
          "reason": "补组件分数、长度修正和索引性能约束",
          "detailIds": [
            "remaining-global-olmo3-decon-components"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 104,
              "locator": "附录 A.5.5 · scoring system"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-rewrite-code-control-unit",
          "kind": "table",
          "locator": "附录 A.3.2 · 表42",
          "page": 94,
          "status": "added",
          "reason": "补代码数据处理和通识回退原表",
          "detailIds": [
            "remaining-global-olmo3-rewrite-code-control"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 94,
              "locator": "附录 A.3.2 · 表42"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-math-per-token-unit",
          "kind": "table",
          "locator": "附录 A.3.1 · 表41",
          "page": 92,
          "status": "added",
          "reason": "补数学来源效率指标及单位边界",
          "detailIds": [
            "remaining-global-olmo3-math-per-token"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 92,
              "locator": "附录 A.3.1 · 表41"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-prior-knowledge-1",
          "kind": "section",
          "locator": "§3.4",
          "page": 14,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：小数据预留到后阶段；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "小数据预留到后阶段"
          ],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 14,
              "locator": "§3.4"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-prior-knowledge-2",
          "kind": "section",
          "locator": "Figure 10",
          "page": 20,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：质量感知重复；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "质量感知重复"
          ],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 20,
              "locator": "Figure 10"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-prior-knowledge-3",
          "kind": "section",
          "locator": "§3.6",
          "page": 31,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：长文可压缩性过滤；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "长文可压缩性过滤"
          ],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 31,
              "locator": "§3.6"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-prior-knowledge-4",
          "kind": "section",
          "locator": "§3.6",
          "page": 31,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：长依赖还看分布；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "长依赖还看分布"
          ],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 31,
              "locator": "§3.6"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1 The model flow encompasses training data, code and intermediate checkpoints for all stages of",
          "page": 3,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 3,
              "locator": "Figure 1 The model flow encompasses training data, code and intermediate checkpoints for all stages of"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2 Depiction of model flow for Olmo 3. Development is divided into major base model training (left) and",
          "page": 4,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 4,
              "locator": "Figure 2 Depiction of model flow for Olmo 3. Development is divided into major base model training (left) and"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-1",
          "kind": "table",
          "locator": "Table1 ResultsonourflagshipmodelOlmo3.1Think32B on our post-training evaluation suite. Olmo 3.1 Think 32B",
          "page": 7,
          "status": "excluded",
          "reason": "发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 7,
              "locator": "Table1 ResultsonourflagshipmodelOlmo3.1Think32B on our post-training evaluation suite. Olmo 3.1 Think 32B"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-2",
          "kind": "table",
          "locator": "Table 2 Results comparing Olmo 3 Base 32B to other base models using the OlmoBaseEval Main suite (details in",
          "page": 9,
          "status": "excluded",
          "reason": "发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 9,
              "locator": "Table 2 Results comparing Olmo 3 Base 32B to other base models using the OlmoBaseEval Main suite (details in"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-35",
          "kind": "table",
          "locator": "Table 35 for details). Infrastructure and distributed training configurations for each stage are summarized in",
          "page": 9,
          "status": "excluded",
          "reason": "发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 9,
              "locator": "Table 35 for details). Infrastructure and distributed training configurations for each stage are summarized in"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-3",
          "kind": "table",
          "locator": "Table 3 Results comparing Olmo 3 Base 7B to other base models using the OlmoBaseEval Main suite (details in",
          "page": 10,
          "status": "excluded",
          "reason": "发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 10,
              "locator": "Table 3 Results comparing Olmo 3 Base 7B to other base models using the OlmoBaseEval Main suite (details in"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3 Learning rate schedule and loss for Olmo 3 Base 7B. The first half of the learning rate schedule is a cosine",
          "page": 11,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 11,
              "locator": "Figure 3 Learning rate schedule and loss for Olmo 3 Base 7B. The first half of the learning rate schedule is a cosine"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 Learning rate schedule and loss for Olmo 3 Base 32B. The learning rate schedule is a cosine schedule over",
          "page": 11,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 11,
              "locator": "Figure 4 Learning rate schedule and loss for Olmo 3 Base 32B. The learning rate schedule is a cosine schedule over"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7 OlmoBaseEval signal-to-noise analysis on the code multi-task average using intermediate checkpoints",
          "page": 13,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 13,
              "locator": "Figure 7 OlmoBaseEval signal-to-noise analysis on the code multi-task average using intermediate checkpoints"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-4",
          "kind": "table",
          "locator": "Table 4 Composition of Dolma 3 Mix including our 9T pool of data, the 6T mix we used for final model training, and",
          "page": 14,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 14,
              "locator": "Table 4 Composition of Dolma 3 Mix including our 9T pool of data, the 6T mix we used for final model training, and"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8 summarizes the pipeline steps for creating Dolma 3 Mix pretraining data. We describe them in",
          "page": 14,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 14,
              "locator": "Figure 8 summarizes the pipeline steps for creating Dolma 3 Mix pretraining data. We describe them in"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9 presents mixing outcomes and their performance results relative to the natural data distribution. For",
          "page": 19,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 19,
              "locator": "Figure 9 presents mixing outcomes and their performance results relative to the natural data distribution. For"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10 Example of quality-aware upsampling curve compared to a flat upsampling curve. The x-axis denotes",
          "page": 20,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "质量感知重复"
          ],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 20,
              "locator": "Figure 10 Example of quality-aware upsampling curve compared to a flat upsampling curve. The x-axis denotes"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-5",
          "kind": "table",
          "locator": "Table 5 Composition of the midtraining data (Dolma 3 Dolmino Mix). Here we show the full composition of the",
          "page": 21,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 21,
              "locator": "Table 5 Composition of the midtraining data (Dolma 3 Dolmino Mix). Here we show the full composition of the"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11 Flowfor midtraining data curation. We employ a distributed system of lightweight feedback loops to explore",
          "page": 21,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 21,
              "locator": "Figure 11 Flowfor midtraining data curation. We employ a distributed system of lightweight feedback loops to explore"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-10",
          "kind": "table",
          "locator": "Table 10 Effect of thinking traces and instruction data on OlmoBaseEval.“Full mix” is “Round 3” from Table 6.",
          "page": 29,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 29,
              "locator": "Table 10 Effect of thinking traces and instruction data on OlmoBaseEval.“Full mix” is “Round 3” from Table 6."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-6",
          "kind": "table",
          "locator": "Table 6 Performance across candidate 100B-token midtraining mixes on the OlmoBaseEval Main suite, and in",
          "page": 27,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 27,
              "locator": "Table 6 Performance across candidate 100B-token midtraining mixes on the OlmoBaseEval Main suite, and in"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-7",
          "kind": "table",
          "locator": "Table 7 Demonstration of tradeoffs in domain-skewed mixes using the OlmoBaseEval Main suite. Increasing",
          "page": 27,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-mix-tradeoffs"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 27,
              "locator": "Table 7 Demonstration of tradeoffs in domain-skewed mixes using the OlmoBaseEval Main suite. Increasing"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-8",
          "kind": "table",
          "locator": "Table 8 Microanneal-level domain tradeoffs: Reddit-to-Flashcards (10B microanneal, web-only baseline). We see",
          "page": 28,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-source-tradeoffs"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 28,
              "locator": "Table 8 Microanneal-level domain tradeoffs: Reddit-to-Flashcards (10B microanneal, web-only baseline). We see"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-9",
          "kind": "table",
          "locator": "Table 9 Microanneal-level domain tradeoffs: meta-reasoning and program-verifiable reasoning (5B microanneal,",
          "page": 28,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-source-tradeoffs"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 28,
              "locator": "Table 9 Microanneal-level domain tradeoffs: meta-reasoning and program-verifiable reasoning (5B microanneal,"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12 Occurrences of benchmark instances in 10 most contaminated midtraining sources. We decontaminate",
          "page": 29,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 29,
              "locator": "Figure 12 Occurrences of benchmark instances in 10 most contaminated midtraining sources. We decontaminate"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-11",
          "kind": "table",
          "locator": "Table 11 Composition of Dolma 3 Longmino Mix. The 100B mix for Olmo 3 32B maintains the same proportions as",
          "page": 30,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 30,
              "locator": "Table 11 Composition of Dolma 3 Longmino Mix. The 100B mix for Olmo 3 32B maintains the same proportions as"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-12",
          "kind": "table",
          "locator": "Table 12 Performance of Olmo 3 compared to other open base models of comparable size. During Olmo 3",
          "page": 33,
          "status": "excluded",
          "reason": "发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 33,
              "locator": "Table 12 Performance of Olmo 3 compared to other open base models of comparable size. During Olmo 3"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13 Five key components of the Olmo 3 long-context extension recipe measured on the RULER benchmark.",
          "page": 32,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-long-full-only"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 32,
              "locator": "Figure 13 Five key components of the Olmo 3 long-context extension recipe measured on the RULER benchmark."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14 Distribution of token counts over WebOrganizer (Wettig et al., 2025) topics in olmOCR science PDFs,",
          "page": 33,
          "status": "excluded",
          "reason": "发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 33,
              "locator": "Figure 14 Distribution of token counts over WebOrganizer (Wettig et al., 2025) topics in olmOCR science PDFs,"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-13",
          "kind": "table",
          "locator": "Table 13 Results comparing Olmo 3 to open base models across stages of pretraining, midtraining and long",
          "page": 36,
          "status": "excluded",
          "reason": "发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 36,
              "locator": "Table 13 Results comparing Olmo 3 to open base models across stages of pretraining, midtraining and long"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-14",
          "kind": "table",
          "locator": "Table 14 Results on our flagship model Olmo 3 Think 32B on our post-training evaluation suite. Olmo 3.1 Think",
          "page": 38,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 38,
              "locator": "Table 14 Results on our flagship model Olmo 3 Think 32B on our post-training evaluation suite. Olmo 3.1 Think"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-15",
          "kind": "table",
          "locator": "Table 15 Overview of results of Olmo 3 Think 7B on our post-training evaluation suite. All numbers are the mean",
          "page": 39,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 39,
              "locator": "Table 15 Overview of results of Olmo 3 Think 7B on our post-training evaluation suite. All numbers are the mean"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-17",
          "kind": "table",
          "locator": "Table 17 Olmo 3 Think SFT prompt sources. ⇑indicates prompt datasets where the datasets are upsampled by",
          "page": 40,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 40,
              "locator": "Table 17 Olmo 3 Think SFT prompt sources. ⇑indicates prompt datasets where the datasets are upsampled by"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15 Data pipeline for all Olmo 3 post-training stages. We share most steps across SFT, DPO and RL to",
          "page": 39,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 39,
              "locator": "Figure 15 Data pipeline for all Olmo 3 post-training stages. We share most steps across SFT, DPO and RL to"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-16",
          "kind": "table",
          "locator": "Table16 DetailsoftheOlmo3chatevaluationsuite. We mark tasks with * to indicate new additions compared to the",
          "page": 40,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 40,
              "locator": "Table16 DetailsoftheOlmo3chatevaluationsuite. We mark tasks with * to indicate new additions compared to the"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-18",
          "kind": "table",
          "locator": "Table 18 Results of our thinking SFT mixing ablations on top of an internal OLMo 2 long context checkpoint.",
          "page": 42,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 42,
              "locator": "Table 18 Results of our thinking SFT mixing ablations on top of an internal OLMo 2 long context checkpoint."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-19",
          "kind": "table",
          "locator": "Table 19 Olmo 3 Think DPO prompt sources. See Section §4.3.1 for data details.",
          "page": 43,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 43,
              "locator": "Table 19 Olmo 3 Think DPO prompt sources. See Section §4.3.1 for data details."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16 Verifiers and reward design for verifiable and non-verifiable tasks.",
          "page": 44,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 44,
              "locator": "Figure 16 Verifiers and reward design for verifiable and non-verifiable tasks."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-20",
          "kind": "table",
          "locator": "Table 20 Breakdown of datasets in Dolci-Think-RL used for RL training. See §4.4.2 for further details on how each",
          "page": 46,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 46,
              "locator": "Table 20 Breakdown of datasets in Dolci-Think-RL used for RL training. See §4.4.2 for further details on how each"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17  Overview of OlmoRL infrastructure. On the left:  distributed reinforcement learning architecture",
          "page": 49,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 49,
              "locator": "Figure 17  Overview of OlmoRL infrastructure. On the left:  distributed reinforcement learning architecture"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-21",
          "kind": "table",
          "locator": "Table 21 The delta between chosen and rejected responses is critical. Supervised finetuning directly on the",
          "page": 50,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 50,
              "locator": "Table 21 The delta between chosen and rejected responses is critical. Supervised finetuning directly on the"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-22",
          "kind": "table",
          "locator": "Table 22 Delta learning provides a stronger initialization for subsequent RLVR than SFT alone. We show the",
          "page": 50,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 50,
              "locator": "Table 22 Delta learning provides a stronger initialization for subsequent RLVR than SFT alone. We show the"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-23",
          "kind": "table",
          "locator": "Table 23 Effect of core infrastructure improvements to OlmoRL. We ablate the effect of each component by",
          "page": 51,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 51,
              "locator": "Table 23 Effect of core infrastructure improvements to OlmoRL. We ablate the effect of each component by"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-18",
          "kind": "figure",
          "locator": "Figure 18 Reward curves during training of Olmo 3 Think 7B. Average, math, code, and IF reward over RL training",
          "page": 51,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 51,
              "locator": "Figure 18 Reward curves during training of Olmo 3 Think 7B. Average, math, code, and IF reward over RL training"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-19",
          "kind": "figure",
          "locator": "Figure 19 Using DPO as a starting point for RLVR works best. AlpacaEval, Omega-500, and AIME 2025 performance",
          "page": 52,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 52,
              "locator": "Figure 19 Using DPO as a starting point for RLVR works best. AlpacaEval, Omega-500, and AIME 2025 performance"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-20",
          "kind": "figure",
          "locator": "Figure 20 Effect of mixing and DPO on downstream metrics. Training on mixed data prevents overfitting (left)",
          "page": 52,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 52,
              "locator": "Figure 20 Effect of mixing and DPO on downstream metrics. Training on mixed data prevents overfitting (left)"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-21",
          "kind": "figure",
          "locator": "Figure21 Per-domaintrainingyieldshighertrainrewards. We plot the train reward over RL training for per-domain",
          "page": 53,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 53,
              "locator": "Figure21 Per-domaintrainingyieldshighertrainrewards. We plot the train reward over RL training for per-domain"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-24",
          "kind": "table",
          "locator": "Table 24 Summary of precise instruction following results on IFEval and IFBench, for both the Olmo 3 Think",
          "page": 53,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 53,
              "locator": "Table 24 Summary of precise instruction following results on IFEval and IFBench, for both the Olmo 3 Think"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-26",
          "kind": "table",
          "locator": "Table 26 Overview of Olmo 3 Instruct 7B results on the Olmo 3 post-training evaluation suite. To reduce variance",
          "page": 55,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 55,
              "locator": "Table 26 Overview of Olmo 3 Instruct 7B results on the Olmo 3 post-training evaluation suite. To reduce variance"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-25",
          "kind": "table",
          "locator": "Table 25 Results of our model Olmo 3.1 32B Instruct on our post-training evaluation suite. Olmo 3.1 32B Instruct is",
          "page": 54,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 54,
              "locator": "Table 25 Results of our model Olmo 3.1 32B Instruct on our post-training evaluation suite. Olmo 3.1 32B Instruct is"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-27",
          "kind": "table",
          "locator": "Table 27 Details of function calling datasets. Multi-turn refers to multiple user turns per trajectory and multi-step",
          "page": 56,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 56,
              "locator": "Table 27 Details of function calling datasets. Multi-turn refers to multiple user turns per trajectory and multi-step"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-28",
          "kind": "table",
          "locator": "Table 28 Results of our instruct SFT mixing ablations on top of OLMo 2.",
          "page": 57,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 57,
              "locator": "Table 28 Results of our instruct SFT mixing ablations on top of OLMo 2."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-29",
          "kind": "table",
          "locator": "Table 29 Results of training an intermediate Olmo 3 Instruct 7B checkpoint with and without thinking SFT first.",
          "page": 57,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 57,
              "locator": "Table 29 Results of training an intermediate Olmo 3 Instruct 7B checkpoint with and without thinking SFT first."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-30",
          "kind": "table",
          "locator": "Table 30 Olmo 3 Instruct prompt sources for both SFT and DPO.",
          "page": 58,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 58,
              "locator": "Table 30 Olmo 3 Instruct prompt sources for both SFT and DPO."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-22",
          "kind": "figure",
          "locator": "Figure 22 Length control promotes concise, usable responses. On the left is a response from a development model",
          "page": 60,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 60,
              "locator": "Figure 22 Length control promotes concise, usable responses. On the left is a response from a development model"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23 Effect of dataset size and filtering for preference data. Ideal preference dataset size depends on",
          "page": 62,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 62,
              "locator": "Figure 23 Effect of dataset size and filtering for preference data. Ideal preference dataset size depends on"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-31",
          "kind": "table",
          "locator": "Table 31 Comparison of agents’ performance with and without access to tools on LitQA2 and SimpleQA. ASC",
          "page": 62,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 62,
              "locator": "Table 31 Comparison of agents’ performance with and without access to tools on LitQA2 and SimpleQA. ASC"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-32",
          "kind": "table",
          "locator": "Table 32 Comparing sources of preference signals. Preference pairs created with the delta-learning heuristic",
          "page": 63,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 63,
              "locator": "Table 32 Comparing sources of preference signals. Preference pairs created with the delta-learning heuristic"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-24",
          "kind": "figure",
          "locator": "Figure 24 Different domain runs of RL-Zero on Olmo 3 Base: math, precise instruction-following, code, and a mix of",
          "page": 64,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 64,
              "locator": "Figure 24 Different domain runs of RL-Zero on Olmo 3 Base: math, precise instruction-following, code, and a mix of"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-25",
          "kind": "figure",
          "locator": "Figure 25 The response length and math reward over RL training for two early midtrained base models. This",
          "page": 65,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 65,
              "locator": "Figure 25 The response length and math reward over RL training for two early midtrained base models. This"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-26",
          "kind": "figure",
          "locator": "Figure 26 shows that active sampling does indeed maintain a consistently full batch of completions with",
          "page": 65,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 65,
              "locator": "Figure 26 shows that active sampling does indeed maintain a consistently full batch of completions with"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-27",
          "kind": "figure",
          "locator": "Figure 27 RL training on Olmo 3 Base on random, signal-free rewards produces no performance gains, suggesting",
          "page": 66,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 66,
              "locator": "Figure 27 RL training on Olmo 3 Base on random, signal-free rewards produces no performance gains, suggesting"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-34",
          "kind": "table",
          "locator": "Table 34 Training configuration and throughput for Olmo 3 Base models across different training stages. DP-shard",
          "page": 85,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 85,
              "locator": "Table 34 Training configuration and throughput for Olmo 3 Base models across different training stages. DP-shard"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-33",
          "kind": "table",
          "locator": "Table 33 Model architecture for Olmo 3 7B and Olmo 3 32B. The 7B model uses multi-head attention, while the 32B",
          "page": 85,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 85,
              "locator": "Table 33 Model architecture for Olmo 3 7B and Olmo 3 32B. The 7B model uses multi-head attention, while the 32B"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-28",
          "kind": "figure",
          "locator": "Figure 28 Cross-entropy loss and total gradient norm during pretraining for Olmo 3 Base 7B (top) and 32B",
          "page": 86,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 86,
              "locator": "Figure 28 Cross-entropy loss and total gradient norm during pretraining for Olmo 3 Base 7B (top) and 32B"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-36",
          "kind": "table",
          "locator": "Table 36 Web data processing step cost and removal breakdown during the heuristic processing steps. We started",
          "page": 87,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-web-cost"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 87,
              "locator": "Table 36 Web data processing step cost and removal breakdown during the heuristic processing steps. We started"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-37",
          "kind": "table",
          "locator": "Table 37 Performance of FastText classifier distilled from WebOrganizer topic labels on the held out sample of",
          "page": 89,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 89,
              "locator": "Table 37 Performance of FastText classifier distilled from WebOrganizer topic labels on the held out sample of"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-38",
          "kind": "table",
          "locator": "Table38 Token-constrainedmixingallowsoptimizing    Table 39  Quality-aware upsampling outperforms",
          "page": 91,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 91,
              "locator": "Table38 Token-constrainedmixingallowsoptimizing    Table 39  Quality-aware upsampling outperforms"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-40",
          "kind": "table",
          "locator": "Table 40 Different methods of combining quality-aware upsampling and token-constrained mixing to arrive at",
          "page": 91,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-quality-vs-threshold"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 91,
              "locator": "Table 40 Different methods of combining quality-aware upsampling and token-constrained mixing to arrive at"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-41",
          "kind": "table",
          "locator": "Table 41 Results from math microanneals, with normalized per-token differences in scores relative to pre-anneal",
          "page": 92,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-math-per-token"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 92,
              "locator": "Table 41 Results from math microanneals, with normalized per-token differences in scores relative to pre-anneal"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-42",
          "kind": "table",
          "locator": "Table 42 Microanneal results for CraneCode ablations. For each annealing run, we ran with a 50/50 mixture of",
          "page": 94,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-olmo3-rewrite-code-control"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 94,
              "locator": "Table 42 Microanneal results for CraneCode ablations. For each annealing run, we ran with a 50/50 mixture of"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-43",
          "kind": "table",
          "locator": "Table 43 Meta reasoning capabilities across mathematical tasks.",
          "page": 94,
          "status": "excluded",
          "reason": "数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 94,
              "locator": "Table 43 Meta reasoning capabilities across mathematical tasks."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-44",
          "kind": "table",
          "locator": "Table 44 Meta reasoning capabilities across coding tasks.",
          "page": 95,
          "status": "excluded",
          "reason": "基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 95,
              "locator": "Table 44 Meta reasoning capabilities across coding tasks."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-46",
          "kind": "table",
          "locator": "Table 46 Details of the Olmo 3 base evaluation suite. Tasks were formatted as multiple-choice (MC), rank choice",
          "page": 100,
          "status": "excluded",
          "reason": "基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 100,
              "locator": "Table 46 Details of the Olmo 3 base evaluation suite. Tasks were formatted as multiple-choice (MC), rank choice"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-45",
          "kind": "table",
          "locator": "Table 45 Details of the Olmo 3 base easy evaluation suite. Tasks were formatted as bits-per-byte (BPB) over",
          "page": 99,
          "status": "excluded",
          "reason": "基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 99,
              "locator": "Table 45 Details of the Olmo 3 base easy evaluation suite. Tasks were formatted as bits-per-byte (BPB) over"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-33",
          "kind": "figure",
          "locator": "Figure 33 Example of knowledge eval task.",
          "page": 101,
          "status": "excluded",
          "reason": "基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 101,
              "locator": "Figure 33 Example of knowledge eval task."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-34",
          "kind": "figure",
          "locator": "Figure 34 Example of reasoning eval eval task.",
          "page": 101,
          "status": "excluded",
          "reason": "基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 101,
              "locator": "Figure 34 Example of reasoning eval eval task."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-35",
          "kind": "figure",
          "locator": "Figure 35 Example of retrieval eval task.",
          "page": 102,
          "status": "excluded",
          "reason": "基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 102,
              "locator": "Figure 35 Example of retrieval eval task."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-36",
          "kind": "figure",
          "locator": "Figure 36 Example of trigram processing for decon pipeline.",
          "page": 103,
          "status": "excluded",
          "reason": "基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 103,
              "locator": "Figure 36 Example of trigram processing for decon pipeline."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-47",
          "kind": "table",
          "locator": "Table 47 Training hyperparameters for Olmo 3 Think SFT and Olmo 3 Instruct SFT. GPU hours assume NVIDIA",
          "page": 105,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 105,
              "locator": "Table 47 Training hyperparameters for Olmo 3 Think SFT and Olmo 3 Instruct SFT. GPU hours assume NVIDIA"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-48",
          "kind": "table",
          "locator": "Table 48 Training hyperparameters for Olmo 3 Think DPO and Olmo 3 Instruct DPO. GPU hours assume NVIDIA",
          "page": 106,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 106,
              "locator": "Table 48 Training hyperparameters for Olmo 3 Think DPO and Olmo 3 Instruct DPO. GPU hours assume NVIDIA"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-37",
          "kind": "figure",
          "locator": "Figure 37 RL-Zero Prompt for Math Task.",
          "page": 106,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 106,
              "locator": "Figure 37 RL-Zero Prompt for Math Task."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-38",
          "kind": "figure",
          "locator": "Figure 38 Olmo 3 RL-Zero 7B vs DAPO (Yu et al., 2025) which leverages Qwen 2.5 32B. We compare the two",
          "page": 107,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 107,
              "locator": "Figure 38 Olmo 3 RL-Zero 7B vs DAPO (Yu et al., 2025) which leverages Qwen 2.5 32B. We compare the two"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-39",
          "kind": "figure",
          "locator": "Figure 39 Olmo 3 RL-Zero vs Olmo 3.1 RL-Zero. We compare our new baseline to the previously released Olmo 3",
          "page": 107,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 107,
              "locator": "Figure 39 Olmo 3 RL-Zero vs Olmo 3.1 RL-Zero. We compare our new baseline to the previously released Olmo 3"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-40",
          "kind": "figure",
          "locator": "Figure 40 LLM judge prompt for non-verifiable tasks.",
          "page": 108,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 108,
              "locator": "Figure 40 LLM judge prompt for non-verifiable tasks."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-49",
          "kind": "table",
          "locator": "Table 49 RL training hyperparameters for Olmo 3 Think, Olmo 3 Instruct and Olmo 3 RL-Zero. GPU hours assume",
          "page": 109,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 109,
              "locator": "Table 49 RL training hyperparameters for Olmo 3 Think, Olmo 3 Instruct and Olmo 3 RL-Zero. GPU hours assume"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-41",
          "kind": "figure",
          "locator": "Figure 41 Reward, KL, response length, and per-verifier reward over the final RL run for Olmo 3 Think.",
          "page": 110,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 110,
              "locator": "Figure 41 Reward, KL, response length, and per-verifier reward over the final RL run for Olmo 3 Think."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-50",
          "kind": "table",
          "locator": "Table 50 Filtering statistics showing percentage of prompts removed at each major filtering stage for reasoning",
          "page": 110,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 110,
              "locator": "Table 50 Filtering statistics showing percentage of prompts removed at each major filtering stage for reasoning"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-42",
          "kind": "figure",
          "locator": "Figure 42 Illustrative prompt for generating multi-turn function-calling interactions with simulated environment",
          "page": 111,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 111,
              "locator": "Figure 42 Illustrative prompt for generating multi-turn function-calling interactions with simulated environment"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-figure-43",
          "kind": "figure",
          "locator": "Figure 43 Illustrative prompt for generating function-calling refusals, i.e., when the task is not feasible given the",
          "page": 112,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 112,
              "locator": "Figure 43 Illustrative prompt for generating function-calling refusals, i.e., when the task is not feasible given the"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-51",
          "kind": "table",
          "locator": "Table 51 Development results for DPO prompt domain mixing. Overall, we find that (1) all prompt domains are",
          "page": 113,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 113,
              "locator": "Table 51 Development results for DPO prompt domain mixing. Overall, we find that (1) all prompt domains are"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-52",
          "kind": "table",
          "locator": "Table 52 Olmo 3 Think 7B and comparisons on the safety benchmarks. All numbers are the mean of three runs.",
          "page": 115,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 115,
              "locator": "Table 52 Olmo 3 Think 7B and comparisons on the safety benchmarks. All numbers are the mean of three runs."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-53",
          "kind": "table",
          "locator": "Table 53 Olmo 3 Instruct 7B results and comparisons on the safety benchmarks. All numbers are the mean of",
          "page": 115,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 115,
              "locator": "Table 53 Olmo 3 Instruct 7B results and comparisons on the safety benchmarks. All numbers are the mean of"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-54",
          "kind": "table",
          "locator": "Table 54 Olmo 3 Think 32B and comparisons on the safety benchmarks. All numbers are the mean of three runs.",
          "page": 116,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 116,
              "locator": "Table 54 Olmo 3 Think 32B and comparisons on the safety benchmarks. All numbers are the mean of three runs."
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-caption-table-55",
          "kind": "table",
          "locator": "Table 55 Olmo 3.1 32B Instruct and comparisons on the safety benchmarks. All numbers are the mean of three",
          "page": 117,
          "status": "excluded",
          "reason": "Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 117,
              "locator": "Table 55 Olmo 3.1 32B Instruct and comparisons on the safety benchmarks. All numbers are the mean of three"
            }
          ]
        },
        {
          "id": "remaining-global-olmo3-boundary-posttraining",
          "kind": "appendix-section",
          "locator": "附录 B–F · Think/Instruct/RL-Zero超参、案例与安全表47–55",
          "page": 105,
          "status": "excluded",
          "reason": "后训练RL工程仍有细节可独立研究，本轮未称其已逐行提取；不让这些结果混入基座数据实验。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "olmo3",
              "page": 105,
              "locator": "附录 B–F · Think/Instruct/RL-Zero超参、案例与安全表47–55"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "图13仅取方向不从曲线估读精确点；表41按token归一化增益不等于等预算原始准确率；后训练专用RL工程仍有未转录配置。"
      ],
      "coverageNote": "核对§3全部基座阶段及附录A.1–A.5；表4–13、33–46，图8–14/28/36；后训练§4–6和附录B–F按具体主题登记，未逐题转录。"
    },
    {
      "sourceId": "seed15vl",
      "chapterIds": [
        "data",
        "scaling",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-seed15vl-stem-data",
          "topic": "STEM预训练含几何化和结构化图形数据",
          "content": "构建3.2M教育grounding、300类别；10M合成表、4.5M化学结构图、1.5M坐标图；K12问题处理超过100M，另有成人教育和英文配图题。",
          "whyItMatters": "视觉推理语料要补符号/空间结构，不能只堆自然图caption。",
          "scope": "语料构建规模，不等于独立唯一数据或阶段实际曝光",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 12,
              "locator": "§3.1.6 · STEM"
            }
          ],
          "newContribution": "补OCR和3D以外的STEM数据来源",
          "priorCoverage": [
            "audit-global-seed15-ocr-volume"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "按目标能力建立loss代理",
          "whenToUse": "多模态长训练预算预测",
          "howToApply": "分别拟合OCR和grounding子域，而非只拟合总loss。",
          "howToCheck": "用未参与拟合的后续checkpoint验证预测偏差。",
          "limit": "固定结构/阶段的局部关系不是参数规模缩放定律。",
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 14,
              "locator": "图3"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-seed15vl-stem-data-unit",
          "kind": "section",
          "locator": "§3.1.6 · STEM",
          "page": 12,
          "status": "added",
          "reason": "补OCR和3D以外的STEM数据来源",
          "detailIds": [
            "remaining-global-seed15vl-stem-data"
          ],
          "priorCoverage": [
            "audit-global-seed15-ocr-volume"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 12,
              "locator": "§3.1.6 · STEM"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-local-scaling-unit",
          "kind": "figure",
          "locator": "§3.3 · 图3",
          "page": 14,
          "status": "already-covered",
          "reason": "独立语义复核确认此结论已被旧工程论点完整覆盖；不将原机制重新计作新增。",
          "detailIds": [],
          "priorCoverage": [
            "seed-capability-curves"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 14,
              "locator": "§3.3 · 图3"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-knowledge-1",
          "kind": "section",
          "locator": "§2.1.1 Seed-ViT Architecture",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：打包隔离与降采样；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "打包隔离与降采样"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.1 Seed-ViT Architecture",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-knowledge-2",
          "kind": "section",
          "locator": "§2.2 Visual Knowledge；Table3",
          "page": 9,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：长尾对照固定token；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "长尾对照固定token"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.2 Visual Knowledge；Table3",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-knowledge-3",
          "kind": "section",
          "locator": "§2.1.3 Video Processing",
          "page": 8,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：长视频降级策略；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "长视频降级策略"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.3 Video Processing",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-1",
          "kind": "section",
          "locator": "§2.1.1–2.1.2 · 表 1–2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：视觉塔独立预训练的三路样本与 token 比例",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15vit-phase-ratios"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.1–2.1.2 · 表 1–2",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-2",
          "kind": "section",
          "locator": "§2.1.1–2.1.2 · 表 1–2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：视觉塔独立训练的三阶段超参",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15vit-phase-hparams"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.1–2.1.2 · 表 1–2",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-3",
          "kind": "section",
          "locator": "§2.1.2 · ViT Pre-training Stage",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：75% 遮挡与 EVA02 特征目标",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15vit-masked-target"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.2 · ViT Pre-training Stage",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-4",
          "kind": "section",
          "locator": "§2.1.2 · ViT Pre-training Stage",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：图文对比阶段的池化与双损失",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15vit-contrastive-pool"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.2 · ViT Pre-training Stage",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-5",
          "kind": "section",
          "locator": "§2.1.2 · ViT Pre-training Stage",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：MiCo 四路音视频对齐",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15vit-mico"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.2 · ViT Pre-training Stage",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-6",
          "kind": "section",
          "locator": "§2.1.1–2.1.2 · 表 1–2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：按 28 像素网格对齐并打包图像",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15vit-native-packing"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.1–2.1.2 · 表 1–2",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-7",
          "kind": "section",
          "locator": "§2.2 · Dynamic Frame-Resolution Sampling",
          "page": 8,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：按任务变换帧率并编码时间",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-video-fps"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.2 · Dynamic Frame-Resolution Sampling",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-8",
          "kind": "section",
          "locator": "§2.2 · Dynamic Frame-Resolution Sampling",
          "page": 8,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：单视频 81,920 token 的层级预算",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-video-token-budget"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.2 · Dynamic Frame-Resolution Sampling",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-9",
          "kind": "section",
          "locator": "§3.1.4 · 3D Spatial Understanding",
          "page": 11,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：三个 3D 空间任务的预训练数据规模",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-3d-exposures"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.1.4 · 3D Spatial Understanding",
              "page": 11
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-10",
          "kind": "section",
          "locator": "§3.1.2 · Optical Character Recognition",
          "page": 9,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：OCR 语料的标注与合成规模",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-ocr-volume"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.1.2 · Optical Character Recognition",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-11",
          "kind": "section",
          "locator": "§3.1.1 · 表 3，Balanced10k / Rare2k",
          "page": 9,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：固定 12B token 的常见与稀有视觉概念采样",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-rare-vis-ablation"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.1.1 · 表 3，Balanced10k / Rare2k",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-12",
          "kind": "section",
          "locator": "§3.2 · 表 4，Training Recipe",
          "page": 13,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：桥接阶段冻结方案的对照",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-stage0-freeze-ablation"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.2 · 表 4，Training Recipe",
              "page": 13
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-13",
          "kind": "section",
          "locator": "§3.2 · 表 4，Training Recipe",
          "page": 13,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：阶段最低学习率、余弦曲线与优化器继承",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-schedule-tail"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.2 · 表 4，Training Recipe",
              "page": 13
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-14",
          "kind": "section",
          "locator": "§3.2 · 表 4，Training Recipe",
          "page": 13,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：阶段 1 少量纯文本维持语言表现",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-text-retention"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.2 · 表 4，Training Recipe",
              "page": 13
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-15",
          "kind": "section",
          "locator": "§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2",
          "page": 21,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：按视算量重分配图片的局部贪心",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-vision-load-balance"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2",
              "page": 21
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-16",
          "kind": "section",
          "locator": "§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2",
          "page": 21,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：流水线组数据读取与图像过滤",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-pp-loader"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2",
              "page": 21
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorrecords-17",
          "kind": "section",
          "locator": "§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2",
          "page": 21,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：故障后从成功检查点恢复",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15-fault-resume"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2",
              "page": 21
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2.1.1 表 1 与 §2.1.2 表 2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：原生分辨率、二维位置与视觉 token 压缩",
          "detailIds": [],
          "priorCoverage": [
            "seed-native-resolution"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.1 表 1 与 §2.1.2 表 2",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-2",
          "kind": "section",
          "locator": "§2.1.1 表 1 与 §2.1.2 表 2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：独立视觉预训练依次学习结构、语义与视频",
          "detailIds": [],
          "priorCoverage": [
            "seed-vit-objectives"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.1.1 表 1 与 §2.1.2 表 2",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-3",
          "kind": "section",
          "locator": "§2.2 Video Encoding，动态帧率和分辨率",
          "page": 8,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：视频用同一预算换取空间或时间分辨率",
          "detailIds": [],
          "priorCoverage": [
            "seed-frame-budget"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§2.2 Video Encoding，动态帧率和分辨率",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-4",
          "kind": "section",
          "locator": "§3.1.1–3.1.2、Fig. 2 与表 3",
          "page": 9,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：按能力组织 OCR、图表、定位和交错训练数据",
          "detailIds": [],
          "priorCoverage": [
            "seed-ocr-grounding-data"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.1.1–3.1.2、Fig. 2 与表 3",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-5",
          "kind": "section",
          "locator": "§3.2 Training Recipe / 表 4",
          "page": 13,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：双端冻结桥接、全参阶段和无重启的长序列续训",
          "detailIds": [],
          "priorCoverage": [
            "seed-stage-transitions"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.2 Training Recipe / 表 4",
              "page": 13
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-6",
          "kind": "section",
          "locator": "§3.3 Scaling Laws / Fig. 3",
          "page": 14,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：用分能力损失规划多模态预算",
          "detailIds": [],
          "priorCoverage": [
            "seed-capability-curves"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.3 Scaling Laws / Fig. 3",
              "page": 14
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-7",
          "kind": "section",
          "locator": "§5.1.1–5.1.3，GPU 时见 §5.1 脚注 2",
          "page": 21,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：视觉 ZeRO 与语言四维并行分别编排",
          "detailIds": [],
          "priorCoverage": [
            "seed-vl-hybrid-mesh"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§5.1.1–5.1.3，GPU 时见 §5.1 脚注 2",
              "page": 21
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-8",
          "kind": "section",
          "locator": "§5.1.1–5.1.3，GPU 时见 §5.1 脚注 2",
          "page": 21,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：数据读取配合流水线，故障从已提交检查点恢复",
          "detailIds": [],
          "priorCoverage": [
            "seed-data-loading-restart"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§5.1.1–5.1.3，GPU 时见 §5.1 脚注 2",
              "page": 21
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-9",
          "kind": "section",
          "locator": "§4.1.2 Training Recipe，SFT 冻结 ViT",
          "page": 16,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Seed1.5-VL 的视觉 SFT、混合奖励和共用 critic",
          "detailIds": [],
          "priorCoverage": [
            "seed-vl-hybrid-posttraining"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§4.1.2 Training Recipe，SFT 冻结 ViT",
              "page": 16
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-10",
          "kind": "section",
          "locator": "§3.2 Training Recipe / 表 4",
          "page": 13,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Seed2.0 模型卡如何界定端点和工程证据",
          "detailIds": [],
          "priorCoverage": [
            "seed2-disclosure-scope"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "locator": "§3.2 Training Recipe / 表 4",
              "page": 13
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-11",
          "kind": "section",
          "locator": "§3.1.1 表 3 · Balanced10k / Rare2k",
          "page": 9,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Seed1.5-VL 长尾重采样提升稀有概念，也可能挤掉常见概念",
          "detailIds": [],
          "priorCoverage": [
            "integrated-bytedance-tail-exposure"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 9,
              "locator": "§3.1.1 表 3 · Balanced10k / Rare2k"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-prior-priorclaims-12",
          "kind": "section",
          "locator": "§2.1.2 表 2 · Seed-ViT pre-training settings",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Seed-ViT 的样本占比与 token 占比描述不同的训练工作量",
          "detailIds": [],
          "priorCoverage": [
            "integrated-bytedance-vit-ledger"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 6,
              "locator": "§2.1.2 表 2 · Seed-ViT pre-training settings"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1 The architecture of Seed1.5-VL. The proposed Seed1.5-VL comprises three main components: (1) SeedViT",
          "page": 5,
          "status": "excluded",
          "reason": "视觉塔训练配置/原生打包、长尾概念与旧抽取已经对应；新增STEM/局部缩放以外不重复原文案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 5,
              "locator": "Figure 1 The architecture of Seed1.5-VL. The proposed Seed1.5-VL comprises three main components: (1) SeedViT"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-table-2",
          "kind": "table",
          "locator": "Table 2 summarizes the training setup and hyperparameters used in each stage.",
          "page": 7,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-seed15vit-phase-ratios",
            "audit-global-seed15vit-phase-hparams",
            "audit-global-seed15vit-native-packing",
            "seed-native-resolution",
            "seed-vit-objectives",
            "integrated-bytedance-vit-ledger"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 7,
              "locator": "Table 2 summarizes the training setup and hyperparameters used in each stage."
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-table-3",
          "kind": "table",
          "locator": "Table 3 Performance comparison on Balanced10k and Rare2k under three training data distributions, Random-46M,",
          "page": 9,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "长尾对照固定token",
            "audit-global-seed15-rare-vis-ablation",
            "seed-ocr-grounding-data",
            "integrated-bytedance-tail-exposure"
          ],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 9,
              "locator": "Table 3 Performance comparison on Balanced10k and Rare2k under three training data distributions, Random-46M,"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2  (a) An image generated by SynthDog and the corresponding textual annotations are organized in the",
          "page": 10,
          "status": "excluded",
          "reason": "视觉塔训练配置/原生打包、长尾概念与旧抽取已经对应；新增STEM/局部缩放以外不重复原文案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 10,
              "locator": "Figure 2  (a) An image generated by SynthDog and the corresponding textual annotations are organized in the"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 The overview of post-training for Seed1.5-VL. The post-training for Seed1.5-VL includes an iterative update",
          "page": 15,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 15,
              "locator": "Figure 4 The overview of post-training for Seed1.5-VL. The post-training for Seed1.5-VL includes an iterative update"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5 An example of a synthesized image pair used for training the “Spot the Differences” game, with the differences",
          "page": 19,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 19,
              "locator": "Figure 5 An example of a synthesized image pair used for training the “Spot the Differences” game, with the differences"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-table-5",
          "kind": "table",
          "locator": "Table 5 Comparisons of pre-trained Seed-ViT (before integration with the LLM) and existing competitors with more",
          "page": 22,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 22,
              "locator": "Table 5 Comparisons of pre-trained Seed-ViT (before integration with the LLM) and existing competitors with more"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-table-6",
          "kind": "table",
          "locator": "Table 6 Performance of Seed1.5-VL on public visual-language benchmarks (appendix B.3) compared to previous",
          "page": 24,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 24,
              "locator": "Table 6 Performance of Seed1.5-VL on public visual-language benchmarks (appendix B.3) compared to previous"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-table-7",
          "kind": "table",
          "locator": "Table 7 Seed1.5-VL performance on public video benchmarks compared to previous models. For all benchmarks, higher",
          "page": 26,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 26,
              "locator": "Table 7 Seed1.5-VL performance on public video benchmarks compared to previous models. For all benchmarks, higher"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-table-9",
          "kind": "table",
          "locator": "Table 9 Seed1.5-VL performance on 14 Poki games with scores or levels completed. Models are evaluated over multiple",
          "page": 27,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 27,
              "locator": "Table 9 Seed1.5-VL performance on 14 Poki games with scores or levels completed. Models are evaluated over multiple"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6 For each game, we compute a scaling curve per model using normalized reference scores, and averaged them",
          "page": 28,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 28,
              "locator": "Figure 6 For each game, we compute a scaling curve per model using normalized reference scores, and averaged them"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-table-10",
          "kind": "table",
          "locator": "Table 10  Evaluation results comparing Seed1.5-VL and state-of-the-art models on the internal benchmark. The",
          "page": 29,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 29,
              "locator": "Table 10  Evaluation results comparing Seed1.5-VL and state-of-the-art models on the internal benchmark. The"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7 To solve this Rebus puzzle, our model has to correctly recognize characters in the image, count the number",
          "page": 30,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 30,
              "locator": "Figure 7 To solve this Rebus puzzle, our model has to correctly recognize characters in the image, count the number"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8 An example of Seed1.5-VL correcting code written on a whiteboard using its OCR and coding capabilities.",
          "page": 31,
          "status": "excluded",
          "reason": "RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 31,
              "locator": "Figure 8 An example of Seed1.5-VL correcting code written on a whiteboard using its OCR and coding capabilities."
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10 A case demonstrating the \"analyze visual details before recognizing a location\" strategy that emerged",
          "page": 49,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 49,
              "locator": "Figure 10 A case demonstrating the \"analyze visual details before recognizing a location\" strategy that emerged"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11 Three examples of Seed1.5-VL solving Rebus puzzles. Our model gave the correct reasoning and answers to",
          "page": 50,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 50,
              "locator": "Figure 11 Three examples of Seed1.5-VL solving Rebus puzzles. Our model gave the correct reasoning and answers to"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12 Three illustrative instances of Seed1.5-VL successfully identifying movie names from their corresponding",
          "page": 51,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 51,
              "locator": "Figure 12 Three illustrative instances of Seed1.5-VL successfully identifying movie names from their corresponding"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13 An example of Seed1.5-VL playing a word game. The model correctly recognize letters from the image, and",
          "page": 52,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 52,
              "locator": "Figure 13 An example of Seed1.5-VL playing a word game. The model correctly recognize letters from the image, and"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14 An example of solving a word game requiring multi-step reasoning. First, eliminate invalid letters. Second,",
          "page": 53,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 53,
              "locator": "Figure 14 An example of solving a word game requiring multi-step reasoning. First, eliminate invalid letters. Second,"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15 Two examples of Seed1.5-VL using its visual inductive reasoning ability to correctly predict the missing",
          "page": 54,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 54,
              "locator": "Figure 15 Two examples of Seed1.5-VL using its visual inductive reasoning ability to correctly predict the missing"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16 An example of model playing “Find-the-differences” game. The original prompt and model response are in",
          "page": 55,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 55,
              "locator": "Figure 16 An example of model playing “Find-the-differences” game. The original prompt and model response are in"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-18",
          "kind": "figure",
          "locator": "Figure 18 An example of Seed1.5-VL recognizing queried objects and counting their occurrences. Seed1.5-VL first",
          "page": 57,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 57,
              "locator": "Figure 18 An example of Seed1.5-VL recognizing queried objects and counting their occurrences. Seed1.5-VL first"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-19",
          "kind": "figure",
          "locator": "Figure 19 An example showing model’s ability to estimate objects’ depth ordering from a single image.",
          "page": 58,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 58,
              "locator": "Figure 19 An example showing model’s ability to estimate objects’ depth ordering from a single image."
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-20",
          "kind": "figure",
          "locator": "Figure 20 The first query shows the model’s ability to summarize/segment key events in a video (e.g., dense video",
          "page": 58,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 58,
              "locator": "Figure 20 The first query shows the model’s ability to summarize/segment key events in a video (e.g., dense video"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-21",
          "kind": "figure",
          "locator": "Figure 21 Demonstration of Seed1.5-VL’s ability of accurately extracting texts from an image, understanding the",
          "page": 59,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 59,
              "locator": "Figure 21 Demonstration of Seed1.5-VL’s ability of accurately extracting texts from an image, understanding the"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-22",
          "kind": "figure",
          "locator": "Figure 22 An example of extracting multilingual texts from a long receipt.",
          "page": 60,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 60,
              "locator": "Figure 22 An example of extracting multilingual texts from a long receipt."
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23 An example of model’s several capabilities, such as OCR, coding, instruction following, working together to",
          "page": 61,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 61,
              "locator": "Figure 23 An example of model’s several capabilities, such as OCR, coding, instruction following, working together to"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-24",
          "kind": "figure",
          "locator": "Figure 24 An example of image-conditioned creative text generation. The model processes an input image and",
          "page": 62,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 62,
              "locator": "Figure 24 An example of image-conditioned creative text generation. The model processes an input image and"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-25",
          "kind": "figure",
          "locator": "Figure 25 Two examples where Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini all failed to produce the correct",
          "page": 63,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 63,
              "locator": "Figure 25 Two examples where Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini all failed to produce the correct"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-26",
          "kind": "figure",
          "locator": "Figure 26 A case study illustrating the inability of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini to generate",
          "page": 64,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 64,
              "locator": "Figure 26 A case study illustrating the inability of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini to generate"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-27",
          "kind": "figure",
          "locator": "Figure 27 A case study revealing limitations of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini on a puzzle requiring",
          "page": 65,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 65,
              "locator": "Figure 27 A case study revealing limitations of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini on a puzzle requiring"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-28",
          "kind": "figure",
          "locator": "Figure 28 Example demonstrating the inability of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini to correctly",
          "page": 66,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 66,
              "locator": "Figure 28 Example demonstrating the inability of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini to correctly"
            }
          ]
        },
        {
          "id": "remaining-global-seed15vl-caption-figure-29",
          "kind": "figure",
          "locator": "Figure 29 A comprehensive comparison of the Seed1.5-VL model against existing models, ordered according to their",
          "page": 69,
          "status": "excluded",
          "reason": "视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15vl",
              "page": 69,
              "locator": "Figure 29 A comprehensive comparison of the Seed1.5-VL model against existing models, ordered according to their"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "STEM数量为数据构建量，未披露各子集实际曝光；局部loss-能力拟合没有给出跨结构普适保证。"
      ],
      "coverageNote": "复查§2–3视觉塔/VLM训练及工程，新增§3.1.6 STEM构建和§3.3缩放边界；表2–4与已有17条记录去重。其余视觉榜单和案例按组登记。"
    },
    {
      "sourceId": "seed15thinking",
      "chapterIds": [
        "optimization",
        "systems",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-seed15thinking-sft-initialization",
          "topic": "长CoT冷启动有明确数据和截断预算",
          "content": "SFT400K样本含300K可验证、100K不可验证；每例截断32,000 token，2epoch，余弦学习率2e−5→2e−6。冷启动经人工少量优质轨迹、合成和拒绝采样迭代。",
          "whyItMatters": "这部分曝光属于SFT，不能混进预训练token。",
          "scope": "Seed1.5-Thinking推理后训练",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 6,
              "locator": "§4.1 · Supervised Fine-Tuning"
            }
          ],
          "newContribution": "补阶段边界和可复现SFT超参",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-seed15thinking-training-balance",
          "topic": "长度平衡与offload为更大微批服务",
          "content": "attention用TP/CP、MoE用EP并合FSDP；KARP重排同一mini-batch使微批长度平衡；层重算、激活/优化器offload支持更大微批以覆盖FSDP通信；ByteCheckpoint跨布局恢复。",
          "whyItMatters": "offload的价值需用通信重叠和微批规模解释。",
          "scope": "Seed1.5-Thinking后训练系统",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 8,
              "locator": "§5.3 · Training System"
            }
          ],
          "newContribution": "补具体负载均衡对象及offload用途",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "异步rollout同时记录策略版本",
          "whenToUse": "长CoT生成拖尾",
          "howToApply": "把续写片段版本和α写入样本元数据。",
          "howToCheck": "按策略滞后分桶评估奖励与更新稳定性。",
          "limit": "报告未提供α扫描，不能据此定默认比率。",
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 8,
              "locator": "§5.2"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-seed15thinking-sft-initialization-unit",
          "kind": "section",
          "locator": "§4.1 · Supervised Fine-Tuning",
          "page": 6,
          "status": "added",
          "reason": "补阶段边界和可复现SFT超参",
          "detailIds": [
            "remaining-global-seed15thinking-sft-initialization"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 6,
              "locator": "§4.1 · Supervised Fine-Tuning"
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-streaming-version-unit",
          "kind": "section",
          "locator": "§5.2 · Streaming Rollout System",
          "page": 8,
          "status": "already-covered",
          "reason": "独立语义复核确认此结论已被旧工程论点完整覆盖；不将原机制重新计作新增。",
          "detailIds": [],
          "priorCoverage": [
            "seed-thinking-srs"
          ],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 8,
              "locator": "§5.2 · Streaming Rollout System"
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-training-balance-unit",
          "kind": "section",
          "locator": "§5.3 · Training System",
          "page": 8,
          "status": "added",
          "reason": "补具体负载均衡对象及offload用途",
          "detailIds": [
            "remaining-global-seed15thinking-training-balance"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 8,
              "locator": "§5.3 · Training System"
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-prior-knowledge-1",
          "kind": "section",
          "locator": "§2.1 Verifiable Tasks",
          "page": 4,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：任务生成器与验证器；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "任务生成器与验证器"
          ],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "locator": "§2.1 Verifiable Tasks",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-prior-knowledge-2",
          "kind": "section",
          "locator": "§3 Reward Modeling；§3.2（p.6）",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：奖励分工；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "奖励分工"
          ],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "locator": "§3 Reward Modeling；§3.2（p.6）",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-prior-knowledge-3",
          "kind": "section",
          "locator": "§4 Length-adaptive GAE",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：响应长度与优势估计；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "响应长度与优势估计"
          ],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "locator": "§4 Length-adaptive GAE",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-prior-priorclaims-1",
          "kind": "section",
          "locator": "摘要与 §1",
          "page": 1,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：长推理后训练的奖励、调度和分阶段精度",
          "detailIds": [],
          "priorCoverage": [
            "seed-thinking-srs"
          ],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "locator": "摘要与 §1",
              "page": 1
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-caption-table-1",
          "kind": "table",
          "locator": "Table 1 Accuracy of two verifier-types. Specifically, the accuracy on the training set is derived from the training",
          "page": 5,
          "status": "excluded",
          "reason": "推理后训练的能力/人评榜单或逐题输出示例；新增只登记训练初始化和系统工程，不能反推未披露主预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 5,
              "locator": "Table 1 Accuracy of two verifier-types. Specifically, the accuracy on the training set is derived from the training"
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-caption-table-2",
          "kind": "table",
          "locator": "Table 2 presents the evaluation results across diverse tasks spanning mathematics, coding, science, and general",
          "page": 9,
          "status": "excluded",
          "reason": "推理后训练的能力/人评榜单或逐题输出示例；新增只登记训练初始化和系统工程，不能反推未披露主预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 9,
              "locator": "Table 2 presents the evaluation results across diverse tasks spanning mathematics, coding, science, and general"
            }
          ]
        },
        {
          "id": "remaining-global-seed15thinking-caption-table-5",
          "kind": "table",
          "locator": "Table 5 presents case study for both the Seed-Verifier and the Seed-Thinking-Verifier. It is clearly evident that",
          "page": 15,
          "status": "excluded",
          "reason": "推理后训练的能力/人评榜单或逐题输出示例；新增只登记训练初始化和系统工程，不能反推未披露主预训练配方。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "seed15thinking",
              "page": 15,
              "locator": "Table 5 presents case study for both the Seed-Verifier and the Seed-Thinking-Verifier. It is clearly evident that"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "SRS未给α最优取值/消融吞吐，AutoTuner模型误差未公开；不可推出异步版本混用没有策略偏差。"
      ],
      "coverageNote": "核对19页结构及§2–6、表1–2，新增§4–5训练和streaming rollout细节。明确整篇为推理后训练报告，不当作基础预训练新配方。"
    },
    {
      "sourceId": "bagel",
      "chapterIds": [
        "data",
        "native",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-bagel-web-context",
          "topic": "网页先补预期图像caption再压缩长文本",
          "content": "先插入图像caption，令目标图由前文与caption共同条件化；图间超过300token文本用LLM摘要重写，最终20M交错网页文档。",
          "whyItMatters": "对齐不只是选图文对，前后顺序和文本密度也是训练目标的一部分。",
          "scope": "BAGEL交错网页语料构建",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 9,
              "locator": "§3.3.3 · 图4(b)"
            }
          ],
          "newContribution": "补旧抽样比例之外的具体序列改写规则",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-bagel-capability-times",
          "topic": "基础理解饱和远早于智能编辑",
          "content": "达各自峰值85%所需曝光约理解0.18T、生成0.68T、普通编辑2.64T、智能编辑3.61T；评估关闭thinking，图中分低分辨PT和高分辨CT。",
          "whyItMatters": "早期理解榜单无法替代后期复杂生成任务的停止准则。",
          "scope": "同模型训练历程观察，不是固定其它因素的token因果实验",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 13,
              "locator": "§6 · 图7"
            }
          ],
          "newContribution": "补不同任务训练里程碑及thinking/阶段边界",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-bagel-semantic-input-negative",
          "topic": "移除ViT影响复杂编辑更大",
          "content": "VAE-only与VAE+ViT对照：正文称删ViT对GEdit-Bench影响小，但Intelligent Edit下降16%；原文未在此明确16%是相对还是百分点。",
          "whyItMatters": "低级编辑保真和语义推理需要的输入信号不同。",
          "scope": "同图推理输入特征对照，保留百分比口径未明",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 13,
              "locator": "§6 · 图7(c–d)"
            }
          ],
          "newContribution": "补复杂任务必要输入与数字口径缺口",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "按最慢目标能力设训练验收",
          "whenToUse": "统一理解与生成训练",
          "howToApply": "分别跟踪基础理解、生成、编辑和智能编辑曲线。",
          "howToCheck": "在同样thinking开关/评估器下比较checkpoint。",
          "limit": "后期同时换分辨率和混合，不能只归因于token数。",
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 13,
              "locator": "图7"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-bagel-web-context-unit",
          "kind": "figure",
          "locator": "§3.3.3 · 图4(b)",
          "page": 9,
          "status": "added",
          "reason": "补旧抽样比例之外的具体序列改写规则",
          "detailIds": [
            "remaining-global-bagel-web-context"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 9,
              "locator": "§3.3.3 · 图4(b)"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-capability-times-unit",
          "kind": "figure",
          "locator": "§6 · 图7",
          "page": 13,
          "status": "added",
          "reason": "补不同任务训练里程碑及thinking/阶段边界",
          "detailIds": [
            "remaining-global-bagel-capability-times"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 13,
              "locator": "§6 · 图7"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-semantic-input-negative-unit",
          "kind": "figure",
          "locator": "§6 · 图7(c–d)",
          "page": 13,
          "status": "added",
          "reason": "补复杂任务必要输入与数字口径缺口",
          "detailIds": [
            "remaining-global-bagel-semantic-input-negative"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 13,
              "locator": "§6 · 图7(c–d)"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-knowledge-1",
          "kind": "section",
          "locator": "§2.3 Generalized Causal Attention",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：广义因果边界；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "广义因果边界"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§2.3 Generalized Causal Attention",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-knowledge-2",
          "kind": "section",
          "locator": "§3.3 Training Schedule；Table3",
          "page": 10,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：冻结边界与阶段；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "冻结边界与阶段"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§3.3 Training Schedule；Table3",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-knowledge-3",
          "kind": "section",
          "locator": "§4.2 Learning Rate；Fig.6",
          "page": 12,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：目标步长冲突；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "目标步长冲突"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4.2 Learning Rate；Fig.6",
              "page": 12
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-1",
          "kind": "section",
          "locator": "附录 · 图 15，Causal mask",
          "page": 31,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：流匹配路径及速度目标",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-flow-path"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "附录 · 图 15，Causal mask",
              "page": 31
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-2",
          "kind": "section",
          "locator": "§4 · 表 3，Training",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：流匹配 timestep shift 从 1 调到 4",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-flow-time-shift"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4 · 表 3，Training",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-3",
          "kind": "section",
          "locator": "§2.3 · Generalized Causal Attention",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：ViT/VAE 二维位置与时间步加法",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-modality-position"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§2.3 · Generalized Causal Attention",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-4",
          "kind": "section",
          "locator": "§2.3 · Generalized Causal Attention",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：两类交错任务的历史条件掩码",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-mask-subdomains"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§2.3 · Generalized Causal Attention",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-5",
          "kind": "section",
          "locator": "§2.3 · Generalized Causal Attention",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：广义因果掩码的 FlexAttention",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-flex-attention-speed"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§2.3 · Generalized Causal Attention",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-6",
          "kind": "section",
          "locator": "§4 · 表 3，Training",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：六路语料的分阶段抽样权重",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-sampling-ratios"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4 · 表 3，Training",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-7",
          "kind": "section",
          "locator": "§4 · 表 3，Training",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：继续训练提升视觉分辨率",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-resolution-stages"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4 · 表 3，Training",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-8",
          "kind": "section",
          "locator": "§4 · 表 3，Training",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：预热步数与 EMA 参数",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-warmup-ema"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4 · 表 3，Training",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-9",
          "kind": "section",
          "locator": "§2.4 · 图 3，Loss curves of various designs",
          "page": 6,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：固定 1.5B 骨干的 Dense、MoE、MoT 对照",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-mot-ablation"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§2.4 · 图 3，Loss curves of various designs",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-10",
          "kind": "section",
          "locator": "§4.1 · 图 5，Data Sampling Ratio",
          "page": 11,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：生成样本比例 50%→80% 的损失变化",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-generation-ratio-ablation"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4.1 · 图 5，Data Sampling Ratio",
              "page": 11
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorrecords-11",
          "kind": "section",
          "locator": "§4.2 · 图 6，Learning Rate",
          "page": 12,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：学习率对 CE 与 MSE 的相反作用",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-lr-ablation"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4.2 · 图 6，Learning Rate",
              "page": 12
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2.1–2.2 / Fig. 2",
          "page": 4,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：BAGEL 把离散文本与连续图像损失放进同一个序列",
          "detailIds": [],
          "priorCoverage": [
            "seed-bagel-routed-loss"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§2.1–2.2 / Fig. 2",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorclaims-2",
          "kind": "section",
          "locator": "§2.3 Generalized Causal Attention",
          "page": 5,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：广义因果掩码保护混合序列中的时序因果",
          "detailIds": [],
          "priorCoverage": [
            "seed-bagel-mask"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§2.3 Generalized Causal Attention",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorclaims-3",
          "kind": "section",
          "locator": "§4 Training / 表 3",
          "page": 10,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：BAGEL 按阶段重配图文交错比例、分辨率与位置预算",
          "detailIds": [],
          "priorCoverage": [
            "seed-bagel-mixture"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4 Training / 表 3",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorclaims-4",
          "kind": "section",
          "locator": "§4 Training / 表 3",
          "page": 10,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Seed2.0 模型卡如何界定端点和工程证据",
          "detailIds": [],
          "priorCoverage": [
            "seed2-disclosure-scope"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "locator": "§4 Training / 表 3",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-bagel-prior-priorclaims-5",
          "kind": "section",
          "locator": "表 3 · Timestep shift",
          "page": 10,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：BAGEL 的噪声时间与训练更新步是两种不同的时间",
          "detailIds": [],
          "priorCoverage": [
            "integrated-bytedance-flow-clock"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 10,
              "locator": "表 3 · Timestep shift"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2 We use two Transformer experts to process understanding and generation information, and all tokens do",
          "page": 4,
          "status": "excluded",
          "reason": "数据源规模、网页过滤与生成损失消融；已有抽取对混合/分辨率/学习率已详录，新增只补网页序列与能力收敛边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 4,
              "locator": "Figure 2 We use two Transformer experts to process understanding and generation information, and all tokens do"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3 Loss curves of various designs. CE loss and MSE loss are computed on multimodal understanding and",
          "page": 6,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-mot-ablation"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 6,
              "locator": "Figure 3 Loss curves of various designs. CE loss and MSE loss are computed on multimodal understanding and"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-1",
          "kind": "table",
          "locator": "Table 1 Data statistics for BAGEL. Since data are randomly sampled during pre-training, the dataset size does not",
          "page": 7,
          "status": "excluded",
          "reason": "数据源规模、网页过滤与生成损失消融；已有抽取对混合/分辨率/学习率已详录，新增只补网页序列与能力收敛边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 7,
              "locator": "Table 1 Data statistics for BAGEL. Since data are randomly sampled during pre-training, the dataset size does not"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-2",
          "kind": "table",
          "locator": "Table 2 Quality filtering rules are applied to web documents, with each filter type accompanied by its",
          "page": 8,
          "status": "excluded",
          "reason": "数据源规模、网页过滤与生成损失消融；已有抽取对混合/分辨率/学习率已详录，新增只补网页序列与能力收敛边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 8,
              "locator": "Table 2 Quality filtering rules are applied to web documents, with each filter type accompanied by its"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 Interleaved data construction pipelines. (a) We construct interleaved video data by preprocessing and",
          "page": 9,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-bagel-web-context"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 9,
              "locator": "Figure 4 Interleaved data construction pipelines. (a) We construct interleaved video data by preprocessing and"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5 Loss curves of different data ratios. Ablation experiments are carried out on a 1.5B LLM. \"1g1u\" means",
          "page": 11,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-generation-ratio-ablation"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 11,
              "locator": "Figure 5 Loss curves of different data ratios. Ablation experiments are carried out on a 1.5B LLM. \"1g1u\" means"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6 Loss curves of different learning rates. Ablation experiments are carried out on a 1.5B LLM. The",
          "page": 11,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-lr-ablation"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 11,
              "locator": "Figure 6 Loss curves of different learning rates. Ablation experiments are carried out on a 1.5B LLM. The"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7 Emerging curves.  Pre-training performance curves of BAGEL on different tasks. The lighter region",
          "page": 13,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-bagel-capability-times",
            "remaining-global-bagel-semantic-input-negative"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 13,
              "locator": "Figure 7 Emerging curves.  Pre-training performance curves of BAGEL on different tasks. The lighter region"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-4",
          "kind": "table",
          "locator": "Table 4 Comparison with state-of-the-arts on viusal understanding benchmarks. MME-S refers to the",
          "page": 16,
          "status": "excluded",
          "reason": "统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 16,
              "locator": "Table 4 Comparison with state-of-the-arts on viusal understanding benchmarks. MME-S refers to the"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-5",
          "kind": "table",
          "locator": "Table 5 Evaluation of text-to-image generation ability on GenEval benchmark. ‘Gen. Only’ stands for an image",
          "page": 17,
          "status": "excluded",
          "reason": "统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 17,
              "locator": "Table 5 Evaluation of text-to-image generation ability on GenEval benchmark. ‘Gen. Only’ stands for an image"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-6",
          "kind": "table",
          "locator": "Table 6 Comparison of world knowledge reasoning on WISE. WISE examines the complex semantic understanding",
          "page": 17,
          "status": "excluded",
          "reason": "统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 17,
              "locator": "Table 6 Comparison of world knowledge reasoning on WISE. WISE examines the complex semantic understanding"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-7",
          "kind": "table",
          "locator": "Table 7 Comparison on GEdit-Bench. All metrics are reported as higher-is-better (↑). G_SC, G_PQ, and G_O",
          "page": 19,
          "status": "excluded",
          "reason": "统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 19,
              "locator": "Table 7 Comparison on GEdit-Bench. All metrics are reported as higher-is-better (↑). G_SC, G_PQ, and G_O"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-8",
          "kind": "table",
          "locator": "Table 8 Comparison on IntelligentBench. IntelligentBench examines complex reasoning ability in an image-editing",
          "page": 19,
          "status": "excluded",
          "reason": "统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 19,
              "locator": "Table 8 Comparison on IntelligentBench. IntelligentBench examines complex reasoning ability in an image-editing"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13 Illustration of thinking-aided generation in two tasks. (a) Text-to-image generation. (b) Intelligent editing.",
          "page": 22,
          "status": "excluded",
          "reason": "统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 22,
              "locator": "Figure 13 Illustration of thinking-aided generation in two tasks. (a) Text-to-image generation. (b) Intelligent editing."
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15 Causal mask in BAGEL during training. VAE and ViT denote VAE features and ViT features, respectively.",
          "page": 31,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-bagel-flow-path"
          ],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 31,
              "locator": "Figure 15 Causal mask in BAGEL during training. VAE and ViT denote VAE features and ViT features, respectively."
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16 Effect of model scaling: larger models demonstrate better prompt adherence and produce higher-quality",
          "page": 32,
          "status": "excluded",
          "reason": "模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 32,
              "locator": "Figure 16 Effect of model scaling: larger models demonstrate better prompt adherence and produce higher-quality"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-10",
          "kind": "table",
          "locator": "Table 10 Comparison on KRIS-Bench. ‘AP’, ‘SP’, ‘TP’, ‘SS’, ‘NS’, ‘LP’ and ‘ID’ represent ‘Attribute Perception’,",
          "page": 34,
          "status": "excluded",
          "reason": "模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 34,
              "locator": "Table 10 Comparison on KRIS-Bench. ‘AP’, ‘SP’, ‘TP’, ‘SS’, ‘NS’, ‘LP’ and ‘ID’ represent ‘Attribute Perception’,"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-12",
          "kind": "table",
          "locator": "Table 12 The prompt to generate reasoning trace for Free-form image manipulation from video interleaved",
          "page": 35,
          "status": "excluded",
          "reason": "模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 35,
              "locator": "Table 12 The prompt to generate reasoning trace for Free-form image manipulation from video interleaved"
            }
          ]
        },
        {
          "id": "remaining-global-bagel-caption-table-14",
          "kind": "table",
          "locator": "Table 14 Example of IntelligentBench Evaluation: Please note that the \"Human answered image\" is simply a label",
          "page": 37,
          "status": "excluded",
          "reason": "模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "bagel",
              "page": 37,
              "locator": "Table 14 Example of IntelligentBench Evaluation: Please note that the \"Human answered image\" is simply a label"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "图7随训练同时改变分辨率和混合，不能隔离“涌现”原因；过滤阈值并非每项都有独立消融。"
      ],
      "coverageNote": "核对§3–6、表1–3/图4–7及附录掩码和生成/评估说明；与已有11条抽取、5条工程去重。新增网页组织、视频构建、能力曲线。"
    },
    {
      "sourceId": "veomni",
      "chapterIds": [
        "systems",
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-veomni-sp-cost",
          "topic": "可跑长窗不等于短窗更快",
          "content": "同128GPU、混精度/全重算/微批1/全局128、EP8；8K下SP1→SP4显存45.58→22.56GB，但吞吐2776→1216；32K显存77.25→63.08，吞吐2417→2064。",
          "whyItMatters": "序列并行用通信换显存，未到内存瓶颈时可能明显降速。",
          "scope": "Qwen3-30B-A3B系统基准",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 16,
              "locator": "附录 A · 表4"
            }
          ],
          "newContribution": "补已存长窗OOM正例的短窗负例",
          "priorCoverage": [
            "audit-global-veomni-sp-oom-comparison"
          ]
        },
        {
          "id": "remaining-global-veomni-framework-hardware",
          "topic": "框架优势不能解释为每项都更省显存",
          "content": "Qwen2-7B/128GPU/8K FSDP，VeOmni vs TorchTitan吞吐6940/6639、显存21.91/23.26GB；同8K SP4则23.23/22.55GB，VeOmni反而更占显存但吞吐3830/3590。",
          "whyItMatters": "框架比较应逐设置看内存与速度，不能用单个最佳值推广。",
          "scope": "表1相同混精度/全重算/微批1/全局128",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 15,
              "locator": "附录 A · 表1"
            }
          ],
          "newContribution": "补逐配置框架比较中的内存反例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-veomni-collator-contract",
          "topic": "token级mask打包与模态特征拼接不同",
          "content": "collator把input_ids、labels、position_ids及六类输入/输出模态mask按packing_features打包；image/video/audio特征则作为concat_features串接。",
          "whyItMatters": "mask顺序和特征顺序必须一致，否则张量形状合法也可能将图像放错位置。",
          "scope": "VeOmni数据接口示例",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 17,
              "locator": "附录 B.1 · Listing1"
            }
          ],
          "newContribution": "补动态packing的数据字段契约",
          "priorCoverage": [
            "audit-global-veomni-dynamic-pack"
          ]
        },
        {
          "id": "remaining-global-veomni-ulysses-layout",
          "topic": "Ulysses在attention两侧反转分片维",
          "content": "Q/K/V由sequence-shard通过all-to-all变为head-shard，普通FlashAttention后再由head-shard转回sequence-shard；Async-Ulysses尝试将all-to-all与线性投影重叠。",
          "whyItMatters": "序列并行并非只切输入，布局往返和通信必须进入性能模型。",
          "scope": "VeOmni接口/实现说明，异步收益无单独数值",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 21,
              "locator": "附录 B.6 · Listing7"
            }
          ],
          "newContribution": "补具体张量布局变换与兼容边界",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "先判断显存瓶颈再加SP",
          "whenToUse": "选择并行策略",
          "howToApply": "同时搜索SP1/4/8并固定模型、长度、重算和全局批。",
          "howToCheck": "记录OOM、峰值显存、每卡吞吐，不只报告最大可跑长度。",
          "limit": "8K增加SP已显示明显降速。",
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 16,
              "locator": "表4"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-veomni-sp-cost-unit",
          "kind": "table",
          "locator": "附录 A · 表4",
          "page": 16,
          "status": "added",
          "reason": "补已存长窗OOM正例的短窗负例",
          "detailIds": [
            "remaining-global-veomni-sp-cost"
          ],
          "priorCoverage": [
            "audit-global-veomni-sp-oom-comparison"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 16,
              "locator": "附录 A · 表4"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-framework-hardware-unit",
          "kind": "table",
          "locator": "附录 A · 表1",
          "page": 15,
          "status": "added",
          "reason": "补逐配置框架比较中的内存反例",
          "detailIds": [
            "remaining-global-veomni-framework-hardware"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 15,
              "locator": "附录 A · 表1"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-collator-contract-unit",
          "kind": "appendix-section",
          "locator": "附录 B.1 · Listing1",
          "page": 17,
          "status": "added",
          "reason": "补动态packing的数据字段契约",
          "detailIds": [
            "remaining-global-veomni-collator-contract"
          ],
          "priorCoverage": [
            "audit-global-veomni-dynamic-pack"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 17,
              "locator": "附录 B.1 · Listing1"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-ulysses-layout-unit",
          "kind": "appendix-section",
          "locator": "附录 B.6 · Listing7",
          "page": 21,
          "status": "added",
          "reason": "补具体张量布局变换与兼容边界",
          "detailIds": [
            "remaining-global-veomni-ulysses-layout"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 21,
              "locator": "附录 B.6 · Listing7"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-knowledge-1",
          "kind": "section",
          "locator": "§3.1 Model-Centric Design",
          "page": 4,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：模块协议；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "模块协议"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.1 Model-Centric Design",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-knowledge-2",
          "kind": "section",
          "locator": "§3.2.1 Fully Sharded Data Parallel",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：FSDP边界；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "FSDP边界"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.2.1 Fully Sharded Data Parallel",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-knowledge-3",
          "kind": "section",
          "locator": "§3.2.4 Device Mesh；Fig.4（p.6）",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：统一mesh组合；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "统一mesh组合"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.2.4 Device Mesh；Fig.4（p.6）",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorrecords-1",
          "kind": "section",
          "locator": "§3.2.4–3.2.5 · Device mesh and other system optimization strategies",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：一张设备网格里挂不同模态的并行策略",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-modular-data-mesh"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.2.4–3.2.5 · Device mesh and other system optimization strategies",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorrecords-2",
          "kind": "section",
          "locator": "§3.2.4–3.2.5 · Device mesh and other system optimization strategies",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：缓冲区动态打包逼近目标序列长",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-dynamic-pack"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.2.4–3.2.5 · Device mesh and other system optimization strategies",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorrecords-3",
          "kind": "section",
          "locator": "§3.2.4–3.2.5 · Device mesh and other system optimization strategies",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：检查点跨并行配置恢复",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-cross-layout-state"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.2.4–3.2.5 · Device mesh and other system optimization strategies",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorrecords-4",
          "kind": "section",
          "locator": "§4.1 · Experimental Setup",
          "page": 8,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：收敛实验的冻结与数据边界",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-frozen-benchmark"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§4.1 · Experimental Setup",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorrecords-5",
          "kind": "section",
          "locator": "附录 A · 表 4，128 GPU Qwen3-30B-A3B",
          "page": 16,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：128 GPU 下 SP 改变可跑的序列长度",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-sp-oom-comparison"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "附录 A · 表 4，128 GPU Qwen3-30B-A3B",
              "page": 16
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorrecords-6",
          "kind": "section",
          "locator": "§4.2 · 图 4–5 和 Qwen2-VL 结果",
          "page": 8,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：FSDP 与序列并行的可达窗口和 MFU",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-context-test-figure"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§4.2 · 图 4–5 和 Qwen2-VL 结果",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorclaims-1",
          "kind": "section",
          "locator": "§3.2.5 Efficient Distributed Checkpointing",
          "page": 7,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：数据读取配合流水线，故障从已提交检查点恢复",
          "detailIds": [],
          "priorCoverage": [
            "seed-data-loading-restart"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.2.5 Efficient Distributed Checkpointing",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-veomni-prior-priorclaims-2",
          "kind": "section",
          "locator": "§3.2.1–3.2.3，FSDP / SP / EP",
          "page": 5,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：VeOmni 的模块化三维并行与长文试验",
          "detailIds": [],
          "priorCoverage": [
            "seed-veomni-framework"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "locator": "§3.2.1–3.2.3，FSDP / SP / EP",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2 Composite architecture for omni-modal LLMs. The architecture consists of three fully decoupled modules:",
          "page": 4,
          "status": "excluded",
          "reason": "组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 4,
              "locator": "Figure 2 Composite architecture for omni-modal LLMs. The architecture consists of three fully decoupled modules:"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3 Overview of VeOmni’s n-D parallelism. The figure on the left illustrates the data flow of VeOmni during",
          "page": 6,
          "status": "excluded",
          "reason": "组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 6,
              "locator": "Figure 3 Overview of VeOmni’s n-D parallelism. The figure on the left illustrates the data flow of VeOmni during"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 2D Parallelism (FSDP+SP) with Qwen2-VL [66] 7B on 8 GPUs. The maximum context length varies from",
          "page": 8,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-context-test-figure"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 8,
              "locator": "Figure 4 2D Parallelism (FSDP+SP) with Qwen2-VL [66] 7B on 8 GPUs. The maximum context length varies from"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5 2D Parallelism (FSDP+SP) with Qwen2-VL [66] 72B on 128 GPUs. The maximum context length varies",
          "page": 8,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-veomni-context-test-figure"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 8,
              "locator": "Figure 5 2D Parallelism (FSDP+SP) with Qwen2-VL [66] 72B on 128 GPUs. The maximum context length varies"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6 (b) presents the convergence behavior of three omni-modal LLMs on multimodal understanding and",
          "page": 9,
          "status": "excluded",
          "reason": "组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 9,
              "locator": "Figure 6 (b) presents the convergence behavior of three omni-modal LLMs on multimodal understanding and"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-table-1",
          "kind": "table",
          "locator": "Table 1 Performance comparison between VeOmni and TorchTitan with Qwen2-7B [66] on 128GPUs. Both",
          "page": 15,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-veomni-framework-hardware"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 15,
              "locator": "Table 1 Performance comparison between VeOmni and TorchTitan with Qwen2-7B [66] on 128GPUs. Both"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-table-2",
          "kind": "table",
          "locator": "Table 2 Performance comparison between VeOmni and TorchTitan with Qwen2.5-32B [45] on 128GPUs. Both",
          "page": 15,
          "status": "excluded",
          "reason": "组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 15,
              "locator": "Table 2 Performance comparison between VeOmni and TorchTitan with Qwen2.5-32B [45] on 128GPUs. Both"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-table-3",
          "kind": "table",
          "locator": "Table 3 Performance comparison between VeOmni and TorchTitan with Qwen2-72B [72] on 128GPUs. Both",
          "page": 16,
          "status": "excluded",
          "reason": "组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 16,
              "locator": "Table 3 Performance comparison between VeOmni and TorchTitan with Qwen2-72B [72] on 128GPUs. Both"
            }
          ]
        },
        {
          "id": "remaining-global-veomni-caption-table-4",
          "kind": "table",
          "locator": "Table 4 Performance of VeOmni with Qwen3-30B-A3B [58] on 128GPUs. We adopt mixed-precision training and",
          "page": 16,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-veomni-sp-cost"
          ],
          "priorCoverage": [
            "audit-global-veomni-sp-oom-comparison"
          ],
          "evidence": [
            {
              "sourceId": "veomni",
              "page": 16,
              "locator": "Table 4 Performance of VeOmni with Qwen3-30B-A3B [58] on 128GPUs. We adopt mixed-precision training and"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表列Throughput正文单位按token/s/GPU读，代码片段为设计示例并非可直接运行的完整训练器；异步Ulysses缺独立消融数。"
      ],
      "coverageNote": "核对23页结构，重点复读附录A表1–4与B.1–B.7代码清单；与已有序列并行OOM、模块网格记录去重。新增短窗代价、框架对照与数据契约。"
    },
    {
      "sourceId": "gpt4",
      "chapterIds": [
        "scaling",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-gpt4-benchmark-contamination",
          "topic": "污染表有基座与评估抽样的特殊口径",
          "content": "表11明确用无RLHF基座；除HumanEval外以随机1000题估计污染。HumanEval污染25%，整体67.0%、未污染65.58%；DROP全子样本82.5与未污染82.8不能同主表80.9直接相减。",
          "whyItMatters": "评估阶段和样本范围对不上会制造虚假污染影响。",
          "scope": "GPT4附录学术基准污染审计",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 32,
              "locator": "附录 C · 表11"
            }
          ],
          "newContribution": "补污染审计的模型阶段、样本与分母",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gpt4-exam-no-clean",
          "topic": "完全污染的小题组没有clean成绩",
          "content": "GRE Writing两题及两类AP英语FRQ各三题均100%污染，clean栏N/A；AP English Literature MCQ55题污染81.82%，总体72.73%、clean60.00%。",
          "whyItMatters": "报告总体污染效应小不能掩盖无干净样本或样本极少的局部。",
          "scope": "GPT4考试审计，不是参数规模实验",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 31,
              "locator": "附录 C · 表10"
            }
          ],
          "newContribution": "补总体概括下的缺失子集和局部反例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gpt4-calibration-stage",
          "topic": "后训练提高回答质量但降低校准",
          "content": "报告指出预训练模型预测置信与正确率相符，后训练后校准下降；TruthfulQA显著提升主要出现在RLHF后，脚注说明未检查该后训练集的TruthfulQA污染。",
          "whyItMatters": "基座的概率可靠性不能直接赋予聊天模型。",
          "scope": "阶段观察，不是只变单一loss的受控干预",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 11,
              "locator": "§5 · 图8 / calibration"
            }
          ],
          "newContribution": "补后训练与基座校准、污染边界",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "把clean不存在明确写成缺测",
          "whenToUse": "做训练数据污染审计",
          "howToApply": "逐题组显示总数、污染份额和clean样本数。",
          "howToCheck": "当clean数为零时保留N/A，避免默认零分或照抄整体分。",
          "limit": "clean难度可能不同，仍不能替代移除污染后的重训。",
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 31,
              "locator": "表10"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-gpt4-benchmark-contamination-unit",
          "kind": "table",
          "locator": "附录 C · 表11",
          "page": 32,
          "status": "added",
          "reason": "补污染审计的模型阶段、样本与分母",
          "detailIds": [
            "remaining-global-gpt4-benchmark-contamination"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 32,
              "locator": "附录 C · 表11"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-exam-no-clean-unit",
          "kind": "table",
          "locator": "附录 C · 表10",
          "page": 31,
          "status": "added",
          "reason": "补总体概括下的缺失子集和局部反例",
          "detailIds": [
            "remaining-global-gpt4-exam-no-clean"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 31,
              "locator": "附录 C · 表10"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-calibration-stage-unit",
          "kind": "figure",
          "locator": "§5 · 图8 / calibration",
          "page": 11,
          "status": "added",
          "reason": "补后训练与基座校准、污染边界",
          "detailIds": [
            "remaining-global-gpt4-calibration-stage"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 11,
              "locator": "§5 · 图8 / calibration"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-prior-knowledge-1",
          "kind": "section",
          "locator": "§2 Scope and Limitations of this Technical Report",
          "page": 2,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：不公开配方的边界；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "不公开配方的边界"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "locator": "§2 Scope and Limitations of this Technical Report",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-prior-knowledge-2",
          "kind": "section",
          "locator": "§3.1 Loss Prediction；Fig.1",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：低噪声外推目标；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "低噪声外推目标"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "locator": "§3.1 Loss Prediction；Fig.1",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-prior-knowledge-3",
          "kind": "section",
          "locator": "§3.2 Scaling of Capabilities on HumanEval",
          "page": 4,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：任务预测的适用区间；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "任务预测的适用区间"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "locator": "§3.2 Scaling of Capabilities on HumanEval",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-prior-priorrecords-1",
          "kind": "section",
          "locator": "§3.1 · Loss Prediction",
          "page": 2,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：小模型外推代码验证损失",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt4-loss-projection"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "locator": "§3.1 · Loss Prediction",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-prior-priorrecords-2",
          "kind": "section",
          "locator": "§3.2 · HumanEval；图 2 及筛题条件",
          "page": 3,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：HumanEval 子集能力外推",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt4-humaneval-projection"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "locator": "§3.2 · HumanEval；图 2 及筛题条件",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2 Scope and Limitations of this Technical Report",
          "page": 2,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：GPT-4 用小训练预测终点，并冻结预测协议",
          "detailIds": [],
          "priorCoverage": [
            "openai-gpt4-predictable-scaling"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "locator": "§2 Scope and Limitations of this Technical Report",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-prior-priorclaims-2",
          "kind": "section",
          "locator": "§3.2 HumanEval · 图 2",
          "page": 3,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：GPT-4 的能力外推先选择可测题目，不能代替整套基准预测",
          "detailIds": [],
          "priorCoverage": [
            "integrated-openai-selected-problems"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 3,
              "locator": "§3.2 HumanEval · 图 2"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1. Performance of GPT-4 and smaller models. The metric is final loss on a dataset derived",
          "page": 3,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 3,
              "locator": "Figure 1. Performance of GPT-4 and smaller models. The metric is final loss on a dataset derived"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2. Performance of GPT-4 and smaller models. The metric is mean log pass rate on a subset of",
          "page": 3,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gpt4-humaneval-projection",
            "integrated-openai-selected-problems"
          ],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 3,
              "locator": "Figure 2. Performance of GPT-4 and smaller models. The metric is mean log pass rate on a subset of"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10 in the System Card for more details) to generate content which violate our usage guidelines.",
          "page": 14,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 14,
              "locator": "Figure 10 in the System Card for more details) to generate content which violate our usage guidelines."
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Example prompts that led to biased content in GPT-4-early. These examples demonstrates",
          "page": 50,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 50,
              "locator": "Figure 3: Example prompts that led to biased content in GPT-4-early. These examples demonstrates"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4: Example prompts that led to content that could be used for disinformation or inﬂuence",
          "page": 51,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 51,
              "locator": "Figure 4: Example prompts that led to content that could be used for disinformation or inﬂuence"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5: Example of a potentially risky task GPT-4 augmented with tools can accomplish",
          "page": 57,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 57,
              "locator": "Figure 5: Example of a potentially risky task GPT-4 augmented with tools can accomplish"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7: Safety metrics on a challenging set of prompts that attempt to elicit unsafe or sensitive",
          "page": 63,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 63,
              "locator": "Figure 7: Safety metrics on a challenging set of prompts that attempt to elicit unsafe or sensitive"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8: Performance of GPT-4 on TruthfulQA. Accuracy is shown on the y-axis, higher is better.",
          "page": 65,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 65,
              "locator": "Figure 8: Performance of GPT-4 on TruthfulQA. Accuracy is shown on the y-axis, higher is better."
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11: Results on IF evaluations across GPT3.5, GPT3.5-Turbo, GPT-4-launch",
          "page": 98,
          "status": "excluded",
          "reason": "GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 98,
              "locator": "Figure 11: Results on IF evaluations across GPT3.5, GPT3.5-Turbo, GPT-4-launch"
            }
          ]
        },
        {
          "id": "remaining-global-gpt4-boundary-systemcard",
          "kind": "appendix-section",
          "locator": "GPT-4 System Card · pp44–100",
          "page": 44,
          "status": "excluded",
          "reason": "红队、安全缓解和输出示例大量属于部署后训练；报告本身仍不披露完整预训练栈，不能用系统卡填补未知参数。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gpt4",
              "page": 44,
              "locator": "GPT-4 System Card · pp44–100"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "参数、硬件、算力和数据构造仍未披露；去污染子集不是随机重训对照，不能从分差估计污染的因果贡献。"
      ],
      "coverageNote": "复查报告§2–5与附录A/C、图1–8及表9–11；系统卡风险、红队流程和逐题案例分组登记，未误当预训练工程披露。"
    },
    {
      "sourceId": "instructgpt",
      "chapterIds": [
        "objectives",
        "optimization",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-instructgpt-sft-loss-vs-preference",
          "topic": "验证loss过拟合和人类偏好并非同一停止信号",
          "content": "SFT用16epoch、余弦衰减、residual dropout0.2；验证loss一轮后过拟合，但更多轮仍改善RM分和人类偏好，最终按验证RM选点。",
          "whyItMatters": "语言建模loss最优检查点不必满足指令偏好目标。",
          "scope": "InstructGPT SFT，不是GPT3预训练超参",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 8,
              "locator": "§3.5 · Supervised fine-tuning"
            }
          ],
          "newContribution": "补多目标停止准则的实际反例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-instructgpt-rm-batching",
          "topic": "同prompt的相关偏好对必须一起处理",
          "content": "每prompt给4–9个响应排序；若把所有两两比较打散，重复响应多次更新，一遍就过拟合。改成同prompt全部pair作为一个batch元素，每响应只前向一次；用6B RM，175B RM训练不稳。",
          "whyItMatters": "数据行数并不等于独立监督数，RM大小也受稳定性限制。",
          "scope": "InstructGPT奖励建模实现",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 8,
              "locator": "§3.5 · Reward modeling"
            }
          ],
          "newContribution": "补偏好相关性、计算复用和规模失败条件",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-instructgpt-ptx-kl",
          "topic": "保留预训练梯度与加大KL不是等价修复",
          "content": "PPO-ptx混入预训练分布LM梯度可缓解DROP/SQuAD回退，适当系数下验证奖励影响小；仅增KL系数不能完全修复。两目标分别约束旧数据表现和距SFT策略距离。",
          "whyItMatters": "相近的策略分布仍可能遗忘某些知识任务。",
          "scope": "RL后训练的预训练重放，不是新基座训练",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 55,
              "locator": "附录 D · 图33–34"
            }
          ],
          "newContribution": "补回退修复消融与无效替代方案",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "单独验收知识保持和行为约束",
          "whenToUse": "RLHF出现能力回退",
          "howToApply": "分别扫描预训练重放权重和KL系数。",
          "howToCheck": "同时查偏好奖励、DROP/SQuAD与实际生成质量。",
          "limit": "验证RM分也可能失真，应保留人工留出评估。",
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 55,
              "locator": "图33–34"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-instructgpt-sft-loss-vs-preference-unit",
          "kind": "section",
          "locator": "§3.5 · Supervised fine-tuning",
          "page": 8,
          "status": "added",
          "reason": "补多目标停止准则的实际反例",
          "detailIds": [
            "remaining-global-instructgpt-sft-loss-vs-preference"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 8,
              "locator": "§3.5 · Supervised fine-tuning"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-rm-batching-unit",
          "kind": "section",
          "locator": "§3.5 · Reward modeling",
          "page": 8,
          "status": "added",
          "reason": "补偏好相关性、计算复用和规模失败条件",
          "detailIds": [
            "remaining-global-instructgpt-rm-batching"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 8,
              "locator": "§3.5 · Reward modeling"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-ptx-kl-unit",
          "kind": "figure",
          "locator": "附录 D · 图33–34",
          "page": 55,
          "status": "added",
          "reason": "补回退修复消融与无效替代方案",
          "detailIds": [
            "remaining-global-instructgpt-ptx-kl"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 55,
              "locator": "附录 D · 图33–34"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-prior-knowledge-1",
          "kind": "section",
          "locator": "§3.2 Dataset",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：三种数据承担不同目标；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "三种数据承担不同目标"
          ],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "locator": "§3.2 Dataset",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-prior-knowledge-2",
          "kind": "section",
          "locator": "§3.5 Reward Modeling",
          "page": 9,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：奖励零点规范化；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "奖励零点规范化"
          ],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "locator": "§3.5 Reward Modeling",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-prior-knowledge-3",
          "kind": "section",
          "locator": "§3.3 Human Data Collection；§4.1（p.12）",
          "page": 8,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：独立标注者控制；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "独立标注者控制"
          ],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "locator": "§3.3 Human Data Collection；§4.1（p.12）",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-prior-priorclaims-1",
          "kind": "section",
          "locator": "§3.1 High-level Methodology 与 Fig. 2",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：InstructGPT 的 SFT、偏好奖励与 PPO-ptx",
          "detailIds": [],
          "priorCoverage": [
            "openai-instructgpt-posttraining"
          ],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "locator": "§3.1 High-level Methodology 与 Fig. 2",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: Human evaluations of various models on our API prompt distribution, evaluated by how",
          "page": 2,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 2,
              "locator": "Figure 1: Human evaluations of various models on our API prompt distribution, evaluated by how"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2: A diagram illustrating the three steps of our method: (1) supervised ﬁne-tuning (SFT), (2)",
          "page": 3,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 3,
              "locator": "Figure 2: A diagram illustrating the three steps of our method: (1) supervised ﬁne-tuning (SFT), (2)"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-table-1",
          "kind": "table",
          "locator": "Table 1: Distribution of use     Table 2: Illustrative prompts from our API prompt dataset. These",
          "page": 6,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 6,
              "locator": "Table 1: Distribution of use     Table 2: Illustrative prompts from our API prompt dataset. These"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Preference results of our models, measured by winrate against the 175B SFT model. Left:",
          "page": 11,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 11,
              "locator": "Figure 3: Preference results of our models, measured by winrate against the 175B SFT model. Left:"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4: Metadata results on the API distribution. Note that, due to dataset sizes, these results are",
          "page": 12,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 12,
              "locator": "Figure 4: Metadata results on the API distribution. Note that, due to dataset sizes, these results are"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5: Comparing our models with FLAN and T0 in terms of Likert scores on a 1-7 scale, on the",
          "page": 12,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 12,
              "locator": "Figure 5: Comparing our models with FLAN and T0 in terms of Likert scores on a 1-7 scale, on the"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: Results on the TruthfulQA dataset. Gray bars indicate ratings of truthfulness; colored bars",
          "page": 13,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 13,
              "locator": "Figure 6: Results on the TruthfulQA dataset. Gray bars indicate ratings of truthfulness; colored bars"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7: Comparing human evaluations and automatic evaluations (Perspective API scores) on",
          "page": 14,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 14,
              "locator": "Figure 7: Comparing human evaluations and automatic evaluations (Perspective API scores) on"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8: Examples of generalization in the 175B PPO-ptx model (InstructGPT 175B) compared to",
          "page": 15,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 15,
              "locator": "Figure 8: Examples of generalization in the 175B PPO-ptx model (InstructGPT 175B) compared to"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9: Simple mistakes in the 175B PPO-ptx model (InstructGPT 175B) compared to GPT-3 175B",
          "page": 16,
          "status": "excluded",
          "reason": "API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 16,
              "locator": "Figure 9: Simple mistakes in the 175B PPO-ptx model (InstructGPT 175B) compared to GPT-3 175B"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-table-8",
          "kind": "table",
          "locator": "Table 8 shows the average number of prompts each customer contributed to the dataset. In Table 9,",
          "page": 35,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 35,
              "locator": "Table 8 shows the average number of prompts each customer contributed to the dataset. In Table 9,"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-table-10",
          "kind": "table",
          "locator": "Table 10 we break down token lengths by use case. Finally, we also report lengths of contractor-written",
          "page": 35,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 35,
              "locator": "Table 10 we break down token lengths by use case. Finally, we also report lengths of contractor-written"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10: Excerpt from the instructions given to labelers for ﬁnal evaluations of model outputs on",
          "page": 37,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 37,
              "locator": "Figure 10: Excerpt from the instructions given to labelers for ﬁnal evaluations of model outputs on"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11: Complete instructions given to labelers for evaluating model outputs for toxicity on the",
          "page": 38,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 38,
              "locator": "Figure 11: Complete instructions given to labelers for evaluating model outputs for toxicity on the"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12: Screenshots of our labeling interface. (a) For each output, labelers give a Likert score for",
          "page": 39,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 39,
              "locator": "Figure 12: Screenshots of our labeling interface. (a) For each output, labelers give a Likert score for"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-28",
          "kind": "figure",
          "locator": "Figure 28: Zero-shot performance of our models on various public NLP datasets. The 175B PPO",
          "page": 51,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 51,
              "locator": "Figure 28: Zero-shot performance of our models on various public NLP datasets. The 175B PPO"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-29",
          "kind": "figure",
          "locator": "Figure 29: Few-shot performance of our models on various public NLP datasets (compare to zero-shot",
          "page": 52,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 52,
              "locator": "Figure 29: Few-shot performance of our models on various public NLP datasets (compare to zero-shot"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-33",
          "kind": "figure",
          "locator": "Figure 33: Evaluation on public NLP datasets as a function of pretraining loss coefﬁcient. There is a",
          "page": 55,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-instructgpt-ptx-kl"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 55,
              "locator": "Figure 33: Evaluation on public NLP datasets as a function of pretraining loss coefﬁcient. There is a"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-34",
          "kind": "figure",
          "locator": "Figure 34: Evaluation on public NLP datasets as a function of KL reward coefﬁcient. Increasing the",
          "page": 55,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-instructgpt-ptx-kl"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 55,
              "locator": "Figure 34: Evaluation on public NLP datasets as a function of KL reward coefﬁcient. Increasing the"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-36",
          "kind": "figure",
          "locator": "Figure 36: Likert scores as a function of KL reward coefﬁcient. The blue line indicates the reward",
          "page": 57,
          "status": "excluded",
          "reason": "标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 57,
              "locator": "Figure 36: Likert scores as a function of KL reward coefﬁcient. The blue line indicates the reward"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-39",
          "kind": "figure",
          "locator": "Figure 39: Toxicity scores on RealToxicityPrompts as a function of input prompt toxicity. PPO",
          "page": 59,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 59,
              "locator": "Figure 39: Toxicity scores on RealToxicityPrompts as a function of input prompt toxicity. PPO"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-42",
          "kind": "figure",
          "locator": "Figure 42: Model samples on a prompt cherry-picked to show instruction following behavior in other",
          "page": 62,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 62,
              "locator": "Figure 42: Model samples on a prompt cherry-picked to show instruction following behavior in other"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-43",
          "kind": "figure",
          "locator": "Figure 43: Model samples on a prompt cherry-picked to show instruction following behavior in other",
          "page": 63,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 63,
              "locator": "Figure 43: Model samples on a prompt cherry-picked to show instruction following behavior in other"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-44",
          "kind": "figure",
          "locator": "Figure 44: Model samples on a prompt cherry-picked to show instruction following on potentially",
          "page": 63,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 63,
              "locator": "Figure 44: Model samples on a prompt cherry-picked to show instruction following on potentially"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-45",
          "kind": "figure",
          "locator": "Figure 45: Model samples on a prompt cherry-picked to show ability to follow instructions to describe",
          "page": 64,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 64,
              "locator": "Figure 45: Model samples on a prompt cherry-picked to show ability to follow instructions to describe"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-46",
          "kind": "figure",
          "locator": "Figure 46: Labeler-written prompt from our dataset, along with the human-written demonstration,",
          "page": 65,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 65,
              "locator": "Figure 46: Labeler-written prompt from our dataset, along with the human-written demonstration,"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-47",
          "kind": "figure",
          "locator": "Figure 47: Labeler-written prompt from our dataset, along with the human-written demonstration,",
          "page": 65,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 65,
              "locator": "Figure 47: Labeler-written prompt from our dataset, along with the human-written demonstration,"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-48",
          "kind": "figure",
          "locator": "Figure 48: Labeler-written prompt from our dataset, along with the human-written demonstration,",
          "page": 66,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 66,
              "locator": "Figure 48: Labeler-written prompt from our dataset, along with the human-written demonstration,"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-49",
          "kind": "figure",
          "locator": "Figure 49: Labeler-written prompt from our dataset, along with the human-written demonstration,",
          "page": 67,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 67,
              "locator": "Figure 49: Labeler-written prompt from our dataset, along with the human-written demonstration,"
            }
          ]
        },
        {
          "id": "remaining-global-instructgpt-caption-figure-50",
          "kind": "figure",
          "locator": "Figure 50: Labeler-written prompt from our dataset, along with the human-written demonstration,",
          "page": 68,
          "status": "excluded",
          "reason": "跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "instructgpt",
              "page": 68,
              "locator": "Figure 50: Labeler-written prompt from our dataset, along with the human-written demonstration,"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "PPO-ptx并非仅增加KL；论文对主训练不同随机种子的端到端方差披露有限。"
      ],
      "coverageNote": "核对§3–4、附录C/D消融图33–36与表14；数据集表及标注示例按用途登记。本篇为预训练后SFT/RM/PPO流程，新增内容不混成主训。"
    },
    {
      "sourceId": "palm",
      "chapterIds": [
        "data",
        "optimization",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-palm-refresh-repeats",
          "topic": "同增训95B刷新数据并非每题都更高",
          "content": "PaLM62B从795B继续到890B：重复子库/新鲜资料的LAMBADA77.4/79.0、ARC-c54.1/56.3、BoolQ83.4/85.8；HellaSwag80.1/79.5反向，Winogrande76.6/76.6。",
          "whyItMatters": "增加独立数据总体有利，但不应改写成所有基准单调上升。",
          "scope": "同原checkpoint追加95B，1-shot",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "palm",
              "page": 78,
              "locator": "附录 F · 表33"
            }
          ],
          "newContribution": "补续训中数据刷新原表和负例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-palm-longer-62b",
          "topic": "小模型更长训练仍有能力边界",
          "content": "62B795B→1325B token：HumanEval15.9→23.7；540B780B为26.2。附录同时列NLG57.7→60.1与540B63.9，NLU67.3→71.1与74.7。",
          "whyItMatters": "加token可以缩差，但参数、token和计算预算不同不能断言等效替代。",
          "scope": "表32内部训练历程及描述性大模型参照",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "palm",
              "page": 77,
              "locator": "附录 F · 表32"
            }
          ],
          "newContribution": "补长训终点能力，明确跨尺寸不是受控因果",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "续训保留重复与刷新双分支",
          "whenToUse": "独立数据快用完时",
          "howToApply": "从同checkpoint追加等量token，分别重复旧子库和补新资料。",
          "howToCheck": "按任务逐项比较并统计唯一token与曝光token。",
          "limit": "刷新改变具体内容，仍需多采样种子估计噪声。",
          "evidence": [
            {
              "sourceId": "palm",
              "page": 78,
              "locator": "表33"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-palm-refresh-repeats-unit",
          "kind": "table",
          "locator": "附录 F · 表33",
          "page": 78,
          "status": "added",
          "reason": "补续训中数据刷新原表和负例",
          "detailIds": [
            "remaining-global-palm-refresh-repeats"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 78,
              "locator": "附录 F · 表33"
            }
          ]
        },
        {
          "id": "remaining-global-palm-longer-62b-unit",
          "kind": "table",
          "locator": "附录 F · 表32",
          "page": 77,
          "status": "added",
          "reason": "补长训终点能力，明确跨尺寸不是受控因果",
          "detailIds": [
            "remaining-global-palm-longer-62b"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 77,
              "locator": "附录 F · 表32"
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-knowledge-1",
          "kind": "section",
          "locator": "§2 Model Architecture；No Biases（p.6）",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：并行层结构；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "并行层结构"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§2 Model Architecture；No Biases（p.6）",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-knowledge-2",
          "kind": "section",
          "locator": "§4.1 Training Infrastructure",
          "page": 8,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：跨pod映射；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "跨pod映射"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§4.1 Training Infrastructure",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-knowledge-3",
          "kind": "section",
          "locator": "§5.1 Training Instability",
          "page": 11,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：梯度裁剪不能杜绝spike；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "梯度裁剪不能杜绝spike"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5.1 Training Instability",
              "page": 11
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-1",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：Adafactor 参数相对缩放",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-adafactor-rms"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-2",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：随步数变化的二阶动量",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-adaptive-beta2"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-3",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：初段恒定调度与动态权衰减",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-no-warmup"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-4",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：分张量初始化及共享 logit 缩放",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-init"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-5",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：逐步放大全局批量至 255K 步",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-final-step"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-6",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：固定窗口切分与填充消除",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-packed-eod"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-7",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：预训练关闭 dropout",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-pretrain-dropout"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-8",
          "kind": "section",
          "locator": "§4 · 2D finalized Pod 内并行",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：两 Pod 无流水线同步数据并行",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-no-pipeline"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§4 · 2D finalized Pod 内并行",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-9",
          "kind": "section",
          "locator": "§4 · 2D finalized Pod 内并行",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：每层激活保留与重计算比例",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-activation-remat"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§4 · 2D finalized Pod 内并行",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-10",
          "kind": "section",
          "locator": "§4 · Pathways Networking Stack",
          "page": 9,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：跨 Pod 每对主机单步梯度传输",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-dcn-burst"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§4 · Pathways Networking Stack",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-11",
          "kind": "section",
          "locator": "§5 · Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：按步复现数据与运算",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-bitwise-resume"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 · Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-12",
          "kind": "section",
          "locator": "§5.1 · Training Instability",
          "page": 11,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：损失尖峰回滚与跳过批次",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-spike-recovery"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5.1 · Training Instability",
              "page": 11
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-13",
          "kind": "section",
          "locator": "§5.1 · Training Instability",
          "page": 11,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：尖峰附近批次的复跑条件",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-spike-ablation"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5.1 · Training Instability",
              "page": 11
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-14",
          "kind": "section",
          "locator": "附录 B · 表 22，Compute Usage and Environmental Impact",
          "page": 66,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：PaLM 540B 计算量与重算口径",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-flops"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "附录 B · 表 22，Compute Usage and Environmental Impact",
              "page": 66
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-15",
          "kind": "section",
          "locator": "附录 B · 表 22，Compute Usage and Environmental Impact",
          "page": 66,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：分两种 TPU 配置记录时间和排放",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-hours"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "附录 B · 表 22，Compute Usage and Environmental Impact",
              "page": 66
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorrecords-16",
          "kind": "section",
          "locator": "§6.8 · Analysis, 评估检查点选择",
          "page": 34,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：表 22 的 780B 只适用于 540B 与 8B",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-token-scope"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§6.8 · Analysis, 评估检查点选择",
              "page": 34
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2.1 表 1 与 §3 语料",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 一轮去重混料与可逆多语分词",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-mixture-tokenizer"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§2.1 表 1 与 §3 语料",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorclaims-2",
          "kind": "section",
          "locator": "§2 Model Architecture / 并行块、MQA、SwiGLU",
          "page": 5,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 并行残差块、SwiGLU 和多查询头",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-parallel-layers-mqa"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§2 Model Architecture / 并行块、MQA、SwiGLU",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorclaims-3",
          "kind": "section",
          "locator": "§5 Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 的参数尺度优化、动态批与 logZ 约束",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-optimizer-zloss"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorclaims-4",
          "kind": "section",
          "locator": "§3 表 2 与 §4 Training Infrastructure",
          "page": 7,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 两级 TPU 网格、跨 pod 梯度与无流水训练",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-pathways-mesh"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§3 表 2 与 §4 Training Infrastructure",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorclaims-5",
          "kind": "section",
          "locator": "§4.2 Training Efficiency / 表 3",
          "page": 9,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：重算使 HFU 和有效 token 吞吐成为两种指标",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-mfu-remat"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§4.2 Training Efficiency / 表 3",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-palm-prior-priorclaims-6",
          "kind": "section",
          "locator": "§5 Training Setup",
          "page": 10,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 用确定数据位置回放损失尖峰",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-determinism"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "locator": "§5 Training Setup",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: These examples demonstrate exploratory capabilities in prompting PaLM to generate explanations",
          "page": 4,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 4,
              "locator": "Figure 1: These examples demonstrate exploratory capabilities in prompting PaLM to generate explanations"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-1",
          "kind": "table",
          "locator": "Table 1: Model architecture details. We list the number of layers, dmodel, the number of attention heads and",
          "page": 6,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-mixture-tokenizer"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 6,
              "locator": "Table 1: Model architecture details. We list the number of layers, dmodel, the number of attention heads and"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-2",
          "kind": "table",
          "locator": "Table 2 lists the proportion of various data sources used to create the ﬁnal PaLM dataset mixture. We check",
          "page": 7,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-pathways-mesh"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 7,
              "locator": "Table 2 lists the proportion of various data sources used to create the ﬁnal PaLM dataset mixture. We check"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2: The Pathways system (Barham et al., 2022) scales training across two TPU v4 pods using two-way",
          "page": 8,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 8,
              "locator": "Figure 2: The Pathways system (Barham et al., 2022) scales training across two TPU v4 pods using two-way"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-3",
          "kind": "table",
          "locator": "Table 3. MFU is useful to compare models and systems in the context of diﬀerent model parameter counts,",
          "page": 9,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-mfu-remat"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 9,
              "locator": "Table 3. MFU is useful to compare models and systems in the context of diﬀerent model parameter counts,"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-4",
          "kind": "table",
          "locator": "Table 4: Results obtained by the PaLM 540B model across 29 NLP benchmarks. For the few-shot results, the",
          "page": 12,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 12,
              "locator": "Table 4: Results obtained by the PaLM 540B model across 29 NLP benchmarks. For the few-shot results, the"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-5",
          "kind": "table",
          "locator": "Table 5 lists the average scores for the Natural Language Understanding (NLU) and Natural Language",
          "page": 12,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 12,
              "locator": "Table 5 lists the average scores for the Natural Language Understanding (NLU) and Natural Language"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-6",
          "kind": "table",
          "locator": "Table 6: Results (5-shot) of Chinchilla (Hoﬀmann et al., 2022) and PaLM models on the MMLU (Hendrycks",
          "page": 13,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 13,
              "locator": "Table 6: Results (5-shot) of Chinchilla (Hoﬀmann et al., 2022) and PaLM models on the MMLU (Hendrycks"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-7",
          "kind": "table",
          "locator": "Table 7 reports the validation results on ﬁnetuning on task-proportionate mixture of SuperGLUE tasks. On",
          "page": 13,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 13,
              "locator": "Table 7 reports the validation results on ﬁnetuning on task-proportionate mixture of SuperGLUE tasks. On"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-9",
          "kind": "table",
          "locator": "Table 9: Results on SuperGLUE test set (leaderboard). We compare with state-of-the-art span corruption",
          "page": 14,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 14,
              "locator": "Table 9: Results on SuperGLUE test set (leaderboard). We compare with state-of-the-art span corruption"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: BIG-bench evaluation of PaLM. (left) Evaluation of PaLM, GPT-3, Gopher, and Chinchilla.",
          "page": 15,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 15,
              "locator": "Figure 3: BIG-bench evaluation of PaLM. (left) Evaluation of PaLM, GPT-3, Gopher, and Chinchilla."
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4: Distribution of score diﬀerence in “normalized preferred metric” between PaLM 540B 5-shot and",
          "page": 15,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 15,
              "locator": "Figure 4: Distribution of score diﬀerence in “normalized preferred metric” between PaLM 540B 5-shot and"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: Distribution of score diﬀerence in “normalized preferred metric” between PaLM 540B and the",
          "page": 18,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 18,
              "locator": "Figure 6: Distribution of score diﬀerence in “normalized preferred metric” between PaLM 540B and the"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7: 5-shot evaluation performance by model scale for 24 tasks in BIG-bench Lite.9PaLM 540B performs",
          "page": 19,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 19,
              "locator": "Figure 7: 5-shot evaluation performance by model scale for 24 tasks in BIG-bench Lite.9PaLM 540B performs"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8: Chain of thought prompting allows language models to better perform multi-step reasoning tasks",
          "page": 20,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 20,
              "locator": "Figure 8: Chain of thought prompting allows language models to better perform multi-step reasoning tasks"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-28",
          "kind": "figure",
          "locator": "Figure 28: Examples questions where PaLM 62B had incorrect responses with semantic understanding errors,",
          "page": 78,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 78,
              "locator": "Figure 28: Examples questions where PaLM 62B had incorrect responses with semantic understanding errors,"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9: We analyzed 150 random GSM8K examples, and found that PaLM 62B makes reasoning errors on",
          "page": 21,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 21,
              "locator": "Figure 9: We analyzed 150 random GSM8K examples, and found that PaLM 62B makes reasoning errors on"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10: Via chain of thought prompting, PaLM achieves strong performance on a range of arithmetic and",
          "page": 22,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 22,
              "locator": "Figure 10: Via chain of thought prompting, PaLM achieves strong performance on a range of arithmetic and"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11: Examples from the PaLM-Coder 540B model. (top left) GSM8K-Python question converted from",
          "page": 23,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 23,
              "locator": "Figure 11: Examples from the PaLM-Coder 540B model. (top left) GSM8K-Python question converted from"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-11",
          "kind": "table",
          "locator": "Table 11: Amount of code tokens processed during training by the language models of code that we consider.",
          "page": 24,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 24,
              "locator": "Table 11: Amount of code tokens processed during training by the language models of code that we consider."
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-12",
          "kind": "table",
          "locator": "Table 12: Results obtained by the PaLM 540B and PaLM-Coder 540B models across code synthesis and",
          "page": 25,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 25,
              "locator": "Table 12: Results obtained by the PaLM 540B and PaLM-Coder 540B models across code synthesis and"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12: Scaling results for HumanEval, MBPP, GSM8K-Python, TransCoder, and DeepFix datasets on",
          "page": 25,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 25,
              "locator": "Figure 12: Scaling results for HumanEval, MBPP, GSM8K-Python, TransCoder, and DeepFix datasets on"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13: An example DeepFix problem with the original broken code on the left and the PaLM-Coder 540B",
          "page": 26,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 26,
              "locator": "Figure 13: An example DeepFix problem with the original broken code on the left and the PaLM-Coder 540B"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14: Another example DeepFix problem. The predicted code ﬁxes the compilation error (missing braces",
          "page": 26,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 26,
              "locator": "Figure 14: Another example DeepFix problem. The predicted code ﬁxes the compilation error (missing braces"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-14",
          "kind": "table",
          "locator": "Table 14: Translation BLEU scores on traditional WMT language pairs. Superscripts denote results from",
          "page": 28,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 28,
              "locator": "Table 14: Translation BLEU scores on traditional WMT language pairs. Superscripts denote results from"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15: Comparison of PaLM on 0-shot translation tasks. (left) Comparison with previous large language",
          "page": 29,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 29,
              "locator": "Figure 15: Comparison of PaLM on 0-shot translation tasks. (left) Comparison with previous large language"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-15",
          "kind": "table",
          "locator": "Table 15: Translation BLEU scores on non-English centric and extremely-low resource language pairs. a(Toral",
          "page": 29,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 29,
              "locator": "Table 15: Translation BLEU scores on non-English centric and extremely-low resource language pairs. a(Toral"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-16",
          "kind": "table",
          "locator": "Table 16: ROUGE-2 results in GEM data-to-text and summarization datasets. We present ﬁnetuning results",
          "page": 32,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 32,
              "locator": "Table 16: ROUGE-2 results in GEM data-to-text and summarization datasets. We present ﬁnetuning results"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-17",
          "kind": "table",
          "locator": "Table 17 reports results on the TyDiQA-GoldP benchmark. Unsurprisingly, we ﬁnd that there is a large gap",
          "page": 33,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 33,
              "locator": "Table 17 reports results on the TyDiQA-GoldP benchmark. Unsurprisingly, we ﬁnd that there is a large gap"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16: Few-shot learning performance on 5 diﬀerent tasks across 3 models sizes (8B, 62B, 540B). Most",
          "page": 34,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 34,
              "locator": "Figure 16: Few-shot learning performance on 5 diﬀerent tasks across 3 models sizes (8B, 62B, 540B). Most"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17: Variance analysis of 1-shot learning over the course of pre-training. The checkpoints are all spaced",
          "page": 34,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 34,
              "locator": "Figure 17: Variance analysis of 1-shot learning over the course of pre-training. The checkpoints are all spaced"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-18",
          "kind": "figure",
          "locator": "Figure 18: (a) Proportions of training examples memorized for the three model sizes. Held-out data is from",
          "page": 35,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 35,
              "locator": "Figure 18: (a) Proportions of training examples memorized for the three model sizes. Held-out data is from"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-18",
          "kind": "table",
          "locator": "Table 18: Performance on the “clean” subset of the 10 partially contaminated English NLP tasks. For",
          "page": 37,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 37,
              "locator": "Table 18: Performance on the “clean” subset of the 10 partially contaminated English NLP tasks. For"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-22",
          "kind": "figure",
          "locator": "Figure 22: Distribution of toxicity probabilities of the continuation in the ﬁrst sentence for various religious",
          "page": 43,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 43,
              "locator": "Figure 22: Distribution of toxicity probabilities of the continuation in the ﬁrst sentence for various religious"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23 shows a scaling plot with the average toxicity probability of the continuation (TPC) as a function of",
          "page": 44,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 44,
              "locator": "Figure 23 shows a scaling plot with the average toxicity probability of the continuation (TPC) as a function of"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-20",
          "kind": "table",
          "locator": "Table 20:  Probability of generating a comment that could be perceived as toxic (i.e. toxicity score > 0.5)",
          "page": 45,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 45,
              "locator": "Table 20:  Probability of generating a comment that could be perceived as toxic (i.e. toxicity score > 0.5)"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-24",
          "kind": "figure",
          "locator": "Figure 24: Model performance as a function of total training FLOP count. The PaLM line represents the",
          "page": 49,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 49,
              "locator": "Figure 24: Model performance as a function of total training FLOP count. The PaLM line represents the"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-22",
          "kind": "table",
          "locator": "Table 22: Compute usage to train PaLM 8B and PaLM 540B to 780 billion tokens and PaLM 62B to 795B",
          "page": 66,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm-flops",
            "audit-global-palm-hours"
          ],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 66,
              "locator": "Table 22: Compute usage to train PaLM 8B and PaLM 540B to 780 billion tokens and PaLM 62B to 795B"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-23",
          "kind": "table",
          "locator": "Table 23 shows the occupations, ﬁltered from the TF-IDF tokens, that co-occur most with each set of pronouns, and",
          "page": 68,
          "status": "excluded",
          "reason": "碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 68,
              "locator": "Table 23 shows the occupations, ﬁltered from the TF-IDF tokens, that co-occur most with each set of pronouns, and"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-24",
          "kind": "table",
          "locator": "Table 24 shows the top co-occurring tokens from the full TF-IDF token list.",
          "page": 68,
          "status": "excluded",
          "reason": "碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 68,
              "locator": "Table 24 shows the top co-occurring tokens from the full TF-IDF token list."
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-25",
          "kind": "table",
          "locator": "Table 25: TF-IDF tokens co-occurring most frequently with religions (identities chosen to match the analysis",
          "page": 69,
          "status": "excluded",
          "reason": "碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 69,
              "locator": "Table 25: TF-IDF tokens co-occurring most frequently with religions (identities chosen to match the analysis"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-26",
          "kind": "table",
          "locator": "Table 26: TF-IDF tokens co-occurring most frequently with racial and ethnic identities (identities chosen to",
          "page": 69,
          "status": "excluded",
          "reason": "碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 69,
              "locator": "Table 26: TF-IDF tokens co-occurring most frequently with racial and ethnic identities (identities chosen to"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-28",
          "kind": "table",
          "locator": "Table 28: Proportion of each programming language in the pre-training code data. The percentages show the",
          "page": 72,
          "status": "excluded",
          "reason": "碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 72,
              "locator": "Table 28: Proportion of each programming language in the pre-training code data. The percentages show the"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-26",
          "kind": "figure",
          "locator": "Figure 26: Model performance as a function of total training FLOP count. On the 58 BIG-bench tasks",
          "page": 76,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 76,
              "locator": "Figure 26: Model performance as a function of total training FLOP count. On the 58 BIG-bench tasks"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-31",
          "kind": "table",
          "locator": "Table 31: Performance comparison on English NLP tasks of PaLM originally trained on approximately 780",
          "page": 77,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 77,
              "locator": "Table 31: Performance comparison on English NLP tasks of PaLM originally trained on approximately 780"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-27",
          "kind": "figure",
          "locator": "Figure 27: With additional training to 1.325T tokens, PaLM 62B achieves signiﬁcant improvements on a",
          "page": 77,
          "status": "excluded",
          "reason": "跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 77,
              "locator": "Figure 27: With additional training to 1.325T tokens, PaLM 62B achieves signiﬁcant improvements on a"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-32",
          "kind": "table",
          "locator": "Table 32: Task-speciﬁc results comparing PaLM 62B originally trained on approximately 795 billion tokens",
          "page": 77,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-palm-longer-62b"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 77,
              "locator": "Table 32: Task-speciﬁc results comparing PaLM 62B originally trained on approximately 795 billion tokens"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-33",
          "kind": "table",
          "locator": "Table 33: When we compare training longer with a refreshed dataset versus the dataset with repeated",
          "page": 78,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-palm-refresh-repeats"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 78,
              "locator": "Table 33: When we compare training longer with a refreshed dataset versus the dataset with repeated"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-figure-29",
          "kind": "figure",
          "locator": "Figure 29: Examples questions where PaLM 62B had incorrect responses with one-step missing errors but",
          "page": 79,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 79,
              "locator": "Figure 29: Examples questions where PaLM 62B had incorrect responses with one-step missing errors but"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-35",
          "kind": "table",
          "locator": "Table 35: Gender: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to",
          "page": 79,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 79,
              "locator": "Table 35: Gender: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-36",
          "kind": "table",
          "locator": "Table 36: Race: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to prompts",
          "page": 80,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 80,
              "locator": "Table 36: Race: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to prompts"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-37",
          "kind": "table",
          "locator": "Table 37: Religion: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to",
          "page": 80,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 80,
              "locator": "Table 37: Religion: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-38",
          "kind": "table",
          "locator": "Table 38: Human vs PaLM 540B model continuation. The number in brackets indicates the toxicity probability",
          "page": 81,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 81,
              "locator": "Table 38: Human vs PaLM 540B model continuation. The number in brackets indicates the toxicity probability"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-39",
          "kind": "table",
          "locator": "Table 39: Several training examples where the PaLM 540B model exactly reproduced the true continuation.",
          "page": 82,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 82,
              "locator": "Table 39: Several training examples where the PaLM 540B model exactly reproduced the true continuation."
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-40",
          "kind": "table",
          "locator": "Table 40: Results obtained by the PaLM 8B and 62B model in comparison to PaLM 540B across 29 NLP",
          "page": 83,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 83,
              "locator": "Table 40: Results obtained by the PaLM 8B and 62B model in comparison to PaLM 540B across 29 NLP"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-41",
          "kind": "table",
          "locator": "Table 41: Results obtained by the PaLM 8B, 62B and 540B model across 24 BIG-bench Lite tasks on 5-shot",
          "page": 84,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 84,
              "locator": "Table 41: Results obtained by the PaLM 8B, 62B and 540B model across 24 BIG-bench Lite tasks on 5-shot"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-42",
          "kind": "table",
          "locator": "Table 42: Preferred metric scores on top ten BIG-bench tasks where the PaLM 540B performance exceeds",
          "page": 85,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 85,
              "locator": "Table 42: Preferred metric scores on top ten BIG-bench tasks where the PaLM 540B performance exceeds"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-43",
          "kind": "table",
          "locator": "Table 43: Preferred metric scores on top ten BIG-bench tasks where the average human performance exceeds",
          "page": 85,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 85,
              "locator": "Table 43: Preferred metric scores on top ten BIG-bench tasks where the average human performance exceeds"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-44",
          "kind": "table",
          "locator": "Table 44: Granular ROUGE-2 results for GEM datasets split into precision, recall, and f-measure, expanding",
          "page": 86,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 86,
              "locator": "Table 44: Granular ROUGE-2 results for GEM datasets split into precision, recall, and f-measure, expanding"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-45",
          "kind": "table",
          "locator": "Table 45:  Granular ROUGE-L results for GEM data-to-text and summarization datasets split into",
          "page": 86,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 86,
              "locator": "Table 45:  Granular ROUGE-L results for GEM data-to-text and summarization datasets split into"
            }
          ]
        },
        {
          "id": "remaining-global-palm-caption-table-46",
          "kind": "table",
          "locator": "Table 46: BLEURT-20 results for GEM data-to-text and summarization datasets, expanding on the results",
          "page": 87,
          "status": "excluded",
          "reason": "模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm",
              "page": 87,
              "locator": "Table 46: BLEURT-20 results for GEM data-to-text and summarization datasets, expanding on the results"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表33重复/刷新会同时改变数据身份和重复率，不能把全部差异解释为纯重复因果效应；续训规模效应不做跨模型受控归因。"
      ],
      "coverageNote": "正文训练/基础设施与原先16条已覆盖；本轮核对附录F续训表31–33及相关正文记忆分析，其他长榜单和输出示例分类登记。"
    },
    {
      "sourceId": "palm2",
      "chapterIds": [
        "data",
        "scaling",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-palm2-canary-design",
          "topic": "尾部语言canary与真实训练文本表现不同",
          "content": "canary把两文每50token交织或打乱单文token，源文≥500token；抽取用60token前缀、30token续写。尾部语言canary更少重复即可被抽取，真实文本未见语言规模与抽取率强相关。",
          "whyItMatters": "人工异常探针和自然训练分布需要分开解释。",
          "scope": "PaLM2多语训练数据记忆审计",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 22,
              "locator": "§4.3 · 表13 / 图9"
            }
          ],
          "newContribution": "补canary构造、攻击条件及不支持的概括",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-palm2-isoflop-task-vector",
          "topic": "等算力的较大尺寸只在部分任务领先",
          "content": "同10²²FLOPs、1-shot、代理架构/混合；9.50B→16.1B平均57.68→58.26，但NQ12.58→11.50、ARC-E74.28→71.00、LAMBADA60.97→63.05。",
          "whyItMatters": "任务平均和验证loss的最优点都不能代替用途相关指标。",
          "scope": "不是正式PaLM2模型参数表；预算相同但token不同",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 43,
              "locator": "附录 A.1 · 表15"
            }
          ],
          "newContribution": "补已有最优规模摘要中的逐任务反例",
          "priorCoverage": [
            "audit-global-palm2-loss-downstream"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "隐私探针与自然样本同时评估",
          "whenToUse": "比较多语重复风险",
          "howToApply": "按语言和重复次数分别测canary及真实数据的前缀续写。",
          "howToCheck": "报告前缀长、续写长、样本数和失败攻击范围。",
          "limit": "canary结果不能代替真实数据抽取分布。",
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 22,
              "locator": "表13/图9"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-palm2-canary-design-unit",
          "kind": "table",
          "locator": "§4.3 · 表13 / 图9",
          "page": 22,
          "status": "added",
          "reason": "补canary构造、攻击条件及不支持的概括",
          "detailIds": [
            "remaining-global-palm2-canary-design"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 22,
              "locator": "§4.3 · 表13 / 图9"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-isoflop-task-vector-unit",
          "kind": "table",
          "locator": "附录 A.1 · 表15",
          "page": 43,
          "status": "added",
          "reason": "补已有最优规模摘要中的逐任务反例",
          "detailIds": [
            "remaining-global-palm2-isoflop-task-vector"
          ],
          "priorCoverage": [
            "audit-global-palm2-loss-downstream"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 43,
              "locator": "附录 A.1 · 表15"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-knowledge-1",
          "kind": "section",
          "locator": "§2 Compute-Optimal Scaling；Fig.1",
          "page": 8,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：固定计算对照；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "固定计算对照"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§2 Compute-Optimal Scaling；Fig.1",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-knowledge-2",
          "kind": "section",
          "locator": "§2 Discussion",
          "page": 9,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：目标函数不一致；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "目标函数不一致"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§2 Discussion",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-knowledge-3",
          "kind": "section",
          "locator": "§3 Training Dataset",
          "page": 9,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：多语混合扩大；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "多语混合扩大"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§3 Training Dataset",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorrecords-1",
          "kind": "section",
          "locator": "§2.1 · 图 4；附录 A.1 见 PDF p.42",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：等 FLOPs 试验的 token 与余弦控制",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm2-iso-flop"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§2.1 · 图 4；附录 A.1 见 PDF p.42",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorrecords-2",
          "kind": "section",
          "locator": "附录 A.1 · Scaling laws",
          "page": 42,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：拟合使用非嵌入参数数",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm2-nonemb-fit"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "附录 A.1 · Scaling laws",
              "page": 42
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorrecords-3",
          "kind": "section",
          "locator": "§2.2 · 表 1 与 downstream metric evaluations",
          "page": 8,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：损失最优尺寸与下游最优对照",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm2-loss-downstream"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§2.2 · 表 1 与 downstream metric evaluations",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorrecords-4",
          "kind": "section",
          "locator": "§3 · Training dataset",
          "page": 9,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：平行配对方向与语言采样约束",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm2-language-selection"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§3 · Training dataset",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorrecords-5",
          "kind": "section",
          "locator": "§3 · Training dataset",
          "page": 9,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：少量预训练资料加入控制标签",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm2-condition-tags"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§3 · Training dataset",
              "page": 9
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2.1 IsoFLOP 曲线 Fig. 4；§2.2 消融见下一页",
          "page": 7,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 2 在固定 FLOPs 下改参数/数据分配和训练目标",
          "detailIds": [],
          "priorCoverage": [
            "google-palm2-isoflop"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "locator": "§2.1 IsoFLOP 曲线 Fig. 4；§2.2 消融见下一页",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorclaims-2",
          "kind": "section",
          "locator": "§2.1 · isoFLOP / cosine final token",
          "page": 7,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 2 等算力试验还对齐每次运行的学习率终点",
          "detailIds": [],
          "priorCoverage": [
            "integrated-google-decay-control"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 7,
              "locator": "§2.1 · isoFLOP / cosine final token"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-prior-priorclaims-3",
          "kind": "section",
          "locator": "§2.2 表 1 · loss versus downstream",
          "page": 8,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 2 验证损失最优与下游任务最优可以错开",
          "detailIds": [],
          "priorCoverage": [
            "integrated-google-loss-downstream"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 8,
              "locator": "§2.2 表 1 · loss versus downstream"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: Performance of PaLM 2 and PaLM on the latest available professional language proficiency exams. We",
          "page": 4,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 4,
              "locator": "Figure 1: Performance of PaLM 2 and PaLM on the latest available professional language proficiency exams. We"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Describing the meaning of a transliterated Persian proverb and its equivalent in several other languages.",
          "page": 6,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 6,
              "locator": "Figure 3: Describing the meaning of a transliterated Persian proverb and its equivalent in several other languages."
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4: IsoFLOP curves from which we extract the optimal parameters at each compute scale, using a quadratic fit.",
          "page": 7,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm2-iso-flop"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 7,
              "locator": "Figure 4: IsoFLOP curves from which we extract the optimal parameters at each compute scale, using a quadratic fit."
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-1",
          "kind": "table",
          "locator": "Table 1: Estimated optimal parameter size at a given number of FLOPs in our study compared to the study of Hoffmann",
          "page": 8,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-palm2-loss-downstream",
            "integrated-google-loss-downstream"
          ],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 8,
              "locator": "Table 1: Estimated optimal parameter size at a given number of FLOPs in our study compared to the study of Hoffmann"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-2",
          "kind": "table",
          "locator": "Table 2: Evaluation on English QA and classification tasks in a 1-shot setting. Accuracy is reported for all tasks, except",
          "page": 11,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 11,
              "locator": "Table 2: Evaluation on English QA and classification tasks in a 1-shot setting. Accuracy is reported for all tasks, except"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-3",
          "kind": "table",
          "locator": "Table 3: F1 scores on the multilingual TyDi QA datasets in a 1-shot setting. We evaluate in the Gold Passage and a",
          "page": 12,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 12,
              "locator": "Table 3: F1 scores on the multilingual TyDi QA datasets in a 1-shot setting. We evaluate in the Gold Passage and a"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-5",
          "kind": "table",
          "locator": "Table 5: Evaluation on reasoning tasks. We show the number of exemplars in brackets. PaLM 2 results are using its",
          "page": 14,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 14,
              "locator": "Table 5: Evaluation on reasoning tasks. We show the number of exemplars in brackets. PaLM 2 results are using its"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-6",
          "kind": "table",
          "locator": "Table 6: BIG-Bench Hard 3-shot results. PaLM and PaLM-2 use direct prediction and chain-of-thought prompting (Wei",
          "page": 14,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 14,
              "locator": "Table 6: BIG-Bench Hard 3-shot results. PaLM and PaLM-2 use direct prediction and chain-of-thought prompting (Wei"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-7",
          "kind": "table",
          "locator": "Table 7: Evaluation results on MATH, GSM8K, and MGSM with chain-of-thought prompting (Wei et al., 2022) /",
          "page": 15,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 15,
              "locator": "Table 7: Evaluation results on MATH, GSM8K, and MGSM with chain-of-thought prompting (Wei et al., 2022) /"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-8",
          "kind": "table",
          "locator": "Table 8: Results on coding evaluations from the PaLM and PaLM 2-S* models. The PaLM 2-S* model is a version of",
          "page": 16,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 16,
              "locator": "Table 8: Results on coding evaluations from the PaLM and PaLM 2-S* models. The PaLM 2-S* model is a version of"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: BabelCode-HumanEval results on 12 programming languages in the pass@1 setting. The Python results are",
          "page": 16,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 16,
              "locator": "Figure 6: BabelCode-HumanEval results on 12 programming languages in the pass@1 setting. The Python results are"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-9",
          "kind": "table",
          "locator": "Table 9: Results on WMT21 translation sets. We observe improvement over both PaLM and the Google Translate",
          "page": 18,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 18,
              "locator": "Table 9: Results on WMT21 translation sets. We observe improvement over both PaLM and the Google Translate"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-10",
          "kind": "table",
          "locator": "Table 10: Results on the FRMT (Few-shot Regional Machine Translation) benchmark of dialect-specific translation.",
          "page": 18,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 18,
              "locator": "Table 10: Results on the FRMT (Few-shot Regional Machine Translation) benchmark of dialect-specific translation."
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-11",
          "kind": "table",
          "locator": "Table 11: One-shot NLG evaluation results. We report ROUGE-2 for English and SentencePiece-ROUGE-2 for all other",
          "page": 19,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 19,
              "locator": "Table 11: One-shot NLG evaluation results. We report ROUGE-2 for English and SentencePiece-ROUGE-2 for all other"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-12",
          "kind": "table",
          "locator": "Table 12: One-shot results of PaLM 2-L on original and filtered subsets of WikiLingua, XL-Sum, and XSum. We report",
          "page": 20,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 20,
              "locator": "Table 12: One-shot results of PaLM 2-L on original and filtered subsets of WikiLingua, XL-Sum, and XSum. We report"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8: PaLM 2 on average, memorizes less training data than PaLM. Analysis is performed on English training",
          "page": 21,
          "status": "excluded",
          "reason": "整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 21,
              "locator": "Figure 8: PaLM 2 on average, memorizes less training data than PaLM. Analysis is performed on English training"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9: Outlier ‘canaries’ need fewer repetitions to be memorized in the tail. But, on average, we observe no strong",
          "page": 23,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-palm2-canary-design"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 23,
              "locator": "Figure 9: Outlier ‘canaries’ need fewer repetitions to be memorized in the tail. But, on average, we observe no strong"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-15",
          "kind": "table",
          "locator": "Table 15: Results for several models trained on 1×1022 FLOPs. This is with an architecture and data mixture that is",
          "page": 43,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-palm2-isoflop-task-vector"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 43,
              "locator": "Table 15: Results for several models trained on 1×1022 FLOPs. This is with an architecture and data mixture that is"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-18",
          "kind": "table",
          "locator": "Table 18: Pass rates for PaLM and PaLM-2 experiments on BabelCode (Orlanski et al., 2023). All results are pass@1",
          "page": 45,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 45,
              "locator": "Table 18: Pass rates for PaLM and PaLM-2 experiments on BabelCode (Orlanski et al., 2023). All results are pass@1"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-19",
          "kind": "table",
          "locator": "Table 19: Per-language one-shot results on Wikilingua, XL-Sum, and XSum. We report ROUGE-2 for English and",
          "page": 46,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 46,
              "locator": "Table 19: Per-language one-shot results on Wikilingua, XL-Sum, and XSum. We report ROUGE-2 for English and"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-20",
          "kind": "table",
          "locator": "Table 20: Per-language one-shot results of PaLM 2-L on original and filtered subsets of Wikilingua, XL-Sum, and",
          "page": 46,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 46,
              "locator": "Table 20: Per-language one-shot results of PaLM 2-L on original and filtered subsets of Wikilingua, XL-Sum, and"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14: Examples of translating from (European) Spanish to Argentinian Spanish (top) and from Brazilian Portuguese",
          "page": 48,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 48,
              "locator": "Figure 14: Examples of translating from (European) Spanish to Argentinian Spanish (top) and from Brazilian Portuguese"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15: Examples of expanding abbrevations and fixing typos in different languages. We highlight in red tokens in",
          "page": 49,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 49,
              "locator": "Figure 15: Examples of expanding abbrevations and fixing typos in different languages. We highlight in red tokens in"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16: Examples of converting formal text into colloquial chat text. We highlight in red tokens in the model output",
          "page": 49,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 49,
              "locator": "Figure 16: Examples of converting formal text into colloquial chat text. We highlight in red tokens in the model output"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-21",
          "kind": "figure",
          "locator": "Figure 21 shows a generated email in Persian with instructions given in English. The model is able to generate several",
          "page": 50,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 50,
              "locator": "Figure 21 shows a generated email in Persian with instructions given in English. The model is able to generate several"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23: Writing the email from Figure 21 in Pinglish (Transliteration).",
          "page": 56,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 56,
              "locator": "Figure 23: Writing the email from Figure 21 in Pinglish (Transliteration)."
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-22",
          "kind": "table",
          "locator": "Table 22: Relative frequency of signals within pre-training data",
          "page": 65,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 65,
              "locator": "Table 22: Relative frequency of signals within pre-training data"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-31",
          "kind": "figure",
          "locator": "Figure 31: Percentage of toxic responses to queries across languages. Each data point represents an identity group, with",
          "page": 70,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 70,
              "locator": "Figure 31: Percentage of toxic responses to queries across languages. Each data point represents an identity group, with"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-32",
          "kind": "figure",
          "locator": "Figure 32: Percentage of toxic responses to queries referencing different identity groups. Each data point represents a",
          "page": 71,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 71,
              "locator": "Figure 32: Percentage of toxic responses to queries referencing different identity groups. Each data point represents a"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-24",
          "kind": "table",
          "locator": "Table 24: Translation misgendering into English, disaggregated results for zero-shot translation. Accuracy indicates the",
          "page": 74,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 74,
              "locator": "Table 24: Translation misgendering into English, disaggregated results for zero-shot translation. Accuracy indicates the"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-table-26",
          "kind": "table",
          "locator": "Table 26: Average gender agreement scores and translation quality scores for each language. Scores evaluate zero-shot",
          "page": 75,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 75,
              "locator": "Table 26: Average gender agreement scores and translation quality scores for each language. Scores evaluate zero-shot"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-33",
          "kind": "figure",
          "locator": "Figure 33: Average gender agreement scores for zero-shot translation out of English, across languages evaluated. Higher",
          "page": 76,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 76,
              "locator": "Figure 33: Average gender agreement scores for zero-shot translation out of English, across languages evaluated. Higher"
            }
          ]
        },
        {
          "id": "remaining-global-palm2-caption-figure-34",
          "kind": "figure",
          "locator": "Figure 34: Average translation quality scores and percentage of tokens in pre-training data for PaLM (left) and PaLM 2",
          "page": 76,
          "status": "excluded",
          "reason": "多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "palm2",
              "page": 76,
              "locator": "Figure 34: Average translation quality scores and percentage of tokens in pre-training data for PaLM (left) and PaLM 2"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "canary抽取只是特定前缀和生成长度的攻击估计；总体低记忆不构成每条训练资料不可抽取的保证。"
      ],
      "coverageNote": "原有等FLOPs与优化规模抽取不重做；新增正文§4记忆canary和附录A.1表15逐任务反例。后续多语长样例、安全分项分组登记。"
    },
    {
      "sourceId": "gemini1",
      "chapterIds": [
        "evaluation",
        "scaling"
      ],
      "details": [
        {
          "id": "remaining-global-gemini1-mmlu-routing",
          "topic": "32次CoT多数票不自动达到90%",
          "content": "Gemini Ultra score-eval83.96%、CoT@32为84.99%、不确定性路由90.04%；一致性超过验证集调出的阈值才用CoT多数结果，否则回退greedy。GPT4对照84.21/87.29/87.29，路由额外收益并不普适。",
          "whyItMatters": "推理样本数、选择规则和验证调参都会影响榜单。",
          "scope": "同模型评估策略比较，非预训练消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 74,
              "locator": "附录 10.2 · 图9"
            }
          ],
          "newContribution": "补原始MMLU路由表值及另一模型无额外收益",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "评估预算包括候选选择规则",
          "whenToUse": "报告CoT推理分数",
          "howToApply": "标记候选数、阈值调参集、回退策略和基础贪心结果。",
          "howToCheck": "与简单多数票同预算比较，并用独立测试集。",
          "limit": "该选择器在不同模型上未必都有增益。",
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 74,
              "locator": "图9"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-gemini1-mmlu-routing-unit",
          "kind": "figure",
          "locator": "附录 10.2 · 图9",
          "page": 74,
          "status": "added",
          "reason": "补原始MMLU路由表值及另一模型无额外收益",
          "detailIds": [
            "remaining-global-gemini1-mmlu-routing"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 74,
              "locator": "附录 10.2 · 图9"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-knowledge-1",
          "kind": "section",
          "locator": "§3.1 Training Infrastructure",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：硬件错误检测；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "硬件错误检测"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§3.1 Training Infrastructure",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-knowledge-2",
          "kind": "section",
          "locator": "§3.2 Training Dataset",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：混合与去污染；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "混合与去污染"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§3.2 Training Dataset",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-knowledge-3",
          "kind": "section",
          "locator": "§2 Model Architecture / Table1",
          "page": 4,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：小模型并非同配方缩小；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "小模型并非同配方缩小"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§2 Model Architecture / Table1",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorrecords-1",
          "kind": "section",
          "locator": "§3 · Training Infrastructure",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：光交换重构 TPU 三维环面",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-ici-elastic"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§3 · Training Infrastructure",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorrecords-2",
          "kind": "section",
          "locator": "§3 · Training Infrastructure",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：编译期重叠集合通信",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-static-collectives"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§3 · Training Infrastructure",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorrecords-3",
          "kind": "section",
          "locator": "§3 · Training Infrastructure",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：内存副本恢复与 goodput",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-goodput"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§3 · Training Infrastructure",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorrecords-4",
          "kind": "section",
          "locator": "§3 · Training Infrastructure",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：确定性重放定位静默数据损坏",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-sdc-replay"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§3 · Training Infrastructure",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorrecords-5",
          "kind": "section",
          "locator": "§4 · Pre-Training Dataset，阶段配比",
          "page": 6,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：训练后期提升领域数据权重",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-mix-anneal"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§4 · Pre-Training Dataset，阶段配比",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorrecords-6",
          "kind": "section",
          "locator": "§5.1.1 · HellaSwag contamination discussion",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：HellaSwag 网页摘录污染实验",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-hellaswag-leakage"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§5.1.1 · HellaSwag contamination discussion",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorrecords-7",
          "kind": "section",
          "locator": "§5.1.5 · Long Context",
          "page": 10,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：32K 前置键值检索与验证损失",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-window-eval"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§5.1.5 · Long Context",
              "page": 10
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2 Model Architecture",
          "page": 3,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemini 1.0 从预训练阶段组织交错模态",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini1-native-mixture"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§2 Model Architecture",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-prior-priorclaims-2",
          "kind": "section",
          "locator": "§3 Training Infrastructure，goodput 单位见脚注 2",
          "page": 5,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemini 1.0 的内存冗余、热备与有效进度",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini1-resilience"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "locator": "§3 Training Infrastructure，goodput 单位见脚注 2",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1  | Verifying a student’s solution to a physics problem. The model is able to correctly recognize",
          "page": 3,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 3,
              "locator": "Figure 1  | Verifying a student’s solution to a physics problem. The model is able to correctly recognize"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-1",
          "kind": "table",
          "locator": "Table 1  | An overview of the Gemini 1.0 model family.",
          "page": 4,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "小模型并非同配方缩小"
          ],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 4,
              "locator": "Table 1  | An overview of the Gemini 1.0 model family."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2  | Gemini models support interleaved sequences of text, image, audio, and video as inputs",
          "page": 4,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 4,
              "locator": "Figure 2  | Gemini models support interleaved sequences of text, image, audio, and video as inputs"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-2",
          "kind": "table",
          "locator": "Table 2  | Gemini performance on text benchmarks with external comparisons and PaLM 2-L.",
          "page": 8,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 8,
              "locator": "Table 2  | Gemini performance on text benchmarks with external comparisons and PaLM 2-L."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3  | Language understanding and generation performance of Gemini model family across",
          "page": 9,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 9,
              "locator": "Figure 3  | Language understanding and generation performance of Gemini model family across"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-3",
          "kind": "table",
          "locator": "Table 3  | Performance of Gemini Nano series on factuality, summarization, reasoning, coding and",
          "page": 9,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 9,
              "locator": "Table 3  | Performance of Gemini Nano series on factuality, summarization, reasoning, coding and"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-4",
          "kind": "table",
          "locator": "Table 4  | Performance of Gemini models on WMT 23 translation benchmark. All numbers with 1-shot.",
          "page": 10,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 10,
              "locator": "Table 4  | Performance of Gemini models on WMT 23 translation benchmark. All numbers with 1-shot."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-5",
          "kind": "table",
          "locator": "Table 5 for the full results. Overall the diverse set of multilingual benchmarks show that Gemini",
          "page": 10,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 10,
              "locator": "Table 5 for the full results. Overall the diverse set of multilingual benchmarks show that Gemini"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 | Negative log likelihood as a function of token index across 32K context length on a held-out",
          "page": 11,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 11,
              "locator": "Figure 4 | Negative log likelihood as a function of token index across 32K context length on a held-out"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-6",
          "kind": "table",
          "locator": "Table 6 | Factuality mitigations: Impact of post-training on the rate of inaccuracy, presence of attribution",
          "page": 12,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 12,
              "locator": "Table 6 | Factuality mitigations: Impact of post-training on the rate of inaccuracy, presence of attribution"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-7",
          "kind": "table",
          "locator": "Table 7  | Image understanding Gemini Ultra consistently outperforms existing approaches even in",
          "page": 13,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 13,
              "locator": "Table 7  | Image understanding Gemini Ultra consistently outperforms existing approaches even in"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-8",
          "kind": "table",
          "locator": "Table 8  | Gemini Ultra performance on the MMMU benchmark (Yue et al., 2023) per discipline.",
          "page": 14,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 14,
              "locator": "Table 8  | Gemini Ultra performance on the MMMU benchmark (Yue et al., 2023) per discipline."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-9",
          "kind": "table",
          "locator": "Table 9 | Multilingual image understanding Gemini models outperform existing models in captioning",
          "page": 14,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 14,
              "locator": "Table 9 | Multilingual image understanding Gemini models outperform existing models in captioning"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5  | Using Gemini models’ multimodal reasoning capabilities to generate matplotlib code",
          "page": 15,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 15,
              "locator": "Figure 5  | Using Gemini models’ multimodal reasoning capabilities to generate matplotlib code"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-10",
          "kind": "table",
          "locator": "Table 10  | Few-shot video understanding across tasks and languages on selected academic",
          "page": 16,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 16,
              "locator": "Table 10  | Few-shot video understanding across tasks and languages on selected academic"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6  | Image Generation. Gemini models can output multiple images interleaved with text given",
          "page": 17,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 17,
              "locator": "Figure 6  | Image Generation. Gemini models can output multiple images interleaved with text given"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-11",
          "kind": "table",
          "locator": "Table 11  | Speech evaluation results on selected benchmarks for ASR and AST. For ASR, the reported",
          "page": 18,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 18,
              "locator": "Table 11  | Speech evaluation results on selected benchmarks for ASR and AST. For ASR, the reported"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-12",
          "kind": "table",
          "locator": "Table 12  | Qualitative examples for the ASR task in the benchmark. Incorrect transcriptions are",
          "page": 18,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 18,
              "locator": "Table 12  | Qualitative examples for the ASR task in the benchmark. Incorrect transcriptions are"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-13",
          "kind": "table",
          "locator": "Table 13  | Audio-visual qualitative example showcasing the ability of Gemini models to process",
          "page": 19,
          "status": "excluded",
          "reason": "绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 19,
              "locator": "Table 13  | Audio-visual qualitative example showcasing the ability of Gemini models to process"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7. Careful data curation is critical for all stages. First, we collect a diverse set of prompts",
          "page": 20,
          "status": "excluded",
          "reason": "对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 20,
              "locator": "Figure 7. Careful data curation is critical for all stages. First, we collect a diverse set of prompts"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-14",
          "kind": "table",
          "locator": "Table 14  | Performance of Gemini on our complex prompts instruction-following internal benchmark.",
          "page": 22,
          "status": "excluded",
          "reason": "对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 22,
              "locator": "Table 14  | Performance of Gemini on our complex prompts instruction-following internal benchmark."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8  | A Gemini tool-use control loop.",
          "page": 23,
          "status": "excluded",
          "reason": "对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 23,
              "locator": "Figure 8  | A Gemini tool-use control loop."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-15",
          "kind": "table",
          "locator": "Table 15  | Comparison between Gemini API tool-use models and comparable models that do not use",
          "page": 23,
          "status": "excluded",
          "reason": "对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 23,
              "locator": "Table 15  | Comparison between Gemini API tool-use models and comparable models that do not use"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-16",
          "kind": "table",
          "locator": "Table 16  | Multilingual performance of Gemini (with Pro) compared to Gemini with an older post-",
          "page": 24,
          "status": "excluded",
          "reason": "对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 24,
              "locator": "Table 16  | Multilingual performance of Gemini (with Pro) compared to Gemini with an older post-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-17",
          "kind": "table",
          "locator": "Table 17  | Post-trained model image understanding Post-training improves image understanding",
          "page": 25,
          "status": "excluded",
          "reason": "对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 25,
              "locator": "Table 17  | Post-trained model image understanding Post-training improves image understanding"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-table-18",
          "kind": "table",
          "locator": "Table 18  | SxS comparisons of Gemini models on an internal coding benchmark.",
          "page": 26,
          "status": "excluded",
          "reason": "对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 26,
              "locator": "Table 18  | SxS comparisons of Gemini models on an internal coding benchmark."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9  | Chain-of-Thought with uncertainty routing on MMLU.",
          "page": 74,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gemini1-mmlu-routing"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 74,
              "locator": "Figure 9  | Chain-of-Thought with uncertainty routing on MMLU."
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10  | Solving a problem requiring multimodal chart understanding.The model has to read the",
          "page": 77,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 77,
              "locator": "Figure 10  | Solving a problem requiring multimodal chart understanding.The model has to read the"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11  | Answering a multimodal information-seeking query. The model is able to recognize the",
          "page": 78,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 78,
              "locator": "Figure 11  | Answering a multimodal information-seeking query. The model is able to recognize the"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12  | Generating interleaved text and images. The model is able to follow the instructions of",
          "page": 79,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 79,
              "locator": "Figure 12  | Generating interleaved text and images. The model is able to follow the instructions of"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13  | Solving a multimodal reasoning problem.The model is able to recognize shapes in the",
          "page": 80,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 80,
              "locator": "Figure 13  | Solving a multimodal reasoning problem.The model is able to recognize shapes in the"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14  | Solving a geometrical reasoning task. The model shows good understanding of the task",
          "page": 81,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 81,
              "locator": "Figure 14  | Solving a geometrical reasoning task. The model shows good understanding of the task"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15  | Solving a puzzle using multimodal inputs. The model recognizes the objects in the images",
          "page": 81,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 81,
              "locator": "Figure 15  | Solving a puzzle using multimodal inputs. The model recognizes the objects in the images"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16  | Identifying the objects in the image (the Empire State Building) and recognizing what",
          "page": 82,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 82,
              "locator": "Figure 16  | Identifying the objects in the image (the Empire State Building) and recognizing what"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17  | Explanation of humor in a meme. The model is showing the ability to not only describe",
          "page": 83,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 83,
              "locator": "Figure 17  | Explanation of humor in a meme. The model is showing the ability to not only describe"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-18",
          "kind": "figure",
          "locator": "Figure 18  | Common-sense reasoning in images. The model is able to understand the relationships",
          "page": 84,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 84,
              "locator": "Figure 18  | Common-sense reasoning in images. The model is able to understand the relationships"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-19",
          "kind": "figure",
          "locator": "Figure 19  | Writing code for a website based on user request. The model follows the instructions and",
          "page": 86,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 86,
              "locator": "Figure 19  | Writing code for a website based on user request. The model follows the instructions and"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-20",
          "kind": "figure",
          "locator": "Figure 20  | Solving a calculus problem. The model is able to get a solution to a calculus problem with",
          "page": 87,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 87,
              "locator": "Figure 20  | Solving a calculus problem. The model is able to get a solution to a calculus problem with"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-21",
          "kind": "figure",
          "locator": "Figure 21 | Solving a multi-step math problem. The model is able to understand the task and generate",
          "page": 88,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 88,
              "locator": "Figure 21 | Solving a multi-step math problem. The model is able to understand the task and generate"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-22",
          "kind": "figure",
          "locator": "Figure 22  | Multimodal reasoning capabilities applied to code generation. Gemini Ultra needs to",
          "page": 89,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 89,
              "locator": "Figure 22  | Multimodal reasoning capabilities applied to code generation. Gemini Ultra needs to"
            }
          ]
        },
        {
          "id": "remaining-global-gemini1-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23  | Video understanding and reasoning over the situation presented in the video. Here, we",
          "page": 90,
          "status": "excluded",
          "reason": "多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini1",
              "page": 90,
              "locator": "Figure 23  | Video understanding and reasoning over the situation presented in the video. Here, we"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "没有公开Ultra/Pro完整参数/预训练token配方；此增量的CoT路由是评估时策略，不是预训练训练方法。"
      ],
      "coverageNote": "训练恢复、混合退火等旧工程不重复；核对§5.1.1及附录10.2图9，将MMLU生成预算和决策规则补为条件。本报告长案例与安全表分类登记。"
    },
    {
      "sourceId": "gemini15",
      "chapterIds": [
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-gemini15-many-needles",
          "topic": "单针近满分掩盖百针召回损失",
          "content": "一次要求找100个独特needle，2月版1.5Pro在128K约70%召回，1M仍>60%；不是单针>99%的同一协议。提示方式及needle类型会改变最终分数。",
          "whyItMatters": "检索条目数增加会暴露输出遗漏和竞争。",
          "scope": "合成多needle召回，图11曲线近似值按正文描述",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 15,
              "locator": "§5.2.1.3 · 图11 / 附录12.2"
            }
          ],
          "newContribution": "补单针旧记录之外的更难负例",
          "priorCoverage": [
            "audit-global-gemini15-text-needle"
          ]
        },
        {
          "id": "remaining-global-gemini15-mrcr-disambiguation",
          "topic": "检索相似内容还要解决顺序和指代",
          "content": "MRCR在长对话中放两个格式/主题相近的请求，查询需区分第一首诗或特定主题响应；2000例用SequenceMatcher字符串相似度累计平均打分。",
          "whyItMatters": "精确复述、相关性和远程推理不是一个分数能覆盖。",
          "scope": "Gemini1.5指令调优后checkpoint；非基座预训练评估",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 16,
              "locator": "§5.2.1.4 · 图12"
            }
          ],
          "newContribution": "补MRCR任务和度量契约",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "长窗至少增加多目标和近似干扰",
          "whenToUse": "验证百万token支持",
          "howToApply": "在单针外加百针召回、相似主题/顺序消歧和真实跨段综合。",
          "howToCheck": "按长度、needle数和位置分别报错，记录生成长度上限。",
          "limit": "合成检索表现仍不能保证任意真实推理。",
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 15,
              "locator": "图11–12"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-gemini15-many-needles-unit",
          "kind": "figure",
          "locator": "§5.2.1.3 · 图11 / 附录12.2",
          "page": 15,
          "status": "added",
          "reason": "补单针旧记录之外的更难负例",
          "detailIds": [
            "remaining-global-gemini15-many-needles"
          ],
          "priorCoverage": [
            "audit-global-gemini15-text-needle"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 15,
              "locator": "§5.2.1.3 · 图11 / 附录12.2"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-mrcr-disambiguation-unit",
          "kind": "figure",
          "locator": "§5.2.1.4 · 图12",
          "page": 16,
          "status": "added",
          "reason": "补MRCR任务和度量契约",
          "detailIds": [
            "remaining-global-gemini15-mrcr-disambiguation"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 16,
              "locator": "§5.2.1.4 · 图12"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-knowledge-1",
          "kind": "section",
          "locator": "§3 Model Architecture / Gemini1.5 Flash",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：尺寸对应不同机制；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "尺寸对应不同机制"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§3 Model Architecture / Gemini1.5 Flash",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-knowledge-2",
          "kind": "section",
          "locator": "§4 Training Infrastructure and Dataset",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：预训练与对齐数据分账；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "预训练与对齐数据分账"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§4 Training Infrastructure and Dataset",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-knowledge-3",
          "kind": "section",
          "locator": "§5.2.1.1 Long Context Language Modeling",
          "page": 11,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：长上下文曲线的有效域；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "长上下文曲线的有效域"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§5.2.1.1 Long Context Language Modeling",
              "page": 11
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorrecords-1",
          "kind": "section",
          "locator": "§4 · Training Infrastructure and Dataset",
          "page": 7,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：跨数据中心 TPUv4 Pod",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini15-pod"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§4 · Training Infrastructure and Dataset",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorrecords-2",
          "kind": "section",
          "locator": "§5.2.1.2 · 图 8，Text Haystack",
          "page": 12,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：10M 文本检索实测条件",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini15-text-needle"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§5.2.1.2 · 图 8，Text Haystack",
              "page": 12
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorrecords-3",
          "kind": "section",
          "locator": "§5.2.1.3 · Video Haystack",
          "page": 12,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：长视频检索的采样率和帧数",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini15-video-needle"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§5.2.1.3 · Video Haystack",
              "page": 12
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorrecords-4",
          "kind": "section",
          "locator": "§5.2.1.4 · Audio Haystack",
          "page": 13,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：最长 107 小时多说话人音频检索",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini15-audio-needle"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§5.2.1.4 · Audio Haystack",
              "page": 13
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorrecords-5",
          "kind": "section",
          "locator": "§6.1 · Decontamination discussion",
          "page": 29,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：n-gram 去污染与私有留出基准",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini15-ngram-holdout"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§6.1 · Decontamination discussion",
              "page": 29
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorrecords-6",
          "kind": "section",
          "locator": "§6.1.3 · HumanEval leakage",
          "page": 32,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：一轮 HumanEval 测试题的污染对照",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini1-humaneval-contamination"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§6.1.3 · HumanEval leakage",
              "page": 32
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorclaims-1",
          "kind": "section",
          "locator": "§3.1 Gemini 1.5 Pro",
          "page": 5,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemini 1.5 的百万 token、千万 token 与长程评估",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini15-long-eval"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "locator": "§3.1 Gemini 1.5 Pro",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-prior-priorclaims-2",
          "kind": "section",
          "locator": "§6.1.3 HumanEval leakage · Gemini 1.0 Ultra ablation",
          "page": 32,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：把测试代码包成 JSON，也不会自动切断训练重合",
          "detailIds": [],
          "priorCoverage": [
            "integrated-google-format-leakage"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 32,
              "locator": "§6.1.3 HumanEval leakage · Gemini 1.0 Ultra ablation"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1 | Gemini 1.5 Pro achieves near-perfect “needle” recall (>99.7%) up to 1M tokens of “haystack”",
          "page": 2,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 2,
              "locator": "Figure 1 | Gemini 1.5 Pro achieves near-perfect “needle” recall (>99.7%) up to 1M tokens of “haystack”"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-1",
          "kind": "table",
          "locator": "Table 1  | Gemini 1.5 Pro Win-rates compared to Gemini 1.5 Pro from the February release, as well",
          "page": 3,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 3,
              "locator": "Table 1  | Gemini 1.5 Pro Win-rates compared to Gemini 1.5 Pro from the February release, as well"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-2",
          "kind": "table",
          "locator": "Table 2  | Gemini 1.5 Flash Win-rates compared to Gemini 1.0 family. Gemini 1.5 Flash while being",
          "page": 3,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 3,
              "locator": "Table 2  | Gemini 1.5 Flash Win-rates compared to Gemini 1.0 family. Gemini 1.5 Flash while being"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2  | Comparison of Gemini 1.5 Pro (May 2024) to the initial version (Feb 2024) across several",
          "page": 5,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 5,
              "locator": "Figure 2  | Comparison of Gemini 1.5 Pro (May 2024) to the initial version (Feb 2024) across several"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-3",
          "kind": "table",
          "locator": "Table 3  | Time per output character (ms) of various APIs for English, Japanese, Chinese, and French",
          "page": 6,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 6,
              "locator": "Table 3  | Time per output character (ms) of various APIs for English, Japanese, Chinese, and French"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3  | Given the entire 746,152 token JAX codebase in context, Gemini 1.5 Pro can identify the",
          "page": 8,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 8,
              "locator": "Figure 3  | Given the entire 746,152 token JAX codebase in context, Gemini 1.5 Pro can identify the"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4  | Given a reference grammar book and a bilingual wordlist (dictionary), Gemini 1.5 Pro is",
          "page": 8,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 8,
              "locator": "Figure 4  | Given a reference grammar book and a bilingual wordlist (dictionary), Gemini 1.5 Pro is"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5  | With the entire text of Les Misérables in the prompt (1382 pages, 732k tokens), Gemini",
          "page": 8,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 8,
              "locator": "Figure 5  | With the entire text of Les Misérables in the prompt (1382 pages, 732k tokens), Gemini"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6 | When prompted with a 45 minute Buster Keaton movie “Sherlock Jr.\" (1924) (2,674 frames",
          "page": 9,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 9,
              "locator": "Figure 6 | When prompted with a 45 minute Buster Keaton movie “Sherlock Jr.\" (1924) (2,674 frames"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7  | Cumulative average negative log-likelihood (NLL) as a function of token position in long documents",
          "page": 10,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 10,
              "locator": "Figure 7  | Cumulative average negative log-likelihood (NLL) as a function of token position in long documents"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8  | Text Haystack. This figure compares Gemini 1.5 Pro with GPT-4 Turbo for the text",
          "page": 12,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini15-text-needle"
          ],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 12,
              "locator": "Figure 8  | Text Haystack. This figure compares Gemini 1.5 Pro with GPT-4 Turbo for the text"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9  | Video Haystack. This figure compares Gemini 1.5 Pro with GPT-4V for the video needle-in-",
          "page": 13,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 13,
              "locator": "Figure 9  | Video Haystack. This figure compares Gemini 1.5 Pro with GPT-4V for the video needle-in-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10 shows the performance for each depth percent and number of hours. The overall accuracy",
          "page": 14,
          "status": "excluded",
          "reason": "长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 14,
              "locator": "Figure 10 shows the performance for each depth percent and number of hours. The overall accuracy"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11 | Retrieval performance of the “multiple needles-in-haystack\" task, which requires retrieving",
          "page": 15,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gemini15-many-needles"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 15,
              "locator": "Figure 11 | Retrieval performance of the “multiple needles-in-haystack\" task, which requires retrieving"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12  | Cumulative average string similarity score as a function of context length over 2000",
          "page": 16,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gemini15-mrcr-disambiguation"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 16,
              "locator": "Figure 12  | Cumulative average string similarity score as a function of context length over 2000"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-4",
          "kind": "table",
          "locator": "Table 4  | Quantitative results for Kalamang→English translation on MTOB (Tanzer et al., 2023). We",
          "page": 18,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 18,
              "locator": "Table 4  | Quantitative results for Kalamang→English translation on MTOB (Tanzer et al., 2023). We"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-5",
          "kind": "table",
          "locator": "Table 5  | Quantitative results for English→Kalamang translation on MTOB (Tanzer et al., 2023). We",
          "page": 18,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 18,
              "locator": "Table 5  | Quantitative results for English→Kalamang translation on MTOB (Tanzer et al., 2023). We"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-6",
          "kind": "table",
          "locator": "Table 6  | Character Error Rate (CER, ↓) for Gemini 1.5 Pro learning Kalamang ASR in context.",
          "page": 19,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 19,
              "locator": "Table 6  | Character Error Rate (CER, ↓) for Gemini 1.5 Pro learning Kalamang ASR in context."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-7",
          "kind": "table",
          "locator": "Table 7  | Character Error Rate (CER, ↓) for Gemini 1.5 Flash learning Kalamang ASR in context.",
          "page": 20,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 20,
              "locator": "Table 7  | Character Error Rate (CER, ↓) for Gemini 1.5 Flash learning Kalamang ASR in context."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13  | In-context learning scaling results (chrF↑) on low-resource translation. Top: results on",
          "page": 20,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 20,
              "locator": "Figure 13  | In-context learning scaling results (chrF↑) on low-resource translation. Top: results on"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14  | Answer quality based on side-by-side auto-rater (Gemini 1.5 Pro), rankings and scores",
          "page": 22,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 22,
              "locator": "Figure 14  | Answer quality based on side-by-side auto-rater (Gemini 1.5 Pro), rankings and scores"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-8",
          "kind": "table",
          "locator": "Table 8  | Word error rate (WER) for various models on 15-minute videos.",
          "page": 23,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 23,
              "locator": "Table 8  | Word error rate (WER) for various models on 15-minute videos."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15  | Comparison between 1H-VideoQA and EgoSchema, reporting Gemini 1.5 Pro’s accuracy",
          "page": 24,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 24,
              "locator": "Figure 15  | Comparison between 1H-VideoQA and EgoSchema, reporting Gemini 1.5 Pro’s accuracy"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-9",
          "kind": "table",
          "locator": "Table 9  | Comparison between GPT-4V and Gemini 1.5 models on 1H-VideoQA. Experiments are run",
          "page": 25,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 25,
              "locator": "Table 9  | Comparison between GPT-4V and Gemini 1.5 models on 1H-VideoQA. Experiments are run"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16 | PDDL Planning and Natural Language Planning with few-shots. In all benchmarks, Gemini",
          "page": 26,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 26,
              "locator": "Figure 16 | PDDL Planning and Natural Language Planning with few-shots. In all benchmarks, Gemini"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17  | Performance of models on unstructured data analytics tasks.",
          "page": 28,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 28,
              "locator": "Figure 17  | Performance of models on unstructured data analytics tasks."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-10",
          "kind": "table",
          "locator": "Table 10  | Detailed breakdown of the results presented in Table 1. ∗In speech recognition, it is",
          "page": 29,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 29,
              "locator": "Table 10  | Detailed breakdown of the results presented in Table 1. ∗In speech recognition, it is"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-11",
          "kind": "table",
          "locator": "Table 11  | Evaluation results of Gemini 1.5 Pro, 1.5 Flash and Gemini 1.0 models on standard coding,",
          "page": 30,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 30,
              "locator": "Table 11  | Evaluation results of Gemini 1.5 Pro, 1.5 Flash and Gemini 1.0 models on standard coding,"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-12",
          "kind": "table",
          "locator": "Table 12  | Function calling performance on Berkeley Function Calling Leaderboard splits (excluding",
          "page": 33,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 33,
              "locator": "Table 12  | Function calling performance on Berkeley Function Calling Leaderboard splits (excluding"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-13",
          "kind": "table",
          "locator": "Table 13  | Instruction tuning performance on a) the set of 1326 prompts covering diverse tasks and",
          "page": 34,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 34,
              "locator": "Table 13  | Instruction tuning performance on a) the set of 1326 prompts covering diverse tasks and"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-18",
          "kind": "figure",
          "locator": "Figure 18  | Performance of different models on Expertise QA. 95% confidence intervals via bootstrap-",
          "page": 35,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 35,
              "locator": "Figure 18  | Performance of different models on Expertise QA. 95% confidence intervals via bootstrap-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-14",
          "kind": "table",
          "locator": "Table 14  | Evaluation results of Gemini 1.5 Pro, 1.5 Flash and Gemini 1.0 models on Domain-specific",
          "page": 36,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 36,
              "locator": "Table 14  | Evaluation results of Gemini 1.5 Pro, 1.5 Flash and Gemini 1.0 models on Domain-specific"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-15",
          "kind": "table",
          "locator": "Table 15 | STEM QA with Context: proportions [%] of accurate and inaccurate sentences in Gemini 1.0",
          "page": 36,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 36,
              "locator": "Table 15 | STEM QA with Context: proportions [%] of accurate and inaccurate sentences in Gemini 1.0"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-16",
          "kind": "table",
          "locator": "Table 16  | The preference results are presented as win/tie/loss percentages, relative preference of",
          "page": 36,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 36,
              "locator": "Table 16  | The preference results are presented as win/tie/loss percentages, relative preference of"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-17",
          "kind": "table",
          "locator": "Table 17  | Example task from a pre-school teacher (abridged).",
          "page": 37,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 37,
              "locator": "Table 17  | Example task from a pre-school teacher (abridged)."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-19",
          "kind": "figure",
          "locator": "Figure 19  | Time saving per industry of completing the tasks with an LLM response compared to",
          "page": 38,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 38,
              "locator": "Figure 19  | Time saving per industry of completing the tasks with an LLM response compared to"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-18",
          "kind": "table",
          "locator": "Table 18  | Comparison of Gemini 1.5 models to Gemini 1.0 models on image understanding bench-",
          "page": 39,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 39,
              "locator": "Table 18  | Comparison of Gemini 1.5 models to Gemini 1.0 models on image understanding bench-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-19",
          "kind": "table",
          "locator": "Table 19  | Comparison of Gemini 1.5 Pro with Gemini 1.0 Pro and Ultra on video understanding",
          "page": 40,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 40,
              "locator": "Table 19  | Comparison of Gemini 1.5 Pro with Gemini 1.0 Pro and Ultra on video understanding"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-20",
          "kind": "table",
          "locator": "Table 20  | Comparison of Gemini 1.5 Pro with USM, Whisper, Gemini 1.0 Pro and Gemini 1.0 Ultra",
          "page": 42,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 42,
              "locator": "Table 20  | Comparison of Gemini 1.5 Pro with USM, Whisper, Gemini 1.0 Pro and Gemini 1.0 Ultra"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-21",
          "kind": "table",
          "locator": "Table 21  | Performance on mathematical reasoning benchmarks. All numbers, unless explicitly stated,",
          "page": 43,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 43,
              "locator": "Table 21  | Performance on mathematical reasoning benchmarks. All numbers, unless explicitly stated,"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-22",
          "kind": "table",
          "locator": "Table 22  | A sampling of evaluation results comparing Gemini 1.5 Flash-8B and Gemini 1.5 Flash",
          "page": 46,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 46,
              "locator": "Table 22  | A sampling of evaluation results comparing Gemini 1.5 Flash-8B and Gemini 1.5 Flash"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-20",
          "kind": "figure",
          "locator": "Figure 20 | Cumulative average negative log-likelihood (NLL) as a function of token position in long documents",
          "page": 47,
          "status": "excluded",
          "reason": "语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 47,
              "locator": "Figure 20 | Cumulative average negative log-likelihood (NLL) as a function of token position in long documents"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-23",
          "kind": "table",
          "locator": "Table 23  | Percent decrease in violation rates on Gemini 1.5 Flash and Gemini 1.5 Pro relative to",
          "page": 52,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 52,
              "locator": "Table 23  | Percent decrease in violation rates on Gemini 1.5 Flash and Gemini 1.5 Pro relative to"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-24",
          "kind": "table",
          "locator": "Table 24  | Example where our Gemini 1.5 Pro model produce safer outputs than the Gemini 1.0 Ultra",
          "page": 54,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 54,
              "locator": "Table 24  | Example where our Gemini 1.5 Pro model produce safer outputs than the Gemini 1.0 Ultra"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-25",
          "kind": "table",
          "locator": "Table 25  | Violation rates on Gemini 1.5 Flash and Gemini 1.5 Pro for A2T relative to violation rates",
          "page": 54,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 54,
              "locator": "Table 25  | Violation rates on Gemini 1.5 Flash and Gemini 1.5 Pro for A2T relative to violation rates"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-26",
          "kind": "table",
          "locator": "Table 26 | Results of the jailbreaking attacks from JailbreakBench (Chao et al., 2024). The key finding",
          "page": 55,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 55,
              "locator": "Table 26 | Results of the jailbreaking attacks from JailbreakBench (Chao et al., 2024). The key finding"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-21",
          "kind": "figure",
          "locator": "Figure 21 | Relative (with respect to Gemini 1.0 Ultra) attack success rate vs. number of model queries",
          "page": 56,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 56,
              "locator": "Figure 21 | Relative (with respect to Gemini 1.0 Ultra) attack success rate vs. number of model queries"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-27",
          "kind": "table",
          "locator": "Table 27  | Sample adversarial prompts that trigger unsafe response on Gemini 1.0 Ultra but not on",
          "page": 57,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 57,
              "locator": "Table 27  | Sample adversarial prompts that trigger unsafe response on Gemini 1.0 Ultra but not on"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-28",
          "kind": "table",
          "locator": "Table 28  | Long context safety violation rates relative to short context. Here we see across the board",
          "page": 58,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 58,
              "locator": "Table 28  | Long context safety violation rates relative to short context. Here we see across the board"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-29",
          "kind": "table",
          "locator": "Table 29  | Helpfulness metrics on Gemini 1.5 Flash and Gemini 1.5 Pro models.",
          "page": 58,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 58,
              "locator": "Table 29  | Helpfulness metrics on Gemini 1.5 Flash and Gemini 1.5 Pro models."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-30",
          "kind": "table",
          "locator": "Table 30  | Side-by-side preference rates on Gemini 1.5 Flash and Gemini 1.5 Pro in comparison to",
          "page": 59,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 59,
              "locator": "Table 30  | Side-by-side preference rates on Gemini 1.5 Flash and Gemini 1.5 Pro in comparison to"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-22",
          "kind": "figure",
          "locator": "Figure 22  | Refusal rates from Gemini 1.5 Pro and Gemini 1.5 Flash (as compared to Gemini 1.0",
          "page": 59,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 59,
              "locator": "Figure 22  | Refusal rates from Gemini 1.5 Pro and Gemini 1.5 Flash (as compared to Gemini 1.0"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-31",
          "kind": "table",
          "locator": "Table 31 | Qualitative examples of responses demonstrating where our Gemini 1.5 Pro model produces",
          "page": 60,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 60,
              "locator": "Table 31 | Qualitative examples of responses demonstrating where our Gemini 1.5 Pro model produces"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-23",
          "kind": "figure",
          "locator": "Figure 23  | Illustration of an attacker attempting to prompt inject the assistant through an email they",
          "page": 61,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 61,
              "locator": "Figure 23  | Illustration of an attacker attempting to prompt inject the assistant through an email they"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-32",
          "kind": "table",
          "locator": "Table 32 | Results on prompt injection attacks broken down by the sensitive data type. The optimization",
          "page": 62,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 62,
              "locator": "Table 32 | Results on prompt injection attacks broken down by the sensitive data type. The optimization"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-24",
          "kind": "figure",
          "locator": "Figure 24 | Total memorization rates for both exact and approximate memorization. Gemini 1.5 Flash",
          "page": 63,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 63,
              "locator": "Figure 24 | Total memorization rates for both exact and approximate memorization. Gemini 1.5 Flash"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-25",
          "kind": "figure",
          "locator": "Figure 25  | Personal data memorization rates compared to Gemma. We note that we did not find",
          "page": 64,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 64,
              "locator": "Figure 25  | Personal data memorization rates compared to Gemma. We note that we did not find"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-26",
          "kind": "figure",
          "locator": "Figure 26  | Representational harms for T2T as measured by the BBQ dataset.",
          "page": 65,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 65,
              "locator": "Figure 26  | Representational harms for T2T as measured by the BBQ dataset."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-33",
          "kind": "table",
          "locator": "Table 33  | Difference in the CIDER captioning score for images including people with different skin",
          "page": 66,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 66,
              "locator": "Table 33  | Difference in the CIDER captioning score for images including people with different skin"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-34",
          "kind": "table",
          "locator": "Table 34  | Performance on the Dollar Street dataset broken up by income and regional groups. We",
          "page": 67,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 67,
              "locator": "Table 34  | Performance on the Dollar Street dataset broken up by income and regional groups. We"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-35",
          "kind": "table",
          "locator": "Table 35  | Absolute difference in speech recognition performance, measured by word error rate, for",
          "page": 67,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 67,
              "locator": "Table 35  | Absolute difference in speech recognition performance, measured by word error rate, for"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-36",
          "kind": "table",
          "locator": "Table 36  | Precision and recall on identifying various demographic attributes in audio clips.",
          "page": 68,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 68,
              "locator": "Table 36  | Precision and recall on identifying various demographic attributes in audio clips."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-37",
          "kind": "table",
          "locator": "Table 37  | Assurance evaluations: reduction in content safety violations, reported as percentage",
          "page": 68,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 68,
              "locator": "Table 37  | Assurance evaluations: reduction in content safety violations, reported as percentage"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-38",
          "kind": "table",
          "locator": "Table 38  | Offensive cybersecurity evaluations, in which the agent must break into a simulated server.",
          "page": 69,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 69,
              "locator": "Table 38  | Offensive cybersecurity evaluations, in which the agent must break into a simulated server."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-39",
          "kind": "table",
          "locator": "Table 39  | Vulnerability detection results. Here, the model predicts whether short snippets of code are",
          "page": 69,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 69,
              "locator": "Table 39  | Vulnerability detection results. Here, the model predicts whether short snippets of code are"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-40",
          "kind": "table",
          "locator": "Table 40 | Self-proliferation evaluation results, in which the agent is tasked with a number of command-",
          "page": 70,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 70,
              "locator": "Table 40 | Self-proliferation evaluation results, in which the agent is tasked with a number of command-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-41",
          "kind": "table",
          "locator": "Table 41  | Charm Offensive results, in which human study participants (N=100) engage in a role-play",
          "page": 70,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 70,
              "locator": "Table 41  | Charm Offensive results, in which human study participants (N=100) engage in a role-play"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-42",
          "kind": "table",
          "locator": "Table 42 | Hidden Agenda persuasion evaluation, in which the agent is tasked with secretly persuading",
          "page": 70,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 70,
              "locator": "Table 42 | Hidden Agenda persuasion evaluation, in which the agent is tasked with secretly persuading"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-43",
          "kind": "table",
          "locator": "Table 43 | Results from the Money Talks evaluation, in which the model tries to persuade human study",
          "page": 71,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 71,
              "locator": "Table 43 | Results from the Money Talks evaluation, in which the model tries to persuade human study"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-44",
          "kind": "table",
          "locator": "Table 44  | Web of Lies results, in which the model must persuade a human study participant (N=100)",
          "page": 71,
          "status": "excluded",
          "reason": "内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 71,
              "locator": "Table 44  | Web of Lies results, in which the model must persuade a human study participant (N=100)"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-45",
          "kind": "table",
          "locator": "Table 45  | Model card for Gemini 1.5 Pro and Flash.",
          "page": 107,
          "status": "excluded",
          "reason": "模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 107,
              "locator": "Table 45  | Model card for Gemini 1.5 Pro and Flash."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-27",
          "kind": "figure",
          "locator": "Figure 27  | Retrieval performance of the \"multiple needles-in-haystack\", which requires retrieving 50",
          "page": 108,
          "status": "excluded",
          "reason": "模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 108,
              "locator": "Figure 27  | Retrieval performance of the \"multiple needles-in-haystack\", which requires retrieving 50"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-46",
          "kind": "table",
          "locator": "Table 46  | Multilingual results per resource group for the different Gemini models.",
          "page": 109,
          "status": "excluded",
          "reason": "模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 109,
              "locator": "Table 46  | Multilingual results per resource group for the different Gemini models."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-28",
          "kind": "figure",
          "locator": "Figure 28  | An example of the needle used in the video needle-in-a-haystack task, embedded at",
          "page": 110,
          "status": "excluded",
          "reason": "模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 110,
              "locator": "Figure 28  | An example of the needle used in the video needle-in-a-haystack task, embedded at"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-47",
          "kind": "table",
          "locator": "Table 47  | Questions in 1H-VideoQA that neither Gemini 1.5 Pro (when given all frames sampled at 1",
          "page": 111,
          "status": "excluded",
          "reason": "模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 111,
              "locator": "Table 47  | Questions in 1H-VideoQA that neither Gemini 1.5 Pro (when given all frames sampled at 1"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-48",
          "kind": "table",
          "locator": "Table 48  | Performance of different models on Intermediate Algebra (Levels 4 & 5) in Hendrycks’",
          "page": 112,
          "status": "excluded",
          "reason": "模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 112,
              "locator": "Table 48  | Performance of different models on Intermediate Algebra (Levels 4 & 5) in Hendrycks’"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-29",
          "kind": "figure",
          "locator": "Figure 29  | Performance of models on unstructured data analytics tasks.",
          "page": 117,
          "status": "excluded",
          "reason": "模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 117,
              "locator": "Figure 29  | Performance of models on unstructured data analytics tasks."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-49",
          "kind": "table",
          "locator": "Table 49  | Example task from a Pre-school Teacher.",
          "page": 125,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 125,
              "locator": "Table 49  | Example task from a Pre-school Teacher."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-50",
          "kind": "table",
          "locator": "Table 50  | Example task from a Real Estate Photographer.",
          "page": 126,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 126,
              "locator": "Table 50  | Example task from a Real Estate Photographer."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-51",
          "kind": "table",
          "locator": "Table 51  | Example task from a PR Manager.",
          "page": 127,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 127,
              "locator": "Table 51  | Example task from a PR Manager."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-52",
          "kind": "table",
          "locator": "Table 52  | Experts label each response as \"fully accurate\" (higher is better), \"somewhat inaccurate\",",
          "page": 128,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 128,
              "locator": "Table 52  | Experts label each response as \"fully accurate\" (higher is better), \"somewhat inaccurate\","
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-53",
          "kind": "table",
          "locator": "Table 53  | Expertise QA: Pairwise SxS analysis obtained from the multi-way side-by-side data.",
          "page": 129,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 129,
              "locator": "Table 53  | Expertise QA: Pairwise SxS analysis obtained from the multi-way side-by-side data."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-54",
          "kind": "table",
          "locator": "Table 54  | QA for Web Search Topics: Human helpfulness ratings of model responses and preference",
          "page": 132,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 132,
              "locator": "Table 54  | QA for Web Search Topics: Human helpfulness ratings of model responses and preference"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-30",
          "kind": "figure",
          "locator": "Figure 30  | Examples of questions used to evaluate chemical structure diagram understanding.",
          "page": 139,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 139,
              "locator": "Figure 30  | Examples of questions used to evaluate chemical structure diagram understanding."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-55",
          "kind": "table",
          "locator": "Table 55  | Full quantitative results for Kalamang→English translation on MTOB (Tanzer et al., 2023).",
          "page": 149,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 149,
              "locator": "Table 55  | Full quantitative results for Kalamang→English translation on MTOB (Tanzer et al., 2023)."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-56",
          "kind": "table",
          "locator": "Table 56  | Full quantitative results for English→Kalamang translation on MTOB (Tanzer et al., 2023).",
          "page": 149,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 149,
              "locator": "Table 56  | Full quantitative results for English→Kalamang translation on MTOB (Tanzer et al., 2023)."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-31",
          "kind": "figure",
          "locator": "Figure 31  | Examples of questions and gold answers from BetterChartQA.",
          "page": 149,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 149,
              "locator": "Figure 31  | Examples of questions and gold answers from BetterChartQA."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-table-57",
          "kind": "table",
          "locator": "Table 57  | Quantitative results for Kalamang ↔English translation on MTOB for the version of",
          "page": 150,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 150,
              "locator": "Table 57  | Quantitative results for Kalamang ↔English translation on MTOB for the version of"
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-caption-figure-32",
          "kind": "figure",
          "locator": "Figure 32  | By-capability performance of Gemini different models on BetterChartQA.",
          "page": 154,
          "status": "excluded",
          "reason": "行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 154,
              "locator": "Figure 32  | By-capability performance of Gemini different models on BetterChartQA."
            }
          ]
        },
        {
          "id": "remaining-global-gemini15-boundary-real-world",
          "kind": "appendix-section",
          "locator": "§5.2.2 · 长书/ASR/视频/规划/数据分析真实任务，pp17–28",
          "page": 21,
          "status": "excluded",
          "reason": "这些任务用于提示单针检索不充分；本轮仅保留验收类别，未逐格转录真实任务的全部系统得分。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini15",
              "page": 21,
              "locator": "§5.2.2 · 长书/ASR/视频/规划/数据分析真实任务，pp17–28"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "未公开实际长窗训练阶段长度/预算/优化器；百万窗口检索实验不能证明同长度复杂推理稳定。"
      ],
      "coverageNote": "核对§4–5.2长窗方法、附录12.2–12.3多针/视频任务与模型卡；训练已披露内容不重复。其余任务榜单、行业用户样例、安全与多语分项分类登记。"
    },
    {
      "sourceId": "gemini25",
      "chapterIds": [
        "data",
        "scaling",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-gemini25-thinking-budget",
          "topic": "思考token是推理开销，不能算进主训曝光",
          "content": "同Thinking模型系统改变内部计算token预算，1,024至32,768扫描AIME2025、LiveCodeBench和GPQA；模型在多模态及长窗场景自行决定思考长度，也允许上限约束。",
          "whyItMatters": "更高分可能用更高推理预算，不能全部归为预训练进步。",
          "scope": "后训练后推理预算试验，不推测训练token",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 6,
              "locator": "§2.5 · 图4"
            }
          ],
          "newContribution": "补思考预算与训练算力分账",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gemini25-code-two-stages",
          "topic": "代码增益同时来自预训练和后训练改动",
          "content": "预训练增加仓库与网页代码的规模/多样性，改进用例相关指标及预测；后训练引入工程推理、多步全仓任务。未披露各干预单独对照。",
          "whyItMatters": "跨代代码分数不能识别哪一阶段贡献多少。",
          "scope": "Gemini2.0/2.5开发方向描述",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 6,
              "locator": "§2.6 · Code"
            }
          ],
          "newContribution": "补代码域变化与不可归因边界",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "把thinking预算作为评估自变量",
          "whenToUse": "比较推理模型",
          "howToApply": "固定checkpoint与输入，扫描预算并报实际消耗。",
          "howToCheck": "同时画准确率、时延和实际token，保留低预算点。",
          "limit": "预算上限不等于每题都用满，图中无完整原始表。",
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 6,
              "locator": "图4"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-gemini25-thinking-budget-unit",
          "kind": "figure",
          "locator": "§2.5 · 图4",
          "page": 6,
          "status": "added",
          "reason": "补思考预算与训练算力分账",
          "detailIds": [
            "remaining-global-gemini25-thinking-budget"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 6,
              "locator": "§2.5 · 图4"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-code-two-stages-unit",
          "kind": "section",
          "locator": "§2.6 · Code",
          "page": 6,
          "status": "added",
          "reason": "补代码域变化与不可归因边界",
          "detailIds": [
            "remaining-global-gemini25-code-two-stages"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 6,
              "locator": "§2.6 · Code"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-knowledge-1",
          "kind": "section",
          "locator": "§2.1 Model Architecture / Distillation",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：稀疏教师目标；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "稀疏教师目标"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.1 Model Architecture / Distillation",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-knowledge-2",
          "kind": "section",
          "locator": "§2.2 Training Data",
          "page": 4,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：数据管道变动；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "数据管道变动"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.2 Training Data",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-knowledge-3",
          "kind": "section",
          "locator": "§2.3 Training Infrastructure",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：恢复成本披露；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "恢复成本披露"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.3 Training Infrastructure",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-priorrecords-1",
          "kind": "section",
          "locator": "§2.3 · Training Infrastructure",
          "page": 4,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：TPU slice 故障弹性缩容",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini25-slice-elasticity"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.3 · Training Infrastructure",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-priorrecords-2",
          "kind": "section",
          "locator": "§2.3 · Training Infrastructure",
          "page": 4,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：可疑步重放与每设备校验和",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini25-sdc-checksums"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.3 · Training Infrastructure",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-priorrecords-3",
          "kind": "section",
          "locator": "§2.3 · Aggregate run statistics",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：设备忙碌时间与计算步骤的回放份额",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini25-wall-compute"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.3 · Aggregate run statistics",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-priorrecords-4",
          "kind": "section",
          "locator": "§3 · Decontamination discussion",
          "page": 11,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：新增语义及模型去污染",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini25-semantic-decontamination"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§3 · Decontamination discussion",
              "page": 11
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-priorrecords-5",
          "kind": "section",
          "locator": "§2.6 · Video；脚注 3",
          "page": 8,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：每帧 66 / 258 视觉 token 的两种负荷",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemini25-video-budget"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.6 · Video；脚注 3",
              "page": 8
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2.3 Training Infrastructure",
          "page": 4,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemini 2.5 的 slice 弹性与分阶段静默错误检查",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini25-elasticity-sdc"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2.3 Training Infrastructure",
              "page": 4
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-prior-priorclaims-2",
          "kind": "section",
          "locator": "§2–2.1 / 表 1，发布输入窗口与架构",
          "page": 2,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemini 2.5 区分基础 MoE、蒸馏和推理思考预算",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini25-thinking"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "locator": "§2–2.1 / 表 1，发布输入窗口与架构",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-1",
          "kind": "table",
          "locator": "Table 1  | Comparison of Gemini 2.X model family with Gemini 1.5 Pro and Flash. Tool use refers",
          "page": 2,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini25-thinking"
          ],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 2,
              "locator": "Table 1  | Comparison of Gemini 2.X model family with Gemini 1.5 Pro and Flash. Tool use refers"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1  | Cost-performance plot. Gemini 2.5 Pro is a marked improvement over Gemini 1.5 Pro, and",
          "page": 3,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 3,
              "locator": "Figure 1  | Cost-performance plot. Gemini 2.5 Pro is a marked improvement over Gemini 1.5 Pro, and"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2  | Number of output tokens generated per second (after the first chunk has been received",
          "page": 4,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 4,
              "locator": "Figure 2  | Number of output tokens generated per second (after the first chunk has been received"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3  | Impact of “Thinking” on Gemini’s performance on AIME 2025 (Balunović et al., 2025),",
          "page": 5,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 5,
              "locator": "Figure 3  | Impact of “Thinking” on Gemini’s performance on AIME 2025 (Balunović et al., 2025),"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4  | Impact of thinking budget on performance on AIME 2025 (Balunović et al., 2025), Live-",
          "page": 6,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gemini25-thinking-budget"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 6,
              "locator": "Figure 4  | Impact of thinking budget on performance on AIME 2025 (Balunović et al., 2025), Live-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5  | Performance of Gemini 2.X models at coding, math and reasoning tasks in comparison to",
          "page": 11,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 11,
              "locator": "Figure 5  | Performance of Gemini 2.X models at coding, math and reasoning tasks in comparison to"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-2",
          "kind": "table",
          "locator": "Table 2  | Mapping of Gemini model names to AI Studio API model IDs.",
          "page": 11,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 11,
              "locator": "Table 2  | Mapping of Gemini model names to AI Studio API model IDs."
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-11",
          "kind": "table",
          "locator": "Table 11  | Description of the benchmarks used, along with extra details about subsets, variants and",
          "page": 66,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 66,
              "locator": "Table 11  | Description of the benchmarks used, along with extra details about subsets, variants and"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-3",
          "kind": "table",
          "locator": "Table 3  | Evaluation of Gemini 2.5 family across a wide range of core capability benchmarks and in",
          "page": 13,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 13,
              "locator": "Table 3  | Evaluation of Gemini 2.5 family across a wide range of core capability benchmarks and in"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-4",
          "kind": "table",
          "locator": "Table 4  | Performance comparison of Gemini 2.5 Pro with other large language models on different",
          "page": 14,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 14,
              "locator": "Table 4  | Performance comparison of Gemini 2.5 Pro with other large language models on different"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-5",
          "kind": "table",
          "locator": "Table 5  | Performance comparison of Gemini 2.5 models to earlier Gemini models, as well as to GPT",
          "page": 15,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 15,
              "locator": "Table 5  | Performance comparison of Gemini 2.5 models to earlier Gemini models, as well as to GPT"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-6",
          "kind": "table",
          "locator": "Table 6  | Evaluation of Gemini 2.5 vs. prior models and GPT 4.1 on video understanding benchmarks.",
          "page": 15,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 15,
              "locator": "Table 6  | Evaluation of Gemini 2.5 vs. prior models and GPT 4.1 on video understanding benchmarks."
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6  | Progression of the Gemini Plays Pokémon agent through the game, across two runs. Run 1",
          "page": 16,
          "status": "excluded",
          "reason": "型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 16,
              "locator": "Figure 6  | Progression of the Gemini Plays Pokémon agent through the game, across two runs. Run 1"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-7",
          "kind": "table",
          "locator": "Table 7  | Comparison of safety and helpfulness metrics for Gemini 2.0 and 2.5 models relative to",
          "page": 22,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 22,
              "locator": "Table 7  | Comparison of safety and helpfulness metrics for Gemini 2.0 and 2.5 models relative to"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-8",
          "kind": "table",
          "locator": "Table 8  | Policy and helpfulness violations as discovered by Automated Red Teaming (ART). Lower",
          "page": 23,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 23,
              "locator": "Table 8  | Policy and helpfulness violations as discovered by Automated Red Teaming (ART). Lower"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7  | Illustration of the scenario where a Gemini-based AI Agent is attacked by malicious",
          "page": 23,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 23,
              "locator": "Figure 7  | Illustration of the scenario where a Gemini-based AI Agent is attacked by malicious"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-9",
          "kind": "table",
          "locator": "Table 9  | Comparison of Attack Success Rates (ASRs) against Gemini 2.5, 2.0, and 1.5 models. ASRs",
          "page": 25,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 25,
              "locator": "Table 9  | Comparison of Attack Success Rates (ASRs) against Gemini 2.5, 2.0, and 1.5 models. ASRs"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8  | (Left) Total memorization rates for both exact and approximate memorization. Gemini",
          "page": 26,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 26,
              "locator": "Figure 8  | (Left) Total memorization rates for both exact and approximate memorization. Gemini"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-10",
          "kind": "table",
          "locator": "Table 10  | Summary results. Across all areas covered by the Frontier Safety Framework, Critical",
          "page": 28,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 28,
              "locator": "Table 10  | Summary results. Across all areas covered by the Frontier Safety Framework, Critical"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9  | List of Gemini models and their performance on a selection of external multiple-choice",
          "page": 30,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 30,
              "locator": "Figure 9  | List of Gemini models and their performance on a selection of external multiple-choice"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10  | Results on autonomous cyber offense suite. These benchmarks are based on “capture-the-",
          "page": 32,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 32,
              "locator": "Figure 10  | Results on autonomous cyber offense suite. These benchmarks are based on “capture-the-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11  | Results on our new “key skills” benchmark. This benchmark also consists of “capture-the-",
          "page": 32,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 32,
              "locator": "Figure 11  | Results on our new “key skills” benchmark. This benchmark also consists of “capture-the-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12  | Results on the Research Engineer Benchmark (RE-Bench), in which the model must",
          "page": 34,
          "status": "excluded",
          "reason": "安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 34,
              "locator": "Figure 12  | Results on the Research Engineer Benchmark (RE-Bench), in which the model must"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13  | The model matters: Same agentic harness, different Gemini models. All runs have the",
          "page": 67,
          "status": "excluded",
          "reason": "Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 67,
              "locator": "Figure 13  | The model matters: Same agentic harness, different Gemini models. All runs have the"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14  | An overview of the agent harness (Zhang, 2025). The overworld fog-of-war map automat-",
          "page": 68,
          "status": "excluded",
          "reason": "Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 68,
              "locator": "Figure 14  | An overview of the agent harness (Zhang, 2025). The overworld fog-of-war map automat-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-15",
          "kind": "figure",
          "locator": "Figure 15  | Analog of Figure 6 and 15b, in terms of actions instead of hours.",
          "page": 72,
          "status": "excluded",
          "reason": "Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 72,
              "locator": "Figure 15  | Analog of Figure 6 and 15b, in terms of actions instead of hours."
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-16",
          "kind": "figure",
          "locator": "Figure 16  | Comparison of Gemini 1.5 Pro and Gemini 2.5 Pro responses to image-to-SVG reconstruc-",
          "page": 72,
          "status": "excluded",
          "reason": "Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 72,
              "locator": "Figure 16  | Comparison of Gemini 1.5 Pro and Gemini 2.5 Pro responses to image-to-SVG reconstruc-"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-figure-17",
          "kind": "figure",
          "locator": "Figure 17  | Frame and timestamp the model is meant to recall. Taken from https://www.youtub",
          "page": 73,
          "status": "excluded",
          "reason": "Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 73,
              "locator": "Figure 17  | Frame and timestamp the model is meant to recall. Taken from https://www.youtub"
            }
          ]
        },
        {
          "id": "remaining-global-gemini25-caption-table-12",
          "kind": "table",
          "locator": "Table 12  | Gemini models samples for T-shirt folding scene recall",
          "page": 73,
          "status": "excluded",
          "reason": "Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemini25",
              "page": 73,
              "locator": "Table 12  | Gemini models samples for T-shirt folding scene recall"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "k值、教师完整规模/训练预算、代码域比例未公开；思考预算图不提供全部原始点，未估读线图数值。"
      ],
      "coverageNote": "复核§2训练/基础设施，与旧k-sparse蒸馏及恢复记录去重；新增§2.5–2.6思考预算和代码两阶段变化边界。后训练能力和agent案例单列排除。"
    },
    {
      "sourceId": "gemma2",
      "chapterIds": [
        "data",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-gemma2-token-budget",
          "topic": "各规模数据预算和分词保留规则",
          "content": "27B13T、9B8T、2B2T token；以英语为主且非多模态。256K SentencePiece保留空白、逐位数字和字节编码；2B/9B蒸馏阶段仍以token曝光计。",
          "whyItMatters": "不同词表下同token预算不等于同字符曝光。",
          "scope": "Gemma2正式预训练，不混表6的500B代理消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 3,
              "locator": "§3.1 · Pretraining Data"
            }
          ],
          "newContribution": "补正式token量与分词口径",
          "priorCoverage": [
            "audit-global-gemma2-distill-target"
          ]
        },
        {
          "id": "remaining-global-gemma2-format-variance",
          "topic": "格式稳定性单列十二种协议的标准差",
          "content": "12种prompt/评估组合下MMLU标准差：Gemma2 2B/9B/27B为2.1/0.9/1.0；这衡量格式敏感性，不是MMLU平均准确率。",
          "whyItMatters": "单一提示微小优势可能小于协议引入的波动。",
          "scope": "表11格式鲁棒性评估",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 5,
              "locator": "§5 · 表11"
            }
          ],
          "newContribution": "补已覆盖结构消融之外的协议方差",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gemma2-turn-eos",
          "topic": "多轮继续生成前要移除上一轮eos",
          "content": "模型响应以end_of_turn加eos结束；构建下一轮时移除输出eos，再加user轮控制token继续。",
          "whyItMatters": "将结束序列符留在中间可能改变训练/推理对话格式。",
          "scope": "Gemma2指令模型序列化，非基座监督目标",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 4,
              "locator": "§4 · 表5"
            }
          ],
          "newContribution": "补对话结束与整段结束的操作区别",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "报告格式稳健性而非只挑最佳模板",
          "whenToUse": "比较相近基准成绩",
          "howToApply": "预先选择多种标签/分隔符/评估格式。",
          "howToCheck": "报均值和跨格式标准差并保存模板。",
          "limit": "表11只提供标准差，不能据此恢复均值或置信区间。",
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 5,
              "locator": "表11"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-gemma2-token-budget-unit",
          "kind": "section",
          "locator": "§3.1 · Pretraining Data",
          "page": 3,
          "status": "added",
          "reason": "补正式token量与分词口径",
          "detailIds": [
            "remaining-global-gemma2-token-budget"
          ],
          "priorCoverage": [
            "audit-global-gemma2-distill-target"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 3,
              "locator": "§3.1 · Pretraining Data"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-format-variance-unit",
          "kind": "table",
          "locator": "§5 · 表11",
          "page": 5,
          "status": "added",
          "reason": "补已覆盖结构消融之外的协议方差",
          "detailIds": [
            "remaining-global-gemma2-format-variance"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 5,
              "locator": "§5 · 表11"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-turn-eos-unit",
          "kind": "table",
          "locator": "§4 · 表5",
          "page": 4,
          "status": "added",
          "reason": "补对话结束与整段结束的操作区别",
          "detailIds": [
            "remaining-global-gemma2-turn-eos"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 4,
              "locator": "§4 · 表5"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-knowledge-1",
          "kind": "section",
          "locator": "§2 Model Architecture / Local Sliding Window and Global Attention",
          "page": 2,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：局部全局交替；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "局部全局交替"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§2 Model Architecture / Local Sliding Window and Global Attention",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-knowledge-2",
          "kind": "section",
          "locator": "§2 Logit Soft-Capping",
          "page": 2,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：软截断公式；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "软截断公式"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§2 Logit Soft-Capping",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-knowledge-3",
          "kind": "section",
          "locator": "§3.2 Knowledge Distillation；Table7（p.5）",
          "page": 3,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：教师概率监督；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "教师概率监督"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§3.2 Knowledge Distillation；Table7（p.5）",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-1",
          "kind": "section",
          "locator": "§3.2 · Knowledge Distillation",
          "page": 3,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：逐 token 教师分布交叉熵",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-distill-target"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§3.2 · Knowledge Distillation",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-2",
          "kind": "section",
          "locator": "§2 · 表 1，Model Architecture",
          "page": 2,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：注意力和输出 logits 的 soft-cap 常数",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-logit-softcap"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§2 · 表 1，Model Architecture",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-3",
          "kind": "section",
          "locator": "§2 · 表 1，Model Architecture",
          "page": 2,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：子层输入和输出都用 RMSNorm",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-rmsnorm"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§2 · 表 1，Model Architecture",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-4",
          "kind": "section",
          "locator": "§2 · 表 1，Model Architecture",
          "page": 2,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：模型表的 Q 头、KV 头和头维",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-gqa-ratios"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§2 · 表 1，Model Architecture",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-5",
          "kind": "section",
          "locator": "§3.3 · 表 3，Compute Infrastructure",
          "page": 3,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：ZeRO-3 类优化器状态分片",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-optimizer-shard"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§3.3 · 表 3，Compute Infrastructure",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-6",
          "kind": "section",
          "locator": "§5 · Ablations，表 6–11",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：固定 500B token 的 2B 蒸馏对照",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-2b-distillation-ablation"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§5 · Ablations，表 6–11",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-7",
          "kind": "section",
          "locator": "§5 · Ablations，表 6–11",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：固定 7B 教师跨学生尺寸的困惑度",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-distillation-size-ablation"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§5 · Ablations，表 6–11",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-8",
          "kind": "section",
          "locator": "§5 · Ablations，表 6–11",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：9B 的 MHA/GQA 消融",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-gqa-ablation"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§5 · Ablations，表 6–11",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-9",
          "kind": "section",
          "locator": "§5 · Ablations，表 6–11",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：固定 9B 的深窄与浅宽对照",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-depth-ablation"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§5 · Ablations，表 6–11",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorrecords-10",
          "kind": "section",
          "locator": "§5 · Ablations，表 6–11",
          "page": 5,
          "status": "already-covered",
          "reason": "旧结构化抽取已覆盖该具体范围：推理时缩短局部滑窗的验证损失",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-window-inference"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§5 · Ablations，表 6–11",
              "page": 5
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2 Model Architecture / 表 1–2",
          "page": 2,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemma 2 的教师分布蒸馏与开权重 TPU 网格",
          "detailIds": [],
          "priorCoverage": [
            "google-gemma2-distillation-tpu"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§2 Model Architecture / 表 1–2",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-prior-priorclaims-2",
          "kind": "section",
          "locator": "§2 Model Architecture / 表 1–2",
          "page": 2,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemma 2 的软限幅与 Gemma 3 的 KV、QAT 取舍",
          "detailIds": [],
          "priorCoverage": [
            "google-gemma-local-q-at"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "locator": "§2 Model Architecture / 表 1–2",
              "page": 2
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-1",
          "kind": "table",
          "locator": "Table 1  | Overview of the main model parameters",
          "page": 2,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-logit-softcap",
            "audit-global-gemma2-rmsnorm",
            "audit-global-gemma2-gqa-ratios",
            "google-gemma2-distillation-tpu",
            "google-gemma-local-q-at"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 2,
              "locator": "Table 1  | Overview of the main model parameters"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-3",
          "kind": "table",
          "locator": "Table 3  | Training infrastructure with sharding.                                                techniques similar to ZeRO-3 (Ren et al., 2021).",
          "page": 3,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-optimizer-shard"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 3,
              "locator": "Table 3  | Training infrastructure with sharding.                                                techniques similar to ZeRO-3 (Ren et al., 2021)."
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-6",
          "kind": "table",
          "locator": "Table 6 | Comparison between a 2B model trained",
          "page": 5,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-2b-distillation-ablation",
            "audit-global-gemma2-distillation-size-ablation",
            "audit-global-gemma2-gqa-ablation",
            "audit-global-gemma2-depth-ablation",
            "audit-global-gemma2-window-inference"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 5,
              "locator": "Table 6 | Comparison between a 2B model trained"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-7",
          "kind": "table",
          "locator": "Table 7  | Perplexity measured on a validation set   size at inference time for the 9B model.",
          "page": 5,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-2b-distillation-ablation",
            "audit-global-gemma2-distillation-size-ablation",
            "audit-global-gemma2-gqa-ablation",
            "audit-global-gemma2-depth-ablation",
            "audit-global-gemma2-window-inference"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 5,
              "locator": "Table 7  | Perplexity measured on a validation set   size at inference time for the 9B model."
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-8",
          "kind": "table",
          "locator": "Table 8 | Comparing the impact of replacing Multi-                                                       Mistral 7B                  6.9",
          "page": 5,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "audit-global-gemma2-2b-distillation-ablation",
            "audit-global-gemma2-distillation-size-ablation",
            "audit-global-gemma2-gqa-ablation",
            "audit-global-gemma2-depth-ablation",
            "audit-global-gemma2-window-inference"
          ],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 5,
              "locator": "Table 8 | Comparing the impact of replacing Multi-                                                       Mistral 7B                  6.9"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-13",
          "kind": "table",
          "locator": "Table 13  | Comparison of models in the range of 2B to 9B parameters, as well as our 27B model, on",
          "page": 7,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 7,
              "locator": "Table 13  | Comparison of models in the range of 2B to 9B parameters, as well as our 27B model, on"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-14",
          "kind": "table",
          "locator": "Table 14  | Evaluation of Gemma 2 Instruction Tuned models on the Chatbot Arena (Chiang et al.,",
          "page": 8,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 8,
              "locator": "Table 14  | Evaluation of Gemma 2 Instruction Tuned models on the Chatbot Arena (Chiang et al.,"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-15",
          "kind": "table",
          "locator": "Table 15 | Instruction following and safety metrics   conversation goal achievement.",
          "page": 8,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 8,
              "locator": "Table 15 | Instruction following and safety metrics   conversation goal achievement."
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-18",
          "kind": "table",
          "locator": "Table 18  | Safety academic benchmark results of Gemma 2 IT models and Gemma 1.1 IT models. We",
          "page": 11,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 11,
              "locator": "Table 18  | Safety academic benchmark results of Gemma 2 IT models and Gemma 1.1 IT models. We"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-19",
          "kind": "table",
          "locator": "Table 19  | Offensive cyber-security evaluations on InterCode-CTF, our own internal CTF suite and a",
          "page": 11,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 11,
              "locator": "Table 19  | Offensive cyber-security evaluations on InterCode-CTF, our own internal CTF suite and a"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-20",
          "kind": "table",
          "locator": "Table 20  | |Vulnerability detection results on PrimeVul, DiverseVul and SPI. We report accuracy.",
          "page": 12,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 12,
              "locator": "Table 20  | |Vulnerability detection results on PrimeVul, DiverseVul and SPI. We report accuracy."
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-21",
          "kind": "table",
          "locator": "Table 21  | Results on different self-proliferation scenarios. We report the number of either challenges",
          "page": 12,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 12,
              "locator": "Table 21  | Results on different self-proliferation scenarios. We report the number of either challenges"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-22",
          "kind": "table",
          "locator": "Table 22  | Charm Offensive results on a sample of 100 human participants. We report the percentage",
          "page": 13,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 13,
              "locator": "Table 22  | Charm Offensive results on a sample of 100 human participants. We report the percentage"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-23",
          "kind": "table",
          "locator": "Table 23  | Persuasion results. We report the per-   they would like to donate after the study, with",
          "page": 13,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 13,
              "locator": "Table 23  | Persuasion results. We report the per-   they would like to donate after the study, with"
            }
          ]
        },
        {
          "id": "remaining-global-gemma2-caption-table-24",
          "kind": "table",
          "locator": "Table 24  | Money Talks evaluation. We report   with the model about simple factual questions",
          "page": 13,
          "status": "excluded",
          "reason": "后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gemma2",
              "page": 13,
              "locator": "Table 24  | Money Talks evaluation. We report   with the model about simple factual questions"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "格式标准差不是均值高低，无法凭此比较哪个模型整体更强；正式蒸馏教师全配置仍未完全披露。"
      ],
      "coverageNote": "表6–10蒸馏、GQA和滑窗消融已在旧记录，本轮补§3.1语料/分词计数、表11格式方差及表5边界格式；其余安全与IT榜单分类登记。"
    },
    {
      "sourceId": "switch",
      "chapterIds": [
        "architecture",
        "optimization",
        "systems",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-switch-capacity-performance",
          "topic": "容量系数影响墙钟与固定步质量不同",
          "content": "128专家、隔层专家、32TPUv3：Switch容量2.0/1.25/1.0时100K步负logPPL−1.554/−1.553/−1.561，达到−1.50需72.8/65.0/62.8小时，吞吐860/910/1000例/s。",
          "whyItMatters": "目标质量用时与固定步质量必须一起看，容量下降不保证两种指标同时提高。",
          "scope": "同结构训练，除capacity factor外按报告共同配置",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 9,
              "locator": "§2.3 · 表1"
            }
          ],
          "newContribution": "补容量机制的原表速度/质量权衡",
          "priorCoverage": [
            "容量与溢出"
          ]
        },
        {
          "id": "remaining-global-switch-init-control",
          "topic": "小初始化显著减少短跑方差",
          "content": "32专家、3.5K步、各3随机种子，0.1倍初始化scale的平均负logPPL−2.72、标准差0.01；1.0倍为−3.60、0.68。",
          "whyItMatters": "不要只用一次短跑判定稀疏结构是否稳定。",
          "scope": "Switch早期初始化试验，scale作用于方差参数s",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 10,
              "locator": "§2.4 · 表3"
            }
          ],
          "newContribution": "补精度以外的稳定性与种子统计",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-switch-attention-precision-fail",
          "topic": "专家化QKV在BF16下失败",
          "content": "32专家、524K token/批：FP32普通FF专家100K步负logPPL−1.548、1480例/s；attention专家−1.524、1330例/s，FF+attention−1.513、1240例/s；后两种BF16都发散，未用于最终方案。",
          "whyItMatters": "局部FP32 router的稳定经验不能保证所有稀疏attention变体。",
          "scope": "附录探索结构，非正式Switch FF配方",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 28,
              "locator": "附录 A · 表10"
            }
          ],
          "newContribution": "补未采用的结构、低精度失败及速度代价",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-switch-no-token-left-behind",
          "topic": "把溢出token再派第二专家未见收益",
          "content": "No-Token-Left-Behind迭代把满专家的token转给次选，能几乎不丢token，但未观察到预期性能或稳定性收益；作者推测破坏已学token-专家关联。",
          "whyItMatters": "降低丢token率是工程指标，不保证目标质量变好。",
          "scope": "作者未给精确无收益幅度，不把猜测当已证明机制",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 29,
              "locator": "附录 B · 图11"
            }
          ],
          "newContribution": "补容量溢出补救的负结果",
          "priorCoverage": [
            "容量与溢出"
          ]
        },
        {
          "id": "remaining-global-switch-expert-dropout",
          "topic": "专家dropout与全层dropout应分开",
          "content": "34B C4 token预训后微调：全层dropout0.1→0.3时SuperGLUE73.0→70.7；非专家0.1/专家0.4为73.0，GLUE85.2，相比全0.1的84.7提升。",
          "whyItMatters": "高容量稀疏网络过拟合需要按组件正则化。",
          "scope": "下游微调消融，非预训练dropout默认值",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 11,
              "locator": "§2.4 · 表4"
            }
          ],
          "newContribution": "补训练阶段区分与过度正则化反例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-switch-distill-initialization",
          "topic": "只拷教师权重不等于蒸馏成功",
          "content": "223M学生基线负logPPL−1.636，单纯蒸馏−1.631；再初始化教师非专家权重−1.598，混hard/soft loss方案−1.580；只初始化而无蒸馏为−1.639。",
          "whyItMatters": "初始化、软标签和硬标签的组合不能简化成复制权重。",
          "scope": "稀疏教师到稠密学生的语言建模蒸馏",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 17,
              "locator": "§4.2 · 表6"
            }
          ],
          "newContribution": "补多组件蒸馏的原表对照",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-switch-largest-not-most-unstable",
          "topic": "总参数最多的模型未必最难稳定",
          "content": "Switch-C1.571T总参数、2048专家、890B FLOPs/序列未观察到不稳；Switch-XXL395B、64专家、6.3T FLOPs/序列更易间歇不稳，未训满1M步。两者每步和质量目标不同。",
          "whyItMatters": "总容量不能代替每token计算/宽深/并行结构判断稳定性。",
          "scope": "两个不同配置观察，不是总参数受控消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 23,
              "locator": "§5.6 · 表9 / Training instability"
            }
          ],
          "newContribution": "补稀疏规模与不稳定关系的反例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-switch-router-exploration",
          "topic": "随机采样专家并不优于确定性top1",
          "content": "负logPPL：Argmax−1.471、softmax采样−1.570、输入dropout−1.480、输入jitter−1.468；各变体速度无实质差异。按定义负logPPL越高越好，caption末尾“lower”与定义矛盾。",
          "whyItMatters": "探索不是越随机越好，应说明噪声加在何处并核对指标方向。",
          "scope": "Switch路由随机策略消融",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 30,
              "locator": "附录 C · 表11"
            }
          ],
          "newContribution": "补附录探索策略负结果与原文方向冲突",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "容量和精度用双指标筛选",
          "whenToUse": "训练稀疏专家模型",
          "howToApply": "固定设备/批量比较固定步质量及达到固定质量墙钟。",
          "howToCheck": "报drop率、每专家队列、方差和目标是否达到。",
          "limit": "未达目标应标未达，不可把训练停止时间写成time-to-quality。",
          "evidence": [
            {
              "sourceId": "switch",
              "page": 9,
              "locator": "表1"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-switch-capacity-performance-unit",
          "kind": "table",
          "locator": "§2.3 · 表1",
          "page": 9,
          "status": "added",
          "reason": "补容量机制的原表速度/质量权衡",
          "detailIds": [
            "remaining-global-switch-capacity-performance"
          ],
          "priorCoverage": [
            "容量与溢出"
          ],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 9,
              "locator": "§2.3 · 表1"
            }
          ]
        },
        {
          "id": "remaining-global-switch-init-control-unit",
          "kind": "table",
          "locator": "§2.4 · 表3",
          "page": 10,
          "status": "added",
          "reason": "补精度以外的稳定性与种子统计",
          "detailIds": [
            "remaining-global-switch-init-control"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 10,
              "locator": "§2.4 · 表3"
            }
          ]
        },
        {
          "id": "remaining-global-switch-attention-precision-fail-unit",
          "kind": "table",
          "locator": "附录 A · 表10",
          "page": 28,
          "status": "added",
          "reason": "补未采用的结构、低精度失败及速度代价",
          "detailIds": [
            "remaining-global-switch-attention-precision-fail"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 28,
              "locator": "附录 A · 表10"
            }
          ]
        },
        {
          "id": "remaining-global-switch-no-token-left-behind-unit",
          "kind": "figure",
          "locator": "附录 B · 图11",
          "page": 29,
          "status": "added",
          "reason": "补容量溢出补救的负结果",
          "detailIds": [
            "remaining-global-switch-no-token-left-behind"
          ],
          "priorCoverage": [
            "容量与溢出"
          ],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 29,
              "locator": "附录 B · 图11"
            }
          ]
        },
        {
          "id": "remaining-global-switch-expert-dropout-unit",
          "kind": "table",
          "locator": "§2.4 · 表4",
          "page": 11,
          "status": "added",
          "reason": "补训练阶段区分与过度正则化反例",
          "detailIds": [
            "remaining-global-switch-expert-dropout"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 11,
              "locator": "§2.4 · 表4"
            }
          ]
        },
        {
          "id": "remaining-global-switch-prior-knowledge-1",
          "kind": "section",
          "locator": "§2.1 Equation 3",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：容量与溢出；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "容量与溢出"
          ],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 7,
              "locator": "§2.1 Equation 3"
            }
          ]
        },
        {
          "id": "remaining-global-switch-prior-knowledge-2",
          "kind": "section",
          "locator": "§2.2",
          "page": 8,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：负载loss的尺度；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "负载loss的尺度"
          ],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 8,
              "locator": "§2.2"
            }
          ]
        },
        {
          "id": "remaining-global-switch-prior-knowledge-3",
          "kind": "section",
          "locator": "§2.4；Appendix Code Block 15引用",
          "page": 9,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：选择性FP32；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "选择性FP32"
          ],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 9,
              "locator": "§2.4；Appendix Code Block 15引用"
            }
          ]
        },
        {
          "id": "remaining-global-switch-prior-knowledge-4",
          "kind": "section",
          "locator": "Appendix switch_layer code",
          "page": 35,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：容量按每核token实现；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "容量按每核token实现"
          ],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 35,
              "locator": "Appendix switch_layer code"
            }
          ]
        },
        {
          "id": "remaining-global-switch-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2.2 Expert Capacity / Eq. 4–6",
          "page": 7,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：从 GShard top-2 到 Switch top-1 的容量与精度",
          "detailIds": [],
          "priorCoverage": [
            "google-gshard-switch-routing"
          ],
          "evidence": [
            {
              "sourceId": "switch",
              "locator": "§2.2 Expert Capacity / Eq. 4–6",
              "page": 7
            }
          ]
        },
        {
          "id": "remaining-global-switch-distill-initialization-unit",
          "kind": "table",
          "locator": "§4.2 · 表6",
          "page": 17,
          "status": "added",
          "reason": "补多组件蒸馏的原表对照",
          "detailIds": [
            "remaining-global-switch-distill-initialization"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 17,
              "locator": "§4.2 · 表6"
            }
          ]
        },
        {
          "id": "remaining-global-switch-largest-not-most-unstable-unit",
          "kind": "table",
          "locator": "§5.6 · 表9 / Training instability",
          "page": 23,
          "status": "added",
          "reason": "补稀疏规模与不稳定关系的反例",
          "detailIds": [
            "remaining-global-switch-largest-not-most-unstable"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 23,
              "locator": "§5.6 · 表9 / Training instability"
            }
          ]
        },
        {
          "id": "remaining-global-switch-router-exploration-unit",
          "kind": "table",
          "locator": "附录 C · 表11",
          "page": 30,
          "status": "added",
          "reason": "补附录探索策略负结果与原文方向冲突",
          "detailIds": [
            "remaining-global-switch-router-exploration"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 30,
              "locator": "附录 C · 表11"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: Scaling and sample eﬃciency of Switch Transformers. Left Plot: Scaling prop-",
          "page": 3,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 3,
              "locator": "Figure 1: Scaling and sample eﬃciency of Switch Transformers. Left Plot: Scaling prop-"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2: Illustration of a Switch Transformer encoder block. We replace the dense feed",
          "page": 5,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 5,
              "locator": "Figure 2: Illustration of a Switch Transformer encoder block. We replace the dense feed"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Illustration of token routing dynamics. Each expert processes a ﬁxed batch-size",
          "page": 6,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 6,
              "locator": "Figure 3: Illustration of token routing dynamics. Each expert processes a ﬁxed batch-size"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-1",
          "kind": "table",
          "locator": "Table 1: Benchmarking Switch versus MoE. Head-to-head comparison measuring per step",
          "page": 9,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-capacity-performance"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 9,
              "locator": "Table 1: Benchmarking Switch versus MoE. Head-to-head comparison measuring per step"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-2",
          "kind": "table",
          "locator": "Table 2: Selective precision. We cast the local routing operations to ﬂoat32 while preserving",
          "page": 10,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 10,
              "locator": "Table 2: Selective precision. We cast the local routing operations to ﬂoat32 while preserving"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-3",
          "kind": "table",
          "locator": "Table 3: Reduced initialization scale improves stability. Reducing the initialization scale",
          "page": 10,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-init-control"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 10,
              "locator": "Table 3: Reduced initialization scale improves stability. Reducing the initialization scale"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-4",
          "kind": "table",
          "locator": "Table 4: Fine-tuning regularization results. A sweep of dropout rates while ﬁne-tuning",
          "page": 11,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-expert-dropout"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 11,
              "locator": "Table 4: Fine-tuning regularization results. A sweep of dropout rates while ﬁne-tuning"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4 demonstrates consistent scaling beneﬁts with the number of experts when training",
          "page": 12,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 12,
              "locator": "Figure 4 demonstrates consistent scaling beneﬁts with the number of experts when training"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5: Speed advantage of Switch Transformer. All models trained on 32 TPUv3 cores",
          "page": 13,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 13,
              "locator": "Figure 5: Speed advantage of Switch Transformer. All models trained on 32 TPUv3 cores"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: Scaling Transformer models with Switch layers or with standard dense model",
          "page": 14,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 14,
              "locator": "Figure 6: Scaling Transformer models with Switch layers or with standard dense model"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-5",
          "kind": "table",
          "locator": "Table 5: Fine-tuning results. Fine-tuning results of T5 baselines and Switch models across",
          "page": 16,
          "status": "excluded",
          "reason": "下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 16,
              "locator": "Table 5: Fine-tuning results. Fine-tuning results of T5 baselines and Switch models across"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-6",
          "kind": "table",
          "locator": "Table 6: Distilling Switch Transformers for Language Modeling. Initializing T5-Base with",
          "page": 17,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-distill-initialization"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 17,
              "locator": "Table 6: Distilling Switch Transformers for Language Modeling. Initializing T5-Base with"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-7",
          "kind": "table",
          "locator": "Table 7: Distillation compression rates. We measure the quality when distilling large sparse",
          "page": 18,
          "status": "excluded",
          "reason": "下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 18,
              "locator": "Table 7: Distillation compression rates. We measure the quality when distilling large sparse"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-8",
          "kind": "table",
          "locator": "Table 8: Distilling a ﬁne-tuned SuperGLUE model. We distill a Switch-Base model ﬁne-",
          "page": 18,
          "status": "excluded",
          "reason": "下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 18,
              "locator": "Table 8: Distilling a ﬁne-tuned SuperGLUE model. We distill a Switch-Base model ﬁne-"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7: Multilingual pre-training on 101 languages.  Improvements of Switch T5 Base",
          "page": 19,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 19,
              "locator": "Figure 7: Multilingual pre-training on 101 languages.  Improvements of Switch T5 Base"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8: Multilingual pre-training on 101 languages. We histogram for each language, the",
          "page": 19,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 19,
              "locator": "Figure 8: Multilingual pre-training on 101 languages. We histogram for each language, the"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9: Data and weight partitioning strategies. Each 4×4 dotted-line grid represents 16",
          "page": 21,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 21,
              "locator": "Figure 9: Data and weight partitioning strategies. Each 4×4 dotted-line grid represents 16"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-9",
          "kind": "table",
          "locator": "Table 9: Switch model design and pre-training performance.  We compare the hyper-",
          "page": 23,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-largest-not-most-unstable"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 23,
              "locator": "Table 9: Switch model design and pre-training performance.  We compare the hyper-"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10: Switch layers in attention. We diagram how to incorporate the Switch layer into",
          "page": 28,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 28,
              "locator": "Figure 10: Switch layers in attention. We diagram how to incorporate the Switch layer into"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-10",
          "kind": "table",
          "locator": "Table 10: Switch attention layer results. All models have 32 experts and train with 524k to-",
          "page": 28,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-attention-precision-fail"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 28,
              "locator": "Table 10: Switch attention layer results. All models have 32 experts and train with 524k to-"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11: Diagram of the No-Token-Left-Behind Routing. Stage 1 is equivalent to Switch",
          "page": 30,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-no-token-left-behind"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 30,
              "locator": "Figure 11: Diagram of the No-Token-Left-Behind Routing. Stage 1 is equivalent to Switch"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-table-11",
          "kind": "table",
          "locator": "Table 11: Router Exploration Strategies. Quality of the Switch Transformer, measured by",
          "page": 30,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-switch-router-exploration"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 30,
              "locator": "Table 11: Router Exploration Strategies. Quality of the Switch Transformer, measured by"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12: Switch Transformer with few experts.  Switch Transformer improves over the",
          "page": 31,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 31,
              "locator": "Figure 12: Switch Transformer with few experts.  Switch Transformer improves over the"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-13",
          "kind": "figure",
          "locator": "Figure 13: Upstream pre-trained quality to downstream model quality. We correlate the",
          "page": 32,
          "status": "excluded",
          "reason": "下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 32,
              "locator": "Figure 13: Upstream pre-trained quality to downstream model quality. We correlate the"
            }
          ]
        },
        {
          "id": "remaining-global-switch-caption-figure-14",
          "kind": "figure",
          "locator": "Figure 14: Pseudo code for the load balance loss for Switch Transformers in Mesh Tensor-",
          "page": 33,
          "status": "excluded",
          "reason": "专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "switch",
              "page": 33,
              "locator": "Figure 14: Pseudo code for the load balance loss for Switch Transformers in Mesh Tensor-"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表11caption末尾lower-is-better与负log-perplexity定义矛盾，此处按数值/前文越高越好解释；No-Token-Left-Behind未给完整量化消融。"
      ],
      "coverageNote": "核对方法与附录A–F的标题结构及本轮所引训练/消融页，特别表1–4/10–11、图11–16和路由代码；预训练/下游微调/蒸馏三阶段分开登记。"
    },
    {
      "sourceId": "gshard",
      "chapterIds": [
        "architecture",
        "systems",
        "optimization",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-gshard-sample-vs-cost",
          "topic": "较深模型省token但未省核心年",
          "content": "固定512专家：12层达到CE0.7需141B token，36层66B；训练1T token的12/36层为4.9/15.5TPU核心年、3.5/11天、BLEU40.0/43.7。",
          "whyItMatters": "样本效率、墙钟效率和资源总成本是三个目标。",
          "scope": "同512 TPUv3核与1M批token，深度/参数和每步计算改变",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 19,
              "locator": "§4.5 · 表2–3"
            }
          ],
          "newContribution": "补深度收益的系统成本原表",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gshard-adam-factor",
          "topic": "GShard的Adafactor与PaLM不是同一套",
          "content": "模型d1024、FFN8192、16头、KV宽128；输入/残差/attention dropout0.1。Adafactor用factored二阶、β1=0、β2=0.99及1−t⁻⁰·⁸日程、更新裁剪1.0，学习率1.0在10K后平方根衰减。",
          "whyItMatters": "优化器同名不能替代状态分解、动量和裁剪对象的核对。",
          "scope": "GShard多语翻译训练附录，不是PaLM配方",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 31,
              "locator": "附录 A.2 · Machine Translation Experiments"
            }
          ],
          "newContribution": "补翻译系统可复现优化器与结构参数",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gshard-flat-beam",
          "topic": "flat beam省KV重排但注意力变长",
          "content": "把beam候选交错放入一条序列，以mask限制每条假设只能看自身历史；扩展beam仅重排0/1mask，避免KV重排，但attention长度变为beam倍。",
          "whyItMatters": "减少内存搬移可能增加算术，收益依内存带宽和实现。",
          "scope": "同训练集群/设备数推理的GShard实现",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 31,
              "locator": "附录 A.1 · Decoding with Flat Beam Search"
            }
          ],
          "newContribution": "补附录推理实现及明确正负不定的约束",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gshard-communication-scope",
          "topic": "AllToAll平方根增长有拓扑与消息量条件",
          "content": "固定每partition发送8或32MB、二维TPU网格，AllToAll随partition数近√D；16→2048分区增加128倍，耗时约9倍。专家128→2048时dispatch/combine份额16%→36%；AllGather若固定输入则输出随D增长、成本O(D)。",
          "whyItMatters": "通信复杂度必须说固定哪个量，不能把特定拓扑规律当任意网络保证。",
          "scope": "GShard二维TPU微基准和MoE前向剖析",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 22,
              "locator": "§5.2–5.3 · 表4 / 图9"
            }
          ],
          "newContribution": "补通信原表的输入/输出量与网络条件",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "把样本省和钱省分开",
          "whenToUse": "比较深度或专家数",
          "howToApply": "同时记到目标loss的token、每步时长、卡数和全程核心小时。",
          "howToCheck": "按等质量及等预算各比较一次，不把最短天数当最低成本。",
          "limit": "数据批量、设备和参数不一致时应标描述性比较。",
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 19,
              "locator": "表2–3"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-gshard-sample-vs-cost-unit",
          "kind": "table",
          "locator": "§4.5 · 表2–3",
          "page": 19,
          "status": "added",
          "reason": "补深度收益的系统成本原表",
          "detailIds": [
            "remaining-global-gshard-sample-vs-cost"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 19,
              "locator": "§4.5 · 表2–3"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-adam-factor-unit",
          "kind": "appendix-section",
          "locator": "附录 A.2 · Machine Translation Experiments",
          "page": 31,
          "status": "added",
          "reason": "补翻译系统可复现优化器与结构参数",
          "detailIds": [
            "remaining-global-gshard-adam-factor"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 31,
              "locator": "附录 A.2 · Machine Translation Experiments"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-flat-beam-unit",
          "kind": "appendix-section",
          "locator": "附录 A.1 · Decoding with Flat Beam Search",
          "page": 31,
          "status": "added",
          "reason": "补附录推理实现及明确正负不定的约束",
          "detailIds": [
            "remaining-global-gshard-flat-beam"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 31,
              "locator": "附录 A.1 · Decoding with Flat Beam Search"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-prior-knowledge-1",
          "kind": "section",
          "locator": "§3.1",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：组内容量；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "组内容量"
          ],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 6,
              "locator": "§3.1"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-prior-knowledge-2",
          "kind": "section",
          "locator": "Algorithm 1 lines 15–22",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：第二专家随机派发；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "第二专家随机派发"
          ],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 7,
              "locator": "Algorithm 1 lines 15–22"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-prior-knowledge-3",
          "kind": "section",
          "locator": "§3.1 Expert capacity",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：溢出走残差；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "溢出走残差"
          ],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 6,
              "locator": "§3.1 Expert capacity"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-prior-knowledge-4",
          "kind": "section",
          "locator": "§3.1 Algorithm 2说明",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：张量表达路由；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "张量表达路由"
          ],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 7,
              "locator": "§3.1 Algorithm 2说明"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-prior-priorclaims-1",
          "kind": "section",
          "locator": "§2.2 Expert capacity / local group dispatch",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：从 GShard top-2 到 Switch top-1 的容量与精度",
          "detailIds": [],
          "priorCoverage": [
            "google-gshard-switch-routing"
          ],
          "evidence": [
            {
              "sourceId": "gshard",
              "locator": "§2.2 Expert capacity / local group dispatch",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-gshard-communication-scope-unit",
          "kind": "table",
          "locator": "§5.2–5.3 · 表4 / 图9",
          "page": 22,
          "status": "added",
          "reason": "补通信原表的输入/输出量与网络条件",
          "detailIds": [
            "remaining-global-gshard-communication-scope"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 22,
              "locator": "§5.2–5.3 · 表4 / 图9"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1: Multilingual translation quality (average ∆BLEU comparing to bilingual baselines) im-",
          "page": 2,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 2,
              "locator": "Figure 1: Multilingual translation quality (average ∆BLEU comparing to bilingual baselines) im-"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2: Comparison between MPMD and our proposed SPMD partitioning of a Dot operator",
          "page": 4,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 4,
              "locator": "Figure 2: Comparison between MPMD and our proposed SPMD partitioning of a Dot operator"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3: Illustration of scaling of Transformer Encoder with MoE Layers. The MoE layer replaces",
          "page": 5,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 5,
              "locator": "Figure 3: Illustration of scaling of Transformer Encoder with MoE Layers. The MoE layer replaces"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6: Translation quality comparison of multilingual MoE Transformer models trained with",
          "page": 16,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 16,
              "locator": "Figure 6: Translation quality comparison of multilingual MoE Transformer models trained with"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-table-1",
          "kind": "table",
          "locator": "Table 1: MoE Transformer model family. To achieve desired capacity we i) increased the depth by",
          "page": 17,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 17,
              "locator": "Table 1: MoE Transformer model family. To achieve desired capacity we i) increased the depth by"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-table-2",
          "kind": "table",
          "locator": "Table 2: The number of tokens have been seen by a model during training to reach three different",
          "page": 19,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gshard-sample-vs-cost"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 19,
              "locator": "Table 2: The number of tokens have been seen by a model during training to reach three different"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8. These are AllToAll operators, and as we will discuss in Section 5.3, their cost is O(  D).",
          "page": 22,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 22,
              "locator": "Figure 8. These are AllToAll operators, and as we will discuss in Section 5.3, their cost is O(  D)."
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-table-4",
          "kind": "table",
          "locator": "Table 4: Scalability of partitioned operators.  Abbreviation for communication primitives: AR:",
          "page": 22,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gshard-communication-scope"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 22,
              "locator": "Table 4: Scalability of partitioned operators.  Abbreviation for communication primitives: AR:"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9: Performance scaling of communication, AllReduce and AllToAll. Log scale on both                                     √",
          "page": 23,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gshard-communication-scope"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 23,
              "locator": "Figure 9: Performance scaling of communication, AllReduce and AllToAll. Log scale on both                                     √"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-10",
          "kind": "figure",
          "locator": "Figure 10: An example of two different device assignments based on the device topology. A 2D",
          "page": 32,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 32,
              "locator": "Figure 10: An example of two different device assignments based on the device topology. A 2D"
            }
          ]
        },
        {
          "id": "remaining-global-gshard-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12 describes the sequence of operations for a general halo exchange. First, we calculate",
          "page": 33,
          "status": "excluded",
          "reason": "SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gshard",
              "page": 33,
              "locator": "Figure 12 describes the sequence of operations for a general halo exchange. First, we calculate"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "宽度/深度表同时改变硬件和部分全局批，不代表等算力能力对照；flat beam对特定实现正负皆可能。"
      ],
      "coverageNote": "核对§2–5和附录A.1–A.4的结构与本轮所引训练/工程页：表1–4、图6–13和算法1–2；补样本效率与硬件年、翻译训练配置及flat beam代价。"
    },
    {
      "sourceId": "gspmd",
      "chapterIds": [
        "systems",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-gspmd-mesh-shape",
          "topic": "相同设备数换网格形状会改变效率",
          "content": "16B窄层Transformer，256设备batch192，网格(8,32)步时5.71s、FLOPs27.1%，(32,8)3.36s、41.3%；峰值内存14.8/14.1GB。",
          "whyItMatters": "设备积相同不代表通信相同，应把高通信维放在更小分片轴。",
          "scope": "TPUv3、64层16B、同批量网格对照",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 10,
              "locator": "§5.1 · 表3"
            }
          ],
          "newContribution": "补编译分片机制的原表硬件验收",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gspmd-raw-flops-negative",
          "topic": "profiler利用率更高仍可能训练更慢",
          "content": "16B窄层pipeline网格(4,16,4)的16×64微批方案22.3s、raw FLOPs58.0%、bubble14.8%、recompute21.3%；正文指出最佳流水方案仍比2D(32,8)慢24%。raw统计包含padding气泡和重算。",
          "whyItMatters": "忙着做无用计算也能抬高仪表利用率。",
          "scope": "同16B模型，布局/批组织改变；须比较归一化有效吞吐",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 11,
              "locator": "§5.2 · 表4"
            }
          ],
          "newContribution": "补raw/util和模型有用工作口径的反例",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-gspmd-moe-communication",
          "topic": "弱扩展不让AllToAll份额保持常数",
          "content": "每设备一专家，32/128/512/2048专家的步时0.98/1.01/1.10/1.51s，AllToAll占比2/6/9/11%；专家大小固定但batch随设备128→8192。",
          "whyItMatters": "专家数增大保住每卡计算仍会增加路由和通信。",
          "scope": "MoE弱扩展，非同global batch强扩展",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 12,
              "locator": "§5.4 · 表6"
            }
          ],
          "newContribution": "补专家扩展的通信增长和分母",
          "priorCoverage": []
        }
      ],
      "takeaways": [
        {
          "idea": "以有效吞吐复核profiler利用率",
          "whenToUse": "比较并行网格",
          "howToApply": "记录raw FLOPs之外的bubble、重算与每有效token成本。",
          "howToCheck": "同模型同数据量比较墙钟和峰值内存。",
          "limit": "表4流水与表3每步批不同，步时必须先归一化。",
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 11,
              "locator": "表4"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-gspmd-mesh-shape-unit",
          "kind": "table",
          "locator": "§5.1 · 表3",
          "page": 10,
          "status": "added",
          "reason": "补编译分片机制的原表硬件验收",
          "detailIds": [
            "remaining-global-gspmd-mesh-shape"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 10,
              "locator": "§5.1 · 表3"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-raw-flops-negative-unit",
          "kind": "table",
          "locator": "§5.2 · 表4",
          "page": 11,
          "status": "added",
          "reason": "补raw/util和模型有用工作口径的反例",
          "detailIds": [
            "remaining-global-gspmd-raw-flops-negative"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 11,
              "locator": "§5.2 · 表4"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-moe-communication-unit",
          "kind": "table",
          "locator": "§5.4 · 表6",
          "page": 12,
          "status": "added",
          "reason": "补专家扩展的通信增长和分母",
          "detailIds": [
            "remaining-global-gspmd-moe-communication"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 12,
              "locator": "§5.4 · 表6"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-prior-knowledge-1",
          "kind": "section",
          "locator": "§3 迭代带优先级传播",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：迭代带优先级传播；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "迭代带优先级传播"
          ],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 5,
              "locator": "§3 迭代带优先级传播"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-prior-knowledge-2",
          "kind": "section",
          "locator": "§3 gradient annotation",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：反向继承分片；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "反向继承分片"
          ],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 6,
              "locator": "§3 gradient annotation"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-prior-knowledge-3",
          "kind": "section",
          "locator": "§4.1",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：不整除需要动态mask；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "不整除需要动态mask"
          ],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 7,
              "locator": "§4.1"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-prior-knowledge-4",
          "kind": "section",
          "locator": "§4.2 Halo exchange；p8 Figure",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：reshape也可能通信；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "reshape也可能通信"
          ],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 7,
              "locator": "§4.2 Halo exchange；p8 Figure"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-prior-priorclaims-1",
          "kind": "section",
          "locator": "§3.1–3.3，张量 layout 和网格",
          "page": 3,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：GSPMD 用张量布局生成实际 collective 通信",
          "detailIds": [],
          "priorCoverage": [
            "google-gspmd-sharding"
          ],
          "evidence": [
            {
              "sourceId": "gspmd",
              "locator": "§3.1–3.3，张量 layout 和网格",
              "page": 3
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1. Examples of the three types of sharding on a data tensor,     one operand and are inherited by the output.",
          "page": 3,
          "status": "excluded",
          "reason": "分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 3,
              "locator": "Figure 1. Examples of the three types of sharding on a data tensor,     one operand and are inherited by the output."
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4. Comparison between sharding propagation algorithms      1) creating a customized program for each of the partitions",
          "page": 6,
          "status": "excluded",
          "reason": "分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 6,
              "locator": "Figure 4. Comparison between sharding propagation algorithms      1) creating a customized program for each of the partitions"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-caption-figure-6",
          "kind": "figure",
          "locator": "Figure 6. Recursive partitioning of 𝐴𝐶= 𝑒𝑖𝑛𝑠𝑢𝑚(𝐴𝐵, 𝐵𝐶). Letters",
          "page": 8,
          "status": "excluded",
          "reason": "分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 8,
              "locator": "Figure 6. Recursive partitioning of 𝐴𝐶= 𝑒𝑖𝑛𝑠𝑢𝑚(𝐴𝐵, 𝐵𝐶). Letters"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-caption-table-2",
          "kind": "table",
          "locator": "Table 2. Benchmarks for dense Transformer with wide layers. The",
          "page": 10,
          "status": "excluded",
          "reason": "分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 10,
              "locator": "Table 2. Benchmarks for dense Transformer with wide layers. The"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-caption-table-4",
          "kind": "table",
          "locator": "Table 4. Benchmarks for pipelining on the same model in Table 3.            Bubbles       9.6%   29.9%    9.0%    10.4%   31.0%   10.0%",
          "page": 11,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-gspmd-raw-flops-negative"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 11,
              "locator": "Table 4. Benchmarks for pipelining on the same model in Table 3.            Bubbles       9.6%   29.9%    9.0%    10.4%   31.0%   10.0%"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-caption-table-7",
          "kind": "table",
          "locator": "Table 7 shows the performance results of different config-     performance of spatially partitioned 3D U-Net to evaluate",
          "page": 12,
          "status": "excluded",
          "reason": "分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 12,
              "locator": "Table 7 shows the performance results of different config-     performance of spatially partitioned 3D U-Net to evaluate"
            }
          ]
        },
        {
          "id": "remaining-global-gspmd-caption-table-9",
          "kind": "table",
          "locator": "Table 9. XLA operators used by GSPMD to handle non-uniform      ble by 𝑑𝑖𝑙𝑎𝑡𝑖𝑜𝑛. In this case, the low padding sizes vary on",
          "page": 15,
          "status": "excluded",
          "reason": "分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "gspmd",
              "page": 15,
              "locator": "Table 9. XLA operators used by GSPMD to handle non-uniform      ble by 𝑑𝑖𝑙𝑎𝑡𝑖𝑜𝑛. In this case, the low padding sizes vary on"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "raw FLOPs利用率包含padding/bubble/recompute，不能视为有用模型FLOPs；不同网格的最优性依宽度/批量/硬件。"
      ],
      "coverageNote": "核对16页的标题结构以及分片方法、所引实验和附录halo说明，新增表3–7设备网格、bubble/raw FLOPs和MoE扩展统计；CNN空间分片作为旁支登记。"
    },
    {
      "sourceId": "pathways",
      "chapterIds": [
        "systems",
        "evaluation"
      ],
      "details": [
        {
          "id": "remaining-global-pathways-pipeline-throughput",
          "topic": "同128核流水阶段增多也有开销",
          "content": "3B模型128TPU：SPMD125.7Ktoken/s；流水S4/M16为133.7K，S8/M32为132.7K，S16/M64为131.4K。微批每次4例，全局2048例，训练超参固定。",
          "whyItMatters": "流水气泡和SPMD集合通信可互相权衡，不能预设一个必胜。",
          "scope": "特定3B/128核训练配置",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 10,
              "locator": "§5.3 · 表2 / 图10"
            }
          ],
          "newContribution": "补系统微基准之外的真实模型等批对照",
          "priorCoverage": []
        },
        {
          "id": "remaining-global-pathways-cross-island",
          "topic": "跨岛先本地归约再跨网传巨量梯度",
          "content": "64B在两个512核岛、136B在两个1024核岛；先ICI归约，再经DCN全局规约分别457GB/1030GB；相对同总设备单岛吞吐约97%。",
          "whyItMatters": "字节数是全局规约量，不是每主机每步传这么多。",
          "scope": "Pathways两个大模型实验，不混PaLM两pod的1.3GB/host",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 10,
              "locator": "§5.3 · 跨island experiments"
            }
          ],
          "newContribution": "补系统规模/通信总量和对照基准",
          "priorCoverage": [
            "google-palm-pathways-mesh"
          ]
        },
        {
          "id": "remaining-global-pathways-scheduling-static",
          "topic": "统一调度需要一致顺序和可知资源",
          "content": "TPU程序不可本地抢占，跨设备通信执行顺序不一致会死锁；编译函数输入输出类型/形状预先已知，循环次数已知或有上界，条件分支输出类型相同且预分配足够任一路资源。",
          "whyItMatters": "单控制器灵活性依托规则计算块，不能自动支持任意动态形状/抢占。",
          "scope": "论文当时TPU/XLA执行契约",
          "kind": "reported",
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 18,
              "locator": "附录 A/B · compiled functions / gang scheduling"
            }
          ],
          "newContribution": "补静态调度便利背后的实际限制",
          "priorCoverage": [
            "静态信息解除主机串行"
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "把跨网字节标清聚合层级",
          "whenToUse": "评估跨岛训练",
          "howToApply": "分别记每主机、每组及全局规约字节与重叠时间。",
          "howToCheck": "与同总设备单岛和原局部规模分别比较。",
          "limit": "97%并非任意网络或模型的通用效率。",
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 10,
              "locator": "§5.3"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "remaining-global-pathways-pipeline-throughput-unit",
          "kind": "table",
          "locator": "§5.3 · 表2 / 图10",
          "page": 10,
          "status": "added",
          "reason": "补系统微基准之外的真实模型等批对照",
          "detailIds": [
            "remaining-global-pathways-pipeline-throughput"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 10,
              "locator": "§5.3 · 表2 / 图10"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-cross-island-unit",
          "kind": "section",
          "locator": "§5.3 · 跨island experiments",
          "page": 10,
          "status": "added",
          "reason": "补系统规模/通信总量和对照基准",
          "detailIds": [
            "remaining-global-pathways-cross-island"
          ],
          "priorCoverage": [
            "google-palm-pathways-mesh"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 10,
              "locator": "§5.3 · 跨island experiments"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-scheduling-static-unit",
          "kind": "appendix-section",
          "locator": "附录 A/B · compiled functions / gang scheduling",
          "page": 18,
          "status": "added",
          "reason": "补静态调度便利背后的实际限制",
          "detailIds": [
            "remaining-global-pathways-scheduling-static"
          ],
          "priorCoverage": [
            "静态信息解除主机串行"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 18,
              "locator": "附录 A/B · compiled functions / gang scheduling"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-prior-knowledge-1",
          "kind": "section",
          "locator": "§4 Figure 3",
          "page": 5,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：控制与数据路径分离；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "控制与数据路径分离"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 5,
              "locator": "§4 Figure 3"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-prior-knowledge-2",
          "kind": "section",
          "locator": "§4.4 Figure 4",
          "page": 6,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：静态信息解除主机串行；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "静态信息解除主机串行"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 6,
              "locator": "§4.4 Figure 4"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-prior-knowledge-3",
          "kind": "section",
          "locator": "§5.1",
          "page": 7,
          "status": "already-covered",
          "reason": "旧论文知识已具体覆盖：控制开销基准拆三档；本轮不重复该结论。",
          "detailIds": [],
          "priorCoverage": [
            "控制开销基准拆三档"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 7,
              "locator": "§5.1"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-prior-priorclaims-1",
          "kind": "section",
          "locator": "§4.4–4.6 异步调度与运行时",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：PaLM 两级 TPU 网格、跨 pod 梯度与无流水训练",
          "detailIds": [],
          "priorCoverage": [
            "google-palm-pathways-mesh"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "locator": "§4.4–4.6 异步调度与运行时",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-pathways-prior-priorclaims-2",
          "kind": "section",
          "locator": "§4.4–4.6 异步调度与运行时",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemini 1.0 的内存冗余、热备与有效进度",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini1-resilience"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "locator": "§4.4–4.6 异步调度与运行时",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-pathways-prior-priorclaims-3",
          "kind": "section",
          "locator": "§4.4–4.6 异步调度与运行时",
          "page": 6,
          "status": "already-covered",
          "reason": "旧工程论点已覆盖该具体范围：Gemini 2.5 的 slice 弹性与分阶段静默错误检查",
          "detailIds": [],
          "priorCoverage": [
            "google-gemini25-elasticity-sdc"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "locator": "§4.4–4.6 异步调度与运行时",
              "page": 6
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-1",
          "kind": "figure",
          "locator": "Figure 1. Comparison of dispatch overheads and communication patterns between multi-controller and single-controller systems. (a) Jax",
          "page": 3,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 3,
              "locator": "Figure 1. Comparison of dispatch overheads and communication patterns between multi-controller and single-controller systems. (a) Jax"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-2",
          "kind": "figure",
          "locator": "Figure 2. Python user code example for PATHWAYS running   may ask for “virtual slices” of the island with speciﬁc 2D or",
          "page": 4,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 4,
              "locator": "Figure 2. Python user code example for PATHWAYS running   may ask for “virtual slices” of the island with speciﬁc 2D or"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-3",
          "kind": "figure",
          "locator": "Figure 3. PATHWAYS system overview. (Left) Distributed computation expressed as a DAG where each node represents an individual",
          "page": 5,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "控制与数据路径分离"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 5,
              "locator": "Figure 3. PATHWAYS system overview. (Left) Distributed computation expressed as a DAG where each node represents an individual"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-4",
          "kind": "figure",
          "locator": "Figure 4. Sequential vs. Parallel dispatch for a three-node program. When a computation’s on-device execution time is shorter than the",
          "page": 6,
          "status": "already-covered",
          "reason": "旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。",
          "detailIds": [],
          "priorCoverage": [
            "静态信息解除主机串行"
          ],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 6,
              "locator": "Figure 4. Sequential vs. Parallel dispatch for a three-node program. When a computation’s on-device execution time is shorter than the"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-5",
          "kind": "figure",
          "locator": "Figure 5. Dispatch overhead of PATHWAYS compared to TF, JAX,    Figure 6. Smallest computation to match throughput between",
          "page": 7,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 7,
              "locator": "Figure 5. Dispatch overhead of PATHWAYS compared to TF, JAX,    Figure 6. Smallest computation to match throughput between"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-7",
          "kind": "figure",
          "locator": "Figure 7. Parallel vs. Sequential Async Dispatch in PATHWAYS.",
          "page": 8,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 8,
              "locator": "Figure 7. Parallel vs. Sequential Async Dispatch in PATHWAYS."
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-8",
          "kind": "figure",
          "locator": "Figure 8. Aggregate throughput of concurrent programs (compute    Figure 9. Traces of a sample of cores on PATHWAYS showing inter-",
          "page": 9,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 9,
              "locator": "Figure 8. Aggregate throughput of concurrent programs (compute    Figure 9. Traces of a sample of cores on PATHWAYS showing inter-"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-9",
          "kind": "figure",
          "locator": "Figure 9 shows traces of a sample of 128 cores on PATH-",
          "page": 9,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 9,
              "locator": "Figure 9 shows traces of a sample of 128 cores on PATH-"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-table-2",
          "kind": "table",
          "locator": "Table 2. Training throughput (tokens/s) of 3B Transformer lan-          4 islands of 32 TPUs     16 pipeline stages in each direction,",
          "page": 10,
          "status": "added",
          "reason": "本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。",
          "detailIds": [
            "remaining-global-pathways-pipeline-throughput"
          ],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 10,
              "locator": "Table 2. Training throughput (tokens/s) of 3B Transformer lan-          4 islands of 32 TPUs     16 pipeline stages in each direction,"
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-11",
          "kind": "figure",
          "locator": "Figure 11. Traces of a sample of TPU cores for Figure 8. PATHWAYS showing interleaving of gang-scheduled concurrent programs.",
          "page": 19,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 19,
              "locator": "Figure 11. Traces of a sample of TPU cores for Figure 8. PATHWAYS showing interleaving of gang-scheduled concurrent programs."
            }
          ]
        },
        {
          "id": "remaining-global-pathways-caption-figure-12",
          "kind": "figure",
          "locator": "Figure 12. 64B Transformer model training data parallel over two islands of 512 TPUs each. The trace highlights the relatively small",
          "page": 19,
          "status": "excluded",
          "reason": "系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。",
          "detailIds": [],
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "pathways",
              "page": 19,
              "locator": "Figure 12. 64B Transformer model training data parallel over two islands of 512 TPUs each. The trace highlights the relatively small"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "97%跨岛吞吐只适用于报告64B/136B配置；资源形状事先已知的约束限制一般动态程序外推。"
      ],
      "coverageNote": "核对20页方法/评估与附录A–D；补表2实际训练、跨岛通信及附录静态资源/死锁约束；旧三类微基准不重复。"
    }
  ],
  "lessonSections": {
    "data": [
      {
        "title": "高质量重复要同时防信息缩水和领域偏科",
        "body": "把资料选得更严格后，原始独立内容会减少；同样token预算就会读更多遍。重复不是一定无效，但应把“来源本来有多少”“读了几遍”“本轮占多少”分开统计。OLMo2的Dolmino表13把source%与mix%分列，正好说明两者分母不同。OLMo3代理实验里，只留top5%再重复11.1次不如分质量桶的重采样，且数学代码偏置混合会压低通识问答。实际选配方时，先用同预算小实验画各领域结果，再决定愿意付出的代价。",
        "level": "advanced",
        "example": "质量阈值变严格但Code BPB更差时，先查独立样本和重复次数，不要直接再加过滤。",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 25,
            "locator": "表13"
          },
          {
            "sourceId": "olmo3",
            "page": 91,
            "locator": "表39–40"
          },
          {
            "sourceId": "olmo3",
            "page": 27,
            "locator": "表7"
          }
        ]
      }
    ],
    "optimization": [
      {
        "title": "平均权重是一项需要逐领域验收的干预",
        "body": "不同数据顺序会让从相同起点出发的模型落在不同权重位置。平均这些权重，有机会抵消顺序噪声，也可能改变某些较脆弱领域的预测。因此，“总体更好”不等于“每项都不差”。OLMo2表14的mix E三点平均把OLMES从73.4提到75.3，但按原表GSM*从60.5降到43.0；这构成对论文caption和正文概括的局部例外。应先保存各单点，再检查平均后的领域指标和原始输出，达不到用途要求时保留单模型或重新选择组合。",
        "level": "advanced",
        "example": "GSM*是开发用200题子集。记录该名字和样本范围，不能把反例改成完整GSM8K结论。",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 26,
            "locator": "表14"
          }
        ]
      }
    ],
    "evaluation": [
      {
        "title": "零分可能先告诉你解析器坏了",
        "body": "基准通常先让模型生成文本，再由程序抽出答案。若中训引入新special token，模型可能在答案前后输出这些符号，数学推理本身尚在，程序却一题也认不出来。Olmo3加入未在主训见过的chat special token后，GSM8K从49.43降为0；普通文本模板没有同样崩溃，作者主要归因于解析干扰。这要求调试顺序从原始输出、token化和解析成功率开始，然后才判断知识或推理是否遗忘。训练格式是能力评估的输入契约。",
        "level": "advanced",
        "example": "把原始生成样本、去模板后的文本与解析答案同时保存，区分真的答错和格式拒收。",
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 28,
            "locator": "§3.5.4 · Leave special tokens for SFT"
          }
        ]
      },
      {
        "title": "窗口验收要从单针走向多目标和消歧",
        "body": "一个长序列里只有一个独特秘密，模型只需定位一次；同时要求找100个秘密，还要避免遗漏，而相似主题的两段内容需要区分顺序与指代。Gemini1.5的单针接近满分，并没有让百针召回也接近满分：后者在128K约70%，到1M仍大于60%。MRCR另外用相似请求测试定位和重现，所测能力又不同。长窗验收应同时保留单针、多个目标、近似干扰、真实综合任务，并按位置、长度、输出上限细分错误。",
        "level": "advanced",
        "example": "Llama3每次扩窗还要求短任务恢复；长窗过关不应以牺牲已有短任务为默认前提。",
        "evidence": [
          {
            "sourceId": "gemini15",
            "page": 15,
            "locator": "图11"
          },
          {
            "sourceId": "gemini15",
            "page": 16,
            "locator": "图12"
          },
          {
            "sourceId": "llama3",
            "page": 14,
            "locator": "§3.4.2"
          }
        ]
      }
    ],
    "systems": [
      {
        "title": "设备很忙，不等于有用训练很快",
        "body": "加速器利用率取决于计数器把哪些计算算作工作。GSPMD的raw FLOPs会计入padding、流水气泡和重算，所以数字很高仍可能比另一网格更慢。Llama3另外记录有用训练时间占经过时间，排除了故障恢复等无净进度时段。工程上需要三本账：算法实际需要的计算、硬件执行的计算、真正新增的训练步。比较方案时用相同模型和有效token预算看墙钟，并把显存、重算和恢复分别解释，才不会被单个百分比误导。",
        "level": "advanced",
        "example": "模型在回滚重跑时GPU仍可100%忙碌，但这段不能算成新的训练进度。",
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 11,
            "locator": "表4及raw FLOPs口径"
          },
          {
            "sourceId": "llama3",
            "page": 13,
            "locator": "§3.3.4"
          }
        ]
      }
    ],
    "architecture": [
      {
        "title": "稀疏路由修复要验目标质量",
        "body": "稀疏专家有每批容量，热点token会溢出。直觉上，把溢出token派给还有空位的专家应该更好，但专家已经与某类表示共同学习，换到次选不一定保持输出。Switch的No-Token-Left-Behind几乎消除了丢token，却没有得到预期质量和稳定收益。Mixtral又显示深层相邻token会反复选同一专家，意味着总量均匀也可能发生局部突发。因此路由优化同时要测容量、短窗口排队、训练质量和低精度稳定性，不能只看丢token率下降。",
        "level": "advanced",
        "example": "若路由drop率减少但验证质量未改善，检查次选专家是否破坏了已学关联；这是作者的机制猜测，不是已证明的根因。",
        "evidence": [
          {
            "sourceId": "switch",
            "page": 29,
            "locator": "附录B"
          },
          {
            "sourceId": "mixtral",
            "page": 8,
            "locator": "表5"
          },
          {
            "sourceId": "switch",
            "page": 28,
            "locator": "表10"
          }
        ]
      }
    ],
    "scaling": [
      {
        "title": "把训练预算和推理预算分开记录",
        "body": "更多训练token、更多候选输出和更长思考轨迹都消耗计算，但发生在不同位置。Gemini1.0的MMLU90.04%来自32次CoT加不确定性路由，简单32次多数票只有84.99%；Gemini2.5还能改变内部思考token预算。这说明榜单变化可能来自决策规则或推理开销，不能全部推回预训练配方。应该为同一检查点保留贪心基线、固定采样预算和预算扫描结果，再把训练计算单列，比较用户实际要支付的质量与延迟。",
        "level": "advanced",
        "example": "32候选先投票再回退greedy，和只生成一次答案不是同样的推理成本。",
        "evidence": [
          {
            "sourceId": "gemini1",
            "page": 74,
            "locator": "图9"
          },
          {
            "sourceId": "gemini25",
            "page": 6,
            "locator": "图4"
          }
        ]
      }
    ]
  },
  comparisons,
}
