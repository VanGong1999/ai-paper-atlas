import type { Lesson } from '../types.ts'

export const kernelsLessons: Lesson[] = [
  {
    "id": "flashattention",
    "index": 16,
    "moduleId": "kernels",
    "title": "让注意力逐块流过片上内存",
    "kicker": "在线 softmax",
    "summary": "把注意力一行拆成几块，保留足够的统计量以得到完整归一化结果。由此理解 FlashAttention 的正确性、IO 优势和适用边界。",
    "question": "没有把所有分数存进显存，怎样仍然得到整行 softmax？",
    "prerequisites": [
      "attention-layout",
      "roofline"
    ],
    "objectives": [
      "推导跨块合并的最大值、分母与分子",
      "区别数学等价与浮点逐位一致",
      "分开分析预填充与单查询解码"
    ],
    "analogy": {
      "text": "边读成绩边维护加权平均，只要带着正确分母，就不必把所有条目一直摊在桌面。",
      "limit": "softmax 的权重还依赖全局最大值，读取更大分数时必须同步换算老分子和分母。"
    },
    "sections": [
      {
        "title": "大矩阵从哪里来",
        "level": "beginner",
        "paragraphs": [
          "稠密注意力先以 Q 与 K 点积得到每个查询对各键的分数，再按行归一化并加权 V。若把每个中间矩阵都写回显存，长提示会产生庞大的分数和概率张量。因果遮罩只排除未来连接，剩余连接仍随长度快速增长。",
          "一个查询行足以说明为何直接“分块后各算概率”会错。若第一块只有一个键，它的块内 softmax 永远是百分之百，不管真实分数多低；第二块也只有一个键，同样是百分之百。将两块输出简单取平均，就无法区分哪个分数大。必须留下可恢复全局相对质量的统计量。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          }
        ]
      },
      {
        "title": "分块保留什么",
        "level": "beginner",
        "paragraphs": [
          "选取一组查询，再逐块读取键和值。每个查询行保存当前最大分数 m、相对 m 的指数和 l，以及同样缩放的值加权和 u。处理完全部可见块后计算 u/l，即得到归一化输出；块数据可在片上用完就替换。"
        ],
        "evidence": [
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          }
        ]
      },
      {
        "title": "先用两个值看懂“换基准”",
        "level": "beginner",
        "paragraphs": [
          "这里 ln 2 约为 0.6931，定义就是 exp(ln 2)＝2。只看两个分数 0、ln 2：指数为 1、2，权重是 1/3、2/3；值为 2、8 时，结果为 2/3＋16/3＝6。这个两项答案就是分块算法必须保留的参照。",
          "为了让指数不要过大，可把全部分数同时减去最大值。两项变成 −ln 2、0，指数变成 1/2、1；它们总和 1.5，归一化仍是 1/3、2/3。所有指数都乘了同一个倍数，分子分母会一起抵消，比例不变。",
          "在线表示的 m 是已见最大分数，l 是相对 m 的指数总和，u 是用同样指数加权的值总和，最后才除 u/l。第一块基准为 0，第二块把基准升到 ln 2，旧指数就必须乘 exp(0−ln 2)＝1/2；l 和 u 都要乘，不能只改分母。下方算例逐项合并这三个数。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          }
        ]
      },
      {
        "title": "最大值改变时换单位",
        "level": "principles",
        "paragraphs": [
          "新分块最大值若超过旧 m，旧指数是以旧基准计量。选择新旧最大值中的较大者作为统一基准，旧分母和分子都乘 exp(旧 m−新 m)，新块也换到同一基准再相加。这保证每项相对权重正确。",
          "将分母看成“这一块按当前基准累积了多少票”，分子看成“这些票投给哪些值”。合并块时先把两边的票换成同一基准，再加票数与票面加权总额，最后才除法。如果只留下归一化后的平均值而丢掉票数，就再也无法判断上一块究竟应占多大权重。"
        ],
        "evidence": [
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ],
        "formula": {
          "tex": "\\ell'=\\ell e^{m-m'}+\\sum_{j\\in C}e^{s_j-m'},\\quad m'=\\max(m,\\max_{j\\in C}s_j)",
          "symbols": [
            "C 为新块",
            "s_j 为分数",
            "m、ℓ 为旧最大值和指数和",
            "撇号为合并后状态"
          ],
          "assumptions": "至少存在一个有效键；分子用同样权重乘 V，初始化和空块需专门处理。"
        }
      },
      {
        "title": "为何 IO 变少",
        "level": "principles",
        "paragraphs": [
          "显存只需保存输入、输出及必要状态，巨大的中间注意力概率无需完整落盘。稠密注意力所需的有效点积仍在，分块还会引入边缘、重读等成本。速度取决于工作形状、片上容量和实际实现，不能由矩阵大小直接推出。",
          "掩码也要在正确的时机应用。未来位置若先参与最大值和分母、最后才把它的值置零，其概率质量已经挤占合法位置，输出会偏小。应让不可见项不贡献有效指数；块全部在因果边界之外时可以跳过。边界块只有部分可见，要用查询与键的真实位置逐项判断。"
        ],
        "evidence": [
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          },
          {
            "sourceId": "flashattention2",
            "locator": "Algorithm · Work Partitioning 与并行度"
          }
        ]
      },
      {
        "title": "两种阶段的形状",
        "level": "engineering",
        "paragraphs": [
          "长提示有许多查询行可分配给不同线程块；单词元解码只有少量查询却需扫描长历史，可能将历史段分给多个块再归并。分页布局还要求通过块表定位历史。选择内核应核对头维、掩码、KV 布局和有效长度。"
        ],
        "evidence": [
          {
            "sourceId": "flashattention2",
            "locator": "Algorithm · Work Partitioning 与并行度"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "验证每行意义",
        "level": "engineering",
        "paragraphs": [
          "用很短的序列手算或用高精度参考比较输出，覆盖单元素、块边界、因果掩码和极端分数。全被掩码行要遵守接口定义，避免无穷减无穷。重排浮点加法可能产生小误差，应按精度设置容差并检查任务输出。",
          "对性能的验证可以固定查询长度，逐步拉长历史，再固定历史比较查询行数。前者主要揭示长历史扫描与分块归并，后者更能反映并行工作块是否足够。报告输入输出类型、掩码、实际后端和运行时临时显存，避免把后端回退的慢路径当作某个注意力算法的普遍表现。"
        ],
        "evidence": [
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "两个块合并",
        "steps": [
          "第一块只有分数 0、值 2。以 m＝0 为基准，exp(0−0)＝1，所以 l＝1、u＝1×2＝2。",
          "读到第二块的分数 ln 2、值 8。新最大值 m＝ln 2；旧基准到新基准的倍率 exp(0−ln 2)＝1/2。",
          "旧分母变成 1×1/2＝0.5，旧分子变成 2×1/2＝1。新块相对新最大值的指数为 exp(ln 2−ln 2)＝1。",
          "合并分母 l＝0.5＋1＝1.5，分子 u＝1＋1×8＝9；输出 9/1.5。独立用原始指数 1、2 求权重可得到同一答案。"
        ],
        "result": "输出 9/1.5＝6，与完整权重 (1/3,2/3) 加权一致。"
      },
      {
        "title": "中间矩阵规模",
        "steps": [
          "教学例中单头有 2048 个查询和键，若完整物化 FP16 分数方阵。",
          "元素数 2048²＝4194304，每元素 2 B；再换算成 MiB。"
        ],
        "result": "仅一个矩阵就需 8 MiB；若另存同形概率则两者合计 16 MiB。"
      }
    ],
    "takeaways": [
      "行归一化能用可合并状态维护",
      "避免中间矩阵落显存改变 IO",
      "核对掩码与数值容差再测性能"
    ],
    "pitfalls": [
      "把分块结果直接取算术平均",
      "只重缩放分母不动分子",
      "宣称精确稠密注意力的点积数量变成线性"
    ],
    "quizzes": [
      {
        "question": "两个块的局部最大值不同，怎样合并它们的归一化状态？",
        "options": [
          "直接相加两个已经归一化的输出",
          "先选共同最大值并重缩放各状态",
          "覆盖旧分母"
        ],
        "correct": 1,
        "explanation": "共同基准使指数具有相同量纲，分子与分母才可分别加和。"
      },
      {
        "question": "FlashAttention 首先消除的是哪种成本？",
        "options": [
          "所有历史点积",
          "所有层的权重读取",
          "完整中间注意力矩阵的显存读写"
        ],
        "correct": 2,
        "explanation": "分块沿片上内存数据路径组织计算，仍计算所需的稠密注意力连接。"
      }
    ],
    "labIds": [
      "attention-tiles"
    ],
    "evidence": [
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "flashattention",
        "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
      },
      {
        "sourceId": "flashinfer",
        "locator": "Design · Attention State、KV Cache Layout 与动态负载"
      },
      {
        "sourceId": "flashattention2",
        "locator": "Algorithm · Work Partitioning 与并行度"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      }
    ]
  },
  {
    "id": "fusion",
    "index": 17,
    "moduleId": "kernels",
    "title": "少写一次中间结果",
    "kicker": "算子融合",
    "summary": "沿一个加偏置和激活的计算图数清读写与启动开销。比较融合前后寄存器、并行度和数值边界，设计公平的实验。",
    "question": "两个算子各自很快，合在同一个内核里为何还可能更快，也可能更慢？",
    "prerequisites": [
      "cuda",
      "roofline",
      "flashattention"
    ],
    "objectives": [
      "计算点式链的理想显存流量",
      "识别可在片上消费的中间值",
      "用占用率和输出误差验证融合"
    ],
    "analogy": {
      "text": "炒菜时在同一口锅里调味可以少倒一次盘，盘子却也可能让不同工位并行工作。",
      "limit": "内核融合受线程协作范围和寄存器预算约束，中间值能否留在片上需看实现。"
    },
    "sections": [
      {
        "title": "沿图追一个元素",
        "level": "beginner",
        "paragraphs": [
          "内核是提交给 GPU 执行的一段计算程序。用两个输入 x=[−2, 3]，先各加常数 1，得到中间结果 y=[−1, 4]。接着应用 ReLU，也就是把负数改成 0、其余数字照抄，于是 z=[0, 4]。如果 y 存成每数 2 B 的格式，两个位置写一趟再读一趟，共传递 2×2×2＝8 B 中间数据。融合这两步时，线程可拿着刚算出的 −1 直接写最终的 0，另一个位置同理。",
          "把 y 的生命周期画在图上。独立执行时，第一核结束后线程寄存器不会以可直接读取的形式传给另一个普通核，y 需要通过全局可见的存储交接。融合使生产与消费留在同一次执行里，若每个线程独立处理自己位置，就可以绕过这次交接。这是流量变化的因果来源。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ],
        "formula": {
          "tex": "D_{\\rm saved}\\simeq 2nb",
          "symbols": [
            "n 是可省物化的中间元素数",
            "b 是每元素字节",
            "D 为理想减少读写量"
          ],
          "assumptions": "一次写出一次读回、其他流量不变，无旁路消费者且忽略缓存命中。"
        }
      },
      {
        "title": "启动间隙也有成本",
        "level": "beginner",
        "paragraphs": [
          "每个内核都需要提交和调度。大量很小的点式操作可能令主机提交占有可见时间。融合减少启动次数，也改变每次启动的工作量。用设备时间线区分减少了空隙还是减少了流量，二者在大形状和小形状下权重不同。",
          "CUDA 图捕获解决另一段等待。把两次内核启动及其依赖记录为一张图，实例化后，CPU 可以用一次图提交重放这组工作。若图里仍然是“先加、再 ReLU”两个独立内核，GPU 仍要执行两步，上一例的 y 仍要交接。想象有 100 轮形状和操作都相同的推理，每轮单独提交两个内核需 200 次主机提交；用一张已准备好的图每轮重放一次需 100 次，图内仍执行 200 次内核。这些次数只说明提交方式，捕获和实例化也要花时间。",
          "如果另一条分支还需要中间结果 y 计算总和，原例应得到 −1＋4＝3。只留下 z 再相加会得到 4，结果已经改变。融合实现仍要给这位消费者提供 y，或在代价允许时重新计算。若重放时实际形状改变，也要确认图能更新或另选对应形状，否则原先的提交次数估计不再适用。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "归约为何更难",
        "level": "principles",
        "paragraphs": [
          "点式操作只依赖同一位置，容易就地串起。若下一步要归约整行或跨块读另一个元素，需要共享、同步或额外阶段。FlashAttention 能融合多步的重要条件是在线状态可分块合并，并非任意两种计算都存在这种重写。",
          "某些归约虽能改写成分块形式，但要额外处理边界和精度。以行均值为例，各块只保存“均值”无法直接相加，除非知道每块元素数；保存和与计数就能精确组合。读融合算法时先列出中间结果对后续的充分信息，再判断片上存储是否足以保留，能避免误删重要状态。"
        ],
        "evidence": [
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "片上资源的代价",
        "level": "principles",
        "paragraphs": [
          "融合后的线程可能同时保留更多寄存器和共享内存，减少可驻留的线程块数，甚至产生寄存器溢出。一次融合还可能让原本独立且优化很好的矩阵核换成效率较低实现。节约逻辑字节只是收益假设。",
          "当融合图中有一段特别重的矩阵乘法时，小算子的贡献应看它在整个关键路径上占多少。假设单独激活占总延迟的十分之一，即便完全消除这段独占时间，其他阶段固定时也只能省原总时间的十分之一。若融合还让矩阵核变慢，则应把这项负收益一起计入。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "flashattention2",
            "locator": "Algorithm · Work Partitioning 与并行度"
          }
        ]
      },
      {
        "title": "保留精度契约",
        "level": "engineering",
        "paragraphs": [
          "原图若在两个算子之间显式转换类型，融合后继续用高精度暂存会改变舍入位置。残差加法和归一化对误差有不同敏感性。写对照用例，检查边界、负值、接近舍入分界的数和极端范围，再测生成质量。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          }
        ]
      },
      {
        "title": "对照实验怎样配",
        "level": "engineering",
        "paragraphs": [
          "保持形状、数据类型、输入、输出布局和同步边界相同，分别运行融合与未融合图；记录启动次数、真实流量、设备耗时与峰值内存。若中间值还有别的消费者，必须计入其物化或重算，才是同等功能的比较。",
          "一次检查可比较大向量和非常小的向量。小向量更容易受提交间隙影响，大向量更容易显出中间流量差异。若只在小向量上变快，应报告它适用的服务形状；若输出误差只在大向量出现，还要考虑归约顺序改变。不要将形状、后端和精度三种变化混在同一组对照中。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "省下多少逻辑流量",
        "steps": [
          "中间张量有 1048576 个 BF16 元素，写 y 一次、读 y 一次。",
          "每次 2 MiB，融合删去两次，共少 4 MiB；输入 x 和最终 z 的读写仍保留。"
        ],
        "result": "此模型少 4 MiB 逻辑流量，真实 HBM 节约需看缓存和计数器。"
      },
      {
        "title": "启动与计算分别核对",
        "steps": [
          "教学时间线中两次提交开销各 3 μs，两个核的设备区间为 6、5 μs，全串行。",
          "原路径 3＋6＋3＋5＝17 μs。若融合核实际用 12 μs，单次提交再加 3 μs。"
        ],
        "result": "融合路径为 15 μs，按这个假设仅省 2 μs，设备部分反而多 1 μs。"
      }
    ],
    "takeaways": [
      "确认中间值是否独占",
      "用计数器核验局部存储压力",
      "保持舍入与布局契约一致"
    ],
    "pitfalls": [
      "默认所有中间结果都可丢弃",
      "把逻辑读写差当成实测流量",
      "只测试最适合融合的单个形状"
    ],
    "quizzes": [
      {
        "question": "中间结果还被另一个分支读取，融合分析需加什么？",
        "options": [
          "只数最后输出",
          "删除整个旁路",
          "旁路所需存储或重算成本"
        ],
        "correct": 2,
        "explanation": "完整图必须向第二个消费者提供相同数据，原先预计节省可能缩小。"
      },
      {
        "question": "减少读写后变慢，一个可验证原因是什么？",
        "options": [
          "寄存器压力导致溢出或并行度下降",
          "所有融合都提高算术强度到无限",
          "内核会自动跳过测试数据"
        ],
        "correct": 0,
        "explanation": "检查寄存器使用、局部访存、驻留块数和时间线可检验这个机制。"
      },
      {
        "question": "把“加一”和 ReLU 两个独立内核捕获成图，随后重放 100 轮。若图内节点没有融合，哪一种计数成立？",
        "options": [
          "100 次图提交，200 次内核执行",
          "100 次图提交，100 次内核执行",
          "200 次图提交，100 次内核执行"
        ],
        "correct": 0,
        "explanation": "CPU 每轮提交整张图一次，GPU 按依赖关系执行图里两个内核，原先的中间结果仍要交接。"
      }
    ],
    "labIds": [
      "roofline",
      "attention-tiles"
    ],
    "evidence": [
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      },
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      },
      {
        "sourceId": "flashattention",
        "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
      },
      {
        "sourceId": "flashattention2",
        "locator": "Algorithm · Work Partitioning 与并行度"
      },
      {
        "sourceId": "trtllm-docs",
        "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
      }
    ]
  },
  {
    "id": "precision",
    "index": 18,
    "moduleId": "kernels",
    "title": "这些数字能表达多大、多细",
    "kicker": "浮点与累加",
    "summary": "把指数范围、有效精度和存储成本分开。沿一次点积追踪输入、乘积、累加和输出分别使用的类型，识别数值问题。",
    "question": "FP16 和 BF16 都占两个字节，为什么同一组数的结果仍会不同？",
    "prerequisites": [
      "tensors",
      "gemm"
    ],
    "objectives": [
      "区别范围、刻度与舍入",
      "标注输入、累加和输出类型",
      "识别下溢上溢与输出抖动"
    ],
    "analogy": {
      "text": "地图既有覆盖范围，也有最小刻度；一张图能画下更大地区，局部街道未必更清晰。",
      "limit": "浮点刻度随着指数区间变化，同一种类型在不同量级的绝对间距并不固定。"
    },
    "sections": [
      {
        "title": "位宽怎样分工",
        "level": "beginner",
        "paragraphs": [
          "一位（bit）只有 0、1 两种取值。浮点数把若干位分给三个任务：表示正负、选择数所在的量级、刻画该量级内的细节。可把它想成用 1.23×10² 写 123，指数负责量级，前面的有效数字负责细节。计算机这里实际采用二进制。FP16 分给符号、指数、小数的位数分别是 1、5、10；BF16 分别是 1、8、7。两者都是 16 位，即 2 B。",
          "浮点表示由符号、指数和有效数字字段共同决定。指数位影响可覆盖的数量级，有效数字位影响同一量级内可区分的相邻值。FP16 与 BF16 都用 16 位，但字段分配不同，要根据激活分布、权重和硬件路径选择。",
          "比较范围时也要问数值来自哪里。权重经过训练后范围可能较稳定，激活则随输入语种、位置和任务变化；归约的中间和可能比任一输入大很多。某种格式能表示所有输入，不保证能表示所有中间结果。标出每个算子真正写回的类型，可以定位溢出是在存储还是在运算阶段。",
          "从 1 开始，把 [1, 2) 分成等宽小格。FP16 有 2¹⁰＝1024 格，下一格是 1＋1/1024；BF16 有 2⁷＝128 格，下一格是 1＋1/128。若输入正好是 1＋3/1024，取最近可表示值时，FP16 写回 1.0029296875。对于 BF16，它离 1 比离下一格近，BF16 写回 1。另看一个较大的值 65536，即 2¹⁶。它能在 BF16 中精确表示，而 FP16 最大有限值是 65504。因而要分开问：范围够不够，范围内的格子是否够细？"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          }
        ]
      },
      {
        "title": "一次计算有多种类型",
        "level": "beginner",
        "paragraphs": [
          "权重和输入可以用低精度存储，乘加路径采用另一种累加格式，输出再转换为指定类型。仅写“全程 16 位”掩盖关键差异。算容量看实际存储类型，判数值误差和算力峰值则要核对每个阶段的运算类型。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          }
        ]
      },
      {
        "title": "量级越大刻度越粗",
        "level": "principles",
        "paragraphs": [
          "在固定指数区间内，相邻可表示数间距由小数位数决定。指数每上升一级，绝对间距通常翻倍。一个很小的增量加到很大的数上，可能舍入回原值；分组归约、使用更宽累加或改变顺序会得到不同的浮点结果。",
          "舍入还会破坏结合律。若一个大值与极小值先相加，小值可能被抹去，再减掉大值只剩零；先把两个大值相消，再加小值则可能保留它。张量并行或分块归约会改变加法树，即使用相同类型也可能出现微小差异。测试应设合理容差而非强行要求所有并行配置逐位相等。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ],
        "formula": {
          "tex": "\\Delta=2^{e-f}",
          "symbols": [
            "e 为正规二进制数量级指数",
            "f 为存储的小数位数",
            "Δ 为区间内相邻数间距"
          ],
          "assumptions": "正规数区间 [2^e,2^(e+1))，忽略次正规数与区间边界另一侧。"
        }
      },
      {
        "title": "归一化的数值稳定",
        "level": "principles",
        "paragraphs": [
          "对 softmax 直接计算大分数的指数，可能在求和前溢出。每行先减去该行最大分数不会改变数学上的归一化比例，却可使最大的指数变为 1。仍应检查全掩码行、非有限输入与分母的有效性。",
          "值域检查可以从参考层输出抽取最大绝对值、接近零的比例和非有限数。若只有少数通道异常，大多数值的平均误差可能仍很小，但敏感通道足以影响下一层。分别按通道和位置汇总，有助于决定是局部保持较宽精度、改归约方式，还是修正错误的尺度或掩码。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          }
        ]
      },
      {
        "title": "误差如何影响生成",
        "level": "engineering",
        "paragraphs": [
          "两种实现的分数差异很小，但若最优和次优候选本来很接近，贪心选择仍可能翻转。随机采样还受种子和具体实现影响。评估时先比较单步分数和误差分布，再看多步生成及任务指标以识别误差积累。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          }
        ]
      },
      {
        "title": "定位首个错误位置",
        "level": "engineering",
        "paragraphs": [
          "固定模型修订和输入，记录参考与候选在若干层的最大绝对差、相对差和非有限值比例。相对误差在接近零时不稳定，应结合绝对阈值。若降低精度后出现首次无穷值，从该层的输入范围、归约和类型转换开始查。",
          "读误差报告时给一个绝对误差和相对误差矛盾的例子。参考值接近零，候选只偏离一个很小的绝对量，相对比值也可能极大；参考值很大时相反。实际判断可用绝对容差加相对容差乘参考幅度，并同时记录最终任务指标。这些阈值应由目标精度和业务允许偏差决定。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "smoothquant",
            "locator": "Method · Smoothing the Activation Outliers"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "比较 1 附近的刻度",
        "steps": [
          "在 [1,2) 中 e＝0。FP16 有 10 个显式小数位，BF16 有 7 个。",
          "FP16 间距 2^−10＝1/1024；BF16 间距 2^−7＝1/128。"
        ],
        "result": "这一区间 BF16 刻度是 FP16 的 8 倍，两者存储同为 2 B。"
      },
      {
        "title": "稳定计算两项概率",
        "steps": [
          "分数为 1000 和 1000＋ln 3，直接取指数可能超过有限表示范围。",
          "减去最大值后为 −ln 3 和 0，指数为 1/3 和 1，和为 4/3。"
        ],
        "result": "归一化结果为 1/4 与 3/4，最大中间指数只有 1。"
      }
    ],
    "takeaways": [
      "位数相同也可有不同范围和精度",
      "累加类型应单列",
      "近零误差同时看绝对量"
    ],
    "pitfalls": [
      "把 BF16 当作处处比 FP16 更精确",
      "把数值近似等价当作逐位相同",
      "只对最终文本做一次比对"
    ],
    "quizzes": [
      {
        "question": "在 [2,4) 内相比 [1,2)，同格式正规数绝对间距怎样变化？",
        "options": [
          "增大两倍",
          "缩小两倍",
          "恒为一个字节"
        ],
        "correct": 0,
        "explanation": "指数上升一级使每个小数位代表的绝对量翻倍。"
      },
      {
        "question": "浮点优化后贪心输出翻转，先查看什么？",
        "options": [
          "JSON 文件大小",
          "翻转位置前两名分数之差",
          "系统字体"
        ],
        "correct": 1,
        "explanation": "很小的舍入误差即可交换接近候选的次序，应先比较该位置的分数。"
      }
    ],
    "labIds": [
      "quantization",
      "roofline"
    ],
    "evidence": [
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      },
      {
        "sourceId": "trtllm-docs",
        "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
      },
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "flashattention",
        "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
      },
      {
        "sourceId": "smoothquant",
        "locator": "Method · Smoothing the Activation Outliers"
      }
    ]
  },
  {
    "id": "quantization",
    "index": 19,
    "moduleId": "kernels",
    "title": "把连续权重装进离散刻度",
    "kicker": "权重量化",
    "summary": "从舍入、裁剪、尺度和零点出发，比较权重量化和权重激活联合量化。用组大小、元数据、校准和内核路径解释真实代价。",
    "question": "把权重从 16 位压到 4 位，为什么文件、速度和答案质量不会一起按同一比例变化？",
    "prerequisites": [
      "precision",
      "roofline"
    ],
    "objectives": [
      "手算仿射量化与重建",
      "计算码值加尺度的有效位宽",
      "比较校准、质量和速度三种证据"
    ],
    "analogy": {
      "text": "像把连续长度写到有限格尺上，尺度决定每格多长，超出尺面的数只能落在端点。",
      "limit": "模型不同通道的重要性有别，不能用单把尺子的平均误差预测下游任务质量。"
    },
    "sections": [
      {
        "title": "用整数表示实数",
        "level": "beginner",
        "paragraphs": [
          "选择尺度 s 和整数零点 z，把实数除以 s、舍入、加 z，再裁剪到允许的整数范围。使用时从整数减 z 再乘 s 得到近似值。尺度小会提高中间区分能力，但若范围不够会造成较多端点饱和。",
          "手画一条刻度线更直观。实值零应映射到零点 z，码值 z＋1 映射到 s，码值 z−1 映射到负 s；于是尺度控制每一步，零点控制整把尺子的偏移。对称量化常选以零为中心的范围，仿射量化可覆盖偏向一侧的分布。使用制品前要匹配其零点约定和码值范围。"
        ],
        "evidence": [
          {
            "sourceId": "smoothquant",
            "locator": "Method · Smoothing the Activation Outliers"
          },
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          }
        ],
        "formula": {
          "tex": "q=\\operatorname{clip}(\\operatorname{round}(x/s)+z,q_{\\min},q_{\\max}),\\quad \\hat{x}=s(q-z)",
          "symbols": [
            "x 为实值",
            "s>0 为尺度",
            "z 为整数零点",
            "q 为量化码",
            "x̂ 为重建值"
          ],
          "assumptions": "仿射均匀量化，舍入与裁剪规则固定；分组时按组选择尺度。"
        }
      },
      {
        "title": "每组选一把尺",
        "level": "beginner",
        "paragraphs": [
          "全张量共用一个尺度实现简单，少数极值却可能拉大所有元素的刻度。按通道或按一组权重分别量化可减轻影响，同时增加尺度、零点和索引存储。组的方向还要与矩阵内核的打包布局相容。",
          "尺度可以怎样选？做一个教学实验：可用整数码从 −7 到 7，零点取 0，各组都选 s＝最大绝对值/7，舍入到最近整数。四个权重依次是 [0.31, 0.7, 8, 14]，合在一组时 s＝14/7＝2，除以 2 再舍入得到 [0, 0, 4, 7]。乘回 2，一组重建为 [0, 0, 8, 14]。前两个数差异消失了。",
          "改按相邻两个权重分组。第一组 s＝0.7/7＝0.1，0.31/0.1＝3.1 舍入成码 3，0.7 得码 7；第二组 s＝2，仍取码 4、7。两组重建为 [0.3, 0.7, 8, 14]。若每码按 4 位紧密打包，两种方案的码值都占 2 B，每个尺度另用 2 B，一组总共 4 B，两组总共 6 B。算重建值时把尺度视为准确实数，实际存成低精度还会引入尺度自身的舍入误差。"
        ],
        "evidence": [
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          },
          {
            "sourceId": "smoothquant",
            "locator": "Method · Smoothing the Activation Outliers"
          }
        ]
      },
      {
        "title": "看任务敏感性",
        "level": "principles",
        "paragraphs": [
          "同样大小的权重误差乘上不同幅度的输入，会产生不同输出误差。AWQ 利用激活信息寻找有影响的权重通道并缩放；SmoothQuant 通过等价通道缩放在激活和权重间重新分配量化难度。两者的对象与执行格式需区分。",
          "用一个输入向量解释为什么校准重要。某通道的权重误差为 ε，该通道输入幅度为 a，则仅这一项就产生近似 aε 的线性层输出扰动。两个通道的 ε 相同，若输入幅度相差很大，它们对结果的影响就不同。按权重本身最大值挑保护对象未必能保护最敏感的激活路径。"
        ],
        "evidence": [
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          },
          {
            "sourceId": "smoothquant",
            "locator": "Method · Smoothing the Activation Outliers"
          }
        ]
      },
      {
        "title": "从位宽到流量",
        "level": "principles",
        "paragraphs": [
          "权重专用量化能减少权重载荷，但运行时可能先解包或反量化，再用较宽激活做矩阵运算。联合量化还需量化激活和合适的低位计算路径。若瓶颈在注意力读 KV 或排队，权重文件更小未必使全请求明显变快。",
          "分组过细也可能降低运行效率。每处理一小组要读取尺度，展开码值并按正确顺序恢复通道；若这些步骤不能融入矩阵核，可能生成一个临时宽格式矩阵，使峰值内存回升。性能对照应检查芯片真正执行的是低位矩阵运算，还是低位存储配较宽运算这两条不同路线。"
        ],
        "evidence": [
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "校准样本应像流量",
        "level": "engineering",
        "paragraphs": [
          "收集代表语种、上下文长度、代码符号和关键任务形式的样本，使用相同模板。校准用于选择尺度或变换，评估应留出独立数据。平均损失之外，检查罕见格式、长输出、工具参数及任务成功率是否退化。"
        ],
        "evidence": [
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          },
          {
            "sourceId": "smoothquant",
            "locator": "Method · Smoothing the Activation Outliers"
          }
        ]
      },
      {
        "title": "比较部署成品",
        "level": "engineering",
        "paragraphs": [
          "记录原模型、量化算法、位宽、组大小、尺度类型、内核与设备。先重新加载量化制品验证一致性，再分别测试小批解码、长提示和并发流量。只报压缩比例会漏掉工作区、反量化时间和质量变化。",
          "一份合格的质量表可同时记录困惑度或参考损失、目标任务正确率，以及格式是否能被业务解析。若只报告平均分，少数关键字段的解析失败可能被大量容易样本淹没。再用相同输入测试不同批量，排除批布局或后端回退导致的错误后，才把质量变化归因给量化近似。"
        ],
        "evidence": [
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "区分舍入与裁剪",
        "steps": [
          "教学有符号范围 [−7,7]，s＝0.5，z＝0。x＝1.2 得 round(2.4)＝2。",
          "重建为 1.0，绝对误差 0.2。x＝5 的原码 10 超界，裁剪至 7。"
        ],
        "result": "第二个重建值为 3.5，误差 1.5；缩小尺度还会降低可覆盖的最大实值。"
      },
      {
        "title": "有效位宽",
        "steps": [
          "1024 个权重按 4 bit 紧密打包，分为每组 64 个；每组另存一个 FP16 尺度。",
          "码值共 512 B，组数 16，尺度 32 B。忽略零点及对齐时共 544 B。"
        ],
        "result": "有效位宽为 544×8/1024＝4.25 bit/权重，原 BF16 载荷为 2048 B。"
      }
    ],
    "takeaways": [
      "码值、尺度和零点共同定义格式",
      "权重误差的影响取决于输入",
      "按实际内核和目标流量评估"
    ],
    "pitfalls": [
      "把 4 bit 当作每参数实际总成本",
      "在校准样本上代替独立质量评估",
      "只比权重文件大小就承诺延迟"
    ],
    "quizzes": [
      {
        "question": "减小量化尺度而整数范围固定，会带来什么权衡？",
        "options": [
          "所有值都更准确",
          "中间刻度更细但更易饱和",
          "零点必然消失"
        ],
        "correct": 1,
        "explanation": "尺度决定相邻实值差和总覆盖范围，二者随其同时变化。"
      },
      {
        "question": "同样 4 bit，两份制品大小不同，合理原因是什么？",
        "options": [
          "文件大小与参数无关",
          "权重一定训练错了",
          "组大小、尺度和打包元数据不同"
        ],
        "correct": 2,
        "explanation": "码值只是存储的一部分，不同分组和对齐可以产生不同总字节数。"
      }
    ],
    "labIds": [
      "quantization"
    ],
    "evidence": [
      {
        "sourceId": "smoothquant",
        "locator": "Method · Smoothing the Activation Outliers"
      },
      {
        "sourceId": "awq",
        "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
      },
      {
        "sourceId": "trtllm-docs",
        "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
      },
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      }
    ]
  },
  {
    "id": "kv-quantization",
    "index": 20,
    "moduleId": "kernels",
    "title": "压缩会持续增长的历史",
    "kicker": "缓存量化",
    "summary": "键值缓存随上下文增长，具有不同于静态权重的统计和生命周期。逐层算出压缩区、高精度近期窗口和尺度开销。",
    "question": "为什么同一个低位策略不一定同时适合键和值？",
    "prerequisites": [
      "kv-cache",
      "quantization"
    ],
    "objectives": [
      "解释键误差与值误差的不同路径",
      "计算近期窗口与压缩区预算",
      "设计覆盖长历史检索的质量对照"
    ],
    "analogy": {
      "text": "旧笔记缩印、最近几页保留原尺寸可以省空间，翻阅时需要解读缩印字。",
      "limit": "数值误差可能改变注意力权重与后续生成，不只是阅读速度变慢。"
    },
    "sections": [
      {
        "title": "键和值影响不同",
        "level": "beginner",
        "paragraphs": [
          "查询与键点积得到分数，键的误差会改变位置之间的相对权重。值在权重确定后被加权求和，误差直接进入输出向量。评估时可先固定一项只量化另一项，寻找误差从分数还是值加权开始放大。",
          "先观察两位置的极端情况。若两个历史键分数非常接近，略微改变键就可能让较重要的位置交换次序；值向量若相差很大，权重的小变化也能产生明显输出偏差。反过来，当注意力集中在一个位置，那个位置的值误差会直接传到输出。这解释了为什么两类缓存要分别检查。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "kivi",
            "locator": "Method · Per-channel Key、Per-token Value 与 Residual Cache"
          }
        ]
      },
      {
        "title": "量化轴为何讲究",
        "level": "beginner",
        "paragraphs": [
          "KIVI 根据所研究模型的分布为键采用按通道策略，为值采用按词元策略。按历史方向分组的键需要积攒若干位置才能形成组，而新位置在解码中逐个到来；近期残留区可暂存尚未打包或希望保真度更高的状态。",
          "把“轴”画出来。设历史只有三个词元，每个键有两个通道（向量的两个分量），三行分别是 [1, 40]、[2, 50]、[3, 60]。按通道取一组是沿时间竖着读，如第一列 [1, 2, 3] 可以用自己的尺度，第二列 [40, 50, 60] 用另一把尺。换成按词元分组，就在每行内横着读，如第一行 [1, 40]。真实实现可能把一列或一行再切成若干组。这个例子用于认清取数方向，键和值各用哪种方式还取决于模型与实现。"
        ],
        "evidence": [
          {
            "sourceId": "kivi",
            "locator": "Method · Per-channel Key、Per-token Value 与 Residual Cache"
          }
        ]
      },
      {
        "title": "分开算两块区域",
        "level": "principles",
        "paragraphs": [
          "总历史长度 T，最近 R 个用较宽格式，较旧位置用低位码，若 T 小于 R 则全在近期区。随后加每组尺度、零点、尾组填充及分页元数据。这里压缩的是逐请求状态，权重、激活和工作区需要另做账本。",
          "如何选择分组边界也影响实时追加。沿时间聚合多个键的位置时，只有等这组位置都到齐，才能按完整组的范围与尺度编码。若每来一个词元就重新量化整个未满组，会反复搬运近期历史。暂存近期高精度区域，并在满足组条件后一次转换，是把流式输入和分组要求连接起来的方法。"
        ],
        "evidence": [
          {
            "sourceId": "kivi",
            "locator": "Method · Per-channel Key、Per-token Value 与 Residual Cache"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ],
        "formula": {
          "tex": "M=(T-r)D b_q+rD b_h+M_{\\rm meta},\\quad r=\\min(T,R)",
          "symbols": [
            "D 为每位置所存全部标量数",
            "b_q、b_h 为低位及高位每元素字节",
            "R 为保留窗口",
            "M_meta 为元数据"
          ],
          "assumptions": "单请求教学布局，紧密打包，若 K、V 位宽不同需分两项相加。"
        }
      },
      {
        "title": "读的时候要解码",
        "level": "principles",
        "paragraphs": [
          "注意力消费历史时必须将整数码和尺度转成能参与点积或加权的数。将解包合入内核可避免展开整个历史的临时数组。可否获得时间改善取决于节约的显存读取是否覆盖解包计算，以及内核支持的布局和头维。",
          "对短序列和长序列应该分别报告有效位宽。若近期区域固定保留若干位置，短请求几乎全为高精度，平均位宽接近原值；随着旧位置占比变大，平均位宽才逐渐靠近低位加元数据的成本。因此同一量化格式在两种流量组合下可接纳的额外并发并不相同。"
        ],
        "evidence": [
          {
            "sourceId": "kivi",
            "locator": "Method · Per-channel Key、Per-token Value 与 Residual Cache"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "设计长程质量题",
        "level": "engineering",
        "paragraphs": [
          "短输入在近期高精度区内可能根本没有触发压缩。将关键信息放在很早、很晚和分组边界位置，要求模型从干扰项中检索，并控制提示和生成策略相同。比较任务正确率以及首个发生偏差的层和位置。"
        ],
        "evidence": [
          {
            "sourceId": "kivi",
            "locator": "Method · Per-channel Key、Per-token Value 与 Residual Cache"
          }
        ]
      },
      {
        "title": "动态内存有峰值",
        "level": "engineering",
        "paragraphs": [
          "把残留区批量转换为压缩组时，旧表示和新表示可能短暂共存；序列取消、共享块及并行分片也会影响回收。检查实际峰值、池占用和吞吐，再决定能多接纳多少长请求，不能直接按载荷压缩比扩大并发。",
          "验证推导时把一个请求逐词元增长，从完全在近期区开始，经过第一个低位组被写出，再走到多组压缩历史。每个边界记录逻辑码字节、尺度大小、临时高精度副本及输出差异。若只有分组切换瞬间出现尖峰，优先检查转换与同步，避免误判为所有解码步都需同样开销。"
        ],
        "evidence": [
          {
            "sourceId": "kivi",
            "locator": "Method · Per-channel Key、Per-token Value 与 Residual Cache"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "近期窗口的成本",
        "steps": [
          "T＝100，R＝20，每位置合计 64 个标量，高精度 2 B，低位 0.5 B。",
          "近期 20×64×2＝2560 B；旧区 80×64×0.5＝2560 B。"
        ],
        "result": "不含元数据共 5120 B，全高精度 12800 B，载荷缩至 40%。"
      },
      {
        "title": "元数据不能漏",
        "steps": [
          "某压缩区有 1024 个标量，每个 2 bit，按 32 个一组，每组存 2 B 尺度和 2 B 偏移。",
          "码值 256 B，32 组元数据 128 B，合计 384 B。"
        ],
        "result": "有效成本 3 bit/标量；与 2 bit 码本身相比多出 50%。"
      }
    ],
    "takeaways": [
      "键误差先影响分数分布",
      "短上下文可能没有触发量化区",
      "将转换瞬时峰值计入容量"
    ],
    "pitfalls": [
      "以权重量化结果代替 KV 质量评估",
      "把整段上下文都按最低位计",
      "只测落在近期窗口内的短例"
    ],
    "quizzes": [
      {
        "question": "长度 12，近期窗口 16，此教学布局有多少旧位置？",
        "options": [
          "4",
          "12",
          "0"
        ],
        "correct": 2,
        "explanation": "实际保留 min(12,16)＝12，尚未积累任何需要进入旧区的位置。"
      },
      {
        "question": "检验缓存量化对检索的影响，最关键的样本条件是什么？",
        "options": [
          "关键信息确实落入已量化历史",
          "所有提示都短于近期窗口",
          "只换输出字体"
        ],
        "correct": 0,
        "explanation": "只有旧区被使用，试验才会触发所要检查的历史状态误差。"
      }
    ],
    "labIds": [
      "kv-budget",
      "quantization"
    ],
    "evidence": [
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "kivi",
        "locator": "Method · Per-channel Key、Per-token Value 与 Residual Cache"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "flashinfer",
        "locator": "Design · Attention State、KV Cache Layout 与动态负载"
      }
    ]
  }
]
