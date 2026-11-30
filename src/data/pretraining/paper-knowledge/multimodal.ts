import type { PaperKnowledge } from './types'

export const papers: PaperKnowledge[] = [
  {
    "sourceId": "vit",
    "chapterIds": [
      "vision",
      "architecture",
      "data"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "data",
      "evaluation"
    ],
    "problem": "如何把成熟的序列 Transformer 用于图像，且验证它对数据规模的依赖。",
    "mechanism": "将固定图像块线性投影为 token，按分类目标学习全局表示。",
    "details": [
      {
        "topic": "块序列与分类头",
        "content": "N=HW/P² 个图像块经过线性映射，加可学习一维位置嵌入和 class token；预训练分类头为单隐层 MLP。",
        "whyItMatters": "块大小同时改变分辨率信息与注意力序列长度。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "vit",
            "locator": "§3.1 Vision Transformer",
            "page": 3
          }
        ]
      },
      {
        "topic": "跨分辨率迁移",
        "content": "微调替换为零初始化 D×K 分类层；保持块大小，用二维插值调整原有位置嵌入。",
        "whyItMatters": "改变输入分辨率并非只修改图片 resize。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "vit",
            "locator": "§3.2 Fine-tuning and Higher Resolution",
            "page": 4
          }
        ]
      },
      {
        "topic": "数据规模对照",
        "content": "对照 ImageNet 1.3M、ImageNet-21k 14M、JFT 303M；下游测试集与预训练数据去重。",
        "whyItMatters": "较大模型的收益受数据量和污染控制影响。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "vit",
            "locator": "§4.1 Setup；§4.3 Pre-training Data Requirements",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把分辨率改动换算成序列预算",
        "whenToUse": "要提高 OCR 或小物体辨识时",
        "howToApply": "固定 patch 大小，先计算 N 与注意力开销，再插值位置参数并小规模微调。",
        "howToCheck": "对照原分辨率与新分辨率的精度、峰值显存和每步时间。",
        "limit": "ViT 的绝对位置插值不能直接替代 RoPE 或动态分辨率模型的位置策略。",
        "evidence": [
          {
            "sourceId": "vit",
            "locator": "§3.2 Fine-tuning and Higher Resolution",
            "page": 4
          }
        ]
      },
      {
        "idea": "架构比较要跨数据规模",
        "whenToUse": "准备以小数据实验淘汰架构时",
        "howToApply": "用同一清洗和下游评估在至少两个数据量下比较模型规模曲线。",
        "howToCheck": "检查大模型收益是否随数据增长才出现，并审计测试重叠。",
        "limit": "论文并未证明任意无卷积架构在小数据上都有效。",
        "evidence": [
          {
            "sourceId": "vit",
            "locator": "§4.1 Setup；§4.3 Pre-training Data Requirements",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1 Vision Transformer",
      "§3.2 Fine-tuning and Higher Resolution",
      "§4.1 Setup；§4.3 Pre-training Data Requirements"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "mae",
    "chapterIds": [
      "vision",
      "objectives",
      "architecture"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "optimization",
      "evaluation"
    ],
    "problem": "如何在图像冗余很高时构造既困难又省算力的自监督任务。",
    "mechanism": "仅编码可见块，用轻量解码器从可见表示和 mask token 重建遮挡像素。",
    "details": [
      {
        "topic": "高比例随机遮挡",
        "content": "随机遮挡 75% 图像块；重型编码器只处理剩余 25%，mask token 在解码器才加入。",
        "whyItMatters": "省掉编码器的无效 token 计算。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mae",
            "locator": "§3 Approach：Masking；Encoder",
            "page": 3
          }
        ]
      },
      {
        "topic": "目标位置与归一化",
        "content": "MSE 只在遮挡块计算；逐块像素均值和标准差归一化目标在实验中改善表示。",
        "whyItMatters": "可见位置与计分位置不同，目标尺度影响任务。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mae",
            "locator": "§3 Reconstruction target",
            "page": 4
          }
        ]
      },
      {
        "topic": "解码器成本对照",
        "content": "默认解码器 8 层、宽 512；约为 ViT-L 每 token FLOPs 的 9%；Table 1 对比解码深度和线性探测/微调。",
        "whyItMatters": "重建头容量会改变表示性质与总训练成本。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mae",
            "locator": "Table 1；Decoder design",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先从重型网络移除被遮挡输入",
        "whenToUse": "稀疏可见输入的重建预训练",
        "howToApply": "把可见 token gather 后送入编码器，解码时再 restore 索引补 mask token。",
        "howToCheck": "核对位置恢复和遮挡损失，按实测端到端吞吐比较全长编码。",
        "limit": "只在允许编码器跳过输入的架构成立；解码器仍处理完整序列。",
        "evidence": [
          {
            "sourceId": "mae",
            "locator": "§3 Approach：Masking；Encoder",
            "page": 3
          }
        ]
      },
      {
        "idea": "同时评估线性探测与可调表示",
        "whenToUse": "重建质量好却下游结果不稳时",
        "howToApply": "分别比较原始/归一化目标以及不同解码器深度，保持编码器与训练预算一致。",
        "howToCheck": "同时记录重建损失、linear probe 和完整微调结果。",
        "limit": "像素重建损失更低不保证语义线性可分性更好。",
        "evidence": [
          {
            "sourceId": "mae",
            "locator": "Table 1；Decoder design",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3 Approach：Masking；Encoder",
      "§3 Reconstruction target",
      "Table 1；Decoder design"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "dinov2",
    "chapterIds": [
      "vision",
      "data",
      "objectives"
    ],
    "organizations": [],
    "domains": [
      "data",
      "architecture",
      "stability"
    ],
    "problem": "如何从无文字的大规模图像学习可用于全局和密集任务的表示。",
    "mechanism": "自动检索整理数据，联合图像级 DINO、块级 iBOT 和特征分散正则。",
    "details": [
      {
        "topic": "视觉检索数据整理",
        "content": "LVD-142M 从未整理图像池按已整理数据集的近邻检索构建；流程不依赖文本元数据。",
        "whyItMatters": "数据整理可以依靠已有视觉表示。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dinov2",
            "locator": "§3 Data Processing",
            "page": 4
          }
        ]
      },
      {
        "topic": "双层级自蒸馏",
        "content": "图像级目标对齐不同裁剪的 class token；块级目标让遮挡 student 匹配未遮挡 teacher 对应位置；teacher 由 EMA 更新。",
        "whyItMatters": "全局语义与局部密集信息有不同监督路径。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dinov2",
            "locator": "§4 Image-level objective；Patch-level objective",
            "page": 5
          }
        ]
      },
      {
        "topic": "防坍塌与末期分辨率",
        "content": "teacher 使用 3 次 Sinkhorn-Knopp 迭代；KoLeo 在 L2 归一化表示的近邻距离上鼓励分散；末期短阶段升至 518×518。",
        "whyItMatters": "均衡目标和高分辨率阶段承担不同作用。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dinov2",
            "locator": "§4 Sinkhorn-Knopp；KoLeo；Adapting the resolution",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按下游粒度设计自监督目标",
        "whenToUse": "编码器还要支持分割或深度估计",
        "howToApply": "同时设置全局对齐与局部遮挡预测，检查 teacher/student 对应位置。",
        "howToCheck": "分别评估分类和密集任务，并监测表示方差及近邻分布。",
        "limit": "多个损失的梯度权重与稳定性仍需本地消融。",
        "evidence": [
          {
            "sourceId": "dinov2",
            "locator": "§4 Image-level objective；Patch-level objective",
            "page": 5
          }
        ]
      },
      {
        "idea": "把高分辨率放在后期进行成本对照",
        "whenToUse": "密集任务受低分辨率限制",
        "howToApply": "先在低分辨率训练，再追加短高分辨率阶段，与全程高分辨率等成本比较。",
        "howToCheck": "记录小物体/边界指标与累计 FLOPs。",
        "limit": "518×518 是本论文设置，不能作为所有编码器的通用最优值。",
        "evidence": [
          {
            "sourceId": "dinov2",
            "locator": "§4 Sinkhorn-Knopp；KoLeo；Adapting the resolution",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3 Data Processing",
      "§4 Image-level objective；Patch-level objective",
      "§4 Sinkhorn-Knopp；KoLeo；Adapting the resolution"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "clip",
    "chapterIds": [
      "vision",
      "objectives",
      "evaluation"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "architecture",
      "data",
      "evaluation"
    ],
    "problem": "如何让自然语言标签替代固定类别标注并支持零样本迁移。",
    "mechanism": "双编码器对批内图文相似度做双向分类。",
    "details": [
      {
        "topic": "成对识别目标",
        "content": "N 个正对构成 N×N 相似度矩阵，最大化对角匹配；图到文和文到图交叉熵取平均。",
        "whyItMatters": "同批其他样本提供负对，损失与批组成相连。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "clip",
            "locator": "§2.3 Selecting an Efficient Pre-Training Method",
            "page": 4
          }
        ]
      },
      {
        "topic": "预算与通信",
        "content": "400M 图文对，模型训练 32 epochs，batch 32,768；相似度计算分片到各 GPU。",
        "whyItMatters": "训练开销包含负对矩阵和跨卡特征。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "clip",
            "locator": "§2.5 Training",
            "page": 5
          }
        ]
      },
      {
        "topic": "零样本分类构造",
        "content": "类别文字经过提示模板由文本编码器编码，图像与类别嵌入比较；分类器可预先缓存。",
        "whyItMatters": "评估提示本身成为模型使用协议。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "clip",
            "locator": "§3.1.2 Using CLIP for Zero-Shot Transfer",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把负样本分布作为训练配方的一部分",
        "whenToUse": "训练图文检索编码器",
        "howToApply": "记录全局 batch、跨卡聚合与重复/近义图文，固定这些设置再比较架构。",
        "howToCheck": "在相同候选池测双向 Recall，同时查看假负例。",
        "limit": "批内其他图像并不总是语义负例，扩 batch 不能自动解决噪声。",
        "evidence": [
          {
            "sourceId": "clip",
            "locator": "§2.3 Selecting an Efficient Pre-Training Method",
            "page": 4
          }
        ]
      },
      {
        "idea": "版本化零样本标签和提示",
        "whenToUse": "比较多个视觉基座时",
        "howToApply": "保存类名、提示模板、模板集成及文本特征缓存版本。",
        "howToCheck": "同一模型更换模板做敏感性检查，并保持测试集不参与模板调优。",
        "limit": "零样本类别识别不能代表自由生成或细粒度定位能力。",
        "evidence": [
          {
            "sourceId": "clip",
            "locator": "§3.1.2 Using CLIP for Zero-Shot Transfer",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.3 Selecting an Efficient Pre-Training Method",
      "§2.5 Training",
      "§3.1.2 Using CLIP for Zero-Shot Transfer"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "align",
    "chapterIds": [
      "vision",
      "data",
      "objectives"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "data",
      "architecture",
      "systems"
    ],
    "problem": "图文配对噪声很大时，能否通过规模得到可迁移表示。",
    "mechanism": "对轻量过滤后的海量 alt-text 配对训练图文双编码器。",
    "details": [
      {
        "topic": "配对规模与过滤",
        "content": "使用约 1.8B 噪声图文对；图像过滤包括短边大于 200 像素，文本施加频次和长度等简单规则。",
        "whyItMatters": "放宽语义过滤并不等于完全不清洗。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "align",
            "locator": "§3 A Large-Scale Noisy Image-Text Dataset",
            "page": 3
          }
        ]
      },
      {
        "topic": "损失尺度",
        "content": "L2 归一化图文嵌入，双向归一化 softmax 目标，温度与模型一起学习。",
        "whyItMatters": "向量尺度约束后，温度仍控制梯度锐度。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "align",
            "locator": "§4.1 Pre-training on Noisy Image-Text Pairs",
            "page": 3
          }
        ]
      },
      {
        "topic": "有效负样本批次",
        "content": "1024 TPUv3 cores，每核 16 个正对，全局有效 batch 16,384；跨核拼接特征形成负对。",
        "whyItMatters": "有效负对数依赖通信拓扑和聚合逻辑。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "align",
            "locator": "§5 Experiments and Results",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把噪声容忍建立在明确过滤上",
        "whenToUse": "扩充网页弱监督配对数据",
        "howToApply": "区分损坏/重复/无信息样本的规则过滤与昂贵语义筛选，再做保留率与质量曲线。",
        "howToCheck": "比较等训练步与等有效样本预算的检索表现。",
        "limit": "论文结果依靠其数据规模，不证明小数据可以容忍同等噪声。",
        "evidence": [
          {
            "sourceId": "align",
            "locator": "§3 A Large-Scale Noisy Image-Text Dataset",
            "page": 3
          }
        ]
      },
      {
        "idea": "核对全局负对而非只看每卡 batch",
        "whenToUse": "迁移双编码器到不同设备数",
        "howToApply": "记录每核配对数、聚合范围、反向传播路径和温度。",
        "howToCheck": "检查世界大小变化后负对矩阵与梯度是否仍一致。",
        "limit": "梯度累积并不天然等价于同时拥有更大的对比负样本池。",
        "evidence": [
          {
            "sourceId": "align",
            "locator": "§5 Experiments and Results",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3 A Large-Scale Noisy Image-Text Dataset",
      "§4.1 Pre-training on Noisy Image-Text Pairs",
      "§5 Experiments and Results"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "siglip",
    "chapterIds": [
      "vision",
      "objectives",
      "systems"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "systems",
      "optimization"
    ],
    "problem": "如何减少图文 softmax 全局归一化的内存与通信约束。",
    "mechanism": "对每个正负图文对独立使用带可学习尺度和偏置的 sigmoid 二元损失。",
    "details": [
      {
        "topic": "成对目标",
        "content": "logits 为归一化嵌入点积乘 exp(t′) 加 bias；对角标签 +1，其他 -1，log-sigmoid 总和除以 batch n。",
        "whyItMatters": "正负数量不平衡进入偏置和损失归约。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip",
            "locator": "Algorithm 1",
            "page": 2
          }
        ]
      },
      {
        "topic": "偏置初始化",
        "content": "bias 引入以补偿大量负对；论文实际将 t′ 初始化为 log 10、bias b 初始化为 −10，并对初始化做消融。",
        "whyItMatters": "开始训练时不应让所有负对贡献过大的梯度。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip",
            "locator": "§3 Sigmoid Loss：Bias term",
            "page": 3
          }
        ]
      },
      {
        "topic": "批次收益边界",
        "content": "batch 小于 16k 时 sigmoid 优于 softmax，随 batch 增长差距缩小；论文推到百万 batch 后认为收益递减，约 32k 已足够。",
        "whyItMatters": "高吞吐未必值得持续扩大负对池。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip",
            "locator": "Abstract：batch size diminishing returns",
            "page": 1
          },
          {
            "sourceId": "siglip",
            "locator": "§2 Overview：small-batch comparison",
            "page": 2
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用可分解损失分块计算负对",
        "whenToUse": "相似度矩阵成为显存瓶颈",
        "howToApply": "按设备或块流式计算 sigmoid 损失并保持原始 n 的归约口径。",
        "howToCheck": "小矩阵逐元素比较全量与分块损失及梯度，再测峰值内存。",
        "limit": "可分解不代表零通信；仍需取得相应远端嵌入。",
        "evidence": [
          {
            "sourceId": "siglip",
            "locator": "Algorithm 1",
            "page": 2
          }
        ]
      },
      {
        "idea": "初始化要考虑正负先验",
        "whenToUse": "一个正对对应许多负对",
        "howToApply": "从论文 t′=log 10、b=−10 设置启动，分别监测正负损失与 logit 分布；如果配对构造改变，再受控调试初值。",
        "howToCheck": "固定其他设置比较启动阶段正负梯度贡献、logit 分布与收敛速度。",
        "limit": "论文的初始化是图文批内配对条件下的选择，不能照搬类别严重不同的任务。",
        "evidence": [
          {
            "sourceId": "siglip",
            "locator": "§3 Sigmoid Loss：Bias term",
            "page": 3
          }
        ]
      }
    ],
    "reviewedSections": [
      "Algorithm 1",
      "§3 Sigmoid Loss：Bias term",
      "§2 Overview：batch size comparison"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "siglip2",
    "chapterIds": [
      "vision",
      "objectives",
      "multimodal-recipes"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "data",
      "context"
    ],
    "problem": "如何让对比编码器同时保留语义、定位和密集特征。",
    "mechanism": "保留 sigmoid 图文目标，叠加 caption、局部描述、自蒸馏与遮挡预测并支持 NaFlex。",
    "details": [
      {
        "topic": "辅助监督的分期",
        "content": "sigmoid 贯穿训练；自蒸馏和遮挡预测在最后 20% 训练加入，图示同时列出全局/密集 caption 和 referring expressions。",
        "whyItMatters": "混合目标的加入时间是配方组成部分。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip2",
            "locator": "Figure 1；§2 Training recipe",
            "page": 2
          }
        ]
      },
      {
        "topic": "架构兼容边界",
        "content": "沿用 SigLIP 架构以便替换权重，但 tokenizer 变成多语言，需一起替换。",
        "whyItMatters": "仅替换图像权重不能代表整套迁移。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip2",
            "locator": "§1 Contributions：Backward compatibility",
            "page": 2
          }
        ]
      },
      {
        "topic": "可变形状模型",
        "content": "NaFlex 变体支持原生纵横比和多分辨率；不是每个固定分辨率变体都自动具备该能力。",
        "whyItMatters": "文档与长宽极端图像应单独检查输入表示。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip2",
            "locator": "§1 Native aspect ratio and variable resolution",
            "page": 2
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "在末期增加局部目标做收益归因",
        "whenToUse": "全局检索好但定位差",
        "howToApply": "在同一对比基座上追加局部/遮挡任务，并保留只有对比目标的等成本续训对照。",
        "howToCheck": "同时测检索、定位、分割以及原有任务回归。",
        "limit": "多个辅助损失合并收益不能证明其中任一项单独有效。",
        "evidence": [
          {
            "sourceId": "siglip2",
            "locator": "Figure 1；§2 Training recipe",
            "page": 2
          }
        ]
      },
      {
        "idea": "把输入形状与 tokenizer 一起纳入迁移",
        "whenToUse": "替换已有 VLM 的视觉编码器",
        "howToApply": "明确固定分辨率或 NaFlex checkpoint，升级配套 tokenizer 和预处理并检查接口。",
        "howToCheck": "以文档、宽图和多语言文字分别做回归。",
        "limit": "兼容架构不保证特征分布和项目下游桥接器无需适配。",
        "evidence": [
          {
            "sourceId": "siglip2",
            "locator": "§1 Native aspect ratio and variable resolution",
            "page": 2
          }
        ]
      }
    ],
    "reviewedSections": [
      "Figure 1；§2 Training recipe",
      "§1 Contributions：Backward compatibility",
      "§1 Native aspect ratio and variable resolution"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "flamingo",
    "chapterIds": [
      "bridges",
      "vision",
      "multimodal-recipes"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "data",
      "stability"
    ],
    "problem": "如何保留大语言模型能力并支持交错图文的少样本条件学习。",
    "mechanism": "冻结视觉与语言骨干，用 Perceiver Resampler 和门控交叉注意力接入视觉。",
    "details": [
      {
        "topic": "固定视觉瓶颈",
        "content": "Resampler 把变长图像/视频特征变为 64 个输出，用可学习 latent queries 交叉注意视觉特征。",
        "whyItMatters": "压缩数控制每个图像的跨模态成本。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flamingo",
            "locator": "§2.1 Visual processing and the Perceiver Resampler",
            "page": 5
          }
        ]
      },
      {
        "topic": "零初始化门控",
        "content": "新插入交叉注意力和 dense 分支分别乘 tanh(alpha)，alpha 初始为 0，使初始行为保留冻结语言模型。",
        "whyItMatters": "增加模态时避免随机分支立即扰乱原模型。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flamingo",
            "locator": "Figure 4；§2.2 Conditioning frozen language models",
            "page": 5
          }
        ]
      },
      {
        "topic": "交错样本构造",
        "content": "M3W 来自约 43M 网页，依据 DOM 保留图文位置；采样 256 文本 token 子序列且最多取前 5 张图像。",
        "whyItMatters": "交错多图能力与训练中的布局和样本截断相关。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flamingo",
            "locator": "§2.3 M3W",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "新条件分支从原模型行为启动",
        "whenToUse": "向成熟模型加入新模态",
        "howToApply": "冻结基座并将残差条件分支门控初始化为零，逐步观察门值与梯度。",
        "howToCheck": "记录无图语言回归、训练稳定性和新模态收益，并与非零门控对照。",
        "limit": "零门控可能短暂阻断支路内部梯度；需要检查启动动态。",
        "evidence": [
          {
            "sourceId": "flamingo",
            "locator": "Figure 4；§2.2 Conditioning frozen language models",
            "page": 5
          }
        ]
      },
      {
        "idea": "在数据中保留多模态布局",
        "whenToUse": "期望模型处理交错多图上下文",
        "howToApply": "从文档结构生成模态边界与相对顺序，显式记录超长文本和多图截断。",
        "howToCheck": "对照单图配对和交错数据，评估图像指代及多图少样本任务。",
        "limit": "网页结构不能自动保证相邻文字准确描述该图。",
        "evidence": [
          {
            "sourceId": "flamingo",
            "locator": "§2.3 M3W",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Visual processing and the Perceiver Resampler",
      "Figure 4；§2.2 Conditioning frozen language models",
      "§2.3 M3W"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "blip2",
    "chapterIds": [
      "bridges",
      "vision",
      "objectives"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "optimization",
      "precision"
    ],
    "problem": "如何用少量可训练模块桥接冻结视觉模型与冻结 LLM。",
    "mechanism": "Q-Former 先学习图文表示，再将查询输出投影成 LLM 的视觉前缀。",
    "details": [
      {
        "topic": "查询瓶颈",
        "content": "使用 32 个可学习 query，每个 768 维；例如把 ViT-L/14 的 257×1024 特征压为 32×768。",
        "whyItMatters": "可控瓶颈限制送入语言模型的视觉序列。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "blip2",
            "locator": "§3.1 Q-Former",
            "page": 3
          }
        ]
      },
      {
        "topic": "第一阶段三目标与掩码",
        "content": "联合图文对比、图像条件文本生成、图文匹配；分别使用不同 query/text 可见性掩码。",
        "whyItMatters": "同一个模块借助掩码切换表示和生成任务。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "blip2",
            "locator": "Figure 2；§3.2 Representation Learning",
            "page": 3
          }
        ]
      },
      {
        "topic": "第二阶段冻结边界",
        "content": "Q-Former 输出经全连接层输入冻结 LLM；decoder-only 使用条件语言建模，encoder-decoder 使用 prefix LM。",
        "whyItMatters": "更换 LLM 类型会改变目标与数据分割。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "blip2",
            "locator": "Figure 3；§3.3 Generative Learning",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "桥接器先学语义再学语言接口",
        "whenToUse": "冻结编码器和 LLM 的连接难收敛",
        "howToApply": "先用对比/匹配/生成训练视觉查询，再接入语言输出阶段。",
        "howToCheck": "比较跳过第一阶段与完整流程的零样本 VQA 和收敛曲线。",
        "limit": "论文的两阶段优势依赖所选骨干和数据，不能保证所有桥接器都需如此。",
        "evidence": [
          {
            "sourceId": "blip2",
            "locator": "Figure 2；§3.2 Representation Learning",
            "page": 3
          }
        ]
      },
      {
        "idea": "为每个目标单独画可见性矩阵",
        "whenToUse": "同一网络混用匹配与生成任务",
        "howToApply": "分别列出 query→text 和 text→query 允许访问的位置，再实现 attention mask。",
        "howToCheck": "用极小样本检查目标文本是否通过查询发生泄漏。",
        "limit": "冻结语言模型节约参数梯度，不消除前向和跨模块反传成本。",
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 3,
            "locator": "§3.2 / Figure 2 · objective-specific attention masks"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1 Q-Former",
      "Figure 2；§3.2 Representation Learning",
      "Figure 3；§3.3 Generative Learning"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "llava",
    "chapterIds": [
      "bridges",
      "vision",
      "overview"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "data",
      "evaluation"
    ],
    "problem": "如何用自动生成指令把已有视觉和语言模型变为可交互助手。",
    "mechanism": "先对齐线性投影，再在视觉指令样本上更新投影和语言模型。",
    "details": [
      {
        "topic": "视觉投影接口",
        "content": "CLIP ViT-L/14 网格特征通过一个可训练线性矩阵映射到 Vicuna 的词嵌入维度。",
        "whyItMatters": "视觉能力与语言接口能分模块追溯。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llava",
            "locator": "§4.1 Architecture",
            "page": 4
          }
        ]
      },
      {
        "topic": "对齐阶段",
        "content": "过滤 CC3M 得到 595K 图文对；视觉编码器和 LLM 均冻结，仅训练投影 W，答案为原 caption。",
        "whyItMatters": "这一阶段的监督与后续指令调优不同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llava",
            "locator": "§4.2 Stage 1：Pre-training for Feature Alignment",
            "page": 5
          }
        ]
      },
      {
        "topic": "指令阶段与数据组成",
        "content": "158K 合成指令包括 58K 对话、23K 详细描述和 77K 复杂推理；第二阶段仍冻结视觉骨干，更新投影和 LLM。",
        "whyItMatters": "所谓 end-to-end 在这里并不含视觉编码器。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llava",
            "locator": "§3 GPT-assisted data generation；§4.2 Stage 2",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "记录训练阶段的模块更新集合",
        "whenToUse": "报告包含预训练和指令微调时",
        "howToApply": "给每阶段登记父 checkpoint、数据、监督位置以及可训练参数 W/LLM/视觉骨干。",
        "howToCheck": "检查 optimizer 参数集合，评估阶段一和阶段二各自 checkpoint。",
        "limit": "最终聊天表现不能单独归因于视觉对齐阶段。",
        "evidence": [
          {
            "sourceId": "llava",
            "locator": "§4.2 Stage 1：Pre-training for Feature Alignment",
            "page": 5
          }
        ]
      },
      {
        "idea": "按能力类型审计合成指令",
        "whenToUse": "使用强模型合成多模态训练样本",
        "howToApply": "把对话、描述、推理分开采样，并人工抽检图片依据是否支持答案。",
        "howToCheck": "按类型评估和做去除某类型数据的消融。",
        "limit": "文字化框与 caption 未必保留所有视觉细节，合成答案仍可能幻觉。",
        "evidence": [
          {
            "sourceId": "llava",
            "locator": "§3 GPT-assisted data generation；§4.2 Stage 2",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4.1 Architecture",
      "§4.2 Stage 1：Pre-training for Feature Alignment",
      "§3 GPT-assisted data generation；§4.2 Stage 2"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "whisper",
    "chapterIds": [
      "audio",
      "objectives",
      "data"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "data",
      "architecture",
      "evaluation"
    ],
    "problem": "如何从大量弱监督音频学习跨数据集稳健识别，而非依赖单一基准微调。",
    "mechanism": "编码器解码器统一建模语言、任务、时间戳与文字序列。",
    "details": [
      {
        "topic": "弱监督及切片",
        "content": "680,000 小时多语言多任务监督；音频切成 30 秒并匹配相应转录，无语音段也按下采样概率进入训练。",
        "whyItMatters": "样本切割、非语音覆盖属于数据策略。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "whisper",
            "locator": "§2.1 Data Processing",
            "page": 2
          }
        ]
      },
      {
        "topic": "声学输入单位",
        "content": "16kHz 输入，80 通道 log-Mel，25ms 窗/10ms 步幅；两层卷积中第二层 stride=2。",
        "whyItMatters": "帧率到编码器 token 的换算决定长度成本。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "whisper",
            "locator": "§2.2 Model",
            "page": 3
          }
        ]
      },
      {
        "topic": "控制 token 与损失",
        "content": "语言、transcribe/translate、时间戳开关和 nospeech 都表示为 token；只屏蔽 previous context 文本的损失，其余目标需预测。",
        "whyItMatters": "提示上下文可见性与标签计分位置要分开。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "whisper",
            "locator": "§2.3 Multitask Format",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把任务协议放进可审计序列",
        "whenToUse": "同一语音模型承担识别、翻译、VAD",
        "howToApply": "定义控制 token、输出格式和每位置 loss mask，保留自然空音频。",
        "howToCheck": "人工解码一批完整目标，分别测非语音误触发、WER 和翻译质量。",
        "limit": "控制 token 不能补救训练中缺失的任务覆盖。",
        "evidence": [
          {
            "sourceId": "whisper",
            "locator": "§2.3 Multitask Format",
            "page": 3
          }
        ]
      },
      {
        "idea": "跨域评估比单一基准调优更能检验稳健性",
        "whenToUse": "构建大规模弱监督语音基座",
        "howToApply": "保留多个域作为完全不微调的测试集，记录过滤和切片规则。",
        "howToCheck": "比较每域零样本 WER 及噪声条件，审计训练重叠。",
        "limit": "弱监督错误仍可能系统性偏向某些语言与说话者。",
        "evidence": [
          {
            "sourceId": "whisper",
            "locator": "§2.1 Data Processing",
            "page": 2
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Data Processing",
      "§2.2 Model",
      "§2.3 Multitask Format"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "wav2vec2",
    "chapterIds": [
      "audio",
      "objectives"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "data",
      "optimization"
    ],
    "problem": "缺少转录时怎样从连续语音学习可供 ASR 微调的表示。",
    "mechanism": "对卷积潜在帧遮挡，context 网络识别对应的量化目标并正则码本使用。",
    "details": [
      {
        "topic": "遮挡单位",
        "content": "潜在时间步以 p=0.065 选起点，连续遮挡 M=10 步，重叠后约 49% 帧被遮挡。",
        "whyItMatters": "起点概率并非最终遮挡比例。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "locator": "§4.2 Pre-training：Masking",
            "page": 4
          }
        ]
      },
      {
        "topic": "对比目标",
        "content": "每个遮挡位置从真实量化表示和同一 utterance 其他遮挡位置采样的 distractors 中辨认真目标。",
        "whyItMatters": "负例位置分布影响模型需辨别的信息。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "locator": "§3.2 Contrastive Loss",
            "page": 3
          }
        ]
      },
      {
        "topic": "码本多样性",
        "content": "训练目标 L=Lm+αLd；Ld 通过批上平均码本概率的熵鼓励使用不同 entry。",
        "whyItMatters": "离散目标自身也要避免塌缩。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "locator": "§3.2 Diversity Loss",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "区分遮挡采样概率与实际覆盖率",
        "whenToUse": "复现 span masking",
        "howToApply": "按真实长度运行遮挡采样器，记录重叠合并后的比例与 span 长度分布。",
        "howToCheck": "用短序列边界和长序列统计验证，而非直接把 p×M 当比例。",
        "limit": "语音时间相关性不同于文字；不能照搬到任意模态。",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "locator": "§4.2 Pre-training：Masking",
            "page": 4
          }
        ]
      },
      {
        "idea": "离散目标训练同时监测码本利用",
        "whenToUse": "学习量化表示时",
        "howToApply": "分别记录对比损失与各码本熵，调节 diversity 项并分析死码。",
        "howToCheck": "比较码本有效大小与下游低标注 WER，而非只看训练损失。",
        "limit": "更均匀不必然更有语义；正则过强可能破坏有效分布。",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "locator": "§3.2 Diversity Loss",
            "page": 3
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4.2 Pre-training：Masking",
      "§3.2 Contrastive Loss",
      "§3.2 Diversity Loss"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "hubert",
    "chapterIds": [
      "audio",
      "objectives"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "data",
      "evaluation"
    ],
    "problem": "如何在没有音素标注时获得足够稳定的离散语音学习目标。",
    "mechanism": "离线聚类生成伪标签，只在遮挡上下文预测它们，并迭代刷新标签。",
    "details": [
      {
        "topic": "第一轮目标",
        "content": "以 39 维 MFCC（13 维加一二阶差分）做 100 类 k-means。",
        "whyItMatters": "目标可以来自简单特征，无需先有强识别系统。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hubert",
            "locator": "§III-B Training Details：Target Generation",
            "page": 4
          }
        ]
      },
      {
        "topic": "迭代再聚类",
        "content": "后续轮用前一轮未微调 HuBERT 中间层表示，聚为 500 类；拟合聚类随机抽 10% 数据。",
        "whyItMatters": "teacher 的检查点阶段和拟合数据量可影响标签。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hubert",
            "locator": "§III-B Target Generation",
            "page": 4
          }
        ]
      },
      {
        "topic": "遮挡位置目标",
        "content": "α=1 时只对 masked timesteps 计算预测损失，迫使从未遮挡声学与时间结构推断标签；α=0 模仿非遮挡聚类。",
        "whyItMatters": "目标是否遮挡决定模型能否走直接复制捷径。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hubert",
            "locator": "§II-B Masked Prediction",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先保证伪标签一致性再追求精确音素",
        "whenToUse": "无监督音频标签难获得",
        "howToApply": "以简单聚类启动，保存特征/聚类种子/版本，再用预训练中间层刷新。",
        "howToCheck": "比较标签稳定性、聚类纯度和低标注微调 WER。",
        "limit": "聚类 ID 没有天然语言学解释，不能称为真实音素。",
        "evidence": [
          {
            "sourceId": "hubert",
            "locator": "§III-B Training Details：Target Generation",
            "page": 4
          }
        ]
      },
      {
        "idea": "通过遮挡阻止复制伪标签",
        "whenToUse": "伪目标可从局部输入直接获得",
        "howToApply": "把主要预测损失放在遮挡区域，并做仅非遮挡预测的对照。",
        "howToCheck": "观察相同标签质量下上下文预测的迁移收益。",
        "limit": "遮挡率与时间跨度仍需适合本地语料，不能假定越高越好。",
        "evidence": [
          {
            "sourceId": "hubert",
            "locator": "§II-B Masked Prediction",
            "page": 3
          }
        ]
      }
    ],
    "reviewedSections": [
      "§III-B Training Details：Target Generation",
      "§III-B Target Generation",
      "§II-B Masked Prediction"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "encodec",
    "chapterIds": [
      "speech",
      "audio",
      "objectives"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "optimization",
      "evaluation"
    ],
    "problem": "如何在低码率下重建主观音质良好的语音和音乐。",
    "mechanism": "卷积自编码器结合 residual vector quantization、重建与对抗感知目标。",
    "details": [
      {
        "topic": "离散码流",
        "content": "RVQ 对编码器连续输出逐级量化；commitment loss 施加于 encoder，可选小 Transformer 对量化序列做熵编码。",
        "whyItMatters": "语言模型压缩和音频表示学习是不同组件。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "encodec",
            "locator": "Figure 1；§1 Overview",
            "page": 2
          }
        ]
      },
      {
        "topic": "梯度比例平衡",
        "content": "loss balancer 将损失权重解释为输出端总体梯度的占比，减弱原始 loss 数值尺度对加权的影响。",
        "whyItMatters": "重建与对抗损失的原始量纲不同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "encodec",
            "locator": "Abstract；§3.4 Loss Balancer",
            "page": 1
          }
        ]
      },
      {
        "topic": "流式因果性",
        "content": "streamable 设置将 padding 放在时间前侧；移除跨时间统计的 layer norm，转置卷积保留待后续完成的状态。",
        "whyItMatters": "归一化与卷积 padding 都可能泄漏未来信息。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "encodec",
            "locator": "§3.1 Streamable and Non-streamable",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "以梯度贡献校准多目标",
        "whenToUse": "重建、感知与对抗损失尺度相差大",
        "howToApply": "在共享输出上测各损失梯度范数，再按目标占比加权并记录变化。",
        "howToCheck": "监测梯度占比和 MUSHRA 等听感评分，同时检查伪影。",
        "limit": "平衡梯度并不保证多目标方向一致，也不替代主观评估。",
        "evidence": [
          {
            "sourceId": "encodec",
            "locator": "Abstract；§3.4 Loss Balancer",
            "page": 1
          }
        ]
      },
      {
        "idea": "流式检查覆盖归一化和状态缓存",
        "whenToUse": "把离线音频模型改成实时",
        "howToApply": "逐层审计未来 padding、时间统计和转置卷积缓存。",
        "howToCheck": "逐块推理与整段因果推理做数值和接缝对照，记录首包延迟。",
        "limit": "非因果原 checkpoint 的质量不能直接迁移到因果执行。",
        "evidence": [
          {
            "sourceId": "encodec",
            "locator": "§3.1 Streamable and Non-streamable",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "Figure 1；§1 Overview",
      "Abstract；§3.4 Loss Balancer",
      "§3.1 Streamable and Non-streamable"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "audiopalm",
    "chapterIds": [
      "speech",
      "audio",
      "native"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "context",
      "evaluation"
    ],
    "problem": "如何把文字预训练知识迁移到听说和语音翻译。",
    "mechanism": "扩展文字 LLM 词表加入音频离散 token，以任务标记组织混合序列。",
    "details": [
      {
        "topic": "扩词表而非替换",
        "content": "保留文本 token 并加入语音 semantic token，扩展 embedding；其余 decoder-only 架构保持原样并从 PaLM/PaLM2 初始化。",
        "whyItMatters": "保留文本能力的结构路径清晰。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "locator": "Figure 1；§3 Model",
            "page": 4
          }
        ]
      },
      {
        "topic": "统一任务格式",
        "content": "文字和音频使用统一离散词表及任务 markup，覆盖 ASR、文字到语音和语音到语音翻译。",
        "whyItMatters": "相同 next-token 接口仍需明确输入输出方向。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "locator": "§1 Introduction",
            "page": 2
          }
        ]
      },
      {
        "topic": "语音渲染分工",
        "content": "模型产生音频 token，原始波形由后续 AudioLM stages 或 SoundStorm 还原。",
        "whyItMatters": "语言模型输出质量与声码器音质应拆开归因。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "locator": "Figure 1；§3.3 Audio decoding",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "扩展词表时保留原有模态通路",
        "whenToUse": "从文字 LLM 扩到离散音频",
        "howToApply": "保留原文本 ID 与 embedding 行，只新增音频行和任务边界，再混合训练。",
        "howToCheck": "检查原文字任务回归及跨模态翻译，分别评估初始化与随机模型。",
        "limit": "共享词表不代表音频 token 含有与文字相同的语义粒度。",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "locator": "Figure 1；§3 Model",
            "page": 4
          }
        ]
      },
      {
        "idea": "把语义生成与波形渲染分别验证",
        "whenToUse": "语音输出听感差或语义错",
        "howToApply": "保存中间离散序列，分别用固定 renderer 比较生成器、用固定 token 比较 renderer。",
        "howToCheck": "测文字内容正确率、说话者保持和主观自然度。",
        "limit": "解码器会影响可听结果，不能只凭语义 token loss 推断音质。",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "locator": "Figure 1；§3.3 Audio decoding",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "Figure 1；§3 Model",
      "§1 Introduction",
      "Figure 1；§3.3 Audio decoding"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "qwen2-audio",
    "chapterIds": [
      "audio",
      "overview",
      "multimodal-recipes"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "architecture",
      "data",
      "evaluation"
    ],
    "problem": "如何让同一音频理解模型处理声音分析与直接语音指令。",
    "mechanism": "音频编码器与 LLM 按下一文字 token 目标对齐，再经过 SFT 与 DPO。",
    "details": [
      {
        "topic": "音频条件文字目标",
        "content": "给定音频 a 和文字 x，最大化 Pθ(xt|x<t,a)；报告图示将预训练、SFT、DPO 分成三个阶段。",
        "whyItMatters": "音频理解训练并不自动意味着输出波形能力。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen2-audio",
            "locator": "§2 Methodology；Figure 2",
            "page": 3
          }
        ]
      },
      {
        "topic": "任务表达",
        "content": "预训练用自然语言 prompts 替代复杂分层标签；数据分布以 Figure 3 小时统计展示，本条不据图推测未核实总时数。",
        "whyItMatters": "任务协议改变与数据扩充应分开追踪。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen2-audio",
            "locator": "§2 Pre-training；Figure 3",
            "page": 3
          }
        ]
      },
      {
        "topic": "交互模式与后训练",
        "content": "SFT 联合训练 Audio Analysis 和 Voice Chat，无需不同 system prompt 切模式；DPO 是其后的偏好阶段。",
        "whyItMatters": "统一交互来自后训练，不能回填为基座预训练性质。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen2-audio",
            "locator": "§2 Supervised Fine-tuning；Direct Preference Optimization",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用自然语言统一任务提示但保持任务标识可追溯",
        "whenToUse": "音频任务标签体系复杂",
        "howToApply": "把标签映射为自然语言描述，保存映射表，并以未见过的提示措辞验证。",
        "howToCheck": "按 ASR、音乐、声音、指令分别测指标及提示敏感性。",
        "limit": "提示泛化不能证明所有无标注声音都被覆盖。",
        "evidence": [
          {
            "sourceId": "qwen2-audio",
            "locator": "§2 Pre-training；Figure 3",
            "page": 3
          }
        ]
      },
      {
        "idea": "将内容理解与指令执行拆开评估",
        "whenToUse": "音频同时含多人对话和用户命令",
        "howToApply": "建立有命令/无命令、文字命令/语音命令的成对测试，比较 SFT 前后。",
        "howToCheck": "检查模型能否区分转录目标与应执行的指令。",
        "limit": "这是音频理解与文本回答方案；不能把 Voice Chat 名称解释为完整双向语音生成。",
        "evidence": [
          {
            "sourceId": "qwen2-audio",
            "locator": "§2 Supervised Fine-tuning；Direct Preference Optimization",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2 Methodology；Figure 2",
      "§2 Pre-training；Figure 3",
      "§2 Supervised Fine-tuning；Direct Preference Optimization"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "qwen25-omni",
    "chapterIds": [
      "omni",
      "speech",
      "multimodal-recipes"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "architecture",
      "context",
      "systems"
    ],
    "problem": "如何同时处理音视频并以低延迟输出文字和语音。",
    "mechanism": "时间对齐输入位置编码，Thinker 生成文字表示，Talker 将其转为音频 token。",
    "details": [
      {
        "topic": "时间坐标",
        "content": "TMRoPE 分 temporal/height/width；音频 temporal ID 每 40ms 一格，视频按真实时间动态设置间隔。",
        "whyItMatters": "跨模态同步不能依赖固定视频帧序号。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25-omni",
            "locator": "§2.2 TMRoPE",
            "page": 4
          }
        ]
      },
      {
        "topic": "流式编码",
        "content": "音频 encoder 从整段 full attention 改为 2 秒块注意力，以支持 chunked prefill；波形端使用受限窗口 DiT。",
        "whyItMatters": "首包延迟分布在输入、语言、语音与渲染多阶段。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25-omni",
            "locator": "§2.4 Designs for Streaming",
            "page": 5
          }
        ]
      },
      {
        "topic": "三阶段预训练",
        "content": "先锁 LLM 训练视觉/音频 encoder，再解冻全部参数，最终用 32k 序列；LLM/视觉/音频初始化分别来自 Qwen2.5、Qwen2.5-VL、Whisper-large-v3。",
        "whyItMatters": "长序列阶段与模态对齐阶段的更新边界不同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25-omni",
            "locator": "§3 Pre-training",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用真实时间对齐异步模态",
        "whenToUse": "视频帧率可变并伴随音频",
        "howToApply": "给帧和声学 token 标注统一时间单位，显式处理掉帧和不同采样率。",
        "howToCheck": "构造错位、变帧率和重复帧用例，测事件顺序与视听匹配。",
        "limit": "40ms 是本模型坐标尺度，不是所有编码器最佳采样率。",
        "evidence": [
          {
            "sourceId": "qwen25-omni",
            "locator": "§2.2 TMRoPE",
            "page": 4
          }
        ]
      },
      {
        "idea": "把首包延迟拆成可测组件",
        "whenToUse": "端到端语音首包超标",
        "howToApply": "分别测输入块等待、prefill、首文字/音频 token 与 renderer，优化最长项。",
        "howToCheck": "在相同音频质量下报冷启动和稳态延迟分位数。",
        "limit": "减小块或窗口可能损害上下文质量，不能只看理论计算时延。",
        "evidence": [
          {
            "sourceId": "qwen25-omni",
            "locator": "§2.4 Designs for Streaming",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.2 TMRoPE",
      "§2.4 Designs for Streaming",
      "§3 Pre-training"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "qwen3-omni",
    "chapterIds": [
      "omni",
      "speech",
      "architecture"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "architecture",
      "systems",
      "context"
    ],
    "problem": "如何扩展全模态听说系统并降低语音流式启动成本。",
    "mechanism": "Thinker/Talker 均采用 MoE，以多码本帧预测和因果 ConvNet 渲染语音。",
    "details": [
      {
        "topic": "Thinker–Talker 接口变化",
        "content": "Talker 不再依赖 Thinker 的高层文字表示；文字通过离散 token/embedding 传入，另接音视频特征，便于文字输出被外部模块修改。",
        "whyItMatters": "文字控制与多模态音色条件不必绑定同一隐状态。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "locator": "§2.1 Overview",
            "page": 3
          }
        ]
      },
      {
        "topic": "多码本流式输出",
        "content": "每步主 Talker 预测首码本，MTP 模块预测当前帧的残差码本；Code2Wav 为轻量因果 ConvNet。",
        "whyItMatters": "一帧内并行预测可改变首包关键路径。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "locator": "§2.1 Multi-codebook speech generation",
            "page": 4
          }
        ]
      },
      {
        "topic": "音频 encoder 来源",
        "content": "AuT 是从头训练的 attention encoder-decoder，使用 20M 小时监督音频；Omni 使用其 encoder，以 12.5Hz 产生表示。",
        "whyItMatters": "音频编码器自身预训练预算与 Omni 后续训练不同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "locator": "§2.2 Audio Transformer (AuT)",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "为可干预文字保留独立接口",
        "whenToUse": "语音回答还需检索或工具返回修订",
        "howToApply": "让文字 token 成为明确 Talker 输入，保留音视频条件，并检验修改后的文字是否逐字被说出。",
        "howToCheck": "测工具介入前后文字与语音一致性及音色保持。",
        "limit": "外部修改可能引入时序问题，训练中的接口兼容性仍需验证。",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "locator": "§2.1 Overview",
            "page": 3
          }
        ]
      },
      {
        "idea": "按帧分解音频预测关键路径",
        "whenToUse": "多码本自回归使语音启动慢",
        "howToApply": "尝试首码本时间自回归、帧内残差并行预测，并配因果 renderer。",
        "howToCheck": "在相同感知质量下测首帧延迟、实时率和错误累计。",
        "limit": "摘要 234ms 是理论冷启动指标，不能作为任意部署实测承诺。",
        "evidence": [
          {
            "sourceId": "qwen3-omni",
            "locator": "§2.1 Multi-codebook speech generation",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Overview",
      "§2.1 Multi-codebook speech generation",
      "§2.2 Audio Transformer (AuT)"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "videomae",
    "chapterIds": [
      "video",
      "objectives",
      "vision"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "data",
      "evaluation"
    ],
    "problem": "如何避免视频重建仅凭相邻帧复制，并在较小视频集学习有效表示。",
    "mechanism": "极高比例 tube masking 配合只编码可见 token 的时空 MAE。",
    "details": [
      {
        "topic": "时间捷径控制",
        "content": "tube mask 在所有帧使用同一空间遮挡图，减少邻帧出现同一未遮挡内容的复制捷径。",
        "whyItMatters": "时空随机遮挡和图像随机遮挡不是同一难度。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videomae",
            "locator": "Figure 2；§3.2 Characteristics of Video Data",
            "page": 4
          }
        ]
      },
      {
        "topic": "可见计算预算",
        "content": "使用 90%–95% 高遮挡；编码器只接收未遮挡 token，例如 10%，缓解联合时空注意力平方成本。",
        "whyItMatters": "视频冗余使高遮挡同时改变学习难度与算量。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videomae",
            "locator": "§3.3 Video Masked Autoencoders",
            "page": 5
          }
        ]
      },
      {
        "topic": "域与数据大小",
        "content": "分别评估动作类别不同的 Kinetics-400 与 motion-centric Something-Something V2，并考察小集 UCF101/HMDB51；论文强调域差异影响迁移。",
        "whyItMatters": "更多视频不必然比目标域视频更有效。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videomae",
            "locator": "§4.1 Datasets；§4 Experiments",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "遮挡设计先查跨时间信息泄漏",
        "whenToUse": "视频/时序数据重建预训练",
        "howToApply": "固定同一空间位置跨帧遮挡，与独立帧 mask 比较，同时保持可见比例一致。",
        "howToCheck": "加入近静态与高运动视频分组，检查模型是否只学复制。",
        "limit": "tube mask 对强运动内容仍可能有其他捷径，需任务级验证。",
        "evidence": [
          {
            "sourceId": "videomae",
            "locator": "Figure 2；§3.2 Characteristics of Video Data",
            "page": 4
          }
        ]
      },
      {
        "idea": "按目标域而非原始数量评估视频数据",
        "whenToUse": "预训练视频来源与动作任务不同",
        "howToApply": "以等计算量比较目标域小集、异域大集和混合集。",
        "howToCheck": "逐域测动作识别并报告 clip/视频数量及帧采样。",
        "limit": "论文小数据结果不能推出所有视频基础模型都不需要大规模预训练。",
        "evidence": [
          {
            "sourceId": "videomae",
            "locator": "§4.1 Datasets；§4 Experiments",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "Figure 2；§3.2 Characteristics of Video Data",
      "§3.3 Video Masked Autoencoders",
      "§4.1 Datasets；§4 Experiments"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "chameleon",
    "chapterIds": [
      "native",
      "objectives",
      "architecture"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "stability",
      "precision"
    ],
    "problem": "如何在同一早融合自回归模型中稳定处理文字和离散图像。",
    "mechanism": "混合词表统一预测，并控制注意力和输出 logit 的增长。",
    "details": [
      {
        "topic": "图像离散瓶颈",
        "content": "512×512 图像编码成 1024 个 token，图像码本 8192；联合 BPE 词表 65,536 包括图像 token。",
        "whyItMatters": "图像 token 数决定混合序列长度，tokenizer OCR 重建弱点构成上界。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chameleon",
            "locator": "§2.1 Tokenization",
            "page": 4
          }
        ]
      },
      {
        "topic": "QK 稳定性",
        "content": "论文使用 query-key normalization，Figure 5 将注意力设置、输出范数增长与训练发散对照。",
        "whyItMatters": "混合模态统计可能使原文字架构失稳。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chameleon",
            "locator": "Figure 5；§2.3 Stable Training",
            "page": 6
          }
        ]
      },
      {
        "topic": "z-loss 与模型差异",
        "content": "在损失加入 10⁻⁵(log Z)²；7B 需要 dropout 与 z-loss，34B 只需 z-loss；不能将一组开关外推到所有规模。",
        "whyItMatters": "稳定控制随模型配置而变。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chameleon",
            "locator": "§2.3 Softmax；Figure 6",
            "page": 7
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "分别控制注意力与输出归一化",
        "whenToUse": "混合 token 训练范数持续增长",
        "howToApply": "记录 QK/logit/输出范数，独立消融 QK norm 与 z-loss。",
        "howToCheck": "把范数趋势同 loss spike 时间对齐，并确认多模态下游无退化。",
        "limit": "相关监测不是因果证明；论文大小模型所需正则不同。",
        "evidence": [
          {
            "sourceId": "chameleon",
            "locator": "§2.3 Softmax；Figure 6",
            "page": 7
          }
        ]
      },
      {
        "idea": "先测 tokenizer 的不可逆损失",
        "whenToUse": "端到端模型 OCR 或细节生成差",
        "howToApply": "先绕过 LLM 对图像做编码解码，按文字密度与细节尺寸评估。",
        "howToCheck": "比较重建 OCR 与模型 OCR，判定表示上限。",
        "limit": "tokenizer 重建好也不保证语言模型能正确使用这些 token。",
        "evidence": [
          {
            "sourceId": "chameleon",
            "locator": "§2.1 Tokenization",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Tokenization",
      "Figure 5；§2.3 Stable Training",
      "§2.3 Softmax；Figure 6"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "emu3",
    "chapterIds": [
      "native",
      "video",
      "objectives"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "context",
      "data"
    ],
    "problem": "能否只用下一 token 预测统一图像/视频理解和生成。",
    "mechanism": "把视觉量化为离散序列，扩展 decoder-only 模型并分期引入视频。",
    "details": [
      {
        "topic": "视觉损失占比",
        "content": "标准交叉熵中视觉 token 权重为 0.5，避免视觉长序列主导学习。",
        "whyItMatters": "统一目标仍需处理模态数量和梯度不平衡。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "emu3",
            "locator": "§2.4 Pre-training：Training Objective",
            "page": 6
          }
        ]
      },
      {
        "topic": "两阶段上下文",
        "content": "第一阶段从头训练文字图像，context 5120、不含视频；第二阶段引入视频并升至 131072。",
        "whyItMatters": "配置的最大上下文不等于所有预训练步骤都使用该长度。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "emu3",
            "locator": "§2.4 Training Details",
            "page": 6
          }
        ]
      },
      {
        "topic": "打包与并行",
        "content": "TP/CP/DP 结合；图文 pack 到最大长度但不把完整图像切断；QFT 是后续只监督视觉 token 的阶段。",
        "whyItMatters": "样本边界和后续损失改变应与基座目标区分。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "emu3",
            "locator": "§2.4 Training Details；§2.5 Quality Fine-Tuning",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按模态贡献而非只按样本数平衡",
        "whenToUse": "视觉序列远长于文字序列",
        "howToApply": "记录每模态有效目标数与梯度贡献，对比统一权重和降权视觉目标。",
        "howToCheck": "同时测文字保留、图像理解与生成，检查权重改变是否只改变单一任务。",
        "limit": "0.5 是本配方设置，不是跨模态通用常数。",
        "evidence": [
          {
            "sourceId": "emu3",
            "locator": "§2.4 Pre-training：Training Objective",
            "page": 6
          }
        ]
      },
      {
        "idea": "长序列扩展同时规定不可分割单元",
        "whenToUse": "把视频加入已训图文模型",
        "howToApply": "分阶段增加 context，给 packer 标注完整图像边界，再增加 context parallel。",
        "howToCheck": "统计断裂图像比例、padding 和吞吐，测长视频任务。",
        "limit": "有效 pack 不保证跨样本注意力或损失边界自动正确。",
        "evidence": [
          {
            "sourceId": "emu3",
            "locator": "§2.4 Training Details；§2.5 Quality Fine-Tuning",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.4 Pre-training：Training Objective",
      "§2.4 Training Details",
      "§2.4 Training Details；§2.5 Quality Fine-Tuning"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "janus",
    "chapterIds": [
      "native",
      "bridges",
      "objectives"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "architecture",
      "optimization",
      "evaluation"
    ],
    "problem": "理解需要语义抽象，生成需要细节保真，如何在共享 LLM 下协调。",
    "mechanism": "理解使用语义编码器，生成使用离散 VQ tokenizer，二者通过独立适配器进入共享自回归模型。",
    "details": [
      {
        "topic": "分离视觉输入",
        "content": "理解用 SigLIP 语义特征，生成用 VQ token/codebook embedding；文本头与随机初始化图像头分别预测。",
        "whyItMatters": "统一骨干不要求共享损失前的全部表示。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus",
            "locator": "§3.1 Architecture",
            "page": 4
          }
        ]
      },
      {
        "topic": "三阶段参数边界",
        "content": "Stage I 训练 adapters 和 image head；II 解冻 LLM 而保留视觉 encoder 冻结；III SFT 再解冻 understanding encoder。",
        "whyItMatters": "“统一训练”仍有明确初始化课程。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus",
            "locator": "Figure 3；§3.2 Training Procedure",
            "page": 5
          }
        ]
      },
      {
        "topic": "目标位置",
        "content": "使用交叉熵；理解任务对文字序列计分，生成任务只对图像序列计分，未给不同任务另外设置损失权重。",
        "whyItMatters": "同为 CE，计分位置随任务不同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus",
            "locator": "§3.3 Training Objective",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把任务冲突定位到表示接口",
        "whenToUse": "同一视觉 encoder 难兼顾理解和生成",
        "howToApply": "保留共享 LLM，仅分开语义与重建表示及适配器，和共享 encoder 做等预算对照。",
        "howToCheck": "同时测理解与生成，并比较 tokenizer 重建上限。",
        "limit": "增加编码器会增加维护和参数成本；解耦不是免费提升。",
        "evidence": [
          {
            "sourceId": "janus",
            "locator": "§3.1 Architecture",
            "page": 4
          }
        ]
      },
      {
        "idea": "按模块成熟度安排解冻",
        "whenToUse": "新适配器连接强基座",
        "howToApply": "先校准 adapters/head，再训练共享骨干，最后按下游需要解冻语义 encoder。",
        "howToCheck": "逐阶段保存 checkpoint，测语言保留、视觉理解和生成回归。",
        "limit": "该解冻表仅描述 Janus，不能将 SFT 更新误认为从头预训练。",
        "evidence": [
          {
            "sourceId": "janus",
            "locator": "Figure 3；§3.2 Training Procedure",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1 Architecture",
      "Figure 3；§3.2 Training Procedure",
      "§3.3 Training Objective"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "janus-pro",
    "chapterIds": [
      "native",
      "data",
      "multimodal-recipes"
    ],
    "organizations": [
      "deepseek"
    ],
    "domains": [
      "data",
      "architecture",
      "optimization"
    ],
    "problem": "在 Janus 解耦方案上，怎样通过训练策略和数据改善生成稳定性。",
    "mechanism": "保留理解/生成分离编码，优化阶段安排并扩充审美合成图像与模型规模。",
    "details": [
      {
        "topic": "结构沿用",
        "content": "沿用 SigLIP 理解 encoder 和 VQ 生成 tokenizer，通过分开的适配器进入统一自回归骨干。",
        "whyItMatters": "收益不能简单归因于新架构。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "locator": "§2.1 Architecture",
            "page": 3
          }
        ]
      },
      {
        "topic": "生成数据组成",
        "content": "加入约 72M synthetic aesthetic 样本，在 unified pretraining 中真实与合成比例为 1:1。",
        "whyItMatters": "合成数据占比是关键干预而非泛称数据扩展。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "locator": "§2.3 Data Scaling",
            "page": 4
          }
        ]
      },
      {
        "topic": "规模与阶段",
        "content": "从 Janus 1.5B 扩到 7B，并优化三阶段训练安排；Stage III 属 SFT 且解冻理解 encoder。",
        "whyItMatters": "模型规模、数据与训练安排同时改变，归因需控制。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "locator": "§2.2 Optimized Training Strategy；§2.4 Model Scaling",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "合成图像应有独立质量和分布审计",
        "whenToUse": "真实生成数据审美或描述不足",
        "howToApply": "保留真实/合成来源标签，逐比例测试并评估 prompt 覆盖和重复。",
        "howToCheck": "按真实输入、复杂组合、文字生成分组评测，避免只测平均审美。",
        "limit": "72M 与 1:1 属论文配方，不能保证其他合成模型同样有效。",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "locator": "§2.3 Data Scaling",
            "page": 4
          }
        ]
      },
      {
        "idea": "多项扩展要拆分归因",
        "whenToUse": "升级模型同时换数据与阶段",
        "howToApply": "至少保留原模型新数据和大模型原数据的小规模对照，逐阶段报告。",
        "howToCheck": "比较相同 token/FLOPs 下理解和生成收益。",
        "limit": "论文总体提升不直接给出每项改动的独立因果贡献。",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "locator": "§2.2 Optimized Training Strategy；§2.4 Model Scaling",
            "page": 3
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Architecture",
      "§2.3 Data Scaling",
      "§2.2 Optimized Training Strategy；§2.4 Model Scaling"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "videopoet",
    "chapterIds": [
      "video",
      "native",
      "speech"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "context",
      "evaluation"
    ],
    "problem": "如何在同一自回归模型中组合视频、音频和多种编辑任务。",
    "mechanism": "预训练混合多模态生成目标，随后按任务适配，视觉和音频使用离散 tokenizer。",
    "details": [
      {
        "topic": "模态词表接口",
        "content": "视觉使用 MAGVIT-v2，音频使用 SoundStream，离散词表合并；文字条件以 embeddings 表示。",
        "whyItMatters": "统一生成不要求文字也必须作为同一离散输出目标。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videopoet",
            "locator": "§3.1 Tokenization",
            "page": 3
          }
        ]
      },
      {
        "topic": "音频编码细节",
        "content": "2.125 秒音频编码成 106 latent frames，RVQ 4 层，每层 1024 码且词表不重叠；比较按层顺序与逐帧同时预测。",
        "whyItMatters": "码本展开顺序改变预测长度和依赖。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videopoet",
            "locator": "§3.1 Audio tokenizer",
            "page": 4
          }
        ]
      },
      {
        "topic": "训练阶段",
        "content": "预训练混合生成目标得到基座，再进行 task-specific adaptation；不能把全部任务定制结果归因于共同预训练。",
        "whyItMatters": "任务条件与适配预算影响评价。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videopoet",
            "locator": "Abstract；§3 Pretraining",
            "page": 1
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "为离散多码本显式选择展开顺序",
        "whenToUse": "音视频模型的序列过长",
        "howToApply": "比较按码本层展开和按时间帧并行预测，固定 tokenizer 和任务条件。",
        "howToCheck": "测主观音质、生成误差、首帧和总延迟。",
        "limit": "论文中顺序预测略优不说明在所有 renderer 和实时约束下最优。",
        "evidence": [
          {
            "sourceId": "videopoet",
            "locator": "§3.1 Audio tokenizer",
            "page": 4
          }
        ]
      },
      {
        "idea": "共同预训练与任务适配分别报告",
        "whenToUse": "共享模型执行补全、编辑、文生视频",
        "howToApply": "保存共同 checkpoint 并对任务适配记录额外数据和训练量。",
        "howToCheck": "分别评估零样本与适配后的结果，按任务报告指标定义。",
        "limit": "不同视频指标、采样设置或分辨率之间不能直接比较单一分数。",
        "evidence": [
          {
            "sourceId": "videopoet",
            "locator": "Abstract；§3 Pretraining",
            "page": 1
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1 Tokenization",
      "§3.1 Audio tokenizer",
      "Abstract；§3 Pretraining"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "qwen25-vl",
    "chapterIds": [
      "vision",
      "video",
      "multimodal-recipes"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "architecture",
      "context",
      "optimization"
    ],
    "problem": "如何以可控视觉成本处理原生分辨率图像和不同采样率视频。",
    "mechanism": "动态分辨率视觉 Transformer、局部窗口与绝对时间对齐的 MRoPE 连接 Qwen2.5。",
    "details": [
      {
        "topic": "输入尺寸与压缩",
        "content": "高宽调为 28 的倍数；ViT patch stride=14；merger 在进入 LLM 前压缩视觉序列。",
        "whyItMatters": "动态分辨率仍受离散网格约束。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25-vl",
            "locator": "§2.1 Model Architecture",
            "page": 3
          }
        ]
      },
      {
        "topic": "视觉注意力",
        "content": "视觉 encoder 采用 2D-RoPE 和 window attention，以支持原生输入尺寸并减少计算。",
        "whyItMatters": "视觉侧复杂度与 LLM 上下文复杂度应分别估算。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25-vl",
            "locator": "§2.1 Vision Encoder",
            "page": 3
          }
        ]
      },
      {
        "topic": "视觉 encoder 与基座阶段",
        "content": "重设计 ViT 从头训练，包含 CLIP pretraining、vision-language alignment 和 end-to-end finetuning；语言部分从 Qwen2.5 初始化。",
        "whyItMatters": "视觉从头与 LLM 从头不能混为一谈。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen25-vl",
            "locator": "§2.1.1 Vision Encoder；§2.1 Model Architecture",
            "page": 4
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用网格和压缩比核算图像上下文",
        "whenToUse": "动态分辨率图像使显存波动",
        "howToApply": "在 resize 后计算 patch 网格和 merger 输出 token，按图像文字密度分配预算。",
        "howToCheck": "记录尺寸分桶的 OCR/定位质量、吞吐和峰值显存。",
        "limit": "窗口视觉编码器省算不等于进入 LLM 的长视觉序列没有成本。",
        "evidence": [
          {
            "sourceId": "qwen25-vl",
            "locator": "§2.1 Model Architecture",
            "page": 3
          }
        ]
      },
      {
        "idea": "分别跟踪视觉和语言初始化",
        "whenToUse": "复现多模态基座训练",
        "howToApply": "按模块登记随机初始化或父 checkpoint，以及 CLIP/对齐/全参数阶段。",
        "howToCheck": "比较每阶段表示和语言能力回归，核对参数更新集合。",
        "limit": "最终视觉助手指标仍包含后训练影响。",
        "evidence": [
          {
            "sourceId": "qwen25-vl",
            "locator": "§2.1.1 Vision Encoder；§2.1 Model Architecture",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Model Architecture",
      "§2.1 Vision Encoder",
      "§2.1.1 Vision Encoder；§2.1 Model Architecture"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "qwen3-vl",
    "chapterIds": [
      "vision",
      "video",
      "multimodal-recipes"
    ],
    "organizations": [
      "qwen"
    ],
    "domains": [
      "architecture",
      "context",
      "optimization"
    ],
    "problem": "如何保留多层视觉信息并支持长视频和长交错上下文。",
    "mechanism": "DeepStack 注入多层视觉表示，交错 MRoPE 配合显式文字时间戳，并分期扩上下文。",
    "details": [
      {
        "topic": "多层注入",
        "content": "取视觉 encoder 三个层级特征，经独立 merger 映射后，分别直接加到 LLM 前三层对应 hidden states。",
        "whyItMatters": "不用增加更多输入 token 也可传递低/高层特征。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "§2.2 DeepStack",
            "page": 4
          }
        ]
      },
      {
        "topic": "视频时间戳",
        "content": "改用每个视频 temporal patch 前置的格式化文字时间戳，例如 <3.0 seconds>；避免绝对时间位置 ID 随长视频过大且稀疏。",
        "whyItMatters": "时间表述与位置编码策略可独立设计。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "§2.3 Video Timestamp",
            "page": 4
          }
        ]
      },
      {
        "topic": "上下文课程",
        "content": "warm-up 仅更新 merger，随后全参数训练按 8K、32K、256K 扩展；SFT、蒸馏与 RL 属后训练。",
        "whyItMatters": "256K 是训练后期能力，不能回写成所有训练阶段序列长度。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "§1 Training pipeline",
            "page": 2
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用多层接口保留感知信息",
        "whenToUse": "单一末层视觉表示损失细节",
        "howToApply": "取若干中间层经独立投影注入早期语言层，和只用末层做等 token 对照。",
        "howToCheck": "测 OCR、细节定位与高层推理，查看每层注入范数。",
        "limit": "额外 merger 和跨层传输仍有内存与训练成本。",
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "§2.2 DeepStack",
            "page": 4
          }
        ]
      },
      {
        "idea": "对长视频时间编码做外推压力测试",
        "whenToUse": "时间 ID 在长视频变得稀疏",
        "howToApply": "比较时间位置编码与文字时间戳，保留帧的真实时间并随机变采样率。",
        "howToCheck": "测长区间定位、事件顺序和时间差估计。",
        "limit": "文字时间戳增加文本 token，也依赖数值与格式泛化。",
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "§2.3 Video Timestamp",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.2 DeepStack",
      "§2.3 Video Timestamp",
      "§1 Training pipeline"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "gemma3",
    "chapterIds": [
      "architecture",
      "vision",
      "optimization"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "context",
      "precision"
    ],
    "problem": "如何在单机可用的模型规模支持长上下文和视觉。",
    "mechanism": "局部/全局注意力交错、固定视觉 encoder 加压缩，并用蒸馏训练。",
    "details": [
      {
        "topic": "局部全局比例",
        "content": "每 5 个 local 层安排 1 个 global 层；local window 1024，global 层承担长程访问。",
        "whyItMatters": "KV 成本取决于各层保留长度，不能只看总层数。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemma3",
            "locator": "§2.1 Local/Global Attention",
            "page": 2
          }
        ]
      },
      {
        "topic": "视觉冻结与裁剪边界",
        "content": "视觉输入 896×896，压缩为 256 向量，视觉 encoder 在 4B/12B/27B 训练中冻结；Pan & Scan 是仅推理时的可选裁剪。",
        "whyItMatters": "裁剪不是本报告的预训练动态分辨率机制。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemma3",
            "locator": "§2.2 Vision Encoder；Pan & Scan",
            "page": 2
          }
        ]
      },
      {
        "topic": "训练预算与 QAT",
        "content": "预训练采用蒸馏；27B/12B/4B/1B 分别约 14T/12T/4T/2T tokens；量化版本另以通常 5000 步 QAT 适配。",
        "whyItMatters": "发布量化权重的格式不能反推主预训练精度。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemma3",
            "locator": "§3 Pre-training；§2.3 Quantization Aware Training",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "分层核算 KV 而非用全局长度乘层数",
        "whenToUse": "本地部署长上下文模型",
        "howToApply": "按每层 local/global 类型分别算 cache，再实测不同序列长度。",
        "howToCheck": "比较理论 KV 与实际峰值，并测试跨越 local window 的信息检索。",
        "limit": "局部层减少成本但跨段信息仍依赖 global 层，不能视作全层全局注意力。",
        "evidence": [
          {
            "sourceId": "gemma3",
            "locator": "§2.1 Local/Global Attention",
            "page": 2
          }
        ]
      },
      {
        "idea": "把图像裁剪收益与训练机制分开",
        "whenToUse": "高分辨率 OCR 需要多裁剪",
        "howToApply": "以同一 checkpoint 开关 Pan & Scan，固定最大 crop 数，记录 token 增量。",
        "howToCheck": "测细字、小物体和总延迟，另报无裁剪结果。",
        "limit": "推理裁剪收益不证明预训练见过同样多裁剪布局。",
        "evidence": [
          {
            "sourceId": "gemma3",
            "locator": "§2.2 Vision Encoder；Pan & Scan",
            "page": 2
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Local/Global Attention",
      "§2.2 Vision Encoder；Pan & Scan",
      "§3 Pre-training；§2.3 Quantization Aware Training"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "glm-infilling",
    "chapterIds": [
      "objectives",
      "architecture",
      "training-step"
    ],
    "organizations": [
      "glm"
    ],
    "domains": [
      "architecture",
      "context",
      "evaluation"
    ],
    "problem": "如何在一个模型里兼顾双向理解与自回归生成。",
    "mechanism": "破坏原文若干 span，保留上下文双向可见，以随机 span 顺序自回归填空。",
    "details": [
      {
        "topic": "空白目标构造",
        "content": "连续 span 替换为单个 MASK，span 长度按 Poisson λ=3 抽取，直到至少遮挡原文 15%。",
        "whyItMatters": "span 个数、长度与覆盖比例应分别记录。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-infilling",
            "locator": "§2.1.1 Autoregressive Blank Infilling",
            "page": 3
          }
        ]
      },
      {
        "topic": "二维位置编码",
        "content": "第一坐标为损坏文本中的位置，生成 span 的第一坐标取对应 MASK 位置；第二坐标为 span 内位置，避免以原始 span 长度向模型泄漏答案。",
        "whyItMatters": "重排生成顺序后需要区分原文坐标与生成坐标。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-infilling",
            "locator": "§2.2.1 2D Positional Encoding",
            "page": 3
          }
        ]
      },
      {
        "topic": "跨任务目标组合",
        "content": "除短 span 填空外，联合生成较长文本的目标；不同 blank 数量和长度对应不同任务条件。",
        "whyItMatters": "一个模型并非只使用一种遮挡分布。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-infilling",
            "locator": "§2.1.2 Multi-Task Pretraining",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "填空目标需同时审计位置泄漏",
        "whenToUse": "设计 span corruption 或文档补全",
        "howToApply": "分别记录原文坐标、生成顺序和可见位置，不把隐藏 span 长度编码进输入。",
        "howToCheck": "用不同长度但同一上下文的 span 构造泄漏测试，人工检查 attention mask。",
        "limit": "二维位置方案依赖 GLM 填空格式，不能直接当现代因果模型默认位置设计。",
        "evidence": [
          {
            "sourceId": "glm-infilling",
            "locator": "§2.2.1 2D Positional Encoding",
            "page": 3
          }
        ]
      },
      {
        "idea": "以遮挡分布调节理解与生成覆盖",
        "whenToUse": "希望单一模型覆盖短答案和长续写",
        "howToApply": "按目标输出长度构建短 span 与长段落两类样本，保存采样比例。",
        "howToCheck": "分别测理解、条件生成和无条件生成的等预算对照。",
        "limit": "联合目标不保证每个任务都优于专用模型。",
        "evidence": [
          {
            "sourceId": "glm-infilling",
            "locator": "§2.1.2 Multi-Task Pretraining",
            "page": 3
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1.1 Autoregressive Blank Infilling",
      "§2.2.1 2D Positional Encoding",
      "§2.1.2 Multi-Task Pretraining"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "glm-130b-paper",
    "chapterIds": [
      "architecture",
      "optimization",
      "systems"
    ],
    "organizations": [
      "glm"
    ],
    "domains": [
      "architecture",
      "stability",
      "precision"
    ],
    "problem": "如何在 FP16 和有限训练窗口下稳定训练 130B 双语模型。",
    "mechanism": "GLM 填空混合少量指令预训练，并针对残差和嵌入梯度设置稳定控制。",
    "details": [
      {
        "topic": "报告实际 DeepNorm 公式",
        "content": "本报告 v2 正文使用 LayerNorm(αx+Network(x))，α=(2N)^(1/2)，FFN、v_proj、out_proj 的 Xavier 正态初始化乘 (2N)^(−1/2)。",
        "whyItMatters": "必须复核项目实际公式，不能用对 DeepNorm 通常形式的记忆替换。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-130b-paper",
            "locator": "§2.1 Layer Normalization：DeepNorm",
            "page": 4
          }
        ]
      },
      {
        "topic": "嵌入梯度缩小",
        "content": "前向 word_embedding*α+detach(word_embedding)*(1−α)，α=0.1；前向数值不变，反向嵌入梯度缩小。",
        "whyItMatters": "局部异常梯度可以用定向措施处理。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-130b-paper",
            "locator": "§3 Embedding Layer Gradient Shrink (EGS)",
            "page": 6
          }
        ]
      },
      {
        "topic": "监督与序列组成",
        "content": "95% tokens 为自监督填空、5% 为 MIP；填空序列中 30% MASK、70% gMASK；总训练 400B tokens，固定每样本 2048。",
        "whyItMatters": "tokens、序列采样比例及已消耗预算不是同一分母。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-130b-paper",
            "locator": "§2.2 Pre-training Setup；§2.2 Configurations",
            "page": 4
          }
        ]
      },
      {
        "topic": "精度与稳定性观察",
        "content": "Apex O2：前后向 FP16，optimizer states 和 master weights FP32；观察到 embedding 梯度异常尖峰常早于崩溃几步。",
        "whyItMatters": "训练精度与发布 INT4 推理格式必须区分。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-130b-paper",
            "locator": "§3 Mixed-Precision；Figure 4",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按模块寻找失稳先兆",
        "whenToUse": "大模型 loss spike 频繁",
        "howToApply": "记录 embedding、attention、FFN 梯度范数和 loss-scale 时间线，再局部控制异常梯度。",
        "howToCheck": "确认前向值保持不变并做小模型梯度校验，比较 spike 率与下游质量。",
        "limit": "α=0.1 来自该模型经验；缩梯度会改变学习动力，不能视作通用修复。",
        "evidence": [
          {
            "sourceId": "glm-130b-paper",
            "locator": "§3 Embedding Layer Gradient Shrink (EGS)",
            "page": 6
          }
        ]
      },
      {
        "idea": "读稳定性配方必须逐项连同公式和精度",
        "whenToUse": "复现大型报告中的归一化策略",
        "howToApply": "记录残差倍率、初始化倍率、层数定义、主权重/优化器精度，再与本地实现核对。",
        "howToCheck": "用单层数值/梯度检查和短训练范数曲线验证。",
        "limit": "本报告所写 √(2N) 不是所有 DeepNorm 变体通用公式。",
        "evidence": [
          {
            "sourceId": "glm-130b-paper",
            "locator": "§2.1 Layer Normalization：DeepNorm",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Layer Normalization：DeepNorm",
      "§3 Embedding Layer Gradient Shrink (EGS)",
      "§2.2 Pre-training Setup；§2.2 Configurations",
      "§3 Mixed-Precision；Figure 4"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "chatglm-paper",
    "chapterIds": [
      "data",
      "architecture",
      "overview"
    ],
    "organizations": [
      "glm"
    ],
    "domains": [
      "data",
      "architecture",
      "context"
    ],
    "problem": "怎样从系列演进中追溯数据、tokenizer 与长上下文能力来源。",
    "mechanism": "以去重过滤、多语词表和继续训练扩展基座，再用 SFT/RLHF 对齐。",
    "details": [
      {
        "topic": "数据处理与权重",
        "content": "exact/fuzzy deduplication、过滤、tokenization 三步；提升书籍和 Wikipedia 等高质量教育来源的权重，最终语料约 10T tokens。",
        "whyItMatters": "语料池大小与训练实际消耗量不应混同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chatglm-paper",
            "locator": "§3 Pre-Training Data",
            "page": 5
          }
        ]
      },
      {
        "topic": "合并词表",
        "content": "分别学习中文与多语言 byte-level BPE，与 cl100k_base token 合并为约 150,000 词表。",
        "whyItMatters": "文本压缩率和 embedding 成本共同变化。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chatglm-paper",
            "locator": "§3 Pre-Training Data：Tokenization",
            "page": 5
          }
        ]
      },
      {
        "topic": "长上下文并非单开配置",
        "content": "系列 context 从 2K 到 32K，再到 GLM-4 的 128K/1M；包含位置扩展、长文继续训练及 long-context alignment。",
        "whyItMatters": "最大长度能力来自多个阶段，后训练也有影响。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chatglm-paper",
            "locator": "§3 Context Length；Alignment",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "以固定原文衡量 tokenizer 升级",
        "whenToUse": "合并中文或代码词表",
        "howToApply": "对相同文档测 token/字节、语言分布和 embedding 参数量，保存兼容映射。",
        "howToCheck": "同时核对吞吐、有效训练字节数和下游质量。",
        "limit": "token 数减少不代表同 token 预算下数据分布仍相同。",
        "evidence": [
          {
            "sourceId": "chatglm-paper",
            "locator": "§3 Pre-Training Data：Tokenization",
            "page": 5
          }
        ]
      },
      {
        "idea": "为长上下文保存阶段路径",
        "whenToUse": "模型卡宣称百万上下文",
        "howToApply": "分别登记位置扩展、长文续训、对齐和最终评估检查点。",
        "howToCheck": "用长度分桶检索和长依赖任务测整个曲线，检查原短上下文回归。",
        "limit": "系列综述不披露每版所有超参数，不能据最终长度复原完整预训练。",
        "evidence": [
          {
            "sourceId": "chatglm-paper",
            "locator": "§3 Context Length；Alignment",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3 Pre-Training Data",
      "§3 Pre-Training Data：Tokenization",
      "§3 Context Length；Alignment"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "glm-45-paper",
    "chapterIds": [
      "data",
      "optimization",
      "recipes"
    ],
    "organizations": [
      "glm"
    ],
    "domains": [
      "data",
      "optimization",
      "context"
    ],
    "problem": "怎样把基座训练推进到代码库、推理和 agent 长文能力。",
    "mechanism": "15T 通用预训练加 7T 代码/通用继续训练及后续专门 mid-training，逐步扩长。",
    "details": [
      {
        "topic": "多阶段预算",
        "content": "Figure 3 为 15T 预训练、7T 代码/通用继续训练，随后 repo code 500B、synthetic reasoning 500B、long-context/agent 100B，合计约 23T。",
        "whyItMatters": "阶段数据种类与预算应配套读取。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-45-paper",
            "locator": "Figure 3 Pre-training and mid-training stages",
            "page": 4
          }
        ]
      },
      {
        "topic": "保留完整推理与代码库",
        "content": "预训练 4096 序列不做 best-fit packing，随机截断视作增强；mid-training 用 best-fit 避免截断完整推理和 repo code，32K 后升 128K。",
        "whyItMatters": "同一项目不同阶段可以故意采用不同边界策略。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-45-paper",
            "locator": "§2.3 Mid-Training",
            "page": 5
          }
        ]
      },
      {
        "topic": "Muon 与批次课程",
        "content": "Muon 不用于 embedding/bias/RMSNorm 权重；NS 5 次、momentum 0.95、update RMS 0.2；前 500B tokens batch 从 16M 增到 64M。",
        "whyItMatters": "优化器适用张量集合和批次变化构成完整配方。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-45-paper",
            "locator": "§2.4 Hyper-Parameters",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按文档结构选择截断或打包",
        "whenToUse": "从通用文档转向 repo/长推理",
        "howToApply": "对结构敏感阶段以完整推理/代码库为打包单元，保留通用截断对照。",
        "howToCheck": "统计被截断链条与文件边界比例，测长任务和吞吐。",
        "limit": "best-fit 降低 padding 仍需明确跨样本 attention，不能只拼 token。",
        "evidence": [
          {
            "sourceId": "glm-45-paper",
            "locator": "§2.3 Mid-Training",
            "page": 5
          }
        ]
      },
      {
        "idea": "迁移矩阵优化器时显式排除向量参数",
        "whenToUse": "准备采用 Muon",
        "howToApply": "列出二维矩阵与 embedding、bias、norm 的分组，分别记录更新 RMS 与学习率。",
        "howToCheck": "检查各组更新/权重范数和等预算验证损失。",
        "limit": "NS 次数和 RMS 设定是本报告选择，不能脱离尺度与矩阵形状照搬。",
        "evidence": [
          {
            "sourceId": "glm-45-paper",
            "locator": "§2.4 Hyper-Parameters",
            "page": 5
          }
        ]
      }
    ],
    "reviewedSections": [
      "Figure 3 Pre-training and mid-training stages",
      "§2.3 Mid-Training",
      "§2.4 Hyper-Parameters"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "glm-5-paper",
    "chapterIds": [
      "architecture",
      "optimization",
      "systems"
    ],
    "organizations": [
      "glm"
    ],
    "domains": [
      "architecture",
      "optimization",
      "context"
    ],
    "problem": "如何在扩大参数与数据后保留长上下文并降低注意力成本。",
    "mechanism": "拆分 MLA 投影优化，训练后进行 DSA 稀疏适配，并共享多步预测层。",
    "details": [
      {
        "topic": "正式模型尺寸",
        "content": "Appendix A 正式 GLM-5 配置为 QK head dim 192、V head dim 256、64 attention heads、KV LoRA 512；不能把正文 MLA-256 消融名解释为 QK/V 都是 256。",
        "whyItMatters": "区分受控变体与最终配置可以避免错误架构复现。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-5-paper",
            "locator": "Appendix A Hyper-Parameters；Table 10",
            "page": 36
          }
        ]
      },
      {
        "topic": "MTP 参数共享",
        "content": "训练中 3 个 MTP layers 共享参数，减少按 speculative steps 线性增加的权重和 KV；报告 acceptance length 与 DeepSeek-V3.2 对照。",
        "whyItMatters": "训练预测步与推理解码步的不一致会影响接受率。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-5-paper",
            "locator": "§2.1 Multi-token Prediction with Parameter Sharing；Table 2",
            "page": 5
          }
        ]
      },
      {
        "topic": "稀疏注意力适配",
        "content": "DSA 从 mid-training 结束的 base 启动：1000 步 warm-up，每步 14×202752 tokens、峰值 LR 5e-3；随后 20B tokens 稀疏适配。",
        "whyItMatters": "稀疏化不是从零开始重做完整 28.5T 预训练。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-5-paper",
            "locator": "§2.1 DeepSeek Sparse Attention",
            "page": 6
          }
        ]
      },
      {
        "topic": "稀疏对照",
        "content": "对原 MLA 和 DSA 使用相同 SFT 数据比较训练 loss 与评估，另测长上下文能力；相同 SFT 是控制项。",
        "whyItMatters": "预训练适配效果与后训练差异需要隔离。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-5-paper",
            "locator": "Figure 6；Table 3",
            "page": 6
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把正式配置与架构消融分开登记",
        "whenToUse": "论文正文出现多个 head dimension",
        "howToApply": "将最终 appendix/config 和消融表建两张记录，标出基线规模、优化器和参数预算。",
        "howToCheck": "逐字段核对 head dim、head 数、latent dim，避免拼出不存在的模型。",
        "limit": "正式配置仍不能单独说明内核的每个张量布局。",
        "evidence": [
          {
            "sourceId": "glm-5-paper",
            "locator": "Appendix A Hyper-Parameters；Table 10",
            "page": 36
          }
        ]
      },
      {
        "idea": "用同一后训练控制检验稀疏化",
        "whenToUse": "将密集基座转换为稀疏 attention",
        "howToApply": "保留密集检查点，完成 warm-up/稀疏适配后，两者跑相同 SFT 与长上下文评测。",
        "howToCheck": "对比长度分桶指标、训练 loss、吞吐和实际 attention 成本。",
        "limit": "本报告 20B 适配结论依赖其基座和 DSA，不能迁移为任意稀疏化预算。",
        "evidence": [
          {
            "sourceId": "glm-5-paper",
            "locator": "§2.1 DeepSeek Sparse Attention",
            "page": 6
          }
        ]
      }
    ],
    "reviewedSections": [
      "Appendix A Hyper-Parameters；Table 10",
      "§2.1 Multi-token Prediction with Parameter Sharing；Table 2",
      "§2.1 DeepSeek Sparse Attention",
      "Figure 6；Table 3"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "minimax-01-paper",
    "chapterIds": [
      "architecture",
      "systems",
      "recipes"
    ],
    "organizations": [
      "minimax"
    ],
    "domains": [
      "architecture",
      "systems",
      "context"
    ],
    "problem": "如何在超长上下文里组合线性注意力与必要的全局检索能力。",
    "mechanism": "每 7 层 Lightning Attention 后接 1 层 softmax attention，配合 MoE 和并行优化。",
    "details": [
      {
        "topic": "混合层序",
        "content": "共 80 层，7 linear:1 softmax；64 heads、head dim 128；softmax 使用 GQA，MoE 每层 32 experts、top-2。",
        "whyItMatters": "不同层的状态与通信成本不能按纯线性或纯全注意力估算。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-01-paper",
            "locator": "§2.1 Model Architecture",
            "page": 4
          }
        ]
      },
      {
        "topic": "训练与外推长度",
        "content": "报告训练 context 可到 1M，推理外推到 4M；VL-01 通过另加 512B vision-language tokens 继续训练获得。",
        "whyItMatters": "推理外推长度与视觉续训预算分别属于不同边界。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-01-paper",
            "locator": "Abstract",
            "page": 1
          }
        ]
      },
      {
        "topic": "速度对照范围",
        "content": "Figure 8 在 3B 对照模型、单节点 H800 上按 1024–65536 长度比较 end-to-end tokens/GPU/second。",
        "whyItMatters": "不能将小型硬件受控速度曲线当 456B 生产吞吐。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-01-paper",
            "locator": "§2.2.2.4 Speed；Figure 8",
            "page": 10
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "在混合架构中逐类核算长序列状态",
        "whenToUse": "设计百万 context 模型",
        "howToApply": "分别核算线性状态、softmax KV 与 MoE 通信，再按目标长度做端到端测量。",
        "howToCheck": "观察内存/吞吐随长度曲线，并测需要精确检索的任务。",
        "limit": "7:1 比例和 4M 外推是该模型结果，不代表任意线性混合都无损。",
        "evidence": [
          {
            "sourceId": "minimax-01-paper",
            "locator": "§2.1 Model Architecture",
            "page": 4
          }
        ]
      },
      {
        "idea": "把速度实验的模型规模和设备写进结果",
        "whenToUse": "使用论文 attention 性能图选型",
        "howToApply": "在本地目标规模重测同等质量设置，保存序列长度和设备数。",
        "howToCheck": "报告 prefill、decode、训练三个阶段的吞吐和成本。",
        "limit": "3B 单节点训练优势无法直接证明大 MoE 多机生产收益。",
        "evidence": [
          {
            "sourceId": "minimax-01-paper",
            "locator": "§2.2.2.4 Speed；Figure 8",
            "page": 10
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Model Architecture",
      "Abstract",
      "§2.2.2.4 Speed；Figure 8"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "minimax-m1-paper",
    "chapterIds": [
      "overview",
      "recipes",
      "optimization"
    ],
    "organizations": [
      "minimax"
    ],
    "domains": [
      "data",
      "precision",
      "optimization"
    ],
    "problem": "如何基于长上下文混合注意力基座扩展推理训练。",
    "mechanism": "7.5T 继续预训练增强基础，cold-start SFT 后采用 CISPO RL，并修复训推精度不一致。",
    "details": [
      {
        "topic": "继续预训练来源",
        "content": "从 MiniMax-Text-01 继续训练额外 7.5T tokens；改进 Web/PDF 解析、自然 QA 抽取及语义去重，该阶段明确避免合成数据。",
        "whyItMatters": "自然 QA 续训不能与后续合成逻辑 RL 样本混同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m1-paper",
            "locator": "§2.1 Continual Pre-Training",
            "page": 4
          }
        ]
      },
      {
        "topic": "CISPO 的裁剪对象",
        "content": "对 importance-sampling weight 裁剪并 stop-gradient，再乘 advantage 与 log policy；不同于 PPO/GRPO 以 min 分支屏蔽部分 token 更新。",
        "whyItMatters": "算法名相近但有效梯度覆盖可能不同。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m1-paper",
            "locator": "§3 CISPO；Equations 3–5",
            "page": 6
          }
        ]
      },
      {
        "topic": "预算与精度范围",
        "content": "报告 512 H800、三周和约 $0.53M 对应完整 RL run；训练/推理 kernel 精度失配曾阻碍 reward 增长。",
        "whyItMatters": "该成本不是 7.5T 续训和基座从零训练总成本。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m1-paper",
            "locator": "§1 Introduction：RL efficiency",
            "page": 3
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "训推数值一致性也是 RL 的前置检查",
        "whenToUse": "rollout 质量好但 RL 奖励停滞",
        "howToApply": "同权重同输入比较 inference/training kernel 的 logprob，按层定位误差。",
        "howToCheck": "记录 ratio 分布、reward 曲线和修复前后对照。",
        "limit": "RL 中观察到的失配不等于每个预训练 loss spike 都由内核导致。",
        "evidence": [
          {
            "sourceId": "minimax-m1-paper",
            "locator": "§1 Introduction：RL efficiency",
            "page": 3
          }
        ]
      },
      {
        "idea": "按阶段分开累计推理模型成本",
        "whenToUse": "用报告估算复现预算",
        "howToApply": "分别登记原基座、7.5T 续训、SFT、RL 的 tokens、设备时和输出长度。",
        "howToCheck": "确保成本表分母一致，再比较相同解题质量下总训练与推理成本。",
        "limit": "$0.53M 是论文当时 RL 租赁估算，不能作为当前完整复现报价。",
        "evidence": [
          {
            "sourceId": "minimax-m1-paper",
            "locator": "§2.1 Continual Pre-Training",
            "page": 4
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Continual Pre-Training",
      "§3 CISPO；Equations 3–5",
      "§1 Introduction：RL efficiency"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "minimax-m2-paper",
    "chapterIds": [
      "architecture",
      "evaluation",
      "recipes"
    ],
    "organizations": [
      "minimax"
    ],
    "domains": [
      "architecture",
      "evaluation",
      "context"
    ],
    "problem": "怎样验证高效注意力在生产任务上的质量代价，并构建 agent 基座。",
    "mechanism": "选择全层 full attention 配合细粒度 MoE，区分预训练与后训练的长上下文对照。",
    "details": [
      {
        "topic": "正式基座结构",
        "content": "62 层、hidden 3072、vocab 200064；48 query/8 KV heads 的全层 GQA；256 experts、每 token 8 个，sigmoid routing 加 expert-specific bias。",
        "whyItMatters": "M2 没有沿用 Text-01 的 Lightning 混合 attention。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m2-paper",
            "locator": "§2.1 Architecture；§2.2.1 MoE",
            "page": 3
          }
        ]
      },
      {
        "topic": "预训练与 MTP",
        "content": "预训练 29.2T tokens、最大 context 192K；含 MTP，继续预训练通过权重复制扩展以支持多步 speculative decoding。",
        "whyItMatters": "MTP 发布配置与训练扩展路径需配对理解。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m2-paper",
            "locator": "§2.1 Architecture；§2.3 Training",
            "page": 3
          }
        ]
      },
      {
        "topic": "注意力质量控制",
        "content": "Table 2 比较预训练 full vs hybrid SWA 的检索、多跳与 ICL；Table 3 为 SFT 后比较，超过 32K 的 agent/长上下文差距更明显。",
        "whyItMatters": "预训练结果与 SFT 后结果不能混为一张证据。",
        "scope": "论文所述实验设置；不视为后续版本或任意规模的默认配方",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m2-paper",
            "locator": "§2.2.2 Attention；Tables 2–3",
            "page": 5
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "高效 attention 需要生产任务压力测试",
        "whenToUse": "短基准看来可无损替换 attention",
        "howToApply": "用检索、多跳、ICL 和真实 agent 长轨迹分组，并分别测试预训练与 SFT checkpoint。",
        "howToCheck": "按 >32K 与 ≤32K 报告质量和成本，保留 full attention 对照。",
        "limit": "本论文 SWA 实验不能证明所有亚平方 attention 都必然失败。",
        "evidence": [
          {
            "sourceId": "minimax-m2-paper",
            "locator": "§2.2.2 Attention；Tables 2–3",
            "page": 5
          }
        ]
      },
      {
        "idea": "保留架构代际变更而非继承品牌标签",
        "whenToUse": "同一家族新模型准备部署",
        "howToApply": "逐版本核对 attention 类型、expert 数与路由策略，按实际结构选 kernel。",
        "howToCheck": "用真实 checkpoint 验证层类型和显存曲线。",
        "limit": "模型家族名不能证明沿用旧版本的训练配方或内核。",
        "evidence": [
          {
            "sourceId": "minimax-m2-paper",
            "locator": "§2.1 Architecture；§2.2.1 MoE",
            "page": 3
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1 Architecture；§2.2.1 MoE",
      "§2.1 Architecture；§2.3 Training",
      "§2.2.2 Attention；Tables 2–3"
    ],
    "remainingQuestions": [
      "尚未逐项复核全部附录与实现提交；迁移时仍需核对数据权限、版本和本地预算。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。"
  },
  {
    "sourceId": "glm-45-release",
    "chapterIds": [
      "evaluation",
      "systems",
      "recipes"
    ],
    "organizations": [
      "glm"
    ],
    "domains": [
      "evaluation",
      "systems",
      "precision"
    ],
    "problem": "如何从不断更新的官方发布页提取可复核的版本和部署边界。",
    "mechanism": "按模型版本、权重精度、上下文预算和运行前提解释硬件表。",
    "details": [
      {
        "topic": "来源版本边界",
        "content": "冻结页标题同时含 GLM-4.7/4.6/4.5；4.7 的 preserved/turn-level thinking 和 4.6 的 200K 不能自动归给 4.5。",
        "whyItMatters": "sourceId 名称不足以限定页面内所有段落版本。",
        "scope": "官方发布页冻结快照；硬件、开关和精度均为部署/发布说明，不是生产预训练配置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-45-release",
            "locator": "Model Introduction：GLM-4.7 / GLM-4.6 / GLM-4.5"
          }
        ]
      },
      {
        "topic": "最低与长上下文硬件",
        "content": "4.5 FP8 可运行表列 H100×8，而 full 128K 表列 H100×16；Air 分别 H100×2 与 ×4。",
        "whyItMatters": "装下权重和装下长上下文 KV 是不同容量目标。",
        "scope": "官方发布页冻结快照；硬件、开关和精度均为部署/发布说明，不是生产预训练配置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-45-release",
            "locator": "System Requirements：Inference with Nvidia GPUs"
          }
        ]
      },
      {
        "topic": "硬件表的运行条件",
        "content": "表的前提包括无 CPU offload、batch≤8、使用 MTP 指定 steps=3/topk=1/draft tokens=4，服务器内存>1T；FP8 行基于原生 FP8 设备。",
        "whyItMatters": "部署容量结论依赖精度、batch 和推测解码。",
        "scope": "官方发布页冻结快照；硬件、开关和精度均为部署/发布说明，不是生产预训练配置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-45-release",
            "locator": "System Requirements：conditions 1–5"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用两张容量表区分可加载与可服务",
        "whenToUse": "规划本地长上下文推理",
        "howToApply": "先预算权重，再按 batch/context 加 KV 和运行 buffer，记录 speculative 设置。",
        "howToCheck": "在目标输入长度和并发下做峰值内存实测与 OOM 边界扫描。",
        "limit": "这是官方部署参考，不能推出预训练用了相同 H100 数量或 FP8 配方。",
        "evidence": [
          {
            "sourceId": "glm-45-release",
            "locator": "System Requirements：Inference with Nvidia GPUs"
          }
        ]
      },
      {
        "idea": "发布页按段落绑定具体版本",
        "whenToUse": "一个 repo 页面覆盖多个模型",
        "howToApply": "为每条能力和运行示例标 model version、snapshot 和 checkpoint 名。",
        "howToCheck": "逐项确认示例命令加载的模型与所引用表格一致。",
        "limit": "页面后续可能更新；本条只描述本地冻结快照。",
        "evidence": [
          {
            "sourceId": "glm-45-release",
            "locator": "Model Introduction：GLM-4.7 / GLM-4.6 / GLM-4.5"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Model Introduction：GLM-4.7 / GLM-4.6 / GLM-4.5",
      "System Requirements：Inference with Nvidia GPUs",
      "System Requirements：conditions 1–5"
    ],
    "remainingQuestions": [
      "官方发布页没有完整预训练数据/精度/并行配方；这些须回到技术报告和相应版本代码核实。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。本项为官方发布/部署参考，不能独立证明预训练过程。"
  },
  {
    "sourceId": "minimax-01-inference",
    "chapterIds": [
      "systems",
      "recipes"
    ],
    "organizations": [
      "minimax"
    ],
    "domains": [
      "systems",
      "precision",
      "evaluation"
    ],
    "problem": "如何理解官方最小推理脚本，而不把它当训练实现。",
    "mechanism": "按层 device_map 切分加载，使用可选 INT8 weight-only 量化和聊天模板完成短生成。",
    "details": [
      {
        "topic": "量化排除清单",
        "content": "int8 模式排除 lm_head、embed_tokens、每层 coefficient 和 block_sparse_moe.gate；default 无 QuantoConfig。",
        "whyItMatters": "路由与缩放参数并非全部量化。",
        "scope": "官方推理示例冻结快照；只支持加载、量化和示例生成结论",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-01-inference",
            "locator": "generate_quanto_config：modules_to_not_convert"
          }
        ]
      },
      {
        "topic": "脚本的设备约束",
        "content": "int8 模式 assert world_size≥8；层数必须被 world_size 整除；嵌入置 cuda:0，norm/head 放最后 GPU，中间层连续分配。",
        "whyItMatters": "这是简单层切分，不应称为 tensor parallel 或最佳负载均衡。",
        "scope": "官方推理示例冻结快照；只支持加载、量化和示例生成结论",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-01-inference",
            "locator": "check_params；main：device_map"
          }
        ]
      },
      {
        "topic": "加载与生成边界",
        "content": "加载 torch_dtype=bfloat16、trust_remote_code、offload_buffers；GenerationConfig max_new_tokens=20、eos=200020、use_cache=True。",
        "whyItMatters": "20 token 示例无法检验百万 context 可靠性。",
        "scope": "官方推理示例冻结快照；只支持加载、量化和示例生成结论",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-01-inference",
            "locator": "main：from_pretrained；GenerationConfig"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "将量化排除项作为复现内容",
        "whenToUse": "压缩含路由器与缩放参数的 MoE",
        "howToApply": "保存排除模块名并验证实际 dtype，固定测试文本对照 BF16 与 INT8。",
        "howToCheck": "测路由分布、输出质量和显存，并报告未量化部分。",
        "limit": "weight-only INT8 发布脚本不证明模型以 INT8 预训练。",
        "evidence": [
          {
            "sourceId": "minimax-01-inference",
            "locator": "generate_quanto_config：modules_to_not_convert"
          }
        ]
      },
      {
        "idea": "短示例只作接口冒烟测试",
        "whenToUse": "从官方脚本搭建推理服务",
        "howToApply": "先验证模板/EOS/device map，再另建长上下文和多并发测量。",
        "howToCheck": "逐卡测加载与峰值，检查首末卡额外模块是否导致不均衡。",
        "limit": "脚本的至少 8 卡断言是该示例限制，不是任意实现不可突破的硬件下限。",
        "evidence": [
          {
            "sourceId": "minimax-01-inference",
            "locator": "check_params；main：device_map"
          }
        ]
      }
    ],
    "reviewedSections": [
      "generate_quanto_config：modules_to_not_convert",
      "check_params；main：device_map",
      "main：from_pretrained；GenerationConfig"
    ],
    "remainingQuestions": [
      "脚本未披露预训练优化器、训练精度与生产分布式策略；也未提供长上下文性能测试。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。本项为官方发布/部署参考，不能独立证明预训练过程。"
  },
  {
    "sourceId": "minimax-m2-release",
    "chapterIds": [
      "evaluation",
      "recipes",
      "overview"
    ],
    "organizations": [
      "minimax"
    ],
    "domains": [
      "evaluation",
      "context",
      "systems"
    ],
    "problem": "如何复现 M2 发布表现及其 agent 历史格式。",
    "mechanism": "模型卡将能力声明与 scaffold、context、步数及采样协议绑定。",
    "details": [
      {
        "topic": "发布参数规模",
        "content": "发布说明为 MoE 230B total、10B active；active 参数反映每 token 计算子集，不等于全部权重存储。",
        "whyItMatters": "部署仍需承载总权重和路由通信。",
        "scope": "官方模型卡/推理与评估快照；不是预训练日志",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m2-release",
            "locator": "Meet MiniMax-M2；Efficient Design"
          }
        ]
      },
      {
        "topic": "SWE-bench 协议",
        "content": "OpenHands 上 R2E-Gym scaffold，内部基础设施，128K context、最多 100 steps、无 test-time scaling，移除 git 相关内容。",
        "whyItMatters": "agent 分数还依赖工具环境和预算。",
        "scope": "官方模型卡/推理与评估快照；不是预训练日志",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m2-release",
            "locator": "Coding & Agentic Benchmarks：SWE-bench Verified footnote"
          }
        ]
      },
      {
        "topic": "历史和采样协议",
        "content": "建议 temperature=1.0、top_p=0.95、top_k=40；历史 assistant 的 <think>...</think> 按原样保留。",
        "whyItMatters": "清理历史格式可能改变后续工具行为。",
        "scope": "官方模型卡/推理与评估快照；不是预训练日志",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m2-release",
            "locator": "Inference Parameters"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先固定 scaffold 再比较 agent 模型",
        "whenToUse": "把不同发布分数用于选基座",
        "howToApply": "保存工具、上下文、最大动作数、采样与代码初始状态，再比较模型。",
        "howToCheck": "用同一任务集和失败分类报成功率、动作数与成本。",
        "limit": "发布页总分不能独立证明预训练更优，也不提供完整训练配方。",
        "evidence": [
          {
            "sourceId": "minimax-m2-release",
            "locator": "Coding & Agentic Benchmarks：SWE-bench Verified footnote"
          }
        ]
      },
      {
        "idea": "把历史序列化当运行接口",
        "whenToUse": "代理多轮工具任务效果退化",
        "howToApply": "按官方模板保存模型预期历史块，验证截断和工具回传不会破坏格式。",
        "howToCheck": "对比原样历史与格式改变历史的任务完成率。",
        "limit": "此要求绑定 M2 模板；不能推导其他模型都该保留相同标签。",
        "evidence": [
          {
            "sourceId": "minimax-m2-release",
            "locator": "Inference Parameters"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Meet MiniMax-M2；Efficient Design",
      "Coding & Agentic Benchmarks：SWE-bench Verified footnote",
      "Inference Parameters"
    ],
    "remainingQuestions": [
      "发布页没有足以重建预训练的损失、数据混合及优化器明细；需与 M2 系列论文分阶段对照。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。本项为官方发布/部署参考，不能独立证明预训练过程。"
  },
  {
    "sourceId": "minimax-m25-card",
    "chapterIds": [
      "evaluation",
      "systems",
      "overview"
    ],
    "organizations": [
      "minimax"
    ],
    "domains": [
      "evaluation",
      "systems",
      "optimization"
    ],
    "problem": "如何从模型卡学习 agent 训练与评估的设计，同时保持宣传性能的证据边界。",
    "mechanism": "模型卡描述 Forge 异步 agent RL、过程奖励、跨 scaffold 评测和完成时间。",
    "details": [
      {
        "topic": "环境覆盖声明",
        "content": "官方称在超过 200,000 真实环境训练，覆盖十余编程语言；描述的是 agent 能力训练，未给出逐环境预训练 token 配比。",
        "whyItMatters": "环境数不等于独立样本数或预训练规模。",
        "scope": "一方模型卡冻结快照，主要是后训练、评估与部署陈述",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-card",
            "locator": "Coding"
          }
        ]
      },
      {
        "topic": "Forge 系统",
        "content": "通过中间层解耦 agent 与底层训练推理引擎，平衡吞吐与 sample off-policyness；以树结构合并样本，官方称约 40× speedup。",
        "whyItMatters": "系统改进需记录样本陈旧与比较基线。",
        "scope": "一方模型卡冻结快照，主要是后训练、评估与部署陈述",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-card",
            "locator": "RL Scaling：Forge –– Agent-Native RL Framework"
          }
        ]
      },
      {
        "topic": "算法与时间信号",
        "content": "沿用 CISPO，加入长轨迹 process reward；任务完成时间进入 agent 轨迹评价；M2.5/Lightning 声称能力相同而吞吐不同。",
        "whyItMatters": "真实完成时间不只由 token/s 决定。",
        "scope": "一方模型卡冻结快照，主要是后训练、评估与部署陈述",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-card",
            "locator": "Agentic RL Algorithm and Reward Design；Cost"
          }
        ]
      },
      {
        "topic": "上下文管理评估",
        "content": "BrowseComp 脚注：使用 WebExplorer 框架，token usage 超过最大 context 的 30% 时丢弃全部历史。",
        "whyItMatters": "带 context management 的成绩必须记录管理政策。",
        "scope": "一方模型卡冻结快照，主要是后训练、评估与部署陈述",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-card",
            "locator": "Appendix：BrowseComp footnote"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "异步训练同时测样本时效",
        "whenToUse": "agent rollout 时间差异很大",
        "howToApply": "记录策略版本、采样到训练延迟和重要性比，按陈旧程度限流或分桶。",
        "howToCheck": "同时比较吞吐、有效样本质量与最终任务成功率。",
        "limit": "模型卡约 40× 是官方系统声明，缺少完整控制条件，不能作为跨系统预期收益。",
        "evidence": [
          {
            "sourceId": "minimax-m25-card",
            "locator": "RL Scaling：Forge –– Agent-Native RL Framework"
          }
        ]
      },
      {
        "idea": "用完成任务成本评价 agent 效率",
        "whenToUse": "仅 token/s 无法解释用户等待",
        "howToApply": "固定任务成功条件，统计工具等待、动作轮次、总 tokens 和端到端时长。",
        "howToCheck": "成功率相近时比较成本分位数，并单列 context 管理策略。",
        "limit": "此页商业价格与吞吐是快照，不代表训练 FLOPs 或未来服务承诺。",
        "evidence": [
          {
            "sourceId": "minimax-m25-card",
            "locator": "Agentic RL Algorithm and Reward Design；Cost"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Coding",
      "RL Scaling：Forge –– Agent-Native RL Framework",
      "Agentic RL Algorithm and Reward Design；Cost",
      "Appendix：BrowseComp footnote"
    ],
    "remainingQuestions": [
      "模型卡未给完整预训练配方；环境覆盖、40× 系统加速与价格声明缺少足够材料独立复现。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。本项为官方发布/部署参考，不能独立证明预训练过程。"
  },
  {
    "sourceId": "minimax-m25-config",
    "chapterIds": [
      "architecture",
      "systems",
      "recipes"
    ],
    "organizations": [
      "minimax"
    ],
    "domains": [
      "architecture",
      "precision",
      "context"
    ],
    "problem": "怎样用发布配置核查部署兼容性，而不反推训练精度或课程。",
    "mechanism": "配置显式列出层形状、MoE 路由、位置参数、MTP 与发布量化。",
    "details": [
      {
        "topic": "张量与专家形状",
        "content": "62 层、hidden 3072、48 attention heads/8 KV heads、head_dim128；256 local experts、top8，vocab200064。",
        "whyItMatters": "并行切分与权重加载必须匹配这些维度。",
        "scope": "官方发布 inference config 冻结快照；字段描述发布 artifact，不代表预训练过程",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-config",
            "locator": "JSON：num_hidden_layers / hidden_size / num_attention_heads / num_local_experts"
          }
        ]
      },
      {
        "topic": "位置与 MTP",
        "content": "max_position_embeddings196608、rope_theta5000000、rotary_dim64；num_mtp_modules3、mtp_transformer_layers1、use_mtp=true。",
        "whyItMatters": "运行最大位置与发布 MTP 结构可以核查，但不等于所有训练序列长度。",
        "scope": "官方发布 inference config 冻结快照；字段描述发布 artifact，不代表预训练过程",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-config",
            "locator": "JSON：max_position_embeddings / rope_theta / num_mtp_modules"
          }
        ]
      },
      {
        "topic": "发布 FP8 量化",
        "content": "quant_method fp8，fmt float8_e4m3fn，activation_scheme dynamic，weight_block_size[128,128]；gate、e_score_correction_bias、lm_head 不转换。",
        "whyItMatters": "量化粒度和排除项影响 kernel 支持及数值。",
        "scope": "官方发布 inference config 冻结快照；字段描述发布 artifact，不代表预训练过程",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-config",
            "locator": "JSON：quantization_config"
          }
        ]
      },
      {
        "topic": "路由和 QK 归一化",
        "content": "scoring_func sigmoid、use_routing_bias=true、use_qk_norm=true、qk_norm_type per_layer，shared_intermediate_size0。",
        "whyItMatters": "字段需与模型实现一起解释，不能仅凭同系列名猜测。",
        "scope": "官方发布 inference config 冻结快照；字段描述发布 artifact，不代表预训练过程",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "minimax-m25-config",
            "locator": "JSON：scoring_func / use_routing_bias / qk_norm_type"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "让部署前校验覆盖量化细节",
        "whenToUse": "将权重载入新运行时",
        "howToApply": "逐字段确认 block size、FP8 格式、dynamic activation 与不转换模块有对应内核。",
        "howToCheck": "核对加载后 dtype、有限值和 BF16 参考误差，再测吞吐。",
        "limit": "这是发布推理量化配置，不能推出主预训练用了 FP8 或相同分块。",
        "evidence": [
          {
            "sourceId": "minimax-m25-config",
            "locator": "JSON：quantization_config"
          }
        ]
      },
      {
        "idea": "配置上限与有效能力分别验收",
        "whenToUse": "系统需要 192K 上下文或 MTP",
        "howToApply": "先校验位置长度和 MTP shape，再做长度分桶检索和 speculative acceptance 测量。",
        "howToCheck": "报告目标长度质量、峰值 KV 及接受率。",
        "limit": "max_position_embeddings 只声明接口范围，不证明每个长度已充分训练。",
        "evidence": [
          {
            "sourceId": "minimax-m25-config",
            "locator": "JSON：max_position_embeddings / rope_theta / num_mtp_modules"
          }
        ]
      }
    ],
    "reviewedSections": [
      "JSON：num_hidden_layers / hidden_size / num_attention_heads / num_local_experts",
      "JSON：max_position_embeddings / rope_theta / num_mtp_modules",
      "JSON：quantization_config",
      "JSON：scoring_func / use_routing_bias / qk_norm_type"
    ],
    "remainingQuestions": [
      "配置不包含预训练数据、loss 权重、主训练精度、学习率日程或生产并行拓扑。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。本项为官方发布/部署参考，不能独立证明预训练过程。"
  },
  {
    "sourceId": "glm-5-card",
    "chapterIds": [
      "evaluation",
      "systems",
      "overview"
    ],
    "organizations": [
      "glm"
    ],
    "domains": [
      "evaluation",
      "systems",
      "architecture"
    ],
    "problem": "如何从 GLM-5 模型卡核对训练规模声明并复现不同 agent 评测协议。",
    "mechanism": "将一方规模声明、基准脚注与实际服务命令分开登记。",
    "details": [
      {
        "topic": "发布规模声明",
        "content": "官方写明 744B total、40B active、28.5T pretraining tokens，并集成 DSA；slime 异步 RL 是后训练基础设施。",
        "whyItMatters": "参数、预训练预算与 RL 工程属于不同项目。",
        "scope": "第一方模型卡冻结快照；部署命令与评测协议不当作预训练配置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-5-card",
            "locator": "Introduction"
          }
        ]
      },
      {
        "topic": "评测任务特定预算",
        "content": "HLE 默认 text-only，max generation131072、temperature1/top_p0.95；SWE-bench 采用 OpenHands、max_new_tokens16384、200K context。",
        "whyItMatters": "榜单不能脱离任务各自 budget 和 scaffold。",
        "scope": "第一方模型卡冻结快照；部署命令与评测协议不当作预训练配置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-5-card",
            "locator": "Footnote：HLE；SWE-bench"
          }
        ]
      },
      {
        "topic": "服务与解析器",
        "content": "vLLM 示例 TP8、gpu memory utilization0.85、MTP speculative tokens3、tool parser glm47/reasoning parser glm45；SGLang 示例另用 EAGLE 参数。",
        "whyItMatters": "同一权重在不同引擎中的解码和 parser 配置并不相同。",
        "scope": "第一方模型卡冻结快照；部署命令与评测协议不当作预训练配置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glm-5-card",
            "locator": "Serve GLM-5 Locally：Deploy"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "评测预算应按任务保存",
        "whenToUse": "复核官方跨基准综合表现",
        "howToApply": "为每基准建立 context、max generation、temperature、tools、judge 和框架版本清单。",
        "howToCheck": "同一模型在等预算和原始官方预算分别评估。",
        "limit": "一方模型卡无法把最终 agent 提升独立归因到预训练扩展。",
        "evidence": [
          {
            "sourceId": "glm-5-card",
            "locator": "Footnote：HLE；SWE-bench"
          }
        ]
      },
      {
        "idea": "服务验收同时覆盖结构化输出解析",
        "whenToUse": "从权重部署到可用 agent API",
        "howToApply": "对照官方 parser 和 speculative 参数，测试工具调用、思考边界及多轮回传。",
        "howToCheck": "比较不启用和启用 MTP 的输出一致性、接受率与吞吐。",
        "limit": "部署 TP8 或 GPU 利用率0.85 不能反推预训练并行和硬件。",
        "evidence": [
          {
            "sourceId": "glm-5-card",
            "locator": "Serve GLM-5 Locally：Deploy"
          }
        ]
      }
    ],
    "reviewedSections": [
      "Introduction",
      "Footnote：HLE；SWE-bench",
      "Serve GLM-5 Locally：Deploy"
    ],
    "remainingQuestions": [
      "模型卡缺少完整预训练消融和训练系统细节；正式架构维度应以论文 Appendix A 交叉核查。"
    ],
    "coverageNote": "已回读本地一手来源并核对以下机制、设置与边界；这是逐篇重点审阅，不声称穷尽全文每个附录。本项为官方发布/部署参考，不能独立证明预训练过程。"
  }
]
