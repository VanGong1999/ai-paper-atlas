import type { Lesson } from '../types.ts'

export const hardwareLessons: Lesson[] = [
  {
    "id": "hardware",
    "index": 6,
    "moduleId": "hardware",
    "title": "数据从哪里搬到哪里",
    "kicker": "硬件账本",
    "summary": "顺着一次乘法寻找它需要的数字。把容量、带宽、计算峰值和访问延迟分别放进账本，辨认一次设备扩容实际改变了什么。",
    "question": "一张算力更高的卡，为什么仍可能被同一批权重拖住？",
    "prerequisites": [
      "tensors"
    ],
    "objectives": [
      "辨认 CPU、GPU、HBM 与片上存储",
      "从传输字节和带宽估计时间下界",
      "区分容量不足与带宽不足"
    ],
    "analogy": {
      "text": "仓库面积决定能存多少，门的宽度决定一秒能运多少，操作台决定同时能加工多少。",
      "limit": "片上缓存由硬件与内核协同使用，货物会在不同层重复出现，不能假定每个操作都从仓库取货。"
    },
    "sections": [
      {
        "title": "沿操作数追踪",
        "level": "beginner",
        "paragraphs": [
          "CPU 所在的计算机一侧常叫主机，主机内存通常是 RAM，保存 CPU 正在访问的数据。GPU 一侧叫设备。地址是程序用来找到数据的位置编号；主机和设备上的地址要按各自的访问规则解释。权重原先是磁盘文件，部署时读入内存，再按策略放入设备显存或保留在主机侧。GPU 中的执行单元必须拿到操作数才能完成乘加。批中多个位置使用同一份权重时，有机会让一次搬入的数参与多次计算。",
          "把显卡看作一台有独立地址空间的设备。CPU 处理请求元数据通常很方便，而把每个隐藏向量都送回 CPU 再送去下一层，会在层与层之间重复支付链路费用。若模型全程在同一设备执行，主机仍可参与调度，但传输的对象可能只是一小组编号或描述符。读时间线先辨认移动的是谁。"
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
      },
      {
        "title": "显存里能同时放下多少东西",
        "level": "beginner",
        "paragraphs": [
          "容量记录同一时刻要保存的字节。1 B 是 1 字节，1 GiB 是 2 的 30 次方字节。一张卡若能给程序用 12 GiB，模型权重占 8 GiB，临时工作区峰值占 1 GiB，就只剩 3 GiB 给请求的历史缓存。每条请求正好占 1 GiB 时，理想上限是同时 3 条。",
          "再来一条需要 1 GiB 的请求，若已有三条都在用自己的缓存，最先出现的是没有空位。把卡间链路换快不会让这张卡多出一个空位。两张卡的显存各有自己的存放位置；想把模型放到两卡，需要说明哪些数据放哪张、谁来访问。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "算过几个数，跨过哪条线",
        "level": "beginner",
        "paragraphs": [
          "玩具线性层有两个输入数和四个权重数，得到两个输出数。规定每个数 2 B，输入和权重都已放在卡上。若显存向计算单元供给每个输入与权重恰好一次，读入是 (2＋4)×2＝12 B；结果写回显存是 2×2＝4 B。合计经过该显存接口 16 B。该层完全在一卡运行，跨卡传输为 0 B。",
          "若下一层放在另一张 GPU，必须让那张卡拿到两个输出。一个直接复制的方案另有 4 B 有效载荷从第一张卡发向第二张。显存读写和卡间通信走的是不同路径，各自有各自的时间及带宽。读一百页已经买下的书也要花时间，常驻显存的权重同样可能反复产生访问流量。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "用两个大小拆出启动和带宽",
        "level": "beginner",
        "paragraphs": [
          "带宽的单位是 B/s，也就是每秒通过多少字节。十进制容量中 1 kB＝1000 B，1 MB＝1000000 B，1 GB＝1000000000 B；前面按 1024 进位的 KiB/MiB/GiB 是另一组单位。假设某条链路用同一种方法单向发送，给出两个人造时间：发 1 MB 用 30 μs，发 3 MB 用 70 μs，MB 按十进制。若每次都有固定启动，按时间差 40 μs 搬多出的 2 MB，可算持续速率是 2×10⁶ B ÷ (40×10⁻⁶ s)＝50 GB/s。",
          "用 1 MB 回代，传数据要 20 μs，还差的 10 μs 就是模型中的启动项。这个算例说明为什么不能只看规格峰值，也不能拿一次短消息的总时间当纯搬运速度。真实部署可在同一对设备、同一方向扫多种大小，再检查这一条直线在哪段成立。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "大仓库和小工作台：HBM 与片上存储",
        "level": "beginner",
        "paragraphs": [
          "许多数据中心 GPU 使用高带宽内存 HBM 作为较大的显存仓库。片上表示在 GPU 计算芯片内部：寄存器通常存线程手头的数，共享内存给一组线程协作，缓存可保留近期访问的数据。先知道它们比整个显存池小，各有使用范围即可。",
          "同一个权重从 HBM 搬到片上后，可以被多次乘法复用。因此“模型已经装在显存”只表示不用每次从磁盘加载，不表示计算时不用读权重。后面的带宽公式必须注明所数的是磁盘到主机、主机到设备，还是 HBM 到片上的流量。"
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
      },
      {
        "title": "存储层次",
        "level": "principles",
        "paragraphs": [
          "寄存器供线程保存局部值，共享内存供一组协作线程复用，缓存和显存有不同容量及访问代价。分块算法让一小片数据在较近的层重复使用。衡量算术强度要指明哪一层的流量，否则相同内核会有不同答案。",
          "同一份权重从显存读入片上后，如果两个位置能及时使用它，就可以在显存账本中记一次，在片上计算账本里记两次使用。如果下一次使用间隔很久，权重已被其他数据替换，就会再次访问显存。这种可重用距离说明，模型参数总数相同的两个执行计划为何可能产生不同流量。"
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
      },
      {
        "title": "链路逐段估算",
        "level": "principles",
        "paragraphs": [
          "主机到设备、设备显存到片上、卡间传输各有带宽。连续大块的有效带宽也受协议和方向影响。把十进制 GB 与 GiB 区分后，逐段除以各自带宽；只有确实串行的段才相加，可重叠的段要画依赖。",
          "带宽模型还须说清发送与接收。若应用一秒送出 4 GB 并接收 4 GB，可报告双向合计 8 GB/s，也可分别报告各方向 4 GB/s；不能拿双向数字比较单向硬件上界。一次往返协议若必须等对方答复再发下一条，小包吞吐还容易受到往返延迟限制，而非数据口宽度。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ],
        "formula": {
          "tex": "t_{\\rm move}\\ge D/B",
          "symbols": [
            "D 为实际经过指定链路的字节",
            "B 为该链路带宽上界",
            "t 为时间"
          ],
          "assumptions": "同方向传输，单位统一，忽略固定延迟和争用得到乐观下界。"
        }
      },
      {
        "title": "建立显存账本",
        "level": "engineering",
        "paragraphs": [
          "初始化后记录权重基线，再观察增加上下文长度时 KV 区的增长与临时工作区峰值。预留池可能开机时就占满显存，系统工具看到的显存占用不随有效请求数变化。还应查看池内空闲块和逻辑使用率。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "判断是延迟还是吞吐",
        "level": "engineering",
        "paragraphs": [
          "小拷贝往往先付提交和等待的固定开销，大拷贝才接近链路持续速率。扫描多个数据大小，用时间随字节的斜率估计有效带宽，并让传输方向、内存类型和同步相同。单个小张量的耗时不能外推大规模吞吐。",
          "把一条瓶颈猜想变成两次改变：保持计算量不变减少一次中间写回，再保持流量近似不变增加一点可并行算术。前者改善而后者变化小，支持当前形状更受搬运限制；若两者都没变化，检查时间线是否在等主机发任务。这比盯单个“利用率”数字更能区分可行改进方向。"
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
        "title": "权重搬运下界",
        "steps": [
          "设某次计算确实从显存读 12 GB，持续带宽上界 600 GB/s，使用十进制单位。",
          "消去 GB，12/600＝0.02 s，再乘 1000 换成 ms。"
        ],
        "result": "至少 20 ms；若部分数据留在片上，需重新测量此链路的 D。"
      },
      {
        "title": "容量允许多少缓存",
        "steps": [
          "教学设备可用 24 GiB，常驻权重 14 GiB，运行时及工作区峰值 3 GiB，另留 1 GiB 安全余量。",
          "可分配缓存 24−14−3−1＝6 GiB；若每个请求实际独占 0.75 GiB。"
        ],
        "result": "理想上限 6/0.75＝8 条，分块、临时峰值与共享会改变实际值。"
      }
    ],
    "takeaways": [
      "先判能否装下，再估运行下界",
      "指明搬运路径和单位",
      "预留池与有效使用应分开观测"
    ],
    "pitfalls": [
      "用 TFLOP/s 描述显存容量",
      "把 GB 和 GiB 混作同一数",
      "根据池外观测断言缓存泄漏"
    ],
    "quizzes": [
      {
        "question": "权重完全放不进显存，应先核对哪项？",
        "options": [
          "单次矩阵乘法 FLOP",
          "各常驻和临时分配的峰值",
          "请求的 IP 地址"
        ],
        "correct": 1,
        "explanation": "问题首先涉及空间约束，带宽和峰值计算能力不能提供额外存储槽。"
      },
      {
        "question": "小消息测出的有效带宽比大消息低，合理解释是什么？",
        "options": [
          "显存容量随消息增大",
          "浮点格式自动变了",
          "固定提交延迟被较少字节分摊"
        ],
        "correct": 2,
        "explanation": "固定开销相对短传输占比更大，扫大小有助于识别这一项。"
      }
    ],
    "labIds": [
      "roofline",
      "kv-budget"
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
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "nccl-docs",
        "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
      }
    ]
  },
  {
    "id": "gemm",
    "index": 7,
    "moduleId": "hardware",
    "title": "一层线性投影的乘加账本",
    "kicker": "矩阵乘法",
    "summary": "模型用同一组参数把许多输入向量转换到另一个空间。用矩阵三维形状推导计算量、理想流量与批量复用。",
    "question": "为什么把八个位置一起送进线性层，工作量变大却有机会更划算？",
    "prerequisites": [
      "hardware"
    ],
    "objectives": [
      "为矩阵乘法写出 M、K、N",
      "推导运算量和最少逻辑读写",
      "辨认小批、填充与对齐的影响"
    ],
    "analogy": {
      "text": "同一张配方表可以给多份订单使用，一次铺开多份就能摊薄翻阅配方的工作。",
      "limit": "权重是否真正只读一次取决于块尺寸、缓存和实现，配方复用只是理想交通量模型。"
    },
    "sections": [
      {
        "title": "一列权重算出一个数",
        "level": "beginner",
        "paragraphs": [
          "把向量理解成按固定顺序摆放的一排数。拿一个词元的输入 X＝[2,3]。假定算第一个输出用两个权重 4、5，它们分别对应输入的两个坐标。先算 2×4＝8，再算 3×5＝15，最后把两部分相加，得到 23。这次把对应项相乘再加总的操作叫点积。",
          "若第二个输出用权重 1、6，则得到 2×1＋3×6＝20。把这两列权重并排写下，上面一行是 [4,1]，下面一行是 [5,6]。这样排成行和列的一张数字表叫矩阵。输入乘这张表得到的输出为 [23,20]。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "多一个词元，就多算一行",
        "level": "beginner",
        "paragraphs": [
          "第二个词元的输入另取 [1,0]。仍然用同两列权重，输出是 [1×4＋0×5, 1×1＋0×6]＝[4,1]。把两个输入按词元堆成两行，输出也堆成两行，分别是 [23,20] 和 [4,1]。两个位置使用同一组参数。",
          "矩阵乘法常写成 [M,K]×[K,N]→[M,N]。M 是输入行数（此处两个词元），K 是每行输入的坐标数（这里是 2），N 是每行输出的坐标数（也是 2）。即使三个数字恰好相等，它们也各有含义。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "提示变长，哪条边在变",
        "level": "beginner",
        "paragraphs": [
          "假设同一层输入宽度 K＝2，输出宽度 N＝2。单条请求预填充三个已有位置时，输入有 3 行、输出也有 3 行。普通解码时这条请求处理一个新位置，输入变成 1 行，权重仍有 2 行 2 列。如果同时有四条请求各做一步，矩阵又可以有 4 行。",
          "这个例子只在数一次线性投影的形状。解码要读取的历史长度会影响注意力的另一段计算；在这里只改变已有历史长度、保持本步新增行数相同，并不会凭空给这次权重乘法增加输入行。"
        ],
        "evidence": [
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          },
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          }
        ]
      },
      {
        "title": "同一张表可以沿不同方向分工",
        "level": "beginner",
        "paragraphs": [
          "看输出 [23,20] 的形成。若一人完整负责第一列、另一人完整负责第二列，两人各自做完一个点积，按列号排好就够。若一人负责输入 2 对应的一行，另一人负责输入 3 对应的一行，前者得到 [8,2]、后者得到 [15,18]，相同位置还要相加才能完成点积。",
          "试试只收集两人的结果而不先问他们按哪条轴分工。输入维被切开时，四个部分乘积中没有一个等于 23。之后读到张量并行，可以先在纸上圈出是输出列被分开，还是同一次求和的各项被分开。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "乘加、FLOP 与算术强度怎么念",
        "level": "beginner",
        "paragraphs": [
          "一次 a×b＋c 的乘加常叫 MAC；本课按一次乘法加一次加法计作 2 次浮点运算，单位 FLOP。一个 K 项点积按 K 次向累加器乘加的常用口径估算为 2K FLOP，不是在数手写表达式里有几个加号。GEMM 是通用矩阵乘法的英文缩写，描述前面这类多行、多列的点积。",
          "一秒做多少浮点运算写成 FLOP/s；GFLOP 是十亿次，TFLOP 是万亿次。算术强度是“运算次数÷指定路径的搬运字节”，单位 FLOP/B。上一例中权重被更多输入行重复使用，运算增加得比理想搬运快，强度便上升；下一章把这笔账画成图。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "计算量的约定",
        "level": "principles",
        "paragraphs": [
          "每个输出需要 K 次乘法并累加。性能估算通常将一次乘加计作两个浮点操作，得到 2MKN。若精确统计从零以外开始的纯加法次数，常数项会略变；与设备峰值比较时需采用相同的 FLOP 约定。",
          "稠密模型经常把多个投影组合成较大的矩阵乘法。例如某层需要对同一输入生成 Q、K、V 三类特征，可沿输出维拼接三组权重，矩阵输出后再分视图。计算的有效乘加数仍是三个投影之和，可能受益的是更少的输入重读、启动和更大的矩阵形状；各头宽度可不相同。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ],
        "formula": {
          "tex": "F\\simeq 2MKN",
          "symbols": [
            "M 是输入行数",
            "K 是归约维度",
            "N 是输出列数",
            "F 为 FLOP"
          ],
          "assumptions": "稠密实数 GEMM，一次乘加计 2 FLOP，不含偏置、激活和稀疏跳过。"
        }
      },
      {
        "title": "计算理想流量",
        "level": "principles",
        "paragraphs": [
          "假定输入矩阵与权重各从显存读取一次，结果只写一次，三者字节数相加是理想读写模型。若还要加偏置、读入旧输出或转置，则需另外记账。矩阵分块可提高片上重用，但容量有限时同一块仍可能多次往返。",
          "理想字节模型还假定无需读原有输出。若接口实际计算 C←αAB＋βC，且 β 非零，就要把 C 原值纳入读流量。若输出以更宽格式保存，写出的字节数也要用输出元素宽度。写清这些接口约定，能解释同样 M、K、N 的两个测量为何在内存事务计数器上并不一致。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "小矩阵为何难用满",
        "level": "engineering",
        "paragraphs": [
          "设备需要足够多可并行执行的工作块。维度很窄或 M 很小时，部分单元可能空闲；尾部不足一块还需遮罩或填充。对齐后形状扩大有时能选到更合适的内核，需按实际延迟和有效输出量验证。"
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
        "title": "从计数到实验",
        "level": "engineering",
        "paragraphs": [
          "保持 K、N、数据类型和权重固定，扫描 M。对每个形状预热并记录设备事件耗时，分别计算每次迭代耗时、每个有效位置耗时和有效 FLOP/s。若吞吐改善但单用户等待增加，应结合凑批时间重新评价。",
          "当 M 是一批请求的总有效位置时，要区分填充行与真正生成的行。内核可能对填充行照常做乘加，设备 FLOP/s 看似很高，但用户有用产出下降。一次对照可让有效行数固定，逐步增加填充，分别报告按已执行形状和按有效形状算出的吞吐，就能量出填充导致的损失。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "手算一层投影",
        "steps": [
          "A 形状为 [4,16]，W 为 [16,8]，结果有 4×8＝32 个数。",
          "每个数按 16 次乘加计算，32×16＝512 次乘加。"
        ],
        "result": "共有约 1024 FLOP；若只增加 M 到 8，工作量变成 2048 FLOP。"
      },
      {
        "title": "变批时看权重复用",
        "steps": [
          "K＝N＝64，BF16。M＝1 时输入、权重、输出分别有 64、4096、64 个元素。",
          "理想总流量 8448 B。M＝8 时三者为 512、4096、512，总流量 10240 B。"
        ],
        "result": "工作量增长 8 倍，理想流量只从 8448 B 增至 10240 B；这是账本推导。"
      }
    ],
    "takeaways": [
      "先标矩阵三维",
      "权重复用能提高算术强度",
      "有效 FLOP/s 要和同精度峰值比较"
    ],
    "pitfalls": [
      "把 MAC 与 FLOP 相加",
      "只数权重忽略输出写入",
      "由形状就断定某个内核一定更快"
    ],
    "quizzes": [
      {
        "question": "M 加倍且 K、N 不变，权重元素数怎样变？",
        "options": [
          "变成两倍",
          "变成一半",
          "保持 K×N"
        ],
        "correct": 2,
        "explanation": "输入行数改变了权重的复用次数，权重本身的形状不受影响。"
      },
      {
        "question": "为什么测小批还要报告每轮延迟？",
        "options": [
          "同样的吞吐改善可伴随单次等待增长",
          "每轮 FLOP 一定不变",
          "GPU 不允许测吞吐"
        ],
        "correct": 0,
        "explanation": "总产出和用户等待分别对应不同观察量，合批决策需要两者。"
      }
    ],
    "labIds": [
      "roofline",
      "batching"
    ],
    "evidence": [
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      },
      {
        "sourceId": "orca",
        "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
      },
      {
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
      },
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
    "id": "roofline",
    "index": 8,
    "moduleId": "hardware",
    "title": "在屋顶图上找瓶颈",
    "kicker": "算术强度",
    "summary": "从完成固定工作所需的最少时间，推导斜线、水平线及转折点，再用它解释算力、带宽与数据复用三种优化方向。",
    "question": "知道设备峰值与模型参数量，为什么还不能断言推理速度？",
    "prerequisites": [
      "gemm"
    ],
    "objectives": [
      "根据工作量与流量求上下界",
      "计算带宽与计算屋顶交点",
      "用真实计数器修正理想流量"
    ],
    "analogy": {
      "text": "施工队同时受搬运供料速度和工人加工速度限制，任何一种供应跟不上都会限制完工。",
      "limit": "实际建筑会等待、返工和争抢；屋顶给的是上界，曲线下方还有很多未解释损失。"
    },
    "sections": [
      {
        "title": "先把运算量换成最低耗时",
        "level": "beginner",
        "paragraphs": [
          "一种一次调用 GPU 的计算程序叫内核。设某内核完成 120 次浮点运算，单位 FLOP，本章按一次乘加计两次。假想的计算单元每微秒最多做 60 FLOP。如果所有操作数都已准备好，光计算也至少要 120÷60＝2 μs。把能力翻倍后，这部分下界才会变成 1 μs。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "再把显存字节换成最低耗时",
        "level": "beginner",
        "paragraphs": [
          "同一个任务还必须通过显存接口读写 80 B。假想接口每微秒最多通过 20 B，搬运至少要 80÷20＝4 μs。即使计算与搬运可以同时进行，这个任务也不能在 2 μs 内完成，较慢的搬运需要 4 μs。两者完全串行则在这组理想速率下要 6 μs。",
          "真实执行可能还会等待启动和依赖。上面给的速度是手算设定，取两项下界的最大值只能推出整体至少 4 μs。下一层若另有跨卡通信，要为它使用链路上的字节和带宽，不能拿显存带宽代入。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "用每字节能支持多少运算来画图",
        "level": "beginner",
        "paragraphs": [
          "一次要做 F＝120 FLOP，搬 D＝80 B。F÷D＝1.5 FLOP/B 叫算术强度。显存每微秒最多送 20 B，就只能支撑 20×1.5＝30 FLOP/μs。这低于计算单元的 60 FLOP/μs，故理想吞吐上界取 30。把 120 FLOP 除以这个速度，就得到同一个 4 μs 下界。",
          "想象横轴是每字节支持的运算，纵轴是每秒能完成的运算。保持显存带宽不变，强度翻倍，带宽对应的斜线就升高一倍。计算单元另有自己的最高速度，形成一条水平线。工作点要同时服从两条线中较低的一条。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "改一次复用，重算一遍",
        "level": "beginner",
        "paragraphs": [
          "保持同样的 120 FLOP，假设算法让一部分数据留在片上，多次使用后才回写，使经过显存的流量从 80 B 降到 40 B。计算仍至少 2 μs，搬运现在至少 2 μs，新的重叠下界是 2 μs。强度变成 3 FLOP/B，正好等于计算能力 60 除以带宽 20。",
          "再假设只需搬 20 B，搬运下界降到 1 μs，但计算还要 2 μs。可以自己在横轴 1.5、3、6 处标点，按较低的屋顶依次读到 30、60、60 FLOP/μs。要判断实际延迟会不会改善，仍需测量。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          }
        ]
      },
      {
        "title": "转折点如何理解",
        "level": "principles",
        "paragraphs": [
          "令峰值算力等于带宽乘强度，得到转折强度。工作点在其左侧，理想带宽界较低；提高复用、融合读写或压缩数据可改变强度。在右侧，继续削减显存流量可能难以改善受计算屋顶限制的时间。",
          "考虑扫描权重的小批解码。增大批让每一块权重服务多行，F 增长较快，而权重部分的 D 可能增长较慢，所以工作点向右移。但新加入的请求还会带来各自历史 KV 的流量，不能只更新 GEMM 的强度后便外推整个解码轮。应分别画线性层和注意力层的工作点。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          }
        ],
        "formula": {
          "tex": "P\\le\\min(P_{\\rm peak}, B I),\\quad I=F/D",
          "symbols": [
            "P 为可达 FLOP/s",
            "B 为字节/s",
            "I 为 FLOP/B",
            "F 为运算量",
            "D 为流量"
          ],
          "assumptions": "同一精度、同一内存层；理想峰值给上界，不计并行度和提交开销。"
        }
      },
      {
        "title": "流量要选层级",
        "level": "principles",
        "paragraphs": [
          "权重文件大小常用作一次完整扫描的估算，但缓存命中、布局转换、临时激活读写和低位反量化能使真实显存流量不同。分子也要区分有效算法 FLOP 与因填充、重复计算而实际完成的操作。",
          "实际测量可以反过来校验单位。给出耗时 t 后，先算 F/t 与 D/t，看二者是否高于所选硬件相应上界。若远超上界，优先核查是否把 GB 当 GiB、把双向流量作单向或把总卡数算了两遍。若用了缓存命中后的显存流量，应使用相应层的带宽，避免虚构超屋顶效果。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "屋顶下方看证据",
        "level": "engineering",
        "paragraphs": [
          "若测量点远低于两条屋顶，可能是形状太小、内核启动空隙、依赖链、并发访问不合并，或实测带宽达不到规格。先查时间线是否在执行，再核对内存事务和计算利用率，不能只凭点在左侧就断言显存已跑满。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "优化后会换瓶颈",
        "level": "engineering",
        "paragraphs": [
          "对同一内核减少读写或改变精度后，应重算强度及对应精度的计算屋顶。对多内核请求，分别估算并按实际执行依赖组合。首字包含排队和网络，用单一 GEMM 的屋顶解释整个请求很容易高估收益。",
          "当优化改变算法工作量时，FLOP/s 本身也会变得难比较。例如跳过无效位置后，用时和执行的 FLOP 都下降，即使每秒 FLOP 变低，业务有效吞吐可能提高。报告两张表，一张用于解释内核瓶颈，列出 F、D 与时间；另一张用相同输入、输出和质量统计用户可获得的产出。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "求转折强度",
        "steps": [
          "虚拟设备 100 TFLOP/s、2 TB/s，均为十进制单位。",
          "两峰值相除 100/2＝50 FLOP/B；若内核强度 12 FLOP/B，带宽屋顶为 2×12。"
        ],
        "result": "转折点 50 FLOP/B，内核上界 24 TFLOP/s。"
      },
      {
        "title": "求一次迭代下界",
        "steps": [
          "给定 F＝2 TFLOP，D＝80 GB，算力 100 TFLOP/s，带宽 2 TB/s。",
          "计算需至少 2/100 s＝20 ms，搬运至少 80/2000 s＝40 ms。"
        ],
        "result": "理想重叠下界 max(20,40)＝40 ms；两阶段完全串行才是 60 ms。"
      }
    ],
    "takeaways": [
      "屋顶表示可达上界",
      "强度分母须明确哪一级流量",
      "减少一种资源压力后应重估另一种"
    ],
    "pitfalls": [
      "把理论下界写成实测延迟",
      "忽略精度变化对应的峰值变化",
      "混用 bit/s 和 Byte/s"
    ],
    "quizzes": [
      {
        "question": "内核低于两个屋顶很多，下一步更有辨识力的是？",
        "options": [
          "查看时间线与实际内存事务",
          "直接购买双倍算力",
          "假定所有差距都是带宽"
        ],
        "correct": 0,
        "explanation": "屋顶只限制最理想速度，启动开销、占用率及额外访存均可拉低实效。"
      },
      {
        "question": "I＝10 FLOP/B、B＝3 TB/s，带宽项是多少？",
        "options": [
          "0.3 TFLOP/s",
          "30 TFLOP/s",
          "30 TB/s"
        ],
        "correct": 1,
        "explanation": "FLOP/B 与字节每秒相乘得到运算每秒，十进制前缀保持一致。"
      }
    ],
    "labIds": [
      "roofline"
    ],
    "evidence": [
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      },
      {
        "sourceId": "flashattention",
        "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  },
  {
    "id": "cuda",
    "index": 9,
    "moduleId": "hardware",
    "title": "线程怎样协同执行",
    "kicker": "并行与同步",
    "summary": "从一次设备内核启动出发，辨认线程、线程块、线程束、流与共享内存。用数据依赖判断哪些工作能重叠，哪些必须等候。",
    "question": "主机代码已经走到下一行，为什么显卡可能才刚开始工作？",
    "prerequisites": [
      "hardware",
      "tensors"
    ],
    "objectives": [
      "识别线程、块与网格的责任",
      "解释合并访存与分支发散",
      "用事件表达跨流依赖"
    ],
    "analogy": {
      "text": "发起内核像下达一叠工单，工作人员分组处理，发单人还能继续别的工作。",
      "limit": "组内协作和全局同步有具体作用域，无法让任意两个线程随意会合。"
    },
    "sections": [
      {
        "title": "从网格到元素",
        "level": "beginner",
        "paragraphs": [
          "线程是执行同一小段程序的一位逻辑工作者，不等同于独占一个硬件核心。用八个数 [10,11,12,13,14,15,16,17] 做“每个加一”：给八个线程各分一个索引，线程 0 只写第 0 格，线程 7 只写第 7 格，就得到 [11,12,13,14,15,16,17,18]。",
          "把它们分成两个线程块，每块四个线程。块号 0 的局部编号 0–3 对应全局索引 0–3；块号 1 的局部编号 0–3 对应 4–7。规则是“全局索引＝块号×每块线程数＋块内编号”。这次提交的全部块合称网格，CPU 提交的一段 GPU 程序叫内核。内核/核函数在这里是同一个意思。",
          "NVIDIA CUDA 通常把 32 个线程组成一个线程束（warp）安排执行指令。线程块可以含多个线程束，块内线程能用共享内存并在屏障处等同组到齐；线程束和线程块不是同一个分组。这里的四线程块只为手算索引，硬件仍按其执行规则安排。",
          "CPU 向设备提交网格，每个线程用块号与块内编号推导自己的索引。对超过数组范围的尾部线程要加边界判断。线程块之间原则上可按不同次序执行，因此普通核函数不应依赖块按编号先后完成。",
          "线程块的意义除了给索引分组，还在于它是共享内存和块内协作的范围。若一行归约需要多个线程各算部分和，可先在块内合并；若整行太长并跨多个块，普通块内屏障无法等待其他块。常见办法是先写部分和，再在另一个具有确定依赖的阶段合并，或用专门支持的同步方案。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ],
        "formula": {
          "tex": "g=\\lceil n/b\\rceil",
          "symbols": [
            "n 为有效元素数",
            "b 为每块线程数",
            "g 为需要启动的块数"
          ],
          "assumptions": "教学一维映射，每线程处理一个元素，尾块带边界判断。"
        }
      },
      {
        "title": "为何安排相邻访问",
        "level": "beginner",
        "paragraphs": [
          "一个线程束中的线程若读取相邻且合适对齐的数据，硬件有机会用更少内存事务满足请求。若各线程跨很大步长取一个数，同样的有效数据可能造成更多事务。应同时观察有效字节和实际传输量。",
          "若同一线程束中有的线程走 if 分支、其他走 else，硬件可能分别执行两条路径，这叫分支发散；不能把所有逻辑线程都当成始终同时做不同事情。相邻线程读取相邻地址叫合并访存的友好模式，真实收益还受对齐与事务边界影响。"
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
      },
      {
        "title": "流和事件：先排队，再说明依赖",
        "level": "beginner",
        "paragraphs": [
          "流（stream）是一条有顺序的 GPU 工作队列。同一流内，后提交的操作按顺序依赖前面的操作；两条流之间默认没有“先写完再读”的保证，也不保证一定同时执行。CPU 提交后可先去做别的工作，这叫异步提交。",
          "事件是放进队列的到达标记：让写入流在完成写入后记录事件，读取流先等待这个事件，再读取同一数据。下方算例中 B 自己的独立工作到 3 ms 结束，但 A 到 4 ms 才备好数，因此 B 的消费阶段必须等到 4 ms。等待标记比猜一个固定睡眠时间能明确表达依赖。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "块内共享与同步",
        "level": "principles",
        "paragraphs": [
          "一组线程可协同把矩阵小块加载到共享内存，多次参与乘加后再加载下一块。读取前须保证所有负责加载的线程已写完，覆盖旧块前也要保证读者结束。块级屏障应由要求参与的线程一致地到达。",
          "分块矩阵乘法可用“加载—会合—计算—会合”记忆。第一个会合防止有线程提前使用尚未写好的块，第二个防止快速线程提前覆盖慢线程仍在读取的旧块。若尾行越界，应让它装载中性值并照常参与必要屏障；简单让一部分线程提前退出需要先证明不会破坏同步约定。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          }
        ]
      },
      {
        "title": "分支与并行度",
        "level": "principles",
        "paragraphs": [
          "线程束内部遇到不同分支时，硬件可能分批执行各路径，未参与的线程无法贡献该路径的有用工作。占用率由寄存器、共享内存、线程数等共同限制。更高占用率有助于隐藏延迟，却不能保证每个内核都更快。",
          "分支发散的影响取决于同一束内线程是否选择不同路径。所有线程一起走较长分支，可能没有这类额外分岔成本；半数走左半数走右，执行资源可能要分别处理。按序列长度分桶有时可减少相邻工作的差异，但分桶也会分散流量、延长凑批，应在真实负载上权衡。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "跨流需要依赖边",
        "level": "engineering",
        "paragraphs": [
          "同一流的已提交操作按规定顺序执行。若另一个流要消费先前写入的数据，应通过记录事件和等待事件建立先后。不同流给了并发机会，能否重叠还取决于设备能力、传输引擎、资源占用及主机内存类型。",
          "例如卡 0 在流 A 把两个部分和写入缓冲，流 B 的跨卡发送要读取这两格，就应等 A 的完成事件。若不设置依赖，发送可能读到上一轮的值，即使最后成功收到两个数也会算错。给两个流取不同名称只改变排队位置。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "排除隐式等待",
        "level": "engineering",
        "paragraphs": [
          "在复制结果回主机、读取标量或分配内存附近，检查是否出现同步或等待。用设备时间线标记复制、计算和空隙，先验证运行顺序正确，再讨论重叠带来的收益。人为对每次提交都全设备同步会改变原始负载。",
          "独立性需从读写对象判断。若一次主机到设备拷贝写入缓冲区 B，下一核读取 B，必须确保拷贝完成；同时下一次拷贝若还写 B，也要等旧读者结束。双缓冲让两个槽位交替使用，可为复制与计算创造重叠机会，但应在每个槽位自己的事件到达后才可重新占用它。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "计算尾块",
        "steps": [
          "1000 个元素，每块 128 线程，7 块只能覆盖 896 个。",
          "向上取整为 8 块，总共启动 1024 个线程；仅索引 0 到 999 有效。"
        ],
        "result": "24 个尾线程需跳过访问，占发出线程的 24/1024≈2.34%。"
      },
      {
        "title": "跨流的真实完工时刻",
        "steps": [
          "流 A 准备数据用 4 ms，流 B 有一个不依赖它的 3 ms 任务，随后要消费 A 的结果 5 ms。",
          "让二者从零同时开始，消费前等待事件；开始消费的时刻是 max(4,3)＝4 ms。"
        ],
        "result": "理想重叠的完成时刻是 9 ms；无依赖控制可能在第 3 ms 读到旧值。"
      }
    ],
    "takeaways": [
      "边界判断保护尾块",
      "块间顺序不可作为正确性依据",
      "不同流重叠需要资源与正确依赖"
    ],
    "pitfalls": [
      "把主机提交瞬间当 GPU 完工",
      "期待每次跨步读取都能合并",
      "依靠线程块启动次序传递数据"
    ],
    "quizzes": [
      {
        "question": "另一个流要读某次写结果，最直接的依赖描述是什么？",
        "options": [
          "把两个流取相同名字",
          "写入流记录事件，读取流等待它",
          "让 CPU 空转固定毫秒数"
        ],
        "correct": 1,
        "explanation": "设备事件表达实际完成顺序，固定延时会受负载和硬件变化影响。"
      },
      {
        "question": "为什么 1000 个元素不能只发 7 个 128 线程块？",
        "options": [
          "每块必须正好 1000 线程",
          "一个块只能处理 1 个元素",
          "一线程一元素时只覆盖 896 个"
        ],
        "correct": 2,
        "explanation": "7×128 小于工作集，余下 104 个元素需要第八块处理。"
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
      }
    ]
  },
  {
    "id": "timing",
    "index": 10,
    "moduleId": "hardware",
    "title": "测一次 GPU 操作需要多久",
    "kicker": "计时实务",
    "summary": "区分提交耗时、设备区间和端到端等待，设计预热、重复和同步边界。让每个测量回答一个可复验的问题。",
    "question": "在核函数前后读取 CPU 时钟，测到的究竟是哪段时间？",
    "prerequisites": [
      "cuda",
      "metrics"
    ],
    "objectives": [
      "选择设备事件或墙钟",
      "规定预热、重复与同步边界",
      "避免把干扰误认为稳定性能"
    ],
    "analogy": {
      "text": "叫车下单的时间、车辆行驶时间、乘客从出门到抵达的时间由不同的钟记录。",
      "limit": "GPU 队列中已有工作和跨流依赖可能让事件区间含等待，设备事件也有边界。"
    },
    "sections": [
      {
        "title": "主机返回意味着什么",
        "level": "beginner",
        "paragraphs": [
          "内核调用通常先把任务加入设备队列，再把控制权交还主机。在主机函数两边直接取时钟，常得到提交和调度时间，而设备可能尚在前一项工作中。若业务问题是客户端等待，墙钟也就是外部真实流逝的时间，计时范围还应覆盖准备、排队和回传。",
          "为一道请求分别设三个小实验：测主机发出一百个启动调用的时间、测同一流完成一百个工作项的时间、测用户提交后到最后一个结果可读的时间。把实验名称与程序中的实际计时范围一一对应，不能仅因为三者都打印“毫秒”就放进同一列比较。异步系统最容易在这一步产生错觉。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "事件夹住被测工作",
        "level": "beginner",
        "paragraphs": [
          "事件并非提交时立刻打下的 CPU 时间戳，而是设备队列真正执行到该标记时记录的时间。在同一流依次放入起始事件、目标操作和结束事件，再等待结束事件完成后读取差值。这样获得该流两事件之间流逝的设备时间。若操作偷偷提交到另一条流，必须建立事件依赖，否则区间可能完全错过主体工作。",
          "多卡时在每张卡分别记同一轮的进入与完成，用各自的本地时钟相减求持续时间。要比较不同机器“谁先进入”，还需共同的时钟基准或校准后的分布式轨迹。两台机器的未校时时钟各显示一个数，直接相减可能连正负号都错。",
          "预热是正式计时前先运行几次，让加载、编译或初始化完成。冷启动记录第一次准备，暖态记录准备好后的重复执行；两组不要混成一次平均。P99 是按约定排序规则覆盖 99% 样本的位置，200 次总时长除以 200 只能给均值，不能恢复每一次的延迟或 P99。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "冷启动与稳态",
        "level": "principles",
        "paragraphs": [
          "第一次请求可能触发模型加载、懒初始化、内核选择、图编译或缓存分配。生产冷启动重要时单列完整首轮轨迹；研究稳态则预热同形状与数据类型。改变上下文长度或批形状后，旧预热结果未必适用。",
          "把首次实际输入形状也放进日志。若预热使用 128 个位置，正式测量首条为 2048 个位置，新形状可能选择不同内核或需要扩展工作区；一轮 128 的成功预热没有覆盖这些准备。可为每个目标形状分别记录冷启动和稳定化过程，再决定从哪次开始统计，保留原始轨迹以便复查。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "短操作的测量误差",
        "level": "principles",
        "paragraphs": [
          "计时本身有分辨率和开销。把相同小操作在同一合法数据依赖下重复多次，再用总区间除次数可减轻量化噪声。反复使用同一数据会让缓存状态变暖，应说明这是否与目标工作负载一致。",
          "重复同一操作时还要考虑数据依赖。若每次输出都喂给下一次，测得包含链式依赖；若使用不同独立缓冲，调度可能并行。对于词元解码前者往往更接近单请求，后者更像并发吞吐。固定次数除以总时间之前，先画出被测工作之间是否允许并行，免得将不同任务误作同一指标。"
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
          "tex": "\\bar t=(t_{\\rm end}-t_{\\rm start})/R",
          "symbols": [
            "R 为区间中的重复次数",
            "t 为同一计时域的事件时间"
          ],
          "assumptions": "操作可重复且结束已同步，结果是批内平均；预热与数据依赖需另行说明。"
        }
      },
      {
        "title": "记录分布而非单点",
        "level": "engineering",
        "paragraphs": [
          "给出重复次数、原始样本或分位数算法，记录是否有其他进程、图模式、时钟变化及内存压力。先画随时间的序列看有无冷启动或周期性毛刺，再讨论中位数；只取最快一次会掩盖生产中的争用。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "拆解重叠的时间线",
        "level": "engineering",
        "paragraphs": [
          "两个内核各自用事件测得 5 ms，若在不同流上重叠，整个请求可能短于 10 ms。需要同时看完整关键路径和分项设备时间。跨批比较时还要固定完成条件，避免吞吐测试只等到最后一个任务被提交就结束。",
          "若要给优化前后做比较，保持同步策略完全一致。原版每个内核后同步、候选版只在整批末尾同步，表面差异会混入主机提交重叠；统一后再对比。还可在外层加一个用户墙钟，比较设备时间改变量和端到端改变量，估算优化是否值得一路推广到实际服务。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "异步提交的错觉",
        "steps": [
          "主机 t＝0 ms 发内核，0.2 ms 调用返回，设备实际从 1 ms 运行到 5 ms。",
          "提交区间为 0.2 ms；设备事件夹出的执行区间为 5−1＝4 ms。"
        ],
        "result": "若主机从提交等到完工，墙钟约 5 ms，三种结果对应三个问题。"
      },
      {
        "title": "批量测短算子",
        "steps": [
          "预热后在同一流记录起始事件，连续运行 200 次，结束事件显示相差 8 ms。",
          "平均每次 8/200＝0.04 ms，换算为 40 μs；另记冷启动首次为独立样本。"
        ],
        "result": "稳态批内平均 40 μs；这组数据没有给出单次 P99。"
      }
    ],
    "takeaways": [
      "先声明计时域与终点",
      "暖态与冷态分开",
      "重叠决定关键路径不能直接求和"
    ],
    "pitfalls": [
      "主机返回后立即停止计时",
      "把重复平均当 P99",
      "用不同形状的冷启动和稳态直接比"
    ],
    "quizzes": [
      {
        "question": "测同流事件区间前为什么要等结束事件？",
        "options": [
          "让 GPU 达到固定温度",
          "强制每个词元一样长",
          "确保该标记已在设备端真正到达"
        ],
        "correct": 2,
        "explanation": "事件是队列中的异步标记，主机读取前需要知道区间已执行完毕。"
      },
      {
        "question": "某内核变快但端到端不变，最值得检查什么？",
        "options": [
          "它是否位于请求关键路径",
          "事件计时是否永远无效",
          "权重文件扩展名"
        ],
        "correct": 0,
        "explanation": "若原工作与更长阶段重叠或占比很小，缩短它不会同幅改变总时间。"
      }
    ],
    "labIds": [
      "metrics",
      "lifecycle"
    ],
    "evidence": [
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  }
]
