import type { PaperKnowledge } from './types'

export const papers: PaperKnowledge[] = [
  {
    "sourceId": "deepseek-llm",
    "chapterIds": [
      "data",
      "scaling",
      "optimization"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "data",
      "optimization"
    ],
    "problem": "预算变化时如何复用已训练段并重估数据分配？",
    "mechanism": "多阶梯学习率配合小模型预算网格，而非只把大模型峰值学习率照搬。",
    "details": [
      {
        "topic": "可复用调度",
        "content": "预热 2000 步，处理 80% token 后降到峰值的 31.6%，90% 后降到 10%；1.6B/100B-token 对照显示最终性能与 cosine 接近。",
        "whyItMatters": "恒定前段使不同训练总量可以共享起点。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-llm",
            "locator": "§2.3 Hyper-Parameters；Fig.1（p.6）",
            "page": 5
          }
        ]
      },
      {
        "topic": "配比是质量的函数",
        "content": "数据清洗包含去重、过滤和 remixing；研究指出数据质量会改变最优参数量与数据量分配。",
        "whyItMatters": "旧语料上的规模拟合不能无条件迁移到新质量分布。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-llm",
            "locator": "§2.1 Data；§3（p.8）",
            "page": 4
          }
        ]
      },
      {
        "topic": "近优区域",
        "content": "小预算先网格搜索 batch 与学习率，把相对最佳误差不超过 0.25% 的设置视作近优，再拟合随计算预算变化的范围。",
        "whyItMatters": "选择稳健区间比追逐单个噪声最低点可复现。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-llm",
            "locator": "§3.1 Scaling Laws of Hyperparameters",
            "page": 9
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先保留可续训的平坦前段",
        "whenToUse": "总 token 预算可能追加时",
        "howToApply": "从同一前段检查点分叉不同衰减时刻，统一末段预算。",
        "howToCheck": "比较等 token 验证损失和末段曲线。",
        "limit": "阶梯位置来自该语料实验，需重新标定。",
        "evidence": [
          {
            "sourceId": "deepseek-llm",
            "locator": "§2.3 Hyper-Parameters；Fig.1（p.6）",
            "page": 5
          }
        ]
      },
      {
        "idea": "换数据质量后重拟合小预算曲线",
        "whenToUse": "清洗或混合策略大改时",
        "howToApply": "固定 tokenizer 与评估集，对新旧数据运行参数/数据量小网格。",
        "howToCheck": "检查最优参数分配是否随质量改变。",
        "limit": "不把该报告拟合指数当普适定律。",
        "evidence": [
          {
            "sourceId": "deepseek-llm",
            "locator": "§2.1 Data；§3（p.8）",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §2.3 Hyper-Parameters；Fig.1（p.6）",
      "PDF p.4 · §2.1 Data；§3（p.8）",
      "PDF p.9 · §3.1 Scaling Laws of Hyperparameters"
    ],
    "remainingQuestions": [
      "各数据域的清洗阈值和 remix 权重不能由公开总 token 数恢复。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-moe",
    "chapterIds": [
      "architecture",
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "systems"
    ],
    "problem": "怎样增加专家专门化而不增加每 token 的专家计算？",
    "mechanism": "将专家分细并隔离始终激活的共享专家。",
    "details": [
      {
        "topic": "等预算结构对照",
        "content": "把每个专家分为 m 个更小专家，同时激活数乘 m；总专家参数与激活计算保持不变。",
        "whyItMatters": "收益需和扩大专家容量的收益区分。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-moe",
            "locator": "§3.1 Fine-Grained Expert Segmentation",
            "page": 6
          }
        ]
      },
      {
        "topic": "共享与路由分工",
        "content": "共享专家始终激活以吸收公共知识，路由专家减少重复学习；图2在相同总/激活参数下比较两项改动。",
        "whyItMatters": "共享路径改变专家专门化条件。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-moe",
            "locator": "Fig.2；§3.2",
            "page": 5
          }
        ]
      },
      {
        "topic": "双层平衡",
        "content": "负载失衡既会造成专家训练不足，也会形成设备计算瓶颈；分别讨论专家级和设备级平衡。",
        "whyItMatters": "专家利用率均匀与设备完成时间均匀是两项约束。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-moe",
            "locator": "§3.3 Load Balance Consideration",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用等激活预算验证专家粒度",
        "whenToUse": "设计 MoE 替代 dense FFN 时",
        "howToApply": "保持总参数、激活 FFN 宽度、数据和步数一致，比较拆分与共享两个消融。",
        "howToCheck": "同时报验证损失、专家分配熵和路由开销。",
        "limit": "组合数量增加不等于可证明的语义专门化。",
        "evidence": [
          {
            "sourceId": "deepseek-moe",
            "locator": "§3.1 Fine-Grained Expert Segmentation",
            "page": 6
          }
        ]
      },
      {
        "idea": "分别监测专家与设备负载",
        "whenToUse": "专家跨 GPU 放置时",
        "howToApply": "按专家记录接收量，再按设备汇总计算与通信尾延迟。",
        "howToCheck": "检查不活跃专家数及最慢设备时间。",
        "limit": "设备平衡正则强度依赖拓扑和放置。",
        "evidence": [
          {
            "sourceId": "deepseek-moe",
            "locator": "§3.3 Load Balance Consideration",
            "page": 7
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.6 · §3.1 Fine-Grained Expert Segmentation",
      "PDF p.5 · Fig.2；§3.2",
      "PDF p.7 · §3.3 Load Balance Consideration"
    ],
    "remainingQuestions": [
      "公开实验不能证明所有规模下的最佳共享专家比例。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-v2",
    "chapterIds": [
      "architecture",
      "recipes",
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "context",
      "systems"
    ],
    "problem": "压缩 KV 后如何保留位置能力并限制专家通信？",
    "mechanism": "MLA 解耦位置分支，MoE 路由显式感知设备。",
    "details": [
      {
        "topic": "位置解耦",
        "content": "直接在压缩内容键上应用 RoPE 会阻碍上投影矩阵吸收到查询投影；独立 RoPE key/query 分支保留吸收路径。",
        "whyItMatters": "KV 压缩不仅是降维，还要让推理代数成立。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "§2.1.3 Decoupled Rotary Position Embedding",
            "page": 8
          }
        ]
      },
      {
        "topic": "通信双向约束",
        "content": "先按设备分数选择 M 个设备，再在其中挑专家；M≥3 的实验接近无限制路由。通信平衡损失还约束接收端。",
        "whyItMatters": "限制发送扇出不能自动保证接收均衡。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "§2.2.2 Device-Limited Routing；§2.2.3（p.11）",
            "page": 10
          }
        ]
      },
      {
        "topic": "训练与测试长度",
        "content": "长上下文扩展使用 YaRN，在 32K 长度继续训练并评估到 128K。",
        "whyItMatters": "支持长度与每步实际训练长度必须分别计费。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "§3.3 Long Context Extension",
            "page": 13
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "逐步验证 MLA 的等价实现",
        "whenToUse": "实现潜在 KV 缓存时",
        "howToApply": "对同一权重比较展开投影与吸收投影两条路径，并独立验证 RoPE 分支。",
        "howToCheck": "检查 logits 误差、缓存元素数和长位置误差。",
        "limit": "低精度下代数等价不保证数值完全一致。",
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "§2.1.3 Decoupled Rotary Position Embedding",
            "page": 8
          }
        ]
      },
      {
        "idea": "同时限制扇出和接收拥塞",
        "whenToUse": "跨节点专家通信占比高时",
        "howToApply": "扫描设备数上限并画出设备接收量与能力曲线。",
        "howToCheck": "对比不限设备路由的损失和 all-to-all 尾延迟。",
        "limit": "M≥3 是报告结果，不是所有拓扑的默认值。",
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "§2.2.2 Device-Limited Routing；§2.2.3（p.11）",
            "page": 10
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.8 · §2.1.3 Decoupled Rotary Position Embedding",
      "PDF p.10 · §2.2.2 Device-Limited Routing；§2.2.3（p.11）",
      "PDF p.13 · §3.3 Long Context Extension"
    ],
    "remainingQuestions": [
      "32K 扩展训练不表示 128K 全长训练；具体迁移仍需长文档分布。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-v3",
    "chapterIds": [
      "architecture",
      "optimization",
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "precision",
      "systems"
    ],
    "problem": "如何把路由平衡、预测信号和 FP8 误差分别控制？",
    "mechanism": "分离专家选择与门权重，混合精度保留敏感操作。",
    "details": [
      {
        "topic": "偏置只管选择",
        "content": "专家偏置加到 affinity 后选 Top-K，但门权重仍来自原始 affinity；偏置按负载过重/过轻调整，另保留小的序列级平衡损失。",
        "whyItMatters": "无辅助损失策略并不表示彻底没有任何平衡损失。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "§2.1.2 Auxiliary-Loss-Free Load Balancing",
            "page": 9
          }
        ]
      },
      {
        "topic": "多步预测链",
        "content": "每个 MTP 深度把前一深度表示与后续 token 嵌入融合，使用共享 embedding/output head，保留因果预测链。",
        "whyItMatters": "训练中的额外监督与推理时投机解码是两个使用方式。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "§2.2 Multi-Token Prediction",
            "page": 11
          }
        ]
      },
      {
        "topic": "混合精度边界",
        "content": "FP8 用于大部分 GEMM；embedding、输出头、MoE gate、归一化和注意力等敏感部分保留高精度；细粒度量化与提高累加精度共同控制误差。",
        "whyItMatters": "不能把 FP8 训练理解为整个计算图和优化器状态全是 FP8。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "§3.3 FP8 Training（pp.15–18）",
            "page": 15
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "拆开路由选择和输出缩放的消融",
        "whenToUse": "迁移无损失平衡路由时",
        "howToApply": "记录有偏选择与无偏门权重；单独扫描序列平衡系数。",
        "howToCheck": "检查设备尾负载、专家活跃率及主验证损失。",
        "limit": "偏置更新速度与批次统计有关。",
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "§2.1.2 Auxiliary-Loss-Free Load Balancing",
            "page": 9
          }
        ]
      },
      {
        "idea": "用算子白名单迁移 FP8",
        "whenToUse": "从 BF16 训练迁移低精度时",
        "howToApply": "先仅替换大矩阵乘，保留敏感算子，再做逐算子和累加精度消融。",
        "howToCheck": "同初始化比较损失偏差与异常值率。",
        "limit": "不能由吞吐收益推断整图 FP8 可行。",
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "§3.3 FP8 Training（pp.15–18）",
            "page": 15
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.9 · §2.1.2 Auxiliary-Loss-Free Load Balancing",
      "PDF p.11 · §2.2 Multi-Token Prediction",
      "PDF p.15 · §3.3 FP8 Training（pp.15–18）"
    ],
    "remainingQuestions": [
      "冻结报告描述历史训练；后续开源内核版本不等于当时生产栈。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-v4",
    "chapterIds": [
      "architecture",
      "recipes",
      "optimization"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "context",
      "precision"
    ],
    "problem": "百万上下文下怎样同时压缩存储与注意力访问？",
    "mechanism": "混合 CSA/HCA 并把残差与优化器改动纳入联合配方。",
    "details": [
      {
        "topic": "两种压缩职责",
        "content": "CSA 对序列 KV 压缩后再作稀疏选择；HCA 更激进地压缩 KV 并对压缩条目保留全局注意力。",
        "whyItMatters": "压缩率与选择机制是独立设计轴。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v4",
            "locator": "§1 Introduction；§2.2",
            "page": 4
          }
        ]
      },
      {
        "topic": "输入端 hash 路由",
        "content": "初始若干层用基于输入 token ID 的预定义 hash 路由 MoE，替代此前的 dense FFN 起始层。",
        "whyItMatters": "早期路由不都由上下文表示学习得到。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v4",
            "locator": "§2 Architecture",
            "page": 7
          }
        ]
      },
      {
        "topic": "残差受约束",
        "content": "mHC 残差映射约束为非负、行列和均为1的双随机矩阵；门控因子采用小值初始化。",
        "whyItMatters": "扩大残差流宽度需要控制层间信号增益。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v4",
            "locator": "§2.1 Manifold-Constrained Hyper-Connections",
            "page": 8
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "分开评测压缩遗漏与选择遗漏",
        "whenToUse": "改造长上下文注意力时",
        "howToApply": "用相同缓存预算分别扫描压缩率与 Top-K，保留滑窗分支。",
        "howToCheck": "比较检索、跨段推理和每 token 缓存字节数。",
        "limit": "百万上下文吞吐随硬件和精度口径变化。",
        "evidence": [
          {
            "sourceId": "deepseek-v4",
            "locator": "§1 Introduction；§2.2",
            "page": 4
          }
        ]
      },
      {
        "idea": "监测残差映射约束而非只盯 loss",
        "whenToUse": "加入宽残差流时",
        "howToApply": "记录行列和误差、跨层增益与门控初始化。",
        "howToCheck": "对比无约束 HC 的梯度范数与异常步。",
        "limit": "mHC 效果不能脱离其融合内核成本解释。",
        "evidence": [
          {
            "sourceId": "deepseek-v4",
            "locator": "§2.1 Manifold-Constrained Hyper-Connections",
            "page": 8
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §1 Introduction；§2.2",
      "PDF p.7 · §2 Architecture",
      "PDF p.8 · §2.1 Manifold-Constrained Hyper-Connections"
    ],
    "remainingQuestions": [
      "尚不能从总预算独立分解 CSA、HCA、Muon 与数据变化的贡献。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-v41",
    "chapterIds": [
      "architecture",
      "recipes",
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "context",
      "systems"
    ],
    "problem": "怎样进一步压缩全局 KV 并减少反复预填充？",
    "mechanism": "因果 encoder-decoder、跨层 KV 共享与分层稀疏索引联合设计。",
    "details": [
      {
        "topic": "预填充短路",
        "content": "20 层因果 encoder 与20层 decoder；全局 KV 从 encoder 输出构造，使多数 prompt token 跳过完整 decoder，但局部滑窗仍保留逐层计算。",
        "whyItMatters": "预填充减算力不等于所有层都无需局部状态。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v41",
            "locator": "§2.1 Causal Encoder-Decoder；§2.1.1（p.9）",
            "page": 8
          }
        ]
      },
      {
        "topic": "全局状态复用",
        "content": "CSA2 跨层共享 global KV 并复用稀疏选择，减少缓存与重复索引。",
        "whyItMatters": "减少缓存和减少索引计算可通过不同复用层级实现。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v41",
            "locator": "§2 Architecture；§2.2",
            "page": 8
          }
        ]
      },
      {
        "topic": "候选集有训练约束",
        "content": "较早 indexer 建大候选池，后续 indexer 只在该池搜索；该限制在后训练和推理中相同，候选池大小与最终 Top-K 不同。",
        "whyItMatters": "推理时临时删候选会引入训练/服务搜索域偏差。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v41",
            "locator": "§2.3 Hierarchical Sparse Indexer",
            "page": 12
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "分别测 prefill 和 decode 的状态账本",
        "whenToUse": "部署 encoder-decoder 压缩模型时",
        "howToApply": "逐层登记 global KV、indexer K、SWA KV 和重建工作。",
        "howToCheck": "比较未缓存长 prompt 的时间和持续生成缓存曲线。",
        "limit": "不能只用 global KV 压缩率代表总服务显存。",
        "evidence": [
          {
            "sourceId": "deepseek-v41",
            "locator": "§2.1 Causal Encoder-Decoder；§2.1.1（p.9）",
            "page": 8
          }
        ]
      },
      {
        "idea": "候选裁剪必须纳入优化过程",
        "whenToUse": "设计分层检索注意力时",
        "howToApply": "在同一候选域下训练后层索引器，扫描候选池与最终 Top-K。",
        "howToCheck": "检查关键证据召回率及多跳任务回归。",
        "limit": "候选池遗漏会限制所有后续层。",
        "evidence": [
          {
            "sourceId": "deepseek-v41",
            "locator": "§2.3 Hierarchical Sparse Indexer",
            "page": 12
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.8 · §2.1 Causal Encoder-Decoder；§2.1.1（p.9）",
      "PDF p.8 · §2 Architecture；§2.2",
      "PDF p.12 · §2.3 Hierarchical Sparse Indexer"
    ],
    "remainingQuestions": [
      "本轮仅核对架构与索引范围，未复核所有 RL 和评测附录。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-nsa",
    "chapterIds": [
      "architecture",
      "recipes",
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "context",
      "systems"
    ],
    "problem": "可训练稀疏注意力怎样兼顾可学习选择与连续内存访问？",
    "mechanism": "压缩、块选择、滑窗三分支由输入门控融合。",
    "details": [
      {
        "topic": "三分支门控",
        "content": "compression、selection、window 各自产生注意力结果，以 MLP+sigmoid 从输入计算分支门。",
        "whyItMatters": "局部模式与全局检索不必争用一套选择策略。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-nsa",
            "locator": "§3.2 Overall Architecture",
            "page": 6
          }
        ]
      },
      {
        "topic": "选择重用压缩分数",
        "content": "用压缩分支已有注意力分数推导块重要性，选择连续的 token 块而不是零散逐 token gather。",
        "whyItMatters": "选择器开销与内存连续性会抵消理论稀疏收益。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-nsa",
            "locator": "§3.3.2 Token Selection",
            "page": 7
          }
        ]
      },
      {
        "topic": "显式配置与长度阶段",
        "content": "压缩块32/stride16，选择块64共16块（含首块及2局部块），滑窗512；先270B token的8K预训练，再32K继续训练/SFT。",
        "whyItMatters": "64K 检索评测不等于64K初始预训练。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-nsa",
            "locator": "§4.1 Experimental Setup",
            "page": 10
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用块布局验证稀疏收益",
        "whenToUse": "稀疏 kernel 延迟不降时",
        "howToApply": "固定有效读取 token 数，比较连续块和逐 token 读取。",
        "howToCheck": "报告选择器加主注意力总耗时及有效带宽。",
        "limit": "不能用被省略的注意力 FLOPs 代替端到端加速。",
        "evidence": [
          {
            "sourceId": "deepseek-nsa",
            "locator": "§3.3.2 Token Selection",
            "page": 7
          }
        ]
      },
      {
        "idea": "让局部与全局分工可观测",
        "whenToUse": "局部上下文压制长程学习时",
        "howToApply": "保留滑窗并分别消融压缩、选择路径。",
        "howToCheck": "检查长程证据召回与门控分布。",
        "limit": "三分支配置需按数据与硬件调优。",
        "evidence": [
          {
            "sourceId": "deepseek-nsa",
            "locator": "§3.2 Overall Architecture",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.6 · §3.2 Overall Architecture",
      "PDF p.7 · §3.3.2 Token Selection",
      "PDF p.10 · §4.1 Experimental Setup"
    ],
    "remainingQuestions": [
      "未覆盖全部 kernel 微架构和所有长上下文任务。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-v32",
    "chapterIds": [
      "architecture",
      "recipes",
      "evaluation"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "context",
      "evaluation"
    ],
    "problem": "把已有 MLA 模型变稀疏后，怎样验证没有把后训练变化混进归因？",
    "mechanism": "lightning indexer 挑 KV，配套训练与相同后训练对照。",
    "details": [
      {
        "topic": "轻量索引与主注意力",
        "content": "indexer 按 query 与先前 token 计算分数，再选择 Top-K KV 给 MLA；主注意力变为 O(Lk)，indexer 本身仍是低成本 O(L²)。",
        "whyItMatters": "不能把整个系统复杂度直接写成完全线性。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v32",
            "locator": "§2.1 DeepSeek Sparse Attention；§2.3（p.5）",
            "page": 3
          }
        ]
      },
      {
        "topic": "相同后训练对照",
        "content": "V3.1-Terminus 与 V3.2-Exp 用相同后训练策略，通过 ChatbotArena 间接比较基础模型的人类偏好表现。",
        "whyItMatters": "对齐后训练有助于隔离底座改动。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v32",
            "locator": "§2.2 Evaluation of DSA",
            "page": 5
          }
        ]
      },
      {
        "topic": "策略分布修正",
        "content": "RL 部分针对由旧策略采样的响应，用重要性采样比修正 K3 KL 估计。",
        "whyItMatters": "稀疏结构与强化学习估计器属于不同实验因素。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v32",
            "locator": "§3.1 Unbiased KL Estimate",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "预算包含索引器本身",
        "whenToUse": "替换长上下文注意力时",
        "howToApply": "对相同长度测 indexer、Top-K、主注意力的分项与总延迟。",
        "howToCheck": "检查随长度增长的索引耗时占比。",
        "limit": "主 attention O(Lk) 不证明整体 O(Lk)。",
        "evidence": [
          {
            "sourceId": "deepseek-v32",
            "locator": "§2.1 DeepSeek Sparse Attention；§2.3（p.5）",
            "page": 3
          }
        ]
      },
      {
        "idea": "底座改动统一后训练和提示协议",
        "whenToUse": "比较稀疏化能力损失时",
        "howToApply": "固定 SFT/RL 数据、预算和采样设置后比较底座。",
        "howToCheck": "同时看 base loss 与相同 posttrain 后的任务分。",
        "limit": "Arena 间接指标仍受采样人群影响。",
        "evidence": [
          {
            "sourceId": "deepseek-v32",
            "locator": "§2.2 Evaluation of DSA",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.3 · §2.1 DeepSeek Sparse Attention；§2.3（p.5）",
      "PDF p.5 · §2.2 Evaluation of DSA",
      "PDF p.7 · §3.1 Unbiased KL Estimate"
    ],
    "remainingQuestions": [
      "RL 计算不计入预训练 token；未审查全部环境合成附录。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-mhc",
    "chapterIds": [
      "architecture",
      "optimization",
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "stability",
      "systems"
    ],
    "problem": "扩大残差流后如何避免信号增益失控和内存访问膨胀？",
    "mechanism": "把残差映射投影到双随机矩阵并融合计算。",
    "details": [
      {
        "topic": "约束的对象",
        "content": "mHC 约束跨流残差映射为非负且行列和为1的双随机矩阵，保留流间混合。",
        "whyItMatters": "既保留混合能力又控制残差路径传播。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-mhc",
            "locator": "§4.1 Manifold Constraint",
            "page": 8
          }
        ]
      },
      {
        "topic": "近似投影算法",
        "content": "先指数变为正矩阵，再用 Sinkhorn-Knopp 交替归一化行和列；pre 用 sigmoid，post 用2倍 sigmoid。",
        "whyItMatters": "不同映射不共享相同数值范围约束。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-mhc",
            "locator": "§4.2 Parameterization；Eq.8",
            "page": 9
          }
        ]
      },
      {
        "topic": "系统共设计",
        "content": "融合映射的 bias、线性投影与 RMSNorm；Sinkhorn 迭代单 kernel，反向片上重算中间量。",
        "whyItMatters": "低参数开销不代表低 HBM 访问开销。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-mhc",
            "locator": "§4.3 Infrastructure Optimization",
            "page": 10
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "对映射约束加数值监控",
        "whenToUse": "实现多残差流时",
        "howToApply": "记录非负性、行列和残差、跨深度梯度增益。",
        "howToCheck": "比较相同训练预算下 HC 与 mHC 异常步。",
        "limit": "有限迭代只近似满足约束。",
        "evidence": [
          {
            "sourceId": "deepseek-mhc",
            "locator": "§4.2 Parameterization；Eq.8",
            "page": 9
          }
        ]
      },
      {
        "idea": "把残差扩展的读写算进成本",
        "whenToUse": "增加残差流宽度时",
        "howToApply": "对比 unfused 与 fused 映射，分开记录前向与反向重算。",
        "howToCheck": "检查 HBM 流量、峰值显存和 step time。",
        "limit": "参数量很小不能推导系统开销可忽略。",
        "evidence": [
          {
            "sourceId": "deepseek-mhc",
            "locator": "§4.3 Infrastructure Optimization",
            "page": 10
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.8 · §4.1 Manifold Constraint",
      "PDF p.9 · §4.2 Parameterization；Eq.8",
      "PDF p.10 · §4.3 Infrastructure Optimization"
    ],
    "remainingQuestions": [
      "本轮未逐项复核所有规模外推和内核代码。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-engram",
    "chapterIds": [
      "architecture",
      "scaling",
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "data",
      "systems"
    ],
    "problem": "如何把静态局部知识从条件计算中分离并检验真实互补性？",
    "mechanism": "规范化 N-gram hash 查表，按上下文门控融合。",
    "details": [
      {
        "topic": "查表前规范化",
        "content": "tokenizer compression 合并语义等价 token 表面形式；多 hash head 缓解 N-gram 哈希冲突。",
        "whyItMatters": "字面 tokenizer ID 的差异不应耗尽记忆槽。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-engram",
            "locator": "§2.2 Retrieval via Scalable Lookup",
            "page": 4
          }
        ]
      },
      {
        "topic": "稀疏预算不是全给记忆",
        "content": "固定稀疏预算，MoE 与记忆分配的验证损失呈 U 形；约75%–80%分给 MoE 的区域较优。",
        "whyItMatters": "容量扩展需与计算专家保持互补。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-engram",
            "locator": "§3.1 Sparsity Allocation",
            "page": 8
          }
        ]
      },
      {
        "topic": "长上下文控制起点",
        "content": "选 Engram 的46K步 checkpoint 与 MoE的50K步达到相同预训练损失，再用相同长上下文扩展协议比较。",
        "whyItMatters": "相同训练步数会混入底座初始质量差异。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-engram",
            "locator": "§4.3 Long-Context Extension；Iso-Loss Setting",
            "page": 12
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "新模块既做等 FLOPs 也做等起始 loss 对照",
        "whenToUse": "比较后续上下文适应时",
        "howToApply": "分别选择等计算与等验证损失检查点，固定扩展数据和步数。",
        "howToCheck": "检查两种控制下长程检索与困惑度是否仍改善。",
        "limit": "匹配单一 loss 仍不能匹配所有能力。",
        "evidence": [
          {
            "sourceId": "deepseek-engram",
            "locator": "§4.3 Long-Context Extension；Iso-Loss Setting",
            "page": 12
          }
        ]
      },
      {
        "idea": "扫描记忆与专家容量分配",
        "whenToUse": "加查表记忆替代部分 MoE 时",
        "howToApply": "固定激活计算和总稀疏参数，扫分配比例并记录 hash 碰撞。",
        "howToCheck": "验证 U 形是否在新数据和部署吞吐上存在。",
        "limit": "原比例不保证适用于其他 tokenizer 或硬件。",
        "evidence": [
          {
            "sourceId": "deepseek-engram",
            "locator": "§3.1 Sparsity Allocation",
            "page": 8
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §2.2 Retrieval via Scalable Lookup",
      "PDF p.8 · §3.1 Sparsity Allocation",
      "PDF p.12 · §4.3 Long-Context Extension；Iso-Loss Setting"
    ],
    "remainingQuestions": [
      "内存卸载位置同时受早层建模收益与预取延迟约束，不能只按显存决定。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-v3-insights",
    "chapterIds": [
      "systems",
      "architecture",
      "optimization"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "systems",
      "precision",
      "evaluation"
    ],
    "problem": "模型结构如何反向约束网络、量化和硬件设计？",
    "mechanism": "用具体通信与小规模消融解释算法/硬件瓶颈。",
    "details": [
      {
        "topic": "量化先做分尺度控制",
        "content": "FP8 在16B与230B DeepSeek-V2上做细粒度消融，再少量大规模调参并集成到完整训练。",
        "whyItMatters": "工程加速需先确认质量偏差的尺度依赖。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v3-insights",
            "locator": "§3.1 Numerical Precision",
            "page": 6
          }
        ]
      },
      {
        "topic": "通信编码不是免费压缩",
        "content": "LogFMT 与 FP8 同位宽但精度更高，仍需转回 BF16/FP8；log/exp带宽和寄存器压力会抵消收益。",
        "whyItMatters": "传输节省必须减去编解码开销。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v3-insights",
            "locator": "§3.2.1 Limitations",
            "page": 7
          }
        ]
      },
      {
        "topic": "网络平面约束",
        "content": "MPFT 每节点8 GPU/NIC对分属网络平面，另设400Gbps存储网；当前跨平面需节点内转发，增加推理延迟。",
        "whyItMatters": "训练与服务对同一拓扑可能有不同偏好。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-v3-insights",
            "locator": "§5.1 Multi-Plane Fat-Tree；§5.1.2（p.10）",
            "page": 9
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按小/中规模逐级引入低精度",
        "whenToUse": "质量风险和完整训练成本都高时",
        "howToApply": "先独立测试量化与路由，再集成短大规模试跑。",
        "howToCheck": "检查尺度扩大后误差是否放大。",
        "limit": "该路线不免除最终完整训练验证。",
        "evidence": [
          {
            "sourceId": "deepseek-v3-insights",
            "locator": "§3.1 Numerical Precision",
            "page": 6
          }
        ]
      },
      {
        "idea": "压缩通信核算编解码",
        "whenToUse": "考虑自定义网络格式时",
        "howToApply": "测编码、传输、解码、寄存器溢出的完整路径。",
        "howToCheck": "对比总延迟和有效 payload 带宽。",
        "limit": "更低理论字节数不保证更快。",
        "evidence": [
          {
            "sourceId": "deepseek-v3-insights",
            "locator": "§3.2.1 Limitations",
            "page": 7
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.6 · §3.1 Numerical Precision",
      "PDF p.7 · §3.2.1 Limitations",
      "PDF p.9 · §5.1 Multi-Plane Fat-Tree；§5.1.2（p.10）"
    ],
    "remainingQuestions": [
      "硬件建议与已实施生产配置分开；不把推理通信计算当预训练成本。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "qwen1",
    "chapterIds": [
      "data",
      "architecture",
      "evaluation"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "data",
      "architecture",
      "evaluation"
    ],
    "problem": "如何把公开文本转成可控的多语预训练输入？",
    "mechanism": "多级去重过滤与显式污染审计，架构保留少数特定 bias。",
    "details": [
      {
        "topic": "去重分层",
        "content": "归一化后 exact-match 去重，再用 MinHash/LSH 模糊去重；质量过滤结合规则与多个模型打分。",
        "whyItMatters": "相似文章与重复格式不能只靠 URL 排除。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen1",
            "locator": "§2.1 Data",
            "page": 5
          }
        ]
      },
      {
        "topic": "污染审计有边界",
        "content": "移除与评测集有13-gram重叠的样本，但明确不可能对所有下游任务重复过滤。",
        "whyItMatters": "报告分数需要保留审计覆盖列表。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen1",
            "locator": "§2.1 Data；Decontamination",
            "page": 6
          }
        ]
      },
      {
        "topic": "bias 的例外",
        "content": "大多数层去掉 bias，但 attention QKV 保留 bias，理由是改善长度外推。",
        "whyItMatters": "不能从“无 bias”简写重建完整网络。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen1",
            "locator": "§2.3 Model",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把去重和质量过滤分开验收",
        "whenToUse": "新建网页预训练流水线时",
        "howToApply": "独立记录 exact/fuzzy 去重与规则/模型过滤各自丢弃率。",
        "howToCheck": "人工抽查边界案例与保留域分布。",
        "limit": "模型过滤会继承评分器偏见。",
        "evidence": [
          {
            "sourceId": "qwen1",
            "locator": "§2.1 Data",
            "page": 5
          }
        ]
      },
      {
        "idea": "污染结论附任务覆盖清单",
        "whenToUse": "发布预训练评测时",
        "howToApply": "对每个 benchmark 固化版本、n-gram规则和过滤发生阶段。",
        "howToCheck": "区分已审计、未审计和新发布任务。",
        "limit": "13-gram未命中不证明完全无污染。",
        "evidence": [
          {
            "sourceId": "qwen1",
            "locator": "§2.1 Data；Decontamination",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §2.1 Data",
      "PDF p.6 · §2.1 Data；Decontamination",
      "PDF p.7 · §2.3 Model"
    ],
    "remainingQuestions": [
      "未把后训练超参数当作预训练配置。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "qwen2",
    "chapterIds": [
      "architecture",
      "data",
      "recipes"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "architecture",
      "data",
      "context"
    ],
    "problem": "怎样在继承配方时显式记录数据和结构变化？",
    "mechanism": "统一 GQA 配合更丰富质量与合成数据，再单列长上下文阶段。",
    "details": [
      {
        "topic": "架构继承项",
        "content": "保留 SwiGLU、RoPE、QKV bias、RMSNorm和pre-norm，系列使用GQA。",
        "whyItMatters": "版本间架构差异需要逐项比较而非按名称推断。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen2",
            "locator": "§2 Architecture",
            "page": 4
          }
        ]
      },
      {
        "topic": "自举清洗与合成",
        "content": "Qwen 模型既用于过滤低质量数据，也用于合成高质量预训练数据。",
        "whyItMatters": "筛选器和生成器共享来源可能带来相关偏差。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen2",
            "locator": "§3 Pre-training；Quality Enhancement",
            "page": 5
          }
        ]
      },
      {
        "topic": "长期程适配",
        "content": "长上下文预训练使用更长序列，并结合 YaRN、Dual Chunk Attention 支持更长上下文。",
        "whyItMatters": "服务支持范围不能简单等同初始训练序列长度。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen2",
            "locator": "§3.2 Long Context Training",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "模型清洗保留独立抽检",
        "whenToUse": "使用同家族模型打分和生成语料时",
        "howToApply": "保存真实/合成来源标记，对低频域独立人工抽样。",
        "howToCheck": "检查合成占比增加时事实性和多样性回归。",
        "limit": "高评分不等于事实已验证。",
        "evidence": [
          {
            "sourceId": "qwen2",
            "locator": "§3 Pre-training；Quality Enhancement",
            "page": 5
          }
        ]
      },
      {
        "idea": "版本迁移逐项锁定架构",
        "whenToUse": "从Qwen1切到Qwen2配方时",
        "howToApply": "核对GQA、bias、词表和长程策略后再比较数据。",
        "howToCheck": "用同参数量短训剥离架构与数据增益。",
        "limit": "整代报告的总增益不是单项因果效果。",
        "evidence": [
          {
            "sourceId": "qwen2",
            "locator": "§2 Architecture",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §2 Architecture",
      "PDF p.5 · §3 Pre-training；Quality Enhancement",
      "PDF p.6 · §3.2 Long Context Training"
    ],
    "remainingQuestions": [
      "长上下文细节仅覆盖正文披露，不补写未公开数据配比。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "qwen25",
    "chapterIds": [
      "data",
      "scaling",
      "optimization"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "data",
      "optimization",
      "evaluation"
    ],
    "problem": "超参数与数据扩展如何避免用固定经验值硬推？",
    "mechanism": "跨 dense/MoE 小模型拟合规模规律并分阶段换混合。",
    "details": [
      {
        "topic": "规模拟合范围",
        "content": "用44M至14B dense和多种MoE架构研究最优学习率与batch对参数量和数据量的关系。",
        "whyItMatters": "拟合适用域应明确包含哪些稀疏结构。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25",
            "locator": "§3.2 Scaling Laws",
            "page": 4
          }
        ]
      },
      {
        "topic": "分阶段数据",
        "content": "预训练从7T扩至18T token，强调知识、代码、数学，并分阶段过渡不同混合。",
        "whyItMatters": "同样总量下不同阶段顺序仍可能改变结果。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25",
            "locator": "§1 Introduction；§3",
            "page": 2
          }
        ]
      },
      {
        "topic": "后训练过滤门槛",
        "content": "SFT候选响应经critic和多agent评分，要求多个评估均认为无缺陷才保留；SFT独立于18T预训练预算。",
        "whyItMatters": "高质量示范与预训练文档不能使用同一个预算口径。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25",
            "locator": "§4.1 Supervised Fine-tuning；Response Filtering",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按模型族重估学习率和batch",
        "whenToUse": "dense与MoE共用训练平台时",
        "howToApply": "在同语料预算上各做小模型网格，再拟合近优区域。",
        "howToCheck": "检查大模型短跑是否落入预测损失区间。",
        "limit": "44M–14B范围之外仍属外推。",
        "evidence": [
          {
            "sourceId": "qwen25",
            "locator": "§3.2 Scaling Laws",
            "page": 4
          }
        ]
      },
      {
        "idea": "让阶段混合可回放",
        "whenToUse": "更新知识/代码/数学占比时",
        "howToApply": "保存阶段边界、采样权重和父检查点。",
        "howToCheck": "对照固定混合与阶段混合的同预算结果。",
        "limit": "报告未公开完整逐域权重，不能宣称精确复现。",
        "evidence": [
          {
            "sourceId": "qwen25",
            "locator": "§1 Introduction；§3",
            "page": 2
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §3.2 Scaling Laws",
      "PDF p.2 · §1 Introduction；§3",
      "PDF p.6 · §4.1 Supervised Fine-tuning；Response Filtering"
    ],
    "remainingQuestions": [
      "不由总token扩展归因于某单个数据域。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "qwen3",
    "chapterIds": [
      "data",
      "architecture",
      "recipes"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "data",
      "architecture",
      "optimization"
    ],
    "problem": "更大语料与新架构怎样形成可审计阶段？",
    "mechanism": "实例级混合注释、分阶段预训练与注意力数值调整。",
    "details": [
      {
        "topic": "架构数值变动",
        "content": "移除Qwen2的QKV bias，加入QK-Norm以保证训练稳定，保留GQA/SwiGLU/RoPE/RMSNorm。",
        "whyItMatters": "代际迁移不能默认继承所有数值部件。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3",
            "locator": "§2 Architecture",
            "page": 3
          }
        ]
      },
      {
        "topic": "实例级配方",
        "content": "对超过30T token按教育价值、领域和安全等维度注释，通过消融优化实例级混合而非仅来源权重。",
        "whyItMatters": "来源名称相同不代表样本价值相同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3",
            "locator": "§3.1 Pre-training Data",
            "page": 4
          }
        ]
      },
      {
        "topic": "合成与抽取分工",
        "content": "Qwen2.5-VL抽取PDF文本，Math/Coder专家分别生成数学和代码；预训练分通用、推理强化（仍为预训练）、长上下文三阶段。",
        "whyItMatters": "OCR抽取与生成合成数据应分开标记。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3",
            "locator": "§3.1 Pre-training Data；§3.2 Pre-training Stages",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把过滤单位细化到实例",
        "whenToUse": "同源语料质量差异大时",
        "howToApply": "保存多维标签，用小预算消融选择实例采样权重。",
        "howToCheck": "检查高分子集的领域覆盖与独立验证收益。",
        "limit": "自动标签仍有模型偏差。",
        "evidence": [
          {
            "sourceId": "qwen3",
            "locator": "§3.1 Pre-training Data",
            "page": 4
          }
        ]
      },
      {
        "idea": "QK-Norm迁移做单因素验证",
        "whenToUse": "注意力logit范围增长时",
        "howToApply": "固定数据和调度，单独比较bias移除与QK归一化。",
        "howToCheck": "监控logit极值、梯度与验证损失。",
        "limit": "报告整代结果不能证明单项增益。",
        "evidence": [
          {
            "sourceId": "qwen3",
            "locator": "§2 Architecture",
            "page": 3
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.3 · §2 Architecture",
      "PDF p.4 · §3.1 Pre-training Data",
      "PDF p.4 · §3.1 Pre-training Data；§3.2 Pre-training Stages"
    ],
    "remainingQuestions": [
      "思考模式RL/SFT预算与预训练三阶段分别登记。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "qwen35-omni",
    "chapterIds": [
      "omni",
      "audio",
      "multimodal-recipes"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "architecture",
      "context",
      "data"
    ],
    "problem": "长音视频怎样在共享主干中保持时间对齐？",
    "mechanism": "显式时间戳和分阶段解冻建立跨模态共享表示。",
    "details": [
      {
        "topic": "音频时间分辨率",
        "content": "音频filter-bank经4个Conv2D块下采样16倍，形成6.25Hz token；encoder用40M小时由Qwen3-ASR生成的音文对训练。",
        "whyItMatters": "token速率决定时长与上下文预算映射。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen35-omni",
            "locator": "§2.2 Audio Encoder",
            "page": 4
          }
        ]
      },
      {
        "topic": "时间戳对齐",
        "content": "音频每160ms有时间ID，视频按实际时间戳赋单调ID；音频另随机插入时间戳强化对齐。",
        "whyItMatters": "不能用视频帧编号替代真实秒数。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen35-omni",
            "locator": "§2.3 Temporal Alignment",
            "page": 5
          }
        ]
      },
      {
        "topic": "训练分三段",
        "content": "先锁LLM训练视觉/音频编码器，再全参数32,768长度多模态训练，最终长上下文阶段。",
        "whyItMatters": "阶段应登记可训练模块而不只登记token量。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen35-omni",
            "locator": "§3.1 Pre-training",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按真实时间审计音视频样本",
        "whenToUse": "帧率或音频时长变化时",
        "howToApply": "同时记录采样时间、160ms音频ID和视频时间ID。",
        "howToCheck": "用跨模态事件定位测试时间漂移。",
        "limit": "时间戳增加额外上下文开销。",
        "evidence": [
          {
            "sourceId": "qwen35-omni",
            "locator": "§2.3 Temporal Alignment",
            "page": 5
          }
        ]
      },
      {
        "idea": "分阶段解冻独立验收",
        "whenToUse": "把新音频encoder接入主干时",
        "howToApply": "先验收锁LLM阶段，再全参数训练并保留文本回归。",
        "howToCheck": "检查encoder语义对齐、文本能力与长音频理解。",
        "limit": "本轮未核对所有Talker后训练细节。",
        "evidence": [
          {
            "sourceId": "qwen35-omni",
            "locator": "§3.1 Pre-training",
            "page": 7
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §2.2 Audio Encoder",
      "PDF p.5 · §2.3 Temporal Alignment",
      "PDF p.7 · §3.1 Pre-training"
    ],
    "remainingQuestions": [
      "编码器音频小时数不直接换算为主干预训练token。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "moonlight-muon",
    "chapterIds": [
      "optimization",
      "systems",
      "scaling"
    ],
    "organizations": [
      "kimi"
    ],
    "domains": [
      "optimization",
      "systems",
      "stability"
    ],
    "problem": "Muon 小模型收益为何到长训、大矩阵时可能减弱？",
    "mechanism": "权重衰减和按矩阵形状校准更新，再按完整矩阵进行分布式正交化。",
    "details": [
      {
        "topic": "长训权重漂移",
        "content": "800M/100B token 对照中，无衰减Muon早期快但权重和输出RMS持续增大；加入AdamW式衰减改善后期验证损失。",
        "whyItMatters": "优化器只看早期下降速度可能选错。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "moonlight-muon",
            "locator": "§2.2 Weight Decay",
            "page": 3
          }
        ]
      },
      {
        "topic": "形状校准",
        "content": "Muon理论更新RMS为1/√max(A,B)；按0.2√max(A,B)缩放学习率，相比只按hidden size缩放更适合非方矩阵。",
        "whyItMatters": "MLP矩阵与attention矩阵不能用同一隐式更新幅度。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "moonlight-muon",
            "locator": "§3.1 Consistent Update RMS；Table1",
            "page": 6
          }
        ]
      },
      {
        "topic": "分布式完整矩阵",
        "content": "ZeRO-1分片动量，先reduce-scatter梯度，gather动量更新成完整矩阵做Newton-Schulz，再仅取本地更新分片。",
        "whyItMatters": "对各分片独立正交化会改变优化器。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "moonlight-muon",
            "locator": "Algorithm1 Distributed Muon",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "比较优化器时联合调参并延长观察",
        "whenToUse": "替换AdamW为Muon时",
        "howToApply": "为两个优化器分别网格搜索，记录矩阵形状、更新RMS和后期损失。",
        "howToCheck": "检查MLP/attention权重RMS及长训收益。",
        "limit": "不能只在共同学习率下宣布优劣。",
        "evidence": [
          {
            "sourceId": "moonlight-muon",
            "locator": "§3.1 Consistent Update RMS；Table1",
            "page": 6
          }
        ]
      },
      {
        "idea": "把矩阵语义与分布式切片分开",
        "whenToUse": "实现分布式Muon时",
        "howToApply": "先以完整矩阵参考验证，再对齐gather/本地分片更新。",
        "howToCheck": "比较单卡与分片更新数值和额外通信时间。",
        "limit": "完整矩阵gather会引入通信与临时显存。",
        "evidence": [
          {
            "sourceId": "moonlight-muon",
            "locator": "Algorithm1 Distributed Muon",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.3 · §2.2 Weight Decay",
      "PDF p.6 · §3.1 Consistent Update RMS；Table1",
      "PDF p.5 · Algorithm1 Distributed Muon"
    ],
    "remainingQuestions": [
      "toy代码与报告分布式算法不是同一规模的性能证据。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "kimi-k2-paper",
    "chapterIds": [
      "optimization",
      "data",
      "systems"
    ],
    "organizations": [
      "kimi"
    ],
    "domains": [
      "optimization",
      "data",
      "stability"
    ],
    "problem": "Muon 扩到大MoE时怎样限制异常注意力头且不破坏MLA？",
    "mechanism": "用每头logit信号进行更新后的QK权重裁剪，并以改写扩充知识利用。",
    "details": [
      {
        "topic": "裁剪发生时机",
        "content": "QK-Clip在optimizer更新后重缩放投影权重，当前步前反向保持不变；每头max logit超过阈值才干预。",
        "whyItMatters": "与直接在前向soft-cap logits不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k2-paper",
            "locator": "§2.1 MuonClip；Algorithm1（p.4）",
            "page": 3
          }
        ]
      },
      {
        "topic": "MLA共享分支例外",
        "content": "head-specific qC/kC各乘√γh，qR乘γh，共享kR不动，避免一个异常头影响全部头。",
        "whyItMatters": "稳定机制需匹配共享参数结构。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k2-paper",
            "locator": "§2.1 Taming Muon with QK-Clip",
            "page": 3
          }
        ]
      },
      {
        "topic": "改写而非简单复读",
        "content": "知识数据采用多种风格/视角的合成改写，报告同时指出事实偏差、幻觉和跨域泛化仍是挑战。",
        "whyItMatters": "增加token利用率须控制语义漂移。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k2-paper",
            "locator": "§2.2.1 Knowledge Rephrasing；Discussion（p.6）",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按head记录异常并在共享边界止步",
        "whenToUse": "MLA训练出现注意力logit爆炸时",
        "howToApply": "监控各头极值，更新后只缩放非共享分量。",
        "howToCheck": "检查异常头占比、裁剪频率和基线能力回归。",
        "limit": "批次观测极值不保证未来所有输入受界。",
        "evidence": [
          {
            "sourceId": "kimi-k2-paper",
            "locator": "§2.1 Taming Muon with QK-Clip",
            "page": 3
          }
        ]
      },
      {
        "idea": "改写数据建立事实守恒检查",
        "whenToUse": "高质量知识少而计划重复多轮时",
        "howToApply": "保存原文-改写对，交叉验证事实与多样性，比较直接重复。",
        "howToCheck": "检查独立知识测试及原文外幻觉率。",
        "limit": "报告明确改写扩展仍是研究问题。",
        "evidence": [
          {
            "sourceId": "kimi-k2-paper",
            "locator": "§2.2.1 Knowledge Rephrasing；Discussion（p.6）",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.3 · §2.1 MuonClip；Algorithm1（p.4）",
      "PDF p.3 · §2.1 Taming Muon with QK-Clip",
      "PDF p.5 · §2.2.1 Knowledge Rephrasing；Discussion（p.6）"
    ],
    "remainingQuestions": [
      "agent轨迹SFT和RL不合并计入15.5T预训练。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "kimi-k25-paper",
    "chapterIds": [
      "multimodal-recipes",
      "systems",
      "recipes"
    ],
    "organizations": [
      "kimi"
    ],
    "domains": [
      "context",
      "data",
      "systems"
    ],
    "problem": "视觉接入时间、监督形式与不均衡encoder负载如何共同决定收益？",
    "mechanism": "低比例早融合，文本SFT跨模态迁移，视觉计算解耦调度。",
    "details": [
      {
        "topic": "固定预算早融合控制",
        "content": "固定总视觉-文本token预算时，较低视觉比例从早期混合比末期集中视觉训练更好，采用全程恒定比例。",
        "whyItMatters": "比较接入时间必须匹配总视觉暴露。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k25-paper",
            "locator": "§2.1 Native Multimodal Pre-training",
            "page": 3
          }
        ]
      },
      {
        "topic": "零视觉SFT消融",
        "content": "联合预训练后文本-only SFT激活视觉推理；加入人工设计视觉轨迹反而损害泛化。",
        "whyItMatters": "视觉推理增益不必都来自视觉CoT示范。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k25-paper",
            "locator": "§1；§2.2 Zero-Vision SFT",
            "page": 2
          }
        ]
      },
      {
        "topic": "视觉encoder独立平衡",
        "content": "DEP先对全局视觉输入做平衡forward，再执行主干并最后处理视觉backward，以缓解多模态大小差异。",
        "whyItMatters": "按文本序列分配视觉计算会造成负载尾巴。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k25-paper",
            "locator": "§3.3 Decoupled Encoder Process",
            "page": 10
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "视觉接入对照锁定总视觉token",
        "whenToUse": "给文本基座加入视觉时",
        "howToApply": "从同一父权重比较早低比例与晚高比例，固定总token与评估。",
        "howToCheck": "同时测文本保留与视觉泛化。",
        "limit": "实际K2.5从近末期K2检查点续训，不应解释成随机初始化。",
        "evidence": [
          {
            "sourceId": "kimi-k25-paper",
            "locator": "§2.1 Native Multimodal Pre-training",
            "page": 3
          }
        ]
      },
      {
        "idea": "先验收文本监督的跨模态转移",
        "whenToUse": "准备昂贵视觉推理标注时",
        "howToApply": "比较文本-only、视觉轨迹和联合SFT，使用未见视觉任务。",
        "howToCheck": "检查人工轨迹是否降低分布外表现。",
        "limit": "零视觉SFT结论依赖已完成的联合预训练。",
        "evidence": [
          {
            "sourceId": "kimi-k25-paper",
            "locator": "§1；§2.2 Zero-Vision SFT",
            "page": 2
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.3 · §2.1 Native Multimodal Pre-training",
      "PDF p.2 · §1；§2.2 Zero-Vision SFT",
      "PDF p.10 · §3.3 Decoupled Encoder Process"
    ],
    "remainingQuestions": [
      "已核对联合训练15T额外token与DEP；未逐项覆盖agent swarm RL。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "kimi-k3-paper",
    "chapterIds": [
      "architecture",
      "optimization",
      "recipes"
    ],
    "organizations": [
      "kimi"
    ],
    "domains": [
      "architecture",
      "optimization",
      "context"
    ],
    "problem": "序列、深度、通道扩展如何各自控制状态与通信？",
    "mechanism": "KDA递归状态、分块AttnRes和latent专家路径分别节省不同成本。",
    "details": [
      {
        "topic": "KDA状态更新",
        "content": "通道级decay先衰减递归状态，再以delta-rule写入；query/key经过ShortConv+Swish并归一化。",
        "whyItMatters": "递归记忆的保留与写入是两项独立门控。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k3-paper",
            "locator": "§2.1 Kimi Delta Attention",
            "page": 4
          }
        ]
      },
      {
        "topic": "跨层残差分块",
        "content": "完整AttnRes需保留各层输出，算术成本相对可接受，但活跃输出存储和PP跨阶段通信昂贵；因此将层划成块。",
        "whyItMatters": "跨深度连接首先可能受内存而非FLOPs限制。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k3-paper",
            "locator": "§2.2 Block Attention Residuals",
            "page": 6
          }
        ]
      },
      {
        "topic": "按头Muon",
        "content": "对attention Q/K/V动量沿head维分割，分别Newton-Schulz正交化，而非对完整投影矩阵统一正交化。",
        "whyItMatters": "优化器的矩阵分组也是架构假设。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k3-paper",
            "locator": "§2.5 Per-Head Muon",
            "page": 10
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "分清状态型与全局检索能力",
        "whenToUse": "混合KDA与MLA时",
        "howToApply": "分别测试长程累积、精确回取和多跳组合，记录递归状态与KV成本。",
        "howToCheck": "检查相同上下文长度下不同任务失效模式。",
        "limit": "固定状态容量不保证任意远位置精确检索。",
        "evidence": [
          {
            "sourceId": "kimi-k3-paper",
            "locator": "§2.1 Kimi Delta Attention",
            "page": 4
          }
        ]
      },
      {
        "idea": "优化器分组应纳入消融",
        "whenToUse": "迁移Per-Head Muon时",
        "howToApply": "固定更新RMS与学习率，对比整矩阵、逐head和AdamW。",
        "howToCheck": "检查头间梯度尺度与后期验证表现。",
        "limit": "不能仅据整代2.5倍效率归因逐head更新。",
        "evidence": [
          {
            "sourceId": "kimi-k3-paper",
            "locator": "§2.5 Per-Head Muon",
            "page": 10
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §2.1 Kimi Delta Attention",
      "PDF p.6 · §2.2 Block Attention Residuals",
      "PDF p.10 · §2.5 Per-Head Muon"
    ],
    "remainingQuestions": [
      "Quantile Balancing、LatentMoE与完整RL附录尚未穷尽。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "moonlight-toy-train",
    "chapterIds": [
      "practice",
      "optimization",
      "training-step"
    ],
    "organizations": [
      "kimi"
    ],
    "domains": [
      "optimization",
      "data",
      "evaluation"
    ],
    "problem": "如何用可读toy实现验证Muon参数分组与更新语义？",
    "mechanism": "单进程小模型代码展示矩阵正交化及AdamW备用路径。",
    "details": [
      {
        "topic": "数据缓存和切块",
        "content": "MoonDataset将所有文本编码后串接，缓存为dataset_name.bin，按512长度连续切片，长度向下取整。",
        "whyItMatters": "数据源同名但tokenizer改变时缓存会过期。",
        "scope": "冻结官方toy代码；静态核对，不声称执行大规模训练。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "moonlight-toy-train",
            "locator": "MoonDataset._tokenize_texts / __getitem__"
          }
        ]
      },
      {
        "topic": "矩阵参数白名单",
        "content": "除embed_tokens与lm_head外二维矩阵进入Muon，其他参数走内部AdamW；形状缩放为0.2√max(A,B)。",
        "whyItMatters": "二维embedding不应该仅因维数被误分到Muon。",
        "scope": "冻结官方toy代码；静态核对，不声称执行大规模训练。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "moonlight-toy-train",
            "locator": "get_optimizer；Muon.adjust_lr_for_muon"
          }
        ]
      },
      {
        "topic": "近似正交化",
        "content": "BF16 Newton-Schulz先Frobenius归一化，使用(3.4445,-4.7750,2.0315)五阶多项式，默认5次；注释明确不是精确UVᵀ。",
        "whyItMatters": "近似迭代数与误差应独立验收。",
        "scope": "冻结官方toy代码；静态核对，不声称执行大规模训练。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "moonlight-toy-train",
            "locator": "zeropower_via_newtonschulz5"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "toy先检查缓存和参数覆盖",
        "whenToUse": "复用代码做优化器实验时",
        "howToApply": "为缓存附数据/tokenizer指纹，打印Muon与AdamW参数名集合。",
        "howToCheck": "确认无漏参、无重复，解码切块边界。",
        "limit": "该快照没有完整生产分布式训练流程。",
        "evidence": [
          {
            "sourceId": "moonlight-toy-train",
            "locator": "MoonDataset._tokenize_texts / __getitem__"
          }
        ]
      },
      {
        "idea": "对NS更新用数值参考",
        "whenToUse": "实现Muon或换NS精度时",
        "howToApply": "小矩阵对比SVD方向与BF16迭代，扫描迭代数。",
        "howToCheck": "检查更新RMS、奇异值范围和训练曲线。",
        "limit": "代码注释提醒小batch/微调适用性未经充分验证。",
        "evidence": [
          {
            "sourceId": "moonlight-toy-train",
            "locator": "zeropower_via_newtonschulz5"
          }
        ]
      }
    ],
    "reviewedSections": [
      "MoonDataset._tokenize_texts / __getitem__",
      "get_optimizer；Muon.adjust_lr_for_muon",
      "zeropower_via_newtonschulz5"
    ],
    "remainingQuestions": [
      "不能把toy默认batch与学习率当作Moonlight正式配方。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方toy代码；静态核对，不声称执行大规模训练。"
  },
  {
    "sourceId": "kimi-k2-release",
    "chapterIds": [
      "recipes",
      "evaluation",
      "architecture"
    ],
    "organizations": [
      "kimi"
    ],
    "domains": [
      "architecture",
      "evaluation",
      "context"
    ],
    "problem": "发布卡能说明哪些checkpoint与接口边界？",
    "mechanism": "用模型变体和结构表界定可复用底座与聊天部署。",
    "details": [
      {
        "topic": "变体目的不同",
        "content": "Base面向自定义微调；Instruct是post-trained、无需长思考的reflex-grade聊天/agent版本。",
        "whyItMatters": "不能用Instruct工具能力推断Base同样具备。",
        "scope": "冻结官方发布文本；非完整训练日志。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k2-release",
            "locator": "§1 Model Introduction / Model Variants"
          }
        ]
      },
      {
        "topic": "专家路由结构",
        "content": "结构表列61层（1个dense层）、384 routed experts、每token选8、1 shared expert与MLA。",
        "whyItMatters": "活跃参数和总参数之间还包含共享和注意力部分。",
        "scope": "冻结官方发布文本；非完整训练日志。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k2-release",
            "locator": "§2 Model Summary"
          }
        ]
      },
      {
        "topic": "能力口径含工具预算",
        "content": "发布表区分Agentless Coding与Agentic Coding，并区分Single Attempt与Multiple Attempts。",
        "whyItMatters": "相同benchmark名称下仍有不同采样和工具成本。",
        "scope": "冻结官方发布文本；非完整训练日志。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k2-release",
            "locator": "§3 Evaluation Results / Coding Tasks"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "从Base建立微调因果链",
        "whenToUse": "研究新后训练方法时",
        "howToApply": "保留Base父权重、训练样本和模板，与发布Instruct单列。",
        "howToCheck": "分别比较Base能力保留和聊天任务增益。",
        "limit": "卡片不公开全部后训练数据。",
        "evidence": [
          {
            "sourceId": "kimi-k2-release",
            "locator": "§1 Model Introduction / Model Variants"
          }
        ]
      },
      {
        "idea": "评测表先拆尝试次数",
        "whenToUse": "比较agent编码分数时",
        "howToApply": "统一工具、agent harness、单/多次尝试设置。",
        "howToCheck": "同时报成功率和总生成/执行预算。",
        "limit": "不同表项不能仅按最高分排序。",
        "evidence": [
          {
            "sourceId": "kimi-k2-release",
            "locator": "§3 Evaluation Results / Coding Tasks"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§1 Model Introduction / Model Variants",
      "§2 Model Summary",
      "§3 Evaluation Results / Coding Tasks"
    ],
    "remainingQuestions": [
      "模型卡用于发布边界，预训练算法详见独立K2报告。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方发布文本；非完整训练日志。"
  },
  {
    "sourceId": "kimi-k3-card",
    "chapterIds": [
      "recipes",
      "evaluation"
    ],
    "organizations": [
      "kimi"
    ],
    "domains": [
      "architecture",
      "precision",
      "evaluation"
    ],
    "problem": "新版模型卡怎样帮助锁定推理格式和代际比较范围？",
    "mechanism": "卡片披露架构、精度与上下文支持，不替代训练报告。",
    "details": [
      {
        "topic": "结构的组合声明",
        "content": "卡片明确KDA、AttnRes和Stable LatentMoE组合，16/896专家激活。",
        "whyItMatters": "2.5倍总体效率是组合结果，不能分配给单项。",
        "scope": "冻结官方模型卡；不代填未公开训练预算。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k3-card",
            "locator": "§1 Key Features / New Architecture"
          }
        ]
      },
      {
        "topic": "量化感知训练披露",
        "content": "结构表列MXFP4 weights / MXFP8 activations并标明quantization-aware training。",
        "whyItMatters": "发布精度不应反推出所有算子或状态同精度。",
        "scope": "冻结官方模型卡；不代填未公开训练预算。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k3-card",
            "locator": "§2 Model Summary / Precision"
          }
        ]
      },
      {
        "topic": "模态与窗口边界",
        "content": "简介声明text/images/video与1M上下文，结构表Modality显示Text, Image。",
        "whyItMatters": "不同位置措辞需保留，视频可能经帧输入不能臆造独立视频编码器。",
        "scope": "冻结官方模型卡；不代填未公开训练预算。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "kimi-k3-card",
            "locator": "§1 Native Multimodality；§2 Modality"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "为部署精度锁定卡片版本",
        "whenToUse": "加载K3权重和kernel时",
        "howToApply": "同时保存卡片、权重格式、QAT说明与推理代码版本。",
        "howToCheck": "检查支持算子与数值回归。",
        "limit": "MXFP4权重不表示全训练图FP4。",
        "evidence": [
          {
            "sourceId": "kimi-k3-card",
            "locator": "§2 Model Summary / Precision"
          }
        ]
      },
      {
        "idea": "从原报告拆解组合效率",
        "whenToUse": "比较K2与K3训练效率时",
        "howToApply": "把模型、数据、精度、优化器与上下文分别列入差异矩阵。",
        "howToCheck": "只有匹配预算的消融才归因单项。",
        "limit": "卡片的整体倍率不足以重现消融。",
        "evidence": [
          {
            "sourceId": "kimi-k3-card",
            "locator": "§1 Key Features / New Architecture"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§1 Key Features / New Architecture",
      "§2 Model Summary / Precision",
      "§1 Native Multimodality；§2 Modality"
    ],
    "remainingQuestions": [
      "卡片比方法报告简略；模态措辞差异仅作披露边界。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方模型卡；不代填未公开训练预算。"
  },
  {
    "sourceId": "seed15vl",
    "chapterIds": [
      "vision",
      "bridges",
      "data"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "architecture",
      "data",
      "context"
    ],
    "problem": "视觉打包与长尾知识如何避免同预算下的隐藏偏差？",
    "mechanism": "隔离图像注意力边界，按概念频次控制视觉暴露。",
    "details": [
      {
        "topic": "打包隔离与降采样",
        "content": "NaViT式将多图patch串接，但attention mask阻止不同图互看；输出经2×2平均池化再到MLP adaptor与LLM。",
        "whyItMatters": "计算打包不应引入跨图语义泄漏。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed15vl",
            "locator": "§2.1.1 Seed-ViT Architecture",
            "page": 6
          }
        ]
      },
      {
        "topic": "长尾对照固定token",
        "content": "12B token预算下比较Random-46M、Max1k-46M与Max100-15M；更强限制常见概念改善稀有类但损害常见类。",
        "whyItMatters": "平均分增加可能掩盖头部能力损失。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed15vl",
            "locator": "§2.2 Visual Knowledge；Table3",
            "page": 9
          }
        ]
      },
      {
        "topic": "长视频降级策略",
        "content": "即使每帧最低128 token仍超编码上限时，对全视频均匀降帧，保留全程覆盖。",
        "whyItMatters": "先减空间token与再减时间帧数有不同信息损失。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed15vl",
            "locator": "§2.1.3 Video Processing",
            "page": 8
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "打包mask做跨样本隔离检查",
        "whenToUse": "批处理不同分辨率图像时",
        "howToApply": "构造两图输入，修改其中一图并验证另一图编码不变。",
        "howToCheck": "检查mask边界和pooling前后的token对应。",
        "limit": "主干中属于同一任务的多图仍可按任务设计交互。",
        "evidence": [
          {
            "sourceId": "seed15vl",
            "locator": "§2.1.1 Seed-ViT Architecture",
            "page": 6
          }
        ]
      },
      {
        "idea": "长尾采样必须分别报头部和尾部",
        "whenToUse": "重平衡视觉概念时",
        "howToApply": "等token比较频次上限与重复轮数，固定judge协议。",
        "howToCheck": "检查常见/罕见类别与整体均值。",
        "limit": "过强削减头部会减少概念多样性。",
        "evidence": [
          {
            "sourceId": "seed15vl",
            "locator": "§2.2 Visual Knowledge；Table3",
            "page": 9
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.6 · §2.1.1 Seed-ViT Architecture",
      "PDF p.9 · §2.2 Visual Knowledge；Table3",
      "PDF p.8 · §2.1.3 Video Processing"
    ],
    "remainingQuestions": [
      "本轮聚焦ViT结构、长尾控制、视频预算；未覆盖77页全部任务。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "seed15thinking",
    "chapterIds": [
      "overview",
      "optimization",
      "systems"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "optimization",
      "systems",
      "evaluation"
    ],
    "problem": "长响应强化学习怎样处理奖励和轨迹异质性？",
    "mechanism": "按可验证性分奖励，使用长度适应估计与解耦rollout。",
    "details": [
      {
        "topic": "任务生成器与验证器",
        "content": "每个可验证任务配置生成器与答案验证器，并按模型能力逐步调整难度。",
        "whyItMatters": "难度变化是训练分布变化，需与算法收益区分。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed15thinking",
            "locator": "§2.1 Verifiable Tasks",
            "page": 4
          }
        ]
      },
      {
        "topic": "奖励分工",
        "content": "可验证问题采用验证信号，非可验证问题训练reward model，不能把两者准确性视为相同。",
        "whyItMatters": "错误奖励的来源和验收方法不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed15thinking",
            "locator": "§3 Reward Modeling；§3.2（p.6）",
            "page": 5
          }
        ]
      },
      {
        "topic": "响应长度与优势估计",
        "content": "Length-adaptive GAE令λpolicy=1−1/(αl)，使短长序列的TD误差分布更均匀。",
        "whyItMatters": "长输出不是只提高max length即可稳定训练。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed15thinking",
            "locator": "§4 Length-adaptive GAE",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "分开验收验证器和奖励模型",
        "whenToUse": "为已有基座做推理RL时",
        "howToApply": "给程序验证和模型评分分别建错误集，记录动态难度。",
        "howToCheck": "检查误奖率、难度轨迹和泛化集。",
        "limit": "该报告是后训练，不用于估算初始预训练预算。",
        "evidence": [
          {
            "sourceId": "seed15thinking",
            "locator": "§3 Reward Modeling；§3.2（p.6）",
            "page": 5
          }
        ]
      },
      {
        "idea": "长短轨迹分桶监测优势",
        "whenToUse": "响应长度跨度大时",
        "howToApply": "按长度统计TD误差、优势和成功率，再比较长度适应估计。",
        "howToCheck": "检查奖励提升是否仅来自更长响应。",
        "limit": "长度公式和超参数仍需按任务校准。",
        "evidence": [
          {
            "sourceId": "seed15thinking",
            "locator": "§4 Length-adaptive GAE",
            "page": 7
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §2.1 Verifiable Tasks",
      "PDF p.5 · §3 Reward Modeling；§3.2（p.6）",
      "PDF p.7 · §4 Length-adaptive GAE"
    ],
    "remainingQuestions": [
      "与预训练的关联是底座后续可塑性和评估设计；RL token/rollout预算不并入预训练。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "bagel",
    "chapterIds": [
      "native",
      "multimodal-recipes",
      "objectives"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "architecture",
      "optimization",
      "context"
    ],
    "problem": "理解和生成共享主干时怎样定义可见性与相互冲突的损失？",
    "mechanism": "广义因果多模态分段，分开调整CE与MSE信号。",
    "details": [
      {
        "topic": "广义因果边界",
        "content": "样本按模态切连续split，各split看此前split；text内部causal，vision内部bidirectional。",
        "whyItMatters": "视觉块内部双向并不授权看到未来图文split。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel",
            "locator": "§2.3 Generalized Causal Attention",
            "page": 5
          }
        ]
      },
      {
        "topic": "冻结边界与阶段",
        "content": "alignment仅训练MLP connector，ViT/LLM冻结；pretraining加入QK-Norm，除VAE外参数可训练。",
        "whyItMatters": "同一模型各阶段的可训练参数不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel",
            "locator": "§3.3 Training Schedule；Table3",
            "page": 10
          }
        ]
      },
      {
        "topic": "目标步长冲突",
        "content": "受控学习率实验中大LR让MSE更快收敛，小LR有利CE，因此对两目标设置不同权重。",
        "whyItMatters": "联合训练总loss下降可能掩盖理解与生成竞争。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel",
            "locator": "§4.2 Learning Rate；Fig.6",
            "page": 12
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按split而非单个模态写mask规范",
        "whenToUse": "实现统一理解生成训练时",
        "howToApply": "列明每种token对此前/本split/未来split的可见性。",
        "howToCheck": "用最小图文序列检查泄漏和视觉块内双向。",
        "limit": "packed不同样本仍要额外隔离。",
        "evidence": [
          {
            "sourceId": "bagel",
            "locator": "§2.3 Generalized Causal Attention",
            "page": 5
          }
        ]
      },
      {
        "idea": "CE和MSE分别画曲线与验收",
        "whenToUse": "语言与扩散目标同时优化时",
        "howToApply": "扫描学习率和目标权重，保留独立理解/生成验证集。",
        "howToCheck": "检查一项改善是否以另一项退化为代价。",
        "limit": "不同loss量纲不能直接以数值大小定权重。",
        "evidence": [
          {
            "sourceId": "bagel",
            "locator": "§4.2 Learning Rate；Fig.6",
            "page": 12
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §2.3 Generalized Causal Attention",
      "PDF p.10 · §3.3 Training Schedule；Table3",
      "PDF p.12 · §4.2 Learning Rate；Fig.6"
    ],
    "remainingQuestions": [
      "多模态混合总量不等于纯文本token；未覆盖全部生成采样配置。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "veomni",
    "chapterIds": [
      "systems",
      "multimodal-recipes"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "systems",
      "architecture",
      "context"
    ],
    "problem": "多模态模型不断换组件时如何减少分布式实现侵入？",
    "mechanism": "模块接口和全局device mesh将模型语义与并行策略解耦。",
    "details": [
      {
        "topic": "模块协议",
        "content": "encoder/decoder继承HuggingFace PreTrainedModel及任务mixin，经统一接口注册、初始化和执行。",
        "whyItMatters": "新模态接入应保持组件契约而非复制训练器。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "veomni",
            "locator": "§3.1 Model-Centric Design",
            "page": 4
          }
        ]
      },
      {
        "topic": "FSDP边界",
        "content": "FSDP对参数、梯度和优化器状态进行分片，其非侵入设计与模型结构解耦。",
        "whyItMatters": "降低单卡状态显存与拆attention序列不是同一机制。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "veomni",
            "locator": "§3.2.1 Fully Sharded Data Parallel",
            "page": 5
          }
        ]
      },
      {
        "topic": "统一mesh组合",
        "content": "以全局device mesh组合n-D并行，避免手工维护多种process group；图示分别覆盖SP与EP通信。",
        "whyItMatters": "并行维度的交叠关系需要显式一致。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "veomni",
            "locator": "§3.2.4 Device Mesh；Fig.4（p.6）",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先写组件输入输出契约",
        "whenToUse": "多模态模型频繁换encoder时",
        "howToApply": "固定token、mask、位置与loss返回接口，再选择并行策略。",
        "howToCheck": "用相同样本对齐单卡与分布式输出/梯度。",
        "limit": "接口统一不意味着所有模型无需定制kernel。",
        "evidence": [
          {
            "sourceId": "veomni",
            "locator": "§3.1 Model-Centric Design",
            "page": 4
          }
        ]
      },
      {
        "idea": "用mesh账本检查通信组",
        "whenToUse": "组合FSDP、SP、EP时",
        "howToApply": "列出每个rank所属维度、张量布局和collective范围。",
        "howToCheck": "检查数值一致性、通信量与负载尾延迟。",
        "limit": "吞吐结果仅适用于所测模型/硬件。",
        "evidence": [
          {
            "sourceId": "veomni",
            "locator": "§3.2.4 Device Mesh；Fig.4（p.6）",
            "page": 7
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.4 · §3.1 Model-Centric Design",
      "PDF p.5 · §3.2.1 Fully Sharded Data Parallel",
      "PDF p.7 · §3.2.4 Device Mesh；Fig.4（p.6）"
    ],
    "remainingQuestions": [
      "本轮核对设计与并行方法段，未审查所有recipe zoo配置。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "seed2",
    "chapterIds": [
      "evaluation",
      "recipes"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "evaluation",
      "data",
      "context"
    ],
    "problem": "闭源卡片怎样提供可迁移的评价方法而不伪造训练配方？",
    "mechanism": "披露动态知识评测与可复现agent环境控制。",
    "details": [
      {
        "topic": "知识掌握的组合评测",
        "content": "Encyclo-K从书提取原子知识并动态组合实例，支持zero-shot与few-shot以区分内化知识与上下文学习。",
        "whyItMatters": "单一静态问答不能覆盖整书知识结构。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed2",
            "locator": "§3.1.1 Encyclo-K",
            "page": 5
          }
        ]
      },
      {
        "topic": "图任务token口径",
        "content": "报告明确Graphwalks采用自家tokenization pipeline，与OpenAI官方计数/评分设置不一致。",
        "whyItMatters": "同名长上下文任务可有不同长度分母。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed2",
            "locator": "§3.1 Fundamental Language Capacity",
            "page": 4
          }
        ]
      },
      {
        "topic": "agent环境过滤",
        "content": "排除参考解不通过、非确定、网络不稳定或异常磁盘等问题；Terminal-Bench2.0另排除三项并保留说明。",
        "whyItMatters": "环境改动会改变测试集，需可追溯。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seed2",
            "locator": "§3.3 Agentic Capacity",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用原子知识组合测继续预训练",
        "whenToUse": "领域长书续训后验收时",
        "howToApply": "从未用于训练的组合问题区分零样本与上下文给材料两种设置。",
        "howToCheck": "比较知识准确性与来源覆盖。",
        "limit": "卡片没有披露足够训练架构/预算供复现。",
        "evidence": [
          {
            "sourceId": "seed2",
            "locator": "§3.1.1 Encyclo-K",
            "page": 5
          }
        ]
      },
      {
        "idea": "评测过滤保留完整差异表",
        "whenToUse": "把agent benchmark迁入内部平台时",
        "howToApply": "冻结容器与依赖，记录每项排除理由及分母。",
        "howToCheck": "重复运行稳定性与原协议结果并列。",
        "limit": "过滤后得分不应冒充未经改动的全量分数。",
        "evidence": [
          {
            "sourceId": "seed2",
            "locator": "§3.3 Agentic Capacity",
            "page": 7
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §3.1.1 Encyclo-K",
      "PDF p.4 · §3.1 Fundamental Language Capacity",
      "PDF p.7 · §3.3 Agentic Capacity"
    ],
    "remainingQuestions": [
      "仅新增实际披露的评估方法；模型规模、训练token和系统配置保持未知。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "bagel-code",
    "chapterIds": [
      "practice",
      "multimodal-recipes",
      "systems"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "systems",
      "data",
      "optimization"
    ],
    "problem": "官方训练命令有哪些不能由论文总表推回的开关？",
    "mechanism": "以脚本入口、token上限和恢复参数把实验做成可复核配置。",
    "details": [
      {
        "topic": "分布式入口",
        "content": "torchrun每节点8进程，入口train/pretrain_unified_navit.py，dataset_config_file指向example.yaml。",
        "whyItMatters": "节点参数与数据配置是重现入口的一部分。",
        "scope": "冻结训练指南。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel-code",
            "locator": "Training Guide / Pre-training command"
          }
        ]
      },
      {
        "topic": "分辨率阶段开关",
        "content": "max_latent_size设置64，注释说明低分辨率预训练用32。",
        "whyItMatters": "同样图像数量下latent token成本不同。",
        "scope": "冻结训练指南。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel-code",
            "locator": "Pre-training / --max_latent_size"
          }
        ]
      },
      {
        "topic": "恢复与微调开关",
        "content": "微调例同时列auto_resume、resume-model-only、finetune-from-ema；expected_num_tokens10240与max_num_tokens11520。",
        "whyItMatters": "加载模型、EMA权重与恢复优化器不是同一动作。",
        "scope": "冻结训练指南。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel-code",
            "locator": "Fine-tuning command"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "恢复流程用状态清单验收",
        "whenToUse": "从预训练切到微调时",
        "howToApply": "逐项记录加载模型/EMA/optimizer/scheduler以及token累计值。",
        "howToCheck": "检查首步LR、状态步数和权重哈希。",
        "limit": "命令仅示例，不能据此认定正式训练都如此恢复。",
        "evidence": [
          {
            "sourceId": "bagel-code",
            "locator": "Fine-tuning command"
          }
        ]
      },
      {
        "idea": "按latent大小核算视觉预算",
        "whenToUse": "改图像分辨率或显存配置时",
        "howToApply": "把32/64 latent上限及token打包阈值一起扫。",
        "howToCheck": "检查溢出率、每步视觉token和吞吐。",
        "limit": "max_num_tokens不是实际每步恒定token数。",
        "evidence": [
          {
            "sourceId": "bagel-code",
            "locator": "Pre-training / --max_latent_size"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Training Guide / Pre-training command",
      "Pre-training / --max_latent_size",
      "Fine-tuning command"
    ],
    "remainingQuestions": [
      "静态审查官方指南，未执行大规模torchrun；示例参数不替代论文正式配方。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结训练指南。"
  },
  {
    "sourceId": "bagel-model-code",
    "chapterIds": [
      "training-step",
      "native",
      "objectives"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "architecture",
      "optimization",
      "context"
    ],
    "problem": "模型forward里怎样防止位置、mask与损失分母被混为一谈？",
    "mechanism": "packed索引显式区分文本CE、视觉MSE与可见性。",
    "details": [
      {
        "topic": "打包输入分离索引",
        "content": "forward接收packed_text_ids、packed_text_indexes、sample_lens和packed_position_ids，视觉token另有独立索引。",
        "whyItMatters": "packed位置不是原始文本索引。",
        "scope": "冻结官方实现的静态阅读。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel-model-code",
            "locator": "Bagel.forward signature"
          }
        ]
      },
      {
        "topic": "可见性独立描述",
        "content": "nested_attention_masks是各样本二维mask，0表示允许attention，负无穷表示屏蔽；另可传split_lens/attn_modes。",
        "whyItMatters": "布尔mask约定不可凭库经验猜测。",
        "scope": "冻结官方实现的静态阅读。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel-model-code",
            "locator": "Bagel.forward docstring / nested_attention_masks"
          }
        ]
      },
      {
        "topic": "目标位置独立",
        "content": "ce_loss_indexes与packed_label_ids指定文本监督，mse_loss_indexes用于生成视觉位置。",
        "whyItMatters": "参与attention的token未必参与任一目标。",
        "scope": "冻结官方实现的静态阅读。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bagel-model-code",
            "locator": "Bagel.forward / ce_loss_indexes / mse_loss_indexes"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用最小packed样本检查轴和索引",
        "whenToUse": "实现多模态训练collator时",
        "howToApply": "手工解码文本位置、视觉位置、sample边界和两套loss索引。",
        "howToCheck": "检查目标数、mask图和打乱另一个样本后的不变性。",
        "limit": "仅核对签名不等于验证整个训练数据管道。",
        "evidence": [
          {
            "sourceId": "bagel-model-code",
            "locator": "Bagel.forward signature"
          }
        ]
      },
      {
        "idea": "CE与MSE各记有效分母",
        "whenToUse": "混合视觉生成和语言理解时",
        "howToApply": "分别记录有效目标数、归约方式和权重。",
        "howToCheck": "改变padding后确认loss不因无效位置改变。",
        "limit": "本条迁移是工程验收建议，未宣称代码已通过运行测试。",
        "evidence": [
          {
            "sourceId": "bagel-model-code",
            "locator": "Bagel.forward / ce_loss_indexes / mse_loss_indexes"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Bagel.forward signature",
      "Bagel.forward docstring / nested_attention_masks",
      "Bagel.forward / ce_loss_indexes / mse_loss_indexes"
    ],
    "remainingQuestions": [
      "仅审查冻结forward接口与相关目标路径；不把部署接口当生产预训练全流程。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方实现的静态阅读。"
  },
  {
    "sourceId": "seedoss-card",
    "chapterIds": [
      "recipes",
      "data"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "data",
      "architecture",
      "evaluation"
    ],
    "problem": "开放底座如何方便隔离合成指令数据的研究影响？",
    "mechanism": "发布带/不带instruction预训练变体并说明架构与原生长度。",
    "details": [
      {
        "topic": "数据变体控制",
        "content": "卡片明确合成instruction进入预训练可能影响后训练研究，因此发布包含与不包含instruction数据的预训练模型。",
        "whyItMatters": "Base标签不保证数据完全没有指令结构。",
        "scope": "冻结Base模型卡。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seedoss-card",
            "locator": "Key Features / Research-Friendly"
          }
        ]
      },
      {
        "topic": "基础架构披露",
        "content": "使用causal LM、RoPE、GQA、RMSNorm与SwiGLU。",
        "whyItMatters": "可由卡片确认结构家族但不能恢复未披露超参数。",
        "scope": "冻结Base模型卡。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seedoss-card",
            "locator": "Model Summary"
          }
        ]
      },
      {
        "topic": "长度与目标用户",
        "content": "声明原生训练到512K，并说明主要优化国际化使用场景；总训练12T token。",
        "whyItMatters": "域适配结论应带语言分布与实际长度边界。",
        "scope": "冻结Base模型卡。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seedoss-card",
            "locator": "Model Introduction；Key Features / Native Long Context"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "后训练研究选择明确的底座变体",
        "whenToUse": "比较新SFT/RL方法时",
        "howToApply": "以无instruction底座为控制，另测混合instruction底座。",
        "howToCheck": "报告父检查点与同预算后的任务增益。",
        "limit": "变体之外的数据细节仍不全公开。",
        "evidence": [
          {
            "sourceId": "seedoss-card",
            "locator": "Key Features / Research-Friendly"
          }
        ]
      },
      {
        "idea": "长上下文验收超出单点检索",
        "whenToUse": "使用512K底座时",
        "howToApply": "测多位置证据检索、多段推理及语言域回归。",
        "howToCheck": "记录长度、tokenizer和首尾位置表现。",
        "limit": "支持窗口不保证所有512K任务同样可靠。",
        "evidence": [
          {
            "sourceId": "seedoss-card",
            "locator": "Model Introduction；Key Features / Native Long Context"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Key Features / Research-Friendly",
      "Model Summary",
      "Model Introduction；Key Features / Native Long Context"
    ],
    "remainingQuestions": [
      "卡片总训练量不提供逐阶段采样比例；不臆造数据质量阈值。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结Base模型卡。"
  },
  {
    "sourceId": "seedoss-instruct-card",
    "chapterIds": [
      "recipes",
      "evaluation",
      "overview"
    ],
    "organizations": [
      "bytedance"
    ],
    "domains": [
      "evaluation",
      "architecture",
      "context"
    ],
    "problem": "指令版怎样把思考预算变成可复核的推理条件？",
    "mechanism": "通过chat template传thinking_budget并与输出上限分别记录。",
    "details": [
      {
        "topic": "模板预算接口",
        "content": "示例tokenizer.apply_chat_template传thinking_budget=512，同时add_generation_prompt=True。",
        "whyItMatters": "思考预算通过提示格式进入模型，不是optimizer训练参数。",
        "scope": "冻结Instruct模型卡。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seedoss-instruct-card",
            "locator": "Usage / thinking_budget example"
          }
        ]
      },
      {
        "topic": "输出上限独立",
        "content": "示例model.generate另设max_new_tokens=2048。",
        "whyItMatters": "总输出上限与内部思考预算并不是同一个值。",
        "scope": "冻结Instruct模型卡。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seedoss-instruct-card",
            "locator": "Usage / model.generate"
          }
        ]
      },
      {
        "topic": "变体来源边界",
        "content": "卡片同样说明发布带/不带instruction预训练版本，Instruct面向reasoning和agentic能力。",
        "whyItMatters": "不能把指令模型评测当未对齐基座能力。",
        "scope": "冻结Instruct模型卡。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "seedoss-instruct-card",
            "locator": "Key Features / Research-Friendly；Enhanced Reasoning"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "预算评测锁定模板与上限",
        "whenToUse": "比较不同思考长度时",
        "howToApply": "保存模板版本、thinking_budget、max_new_tokens和解码设置。",
        "howToCheck": "画任务准确率与总生成token/延迟曲线。",
        "limit": "预算选项不保证精确使用指定token数。",
        "evidence": [
          {
            "sourceId": "seedoss-instruct-card",
            "locator": "Usage / thinking_budget example"
          }
        ]
      },
      {
        "idea": "Base与Instruct分阶段验收",
        "whenToUse": "研究领域续训或对齐时",
        "howToApply": "建立父检查点、预训练变体、后训练与部署模板链。",
        "howToCheck": "分别报底座任务和指令任务变化。",
        "limit": "卡片未提供完整SFT/RL配方。",
        "evidence": [
          {
            "sourceId": "seedoss-instruct-card",
            "locator": "Key Features / Research-Friendly；Enhanced Reasoning"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Usage / thinking_budget example",
      "Usage / model.generate",
      "Key Features / Research-Friendly；Enhanced Reasoning"
    ],
    "remainingQuestions": [
      "本条聚焦公开部署/评测接口，不将思考预算计入预训练。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结Instruct模型卡。"
  },
  {
    "sourceId": "gpt4",
    "chapterIds": [
      "scaling",
      "evaluation",
      "recipes"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "evaluation",
      "data",
      "architecture"
    ],
    "problem": "闭源模型可公开哪些可靠的可预测性证据？",
    "mechanism": "提前注册小模型外推，以低噪声loss和分桶任务验证预测。",
    "details": [
      {
        "topic": "不公开配方的边界",
        "content": "报告不披露架构（包括模型大小）、硬件、训练计算、数据集构造与训练方法等细节。",
        "whyItMatters": "不得以外界猜测补齐训练账本。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt4",
            "locator": "§2 Scope and Limitations of this Technical Report",
            "page": 2
          }
        ]
      },
      {
        "topic": "低噪声外推目标",
        "content": "用未进入训练的内部代码库最终loss拟合小模型计算规模曲线，排除GPT-4再预测其最终loss。",
        "whyItMatters": "独立holdout和预测冻结时间比事后拟合更有说服力。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt4",
            "locator": "§3.1 Loss Prediction；Fig.1",
            "page": 3
          }
        ]
      },
      {
        "topic": "任务预测的适用区间",
        "content": "HumanEval除15个最难题外按小模型表现分6个桶，训练完成前登记预测；最易桶出现GPT-4低于预测。",
        "whyItMatters": "整体趋势不保证每个难度层都成立。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt4",
            "locator": "§3.2 Scaling of Capabilities on HumanEval",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "训练前冻结损失预测",
        "whenToUse": "大型训练预算审批与运行监控时",
        "howToApply": "用独立未污染holdout拟合小规模曲线，写下区间与偏离阈值。",
        "howToCheck": "比较最终loss与预登记预测，而非重拟合后的曲线。",
        "limit": "外推成立不恢复其未披露参数和token量。",
        "evidence": [
          {
            "sourceId": "gpt4",
            "locator": "§3.1 Loss Prediction；Fig.1",
            "page": 3
          }
        ]
      },
      {
        "idea": "对任务能力按可测难度分桶",
        "whenToUse": "二元任务分数过于跳跃时",
        "howToApply": "按小模型表现分桶，标注pass-rate近零无法可靠取log的区域。",
        "howToCheck": "分别检查各桶预测残差。",
        "limit": "被排除难题不能算作已成功预测。",
        "evidence": [
          {
            "sourceId": "gpt4",
            "locator": "§3.2 Scaling of Capabilities on HumanEval",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.2 · §2 Scope and Limitations of this Technical Report",
      "PDF p.3 · §3.1 Loss Prediction；Fig.1",
      "PDF p.4 · §3.2 Scaling of Capabilities on HumanEval"
    ],
    "remainingQuestions": [
      "只补实际披露的方法与局限，不编造GPT-4训练参数。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "gpt4o",
    "chapterIds": [
      "omni",
      "evaluation",
      "data"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "evaluation",
      "data",
      "context"
    ],
    "problem": "原生音频模型怎样在已有文本评测上建立可信检查？",
    "mechanism": "将文本转语音扩展评测，同时把转换误差与真实音频覆盖单列。",
    "details": [
      {
        "topic": "预训练过滤不充分",
        "content": "报告指出多数有效测试和缓解在预训练后进行，单靠预训练数据过滤无法处理细粒度上下文风险。",
        "whyItMatters": "数据管道与后训练/评测各有职责。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt4o",
            "locator": "§2 Data and Training",
            "page": 2
          }
        ]
      },
      {
        "topic": "TTS评测桥接",
        "content": "用Voice Engine等TTS把已有文本任务转成语音；数学、代码、空白和符号格式可能丢失或不适合。",
        "whyItMatters": "语音失败可能来自转换器而非被测模型。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt4o",
            "locator": "§3.1 Evaluation Methodology",
            "page": 4
          }
        ]
      },
      {
        "topic": "合成音频覆盖限制",
        "content": "TTS测试不能充分覆盖语调、情绪、背景噪声和串音；文本转写还会漏掉输出音效等属性。",
        "whyItMatters": "同样文字内容不等于同样音频任务。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt4o",
            "locator": "§3.1 Limitations of TTS-based Evaluation",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把TTS转换器纳入误差归因",
        "whenToUse": "复用文本benchmark评音频时",
        "howToApply": "保存文本、音频和转录，对失败样本先检验转换忠实度。",
        "howToCheck": "按转换失败与模型失败分别统计。",
        "limit": "不可把合成音频成绩当真实噪声鲁棒性。",
        "evidence": [
          {
            "sourceId": "gpt4o",
            "locator": "§3.1 Evaluation Methodology",
            "page": 4
          }
        ]
      },
      {
        "idea": "建立真实音频维度回归集",
        "whenToUse": "上线语音交互前",
        "howToApply": "交叉覆盖口音、噪声、重叠说话、语速和输出音频伪影。",
        "howToCheck": "比较TTS集与真实录音集的差距。",
        "limit": "系统卡未公开完整原生预训练配方。",
        "evidence": [
          {
            "sourceId": "gpt4o",
            "locator": "§3.1 Limitations of TTS-based Evaluation",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.2 · §2 Data and Training",
      "PDF p.4 · §3.1 Evaluation Methodology",
      "PDF p.5 · §3.1 Limitations of TTS-based Evaluation"
    ],
    "remainingQuestions": [
      "音频评测与安全后训练不计入预训练预算；不补写未公开网络或训练token。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "gpt5",
    "chapterIds": [
      "recipes",
      "evaluation",
      "overview"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "evaluation",
      "data",
      "architecture"
    ],
    "problem": "系统级模型选择如何影响“一个模型”的能力与成本解释？",
    "mechanism": "区分main/thinking/router，并披露训练信号与数据范围。",
    "details": [
      {
        "topic": "系统路由不是专家路由",
        "content": "GPT-5由快速模型、深度推理模型与实时router组成；router按对话类型、复杂度、工具需求和显式意图选择模型。",
        "whyItMatters": "该router不能解释成单个Transformer内的MoE门控。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt5",
            "locator": "§1 Introduction",
            "page": 5
          }
        ]
      },
      {
        "topic": "路由训练信号",
        "content": "router持续使用用户切换模型、响应偏好率与测得正确性等真实信号更新。",
        "whyItMatters": "评测系统版本会随路由更新而改变。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt5",
            "locator": "§1 Introduction / Router",
            "page": 5
          }
        ]
      },
      {
        "topic": "数据和推理监督披露",
        "content": "数据来自公开网络、合作来源及用户/训练者提供生成内容，含过滤流程；thinking系列通过RL学习推理。",
        "whyItMatters": "数据来源类别不是配比，RL也不是初始预训练目标。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt5",
            "locator": "§2 Model Data and Training",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "系统评测同时锁定模型与路由版本",
        "whenToUse": "比较统一入口服务能力时",
        "howToApply": "记录router版本、选中模型、reasoning设置和工具预算。",
        "howToCheck": "分路由桶统计准确率、延迟和成本。",
        "limit": "卡片未披露内部结构、训练参数或总token。",
        "evidence": [
          {
            "sourceId": "gpt5",
            "locator": "§1 Introduction",
            "page": 5
          }
        ]
      },
      {
        "idea": "将路由反馈与模型优化反馈分账",
        "whenToUse": "设计多模型产品系统时",
        "howToApply": "分别保存选择标签、偏好、正确性及目标模型训练阶段。",
        "howToCheck": "检查router改善是否仅改变难题分配。",
        "limit": "用户偏好与正确性可能不一致。",
        "evidence": [
          {
            "sourceId": "gpt5",
            "locator": "§1 Introduction / Router",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §1 Introduction",
      "PDF p.5 · §1 Introduction / Router",
      "PDF p.6 · §2 Model Data and Training"
    ],
    "remainingQuestions": [
      "只新增实际披露的系统方法，不把服务router当预训练MoE。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "gptoss",
    "chapterIds": [
      "architecture",
      "systems",
      "recipes"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "architecture",
      "precision",
      "evaluation"
    ],
    "problem": "开放MoE的低内存部署有哪些具体结构与精度边界？",
    "mechanism": "Top-4门控、交替局部全局attention与MoE权重量化。",
    "details": [
      {
        "topic": "门权重归一化范围",
        "content": "120b有128 experts，20b有32；均Top-4，softmax只在被选专家上归一化。",
        "whyItMatters": "与全专家softmax后截断的缩放不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gptoss",
            "locator": "§2.2 Architecture / Mixture-of-Experts",
            "page": 5
          }
        ]
      },
      {
        "topic": "注意力可不读取token",
        "content": "交替128窗口与dense层；64 query heads、8KV heads；softmax分母有学习bias，使头可以不给任何token分配注意力。",
        "whyItMatters": "窗口长度和模型支持上下文不能混淆。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gptoss",
            "locator": "§2.2 Attention",
            "page": 5
          }
        ]
      },
      {
        "topic": "量化阶段与对象",
        "content": "后训练阶段把MoE权重量化为MXFP4（4.25bit/参数），MoE占90%以上；不是声明初始预训练全图FP4。",
        "whyItMatters": "部署权重精度不等于梯度和optimizer状态精度。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gptoss",
            "locator": "§2.1 Quantization",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "重现router先匹配softmax范围",
        "whenToUse": "加载或改写开放MoE实现时",
        "howToApply": "明确先Top-K再对选中项softmax，对比参考输出。",
        "howToCheck": "检查门权重和、logits误差与专家负载。",
        "limit": "相同Top-K不代表与其他MoE数值相同。",
        "evidence": [
          {
            "sourceId": "gptoss",
            "locator": "§2.2 Architecture / Mixture-of-Experts",
            "page": 5
          }
        ]
      },
      {
        "idea": "量化成本按组件拆分",
        "whenToUse": "核算单卡模型适配时",
        "howToApply": "分别记MoE、attention、embedding与KV占用和量化格式。",
        "howToCheck": "以实际checkpoint与长上下文峰值显存验收。",
        "limit": "权重能装入显存不保证任意batch/context都能运行。",
        "evidence": [
          {
            "sourceId": "gptoss",
            "locator": "§2.1 Quantization",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §2.2 Architecture / Mixture-of-Experts",
      "PDF p.5 · §2.2 Attention",
      "PDF p.5 · §2.1 Quantization"
    ],
    "remainingQuestions": [
      "模型卡未披露完整预训练数据/预算；不据可下载权重倒推所有训练精度。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "instructgpt",
    "chapterIds": [
      "overview",
      "optimization",
      "evaluation"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "optimization",
      "data",
      "evaluation"
    ],
    "problem": "如何把人类偏好对齐增益与底座能力退化分开？",
    "mechanism": "SFT→RM→PPO阶段分账，混合预训练梯度控制对齐税。",
    "details": [
      {
        "topic": "三种数据承担不同目标",
        "content": "约13K示范用于SFT，比较排序用于RM，无人工标签的prompt用于PPO；不是同一数据集反复改名。",
        "whyItMatters": "每阶段监督来源与样本分母不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "instructgpt",
            "locator": "§3.2 Dataset",
            "page": 7
          }
        ]
      },
      {
        "topic": "奖励零点规范化",
        "content": "RM目标对整体平移不变，RL前加bias使labeler示范的平均reward为0。",
        "whyItMatters": "奖励数值尺度/零点会影响后续优化解释。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "instructgpt",
            "locator": "§3.5 Reward Modeling",
            "page": 9
          }
        ]
      },
      {
        "topic": "独立标注者控制",
        "content": "另招未贡献训练数据的labelers评估，观察到偏好增益仍保持。",
        "whyItMatters": "避免仅拟合原训练标注者的判断。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "instructgpt",
            "locator": "§3.3 Human Data Collection；§4.1（p.12）",
            "page": 8
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "对齐验收同时看偏好与底座任务",
        "whenToUse": "在已有预训练checkpoint上做RLHF时",
        "howToApply": "保留base/SFT/PPO/PPO-ptx链，在同prompt上盲评并跑底座回归。",
        "howToCheck": "检查偏好提升是否伴随通用任务损失。",
        "limit": "PPO-ptx是后训练混入预训练目标，不是新的初始预训练预算。",
        "evidence": [
          {
            "sourceId": "instructgpt",
            "locator": "§3.2 Dataset",
            "page": 7
          }
        ]
      },
      {
        "idea": "用未参与训练的评审组复核",
        "whenToUse": "训练偏好模型或RL策略时",
        "howToApply": "分离训练labeler与测试labeler，并统一盲测和顺序随机化。",
        "howToCheck": "分别报两组胜率和分歧。",
        "limit": "同供应商评审仍不代表所有用户价值。",
        "evidence": [
          {
            "sourceId": "instructgpt",
            "locator": "§3.3 Human Data Collection；§4.1（p.12）",
            "page": 8
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.7 · §3.2 Dataset",
      "PDF p.9 · §3.5 Reward Modeling",
      "PDF p.8 · §3.3 Human Data Collection；§4.1（p.12）"
    ],
    "remainingQuestions": [
      "该文为后训练方法，纳入以解释预训练底座后续目标及能力保留；不混算token。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "palm",
    "chapterIds": [
      "architecture",
      "systems",
      "optimization"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "systems",
      "stability"
    ],
    "problem": "大dense模型如何组织计算并记录不可预测训练失败？",
    "mechanism": "并行attention/FFN与跨pod数据并行，异常回滚需留证据。",
    "details": [
      {
        "topic": "并行层结构",
        "content": "同一归一化输入并行计算attention与MLP再加到残差，替代串行依赖；多数dense与layernorm不用bias以改善稳定性。",
        "whyItMatters": "改层依赖会改变融合与通信可重叠空间。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "palm",
            "locator": "§2 Model Architecture；No Biases（p.6）",
            "page": 5
          }
        ]
      },
      {
        "topic": "跨pod映射",
        "content": "单Python client向两个pod各分一半batch，各pod内执行模型/数据并行，再同步梯度。",
        "whyItMatters": "跨pod的数据并行与pod内模型切分有不同通信形态。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "palm",
            "locator": "§4.1 Training Infrastructure",
            "page": 8
          }
        ]
      },
      {
        "topic": "梯度裁剪不能杜绝spike",
        "content": "540B训练约20次loss spike；回滚到约100步前并跳过200–500批次可缓解，但未确定原则性原因。",
        "whyItMatters": "恢复成功不是证明数据是根因。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "palm",
            "locator": "§5.1 Training Instability",
            "page": 11
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "回滚记录必须保存数据与硬件轨迹",
        "whenToUse": "大规模训练遇到偶发spike时",
        "howToApply": "留存checkpoint、批次ID、异常张量与节点状态，再控制变量重放。",
        "howToCheck": "检查同批数据在同/异硬件上能否复现。",
        "limit": "跳批是报告经验缓解，不是通用诊断结论。",
        "evidence": [
          {
            "sourceId": "palm",
            "locator": "§5.1 Training Instability",
            "page": 11
          }
        ]
      },
      {
        "idea": "跨pod先画collective边界",
        "whenToUse": "扩展多集群dense训练时",
        "howToApply": "分别核算pod内模型通信和pod间梯度同步。",
        "howToCheck": "比较有效训练吞吐与尾部同步时间。",
        "limit": "报告62B另有795B-token选定检查点，不能混作所有规模统一训练量。",
        "evidence": [
          {
            "sourceId": "palm",
            "locator": "§4.1 Training Infrastructure",
            "page": 8
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §2 Model Architecture；No Biases（p.6）",
      "PDF p.8 · §4.1 Training Infrastructure",
      "PDF p.11 · §5.1 Training Instability"
    ],
    "remainingQuestions": [
      "本轮核对架构、系统和失败控制，未穷尽87页所有任务与数据附录。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "palm2",
    "chapterIds": [
      "scaling",
      "data",
      "evaluation"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "data",
      "evaluation",
      "optimization"
    ],
    "problem": "更低loss的计算最优配置是否就是任务与服务最优？",
    "mechanism": "固定计算比较参数/数据分配，另以多语任务和延迟作选择。",
    "details": [
      {
        "topic": "固定计算对照",
        "content": "报告在多个计算预算下改变参数量与训练token，检查compute-optimal参数趋势。",
        "whyItMatters": "需要实际等FLOPs对照而非只比模型大小。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "palm2",
            "locator": "§2 Compute-Optimal Scaling；Fig.1",
            "page": 8
          }
        ]
      },
      {
        "topic": "目标函数不一致",
        "content": "明确指出训练loss最优不必然使任务表现最优，还需考虑训练吞吐和服务延迟。",
        "whyItMatters": "低loss不能作为所有产品决策的唯一代理。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "palm2",
            "locator": "§2 Discussion",
            "page": 9
          }
        ]
      },
      {
        "topic": "多语混合扩大",
        "content": "数据含web、books、code、math、conversation，提高非英语比例并开展去重和质量过滤。",
        "whyItMatters": "多语能力结果应与混合变化关联但不等同单项因果。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "palm2",
            "locator": "§3 Training Dataset",
            "page": 9
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "为模型尺寸选择画多目标曲线",
        "whenToUse": "预算与服务延迟同时受限时",
        "howToApply": "等训练计算比较loss、核心任务和实际服务延迟。",
        "howToCheck": "检查同一最低loss点是否也满足服务约束。",
        "limit": "报告未公开完整参数量和各数据权重供精确重现。",
        "evidence": [
          {
            "sourceId": "palm2",
            "locator": "§2 Discussion",
            "page": 9
          }
        ]
      },
      {
        "idea": "多语增量先审计语言覆盖",
        "whenToUse": "提高非英语采样占比时",
        "howToApply": "按语言记录去重、质量分数与保留token，独立评估低资源语言。",
        "howToCheck": "避免英语均值掩盖低资源退化。",
        "limit": "语言比例并不能替代质量与领域多样性。",
        "evidence": [
          {
            "sourceId": "palm2",
            "locator": "§3 Training Dataset",
            "page": 9
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.8 · §2 Compute-Optimal Scaling；Fig.1",
      "PDF p.9 · §2 Discussion",
      "PDF p.9 · §3 Training Dataset"
    ],
    "remainingQuestions": [
      "不凭未公开规模填入预算；只保留公开对照与数据设计原则。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "gemini1",
    "chapterIds": [
      "systems",
      "multimodal-recipes",
      "data"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "systems",
      "data",
      "stability"
    ],
    "problem": "原生多模态大模型怎样让数据阶段和硬件错误均可审计？",
    "mechanism": "小模型确定混合，阶段性增强域数据，确定性重放隔离静默错误。",
    "details": [
      {
        "topic": "硬件错误检测",
        "content": "规模下预期每一两周出现SDC；用deterministic replay隔离错误计算，并主动扫描空闲机器与热备。",
        "whyItMatters": "训练平稳并不等于硬件计算始终正确。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini1",
            "locator": "§3.1 Training Infrastructure",
            "page": 5
          }
        ]
      },
      {
        "topic": "混合与去污染",
        "content": "训练前搜索并移除evaluation数据，小模型消融确定最终混合与权重，训练末期提高域相关数据比重。",
        "whyItMatters": "训练顺序属于配方，去污染要在采样之前落实。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini1",
            "locator": "§3.2 Training Dataset",
            "page": 6
          }
        ]
      },
      {
        "topic": "小模型并非同配方缩小",
        "content": "Nano从更大Gemini蒸馏，部署用4bit；不能当成Ultra从头训练的等比例缩放。",
        "whyItMatters": "同一家族不同尺寸可能监督目标不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini1",
            "locator": "§2 Model Architecture / Table1",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "将确定性重放用于SDC归因",
        "whenToUse": "长周期多设备训练时",
        "howToApply": "保存批次/随机数/checkpoint，跨设备复算可疑区段。",
        "howToCheck": "检查同输入结果是否只在特定硬件异常。",
        "limit": "重放需要完整状态和确定性基础设施。",
        "evidence": [
          {
            "sourceId": "gemini1",
            "locator": "§3.1 Training Infrastructure",
            "page": 5
          }
        ]
      },
      {
        "idea": "小模型配比实验记录阶段",
        "whenToUse": "探索多模态/多语混合时",
        "howToApply": "先用小模型扫描混合，再固定末期域增强窗口。",
        "howToCheck": "对比静态混合与阶段混合的多模态回归。",
        "limit": "小模型最优混合迁移大规模仍需验证。",
        "evidence": [
          {
            "sourceId": "gemini1",
            "locator": "§3.2 Training Dataset",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §3.1 Training Infrastructure",
      "PDF p.6 · §3.2 Training Dataset",
      "PDF p.4 · §2 Model Architecture / Table1"
    ],
    "remainingQuestions": [
      "不补写Gemini Ultra参数、token或私有配比；蒸馏与原生预训练分开。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "gemini15",
    "chapterIds": [
      "recipes",
      "systems"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "context",
      "systems",
      "evaluation"
    ],
    "problem": "百万上下文和不同尺寸模型怎样建立可迁移的评估与训练边界？",
    "mechanism": "Pro稀疏专家与Flash在线蒸馏，分别测长程loss与任务。",
    "details": [
      {
        "topic": "尺寸对应不同机制",
        "content": "Pro是稀疏MoE，Flash并行计算attention与FFN，并从Pro在线蒸馏，采用高阶预条件优化。",
        "whyItMatters": "家族成员不是只改层数。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini15",
            "locator": "§3 Model Architecture / Gemini1.5 Flash",
            "page": 6
          },
          {
            "sourceId": "gemini15",
            "page": 5,
            "locator": "§3.1 Gemini 1.5 Pro · sparse MoE"
          }
        ]
      },
      {
        "topic": "预训练与对齐数据分账",
        "content": "多4096芯片TPUv4 pod跨数据中心训练，多模态/多语预训练含web/code/image/audio/video；instruction阶段用配对响应与偏好。",
        "whyItMatters": "跨模态来源存在不意味着知道其采样权重。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini15",
            "locator": "§4 Training Infrastructure and Dataset",
            "page": 7
          }
        ]
      },
      {
        "topic": "长上下文曲线的有效域",
        "content": "长文档loss随长度的power-law拟合至约1M token，代码约2M较准确，更长代码区间出现变化。",
        "whyItMatters": "支持窗口上限和稳定收益区间不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini15",
            "locator": "§5.2.1.1 Long Context Language Modeling",
            "page": 11
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "长上下文验收测连续loss与离散任务",
        "whenToUse": "扩展模型窗口时",
        "howToApply": "按文档/code分别画loss-长度曲线，并加多证据任务。",
        "howToCheck": "观察收益饱和或转折，避免只看needle单点。",
        "limit": "报告没有披露足够窗口扩展训练细节供精确重现。",
        "evidence": [
          {
            "sourceId": "gemini15",
            "locator": "§5.2.1.1 Long Context Language Modeling",
            "page": 11
          }
        ]
      },
      {
        "idea": "蒸馏模型评估锁定教师来源",
        "whenToUse": "比较Flash与Pro效率时",
        "howToApply": "分别记录学生结构、教师版本、在线蒸馏成本与部署延迟。",
        "howToCheck": "用同工具和上下文设置比较质量/成本。",
        "limit": "学生训练成本不能只计student前反向。",
        "evidence": [
          {
            "sourceId": "gemini15",
            "locator": "§3 Model Architecture / Gemini1.5 Flash",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.5 · §3.1 Gemini 1.5 Pro",
      "PDF p.6 · §3.2 Gemini 1.5 Flash",
      "PDF p.7 · §4 Training Infrastructure and Dataset",
      "PDF p.11 · §5.2.1.1 Long Context Language Modeling"
    ],
    "remainingQuestions": [
      "本轮聚焦架构、训练范围和长程loss；未覆盖154页全部任务。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "gemini25",
    "chapterIds": [
      "systems",
      "optimization",
      "recipes"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "systems",
      "data",
      "stability"
    ],
    "problem": "蒸馏和弹性训练怎样把新增数据/恢复成本显式计账？",
    "mechanism": "稀疏教师分布降低存储，remote诊断和弹性恢复控制SDC。",
    "details": [
      {
        "topic": "稀疏教师目标",
        "content": "Flash及以下用词表k-sparse分布近似教师下一token分布；仍使训练数据吞吐/存储增加约k倍。",
        "whyItMatters": "蒸馏减少学生推理成本却增加训练数据成本。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini25",
            "locator": "§2.1 Model Architecture / Distillation",
            "page": 3
          }
        ]
      },
      {
        "topic": "数据管道变动",
        "content": "预训练继续使用多模态/多语数据，并引入改进过滤和去重；instruction数据经过收集与审核。",
        "whyItMatters": "具体过滤阈值未公开，不能从总质量结论反推。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini25",
            "locator": "§2.2 Training Data",
            "page": 4
          }
        ]
      },
      {
        "topic": "恢复成本披露",
        "content": "remote python监控straggler和SDC；运行93.4%时间做TPU计算，约4.5%计算步用于调试重放/回滚。",
        "whyItMatters": "硬件计算时间和有效新训练进展不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemini25",
            "locator": "§2.3 Training Infrastructure",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "蒸馏账本包含教师分布I/O",
        "whenToUse": "采用离线或缓存教师目标时",
        "howToApply": "扫描k，记录目标编码、读取吞吐和质量。",
        "howToCheck": "对比质量收益与数据管道是否成为瓶颈。",
        "limit": "k-sparse截断会丢弃尾部概率信息。",
        "evidence": [
          {
            "sourceId": "gemini25",
            "locator": "§2.1 Model Architecture / Distillation",
            "page": 3
          }
        ]
      },
      {
        "idea": "训练利用率分开报重放",
        "whenToUse": "建立大规模运行仪表盘时",
        "howToApply": "同时记TPU忙碌时间、弹性重配、rollback与新增训练步。",
        "howToCheck": "核对有效token进展与总计算时间。",
        "limit": "高硬件忙碌比例不等于相同有效训练效率。",
        "evidence": [
          {
            "sourceId": "gemini25",
            "locator": "§2.3 Training Infrastructure",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.3 · §2.1 Model Architecture / Distillation",
      "PDF p.4 · §2.2 Training Data",
      "PDF p.5 · §2.3 Training Infrastructure"
    ],
    "remainingQuestions": [
      "精确预训练规模与私有数据配比未知；Deep Think推理预算不并入预训练。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "gemma2",
    "chapterIds": [
      "architecture",
      "objectives",
      "optimization"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "optimization",
      "precision"
    ],
    "problem": "实用尺寸模型为何改变监督目标与注意力数值范围？",
    "mechanism": "以教师分布训练小模型，交替局部全局attention并soft-cap logits。",
    "details": [
      {
        "topic": "局部全局交替",
        "content": "交替局部滑窗与全局attention，局部窗口4096，全局上下文8192。",
        "whyItMatters": "窗口大小不是整个模型最长输入长度。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemma2",
            "locator": "§2 Model Architecture / Local Sliding Window and Global Attention",
            "page": 2
          }
        ]
      },
      {
        "topic": "软截断公式",
        "content": "attention和最终logit采用soft_cap·tanh(logit/soft_cap)，限制范围但保留平滑梯度。",
        "whyItMatters": "它与硬裁剪或QK权重裁剪不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemma2",
            "locator": "§2 Logit Soft-Capping",
            "page": 2
          }
        ]
      },
      {
        "topic": "教师概率监督",
        "content": "较小模型以teacher每token分布为目标最小化交叉熵，而非只监督原文硬标签；报告比较蒸馏和从头训练。",
        "whyItMatters": "读入token相同但监督信息量不同。",
        "scope": "报告所述实验与检查点；迁移步骤为工程建议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemma2",
            "locator": "§3.2 Knowledge Distillation；Table7（p.5）",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "等读入token比较蒸馏与硬标签",
        "whenToUse": "预算受限训练小模型时",
        "howToApply": "固定架构、数据和student计算，另计teacher成本。",
        "howToCheck": "比较验证loss和下游任务，注明监督目标。",
        "limit": "蒸馏收益依赖教师质量和目标分布处理。",
        "evidence": [
          {
            "sourceId": "gemma2",
            "locator": "§3.2 Knowledge Distillation；Table7（p.5）",
            "page": 3
          }
        ]
      },
      {
        "idea": "soft-cap验证数值与任务共同变化",
        "whenToUse": "attention logit极值增长时",
        "howToApply": "固定其他稳定策略扫描soft_cap并监测饱和比例。",
        "howToCheck": "检查梯度、损失和长程注意力退化。",
        "limit": "平滑限制logit不保证投影权重不会增长。",
        "evidence": [
          {
            "sourceId": "gemma2",
            "locator": "§2 Logit Soft-Capping",
            "page": 2
          }
        ]
      }
    ],
    "reviewedSections": [
      "PDF p.2 · §2 Model Architecture / Local Sliding Window and Global Attention",
      "PDF p.2 · §2 Logit Soft-Capping",
      "PDF p.3 · §3.2 Knowledge Distillation；Table7（p.5）"
    ],
    "remainingQuestions": [
      "不把Gemma2结果当作Gemma3跨代上下文扩展因果证据。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。报告所述实验与检查点；迁移步骤为工程建议"
  },
  {
    "sourceId": "deepseek-dualpipe",
    "chapterIds": [
      "systems",
      "optimization"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "systems",
      "optimization",
      "evaluation"
    ],
    "problem": "流水线气泡减少需要付出哪些内存与实现代价？",
    "mechanism": "双向microbatch调度与定制前反向重叠。",
    "details": [
      {
        "topic": "双向调度示例",
        "content": "README用8个PP rank、两个方向各20 microbatch展示调度，并将反向方向标为对称。",
        "whyItMatters": "microbatch数和调度方向是时序分析输入。",
        "scope": "冻结官方代码快照；未执行多节点profile。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-dualpipe",
            "locator": "README.md upstream L3–11 / Schedules"
          }
        ]
      },
      {
        "topic": "内存对照",
        "content": "同PP stages比较中DualPipe每设备参数2倍、activation为PP+1，而1F1B参数1倍、activation为PP。",
        "whyItMatters": "减少bubble会改变参数放置和显存需求。",
        "scope": "冻结官方代码快照；未执行多节点profile。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-dualpipe",
            "locator": "README.md upstream L24–31 / Pipeline Bubbles and Memory Usage"
          }
        ]
      },
      {
        "topic": "并非开箱全重叠",
        "content": "官方说明实际应用必须为具体module实现custom overlapped_forward_backward。",
        "whyItMatters": "只有调度器代码不能自动使任意模型通信重叠。",
        "scope": "冻结官方代码快照；未执行多节点profile。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-dualpipe",
            "locator": "README.md upstream L47 / Usage"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先算内存再选流水线方案",
        "whenToUse": "MoE流水线气泡高时",
        "howToApply": "固定PP stage数比较参数副本、活跃activation和microbatch调度。",
        "howToCheck": "用峰值显存和实际step time共同验收。",
        "limit": "符号bubble公式假设阶段成本，不能代替实测。",
        "evidence": [
          {
            "sourceId": "deepseek-dualpipe",
            "locator": "README.md upstream L24–31 / Pipeline Bubbles and Memory Usage"
          }
        ]
      },
      {
        "idea": "为真实module实现重叠再谈收益",
        "whenToUse": "迁入DualPipe时",
        "howToApply": "将forward/backward拆为可与通信交叠的子段并采集timeline。",
        "howToCheck": "检查通信是否仍在关键路径及反向梯度一致性。",
        "limit": "README调度例不是完整生产模型实现。",
        "evidence": [
          {
            "sourceId": "deepseek-dualpipe",
            "locator": "README.md upstream L47 / Usage"
          }
        ]
      }
    ],
    "reviewedSections": [
      "README.md upstream L3–11 / Schedules",
      "README.md upstream L24–31 / Pipeline Bubbles and Memory Usage",
      "README.md upstream L47 / Usage"
    ],
    "remainingQuestions": [
      "只描述冻结代码和README，不能把示例调度视为所有规模已验证。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码快照；未执行多节点profile。"
  },
  {
    "sourceId": "deepseek-deepep",
    "chapterIds": [
      "systems"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "systems",
      "precision",
      "stability"
    ],
    "problem": "专家通信库升级如何影响缓冲区、冗余专家和历史配方归因？",
    "mechanism": "冻结版本的EPBuffer与NCCL Gin接口明确调度和存储契约。",
    "details": [
      {
        "topic": "版本后端变更",
        "content": "V2重构使用NCCL Gin；V2.3声明移除V1 API与NVSHMEM后端，因此旧安装要求不能直接套用。",
        "whyItMatters": "通信库名称相同不代表接口与依赖稳定。",
        "scope": "冻结官方代码快照；静态复核。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-deepep",
            "locator": "README.md upstream L19–26 / News"
          }
        ]
      },
      {
        "topic": "冗余专家的梯度语义",
        "content": "lb_prefetch_weights预取专家权重和量化scale；lb_reduce_grads在反向把冗余专家FP32梯度累加到原专家。",
        "whyItMatters": "复制专家负载均衡必须保持更新一致。",
        "scope": "冻结官方代码快照；静态复核。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-deepep",
            "locator": "README.md upstream L21 / Expert load balancing"
          }
        ]
      },
      {
        "topic": "对称缓冲区计划",
        "content": "BufferAllocator在创建buffer前规划对称tensor分配；BucketBuffer普通用法要求输入位于其自身storage。",
        "whyItMatters": "普通PyTorch tensor与通信buffer视图不能混用假设。",
        "scope": "冻结官方代码快照；静态复核。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-deepep",
            "locator": "README.md upstream L19；L304–309 / BucketBuffer"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "将版本与内存所有权写进集成契约",
        "whenToUse": "升级DeepEP时",
        "howToApply": "锁commit、后端与API，列明buffer视图、生命周期和session包装路径。",
        "howToCheck": "测试重分配、图捕获与跨rank布局一致性。",
        "limit": "该快照不等于V3历史生产版本。",
        "evidence": [
          {
            "sourceId": "deepseek-deepep",
            "locator": "README.md upstream L19–26 / News"
          }
        ]
      },
      {
        "idea": "冗余专家检查权重和梯度同步",
        "whenToUse": "引入专家复制缓解热点时",
        "howToApply": "跟踪原专家/副本映射，预取scale后计算，反向聚合到原专家。",
        "howToCheck": "和无复制参考比较一次更新及负载尾延迟。",
        "limit": "通信收益取决于复制代价和专家访问分布。",
        "evidence": [
          {
            "sourceId": "deepseek-deepep",
            "locator": "README.md upstream L21 / Expert load balancing"
          }
        ]
      }
    ],
    "reviewedSections": [
      "README.md upstream L19–26 / News",
      "README.md upstream L21 / Expert load balancing",
      "README.md upstream L19；L304–309 / BucketBuffer"
    ],
    "remainingQuestions": [
      "本轮只核对README接口和版本差异；不把新API当历史预训练配方。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码快照；静态复核。"
  },
  {
    "sourceId": "deepseek-deepgemm",
    "chapterIds": [
      "systems",
      "optimization"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "precision",
      "systems",
      "architecture"
    ],
    "problem": "同形MoE专家怎样用不同GEMM布局覆盖前向、反向与解码？",
    "mechanism": "按M或K分组并对动态有效token使用masked布局。",
    "details": [
      {
        "topic": "前向M轴分组",
        "content": "contiguous grouped GEMM只在M轴分组，N/K固定；把各专家不同token数拼接，expert段需按M block对齐。",
        "whyItMatters": "它依赖同形专家，不是任意形状batched GEMM。",
        "scope": "冻结官方代码README；无多GPU执行。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-deepgemm",
            "locator": "README.md upstream L80–82 / Grouped GEMMs contiguous"
          }
        ]
      },
      {
        "topic": "权重反向K轴分组",
        "content": "k_grouped_fp8_gemm_tn_contiguous针对MoE权重反向，固定M/N而沿K分组。",
        "whyItMatters": "前向与wgrad的归约轴/布局不同。",
        "scope": "冻结官方代码README；无多GPU执行。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-deepgemm",
            "locator": "README.md upstream L84"
          }
        ]
      },
      {
        "topic": "解码masked布局",
        "content": "CUDA graph解码时CPU不知道各专家token数，用mask只算有效部分，可衔接DeepEP low-latency输出。",
        "whyItMatters": "服务动态shape控制与训练前向布局属于不同路径。",
        "scope": "冻结官方代码README；无多GPU执行。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-deepgemm",
            "locator": "README.md upstream L86–90 / Grouped GEMMs masked"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按算子语义选择grouped API",
        "whenToUse": "实现MoE FP8训练时",
        "howToApply": "分别列forward/dgrad/wgrad维度和转置，保证组间固定维度及alignment。",
        "howToCheck": "小尺寸逐专家参考对比结果和梯度。",
        "limit": "padding与scale格式开销需包含在端到端计时。",
        "evidence": [
          {
            "sourceId": "deepseek-deepgemm",
            "locator": "README.md upstream L80–82 / Grouped GEMMs contiguous"
          }
        ]
      },
      {
        "idea": "训练与解码分开选布局",
        "whenToUse": "统一训练和服务kernel栈时",
        "howToApply": "训练用contiguous打包，graph解码验证masked路径和有效token mask。",
        "howToCheck": "检查空专家、极端负载和mask边界。",
        "limit": "公开decode API不能证明正式预训练采用该路径。",
        "evidence": [
          {
            "sourceId": "deepseek-deepgemm",
            "locator": "README.md upstream L86–90 / Grouped GEMMs masked"
          }
        ]
      }
    ],
    "reviewedSections": [
      "README.md upstream L80–82 / Grouped GEMMs contiguous",
      "README.md upstream L84",
      "README.md upstream L86–90 / Grouped GEMMs masked"
    ],
    "remainingQuestions": [
      "冻结快照的SM/CUDA要求属于该版本；未把新内核追溯为历史生产训练。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码README；无多GPU执行。"
  },
  {
    "sourceId": "deepseek-flashmla",
    "chapterIds": [
      "systems",
      "recipes"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "precision",
      "systems",
      "context"
    ],
    "problem": "注意力内核版本升级怎样改变支持硬件和KV ABI？",
    "mechanism": "版本化缓存格式、稀疏索引与融合前后处理。",
    "details": [
      {
        "topic": "明确破坏兼容",
        "content": "2026-09-30版移除Hopper及V3/V3.2/V4.0支持并更改FP8/FP4 KV格式；旧模型需切历史commit。",
        "whyItMatters": "不能拿当前README给旧模型部署或倒推训练栈。",
        "scope": "冻结官方代码快照。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-flashmla",
            "locator": "README.md upstream L3；L25–27 / Breaking change"
          }
        ]
      },
      {
        "topic": "融合有权重变换前提",
        "content": "融合Q-norm、Q-RoPE、attention、O-RoPE与FP8 cast；Q-norm仅V4需要，CUDA需预先permute q_b_proj/wv_proj权重。",
        "whyItMatters": "融合收益需要正确的权重布局迁移。",
        "scope": "冻结官方代码快照。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-flashmla",
            "locator": "README.md upstream L43–49 / Fused kernel"
          }
        ]
      },
      {
        "topic": "缓存格式即接口",
        "content": "V4.1 FP8每token528 bytes含512数据+16 scales；FP4为288 bytes且仅可用于extra_k_cache，decode不接受BF16 KV。",
        "whyItMatters": "主KV和额外压缩KV有不同精度约束。",
        "scope": "冻结官方代码快照。",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deepseek-flashmla",
            "locator": "README.md upstream L142–151 / FP8 FP4 KV Cache Format"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "缓存ABI与模型版本一起锁定",
        "whenToUse": "升级FlashMLA服务时",
        "howToApply": "固定模型、commit、GPU、CUDA、cache格式与权重预变换。",
        "howToCheck": "对比参考attention输出、长上下文与MTP路径。",
        "limit": "新快照不支持旧Hopper，不能仅pip升级。",
        "evidence": [
          {
            "sourceId": "deepseek-flashmla",
            "locator": "README.md upstream L3；L25–27 / Breaking change"
          }
        ]
      },
      {
        "idea": "测融合前后完整调用链",
        "whenToUse": "合并小算子降低服务开销时",
        "howToApply": "包括权重转换、量化scale和cache读写，分别测prefill/decode。",
        "howToCheck": "检查数值误差、寄存器spill和总延迟。",
        "limit": "该库以推理为主，dense backward存在不证明生产预训练用它。",
        "evidence": [
          {
            "sourceId": "deepseek-flashmla",
            "locator": "README.md upstream L43–49 / Fused kernel"
          }
        ]
      }
    ],
    "reviewedSections": [
      "README.md upstream L3；L25–27 / Breaking change",
      "README.md upstream L43–49 / Fused kernel",
      "README.md upstream L142–151 / FP8 FP4 KV Cache Format"
    ],
    "remainingQuestions": [
      "仅审查冻结README列出的版本与KV约束；不将推理kernel性能转写成预训练效率。"
    ],
    "coverageNote": "逐项核对冻结正文的所列位置；补充机制、对照与迁移建议，不声称覆盖参考文献、所有附录或未公开生产配置。冻结官方代码快照。"
  }
]
