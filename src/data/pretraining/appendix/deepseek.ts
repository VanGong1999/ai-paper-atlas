import type { AppendixPackage } from './types'

export const packageData: AppendixPackage = {
  "papers": [
    {
      "sourceId": "deepseek-llm",
      "chapterIds": [
        "data",
        "scaling",
        "evaluation"
      ],
      "details": [
        {
          "id": "appendix-deepseek-llm-dedup",
          "topic": "去重窗口改变删除率",
          "content": "参与去重的快照数从 1、2、6、12、16、22、41 增至 91 时，文档去重率依次为 22.2%、46.7%、55.7%、69.9%、75.7%、76.3%、81.6%、89.8%。",
          "whyItMatters": "相同名字的清洗步骤会因检索范围而改变保留样本分布，单快照统计不能预测跨年重复。",
          "scope": "Common Crawl 文档级统计，分母不是 token。",
          "kind": "reported",
          "newContribution": "补足去重范围与八个实际删除率，既有记录只解释去重方法。",
          "priorCoverage": [
            "deepseek-data-mixture"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 4,
              "locator": "表 1 · Common Crawl dumps"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-proxy",
          "topic": "小代理模型对预算口径格外敏感",
          "content": "词表 102,400、长度 4,096 下，8 层宽 512 的 6N₁/M 与 6N₂/M 为 0.43、1.32；80 层宽 8,192 时为 0.92、0.94。附录复用同一批 IsoFLOP 运行重拟合，6N₁ 倾向高估大模型性能，6N₂ 倾向低估。",
          "whyItMatters": "预算横轴的误差随规模变化，会扭曲外推斜率。",
          "scope": "N₁ 排除嵌入，N₂ 包含嵌入，M 为含注意力、不含词表计算的每 token 非嵌入 FLOPs。",
          "kind": "reported",
          "newContribution": "补两档模型的原表比值与附录重新拟合的误差方向。",
          "priorCoverage": [
            "deepseek-budget-scaling"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 10,
              "locator": "表 3；附录 A.2 图 6（页 30–31）"
            },
            {
              "sourceId": "deepseek-llm",
              "page": 30,
              "locator": "附录 A.2 图 6"
            },
            {
              "sourceId": "deepseek-llm",
              "page": 31,
              "locator": "附录 A.2 续文"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-base-code",
          "topic": "同一基座的 Python 与多语言代码评测",
          "content": "67B Base 在 HumanEval Python、多语言 HumanEval、MBPP 分别为 42.7%、37.2%、57.4%。表中与各类代码专模比较时，模型规模与训练数据并未配平。",
          "whyItMatters": "语言切片和测试集会改变所得结论，保留各协议可避免错误合并。",
          "scope": "只取预训练模型组的 67B Base 行。",
          "kind": "reported",
          "newContribution": "补充原表多语言评测及其与 Python 行内分数的差异。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 31,
              "locator": "附录 A · 表 15，Pre-Trained Models 行"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-shots",
          "topic": "表头的 few-shot 数目是上限",
          "content": "7B、67B 基座的 Pile-test BPB 为 0.725、0.642。与其他基座比较时，DROP 用 F1，其余任务依原表协议。表列测试示例数是上限：上下文不足或同一阅读篇章可用例子不足时会减小，作者点名 RACE。",
          "whyItMatters": "复制基准表头的 5-shot 仍可能复制错 prompts。分数差距要结合每道题实际能容纳的示例解释。",
          "scope": "作者内部评估框架，7B/67B 分属不同模型。",
          "kind": "reported",
          "newContribution": "补评测时缩减示例数的两种触发条件，以及同表 BPB 的分母。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 15,
              "locator": "表 5 · Pile-test 与提示长度脚注"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-model-shapes",
          "topic": "模型放大时同时改变查询头与 KV 头配比",
          "content": "两种模型同训 2.0T token、上下文 4,096。7B 为 30 层，32 个 Q 头与 32 个 KV 头；67B 为 95 层，64 个 Q 头与 8 个 KV 头。两者的序列批分别为 2,304、4,608。",
          "whyItMatters": "观察模型规模变化时，注意力分组与每次更新用的序列数也在变化，表 5 的能力差距不能归给层数。",
          "scope": "DeepSeek LLM 原始两档公开基座。",
          "kind": "reported",
          "newContribution": "已有 67B 模型卡给出大档头数与批量；补 7B 的头数、层数、序列批，以及同 token 的组内配对。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 5,
              "locator": "表 2 · 7B / 67B 训练规格"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用同一批小跑重标横轴",
          "whenToUse": "代理模型词表或上下文与目标模型差异明显时。",
          "howToApply": "分别按非嵌入参数、全参数和含注意力的开销核算横轴，保持原检查点和验证文本相同后重新拟合。",
          "howToCheck": "查看留出大模型的 BPB 预测残差及其正负方向。",
          "limit": "原表在 4,096 上下文估算，硬件耗时需要另测。",
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 10,
              "locator": "表 3；附录 A.2 图 6"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-llm-dedup-source",
          "kind": "table",
          "page": 4,
          "locator": "表 1 · Common Crawl dumps",
          "status": "added",
          "reason": "补足去重范围与八个实际删除率，既有记录只解释去重方法。",
          "priorCoverage": [
            "deepseek-data-mixture"
          ],
          "detailIds": [
            "appendix-deepseek-llm-dedup"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 4,
              "locator": "表 1 · Common Crawl dumps"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-proxy-source",
          "kind": "table",
          "page": 10,
          "locator": "表 3；附录 A.2 图 6（页 30–31）",
          "status": "added",
          "reason": "补两档模型的原表比值与附录重新拟合的误差方向。",
          "priorCoverage": [
            "deepseek-budget-scaling"
          ],
          "detailIds": [
            "appendix-deepseek-llm-proxy"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 10,
              "locator": "表 3；附录 A.2 图 6（页 30–31）"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-base-code-source",
          "kind": "table",
          "page": 31,
          "locator": "附录 A · 表 15，Pre-Trained Models 行",
          "status": "added",
          "reason": "补充原表多语言评测及其与 Python 行内分数的差异。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-llm-base-code"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 31,
              "locator": "附录 A · 表 15，Pre-Trained Models 行"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-schedules",
          "kind": "figure",
          "page": 6,
          "locator": "图 1–3 · 调度器与近优区域",
          "status": "already-covered",
          "reason": "既有条目记录学习率台阶、近优定义与扫描方法。",
          "priorCoverage": [
            "可复用调度",
            "近优区域"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 6,
              "locator": "图 1–3 · 调度器与近优区域"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-alignment",
          "kind": "table",
          "page": 16,
          "locator": "表 6–14、17 · 对齐、偏好和安全",
          "status": "excluded",
          "reason": "展示 Chat、DPO 与提示设置的结果，不能识别基础训练的单一增量。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 16,
              "locator": "表 6–14、17 · 对齐、偏好和安全"
            },
            {
              "sourceId": "deepseek-llm",
              "page": 20,
              "locator": "表 10 · 安全评估"
            },
            {
              "sourceId": "deepseek-llm",
              "page": 21,
              "locator": "表 11–13 · 对齐与提示"
            },
            {
              "sourceId": "deepseek-llm",
              "page": 32,
              "locator": "表 17 · DPO"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-formats",
          "kind": "appendix-section",
          "page": 33,
          "locator": "附录评测格式 · 表 18–40（页 33–48）",
          "status": "excluded",
          "reason": "各表给任务提示或候选答案示例；它们不构成训练数据或受控消融。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 33,
              "locator": "附录评测格式 · 表 18–40（页 33–48）"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-exponent-table",
          "kind": "table",
          "page": 12,
          "locator": "表 4 · 作者三组拟合",
          "status": "already-covered",
          "reason": "早期、当前、OpenWebText2 的成对指数已完整提取。",
          "priorCoverage": [
            "deepseek-budget-scaling"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 12,
              "locator": "表 4 · 作者三组拟合"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-shots-source",
          "kind": "table",
          "page": 15,
          "locator": "表 5 · Pile-test 与提示长度脚注",
          "status": "added",
          "reason": "补评测时缩减示例数的两种触发条件，以及同表 BPB 的分母。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-llm-shots"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 15,
              "locator": "表 5 · Pile-test 与提示长度脚注"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-model-shapes-source",
          "kind": "table",
          "page": 5,
          "locator": "表 2 · 7B / 67B 训练规格",
          "status": "added",
          "reason": "已有 67B 模型卡给出大档头数与批量；补 7B 的头数、层数、序列批，以及同 token 的组内配对。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-llm-model-shapes"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 5,
              "locator": "表 2 · 7B / 67B 训练规格"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-math-chat",
          "kind": "table",
          "page": 32,
          "locator": "附录 A.4 表 16（同时参照页 31 表 15）",
          "status": "excluded",
          "reason": "表 16 按思维链或程序辅助推理比较数学专模；这里仅将表 15 中可识别的 Base 行纳入预训练结果。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 32,
              "locator": "附录 A.4 表 16（同时参照页 31 表 15）"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-isoflop",
          "kind": "figure",
          "page": 11,
          "locator": "图 4–5 · 等算力谷底与 BPB 拟合",
          "status": "already-covered",
          "reason": "已收等算力配比、验证指标与不同数据的模型/数据指数。",
          "priorCoverage": [
            "deepseek-budget-scaling"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 11,
              "locator": "图 4–5 · 等算力谷底与 BPB 拟合"
            }
          ]
        },
        {
          "id": "appendix-deepseek-llm-curves",
          "kind": "figure",
          "page": 31,
          "locator": "附录 A.3 图 7 · 随步数的基座能力曲线",
          "status": "excluded",
          "reason": "图示趋势而未逐点公布原始序列；不根据像素反推各检查点分数。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-llm",
              "page": 31,
              "locator": "附录 A.3 图 7 · 随步数的基座能力曲线"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "公开材料未给出各语言去重召回率，因而不能将全局删除率当作各数据域的阈值。"
      ],
      "coverageNote": "核对 §2–3、表 5 与附录 A.2–A.6。表 18–40 是评测输入格式，另记复现口径。"
    },
    {
      "sourceId": "deepseek-moe",
      "chapterIds": [
        "architecture",
        "scaling",
        "evaluation"
      ],
      "details": [
        {
          "id": "appendix-deepseek-moe-shared-count",
          "topic": "共享专家存在宽容区间",
          "content": "64 个总专家、相同总激活数下，将 1、2、4 个专家设为共享，Pile loss 分别为 1.808、1.806、1.811。作者放大时选共享数与激活路由数之比 1:3。",
          "whyItMatters": "最小值附近差异很小，单次最优名次不足以决定所有模型配置。",
          "scope": "细粒度专家验证实验，未报告多种子的误差条。",
          "kind": "reported",
          "newContribution": "补充实际三点 Pile loss，并标明固定总专家和激活数。",
          "priorCoverage": [
            "共享与路由分工"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 12,
              "locator": "§4.4 · 图 3 下方 Ratios Between Shared and Routed Experts"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-disable",
          "topic": "以等起始损失检验路由替代性",
          "content": "在 DeepSeekMoE 2B 和 GShard×1.5 无屏蔽时 Pile loss 相同的条件下，每 token 屏蔽一定比例的最高概率专家，再从剩余候选选满原 Top-K。DeepSeekMoE 的损失更敏感。",
          "whyItMatters": "保留激活数后，再路由的损失代价可用于检验已选专家的可替代程度。",
          "scope": "推理干预；不同模型容量，无法直接度量参数存储的信息量。",
          "kind": "reported",
          "newContribution": "补充匹配基线损失、按 token 屏蔽并重选的方法。",
          "priorCoverage": [
            "共享与路由分工"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 13,
              "locator": "图 4–5 · 屏蔽高概率专家"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-dense",
          "topic": "相同专家参数容量下保留按任务的反例",
          "content": "同训 100B token，Dense×16 与 DeepSeekMoE 的总专家参数都是 1.89B，激活专家参数为 1.89B 与 0.24B。Pile loss 为 1.806 与 1.808，HumanEval 0-shot pass@1 为 4.3 与 4.9，RACE-middle 5-shot 为 46.3 与 44.0。",
          "whyItMatters": "容量相同仍可有明显不同的每 token 访问量。损失接近时各任务的优劣依然可以互换。",
          "scope": "参数只计专家，未含注意力和其余主干。",
          "kind": "reported",
          "newContribution": "补出等专家容量对照中的损失、代码与阅读反向结果。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 32,
              "locator": "附录 B 表 9 · Dense×4、Dense×16、DeepSeekMoE"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-gshard",
          "topic": "同损失的 GShard 基线仍有特长",
          "content": "100B token 小档实验，GShard×1.5 与 DeepSeekMoE 同为 1.808 Pile loss，激活专家参数 0.35B 与 0.24B；MBPP 3-shot pass@1 为 2.6 与 2.2。较大档两者同训 100B，HumanEval 为 6.1 与 9.8，MBPP 为 11.6 与 10.6。",
          "whyItMatters": "不同任务即使都测试代码也会给出相反排序。",
          "scope": "表 8 与表 10 两档各自对照，不能把大档成绩接在小档损失曲线后面。",
          "kind": "reported",
          "newContribution": "补出附录两个尺度的激活专家预算和 MBPP 反例。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 31,
              "locator": "附录 B 表 8；表 10（页 32）"
            },
            {
              "sourceId": "deepseek-moe",
              "page": 32,
              "locator": "附录 B 表 10"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-scale-config",
          "topic": "放大专家数也会改变单个专家宽度",
          "content": "2.0B、16.4B、144.6B 各用 1+7、2+6、4+12 个共享加激活路由专家，各专家相对标准 FFN 的宽度依次为 0.25、0.25、0.125。",
          "whyItMatters": "数专家时要同时看其宽度，16 个窄专家的权重与乘法量未必比 8 个宽专家更多。",
          "scope": "三种规格的已报告配置，不是只改变宽度的消融。",
          "kind": "reported",
          "newContribution": "补齐附录 A 的三档宽度、共享数与激活路由数。",
          "priorCoverage": [
            "deepseek-expert-granularity"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 31,
              "locator": "附录 A 表 7 · 配置"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-same-flops",
          "topic": "等算力对照要读每段输入的分母",
          "content": "GShard 和 DeepSeekMoE 都为 2.0B 总、0.3B 激活、同训 100B token，表 1 每 2K token 的 FLOPs 均为 4.3T，Pile loss 为 1.867 与 1.808。表 2 的 GShard×1.5、Dense×16 与 DeepSeekMoE 每 2K token 则分别是 5.8T、24.6T、4.3T。",
          "whyItMatters": "同组匹配条件和扩大基线后的成本不同。报告直接列出的 FLOPs 不能当作 GPU 时间。",
          "scope": "小规模架构验证；表 2 用专家参数计数，表 1 另有整模型参数列。",
          "kind": "reported",
          "newContribution": "补同规模真实计算量与 Pile loss，区分表 1 与扩大基线表 2。",
          "priorCoverage": [
            "等预算结构对照"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 10,
              "locator": "表 1–2 · 架构验证与独立成本列"
            },
            {
              "sourceId": "deepseek-moe",
              "page": 11,
              "locator": "表 2 · FLOPs per 2K Tokens"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-production-pilot",
          "topic": "放到四设备后，平衡损失和算力比较都要重做",
          "content": "145B 研究模型将同层路由专家分布到 4 台设备，设备与专家平衡系数分别为 0.05、0.003。表 6 的 144.6B 和 142.3B 半激活变体同训 245B token，每 4K 的报告 FLOPs 为 585.6T 和 374.6T；MMLU 为 39.4 与 37.5，GSM8K 为 12.2 与 13.8。",
          "whyItMatters": "计算与任务能力不一一对应；同层共置时可省的设备负载约束，在跨设备后重新出现。",
          "scope": "约 145B 初步验证，并非 16B 的 2T-token 训练。",
          "kind": "reported",
          "newContribution": "补 4 设备与两种均衡系数、半激活干预及 245B-token 对照。",
          "priorCoverage": [
            "audit-dsq-moe-single-device"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 23,
              "locator": "§7、表 6 · 245B-token 验证"
            },
            {
              "sourceId": "deepseek-moe",
              "page": 22,
              "locator": "§7 · Expert-parallel deployment and balance"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-large-bases",
          "topic": "2T-token 的两个 7B 对照不是同一基线",
          "content": "表 3 的自家稠密 7B 每 4K token 计 183.5T FLOPs，表 4 的 Llama2 7B 为 187.9T，而两表的 DeepSeekMoE 16B 都为 74.4T。MMLU 5-shot 分别为 48.2、45.8、45.0。",
          "whyItMatters": "用同一个稀疏模型计算百分比时，要把作为分母的稠密模型写清楚。",
          "scope": "原表给出的 4K 输入计算，不是实际步时。外部 7B 的语料未与内部模型配平。",
          "kind": "reported",
          "newContribution": "补两套不同稠密基线的直接计算和相应 MMLU。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 17,
              "locator": "表 3–4 · 2T-token 的 7B / MoE 16B"
            },
            {
              "sourceId": "deepseek-moe",
              "page": 18,
              "locator": "表 4 · Llama2 7B 对照"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用等激活数的替补实验检验专家冗余",
          "whenToUse": "路由器负载看似均衡，但不确定不同专家是否做相同工作。",
          "howToApply": "先匹配正常工作的验证损失，对每个 token 遮住最高概率候选，再从剩余专家中选满原来的 K。",
          "howToCheck": "画禁用比例对应的验证损失，并保留零禁用点和多个领域。",
          "limit": "屏蔽后的分布偏离训练配置，测得的是干预敏感性。",
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 13,
              "locator": "§4.5 图 4"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-moe-shared-count-source",
          "kind": "section",
          "page": 12,
          "locator": "§4.4 · 图 3 下方 Ratios Between Shared and Routed Experts",
          "status": "added",
          "reason": "补充实际三点 Pile loss，并标明固定总专家和激活数。",
          "priorCoverage": [
            "共享与路由分工"
          ],
          "detailIds": [
            "appendix-deepseek-moe-shared-count"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 12,
              "locator": "§4.4 · 图 3 下方 Ratios Between Shared and Routed Experts"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-disable-source",
          "kind": "figure",
          "page": 13,
          "locator": "图 4–5 · 屏蔽高概率专家",
          "status": "added",
          "reason": "补充匹配基线损失、按 token 屏蔽并重选的方法。",
          "priorCoverage": [
            "共享与路由分工"
          ],
          "detailIds": [
            "appendix-deepseek-moe-disable"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 13,
              "locator": "图 4–5 · 屏蔽高概率专家"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-dense-source",
          "kind": "table",
          "page": 32,
          "locator": "附录 B 表 9 · Dense×4、Dense×16、DeepSeekMoE",
          "status": "added",
          "reason": "补出等专家容量对照中的损失、代码与阅读反向结果。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-moe-dense"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 32,
              "locator": "附录 B 表 9 · Dense×4、Dense×16、DeepSeekMoE"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-gshard-source",
          "kind": "table",
          "page": 31,
          "locator": "附录 B 表 8；表 10（页 32）",
          "status": "added",
          "reason": "补出附录两个尺度的激活专家预算和 MBPP 反例。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-moe-gshard"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 31,
              "locator": "附录 B 表 8；表 10（页 32）"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-scale-config-source",
          "kind": "table",
          "page": 31,
          "locator": "附录 A 表 7 · 配置",
          "status": "added",
          "reason": "补齐附录 A 的三档宽度、共享数与激活路由数。",
          "priorCoverage": [
            "deepseek-expert-granularity"
          ],
          "detailIds": [
            "appendix-deepseek-moe-scale-config"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 31,
              "locator": "附录 A 表 7 · 配置"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-chat",
          "kind": "table",
          "page": 20,
          "locator": "表 5 · SFT / Chat",
          "status": "excluded",
          "reason": "该表衡量对齐后系统，未作为专家结构消融。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 20,
              "locator": "表 5 · SFT / Chat"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-same-flops-source",
          "kind": "table",
          "page": 10,
          "locator": "表 1–2 · 架构验证与独立成本列",
          "status": "added",
          "reason": "补同规模真实计算量与 Pile loss，区分表 1 与扩大基线表 2。",
          "priorCoverage": [
            "等预算结构对照"
          ],
          "detailIds": [
            "appendix-deepseek-moe-same-flops"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 10,
              "locator": "表 1–2 · 架构验证与独立成本列"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-production-pilot-source",
          "kind": "table",
          "page": 23,
          "locator": "§7、表 6 · 245B-token 验证",
          "status": "added",
          "reason": "补 4 设备与两种均衡系数、半激活干预及 245B-token 对照。",
          "priorCoverage": [
            "audit-dsq-moe-single-device"
          ],
          "detailIds": [
            "appendix-deepseek-moe-production-pilot"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 23,
              "locator": "§7、表 6 · 245B-token 验证"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-large-bases-source",
          "kind": "table",
          "page": 17,
          "locator": "表 3–4 · 2T-token 的 7B / MoE 16B",
          "status": "added",
          "reason": "补两套不同稠密基线的直接计算和相应 MMLU。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-moe-large-bases"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 17,
              "locator": "表 3–4 · 2T-token 的 7B / MoE 16B"
            }
          ]
        },
        {
          "id": "appendix-deepseek-moe-curves",
          "kind": "figure",
          "page": 33,
          "locator": "附录 C 图 7 · 16B 与稠密 7B 的曲线",
          "status": "excluded",
          "reason": "为多个训练检查点提供图示参照，数表能力和成本已在表 3–4 记录；未从图中猜测逐步数值。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 33,
              "locator": "附录 C 图 7 · 16B 与稠密 7B 的曲线"
            },
            {
              "sourceId": "deepseek-moe",
              "page": 32,
              "locator": "附录 C · Figure 7 的说明"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表 8–10 没有给出各配置的端到端训练秒数与重复实验方差。"
      ],
      "coverageNote": "核对 §4 结构验证、§5–6 放大实验、附录 A–C 表 7–10 和训练曲线。"
    },
    {
      "sourceId": "deepseek-v2",
      "chapterIds": [
        "architecture",
        "data",
        "evaluation",
        "recipes"
      ],
      "details": [
        {
          "id": "appendix-deepseek-v2-lite-route",
          "topic": "Lite 的查询投影与路由部署",
          "content": "Lite 的 27 层、16 头、KV latent 512 允许查询不压缩。除首层外采用 MoE，各层 2 共享、64 路由选 6，单专家中间宽度 1,408。同层专家共置，只有系数 0.001 的专家平衡损失。",
          "whyItMatters": "轻量版的投影形状与设备部署决定哪些平衡约束有实际用途。",
          "scope": "15.7B 总、2.4B 激活的 V2-Lite，不适用于 236B V2。",
          "kind": "reported",
          "newContribution": "补 Lite 的无查询压缩、专家宽度及仅启用一种平衡损失的放置条件。",
          "priorCoverage": [
            "deepseek-mla"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 29,
              "locator": "附录 B.1 · Lite 架构与训练，续页 30"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 30,
              "locator": "附录 B.1 · 同层专家共置"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-lite-confounds",
          "topic": "Lite 的能力比较同时换了训练量",
          "content": "DeepSeekMoE 16B 与 V2-Lite 的训练量为 2T 与 5.7T；MMLU 为 45.0 与 58.3，TriviaQA 为 64.8 与 64.2。Lite 以 4K 主训、每批恒定 4,608 条，32K 是表列扩窗后的上下文。",
          "whyItMatters": "跨代成绩混合了训练量、架构与窗口变化，只能作为发布模型的观察。",
          "scope": "表 6 Base 行，与表 7 Chat 分开。",
          "kind": "reported",
          "newContribution": "补训练量混杂、TriviaQA 反例及 Lite 主训批量口径。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 29,
              "locator": "附录 B 表 6 · 基础模型"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 30,
              "locator": "附录 B.1 · 4K 主训与扩窗"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-mla-chinese",
          "topic": "压缩 KV 时，小档 C-Eval 没有同步改善",
          "content": "小档 MHA→MLA，每 token 缓存由 110.6K 降到 15.6K 个元素，C-Eval 5-shot 从 51.6 到 50.9。大档由 860.2K 降到 34.6K 个元素，C-Eval 从 57.9 到 59.2。各对的激活参数分别为 2.5/2.4B、25.0/21.5B。",
          "whyItMatters": "先记录元素数，乘上实际存储位宽才有字节数。能力方向也随规模和科目改变。",
          "scope": "表 9 两档 MoE，参数未完全配平；独立于 7B 稠密模型的表 8。",
          "kind": "reported",
          "newContribution": "在已收 BBH/MMLU 与比例之外补绝对元素数、激活参数和 C-Eval 小档退化。",
          "priorCoverage": [
            "audit-dsq-v2-mla-mha-ablation"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 D 表 9 · KV cache、C-Eval"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-label-agreement",
          "topic": "过滤争议内容的归因需要标签一致性",
          "content": "三人独立标注 MMLU Humanity-Moral 的 420 个情境，与原标签的一致率分别为 66.7%、59.8%、42.1%；人际一致率为 57.9%、69.0%、65.5%。作者以此讨论语料去偏与评测口径，但没有给出有无过滤的模型对照。",
          "whyItMatters": "低一致性意味着目标标签存在解释差异，单组标注调查无法测出数据过滤造成的分数差。",
          "scope": "特定子集的小样本人工一致性，不外推至整套 MMLU。",
          "kind": "reported",
          "newContribution": "补 420 例标注协议、标签和标注者间的一致率。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 33,
              "locator": "附录 E 表 10 · 420 个情境"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 E · 过滤与人工复核设计"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-chinese-missing",
          "topic": "框架不支持某种分词器时，评测要记缺测",
          "content": "作者解释 Qwen1.5 72B 的 tokenizer 在该内部框架运行 CHID 时出错，表 2 留空。该表 V2 与 Llama 3 70B 的 Pile BPB 为 0.606、0.602，但训练语料与架构不同。",
          "whyItMatters": "缺测是测量链路异常，应记录原因和复跑条件；零分则意味着完成测量但没有答对。",
          "scope": "V2-Base 同表比较，CHID 异常指 Qwen1.5 的这次内部运行。",
          "kind": "reported",
          "newContribution": "补明确的缺测原因，留下参考框架与分词器相容性的例子。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 15,
              "locator": "表 2 · CHID 的缺测及跨模型基座比较"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-cache-equivalence",
          "topic": "用 KV 元素数把 MLA 与 GQA 对齐",
          "content": "在 V2 的配置，KV latent 为 4 倍头宽，解耦位置键为半个头宽，所以每层每 token 共 4.5 个头宽的缓存元素。每个 GQA 组存 K 与 V 各一个头宽，换算相当于 2.25 个组。",
          "whyItMatters": "存储等价只是在比较系数，可以为非整数；并没有实际配置 2.25 个可训练的 GQA 组。",
          "scope": "表 1 的逐 token 元素数不含 dtype；公式需乘层数才是全网络值。",
          "kind": "reported",
          "newContribution": "补 V2 明示的 2.25 组等价推导与分母，不以字节或延迟偷换。",
          "priorCoverage": [
            "deepseek-mla"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 9,
              "locator": "表 1 · Cache per token in elements"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "先审标签再解释数据过滤后的落差",
          "whenToUse": "过滤价值争议内容后，少数知识子集的排名下降时。",
          "howToApply": "抽同一批情境，由多名标注者相互独立地作答，分开记录人与标签和人与人的一致率。",
          "howToCheck": "并行运行有无该过滤规则的预训练代理，对同一题集做配对变化分析。",
          "limit": "作者报告的是人工一致性，过滤规则的因果效应尚未隔离。",
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 33,
              "locator": "附录 E 表 10"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-v2-lite-route-source",
          "kind": "appendix-section",
          "page": 29,
          "locator": "附录 B.1 · Lite 架构与训练，续页 30",
          "status": "added",
          "reason": "补 Lite 的无查询压缩、专家宽度及仅启用一种平衡损失的放置条件。",
          "priorCoverage": [
            "deepseek-mla"
          ],
          "detailIds": [
            "appendix-deepseek-v2-lite-route"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 29,
              "locator": "附录 B.1 · Lite 架构与训练，续页 30"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-lite-confounds-source",
          "kind": "table",
          "page": 29,
          "locator": "附录 B 表 6 · 基础模型",
          "status": "added",
          "reason": "补训练量混杂、TriviaQA 反例及 Lite 主训批量口径。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v2-lite-confounds"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 29,
              "locator": "附录 B 表 6 · 基础模型"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-mla-chinese-source",
          "kind": "table",
          "page": 32,
          "locator": "附录 D 表 9 · KV cache、C-Eval",
          "status": "added",
          "reason": "在已收 BBH/MMLU 与比例之外补绝对元素数、激活参数和 C-Eval 小档退化。",
          "priorCoverage": [
            "audit-dsq-v2-mla-mha-ablation"
          ],
          "detailIds": [
            "appendix-deepseek-v2-mla-chinese"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 D 表 9 · KV cache、C-Eval"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-label-agreement-source",
          "kind": "table",
          "page": 33,
          "locator": "附录 E 表 10 · 420 个情境",
          "status": "added",
          "reason": "补 420 例标注协议、标签和标注者间的一致率。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v2-label-agreement"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 33,
              "locator": "附录 E 表 10 · 420 个情境"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-attention-ablation",
          "kind": "table",
          "page": 32,
          "locator": "附录 C–D · 表 8 和表 9 已有行",
          "status": "already-covered",
          "reason": "表 8 四指标和表 9 的 BBH、MMLU 已收；本轮只在表 9 新增不同列。",
          "priorCoverage": [
            "audit-dsq-v2-dense-attention-ablation",
            "audit-dsq-v2-mla-mha-ablation"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 C–D · 表 8 和表 9 已有行"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-window",
          "kind": "figure",
          "page": 13,
          "locator": "图 4 · 32K 训练与 128K 评测",
          "status": "already-covered",
          "reason": "YaRN 扩窗训练批量、步数和检索测试界限已有证据。",
          "priorCoverage": [
            "audit-dsq-v2-yarn-training-v-eval"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 13,
              "locator": "图 4 · 32K 训练与 128K 评测"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-chat-formats",
          "kind": "appendix-section",
          "page": 33,
          "locator": "附录 F–G · 表 11–37、图 5",
          "status": "excluded",
          "reason": "表 11 和图 5 评测 RL Chat，表 12–37 是各基准的提示示例。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 33,
              "locator": "附录 F–G · 表 11–37、图 5"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-chinese-missing-source",
          "kind": "table",
          "page": 15,
          "locator": "表 2 · CHID 的缺测及跨模型基座比较",
          "status": "added",
          "reason": "补明确的缺测原因，留下参考框架与分词器相容性的例子。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v2-chinese-missing"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 15,
              "locator": "表 2 · CHID 的缺测及跨模型基座比较"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-cache-equivalence-source",
          "kind": "table",
          "page": 9,
          "locator": "表 1 · Cache per token in elements",
          "status": "added",
          "reason": "补 V2 明示的 2.25 组等价推导与分母，不以字节或延迟偷换。",
          "priorCoverage": [
            "deepseek-mla"
          ],
          "detailIds": [
            "appendix-deepseek-v2-cache-equivalence"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 9,
              "locator": "表 1 · Cache per token in elements"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v2-chats",
          "kind": "table",
          "page": 19,
          "locator": "表 3–5 与附录 B 表 7（页 30）",
          "status": "excluded",
          "reason": "Chat 与 RL 对齐后分数单列；不拿后训练赢家证明 MLA 代理消融的结论。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 19,
              "locator": "表 3–5 与附录 B 表 7（页 30）"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 30,
              "locator": "附录 B 表 7 · V2-Lite Chat"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "附录 D 的代理对照没有复现实测延迟和训练墙钟，附录 E 没有公开可隔离过滤作用的同配方对照。"
      ],
      "coverageNote": "核对主报告表 1–2 与长窗实验、附录 B–G；分列 Lite、注意力代理、历史 Chat 评测三类检查点。"
    },
    {
      "sourceId": "deepseek-v3",
      "chapterIds": [
        "optimization",
        "objectives",
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "appendix-deepseek-v3-mtp-bpb",
          "topic": "MTP 对 Pile BPB 与问答的影响不同",
          "content": "训练数据、底座结构相同，各加一层 MTP，评测时去掉该模块。小档 15.7B、1.33T token 的 Pile BPB 均为 0.729，NaturalQuestions 5-shot EM 为 22.7→22.3；大档 228.7B、540B token 分别为 0.658→0.657 和 27.2→28.5。",
          "whyItMatters": "多步监督可在不增加评测时开销的条件下改写表示，但单项语言建模或问答分数未必提高。",
          "scope": "同表基线与 MTP 成对比较；相同推理配置不约束训练计算。",
          "kind": "reported",
          "newContribution": "补充两档 Pile BPB 和问答行，定位小档平局与退化。",
          "priorCoverage": [
            "audit-dsq-v3-mtp-control"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 26,
              "locator": "表 4 · Pile-test / NaturalQuestions"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-balance-bpb",
          "topic": "负载平衡对照的“大档”训练量不同",
          "content": "辅助损失基线切到无辅助损失式主平衡，小档 1.33T token 的 Pile BPB 为 0.727→0.724；大档同训 578B token 为 0.656→0.652。大档 DROP 1-shot F1 两边都是 67.1。",
          "whyItMatters": "两个不同消融虽都称“大档”，训练 token 不同，不能把表 4、表 5 的基线当同一检查点作交叉差分。",
          "scope": "保留微小的序列内平衡项；表 5 大档为 578B，表 4 为 540B。",
          "kind": "reported",
          "newContribution": "补足实际 BPB、持平的阅读指标，并识别跨表预算差异。",
          "priorCoverage": [
            "audit-dsq-v3-bias-control"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 27,
              "locator": "表 5 · Pile-test / DROP"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-domain-specialization",
          "topic": "按域读取专家负载热图",
          "content": "在 16B 模型的 Pile 测试集分别取 Wikipedia (en)、GitHub、DM Mathematics，按专家实收负载除以理论均衡负载。正文图 9 展示第 9、18 层，附录逐层展示无辅助损失式和辅助损失式路由；前者跨域分工更明显。",
          "whyItMatters": "全局均衡可能与域内集中同时存在。热图中的颜色是相对负载，无法据此恢复专家质量或推理尾延迟。",
          "scope": "16B 代理模型，并非 671B 发布模型路由日志。",
          "kind": "reported",
          "newContribution": "补三域、分母、代理规模与正文两层到附录全层的证据。",
          "priorCoverage": [
            "deepseek-router-balance"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 53,
              "locator": "附录 C 图 10（负载图，页 49–53）"
            },
            {
              "sourceId": "deepseek-v3",
              "page": 28,
              "locator": "图 9 · 两层示例"
            },
            {
              "sourceId": "deepseek-v3",
              "page": 48,
              "locator": "附录 C · 16B 对照"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-base-bpb",
          "topic": "按字节标准化后，基座排名仍随任务改变",
          "content": "V2 Base、Qwen2.5 72B Base、Llama 3.1 405B Base、V3 Base 在 Pile-test 的 BPB 为 0.606、0.638、0.542、0.548；BBH 3-shot EM 为 78.8、79.8、82.9、87.5。",
          "whyItMatters": "字节分母缓解不同 tokenizer 带来的单位错位，不能消除语料、规模和训练预算差异。",
          "scope": "跨模型描述性结果，Pile BPB 越低越好，BBH 越高越好。",
          "kind": "reported",
          "newContribution": "补跨模型语言建模损失与任务排名的具体反例。",
          "priorCoverage": [
            "deepseek-v3-context-cost"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 25,
              "locator": "表 3 · Pile-test BPB / BBH"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "为每项消融保留自己的基线",
          "whenToUse": "多组结构实验都使用同一规模标签时。",
          "howToApply": "把对照主键写成参数档、训练 token、语料、所加模块、评测是否移除模块，并据此配对。",
          "howToCheck": "检查两个大档基线的 540B 与 578B 是否被误合；同时查看持平和退化指标。",
          "limit": "同 token 和相同推理开销无法证明同训练墙钟。",
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 26,
              "locator": "表 4；对照页 27 表 5"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-v3-mtp-bpb-source",
          "kind": "table",
          "page": 26,
          "locator": "表 4 · Pile-test / NaturalQuestions",
          "status": "added",
          "reason": "补充两档 Pile BPB 和问答行，定位小档平局与退化。",
          "priorCoverage": [
            "audit-dsq-v3-mtp-control"
          ],
          "detailIds": [
            "appendix-deepseek-v3-mtp-bpb"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 26,
              "locator": "表 4 · Pile-test / NaturalQuestions"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-balance-bpb-source",
          "kind": "table",
          "page": 27,
          "locator": "表 5 · Pile-test / DROP",
          "status": "added",
          "reason": "补足实际 BPB、持平的阅读指标，并识别跨表预算差异。",
          "priorCoverage": [
            "audit-dsq-v3-bias-control"
          ],
          "detailIds": [
            "appendix-deepseek-v3-balance-bpb"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 27,
              "locator": "表 5 · Pile-test / DROP"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-domain-specialization-source",
          "kind": "figure",
          "page": 53,
          "locator": "附录 C 图 10（负载图，页 49–53）",
          "status": "added",
          "reason": "补三域、分母、代理规模与正文两层到附录全层的证据。",
          "priorCoverage": [
            "deepseek-router-balance"
          ],
          "detailIds": [
            "appendix-deepseek-v3-domain-specialization"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 53,
              "locator": "附录 C 图 10（负载图，页 49–53）"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-base-bpb-source",
          "kind": "table",
          "page": 25,
          "locator": "表 3 · Pile-test BPB / BBH",
          "status": "added",
          "reason": "补跨模型语言建模损失与任务排名的具体反例。",
          "priorCoverage": [
            "deepseek-v3-context-cost"
          ],
          "detailIds": [
            "appendix-deepseek-v3-base-bpb"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 25,
              "locator": "表 3 · Pile-test BPB / BBH"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-precision",
          "kind": "appendix-section",
          "page": 47,
          "locator": "附录 B.1–B.2 · 精度图 10、Dgrad 负对照",
          "status": "already-covered",
          "reason": "两档 FP8/BF16 误差、EMA、分组方向及发散案例已提取。",
          "priorCoverage": [
            "audit-dsq-v3-precision-control",
            "audit-dsq-v3-dgrad-divergence"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 47,
              "locator": "附录 B.1–B.2 · 精度图 10、Dgrad 负对照"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-systems",
          "kind": "table",
          "page": 13,
          "locator": "表 1–2 · GPU 时与流水线",
          "status": "already-covered",
          "reason": "成本按阶段、DualPipe 的参数及峰值激活约束已有原文记录。",
          "priorCoverage": [
            "deepseek-v3-context-cost",
            "audit-dsq-v3-dualpipe-constraints"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 13,
              "locator": "表 1–2 · GPU 时与流水线"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-rl",
          "kind": "table",
          "page": 31,
          "locator": "表 6–9 · Chat、RewardBench、R1 蒸馏",
          "status": "excluded",
          "reason": "后训练或推理评测结果与基础模型消融使用不同检查点。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v3",
              "page": 31,
              "locator": "表 6–9 · Chat、RewardBench、R1 蒸馏"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表 4–5 没有给出每个代理对照的重复种子方差或等墙钟训练结果；附录 C 未提供逐 token 路由原始日志。"
      ],
      "coverageNote": "核对系统表 1–2、基座表 3、消融表 4–5、附录 B 精度验证和附录 C 的全层负载图；不把 Chat 蒸馏成绩写入底座。"
    },
    {
      "sourceId": "deepseek-nsa",
      "chapterIds": [
        "architecture",
        "evaluation",
        "systems"
      ],
      "details": [
        {
          "id": "appendix-deepseek-nsa-longbench",
          "topic": "对齐稀疏预算后，多跳与摘要呈现不同结果",
          "content": "作者把各稀疏基线的预算设成每 query 2,560 token，以匹配 NSA 在该评测的平均量，同时去掉各模型都很低的子集。全注意力→NSA 的 HPQ 为 0.350→0.437、2Wiki 为 0.305→0.356、GovRpt 为 0.324→0.307。",
          "whyItMatters": "平均访问预算相同不保证各 query 都能拿到关键证据；按任务列出结果比综合均值更能揭示遗漏。",
          "scope": "27B 研究模型的长上下文评估。全注意力行使用全历史。",
          "kind": "reported",
          "newContribution": "补三项任务的分数、筛选子集与稀疏基线预算。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 11,
              "locator": "表 2；§4.3 页 12 · LongBench 子集"
            },
            {
              "sourceId": "deepseek-nsa",
              "page": 12,
              "locator": "§4.3 · 2,560-token 对照及未纳入的子集"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-decode-access",
          "topic": "访问量推导的解码上限",
          "content": "历史为 8,192、16,384、32,768、65,536 token 时，NSA 每次解码注意力等价读取 2,048、2,560、3,584、5,632 token。以全注意力读完整历史对照，表列预期倍数 4、6.4、9.1、11.6。",
          "whyItMatters": "按字节数预测速度要求处于带宽瓶颈；全模型其他层、启动和索引开销都可能限制最终加速。",
          "scope": "解码访存模型；图 6 的前反向速度来自另一项 8×A100、同 Triton 后端的内核实验。",
          "kind": "reported",
          "newContribution": "补解码的四档访问量，并把预期加速与训练内核实测分开。",
          "priorCoverage": [
            "audit-dsq-nsa-64k-kernel-speed"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 14,
              "locator": "表 4 · 解码时每次注意力的等价访存量"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-selection-ablation",
          "topic": "先用稠密注意力热身仍难修复启发式选块",
          "content": "在 3B 代理上，作者比较辅助损失训练选块与用 query 和 key 分块的逐坐标极值进行启发式选块，也测试前 1,000 步先做全注意力再切换启发式。论文观察这些替代方案的训练损失更高。",
          "whyItMatters": "对索引器换初始化与对选块规则换监督是不同试验，热身有助收敛与否要看切换后的曲线。",
          "scope": "3B 研究代理，与 27B 主实验及其评测表分开。",
          "kind": "reported",
          "newContribution": "补替代选块方法、1,000 步热身负结果与代理规模。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 15,
              "locator": "§6.1 图 7 · 3B 架构消融"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-head-sharing",
          "topic": "把同组 query 头放到并行计算维度",
          "content": "NSA 内核按 GQA 组装入 query，循环中按块选择 KV。§4.1 的 27B 配置共有 4 个组、64 个注意力头，每组的查询头共用该组 KV。",
          "whyItMatters": "查询头共享选择能复用已经读入的块；单独为每个头选不同的地址会改变真实访存。",
          "scope": "NSA 的 GQA 实现，图 3 并不测量 V3.2 的 DSA。",
          "kind": "reported",
          "newContribution": "补充调度并行轴和 4 组 / 64 头的实际实例。",
          "priorCoverage": [
            "三分支门控"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 9,
              "locator": "§3.4 图 3 · GQA kernel"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-needle-scope",
          "topic": "合成单针检索与真实长文应当成两种试验",
          "content": "论文在不同插入深度测试到 64K 的单针检索，报告所有位置检索成功；另外用 LongBench 分项测问答、合成与代码。在单针全对的同时，表 2 的 GovRpt 仍低于全注意力。",
          "whyItMatters": "合成单针检验能否在某个位置找到显式线索；真实摘要要求同时整合多个位置，两种成功标准不同。",
          "scope": "NSA 27B 的 64K 是此处测试上限，不能写成 64K 主预训练。",
          "kind": "reported",
          "newContribution": "补检索深度覆盖与摘要反例的相同模型对照。",
          "priorCoverage": [
            "显式配置与长度阶段"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 12,
              "locator": "图 5 · Needle-in-a-Haystack；§4.3 页 11"
            },
            {
              "sourceId": "deepseek-nsa",
              "page": 11,
              "locator": "§4.3 · Needle-in-a-Haystack / 表 2"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "同时记录访存模型和实测墙钟",
          "whenToUse": "用稀疏 KV 降低长上下文解码成本时。",
          "howToApply": "先以 token 等价量核算各分支读取的历史，再记录选择、加载、注意力和整步生成的延迟。",
          "howToCheck": "按不同历史长度检查预期倍数与实测速度的差距是否扩大。",
          "limit": "表 4 的 11.6× 是带宽模型下的预期值。",
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 14,
              "locator": "表 4 · Expected Speedup"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-nsa-longbench-source",
          "kind": "table",
          "page": 11,
          "locator": "表 2；§4.3 页 12 · LongBench 子集",
          "status": "added",
          "reason": "补三项任务的分数、筛选子集与稀疏基线预算。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-nsa-longbench"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 11,
              "locator": "表 2；§4.3 页 12 · LongBench 子集"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-decode-access-source",
          "kind": "table",
          "page": 14,
          "locator": "表 4 · 解码时每次注意力的等价访存量",
          "status": "added",
          "reason": "补解码的四档访问量，并把预期加速与训练内核实测分开。",
          "priorCoverage": [
            "audit-dsq-nsa-64k-kernel-speed"
          ],
          "detailIds": [
            "appendix-deepseek-nsa-decode-access"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 14,
              "locator": "表 4 · 解码时每次注意力的等价访存量"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-selection-ablation-source",
          "kind": "figure",
          "page": 15,
          "locator": "§6.1 图 7 · 3B 架构消融",
          "status": "added",
          "reason": "补替代选块方法、1,000 步热身负结果与代理规模。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-nsa-selection-ablation"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 15,
              "locator": "§6.1 图 7 · 3B 架构消融"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-head-sharing-source",
          "kind": "figure",
          "page": 9,
          "locator": "§3.4 图 3 · GQA kernel",
          "status": "added",
          "reason": "补充调度并行轴和 4 组 / 64 头的实际实例。",
          "priorCoverage": [
            "三分支门控"
          ],
          "detailIds": [
            "appendix-deepseek-nsa-head-sharing"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 9,
              "locator": "§3.4 图 3 · GQA kernel"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-general",
          "kind": "table",
          "page": 10,
          "locator": "表 1、图 4、图 6 · 预训练与内核计时",
          "status": "already-covered",
          "reason": "基座分数与 64K 前反向内核倍数已单独记录。",
          "priorCoverage": [
            "audit-dsq-nsa-attention-control",
            "audit-dsq-nsa-64k-kernel-speed"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 10,
              "locator": "表 1、图 4、图 6 · 预训练与内核计时"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-sft-demo",
          "kind": "appendix-section",
          "page": 21,
          "locator": "表 3（页 13）；附录 A（页 21–25）",
          "status": "excluded",
          "reason": "AIME 为监督微调后的解题测试与示例，不构成预训练稀疏机制的独立对照。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 21,
              "locator": "表 3（页 13）；附录 A（页 21–25）"
            }
          ]
        },
        {
          "id": "appendix-deepseek-nsa-needle-scope-source",
          "kind": "figure",
          "page": 12,
          "locator": "图 5 · Needle-in-a-Haystack；§4.3 页 11",
          "status": "added",
          "reason": "补检索深度覆盖与摘要反例的相同模型对照。",
          "priorCoverage": [
            "显式配置与长度阶段"
          ],
          "detailIds": [
            "appendix-deepseek-nsa-needle-scope"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 12,
              "locator": "图 5 · Needle-in-a-Haystack；§4.3 页 11"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "解码表仅给等价访问量及预期加速。完整训练的墙钟与实际服务吞吐还需要相应工作负载测量。"
      ],
      "coverageNote": "核对 §3–6、表 1–4、图 3–8；附录 A 是经过 SFT 的数学作答样例。"
    },
    {
      "sourceId": "deepseek-mhc",
      "chapterIds": [
        "architecture",
        "systems",
        "optimization",
        "scaling"
      ],
      "details": [
        {
          "id": "appendix-deepseek-mhc-hc-components",
          "topic": "先识别有用的跨流路径，再约束它",
          "content": "以固定映射为基准，全部固定、仅训练残差混合、再训练读入、最后加入写回四种配置的绝对 loss 差为 0、−0.022、−0.025、−0.027。停用读入取 1/n，停用写回取 1，停用残差取单位阵。",
          "whyItMatters": "停用映射仍需维持张量形状；区分可学习与固定，才能解释每行究竟比较了什么。",
          "scope": "这是原始 HC 的嵌套部件消融，并非 mHC 正式模型的四个版本。",
          "kind": "reported",
          "newContribution": "补全部四行差值与三个固定替代算子。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 6,
              "locator": "表 1 · HC components"
            }
          ]
        },
        {
          "id": "appendix-deepseek-mhc-io-scope",
          "topic": "未融合多流残差的读写尺度",
          "content": "普通残差每 token 的前向合并读 2C、写 C 个元素；HC 的总读为 (5n+1)C+n²+2n，写为 (3n+1)C+n²+2n。表仅核算维护残差流，排除主层函数内部 I/O。",
          "whyItMatters": "宽度不大的映射矩阵也可反复搬运很宽的激活，单看额外参数数目会错判瓶颈。",
          "scope": "C 是隐藏宽、n 是流数；表中为元素数，尚未乘存储位宽。",
          "kind": "reported",
          "newContribution": "补残差维护的读写公式、基线和排除项。",
          "priorCoverage": [
            "系统共设计"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 8,
              "locator": "表 2 · Memory Access Costs Per Token"
            }
          ]
        },
        {
          "id": "appendix-deepseek-mhc-recompute",
          "topic": "重算块越长，临时激活反而越多",
          "content": "每个重算块持久保留首层的 nC 元素，每层保留主层函数输出 C；活跃块重算时有 (n+2)C×Lᵣ 个临时元素。增大块长减少块首快照，但会抬高反向峰值。实现按流水阶段边界选块，禁止跨阶段。",
          "whyItMatters": "优化变量是峰值同时存活的元素，不是总重算次数；跨阶段的依赖还会额外付通信代价。",
          "scope": "mHC 的轻量分支重算，不重复昂贵主层函数。",
          "kind": "reported",
          "newContribution": "补驻留与临时项、反向峰值及流水阶段边界。",
          "priorCoverage": [
            "系统共设计"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 11,
              "locator": "表 3、式 20 · 激活重算"
            }
          ]
        },
        {
          "id": "appendix-deepseek-mhc-scale-runs",
          "topic": "单个规模也要分别标记短跑与长跑",
          "content": "3B 的计算最优实验与长跑实验同为 2.97B 总、612M 激活、4,096 长度；分别用每批 320/2,560 条、30,000/100,000 步、39.3B/1.05T token。9B 行为 9.18B 总、1.66B 激活，105B token。",
          "whyItMatters": "横轴从计算最优规模实验切到固定模型的长训时，不能将两个 3B 当作同一运行的连续检查点。",
          "scope": "研究模型及表列训练配方，不代表 V4 生产参数。",
          "kind": "reported",
          "newContribution": "在已有 27B 配置之外补齐两条 3B 与一条 9B 记录。",
          "priorCoverage": [
            "audit-dsq-mhc-27b-appendix"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 19,
              "locator": "附录 A 表 5 · 3B、9B、27B 与 3B 长跑"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "按反向峰值选择重算块",
          "whenToUse": "想靠减少持久激活增加微批时。",
          "howToApply": "分别统计每块首层快照、每层必须保留的输出和当前重算块的临时张量，只在流水级内部调整块长。",
          "howToCheck": "跑一次真实反向峰值并记录最长 step，验证显存收益是否伴随新的空转。",
          "limit": "此公式针对 mHC 的轻量映射，不适用于任意 Transformer 整层重算。",
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 11,
              "locator": "表 3、式 20"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-mhc-hc-components-source",
          "kind": "table",
          "page": 6,
          "locator": "表 1 · HC components",
          "status": "added",
          "reason": "补全部四行差值与三个固定替代算子。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-mhc-hc-components"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 6,
              "locator": "表 1 · HC components"
            }
          ]
        },
        {
          "id": "appendix-deepseek-mhc-io-scope-source",
          "kind": "table",
          "page": 8,
          "locator": "表 2 · Memory Access Costs Per Token",
          "status": "added",
          "reason": "补残差维护的读写公式、基线和排除项。",
          "priorCoverage": [
            "系统共设计"
          ],
          "detailIds": [
            "appendix-deepseek-mhc-io-scope"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 8,
              "locator": "表 2 · Memory Access Costs Per Token"
            }
          ]
        },
        {
          "id": "appendix-deepseek-mhc-recompute-source",
          "kind": "table",
          "page": 11,
          "locator": "表 3、式 20 · 激活重算",
          "status": "added",
          "reason": "补驻留与临时项、反向峰值及流水阶段边界。",
          "priorCoverage": [
            "系统共设计"
          ],
          "detailIds": [
            "appendix-deepseek-mhc-recompute"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 11,
              "locator": "表 3、式 20 · 激活重算"
            }
          ]
        },
        {
          "id": "appendix-deepseek-mhc-scale-runs-source",
          "kind": "table",
          "page": 19,
          "locator": "附录 A 表 5 · 3B、9B、27B 与 3B 长跑",
          "status": "added",
          "reason": "在已有 27B 配置之外补齐两条 3B 与一条 9B 记录。",
          "priorCoverage": [
            "audit-dsq-mhc-27b-appendix"
          ],
          "detailIds": [
            "appendix-deepseek-mhc-scale-runs"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 19,
              "locator": "附录 A 表 5 · 3B、9B、27B 与 3B 长跑"
            }
          ]
        },
        {
          "id": "appendix-deepseek-mhc-stability",
          "kind": "figure",
          "page": 14,
          "locator": "图 2–3、5–8 与表 4 · 稳定性及任务",
          "status": "already-covered",
          "reason": "复合增益约 1.6 对近 3,000，及 MATH 的非单调结果已有记录。",
          "priorCoverage": [
            "deepseek-mhc-muon",
            "audit-dsq-mhc-control-benchmarks"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-mhc",
              "page": 14,
              "locator": "图 2–3、5–8 与表 4 · 稳定性及任务"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "未公开各个 HC 部件组合的多种子方差，也未给出跨互连与流水线配置的同条件墙钟复现。"
      ],
      "coverageNote": "核对原始 HC 部件消融、mHC 残差读写和重算、27B 的稳定性与任务结果、附录 A 的跨规模表。"
    },
    {
      "sourceId": "deepseek-engram",
      "chapterIds": [
        "architecture",
        "systems",
        "evaluation"
      ],
      "details": [
        {
          "id": "appendix-deepseek-engram-component-probes",
          "topic": "相同记忆预算下，加入四元组未必有益",
          "content": "12 层 3B MoE（0.56B 激活）、100B token 的代理中，参考配置使用固定 1.6B Engram、二元与三元组。在此预算分配一部分给四元组略差。去掉短卷积影响较小；取消逐分支融合时保留 mHC，只在 pre 映射后做一次融合。",
          "whyItMatters": "替换四元组意味着较短短语可用容量也变少，必须同时标注容量约束和消融替代位置。",
          "scope": "研究代理，曲线按作者定性描述，未自行估读数值。",
          "kind": "reported",
          "newContribution": "补固定预算下四元组负结果、轻量卷积和取消逐分支融合的实际操作。",
          "priorCoverage": [
            "audit-dsq-engram-depth-control"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 15,
              "locator": "图 5；§6.2 页 16 · 固定记忆容量"
            },
            {
              "sourceId": "deepseek-engram",
              "page": 16,
              "locator": "§6.2 · Which components matter?"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-disable-memory",
          "topic": "关掉查表输出后，任务依赖差异很大",
          "content": "推理时将稀疏嵌入输出整体置零并保持骨干不动。TriviaQA 保留原成绩的 29%，C3 保留 93%。作者报告事实知识组保留 29–44%、阅读理解组保留 81–93%。",
          "whyItMatters": "比例的分母是同一任务的原模型成绩。推理时移除已训练的路径会制造分布错位，不能推广成无该模块从头训练的成绩。",
          "scope": "推理干预，非训练消融。",
          "kind": "reported",
          "newContribution": "补报告保留率的定义、两项任务及推理干预边界。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 17,
              "locator": "图 6 · Retained performance"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-host-throughput",
          "topic": "主存卸载用端到端吞吐验证",
          "content": "同一 H800 测试 512 条序列，长度从 100–1,024 均匀采样。增加完全放在主机内存的 100B Engram，4B 稠密骨干吞吐从 9,031.62 到 8,858.28 token/s，8B 骨干从 6,315.52 到 6,140.02。",
          "whyItMatters": "固定访问模式允许预取，但能隐藏多少传输取决于前置计算时间、互连和请求负载。",
          "scope": "独立稠密推理原型，排除了专家并行通信。",
          "kind": "reported",
          "newContribution": "补两档实测吞吐、负载条件及使用稠密骨干的理由。",
          "priorCoverage": [
            "deepseek-engram-memory"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 18,
              "locator": "表 4、§6.4 · End-to-end Inference Throughput"
            },
            {
              "sourceId": "deepseek-engram",
              "page": 17,
              "locator": "§6.4 · dense backbones / inference harness"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-compression",
          "topic": "查表键的规范化并不重写语言模型序列",
          "content": "论文的 128K tokenizer 经规范化后词表压缩比例为 23.43%。表中规范键 a 汇集 54 种 token 形式，o 汇集 40 种，包含大小写、前置空格和变音符号。",
          "whyItMatters": "复用同一查表键有助于共享记忆槽，统计的词表项减少不能兑换为原序列长度减少。",
          "scope": "仅描述 Engram 的查表输入规范化。",
          "kind": "reported",
          "newContribution": "在已有机制说明之外补具体合并多重度与表报告的压缩率。",
          "priorCoverage": [
            "查表前规范化"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 35,
              "locator": "附录 C 表 6 · Tokenizer Compression"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-training-loss",
          "topic": "保持激活参数，继续增大外部表的非单调结果",
          "content": "MoE-27B、Engram-27B 与 Engram-40B 都用 3.8B 激活参数（不含 token embedding）、同训 262B token。验证损失依次为 1.634、1.622、1.610；但 HumanEval 0-shot pass@1 为 37.8、40.8、38.4。40B 变体将记忆从 5.7B 扩到 18.5B，表的总存储预算已不同。",
          "whyItMatters": "唯一严格匹配总参数的是前两组；较低语料损失不能保证代码生成也单调变好。",
          "scope": "研究模型的基础训练。附录 B 给最后 10K 步的能力曲线，不将各点当独立随机种子。",
          "kind": "reported",
          "newContribution": "补训练验证损失、代码反向变化、40B 容量增加及末段曲线边界。",
          "priorCoverage": [
            "deepseek-engram-memory"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 9,
              "locator": "表 1；附录 B 图 8（页 34）"
            },
            {
              "sourceId": "deepseek-engram",
              "page": 34,
              "locator": "附录 B 图 8 · Last 10k pre-training benchmark curve"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用推理期置零定位依赖，再用重训检验收益",
          "whenToUse": "想知道知识是由查表还是由骨干提供时。",
          "howToApply": "在同一检查点分别开关查表，以各任务原分数作分母。同时保留同训练预算、从头不接该模块的对照。",
          "howToCheck": "比较事实问答与带上下文阅读，标出低分母和训练推理分布差。",
          "limit": "置零敏感性只说明现有模型依赖该路径，不能估计重新训练的可替代性。",
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 17,
              "locator": "§6.3 图 6"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-engram-component-probes-source",
          "kind": "figure",
          "page": 15,
          "locator": "图 5；§6.2 页 16 · 固定记忆容量",
          "status": "added",
          "reason": "补固定预算下四元组负结果、轻量卷积和取消逐分支融合的实际操作。",
          "priorCoverage": [
            "audit-dsq-engram-depth-control"
          ],
          "detailIds": [
            "appendix-deepseek-engram-component-probes"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 15,
              "locator": "图 5；§6.2 页 16 · 固定记忆容量"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-disable-memory-source",
          "kind": "figure",
          "page": 17,
          "locator": "图 6 · Retained performance",
          "status": "added",
          "reason": "补报告保留率的定义、两项任务及推理干预边界。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-engram-disable-memory"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 17,
              "locator": "图 6 · Retained performance"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-host-throughput-source",
          "kind": "table",
          "page": 18,
          "locator": "表 4、§6.4 · End-to-end Inference Throughput",
          "status": "added",
          "reason": "补两档实测吞吐、负载条件及使用稠密骨干的理由。",
          "priorCoverage": [
            "deepseek-engram-memory"
          ],
          "detailIds": [
            "appendix-deepseek-engram-host-throughput"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 18,
              "locator": "表 4、§6.4 · End-to-end Inference Throughput"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-compression-source",
          "kind": "table",
          "page": 35,
          "locator": "附录 C 表 6 · Tokenizer Compression",
          "status": "added",
          "reason": "在已有机制说明之外补具体合并多重度与表报告的压缩率。",
          "priorCoverage": [
            "查表前规范化"
          ],
          "detailIds": [
            "appendix-deepseek-engram-compression"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 35,
              "locator": "附录 C 表 6 · Tokenizer Compression"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-iso-loss",
          "kind": "table",
          "page": 11,
          "locator": "表 2、表 5 · 等起点扩窗及训练配置",
          "status": "already-covered",
          "reason": "起始损失、46K/50K 与 32K 适配结果已有逐项提取。",
          "priorCoverage": [
            "audit-dsq-engram-iso-loss-long-context",
            "audit-dsq-engram-exact-steps"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 11,
              "locator": "表 2、表 5 · 等起点扩窗及训练配置"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-training-loss-source",
          "kind": "table",
          "page": 9,
          "locator": "表 1；附录 B 图 8（页 34）",
          "status": "added",
          "reason": "补训练验证损失、代码反向变化、40B 容量增加及末段曲线边界。",
          "priorCoverage": [
            "deepseek-engram-memory"
          ],
          "detailIds": [
            "appendix-deepseek-engram-training-loss"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 9,
              "locator": "表 1；附录 B 图 8（页 34）"
            }
          ]
        },
        {
          "id": "appendix-deepseek-engram-entity-example",
          "kind": "table",
          "page": 14,
          "locator": "表 3、图 4 与图 7 · 实体案例、表示探针与门控可视化",
          "status": "excluded",
          "reason": "表 3 复引先前工作的单个实体例子，层间对齐与门控图作解释证据，未作为关模块后或等预算训练的独立分数。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 14,
              "locator": "表 3、图 4 与图 7 · 实体案例、表示探针与门控可视化"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "100B 卸载实验的稠密骨干结果不能给出 MoE 集群中 PCIe 与专家通信并发的吞吐。"
      ],
      "coverageNote": "核对图 3–8、表 1–6 与附录 A–C，区分同起始 loss 的扩窗、结构消融、推理关模块和主存卸载基准。"
    },
    {
      "sourceId": "deepseek-v3-insights",
      "chapterIds": [
        "systems",
        "architecture",
        "scaling"
      ],
      "details": [
        {
          "id": "appendix-deepseek-v3-insights-bf16-bytes",
          "topic": "缓存位宽固定后比较每 token 状态",
          "content": "表 1 按 BF16 列出 V3 MLA、Qwen2.5 72B GQA、Llama 3.1 405B GQA 的 KV 缓存为 70.272、327.680、516.096 KB/token。",
          "whyItMatters": "比较单位相同仍要标明头数、层数等随模型一同变化；缓存字节也不能直接推出训练激活量。",
          "scope": "按原表 KB 数值；比较的是缓存而非 FP8 矩阵训练。",
          "kind": "reported",
          "newContribution": "补 BF16 口径的三个绝对字节规模。",
          "priorCoverage": [
            "deepseek-mla"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 4,
              "locator": "表 1 · BF16 KV cache"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-insights-reported-flops",
          "topic": "同长序列上报告的每 token 计算",
          "content": "表 2 固定长度 4,096，V2 MoE、V3 MoE、72B 稠密、405B 稠密分别报告每 token 155、250、394、2,448 GFLOPs。",
          "whyItMatters": "可比较报告在同一长度下的算术工作量，仍需利用率和通信实测才能估计墙钟。",
          "scope": "转录原表每 token 数值，没有外推出整轮 FLOPs 或 GPU 时。",
          "kind": "reported",
          "newContribution": "补报告直接给出的四个计算量和固定长度。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 4,
              "locator": "表 2 · Computational cost per token"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-insights-topology-cost",
          "topic": "端点数与每端点造价需同看",
          "content": "两层 FT2 与 MPFT 表列 2,048 和 16,384 个端点，对应 96 和 768 个交换机；按作者采用的估价法，两者每端点均 4.39 千美元，总估价为 9 与 72 百万美元。",
          "whyItMatters": "端点价格相同并不等于总价相同，理论可连端点数也不同于训练实际占用规模。",
          "scope": "基于 Slim Fly 成本方法的估算，不是采购记录。",
          "kind": "reported",
          "newContribution": "补表列交换机数与总价、每端点价的分母。",
          "priorCoverage": [
            "audit-dsq-insights-network-planes"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 9,
              "locator": "表 3 · Network topology comparison"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-insights-small-packet",
          "topic": "小包延迟需注明是否跨叶",
          "content": "64 字节传输的 CPU 端到端测试中，RoCE 同叶/跨叶为 3.6/5.6 微秒，InfiniBand 为 2.8/3.7 微秒。机内 NVLink 为 3.33 微秒，跨叶没有对应项。",
          "whyItMatters": "用于高频小消息的互连，首包延迟会与大消息聚合带宽表现不同。",
          "scope": "原表单次 64B 路径；不能将结果解释为每步专家通信延迟。",
          "kind": "reported",
          "newContribution": "补两种网络的同叶与跨叶小包测量，及 NVLink 的适用边界。",
          "priorCoverage": [
            "audit-dsq-insights-network-control"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 11,
              "locator": "表 5 · 64B CPU side end-to-end latency"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "将控制消息和大批激活分别计时",
          "whenToUse": "选择网络以支持专家路由等由多种消息构成的工作负载时。",
          "howToApply": "按同叶、跨叶和机内分组收集实际消息尺寸；给小包测 CPU 端到端延迟、大包测有效带宽。",
          "howToCheck": "再回到端到端训练步，用流量分布加权核验哪些通信能被覆盖。",
          "limit": "报告只给特定互连上 64B 的延迟，不能替代自己的负载。",
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 11,
              "locator": "表 5 · 64B 小包"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-v3-insights-bf16-bytes-source",
          "kind": "table",
          "page": 4,
          "locator": "表 1 · BF16 KV cache",
          "status": "added",
          "reason": "补 BF16 口径的三个绝对字节规模。",
          "priorCoverage": [
            "deepseek-mla"
          ],
          "detailIds": [
            "appendix-deepseek-v3-insights-bf16-bytes"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 4,
              "locator": "表 1 · BF16 KV cache"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-insights-reported-flops-source",
          "kind": "table",
          "page": 4,
          "locator": "表 2 · Computational cost per token",
          "status": "added",
          "reason": "补报告直接给出的四个计算量和固定长度。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v3-insights-reported-flops"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 4,
              "locator": "表 2 · Computational cost per token"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-insights-topology-cost-source",
          "kind": "table",
          "page": 9,
          "locator": "表 3 · Network topology comparison",
          "status": "added",
          "reason": "补表列交换机数与总价、每端点价的分母。",
          "priorCoverage": [
            "audit-dsq-insights-network-planes"
          ],
          "detailIds": [
            "appendix-deepseek-v3-insights-topology-cost"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 9,
              "locator": "表 3 · Network topology comparison"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-insights-small-packet-source",
          "kind": "table",
          "page": 11,
          "locator": "表 5 · 64B CPU side end-to-end latency",
          "status": "added",
          "reason": "补两种网络的同叶与跨叶小包测量，及 NVLink 的适用边界。",
          "priorCoverage": [
            "audit-dsq-insights-network-control"
          ],
          "detailIds": [
            "appendix-deepseek-v3-insights-small-packet"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 11,
              "locator": "表 5 · 64B CPU side end-to-end latency"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v3-insights-training-net",
          "kind": "table",
          "page": 10,
          "locator": "表 4、图 5–7 · 训练与集体通信",
          "status": "already-covered",
          "reason": "网络训练吞吐、步时及两套 MFU 的已有记录；基准与拓扑命名保持原口径。",
          "priorCoverage": [
            "audit-dsq-insights-network-control"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 10,
              "locator": "表 4、图 5–7 · 训练与集体通信"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "表 3 是拓扑成本估计，表 5 为 64 字节的 CPU 端到端试验；两者都缺少目标集群真实采购或整步性能数据。"
      ],
      "coverageNote": "核对双栏报告表 1–5、图 2–8。分别记录 BF16 缓存、4K 训练计算、拓扑成本模型、端到端训练与小包测试。该文没有独立附录。"
    },
    {
      "sourceId": "deepseek-v32",
      "chapterIds": [
        "architecture",
        "systems",
        "evaluation"
      ],
      "details": [
        {
          "id": "appendix-deepseek-v32-relu-indexer",
          "topic": "选择器的头先过 ReLU 再聚合",
          "content": "每头 query 与同一历史 key 作内积，经过 ReLU，再由当前 query 产生的逐头权重加权求和。作者为吞吐选择 ReLU，并说明少量 indexer 头可用 FP8 实现。主 MLA 则对 Top-K 选中的 latent 做注意力。",
          "whyItMatters": "非线性与多头聚合的顺序会改变候选排序。索引器可用的低精度不能用来断言主网络每个算子的精度。",
          "scope": "V3.2 基于 V3.1-Terminus 的继续训练；DSA 与 NSA 是不同方案。",
          "kind": "reported",
          "newContribution": "补索引头公式的操作顺序及可用 FP8 的具体部件。",
          "priorCoverage": [
            "deepseek-dsa-indexer"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 3,
              "locator": "§2.1 式 1–2 · Lightning Indexer"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-masked-prefill",
          "topic": "短预填充可以用稠密内核模拟同一稀疏规则",
          "content": "成本曲线区分预填充与解码：实测 H800 服务后，按每 GPU 小时 2 美元折算。作者为短序列预填充专门实现 masked MHA，以掩码模拟 DSA 选择，在短上下文下效率更高。",
          "whyItMatters": "相同可见集合可以对应不同内核；选择器有效不能保证在任何长度都应运行同一内核。",
          "scope": "服务成本估算；不属于继续预训练的预算或线上真实账单。",
          "kind": "reported",
          "newContribution": "补短序列专用分支及成本曲线硬件和假定租价。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 6,
              "locator": "图 3；§2.3 页 5 · H800 服务"
            },
            {
              "sourceId": "deepseek-v32",
              "page": 5,
              "locator": "§2.3 · Inference Costs"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-mla-modes",
          "topic": "比较前代时要记录 MLA 执行模式",
          "content": "V3.1-Terminus 对训练和预填充采用多头展开的 MHA 模式，解码采用 MQA 模式。V3.2 的 DSA 以 MQA 模式复用每个选中 latent，供同一 token 的所有查询头读取。",
          "whyItMatters": "只写“同为 MLA”会掩盖底层布局、读写量和服务阶段的差异。",
          "scope": "图 7 图注具体指 V3.1-Terminus；V3.2 的短预填充另有 masked MHA 分支。",
          "kind": "reported",
          "newContribution": "补前代三阶段的内核模式对照与 DSA 选中状态的共享边界。",
          "priorCoverage": [
            "轻量索引与主注意力"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 20,
              "locator": "附录 A 图 7 · MHA / MQA modes"
            },
            {
              "sourceId": "deepseek-v32",
              "page": 3,
              "locator": "§2.1 · Instantiate DSA Under MLA"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-long-parity",
          "topic": "长上下文的外部评估有具体版本与模式",
          "content": "V3.2-Exp 发布后，作者引用此前未见的 AA-LCR 长文推理评测：在推理模式下，V3.2-Exp 比 V3.1-Terminus 高 4 分。文中仅据外部测评讨论长文表现，无同语料预训练损失差可供直接比较。",
          "whyItMatters": "给出不同来源的测试能补充相近 Elo 的解释；后训练后的长上下文表现仍不能单独测出索引器对基座 loss 的因果效应。",
          "scope": "V3.2-Exp 与 V3.1-Terminus、推理模式；不记作正式 V3.2 Base 的分数。",
          "kind": "reported",
          "newContribution": "补外部长任务、4 分差值与被评估检查点。",
          "priorCoverage": [
            "相同后训练对照"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 5,
              "locator": "§2.2 · Long Context Eval"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "按上下文长度择优实现同一掩码",
          "whenToUse": "稀疏预填充的短请求变慢时。",
          "howToApply": "固定所选 KV 与精度，同时运行 masked MHA 和稀疏内核；预填充与解码分别按长度分桶。",
          "howToCheck": "先核对输出与掩码，再记录高分位延迟和每请求 GPU 时间，找出交叉点。",
          "limit": "论文并未给出可移植的切换阈值。",
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 5,
              "locator": "§2.3；附录 A 图 7"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-v32-relu-indexer-source",
          "kind": "section",
          "page": 3,
          "locator": "§2.1 式 1–2 · Lightning Indexer",
          "status": "added",
          "reason": "补索引头公式的操作顺序及可用 FP8 的具体部件。",
          "priorCoverage": [
            "deepseek-dsa-indexer"
          ],
          "detailIds": [
            "appendix-deepseek-v32-relu-indexer"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 3,
              "locator": "§2.1 式 1–2 · Lightning Indexer"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-masked-prefill-source",
          "kind": "figure",
          "page": 6,
          "locator": "图 3；§2.3 页 5 · H800 服务",
          "status": "added",
          "reason": "补短序列专用分支及成本曲线硬件和假定租价。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v32-masked-prefill"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 6,
              "locator": "图 3；§2.3 页 5 · H800 服务"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-mla-modes-source",
          "kind": "appendix-section",
          "page": 20,
          "locator": "附录 A 图 7 · MHA / MQA modes",
          "status": "added",
          "reason": "补前代三阶段的内核模式对照与 DSA 选中状态的共享边界。",
          "priorCoverage": [
            "轻量索引与主注意力"
          ],
          "detailIds": [
            "appendix-deepseek-v32-mla-modes"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 20,
              "locator": "附录 A 图 7 · MHA / MQA modes"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-long-parity-source",
          "kind": "section",
          "page": 5,
          "locator": "§2.2 · Long Context Eval",
          "status": "added",
          "reason": "补外部长任务、4 分差值与被评估检查点。",
          "priorCoverage": [
            "相同后训练对照"
          ],
          "detailIds": [
            "appendix-deepseek-v32-long-parity"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 5,
              "locator": "§2.2 · Long Context Eval"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-cpt",
          "kind": "figure",
          "page": 4,
          "locator": "图 2、式 3–4 · 稠密预热与稀疏继续训练",
          "status": "already-covered",
          "reason": "两段步数、序列批及 token、梯度隔离与教师支持集已收录。",
          "priorCoverage": [
            "deepseek-dsa-indexer",
            "audit-dsq-v32-indexer-kl-target"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 4,
              "locator": "图 2、式 3–4 · 稠密预热与稀疏继续训练"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v32-rl-eval",
          "kind": "appendix-section",
          "page": 20,
          "locator": "表 1–9、图 4–6、附录 B–D（页 20–23）",
          "status": "excluded",
          "reason": "Agent 环境、RL 步数、思考模板、竞赛及工具模式属于后训练或推理评估，未转录为预训练能力。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v32",
              "page": 20,
              "locator": "表 1–9、图 4–6、附录 B–D（页 20–23）"
            },
            {
              "sourceId": "deepseek-v32",
              "page": 10,
              "locator": "表 1 · 合成 Agent 任务"
            },
            {
              "sourceId": "deepseek-v32",
              "page": 15,
              "locator": "表 3–4 · 后训练模型评估"
            },
            {
              "sourceId": "deepseek-v32",
              "page": 22,
              "locator": "附录 C–D · 模式与竞赛协议"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "短预填充切换 masked MHA 的具体长度阈值及调度细节未在图 3 给出。"
      ],
      "coverageNote": "核对 §2、图 2–3、附录 A 图 7，区分继续预训练、公开偏好评估和推理价格。附录 B–D 分别是后训练模板、Agent 成绩和竞赛评测方法。"
    },
    {
      "sourceId": "deepseek-v4",
      "chapterIds": [
        "systems",
        "architecture",
        "evaluation"
      ],
      "details": [
        {
          "id": "appendix-deepseek-v4-wave-speed",
          "topic": "波次重叠的理论上限与实测负载不同",
          "content": "Flash 架构图 5 将 Comet 式分段重叠的理论加速标为 1.42×，将按专家波次交叠 dispatch、计算、combine 标为 1.92×。另行报告融合内核相对非融合基线在一般推理上 1.50–1.73×、延迟敏感场景最高 1.96×。",
          "whyItMatters": "先让本波专家开始计算，再传下一波，可缩短等待。对图示上限、特定推理实测与训练端到端必须分别记账。",
          "scope": "图示为 V4-Flash 配置；实测段涵盖 NVIDIA GPU 与 Ascend NPU，未按硬件逐行分解。",
          "kind": "reported",
          "newContribution": "补图示理论值、实测范围与推理负载边界。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 15,
              "locator": "图 5；§3.1 页 16 · 专家波次"
            },
            {
              "sourceId": "deepseek-v4",
              "page": 16,
              "locator": "§3.1 · Performance and Open-Sourced Mega-Kernel"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-bandwidth-bound",
          "topic": "完全覆盖通信需要满足算力带宽比",
          "content": "V4-Pro 对每对 token 与专家的 SwiGLU 投影计 6hd FLOPs、数据传输 3h bytes，得计算/通信比 2d=6,144 FLOPs/byte。作者用 C/B≤2d 表达理想重叠条件。",
          "whyItMatters": "提高峰值算力而有效带宽不变，会使原本能重叠的流水暴露通信；热点负载也可能破坏平均比值。",
          "scope": "单个专家路径的分析条件，未外推整机训练 FLOPs。",
          "kind": "reported",
          "newContribution": "补报告明示的 6,144 比值和成立所需的通信口径。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 16,
              "locator": "§3.1 · Computation–Communication Ratio"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-checkpoint-cache",
          "topic": "磁盘前缀缓存如何恢复局部状态",
          "content": "压缩 KV 仅能直接恢复到最后完整压缩块；尾部仍需重新计算。SWA 不压缩且每层都有，体积约为压缩状态的 8 倍。可全存、每 p 个 token 存最后一个窗口，或完全不存。无 SWA 缓存但有全局压缩 KV 时，回放最后 n_win×L 个 token 足以恢复末窗口。",
          "whyItMatters": "服务命中不能只计命中前缀长度，落点与块边界、各层局部依赖决定重算账单。",
          "scope": "V4 的精确恢复方案，不同于 V4.1 的截短近似回放。",
          "kind": "reported",
          "newContribution": "补三种 SWA 磁盘策略、块尾与无本地状态时的回放上界。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 23,
              "locator": "§3.5.2 · On-Disk KV Cache Storage"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-base-counterexample",
          "topic": "代码与多语言数学保留跨代反例",
          "content": "V3.2 Base、V4-Flash Base、V4-Pro Base 的 BigCodeBench 3-shot pass@1 依次为 63.9、56.8、59.2；同表 HumanEval 0-shot pass@1 为 62.8、69.5、76.8。MGSM 8-shot EM 分别为 81.3、85.7、84.4。",
          "whyItMatters": "同属代码的指标可以反向变化，容量更大的 Pro 也未在每个任务超过 Flash。",
          "scope": "同一内部评估框架；训练数据、规模和结构同时变化。",
          "kind": "reported",
          "newContribution": "补两类代码指标的反向排序及 Flash/Pro 数学反例。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 28,
              "locator": "表 1 · 基座评估"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-cache-layout",
          "topic": "未凑齐压缩窗口的状态谁来存？",
          "content": "服务缓存分两部分：每请求固定的状态块保存最近的 SWA 窗口和 CSA/HCA 尚未凑齐压缩的尾部；其余按多个页存已压缩条目。每页覆盖两种压缩率的最小公倍数个原始 token，才能同时容纳整数个 CSA 与 HCA 条目。",
          "whyItMatters": "不计未完成的窗口会低估短请求内存，强行把它们作为完整块写入会改变前缀恢复语义。",
          "scope": "V4 服务时 KV 存储结构，非模型训练精度或优化器状态。",
          "kind": "reported",
          "newContribution": "补状态块与分页的生命周期及最小公倍数对齐。",
          "priorCoverage": [
            "deepseek-v4-context-parallel"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 22,
              "locator": "图 6 · Classical KV cache and state cache"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "用命中位置的尾部重放衡量缓存策略",
          "whenToUse": "长文共享前缀且磁盘写入成为瓶颈时。",
          "howToApply": "记录命中点相对最近完整压缩块和 SWA 快照的距离，比较全存、定期保存和无 SWA 保存。",
          "howToCheck": "在同一请求轨迹上同时看 SSD 写入字节、重放 token 和首 token 延迟。",
          "limit": "V4 的跨层精确恢复上界与 V4.1 允许近似的单窗口回放不同。",
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 23,
              "locator": "§3.5.2 · SWA cache"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-v4-wave-speed-source",
          "kind": "figure",
          "page": 15,
          "locator": "图 5；§3.1 页 16 · 专家波次",
          "status": "added",
          "reason": "补图示理论值、实测范围与推理负载边界。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v4-wave-speed"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 15,
              "locator": "图 5；§3.1 页 16 · 专家波次"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-bandwidth-bound-source",
          "kind": "section",
          "page": 16,
          "locator": "§3.1 · Computation–Communication Ratio",
          "status": "added",
          "reason": "补报告明示的 6,144 比值和成立所需的通信口径。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v4-bandwidth-bound"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 16,
              "locator": "§3.1 · Computation–Communication Ratio"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-checkpoint-cache-source",
          "kind": "section",
          "page": 23,
          "locator": "§3.5.2 · On-Disk KV Cache Storage",
          "status": "added",
          "reason": "补三种 SWA 磁盘策略、块尾与无本地状态时的回放上界。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v4-checkpoint-cache"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 23,
              "locator": "§3.5.2 · On-Disk KV Cache Storage"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-base-counterexample-source",
          "kind": "table",
          "page": 28,
          "locator": "表 1 · 基座评估",
          "status": "added",
          "reason": "补两类代码指标的反向排序及 Flash/Pro 数学反例。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v4-base-counterexample"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 28,
              "locator": "表 1 · 基座评估"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-spikes",
          "kind": "section",
          "page": 26,
          "locator": "§4.2.3 · Anticipatory Routing / SwiGLU Clamping",
          "status": "already-covered",
          "reason": "旧步路由、启用期间墙钟影响和激活截断已经逐项收录。",
          "priorCoverage": [
            "audit-dsq-v4-anticipatory-activation",
            "audit-dsq-v4-swiglu-linear-gate"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 26,
              "locator": "§4.2.3 · Anticipatory Routing / SwiGLU Clamping"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-post",
          "kind": "appendix-section",
          "page": 55,
          "locator": "表 2–14；附录 A–B（页 54–58）",
          "status": "excluded",
          "reason": "作者信息、推理模式与模板、对齐后代码、搜索与中文写作评测，均不隔离基座训练因素。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 55,
              "locator": "表 2–14；附录 A–B（页 54–58）"
            },
            {
              "sourceId": "deepseek-v4",
              "page": 29,
              "locator": "表 2–3 · 推理模式与模板"
            },
            {
              "sourceId": "deepseek-v4",
              "page": 38,
              "locator": "表 6 · 已对齐模型"
            },
            {
              "sourceId": "deepseek-v4",
              "page": 58,
              "locator": "附录 B 表 13–14 · 写作、指令遵循"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v4-cache-layout-source",
          "kind": "figure",
          "page": 22,
          "locator": "图 6 · Classical KV cache and state cache",
          "status": "added",
          "reason": "补状态块与分页的生命周期及最小公倍数对齐。",
          "priorCoverage": [
            "deepseek-v4-context-parallel"
          ],
          "detailIds": [
            "appendix-deepseek-v4-cache-layout"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v4",
              "page": 22,
              "locator": "图 6 · Classical KV cache and state cache"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "未公开各代理复跑的方差或 V4-Pro 稠密起始阶段的确切 token 数。"
      ],
      "coverageNote": "核对 §2–4、专家波次图、训练基础模型表 1 与附录目录。附录 B 的搜索、写作和指令遵循属于对齐后功能评测。"
    },
    {
      "sourceId": "deepseek-v41",
      "chapterIds": [
        "architecture",
        "systems",
        "vision",
        "evaluation"
      ],
      "details": [
        {
          "id": "appendix-deepseek-v41-io-cancel",
          "topic": "图像 I/O 能否隐藏取决于每 token 字节和计算",
          "content": "在每图只读一次并均分到 CP rank 时，原文比较 Nρ/B_IO 和 NC/B_GPU。两边都随 token 数 N 增长，决定能否隐藏加载的是每 token 原始字节 ρ、模型计算 C 和实际吞吐。作者指出小模型消融反而更容易受存储限制。",
          "whyItMatters": "从小跑测得的 I/O 占比不能直接推到大模型；提高分辨率或改变空间下采样会改变 ρ。",
          "scope": "图像负载均分且读一次的预训练分析，未计极端 straggler 和启动延迟。",
          "kind": "reported",
          "newContribution": "在已有图像分片记录之外，补单 token 时间判据和小模型面临的反向瓶颈。",
          "priorCoverage": [
            "audit-dsq-v41-separated-encoder"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 17,
              "locator": "§3.1.1 · Balanced image sharding"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-replay",
          "topic": "前缀命中后，全局状态与局部状态的更新不同",
          "content": "缺少局部 KV 时只回放最近一个窗口，截断更早的 SWA 依赖。回放前缀只重建局部状态，复用且不覆盖已缓存的全局 KV；新后缀生成两种状态。因此，命中位置不同，后缀的缓存状态可在数学上不同。",
          "whyItMatters": "回归测试需要对同一个提示选择多个命中切点，记录输出差距和时延，而不是要求每次命中都逐位一致。",
          "scope": "V4.1-Flash 推理的近似恢复，精确恢复的依赖可跨 L 个窗口。",
          "kind": "reported",
          "newContribution": "补回放段与新后缀分别可写哪些状态，以及命中点改变近似结果。",
          "priorCoverage": [
            "deepseek-v41-csa2"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 20,
              "locator": "§3.2.2 · Encoder SWA Bounded Replay"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-base-metrics",
          "topic": "少激活的基座可以在代码领先、在长文落后",
          "content": "V4-Flash、V4-Pro、V4.1-Flash 的 HumanEval 0-shot pass@1 为 69.5、76.8、79.4，LongBench-V2 1-shot EM 为 44.7、51.5、45.2。表注明差距不超过 0.3 的结果视为同档。",
          "whyItMatters": "模型整体换代混入语料、训练量和结构变化；同表排序有助于选择后续验证任务。",
          "scope": "同报告三种 Base 检查点的内部评测，V4.1 的预填充/解码激活参数口径不同。",
          "kind": "reported",
          "newContribution": "补基础模型代码与长文方向不同的原始行和等档规则。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 24,
              "locator": "表 1 · Base 模型同协议对照"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-vision-eval",
          "topic": "视觉能力与文字拟合各有独立分母",
          "content": "表 1 中只有 V4.1-Flash Base 报视觉成绩：MMMU-Pro 4-shot EM 56.5、CVBench 4-shot EM 77.9、DocVQA 4-shot LLM-Judge 95.6、RefCOCO-avg 0-shot Acc@0.5 86.0。图 6 在作者的留出文本上另报 BPB，V4.1-Flash 在各所列任务最低。",
          "whyItMatters": "不能用前代缺测栏当作 0；同一模型的视觉定位阈值、评审打分和语言建模 BPB 也不能直接求平均。",
          "scope": "原始基础模型评测。前代 V4-Flash / Pro 的视觉分数在表中记为缺测。",
          "kind": "reported",
          "newContribution": "补视觉四项协议及其缺测对照，与留出文本 BPB 的不同分母。",
          "priorCoverage": [],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 24,
              "locator": "表 1 · Multimodal；图 6 页 25"
            },
            {
              "sourceId": "deepseek-v41",
              "page": 25,
              "locator": "图 6 · Held-out bits-per-byte"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-decode-scaling",
          "topic": "长窗口的单步解码计算只按对应图读",
          "content": "作者以单个解码 token 计量，V4.1-Flash 的上下文由 4K 扩到 1M（256 倍）时，单步 Decode FLOPs 约增四分之一。该图同时比较不同代际，并非训练总 FLOPs 或实际请求时延。",
          "whyItMatters": "在固定其他条件的单模型曲线上读增长幅度，可以避免把序列变长的总请求工作量与最后一步成本混淆。",
          "scope": "作者报告的解码工作量相对变化；没有按此比例推算预训练 FLOPs。",
          "kind": "reported",
          "newContribution": "补原文给出的序列增长倍数与单 token decode 计算增长幅度。",
          "priorCoverage": [
            "deepseek-v41-csa2"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 5,
              "locator": "图 2 · Single-token Decode FLOPs"
            }
          ]
        }
      ],
      "takeaways": [
        {
          "idea": "同一请求要在不同缓存切点做回归",
          "whenToUse": "服务通过单窗口近似重放换取更快的首 token 时。",
          "howToApply": "选择无缓存与多个命中位置，固定提示、模型与采样，比较新后缀的全局和局部状态，并记录输出与时延。",
          "howToCheck": "检查回放段是否写坏持久全局缓存；再用任务质量衡量近似误差。",
          "limit": "报告只定性描述质量影响，未给通用于其他窗口宽度的误差阈值。",
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 20,
              "locator": "§3.2.2 · Bounded Replay"
            }
          ]
        }
      ],
      "units": [
        {
          "id": "appendix-deepseek-v41-io-cancel-source",
          "kind": "section",
          "page": 17,
          "locator": "§3.1.1 · Balanced image sharding",
          "status": "added",
          "reason": "在已有图像分片记录之外，补单 token 时间判据和小模型面临的反向瓶颈。",
          "priorCoverage": [
            "audit-dsq-v41-separated-encoder"
          ],
          "detailIds": [
            "appendix-deepseek-v41-io-cancel"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 17,
              "locator": "§3.1.1 · Balanced image sharding"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-replay-source",
          "kind": "section",
          "page": 20,
          "locator": "§3.2.2 · Encoder SWA Bounded Replay",
          "status": "added",
          "reason": "补回放段与新后缀分别可写哪些状态，以及命中点改变近似结果。",
          "priorCoverage": [
            "deepseek-v41-csa2"
          ],
          "detailIds": [
            "appendix-deepseek-v41-replay"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 20,
              "locator": "§3.2.2 · Encoder SWA Bounded Replay"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-base-metrics-source",
          "kind": "table",
          "page": 24,
          "locator": "表 1 · Base 模型同协议对照",
          "status": "added",
          "reason": "补基础模型代码与长文方向不同的原始行和等档规则。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v41-base-metrics"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 24,
              "locator": "表 1 · Base 模型同协议对照"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-vision-eval-source",
          "kind": "table",
          "page": 24,
          "locator": "表 1 · Multimodal；图 6 页 25",
          "status": "added",
          "reason": "补视觉四项协议及其缺测对照，与留出文本 BPB 的不同分母。",
          "priorCoverage": [],
          "detailIds": [
            "appendix-deepseek-v41-vision-eval"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 24,
              "locator": "表 1 · Multimodal；图 6 页 25"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-vision-recipe",
          "kind": "section",
          "page": 23,
          "locator": "§4.2.2 · ViT 两阶段训练",
          "status": "already-covered",
          "reason": "图文对规模、分辨率、临时 LLM 与接入主干时的冻结边界已有记录。",
          "priorCoverage": [
            "deepseek-v41-vision-pretraining",
            "audit-dsq-v41-vision-unfreeze"
          ],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 23,
              "locator": "§4.2.2 · ViT 两阶段训练"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-post",
          "kind": "appendix-section",
          "page": 47,
          "locator": "表 2–5、图 7–12；附录 A–C（页 46–51）",
          "status": "excluded",
          "reason": "作者表、后训练与推理强度、脚手架版本、轨迹长度惩罚，不用于解释预训练基座得分。",
          "priorCoverage": [],
          "detailIds": [],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 47,
              "locator": "表 2–5、图 7–12；附录 A–C（页 46–51）"
            },
            {
              "sourceId": "deepseek-v41",
              "page": 30,
              "locator": "表 2 · 推理控制"
            },
            {
              "sourceId": "deepseek-v41",
              "page": 35,
              "locator": "表 4 · 工具脚手架"
            },
            {
              "sourceId": "deepseek-v41",
              "page": 48,
              "locator": "表 5 · 客户端版本"
            },
            {
              "sourceId": "deepseek-v41",
              "page": 50,
              "locator": "附录 C 图 12 · effort"
            }
          ]
        },
        {
          "id": "appendix-deepseek-v41-decode-scaling-source",
          "kind": "figure",
          "page": 5,
          "locator": "图 2 · Single-token Decode FLOPs",
          "status": "added",
          "reason": "补原文给出的序列增长倍数与单 token decode 计算增长幅度。",
          "priorCoverage": [
            "deepseek-v41-csa2"
          ],
          "detailIds": [
            "appendix-deepseek-v41-decode-scaling"
          ],
          "evidence": [
            {
              "sourceId": "deepseek-v41",
              "page": 5,
              "locator": "图 2 · Single-token Decode FLOPs"
            }
          ]
        }
      ],
      "remainingQuestions": [
        "报告未把长序列预训练、视觉数据、骨干结构对 held-out BPB 的贡献逐项消融；不同命中位置的局部回放误差分布亦未给出。"
      ],
      "coverageNote": "核对 §2–4 的系统、数据和基座结果，图 2–6；查验附录 B–C 的脚手架和推理控制实验所属阶段。"
    }
  ],
  "comparisons": [
    {
      "id": "appendix-deepseek-moe-dense-experts",
      "title": "固定训练 token 后，专家容量与测试交叉熵如何对应？",
      "question": "同样存下 1.89B 专家参数，每个 token 需要调用多少？",
      "principle": "专家参数存储与实际调用属于两种预算。较少计算路径能接近稠密模型的语料损失，具体任务仍可能倒转。",
      "reading": "先对照 Dense×16 与 DeepSeekMoE 的总专家数值，再切换激活量、Pile loss 及两项任务。",
      "caution": "表内只数专家参数，硬件利用率、分发开销和训练墙钟未列。接近稠密模型的测试交叉熵，不能直接换算成同等硬件上的端到端加速；部署前还要测通信和实际吞吐。",
      "chapterIds": [
        "architecture",
        "scaling",
        "evaluation"
      ],
      "domains": [
        "architecture",
        "evaluation"
      ],
      "kind": "controlled",
      "experiment": {
        "sourceId": "deepseek-moe",
        "stage": "100B-token 预训练",
        "changed": "稠密激活或共享加路由专家；Dense×4 容量也变化。",
        "heldConstant": "三组训练 100B token；后两组总专家参数相同。",
        "notControlled": "激活计算、路由开销、实测时间及多种子方差未匹配。"
      },
      "metrics": [
        {
          "id": "loss",
          "label": "Pile 测试集交叉熵",
          "unit": "loss",
          "direction": "lower"
        },
        {
          "id": "active",
          "label": "激活专家参数",
          "unit": "B",
          "direction": "descriptive"
        },
        {
          "id": "he",
          "label": "HumanEval 0-shot pass@1",
          "unit": "%",
          "direction": "higher"
        },
        {
          "id": "race",
          "label": "RACE-middle 5-shot",
          "unit": "%",
          "direction": "higher"
        }
      ],
      "rows": [
        {
          "id": "dense4",
          "label": "Dense×4",
          "organization": "deepseek",
          "scope": "总专家参数 0.47B",
          "values": {
            "loss": 1.908,
            "active": 0.47,
            "he": 1.8,
            "race": 42.4
          },
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 32,
              "locator": "附录 B 表 9"
            }
          ]
        },
        {
          "id": "dense16",
          "label": "Dense×16",
          "organization": "deepseek",
          "scope": "总专家参数 1.89B",
          "values": {
            "loss": 1.806,
            "active": 1.89,
            "he": 4.3,
            "race": 46.3
          },
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 32,
              "locator": "附录 B 表 9"
            }
          ]
        },
        {
          "id": "moe",
          "label": "DeepSeekMoE",
          "organization": "deepseek",
          "scope": "总专家参数 1.89B，1 共享加 7 路由",
          "values": {
            "loss": 1.808,
            "active": 0.24,
            "he": 4.9,
            "race": 44.0
          },
          "evidence": [
            {
              "sourceId": "deepseek-moe",
              "page": 32,
              "locator": "附录 B 表 9"
            }
          ]
        }
      ]
    },
    {
      "id": "appendix-deepseek-nsa-long-tasks",
      "title": "同一项稀疏改动，在多跳问答和摘要上方向相同吗？",
      "question": "平均稀疏预算一致，任务分数还会如何变化？",
      "principle": "稀疏选择学会找关键证据后，多跳检索可能收益；覆盖面更重要的摘要任务则可能受限。",
      "reading": "对每个任务单独比较 Full、Exact-Top 与 NSA，所有值按原表 0–1 尺度读取。",
      "caution": "作者剔除所有模型普遍低分的部分子集。各任务评分类别不同，不把跨任务平均当作总体收益。",
      "chapterIds": [
        "architecture",
        "evaluation"
      ],
      "domains": [
        "context",
        "evaluation"
      ],
      "kind": "controlled",
      "experiment": {
        "sourceId": "deepseek-nsa",
        "stage": "长上下文评测",
        "changed": "训练得到的 NSA、全注意力及后加 Exact-Top 稀疏选择。",
        "heldConstant": "相同表 2 子集与评分协议；稀疏基线每 query 预算 2,560，对应 NSA 的平均值。",
        "notControlled": "完整和稀疏访问量不等；训练方法和检索规则共同变化。"
      },
      "metrics": [
        {
          "id": "hpq",
          "label": "HPQ",
          "unit": "原表分",
          "direction": "higher"
        },
        {
          "id": "wiki",
          "label": "2Wiki",
          "unit": "原表分",
          "direction": "higher"
        },
        {
          "id": "gov",
          "label": "GovRpt",
          "unit": "原表分",
          "direction": "higher"
        }
      ],
      "rows": [
        {
          "id": "full",
          "label": "全注意力",
          "organization": "deepseek",
          "scope": "读取全部历史",
          "values": {
            "hpq": 0.35,
            "wiki": 0.305,
            "gov": 0.324
          },
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 11,
              "locator": "表 2 · LongBench"
            }
          ]
        },
        {
          "id": "exact",
          "label": "Exact-Top",
          "organization": "deepseek",
          "scope": "稀疏比较基线",
          "values": {
            "hpq": 0.321,
            "wiki": 0.288,
            "gov": 0.316
          },
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 11,
              "locator": "表 2 · LongBench"
            }
          ]
        },
        {
          "id": "nsa",
          "label": "NSA",
          "organization": "deepseek",
          "scope": "原生训练稀疏注意力",
          "values": {
            "hpq": 0.437,
            "wiki": 0.356,
            "gov": 0.307
          },
          "evidence": [
            {
              "sourceId": "deepseek-nsa",
              "page": 11,
              "locator": "表 2 · LongBench"
            }
          ]
        }
      ]
    },
    {
      "id": "appendix-deepseek-engram-offload",
      "title": "把 100B 查表参数放到主存，实际吞吐下降多少？",
      "question": "增加大表之后，损失的时间需要从哪里量？",
      "principle": "表大小决定存储需求，实际等待取决于需要读取的行和可重叠的骨干计算。",
      "reading": "在同一骨干内比较基线与卸载，切勿拿 4B 基线和 8B 卸载直接求比例。",
      "caution": "512 条、指定长度分布的稠密推理原型。该实测未覆盖分布式 MoE 训练或长请求下的尾延迟。",
      "chapterIds": [
        "systems",
        "architecture"
      ],
      "domains": [
        "systems",
        "architecture"
      ],
      "kind": "controlled",
      "experiment": {
        "sourceId": "deepseek-engram",
        "stage": "端到端推理测量",
        "changed": "同一稠密骨干是否增加完全卸载到主存的 100B 表。",
        "heldConstant": "H800；512 条序列，长度服从 Uniform(100,1024)。",
        "notControlled": "跨骨干计算量不等；专家并行竞争、线上请求分布与训练反传未测。"
      },
      "metrics": [
        {
          "id": "throughput",
          "label": "实测吞吐",
          "unit": "token/s",
          "direction": "higher"
        }
      ],
      "rows": [
        {
          "id": "dense4",
          "label": "4B 基线",
          "organization": "deepseek",
          "scope": "4B 稠密骨干",
          "values": {
            "throughput": 9031.62
          },
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 18,
              "locator": "表 4 · End-to-end Inference Throughput"
            }
          ]
        },
        {
          "id": "host4",
          "label": "4B + 卸载",
          "organization": "deepseek",
          "scope": "4B 稠密骨干 + 100B Engram",
          "values": {
            "throughput": 8858.28
          },
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 18,
              "locator": "表 4 · End-to-end Inference Throughput"
            }
          ]
        },
        {
          "id": "dense8",
          "label": "8B 基线",
          "organization": "deepseek",
          "scope": "8B 稠密骨干",
          "values": {
            "throughput": 6315.52
          },
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 18,
              "locator": "表 4 · End-to-end Inference Throughput"
            }
          ]
        },
        {
          "id": "host8",
          "label": "8B + 卸载",
          "organization": "deepseek",
          "scope": "8B 稠密骨干 + 100B Engram",
          "values": {
            "throughput": 6140.02
          },
          "evidence": [
            {
              "sourceId": "deepseek-engram",
              "page": 18,
              "locator": "表 4 · End-to-end Inference Throughput"
            }
          ]
        }
      ]
    },
    {
      "id": "appendix-deepseek-v2-mla-cache",
      "title": "相同注意力候选，换规模后 C-Eval 的方向会变吗？",
      "question": "压缩了多少 KV，能力差距又出现在哪个规模？",
      "principle": "同一机制的缓存收益可以跨尺度出现，但能力变化还受模型容量和任务影响。",
      "reading": "仅在小档内部或大档内部成对读取两种注意力；缓存单位是千个元素，C-Eval 取 5-shot 准确率。",
      "caution": "配对组内参数也没有完全相等。存储精度和实际硬件计时未由元素数确定。",
      "chapterIds": [
        "architecture",
        "evaluation",
        "systems"
      ],
      "domains": [
        "architecture",
        "evaluation"
      ],
      "kind": "controlled",
      "experiment": {
        "sourceId": "deepseek-v2",
        "stage": "附录 D 基座代理验证",
        "changed": "每档将 MHA 换成 MLA。",
        "heldConstant": "每档除注意力外的架构及训练 token 相同：小档 1.33T，大档 420B；同一 C-Eval 5-shot 协议。",
        "notControlled": "组内总量和激活量略变，硬件、等墙钟及重复种子方差未给。"
      },
      "metrics": [
        {
          "id": "cache",
          "label": "每 token 缓存元素",
          "unit": "K 个",
          "direction": "descriptive"
        },
        {
          "id": "ceval",
          "label": "C-Eval 5-shot",
          "unit": "%",
          "direction": "higher"
        }
      ],
      "rows": [
        {
          "id": "small-mha",
          "label": "小档 MHA",
          "organization": "deepseek",
          "scope": "总 15.8B、激活 2.5B",
          "values": {
            "cache": 110.6,
            "ceval": 51.6
          },
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 D 表 9"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 31,
              "locator": "附录 D · 两档训练量与除注意力外的相同架构"
            }
          ]
        },
        {
          "id": "small-mla",
          "label": "小档 MLA",
          "organization": "deepseek",
          "scope": "总 15.7B、激活 2.4B",
          "values": {
            "cache": 15.6,
            "ceval": 50.9
          },
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 D 表 9"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 31,
              "locator": "附录 D · 两档训练量与除注意力外的相同架构"
            }
          ]
        },
        {
          "id": "large-mha",
          "label": "大档 MHA",
          "organization": "deepseek",
          "scope": "总 250.8B、激活 25.0B",
          "values": {
            "cache": 860.2,
            "ceval": 57.9
          },
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 D 表 9"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 31,
              "locator": "附录 D · 两档训练量与除注意力外的相同架构"
            }
          ]
        },
        {
          "id": "large-mla",
          "label": "大档 MLA",
          "organization": "deepseek",
          "scope": "总 247.4B、激活 21.5B",
          "values": {
            "cache": 34.6,
            "ceval": 59.2
          },
          "evidence": [
            {
              "sourceId": "deepseek-v2",
              "page": 32,
              "locator": "附录 D 表 9"
            },
            {
              "sourceId": "deepseek-v2",
              "page": 31,
              "locator": "附录 D · 两档训练量与除注意力外的相同架构"
            }
          ]
        }
      ]
    },
    {
      "id": "appendix-deepseek-v3-insights-link-latency",
      "title": "64 字节消息跨叶交换机，多花多少时间？",
      "question": "同是高速互连，短消息最先遇到的是哪项开销？",
      "principle": "小消息无法摊薄发起、排队和跨交换机传输的固定时间。按相同消息尺寸逐项比较，才能看到链路拓扑的影响。",
      "reading": "比较同叶的两种协议，再切到跨叶。NVLink 为机内参考，跨叶在原表无对应项。",
      "caution": "CPU 端到端延迟包括软件路径，不是带宽测量，也不是训练每步实测。",
      "chapterIds": [
        "systems",
        "practice"
      ],
      "domains": [
        "systems"
      ],
      "kind": "controlled",
      "experiment": {
        "sourceId": "deepseek-v3-insights",
        "stage": "64B 通信微基准",
        "changed": "链路类型与同叶/跨叶路径。",
        "heldConstant": "相同 64 字节数据传输，原表以 CPU 端到端延迟计量。",
        "notControlled": "机内 NVLink 与跨节点拓扑不同，软件栈、并发度及负载分布未单独控制。"
      },
      "metrics": [
        {
          "id": "leaf",
          "label": "同叶 / 机内",
          "unit": "μs",
          "direction": "lower"
        },
        {
          "id": "cross",
          "label": "跨叶",
          "unit": "μs",
          "direction": "lower"
        }
      ],
      "rows": [
        {
          "id": "roce",
          "label": "RoCE",
          "organization": "deepseek",
          "scope": "两种路径均实测",
          "values": {
            "leaf": 3.6,
            "cross": 5.6
          },
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 11,
              "locator": "表 5 · 64B CPU side end-to-end latency"
            }
          ]
        },
        {
          "id": "ib",
          "label": "InfiniBand",
          "organization": "deepseek",
          "scope": "两种路径均实测",
          "values": {
            "leaf": 2.8,
            "cross": 3.7
          },
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 11,
              "locator": "表 5 · 64B CPU side end-to-end latency"
            }
          ]
        },
        {
          "id": "nvlink",
          "label": "NVLink",
          "organization": "deepseek",
          "scope": "机内参考，跨叶无对应项",
          "values": {
            "leaf": 3.33,
            "cross": null
          },
          "evidence": [
            {
              "sourceId": "deepseek-v3-insights",
              "page": 11,
              "locator": "表 5 · 64B CPU side end-to-end latency"
            }
          ]
        }
      ]
    }
  ],
  "lessonSections": {
    "objectives": [
      {
        "title": "训练时加一层，怎样判断它改进了什么？",
        "level": "engineering",
        "body": "辅助头只在训练中提供额外梯度，评估时移除它，可以把服务时的网络固定。比较仍要区分两件事：同样读了多少文本，以及为了学习这些文本付了多少计算。V3 小档的 Pile 每字节损失按表中精度持平，NaturalQuestions 略降，却能在其他任务获益。因此报告要列出明确任务与口径，并额外计时训练步，才有依据选择自己的训练目标。",
        "example": "教学算例：若两个代理模型都读完相同文档，辅助头使每步变慢，在固定天数的训练里，两组最终读到的文档数就可能不同。",
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "page": 26,
            "locator": "表 4 与 §4.5.1 · MTP"
          }
        ]
      }
    ],
    "systems": [
      {
        "title": "为什么把检查点存得更稀也可能耗尽显存？",
        "level": "engineering",
        "body": "一次反向需要知道中间状态。只保留块首输入，确实可以少存几个常驻快照，但重算该块时又要临时同时保有多个状态给反向使用。mHC 中这两项分别随块数与块长增长，因而块长存在折中。还要为每层的主函数输出留位置，把重算块限制在流水级内部，才能避免省下显存又引入跨级等待。",
        "example": "教学算例：在 12 层里把块长从 2 调到 4，块首快照由 6 份减到 3 份，单个活跃块却要容纳 4 层而非 2 层的临时状态。",
        "evidence": [
          {
            "sourceId": "deepseek-mhc",
            "page": 11,
            "locator": "表 3 与式 20 · mHC 重算块"
          }
        ]
      }
    ],
    "scaling": [
      {
        "title": "缓存和训练计算为何不能用同一个倍率？",
        "level": "engineering",
        "body": "缓存是在解码的下一个时刻还要读出的历史状态，每 token 存多少字节取决于投影设计、层数与位宽。预训练计算则要完成该长度下的前向、反向等算术工作。硬件论文把前者固定到 BF16，把后者固定到 4K 长度，给出不同模型的两张表。迁移时要保持各自的分母，另外记录有效吞吐，才能把纸面算术量和执行时间联系起来。",
        "example": "教学算例：若某表示的缓存减半，而其余算子完全相同，在带宽受限的解码阶段可能缩短等待。训练是否同步变快还取决于矩阵乘与通信占用了多少时间。",
        "evidence": [
          {
            "sourceId": "deepseek-v3-insights",
            "page": 4,
            "locator": "表 1–2 · 固定 BF16 / 固定 4K"
          }
        ]
      }
    ],
    "vision": [
      {
        "title": "为什么小模型的图像加载压力反而可能更大？",
        "level": "engineering",
        "body": "一张图可能对应很多磁盘字节，视觉编码后却只留下少数 token。如果跨上下文分片把同一张图反复读取，带宽会先被重复流量耗掉。V4.1 的分析先要求每张图只读一次并把读取均衡地分散，然后比较每 token 的读取时间和计算时间。小模型每 token 的计算时间短，原来可以被计算隐藏的加载就可能出现在关键路径上。",
        "example": "教学算例：把相同图文批喂给两种宽度的骨干，并逐步提高输入分辨率。记录每 token 原始字节、等待加载的时间和最慢 rank，检查是图像太大还是分片不均。",
        "evidence": [
          {
            "sourceId": "deepseek-v41",
            "page": 17,
            "locator": "§3.1.1 · Balanced image sharding"
          }
        ]
      }
    ],
    "evaluation": [
      {
        "title": "一根针找得到，为什么一份报告仍然概括不好？",
        "level": "engineering",
        "body": "把一个显眼的短语放到长输入中的某处，模型只要把相关块找回来便可能回答正确。摘要题要求识别分散在多段的要点并给它们分配合适权重，即使每次选出的块数相同，漏掉其中一段也会改变答案。NSA 的单针与 LongBench 分项把这两种需求分开：单针可在各测试位置检索，而摘要任务仍出现相对于全注意力的退化。",
        "example": "教学算例：用同一篇长文做两道题，一道问某段的唯一编号，另一道要求整合三节各自的例外。固定访问预算，记录三节的命中情况，再看答案。",
        "evidence": [
          {
            "sourceId": "deepseek-nsa",
            "page": 11,
            "locator": "表 2、图 5（页 12） · 多跳、摘要与单针"
          }
        ]
      }
    ]
  }
}
