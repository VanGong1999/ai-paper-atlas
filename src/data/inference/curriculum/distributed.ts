import type { Lesson } from '../types.ts'

export const distributedLessons: Lesson[] = [
  {
    "id": "parallelism",
    "index": 26,
    "moduleId": "distributed",
    "title": "副本、张量、流水线怎样分工",
    "kicker": "并行策略",
    "summary": "把模型横向或纵向切开，沿一次线性层追踪哪个设备拥有输入、权重与完整输出。根据能否装下、用户并发和链路选择切分维度。",
    "question": "两张卡究竟是在做两份独立回答，还是一起算一个答案？",
    "prerequisites": [
      "gemm",
      "kv-cache"
    ],
    "objectives": [
      "区分数据、张量与流水线并行",
      "手算行切与列切的局部结果",
      "识别内存节约和通信的条件"
    ],
    "analogy": {
      "text": "同一本书可复印给两组人，各读一份；也可分章节阅读，或让多人共同核算一张大表。",
      "limit": "一条生成链的下个位置依赖上一位置输出，多设备协作仍受串行依赖和通信约束。"
    },
    "sections": [
      {
        "title": "两张卡各自记得什么",
        "level": "beginner",
        "paragraphs": [
          "在纸上画两个框。框里各有一张 GPU 和它自己的显存。在第一个框写下输入向量 [2,3]，意思是这个词元用两个有顺序的数表示。第二个框以后要用这两个数时，得先得到一份输入。图上的箭头表示要移动的数据。",
          "运行模型的进程是操作系统管理的一份运行程序。进程可以控制设备。通信组给每个参与者编一个 rank（组内编号），据此决定谁发谁收。本章固定一个进程管理一张 GPU，rank 0 在卡 0、rank 1 在卡 1。换一个组，编号可以重新排。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "数据并行（DP）把两条请求分开",
        "level": "beginner",
        "paragraphs": [
          "把同一套完整权重各抄一份。请求甲交给 rank 0，乙交给 rank 1。甲的下一步只读取甲的历史记录，故两条生成链可以各自向前。假设一请求独占一卡用 6 ms，同时来的两条原本需排到 12 ms，现在都能在 6 ms 完成。单独只有甲时，两卡中的一张空闲，甲仍需 6 ms。",
          "这要求每张卡自己装得下权重、缓存和临时工作区。假设每卡 12 GiB，权重 16 GiB，光一份权重就超额。加一张同样容量的独立副本也装不下。接下来的两种切法能把一份模型拆开。以上时间和容量都是纸上设定。"
        ],
        "evidence": [
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          },
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          }
        ]
      },
      {
        "title": "张量并行（TP）从一行乘法开始",
        "level": "beginner",
        "paragraphs": [
          "先在一张卡上核对答案。输入 [2,3]，权重的两行为 [4,1]、[5,6]。输出第 0 列用左列权重，得到 2×4＋3×5＝23；第 1 列用右列，得到 2×1＋3×6＝20。结果要有两个坐标。",
          "沿输出列分给两卡，两卡都有完整输入。卡 0 算出的 23 已是完整的第 0 坐标，卡 1 的 20 是完整的第 1 坐标。下游若需要整个向量，就按列序拼成 [23,20]。若下游能分别消费两列，两个数可以继续留在原处。",
          "沿输入维分，两卡各拿一个输入和对应的一行权重。卡 0 的 [8,2] 与卡 1 的 [15,18] 都给同两个坐标交了一部分作业。按位置相加得 [23,20]。直接拼接会得到四个数，且没有一个坐标完成点积。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          }
        ],
        "formula": {
          "tex": "Y=X_1W_1+X_2W_2",
          "symbols": [
            "X₁、X₂ 为同一行输入的不同坐标",
            "W₁、W₂ 为对应权重行块",
            "Y 为完整输出向量"
          ],
          "assumptions": "沿输入维分片，忽略偏置；若有一份输出偏置，归约后只加一次。"
        }
      },
      {
        "title": "流水线并行（PP）把相邻层分开",
        "level": "beginner",
        "paragraphs": [
          "层是把当前表示变成下一组数的一段计算。令卡 0 只放前半模型，卡 1 只放后半。甲经卡 0 用 3 ms，传出中间向量，再经卡 1 用 3 ms。先忽略传输，甲要等到 6 ms。只有一条自回归请求时，要先有本步输出才能启动它的下一步。",
          "有独立的甲、乙、丙时，0 到 3 ms 卡 0 算甲，卡 1 空着。3 到 6 ms 卡 1 算甲，卡 0 算乙。6 到 9 ms 卡 1 算乙，卡 0 算丙。9 到 12 ms 卡 1 算丙。交接点在层与层之间。两张卡虽可分摊权重，第一条的两段仍按先后完成。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "三种选择分别解决哪一件事",
        "level": "beginner",
        "paragraphs": [
          "继续用每卡 12 GiB、权重共 16 GiB 的纸面设备。假设能在两卡均分权重，则 TP 或 PP 各放 8 GiB，分别余下 4 GiB 给其余状态，每项还要检查是否放得下。若每条请求的缓存太大，放得下权重并不保证能接单。",
          "若研究一条请求的延迟，TP 同时算同层的两部分，但局部计算加交换必须比单卡整层更快才有收益。PP 让一条请求依次经历各段。若目标是服务许多请求，可以用 DP 分流或让 PP 有多条请求填满阶段。在只有一条请求、链路慢或两段耗时差很大时，再按上述时间轴检查哪张卡在等。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "流水线按层切",
        "level": "principles",
        "paragraphs": [
          "第一阶段跑前几层，把中间激活交给下一阶段。单请求必须串行过所有阶段，多条微批可交错流过。装载和排空时会有气泡；最慢阶段决定稳态节拍。解码还要把采样结果送回下一轮的起点。",
          "流水线的关键预测是吞吐由最慢阶段决定。假设前一阶段持续每三毫秒送出一条，下一阶段却需五毫秒处理，后者前面的缓冲就会积压。平均分层数不能保证均衡，因为嵌入、专家、注意力形状或输出投影的耗时可能不同。应按阶段实测工作而非只按层数平均切割。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          }
        ]
      },
      {
        "title": "显存应逐项分片",
        "level": "principles",
        "paragraphs": [
          "理想均匀切分权重可把这部分每卡占用降低到约一份的若干分之一。归一化参数、嵌入、KV 头、通信缓冲、图捕获池等可能复制或以不同方式分布。若 KV 头数少于并行度，不能假定头切分带来同倍节约。",
          "张量切分可以配对使用来减少中间通信。例如第一矩阵按输出列切，每卡保留局部激活；若接下来的点式非线性可在局部特征上独立计算，下一矩阵再沿输入维使用对应切片，可能直到归约输出才需通信。若途中插入依赖完整向量的操作，则要重新核对这个布局契约。"
        ],
        "evidence": [
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "拓扑决定代价",
        "level": "engineering",
        "paragraphs": [
          "张量并行常在每层引入同步，慢链路或小消息启动会持续计入每个解码步；流水线的跨阶段通信频率不同，却可能在小批下填不满。先标出卡间互联、节点边界、数据类型与跨边字节，再决定候选配置。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "比较扩展效率",
        "level": "engineering",
        "paragraphs": [
          "固定模型和工作负载，记录一张卡与多卡的总吞吐、单请求延迟、每卡显存和达标请求每卡秒。若单卡根本装不下，应以可行基线比较，并清楚说明多卡首先解决容量，无法从不存在的单卡运行推出加速比。",
          "扩大卡数时同时记下扩的是哪些资源。两卡的总计算和内存带宽上界可能都增加，却也会多出归约与同步等待。用“固定一条请求的延迟”衡量延迟扩展，用“相同 SLO 内的最大到达率”衡量服务扩展，用“每卡达标产出”衡量成本效率，三种曲线可能给出不同选择。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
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
        "title": "同一层沿两条轴切开",
        "steps": [
          "输入为 [2,3]，权重按行写作 [4,1] 和 [5,6]。目标是两个输出坐标。单卡持有全部数据时一次本地点积算一列，跨卡发送 0 B。",
          "列切时 rank 0 用整行输入点乘左列得 [23]，rank 1 点乘右列得 [20]。各卡只算自己的一列。",
          "行切时 rank 0 用 2 乘第一行得 [8,2]，rank 1 用 3 乘第二行得 [15,18]。每行的第一个数都属于左列。",
          "同坐标求和得到 [23,20]。现在试在局部结果各加 1 再求和，第一坐标会变成 25；若层只要求一次偏置加 1，正确值应为 24。"
        ],
        "result": "单卡、列切后依次拼接、行切后逐项求和，都得到 2 个相同的输出坐标。"
      },
      {
        "title": "拆给两张卡后，一条请求会早多少",
        "steps": [
          "取一个单卡能装下的层，同一份输入单卡算完用 6 ms，整个输出已在卡上。以下是人为指定的阶段耗时。",
          "用两卡沿输入维分工，局部矩阵同时开始，分别在 2 和 3 ms 完成。下游所需完整结果依赖两者。若归约耗时 1 ms，且从全员就绪才开始，到 3＋1＝4 ms 就能使用输出。",
          "改用耗时 4 ms 的归约，局部计算耗时相同，完成改为 3＋4＝7 ms。若只看到每卡的局部矩阵都比 6 ms 快，就会错过这个例子。"
        ],
        "result": "这个层的新耗时是最慢局部计算加未被遮住的归约。打平单卡 6 ms 的归约时间为 3 ms。"
      },
      {
        "title": "流水线气泡",
        "steps": [
          "两阶段各需 3 ms，三条独立微批，假设无通信延迟。",
          "第一条经两段在 6 ms 完成，此后每 3 ms 完成一条；最后完成于 12 ms。"
        ],
        "result": "总可用设备时间 2×12＝24 卡毫秒，有效工作 18，利用率 75%。"
      }
    ],
    "takeaways": [
      "列切拼特征，行切加部分和",
      "数据副本各有完整服务能力",
      "每卡内存应逐张量核对"
    ],
    "pitfalls": [
      "把多卡吞吐增益等同个体延迟增益",
      "行切后重复添加偏置",
      "假定所有状态均匀除以卡数"
    ],
    "quizzes": [
      {
        "question": "模型能单卡装下且请求相互独立，最直接扩总请求容量的方法是什么？",
        "options": [
          "把每次标量加法跨机拆分",
          "增加独立服务副本",
          "把一条序列重复计算后丢弃"
        ],
        "correct": 1,
        "explanation": "独立副本可以分担不同请求，避免为同一层引入同步。"
      },
      {
        "question": "行切部分和还未归约，可直接进入一般非线性激活吗？",
        "options": [
          "一定可分别激活再相加",
          "只要卡数为偶数即可",
          "通常须先归约或有等价重写"
        ],
        "correct": 2,
        "explanation": "非线性通常不满足 f(a＋b)＝f(a)＋f(b)，过早激活改变结果。"
      },
      {
        "question": "假设两个 PP 阶段分别用 2 和 5 ms，一条孤立请求走完一次前向需多久？忽略传输。",
        "options": [
          "2 ms",
          "5 ms",
          "7 ms"
        ],
        "correct": 2,
        "explanation": "一条请求先走完第一阶段，再走第二阶段。5 ms 描述独立微批足够多时的理想稳态节拍。"
      }
    ],
    "labIds": [
      "tensor-parallel"
    ],
    "evidence": [
      {
        "sourceId": "preble",
        "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
      },
      {
        "sourceId": "dynamo-docs",
        "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
      },
      {
        "sourceId": "nccl-docs",
        "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
      },
      {
        "sourceId": "trtllm-docs",
        "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
      },
      {
        "sourceId": "gqa",
        "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      }
    ]
  },
  {
    "id": "communication",
    "index": 27,
    "moduleId": "distributed",
    "title": "读懂集合通信的成本",
    "kicker": "并行链路",
    "summary": "从两份向量的求和走到 All-reduce、All-gather、Reduce-scatter 与 All-to-all。用消息大小、启动轮数与拓扑解释通信尾延迟。",
    "question": "链路标称带宽很高，为什么多卡解码的每一层仍会等？",
    "prerequisites": [
      "parallelism",
      "hardware"
    ],
    "objectives": [
      "根据结果布局选择集合操作",
      "区分端点负载与网络总流量",
      "用延迟带宽模型分析大小消息"
    ],
    "analogy": {
      "text": "多人交换账单，有时人人需要总账，有时每人只负责其中一页，有时要按收件人分发。",
      "limit": "交换可以通过环、树或分层算法，不同拓扑下的链路流量与轮数差异很大。"
    },
    "sections": [
      {
        "title": "一组人要算同一件事",
        "level": "beginner",
        "paragraphs": [
          "集合通信是一组参与者一起执行约定好的数据交换。先在纸上开两栏，左栏 rank 0 持有 [1,4]，右栏 rank 1 持有 [3,2]。括号里是两格有顺序的数字。四道题都从这张纸重新开始，只改变“最后每栏要填什么”。这里约定归约用加法。",
          "读后面的环形传输记录时，先认清“片”：把输入向量连续分成几段，每段叫一个分片。为能在屏上核对加法，本章一列里显示一个代表数，可以想象整片含许多这样的坐标。对整片做的加法，是对相同坐标逐个相加。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "同一位置相加，结果留给谁",
        "level": "beginner",
        "paragraphs": [
          "假设两栏都写的是两个输出坐标的局部贡献。第一个坐标缺对方的一份，1＋3＝4；第二个也缺，4＋2＝6。如果下一层在每卡都要看到全部结果，All-reduce（全归约）让两栏都填 [4,6]。",
          "现在让下一层在左栏只算坐标 0、右栏只算坐标 1。Reduce-scatter（归约分散）完成同样的求和，再让左栏只持有 [4]，右栏只持有 [6]。两栏合起来才覆盖全部完成的坐标。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "保留原值，按谁的顺序收件",
        "level": "beginner",
        "paragraphs": [
          "换个含义。原来的四个数代表四个不同坐标，不能加。若每端都要完整特征，All-gather（全收集）按源 rank 顺序抄写。左、右最终都得 [1,4,3,2]。这解释了为什么列切后有时需要收集。",
          "再换成写给不同收件人的信。每人第一格写给 rank 0，第二格写给 rank 1。All-to-all（全互送）后，rank 0 留下自己的 1，收到对方的 3，拼成 [1,3]；rank 1 收到对方的 4，留下自己的 2，拼成 [4,2]。每个收件箱都按发送者顺序排。同卡那格无需走跨卡链路。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "一张卡或一张迟到的卡",
        "level": "beginner",
        "paragraphs": [
          "通信组只有 rank 0 时，求和就是自己的 [1,4]，环上没有邻居要收件，跨卡发送量是 0 B。这是先核对的基线。两张卡一起算时，结果要等所有相关贡献。",
          "设 rank 0 在 1 ms 算完矩阵，rank 1 在 4 ms 才算完。为便于手算，约定全员到齐后才传、通信固定 2 ms。两卡同在 6 ms 拿到结果。rank 0 从进入到完工记了 5 ms，其中等另一张卡 3 ms；rank 1 只记 2 ms。两条时间线可以同时为真。真实库是否提前推进，要看设备轨迹。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "先付每轮启动时间，再搬字节",
        "level": "beginner",
        "paragraphs": [
          "用 α 表示一轮固定启动时间，单位可以是秒或微秒，用 b 表示一条发送路径持续搬运有效载荷的字节数/秒。一轮传 d 字节的教学估算为 α＋d/b。要相加先统一单位。假定 α＝10 μs，b＝50 GB/s（十进制），传 1000 B 只需 0.02 μs 的搬运，一轮约 10.02 μs。",
          "设备标称的峰值给出特定方向、端口或聚合条件下的上界。本式里的 b 要和实际路径、单向口径、消息大小及并发匹配。若 b 来自包含启动时间的整次短消息吞吐，再加 α 就会重复计时；可用多种消息大小测斜率与固定项。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "环上发生多少传输",
        "level": "principles",
        "paragraphs": [
          "经典环形全归约可拆成 reduce-scatter 和 all-gather。均匀分片时，每阶段有 P−1 步，每步每卡发送约 S/P 字节；两阶段相加得到单卡发送量。它与所有卡发送量、单卡收发之和是三个不同口径。",
          "理解环形过程时先画四个节点，每节点只向其后继发送一片，同时从前驱接收一片。第一阶段边移动边合并，末尾每个节点掌握一份完整归约分片；第二阶段传播这些最终分片，让每人集齐全部。每跳的数据量、跳数和全网总量由此分别可见，不必把收发两方向重复记为同一负载。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ],
        "formula": {
          "tex": "D_{\\rm send}=2(P-1)S/P",
          "symbols": [
            "P 为参与卡数",
            "S 为每卡完整输入字节数",
            "D 为经典环形全归约每卡发送量"
          ],
          "assumptions": "均匀分片、无协议开销，未把接收字节再相加；实际库可选择其他算法。"
        }
      },
      {
        "title": "谁在等慢卡",
        "level": "principles",
        "paragraphs": [
          "集合操作需要通信组内各 rank 按相容顺序、类型与大小参与。某卡先做完本地矩阵也得等其他卡到达，时间线上看起来像通信慢。分别记录进入时刻和集合完成时刻，有助于发现上游计算不均衡。",
          "同一条链路若还承载专家分发或缓存转移，就不是集合操作独占。纯通信基准提供独占时的可达范围，模型运行中还可能遇到其他流和显存争用。对照可以先暂停旁路传输，观察集合区间缩短与否；若所有卡进入时刻差仍很大，应继续查上游，而不是直接归因于拥塞。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "重叠必须有独立工作",
        "level": "engineering",
        "paragraphs": [
          "通信和计算放在不同流可给硬件重叠机会，但消费者必须等结果就绪，两者也可能争抢显存带宽。画出能同时执行的矩阵块与通信分片，再用事件核实真正的关键路径；把两条事件长度相加会重复计时。",
          "设归约耗时 4 ms，同一时刻还有独立的输入整理耗时 3 ms；消费两个结果的下一层用 2 ms。若资源允许完全重叠，消费者从第 4 ms 开始，到第 6 ms 完成。若那 3 ms 整理也读取归约结果，就只能在第 4 ms 开始，最后到第 9 ms。重叠改变的是从起点通到终点的最长依赖链。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "排查链路与拓扑",
        "level": "engineering",
        "paragraphs": [
          "先在相同设备组和消息大小上做纯通信基线，再与实际模型层对齐。记录跨机路径、参与卡数、传输方向、并发通信和环境版本。若某个 rank 总比其他卡晚到，应先检查该卡负载和专家路由。",
          "检查通信挂起时先核对所有参与者的操作序列与张量契约。某一张卡因本地异常提前退出，其他卡仍进入下一次集合，就可能表现为全组超时。记录最后成功完成的集合编号、各卡下一步的元素数和类型，比盲目提高超时时限更能定位问题。故障后还应明确整组请求如何结束。"
        ],
        "evidence": [
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "同一对输入，四种收件方式",
        "steps": [
          "每小题重置，rank 0 有 [1,4]，rank 1 有 [3,2]。下面每行先写 rank 0 的最终缓冲，再写 rank 1 的。",
          "All-reduce，求和后两端分别拿 [4,6] 和 [4,6]。",
          "Reduce-scatter，按同样加法，每端负责一格，得到 [4] 和 [6]。",
          "All-gather，两份原值按源编号依次排，两端拿 [1,4,3,2] 和 [1,4,3,2]。",
          "All-to-all，各源的第 0 格给 0、第 1 格给 1，收件箱分别成 [1,3] 和 [4,2]。"
        ],
        "result": "任选一格查来历。例如全互送后 rank 1 的首格 4 来自 rank 0 的第二格，全程保留原值。"
      },
      {
        "title": "估经典环流量",
        "steps": [
          "4 个 rank 在逻辑环上同时发给后继。每个 rank 有 12 MiB 完整输入，等分 4 片，每片 3 MiB。以下只数有效载荷，数值示意可以用一个数代表整片。",
          "归约分散 3 轮，全收集再 3 轮。每轮每个 rank 发送 1 片，还从前驱接收 1 片。全组四条边可同时发，一条边上的接收就是上游发的那一份。",
          "假定各轮串行、每轮四条路径同时达到单向有效带宽 50 GB/s、启动固定 10 μs。3 MiB＝3145728 B，传一片用 62.91456 μs，加启动后每轮 72.91456 μs。忽略协议、争用和额外归约计算。"
        ],
        "result": "每卡发送 18 MiB，也接收 18 MiB；全组发送 72 MiB。六轮合计 0.43748736 ms，是给定链路条件下的模型估算。"
      },
      {
        "title": "照着六轮发送记录复算",
        "steps": [
          "把四行分别写在 rank 0 到 3 的纸上：[1,2,3,4]、[10,20,30,40]、[100,200,300,400]、[1000,2000,3000,4000]。列号为 0 到 3。环方向 0→1→2→3→0。每轮先记四个发送者的旧值，再同时送出，最后更新纸面。",
          "第 1 轮归约。按发送者顺序，发列 [3,0,1,2]，发值 [4,10,200,3000]。收者加自己同列的值。例如 rank 0 的列 2 得 3＋3000＝3003，rank 1 的列 3 得 40＋4＝44。",
          "第 2 轮归约。发列 [2,3,0,1]，发值 [3003,44,110,2200]。接收者在同列继续加，例如 rank 1 的列 2 得 30＋3003＝3033。",
          "第 3 轮归约。发列 [1,2,3,0]，发值 [2202,3033,444,1110]。rank 2 的列 2 得 300＋3033＝3333。每张纸恰好完成编号与自己相同的一列。",
          "第 4 轮收集。发列 [0,1,2,3]，发值 [1111,2222,3333,4444]。从现在起，每张纸用收到的最终值覆盖对应格。rank 0 收到 rank 3 的列 3，已有两个完成的坐标。",
          "第 5 轮收集。发列 [3,0,1,2]，发值 [4444,1111,2222,3333]。各卡把上一轮收到的格继续往下送；rank 0 又收到完成的列 2。",
          "第 6 轮收集。发列 [2,3,0,1]，发值 [3333,4444,1111,2222]。rank 0 补上列 1，其他 rank 也在这轮补齐最后一格。"
        ],
        "result": "四个 rank 都持有 [1111,2222,3333,4444]。任选一列从最初四张纸纵向求和，可以独立检查环上的结果。"
      },
      {
        "title": "拆开先到者的等待",
        "steps": [
          "设两端本地计算的结束时刻为 [1,4] ms，组内全员到齐后才开始传，传输固定为 2 ms，均用同一时间基准。先画两条本地计算线。",
          "在较晚的 4 ms 处画传输起点，6 ms 处画结果可用线。按 rank 顺序，从进入到可用各占 [5,2] ms。",
          "两端各减去实际传输的 2 ms，等同伴的时间分别为 [3,0] ms。若把本地计算换成同在 1 ms 就绪，两端都只用等传输。"
        ],
        "result": "同一轮传输只在关键路径上占 2 ms。从较早参与者单独看到的 5 ms 区间，不能推出链路用了 5 ms。"
      }
    ],
    "takeaways": [
      "先选目标布局再选集合原语",
      "小消息要计启动和轮数",
      "分清等待进入与实际传输"
    ],
    "pitfalls": [
      "把标称带宽直接当有效总吞吐",
      "全网流量和单卡发送量混用",
      "未核对各 rank 的调用顺序"
    ],
    "quizzes": [
      {
        "question": "人人需要所有原始分片依次拼接，应选什么？",
        "options": [
          "All-reduce 求和",
          "只做本地复制",
          "All-gather"
        ],
        "correct": 2,
        "explanation": "拼接保留所有分片原值，与逐元素归约的目标不同。"
      },
      {
        "question": "时间线上一张卡集合调用很长，能立刻证明网卡慢吗？",
        "options": [
          "应比较各卡进入时间和通信基线",
          "能，只看最长一条即可",
          "说明所有卡同时进入了"
        ],
        "correct": 0,
        "explanation": "较早到达的卡可能主要在等其他参与者，需剥离上游负载偏斜。"
      },
      {
        "question": "如果在收集阶段把收到的完整分片再加上本地旧的部分和，会怎样？",
        "options": [
          "相同贡献会被多算",
          "只会减少网络开销",
          "最终数组与全归约一致"
        ],
        "correct": 0,
        "explanation": "完整分片已经含四个 rank 对该列的所有贡献，收集阶段应使用收到的完成值覆盖对应位置。"
      }
    ],
    "labIds": [
      "tensor-parallel",
      "pd-transfer"
    ],
    "evidence": [
      {
        "sourceId": "nccl-docs",
        "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      },
      {
        "sourceId": "deepseek-v3",
        "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
      }
    ]
  },
  {
    "id": "moe",
    "index": 28,
    "moduleId": "distributed",
    "title": "专家选择如何变成跨卡流量",
    "kicker": "稀疏路由",
    "summary": "把每个词元按 top-k 分派到专家，跟踪打包、发送、分组矩阵乘和合并。区分激活参数、常驻参数与最忙专家的耗时。",
    "question": "每个词元只选少数专家，为什么部署仍可能需要很大的显存？",
    "prerequisites": [
      "parallelism",
      "communication"
    ],
    "objectives": [
      "统计每专家分配的 token-expert 对",
      "计算远程路由的有效载荷",
      "辨认热点、复制和容量策略的代价"
    ],
    "analogy": {
      "text": "综合门诊把每个病例送给少数专科再汇总意见，最忙的专科决定最后一批何时回来。",
      "limit": "路由选择由训练好的门控与实现策略决定，随意改派或丢弃分支可能改变模型输出。"
    },
    "sections": [
      {
        "title": "专家是一段带权重的计算",
        "level": "beginner",
        "paragraphs": [
          "前馈网络对每个位置的向量依次做矩阵变换和非线性变换，例如前面“线性投影再把负数改零”的组合；它本身不负责读取其他位置。普通前馈层让每个词元走同一组矩阵。混合专家（MoE）放置多组可以接收相同形状输入的前馈网络，每组叫一个专家。路由器读取当前词元的隐藏向量（到达本层时代表它的一串数字），给各专家打分，选择参与计算的几个。",
          "纸上只放两个专家。E0 在 rank 0，把输入每格乘 2；E1 在 rank 1，把输入每格乘 3。这两个简单函数代替真实的前馈网络，让你关注哪些数要过卡。真实服务要能访问路由器可能选到的权重，即使这一轮只有一个专家接到工作。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          }
        ]
      },
      {
        "title": "路由表需要保留词元的来处",
        "level": "beginner",
        "paragraphs": [
          "设 rank 0 现有词元甲，向量 [1,2]；rank 1 现有词元乙，向量 [3,1]。假定路由器选 top-2，即为每个词元选两个专家。把给 E0、E1 的合并权重依次写下来：甲为 0.25、0.75，乙为 0.5、0.5。它们是本题已给的数。",
          "在分发表里写四行，分别是甲→E0、甲→E1、乙→E0、乙→E1。每行记住源 rank、原词元位置、目的专家和权重。有些实现只在源端保存回填索引和权重。甲和乙若来自同一个请求，仍然是两个不同位置，各有自己的回填格。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "分发时，同卡的任务可留下",
        "level": "beginner",
        "paragraphs": [
          "把四行按目的卡分篮。rank 0 给 E0 留甲，向 rank 1 发甲给 E1；rank 1 给 E1 留乙，向 rank 0 发乙给 E0。每卡收到一份远程向量，也处理一份本地向量。实际实现可按目的地把若干条一次打包。",
          "在两张纸上分别算专家。E0 的甲是 [2,4]、乙是 [6,2]；E1 的甲是 [3,6]、乙是 [9,3]。此时按专家分组很方便做矩阵乘，但同一个词元的两份结果还分处两张卡。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "返回源位置，再乘权重相加",
        "level": "beginner",
        "paragraphs": [
          "沿分发路线反向走。E1 把甲的 [3,6] 送回 rank 0；E0 把乙的 [6,2] 送回 rank 1。甲按原来的权重得到 0.25×[2,4]＋0.75×[3,6]＝[2.75,5.5]。乙同理得 [7.5,2.5]。若把相同专家的不同词元直接相加，源位置就丢了。",
          "若每个数占 2 B，每个向量 4 B，本题共有两份远程分配。全组分发发送 8 B、返回再发 8 B。如果改成 top-1 且甲只选 E0、乙只选 E1，那么两份任务都在本地，远程有效载荷变为 0 B。批里专家越多并不自动意味着发送越多。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      },
      {
        "title": "跨卡才经过网络",
        "level": "principles",
        "paragraphs": [
          "本地专家的分配不经过远程链路，远程分配需要发送隐藏向量并返回专家输出。估计字节时使用实际远程分配数、隐藏维度和元素字节，加上元数据、对齐与可能的重复发送；聚合或同节点复用会改变真实流量。",
          "如果两个被选专家在同一远端设备，某些通信实现可以在设备粒度只传一次输入，目的端再复制到两个专家；另一种实现则按每个词元—专家对分别发送。估算时要注明按什么粒度发送，并列理论上可合并与实际已合并的负载。返回阶段的合并位置也影响回传字节。",
          "例如 DeepSeek-V2 的 MLA 对注意力历史状态使用低秩表示。在专家分发环节应另查发给专家的隐藏向量宽度。把压缩的缓存宽度代入这里的 h，会把两个算子中用途不同的张量混在同一张账单里。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          },
          {
            "sourceId": "deepseek-v2",
            "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
          }
        ],
        "formula": {
          "tex": "D_{\\rm payload}\\simeq 2N_{\\rm remote}hb",
          "symbols": [
            "N_remote 为远程分配对数",
            "h 为隐藏维",
            "b 为每元素字节",
            "D 为来回有效字节"
          ],
          "assumptions": "输入输出同宽同类型，每分配独立发回，无链路复用、填充与协议头。"
        }
      },
      {
        "title": "热点怎样拖慢所有人",
        "level": "principles",
        "paragraphs": [
          "平均每专家 Nk/E 不代表每位专家都收到这么多。当某张卡承载热门专家，它可能在其他卡完成后仍继续算，合并阶段也要等它。小批和偏斜还会使部分专家的矩阵太小，无法发挥高效吞吐。",
          "把平均值和极端值同时画出来。一批分派可能在专家层面分散，却因多个较热专家碰巧位于同一卡，导致设备层面失衡；也可能最大专家显眼但它所在卡其他专家几乎空闲。决定跨卡同步结束时刻的是每卡的总处理路径，因此平衡目标要明确在专家、设备还是节点层级。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          }
        ]
      },
      {
        "title": "容量策略影响结果",
        "level": "engineering",
        "paragraphs": [
          "设置每专家容量、增加热点副本、动态迁移或调整放置，各有内存和通信代价。达到容量时是排队、改派、丢弃还是按模型规则处理，必须明确并核验质量；不能把训练时的均衡目标当成每批严格均匀。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          }
        ]
      },
      {
        "title": "从路由轨迹排障",
        "level": "engineering",
        "paragraphs": [
          "每层记录各专家分配数、每卡总量、远程比例、分发与回传时长，并按批大小分桶。保持同一输入轨迹比较放置策略，若总通信少了但热点变大，最终尾延迟仍可能变差。检查 combine 权重归一方式与参考一致。",
          "评估热点副本时，记录复制一个专家要占多少权重内存、占用了多少原本可给 KV 的空间，以及路由器如何选副本。若负载变化快，某次有效的复制方案可能在下一波流量中失效。固定输入重放先测机制，再用随时间变化的分布测试稳定性，避免按一次理想均匀批次估计线上能力。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v3",
            "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
          },
          {
            "sourceId": "nccl-docs",
            "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "看平均掩盖的热点",
        "steps": [
          "4 个词元各选 2 位，4 个专家的实际分配数为 [4,2,1,1]。",
          "总量 8，平均每专家 2，最大 4。若每专家独占设备且每对等时，以最长队列收尾。"
        ],
        "result": "热点相对平均为 4/2＝2；只有 4 个词元却有 8 次专家调用。"
      },
      {
        "title": "分发与返回",
        "steps": [
          "8 个分配中 3 个在远程，隐藏宽 128，BF16，每向量 256 B。",
          "发送 3×256＝768 B，返回等宽结果再 768 B。"
        ],
        "result": "来回有效载荷 1536 B，元数据、共享专家和本地显存流量另计。"
      },
      {
        "title": "按两个信封找回甲",
        "steps": [
          "纸上输入甲 [1,2]，由 rank 0 持有。E0、E1 分别给出两倍、三倍输入。甲的两份任务中有 1 份跨卡；远端收到的是完整的两个坐标。",
          "E0 在本地返回 [2,4]，E1 跨卡返回 [3,6]。把两条回执按原位置甲放在一起。",
          "源端用 E0 权重 0.25 和 E1 权重 0.75；第一格是 0.5＋2.25，第二格是 1＋4.5。"
        ],
        "result": "甲的合并向量为 [2.75,5.5]；改变乙的路由不会改变这两条已指定的甲回执。"
      }
    ],
    "takeaways": [
      "稀疏激活不等于只需存活跃权重",
      "热点决定同步尾部",
      "保存位置映射并验证加权合并"
    ],
    "pitfalls": [
      "把词元数当专家调用数",
      "默认所有分派都跨机",
      "为提速任意丢弃超容量分支"
    ],
    "quizzes": [
      {
        "question": "top-2 的 7 个词元产生多少分配对？",
        "options": [
          "14",
          "7",
          "2"
        ],
        "correct": 0,
        "explanation": "每个词元独立产生两项专家工作，因此总数为 7×2。"
      },
      {
        "question": "两种放置平均专家负载相同，应该继续看什么？",
        "options": [
          "模型名字长度",
          "每卡最大负载和远程分发路径",
          "平均数相同即可认定同速"
        ],
        "correct": 1,
        "explanation": "同步阶段可能等待最慢卡，而且远程字节的路径也会不同。"
      },
      {
        "question": "四份专家分配中两份跨卡。每条向量 4 B，返回等宽，只计全组发送的有效载荷，来回共多少？",
        "options": [
          "8 B",
          "16 B",
          "32 B"
        ],
        "correct": 1,
        "explanation": "分发有两份远程向量共 8 B，返回再发送 8 B。接收端记录的是同一批传输。"
      }
    ],
    "labIds": [
      "moe-routing"
    ],
    "evidence": [
      {
        "sourceId": "deepseek-v3",
        "locator": "Architecture 与 Inference and Deployment · MoE 专家并行"
      },
      {
        "sourceId": "deepseek-v2",
        "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
      },
      {
        "sourceId": "nccl-docs",
        "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
      }
    ]
  },
  {
    "id": "pd-disaggregation",
    "index": 29,
    "moduleId": "distributed",
    "title": "分开服务首字和续字",
    "kicker": "预填充解码分离",
    "summary": "把预填充和解码放入不同资源池，用缓存交接连接两段。分析阶段隔离收益、传输时长、双重驻留与失败后的所有权。",
    "question": "省下混合执行的干扰，是否足以支付把长提示 KV 搬走的成本？",
    "prerequisites": [
      "prefill-decode",
      "communication"
    ],
    "objectives": [
      "枚举交接内容与兼容性约束",
      "比较传输时间和隔离收益",
      "设计缓存所有权和失败回退"
    ],
    "analogy": {
      "text": "厨房先备齐食材再交给专门的灶台，两站可分别扩容，交接距离决定运输成本。",
      "limit": "中间状态可能大于用户文本几个数量级，还存在分片、精度与设备异步完成条件。"
    },
    "sections": [
      {
        "title": "先标出第一个和第二个输出",
        "level": "beginner",
        "paragraphs": [
          "预填充端（P）一次处理提示里的已有位置。解码端（D）随后逐个处理新位置。设提示是 T0、T1、T2，本例规定 P 用最后位置的预测选出并发给用户第一个新词元 T3。此刻缓存里有 T0 到 T2 三个位置。T3 是输出，也是 D 接下来要处理的输入。",
          "若用户还要第二个新词元，D 需要读这段历史，让 T3 做一次前向、为 T3 建缓存，再根据新预测选出 T4。若只要一个输出且请求已结束，则可以省去这次续写交接。服务也能另行约定由 D 发首词元，做对照时要明确计时边界。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          }
        ]
      },
      {
        "title": "少了哪些数，D 就接不上",
        "level": "beginner",
        "paragraphs": [
          "一层注意力要用当前位置的查询向量和所有可见历史的键 K、值 V 做计算。键用于比较，值用于汇合历史信息。每层都有自己的 K、V；一个 KV 头是其中一组按位置存放的键和值。把每层、每个头、每个历史位置的两串数都列出来，组成请求的历史缓存。",
          "假设两端运行同一模型与版本，D 上没有可复用历史，且要直接续算、无需重跑提示。只有 T3 的编号或最后层的向量无法重建各层的历史，只有最后一个提示位置的 K、V 也缺前面两格。P 须交付所有层的完整前缀 KV，以及请求号、有效长度、位置、待处理的 T3 和续写需要的采样状态等。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          }
        ]
      },
      {
        "title": "给一个完整前缀开字节账单",
        "level": "beginner",
        "paragraphs": [
          "画一个玩具模型。2 层、每层 2 个 KV 头，每头的 K、V 都各有 2 个数。每个数用 2 B。对“某一层的某一头的某一位置”而言，是 2（K 与 V）×2（向量宽）×2 B＝8 B；该层两头共 16 B；两层共 32 B。",
          "历史有 T0、T1、T2，所以整个请求此时要交付 3×32＝96 B 的张量有效载荷。这份账不含页表、对齐、握手和网络协议头。T3 的 KV 未在这批 96 B 里；D 喂入 T3 并完成下一步后，再多 32 B。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "源卡和目标卡可能按不同方式摆放",
        "level": "beginner",
        "paragraphs": [
          "例如 P 把头 0 的全部历史放在第一张卡、头 1 放在第二张，D 却要把两个头放在同一张卡。给每个数标上“层号、位置、头号、K 或 V、分量号”。两张源卡各发三个位置、两层、一个头的 48 B，目标卡按这些标签写到自己的槽位。合起来仍是 96 B。",
          "若把两段原始内存首尾拼接，得到的物理次序可能是“先所有头 0 后所有头 1”，而 D 的内核可能按“每个位置下紧接两个头”取数。总字节正确仍会读错。重排、类型转换及块表映射要在消费前完成；若目标已有验证相容的前缀，实际需补发的部分可以更小。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "分池能省去什么，交接又加在哪里",
        "level": "beginner",
        "paragraphs": [
          "合设时，同一资源要给长提示做预填充，也要按时给已有请求续写。分成两个资源池可以隔离一部分干扰，也能分别安排两段的设备数。代价是交接要有链路、目标空间和调度；请求少时可能一个池空着，另一个仍在等。",
          "沿上面的 T3、T4 例子想一想。若 P 第 5 ms 发出 T3，随后搬缓存 3 ms，D 第 8 ms 才能开始，继续算 2 ms，于第 10 ms 发出 T4。首词元等待为 5 ms，首个续写间隔也为 5 ms。若只量到第 5 ms 就停表，用户等第二个词元的这笔代价会漏掉。以上是假设顺序执行的手算。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "传输不只算网络",
        "level": "principles",
        "paragraphs": [
          "先算实际需发送的缓存字节，再考虑是否已在 D 端命中、是否需转换布局、重排分片、暂存与握手。远程带宽以有效负载率口径估计；传输在两端可能同时占据显存，队列越长，双重驻留压力越大。",
          "还要分清进出链路的窗口。预填充可能在一段时间集中完成多条长提示，使大量 KV 同时进入传输队列。长期平均链路利用率看似不高，短时积压仍足以拖慢首字或第一续字间隔。算平均带宽后再回放到达簇，观察队列最老状态的等待和双端显存峰值。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ],
        "formula": {
          "tex": "t_{\\rm transfer}\\ge D/B_{\\rm eff}",
          "symbols": [
            "D 为实际移动的 KV 字节",
            "B_eff 为链路有效吞吐",
            "t 为传输时间"
          ],
          "assumptions": "连续搬运的教学下界，无额外启动、排队与布局转换；若重叠需按关键路径计算。"
        }
      },
      {
        "title": "何时可以重叠",
        "level": "principles",
        "paragraphs": [
          "部分层或块算完后若协议支持，可以提前发送，与后续预填充重叠。D 端消费第一步前仍必须满足相关层的依赖。不能直接把所有传输时间从服务总时长中扣掉，应画出最后到齐的关键块、握手及目标端排队。",
          "部分重叠可通过三个事件证实：某层最后一个缓存块就绪、该块传输完成、目标端第一次读取。若传输在源端提交很早但目标端直到全部层结束才允许开始消费，只能隐藏提交到最后到齐之间的一部分。用这些事件计算真正未隐藏的尾部，比简单减去一个理论带宽项可靠。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "容量由慢阶段决定",
        "level": "engineering",
        "paragraphs": [
          "稳态请求流量要能被 P、链路和 D 三者分别消化。若请求的平均输入很长，P 或链路可能先饱和；若输出很长，D 池更紧。根据长度联合分布与突发测试配置池比例，不能只按“机器各半”划分。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "交接失败的所有权",
        "level": "engineering",
        "paragraphs": [
          "为请求与传输代次设标识，确保 D 端确认数据可用之后 P 端才释放必要状态。重试不得重复提交同一已输出词元，取消时两端都要清理。先用单请求对齐合设与分设的输出，再测断开、超时和部分传输。",
          "灾难性重试常来自“已经发送”和“已经提交”混淆。若目标端收到部分块后中断，重新传输应有代次与块范围校验；若已向用户发首字，恢复还要知道这个词元已被采样并发送。可以用故障注入在不同阶段断开，逐条检查没有重复输出、没有漏位置且双方最终释放资源。"
        ],
        "evidence": [
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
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
        "title": "比较隔离是否划算",
        "steps": [
          "假设需转移 600 MB，链路有效 30 GB/s，十进制；先算搬运 0.6/30 s＝20 ms。",
          "另有握手 3 ms，完全不重叠；若分离省掉原干扰 15 ms。"
        ],
        "result": "净增加 20＋3−15＝8 ms；这次交接需要更多隔离收益才能持平。"
      },
      {
        "title": "三段吞吐上限",
        "steps": [
          "P 池可处理 12 请求/s，D 池可处理 9 请求/s，每请求转 0.5 GB，链路 4 GB/s。",
          "链路至多 4/0.5＝8 请求/s。取 P、D、链路三者最小。"
        ],
        "result": "理想总上限 8 请求/s；给 D 增卡而不改链路不会提高该上界。"
      },
      {
        "title": "从两张 P 卡交给一张 D 卡",
        "steps": [
          "输入 T0、T1、T2，P 已选出 T3。令缓存有 2 层、2 个头，每头的 K 和 V 各含 2 个元素，每元素 2 B。每个位置全模型为 2×2×2×2×2＝32 B。",
          "按头切分，每张 P 卡发送 48 B，计算是 3 位置×2 层×1 头×2 组×2 元素×2 B。D 将两头都写入对应层与位置的槽。",
          "假设目标先收到头 0 的 48 B，它仍缺整套头 1。两个头均到达且元数据就绪后，D 用 T3 推进一步，补出位置 3 的 32 B。"
        ],
        "result": "全前缀交接 96 B，解码后 128 B。此时已算 T3 的 KV，刚产生的 T4 尚无 KV。"
      }
    ],
    "takeaways": [
      "明示首词元由谁发出",
      "交接包含状态、格式与所有权",
      "链路也是一座有容量的服务站"
    ],
    "pitfalls": [
      "只用用户文本大小估传输",
      "把全部数据搬运都视为完全隐藏",
      "发送提交就释放源缓存"
    ],
    "quizzes": [
      {
        "question": "若首词元在 P 端已发出，交接慢最先可能出现在哪？",
        "options": [
          "请求发出之前",
          "第一与第二词元之间的停顿",
          "提示词元数变小"
        ],
        "correct": 1,
        "explanation": "首词元已经到客户端，D 端尚未拿到历史时不能继续正确解码。"
      },
      {
        "question": "为什么 D 端确认后再释放源状态？",
        "options": [
          "为了让所有状态永久双份保存",
          "确认能增加词表维度",
          "传输提交不代表目标已获完整可用数据"
        ],
        "correct": 2,
        "explanation": "异步传输、重排及失败重试都需要明确的数据生存期。"
      },
      {
        "question": "源端已发出第一个输出 T3；D 只收到两层模型最后一层的提示 KV，可以按原模型直接续算吗？",
        "options": [
          "可以，D 已知 T3 的编号",
          "仍缺第一层的提示 KV",
          "只需把最后一层的 KV 复制一份"
        ],
        "correct": 1,
        "explanation": "新位置在第一层注意力就会读取该层自己的前缀，必须补齐所缺状态或通过合法重算恢复。"
      }
    ],
    "labIds": [
      "pd-transfer",
      "kv-budget"
    ],
    "evidence": [
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "dynamo-docs",
        "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      }
    ]
  },
  {
    "id": "routing",
    "index": 30,
    "moduleId": "distributed",
    "title": "为请求选一台合适的副本",
    "kicker": "缓存感知路由",
    "summary": "给候选副本估算等待、未命中的前缀成本和传输。比较轮询、最短队列与缓存感知，并处理状态过期和热点反馈。",
    "question": "一个副本命中整段提示，另一个副本正空闲，该把请求发给谁？",
    "prerequisites": [
      "prefix-cache",
      "pd-disaggregation"
    ],
    "objectives": [
      "将排队与剩余工作换到同一时间单位",
      "辨认缓存位置和队列估计的时效",
      "检验热点路由对不同租户的影响"
    ],
    "analogy": {
      "text": "借书可以去手头已有资料的远柜台，也可以去没有资料却无需排队的近柜台。",
      "limit": "命中状态会驱逐，队列也会在作决定时变化，路由预测需要接受误差和反馈。"
    },
    "sections": [
      {
        "title": "先判可执行资格",
        "level": "beginner",
        "paragraphs": [
          "候选副本必须支持请求的模型修订、适配器（在基础模型上附加的一组专用参数）、输入模态（文字、图片等类型）、长度与资源约束。排除不兼容或未就绪的位置，再比较速度。若缓存隔离域不同（例如不同用户或团队规定的独立缓存空间），字面相同的前缀也不能作为可复用命中参与评分。",
          "同一模型名有时对应多个修订或不同精度服务。对只接受特定修订的请求，路由到另一版本虽然可能更快，却不满足输入契约。先用资格筛选得到候选集合，再计算等待成本，最后才应用亲和或随机分流策略。亲和指优先把有关联的请求放到同一副本，争取复用状态；它仍要服从可执行资格和等待目标。将三步日志分别保存，有助于区分“没有可服务副本”和“选错副本”。"
        ],
        "evidence": [
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          },
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "为什么队列长度不够",
        "level": "beginner",
        "paragraphs": [
          "排一条十万词元长提示可能比排十条很短工作更久，活跃解码还会占下一轮预算。路由可以用未完成预填充工作、解码负载及历史服务速度估计等待。估计的单位应是时间，便于与命中节约相加。",
          "纸上例子：卡 A 等待接入 1 条，还剩 30 ms 的工作；卡 B 有 3 条，各剩 2 ms。假设两边串行且新请求无命中优势，在 A 要等 30 ms，在 B 只等 6 ms。若 B 还须先跨机接收缓存，须把那段在关键路径上的等待也算进去。"
        ],
        "evidence": [
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "缓存可节约多少",
        "level": "principles",
        "paragraphs": [
          "将共同前缀转成该副本上真正就绪、允许复用的物理状态，再估算剩余后缀预填充。命中长度标成词元，排队标成毫秒，两者不能直接相减；需有按形状、负载测得或声明教学假设的时间模型。",
          "剩余计算可能与命中位置非线性相关。一条后缀虽短，仍可能在很长历史上执行注意力；同样十个未命中词元，对短前缀和超长前缀的时间未必完全相同。实际时间模型宜按前缀与后缀联合分桶；教学线性每词元成本可作起点，但需标明简化并用真实轨迹校准。"
        ],
        "evidence": [
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          },
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          }
        ],
        "formula": {
          "tex": "\\hat T_i=W_i+P_i+X_i",
          "symbols": [
            "W_i 为副本 i 预计等待",
            "P_i 为未命中工作耗时",
            "X_i 为派发或数据转移耗时"
          ],
          "assumptions": "简化串行首字评分，单位一致；解码目标与重叠需额外建模。"
        }
      },
      {
        "title": "状态过期与拥挤",
        "level": "principles",
        "paragraphs": [
          "路由器得到的缓存索引和队列往往有传播延迟。多个请求同时看到同一空闲副本，可能一起涌入造成热点。使用派发后的本地预估更新、资源预留或有限候选采样，再通过真实完成反馈校准预测偏差。",
          "评估过期信息时给每条状态增加采样时刻或代次。路由时能区分“刚确认的热块”和“很久前看见的热块”，也可对尚未确认到达的新工作先记一笔预测负载。若只在请求完成后更新，服务最忙期间恰好最久没有完成反馈，估计滞后就会放大短时拥挤。"
        ],
        "evidence": [
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          },
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          }
        ]
      },
      {
        "title": "亲和的边界",
        "level": "engineering",
        "paragraphs": [
          "多轮会话倾向返回同一副本以复用历史，但故障、驱逐或极大队列会削弱亲和收益。明确回退到其他副本时是重算、复制还是重新建会话。若有状态已向用户输出，重试必须处理重复内容和生成条件一致性。"
        ],
        "evidence": [
          {
            "sourceId": "dynamo-docs",
            "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
          },
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          }
        ]
      },
      {
        "title": "如何比较策略",
        "level": "engineering",
        "paragraphs": [
          "固定请求到达、长度、共享前缀和副本拓扑，按冷启动与稳态分别重放。并列报告全局达标吞吐、每副本命中与排队、最慢租户和网络字节。只提高命中率但拖长交互流量的首字，不能视为达到原目标。",
          "再考虑用户分布的公平性。热门组织的许多请求可因共享说明而总被送往少数热副本，其他租户的请求则集中在冷副本承受排队。全局命中率和均值可能改善，两类用户体验却分化。应按租户或服务等级记录达标率，并检验放宽亲和、扩散热点或限额后的真实取舍。"
        ],
        "evidence": [
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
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
        "title": "命中还是空闲",
        "steps": [
          "A 副本预计排队 40 ms，命中后还要算 6 ms；B 排队 5 ms，冷算需 24 ms，忽略传输差。",
          "A 首字估计 46 ms，B 为 29 ms，比较二者差值。"
        ],
        "result": "此例选 B 可望少等 17 ms；这是预测而非实测。"
      },
      {
        "title": "索引过期的代价",
        "steps": [
          "路由器认为 A 可省 30 ms，实际命中概率只有 0.5；命中失效只会回到冷算。",
          "期望节约 0.5×30＝15 ms。若 A 相对 B 多排队 18 ms。"
        ],
        "result": "按期望值 A 反而慢 3 ms，需把命中可靠性纳入模型。"
      }
    ],
    "takeaways": [
      "兼容性先于性能评分",
      "队列工作量比请求数更接近耗时",
      "用全局服务目标约束缓存亲和"
    ],
    "pitfalls": [
      "用命中词元直接减等待毫秒",
      "假设缓存索引永不过期",
      "只看整体均值忽略热租户"
    ],
    "quizzes": [
      {
        "question": "缓存最多的副本额外排队 50 ms，预计仅省 20 ms，如何解释？",
        "options": [
          "一定优先命中最多处",
          "预计快 70 ms",
          "其他条件相同则预计慢 30 ms"
        ],
        "correct": 2,
        "explanation": "将排队增量与节约的计算时间换到同一单位，即可比较净代价。"
      },
      {
        "question": "多个请求同时冲向刚空闲副本时，首先检验哪种机制？",
        "options": [
          "派发后负载信息更新是否滞后",
          "词表排序规则",
          "采样温度是否为零"
        ],
        "correct": 0,
        "explanation": "共享过期视图会使独立路由选择相同目标，派发反馈关系到热点形成。"
      }
    ],
    "labIds": [
      "prefix-cache",
      "pd-transfer",
      "fairness"
    ],
    "evidence": [
      {
        "sourceId": "preble",
        "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
      },
      {
        "sourceId": "dynamo-docs",
        "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "sglang",
        "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
      }
    ]
  }
]
