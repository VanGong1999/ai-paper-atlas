import type { Lesson } from '../types.ts'

export const foundationsLessons: Lesson[] = [
  {
    "id": "infra",
    "index": 1,
    "moduleId": "foundations",
    "title": "一条回答需要哪些机器协作",
    "kicker": "服务边界",
    "summary": "当聊天框出现第一个字，负责通用程序的 CPU、网络、擅长并行数值计算的 GPU 和安排工作顺序的调度器已经交接了数次。用一份请求账本辨认时间、空间与责任边界。",
    "question": "为什么两台装着相同模型的服务器，用户等待时间仍会不同？",
    "prerequisites": [],
    "objectives": [
      "画出请求从客户端到模型再返回的路径",
      "把固定开销与随输入、输出变化的开销分开",
      "识别排队、计算和传输的不同证据"
    ],
    "analogy": {
      "text": "餐厅接单、备菜、出菜、送餐分别有人负责，顾客的等待覆盖整条路径。",
      "limit": "多条请求会在 GPU 上合批，同一段工作可以同时服务多人，不能把设备时间逐单累加。"
    },
    "sections": [
      {
        "title": "先把一次服务围起来",
        "level": "beginner",
        "paragraphs": [
          "你在手机里敲下一句话，点击“发送”。手机是客户端，接收这句话并送回回答的程序是服务端。AI Infra 就是让模型能被加载、运行、接收多人请求并稳定交付结果的基础设施。模型是一套带有许多学好数字的计算步骤，这些固定数字叫权重。推理指用这套步骤处理新输入。模型实例指一份已经装载好、能接活的模型。CPU 可以先理解为运行入口与管理程序的通用处理器；GPU 是能让大量数字并行参与运算的处理器，常见形态是显卡。显存是 GPU 存放数字的工作空间，容量可以用字节来数。",
          "从用户点击发送开始，到最后一段有效输出到达为止，画两条竖线。线内包括连接、读懂请求格式、把文字切成片段并换成编号、排队、模型执行和回传。切出的片段叫词元（Token），把文字变成这些编号叫分词；一个词元不一定是一个汉字。选这个边界是因为它直接对应用户体验；只在模型函数两侧打点，得到的是其中一段时间。",
          "试着跟踪一句“帮我改短这段话”。客户端拥有原文和连接，入口拥有经过校验的消息，模型实例拥有权重，调度器记录谁在等待、谁正在计算。运行过的请求还可能保留前面步骤的中间结果，后面继续用。模型从输入数字一路算到候选输出的过程叫一次前向计算。即使这句请求只需生成一个句号，也要经过入口和首轮前向。这个极短请求可以当作对照，帮助估计哪些工作每次提交几乎都要付出。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "数据和控制各走哪条路",
        "level": "beginner",
        "paragraphs": [
          "数据路径搬运消息、词元编号、模型内部的数字表和分批送回的结果。多条请求在同一时段已经开始但尚未全部结束，叫并发；不要求它们每一刻都同时占着 GPU。把几条请求放进同一次模型计算叫合批。控制路径决定某个请求进哪批、要不要等空位、达到什么条件停止。一次“安排工作→计算→更新状态”的轮次叫迭代，下一轮可以换一批请求。模型权重通常在实例启动时就加载好。若每次请求都重新装载，测到的主要是从未准备好到可以接单的冷启动，而非已就绪模型处理一次请求的时间。计时单位中，1 秒（s）＝1000 毫秒（ms），1 ms＝1000 微秒（μs）。"
        ],
        "evidence": [
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "自回归产生串行依赖",
        "level": "principles",
        "paragraphs": [
          "给定提示，模型为下一个位置算出一组分数。采样器选出的编号又成为下一轮输入，因此单条普通解码链上的后一步需要先知道前一步。两条不同请求通常没有这条依赖，服务可以合并其当前步骤，提高设备利用率。",
          "把两个用户的时间线画在同一张纸上。A 的下一个词元依赖 A 上一步选出的编号，却通常不依赖 B 的编号；两者可以成为同一矩阵的两行。若暂停 B 后 A 仍变慢，有一种解释是共享同一轮的工作形状发生变化。验证时要记录当轮活跃数以及 A 自己的上下文长度。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "时间只沿依赖链累加",
        "level": "principles",
        "paragraphs": [
          "把阶段画成有向图。两项有依赖就首尾相接，两项独立且资源允许就可能重叠。端到端完成时间取最后一个必要事件结束的时刻。逐项相加仅适用于严格串行的区段，排队与等待同步要在图里有自己的位置。",
          "在服务端之外还有客户端的“完成”契约。代码助手可能在收到第一个完整补全片段时就可展示，结构化调用却要等闭合括号并通过解析。相同的词元时间线会对应不同的任务完成时刻。画图时在末尾加上真正的业务可用事件，便能看出优化首字是否解决了使用者的等待。"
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
        ],
        "formula": {
          "tex": "T_{\\rm serial}=\\sum_i (t_{i,\\rm end}-t_{i,\\rm start})",
          "symbols": [
            "T 为串行路径时长",
            "t 为同一时钟上的阶段起止时间"
          ],
          "assumptions": "阶段互不重叠且完整覆盖测量区间；异步路径需使用事件依赖图。"
        }
      },
      {
        "title": "给观测点加名字",
        "level": "engineering",
        "paragraphs": [
          "客户端记录发送、首个内容和完成；服务端记录入队、调度、第一轮结束与释放。给同一请求带一个标识，利用同一时钟内的差值比对阶段。两台机器时钟未对齐时，先分别计算区间，跨机时间戳直接相减可能得到负延迟。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "先定位可改变的开销",
        "level": "engineering",
        "paragraphs": [
          "在相同输入长度、输出上限与缓存状态下，依次比较空载单请求、并发请求和持续到达流量。只有高负载变慢时，先查队列和活跃批。单请求也慢时，再区分模型初始化、实际计算和输出缓冲，避免盲目增加副本。",
          "给诊断写下可推翻的预测。若等待主要在排队，把同一条提示放入空闲实例应明显缩短入队到调度的间隔，而调度后的首轮时间应相近。若这两点没有出现，就要检查缓存状态或输入预处理。保留两次实验的实际编号长度与停止原因，使比较不会被文本变化悄悄替换。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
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
        "title": "拆解首个输出",
        "steps": [
          "教学时间线中，请求在 0 ms 发出，8 ms 入队，32 ms 获调度，70 ms 算完，78 ms 客户端收到内容。",
          "入队前 8 ms，排队 32−8＝24 ms，模型阶段 70−32＝38 ms，回传 8 ms。"
        ],
        "result": "首字等待 78 ms；模型阶段从 38 减到 19 ms 时，总等待为 8＋24＋19＋8＝59 ms。"
      },
      {
        "title": "辨认重叠",
        "steps": [
          "输入已就绪后，两条独立准备分支分别耗时 6 ms 和 10 ms，共同结束后才启动 20 ms 计算。",
          "绘图让两分支同时从 0 开始，共同结束时取较大的那个数，写成 max(6,10)＝10 ms，max 的意思就是“取最大值”。"
        ],
        "result": "实际流逝 10＋20＝30 ms；两路准备各做 6、10 ms，再计算 20 ms，合计工作量为 36 ms。并行时工作量与实际等待不是同一个数。"
      }
    ],
    "takeaways": [
      "先选计时边界再解释延迟",
      "模型工作可按迭代在请求间共享",
      "排队耗时需要独立的入队和调度事件"
    ],
    "pitfalls": [
      "把每次请求当作一次权重加载",
      "直接相减两台未校时机器的时钟",
      "把并行阶段长度全部相加"
    ],
    "quizzes": [
      {
        "question": "同一模型只在并发时首字变慢，先补哪个观测点？",
        "options": [
          "模型文件修改时间",
          "入队和获调度时刻",
          "词表大小"
        ],
        "correct": 1,
        "explanation": "两个时刻之差直接检验排队假设，并发本身不能证明模型计算变慢。"
      },
      {
        "question": "两条独立准备任务均须完成才能执行模型，何时可开始？",
        "options": [
          "第一条结束时",
          "两条耗时之和以后",
          "较慢分支完成后"
        ],
        "correct": 2,
        "explanation": "若有资源并发执行，汇合点取两条完成时间的最大值。"
      }
    ],
    "labIds": [
      "lifecycle",
      "metrics"
    ],
    "evidence": [
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "orca",
        "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
      },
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
    "id": "request",
    "index": 2,
    "moduleId": "foundations",
    "title": "沿着一个请求走一圈",
    "kicker": "生命周期",
    "summary": "跟踪一条聊天请求怎样获得资源、产出词元、停止并释放状态。把首词元的采样位置和后续解码的输入对齐。",
    "question": "已经生成最后一个字的请求，为什么有时仍占显存？",
    "prerequisites": [
      "infra"
    ],
    "objectives": [
      "区分排队、运行与完成状态",
      "解释首个输出从哪里来",
      "说明取消时资源何时可安全回收"
    ],
    "analogy": {
      "text": "取号就诊时，排队号码、诊室床位和病历分别代表等待资格、执行资源与持续状态。",
      "limit": "GPU 的一轮执行可能同时为多个号码推进，各自能在不同轮次结束。"
    },
    "sections": [
      {
        "title": "从消息到可运行对象",
        "level": "beginner",
        "paragraphs": [
          "聊天模板是把角色与正文排成模型约定格式的规则。教学格式可写成“[用户]茶很好喝[助手]”；括号标记帮助模型区分谁说话，真实模板由模型规定。入口套好模板，再分词得到一串整数编号。调度对象还携带请求标识、最大生成长度、选择下一个编号的规则以及取消标记。选候选分数最高者叫贪心选择；按候选概率随机抽取叫采样。采样参数约束这个选择过程，不是额外的输入文字。上下文是在一次生成中可供模型使用的前文，服务通常给输入与待生成输出设置总位置上限。先检查输入能否放入服务的上下文上限，后续分配才能遵守同一长度契约。",
          "一个请求可以先在网关获得业务标识，再在引擎内部拆为多个生成序列。每条序列可能有自己的输出上限与状态，最后对外仍属于同一次调用。因此计数时要写明对象是一次对外接口请求、一条正在生成的模型序列，还是一轮从输入到输出的前向计算。迭代是安排工作、计算、更新状态的一轮过程。若一次调用要求两个候选，按请求数估算缓存会少算一部分分叉。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "首个词元来自哪里",
        "level": "beginner",
        "paragraphs": [
          "假设提示已经变成三个编号。模型把每个编号换成一行数，逐层更新这三行。层是模型里前后相接的一道计算步骤，上一道的结果会送进下一道。每一层允许第三行读取前三行、第二行读取前两行、第一行只读自己。因此三行虽然一起送入模型，各行参考的历史仍不同。一起处理已有提示的阶段叫预填充（Prefill）；把刚选出的编号喂回、继续预测下一个的阶段叫解码（Decode）。",
          "最后一层的第三行要回答“这段提示之后接哪个编号”。输出层给每个候选编号一个分数。若规则是取最高分，三个候选的分数为 [1, 5, 2]，就选第二个候选。此刻服务已经能把选出的编号交给客户端。要给第二个输出打分，才需要把刚选出的编号作为新输入。这一先后顺序也决定缓存中的位置数。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "结束了，谁还在用历史记录",
        "level": "beginner",
        "paragraphs": [
          "结束条件可以是已产生指定数量的输出、选中了约定的停止编号，或调用方取消。发送完最后一个编号与设备不再访问历史，是两个不同事件。取消可以先阻止下一轮继续安排；本轮已经提交的计算仍需等到安全边界。",
          "为了管理空间，系统可把保存的历史分成若干块，一块就是一段存储空间；详细寻址在分页章再学。一块若被 A、B 同时读取，管理器用引用计数 2 记下两位使用者。A 退出后变为 1，B 仍需要它；只有计数归零且设备不再读写，才可交还空间。下方取消算例只用这条规则。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "为什么要保存状态",
        "level": "principles",
        "paragraphs": [
          "模型每层的历史键和值只依赖已知前缀。后续解码保留它们，避免重新投影同一历史，但当前查询仍要读取相关历史。请求对象持有逻辑地址，缓存管理器保留物理块；不同请求一同执行时，二者的对应关系要保持清楚。",
          "检查一条三词元提示时，可以给每层缓存格子画上位置零、一、二。预填充填满这三个格子并给出首个候选；即使候选立刻发出，位置三的格子也要等下一次前向。这个区别关系到跨阶段交接：应传“已写到哪里”和“待处理的词元”，否则接收端会重复处理或跳过一步。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          },
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          }
        ]
      },
      {
        "title": "一轮更新哪些计数",
        "level": "principles",
        "paragraphs": [
          "本轮开始先选出可执行请求，模型返回每条序列的下一候选，采样器更新已生成数并检查停止。最后一个已发送词元可能尚未作为下一轮输入写入 KV。记录缓存长度时应注明是在模型前向后，还是下一次输入加入后。",
          "有些终止条件在采样后只需查看最后编号，有些需要先把多枚编号拼成文本再匹配。若停止串是两个字符，恰好分布在两个输出块里，逐块各自匹配会漏掉。为了既不展示多余字符又保持流畅，可以保留尚不能确认的短后缀，并明确这一等待是否计入首内容时延。"
        ],
        "evidence": [
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ],
        "formula": {
          "tex": "N_{\\rm forward}=1+(G-1)",
          "symbols": [
            "G 为实际生成词元数",
            "N 为该请求参与的前向轮数"
          ],
          "assumptions": "G≥1，提示整段预填充、普通逐词元解码，无重算、投机或分块。"
        }
      },
      {
        "title": "停止有多种原因",
        "level": "engineering",
        "paragraphs": [
          "达到输出上限、生成结束标志、匹配停止字符串、用户断开都能结束服务。应记录终止原因与实际完成长度；若结束标记会被显示层过滤，用户文本长度和模型生成数会不同。停止串跨多个块时要保留匹配边界。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "sglang-docs",
            "locator": "SGLang 文档 · Server Arguments、Serving 与 Benchmark"
          }
        ]
      },
      {
        "title": "释放与取消竞态",
        "level": "engineering",
        "paragraphs": [
          "浏览器断流仅说明连接结束。引擎要接收取消事件，阻止下一轮调度，并等已发出的设备操作结束后才能回收独占资源。共享前缀还可能被其他请求引用。用取消计数、活跃数及空闲块回升验证这一过程。",
          "做一次可核验的取消演练：让 A 和 B 共用提示，等两者开始输出时只取消 A，继续接收 B。记录取消前后空闲块数、B 的输出及 A 后续获调度次数。若两者一起停止，问题可能在连接与请求标识的绑定；若 B 输出改变，则优先检查共享块是否被 A 的释放或覆写破坏。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "数前向轮次",
        "steps": [
          "提示含 5 个词元，要求生成 4 个，普通预填充输出第 1 个。",
          "随后把第 1、2、3 个新词元分别喂入 3 轮解码；第 4 个生成后立即结束。"
        ],
        "result": "共 4 轮前向，实际进入前向的输入位置共 5＋3＝8 个。"
      },
      {
        "title": "取消后的物理块",
        "steps": [
          "请求 A 持有 3 个块，其中第 1 块与 B 共享。A 在某轮计算中途取消。",
          "等设备完成，A 放弃全部引用；共享块引用数从 2 变为 1，独占两块从 1 变为 0。"
        ],
        "result": "可立刻回池 2 块，另 1 块要等 B 也放弃引用。"
      }
    ],
    "takeaways": [
      "分别记录模型输出数与显示字符",
      "每轮都有明确的调度和停止边界",
      "最后引用释放且设备完成才可回收"
    ],
    "pitfalls": [
      "把首词元再算一遍才发送",
      "把浏览器关闭等同于缓存已回收",
      "认为缓存长度总等于提示加已发出词元数"
    ],
    "quizzes": [
      {
        "question": "提示一次算完并只生成一个词元，需要几轮常规解码前向？",
        "options": [
          "一轮才能看见词表分数",
          "与提示长度相同",
          "零轮，预填充已给出首个分数"
        ],
        "correct": 2,
        "explanation": "提示最后有效位置的输出已可用于采样，立即终止时无需再喂回该词元。"
      },
      {
        "question": "共享块还有别的读者，当前请求取消后怎样处理？",
        "options": [
          "减掉当前引用并保留块",
          "立即覆写原块",
          "清空所有请求的缓存"
        ],
        "correct": 0,
        "explanation": "其他请求的逻辑地址仍指向该物理内存，覆写会破坏其历史。"
      }
    ],
    "labIds": [
      "lifecycle"
    ],
    "evidence": [
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "orca",
        "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "sglang-docs",
        "locator": "SGLang 文档 · Server Arguments、Serving 与 Benchmark"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      }
    ]
  },
  {
    "id": "tokens",
    "index": 3,
    "moduleId": "foundations",
    "title": "文字怎样变成词元",
    "kicker": "分词与模板",
    "summary": "字符串长度无法直接预测计算预算。跟随模板、字节编码、词表与采样，解释同一句话在不同模型上的输入长度差异。",
    "question": "相同的聊天正文，为什么换个模板就可能使缓存命中消失？",
    "prerequisites": [
      "request"
    ],
    "objectives": [
      "从模型实际输入推导长度预算",
      "识别特殊词元和显示字符的区别",
      "判断哪些前缀可以共享"
    ],
    "analogy": {
      "text": "词表像一套允许不同长度印章的字典，一枚印章可以盖多个字母。",
      "limit": "分词规则和上下文决定切分，不能按最长中文词或固定字数手动断词。"
    },
    "sections": [
      {
        "title": "先把一句话写成编号",
        "level": "beginner",
        "paragraphs": [
          "词元（token）是分词器一次交给模型的一个单位。用自定的教学词表切“茶很好喝”：“茶”编号 7，“很”编号 4，“好喝”编号 9。这句话有四个汉字、三个词元，模型读入的顺序是 [7, 4, 9]。位置从 0 开始数，位置 2 上放的是编号 9。这张词表仅用于演算，真实模型有自己的词表和切分规则。",
          "用户看见的是消息正文，模型收到的可能还有系统提示、角色标记、轮次分隔符与生成起始标记。算长度时应用部署使用的同一模板和分词器，并保存修订版本。一个看似空白的空格也可能改变编号序列。",
          "观察一次分词时，先打印每个编号代表的片段，再比较把相同文字放在句首和带空格的句中时会怎样。不同切分仍可能解码出相同文字；反方向从屏幕文字重建原始编号却未必唯一。因此要重放模型条件，最可靠的输入是固定版本处理器生成的实际编号，连同模板一起保存。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          }
        ]
      },
      {
        "title": "编号本身没有大小含义",
        "level": "beginner",
        "paragraphs": [
          "编号用来找表格中的一行。假设教学嵌入表里第 7 号这一行写着 [1, 0]，第 4 号写 [0, 1]，第 9 号写 [1, 1]。读入 [7, 4, 9] 得到三行，每行两个数。有序的一行数叫向量，查出这一行的操作叫嵌入查表。两个整数 7 和 9 的差值不能用来衡量两个词的关系。反过来，若输入 [7, 7]，同一行起始数字要放到两个位置，后续计算还会各自结合位置和前文。",
          "分词器把输入片段映射到离散编号，模型以编号查嵌入表。两枚编号相邻不能说明语义相近。屏幕上的一个字形可能组合多个字符编号（Unicode 码位，它与模型词表编号不是一套表）或被拆成多个字节片段，也可能多个字符合成一个词元，换语种时比例会改变。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "同一个“解码”词，先分清两种动作",
        "level": "beginner",
        "paragraphs": [
          "把词元编号变回文字叫分词器解码；模型继续生成下一个编号的计算阶段也常叫 Decode。本课前者处理“编号如何显示”，后者处理“编号如何生成”，不要把它们当作同一步。",
          "模型选中的编号可能是特殊标记，或只是一个字符所需字节的一部分，因此这次传回的内容暂时不形成可显示文字。UTF-8 是把字符写成字节的编码规则，一个字符可以占多个字节；等后续字节齐备再显示，比按每个词元强行画一个字更可靠。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          }
        ]
      },
      {
        "title": "预算先预留输出",
        "level": "principles",
        "paragraphs": [
          "若实现支持长度为 C 的窗口，提交 I 个实际输入并申请最多 G 个生成位置，需要按服务的长度契约检查 I 和 G。有些部署拒绝越界，有些会截断；保留了系统角色却切掉问题末尾，会得到形式合法而语义错误的输入。",
          "长度预算还可能影响业务约束。若用户给了两份文档并要求比较，直接截去最旧的一半可能完整丢掉第一份。比起静默截断，应按应用约定分配系统说明、问题及各文档预算，记录究竟保留哪些材料，并用需要同时引用两份文档的测试验证修改后的输入是否仍能回答。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          },
          {
            "sourceId": "qwen3",
            "locator": "Architecture 与 Evaluation · Thinking Mode 和 Inference"
          }
        ],
        "formula": {
          "tex": "G_{\\max}=C-I",
          "symbols": [
            "C 为服务上下文上限",
            "I 为实际模板化后的输入长度",
            "G 为可申请的输出长度"
          ],
          "assumptions": "按输入与输出总长限制的服务，无滑窗截断，特殊标记已计入。"
        }
      },
      {
        "title": "从分数到编号",
        "level": "principles",
        "paragraphs": [
          "输出层产生与词表一样多的实数分数。贪心选择分数最大的编号；随机采样还受温度和候选截断影响。用户看到字之前通常还要解码编号并处理特殊标记。逐块解码若遇到未完成的字节序列，应等待后续内容再展示。",
          "词表分数本身也会受到模板形式影响。即使正文、温度和随机种子一样，少一个表示“轮到助手”的标记，模型可能继续扮演提问者。遇到不同引擎答案差别大时，先逐位置比对提示编号和末尾特殊标记，再比首个位置的分数，能避免把模板问题误判为量化数值偏差。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "可共享的范围",
        "level": "engineering",
        "paragraphs": [
          "缓存匹配按共同的实际词元前缀寻找。把动态日期放在系统提示开头，会使后面的相同说明无法作为连续前缀复用。把稳定材料移到前面之前，先验证模板约束与任务效果，并核对模型、适配器与位置配置相容。"
        ],
        "evidence": [
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "制作长度画像",
        "level": "engineering",
        "paragraphs": [
          "抽取真实流量时可仅保存脱敏的输入输出长度、模板版本和语种分桶。按中位数及尾部长短建立样本，不宜用“平均每汉字若干词元”代替。分别记录停止上限与实际输出，生成提前结束会改变负载和成本。",
          "给压测分桶时用联合长度。短问题接长篇解释与长文档提取一个数字，可能具有相同输入加输出之和，却分别偏重解码和预填充。如果只保留总长，就不能重放这类服务差异。保留输入长度、请求的输出上限、实际输出长度及提前终止比例，才能说明流量在测试期间真的一致。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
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
        "title": "给回答留下空间",
        "steps": [
          "某部署总长 2048，系统与角色标记占 148，用户正文分出 1400 个词元。",
          "实际输入 148＋1400＝1548，剩余 2048−1548＝500 个位置。"
        ],
        "result": "允许上限 500；申请 600 会超出 100，需要缩短输入或降低输出上限。"
      },
      {
        "title": "算共同前缀",
        "steps": [
          "教学编号 A＝[8,7,2,9,4]，B＝[8,7,3,9,4]，块大小 2。",
          "逐项比较，前两项相同，第 3 项分叉。后面相同的 9、4 已有不同历史。"
        ],
        "result": "在按整块复用的实现里可命中 1 块即 2 个词元。"
      }
    ],
    "takeaways": [
      "缓存依据实际输入编号",
      "上下文预算包含模板开销",
      "相同文本可以对应不同输出采样"
    ],
    "pitfalls": [
      "拿字符串字符数当词元数",
      "跳过角色标记计数",
      "因后缀相同就共享历史状态"
    ],
    "quizzes": [
      {
        "question": "两个请求正文相同，系统提示不同，先检查什么？",
        "options": [
          "模板化后的共同词元前缀",
          "正文的 UTF-8 字节总数",
          "输出上限是否一样"
        ],
        "correct": 0,
        "explanation": "历史状态依赖从起点到当前位置的上下文，必须对齐真实前缀。"
      },
      {
        "question": "为什么一次网络块可能解码为空字符串？",
        "options": [
          "GPU 没有做前向计算",
          "特殊标记或不完整字节尚未形成可见文本",
          "每个词元必须对应一个汉字"
        ],
        "correct": 1,
        "explanation": "模型编号、字节拼接和用户可见字符分属不同的表示层。"
      }
    ],
    "labIds": [
      "lifecycle",
      "prefix-cache"
    ],
    "evidence": [
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "sglang",
        "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
      },
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "qwen3",
        "locator": "Architecture 与 Evaluation · Thinking Mode 和 Inference"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  },
  {
    "id": "tensors",
    "index": 4,
    "moduleId": "foundations",
    "title": "用形状读懂模型",
    "kicker": "轴、类型与布局",
    "summary": "借助一个小型注意力层，沿着查表、投影、注意力和词表输出核对每一维。估算逻辑大小时还要确认数据布局与精度。",
    "question": "形状完全一样的两个张量，为什么一个访问连续、另一个却要跳着读？",
    "prerequisites": [
      "tokens"
    ],
    "objectives": [
      "追踪批、序列、头和特征轴",
      "从形状与类型计算逻辑字节",
      "区别视图、连续副本和填充"
    ],
    "analogy": {
      "text": "表格的行列像张量的轴；在一批书里还可以加入书号和页号。",
      "limit": "张量的存储顺序由步长决定，交换两个轴名未必会物理搬动数字。"
    },
    "sections": [
      {
        "title": "先辨认每条轴",
        "level": "beginner",
        "paragraphs": [
          "把三行向量 [1, 0]、[0, 1]、[1, 1] 叠起来，会得到一个三行两列的表，叫矩阵。按一个或多个方向编号取数的数组统称张量。形状记录每个方向有多少项，这里的 [3, 2] 表示三个位置，每个位置有两个数，共 3×2＝6 个数。若把整张表放进一个批次，形状写为 [1, 3, 2]。前面的 1 表示这批只有一条请求。",
          "输入编号常写作 [B,T]，B 是请求数，T 是批内长度。查表后每个编号换成 D 个数，形状变成 [B,T,D]。真实服务可把变长请求打包为一条有效位置轴，同时保存每条序列的起止偏移，便于后续隔离。",
          "把单个元素念出来能防止轴混乱。另看一张至少有两条请求、每条至少三个位置、每位置至少四个数的表。X[1,2,3] 用从 0 起的下标，表示第二条请求、第三个位置、第四个通道的数；通道在这里就是向量的一个分量。这不是对前面 [1,3,2] 小表的合法访问。若将 [B,T,D] 变成 [B×T,D]，下一节要算的投影仍逐行处理，之后让本行读取其他可见位置的注意力却必须知道请求边界。失去这个索引信息时，形状即使合法，数值也可能混入相邻请求。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "投影和拆头",
        "level": "beginner",
        "paragraphs": [
          "投影是按同一组学到的系数，把每行输入换成一行新数字。可以手算一行：规定输入 [a, b] 变为 [a＋2b, 2a＋b]，这相当于右乘两行分别为 [1, 2]、[2, 1] 的矩阵。代入 [1, 0] 得到 [1, 2]，代入 [0, 1] 得到 [2, 1]，代入 [1, 1] 得到 [3, 3]。运算只用到本行输入，三行可以并排算。",
          "注意力让一个位置参考其他可见位置。它用三套投影分别得到查询 Q（此刻找什么）、键 K（如何匹配这个位置）、值 V（匹配后取回哪些数）。一个注意力头是一组这样的匹配与加权计算。同一层可做多组，再把各组结果合起来。举例说，查询投影产生四个数 [a, b, c, d]，按两个头各取两个数，就得到头 0 的 [a, b] 和头 1 的 [c, d]。维数就是一个头里数的个数，此处为 2。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          }
        ]
      },
      {
        "title": "元素数怎样换成字节",
        "level": "beginner",
        "paragraphs": [
          "激活指模型处理当前输入时产生的中间数字，例如上节投影的三行结果；它不同于长期固定的权重。“BF16”“FP16”“FP32”是存一个数的格式名。本章先只用它们的存储宽度，数值范围到精度章再算。",
          "一位 bit 只能是 0 或 1，8 bit＝1 字节 B。BF16 和 FP16 各为 16 bit，所以每元素 2 B；FP32 为 32 bit，每元素 4 B。先把形状各轴长度相乘数元素，再乘每元素字节。1024 B＝1 KiB，1024 KiB＝1 MiB；不要把 16 bit 当成 16 B。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "形状变了，数字未必搬了",
        "level": "beginner",
        "paragraphs": [
          "把 [[1,2,3],[4,5,6]] 按行存成 [1,2,3,4,5,6]。原表形状 [2,3]，从一个元素走到下一行同列跨 3 格，走到同一行下一列跨 1 格。这两个跨距叫步长，这里按元素计为 [3,1]。",
          "转置是把原来的行列交换，看到 [[1,4],[2,5],[3,6]]，形状变成 [3,2]。如果只改索引规则而未复制数据，就称为同一存储的视图，步长变成 [1,3]。若另写出连续数组 [1,4,2,5,3,6]，才新占一份存储。形状乘积能算一张表有几个数，却不能单独证明新增分配了多少内存。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "由形状转成字节",
        "level": "principles",
        "paragraphs": [
          "先求元素个数，再乘每元素所占字节。FP16 和 BF16 都占两个字节，INT4 理想紧密打包时每字节放两个码。实际分配还可能包含步长间隙、对齐、尺度表或缓存池空余，逻辑大小只是显存账本的一行。",
          "再考虑共享存储：一个 4×4 的矩阵有 16 个位置，取它的前两行得到 2×4 视图，两个对象的逻辑元素数相加为 24，底层仍可能只有 16 个槽。若复制前两行才会多出独立分配。这个小例子也解释了为什么设备内存工具、张量对象列表和模型权重统计会给出不同数字。"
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
        ],
        "formula": {
          "tex": "M=b\\prod_i n_i",
          "symbols": [
            "M 是逻辑字节数",
            "b 是每元素字节",
            "n_i 是第 i 轴长度"
          ],
          "assumptions": "连续紧密表示，不计对齐、共享别名、索引与额外元数据。"
        }
      },
      {
        "title": "读懂转置视图",
        "level": "principles",
        "paragraphs": [
          "连续的行主序矩阵可用行索引乘行步长再加列索引求地址。转置视图交换形状和步长，底层数字顺序可能完全不变。后续算子若只支持特定布局，框架需要物化连续副本，这种隐式拷贝会出现在设备时间线上。",
          "用二维矩阵亲手验证步长。连续 [2,3] 的两个步长可为 [3,1]，位置 [1,0] 在底层偏移三。转置视图形状 [3,2]、步长 [1,3]，新位置 [0,1] 仍是偏移三。算子若假定最后一维总连续，就会错误地把同一行后面的内存当成这个视图的下一个逻辑元素。"
        ],
        "evidence": [
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "填充与遮罩",
        "level": "engineering",
        "paragraphs": [
          "长度不同的请求拼成长方形时，短行尾部会出现填充值。遮罩能阻止真实查询读到无效键，但稠密算子仍可能执行这部分乘法。使用打包布局可减少无效位置，同时必须保证序列边界和因果遮罩正确。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "小形状先校验",
        "level": "engineering",
        "paragraphs": [
          "给两个请求使用易区分的数值，先单独执行，再将它们打包执行，比较各自有效输出。覆盖长度一、不同尾长、跨块和不同头组。这样可以发现把批轴当头轴、偏移错一位或把另一个请求的键读入的错误。",
          "校验程序还需改变数值而不只改变形状。若给所有位置填一，错把两个头调换也可能得到完全相同的结果。让数值编码请求号、头号与位置，再用短循环作参考，查看错误数值来自哪条轴。对打包输入还应交换请求排列，确认每条请求对应的有效输出随它一起交换。"
        ],
        "evidence": [
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          },
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "计算激活大小",
        "steps": [
          "教学张量形状 [2,128,8,64]，依次是 2 条请求、每条 128 个位置、8 个头、每头 64 个数；元素数 2×128×8×64＝131072。",
          "BF16 每元素 2 B，得到 262144 B；按照 1024 B＝1 KiB 换算。"
        ],
        "result": "激活逻辑大小 256 KiB；同形 FP32 副本另外需要 512 KiB。"
      },
      {
        "title": "看填充比例",
        "steps": [
          "长度 3、5 的两个序列组成 [2,5] 输入，有效位置共 8。",
          "为了把两行摆成矩形，短行补 2 个占位，实际分配 2×5＝10 个槽。遮罩是标明哪些位置不能影响结果的规则，但实现仍可能为占位安排计算。用分配槽数作为分母。"
        ],
        "result": "无效槽占 2/10＝20%；若按有效槽计，额外开销是 2/8＝25%。"
      }
    ],
    "takeaways": [
      "先写出每个轴的物理含义",
      "元素数与字节数须分开",
      "视图可能引用同一块存储"
    ],
    "pitfalls": [
      "把 FP16 的 16 当作字节",
      "遮罩生效就断言计算量减少",
      "把不同视图的逻辑字节全部累加为物理分配"
    ],
    "quizzes": [
      {
        "question": "转置后形状变了，哪项一定需要重新检查？",
        "options": [
          "GPU 型号",
          "各轴含义与步长",
          "词表编号"
        ],
        "correct": 1,
        "explanation": "矩阵视图可用交换后的步长解释同一内存，后续内核必须支持新的访问布局。"
      },
      {
        "question": "[1,4,8] 的 BF16 张量忽略对齐占多少字节？",
        "options": [
          "32 B",
          "512 B",
          "64 B"
        ],
        "correct": 2,
        "explanation": "共有 32 个元素，每个元素占两个字节，因此得到 64 B。"
      }
    ],
    "labIds": [
      "attention-layout",
      "roofline"
    ],
    "evidence": [
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "flashinfer",
        "locator": "Design · Attention State、KV Cache Layout 与动态负载"
      },
      {
        "sourceId": "gqa",
        "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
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
    "id": "metrics",
    "index": 5,
    "moduleId": "foundations",
    "title": "读懂延迟、吞吐与分位数",
    "kicker": "度量口径",
    "summary": "给同一批事件选择合适分母。分别计算首词元等待、后续生成速度、整窗吞吐和达标率，学会处理流式块与无定义样本。",
    "question": "一个系统每秒输出更多词元，为什么用户仍可能觉得它更慢？",
    "prerequisites": [
      "request",
      "tokens"
    ],
    "objectives": [
      "从时间戳计算 TTFT 与 TPOT",
      "区别请求级、词元级和窗口级统计",
      "报告失败、取消及分位数口径"
    ],
    "analogy": {
      "text": "班车客流量、候车时间和行驶时间描述不同体验；增大车厢能提高运量，却可能延长候车。",
      "limit": "GPU 的批次随每轮变化，不能假定一趟班车从头到尾载着相同请求。"
    },
    "sections": [
      {
        "title": "选好零点和终点",
        "level": "beginner",
        "paragraphs": [
          "首词元指模型选出的第一个输出编号。首词元延迟（Time To First Token，TTFT）问的是“我从发出请求，到收到第一个输出等了多久”。若在 20 毫秒发出，90 毫秒收到第一个有效词元，差为 90−20＝70 毫秒。记录两个事件时须用同一时钟，并约定是否把不显示的特殊标记列入有效输出。",
          "客户端发送至首个有效输出的差值是客户视角的 TTFT。HTTP 是常见的请求/响应通信协议。响应头先报告状态和内容格式，本身不是模型答案；使用建连成功或首个 HTTP 头作为终点会忽略模型尚未产出内容的时间。完整响应可在最后词元后还有结束帧；记录最后词元和连接关闭两种事件可解释差值。",
          "为同一条请求保留三列终点：首文本到达、末词元到达、协议完成到达。如果服务器在末词元后还要提供用量统计，后两项会分开。对需要可读文本的界面和需要最终用量的计费程序，两种端到端时间都可能有价值。命名包含边界有助于避免团队在相同缩写下测不同事件。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "续字速度怎样计算",
        "level": "beginner",
        "paragraphs": [
          "首个词元已经由 TTFT 覆盖。生成 G 个词元只有 G−1 个后续间隔，所以请求级平均续词元耗时（Time Per Output Token，TPOT）使用首末词元间的时间除以 G−1。G＝1 时没有任何间隔，应记为无定义并在汇总时说明样本数。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ],
        "formula": {
          "tex": "\\mathrm{TPOT}=(t_{\\rm last}-t_{\\rm first})/(G-1)",
          "symbols": [
            "t 为首末有效词元时间",
            "G 为输出词元数",
            "结果以时间每词元表示"
          ],
          "assumptions": "G≥2，首末词元边界已知；若以请求结束代替最后词元需说明代理口径。"
        }
      },
      {
        "title": "均值、分位和达标率各数什么",
        "level": "beginner",
        "paragraphs": [
          "吞吐问一段时间内交付了多少；延迟问某个人等了多久。把五条延迟 [20,25,30,35,100] ms 从小到大排，均值是 210/5＝42 ms。本课用最近秩法：P95 的位置为 0.95×5＝4.75 向上取整得到第 5 项，所以为 100 ms；P50 取第 3 项，为 30 ms。只有五条时，P95 就是最慢那条，不能代表稳定的大样本尾部。",
          "服务等级目标（SLO）是预先约定的合格条件，例如 TTFT≤50 ms 且 TPOT≤10 ms/词元。对同一条请求两项都检查，才能计为达标。Goodput 是每秒完成的达标请求数，达标比例则除以全部到达数。后面的实验保留失败与取消，它们不进入成功延迟排序，也不被算成达标。",
          "ITL 指相邻两个输出词元的时间间隔；一条请求的 TPOT 是多个间隔的平均。平均 10 ms 可以由 [10,10,10] 形成，也可以由 [1,1,28] 形成，后者有一次明显停顿。网络一次收到几个词元时，仅凭收包时刻不能还原每个词元的真实生成间隔。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "块间隔与词元间隔",
        "level": "principles",
        "paragraphs": [
          "流式服务器可能将多个词元放进同一个网络块。知道首末有效块和总词元数可以给出带边界假设的代理平均值，却无法恢复块内每个词元的原始到达时刻。画抖动直方图时要标明记录的是块间隔还是词元间隔。",
          "比较两个请求的续字平均时，先决定让每个用户同权，还是让每个输出间隔同权。一个请求只有一段 100 ms 间隔，另一个有九段 10 ms；两个请求的均值再平均为 55 ms，合并十段后平均却是 19 ms。两个结果都可从同一轨迹推导，回答的是两种不同分母的问题。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "sglang-docs",
            "locator": "SGLang 文档 · Server Arguments、Serving 与 Benchmark"
          }
        ]
      },
      {
        "title": "吞吐需要共同时间窗",
        "level": "principles",
        "paragraphs": [
          "在一个明确起止的窗口内，用完成的输出词元总量除以窗口时长得到输出吞吐。各请求输出速度相加只在严格对齐且持续活跃等特殊条件下才有清楚解释。还要注明跨窗请求如何计数，以及是否把输入词元也计入。",
          "窗口边界也会产生选择效应。若在负载开始时清空计数，末尾只等待固定时长，特别慢的请求可能还留在窗口外。可以给定一批到达并等待其全部结局，或在固定时间窗计实际生成事件；两种协议应明确区分。总输出除首发送至最后完成的跨度是前一类常见的批次统计。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "尾部需要真实样本",
        "level": "engineering",
        "paragraphs": [
          "把同一口径的观测排序，选定分位数算法，报告样本量。少量请求中 P99 很接近最大值，均值可能完全掩盖一次慢请求。分别按输入长短、缓存冷热和并发分桶，比在混杂流量上只报一个 P99 更容易定位原因。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "把服务目标放回分母",
        "level": "engineering",
        "paragraphs": [
          "可用单位时间成功且同时满足首字和续字门槛的请求数衡量 goodput。失败或取消单列，并交代它们是否计入总请求数。比较方案时固定负载和完成判据；若只保留成功者的延迟，超时被丢掉的方案会虚显更快。",
          "复核一次达标结论时，列出每条请求是否成功、是否满足首字、是否满足续字三列布尔值，再求逐行交集。对单词元响应，应先选好只考首字或将其单列的业务规则，不能在看过结果后重新定义。这样别人拿到原始记录时，能逐条解释为何计入或没计入达标分子。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "从时间线算个人体验",
        "steps": [
          "请求在 100 ms 发出，220 ms 收到首词元，420 ms 收到第 6 个也即最后一个词元。",
          "TTFT＝220−100＝120 ms；后续间隔数为 6−1＝5。"
        ],
        "result": "TPOT＝(420−220)/5＝40 ms/词元；端到端至末词元为 320 ms。"
      },
      {
        "title": "吞吐高却达标少",
        "steps": [
          "观察 10 s，共完成 20 条，每条输出 50 个词元；仅 12 条同时满足两项时延目标。",
          "输出吞吐＝20×50/10＝100 词元/s；达标请求数除以同一窗口。"
        ],
        "result": "goodput＝1.2 请求/s，达标比例 12/20＝60%。"
      }
    ],
    "takeaways": [
      "时间戳要标注边界和时钟",
      "首词元后有 G−1 个间隔",
      "分位数应附样本量和统计规则"
    ],
    "pitfalls": [
      "把 HTTP 响应头当首字",
      "给单词元请求填零 TPOT",
      "把块到达时间均摊后画真实 ITL 分布"
    ],
    "quizzes": [
      {
        "question": "某请求只输出一个词元，TPOT 如何记录？",
        "options": [
          "固定 0 ms",
          "等于 TTFT",
          "无定义并单列样本"
        ],
        "correct": 2,
        "explanation": "没有相邻输出词元，公式分母为零，将其填零会压低总体统计。"
      },
      {
        "question": "两个网络块各含三个词元，能直接得到什么？",
        "options": [
          "两个块的到达间隔",
          "五个真实词元间隔",
          "每轮 GPU 的执行时间"
        ],
        "correct": 0,
        "explanation": "块内各词元的到达边界不可见，网络传输还包含缓冲及调度时间。"
      }
    ],
    "labIds": [
      "metrics",
      "slo-capacity"
    ],
    "evidence": [
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "sglang-docs",
        "locator": "SGLang 文档 · Server Arguments、Serving 与 Benchmark"
      }
    ]
  }
]
