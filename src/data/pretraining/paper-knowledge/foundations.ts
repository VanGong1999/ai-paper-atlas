import type { PaperKnowledge } from './types'

export const papers: PaperKnowledge[] = [
  {
    "sourceId": "attention",
    "chapterIds": [
      "architecture",
      "optimization"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "optimization"
    ],
    "problem": "如何在不使用循环的条件下连接序列位置？",
    "mechanism": "用带因果掩码的注意力读取上下文，再逐位置做前馈变换。",
    "details": [
      {
        "topic": "自回归约束",
        "content": "解码器同时使用右移一位的输出嵌入与屏蔽未来位置的自注意力；非法位置在 softmax 前设为负无穷。",
        "whyItMatters": "只有掩码与标签对齐同时正确，才能避免答案泄漏。",
        "scope": "原始翻译 Transformer 解码器",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "attention",
            "page": 3,
            "locator": "§3.1 Encoder and Decoder Stacks"
          },
          {
            "sourceId": "attention",
            "page": 5,
            "locator": "§3.2.3 causal mask"
          }
        ]
      },
      {
        "topic": "按长度组成 token 批",
        "content": "英德使用约 450 万句对、共享约 37000 BPE 词表；按近似长度分组，每批约 25000 源 token 和 25000 目标 token。",
        "whyItMatters": "固定句数并不固定计算量；长度分组降低填充开销。",
        "scope": "WMT14 英德训练",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "attention",
            "page": 7,
            "locator": "§5.1 Training Data and Batching"
          }
        ]
      },
      {
        "topic": "先升后降的学习率",
        "content": "Adam β1=0.9、β2=0.98、ε=1e-9；lr=d_model^(-0.5)·min(step^(-0.5),step·warmup^(-1.5))，warmup=4000。",
        "whyItMatters": "模型宽度和优化步数共同进入调度，不能只复制峰值学习率。",
        "scope": "论文 base/big 训练设置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "attention",
            "page": 7,
            "locator": "§5.3 Optimizer"
          }
        ]
      },
      {
        "topic": "控制计算量比较头数",
        "content": "表3固定计算量改变头数；单头比最佳配置低0.9 BLEU，更多头也不总更好；该表采用 newstest2013、未做 checkpoint 平均。",
        "whyItMatters": "头数消融需要注明推理和 checkpoint 口径。",
        "scope": "英德开发集消融",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "attention",
            "page": 9,
            "locator": "§6.2 Table 3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用泄漏测试验收因果掩码",
        "whenToUse": "实现自回归训练",
        "howToApply": "保持前缀不变只改后缀，比较前缀 logits；同时检查标签右移。",
        "howToCheck": "前缀 logits 在数值容差内相等。",
        "limit": "dropout 应关闭；这是由掩码机制导出的验收。",
        "evidence": [
          {
            "sourceId": "attention",
            "page": 5,
            "locator": "§3.2.3"
          }
        ]
      },
      {
        "idea": "以 token 与长度分布记录吞吐",
        "whenToUse": "训练长度差异大的语料",
        "howToApply": "按长度分桶并记录真实 token、padding token 与步时。",
        "howToCheck": "在相同真实 token 预算比较吞吐与验证损失。",
        "limit": "论文为翻译句对，长文打包另需边界策略。",
        "evidence": [
          {
            "sourceId": "attention",
            "page": 7,
            "locator": "§5.1"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1–3.4",
      "§5.1–5.3",
      "§6.2 Table 3"
    ],
    "remainingQuestions": [
      "附录注意力可视化尚未逐图审阅。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "bert",
    "chapterIds": [
      "objectives",
      "optimization"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "optimization",
      "data"
    ],
    "problem": "双向编码如何避免直接看到被预测的词？",
    "mechanism": "只对选中的词片计算预测损失，输入随机替换以缓解预训练与微调差异。",
    "details": [
      {
        "topic": "三路替换",
        "content": "随机选择15%的 WordPiece；其中80%变成 [MASK]、10%换随机词、10%保持原词。",
        "whyItMatters": "保持原词与随机词使表示不只依赖人工掩码。",
        "scope": "MLM 预训练",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bert",
            "page": 12,
            "locator": "Appendix A.1 Masked LM"
          }
        ]
      },
      {
        "topic": "句对负例",
        "content": "50%的 B 为 A 的真实后续，另50%为随机句段；A/B 可以长于自然句，组合长度不超过512。",
        "whyItMatters": "NSP 的负采样定义决定模型实际学到的关系。",
        "scope": "原始 BERT NSP",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bert",
            "page": 13,
            "locator": "Appendix A.2"
          }
        ]
      },
      {
        "topic": "短到长训练",
        "content": "90%步骤使用长度128，余下10%使用512，以降低二次注意力成本并学习长位置嵌入。",
        "whyItMatters": "长上下文覆盖率需要与总步骤一起报告。",
        "scope": "BERT 预训练日程",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "bert",
            "page": 13,
            "locator": "Appendix A.2"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "对被选 token 的比例单独审计",
        "whenToUse": "实现掩码语言模型",
        "howToApply": "统计选择率、三个替换分支频率和仅选中位置的 loss mask。",
        "howToCheck": "大样本统计接近15%与80/10/10，未选位置不贡献损失。",
        "limit": "按词片抽样不等于按整词抽样。",
        "evidence": [
          {
            "sourceId": "bert",
            "page": 13,
            "locator": "Appendix A.2"
          }
        ]
      },
      {
        "idea": "把短序列训练当作计算预算选择",
        "whenToUse": "先做短输入基线再扩长",
        "howToApply": "固定总真实 token 预算，比较全长与短到长日程；保留长位置验证集。",
        "howToCheck": "同时报告步时、长位置损失和下游效果。",
        "limit": "原文采用绝对位置嵌入，比例不可直接套给 RoPE。",
        "evidence": [
          {
            "sourceId": "bert",
            "page": 13,
            "locator": "Appendix A.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3",
      "Appendix A.1–A.3"
    ],
    "remainingQuestions": [
      "尚未逐一提取附录下游任务微调搜索结果。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "t5",
    "chapterIds": [
      "objectives",
      "data"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "data",
      "optimization"
    ],
    "problem": "如何把不同语言任务放在同一训练接口里比较？",
    "mechanism": "统一成文本输入到文本输出，并控制预训练目标、语料和预算。",
    "details": [
      {
        "topic": "三句跨度去重",
        "content": "C4 对重复出现的任意三句跨度只保留一份；英文过滤使用 langdetect 概率至少0.99。",
        "whyItMatters": "去重粒度和语言阈值影响保留的语料分布。",
        "scope": "April 2019 Common Crawl 清洗",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "t5",
            "page": 6,
            "locator": "§2.2 C4"
          }
        ]
      },
      {
        "topic": "预测缺失片段",
        "content": "简化去噪目标用 sentinel 替代被破坏跨度，目标只包含缺失文本；不同于重建整个原文。",
        "whyItMatters": "减少目标长度可改变每步成本，比较目标须考虑计算。",
        "scope": "§3.3.2 对照",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "t5",
            "page": 22,
            "locator": "§3.3.2 Table 5"
          }
        ]
      },
      {
        "topic": "跨度长度实验",
        "content": "腐蚀率固定15%，比较平均跨度2、3、5、10；3在多数非翻译任务略优于独立随机腐蚀，10在部分任务较差。",
        "whyItMatters": "腐蚀率与跨度长度是两个独立控制变量。",
        "scope": "T5 预训练目标消融",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "t5",
            "page": 24,
            "locator": "§3.3.4 Table 7"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "比较目标时同时匹配 token 与成本",
        "whenToUse": "选择去噪目标",
        "howToApply": "记录原文、编码器、解码器 token 数，并分别做等步骤与等计算预算比较。",
        "howToCheck": "核查目标缩短是否解释吞吐变化，保留相同下游微调协议。",
        "limit": "论文没有证明所有任务都偏好跨度3。",
        "evidence": [
          {
            "sourceId": "t5",
            "page": 24,
            "locator": "§3.3.4–3.3.5"
          }
        ]
      },
      {
        "idea": "审计去重规则的实际删除单位",
        "whenToUse": "构建清洗流水线",
        "howToApply": "用重复三句、重复整文和共享短引言的合成样本测试规则。",
        "howToCheck": "输出每种样本的保留结果及被删 token 比例。",
        "limit": "三句去重不能替代近似去重或测试污染检查。",
        "evidence": [
          {
            "sourceId": "t5",
            "page": 6,
            "locator": "§2.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1–2.2",
      "§3.3.2–3.3.5",
      "§3.4 导言"
    ],
    "remainingQuestions": [
      "其余数据集、模型大小和多任务混合消融尚未穷尽。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "gpt2",
    "chapterIds": [
      "objectives",
      "architecture",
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
    "problem": "如何让单一语言模型跨任务使用？",
    "mechanism": "用网页文本训练续写模型，以任务文本与候选续写概率完成零样本评估。",
    "details": [
      {
        "topic": "残差初始化与归一化",
        "content": "LayerNorm 移到子块输入，并在最终注意力块后增加归一化；残差层权重初始化缩放1/√N，N为残差层数量。",
        "whyItMatters": "深度增加时要控制残差累积幅度。",
        "scope": "GPT-2 架构修改",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt2",
            "page": 4,
            "locator": "§2.3 Model"
          }
        ]
      },
      {
        "topic": "字节 BPE 与上下文",
        "content": "词表扩至50257，上下文从512增到1024；字节层表示提供可逆文本建模基础。",
        "whyItMatters": "分词改变 token 数与困惑度的比较单位。",
        "scope": "GPT-2 tokenizer/model",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt2",
            "page": 4,
            "locator": "§2.2–2.3"
          }
        ]
      },
      {
        "topic": "重叠审计的实际单位",
        "content": "表6统计测试集8-gram与训练集的重叠；CoQA 新闻域约15%文档在 WebText 中，重叠部分高约3 F1。",
        "whyItMatters": "文档重叠可能提升分数，即使测试问答本身未出现。",
        "scope": "WebText 污染分析",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt2",
            "page": 8,
            "locator": "§4 Table 6"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先定义可逆文本计分协议",
        "whenToUse": "跨 tokenizer 比较语言模型",
        "howToApply": "保存原始文本与可逆去分词器，按同一文本事件计算对数概率。",
        "howToCheck": "检验反向还原并注明 per-token/per-byte 单位。",
        "limit": "原文去分词修正不意味着不同词表的 token PPL 可直接横比。",
        "evidence": [
          {
            "sourceId": "gpt2",
            "page": 5,
            "locator": "§3.1 Language Modeling"
          }
        ]
      },
      {
        "idea": "把文档与问答泄漏分开审计",
        "whenToUse": "评估网页训练模型",
        "howToApply": "分别匹配背景文档、题目和答案；报告干净与重叠子集。",
        "howToCheck": "比较子集分数并记录重叠 n-gram 长度。",
        "limit": "重叠与高分的相关性不是单独的因果证明。",
        "evidence": [
          {
            "sourceId": "gpt2",
            "page": 8,
            "locator": "§4 把文档与问答泄漏分开审计"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.2–2.3",
      "§3.1",
      "§4"
    ],
    "remainingQuestions": [
      "WebText 完整内容未公开，无法据论文重建同一语料。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "gpt3",
    "chapterIds": [
      "data",
      "optimization",
      "evaluation"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "data",
      "optimization",
      "evaluation"
    ],
    "problem": "如何把大模型训练和上下文示例评估做成明确协议？",
    "mechanism": "训练时有偏混合高质量语料，评估时固定零/单/少样本定义并审计污染。",
    "details": [
      {
        "topic": "质量分类不是硬阈值",
        "content": "附录A用 Spark tokenizer 与 HashingTF 特征训练逻辑回归；以WebText、Wikipedia、书籍为正例、原始 Common Crawl 为负例，按 Pareto(α=9)>1-score保留。",
        "whyItMatters": "随机保留避免仅取最高分文档，质量分仍只是代理。",
        "scope": "GPT-3 Common Crawl 清洗",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt3",
            "page": 43,
            "locator": "Appendix A"
          }
        ]
      },
      {
        "topic": "去重与数据优先级",
        "content": "MinHashLSH 使用10 hashes；域内去重，并从 Common Crawl 模糊移除 WebText，整体语料平均缩小约10%；高质量域可重复2–3轮。",
        "whyItMatters": "去重和混合采样共同决定实际见到的数据。",
        "scope": "GPT-3 数据混合",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt3",
            "page": 43,
            "locator": "Appendix A；Table 2.2 p8"
          },
          {
            "sourceId": "gpt3",
            "page": 8,
            "locator": "§2.2 Table 2.2 data mixture"
          }
        ]
      },
      {
        "topic": "调度以 token 为时钟",
        "content": "前375M token线性热身；260B token余弦降至峰值10%后保持；批从32k token在最初4–12B token渐增，按模型大小调整。",
        "whyItMatters": "批量变化时按步骤计时会改变实际 token 日程。",
        "scope": "所有 GPT-3 规模训练",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt3",
            "page": 43,
            "locator": "Appendix B"
          }
        ]
      },
      {
        "topic": "污染检查有过滤条件",
        "content": "去污染忽略匹配超过10个训练文档的13-gram；审计 N 取任务样本词长5分位，非合成任务下限8、上限13，忽略大小写标点空白。",
        "whyItMatters": "通用短语排除与 N 的选择决定误报率。",
        "scope": "测试重叠审计",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpt3",
            "page": 44,
            "locator": "Appendix C"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把质量分布而非阈值当作控制对象",
        "whenToUse": "构建网页选择器",
        "howToApply": "记录正负训练域和文档保留概率，抽样人工检查各分位内容。",
        "howToCheck": "在等 token 的域外验证集比较过滤与未过滤。",
        "limit": "正例域偏好会进入分类器，不是普适质量判定。",
        "evidence": [
          {
            "sourceId": "gpt3",
            "page": 43,
            "locator": "Appendix A"
          }
        ]
      },
      {
        "idea": "按已消费 token 恢复调度",
        "whenToUse": "变批量训练或断点恢复",
        "howToApply": "checkpoint 保存已见 token 与批量增长状态，恢复后重算学习率。",
        "howToCheck": "在同一 token 位置核对连续运行与恢复运行的 lr/batch。",
        "limit": "原文具体数值针对该模型族，不是默认最优设置。",
        "evidence": [
          {
            "sourceId": "gpt3",
            "page": 43,
            "locator": "Appendix B"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.2 Table 2.2",
      "Appendix A–C"
    ],
    "remainingQuestions": [
      "尚未逐任务核对全部少样本模板及附录污染结果。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "sentencepiece",
    "chapterIds": [
      "objectives",
      "data"
    ],
    "organizations": [],
    "domains": [
      "data",
      "architecture"
    ],
    "problem": "不依赖语言专用分词器，如何得到可复现子词输入？",
    "mechanism": "把规范化、训练、编码和解码一起封装，并显式表示空白。",
    "details": [
      {
        "topic": "可逆性的边界",
        "content": "Decoder 是 Encoder 的逆：Decode(Encode(Normalize(text)))=Normalize(text)。",
        "whyItMatters": "保证的是规范化后的文本还原，不是原始字节完全无损。",
        "scope": "SentencePiece 接口",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "sentencepiece",
            "page": 2,
            "locator": "§2 System Overview"
          }
        ]
      },
      {
        "topic": "规范化也是模型配置",
        "content": "默认 Unicode NFKC，以字符串映射及最左最长匹配实现；模型文件保存规范化规则。",
        "whyItMatters": "同一词表配不同规范化会生成不同输入。",
        "scope": "SentencePiece 正规化器",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "sentencepiece",
            "page": 3,
            "locator": "§2.1 Normalization"
          }
        ]
      },
      {
        "topic": "高效 BPE",
        "content": "用二叉堆管理待合并符号，将长度N字符串的 BPE 分割从朴素O(N²)降到O(N log N)。",
        "whyItMatters": "分词开销会影响大语料预处理吞吐。",
        "scope": "BPE 实现",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "sentencepiece",
            "page": 3,
            "locator": "§2.2 Training and Segmentation"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把规范化与词表一起版本化",
        "whenToUse": "发布 tokenizer",
        "howToApply": "保存模型文件、规范化选项与Unicode测试字符串。",
        "howToCheck": "检查全角、组合字符、空白的规范化后往返一致。",
        "limit": "NFKC可能折叠用户希望区分的符号。",
        "evidence": [
          {
            "sourceId": "sentencepiece",
            "page": 3,
            "locator": "§2.1"
          }
        ]
      },
      {
        "idea": "区分训练分词随机性与评估确定性",
        "whenToUse": "使用 unigram 子词采样",
        "howToApply": "训练可采样多个分割，验证固定确定性编码并记录随机种子。",
        "howToCheck": "比较每句 token 长度分布与固定验证损失。",
        "limit": "子词正则化不自动适用于固定词表的已有模型。",
        "evidence": [
          {
            "sourceId": "sentencepiece",
            "page": 4,
            "locator": "§3 Subword Regularization"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2–§3"
    ],
    "remainingQuestions": [
      "尚未完整重做英日翻译实验或速度基准。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "roformer",
    "chapterIds": [
      "architecture",
      "architecture"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "context"
    ],
    "problem": "如何让注意力分数携带相对位置？",
    "mechanism": "在查询和键上施加位置相关旋转，使内积通过旋转差体现相对位移。",
    "details": [
      {
        "topic": "位置通过乘法进入",
        "content": "RoPE 不把位置向量加到内容表示，而以旋转矩阵作用于查询/键；旋转矩阵乘积编码相对位置。",
        "whyItMatters": "保持内容向量范数，改变匹配方向。",
        "scope": "RoFormer §3",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "roformer",
            "page": 5,
            "locator": "§3.1–3.2"
          }
        ]
      },
      {
        "topic": "成对维度旋转",
        "content": "图1把查询/键的二维坐标对以 mθ_i 旋转；每个频率对应一个二维平面。",
        "whyItMatters": "实现时必须保持维度配对和位置索引一致。",
        "scope": "RoPE 多维构造",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "roformer",
            "page": 5,
            "locator": "Figure 1"
          }
        ]
      },
      {
        "topic": "线性注意力的接法",
        "content": "在线性注意力中，对非负映射ϕ(q)、φ(k)输出再旋转；式19的分母仍用未旋转的非负特征。",
        "whyItMatters": "不能把整个 softmax 注意力公式机械搬到线性注意力。",
        "scope": "§3.3 线性注意力扩展",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "roformer",
            "page": 6,
            "locator": "Equations 18–19"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用内积恒等式测试 RoPE 实现",
        "whenToUse": "替换位置编码或移植内核",
        "howToApply": "对同一q/k整体平移位置并计算旋转后内积，同时检查向量范数。",
        "howToCheck": "相对位移不变时内积一致，旋转前后范数一致。",
        "limit": "该代数性质不保证超出训练长度的任务效果。",
        "evidence": [
          {
            "sourceId": "roformer",
            "page": 5,
            "locator": "§3.2"
          }
        ]
      },
      {
        "idea": "审计线性注意力分子分母的位置处理",
        "whenToUse": "把 RoPE 接到核化注意力",
        "howToApply": "按式19分别实现旋转后的分子和未旋转分母，与小规模直接求和对照。",
        "howToCheck": "验证分母非负与有限性，比较直接实现误差。",
        "limit": "仅适用于论文给出的特征映射与归一化形式。",
        "evidence": [
          {
            "sourceId": "roformer",
            "page": 6,
            "locator": "§3.3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1–3.3"
    ],
    "remainingQuestions": [
      "长距离衰减证明和所有长文本实验尚未逐项核对。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "rmsnorm",
    "chapterIds": [
      "architecture",
      "optimization"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "optimization",
      "stability"
    ],
    "problem": "归一化是否必须减去均值？",
    "mechanism": "使用平方均值的平方根缩放激活，保留缩放不变性，省去重新居中。",
    "details": [
      {
        "topic": "归一化的几何含义",
        "content": "RMS 对激活缩放后使向量位于半径√n的球面；省去均值相减，保留缩放不变性。",
        "whyItMatters": "维度n进入尺度，不能把RMS直接替换成欧氏范数。",
        "scope": "RMSNorm 理论机制",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "rmsnorm",
            "page": 4,
            "locator": "§4 RMSNorm"
          }
        ]
      },
      {
        "topic": "部分估计有稳定性代价",
        "content": "pRMSNorm 从部分元素估计 RMS；小样本可出现梯度爆炸，论文也观察到6.25%比例可收敛。",
        "whyItMatters": "减少归约元素不等于免费加速。",
        "scope": "§5 pRMSNorm",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "rmsnorm",
            "page": 5,
            "locator": "§5 部分估计有稳定性代价"
          }
        ]
      },
      {
        "topic": "加速依赖框架与模型",
        "content": "Transformer 表4以 Tesla V100 测每1000步耗时，LayerNorm 248s、RMSNorm 231s；多数其他实验默认 TITAN X，时间均值来自3次运行。",
        "whyItMatters": "不同设备与算子实现不能混成统一加速比。",
        "scope": "翻译实验计时",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "rmsnorm",
            "page": 7,
            "locator": "§6.1 Table 4；§6 p5"
          },
          {
            "sourceId": "rmsnorm",
            "page": 5,
            "locator": "§6 timing protocol"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "以宽度不变性验收归一化",
        "whenToUse": "编写 RMSNorm 内核",
        "howToApply": "用不同宽度与输入倍率测试输出RMS、梯度和ε附近行为。",
        "howToCheck": "与高精度参考比对，排查把sum误当mean。",
        "limit": "可训练增益会改变最终输出RMS，应先设为1。",
        "evidence": [
          {
            "sourceId": "rmsnorm",
            "page": 4,
            "locator": "§4 以宽度不变性验收归一化"
          }
        ]
      },
      {
        "idea": "在目标内核上重测节省",
        "whenToUse": "替换 LayerNorm",
        "howToApply": "固定模型、精度和批量，分别测归一化算子与端到端步时。",
        "howToCheck": "记录多次运行均值及验证损失，确认耗时占比。",
        "limit": "原文速度不是现代融合内核的保证。",
        "evidence": [
          {
            "sourceId": "rmsnorm",
            "page": 7,
            "locator": "Table 4"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3–§5",
      "§6.1 Tables 3–5"
    ],
    "remainingQuestions": [
      "未逐项提取CNN阅读理解及其他任务附录设置。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "glu",
    "chapterIds": [
      "architecture",
      "optimization"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "architecture",
      "optimization"
    ],
    "problem": "增加门控后收益是否只是多了参数？",
    "mechanism": "让一条非线性分支逐元素调制另一条线性分支，同时缩小中间宽度控制预算。",
    "details": [
      {
        "topic": "三矩阵与宽度配平",
        "content": "FFN_SwiGLU=(Swish(xW)⊗xV)W2；原两矩阵 FFN 的3072隐藏宽度降至2048，使参数量和运算量匹配。",
        "whyItMatters": "门控比较要控制多出的第三个矩阵。",
        "scope": "T5 base 门控消融",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "glu",
            "page": 2,
            "locator": "§2–§3.1"
          }
        ]
      },
      {
        "topic": "预训练实验控制",
        "content": "C4跨度填充训练524288步，batch128，输入512、输出114；Adafactor与逆平方根调度，最后10%线性衰减，预训练无dropout。",
        "whyItMatters": "dropout差异会混淆架构对比。",
        "scope": "§3.2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glu",
            "page": 3,
            "locator": "§3.2"
          }
        ]
      },
      {
        "topic": "区分种子与checkpoint挑选",
        "content": "短跑65536步每结构4次以估计变异；完整模型每个只微调一次，各任务报告微调中最佳checkpoint，嵌入冻结。",
        "whyItMatters": "短跑方差与完整下游结果的置信度不同。",
        "scope": "§3.2–3.3",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "glu",
            "page": 3,
            "locator": "§3.2–3.3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "以等矩阵预算比较门控",
        "whenToUse": "替换FFN",
        "howToApply": "将三矩阵隐藏宽度设为基线2/3，保持训练语料和dropout相同。",
        "howToCheck": "同时核对参数量、FLOPs、验证损失及步时。",
        "limit": "对齐理论FLOPs不保证内核执行时间相同。",
        "evidence": [
          {
            "sourceId": "glu",
            "page": 2,
            "locator": "§3.1"
          }
        ]
      },
      {
        "idea": "把评估中的选优写清楚",
        "whenToUse": "比较微小架构收益",
        "howToApply": "区分多随机种子、一次微调与多checkpoint选优。",
        "howToCheck": "复跑种子并比较收益是否超过方差。",
        "limit": "原文并未给出全部完整训练的多种子置信区间。",
        "evidence": [
          {
            "sourceId": "glu",
            "page": 3,
            "locator": "§3.2–3.3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2–§3.3 Tables 1–4"
    ],
    "remainingQuestions": [
      "论文未给出门控更好的完整因果解释；不能把作者猜测当证明。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "scaling-laws",
    "chapterIds": [
      "scaling",
      "optimization"
    ],
    "organizations": [
      "openai"
    ],
    "domains": [
      "optimization",
      "evaluation"
    ],
    "problem": "给定计算预算，参数、数据和训练步数怎样分配？",
    "mechanism": "分别隔离容量、数据和计算瓶颈，拟合验证交叉熵的幂律。",
    "details": [
      {
        "topic": "变量定义",
        "content": "N排除词表与位置嵌入；D为数据token，B为批token，S为更新步；非嵌入训练计算近似C=6NBS。",
        "whyItMatters": "不同参数与FLOPs口径会改变拟合横轴。",
        "scope": "自回归 Transformer scaling",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "scaling-laws",
            "page": 6,
            "locator": "§1.3 Glossary"
          }
        ]
      },
      {
        "topic": "单瓶颈拟合有条件",
        "content": "L(N)约指数0.076要求足量数据并收敛；L(D)约指数0.095使用大模型和早停；最优计算指数约0.050。",
        "whyItMatters": "不能把各曲线拟合条件混成同一实验。",
        "scope": "论文§1.2经验律",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "scaling-laws",
            "page": 4,
            "locator": "Equations 1.1–1.3"
          }
        ]
      },
      {
        "topic": "临界批量区分时间和计算",
        "content": "Bcrit定义时间与计算折中；Cmin对应远小于临界批量，Smin对应远大于临界批量，二者不是同一次训练的实际量。",
        "whyItMatters": "大批减少串行步数未必减少计算。",
        "scope": "临界批量分析",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "scaling-laws",
            "page": 6,
            "locator": "§1.3；§5.1"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "拟合前统一成本与损失口径",
        "whenToUse": "做小模型预算外推",
        "howToApply": "固定tokenizer/验证分布并明确是否排除嵌入与注意力成本，记录N、B、S。",
        "howToCheck": "留出部分模型规模检验预测误差。",
        "limit": "经验指数只覆盖该数据与实验范围。",
        "evidence": [
          {
            "sourceId": "scaling-laws",
            "page": 6,
            "locator": "§2 拟合前统一成本与损失口径"
          }
        ]
      },
      {
        "idea": "分别报告耗时最优与计算最优",
        "whenToUse": "调批量或集群规模",
        "howToApply": "对一组批量记录达到目标损失所需token、步数与墙钟时间。",
        "howToCheck": "绘制计算和时间的Pareto曲线。",
        "limit": "Bcrit需要测量，不能由参数量唯一推断。",
        "evidence": [
          {
            "sourceId": "scaling-laws",
            "page": 6,
            "locator": "§1.3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§1.2–§2",
      "§5.3"
    ],
    "remainingQuestions": [
      "附录全部拟合诊断及训练超参数尚未穷尽。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "chinchilla",
    "chapterIds": [
      "scaling",
      "recipes"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "optimization",
      "evaluation"
    ],
    "problem": "固定FLOPs时应选多大的模型和多少token？",
    "mechanism": "同时扫描模型与训练token，寻找等计算曲线的损失谷底。",
    "details": [
      {
        "topic": "IsoFLOP 对照",
        "content": "同一FLOP预算通过调整训练token比较不同模型；余弦周期与目标预算匹配，每条曲线覆盖足够规模以看到明确最小值，再拟合抛物线。",
        "whyItMatters": "若最小值落在扫描边缘，无法可靠判断最优规模。",
        "scope": "Approach 2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chinchilla",
            "page": 6,
            "locator": "§3.2 Figure 3"
          }
        ]
      },
      {
        "topic": "两个自由度的经验指数",
        "content": "IsoFLOP方法拟合N_opt∝C^0.49、D_opt∝C^0.51。",
        "whyItMatters": "近似等比例增长是拟合结果而非逐模型定理。",
        "scope": "Approach 2范围",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chinchilla",
            "page": 6,
            "locator": "§3.2"
          }
        ]
      },
      {
        "topic": "稳健的参数化拟合",
        "content": "L̂(N,D)=E+A/N^α+B/D^β；以L-BFGS最小化预测与观测log loss之间的Huber损失。",
        "whyItMatters": "E表示不可约损失，稳健拟合降低离群训练点影响。",
        "scope": "Approach 3",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chinchilla",
            "page": 6,
            "locator": "§3.3 Equations 2–3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "让学习率终点随预算变化",
        "whenToUse": "做计算最优扫描",
        "howToApply": "每条候选训练都把衰减周期对齐其token终点，扫描谷底两侧。",
        "howToCheck": "检查最优点是否在扫描内部，并做留出预算预测。",
        "limit": "若其他超参数失配，谷底也会偏移。",
        "evidence": [
          {
            "sourceId": "chinchilla",
            "page": 6,
            "locator": "§3.2"
          }
        ]
      },
      {
        "idea": "给外推保留误差而非单个比例",
        "whenToUse": "估算更大训练配方",
        "howToApply": "并行拟合等计算谷底与参数化损失，比较预算建议。",
        "howToCheck": "用尚未参与拟合的训练点验证loss和最优N。",
        "limit": "原文不支持把固定tokens/parameter比当所有数据与模型通则。",
        "evidence": [
          {
            "sourceId": "chinchilla",
            "page": 6,
            "locator": "§3.2–3.3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.2–3.3"
    ],
    "remainingQuestions": [
      "附录拟合敏感性与全部大模型评估尚未穷尽。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "adamw",
    "chapterIds": [
      "optimization"
    ],
    "organizations": [],
    "domains": [
      "optimization",
      "stability"
    ],
    "problem": "为什么Adam中的L2惩罚不等价于权重衰减？",
    "mechanism": "把参数收缩从经自适应预处理的梯度中分离，单独执行。",
    "details": [
      {
        "topic": "衰减直接作用参数",
        "content": "权重衰减更新θ_(t+1)=(1−λ)θ_t−α∇f_t；在自适应优化里，放进梯度的L2项会被逐参数缩放。",
        "whyItMatters": "两种实现即使名称相同也可能训练出不同模型。",
        "scope": "§2 AdamW 推导",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "adamw",
            "page": 2,
            "locator": "§2 Equation 1"
          }
        ]
      },
      {
        "topic": "调度仍有作用",
        "content": "论文比较固定、阶梯下降和余弦调度；Adam逐坐标自适应并不消除全局学习率调度的作用。",
        "whyItMatters": "优化器名不能替代完整训练日程。",
        "scope": "CIFAR10 ResNet26对照",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "adamw",
            "page": 5,
            "locator": "Figure 1"
          }
        ]
      },
      {
        "topic": "长跑与短跑可能分叉",
        "content": "1800 epoch实验固定初始lr=0.001，比较Adam的12个L2设置与AdamW的7个归一化衰减设置；曲线前半可能相近而后期不同。",
        "whyItMatters": "短跑筛选可能错过泛化差异。",
        "scope": "图3实验",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "adamw",
            "page": 7,
            "locator": "§4 Figure 3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "核对衰减是否进入动量",
        "whenToUse": "迁移Adam配置",
        "howToApply": "用零任务梯度的单参数例子跟踪参数、m、v变化。",
        "howToCheck": "解耦衰减应收缩参数但不把衰减项累积进梯度矩。",
        "limit": "具体实现是否乘lr须按优化器约定核验。",
        "evidence": [
          {
            "sourceId": "adamw",
            "page": 2,
            "locator": "§2 核对衰减是否进入动量"
          }
        ]
      },
      {
        "idea": "联合扫描学习率与衰减后看长期曲线",
        "whenToUse": "调正则化",
        "howToApply": "选少量二维网格并记录同一预算下的训练/验证曲线。",
        "howToCheck": "检查最优设置是否随日程或总训练长度变化。",
        "limit": "论文图像实验的数值不直接等于语言模型最优值。",
        "evidence": [
          {
            "sourceId": "adamw",
            "page": 5,
            "locator": "§4 Figure 1"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2",
      "§4 Figures 1–3"
    ],
    "remainingQuestions": [
      "Appendix B.1归一化衰减推导尚未完整提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "data-constrained",
    "chapterIds": [
      "scaling",
      "data"
    ],
    "organizations": [],
    "domains": [
      "data",
      "optimization",
      "evaluation"
    ],
    "problem": "独立数据有限时，多训练几轮值多少？",
    "mechanism": "把总见过token换成会随重复次数饱和的有效数据量。",
    "details": [
      {
        "topic": "重复数据有效量",
        "content": "D′=U_D+U_D R*_D(1−exp(−R_D/R*_D))；U_D为独立token，R_D为首次之外重复轮数，R*_D由数据拟合。",
        "whyItMatters": "总token与新增信息量不再等同。",
        "scope": "§3.1重复数据经验模型",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "data-constrained",
            "page": 4,
            "locator": "Equation 5"
          }
        ]
      },
      {
        "topic": "零重复边界",
        "content": "R_D=0时D′=U_D；R_D远小于R*_D时近似D′≈U_D(1+R_D)，重复很多次后增益饱和。",
        "whyItMatters": "模型解释少量重复可接近新数据，但不是无限重复有效。",
        "scope": "§3.1公式极限",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "data-constrained",
            "page": 4,
            "locator": "§3.1"
          }
        ]
      },
      {
        "topic": "跨分布用下游评估",
        "content": "质量过滤对照含Wikipedia模型选最低困惑度25%的44B token，以及100字符重叠去重剩21B；不同语料loss不可直接比较，因此用19任务、0至5样本合成114分数。",
        "whyItMatters": "过滤会改变验证分布与需要重复的轮数。",
        "scope": "数据策略对照",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "data-constrained",
            "page": 8,
            "locator": "§7 Figure 6"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把独立token和总token分开计账",
        "whenToUse": "低资源语言或小型领域语料",
        "howToApply": "记录唯一数据量、重复轮数与总计算，扫描模型大小和轮数。",
        "howToCheck": "用未重复验证数据和任务指标检查饱和点。",
        "limit": "论文约4轮无显著下降的现象不保证所有领域。",
        "evidence": [
          {
            "sourceId": "data-constrained",
            "page": 8,
            "locator": "§7 把独立token和总token分开计账"
          }
        ]
      },
      {
        "idea": "用共同任务集比较清洗与扩充",
        "whenToUse": "权衡更多噪声数据与更少干净数据",
        "howToApply": "保持总计算预算，对两方案使用同一外部任务集。",
        "howToCheck": "同时报告独立token、轮数和各任务结果，避免只报各自loss。",
        "limit": "评估任务分布也会偏向某种数据。",
        "evidence": [
          {
            "sourceId": "data-constrained",
            "page": 8,
            "locator": "§7 用共同任务集比较清洗与扩充"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1",
      "§7及Appendix N/K引用说明"
    ],
    "remainingQuestions": [
      "未逐页提取附录N全部过滤实现及所有重复曲线。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "pile",
    "chapterIds": [
      "data",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "data",
      "evaluation"
    ],
    "problem": "如何研究多域语料，而不把规模与来源收益混淆？",
    "mechanism": "给出可分域评估的语料集合，并做等大小训练对照。",
    "details": [
      {
        "topic": "跨词表度量",
        "content": "BPB=(L_T/L_B)·ℓ/ln2，L_T为token数、L_B为UTF8字节数、ℓ为每token负对数似然。",
        "whyItMatters": "按字节归一化使不同分词方案有共同尺度。",
        "scope": "The Pile评估",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "pile",
            "page": 6,
            "locator": "§4 Bits per byte"
          }
        ]
      },
      {
        "topic": "等大小语料对照",
        "content": "表3先对所有评估指标去重，再将各训练集抽样到约40GB；LAMBADA只评最后token而非最后单词。",
        "whyItMatters": "控制数据量后才能更清楚比较来源；最后token与整词分数不可混用。",
        "scope": "Table 3",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "pile",
            "page": 9,
            "locator": "§4 Table 3"
          }
        ]
      },
      {
        "topic": "混合权重有重复上限",
        "content": "附录D.1按来源和大小提升学术、小型语料权重，禁止任一数据超过3轮。",
        "whyItMatters": "文件大小不等于训练中token份额。",
        "scope": "Pile混合设计",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "pile",
            "page": 27,
            "locator": "Appendix D.1 Weights"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用共同字节尺度补充token损失",
        "whenToUse": "比较不同分词器",
        "howToApply": "累计整份验证文本总NLL，除以UTF8字节数和ln2。",
        "howToCheck": "同一文本换分词仍使用相同字节分母。",
        "limit": "不同数据分布的BPB仍不代表相同任务能力。",
        "evidence": [
          {
            "sourceId": "pile",
            "page": 6,
            "locator": "§4 用共同字节尺度补充token损失"
          }
        ]
      },
      {
        "idea": "把语料消融限制在等大小与共同去污染集",
        "whenToUse": "比较新语料来源",
        "howToApply": "先对评估集匹配去重，再抽相同训练预算并固定训练代码。",
        "howToCheck": "输出各域BPB及任务分数，不只汇总平均。",
        "limit": "40GB是该实验设置，并非推荐规模。",
        "evidence": [
          {
            "sourceId": "pile",
            "page": 9,
            "locator": "Table 3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4 Table 3",
      "Appendix D.1"
    ],
    "remainingQuestions": [
      "22个组成部分的全部采集与法律条件尚未逐项整理。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "deduplication",
    "chapterIds": [
      "data",
      "evaluation"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "data",
      "evaluation",
      "systems"
    ],
    "problem": "如何发现大量文档内部和文档之间的重复？",
    "mechanism": "精确长子串与近似整文匹配解决不同类型的冗余。",
    "details": [
      {
        "topic": "长子串阈值",
        "content": "ExactSubstr选择至少50 token的相同子串；把数据集拼接后构建后缀数组，扫描相邻后缀的共同前缀。",
        "whyItMatters": "局部复用不一定让整文相似，但仍可能造成记忆。",
        "scope": "§4.1精确去重",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deduplication",
            "page": 3,
            "locator": "§4.1；p4 §4.1.2"
          },
          {
            "sourceId": "deduplication",
            "page": 4,
            "locator": "§4.1.1–4.1.2 suffix arrays"
          }
        ]
      },
      {
        "topic": "后缀数组显存外成本",
        "content": "后缀数组每输入token需要8字节，相比后缀树内存高效约10–100倍。",
        "whyItMatters": "算法可线性扫描并不意味构建时内存可忽略。",
        "scope": "§4.1.1实现",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deduplication",
            "page": 4,
            "locator": "§4.1.1"
          }
        ]
      },
      {
        "topic": "近似候选还要复核",
        "content": "MinHash近似n-gram集合Jaccard；b=20、r=450控制候选概率；命中后还要求编辑相似度大于0.8。",
        "whyItMatters": "LSH候选碰撞不等于最终判重。",
        "scope": "NearDup",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "deduplication",
            "page": 4,
            "locator": "§4.2"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "同时测试局部复制和模板变体",
        "whenToUse": "搭建去重流水线",
        "howToApply": "建立长引文嵌入、整文轻改和共享模板三类测试样本。",
        "howToCheck": "分别统计ExactSubstr与NearDup召回、误删和剩余token。",
        "limit": "阈值需要按语料和分词器调整。",
        "evidence": [
          {
            "sourceId": "deduplication",
            "page": 4,
            "locator": "§4.1–4.2"
          }
        ]
      },
      {
        "idea": "把近似匹配拆成候选与判定",
        "whenToUse": "排查误去重",
        "howToApply": "保存LSH签名、候选边及编辑相似度，随机复查被删文档对。",
        "howToCheck": "检验高召回候选是否被最终复核合理筛掉。",
        "limit": "不能把Jaccard阈值当编辑相似度阈值。",
        "evidence": [
          {
            "sourceId": "deduplication",
            "page": 4,
            "locator": "§4.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4.1–4.2",
      "Appendix A/B引用处"
    ],
    "remainingQuestions": [
      "完整后缀构建成本和各记忆评估尚未逐表提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "refinedweb",
    "chapterIds": [
      "data",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "data",
      "evaluation",
      "systems"
    ],
    "problem": "纯网页训练效果如何同清洗步骤建立因果联系？",
    "mechanism": "在同一代码和训练预算下比较网页过滤，再把整文近似去重与长子串去重串联。",
    "details": [
      {
        "topic": "两级去重顺序",
        "content": "先MinHash去近似整文，再ExactSubstr找至少50token的精确重复；前阶段将后阶段处理量缩小近40%。",
        "whyItMatters": "先用便宜的方法缩小数据，降低重型索引成本。",
        "scope": "Appendix G.3",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "refinedweb",
            "page": 29,
            "locator": "Appendix G.3.2"
          }
        ]
      },
      {
        "topic": "删除、屏蔽和丢整文",
        "content": "比较CUT删除跨度、MASK不计算重复跨度loss、DROPPARTIAL重复超过20%丢整文、DROPANY有重复就丢；CUT/MASK剩余少于20字符也丢。",
        "whyItMatters": "相同重复检测可产生语义连贯性与计算效率不同的语料。",
        "scope": "ExactSubstr处理对照",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "refinedweb",
            "page": 29,
            "locator": "Appendix G.3.2"
          }
        ]
      },
      {
        "topic": "匹配时的规范化",
        "content": "MinHash签名前移除标点、转小写、NFD、去重音并规范化空白；它们提高相似文本召回。",
        "whyItMatters": "匹配文本与最终训练原文可以不同。",
        "scope": "NearDedup实现",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "refinedweb",
            "page": 28,
            "locator": "Appendix G.3.1"
          }
        ]
      },
      {
        "topic": "比较级别被明确区分",
        "content": "内部对照仅改变数据；另区分基准级和跨论文比较。小模型1B/3B分别用27B/60B token。",
        "whyItMatters": "跨论文差异还包含精度、提示与代码。",
        "scope": "§4.2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "refinedweb",
            "page": 7,
            "locator": "§4.1–4.2"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把去重处理策略作为独立消融",
        "whenToUse": "文档里有大量重复引文",
        "howToApply": "保留相同检测结果，分别切除、mask和按比例丢文。",
        "howToCheck": "检查句子断裂率、有效loss token/秒和共同任务分数。",
        "limit": "MASK保留输入冗余，可能仍有间接影响。",
        "evidence": [
          {
            "sourceId": "refinedweb",
            "page": 29,
            "locator": "Appendix G.3.2"
          }
        ]
      },
      {
        "idea": "保存匹配空间与原文的映射",
        "whenToUse": "规范化后做子串去重",
        "howToApply": "记录token跨度到原始字符跨度映射并做往返验证。",
        "howToCheck": "随机检查删除边界未切错Unicode或邻文。",
        "limit": "签名规范化不应直接替换训练内容。",
        "evidence": [
          {
            "sourceId": "refinedweb",
            "page": 29,
            "locator": "Appendix G.3.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4.1–4.2",
      "Appendix G.3.1–G.3.2"
    ],
    "remainingQuestions": [
      "Appendix E所有策略数值尚未逐一汇总。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "dolma",
    "chapterIds": [
      "data",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "data",
      "systems",
      "evaluation"
    ],
    "problem": "如何把语料处理决策变成可重复的数据实验？",
    "mechanism": "把过滤写成文本单位、评分器和动作的组合，再统一混合与实验评估。",
    "details": [
      {
        "topic": "统一过滤接口",
        "content": "过滤配置含文档/段落/句子单位、分类器/困惑度/正则评分，以及删除或替换动作。",
        "whyItMatters": "同名过滤器若单位不同，实际语料变化也不同。",
        "scope": "Dolma toolkit",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dolma",
            "page": 4,
            "locator": "§4.1"
          }
        ]
      },
      {
        "topic": "混合器的Bloom过滤",
        "content": "混合时使用Bloom filter做线性时间概率查重；可预先插入测试例，混合训练数据时标记命中。",
        "whyItMatters": "查重和测试去污染可以共享基础设施，但存在概率误报。",
        "scope": "§4.1 Mixing",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dolma",
            "page": 4,
            "locator": "§4.1"
          }
        ]
      },
      {
        "topic": "小模型早停实验",
        "content": "数据消融使用1.2B decoder-only OLMo，训练到150B token后终止；零样本以排序文本分类方式评估。",
        "whyItMatters": "消融结果受代理规模和早停预算约束。",
        "scope": "§4.2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dolma",
            "page": 4,
            "locator": "§4.2"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把每个清洗操作写成可审计配置",
        "whenToUse": "多人协作构建语料",
        "howToApply": "为每步保存单位、评分器版本、阈值、动作和删除计数。",
        "howToCheck": "抽检前后文档并复跑同一小样本核对一致性。",
        "limit": "配置可重现不等于规则适合所有域。",
        "evidence": [
          {
            "sourceId": "dolma",
            "page": 4,
            "locator": "§4.1"
          }
        ]
      },
      {
        "idea": "用小模型做相同预算的数据消融",
        "whenToUse": "选择高成本清洗规则",
        "howToApply": "保持1套模型与评估器，单次只改过滤或混合决策。",
        "howToCheck": "保留域分数、token数量及早停曲线。",
        "limit": "小模型和早停排序必须在最终规模再验证。",
        "evidence": [
          {
            "sourceId": "dolma",
            "page": 4,
            "locator": "§4.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4.1–4.2",
      "§5.1–5.3",
      "§6去重片段"
    ],
    "remainingQuestions": [
      "附录完整datasheet和各来源版权信息尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "fineweb",
    "chapterIds": [
      "data",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "data",
      "evaluation"
    ],
    "problem": "跨网页快照去重更激进是否一定更好？",
    "mechanism": "用训练对照选择去重范围和教育性过滤，承认它们会改变领域覆盖。",
    "details": [
      {
        "topic": "MinHash配置",
        "content": "英文词5-gram，112哈希分14桶、每桶8个；任一桶签名相同判近重复，经传递聚类后每簇随机保留一篇。",
        "whyItMatters": "相似度是概率候选机制，簇内任意两篇未必都相似。",
        "scope": "§3.4 deduplication",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "fineweb",
            "page": 5,
            "locator": "§3.4"
          }
        ]
      },
      {
        "topic": "全局去重并未赢",
        "content": "在本文消融中更轻的全局去重也未优于每个snapshot独立去重；作者指出跨快照激进删除可能伤害训练效果。",
        "whyItMatters": "去重强度和保留数据质量需要共同验证。",
        "scope": "FineWeb网页快照实验",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "fineweb",
            "page": 6,
            "locator": "§3.4；Appendix E.3引用"
          }
        ]
      },
      {
        "topic": "教育过滤改变域覆盖",
        "content": "Paloma宏平均困惑度比较六个checkpoint，刻意未去污染以比较域适配；FineWeb更覆盖普通网页，Edu更偏Wikipedia与学术。",
        "whyItMatters": "该图是覆盖诊断，不能当无污染泛化证明。",
        "scope": "§4.2 Domain fit",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "fineweb",
            "page": 9,
            "locator": "§4.2"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "对去重范围做等预算实验",
        "whenToUse": "合并多年网页快照",
        "howToApply": "比较快照内与全局方案，记录重复簇大小、删除比例及保留域。",
        "howToCheck": "共同下游任务上检验，避免只以删得多判断好坏。",
        "limit": "论文结论依赖其过滤和训练设置。",
        "evidence": [
          {
            "sourceId": "fineweb",
            "page": 6,
            "locator": "§3.4"
          }
        ]
      },
      {
        "idea": "把教育性过滤视为领域重加权",
        "whenToUse": "通用与知识任务取舍",
        "howToApply": "对过滤前后做主题聚类与多域验证，分别报告网页/学术性能。",
        "howToCheck": "确认知识任务提升是否伴随其他域损失。",
        "limit": "未去污染的Paloma结果只能用作域覆盖信号。",
        "evidence": [
          {
            "sourceId": "fineweb",
            "page": 9,
            "locator": "§4.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.4–3.5",
      "§4.2",
      "Appendix E引用处"
    ],
    "remainingQuestions": [
      "教育标签生成器的全提示及Appendix E全部参数扫描尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "dclm",
    "chapterIds": [
      "data",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "data",
      "systems",
      "evaluation"
    ],
    "problem": "怎样在固定训练环境里比较数据筛选方法？",
    "mechanism": "固定模型与训练预算，系统比较文本提取、启发式和质量分类器。",
    "details": [
      {
        "topic": "HTML提取也是实验变量",
        "content": "resiliparse与trafilatura比WET提取在CORE至少高2.5点；两者下游相近，resiliparse快8倍。",
        "whyItMatters": "质量与预处理吞吐必须共同考虑。",
        "scope": "§4.2同过滤器对照",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dclm",
            "page": 7,
            "locator": "§4.2 Table 3"
          }
        ]
      },
      {
        "topic": "分类器训练样本",
        "content": "fastText分类器约400k文档，正负各半；负例来自RefinedWeb复现，正例比较Wikipedia、OpenWebText2、书籍及OH2.5+ELI5。",
        "whyItMatters": "训练正例定义了被选择的语言和内容风格。",
        "scope": "§4.4",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dclm",
            "page": 8,
            "locator": "§4.4 Table 4"
          }
        ]
      },
      {
        "topic": "阈值受控比较",
        "content": "OH2.5+ELI5分数保留前10%作为DCLM-BASELINE；表5同时比较10%、15%、20%与不同正例源。",
        "whyItMatters": "相同筛选器不同保留率会改变质量/数量折中。",
        "scope": "§4.4",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dclm",
            "page": 9,
            "locator": "Table 5"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先查提取器再调质量模型",
        "whenToUse": "网页训练效果不佳",
        "howToApply": "对同一HTML样本跑多个提取器，再用完全相同后续过滤。",
        "howToCheck": "比较正文保留、人审样本与固定训练任务分数。",
        "limit": "提取速度依赖硬件和具体网页。",
        "evidence": [
          {
            "sourceId": "dclm",
            "page": 7,
            "locator": "§4.2"
          }
        ]
      },
      {
        "idea": "把正例来源和保留率分开扫描",
        "whenToUse": "训练语料质量分类器",
        "howToApply": "交叉比较正例源与top-k比例，固定独立token预算。",
        "howToCheck": "检查提升是否超过各任务方差并检查领域偏置。",
        "limit": "OH2.5+ELI5在该基准有效，不能定义普遍质量。",
        "evidence": [
          {
            "sourceId": "dclm",
            "page": 9,
            "locator": "§4.4 Table 5"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4.2–4.4 Tables 3–5"
    ],
    "remainingQuestions": [
      "全部benchmark scales及附录去重/分类器细节尚未穷尽。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "doremi",
    "chapterIds": [
      "data",
      "scaling"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "data",
      "optimization"
    ],
    "problem": "高loss域该多采还是少采？",
    "mechanism": "用参考模型估计可学空间，按超额损失优化域权重，而非追逐原始loss。",
    "details": [
      {
        "topic": "参考模型定义难度基线",
        "content": "先以参考域权重训练小模型，实验参考规模280M；代理与参考的每token负对数似然差表示还有多少可改善。",
        "whyItMatters": "高熵噪声的原始loss高，但参考模型也可能高。",
        "scope": "DoReMi steps1–2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 3,
            "locator": "§2 Step 1；p4 Step 2"
          },
          {
            "sourceId": "doremi",
            "page": 4,
            "locator": "§2 Step 2 excess loss"
          }
        ]
      },
      {
        "topic": "权重优化细节",
        "content": "每步均匀抽域，与参考权重无关；先逐token计算超额loss并裁到非负，再按域token数归一化。",
        "whyItMatters": "先平均后裁剪与先裁剪后平均不是同一算法。",
        "scope": "Algorithm 1",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 4,
            "locator": "§2 Algorithm 1 · token-level excess loss"
          },
          {
            "sourceId": "doremi",
            "page": 5,
            "locator": "§2 Implementation details · per-domain normalization"
          }
        ]
      },
      {
        "topic": "平滑与时间平均",
        "content": "域权重用指数梯度更新，η=1、平滑c=1e-3；返回整个训练轨迹的平均权重供大模型训练，实验采用Adafactor。",
        "whyItMatters": "最终一步权重不等于论文输出。",
        "scope": "Step2 implementation",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 5,
            "locator": "§2 Implementation details · eta=1 / c=1e-3"
          },
          {
            "sourceId": "doremi",
            "page": 4,
            "locator": "§2 Algorithm 1 · averaged weights"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先区分不可学噪声和未学会内容",
        "whenToUse": "优化多域混合",
        "howToApply": "训练同tokenizer参考模型，计算逐token超额loss并检查域分布。",
        "howToCheck": "用合成噪声和简单文本测试是否都不被无条件加权。",
        "limit": "参考模型偏差会传递给权重。",
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 4,
            "locator": "§2 Step 2"
          }
        ]
      },
      {
        "idea": "迁移平均权重并保留基线",
        "whenToUse": "代理模型调混合比例",
        "howToApply": "保存每步权重、平滑和时间平均，分别训练原混合与新混合大模型。",
        "howToCheck": "比较各域损失与下游任务，而非只代理目标。",
        "limit": "跨规模有效性需要实际大模型对照。",
        "evidence": [
          {
            "sourceId": "doremi",
            "page": 4,
            "locator": "§2 Algorithm 1 · output average weights"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2 Steps 1–3（PDF pp.3–4）",
      "Algorithm 1（PDF p.4）",
      "§2 Implementation details（PDF p.5）"
    ],
    "remainingQuestions": [
      "全部数据域权重和下游任务增益尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "laion5b",
    "chapterIds": [
      "vision",
      "data"
    ],
    "organizations": [],
    "domains": [
      "data",
      "evaluation",
      "context"
    ],
    "problem": "如何从海量网页图文中得到可训练配对？",
    "mechanism": "用图文嵌入相似度过滤网页alt-text候选，并以训练模型验证数据可用性。",
    "details": [
      {
        "topic": "不同语言阈值不同",
        "content": "英语使用OpenAI CLIP ViT-B/32的余弦相似度>0.28；多语与未知语言用MCLIP，阈值至少0.26。",
        "whyItMatters": "分数来自不同编码器，阈值不可不加区别横比。",
        "scope": "Datasheet Q22",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 25,
            "locator": "Datasheet Q22–Q23"
          }
        ]
      },
      {
        "topic": "采集验证有多种统计",
        "content": "预处理分布在数百小CPU节点及少量GPU节点；以人工检查及图像宽高、caption长度、CLIP嵌入等统计验证。",
        "whyItMatters": "数据量之外还需要可解码和内容对齐检查。",
        "scope": "Datasheet Q23",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 25,
            "locator": "Datasheet Q23"
          }
        ]
      },
      {
        "topic": "等数量训练验证",
        "content": "用LAION400M子集训练CLIP以对应OpenAI CLIP的400M样本，评估ImageNet、分布偏移、VTAB、检索和微调。",
        "whyItMatters": "单一ImageNet分数不足以证明图文数据可替代性。",
        "scope": "验证设计",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 3,
            "locator": "§1 Validation experiments"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按过滤模型分组标定阈值",
        "whenToUse": "建立多语图文集",
        "howToApply": "分语言/编码器绘制相似度分布，并抽样标注真实相关性。",
        "howToCheck": "比较各组保留率与误配率，再训练等规模对照。",
        "limit": "CLIP高分可能偏向过滤器熟悉的内容。",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 25,
            "locator": "Datasheet Q22"
          }
        ]
      },
      {
        "idea": "以等样本训练和多任务验证数据",
        "whenToUse": "比较图文来源",
        "howToApply": "固定CLIP架构与总见样本，报告分类、检索和分布偏移。",
        "howToCheck": "检查收益是否只出现在单一评估集。",
        "limit": "下载失效会使后续重建数据与原发布不同。",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 3,
            "locator": "§1 以等样本训练和多任务验证数据"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§1验证说明",
      "Datasheet Q22–Q23"
    ],
    "remainingQuestions": [
      "完整安全标签、去重实现和各训练运行附录尚未提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "datacomp",
    "chapterIds": [
      "vision",
      "data",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "data",
      "evaluation",
      "context"
    ],
    "problem": "如何把数据质量研究从模型和训练配方差异中分离？",
    "mechanism": "固定CLIP模型、超参数及总见样本数，只开放数据选择。",
    "details": [
      {
        "topic": "固定训练协议",
        "content": "参与者先选规模，再过滤或自带数据，用固定架构/超参数训练，统一评估；规模的pool与总见样本均从12.8M逐10倍至12.8B。",
        "whyItMatters": "筛得更小可能造成重复训练，不能只报唯一pair数。",
        "scope": "§3 workflow/scales",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 5,
            "locator": "§3.1 Table 2；p3 Figure 1"
          }
        ]
      },
      {
        "topic": "候选池清理",
        "content": "候选URL/alt-text先去重并打乱；构建流程包括下载、NSFW检测、评估集去重、脸部模糊；各规模是大pool的随机嵌套子集。",
        "whyItMatters": "公共pool自身已有选择偏差，并非原始网页全部候选。",
        "scope": "CommonPool",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 5,
            "locator": "§3.2"
          }
        ]
      },
      {
        "topic": "视觉聚类选择",
        "content": "图像用ViT-L/14嵌入聚100k类；找每个ImageNet训练图最近簇，保留这些簇的网页样本，再研究与CLIP分数过滤交集。",
        "whyItMatters": "筛选可直接注入下游类别分布偏好。",
        "scope": "§4.1 image-based filtering",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 7,
            "locator": "§4.1"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "区分唯一样本与训练曝光数",
        "whenToUse": "研究图文过滤",
        "howToApply": "固定训练总见pair，报告过滤后唯一pair及平均复用次数。",
        "howToCheck": "对相同训练预算比较多个任务和规模。",
        "limit": "过小子集的重复成本会影响结论。",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 5,
            "locator": "§3.1"
          }
        ]
      },
      {
        "idea": "检查用评估类别指导筛选的偏置",
        "whenToUse": "使用语义或视觉聚类选择器",
        "howToApply": "同时评ImageNet相关任务、检索与不相关领域。",
        "howToCheck": "检查交集筛选的提升是否跨任务且随规模稳定。",
        "limit": "论文指出小规模与检索并非总由该交集获胜。",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 7,
            "locator": "§5.1"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1–3.2",
      "§4.1",
      "§5.1",
      "Appendix评估说明p41"
    ],
    "remainingQuestions": [
      "全附录不同过滤阈值与38任务结果尚未逐格整理。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "llama",
    "chapterIds": [
      "data",
      "architecture",
      "optimization"
    ],
    "organizations": [],
    "domains": [
      "data",
      "architecture",
      "optimization"
    ],
    "problem": "如何用公开来源训练推理成本较低的强基座？",
    "mechanism": "结合多源混合、现代Transformer组件和减少训练通信/重算的实现。",
    "details": [
      {
        "topic": "采样份额不等于轮数",
        "content": "1.4T训练中CommonCrawl采样67%、1.10轮；Wikipedia4.5%、2.45轮；Books4.5%、2.23轮；1T训练沿用采样比例。",
        "whyItMatters": "高质量小域承担更多重复曝光。",
        "scope": "LLaMA原版数据混合",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama",
            "page": 2,
            "locator": "§2.1 Table 1"
          }
        ]
      },
      {
        "topic": "数字与未知字符",
        "content": "分词把数字拆为单个数字，并对未知UTF8字符回退到字节。",
        "whyItMatters": "数值串长度及未登录字符处理影响训练序列与数学表示。",
        "scope": "LLaMA tokenizer",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama",
            "page": 2,
            "locator": "§2.1 Tokenizer"
          }
        ]
      },
      {
        "topic": "有选择的重算",
        "content": "自定义Transformer反向函数，保留线性层输出等计算代价高的激活，而非完全依赖PyTorch autograd。",
        "whyItMatters": "激活检查点应按算子成本选择，不是全部重算或全部保存。",
        "scope": "§2.4实现",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama",
            "page": 3,
            "locator": "§2.4 Efficient implementation"
          }
        ]
      },
      {
        "topic": "完整优化器条件",
        "content": "AdamW β1=0.9、β2=0.95，weight decay0.1、梯度裁剪1.0；余弦最终到峰值10%，热身2000步。",
        "whyItMatters": "最终学习率并不归零，复制日程要保留终点定义。",
        "scope": "LLaMA预训练",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama",
            "page": 3,
            "locator": "§2.3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用轮数解释混合比例",
        "whenToUse": "设计多域训练",
        "howToApply": "把域采样概率乘总token，再除独立域token得到曝光轮数。",
        "howToCheck": "检查小域是否被过度重复并跟踪域验证损失。",
        "limit": "表1磁盘大小不能直接代替token数计算。",
        "evidence": [
          {
            "sourceId": "llama",
            "page": 2,
            "locator": "Table 1"
          }
        ]
      },
      {
        "idea": "按算子成本选择检查点",
        "whenToUse": "训练显存不足",
        "howToApply": "分析激活大小与重算时间，保存昂贵线性输出并重算便宜中间值。",
        "howToCheck": "与完整保存实现比较梯度、峰值显存和步时。",
        "limit": "自定义反向增加实现维护与数值验证负担。",
        "evidence": [
          {
            "sourceId": "llama",
            "page": 3,
            "locator": "§2.4"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1–2.4"
    ],
    "remainingQuestions": [
      "完整语料采集快照和所有去重实现未在论文中充分公开。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "llama2",
    "chapterIds": [
      "architecture",
      "recipes",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "data",
      "evaluation"
    ],
    "problem": "扩大训练量与上下文后，哪些变化影响部署和比较？",
    "mechanism": "保持RMSNorm/SwiGLU/RoPE主干，较大模型用GQA，并分开报告基座与聊天评估。",
    "details": [
      {
        "topic": "GQA并非全族都有",
        "content": "表1中7B/13B不用GQA，34B/70B使用；均为4k上下文、2T预训练token、全局批4M token。",
        "whyItMatters": "不能把模型族概述当每个checkpoint的架构。",
        "scope": "Llama2 base",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 6,
            "locator": "§2 Table 1"
          }
        ]
      },
      {
        "topic": "数据重采样公开到什么程度",
        "content": "公开来源新混合，提高事实性来源采样，报告2T token；论文未在该处给出可重建的逐域完整配比。",
        "whyItMatters": "采样意图不能当作已验证的幻觉减少幅度。",
        "scope": "§2.1",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 5,
            "locator": "§2.1 Pretraining Data"
          }
        ]
      },
      {
        "topic": "人评截断条件",
        "content": "与开源聊天模型比较时上下文与生成各限1000 token，超过1000的prompt过滤，即使Llama2可处理4000。",
        "whyItMatters": "实际评估使用长度和模型宣称窗口是两回事。",
        "scope": "聊天模型人评",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 56,
            "locator": "Appendix A.3.7"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按checkpoint核对注意力结构",
        "whenToUse": "估算KV cache或移植模型",
        "howToApply": "读取每个规模的query/KV head数量，不从模型族名称推断。",
        "howToCheck": "计算理论缓存后以真实推理峰值内存验证。",
        "limit": "GQA节省还受精度、batch和实现影响。",
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 6,
            "locator": "Table 1"
          }
        ]
      },
      {
        "idea": "评估报告记录实际截断",
        "whenToUse": "比较不同上下文模型",
        "howToApply": "保存提示过滤规则、输入限制和最大生成长度。",
        "howToCheck": "统计被删/截断样本比例，必要时给共同长度与原生长度两组结果。",
        "limit": "聊天人评口径不能直接替代基座预训练评估。",
        "evidence": [
          {
            "sourceId": "llama2",
            "page": 56,
            "locator": "Appendix A.3.7"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1–2.2 Table 1",
      "Appendix A.3.7"
    ],
    "remainingQuestions": [
      "GQA与上下文附录消融尚未逐表核验；完整数据配方仍不足以重建。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "llama3",
    "chapterIds": [
      "data",
      "optimization",
      "recipes"
    ],
    "organizations": [],
    "domains": [
      "data",
      "optimization",
      "context"
    ],
    "problem": "如何在长训练中逐步修正数据与最后阶段能力？",
    "mechanism": "分初始训练、长上下文和退火，并以小模型混合实验和数据清理支持选择。",
    "details": [
      {
        "topic": "三层去重",
        "content": "全局URL去重保留最新页；全局MinHash去近重复文档；每3000万文档桶内删除出现超过6次的行。",
        "whyItMatters": "URL、整文和行重复是不同粒度，删除规则也不同。",
        "scope": "网页数据清理",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama3",
            "page": 5,
            "locator": "§3.1.1"
          }
        ]
      },
      {
        "topic": "数据混合的选择流程",
        "content": "先用多个小模型与scaling实验预测候选混合，再训练较大模型验关键任务；最终约50%通识、25%数学推理、17%代码、8%多语。",
        "whyItMatters": "大规模混合不是仅凭网页原始比例。",
        "scope": "§3.1.2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama3",
            "page": 6,
            "locator": "§3.1.2"
          }
        ]
      },
      {
        "topic": "退火同时改多个变量",
        "content": "最终退火保持128k上下文，线性降学习率到0、提高高质量来源权重，并对退火checkpoint取平均。",
        "whyItMatters": "最终增益不能单独归因于学习率下降。",
        "scope": "Llama3 405B退火",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llama3",
            "page": 15,
            "locator": "§3.4.3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "记录清洗的粒度与桶大小",
        "whenToUse": "处理重复网页",
        "howToApply": "分别保留URL版本决策、文档重复簇和行频率桶配置。",
        "howToCheck": "检查高频好文本的误删并做训练对照。",
        "limit": "局部桶行频率不等于全数据频率。",
        "evidence": [
          {
            "sourceId": "llama3",
            "page": 5,
            "locator": "§3.1.1"
          }
        ]
      },
      {
        "idea": "拆开退火中的数据、学习率与平均",
        "whenToUse": "设计训练收尾阶段",
        "howToApply": "在小规模做固定数据/改混合、固定checkpoint/平均的交叉对照。",
        "howToCheck": "用共同基座和相同验证集检验每个因素贡献。",
        "limit": "论文最终组合并不证明各因素可独立相加。",
        "evidence": [
          {
            "sourceId": "llama3",
            "page": 15,
            "locator": "§3.4.3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1.1–3.1.3",
      "§3.4.1–3.4.3"
    ],
    "remainingQuestions": [
      "尚未穷尽长上下文各阶段验收与多模态附录；本文也不公开完整训练语料。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "mistral",
    "chapterIds": [
      "architecture",
      "systems"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "context",
      "systems"
    ],
    "problem": "局部窗口如何减少缓存但仍传递更远信息？",
    "mechanism": "每层只读局部窗口，跨层逐步传播，并用滚动缓存和分块prefill实现。",
    "details": [
      {
        "topic": "跨层有效路径",
        "content": "每层最多读取窗口W，经过k层可传播约kW距离的信息；这不等于任一层直接读全部历史。",
        "whyItMatters": "区分直接可见性和层叠信息传递。",
        "scope": "Sliding Window Attention",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mistral",
            "page": 2,
            "locator": "§2 Figure 1"
          }
        ]
      },
      {
        "topic": "滚动缓存",
        "content": "位置i的KV写入i mod W，超窗口时覆盖旧值，缓存容量固定W。",
        "whyItMatters": "物理缓存位置与绝对token位置不能混淆。",
        "scope": "推理实现",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mistral",
            "page": 3,
            "locator": "Figure 2 Rolling buffer cache"
          }
        ]
      },
      {
        "topic": "分块预填充",
        "content": "长prompt按窗口大小分块；每块注意力同时覆盖过去缓存和当前块，并有对应因果窗口掩码。",
        "whyItMatters": "逐块预填充需要与一次性前向一致。",
        "scope": "Prefill and Chunking",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mistral",
            "page": 3,
            "locator": "§2 Figure 3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用跨块边界样本验收缓存",
        "whenToUse": "实现SWA推理",
        "howToApply": "对长度跨越W和2W的输入比较整段与分块logits。",
        "howToCheck": "关闭随机性，检验绕回位置与窗口边缘的数值误差。",
        "limit": "需统一RoPE位置和掩码约定。",
        "evidence": [
          {
            "sourceId": "mistral",
            "page": 3,
            "locator": "Figures 2–3"
          }
        ]
      },
      {
        "idea": "分开测直接检索与层叠传播",
        "whenToUse": "选择窗口大小",
        "howToApply": "把线索放在窗口内外不同距离，测检索与任务表现。",
        "howToCheck": "同时记录KV内存、吞吐和距离分桶准确率。",
        "limit": "kW路径上界不保证模型可靠保留远处事实。",
        "evidence": [
          {
            "sourceId": "mistral",
            "page": 2,
            "locator": "Figure 1"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2 Figures 1–3"
    ],
    "remainingQuestions": [
      "训练数据完整配方、优化器日程未在短报告中充分披露。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "mixtral",
    "chapterIds": [
      "architecture",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "architecture",
      "systems",
      "context"
    ],
    "problem": "如何增加总容量又限制每token计算？",
    "mechanism": "把每层FFN换为8个专家，通过top2路由只运行两个SwiGLU。",
    "details": [
      {
        "topic": "路由公式",
        "content": "y=Σ softmax(Top2(xWg))_i·SwiGLU_i(x)，K=2；所有FFN都替换为MoE，而GShard每隔一层替换。",
        "whyItMatters": "总参数、激活计算和MoE层密度是不同变量。",
        "scope": "Mixtral MoE定义",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mixtral",
            "page": 3,
            "locator": "§2 路由公式"
          }
        ]
      },
      {
        "topic": "并行代价",
        "content": "专家并行把token发到专家GPU再返回原位置，负载不均会让部分GPU过载或形成瓶颈。",
        "whyItMatters": "稀疏FLOPs并不直接等于更低延迟。",
        "scope": "§2 Expert parallelism",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mixtral",
            "page": 3,
            "locator": "§2 并行代价"
          }
        ]
      },
      {
        "topic": "专家并非天然按主题分工",
        "content": "在Pile验证子集、层0/15/31统计路由；ArXiv、PubMed、PhilPapers分配相似，DM Mathematics略有不同。",
        "whyItMatters": "不能仅凭专家名称推断语义领域专长。",
        "scope": "路由分析",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mixtral",
            "page": 7,
            "locator": "§5 Figure 7"
          }
        ]
      },
      {
        "topic": "长上下文证据有任务范围",
        "content": "passkey随机插入测试达到100%检索；proof-pile子集的PPL随上下文增长降低。",
        "whyItMatters": "合成检索与真实多步推理是不同验证条件。",
        "scope": "32k窗口评估",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mixtral",
            "page": 5,
            "locator": "§3.2 Figure 4"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "同时审计专家负载与token通信",
        "whenToUse": "部署MoE",
        "howToApply": "逐层记录每专家token量、all-to-all时间和热点batch。",
        "howToCheck": "用相同batch分布比较吞吐/尾延迟，避免只看激活参数。",
        "limit": "负载均衡的训练细节在该报告未完整披露。",
        "evidence": [
          {
            "sourceId": "mixtral",
            "page": 3,
            "locator": "§2 同时审计专家负载与token通信"
          }
        ]
      },
      {
        "idea": "先测路由分布再宣称领域专家",
        "whenToUse": "解释专家功能",
        "howToApply": "按语料域、token类别和层分别统计，比较控制输入。",
        "howToCheck": "检查分布差异及消融专家对任务的实际影响。",
        "limit": "相关路由模式不能直接证明因果专长。",
        "evidence": [
          {
            "sourceId": "mixtral",
            "page": 7,
            "locator": "§5 先测路由分布再宣称领域专家"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2",
      "§3.2",
      "§5 Figures 7–8"
    ],
    "remainingQuestions": [
      "专家容量与辅助loss完整训练配方未在短报告中明确展开。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "olmo2",
    "chapterIds": [
      "optimization",
      "data",
      "recipes"
    ],
    "organizations": [],
    "domains": [
      "stability",
      "optimization",
      "data"
    ],
    "problem": "如何定位训练尖峰和缓慢增长的梯度？",
    "mechanism": "区分数据触发的短期尖峰与结构/优化设置引起的长期问题，分别干预。",
    "details": [
      {
        "topic": "重复串双重防护",
        "content": "清洗删除含32次以上重复n-gram的文档，n为1–13token；训练加载时再检测并mask对应loss。",
        "whyItMatters": "离线清洗和在线防护覆盖不同失效路径。",
        "scope": "§3.1",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 13,
            "locator": "§3.1 Figure 3"
          }
        ]
      },
      {
        "topic": "尖峰缓解并不解决全部稳定性",
        "content": "重复串mask减少但未消除梯度尖峰，对梯度范数缓慢增长没有影响；同串在不同规模或数据顺序可表现不同。",
        "whyItMatters": "相关坏数据不是稳定性问题的唯一原因。",
        "scope": "稳定性对照",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 13,
            "locator": "§3.1；p12"
          }
        ]
      },
      {
        "topic": "优化及归一化干预",
        "content": "QK投影在注意力前做RMSNorm，引入z-loss控制输出logit，嵌入不施加weight decay，AdamW ε从1e-5降到1e-8。",
        "whyItMatters": "组合配方应拆成可单独测试的干预。",
        "scope": "OLMo2改动清单",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 12,
            "locator": "§3 overview"
          }
        ]
      },
      {
        "topic": "短跑学习率排序会反转",
        "content": "7B比较3e-4和6e-4时低lr到200B token之后才反超；更高lr早期loss更低但最终未必更好。",
        "whyItMatters": "早停超参搜索可能选错长期方案。",
        "scope": "§4.1",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 18,
            "locator": "§4.1 Figure 11"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把尖峰batch保存成可重放输入",
        "whenToUse": "定位训练不稳定",
        "howToApply": "记录token、数据来源、模型规模和优化器状态，用同一checkpoint重放。",
        "howToCheck": "比较mask前后尖峰与长期梯度趋势。",
        "limit": "原文指出数据顺序与规模也会影响是否触发。",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 13,
            "locator": "§3.1"
          }
        ]
      },
      {
        "idea": "让超参跑到排序可能交叉的阶段",
        "whenToUse": "长预算选择lr",
        "howToApply": "保留少量候选的长跑曲线，避免只比较早期loss。",
        "howToCheck": "在共同已见token位置与退火后都评估。",
        "limit": "论文200B交叉点仅属于该7B对照。",
        "evidence": [
          {
            "sourceId": "olmo2",
            "page": 18,
            "locator": "§4.1"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1–3.2",
      "§3干预概览",
      "§4.1"
    ],
    "remainingQuestions": [
      "QK-norm和z-loss各自完整数值消融、全部midtrain配方尚未穷尽。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "olmo3",
    "chapterIds": [
      "data",
      "recipes",
      "evaluation"
    ],
    "organizations": [],
    "domains": [
      "data",
      "optimization",
      "context"
    ],
    "problem": "怎样把大规模预训练与小而有价值的能力数据分阶段安排？",
    "mechanism": "以数据容量、质量重复曲线及后续可训练性共同决定阶段与混合。",
    "details": [
      {
        "topic": "小数据预留到后阶段",
        "content": "预训练优先能提供足够token的来源；QA、chat等任务数据预留给midtraining/长上下文，避免小规模来源无效或干扰消融。",
        "whyItMatters": "加入高分任务数据会让基础语料消融难以归因。",
        "scope": "Olmo3数据策略",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 14,
            "locator": "§3.4"
          }
        ]
      },
      {
        "topic": "质量感知重复",
        "content": "按24个WebOrganizer主题分别构建质量分位到重复次数的曲线，曲线积分决定token量；图10示例删除低40%，最高5%重复7次。",
        "whyItMatters": "质量选择不是单个top-k阈值，图中示例不是所有域统一配方。",
        "scope": "§3.4质量重采样",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 20,
            "locator": "Figure 10"
          }
        ]
      },
      {
        "topic": "长文可压缩性过滤",
        "content": "Longmino过滤gzip最易压缩20%与最难压缩20%；另试LongPpl，以Gemma3 4B比较4k/128k上下文下token困惑度变化。",
        "whyItMatters": "长文件不一定含有需要远程上下文的信息。",
        "scope": "长上下文数据",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 31,
            "locator": "§3.6"
          }
        ]
      },
      {
        "topic": "长依赖还看分布",
        "content": "对10B token计算LongPpl，统计关键token比例和位置分散度，位置以文档长度归一化。",
        "whyItMatters": "关键token全聚在一处与分布全篇，对长文学习价值不同。",
        "scope": "Longmino筛选探索",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 31,
            "locator": "§3.6"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把质量曲线与域token约束一起保存",
        "whenToUse": "有限高质量数据反复训练",
        "howToApply": "每域保存质量分位、重复系数和积分token数。",
        "howToCheck": "验证总token预算及最高重复样本的记忆/验证表现。",
        "limit": "图10只是说明例，不能当最终全局参数。",
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 20,
            "locator": "Figure 10"
          }
        ]
      },
      {
        "idea": "用上下文增益筛选长文候选",
        "whenToUse": "建设长上下文阶段",
        "howToApply": "在共同参考模型下测短/长上下文loss差，查看有用位置是否覆盖全文。",
        "howToCheck": "用独立长上下文评估检验筛选收益，并报告参考模型。",
        "limit": "筛选器与参考模型可能偏置最终数据。",
        "evidence": [
          {
            "sourceId": "olmo3",
            "page": 31,
            "locator": "§3.6"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.4数据原则",
      "§3.4质量重采样Figure10",
      "§3.6长文过滤"
    ],
    "remainingQuestions": [
      "118页报告其余训练、后训练、开放性附录尚未逐项审阅。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "megatron",
    "chapterIds": [
      "systems",
      "architecture"
    ],
    "organizations": [],
    "domains": [
      "systems",
      "architecture",
      "data"
    ],
    "problem": "怎样把Transformer矩阵乘拆到多卡，同时减少同步？",
    "mechanism": "前馈第一矩阵按列切、第二按行切，让非线性在本地完成，再归约。",
    "details": [
      {
        "topic": "切分顺序由非线性决定",
        "content": "Y=GeLU(XA)中若A按行切需先求和再GeLU；按列切可分别做GeLU，第二矩阵按行切后只需归约输出。",
        "whyItMatters": "不能把不线性的算子跨sum随意分配。",
        "scope": "MLP tensor parallel",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "megatron",
            "page": 4,
            "locator": "§3 Figure 3a"
          }
        ]
      },
      {
        "topic": "按头切注意力",
        "content": "Q/K/V矩阵列并行，使每头计算在本地；输出投影按行切，注意力核心无需立即跨卡通信。",
        "whyItMatters": "通信边界应放在头合并后的投影处。",
        "scope": "Self-attention TP",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "megatron",
            "page": 4,
            "locator": "§3 Figure 3b"
          }
        ]
      },
      {
        "topic": "词表并行交叉熵",
        "content": "不all-gather形状b×s×v的完整logits，而将并行输出投影与cross-entropy融合，使通信降至b×s量级标量。",
        "whyItMatters": "大词表会把logits通信变成瓶颈。",
        "scope": "Vocabulary parallelism",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "megatron",
            "page": 5,
            "locator": "§3 Embeddings and cross entropy"
          }
        ]
      },
      {
        "topic": "语料控制也属系统论文配方",
        "content": "去掉WikiText103测试文章和LAMBADA重叠的BooksCorpus用于GPT训练；过滤小于128token文档，LSH按Jaccard>0.7去重，得174GB。",
        "whyItMatters": "系统吞吐与能力结果仍依赖可比数据。",
        "scope": "训练数据",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "megatron",
            "page": 5,
            "locator": "§4.1"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "依据非线性边界设计张量切分",
        "whenToUse": "自定义TP模块",
        "howToApply": "画出线性、非线性和sum位置，避免不必要的all-reduce。",
        "howToCheck": "与单卡前向和反向数值比对，并数通信次数。",
        "limit": "切分维度还受设备拓扑和GEMM形状影响。",
        "evidence": [
          {
            "sourceId": "megatron",
            "page": 4,
            "locator": "§3 依据非线性边界设计张量切分"
          }
        ]
      },
      {
        "idea": "只通信loss所需统计而非全部logits",
        "whenToUse": "大词表训练",
        "howToApply": "按词表分片计算数值稳定的全局softmax统计和目标词分数。",
        "howToCheck": "对照单卡交叉熵及梯度，并监测通信字节。",
        "limit": "需要正确处理全局max/sum，不能各片独立softmax。",
        "evidence": [
          {
            "sourceId": "megatron",
            "page": 5,
            "locator": "§3 只通信loss所需统计而非全部logits"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3 Figures 3a–3b",
      "§4.1"
    ],
    "remainingQuestions": [
      "全部集群缩放曲线和附录超参尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "zero",
    "chapterIds": [
      "systems",
      "optimization"
    ],
    "organizations": [],
    "domains": [
      "systems",
      "optimization"
    ],
    "problem": "数据并行为什么每卡都要存同样的优化器状态？",
    "mechanism": "按数据并行rank切分模型状态，并在需要计算时调度通信。",
    "details": [
      {
        "topic": "显存账本",
        "content": "混合精度Adam以Ψ参数计：fp16参数2Ψ、梯度2Ψ、额外优化器状态12Ψ，总16Ψ字节；1.5B参数至少24GB。",
        "whyItMatters": "权重文件大小严重低估训练显存。",
        "scope": "§3.1 memory model",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "zero",
            "page": 8,
            "locator": "§3.1"
          }
        ]
      },
      {
        "topic": "分阶段收益与通信",
        "content": "只切优化器状态约4倍、再切梯度约8倍且通信量同DP；再切参数内存随DP度线性减少，通信量增加约50%。",
        "whyItMatters": "这些倍率来自该混合精度状态模型，不涵盖全部显存。",
        "scope": "ZeRO-DP stages",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "zero",
            "page": 2,
            "locator": "§1 Figure 1"
          }
        ]
      },
      {
        "topic": "剩余显存仍可能OOM",
        "content": "ZeRO-R处理激活复制、临时缓冲和碎片；不同张量生命周期会造成总空闲足够仍无法分配连续空间。",
        "whyItMatters": "分片模型状态后必须重做峰值分析。",
        "scope": "Residual states",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "zero",
            "page": 3,
            "locator": "§1 ZeRO-R"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先分项计账再选ZeRO阶段",
        "whenToUse": "训练模型放不下",
        "howToApply": "测参数/梯度/优化器/激活/临时缓冲峰值，估算分片后的主瓶颈。",
        "howToCheck": "将估算与实际allocator峰值、通信时间比较。",
        "limit": "16字节口径不适用于所有精度和优化器。",
        "evidence": [
          {
            "sourceId": "zero",
            "page": 8,
            "locator": "§3.1–3.2"
          }
        ]
      },
      {
        "idea": "以到达目标损失的吞吐评估分片",
        "whenToUse": "增加DP rank或切参数",
        "howToApply": "固定全局批与优化器语义，记录每阶段显存、通信与token/秒。",
        "howToCheck": "确认多卡节省未被all-gather等待抵消。",
        "limit": "50%通信增幅是论文分析条件，不是任意实现实测保证。",
        "evidence": [
          {
            "sourceId": "zero",
            "page": 2,
            "locator": "§1 以到达目标损失的吞吐评估分片"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§1 ZeRO-DP/ZeRO-R",
      "§3.1–3.2"
    ],
    "remainingQuestions": [
      "各阶段精确通信推导和完整ZeRO-R实现尚未逐页提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "gpipe",
    "chapterIds": [
      "systems",
      "optimization"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "systems",
      "optimization"
    ],
    "problem": "如何把层放到多设备而保持同步更新语义？",
    "mechanism": "把mini-batch拆为micro-batch流水执行，末尾统一累积梯度更新。",
    "details": [
      {
        "topic": "接口与分区",
        "content": "把L层拆为K个连续复合层，用户可提供计算成本估计ci，前向Fk及反向Bk在各分区执行。",
        "whyItMatters": "均分层数未必均分计算。",
        "scope": "§2.1 Interface",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpipe",
            "page": 3,
            "locator": "§2.1"
          }
        ]
      },
      {
        "topic": "同步梯度累积",
        "content": "micro-batch同时在不同设备推进，整个mini-batch结束后才应用梯度。",
        "whyItMatters": "流水线不必引入陈旧参数。",
        "scope": "GPipe schedule",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpipe",
            "page": 3,
            "locator": "Figure 2c"
          }
        ]
      },
      {
        "topic": "边界保存与气泡",
        "content": "只存分区边界激活，反向重算分区前向；气泡比例约(K−1)/(M+K−1)，实验M≥4K时气泡可忽略。",
        "whyItMatters": "增大micro-batch数可减少气泡，但有调度和小矩阵代价。",
        "scope": "§2.3",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gpipe",
            "page": 4,
            "locator": "§2.3"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按耗时而非层数平衡流水",
        "whenToUse": "层计算成本不同",
        "howToApply": "先测各层前后向时间，再以连续分区平衡最长stage。",
        "howToCheck": "记录每stage空闲时间与总步时。",
        "limit": "动态长度会改变分区的负载平衡。",
        "evidence": [
          {
            "sourceId": "gpipe",
            "page": 3,
            "locator": "§2.1"
          }
        ]
      },
      {
        "idea": "验证micro-batch累积的数学语义",
        "whenToUse": "实现流水并行",
        "howToApply": "与单批参考比较梯度，明确loss求和/平均与更新时点。",
        "howToCheck": "关闭随机性并核对仅每mini-batch更新一次。",
        "limit": "含BatchNorm等跨样本算子时要另定义统计口径。",
        "evidence": [
          {
            "sourceId": "gpipe",
            "page": 3,
            "locator": "Figure 2c"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1–2.3 Figures 2–3"
    ],
    "remainingQuestions": [
      "BatchNorm具体处理及各模型完整实验附录尚未提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "flashattention",
    "chapterIds": [
      "systems",
      "architecture"
    ],
    "organizations": [],
    "domains": [
      "precision",
      "systems",
      "context"
    ],
    "problem": "精确注意力能否避免保存完整N×N矩阵？",
    "mechanism": "按块在SRAM计算，在线维护softmax统计，反向重算中间注意力。",
    "details": [
      {
        "topic": "在线softmax状态",
        "content": "每块维护行最大值m和指数和ℓ；块合并时按新最大值重缩放，得到与整行softmax相同的归一化。",
        "whyItMatters": "块独立softmax后直接相加会算错。",
        "scope": "Tiling机制",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 4,
            "locator": "§3.1"
          }
        ]
      },
      {
        "topic": "反向只保存必要量",
        "content": "保存输出O及m、ℓ，从Q/K/V块在SRAM重算S和P，避免存N²中间量。",
        "whyItMatters": "多做FLOPs可能因为更少HBM读写而更快。",
        "scope": "Backward recomputation",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 5,
            "locator": "§3.1"
          }
        ]
      },
      {
        "topic": "融合减少往返",
        "content": "分块使matmul、softmax等在同一内核中执行，中间结果不必每个算子都写回HBM。",
        "whyItMatters": "框架算子图的FLOPs不能完整解释实际耗时。",
        "scope": "Kernel fusion",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 5,
            "locator": "§3.1 Implementation details"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用极端logits验收块合并",
        "whenToUse": "实现或接入分块注意力",
        "howToApply": "比较不同块大小下前向与梯度，加入大幅值与因果mask样本。",
        "howToCheck": "与高精度参考比较误差并检查NaN。",
        "limit": "浮点归约顺序不同，不要求逐位相等。",
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 4,
            "locator": "§3.1"
          }
        ]
      },
      {
        "idea": "用HBM流量解释加速",
        "whenToUse": "定位注意力瓶颈",
        "howToApply": "测标准实现和融合实现的峰值显存、读写量与内核时间。",
        "howToCheck": "按长度/头维分桶观察收益，确认非仅FLOPs减少。",
        "limit": "仍是二次注意力计算，不是线性复杂度算法。",
        "evidence": [
          {
            "sourceId": "flashattention",
            "page": 5,
            "locator": "§3.1"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1 Algorithm 1及反向说明"
    ],
    "remainingQuestions": [
      "Appendix B完整反向推导与所有稀疏注意力实验尚未提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "flashattention2",
    "chapterIds": [
      "systems",
      "architecture"
    ],
    "organizations": [],
    "domains": [
      "precision",
      "systems",
      "context"
    ],
    "problem": "已经减少HBM访问后，剩余性能差距在哪里？",
    "mechanism": "降低非矩阵操作，并在batch/head以外沿序列维度分配thread block。",
    "details": [
      {
        "topic": "非matmul操作更贵",
        "content": "A100理论FP16/BF16矩阵吞吐312TFLOPs/s，而FP32非矩阵19.5；在线softmax维护未归一化O，循环结束才做最终归一化。",
        "whyItMatters": "少量非matmul FLOPs也可能占主要时间。",
        "scope": "§3.1.1",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 5,
            "locator": "§3.1"
          }
        ]
      },
      {
        "topic": "前向按序列行块并行",
        "content": "交换循环顺序，查询行块作为外层；不同row block不需通信，可并行派发，尤其改善小batch/少head占用。",
        "whyItMatters": "长序列不自动带来足够独立block。",
        "scope": "§3.2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 8,
            "locator": "§3.2 Forward pass"
          }
        ]
      },
      {
        "topic": "反向共享dQ需同步",
        "content": "反向每列块一个thread block，不同block共同更新dQ，使用atomic add；保存每行logsumexp L代替m与ℓ两项。",
        "whyItMatters": "并行化引入的归约路径和状态存储必须一起设计。",
        "scope": "Backward implementation",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 8,
            "locator": "§3.2 Backward pass；p7 §3.1.2"
          },
          {
            "sourceId": "flashattention2",
            "page": 7,
            "locator": "§3.1.2 logsumexp state"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按输入形状测GPU占用率",
        "whenToUse": "长序列小batch内核慢",
        "howToApply": "固定head维扫描batch、head数、序列长度，记录block数量与occupancy。",
        "howToCheck": "确认序列并行是否填满SM并改善端到端步时。",
        "limit": "理论峰值百分比随硬件与形状变化。",
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 8,
            "locator": "§3.2"
          }
        ]
      },
      {
        "idea": "分别核验前后向并行路径",
        "whenToUse": "升级FlashAttention实现",
        "howToApply": "用小张量参考验证梯度，重复运行检查atomic累加误差。",
        "howToCheck": "记录容差、mask类型和精度，测前向与反向时间。",
        "limit": "数学精确不等于浮点逐位确定。",
        "evidence": [
          {
            "sourceId": "flashattention2",
            "page": 8,
            "locator": "§3.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1 Algorithms 1–2",
      "§3.2"
    ],
    "remainingQuestions": [
      "warp内工作分配与全部基准附录尚未逐图提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "megatron-scaling",
    "chapterIds": [
      "systems",
      "optimization"
    ],
    "organizations": [],
    "domains": [
      "systems",
      "optimization",
      "precision"
    ],
    "problem": "张量、流水与数据并行怎样按硬件组合？",
    "mechanism": "把高频张量通信留在节点内，跨节点流水，并通过调度和通信消冗减少空闲。",
    "details": [
      {
        "topic": "虚拟流水阶段",
        "content": "每设备可放多个不连续model chunk，例如由连续4层改为两组各2层，让物理设备交错承担更多流水阶段。",
        "whyItMatters": "更小stage可缩短气泡，但增加交接频率。",
        "scope": "Interleaved schedule",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "megatron-scaling",
            "page": 4,
            "locator": "§2.2.2"
          }
        ]
      },
      {
        "topic": "消除跨节点冗余发送",
        "content": "tensor-parallel ranks持有相同激活，直接传给下一stage会重复8次；scatter分块发送，再在节点内all-gather。",
        "whyItMatters": "拓扑更快的节点内网络可承担重组工作。",
        "scope": "通信优化",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "megatron-scaling",
            "page": 7,
            "locator": "§3 Figure 9"
          }
        ]
      },
      {
        "topic": "融合算子与mask专用化",
        "content": "用JIT融合bias+GeLU、bias+dropout+add；自定义scale/mask/softmax内核，分别支持一般mask和隐式因果mask。",
        "whyItMatters": "同一模型通信优化以外，逐元素内核也影响吞吐。",
        "scope": "§3 GPU kernels",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "megatron-scaling",
            "page": 7,
            "locator": "§3 Figure 9后实现说明"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按拓扑布局TP与PP",
        "whenToUse": "多节点训练",
        "howToApply": "测节点内外带宽，将高频集体通信组和流水边界映射到不同层级。",
        "howToCheck": "记录跨节点字节、等待及总体吞吐。",
        "limit": "具体最优TP度取决于模型形状和网络。",
        "evidence": [
          {
            "sourceId": "megatron-scaling",
            "page": 7,
            "locator": "§3 按拓扑布局TP与PP"
          }
        ]
      },
      {
        "idea": "联合扫描micro-batch和虚拟stage",
        "whenToUse": "降低流水气泡",
        "howToApply": "在固定全局batch下比较chunk数与micro-batch大小。",
        "howToCheck": "同时观察气泡、通信次数、GEMM利用率和显存。",
        "limit": "更多chunk不是总更快，论文收益有模型条件。",
        "evidence": [
          {
            "sourceId": "megatron-scaling",
            "page": 4,
            "locator": "§2.2.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.2.2",
      "§3通信与kernel实现"
    ],
    "remainingQuestions": [
      "完整分析模型与全部规模吞吐表尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "switch",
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
    "problem": "每token只选一个专家时如何避免拥塞与不稳定？",
    "mechanism": "top1路由配容量上限、负载辅助loss和局部高精度。",
    "details": [
      {
        "topic": "容量与溢出",
        "content": "expert capacity=(batch token数/专家数)×capacity factor；超过容量的token跳过专家计算，通过残差传到下一层。",
        "whyItMatters": "丢token指丢专家计算，不是删除整条训练样本。",
        "scope": "Switch routing",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "switch",
            "page": 7,
            "locator": "§2.1 Equation 3"
          }
        ]
      },
      {
        "topic": "负载loss的尺度",
        "content": "辅助loss乘专家数N保持均匀路由时尺度稳定；α从1e-1至1e-5扫描，本文采用1e-2。",
        "whyItMatters": "专家数变化时若不归一，辅助loss相对主损失会漂移。",
        "scope": "Load balancing",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "switch",
            "page": 8,
            "locator": "§2.2"
          }
        ]
      },
      {
        "topic": "选择性FP32",
        "content": "router输入转FP32计算选择与组合，随后转回较低精度，使all-to-all不承担FP32张量通信。",
        "whyItMatters": "高精度放在敏感局部而非扩大整个模型与网络代价。",
        "scope": "稳定性策略",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "switch",
            "page": 9,
            "locator": "§2.4；Appendix Code Block 15引用"
          }
        ]
      },
      {
        "topic": "容量按每核token实现",
        "content": "附录层代码将batch×seq重排成num_cores×tokens_per_core，再按每核token计算expert capacity。",
        "whyItMatters": "实现缓冲维度与全局容量公式的视角不同。",
        "scope": "Appendix Switch layer",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "switch",
            "page": 35,
            "locator": "Appendix switch_layer code"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "同时记录路由负载和溢出率",
        "whenToUse": "稀疏专家训练",
        "howToApply": "逐层测专家token数、容量利用率与溢出，扫描capacity factor。",
        "howToCheck": "联合观察有效专家计算、辅助loss、主loss和步时。",
        "limit": "提高容量会增加空缓冲和内存。",
        "evidence": [
          {
            "sourceId": "switch",
            "page": 7,
            "locator": "§2.1"
          }
        ]
      },
      {
        "idea": "把高精度限制在路由敏感路径",
        "whenToUse": "BF16 MoE不稳定",
        "howToApply": "router logits/softmax用FP32，再将dispatch/combine转回通信精度。",
        "howToCheck": "与全FP32和全BF16比较稳定性、质量、字节和吞吐。",
        "limit": "局部FP32不保证所有MoE不稳定都能解决。",
        "evidence": [
          {
            "sourceId": "switch",
            "page": 9,
            "locator": "§2.4"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2.1–2.4",
      "Appendix switch_layer p35"
    ],
    "remainingQuestions": [
      "完整router代码与所有千亿/万亿模型对照尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "gshard",
    "chapterIds": [
      "architecture",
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
    "problem": "top2专家如何在大量设备上保持固定缓冲与可编译计算？",
    "mechanism": "按组局部路由、限制每专家容量，用张量表达分发并交给自动分片。",
    "details": [
      {
        "topic": "组内容量",
        "content": "batch共N token，分G组、每组S=N/G；每组每专家容量2N/(G·E)，各组独立并行。",
        "whyItMatters": "组内容量可能溢出，即使全局专家仍有空余。",
        "scope": "GShard gating",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "gshard",
            "page": 6,
            "locator": "§3.1"
          }
        ]
      },
      {
        "topic": "第二专家随机派发",
        "content": "Algorithm1先归一化top2门值，第一专家容量许可则派发；第二专家还要求2g2大于uniform(0,1)。",
        "whyItMatters": "top2候选不意味着每token必跑两个专家。",
        "scope": "Algorithm1",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "gshard",
            "page": 7,
            "locator": "Algorithm 1 lines 15–22"
          }
        ]
      },
      {
        "topic": "溢出走残差",
        "content": "两个选中专家都超容量时，combine向量归零，原表示经残差传到下层。",
        "whyItMatters": "容量限制会改变有效网络计算。",
        "scope": "Gating mechanism",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "gshard",
            "page": 6,
            "locator": "§3.1 Expert capacity"
          }
        ]
      },
      {
        "topic": "张量表达路由",
        "content": "把集群视为单设备，用einsum表达gate、dispatch和expert计算，使核心数学不依赖具体集群设置。",
        "whyItMatters": "编译分片需要规则张量形状而非逐token Python派发。",
        "scope": "SPMD表达",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gshard",
            "page": 7,
            "locator": "§3.1 Algorithm 2说明"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "模拟组内局部拥塞",
        "whenToUse": "实现分组MoE",
        "howToApply": "构造某组token全指向同专家，记录局部容量与全局空余。",
        "howToCheck": "检查溢出与残差输出是否符合规则。",
        "limit": "改变组数会改变负载统计与通信行为。",
        "evidence": [
          {
            "sourceId": "gshard",
            "page": 6,
            "locator": "§3.1"
          }
        ]
      },
      {
        "idea": "用概率期望验收第二路由",
        "whenToUse": "复现top2 gating",
        "howToApply": "固定g2并多次采样，统计第二专家接受比例，再加入容量约束。",
        "howToCheck": "无限容量时频率接近min(1,2g2)。",
        "limit": "实际容量和token顺序会进一步降低派发率。",
        "evidence": [
          {
            "sourceId": "gshard",
            "page": 7,
            "locator": "Algorithm 1"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.1 Algorithms 1–2"
    ],
    "remainingQuestions": [
      "完整自动分片实现、翻译数据与附录消融尚未穷尽。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "gspmd",
    "chapterIds": [
      "systems",
      "architecture"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "systems",
      "architecture"
    ],
    "problem": "如何让少量分片标注扩散到完整计算图并处理不整除形状？",
    "mechanism": "按算子维度语义传播标注，再生成带padding、mask和通信的单一SPMD程序。",
    "details": [
      {
        "topic": "迭代带优先级传播",
        "content": "交替前向/反向传播分片，保留用户初始标注，自动标注可逐轮细化；算子保留的维度可直接传递分片。",
        "whyItMatters": "分片传播有冲突与顺序问题，不是简单沿图复制标签。",
        "scope": "Sharding propagation",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 5,
            "locator": "§3 迭代带优先级传播"
          }
        ]
      },
      {
        "topic": "反向继承分片",
        "content": "XlaSharding算子的梯度定义为自身副本，使自动微分生成的反向计算也带相同标注。",
        "whyItMatters": "前后向布局应一起规划。",
        "scope": "梯度分片标注",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 6,
            "locator": "§3 gradient annotation"
          }
        ]
      },
      {
        "topic": "不整除需要动态mask",
        "content": "所有设备跑同一静态形状程序，padding有效区域可由PartitionId与Iota计算，Select屏蔽无效数据。",
        "whyItMatters": "padding值参与归约会导致错误。",
        "scope": "SPMD partitioner",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 7,
            "locator": "§4.1"
          }
        ]
      },
      {
        "topic": "reshape也可能通信",
        "content": "(3,2)沿首维分两片时局部形状(2,2)含padding，reshape为(6)再分两片形状(3)不含padding，需要halo exchange对齐。",
        "whyItMatters": "看似只改视图的算子在分片后可能移动数据。",
        "scope": "数据格式halo",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 7,
            "locator": "§4.2 Halo exchange；p8 Figure"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用不整除尺寸做编译器验收",
        "whenToUse": "接入自动分片",
        "howToApply": "对reshape/reverse/归约使用质数或不整除维度，与未分片结果比较。",
        "howToCheck": "核对有效区域及padding掩码，检查跨片边界。",
        "limit": "整除尺寸通过不足以证明分片正确。",
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 7,
            "locator": "§4.1–4.2"
          }
        ]
      },
      {
        "idea": "把layout传播与实际通信一起检查",
        "whenToUse": "调整少量用户分片注解",
        "howToApply": "导出编译布局，定位被传播改变的张量与新增collective。",
        "howToCheck": "比较前后向一致性及通信字节与步时。",
        "limit": "自动传播保留语义不保证任意注解性能最优。",
        "evidence": [
          {
            "sourceId": "gspmd",
            "page": 5,
            "locator": "§3 把layout传播与实际通信一起检查"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3传播算法",
      "§4.1–4.2及p8示意图"
    ],
    "remainingQuestions": [
      "全部算子分片规则与benchmark配置尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "pathways",
    "chapterIds": [
      "systems",
      "recipes"
    ],
    "organizations": [
      "google"
    ],
    "domains": [
      "systems",
      "optimization"
    ],
    "problem": "单控制器如何驱动多岛设备而不让主机调度成为瓶颈？",
    "mechanism": "将已编译函数组成分片数据流图，分开资源、调度和设备执行，并异步派发。",
    "details": [
      {
        "topic": "控制与数据路径分离",
        "content": "全局Resource Manager分配虚拟slice，每岛集中scheduler进行gang scheduling，per-shard executor派发；图边承载数据流。",
        "whyItMatters": "集体计算必须协调启动，而数据不必都经过客户端。",
        "scope": "Pathways architecture",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 5,
            "locator": "§4 Figure 3"
          }
        ]
      },
      {
        "topic": "静态信息解除主机串行",
        "content": "若设备计算短于调度/分配/协调，顺序派发使流水停顿；利用编译函数已知资源需求，可并行异步处理主机工作。",
        "whyItMatters": "异步客户端接口本身不保证设备无空闲。",
        "scope": "Dispatch对照",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 6,
            "locator": "§4.4 Figure 4"
          }
        ]
      },
      {
        "topic": "控制开销基准拆三档",
        "content": "微基准计算为scalar AllReduce+add；OpByOp每次调用，Chained单次调用含128节点，Fused把128次计算融合成一个节点。",
        "whyItMatters": "减少客户端调用与融合设备计算是不同优化。",
        "scope": "§5 microbenchmark",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 7,
            "locator": "§5.1"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用短算子链区分调度与计算瓶颈",
        "whenToUse": "分布式训练小算子很多",
        "howToApply": "分别测逐次调用、图内链和融合版本，画主机/设备时间线。",
        "howToCheck": "观察设备空闲是否随主机并行派发减少。",
        "limit": "微基准结果需再用真实模型验证。",
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 7,
            "locator": "§5.1"
          }
        ]
      },
      {
        "idea": "把资源分配与gang启动列为显式状态",
        "whenToUse": "设计多岛执行器",
        "howToApply": "追踪虚拟slice、各shard就绪和collective启动，检查数据边依赖。",
        "howToCheck": "压测多任务并发时是否一致启动及是否有内存等待。",
        "limit": "文中架构不等同任意硬件拓扑都可透明获得同样性能。",
        "evidence": [
          {
            "sourceId": "pathways",
            "page": 5,
            "locator": "Figure 3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§4.1–4.4 Figures 3–4",
      "§5.1配置与微基准"
    ],
    "remainingQuestions": [
      "所有故障处理、资源共享及附录真实模型结果尚未穷尽。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "mmlu",
    "chapterIds": [
      "evaluation",
      "scaling"
    ],
    "organizations": [],
    "domains": [
      "evaluation"
    ],
    "problem": "如何测广泛知识，而非只看语言建模loss？",
    "mechanism": "跨57个学科设计选择题，用固定少样本示例和选项概率评分。",
    "details": [
      {
        "topic": "数据划分服务不同用途",
        "content": "每科dev含5题用于few-shot；validation1540题可选超参；test14079题，各科测试至少100题。",
        "whyItMatters": "不能把提示调优放到测试集。",
        "scope": "原始MMLU划分",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 3,
            "locator": "§3 Dataset"
          }
        ]
      },
      {
        "topic": "答案计分明确到token",
        "content": "提示以Answer结尾，比较A/B/C/D token概率取最大；few-shot至多5个固定同科示例。",
        "whyItMatters": "生成长解释、归一化整选项概率与该协议不同。",
        "scope": "GPT3评估",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 6,
            "locator": "§4.1 Few-Shot Prompt"
          }
        ]
      },
      {
        "topic": "专家分数是估计",
        "content": "普通众包人类34.5%；约89.8%专家水平来自真实考试95分位及缺失处推测，不是同一组专家做完整测试。",
        "whyItMatters": "人类基线不同来源应标清，不能视为统一实测。",
        "scope": "Human accuracy",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 3,
            "locator": "§3 专家分数是估计"
          }
        ]
      },
      {
        "topic": "准确率和置信度分开",
        "content": "论文零样本校准图按任务比较平均置信度与准确率，可偏离至24个百分点。",
        "whyItMatters": "高选择概率不能直接当可靠性保证。",
        "scope": "GPT3校准诊断",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 7,
            "locator": "§4.2 Figure 8"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "冻结提示与固定示例",
        "whenToUse": "报告MMLU分数",
        "howToApply": "保存题目版本、示例顺序、Answer模板及四个候选token编码。",
        "howToCheck": "在同一协议复跑少量题核对logprobs和argmax。",
        "limit": "不同tokenizer的空格处理可能改变候选编码。",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 6,
            "locator": "§4.1"
          }
        ]
      },
      {
        "idea": "报告分科与校准而非只看均分",
        "whenToUse": "评估新训练配方",
        "howToApply": "输出57科准确率、样本数与选项置信度统计。",
        "howToCheck": "检查总体提升是否掩盖某些学科下降或过度自信。",
        "limit": "校准结果属于给定模型与协议，不代表后续模型。",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 7,
            "locator": "§4.2"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3",
      "§4.1–4.2 Figures 7–8"
    ],
    "remainingQuestions": [
      "完整Appendix B学科说明与所有人类基线来源尚未逐项核对。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "hellaswag",
    "chapterIds": [
      "evaluation",
      "data"
    ],
    "organizations": [],
    "domains": [
      "evaluation",
      "data"
    ],
    "problem": "模型高分是否来自识别人工/机器文风，而非事件推理？",
    "mechanism": "通过更强生成器、对抗过滤和人审，去掉易分类的错误结尾。",
    "details": [
      {
        "topic": "迭代对抗过滤",
        "content": "每轮在随机虚拟训练划分上训练判别器，再在虚拟测试集替换容易分辨的负结尾，重复直到负例足够难。",
        "whyItMatters": "不是只用一次分类器按分数取难例。",
        "scope": "AF机制",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 2,
            "locator": "§2 Figure 2"
          }
        ]
      },
      {
        "topic": "长度是难度控制变量",
        "content": "比较1/2/3句生成结尾，最后选择2句，兼顾对机器难而人能识别的区间。",
        "whyItMatters": "更长生成有时更容易暴露机器痕迹。",
        "scope": "§4.2",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 5,
            "locator": "§4.2 Figure 5"
          }
        ]
      },
      {
        "topic": "人审不能只判断正确答案",
        "content": "人审先给上下文与6个结尾，1真5个AF生成；若生成负例被判现实可行就替换，避免多个合理答案。",
        "whyItMatters": "难负例可能变成假负例，需要人工排除。",
        "scope": "§4.3",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 5,
            "locator": "§4.3"
          }
        ]
      },
      {
        "topic": "人类结果的聚合方式",
        "content": "最终四选一测试使用5位独立众包者多数票，并分训练见过类别/零样本类别及ActivityNet/WikiHow报告。",
        "whyItMatters": "多数票人类分数不等于单人人类准确率。",
        "scope": "结果协议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 6,
            "locator": "§5 Table 1"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用去上下文和打乱词序诊断捷径",
        "whenToUse": "新选择题benchmark出现高分",
        "howToApply": "在相同模型上评完整输入、仅结尾、打乱结尾。",
        "howToCheck": "若无需上下文仍高于随机，检查文风与标签伪线索。",
        "limit": "该诊断发现线索，不直接证明所有正常预测都靠捷径。",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 4,
            "locator": "§3.2–3.3"
          }
        ]
      },
      {
        "idea": "让难例生成和人工歧义检查配套",
        "whenToUse": "构建对抗负例",
        "howToApply": "迭代更强判别器筛负例，再由人验证唯一合理答案。",
        "howToCheck": "分别报告模型难度、人类一致率与假负例率。",
        "limit": "对现有判别器难不保证对所有新模型都难。",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 5,
            "locator": "§4.2–4.3"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§2 AF",
      "§3.2–3.3",
      "§4.2–4.3",
      "§5 Table 1"
    ],
    "remainingQuestions": [
      "附录完整生成超参数及各模型训练设置尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "mmmu",
    "chapterIds": [
      "evaluation",
      "vision"
    ],
    "organizations": [],
    "domains": [
      "evaluation",
      "context"
    ],
    "problem": "如何测需要学科知识的图文推理，而非普通视觉常识？",
    "mechanism": "从大学学科收集交错图文问题，并分学科与题型评估。",
    "details": [
      {
        "topic": "题型与划分",
        "content": "30学科、183子领域；dev150、validation900、test10500；多选10861题、开放689题，多图854例。",
        "whyItMatters": "题型和图像数变化会影响答案解析与模型输入能力。",
        "scope": "MMMU统计",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 4,
            "locator": "§3 Table 1"
          }
        ]
      },
      {
        "topic": "避免即时答案暴露的采集",
        "content": "50多位学科学生协助教材与网络题目采集，建议选择无立即可见答案的问题，并人工核查。",
        "whyItMatters": "采集防污染是风险缓解，不是训练集完全无重叠证明。",
        "scope": "MMMU多学科题目采集",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 4,
            "locator": "§3 Dataset construction"
          }
        ]
      },
      {
        "topic": "验证集选择提示",
        "content": "主实验零样本，针对交错图文在validation做prompt工程选择有效提示；部分few-shot结果另放附录。",
        "whyItMatters": "零样本表示无示范，不等于从未选过提示。",
        "scope": "实验协议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 5,
            "locator": "§4 Experimental setup"
          }
        ]
      },
      {
        "topic": "学科分布不均",
        "content": "附录A给出30科题数及六大领域份额，科技工程约26%、科学23%、人文社科9%。",
        "whyItMatters": "总体微平均会受学科样本量加权。",
        "scope": "Subject distribution",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 14,
            "locator": "Appendix A"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先验收模型能否接收全部图文",
        "whenToUse": "评估多图与交错问题",
        "howToApply": "记录每题图片数量、位置与是否被截断，单图限制单独报告。",
        "howToCheck": "用多图及选项含图样本检查输入完整性。",
        "limit": "将多图拼图会改变问题视觉尺度，须另注明。",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 4,
            "locator": "Table 1"
          }
        ]
      },
      {
        "idea": "分开报告提示选择与测试评估",
        "whenToUse": "比较多模态基座",
        "howToApply": "在validation定模板后冻结，按题型/学科报告test。",
        "howToCheck": "核查模板版本和开放题解析，不仅总准确率。",
        "limit": "少样本附录结果与主零样本榜单不可混合。",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 5,
            "locator": "§4 分开报告提示选择与测试评估"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3–§4",
      "Appendix A学科分布"
    ],
    "remainingQuestions": [
      "Appendix H标注协议及大量逐题case study尚未完整审阅。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  },
  {
    "sourceId": "mmbench",
    "chapterIds": [
      "evaluation",
      "vision"
    ],
    "organizations": [],
    "domains": [
      "evaluation",
      "context"
    ],
    "problem": "如何区分选项偏好、输出格式和真实多模态答题能力？",
    "mechanism": "循环置换选项检验一致性，用独立选择提取器减少格式误判。",
    "details": [
      {
        "topic": "循环一致才计对",
        "content": "每题N个选项循环位移N次，答案标签同步变；所有轮次都对才算成功，任一错可提前停止。",
        "whyItMatters": "CircularEval比单次准确率更严格，不能直接混报。",
        "scope": "CircularEval",
        "kind": "mechanism",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 8,
            "locator": "§4.3"
          }
        ]
      },
      {
        "topic": "提取器属于评估配置",
        "content": "零样本统一prompt、开放生成，主实验gpt-4-0125把回答映射到选项；并非直接对完整回答做字符串匹配。",
        "whyItMatters": "选择提取器变化会改变分数。",
        "scope": "主实验设置",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 8,
            "locator": "§5.1"
          }
        ]
      },
      {
        "topic": "版本与能力分层",
        "content": "本冻结论文版本3217题，20个L3能力，每类至少125题；dev:test约4:6，测试答案不公开，通过服务端评估。",
        "whyItMatters": "应记录基准版本与split，避免把所有MMBench分数视为同一口径。",
        "scope": "数据统计",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 6,
            "locator": "§3.3"
          }
        ]
      },
      {
        "topic": "提取器敏感性有实测边界",
        "content": "附录比较GPT4、GPT3.5与InternLM2提取器；VisualGLM分数最大范围约1.4点，较强闭源模型至多约0.3点。",
        "whyItMatters": "格式跟随弱的模型更受评分管线影响。",
        "scope": "Choice extraction appendix",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 18,
            "locator": "Appendix C Table 6"
          }
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把答案内容和选项位置偏好分开",
        "whenToUse": "模型常输出某个字母",
        "howToApply": "循环移动选项并记录每轮答案，同时给单次与全轮正确分数。",
        "howToCheck": "检查正确内容是否随标签位置稳定。",
        "limit": "N次成本可提前退出，不能固定声称总是N倍。",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 8,
            "locator": "§4.3"
          }
        ]
      },
      {
        "idea": "对答案提取器做小样本人审标定",
        "whenToUse": "自由生成转选择题评分",
        "howToApply": "保留原始回答、提取结果与版本，抽样审阅拒答、多标签和改述回答。",
        "howToCheck": "比较人工与提取器一致率及分数敏感性。",
        "limit": "提取器不应补做视觉推理替原模型答题。",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 18,
            "locator": "Appendix C"
          }
        ]
      }
    ],
    "reviewedSections": [
      "§3.3",
      "§4.3",
      "§5.1",
      "Appendix C"
    ],
    "remainingQuestions": [
      "Appendix全能力定义和所有提示示例尚未逐项提取。"
    ],
    "coverageNote": "已核对所列正文/附录片段和对应页；这是逐源精选，不代表所有附录和实验均已提取。迁移建议是基于该文机制提出的实施与验收办法，不冒充原文实验结论。"
  }
]
