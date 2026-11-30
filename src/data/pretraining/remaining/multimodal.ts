import type { AppendixPackage } from '../appendix/types'
import type { ComparisonChart } from '../integration/comparisons'

const comparisons: ComparisonChart[] = [
  {
    "id": "appendix-remaining-multimodal-laion-budget",
    "title": "扩大图文库存，训练少时也会反降",
    "question": "同一ViT-B/32下，2B库存何时胜过400M？",
    "principle": "唯一样本库存决定可读的多样性，曝光预算决定这些样本实际被学习多少次。分别固定曝光量比较库存，才能发现扩大数据后尚未学够的边界。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "只比较同论文ViT-B/32与ImageNet零样本协议，不能用其中的34B曝光作为其他模型、质量水平或领域的通用转折点；原表没有误差区间。",
    "chapterIds": [
      "data",
      "scaling",
      "vision"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "laion5b",
      "stage": "图文对比预训练后零样本分类",
      "changed": "LAION400M与2B-en库存",
      "heldConstant": "ViT-B/32；每一指标对应相同已见图像数；ImageNet零样本top1",
      "notControlled": "不同库存的细节分布与全部运行超参数未逐项配平。"
    },
    "metrics": [
      {
        "id": "p3",
        "label": "见3B图像后的ImageNet top1",
        "unit": "%",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "p13",
        "label": "见13B图像后的ImageNet top1",
        "unit": "%",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "p34",
        "label": "见34B图像后的ImageNet top1",
        "unit": "%",
        "direction": "higher",
        "decimals": 2
      }
    ],
    "rows": [
      {
        "id": "l400",
        "label": "LAION400M",
        "organization": "other",
        "organizationLabel": "LAION",
        "scope": "同一B/32；库存400M图文对",
        "values": {
          "p3": 58.73,
          "p13": 62.9,
          "p34": 64.07
        },
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 42,
            "locator": "附录E.3 表6"
          }
        ]
      },
      {
        "id": "l2b",
        "label": "LAION2B-en",
        "organization": "other",
        "organizationLabel": "LAION",
        "scope": "同一B/32；库存约2B英语图文对",
        "values": {
          "p3": 57.6,
          "p13": 62.56,
          "p34": 65.5
        },
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 42,
            "locator": "附录E.3 表6"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-multimodal-balanced-negatives",
    "title": "均衡类别为何可能使对比训练失败",
    "question": "把128M曝光分得更均匀，一定比自然分布好？",
    "principle": "类别均衡会反复抽取罕见样本。对比学习若把同一图像的重复实例当作互斥负例，增加曝光可能同时制造相互矛盾的监督，因此需要检查重复和loss。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "自负例是作者对损失发散的解释，表中没有单独剔除自负例后重跑，不能确认唯一原因；不要把这组失败解释为所有均衡方法无效。",
    "chapterIds": [
      "data",
      "vision",
      "evaluation"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "datacomp",
      "stage": "medium轨CLIP预训练后零样本测试",
      "changed": "在同一未筛选pool上按Detic类别、位置或数量均衡",
      "heldConstant": "128M见图像、medium轨ViT-B/32与同一评估集合",
      "notControlled": "唯一图数、每图重复次数和检测器分布偏好未保持一致。"
    },
    "metrics": [
      {
        "id": "inet",
        "label": "ImageNet准确率",
        "unit": "比例",
        "direction": "higher",
        "decimals": 3
      },
      {
        "id": "avg",
        "label": "38任务平均",
        "unit": "比例",
        "direction": "higher",
        "decimals": 3
      }
    ],
    "rows": [
      {
        "id": "base",
        "label": "自然pool",
        "organization": "other",
        "organizationLabel": "DataComp合作团队",
        "scope": "未额外均衡",
        "values": {
          "inet": 0.176,
          "avg": 0.258
        },
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 39,
            "locator": "附录M 表13；p40 发散解释"
          }
        ]
      },
      {
        "id": "class",
        "label": "按类别均衡",
        "organization": "other",
        "organizationLabel": "DataComp合作团队",
        "scope": "1203类及无检测桶等量抽样",
        "values": {
          "inet": 0.038,
          "avg": 0.141
        },
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 39,
            "locator": "附录M 表13；p40 发散解释"
          }
        ]
      },
      {
        "id": "position",
        "label": "按位置均衡",
        "organization": "other",
        "organizationLabel": "DataComp合作团队",
        "scope": "5×5网格与无检测桶等量抽样",
        "values": {
          "inet": 0.04,
          "avg": 0.148
        },
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 39,
            "locator": "附录M 表13；p40 发散解释"
          }
        ]
      },
      {
        "id": "count",
        "label": "按数量均衡",
        "organization": "other",
        "organizationLabel": "DataComp合作团队",
        "scope": "检测对象数分桶等量抽样",
        "values": {
          "inet": 0.127,
          "avg": 0.221
        },
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 39,
            "locator": "附录M 表13；p40 发散解释"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-multimodal-mae-probe",
    "title": "同一个encoder，微调和冻结探针给出不同偏好",
    "question": "decoder加深的收益会出现在什么验收里？",
    "principle": "重建所需细节与分类读出并不相同。可训练的下游encoder能重新适应分类，而冻结后只有线性头可以调整，因而后者更能暴露预训练表示的直接可分性。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "这是ViT-L/16在ImageNet1K上75%随机遮挡、800轮的消融，不能从两列推断其他任务或计算等价；两种下游训练配方也不同。",
    "chapterIds": [
      "objectives",
      "vision",
      "evaluation"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "mae",
      "stage": "MAE预训练后两种下游评估",
      "changed": "decoder深度1、2、4、8层",
      "heldConstant": "ViT-L/16、decoder宽512、遮挡75%、800轮和数据",
      "notControlled": "decoder FLOPs与实际运行时间不同；没有随机种子区间。"
    },
    "metrics": [
      {
        "id": "ft",
        "label": "端到端微调top1",
        "unit": "%",
        "direction": "higher",
        "decimals": 1
      },
      {
        "id": "lin",
        "label": "冻结encoder线性探针top1",
        "unit": "%",
        "direction": "higher",
        "decimals": 1
      }
    ],
    "rows": [
      {
        "id": "d1",
        "label": "1层decoder",
        "organization": "other",
        "organizationLabel": "Meta FAIR",
        "scope": "预训练decoder随后丢弃",
        "values": {
          "ft": 84.8,
          "lin": 65.5
        },
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1a"
          }
        ]
      },
      {
        "id": "d2",
        "label": "2层decoder",
        "organization": "other",
        "organizationLabel": "Meta FAIR",
        "scope": "其余默认相同",
        "values": {
          "ft": 84.9,
          "lin": 70.0
        },
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1a"
          }
        ]
      },
      {
        "id": "d4",
        "label": "4层decoder",
        "organization": "other",
        "organizationLabel": "Meta FAIR",
        "scope": "其余默认相同",
        "values": {
          "ft": 84.9,
          "lin": 71.9
        },
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1a"
          }
        ]
      },
      {
        "id": "d8",
        "label": "8层decoder",
        "organization": "other",
        "organizationLabel": "Meta FAIR",
        "scope": "论文默认",
        "values": {
          "ft": 84.9,
          "lin": 73.5
        },
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1a"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-multimodal-hubert-teacher",
    "title": "可见位置监督的作用取决于teacher质量",
    "question": "只在mask处算loss是否永远最佳？",
    "principle": "可见音频与不可靠标签直接对齐时，模型容易学会复制标签噪声。teacher更可靠后，可见位置也可能成为有效监督，因此损失位置应与目标质量联合选择。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "chenone是有监督上界，与MFCC聚类使用的信息不同，跨teacher不能称完全相同的自监督实验；各行内损失位置对照更直接，所有结果还包含10小时微调与固定LM解码。",
    "chapterIds": [
      "audio",
      "objectives",
      "evaluation"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "hubert",
      "stage": "100k步预训练、10h标注微调后dev-other",
      "changed": "masked/all/unmasked loss；分别展示两类teacher",
      "heldConstant": "每teacher内模型与预算、10h微调、固定n-gram解码",
      "notControlled": "跨teacher时监督信息、类数、标签质量不同；未报告置信区间。"
    },
    "metrics": [
      {
        "id": "mask",
        "label": "仅masked帧 WER",
        "unit": "%",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "all",
        "label": "masked+unmasked WER",
        "unit": "%",
        "direction": "lower",
        "decimals": 2
      },
      {
        "id": "visible",
        "label": "仅unmasked帧 WER",
        "unit": "%",
        "direction": "lower",
        "decimals": 2
      }
    ],
    "rows": [
      {
        "id": "mfcc",
        "label": "MFCC k-means100类",
        "organization": "other",
        "organizationLabel": "Meta FAIR",
        "scope": "无监督伪标签；α=1/0.5/0",
        "values": {
          "mask": 17.86,
          "all": 29.57,
          "visible": 96.37
        },
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 8,
            "locator": "表V"
          }
        ]
      },
      {
        "id": "chenone",
        "label": "chenone8976类",
        "organization": "other",
        "organizationLabel": "Meta FAIR",
        "scope": "有监督teacher上界；α=1/0.5/0",
        "values": {
          "mask": 10.38,
          "all": 9.16,
          "visible": 9.79
        },
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 8,
            "locator": "表V"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-multimodal-encodec-entropy",
    "title": "省下带宽后，编码器还能实时运行吗",
    "question": "同一个codec打开熵编码，吞吐怎样变？",
    "principle": "压缩率改善需要额外概率建模和码流处理。把基础codec与熵编解码放进同一时间账本，才能判断带宽节省是否换来了超过播放时长的处理等待。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "本论文RTF定义与部分工具相反，RTF大于1才快于实时。数据来自2019MacBookPro单CPU线程和6kbps，24/48kHz还是不同流式设置，不能跨行归因为采样率单变量。",
    "chapterIds": [
      "audio",
      "systems",
      "speech"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "encodec",
      "stage": "部署推理性能；非预训练质量比较",
      "changed": "每种采样率配置内开启熵编码",
      "heldConstant": "相同CPU线程、6kbps与各配置基础codec",
      "notControlled": "24kHz为流式，48kHz非流式；跨采样率模型不同。"
    },
    "metrics": [
      {
        "id": "enc",
        "label": "编码RTF（无熵编码）",
        "unit": "音频秒/处理秒",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "encEC",
        "label": "编码RTF（含熵编码）",
        "unit": "音频秒/处理秒",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "dec",
        "label": "解码RTF（无熵编码）",
        "unit": "音频秒/处理秒",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "decEC",
        "label": "解码RTF（含熵编码）",
        "unit": "音频秒/处理秒",
        "direction": "higher",
        "decimals": 2
      }
    ],
    "rows": [
      {
        "id": "24",
        "label": "24kHz流式",
        "organization": "other",
        "organizationLabel": "Meta AI",
        "scope": "基础算法初始等待约13ms，未含计算",
        "values": {
          "enc": 9.8,
          "encEC": 1.6,
          "dec": 10.4,
          "decEC": 1.6
        },
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 10,
            "locator": "表5；§4.6"
          }
        ]
      },
      {
        "id": "48",
        "label": "48kHz非流式",
        "organization": "other",
        "organizationLabel": "Meta AI",
        "scope": "基础算法初始等待1秒",
        "values": {
          "enc": 6.8,
          "encEC": 0.68,
          "dec": 5.1,
          "decEC": 0.66
        },
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 10,
            "locator": "表5；§4.6"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-multimodal-janus-unified",
    "title": "联合理解和生成：哪些任务进步，哪些退步",
    "question": "同一基座是否能在所有指标上同时占优？",
    "principle": "统一模型的收益与代价要分任务核验。理解指标、生成分布距离和接口信息保留分别反映不同目标，不能把一种指标领先解读为整个多模态系统全面更强。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "这是同论文任务/接口消融，语义tokenizer另有独立训练且各行不严格等FLOPs；FID和理解准确率不能相加，也不能把缺测空值当作0分。",
    "chapterIds": [
      "native",
      "bridges",
      "multimodal-recipes"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "janus",
      "stage": "Janus阶段训练后基准评测",
      "changed": "解耦联合、理解单任务及生成单任务",
      "heldConstant": "同一论文的基础模型框架、数据及测试协议",
      "notControlled": "不同任务组合和接口引入不同训练目标与tokenizer预算。"
    },
    "metrics": [
      {
        "id": "mmb",
        "label": "MMBench",
        "unit": "分",
        "direction": "higher",
        "decimals": 1
      },
      {
        "id": "mmmu",
        "label": "MMMU",
        "unit": "分",
        "direction": "higher",
        "decimals": 1
      },
      {
        "id": "fid",
        "label": "COCO30K FID",
        "unit": "FID",
        "direction": "lower",
        "decimals": 2
      }
    ],
    "rows": [
      {
        "id": "d",
        "label": "解耦联合D",
        "organization": "deepseek",
        "scope": "SigLIP+VQ；理解+生成",
        "values": {
          "mmb": 69.4,
          "mmmu": 30.5,
          "fid": 8.53
        },
        "evidence": [
          {
            "sourceId": "janus",
            "page": 10,
            "locator": "表5"
          }
        ]
      },
      {
        "id": "e",
        "label": "理解单任务E",
        "organization": "deepseek",
        "scope": "SigLIP；未报告生成",
        "values": {
          "mmb": 70.6,
          "mmmu": 28.8,
          "fid": null
        },
        "evidence": [
          {
            "sourceId": "janus",
            "page": 10,
            "locator": "表5"
          }
        ]
      },
      {
        "id": "f",
        "label": "生成单任务F",
        "organization": "deepseek",
        "scope": "VQ tokenizer；未报告理解",
        "values": {
          "mmb": null,
          "mmmu": null,
          "fid": 8.92
        },
        "evidence": [
          {
            "sourceId": "janus",
            "page": 10,
            "locator": "表5"
          }
        ]
      },
      {
        "id": "b",
        "label": "语义tokenizer联合B",
        "organization": "deepseek",
        "scope": "额外训练的语义tokenizer强基线",
        "values": {
          "mmb": 52.7,
          "mmmu": 26.6,
          "fid": 7.11
        },
        "evidence": [
          {
            "sourceId": "janus",
            "page": 10,
            "locator": "表5"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-multimodal-emu3-dpo",
    "title": "偏好训练后，组合性和密集提示可能分道",
    "question": "DPO后的图像更被喜欢，计数和空间关系是否也更好？",
    "principle": "人类偏好、对象组合和密集提示遵循各自定义了不同成功条件。按每项固定协议读取阶段端点，才能发现质量优化把错误移到了哪些维度。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "两版分辨率为512²与720²，且表中没有隔离分辨率和训练阶段；只能报告所给系统端点，不能把所有变化归于DPO。此图不含rewriter。",
    "chapterIds": [
      "native",
      "evaluation",
      "multimodal-recipes"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "post-training",
    "experiment": {
      "sourceId": "emu3",
      "stage": "生成后训练端点评估",
      "changed": "Emu3与Emu3-DPO检查点",
      "heldConstant": "相同无rewriter提示集合；各基准内相同评估器",
      "notControlled": "分辨率、后训练预算等一起变化；未给误差区间。"
    },
    "metrics": [
      {
        "id": "gen",
        "label": "GenEval总体",
        "unit": "比例",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "count",
        "label": "GenEval counting",
        "unit": "比例",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "position",
        "label": "GenEval position",
        "unit": "比例",
        "direction": "higher",
        "decimals": 2
      },
      {
        "id": "dpg",
        "label": "DPG总体",
        "unit": "分",
        "direction": "higher",
        "decimals": 2
      }
    ],
    "rows": [
      {
        "id": "base",
        "label": "Emu3",
        "organization": "other",
        "organizationLabel": "BAAI",
        "scope": "512×512，无rewriter",
        "values": {
          "gen": 0.54,
          "count": 0.34,
          "position": 0.17,
          "dpg": 80.6
        },
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 21,
            "locator": "附录B.1 表7–8；p20 分辨率"
          }
        ]
      },
      {
        "id": "dpo",
        "label": "Emu3-DPO",
        "organization": "other",
        "organizationLabel": "BAAI",
        "scope": "720×720，无rewriter",
        "values": {
          "gen": 0.52,
          "count": 0.33,
          "position": 0.15,
          "dpg": 81.6
        },
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 21,
            "locator": "附录B.1 表7–8；p20 分辨率"
          }
        ]
      }
    ]
  },
  {
    "id": "appendix-remaining-multimodal-videopoet-mixture",
    "title": "多任务预训练的增益并非每一项都一致",
    "question": "加图像与更多自监督任务后，哪种视频能力提高？",
    "principle": "固定总更新预算并不会固定每项任务的曝光次数。多任务既可能共享对象知识，也可能减少专门动作任务的练习，因此各任务应单独设置验收指标。",
    "reading": "每个指标独立阅读；按原表列出的条件比较同一行，空值表示该配置未测。",
    "caution": "仅比较300M、300k步、batch1024的小模型消融，不能加入8B全量行推断等预算收益。CLIPSIM与各数据集FVD不是可相加的统一效用，也没有逐任务等曝光控制。",
    "chapterIds": [
      "video",
      "multimodal-recipes",
      "evaluation"
    ],
    "domains": [
      "evaluation"
    ],
    "kind": "controlled",
    "experiment": {
      "sourceId": "videopoet",
      "stage": "300M视频LM预训练后zero-shot评估",
      "changed": "T2V、T2V+I与全任务组合",
      "heldConstant": "300M参数、300k更新、batch1024、LR1e-3、各基准评估协议",
      "notControlled": "每任务曝光量和序列长度不同；训练总FLOPs未匹配。"
    },
    "metrics": [
      {
        "id": "clip",
        "label": "MSRVTT CLIPSIM",
        "unit": "相似度",
        "direction": "higher",
        "decimals": 3
      },
      {
        "id": "ucf",
        "label": "UCF101 FVD",
        "unit": "FVD",
        "direction": "lower",
        "decimals": 0
      },
      {
        "id": "inpaint",
        "label": "SSV2修补FVD",
        "unit": "FVD",
        "direction": "lower",
        "decimals": 0
      },
      {
        "id": "outpaint",
        "label": "SSV2扩图FVD",
        "unit": "FVD",
        "direction": "lower",
        "decimals": 0
      }
    ],
    "rows": [
      {
        "id": "v",
        "label": "仅T2V",
        "organization": "google",
        "scope": "单文生视频任务",
        "values": {
          "clip": 0.244,
          "ucf": 822,
          "inpaint": 2333,
          "outpaint": 2310
        },
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.2 表1"
          }
        ]
      },
      {
        "id": "vi",
        "label": "T2V+I",
        "organization": "google",
        "scope": "加入文生图",
        "values": {
          "clip": 0.247,
          "ucf": 1025,
          "inpaint": 2118,
          "outpaint": 1916
        },
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.2 表1"
          }
        ]
      },
      {
        "id": "noimg",
        "label": "NO T2I",
        "organization": "google",
        "scope": "多任务但不含文生图",
        "values": {
          "clip": 0.235,
          "ucf": 1008,
          "inpaint": 95,
          "outpaint": 389
        },
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.2 表1"
          }
        ]
      },
      {
        "id": "all",
        "label": "ALL",
        "organization": "google",
        "scope": "加入全部表列任务",
        "values": {
          "clip": 0.24,
          "ucf": 1085,
          "inpaint": 127,
          "outpaint": 636
        },
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.2 表1"
          }
        ]
      }
    ]
  }
]

export const packageData: AppendixPackage = {
  papers: [
  {
    "sourceId": "laion5b",
    "chapterIds": [
      "vision",
      "data"
    ],
    "details": [
      {
        "id": "remaining-multimodal-laion5b-budget-crossover",
        "topic": "扩大库存的收益取决于曝光预算",
        "content": "表6的ViT-B/32在3B见样本下，LAION-400M/2B-en的ImageNet零样本准确率为58.73%/57.60%；13B时为62.90%/62.56%；34B时才变为64.07%/65.50%。ViT-L/14在34B时为73.90%/75.40%。",
        "whyItMatters": "补入扩大数据在较少训练量下反降的反例，不能把大库存自动等同于更好模型。",
        "scope": "附录E.3 表6 · 数据库存×已见图像数",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 42,
            "locator": "附录E.3 表6 · 数据库存×已见图像数"
          }
        ],
        "newContribution": "补入扩大数据在较少训练量下反降的反例，不能把大库存自动等同于更好模型。",
        "priorCoverage": [
          "不同语言阈值不同",
          "采集验证有多种统计",
          "等数量训练验证"
        ]
      },
      {
        "id": "remaining-multimodal-laion5b-download-index",
        "topic": "下载、嵌入和索引是三笔工程预算",
        "content": "附录C报告：单节点1Gbps、32GB RAM、16核i7可约20小时下载100M图；5B下载用10节点约一周。L/14嵌入用32张A100约一周、每卡312样本/秒，B/32约1800；9TB嵌入压成PQ128索引约800GB，元数据另约800GB，检索以SSD内存映射访问。",
        "whyItMatters": "给出可重建流水线的阶段瓶颈，论文的硬件吞吐是特定运行记录，不能作为今天的保证。",
        "scope": "附录C.1–C.4 · 分布式下载、嵌入与索引",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 32,
            "locator": "附录C.1–C.4 · 分布式下载、嵌入与索引"
          },
          {
            "sourceId": "laion5b",
            "page": 31,
            "locator": "附录C.1 · 下载节点配置"
          }
        ],
        "newContribution": "给出可重建流水线的阶段瓶颈，论文的硬件吞吐是特定运行记录，不能作为今天的保证。",
        "priorCoverage": [
          "不同语言阈值不同",
          "采集验证有多种统计",
          "等数量训练验证"
        ]
      },
      {
        "id": "remaining-multimodal-laion5b-global-batch",
        "topic": "每卡批量和全局批量要一起登记",
        "content": "表4的B/32在400M上为每卡256、128卡、全局32768，32轮、36小时；2B上每卡416、112卡、全局46592，16轮、210小时。L/14在400M上为96×400=38400，32轮、88小时。",
        "whyItMatters": "同一模型换数据规模时批量、轮数与硬件都变，表2结果不是仅换库存的控制实验。",
        "scope": "附录E.2 表4 · 训练资源与批量",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 37,
            "locator": "附录E.2 表4 · 训练资源与批量"
          }
        ],
        "newContribution": "同一模型换数据规模时批量、轮数与硬件都变，表2结果不是仅换库存的控制实验。",
        "priorCoverage": [
          "不同语言阈值不同",
          "采集验证有多种统计",
          "等数量训练验证"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "扩大图文库存前先测预算交叉点",
        "whenToUse": "训练预算固定而可下载数据大幅增加时",
        "howToApply": "固定架构和总见图像数，在小、中、大库存分别训练；将唯一pair、重复次数与下载成本分列。",
        "howToCheck": "至少比较低预算与充分训练两档的零样本分类和领域外任务。",
        "limit": "表6只给若干LAION子集和模型；34B不是普适转折阈值。",
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 42,
            "locator": "附录E.3 表6 · 数据库存×已见图像数"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-laion5b-budget-crossover-unit",
        "kind": "table",
        "locator": "附录E.3 表6 · 数据库存×已见图像数",
        "page": 42,
        "status": "added",
        "reason": "扩大库存的收益取决于曝光预算：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-laion5b-budget-crossover"
        ],
        "priorCoverage": [
          "不同语言阈值不同",
          "采集验证有多种统计",
          "等数量训练验证"
        ],
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 42,
            "locator": "附录E.3 表6 · 数据库存×已见图像数"
          }
        ]
      },
      {
        "id": "remaining-multimodal-laion5b-download-index-unit",
        "kind": "appendix-section",
        "locator": "附录C.1–C.4 · 分布式下载、嵌入与索引",
        "page": 32,
        "status": "added",
        "reason": "下载、嵌入和索引是三笔工程预算：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-laion5b-download-index"
        ],
        "priorCoverage": [
          "不同语言阈值不同",
          "采集验证有多种统计",
          "等数量训练验证"
        ],
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 32,
            "locator": "附录C.1–C.4 · 分布式下载、嵌入与索引"
          },
          {
            "sourceId": "laion5b",
            "page": 31,
            "locator": "附录C.1 · 下载节点配置"
          }
        ]
      },
      {
        "id": "remaining-multimodal-laion5b-global-batch-unit",
        "kind": "table",
        "locator": "附录E.2 表4 · 训练资源与批量",
        "page": 37,
        "status": "added",
        "reason": "每卡批量和全局批量要一起登记：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-laion5b-global-batch"
        ],
        "priorCoverage": [
          "不同语言阈值不同",
          "采集验证有多种统计",
          "等数量训练验证"
        ],
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 37,
            "locator": "附录E.2 表4 · 训练资源与批量"
          }
        ]
      },
      {
        "id": "remaining-multimodal-laion5b-excluded-3",
        "kind": "figure",
        "locator": "附录C.5–C.7、图5–6（p33–34）安全与水印标签",
        "page": 33,
        "status": "excluded",
        "reason": "标签定义和标注示例用于数据用途说明；本轮不把标签器分数当作下游能力消融，也不把其当成数据无风险保证。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 33,
            "locator": "附录C.5–C.7、图5–6（p33–34）安全与水印标签"
          }
        ]
      },
      {
        "id": "remaining-multimodal-laion5b-excluded-4",
        "kind": "table",
        "locator": "附录E.3 表7–9（p43–44）逐任务分类与检索",
        "page": 43,
        "status": "excluded",
        "reason": "保留其作为多任务边界检查；逐个外部基准的跨模型分数未形成独立训练变量，不再逐格复制排行榜。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 43,
            "locator": "附录E.3 表7–9（p43–44）逐任务分类与检索"
          }
        ]
      },
      {
        "id": "remaining-multimodal-laion5b-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 25,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "不同语言阈值不同",
          "采集验证有多种统计",
          "等数量训练验证"
        ],
        "evidence": [
          {
            "sourceId": "laion5b",
            "page": 25,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "未逐格转录VTAB+全部任务与检索矩阵；LAIONIDE各版本缺少固定生成基准和严格匹配消融，无法给出清洗步骤的独立收益。"
    ],
    "coverageNote": "本轮原文范围：正文p5–13；Datasheet p24–32；附录C/E/F p33–46（着重p31–32、37–38、41–44）。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "datacomp",
    "chapterIds": [
      "vision",
      "data",
      "evaluation"
    ],
    "details": [
      {
        "id": "remaining-multimodal-datacomp-dedup-recall",
        "topic": "语义相似不等于重复检测",
        "content": "附录F在ISC上固定precision=0.9，专门去重模型threshold=0.604169时recall=0.8；CLIP B/32 threshold=0.96时recall仅0.02。约2.8%下载样本被标为评测集近重复；另用约140k参考和560k干扰图测试常见变换。",
        "whyItMatters": "补入同精度下漏检差异及阈值校准集，不能把CLIP语义近邻直接用作污染审计。",
        "scope": "附录F 图4–5 · 评测去重",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 28,
            "locator": "附录F 图4–5 · 评测去重"
          }
        ],
        "newContribution": "补入同精度下漏检差异及阈值校准集，不能把CLIP语义近邻直接用作污染审计。",
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-balanced-collapse",
        "topic": "按检测类别均衡会制造自负例",
        "content": "medium轨、固定128M见样本，未筛选pool的38任务平均为0.258；按Detic类别均衡后降为0.141。对已有image∩CLIP筛选pool，平均由0.328降至0.136。作者观察对比损失发散，推测长尾过采样制造批内重复、让同图互作负例。",
        "whyItMatters": "这是数据均衡的失败条件和作者假说；不能从监督学习的均衡经验直接推出对比学习收益。",
        "scope": "附录M 表13；p40 · 检测器均衡失败",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 39,
            "locator": "附录M 表13；p40 · 检测器均衡失败"
          }
        ],
        "newContribution": "这是数据均衡的失败条件和作者假说；不能从监督学习的均衡经验直接推出对比学习收益。",
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-reshard",
        "topic": "训练时丢弃小子集可能放大I/O",
        "content": "WebDataset tar不便随机访问；若仅保留pool中p比例，训练时逐项过滤须读约1/p倍数据。附录J因此先扫描pool并重写子集shards；在该基准见样本数等于pool大小的设定下，读取量至多约训练所需的两倍。",
        "whyItMatters": "补充子集筛选的实际加载成本，以及“至多两倍”依赖本基准曝光预算的条件。",
        "scope": "附录J · Efficient training on data subsets",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 35,
            "locator": "附录J · Efficient training on data subsets"
          }
        ],
        "newContribution": "补充子集筛选的实际加载成本，以及“至多两倍”依赖本基准曝光预算的条件。",
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-overdedup",
        "topic": "训练集去重也有过强阈值反例",
        "content": "表9在medium pool先取CLIP B32 top30%，T_ADC由0.1提高至0.2时，唯一数据33.5M→30.6M，平均均为0.337；升至0.5后只剩15.5M，ImageNet由0.288降为0.252、平均降为0.311。",
        "whyItMatters": "补入近邻去重强度与质量并非单调的原表对照；训练内去重和评测集去重需分别验收。",
        "scope": "附录K 表9 · 训练样本去重阈值",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 35,
            "locator": "附录K 表9 · 训练样本去重阈值"
          }
        ],
        "newContribution": "补入近邻去重强度与质量并非单调的原表对照；训练内去重和评测集去重需分别验收。",
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "均衡采样先检查批内重复和损失",
        "whenToUse": "在图文对比训练中提高长尾类别曝光时",
        "howToApply": "为每批统计重复图像簇，限制同簇被当负例；保留自然分布与均衡采样对照。",
        "howToCheck": "同时检查loss发散、唯一图数、ImageNet及38任务平均；出现反降先检查重复而非继续加权。",
        "limit": "作者把自负例作为解释假说，未独立控制所有导致发散的因素。",
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 39,
            "locator": "附录M 表13；p40 · 检测器均衡失败"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-datacomp-dedup-recall-unit",
        "kind": "figure",
        "locator": "附录F 图4–5 · 评测去重",
        "page": 28,
        "status": "added",
        "reason": "语义相似不等于重复检测：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-datacomp-dedup-recall"
        ],
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ],
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 28,
            "locator": "附录F 图4–5 · 评测去重"
          }
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-balanced-collapse-unit",
        "kind": "table",
        "locator": "附录M 表13；p40 · 检测器均衡失败",
        "page": 39,
        "status": "added",
        "reason": "按检测类别均衡会制造自负例：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-datacomp-balanced-collapse"
        ],
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ],
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 39,
            "locator": "附录M 表13；p40 · 检测器均衡失败"
          }
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-reshard-unit",
        "kind": "appendix-section",
        "locator": "附录J · Efficient training on data subsets",
        "page": 35,
        "status": "added",
        "reason": "训练时丢弃小子集可能放大I/O：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-datacomp-reshard"
        ],
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ],
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 35,
            "locator": "附录J · Efficient training on data subsets"
          }
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-overdedup-unit",
        "kind": "table",
        "locator": "附录K 表9 · 训练样本去重阈值",
        "page": 35,
        "status": "added",
        "reason": "训练集去重也有过强阈值反例：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-datacomp-overdedup"
        ],
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ],
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 35,
            "locator": "附录K 表9 · 训练样本去重阈值"
          }
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-excluded-4",
        "kind": "figure",
        "locator": "附录L 表10–12、图14（p36–38）超参数迁移",
        "page": 36,
        "status": "excluded",
        "reason": "已读batch翻倍、等GMAC ConvNeXt和10倍训练步的设置；本轮保留其为筛选结论的适用范围，不复制所有阈值×38任务矩阵。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 36,
            "locator": "附录L 表10–12、图14（p36–38）超参数迁移"
          }
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-excluded-5",
        "kind": "table",
        "locator": "附录O及逐任务表（p41–66）",
        "page": 41,
        "status": "excluded",
        "reason": "主要是固定评估协议、数据集介绍与大规模原始成绩矩阵；本轮不将各任务单元分数重复扩成训练建议，未逐格转录该矩阵。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 41,
            "locator": "附录O及逐任务表（p41–66）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-datacomp-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 5,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "固定训练协议",
          "候选池清理",
          "视觉聚类选择"
        ],
        "evidence": [
          {
            "sourceId": "datacomp",
            "page": 5,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "全38任务×过滤阈值的原始矩阵未逐格转录；自负例导致均衡训练失败是作者假说，论文未给屏蔽自负例的因果复验。"
    ],
    "coverageNote": "本轮原文范围：正文p5–9；附录E–O p26–41（重点p27–30、35–40）；p42–66按任务表结构核对，未逐格转录。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "vit",
    "chapterIds": [
      "vision",
      "architecture",
      "data"
    ],
    "details": [
      {
        "id": "remaining-multimodal-vit-gap-lr",
        "topic": "分类头差距可能来自学习率",
        "content": "附录D.3图9最初GAP明显差于CLS token；将GAP学习率由8e-4改为3e-4后两者效果相近。作者明确把原差距归于不同学习率要求。",
        "whyItMatters": "结构消融需要给候选配置调参机会；默认配方优势不能证明CLS token不可替代。",
        "scope": "附录D.3 图9 · CLS与GAP学习率",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "vit",
            "page": 17,
            "locator": "附录D.3 图9 · CLS与GAP学习率"
          }
        ],
        "newContribution": "结构消融需要给候选配置调参机会；默认配方优势不能证明CLS token不可替代。",
        "priorCoverage": [
          "块序列与分类头",
          "跨分辨率迁移",
          "数据规模对照"
        ]
      },
      {
        "id": "remaining-multimodal-vit-position-ablation",
        "topic": "位置重要不等于二维编码更好",
        "content": "表8的ViT-B/16 ImageNet 5-shot linear：无位置embedding为0.61382；输入端1D为0.64206、2D为0.64001、relative为0.64032；逐层添加或共享也没有明显优势。",
        "whyItMatters": "补入架构选择的负结果及冻结特征5-shot口径，不把它冒充全量微调准确率。",
        "scope": "附录D.4 表8 · 位置编码消融",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "vit",
            "page": 17,
            "locator": "附录D.4 表8 · 位置编码消融"
          }
        ],
        "newContribution": "补入架构选择的负结果及冻结特征5-shot口径，不把它冒充全量微调准确率。",
        "priorCoverage": [
          "块序列与分类头",
          "跨分辨率迁移",
          "数据规模对照"
        ]
      },
      {
        "id": "remaining-multimodal-vit-selfsup",
        "topic": "早期ViT自监督目标不是MAE配方",
        "content": "附录B.1.2遮挡50% patch，其中80%替换mask、10%随机patch、10%不变，预测均值3-bit颜色512类；L2原像素略差，15%遮挡也稍差；在JFT上1M步但约100k步后下游收益开始递减。",
        "whyItMatters": "补全原论文探索的目标、替换比例和边际收益边界，避免将后来75% MAE倒填到ViT。",
        "scope": "附录B.1.2 · Masked patch prediction",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "vit",
            "page": 14,
            "locator": "附录B.1.2 · Masked patch prediction"
          }
        ],
        "newContribution": "补全原论文探索的目标、替换比例和边际收益边界，避免将后来75% MAE倒填到ViT。",
        "priorCoverage": [
          "块序列与分类头",
          "跨分辨率迁移",
          "数据规模对照"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "头部替换先重调学习率再判结构",
        "whenToUse": "比较CLS、平均池化或新接口时",
        "howToApply": "分别做小范围学习率搜索、固定相同训练与验证划分，并同时报告最佳值和默认值。",
        "howToCheck": "检查默认配方差距在合理搜索后是否仍存在。",
        "limit": "图9只覆盖该ViT实验，无法证明所有分类头等价。",
        "evidence": [
          {
            "sourceId": "vit",
            "page": 17,
            "locator": "附录D.3 图9 · CLS与GAP学习率"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-vit-gap-lr-unit",
        "kind": "figure",
        "locator": "附录D.3 图9 · CLS与GAP学习率",
        "page": 17,
        "status": "added",
        "reason": "分类头差距可能来自学习率：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-vit-gap-lr"
        ],
        "priorCoverage": [
          "块序列与分类头",
          "跨分辨率迁移",
          "数据规模对照"
        ],
        "evidence": [
          {
            "sourceId": "vit",
            "page": 17,
            "locator": "附录D.3 图9 · CLS与GAP学习率"
          }
        ]
      },
      {
        "id": "remaining-multimodal-vit-position-ablation-unit",
        "kind": "table",
        "locator": "附录D.4 表8 · 位置编码消融",
        "page": 17,
        "status": "added",
        "reason": "位置重要不等于二维编码更好：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-vit-position-ablation"
        ],
        "priorCoverage": [
          "块序列与分类头",
          "跨分辨率迁移",
          "数据规模对照"
        ],
        "evidence": [
          {
            "sourceId": "vit",
            "page": 17,
            "locator": "附录D.4 表8 · 位置编码消融"
          }
        ]
      },
      {
        "id": "remaining-multimodal-vit-selfsup-unit",
        "kind": "appendix-section",
        "locator": "附录B.1.2 · Masked patch prediction",
        "page": 14,
        "status": "added",
        "reason": "早期ViT自监督目标不是MAE配方：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-vit-selfsup"
        ],
        "priorCoverage": [
          "块序列与分类头",
          "跨分辨率迁移",
          "数据规模对照"
        ],
        "evidence": [
          {
            "sourceId": "vit",
            "page": 14,
            "locator": "附录B.1.2 · Masked patch prediction"
          }
        ]
      },
      {
        "id": "remaining-multimodal-vit-excluded-3",
        "kind": "figure",
        "locator": "附录D.5–D.10 图12–14及表9（p19–22）",
        "page": 19,
        "status": "excluded",
        "reason": "读取计时口径为TPUv3单核、实际吞吐随分辨率变化；其他注意力图和VTAB逐项表作为解释及任务明细，不添加跨硬件速度定律。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "vit",
            "page": 19,
            "locator": "附录D.5–D.10 图12–14及表9（p19–22）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-vit-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "块序列与分类头",
          "跨分辨率迁移",
          "数据规模对照"
        ],
        "evidence": [
          {
            "sourceId": "vit",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "GAP学习率修正只给曲线，未提供逐种子区间；各数据量、模型形状的完整原始表未逐格转录。"
    ],
    "coverageNote": "本轮原文范围：正文结构/结果p3–9；附录B–D p13–20、22。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "mae",
    "chapterIds": [
      "vision",
      "objectives",
      "architecture"
    ],
    "details": [
      {
        "id": "remaining-multimodal-mae-probe-decoder",
        "topic": "微调好不等于冻结特征好",
        "content": "表1a在ViT-L/16、75%遮挡、800轮下，decoder深度1/8的微调准确率为84.8%/84.9%，线性探针却为65.5%/73.5%。因此轻decoder的微调性能不能替代表示读出验收。",
        "whyItMatters": "既有卡片谈decoder成本，本次补入两种下游协议出现不同敏感性的原表证据。",
        "scope": "表1a · Decoder深度与两种评估",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1a · Decoder深度与两种评估"
          }
        ],
        "newContribution": "既有卡片谈decoder成本，本次补入两种下游协议出现不同敏感性的原表证据。",
        "priorCoverage": [
          "高比例随机遮挡",
          "目标位置与归一化",
          "解码器成本对照"
        ]
      },
      {
        "id": "remaining-multimodal-mae-augmentation",
        "topic": "颜色扰动和规则网格未带来收益",
        "content": "表1e仅随机裁剪时ft/lin为84.9%/73.5%，再加color jitter降至84.3%/71.9%；表1f规则网格75%遮挡虽重建更清晰、loss较低，ft/lin仅84.0%/66.0%，低于随机遮挡。",
        "whyItMatters": "补入重建更容易与表示更好的分离，并限定为本论文像素重建任务。",
        "scope": "表1e–f；p6 图6 · 增强和遮挡形状",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1e–f；p6 图6 · 增强和遮挡形状"
          }
        ],
        "newContribution": "补入重建更容易与表示更好的分离，并限定为本论文像素重建任务。",
        "priorCoverage": [
          "高比例随机遮挡",
          "目标位置与归一化",
          "解码器成本对照"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "按最终读出方式选择预训练配置",
        "whenToUse": "选择MAE decoder和增强时",
        "howToApply": "将冻结线性探针与端到端微调分别跑；用相同训练轮数比较随机、网格遮挡及颜色扰动。",
        "howToCheck": "既看重建图也看下游读数，避免用低重建loss提前筛掉更好的表示。",
        "limit": "MAE的增强结论不直接适用于需要两视图差异的对比目标。",
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1a · Decoder深度与两种评估"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-mae-probe-decoder-unit",
        "kind": "table",
        "locator": "表1a · Decoder深度与两种评估",
        "page": 5,
        "status": "added",
        "reason": "微调好不等于冻结特征好：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mae-probe-decoder"
        ],
        "priorCoverage": [
          "高比例随机遮挡",
          "目标位置与归一化",
          "解码器成本对照"
        ],
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1a · Decoder深度与两种评估"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mae-augmentation-unit",
        "kind": "table",
        "locator": "表1e–f；p6 图6 · 增强和遮挡形状",
        "page": 5,
        "status": "added",
        "reason": "颜色扰动和规则网格未带来收益：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mae-augmentation"
        ],
        "priorCoverage": [
          "高比例随机遮挡",
          "目标位置与归一化",
          "解码器成本对照"
        ],
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "表1e–f；p6 图6 · 增强和遮挡形状"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mae-excluded-2",
        "kind": "figure",
        "locator": "附录B 图10–11（p13–14）随机重建样例",
        "page": 13,
        "status": "excluded",
        "reason": "是无筛选的可视化样例，不提供另一组训练变量或下游统计；不从清晰度外推模型理解。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mae",
            "page": 13,
            "locator": "附录B 图10–11（p13–14）随机重建样例"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mae-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 5,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "高比例随机遮挡",
          "目标位置与归一化",
          "解码器成本对照"
        ],
        "evidence": [
          {
            "sourceId": "mae",
            "page": 5,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "decoder深度与线性探针差异未给多种子区间；COCO/ADE20K完整任务矩阵未逐格转录。"
    ],
    "coverageNote": "本轮原文范围：正文p3–8；附录A p11–12；重建组p13–14按图组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "dinov2",
    "chapterIds": [
      "vision",
      "data",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-dinov2-loss-role",
        "topic": "检索正则和patch目标改善不同任务",
        "content": "表3a加KoLeo使Oxford-M检索mAP由55.6到63.9，ADE20k mIoU为47.2→47.1；表3b加MIM使ADE20k由44.2到47.1，检索64.3→63.9。各组训练迭代数相同但短于最终运行。",
        "whyItMatters": "将既有双目标机制补为分任务消融，保留受益小或略降的项目。",
        "scope": "表3a–b · KoLeo与MIM单项消融",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 9,
            "locator": "表3a–b · KoLeo与MIM单项消融"
          }
        ],
        "newContribution": "将既有双目标机制补为分任务消融，保留受益小或略降的项目。",
        "priorCoverage": [
          "视觉检索数据整理",
          "双层级自蒸馏",
          "防坍塌与末期分辨率"
        ]
      },
      {
        "id": "remaining-multimodal-dinov2-isolate-crops",
        "topic": "把多裁剪打包但隔离注意力",
        "content": "§5将不同长度global/local crop拼接，并用block-diagonal attention确保序列间不相互注意，数值语义等同分别前向；stochastic depth直接只计算保留的约60% batch残差分支，而非先算再mask。",
        "whyItMatters": "给出打包的隔离不变量和真正跳算的边界，不能把简单拼接视为等价实现。",
        "scope": "§5 · Sequence packing与高效stochastic depth",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 7,
            "locator": "§5 · Sequence packing与高效stochastic depth"
          }
        ],
        "newContribution": "给出打包的隔离不变量和真正跳算的边界，不能把简单拼接视为等价实现。",
        "priorCoverage": [
          "视觉检索数据整理",
          "双层级自蒸馏",
          "防坍塌与末期分辨率"
        ]
      },
      {
        "id": "remaining-multimodal-dinov2-decontam-threshold",
        "topic": "自去重与评估去重用不同阈值",
        "content": "附录A.3在1.3B候选中取每图64近邻、相似度>0.6建图，只留每连通分量一张，剩1.1B；对评估训练/测试参考图改用更严的>0.45并丢弃整个相关分量，最终剩744M。",
        "whyItMatters": "补入图连通分量去重实现；较低相似度门槛意味着更积极去除，不能混淆“更严”的方向。",
        "scope": "附录A.3 · Self/Relative deduplication",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 29,
            "locator": "附录A.3 · Self/Relative deduplication"
          }
        ],
        "newContribution": "补入图连通分量去重实现；较低相似度门槛意味着更积极去除，不能混淆“更严”的方向。",
        "priorCoverage": [
          "视觉检索数据整理",
          "双层级自蒸馏",
          "防坍塌与末期分辨率"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "分别验收全局检索与局部读出",
        "whenToUse": "训练视觉编码器兼顾检索和密集任务时",
        "howToApply": "对每项正则做删除消融，固定迭代数，以检索mAP、分割mIoU和线性分类分列验收。",
        "howToCheck": "某项只改善全局任务时，确认它没有损伤业务依赖的patch特征。",
        "limit": "表3不是完整长训结果，也未报告误差区间。",
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 9,
            "locator": "表3a–b · KoLeo与MIM单项消融"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-dinov2-loss-role-unit",
        "kind": "table",
        "locator": "表3a–b · KoLeo与MIM单项消融",
        "page": 9,
        "status": "added",
        "reason": "检索正则和patch目标改善不同任务：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-dinov2-loss-role"
        ],
        "priorCoverage": [
          "视觉检索数据整理",
          "双层级自蒸馏",
          "防坍塌与末期分辨率"
        ],
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 9,
            "locator": "表3a–b · KoLeo与MIM单项消融"
          }
        ]
      },
      {
        "id": "remaining-multimodal-dinov2-isolate-crops-unit",
        "kind": "section",
        "locator": "§5 · Sequence packing与高效stochastic depth",
        "page": 7,
        "status": "added",
        "reason": "把多裁剪打包但隔离注意力：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-dinov2-isolate-crops"
        ],
        "priorCoverage": [
          "视觉检索数据整理",
          "双层级自蒸馏",
          "防坍塌与末期分辨率"
        ],
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 7,
            "locator": "§5 · Sequence packing与高效stochastic depth"
          }
        ]
      },
      {
        "id": "remaining-multimodal-dinov2-decontam-threshold-unit",
        "kind": "appendix-section",
        "locator": "附录A.3 · Self/Relative deduplication",
        "page": 29,
        "status": "added",
        "reason": "自去重与评估去重用不同阈值：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-dinov2-decontam-threshold"
        ],
        "priorCoverage": [
          "视觉检索数据整理",
          "双层级自蒸馏",
          "防坍塌与末期分辨率"
        ],
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 29,
            "locator": "附录A.3 · Self/Relative deduplication"
          }
        ]
      },
      {
        "id": "remaining-multimodal-dinov2-excluded-3",
        "kind": "table",
        "locator": "表4–14（p12–20）下游/公平性/碳排报告",
        "page": 12,
        "status": "excluded",
        "reason": "读取各表评估类型与冻结/微调标记；跨模型表不控制训练配方，公平性与排放数也不作为单一目标效果证据，本轮不逐格转录。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 12,
            "locator": "表4–14（p12–20）下游/公平性/碳排报告"
          }
        ]
      },
      {
        "id": "remaining-multimodal-dinov2-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "视觉检索数据整理",
          "双层级自蒸馏",
          "防坍塌与末期分辨率"
        ],
        "evidence": [
          {
            "sourceId": "dinov2",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "各损失移除实验短于最终运行，缺少全部最终规模上的独立消融和误差区间。"
    ],
    "coverageNote": "本轮原文范围：正文p4–10；评估表p12–20；数据/实现附录p29–32。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "clip",
    "chapterIds": [
      "vision",
      "objectives",
      "evaluation"
    ],
    "details": [
      {
        "id": "remaining-multimodal-clip-semantic-dedup",
        "topic": "CLIP自己学到的相似性不适合直接去重",
        "content": "附录C发现同类足球、花等语义近邻导致假阳性，不同缩放插值下毛发条纹近重复又会漏检；因此另训ResNet50增强一致性检测器，并以weight norm替代batch norm避免批统计泄漏。",
        "whyItMatters": "既有工程抽取未涵盖专用近重复检测器的失败原因和归一化选择。",
        "scope": "附录C · Duplicate Detector",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "clip",
            "page": 44,
            "locator": "附录C · Duplicate Detector"
          }
        ],
        "newContribution": "既有工程抽取未涵盖专用近重复检测器的失败原因和归一化选择。",
        "priorCoverage": [
          "成对识别目标",
          "预算与通信",
          "零样本分类构造"
        ]
      },
      {
        "id": "remaining-multimodal-clip-adaptation-tradeoff",
        "topic": "监督适配会牺牲部分自然分布稳健性",
        "content": "图14中ImageNet监督适配使本域top1提高9.2个百分点，却使ObjectNet/ ImageNet-R /Sketch分别下降3.8/4.7/2.8个百分点；ImageNetV2仍提高5.8点。",
        "whyItMatters": "补入适配后的反向指标，明确这是训练后下游适配而不是预训练数据消融。",
        "scope": "图14 · Adapt to ImageNet与自然偏移",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "clip",
            "page": 16,
            "locator": "图14 · Adapt to ImageNet与自然偏移"
          }
        ],
        "newContribution": "补入适配后的反向指标，明确这是训练后下游适配而不是预训练数据消融。",
        "priorCoverage": [
          "成对识别目标",
          "预算与通信",
          "零样本分类构造"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "给下游适配设域外回归门槛",
        "whenToUse": "把通用图文表示微调到单一分类集时",
        "howToApply": "保留原始零样本分类器，适配后同时重测本域和相关自然偏移集合。",
        "howToCheck": "按每个偏移集的百分点变化判断是否接受，而非只看本域增益。",
        "limit": "此图不证明所有适配都会降低稳健性；类别映射也影响零样本协议。",
        "evidence": [
          {
            "sourceId": "clip",
            "page": 16,
            "locator": "图14 · Adapt to ImageNet与自然偏移"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-clip-semantic-dedup-unit",
        "kind": "appendix-section",
        "locator": "附录C · Duplicate Detector",
        "page": 44,
        "status": "added",
        "reason": "CLIP自己学到的相似性不适合直接去重：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-clip-semantic-dedup"
        ],
        "priorCoverage": [
          "成对识别目标",
          "预算与通信",
          "零样本分类构造"
        ],
        "evidence": [
          {
            "sourceId": "clip",
            "page": 44,
            "locator": "附录C · Duplicate Detector"
          }
        ]
      },
      {
        "id": "remaining-multimodal-clip-adaptation-tradeoff-unit",
        "kind": "figure",
        "locator": "图14 · Adapt to ImageNet与自然偏移",
        "page": 16,
        "status": "added",
        "reason": "监督适配会牺牲部分自然分布稳健性：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-clip-adaptation-tradeoff"
        ],
        "priorCoverage": [
          "成对识别目标",
          "预算与通信",
          "零样本分类构造"
        ],
        "evidence": [
          {
            "sourceId": "clip",
            "page": 16,
            "locator": "图14 · Adapt to ImageNet与自然偏移"
          }
        ]
      },
      {
        "id": "remaining-multimodal-clip-excluded-2",
        "kind": "table",
        "locator": "§7及附录E 表13–17（p20–25、45–47）偏差/OCR/检索明细",
        "page": 20,
        "status": "excluded",
        "reason": "检查了任务与指标类型；这部分主要是用途边界和跨任务成绩，本轮不把它们当成CLIP优化参数的独立实验。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "clip",
            "page": 20,
            "locator": "§7及附录E 表13–17（p20–25、45–47）偏差/OCR/检索明细"
          }
        ]
      },
      {
        "id": "remaining-multimodal-clip-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 5,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "成对识别目标",
          "预算与通信",
          "零样本分类构造",
          "audit-next-clip-adam-specific",
          "audit-next-clip-decay-exemptions",
          "audit-next-clip-lr-warmup",
          "audit-next-clip-temperature-clamp",
          "audit-next-clip-checkpointing",
          "audit-next-clip-text-boundary",
          "audit-next-clip-tower-shapes",
          "audit-next-clip-resolution-budget",
          "audit-next-clip-open-scope",
          "audit-next-clip-nominal-exposure",
          "audit-next-clip-nominal-steps",
          "audit-next-clip-nominal-device-hours"
        ],
        "evidence": [
          {
            "sourceId": "clip",
            "page": 5,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "去重检测器虽有代理任务准确率，论文未披露对所有现实重合变换的完整召回率；未逐格复制全部27任务表。"
    ],
    "coverageNote": "本轮原文范围：正文p4–5、16、18–19；附录C–F p44–48；p20–25按偏差/用途组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "align",
    "chapterIds": [
      "vision",
      "data",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-align-quality-size",
        "topic": "同样3M时干净数据更好，扩大四倍才反超",
        "content": "表10固定B7+BERT-base，CC3M的MSCOCO I2T/T2I R@1为18.9%/15.5%、ImageNet KNN为48.7%；ALIGN 3M为8.1%/6.3%/41.3%，12M为23.8%/17.5%/51.4%。",
        "whyItMatters": "补入“规模压过噪声”需要额外数据的条件，不把弱过滤解读为等量优势。",
        "scope": "表10 · Training data size and quality",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "align",
            "page": 8,
            "locator": "表10 · Training data size and quality"
          }
        ],
        "newContribution": "补入“规模压过噪声”需要额外数据的条件，不把弱过滤解读为等量优势。",
        "priorCoverage": [
          "配对规模与过滤",
          "损失尺度",
          "有效负样本批次"
        ]
      },
      {
        "id": "remaining-multimodal-align-text-capacity",
        "topic": "图文检索和图像任务需要不同容量平衡",
        "content": "§6.1图3的ImageNet KNN在BERT-Base到Large开始饱和，视觉塔扩容仍有收益；检索对两塔容量均敏感。表8将共享embedding640缩到80时，I2T R@1从51.7%降到42.0%。",
        "whyItMatters": "给出两塔与投影维度的瓶颈区分，单一图像任务不能验收文本塔压缩。",
        "scope": "§6.1 图3、表8 · 两塔与投影容量",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "align",
            "page": 7,
            "locator": "§6.1 图3、表8 · 两塔与投影容量"
          }
        ],
        "newContribution": "给出两塔与投影维度的瓶颈区分，单一图像任务不能验收文本塔压缩。",
        "priorCoverage": [
          "配对规模与过滤",
          "损失尺度",
          "有效负样本批次"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "低成本图文清洗要做等量和等预算两种比较",
        "whenToUse": "决定扩大弱标注数据还是人工提高质量时",
        "howToApply": "比较等量干净/嘈杂数据，再固定模型探索扩大噪声库存能否补回差距。",
        "howToCheck": "分类与双向检索同时验收，登记增加的曝光、I/O和算力。",
        "limit": "表10只支持这些具体来源及模型，四倍不是可迁移的固定比例。",
        "evidence": [
          {
            "sourceId": "align",
            "page": 8,
            "locator": "表10 · Training data size and quality"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-align-quality-size-unit",
        "kind": "table",
        "locator": "表10 · Training data size and quality",
        "page": 8,
        "status": "added",
        "reason": "同样3M时干净数据更好，扩大四倍才反超：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-align-quality-size"
        ],
        "priorCoverage": [
          "配对规模与过滤",
          "损失尺度",
          "有效负样本批次"
        ],
        "evidence": [
          {
            "sourceId": "align",
            "page": 8,
            "locator": "表10 · Training data size and quality"
          }
        ]
      },
      {
        "id": "remaining-multimodal-align-text-capacity-unit",
        "kind": "table",
        "locator": "§6.1 图3、表8 · 两塔与投影容量",
        "page": 7,
        "status": "added",
        "reason": "图文检索和图像任务需要不同容量平衡：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-align-text-capacity"
        ],
        "priorCoverage": [
          "配对规模与过滤",
          "损失尺度",
          "有效负样本批次"
        ],
        "evidence": [
          {
            "sourceId": "align",
            "page": 7,
            "locator": "§6.1 图3、表8 · 两塔与投影容量"
          }
        ]
      },
      {
        "id": "remaining-multimodal-align-excluded-2",
        "kind": "table",
        "locator": "附录A–B 表12 · 近重复协议与词相似性",
        "page": 14,
        "status": "excluded",
        "reason": "读取去重threshold=0.975、4K簇及top10组合桶；阈值依赖专用embedding和标注集，词相似表不是训练机制消融，不移植成统一阈值。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "align",
            "page": 14,
            "locator": "附录A–B 表12 · 近重复协议与词相似性"
          }
        ]
      },
      {
        "id": "remaining-multimodal-align-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "配对规模与过滤",
          "损失尺度",
          "有效负样本批次"
        ],
        "evidence": [
          {
            "sourceId": "align",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "表10的规模质量对照没有多种子区间，不能确定不同网页来源下需要多少倍噪声数据才能补偿清洗。"
    ],
    "coverageNote": "本轮原文范围：正文p3–8；附录p14。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "siglip",
    "chapterIds": [
      "vision",
      "objectives",
      "systems"
    ],
    "details": [
      {
        "id": "remaining-multimodal-siglip-noise-controls",
        "topic": "噪声鲁棒性包含错配与内容损坏两类试验",
        "content": "图7与附录E用M/16图像塔+M文本塔、batch16384、3.6B见样本；分别以概率p替换图像为均匀噪声、文本为随机token、打乱p比例批内配对，并组合施加。sigmoid相对softmax在增大噪声时保留优势。",
        "whyItMatters": "既有抽取只谈负例裁剪；新增的是正例配对损坏与模态内容损坏的独立设计，不能把负例消融冒充噪声试验。",
        "scope": "§4.10 图7；附录E p15 · Label noise robustness",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip",
            "page": 9,
            "locator": "§4.10 图7；附录E p15 · Label noise robustness"
          }
        ],
        "newContribution": "既有抽取只谈负例裁剪；新增的是正例配对损坏与模态内容损坏的独立设计，不能把负例消融冒充噪声试验。",
        "priorCoverage": [
          "成对目标",
          "偏置初始化",
          "批次收益边界"
        ]
      },
      {
        "id": "remaining-multimodal-siglip-budget-batch-interaction",
        "topic": "大批量的失败程度随训练长度改变",
        "content": "表8为冻结图像塔的SigLiT：450M曝光时，sigmoid的ImageNet零样本准确率在32K batch为81.9%、256K为72.8%；18B曝光时两者为84.6%/84.7%。因此小预算下大批量退步不能直接推广到长训。",
        "whyItMatters": "在已有“约32K饱和”之外补上训练长度交互和冻结视觉塔范围。",
        "scope": "附录A 表8 · SigLiT曝光×批量",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip",
            "page": 15,
            "locator": "附录A 表8 · SigLiT曝光×批量"
          }
        ],
        "newContribution": "在已有“约32K饱和”之外补上训练长度交互和冻结视觉塔范围。",
        "priorCoverage": [
          "成对目标",
          "偏置初始化",
          "批次收益边界"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把数据错配与负例数量分开试",
        "whenToUse": "图文噪声高且想比较损失函数时",
        "howToApply": "固定模型、曝光和批量，对打乱配对、损坏文本、损坏图像分别扫描概率，并保留不损坏对照。",
        "howToCheck": "在每个损坏水平比较零样本准确率，并报告原始干净性能。",
        "limit": "合成均匀噪声不代表真实网页的所有噪声；本试验不是SigLIP2主运行。",
        "evidence": [
          {
            "sourceId": "siglip",
            "page": 9,
            "locator": "§4.10 图7；附录E p15 · Label noise robustness"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-siglip-noise-controls-unit",
        "kind": "figure",
        "locator": "§4.10 图7；附录E p15 · Label noise robustness",
        "page": 9,
        "status": "added",
        "reason": "噪声鲁棒性包含错配与内容损坏两类试验：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-siglip-noise-controls"
        ],
        "priorCoverage": [
          "成对目标",
          "偏置初始化",
          "批次收益边界"
        ],
        "evidence": [
          {
            "sourceId": "siglip",
            "page": 9,
            "locator": "§4.10 图7；附录E p15 · Label noise robustness"
          }
        ]
      },
      {
        "id": "remaining-multimodal-siglip-budget-batch-interaction-unit",
        "kind": "table",
        "locator": "附录A 表8 · SigLiT曝光×批量",
        "page": 15,
        "status": "added",
        "reason": "大批量的失败程度随训练长度改变：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-siglip-budget-batch-interaction"
        ],
        "priorCoverage": [
          "成对目标",
          "偏置初始化",
          "批次收益边界"
        ],
        "evidence": [
          {
            "sourceId": "siglip",
            "page": 15,
            "locator": "附录A 表8 · SigLiT曝光×批量"
          }
        ]
      },
      {
        "id": "remaining-multimodal-siglip-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "成对目标",
          "偏置初始化",
          "批次收益边界",
          "audit-next-siglip-loss-normalization",
          "audit-next-siglip-bias-init",
          "audit-next-siglip-ring-chunks",
          "audit-next-siglip-beta-spikes",
          "audit-next-siglip-unlocked-decay",
          "audit-next-siglip-batch-saturation",
          "audit-next-siglip-negative-controls",
          "audit-next-siglip-resolution-continuation"
        ],
        "evidence": [
          {
            "sourceId": "siglip",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "合成噪声实验未隔离现实alt-text噪声的各类别；完整跨36语言检索表未逐格转录。"
    ],
    "coverageNote": "本轮原文范围：正文p3–9；附录p14–17（重点p15表8和噪声设置）。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "siglip2",
    "chapterIds": [
      "vision",
      "objectives",
      "multimodal-recipes"
    ],
    "details": [
      {
        "id": "remaining-multimodal-siglip2-dense-metrics",
        "topic": "全局检索编码器也要验收密集特征",
        "content": "表2冻结So/14、224px表示：SigLIP→SigLIP2使ADE20k分割mIoU37.6→41.8、NYUv2深度RMSE0.576→0.493；法线angular RMSE25.9→24.9。探针以MAP head输出替代CLS拼接进patch特征。",
        "whyItMatters": "补入读出适配细节与不同单位方向；不能把探针收益当作单一新loss的因果效应。",
        "scope": "§3.3.1 表2 · Frozen dense probes",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip2",
            "page": 9,
            "locator": "§3.3.1 表2 · Frozen dense probes"
          }
        ],
        "newContribution": "补入读出适配细节与不同单位方向；不能把探针收益当作单一新loss的因果效应。",
        "priorCoverage": [
          "辅助监督的分期",
          "架构兼容边界",
          "可变形状模型"
        ]
      },
      {
        "id": "remaining-multimodal-siglip2-transfer-exceptions",
        "topic": "VLM平均提高仍有逐任务反例",
        "content": "附录表6固定So400m/14 224px，接Gemma2-2B并训练50M样本、逐任务微调后，SigLIP2在AI2D为74.8，低于SigLIP75.3；SciCap161.8低于162.3、Screen2Words110.6低于111.3；RefCOCO testB则67.5→70.5。",
        "whyItMatters": "补入全量任务表中的反例，避免将编码器整体改进讲成每任务全面胜出。",
        "scope": "附录A 表6；§3.2 · PaliGemma迁移",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "siglip2",
            "page": 17,
            "locator": "附录A 表6；§3.2 · PaliGemma迁移"
          }
        ],
        "newContribution": "补入全量任务表中的反例，避免将编码器整体改进讲成每任务全面胜出。",
        "priorCoverage": [
          "辅助监督的分期",
          "架构兼容边界",
          "可变形状模型"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "更换视觉塔后保留任务级回归",
        "whenToUse": "把新版图文塔接入冻结视觉的VLM时",
        "howToApply": "固定LLM与连接训练预算，按OCR、计数、定位、图表和caption各自比较。",
        "howToCheck": "除平均分外列出所有反降任务，并核对两版相同patch数和分辨率。",
        "limit": "50M见样本与逐任务微调的结果不是直接零样本编码器成绩。",
        "evidence": [
          {
            "sourceId": "siglip2",
            "page": 17,
            "locator": "附录A 表6；§3.2 · PaliGemma迁移"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-siglip2-dense-metrics-unit",
        "kind": "table",
        "locator": "§3.3.1 表2 · Frozen dense probes",
        "page": 9,
        "status": "added",
        "reason": "全局检索编码器也要验收密集特征：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-siglip2-dense-metrics"
        ],
        "priorCoverage": [
          "辅助监督的分期",
          "架构兼容边界",
          "可变形状模型"
        ],
        "evidence": [
          {
            "sourceId": "siglip2",
            "page": 9,
            "locator": "§3.3.1 表2 · Frozen dense probes"
          }
        ]
      },
      {
        "id": "remaining-multimodal-siglip2-transfer-exceptions-unit",
        "kind": "table",
        "locator": "附录A 表6；§3.2 · PaliGemma迁移",
        "page": 17,
        "status": "added",
        "reason": "VLM平均提高仍有逐任务反例：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-siglip2-transfer-exceptions"
        ],
        "priorCoverage": [
          "辅助监督的分期",
          "架构兼容边界",
          "可变形状模型"
        ],
        "evidence": [
          {
            "sourceId": "siglip2",
            "page": 17,
            "locator": "附录A 表6；§3.2 · PaliGemma迁移"
          }
        ]
      },
      {
        "id": "remaining-multimodal-siglip2-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "辅助监督的分期",
          "架构兼容边界",
          "可变形状模型",
          "audit-next-siglip2-tokenizer",
          "audit-next-siglip2-decoder-targets",
          "audit-next-siglip2-decoder-memory",
          "audit-next-siglip2-aux-switch",
          "audit-next-siglip2-local-masked-budget",
          "audit-next-siglip2-fixed-resume",
          "audit-next-siglip2-naflex-separate"
        ],
        "evidence": [
          {
            "sourceId": "siglip2",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "编码器替换伴随多语数据与多种目标变化，未给每种新成分在所有迁移任务上的独立消融。"
    ],
    "coverageNote": "本轮原文范围：方法p3–5；迁移/密集预测p8–11；附录p17–20。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "flamingo",
    "chapterIds": [
      "bridges",
      "vision",
      "multimodal-recipes"
    ],
    "details": [
      {
        "id": "remaining-multimodal-flamingo-all-images-worse",
        "topic": "看所有先前图像在此实验反而更差",
        "content": "表10的短训3B、4-shot DEV：仅跨注意力看最近图像时总体70.7、COCO CIDEr86.5；看所有先前图像时为63.5/70.0，step time同为1.74s。显式图像编号/位置embedding在训练5图、测试最多32图变化时不如默认稳健。",
        "whyItMatters": "与既有固定resampler/交错格式区别：补入多图访问范围反例；旧图仍可经先前文本的自注意力间接传播。",
        "scope": "附录B.3.1 表10(ii)；p36 · Multi-image attention",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flamingo",
            "page": 35,
            "locator": "附录B.3.1 表10(ii)；p36 · Multi-image attention"
          }
        ],
        "newContribution": "与既有固定resampler/交错格式区别：补入多图访问范围反例；旧图仍可经先前文本的自注意力间接传播。",
        "priorCoverage": [
          "固定视觉瓶颈",
          "零初始化门控",
          "交错样本构造"
        ]
      },
      {
        "id": "remaining-multimodal-flamingo-resampler-scaling",
        "topic": "视觉压缩器变大不保证更好",
        "content": "表10短训3B中small/medium/large resampler总体为67.9/70.7/69.0，step time1.58/1.74/1.87秒；与冻结LM共同扩展时更大resampler还出现不稳定，因此各规格保守使用medium。",
        "whyItMatters": "补入视觉桥接容量的非单调结果与延迟代价；不将该小模型消融外推为所有桥接器规律。",
        "scope": "附录B.3.1 表10(i) · Resampler size",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "flamingo",
            "page": 35,
            "locator": "附录B.3.1 表10(i) · Resampler size"
          }
        ],
        "newContribution": "补入视觉桥接容量的非单调结果与延迟代价；不将该小模型消融外推为所有桥接器规律。",
        "priorCoverage": [
          "固定视觉瓶颈",
          "零初始化门控",
          "交错样本构造"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "多图桥接先检查身份消歧和图数外推",
        "whenToUse": "把跨注意力从最近一图扩到全历史图时",
        "howToApply": "固定训练和DEV协议，比较每图索引、跨图mask与仅最近图，并测试训练图数之外的输入。",
        "howToCheck": "分任务比较性能和step time，确认模型能将指代绑定到正确图片。",
        "limit": "默认能间接读取旧图，不代表它支持所有长历史图像推理。",
        "evidence": [
          {
            "sourceId": "flamingo",
            "page": 35,
            "locator": "附录B.3.1 表10(ii)；p36 · Multi-image attention"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-flamingo-all-images-worse-unit",
        "kind": "table",
        "locator": "附录B.3.1 表10(ii)；p36 · Multi-image attention",
        "page": 35,
        "status": "added",
        "reason": "看所有先前图像在此实验反而更差：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-flamingo-all-images-worse"
        ],
        "priorCoverage": [
          "固定视觉瓶颈",
          "零初始化门控",
          "交错样本构造"
        ],
        "evidence": [
          {
            "sourceId": "flamingo",
            "page": 35,
            "locator": "附录B.3.1 表10(ii)；p36 · Multi-image attention"
          }
        ]
      },
      {
        "id": "remaining-multimodal-flamingo-resampler-scaling-unit",
        "kind": "table",
        "locator": "附录B.3.1 表10(i) · Resampler size",
        "page": 35,
        "status": "added",
        "reason": "视觉压缩器变大不保证更好：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-flamingo-resampler-scaling"
        ],
        "priorCoverage": [
          "固定视觉瓶颈",
          "零初始化门控",
          "交错样本构造"
        ],
        "evidence": [
          {
            "sourceId": "flamingo",
            "page": 35,
            "locator": "附录B.3.1 表10(i) · Resampler size"
          }
        ]
      },
      {
        "id": "remaining-multimodal-flamingo-excluded-2",
        "kind": "figure",
        "locator": "附录C–D 图10–13（p38–43）演示与幻觉",
        "page": 38,
        "status": "excluded",
        "reason": "读取演示使用greedy、定量用beam3的差异以及幻觉例分类；案例没有固定样本分母，不提炼成精确错误率。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "flamingo",
            "page": 38,
            "locator": "附录C–D 图10–13（p38–43）演示与幻觉"
          }
        ]
      },
      {
        "id": "remaining-multimodal-flamingo-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 5,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "固定视觉瓶颈",
          "零初始化门控",
          "交错样本构造",
          "audit-next-flamingo-gradient-accum",
          "audit-next-flamingo-mixture-weights",
          "audit-next-flamingo-ablation-update-count",
          "audit-next-flamingo-contrastive-mixing",
          "audit-next-flamingo-m3w-filters",
          "audit-next-flamingo-dedup-exceptions",
          "audit-next-flamingo-token-space-augment",
          "audit-next-flamingo-video-budget",
          "audit-next-flamingo-vision-pretrain-budget",
          "audit-next-flamingo-vision-loss-controls",
          "audit-next-flamingo-training-context",
          "audit-next-flamingo-nominal-device-hours"
        ],
        "evidence": [
          {
            "sourceId": "flamingo",
            "page": 5,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "resampler容量与多图注意力结果限短训3B；论文未提供同等预算80B完整重复实验。"
    ],
    "coverageNote": "本轮原文范围：方法p4–6；主消融p8；附录A/B p23–37；定性/失败组p38–43。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "blip2",
    "chapterIds": [
      "bridges",
      "vision",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-blip2-skip-representation",
        "topic": "省掉表示学习后继续生成训练会恶化",
        "content": "图5去掉第一阶段表示学习后，两种LLM的零样本VQAv2都明显下降；OPT6.7B随第二阶段训练推进还显著退化。此处LLM仍冻结，遗忘指整个桥接系统在该任务上的退步。",
        "whyItMatters": "补入两阶段设计的反向训练曲线，避免把“冻结LLM”当作系统能力必然保留。",
        "scope": "§4.1 图5 · Without representation learning",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 7,
            "locator": "§4.1 图5 · Without representation learning"
          }
        ],
        "newContribution": "补入两阶段设计的反向训练曲线，避免把“冻结LLM”当作系统能力必然保留。",
        "priorCoverage": [
          "查询瓶颈",
          "第一阶段三目标与掩码",
          "第二阶段冻结边界"
        ]
      },
      {
        "id": "remaining-multimodal-blip2-question-conditioned",
        "topic": "下游VQA会把问题也送入Q-Former",
        "content": "VQA微调同时更新Q-Former和视觉塔，冻结LLM；问题token进入Q-Former，与queries自注意力交互，帮助抽取相关区域。附录表8用490px、batch128、5轮、1e-5；caption表7用364px、batch256。",
        "whyItMatters": "明确主预训练的冻结边界与下游微调不同，业务定制不能直接照抄阶段二冻结配置。",
        "scope": "附录图7；p7 §4.3；p12 表7–8 · 下游VQA",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 13,
            "locator": "附录图7；p7 §4.3；p12 表7–8 · 下游VQA"
          }
        ],
        "newContribution": "明确主预训练的冻结边界与下游微调不同，业务定制不能直接照抄阶段二冻结配置。",
        "priorCoverage": [
          "查询瓶颈",
          "第一阶段三目标与掩码",
          "第二阶段冻结边界"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "为桥接器预训练设置中途能力检查",
        "whenToUse": "尝试从生成目标直接对接冻结LLM时",
        "howToApply": "保留有/无表示阶段的对照，沿生成训练步数测零样本问答，并把系统退化与LLM权重更新分开记录。",
        "howToCheck": "如果训练loss继续降而VQA下降，检查查询是否丢失任务信息及训练目标偏移。",
        "limit": "图5不能单独确定三项第一阶段目标各自贡献。",
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 7,
            "locator": "§4.1 图5 · Without representation learning"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-blip2-skip-representation-unit",
        "kind": "figure",
        "locator": "§4.1 图5 · Without representation learning",
        "page": 7,
        "status": "added",
        "reason": "省掉表示学习后继续生成训练会恶化：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-blip2-skip-representation"
        ],
        "priorCoverage": [
          "查询瓶颈",
          "第一阶段三目标与掩码",
          "第二阶段冻结边界"
        ],
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 7,
            "locator": "§4.1 图5 · Without representation learning"
          }
        ]
      },
      {
        "id": "remaining-multimodal-blip2-question-conditioned-unit",
        "kind": "table",
        "locator": "附录图7；p7 §4.3；p12 表7–8 · 下游VQA",
        "page": 13,
        "status": "added",
        "reason": "下游VQA会把问题也送入Q-Former：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-blip2-question-conditioned"
        ],
        "priorCoverage": [
          "查询瓶颈",
          "第一阶段三目标与掩码",
          "第二阶段冻结边界"
        ],
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 13,
            "locator": "附录图7；p7 §4.3；p12 表7–8 · 下游VQA"
          }
        ]
      },
      {
        "id": "remaining-multimodal-blip2-excluded-2",
        "kind": "figure",
        "locator": "附录图6 · 错误输出示例",
        "page": 12,
        "status": "excluded",
        "reason": "具体展示错误知识、错误推理路径和产品时效性；没有统计分母，不把三张案例扩成错误率。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 12,
            "locator": "附录图6 · 错误输出示例"
          }
        ]
      },
      {
        "id": "remaining-multimodal-blip2-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "查询瓶颈",
          "第一阶段三目标与掩码",
          "第二阶段冻结边界"
        ],
        "evidence": [
          {
            "sourceId": "blip2",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "图5未分离ITC、ITG、ITM各目标的贡献；下游VQA参数边界不能自动代表所有定制任务。"
    ],
    "coverageNote": "本轮原文范围：方法p3–4；结果p6–8；附录p12–13。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "llava",
    "chapterIds": [
      "bridges",
      "vision",
      "overview"
    ],
    "details": [
      {
        "id": "remaining-multimodal-llava-features-answer",
        "topic": "ScienceQA上的接口层和输出顺序有可测差异",
        "content": "表8用CLIP倒数第二层特征得90.92%，最后层89.96%；跳过对齐预训练后85.81%。文本先推理再回答在6轮达到89.77%，先答案在12轮达该值；延长到24轮未进一步提升。",
        "whyItMatters": "补入局部视觉特征和推理顺序的条件；这些是ScienceQA微调实验，不能当作通用聊天准确率。",
        "scope": "§5 表8 · ScienceQA设计消融",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llava",
            "page": 9,
            "locator": "§5 表8 · ScienceQA设计消融"
          }
        ],
        "newContribution": "补入局部视觉特征和推理顺序的条件；这些是ScienceQA微调实验，不能当作通用聊天准确率。",
        "priorCoverage": [
          "视觉投影接口",
          "对齐阶段",
          "指令阶段与数据组成"
        ]
      },
      {
        "id": "remaining-multimodal-llava-runtime",
        "topic": "首代LLaVA工程预算区分对齐与指令训练",
        "content": "附录C：CC595K对齐1轮，LR2e-3、batch128；Instruct158K微调3轮，LR2e-5、batch32；8张A100分别不足4小时和10小时。用FSDP、gradient checkpointing、不offload，启用BF16和TF32。",
        "whyItMatters": "补入实际资源与显存策略，两个阶段的条数、轮次、学习率不能混为一个训练预算。",
        "scope": "附录C · Training Details",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "llava",
            "page": 20,
            "locator": "附录C · Training Details"
          }
        ],
        "newContribution": "补入实际资源与显存策略，两个阶段的条数、轮次、学习率不能混为一个训练预算。",
        "priorCoverage": [
          "视觉投影接口",
          "对齐阶段",
          "指令阶段与数据组成"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "先验收特征层再扩大视觉指令数据",
        "whenToUse": "发现模型能说大意却认不准细节时",
        "howToApply": "冻结相同视觉塔，分别接末层与倒数第二层，固定对齐/微调数据与训练预算。",
        "howToCheck": "按ScienceQA式图题和实际细节题比较，记录最终分数与收敛轮次。",
        "limit": "末层更抽象只是作者解释，表8不证明倒数第二层在所有视觉任务最佳。",
        "evidence": [
          {
            "sourceId": "llava",
            "page": 9,
            "locator": "§5 表8 · ScienceQA设计消融"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-llava-features-answer-unit",
        "kind": "table",
        "locator": "§5 表8 · ScienceQA设计消融",
        "page": 9,
        "status": "added",
        "reason": "ScienceQA上的接口层和输出顺序有可测差异：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-llava-features-answer"
        ],
        "priorCoverage": [
          "视觉投影接口",
          "对齐阶段",
          "指令阶段与数据组成"
        ],
        "evidence": [
          {
            "sourceId": "llava",
            "page": 9,
            "locator": "§5 表8 · ScienceQA设计消融"
          }
        ]
      },
      {
        "id": "remaining-multimodal-llava-runtime-unit",
        "kind": "appendix-section",
        "locator": "附录C · Training Details",
        "page": 20,
        "status": "added",
        "reason": "首代LLaVA工程预算区分对齐与指令训练：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-llava-runtime"
        ],
        "priorCoverage": [
          "视觉投影接口",
          "对齐阶段",
          "指令阶段与数据组成"
        ],
        "evidence": [
          {
            "sourceId": "llava",
            "page": 20,
            "locator": "附录C · Training Details"
          }
        ]
      },
      {
        "id": "remaining-multimodal-llava-excluded-2",
        "kind": "figure",
        "locator": "附录B、E–F 图2–6与表9–16（p15–25）演示和提示",
        "page": 15,
        "status": "excluded",
        "reason": "已读训练附录与CC595K构造：低于3次名词短语跳过、高于100次最多取100；其余网页、电影、名人和GPT提示案例用于格式说明，没有新增控制实验，不逐案例增加训练结论。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "llava",
            "page": 15,
            "locator": "附录B、E–F 图2–6与表9–16（p15–25）演示和提示"
          }
        ]
      },
      {
        "id": "remaining-multimodal-llava-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "视觉投影接口",
          "对齐阶段",
          "指令阶段与数据组成"
        ],
        "evidence": [
          {
            "sourceId": "llava",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "ScienceQA接口消融缺少多种子区间；聊天GPT评分与ScienceQA准确率不是可互换的能力量。"
    ],
    "coverageNote": "本轮原文范围：正文p4–9；训练、数据、提示附录p20–25；演示组p15–19按组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "whisper",
    "chapterIds": [
      "audio",
      "objectives",
      "data"
    ],
    "details": [
      {
        "id": "remaining-multimodal-whisper-decoding-heuristics",
        "topic": "长音频的错误会沿滑窗传播",
        "content": "§4.5用5束搜索降低重复；logprob<-1或gzip压缩率>2.4时，温度从0每次加0.2至1；温度<0.5才带前窗文本。无语音判断同时看nospeech>0.6和平均logprob<-1，首时间戳限制0–1秒。表7总体WER由greedy11.0%降至完整组合10.0%，但单数据集不单调。",
        "whyItMatters": "补入推理工程、阈值单位与失败传播机制；改善来自解码流程，不能归于重新预训练。",
        "scope": "§4.5；p13 表7 · Long-form transcription heuristics",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "whisper",
            "page": 12,
            "locator": "§4.5；p13 表7 · Long-form transcription heuristics"
          }
        ],
        "newContribution": "补入推理工程、阈值单位与失败传播机制；改善来自解码流程，不能归于重新预训练。",
        "priorCoverage": [
          "弱监督及切片",
          "声学输入单位",
          "控制 token 与损失"
        ]
      },
      {
        "id": "remaining-multimodal-whisper-multitask-scale",
        "topic": "多语联合训练的迁移方向随规模改变",
        "content": "图9按“用于英语ASR的FLOPs”对齐预算，因为联合训练仅65%算力用于英语ASR；小模型联合训练较差，最大实验反超英语单任务。表6把语料54,486h增至681,070h，英语平均WER仅10.9%→9.9%。",
        "whyItMatters": "补上公平预算的分母与收益递减，不能用总FLOPs不匹配的单任务对照宣称多语必然有害。",
        "scope": "§4.2–4.3 表6；p12 图9 · 数据与多任务规模",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "whisper",
            "page": 11,
            "locator": "§4.2–4.3 表6；p12 图9 · 数据与多任务规模"
          }
        ],
        "newContribution": "补上公平预算的分母与收益递减，不能用总FLOPs不匹配的单任务对照宣称多语必然有害。",
        "priorCoverage": [
          "弱监督及切片",
          "声学输入单位",
          "控制 token 与损失"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "把长音频解码当成独立验收系统",
        "whenToUse": "部署30秒窗口的转写模型时",
        "howToApply": "保存各窗文本、温度、logprob、压缩率和时间戳，逐项开启回退与上下文策略。",
        "howToCheck": "按每个音频域报告WER及重复/跳词事件，而非只报平均改善。",
        "limit": "这些启发式是特定模型的修补，门槛不保证适用于其他ASR。",
        "evidence": [
          {
            "sourceId": "whisper",
            "page": 12,
            "locator": "§4.5；p13 表7 · Long-form transcription heuristics"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-whisper-decoding-heuristics-unit",
        "kind": "table",
        "locator": "§4.5；p13 表7 · Long-form transcription heuristics",
        "page": 12,
        "status": "added",
        "reason": "长音频的错误会沿滑窗传播：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-whisper-decoding-heuristics"
        ],
        "priorCoverage": [
          "弱监督及切片",
          "声学输入单位",
          "控制 token 与损失"
        ],
        "evidence": [
          {
            "sourceId": "whisper",
            "page": 12,
            "locator": "§4.5；p13 表7 · Long-form transcription heuristics"
          }
        ]
      },
      {
        "id": "remaining-multimodal-whisper-multitask-scale-unit",
        "kind": "table",
        "locator": "§4.2–4.3 表6；p12 图9 · 数据与多任务规模",
        "page": 11,
        "status": "added",
        "reason": "多语联合训练的迁移方向随规模改变：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-whisper-multitask-scale"
        ],
        "priorCoverage": [
          "弱监督及切片",
          "声学输入单位",
          "控制 token 与损失"
        ],
        "evidence": [
          {
            "sourceId": "whisper",
            "page": 11,
            "locator": "§4.2–4.3 表6；p12 图9 · 数据与多任务规模"
          }
        ]
      },
      {
        "id": "remaining-multimodal-whisper-excluded-2",
        "kind": "table",
        "locator": "附录D 表8–16（p22–26）各语种WER/BLEU原始表",
        "page": 22,
        "status": "excluded",
        "reason": "读取greedy与temperature-fallback协议区分；语言与数据集矩阵不再逐格转录，不能把不同规范化后的WER直接横比。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "whisper",
            "page": 22,
            "locator": "附录D 表8–16（p22–26）各语种WER/BLEU原始表"
          }
        ]
      },
      {
        "id": "remaining-multimodal-whisper-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "弱监督及切片",
          "声学输入单位",
          "控制 token 与损失"
        ],
        "evidence": [
          {
            "sourceId": "whisper",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "长音频启发式仅逐步累加，缺少所有开关组合；无法把完整组合改善分成独立可相加收益。"
    ],
    "coverageNote": "本轮原文范围：正文方法p3–5；消融与长音频p11–13；标准化p21；原始评测和训练附录p22–28。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "wav2vec2",
    "chapterIds": [
      "audio",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-wav2vec2-quantization-counterexample",
        "topic": "更容易的对比任务可能产生更差语音表示",
        "content": "表4在BASE/LS960预训250k步、10h标注微调60k步、3种子下，连续输入+量化目标WER7.97±0.02%；连续输入+连续目标8.58±0.08%；两边量化12.18±0.41%。连续目标的训练识别准确率反而由62%升到78%。",
        "whyItMatters": "补入预训练准确率与下游WER反向变化，量化目标可能阻止利用说话人/背景捷径是作者解释。",
        "scope": "§5.4 表4 · 连续/量化输入与目标",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "page": 8,
            "locator": "§5.4 表4 · 连续/量化输入与目标"
          }
        ],
        "newContribution": "补入预训练准确率与下游WER反向变化，量化目标可能阻止利用说话人/背景捷径是作者解释。",
        "priorCoverage": [
          "遮挡单位",
          "对比目标",
          "码本多样性"
        ]
      },
      {
        "id": "remaining-multimodal-wav2vec2-negative-origin",
        "topic": "负例更多或跨utterance未必改善",
        "content": "附录表13沿用3种子短预训消融：基线WER7.97%，同句负例K=200为8.12%，50同句+50批内其他句为8.79%；禁止量化器梯度回传编码器为8.41%。",
        "whyItMatters": "补入负例来源和端到端梯度路径的失败对照，不把批越大负例越多讲成普遍收益。",
        "scope": "附录F 表13 · 负例与量化梯度",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "page": 19,
            "locator": "附录F 表13 · 负例与量化梯度"
          }
        ],
        "newContribution": "补入负例来源和端到端梯度路径的失败对照，不把批越大负例越多讲成普遍收益。",
        "priorCoverage": [
          "遮挡单位",
          "对比目标",
          "码本多样性"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "用下游小标注集排除预训练捷径",
        "whenToUse": "改变音频量化或负例采样时",
        "howToApply": "固定BASE预训与10h微调预算，同时记录对比准确率、3种子WER和负例来源。",
        "howToCheck": "若预训练分类更准而WER更差，检查连续目标是否泄漏背景或局部细节。",
        "limit": "背景捷径解释不是独立干预证明；表中预算小于最终模型。",
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "page": 8,
            "locator": "§5.4 表4 · 连续/量化输入与目标"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-wav2vec2-quantization-counterexample-unit",
        "kind": "table",
        "locator": "§5.4 表4 · 连续/量化输入与目标",
        "page": 8,
        "status": "added",
        "reason": "更容易的对比任务可能产生更差语音表示：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-wav2vec2-quantization-counterexample"
        ],
        "priorCoverage": [
          "遮挡单位",
          "对比目标",
          "码本多样性"
        ],
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "page": 8,
            "locator": "§5.4 表4 · 连续/量化输入与目标"
          }
        ]
      },
      {
        "id": "remaining-multimodal-wav2vec2-negative-origin-unit",
        "kind": "table",
        "locator": "附录F 表13 · 负例与量化梯度",
        "page": 19,
        "status": "added",
        "reason": "负例更多或跨utterance未必改善：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-wav2vec2-negative-origin"
        ],
        "priorCoverage": [
          "遮挡单位",
          "对比目标",
          "码本多样性"
        ],
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "page": 19,
            "locator": "附录F 表13 · 负例与量化梯度"
          }
        ]
      },
      {
        "id": "remaining-multimodal-wav2vec2-excluded-2",
        "kind": "table",
        "locator": "附录D–E 表11–12（p17–18）词错误与转写案例",
        "page": 17,
        "status": "excluded",
        "reason": "逐字示例及常见错误分布用于理解标注量影响，不提供新预训练开关；本轮不将单词错误扩展成模型总错误率。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "page": 17,
            "locator": "附录D–E 表11–12（p17–18）词错误与转写案例"
          }
        ]
      },
      {
        "id": "remaining-multimodal-wav2vec2-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "遮挡单位",
          "对比目标",
          "码本多样性"
        ],
        "evidence": [
          {
            "sourceId": "wav2vec2",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "背景信息捷径是对连续目标表现的解释，原文未给独立控制背景/说话人的对应实验。"
    ],
    "coverageNote": "本轮原文范围：方法p2–5；消融p8；附录遮挡/微调p12–13；错误分析p17–18；完整消融p19。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "hubert",
    "chapterIds": [
      "audio",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-hubert-mask-teacher-interaction",
        "topic": "可见位置损失的危害取决于伪标签质量",
        "content": "表V短预训100k步、10h微调、固定n-gram解码：MFCC100类teacher，masked-only/all/unmasked-only的dev-other WER为17.86/29.57/96.37%；换监督chenone teacher则10.38/9.16/9.79%。",
        "whyItMatters": "既有卡片只说明遮挡目标；新增的是高质量teacher时混入可见损失可反胜的条件，避免绝对化。",
        "scope": "表V · 训练目标×聚类质量",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 8,
            "locator": "表V · 训练目标×聚类质量"
          }
        ],
        "newContribution": "既有卡片只说明遮挡目标；新增的是高质量teacher时混入可见损失可反胜的条件，避免绝对化。",
        "priorCoverage": [
          "第一轮目标",
          "迭代再聚类",
          "遮挡位置目标"
        ]
      },
      {
        "id": "remaining-multimodal-hubert-cluster-subsampling",
        "topic": "拟合聚类不必加载全部语音特征",
        "content": "表IV在BASE-it1第6层特征、500类下，用1/10/100小时拟合k-means，PNMI分别0.680±0.005/0.684±0.003/0.686±0.004；每种组合跑10次。MFCC同类仅0.283/0.285/0.287。",
        "whyItMatters": "补入CPU内存受限的原文实验：提升teacher表示比把拟合数据从1h增至100h影响更大。",
        "scope": "§V.B 表IV · K-means稳定性与训练子集",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 7,
            "locator": "§V.B 表IV · K-means稳定性与训练子集"
          }
        ],
        "newContribution": "补入CPU内存受限的原文实验：提升teacher表示比把拟合数据从1h增至100h影响更大。",
        "priorCoverage": [
          "第一轮目标",
          "迭代再聚类",
          "遮挡位置目标"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "伪标签质量与损失位置一起验收",
        "whenToUse": "迭代HuBERT或换聚类teacher时",
        "howToApply": "固定下游标注量与解码器，分别测试masked-only、混合和可见位置；以PNMI等标签诊断辅助读数。",
        "howToCheck": "检查teacher变好后混合损失是否仍有害，并报告多次聚类波动。",
        "limit": "PNMI需要带音素参考的诊断集；表V监督teacher只作为上界。",
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 8,
            "locator": "表V · 训练目标×聚类质量"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-hubert-mask-teacher-interaction-unit",
        "kind": "table",
        "locator": "表V · 训练目标×聚类质量",
        "page": 8,
        "status": "added",
        "reason": "可见位置损失的危害取决于伪标签质量：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-hubert-mask-teacher-interaction"
        ],
        "priorCoverage": [
          "第一轮目标",
          "迭代再聚类",
          "遮挡位置目标"
        ],
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 8,
            "locator": "表V · 训练目标×聚类质量"
          }
        ]
      },
      {
        "id": "remaining-multimodal-hubert-cluster-subsampling-unit",
        "kind": "table",
        "locator": "§V.B 表IV · K-means稳定性与训练子集",
        "page": 7,
        "status": "added",
        "reason": "拟合聚类不必加载全部语音特征：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-hubert-cluster-subsampling"
        ],
        "priorCoverage": [
          "第一轮目标",
          "迭代再聚类",
          "遮挡位置目标"
        ],
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 7,
            "locator": "§V.B 表IV · K-means稳定性与训练子集"
          }
        ]
      },
      {
        "id": "remaining-multimodal-hubert-excluded-2",
        "kind": "figure",
        "locator": "表VI及图3/表VII · 聚类集成与超参数",
        "page": 8,
        "status": "excluded",
        "reason": "已读不同粒度及product-kmeans集成均优于单组的局部试验；本轮优先保留有条件反转的表V，不将各超参数最佳值写成全规模通用配方。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 8,
            "locator": "表VI及图3/表VII · 聚类集成与超参数"
          }
        ]
      },
      {
        "id": "remaining-multimodal-hubert-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "第一轮目标",
          "迭代再聚类",
          "遮挡位置目标"
        ],
        "evidence": [
          {
            "sourceId": "hubert",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "监督chenone上界不是无监督teacher替换的同信息实验；未给所有teacher质量与最终大规模模型的完整交叉消融。"
    ],
    "coverageNote": "本轮原文范围：全文非参考段p1–8，重点p7表IV、p8表V/VI和损失位置解释。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "encodec",
    "chapterIds": [
      "speech",
      "audio",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-encodec-entropy-cost",
        "topic": "熵编码省带宽但可能跌破实时",
        "content": "表5在2019 MacBook Pro单CPU线程、6kbps下，24kHz编码/解码RTF为9.8/10.4，开熵编码后均1.6；48kHz从6.8/5.1变为0.68/0.66。本论文RTF=音频时长/处理时长，越大越快。熵编码还约多等13ms未来数据。",
        "whyItMatters": "补入编码器之外LM/熵编解码的代价和RTF方向，避免只报约20–30%码率节省。",
        "scope": "§4.6 表5 · Latency and computation time",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 10,
            "locator": "§4.6 表5 · Latency and computation time"
          }
        ],
        "newContribution": "补入编码器之外LM/熵编解码的代价和RTF方向，避免只报约20–30%码率节省。",
        "priorCoverage": [
          "离散码流",
          "梯度比例平衡",
          "流式因果性"
        ]
      },
      {
        "id": "remaining-multimodal-encodec-objective-subjective",
        "topic": "SI-SNR排序不等于人耳质量排序",
        "content": "表2在判别器消融中，MPD的SI-SNR7.35高于MS-STFT6.67，但MUSHRA仅60.7±2.8，低于77.5±1.8；加MS-STFT+MPD为79.0±1.9，计算复杂度也提高。",
        "whyItMatters": "补入客观与主观评测反例；MUSHRA不应由单一波形误差代理。",
        "scope": "§4.5.1 表2 · Discriminator setups",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 9,
            "locator": "§4.5.1 表2 · Discriminator setups"
          }
        ],
        "newContribution": "补入客观与主观评测反例；MUSHRA不应由单一波形误差代理。",
        "priorCoverage": [
          "离散码流",
          "梯度比例平衡",
          "流式因果性"
        ]
      },
      {
        "id": "remaining-multimodal-encodec-channel-speed",
        "topic": "扩宽声码器仅小幅改善客观指标却显著降速",
        "content": "附录表A.3固定流式24kHz、6kbps、同CPU线程，C16/32/64编码RTF为26.0/9.8/1.3，ViSQOL为4.32/4.35/4.38；去掉LSTM后编码RTF15.0、SI-SNR6.40，基线6.67。",
        "whyItMatters": "补入容量与部署成本的实测取舍，较宽架构不等于更合适的实时编码器。",
        "scope": "附录A.3 表A.3 · Model architecture analysis",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 18,
            "locator": "附录A.3 表A.3 · Model architecture analysis"
          }
        ],
        "newContribution": "补入容量与部署成本的实测取舍，较宽架构不等于更合适的实时编码器。",
        "priorCoverage": [
          "离散码流",
          "梯度比例平衡",
          "流式因果性"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "码率、质量和端到端速度要一起验收",
        "whenToUse": "将神经codec接入实时语音链路时",
        "howToApply": "按原采样率分别测编码、熵编码、解码和首包等待，写明RTF定义与线程数。",
        "howToCheck": "要求最慢环节仍满足业务实时性，并对相同音频补人耳评分。",
        "limit": "CPU测量不能外推到GPU或移动端；13ms只是一部分算法等待。",
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 10,
            "locator": "§4.6 表5 · Latency and computation time"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-encodec-entropy-cost-unit",
        "kind": "table",
        "locator": "§4.6 表5 · Latency and computation time",
        "page": 10,
        "status": "added",
        "reason": "熵编码省带宽但可能跌破实时：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-encodec-entropy-cost"
        ],
        "priorCoverage": [
          "离散码流",
          "梯度比例平衡",
          "流式因果性"
        ],
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 10,
            "locator": "§4.6 表5 · Latency and computation time"
          }
        ]
      },
      {
        "id": "remaining-multimodal-encodec-objective-subjective-unit",
        "kind": "table",
        "locator": "§4.5.1 表2 · Discriminator setups",
        "page": 9,
        "status": "added",
        "reason": "SI-SNR排序不等于人耳质量排序：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-encodec-objective-subjective"
        ],
        "priorCoverage": [
          "离散码流",
          "梯度比例平衡",
          "流式因果性"
        ],
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 9,
            "locator": "§4.5.1 表2 · Discriminator setups"
          }
        ]
      },
      {
        "id": "remaining-multimodal-encodec-channel-speed-unit",
        "kind": "table",
        "locator": "附录A.3 表A.3 · Model architecture analysis",
        "page": 18,
        "status": "added",
        "reason": "扩宽声码器仅小幅改善客观指标却显著降速：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-encodec-channel-speed"
        ],
        "priorCoverage": [
          "离散码流",
          "梯度比例平衡",
          "流式因果性"
        ],
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 18,
            "locator": "附录A.3 表A.3 · Model architecture analysis"
          }
        ]
      },
      {
        "id": "remaining-multimodal-encodec-excluded-3",
        "kind": "table",
        "locator": "附录A.2 表A.2/A.4（p16–19）替代量化器与balancer",
        "page": 16,
        "status": "excluded",
        "reason": "读取DiﬀQ/RVQ和Jamendo专用balancer设置；既有卡片已含梯度比例机制，本轮不把DiﬀQ的loss系数回填成RVQ主运行。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 16,
            "locator": "附录A.2 表A.2/A.4（p16–19）替代量化器与balancer"
          }
        ]
      },
      {
        "id": "remaining-multimodal-encodec-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "离散码流",
          "梯度比例平衡",
          "流式因果性"
        ],
        "evidence": [
          {
            "sourceId": "encodec",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "CPU单线程速度不能外推设备；原文未给所有码率与平台上的熵编码首包延迟矩阵。"
    ],
    "coverageNote": "本轮原文范围：方法p2–6；消融/部署p9–10；附录p16–19。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "audiopalm",
    "chapterIds": [
      "speech",
      "audio",
      "native"
    ],
    "details": [
      {
        "id": "remaining-multimodal-audiopalm-combined-tradeoff",
        "topic": "中间转写帮助翻译却可能降低转写成绩",
        "content": "表8同一tokenizer的direct→combined任务：USMv1 AST BLEU18.5→22.1、ASR WER40.2→41.6；USMv2为26.9→30.5、22.3→25.3。checkpoint按AST验证集挑选，作者将选择偏好与数据混合改变列为可能原因。",
        "whyItMatters": "将组合任务增益与受损任务同时登记；收益不是无成本的一般推理增强。",
        "scope": "§5.4.4 表8 · Direct与combined任务",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 14,
            "locator": "§5.4.4 表8 · Direct与combined任务"
          }
        ],
        "newContribution": "将组合任务增益与受损任务同时登记；收益不是无成本的一般推理增强。",
        "priorCoverage": [
          "扩词表而非替换",
          "统一任务格式",
          "语音渲染分工"
        ]
      },
      {
        "id": "remaining-multimodal-audiopalm-s2st-regression",
        "topic": "新增语音输出会占用原有任务能力",
        "content": "表9在AST/ASR/combined任务上再加S2ST，CoVoST2 AST BLEU30.5→27.8、ASR WER25.3→27.1，新增CVSS语音翻译ASR-BLEU24.2。旧任务只监督文本，新增任务要预测音频token。",
        "whyItMatters": "补入统一语音模型的能力回归及目标位置差异，而不是只强调新增模态功能。",
        "scope": "§5.4.5 表9 · 加入S2ST",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 14,
            "locator": "§5.4.5 表9 · 加入S2ST"
          }
        ],
        "newContribution": "补入统一语音模型的能力回归及目标位置差异，而不是只强调新增模态功能。",
        "priorCoverage": [
          "扩词表而非替换",
          "统一任务格式",
          "语音渲染分工"
        ]
      },
      {
        "id": "remaining-multimodal-audiopalm-tokenizer-leverage",
        "topic": "语言基座相同也会被语音tokenizer限制",
        "content": "表7固定PaLM8B与任务，W2V-BERT/USMv1/USMv2对应AST BLEU15.2/18.5/26.9及ASR WER50.1/40.2/22.3；模型只能读取tokenizer保留的信息，不能靠后段大LLM自动补回。",
        "whyItMatters": "补入同源语音tokenizer控制实验，避免将更好最终结果都归于LLM规模。",
        "scope": "§5.4.3 表7 · Audio tokenization schemes",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 13,
            "locator": "§5.4.3 表7 · Audio tokenization schemes"
          }
        ],
        "newContribution": "补入同源语音tokenizer控制实验，避免将更好最终结果都归于LLM规模。",
        "priorCoverage": [
          "扩词表而非替换",
          "统一任务格式",
          "语音渲染分工"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "新增输出模态必须重测旧任务",
        "whenToUse": "从语音理解扩展到语音翻译生成时",
        "howToApply": "保留原ASR与AST固定集，逐阶段加入combined和S2ST，登记loss位置、抽样份额与选checkpoint指标。",
        "howToCheck": "把新语音输出可用性和旧WER/BLEU门槛分列，确认业务接受退步。",
        "limit": "表9未独立控制容量竞争与选点偏好，不能断言唯一退化原因。",
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 14,
            "locator": "§5.4.5 表9 · 加入S2ST"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-audiopalm-combined-tradeoff-unit",
        "kind": "table",
        "locator": "§5.4.4 表8 · Direct与combined任务",
        "page": 14,
        "status": "added",
        "reason": "中间转写帮助翻译却可能降低转写成绩：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-audiopalm-combined-tradeoff"
        ],
        "priorCoverage": [
          "扩词表而非替换",
          "统一任务格式",
          "语音渲染分工"
        ],
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 14,
            "locator": "§5.4.4 表8 · Direct与combined任务"
          }
        ]
      },
      {
        "id": "remaining-multimodal-audiopalm-s2st-regression-unit",
        "kind": "table",
        "locator": "§5.4.5 表9 · 加入S2ST",
        "page": 14,
        "status": "added",
        "reason": "新增语音输出会占用原有任务能力：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-audiopalm-s2st-regression"
        ],
        "priorCoverage": [
          "扩词表而非替换",
          "统一任务格式",
          "语音渲染分工"
        ],
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 14,
            "locator": "§5.4.5 表9 · 加入S2ST"
          }
        ]
      },
      {
        "id": "remaining-multimodal-audiopalm-tokenizer-leverage-unit",
        "kind": "table",
        "locator": "§5.4.3 表7 · Audio tokenization schemes",
        "page": 13,
        "status": "added",
        "reason": "语言基座相同也会被语音tokenizer限制：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-audiopalm-tokenizer-leverage"
        ],
        "priorCoverage": [
          "扩词表而非替换",
          "统一任务格式",
          "语音渲染分工"
        ],
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 13,
            "locator": "§5.4.3 表7 · Audio tokenization schemes"
          }
        ]
      },
      {
        "id": "remaining-multimodal-audiopalm-excluded-3",
        "kind": "table",
        "locator": "附录表14–17（p25–27）分语种结果",
        "page": 25,
        "status": "excluded",
        "reason": "读取公开数据与语言集合口径；逐语种翻译成绩不是新增训练变量，本轮不以某单语种领先推导通用迁移优势。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 25,
            "locator": "附录表14–17（p25–27）分语种结果"
          }
        ]
      },
      {
        "id": "remaining-multimodal-audiopalm-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "扩词表而非替换",
          "统一任务格式",
          "语音渲染分工"
        ],
        "evidence": [
          {
            "sourceId": "audiopalm",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "旧能力回归可能同时受选checkpoint准则、数据混合与新目标影响，原文未逐项隔离。"
    ],
    "coverageNote": "本轮原文范围：方法/数据p4–8；消融p12–17；逐语种附录p25–27。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "videomae",
    "chapterIds": [
      "video",
      "objectives",
      "vision"
    ],
    "details": [
      {
        "id": "remaining-multimodal-videomae-target-time",
        "topic": "重建中心帧损害动作任务更多",
        "content": "表1c固定16帧ViT-B与800轮，完整clip重建的SSV2/K400准确率69.6%/80.0%，仅中心帧为63.0%/79.3%；同一改变在时间敏感的SSV2跌6.6点，K400只跌0.7点。",
        "whyItMatters": "补入目标时间覆盖的任务差异，平均视频分数可能掩盖时间理解缺失。",
        "scope": "表1c · Reconstruction target",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videomae",
            "page": 6,
            "locator": "表1c · Reconstruction target"
          }
        ],
        "newContribution": "补入目标时间覆盖的任务差异，平均视频分数可能掩盖时间理解缺失。",
        "priorCoverage": [
          "时间捷径控制",
          "可见计算预算",
          "域与数据大小"
        ]
      },
      {
        "id": "remaining-multimodal-videomae-wall-clock",
        "topic": "800轮可比300轮更快但不等曝光",
        "content": "表3用64张V100、PyTorch、SSV2：VideoMAE800轮19.5小时、ft69.6/lin38.9；MoCov3 300轮61.7小时、ft54.2/lin33.7。表1a decoder1/4/8层显存7.9/14.7/23.7GB，测试batch16单卡。",
        "whyItMatters": "补充实测速度与显存口径；轮数无法直接表示相同计算成本，两法不是等预训练目标对照。",
        "scope": "表3；p6 表1a · 时长与decoder显存",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videomae",
            "page": 7,
            "locator": "表3；p6 表1a · 时长与decoder显存"
          }
        ],
        "newContribution": "补充实测速度与显存口径；轮数无法直接表示相同计算成本，两法不是等预训练目标对照。",
        "priorCoverage": [
          "时间捷径控制",
          "可见计算预算",
          "域与数据大小"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "动作识别用时间敏感任务检查目标捷径",
        "whenToUse": "想降低视频重建的时间成本时",
        "howToApply": "对完整clip和中心帧重建做相同backbone/采样/训练轮数对照，并固定多clip多crop推理。",
        "howToCheck": "同时测场景偏重与动作顺序偏重的数据，记录GPU时和显存而非只记epoch。",
        "limit": "SSV2与K400的差异不能外推所有视频域。",
        "evidence": [
          {
            "sourceId": "videomae",
            "page": 6,
            "locator": "表1c · Reconstruction target"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-videomae-target-time-unit",
        "kind": "table",
        "locator": "表1c · Reconstruction target",
        "page": 6,
        "status": "added",
        "reason": "重建中心帧损害动作任务更多：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-videomae-target-time"
        ],
        "priorCoverage": [
          "时间捷径控制",
          "可见计算预算",
          "域与数据大小"
        ],
        "evidence": [
          {
            "sourceId": "videomae",
            "page": 6,
            "locator": "表1c · Reconstruction target"
          }
        ]
      },
      {
        "id": "remaining-multimodal-videomae-wall-clock-unit",
        "kind": "table",
        "locator": "表3；p6 表1a · 时长与decoder显存",
        "page": 7,
        "status": "added",
        "reason": "800轮可比300轮更快但不等曝光：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-videomae-wall-clock"
        ],
        "priorCoverage": [
          "时间捷径控制",
          "可见计算预算",
          "域与数据大小"
        ],
        "evidence": [
          {
            "sourceId": "videomae",
            "page": 7,
            "locator": "表3；p6 表1a · 时长与decoder显存"
          }
        ]
      },
      {
        "id": "remaining-multimodal-videomae-excluded-2",
        "kind": "figure",
        "locator": "附录图7–11（p21–25）预测和随机重建样例",
        "page": 21,
        "status": "excluded",
        "reason": "按ImageMAE、监督ImageNet与VideoMAE组读取说明；可视化展示动作错因，不提供另一组统一统计分母，未逐视频转写。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "videomae",
            "page": 21,
            "locator": "附录图7–11（p21–25）预测和随机重建样例"
          }
        ]
      },
      {
        "id": "remaining-multimodal-videomae-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "时间捷径控制",
          "可见计算预算",
          "域与数据大小"
        ],
        "evidence": [
          {
            "sourceId": "videomae",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "Table1a显存测量固定batch16，但未给同吞吐目标下的完整decoder配置成本曲线。"
    ],
    "coverageNote": "本轮原文范围：方法p3–5；消融p6–8；实现附录p16–20；p21–25按预测/重建图组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "chameleon",
    "chapterIds": [
      "native",
      "objectives",
      "architecture"
    ],
    "details": [
      {
        "id": "remaining-multimodal-chameleon-norm-leading",
        "topic": "输出范数增长是晚期发散前兆",
        "content": "§2.3说明多模态训练可能到20–30%进度才发散；图5a监控末层输出norm可提前发现持续增长。图6b关闭图像生成的消融未出现相同不稳定，支持模态熵差异与logit drift的解释。",
        "whyItMatters": "在已有QK/z-loss机制外，新增可监控的前兆和删模态反证；相关性不等于完整根因证明。",
        "scope": "§2.3 图5a；p7 图6b · 稳定性诊断",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chameleon",
            "page": 6,
            "locator": "§2.3 图5a；p7 图6b · 稳定性诊断"
          }
        ],
        "newContribution": "在已有QK/z-loss机制外，新增可监控的前兆和删模态反证；相关性不等于完整根因证明。",
        "priorCoverage": [
          "图像离散瓶颈",
          "QK 稳定性",
          "z-loss 与模型差异"
        ]
      },
      {
        "id": "remaining-multimodal-chameleon-stream-inference",
        "topic": "混合输出控制流也有设备同步开销",
        "content": "§2.4流式生成时需要逐token判断模态，GPU→CPU拷贝会阻塞控制流；非流式可把固定长度图像token块融合生成，GPU token mask减少分支，但文字阶段仍须检查image-start token。",
        "whyItMatters": "新增训练之外可部署的同步边界，不能只把图像生成时间近似成普通文本token吞吐。",
        "scope": "§2.4 · Mixed-modal inference pipeline",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "chameleon",
            "page": 8,
            "locator": "§2.4 · Mixed-modal inference pipeline"
          }
        ],
        "newContribution": "新增训练之外可部署的同步边界，不能只把图像生成时间近似成普通文本token吞吐。",
        "priorCoverage": [
          "图像离散瓶颈",
          "QK 稳定性",
          "z-loss 与模型差异"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "长训监控中加入范数趋势",
        "whenToUse": "训练共享词表的离散图文模型时",
        "howToApply": "除loss外持续记录末层输出norm、QK输入尺度和各模态loss；用短删模态对照定位触发条件。",
        "howToCheck": "当loss尚正常而norm持续漂移时检查稳定性配置，并用后续训练确认不会延后发散。",
        "limit": "本文控制变量有限，不能仅凭一次norm增长认定故障原因。",
        "evidence": [
          {
            "sourceId": "chameleon",
            "page": 6,
            "locator": "§2.3 图5a；p7 图6b · 稳定性诊断"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-chameleon-norm-leading-unit",
        "kind": "figure",
        "locator": "§2.3 图5a；p7 图6b · 稳定性诊断",
        "page": 6,
        "status": "added",
        "reason": "输出范数增长是晚期发散前兆：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-chameleon-norm-leading"
        ],
        "priorCoverage": [
          "图像离散瓶颈",
          "QK 稳定性",
          "z-loss 与模型差异"
        ],
        "evidence": [
          {
            "sourceId": "chameleon",
            "page": 6,
            "locator": "§2.3 图5a；p7 图6b · 稳定性诊断"
          }
        ]
      },
      {
        "id": "remaining-multimodal-chameleon-stream-inference-unit",
        "kind": "section",
        "locator": "§2.4 · Mixed-modal inference pipeline",
        "page": 8,
        "status": "added",
        "reason": "混合输出控制流也有设备同步开销：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-chameleon-stream-inference"
        ],
        "priorCoverage": [
          "图像离散瓶颈",
          "QK 稳定性",
          "z-loss 与模型差异"
        ],
        "evidence": [
          {
            "sourceId": "chameleon",
            "page": 8,
            "locator": "§2.4 · Mixed-modal inference pipeline"
          }
        ]
      },
      {
        "id": "remaining-multimodal-chameleon-excluded-2",
        "kind": "table",
        "locator": "附录表8–14（p24–27）人类任务/模态满足率",
        "page": 24,
        "status": "excluded",
        "reason": "读取绝对与相对人工评估口径和不同提示类别；这组后训练结果无预训练开关控制，不将胜率移作预训练收益。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "chameleon",
            "page": 24,
            "locator": "附录表8–14（p24–27）人类任务/模态满足率"
          }
        ]
      },
      {
        "id": "remaining-multimodal-chameleon-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 7,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "图像离散瓶颈",
          "QK 稳定性",
          "z-loss 与模型差异"
        ],
        "evidence": [
          {
            "sourceId": "chameleon",
            "page": 7,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "norm增长与后期发散有关，但报告没有通用预警门槛或跨数据分布的触发误报率。"
    ],
    "coverageNote": "本轮原文范围：数据/稳定性/实现p5–9；评估类别p24–27；p10–17按对齐与结果组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "emu3",
    "chapterIds": [
      "native",
      "video",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-emu3-dpo-counterexample",
        "topic": "DPO偏好提升不保证组合性基准上升",
        "content": "表7不加rewriter时Emu3→DPO的GenEval总体0.54→0.52，counting0.34→0.33、位置0.17→0.15；加rewriter时总体0.66→0.64。表8 DPG总体则80.60→81.60。附录注明输出分辨率分别512²与720²。",
        "whyItMatters": "补入偏好与组合性反向结果，并明确阶段/分辨率同时改变，不能算纯DPO因果收益。",
        "scope": "附录B.1 表7–8；p20 · 图像评测协议",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 21,
            "locator": "附录B.1 表7–8；p20 · 图像评测协议"
          }
        ],
        "newContribution": "补入偏好与组合性反向结果，并明确阶段/分辨率同时改变，不能算纯DPO因果收益。",
        "priorCoverage": [
          "视觉损失占比",
          "两阶段上下文",
          "打包与并行"
        ]
      },
      {
        "id": "remaining-multimodal-emu3-video-postprocess",
        "topic": "视频成绩包含稳定化和超分辨率",
        "content": "附录B.2明确视频评估在后处理视频上进行：稳定模型用tokenizer重建视频到真视频配对，基于SVD temporal VAE；另用时空UNet做4×超分，训练8×256×256随机裁剪。",
        "whyItMatters": "补全生成链路中额外训练模型的边界，不能把最终视频评测全部归于单Transformer。",
        "scope": "附录B.2 · Video stabilization与super-resolution",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 21,
            "locator": "附录B.2 · Video stabilization与super-resolution"
          }
        ],
        "newContribution": "补全生成链路中额外训练模型的边界，不能把最终视频评测全部归于单Transformer。",
        "priorCoverage": [
          "视觉损失占比",
          "两阶段上下文",
          "打包与并行"
        ]
      },
      {
        "id": "remaining-multimodal-emu3-min-aesthetic",
        "topic": "视频清洗用最差帧而不是平均美学分",
        "content": "§2.1先按场景切片、OCR面积和光流过滤；每clip取3帧美学分，最低分<5就丢弃。caption时短于20秒取12个均匀帧，更长clip切成10–20秒子段独立描述。",
        "whyItMatters": "补入筛选聚合单位与caption时间范围，均分高不保证整段视觉质量。",
        "scope": "§2.1 · Video data pipeline",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 5,
            "locator": "§2.1 · Video data pipeline"
          }
        ],
        "newContribution": "补入筛选聚合单位与caption时间范围，均分高不保证整段视觉质量。",
        "priorCoverage": [
          "视觉损失占比",
          "两阶段上下文",
          "打包与并行"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "同时验收审美、组合性和生成链路成本",
        "whenToUse": "为离散图像视频模型追加质量训练或DPO时",
        "howToApply": "固定prompt及rewriter开关、记录分辨率，分别运行偏好评估、GenEval和密集prompt评估；视频报告后处理模型。",
        "howToCheck": "重点检查计数、位置、属性绑定的反降与实际总推理时延。",
        "limit": "报告只给阶段端点，不能分离DPO、分辨率与后处理的独立贡献。",
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 21,
            "locator": "附录B.1 表7–8；p20 · 图像评测协议"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-emu3-dpo-counterexample-unit",
        "kind": "table",
        "locator": "附录B.1 表7–8；p20 · 图像评测协议",
        "page": 21,
        "status": "added",
        "reason": "DPO偏好提升不保证组合性基准上升：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-emu3-dpo-counterexample"
        ],
        "priorCoverage": [
          "视觉损失占比",
          "两阶段上下文",
          "打包与并行"
        ],
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 21,
            "locator": "附录B.1 表7–8；p20 · 图像评测协议"
          }
        ]
      },
      {
        "id": "remaining-multimodal-emu3-video-postprocess-unit",
        "kind": "appendix-section",
        "locator": "附录B.2 · Video stabilization与super-resolution",
        "page": 21,
        "status": "added",
        "reason": "视频成绩包含稳定化和超分辨率：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-emu3-video-postprocess"
        ],
        "priorCoverage": [
          "视觉损失占比",
          "两阶段上下文",
          "打包与并行"
        ],
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 21,
            "locator": "附录B.2 · Video stabilization与super-resolution"
          }
        ]
      },
      {
        "id": "remaining-multimodal-emu3-min-aesthetic-unit",
        "kind": "section",
        "locator": "§2.1 · Video data pipeline",
        "page": 5,
        "status": "added",
        "reason": "视频清洗用最差帧而不是平均美学分：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-emu3-min-aesthetic"
        ],
        "priorCoverage": [
          "视觉损失占比",
          "两阶段上下文",
          "打包与并行"
        ],
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 5,
            "locator": "§2.1 · Video data pipeline"
          }
        ]
      },
      {
        "id": "remaining-multimodal-emu3-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 6,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "视觉损失占比",
          "两阶段上下文",
          "打包与并行"
        ],
        "evidence": [
          {
            "sourceId": "emu3",
            "page": 6,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "DPO阶段同时改变分辨率，视频又带后处理，未给去除这些混杂因素的完整组件消融。"
    ],
    "coverageNote": "本轮原文范围：方法p5–7；结果p8–10；数据/评估/后处理附录p20–21。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "janus",
    "chapterIds": [
      "native",
      "bridges",
      "objectives"
    ],
    "details": [
      {
        "id": "remaining-multimodal-janus-unified-tradeoff",
        "topic": "解耦后联合训练仍非各任务都优",
        "content": "表5分离SigLIP+VQ联合训练D与理解单任务E相比，MMBench69.4→70.6、SEED63.7→64.8，但MMMU30.5高于28.8。D的COCO-FID8.53又好于生成单任务F8.92；语义tokenizer联合B的FID7.11更低却理解更弱。",
        "whyItMatters": "补入统一训练的任务取舍与反例，架构解耦不保证每个指标领先。",
        "scope": "表5 · Unified与task-specific消融",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus",
            "page": 10,
            "locator": "表5 · Unified与task-specific消融"
          }
        ],
        "newContribution": "补入统一训练的任务取舍与反例，架构解耦不保证每个指标领先。",
        "priorCoverage": [
          "分离视觉输入",
          "三阶段参数边界",
          "目标位置"
        ]
      },
      {
        "id": "remaining-multimodal-janus-semantic-extra-training",
        "topic": "语义tokenizer强基线含独立训练预算",
        "content": "附录A的语义tokenizer仅用于消融：VQ后额外12层768宽semantic decoder，用SigLIP-L/16-384监督，语义loss权重0.25；先ImageNet40轮，再50M生成图像1轮，batch128、恒LR1e-4。",
        "whyItMatters": "防止把更强基线当成免费接口替换，也防止把附录语义decoder倒填为Janus正式架构。",
        "scope": "附录A.1–A.3；p14 图6 · Semantic tokenizer",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus",
            "page": 15,
            "locator": "附录A.1–A.3；p14 图6 · Semantic tokenizer"
          }
        ],
        "newContribution": "防止把更强基线当成免费接口替换，也防止把附录语义decoder倒填为Janus正式架构。",
        "priorCoverage": [
          "分离视觉输入",
          "三阶段参数边界",
          "目标位置"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "统一模型用每个业务任务的回归门槛验收",
        "whenToUse": "选择单视觉接口或解耦理解/生成接口时",
        "howToApply": "在同一基座上比较理解单任务、生成单任务和联合模型，计入额外tokenizer预训预算。",
        "howToCheck": "理解按MMBench/SEED/MMMU分列，生成同时看FID与prompt遵循。",
        "limit": "表5不是所有设置严格等FLOPs，FID低也不代表语义理解强。",
        "evidence": [
          {
            "sourceId": "janus",
            "page": 10,
            "locator": "表5 · Unified与task-specific消融"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-janus-unified-tradeoff-unit",
        "kind": "table",
        "locator": "表5 · Unified与task-specific消融",
        "page": 10,
        "status": "added",
        "reason": "解耦后联合训练仍非各任务都优：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-janus-unified-tradeoff"
        ],
        "priorCoverage": [
          "分离视觉输入",
          "三阶段参数边界",
          "目标位置"
        ],
        "evidence": [
          {
            "sourceId": "janus",
            "page": 10,
            "locator": "表5 · Unified与task-specific消融"
          }
        ]
      },
      {
        "id": "remaining-multimodal-janus-semantic-extra-training-unit",
        "kind": "figure",
        "locator": "附录A.1–A.3；p14 图6 · Semantic tokenizer",
        "page": 15,
        "status": "added",
        "reason": "语义tokenizer强基线含独立训练预算：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-janus-semantic-extra-training"
        ],
        "priorCoverage": [
          "分离视觉输入",
          "三阶段参数边界",
          "目标位置"
        ],
        "evidence": [
          {
            "sourceId": "janus",
            "page": 15,
            "locator": "附录A.1–A.3；p14 图6 · Semantic tokenizer"
          }
        ]
      },
      {
        "id": "remaining-multimodal-janus-excluded-2",
        "kind": "figure",
        "locator": "附录B 图7–9（p16–17）生成及多语演示",
        "page": 16,
        "status": "excluded",
        "reason": "读过仅英语文生图训练却可用多语提示的观察；这是一组定性展示，未给语言级成功率，不改写成全面多语生成验证。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "janus",
            "page": 16,
            "locator": "附录B 图7–9（p16–17）生成及多语演示"
          }
        ]
      },
      {
        "id": "remaining-multimodal-janus-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 5,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "分离视觉输入",
          "三阶段参数边界",
          "目标位置"
        ],
        "evidence": [
          {
            "sourceId": "janus",
            "page": 5,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "语义tokenizer强基线含额外训练预算，表5不支持严格等FLOPs优劣；多语生成只有定性样例。"
    ],
    "coverageNote": "本轮原文范围：方法p4–7；消融p10–11；语义tokenizer附录p14–15；演示p16–17按组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "janus-pro",
    "chapterIds": [
      "native",
      "data",
      "multimodal-recipes"
    ],
    "details": [
      {
        "id": "remaining-multimodal-janus-pro-actual-stop",
        "topic": "计划360K与实际270K要分开",
        "content": "表2列StageII training steps360K，但§3.1明确采用early stopping停在270K；1B/7B StageIII分别80K/40K。恒学习率各阶段1e-3/1e-4/4e-5，StageII预热5000。",
        "whyItMatters": "补入原表计划与正文实际运行的区别，计算曝光或更新次数要用实际停点。",
        "scope": "§3.1、表2 · Early stopping与阶段步数",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "page": 5,
            "locator": "§3.1、表2 · Early stopping与阶段步数"
          }
        ],
        "newContribution": "补入原表计划与正文实际运行的区别，计算曝光或更新次数要用实际停点。",
        "priorCoverage": [
          "结构沿用",
          "生成数据组成",
          "规模与阶段"
        ]
      },
      {
        "id": "remaining-multimodal-janus-pro-crop-purpose",
        "topic": "理解与生成使用相反的图像裁剪策略",
        "content": "§3.1理解图像把长边缩至384、短边以RGB127填充；生成图像把短边缩至384、长边裁至384。两种接口共用384方形输入但保留内容不同，并在单训练步按配比混合数据、使用sequence packing。",
        "whyItMatters": "补入解码前的数据几何边界，同分辨率并不表示两类任务看到相同像素范围。",
        "scope": "§3.1 · Preprocessing与混合实现",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "page": 5,
            "locator": "§3.1 · Preprocessing与混合实现"
          }
        ],
        "newContribution": "补入解码前的数据几何边界，同分辨率并不表示两类任务看到相同像素范围。",
        "priorCoverage": [
          "结构沿用",
          "生成数据组成",
          "规模与阶段"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "训练复现以实际运行日志核算",
        "whenToUse": "报告同时有超参数表和提前停止说明时",
        "howToApply": "把计划步数、实际步数、warmup与各阶段batch分别记账，用实际日志计算曝光；给理解/生成单独测试预处理。",
        "howToCheck": "验收图片边缘内容是否丢失，以及训练曝光推算是否仍误用360K。",
        "limit": "论文未给完整日志和每模态token总量，不能由条目比例推断FLOPs。",
        "evidence": [
          {
            "sourceId": "janus-pro",
            "page": 5,
            "locator": "§3.1、表2 · Early stopping与阶段步数"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-janus-pro-actual-stop-unit",
        "kind": "table",
        "locator": "§3.1、表2 · Early stopping与阶段步数",
        "page": 5,
        "status": "added",
        "reason": "计划360K与实际270K要分开：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-janus-pro-actual-stop"
        ],
        "priorCoverage": [
          "结构沿用",
          "生成数据组成",
          "规模与阶段"
        ],
        "evidence": [
          {
            "sourceId": "janus-pro",
            "page": 5,
            "locator": "§3.1、表2 · Early stopping与阶段步数"
          }
        ]
      },
      {
        "id": "remaining-multimodal-janus-pro-crop-purpose-unit",
        "kind": "section",
        "locator": "§3.1 · Preprocessing与混合实现",
        "page": 5,
        "status": "added",
        "reason": "理解与生成使用相反的图像裁剪策略：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-janus-pro-crop-purpose"
        ],
        "priorCoverage": [
          "结构沿用",
          "生成数据组成",
          "规模与阶段"
        ],
        "evidence": [
          {
            "sourceId": "janus-pro",
            "page": 5,
            "locator": "§3.1 · Preprocessing与混合实现"
          }
        ]
      },
      {
        "id": "remaining-multimodal-janus-pro-excluded-2",
        "kind": "figure",
        "locator": "表3–5及图4（p6–8）跨模型成绩与样例",
        "page": 6,
        "status": "excluded",
        "reason": "对比包含不同数据量、规模和阶段，缺乏逐项训练策略消融；本轮不把Janus到Pro的总增益归因某一条改动。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "janus-pro",
            "page": 6,
            "locator": "表3–5及图4（p6–8）跨模型成绩与样例"
          }
        ]
      },
      {
        "id": "remaining-multimodal-janus-pro-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "结构沿用",
          "生成数据组成",
          "规模与阶段"
        ],
        "evidence": [
          {
            "sourceId": "janus-pro",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "原文没有提供全部阶段运行日志；表列360K计划与正文270K实际终止已区分，但有效token与每模态FLOPs仍未披露。"
    ],
    "coverageNote": "本轮原文范围：方法p3–5；结果p6–8。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "videopoet",
    "chapterIds": [
      "video",
      "native",
      "speech"
    ],
    "details": [
      {
        "id": "remaining-multimodal-videopoet-mixture-regression",
        "topic": "加入图像任务可能改善CLIP却损害视频距离",
        "content": "表1的300M模型同为300K步、batch1024、LR1e-3：T2V→T2V+I使MSRVTT CLIPSIM0.244→0.247，但UCF101 FVD822→1025；NO T2I→ALL的SSV2 inpainting FVD95→127、outpainting389→636。多任务不是每项占优。",
        "whyItMatters": "补入任务混合的局部反例；同总步数也意味着各子任务可能曝光不足，作者明确提出该限制。",
        "scope": "§5.2 表1 · 300M预训练任务消融",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.2 表1 · 300M预训练任务消融"
          }
        ],
        "newContribution": "补入任务混合的局部反例；同总步数也意味着各子任务可能曝光不足，作者明确提出该限制。",
        "priorCoverage": [
          "模态词表接口",
          "音频编码细节",
          "训练阶段"
        ]
      },
      {
        "id": "remaining-multimodal-videopoet-aglength",
        "topic": "按序列长度分组减少padding",
        "content": "§4.2按任务的固定序列长度分组，每次交替抽一组，AGD达到近0% padding；附录A.5.1图像256视觉token、视频约1280，所以每批可放约5倍图像。输入文本最多64 token。",
        "whyItMatters": "补入训练效率的真实单位，90%图像采样不等于90%视觉token或算力。",
        "scope": "§4.2；p17 附录A.5.1 · AGD与token长度",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 5,
            "locator": "§4.2；p17 附录A.5.1 · AGD与token长度"
          }
        ],
        "newContribution": "补入训练效率的真实单位，90%图像采样不等于90%视觉token或算力。",
        "priorCoverage": [
          "模态词表接口",
          "音频编码细节",
          "训练阶段"
        ]
      },
      {
        "id": "remaining-multimodal-videopoet-runtime-stack",
        "topic": "视频生成时延包含解码与两个超分模型",
        "content": "§5.4在4张TPUv5p、batch4、17帧8fps条件下，基座34秒、detokenizer1.3秒、超分6.8秒；附录A.5.2超分模型分别1B与500M，独立在64M高质量视频上训练。",
        "whyItMatters": "补全端到端链路，不能只把34秒当用户总等待，也不能把额外1.5B超分参数算进基座。",
        "scope": "§5.4；p17 附录A.5.2 · Runtime与超分",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.4；p17 附录A.5.2 · Runtime与超分"
          }
        ],
        "newContribution": "补全端到端链路，不能只把34秒当用户总等待，也不能把额外1.5B超分参数算进基座。",
        "priorCoverage": [
          "模态词表接口",
          "音频编码细节",
          "训练阶段"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "多任务视频配方按任务曝光和指标验收",
        "whenToUse": "把图像、修补和音视频任务混入视频LM时",
        "howToApply": "固定总训练步数后另报每任务token与出现次数，按序列长度分组以控制padding。",
        "howToCheck": "逐任务看CLIPSIM/FVD变化并报告方向，业务看最终含超分的时间。",
        "limit": "300M消融不能与8B全量行当成等预算；不同FVD协议不可混排。",
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.2 表1 · 300M预训练任务消融"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-videopoet-mixture-regression-unit",
        "kind": "table",
        "locator": "§5.2 表1 · 300M预训练任务消融",
        "page": 7,
        "status": "added",
        "reason": "加入图像任务可能改善CLIP却损害视频距离：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-videopoet-mixture-regression"
        ],
        "priorCoverage": [
          "模态词表接口",
          "音频编码细节",
          "训练阶段"
        ],
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.2 表1 · 300M预训练任务消融"
          }
        ]
      },
      {
        "id": "remaining-multimodal-videopoet-aglength-unit",
        "kind": "appendix-section",
        "locator": "§4.2；p17 附录A.5.1 · AGD与token长度",
        "page": 5,
        "status": "added",
        "reason": "按序列长度分组减少padding：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-videopoet-aglength"
        ],
        "priorCoverage": [
          "模态词表接口",
          "音频编码细节",
          "训练阶段"
        ],
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 5,
            "locator": "§4.2；p17 附录A.5.1 · AGD与token长度"
          }
        ]
      },
      {
        "id": "remaining-multimodal-videopoet-runtime-stack-unit",
        "kind": "appendix-section",
        "locator": "§5.4；p17 附录A.5.2 · Runtime与超分",
        "page": 7,
        "status": "added",
        "reason": "视频生成时延包含解码与两个超分模型：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-videopoet-runtime-stack"
        ],
        "priorCoverage": [
          "模态词表接口",
          "音频编码细节",
          "训练阶段"
        ],
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 7,
            "locator": "§5.4；p17 附录A.5.2 · Runtime与超分"
          }
        ]
      },
      {
        "id": "remaining-multimodal-videopoet-excluded-3",
        "kind": "figure",
        "locator": "附录A.2–A.4 图9–12（p14–16）生成/编辑演示",
        "page": 14,
        "status": "excluded",
        "reason": "读过1B/8B同prompt和任务串联说明；定性案例与风格化下游比较不新增预训练因果结论。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 14,
            "locator": "附录A.2–A.4 图9–12（p14–16）生成/编辑演示"
          }
        ]
      },
      {
        "id": "remaining-multimodal-videopoet-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "模态词表接口",
          "音频编码细节",
          "训练阶段"
        ],
        "evidence": [
          {
            "sourceId": "videopoet",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "300M任务组合未匹配各子任务曝光或FLOPs，不能把多任务反降完全归因干扰；端到端时延缺少误差分布。"
    ],
    "coverageNote": "本轮原文范围：方法/实验p3–7；工程和评估附录p17–20；p13–16按规模/编辑组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "gemma3",
    "chapterIds": [
      "architecture",
      "vision",
      "optimization"
    ],
    "details": [
      {
        "id": "remaining-multimodal-gemma3-pan-scan",
        "topic": "Pan&Scan主要改善文档图而非均匀涨分",
        "content": "表8预训练检查点4-shot valid下，4B开P&S使DocVQA72.8→81.0、InfoVQA44.1→57.0、TextVQA58.9→60.8；27B相应85.6→90.4、59.4→76.4、68.6→70.2。正文称27B IT，但表注称PT检查点，保留这处阶段口径不一致。",
        "whyItMatters": "已有额外抽取涵盖视觉分辨率、离线嵌入；新增裁剪策略收益分布与原报告阶段歧义。",
        "scope": "表8、§5.5 · Pan & Scan",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "gemma3",
            "page": 8,
            "locator": "表8、§5.5 · Pan & Scan"
          }
        ],
        "newContribution": "已有额外抽取涵盖视觉分辨率、离线嵌入；新增裁剪策略收益分布与原报告阶段歧义。",
        "priorCoverage": [
          "局部全局比例",
          "视觉冻结与裁剪边界",
          "训练预算与 QAT"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "高宽比裁剪应按任务增益核算",
        "whenToUse": "原图很长且文字密集时",
        "howToApply": "给固定检查点切换P&S，按文档、信息图、自然图文字分别测，记录crop数与视觉位置开销。",
        "howToCheck": "核对收益是否集中于细小文字和长图，并把PT/IT检查点明确标注。",
        "limit": "表8没有成本列且正文表注阶段不一致，不能据此估计每crop效率。",
        "evidence": [
          {
            "sourceId": "gemma3",
            "page": 8,
            "locator": "表8、§5.5 · Pan & Scan"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-gemma3-pan-scan-unit",
        "kind": "table",
        "locator": "表8、§5.5 · Pan & Scan",
        "page": 8,
        "status": "added",
        "reason": "Pan&Scan主要改善文档图而非均匀涨分：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-gemma3-pan-scan"
        ],
        "priorCoverage": [
          "局部全局比例",
          "视觉冻结与裁剪边界",
          "训练预算与 QAT"
        ],
        "evidence": [
          {
            "sourceId": "gemma3",
            "page": 8,
            "locator": "表8、§5.5 · Pan & Scan"
          }
        ]
      },
      {
        "id": "remaining-multimodal-gemma3-excluded-1",
        "kind": "table",
        "locator": "附录表19–21（p24–25）评估协议",
        "page": 24,
        "status": "excluded",
        "reason": "读取Char-Len/No-Norm及视觉无CoT说明；协议用于解释原成绩，已提取的分辨率和QAT/teacher信息不重复新增。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "gemma3",
            "page": 24,
            "locator": "附录表19–21（p24–25）评估协议"
          }
        ]
      },
      {
        "id": "remaining-multimodal-gemma3-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 3,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "局部全局比例",
          "视觉冻结与裁剪边界",
          "训练预算与 QAT",
          "audit-global-gemma3-teacher-renorm",
          "audit-global-gemma3-rope-rescale",
          "audit-global-gemma3-qk-norm",
          "audit-global-gemma3-precompute-vision",
          "audit-global-gemma3-sharded-optimizer",
          "audit-global-gemma3-qat-stage",
          "audit-global-gemma3-teacher-horizon",
          "audit-global-gemma3-encoder-res-ablation"
        ],
        "evidence": [
          {
            "sourceId": "gemma3",
            "page": 3,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "表8称PT检查点，正文称27B IT，阶段口径原文不一致；未给P&S额外crop数与每题耗时。"
    ],
    "coverageNote": "本轮原文范围：训练/结构p2–4；消融p7–9；评估表及协议p20–25。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "mmlu",
    "chapterIds": [
      "evaluation",
      "scaling"
    ],
    "details": [
      {
        "id": "remaining-multimodal-mmlu-format-eos",
        "topic": "一个结束符会影响评测成绩",
        "content": "附录A.3说明UnifiedQA输入需小写和规范化，格式是QUESTION +字面换行标记+选项+ </s>；移除</s>会使准确率下降数个百分点。GPT3对常见格式改变相对不敏感。",
        "whyItMatters": "补入答案token计分之外的输入格式敏感性；不同模型不能只统一可见提示而忽略各自训练格式。",
        "scope": "附录A.3 · Format sensitivity",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 12,
            "locator": "附录A.3 · Format sensitivity"
          }
        ],
        "newContribution": "补入答案token计分之外的输入格式敏感性；不同模型不能只统一可见提示而忽略各自训练格式。",
        "priorCoverage": [
          "数据划分服务不同用途",
          "答案计分明确到token",
          "专家分数是估计",
          "准确率和置信度分开"
        ]
      },
      {
        "id": "remaining-multimodal-mmlu-entropy-not-audit",
        "topic": "题目易压缩并不能证明答案被记住",
        "content": "附录B.2以每任务平均题干logprob与准确率相关性作污染诊断：zero-shot r=-0.43、few-shot r=-0.56；作者据此认为未见明显记忆证据，但这既非逐题原语料搜索，也不排除相关知识或部分重叠。",
        "whyItMatters": "补全原论文污染论证的证据层级与边界，不将缺乏正相关写成“无污染”。",
        "scope": "附录B.2 图13 · Prompt compression与accuracy",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 14,
            "locator": "附录B.2 图13 · Prompt compression与accuracy"
          }
        ],
        "newContribution": "补全原论文污染论证的证据层级与边界，不将缺乏正相关写成“无污染”。",
        "priorCoverage": [
          "数据划分服务不同用途",
          "答案计分明确到token",
          "专家分数是估计",
          "准确率和置信度分开"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "复现知识评测要保存模型专用序列格式",
        "whenToUse": "比较encoder-decoder与decoder-only评测时",
        "howToApply": "记录大小写、特殊符号、eos和答案解析；用固定题组做移除eos等小扰动检查。",
        "howToCheck": "确认评测差异不由输入格式造成；污染另用训练语料匹配与分层复测。",
        "limit": "原文只报告“数个百分点”，不应发明精确降幅。",
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 12,
            "locator": "附录A.3 · Format sensitivity"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-mmlu-format-eos-unit",
        "kind": "appendix-section",
        "locator": "附录A.3 · Format sensitivity",
        "page": 12,
        "status": "added",
        "reason": "一个结束符会影响评测成绩：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mmlu-format-eos"
        ],
        "priorCoverage": [
          "数据划分服务不同用途",
          "答案计分明确到token",
          "专家分数是估计",
          "准确率和置信度分开"
        ],
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 12,
            "locator": "附录A.3 · Format sensitivity"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmlu-entropy-not-audit-unit",
        "kind": "figure",
        "locator": "附录B.2 图13 · Prompt compression与accuracy",
        "page": 14,
        "status": "added",
        "reason": "题目易压缩并不能证明答案被记住：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mmlu-entropy-not-audit"
        ],
        "priorCoverage": [
          "数据划分服务不同用途",
          "答案计分明确到token",
          "专家分数是估计",
          "准确率和置信度分开"
        ],
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 14,
            "locator": "附录B.2 图13 · Prompt compression与accuracy"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmlu-excluded-2",
        "kind": "figure",
        "locator": "附录B.1 图14–70（p16–27）57学科题例",
        "page": 16,
        "status": "excluded",
        "reason": "按学科组登记题型示例；这些不是57个独立训练实验，不逐题保存医学、法律等题干和答案。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 16,
            "locator": "附录B.1 图14–70（p16–27）57学科题例"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmlu-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 6,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "数据划分服务不同用途",
          "答案计分明确到token",
          "专家分数是估计",
          "准确率和置信度分开"
        ],
        "evidence": [
          {
            "sourceId": "mmlu",
            "page": 6,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "压缩率相关性不是逐题去污染证据；缺少可审计原训练集匹配和删重后重测。"
    ],
    "coverageNote": "本轮原文范围：正文评估p5–7；附录分析p11–15；学科例p16–27按题例组排除。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "hellaswag",
    "chapterIds": [
      "evaluation",
      "data"
    ],
    "details": [
      {
        "id": "remaining-multimodal-hellaswag-failed-af",
        "topic": "过滤模型未收敛时跳过候选重分配",
        "content": "附录A–D每轮AF随机80/20划分，ActivityNet候选池k9、WikiHow k5；4-way训练每次抽3负例。若BERT仍约25%随机准确率则不执行reassignment；batch改64、预热20%，LR在1e-5–4e-5 log-uniform抽样，cased/uncased各半。",
        "whyItMatters": "补入对抗过滤失败恢复及优化稳健性，不能把未收敛判别器输出当作“数据已无伪影”。",
        "scope": "附录A、C–D · AF稳定性实现",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 11,
            "locator": "附录A、C–D · AF稳定性实现"
          }
        ],
        "newContribution": "补入对抗过滤失败恢复及优化稳健性，不能把未收敛判别器输出当作“数据已无伪影”。",
        "priorCoverage": [
          "迭代对抗过滤",
          "长度是难度控制变量",
          "人审不能只判断正确答案",
          "人类结果的聚合方式"
        ]
      },
      {
        "id": "remaining-multimodal-hellaswag-domain-transfer",
        "topic": "题目来源的迁移差别不能被总分掩盖",
        "content": "§5.1在排除两边训练集视频重叠后，SWAG训练模型到HellaSwag明显降分，缺失的WikiHow域仅约28%；反向HellaSwag模型到缺失电影域仍约69%。总体按ActivityNet原比例加权，论文提示该设计稍有利于SWAG训练。",
        "whyItMatters": "补入跨域迁移的非对称性与加权偏向，不能把共享ActivityNet题上的迁移当成一般常识推理。",
        "scope": "§5.1 图9 · SWAG↔HellaSwag迁移",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 7,
            "locator": "§5.1 图9 · SWAG↔HellaSwag迁移"
          }
        ],
        "newContribution": "补入跨域迁移的非对称性与加权偏向，不能把共享ActivityNet题上的迁移当成一般常识推理。",
        "priorCoverage": [
          "迭代对抗过滤",
          "长度是难度控制变量",
          "人审不能只判断正确答案",
          "人类结果的聚合方式"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "自动筛选先验证判别器真的学会",
        "whenToUse": "用生成器与判别器反复改造训练或评测数据时",
        "howToApply": "每轮检查holdout收敛、标签分布和跨来源成绩；未收敛就保留候选而不重排。",
        "howToCheck": "分已见与未见类别报告准确率，并保存每轮seed/学习率/候选池。",
        "limit": "AF消除的是当前判别器可识别线索，不能证明不存在其他捷径。",
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 11,
            "locator": "附录A、C–D · AF稳定性实现"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-hellaswag-failed-af-unit",
        "kind": "appendix-section",
        "locator": "附录A、C–D · AF稳定性实现",
        "page": 11,
        "status": "added",
        "reason": "过滤模型未收敛时跳过候选重分配：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-hellaswag-failed-af"
        ],
        "priorCoverage": [
          "迭代对抗过滤",
          "长度是难度控制变量",
          "人审不能只判断正确答案",
          "人类结果的聚合方式"
        ],
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 11,
            "locator": "附录A、C–D · AF稳定性实现"
          }
        ]
      },
      {
        "id": "remaining-multimodal-hellaswag-domain-transfer-unit",
        "kind": "figure",
        "locator": "§5.1 图9 · SWAG↔HellaSwag迁移",
        "page": 7,
        "status": "added",
        "reason": "题目来源的迁移差别不能被总分掩盖：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-hellaswag-domain-transfer"
        ],
        "priorCoverage": [
          "迭代对抗过滤",
          "长度是难度控制变量",
          "人审不能只判断正确答案",
          "人类结果的聚合方式"
        ],
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 7,
            "locator": "§5.1 图9 · SWAG↔HellaSwag迁移"
          }
        ]
      },
      {
        "id": "remaining-multimodal-hellaswag-excluded-2",
        "kind": "figure",
        "locator": "§6.2 图12 · 人类水平计算量外推",
        "page": 8,
        "status": "excluded",
        "reason": "这是以当时数个异构模型、roofline换算及log-linear拟合给出的约10^9 GPU时估计，不是实测训练资源或长期规模定律，避免作为今天的预算建议。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 8,
            "locator": "§6.2 图12 · 人类水平计算量外推"
          }
        ]
      },
      {
        "id": "remaining-multimodal-hellaswag-excluded-3",
        "kind": "figure",
        "locator": "附录G–H 表2/图13（p13–14）题例和类别",
        "page": 13,
        "status": "excluded",
        "reason": "是已见/未见类别与模型错误示例，保留迁移协议而不复制完整题干集合。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 13,
            "locator": "附录G–H 表2/图13（p13–14）题例和类别"
          }
        ]
      },
      {
        "id": "remaining-multimodal-hellaswag-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 12,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "迭代对抗过滤",
          "长度是难度控制变量",
          "人审不能只判断正确答案",
          "人类结果的聚合方式"
        ],
        "evidence": [
          {
            "sourceId": "hellaswag",
            "page": 12,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "10^9 GPU小时为历史异构模型的估算外推，不是可复现预算；未逐题审校附录案例。"
    ],
    "coverageNote": "本轮原文范围：正文构造与消融p3–8；附录实现/人审p11–12；示例p13–14按组排除。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "mmmu",
    "chapterIds": [
      "evaluation",
      "vision"
    ],
    "details": [
      {
        "id": "remaining-multimodal-mmmu-shot-regression",
        "topic": "增加上下文示例未必改善专家图题",
        "content": "附录G表14在dev作为示例时，OpenFlamingo的0/1/3/5-shot为0.263/0.256/0.259/0.264；Otter为0.291/0.276/0.258/0.258。",
        "whyItMatters": "补入原始few-shot反例，不能用更多演示等价于模型已学会领域任务。",
        "scope": "附录G 表14 · Few-shot results",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 115,
            "locator": "附录G 表14 · Few-shot results"
          }
        ],
        "newContribution": "补入原始few-shot反例，不能用更多演示等价于模型已学会领域任务。",
        "priorCoverage": [
          "题型与划分",
          "避免即时答案暴露的采集",
          "验证集选择提示",
          "学科分布不均"
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-parser-random",
        "topic": "无法提取选择答案时会随机补选",
        "content": "§4.1为长回答设计regex提取结论、数字等；若选择题提取不到有效答案就随机选，开放题则记错。随机基线test23.9%而非统一25%，因为选择数和题型不同。",
        "whyItMatters": "补充评测随机性与分母，准确率包含解析/随机回退影响，不能只归因模型知识。",
        "scope": "§4.1 Evaluation；表2 · 答案解析与随机基线",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 6,
            "locator": "§4.1 Evaluation；表2 · 答案解析与随机基线"
          }
        ],
        "newContribution": "补充评测随机性与分母，准确率包含解析/随机回退影响，不能只归因模型知识。",
        "priorCoverage": [
          "题型与划分",
          "避免即时答案暴露的采集",
          "验证集选择提示",
          "学科分布不均"
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-error-denominator",
        "topic": "错误归因统计针对150个错误而非所有题",
        "content": "§5人工分析随机150条GPT4V错误，感知35%、知识29%、推理26%，另有拒答3%、文本理解4%、标注2%、抽取1%。表13图像类型可重叠，不能把30类样本数相加当测试总数。",
        "whyItMatters": "补入错误集条件分母和多标签图像分类，防止把35%写成全体题目感知失败率。",
        "scope": "§5 图5；p114 表13 · 错误与图像类型口径",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 8,
            "locator": "§5 图5；p114 表13 · 错误与图像类型口径"
          }
        ],
        "newContribution": "补入错误集条件分母和多标签图像分类，防止把35%写成全体题目感知失败率。",
        "priorCoverage": [
          "题型与划分",
          "避免即时答案暴露的采集",
          "验证集选择提示",
          "学科分布不均"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "专家多模态评测分开记录能力错误和解析错误",
        "whenToUse": "用开放生成答案评选择题/数值题时",
        "howToApply": "固定解析器版本和随机seed，保存原始回答、提取答案、回退标记；按错误类型抽样人工复核。",
        "howToCheck": "比较不回退的解析成功率与最终准确率，few-shot设置单独报告。",
        "limit": "错误分析只有150个条件样本，图像类型还可交叠，不能推断总体失败概率。",
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 6,
            "locator": "§4.1 Evaluation；表2 · 答案解析与随机基线"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-mmmu-shot-regression-unit",
        "kind": "table",
        "locator": "附录G 表14 · Few-shot results",
        "page": 115,
        "status": "added",
        "reason": "增加上下文示例未必改善专家图题：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mmmu-shot-regression"
        ],
        "priorCoverage": [
          "题型与划分",
          "避免即时答案暴露的采集",
          "验证集选择提示",
          "学科分布不均"
        ],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 115,
            "locator": "附录G 表14 · Few-shot results"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-parser-random-unit",
        "kind": "table",
        "locator": "§4.1 Evaluation；表2 · 答案解析与随机基线",
        "page": 6,
        "status": "added",
        "reason": "无法提取选择答案时会随机补选：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mmmu-parser-random"
        ],
        "priorCoverage": [
          "题型与划分",
          "避免即时答案暴露的采集",
          "验证集选择提示",
          "学科分布不均"
        ],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 6,
            "locator": "§4.1 Evaluation；表2 · 答案解析与随机基线"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-error-denominator-unit",
        "kind": "table",
        "locator": "§5 图5；p114 表13 · 错误与图像类型口径",
        "page": 8,
        "status": "added",
        "reason": "错误归因统计针对150个错误而非所有题：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mmmu-error-denominator"
        ],
        "priorCoverage": [
          "题型与划分",
          "避免即时答案暴露的采集",
          "验证集选择提示",
          "学科分布不均"
        ],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 8,
            "locator": "§5 图5；p114 表13 · 错误与图像类型口径"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-excluded-3",
        "kind": "figure",
        "locator": "附录C 图8–19 · Art/Design/Music案例（p25–36）",
        "page": 25,
        "status": "excluded",
        "reason": "按学科案例组登记：正确、感知和领域知识错误用于展示分型，非随机统计分母，不逐页复述。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 25,
            "locator": "附录C 图8–19 · Art/Design/Music案例（p25–36）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-excluded-4",
        "kind": "figure",
        "locator": "附录C 图20–30 · Business案例（p37–47）",
        "page": 37,
        "status": "excluded",
        "reason": "会计、经济、金融和营销等个例用于解释表11类别，不提供额外训练开关；不重复保存题目与逐步答案。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 37,
            "locator": "附录C 图20–30 · Business案例（p37–47）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-excluded-5",
        "kind": "appendix-section",
        "locator": "附录C Science案例（p48–64）",
        "page": 48,
        "status": "excluded",
        "reason": "化学结构、图形、物理等错误可交叠；不将精选案例频数充当整体错误率。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 48,
            "locator": "附录C Science案例（p48–64）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-excluded-6",
        "kind": "appendix-section",
        "locator": "附录C Health/Medicine案例（p65–81）",
        "page": 65,
        "status": "excluded",
        "reason": "诊断、药学、公卫题为定性解释；本审计只记录评估归因，不将案例答案作为医学教学知识。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 65,
            "locator": "附录C Health/Medicine案例（p65–81）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-excluded-7",
        "kind": "appendix-section",
        "locator": "附录C Humanities案例（p82–91）",
        "page": 82,
        "status": "excluded",
        "reason": "历史、文学、社会学、心理学样例是领域知识与感知混合失败，已由表11索引归组，不逐个增加重复结论。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 82,
            "locator": "附录C Humanities案例（p82–91）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-excluded-8",
        "kind": "appendix-section",
        "locator": "附录C Engineering案例（p92–111）",
        "page": 92,
        "status": "excluded",
        "reason": "农业、建筑、计算机、电子、能源、材料、机械等精选例不含训练干预；保留错误分类且不推算各学科错误概率。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 92,
            "locator": "附录C Engineering案例（p92–111）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-excluded-9",
        "kind": "table",
        "locator": "附录B 表4–10（p15–21）、表12–13（p113–114）",
        "page": 15,
        "status": "excluded",
        "reason": "检查完整模型/学科/图像类型分解，属于异构模型成绩与题目分类，不控制预训练变量，本轮不逐格抄录排行榜。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 15,
            "locator": "附录B 表4–10（p15–21）、表12–13（p113–114）"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmmu-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 4,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "题型与划分",
          "避免即时答案暴露的采集",
          "验证集选择提示",
          "学科分布不均"
        ],
        "evidence": [
          {
            "sourceId": "mmmu",
            "page": 4,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "精选案例p25–111未逐题重新审校；图像类型可交叠、错误集只150条，不足以估计全体题目的因果失败率。"
    ],
    "coverageNote": "本轮原文范围：正文p4–8；学科分解p14–21；案例索引p22–24与案例标题/分型p25–111按学科组排除，未逐题审校；附录数据/协议/日志p112–119。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  },
  {
    "sourceId": "mmbench",
    "chapterIds": [
      "evaluation",
      "vision"
    ],
    "details": [
      {
        "id": "remaining-multimodal-mmbench-abstention-ceiling",
        "topic": "拒答影响得分但不是潜在能力实测",
        "content": "表4的test实际/假设upper-bound：GPT4V74.3/76.2、GeminiProV70.2/72.6、QwenVLMax75.4/75.5。upper-bound按被拒题假设可答计算，不能当重新测试后的模型能力。",
        "whyItMatters": "补入内容拒答对评测分数的分析口径，避免把反事实估计标成实测成绩。",
        "scope": "§5.3 表4 · Content moderation upper bound",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 10,
            "locator": "§5.3 表4 · Content moderation upper bound"
          }
        ],
        "newContribution": "补入内容拒答对评测分数的分析口径，避免把反事实估计标成实测成绩。",
        "priorCoverage": [
          "循环一致才计对",
          "提取器属于评估配置",
          "版本与能力分层",
          "提取器敏感性有实测边界"
        ]
      },
      {
        "id": "remaining-multimodal-mmbench-metric-rank",
        "topic": "精确匹配与语义评分可以改变差距解释",
        "content": "附录表7对各VQA集随机1000题，GQA中Flamingo/MiniGPT4精确匹配33.6%/22.4%，GPT3.5语义平均评分却2.75/2.74（1–5分）。这不是可互换的准确率，也不能把差0.01解释为相等能力。",
        "whyItMatters": "已有卡片含提取器敏感性，本次补入自由答案评分与exact match分歧及不同尺度。",
        "scope": "附录C 表7–8 · LLM matching vs exact matching",
        "kind": "reported",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 21,
            "locator": "附录C 表7–8 · LLM matching vs exact matching"
          }
        ],
        "newContribution": "已有卡片含提取器敏感性，本次补入自由答案评分与exact match分歧及不同尺度。",
        "priorCoverage": [
          "循环一致才计对",
          "提取器属于评估配置",
          "版本与能力分层",
          "提取器敏感性有实测边界"
        ]
      }
    ],
    "takeaways": [
      {
        "idea": "报告拒答率和解析尺度",
        "whenToUse": "评估带内容审核或长回答的视觉模型时",
        "howToApply": "保存拒答/解析失败原因，分别报告实际准确率、拒答率与假设上界；语义评分另列单位。",
        "howToCheck": "人工复核抽样确认语义匹配没有替模型推理或擅自补答案。",
        "limit": "假设上界不代表可部署表现；1–5平均分不能换算成正确率。",
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 10,
            "locator": "§5.3 表4 · Content moderation upper bound"
          }
        ]
      }
    ],
    "units": [
      {
        "id": "remaining-multimodal-mmbench-abstention-ceiling-unit",
        "kind": "table",
        "locator": "§5.3 表4 · Content moderation upper bound",
        "page": 10,
        "status": "added",
        "reason": "拒答影响得分但不是潜在能力实测：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mmbench-abstention-ceiling"
        ],
        "priorCoverage": [
          "循环一致才计对",
          "提取器属于评估配置",
          "版本与能力分层",
          "提取器敏感性有实测边界"
        ],
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 10,
            "locator": "§5.3 表4 · Content moderation upper bound"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmbench-metric-rank-unit",
        "kind": "table",
        "locator": "附录C 表7–8 · LLM matching vs exact matching",
        "page": 21,
        "status": "added",
        "reason": "精确匹配与语义评分可以改变差距解释：补入原文条件、反例或实现边界。",
        "detailIds": [
          "remaining-multimodal-mmbench-metric-rank"
        ],
        "priorCoverage": [
          "循环一致才计对",
          "提取器属于评估配置",
          "版本与能力分层",
          "提取器敏感性有实测边界"
        ],
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 21,
            "locator": "附录C 表7–8 · LLM matching vs exact matching"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmbench-excluded-2",
        "kind": "table",
        "locator": "附录D 表9–13（p22–26）模型配置与EN/CN全量结果",
        "page": 23,
        "status": "excluded",
        "reason": "逐表检查模型骨干、参数与中英文dev/test分离；本轮不把各模型跨来源排名当作LLM规模的独立因果实验。",
        "detailIds": [],
        "priorCoverage": [],
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 23,
            "locator": "附录D 表9–13（p22–26）模型配置与EN/CN全量结果"
          }
        ]
      },
      {
        "id": "remaining-multimodal-mmbench-prior",
        "kind": "section",
        "locator": "既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage）",
        "page": 8,
        "status": "already-covered",
        "reason": "已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。",
        "detailIds": [],
        "priorCoverage": [
          "循环一致才计对",
          "提取器属于评估配置",
          "版本与能力分层",
          "提取器敏感性有实测边界"
        ],
        "evidence": [
          {
            "sourceId": "mmbench",
            "page": 8,
            "locator": "原文机制与既有同源主题核对"
          }
        ]
      }
    ],
    "remainingQuestions": [
      "拒答假设上界未经重新作答实测；原论文附加L3细分类sheet不在本地PDF，不能补出该表的全部单元。"
    ],
    "coverageNote": "本轮原文范围：正文p4–12；定义/来源/提示/提取附录p13–21；完整结果p22–26。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。"
  }
],
  comparisons,
  lessonSections: {
  "data": [
    {
      "title": "库存、曝光和批内重复是三种不同的量",
      "body": "下载到的唯一样本决定能覆盖多少内容，训练实际读取次数决定每项内容被练了多少遍，批内重复又决定对比目标是否自相矛盾。LAION在少量曝光时，大库存并未优于小库存；DataComp把长尾类别强行均衡后，甚至观察到损失发散。数据策略应先登记库存、曝光、重复簇及读取成本，再判断不足来自见得不够、信息不够多，还是负例构造损坏。",
      "example": "教学示例：某子集只占pool的1%，若每轮训练仍扫描整个tar，就为每个有效样本读约100个候选；先重写shard能减少反复扫描。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "laion5b",
          "page": 42,
          "locator": "表6"
        },
        {
          "sourceId": "datacomp",
          "page": 39,
          "locator": "表13；p40"
        },
        {
          "sourceId": "datacomp",
          "page": 35,
          "locator": "附录J"
        }
      ]
    }
  ],
  "vision": [
    {
      "title": "重建清晰度不能替代表示质量",
      "body": "自监督任务有可能越来越容易，却没有迫使编码器学到下游需要的信息。MAE的网格遮挡重建更清楚、loss更低，冻结线性探针却明显不如随机遮挡；wav2vec2用连续目标时对比任务更容易，下游词错率反而上升。这些试验提醒我们，训练loss只检验指定预测任务，选择目标时必须附带一个能推翻捷径解释的小型下游评估。",
      "example": "教学示例：同一encoder分别接冻结线性头和端到端微调；只有微调好时，不能声称原始特征已能被简单读出。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "mae",
          "page": 5,
          "locator": "表1a、1f；p6 图6"
        },
        {
          "sourceId": "wav2vec2",
          "page": 8,
          "locator": "表4"
        }
      ]
    }
  ],
  "bridges": [
    {
      "title": "给桥接器更多信息之前，先确认它能区分来源",
      "body": "增加可访问图像或中间表示并不自动增加有用监督。Flamingo在短训3B消融中让每个文本位置直接跨注意力读全部历史图，效果反而低于只读最近图；最近图方案仍能通过先前文本间接传递旧图信息。BLIP2省掉表示学习阶段后，冻结语言模型的系统也会随生成训练退化。接口需要验收信息来源、身份消歧与训练目标，而不仅统计query数或可训练参数。",
      "example": "教学示例：多图问答中交换两张图片的位置，检查答案中的“第一张”是否随之改变，并测试比训练更多的图片。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "flamingo",
          "page": 35,
          "locator": "表10(ii)；p36"
        },
        {
          "sourceId": "blip2",
          "page": 7,
          "locator": "图5"
        }
      ]
    }
  ],
  "audio": [
    {
      "title": "伪标签质量会改变损失位置的最佳选择",
      "body": "音频输入包含大量邻近帧信息。若伪标签噪声大，可见帧监督容易让模型照着不可靠目标学习，HuBERT的MFCC标签因此更适合只预测遮挡处；换成更强的监督teacher后，混合可见与遮挡损失却能优于只预测遮挡。不能把某一组“mask-only最好”提升成永恒规则。每次换teacher时，应固定微调标注量、解码器和预算，重跑损失位置对照。",
      "example": "教学示例：把伪标签一致性、聚类质量和固定10小时标注集WER并列记录，避免只看聚类类别更多就判断teacher更好。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "hubert",
          "page": 8,
          "locator": "表V"
        },
        {
          "sourceId": "hubert",
          "page": 7,
          "locator": "表IV"
        }
      ]
    }
  ],
  "speech": [
    {
      "title": "压缩、音频建模与波形呈现分开计账",
      "body": "语音系统从理解扩展到输出音频时，新增监督位置会占用模型容量；AudioPaLM加入语音翻译输出后，原有转写和文本翻译都有回归。即使模型产生声码，用户还需等待概率编码、解码及必要的未来数据。EnCodec的熵编码减少码率，却显著降低CPU吞吐，48kHz版本在该测量里还低于实时。验收应分别看理解内容、输出语音质量、首包和持续吞吐。",
      "example": "教学示例：论文RTF=音频时长÷处理时长，0.66意味着处理比播放慢；接入工具前先确认它是否采用相反定义。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "audiopalm",
          "page": 14,
          "locator": "表9"
        },
        {
          "sourceId": "encodec",
          "page": 10,
          "locator": "表5"
        }
      ]
    }
  ],
  "video": [
    {
      "title": "视频任务混合要保留每种时间能力的读数",
      "body": "视频中的对象、动作边界和持续运动需要不同证据。VideoMAE只重建中心帧时，时间敏感的SSV2退步比K400大；VideoPoet加入文生图使CLIP相似度略好，却让UCF视频分布距离变差。同总训练步数并未固定每种任务的练习次数，还需记序列长度、采样率与实际目标token。最终视频若经过稳定化和超分，也要将额外模型与延迟写进验收。",
      "example": "教学示例：给同一组动作制作倒序和正序片段，检查模型是否只是凭出现的对象识别动作；这是一项建议试验，不是原文新增结果。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "videomae",
          "page": 6,
          "locator": "表1c"
        },
        {
          "sourceId": "videopoet",
          "page": 7,
          "locator": "表1"
        },
        {
          "sourceId": "emu3",
          "page": 21,
          "locator": "附录B.2"
        }
      ]
    }
  ],
  "multimodal-recipes": [
    {
      "title": "联合模型的平均进步不能替代旧能力回归",
      "body": "理解、图像生成、语音输出和偏好对齐定义了不同目标。Janus的联合模型在部分理解指标低于单任务版本，却在另一些指标更好；Emu3的DPO版本在密集prompt评测进步，GenEval计数和位置反而下降。每次阶段切换应保留固定旧任务，登记新增目标、分辨率、rewriter和采样变化。先确认业务必需的能力没有越过回归门槛，再决定是否接受整体收益。",
      "example": "教学示例：给计数和文字识别各设独立阈值，审美偏好得分上升不能抵消不被接受的计数下降。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "janus",
          "page": 10,
          "locator": "表5"
        },
        {
          "sourceId": "emu3",
          "page": 21,
          "locator": "表7–8"
        }
      ]
    }
  ],
  "evaluation": [
    {
      "title": "最终分数也测到了解析器与拒答行为",
      "body": "开放生成的回答要变成一个选择标签，过程中会发生提取失败、随机回退和拒答。MMMU在选择题无法抽取答案时会随机补选，开放题则直接记错；MMBench又展示精确匹配与语义评分的差距。报告需要保存原始回答、解析器版本、随机种子、失败类型和评分单位。污染检查也不能只凭题目压缩率与成绩没有正相关，就宣布模型没见过题目。",
      "example": "教学示例：在同一批输出上重跑解析器即可改变最终分数，这属于评测流程变化，应和重新训练模型分开记录。",
      "level": "engineering",
      "evidence": [
        {
          "sourceId": "mmmu",
          "page": 6,
          "locator": "§4.1 Evaluation"
        },
        {
          "sourceId": "mmbench",
          "page": 21,
          "locator": "表7"
        },
        {
          "sourceId": "mmlu",
          "page": 14,
          "locator": "图13"
        }
      ]
    }
  ]
}
}
