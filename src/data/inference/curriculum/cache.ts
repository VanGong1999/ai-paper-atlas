import type { Lesson } from '../types.ts'

export const cacheLessons: Lesson[] = [
  {
    "id": "prefill-decode",
    "index": 11,
    "moduleId": "cache",
    "title": "同一个模型的两种工作形状",
    "kicker": "提示与生成",
    "summary": "用三个提示词元生成三个输出。每轮分别记下模型收到什么、写入什么、发出什么，再数有无缓存时要重算多少行。",
    "question": "输入变长与输出变长，各自会拖慢请求的哪一段？",
    "prerequisites": [
      "request",
      "gemm"
    ],
    "objectives": [
      "从因果依赖解释两个阶段",
      "区分已发出的编号与已写入缓存的位置",
      "判断混合批中的资源竞争"
    ],
    "analogy": {
      "text": "校对已有稿件可以多人分段读，续写故事则要先知道上一句写了什么。",
      "limit": "预填充仍受层间依赖和因果遮罩约束，同层位置可并行不代表所有位置能看见未来。"
    },
    "sections": [
      {
        "title": "预填充时，三个位置各能看到谁",
        "level": "beginner",
        "paragraphs": [
          "用一条具体请求贯穿本课。输入提示是 [T0, T1, T2]，T0 等符号代表词表编号，分别放在位置 0、1、2。要求输出三个新编号。模型每读一个位置，就能给“接下来可能出现的编号”打分。第一次把整个提示送进去叫预填充（prefill）。一个位置可查阅它自己和左侧的编号，这条限制叫因果遮罩。",
          "在纸上画三行，行号表示正在问问题的位置，列号表示可供查阅的位置。第 0 行只圈第 0 列，第 1 行圈第 0、1 列，第 2 行圈第 0、1、2 列。共有 1＋2＋3＝6 对可见的“查询位置、键位置”。三个输入早已给定，同一层能同时计算三行。下一层仍要等这一层提供三行结果。"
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
        "title": "发出一个编号之后，下一轮才读它",
        "level": "beginner",
        "paragraphs": [
          "预填充结束时，三行都已经向缓存写入供未来查阅的键 K 和值 V。第 2 行的最终表示经过输出层，得到词表中每个候选编号的分数，按生成规则可选出第一个输出。为了能逐轮对照，教学演示把接下来的三个输出固定为 T3、T4、T5。它们是预设轨迹，下面的二维注意力例子只计算行向量。",
          "把三个动作分开记。预填充读入 T0、T1、T2，缓存长度为 3，发出 T3。第一次解码（decode）读入 T3，追加它的 K/V，长度变为 4，发出 T4。第二次解码读入 T4，长度变为 5，发出 T5。达到三个输出就停止。最终用户有 T3、T4、T5，缓存里有 T0 到 T4。此刻还没有 T5 的 K/V。",
          "为什么不能从最后三行直接拿三个回答？第 0 行预测的是 T0 之后的位置，第 1 行预测的是 T0、T1 之后的位置。这两个位置的提示内容已经给定。完整提示之后只有最后一行能给首个新位置打分。若 T3 选成另一个候选，下一轮必须用那个候选当输入，后续分数也会随之改变。",
          "下面动画里的注意力会给可见历史逐个打匹配分，把这些分数换成总和为 1 的比例，这一步叫 softmax 归一化，再按比例合并历史内容。本章先追踪哪些位置参与计算；下一章会把每次点积、比例和加权结果逐项算出。"
        ],
        "evidence": [
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          },
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
          }
        ]
      },
      {
        "title": "同一条轨迹，两种算法要算几行",
        "level": "beginner",
        "paragraphs": [
          "假设模型保存每个位置已经算好的 K/V。上面三轮投影的新位置数是 3＋1＋1＝5。如果每次把完整前缀从第一行重新算，三轮输入长度依次为 3、4、5，投影位置数是 3＋4＋5＝12。这里每行都生成 Q、K、V 三份投影，把一行只计作一个位置。",
          "再数“某行查询看过几个键”。带缓存时预填充访问 6 对。下一轮只有新查询，看前 3 个键和自己，共 4 对。最后一轮看 5 对，总共 6＋4＋5＝15 对。不留缓存且重算所有行时，长度 4 的三角形有 1＋2＋3＋4＝10 对，长度 5 有 15 对，三轮合计 6＋10＋15＝31 对。旧行无须再提问，但新查询仍要读取所有可见的旧键值。",
          "试把输出上限改为 1。预填充一结束就能交付唯一输出，后续解码轮数为 0，缓存长度仍为 3。一般地，提示有 P 个位置、实际交付 G 个词元（G≥1），普通逐词元生成需要一次完整预填充和 G−1 次解码。提示分段提交会增加预填充的执行轮数。上述位置和配对均为教学计数，运行时间还取决于每行的宽度、批量和硬件。"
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
        "title": "同一权重，不同矩阵",
        "level": "principles",
        "paragraphs": [
          "把很多提示位置折叠为 GEMM 的行维，能让权重在多个输入向量间复用。单请求解码的行维很小，同时还要读取历史 KV。因此长提示常增加预填充计算，长上下文续写可能增加每一轮的历史读流量。",
          "容易遗漏的是预填充也有历史扫描。如果长提示按段处理，后段新增的查询既要与本段此前的位置比较，还要访问已经缓存的前段键值。因此分块改变的是调度粒度和矩阵形状；在保持完整稠密注意力时，不能把每段内部的三角形连接数简单相加，否则会漏掉跨段连接。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "历史长度的累积",
        "level": "principles",
        "paragraphs": [
          "初始提示长 T，首次后续解码计算时输入是刚产生的词元，含自身可见 T＋1 个位置。以后每步再加一。把访问长度按步相加可以估算注意力工作随输出增长的趋势，但不包含线性层、缓存复用和具体内核。",
          "把同一时间窗中的工作分类时，先区分模型前向的输入位置数和客户端收到的输出数。一次预填充也许处理上千输入却只交付一个输出，解码混合批的十条序列能在一轮各交付一个。两个阶段以“每秒处理词元”计量时如未标注输入或输出，数值会产生很不相同的解释。"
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
        ],
        "formula": {
          "tex": "A=\\sum_{j=1}^{G-1}(T+j)",
          "symbols": [
            "T 为提示长度",
            "G 为实际输出数",
            "A 为后续解码中各步可见键位置数之和"
          ],
          "assumptions": "稠密因果、自身可见、逐词元解码，不计预填充、层数与头数。"
        }
      },
      {
        "title": "混合批的相互影响",
        "level": "engineering",
        "paragraphs": [
          "已在流式输出的请求希望每轮按时继续，突然加入很长提示会延长同一迭代。分块预填充让提示按预算逐段进入；按阶段拆开设备可独立配额，却需转交缓存。选择前先分别测量 TTFT 和续词元的达标比例。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "让输入输出各变一次",
        "level": "engineering",
        "paragraphs": [
          "固定输出长度，扫描输入长度，检查首字与后续迭代如何变化；再固定输入长度和并发，只延长生成。同一套缓存冷热和停止规则很重要。输出上限与实际生成数不同，必须用实际轨迹解释总时延。",
          "判断上下文扫描是否真的主导，可以准备两组输入长度差异大但输出长度相同的请求。保持批量和权重相同，观察首轮之后每轮耗时是否随历史变长；再比对线性层与注意力耗时。如果只看端到端结果，较长的提示必然还改变首轮成本，无法独立证明解码扫描瓶颈。"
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
        "title": "数注意力位置",
        "steps": [
          "教学提示 T＝4，输出 G＝4，首词元已由预填充获得。",
          "后续 3 轮分别可见 5、6、7 个键位置；把它们相加。"
        ],
        "result": "共 18 个单头可见键位置，预填充的 1＋2＋3＋4＝10 应另计。"
      },
      {
        "title": "估计总等待",
        "steps": [
          "首字等待给定 140 ms，输出 11 个词元，后续十个间隔平均 25 ms。",
          "后续共用 (11−1)×25＝250 ms，加上首字等待。"
        ],
        "result": "至末词元为 390 ms；若只生成 1 个则为 140 ms。"
      }
    ],
    "takeaways": [
      "提示并行来自输入已知",
      "首词元通常由预填充产生",
      "固定另一维再分析长度效应"
    ],
    "pitfalls": [
      "只把长提示计入显存，漏掉预填充的计算",
      "把每个输出都算作额外一次解码",
      "只看总延迟推断某个阶段慢"
    ],
    "quizzes": [
      {
        "question": "提示长 3，想生成 3 个编号。最后一个刚发出就停止，哪一组计数成立？",
        "options": [
          "缓存 6 个位置，做 3 次解码",
          "缓存 5 个位置，做 2 次解码",
          "缓存 3 个位置，做 3 次解码"
        ],
        "correct": 1,
        "explanation": "预填充直接产生第一个输出。后两轮只把前两个输出依次送回，最终长度为 3＋2＝5。"
      },
      {
        "question": "哪项最直接解释提示能在同层多个位置并行？",
        "options": [
          "所有位置允许看未来",
          "没有层间依赖",
          "提示中的输入词元已全部给定"
        ],
        "correct": 2,
        "explanation": "因果遮罩限制注意力连接，同层输入已知允许同时构造各位置运算。"
      }
    ],
    "labIds": [
      "lifecycle",
      "chunked-prefill"
    ],
    "evidence": [
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "orca",
        "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
      },
      {
        "sourceId": "speculative",
        "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
      },
      {
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "flashinfer",
        "locator": "Design · Attention State、KV Cache Layout 与动态负载"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      }
    ]
  },
  {
    "id": "kv-cache",
    "index": 12,
    "moduleId": "cache",
    "title": "为历史状态算一笔显存账",
    "kicker": "逻辑容量",
    "summary": "从一对二维键值开始，手算一个查询怎样读取三行历史。再把每行换算成字节，分清模型权重、临时分数、请求缓存和整卡占用。",
    "question": "模型只有一份权重，为什么多接几个长请求就可能没有显存？",
    "prerequisites": [
      "prefill-decode",
      "tensors"
    ],
    "objectives": [
      "推导标准 MHA/GQA 的逻辑缓存公式",
      "处理变长请求和共享状态",
      "说明 MLA 与实际分配为何需另算"
    ],
    "analogy": {
      "text": "在笔记页上保留以前算出的中间结果，下次直接翻页，不必逐句重新整理。",
      "limit": "翻看历史依然有成本；笔记页还会按块分配，写了一字也可能占一整块。"
    },
    "sections": [
      {
        "title": "在三个键中寻找当前查询",
        "level": "beginner",
        "paragraphs": [
          "沿用提示 [T0, T1, T2]。用一个注意力层、一个头演算。略去位置变换等其他模型部件。三个输入向量依次为 [1, 0]、[0, 1]、[1, 1]。每个输入经过三套固定变换：查询 Q 用来发问，键 K 用来给各位置打匹配分，值 V 是随后从各位置读出的内容。这些是向量，每行的两个数字都要保留。",
          "为便于手算，本例 Q 和 K 原样复制输入。求 V 时把 [a, b] 变成 [a＋2b, 2a＋b]。因此第 0 行 K=[1, 0]、V=[1, 2]，第 1 行 K=[0, 1]、V=[2, 1]，第 2 行 K=[1, 1]、V=[3, 3]。缓存按位置存下这三对 K/V。",
          "先用最后一行 Q=[1, 1] 给三行分别打分。对应分量相乘再相加叫点积。例如与 K0 比较得 1×1＋1×0＝1。与 K1 得 0＋1＝1。与 K2 得 1＋1＝2。缩放点积注意力把这三个数除以头维数 2 的平方根，得到约 [0.7071, 0.7071, 1.4142]。若查询来自第 1 行，只会把第 0、1 行纳入后续计算。",
          "√2 读作“2 的平方根”，约为 1.4142，其平方约为 2；这里用头维度的平方根缩放分数。下一节的指数 exp(x) 也写作 eˣ，e 约为 2.71828。它把任意实数分数变成正数；可以用计算器的 exp 键核对下面的近似值，不需要先学微积分。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "从三个分数取回一行内容",
        "level": "beginner",
        "paragraphs": [
          "分数还要换成总和为 1 的权重，才能做加权平均。softmax 的做法是对每个分数取指数，再用各自的指数除以指数总和。上例取指数得到约 [2.0281, 2.0281, 4.1133]，三项之和约 8.1695。分别除以总和，权重约为 [0.2483, 0.2483, 0.5035]。保留四位小数会产生舍入误差。",
          "把三行 V 按权重相加。第一个分量取 0.2483×1＋0.2483×2＋0.5035×3，第二个取 0.2483×2＋0.2483×1＋0.5035×3。用未舍入的权重计算，注意力输出约为 [2.2552, 2.2552]。这个二维结果可以送入后续模型计算。这里的三个权重分配给三个历史位置。决定输出哪个词元，还需用最后一层表示经输出层给整个词表打分。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "追加到右边，为什么旧键值仍然有效",
        "level": "beginner",
        "paragraphs": [
          "把 T3 追加到提示右边，先盯住旧位置 1。它的输入和位置没变，第一层的查询仍只允许读取位置 0、1，参与加权的数字都没变，第一层输出便相同。这个论证对所有旧位置都成立。下一层收到同样的旧行，应用同样的权重和遮罩，又得到同样的旧行。逐层推下去，每层已经写下的旧 K/V 都可以沿用。这里假定模型、位置编码、前缀与推理设置固定。",
          "真正要问新问题的是位置 3。用教学输入 T3=[2, 1] 得 Q3=K3=[2, 1]，V3=[4, 5]。先追加 K3 和 V3，再用 Q3 对四个可见键打分。前三个旧 K/V 被直接读取，旧 Q 以及上一步的三项匹配权重无须保存。原因是每个新查询都会形成自己的一整行新权重。可以立刻验证：Q3 和四个键的点积依次为 [2, 1, 3, 5]。按前一节的步骤缩放、归一化，新权重约为 [0.0843, 0.0416, 0.1710, 0.7032]。现在旧位置 0 获得的权重从上一轮的 0.2483 变成 0.0843，尽管它的 K 和 V 完全没改。",
          "反过来，如果把开头的 T0 换掉，即使后面的编号和位置照旧，后层读取的前文也已改变，无法沿用整段旧状态。双向注意力允许旧行看到后加的位置，上面的推导同样失效。普通因果生成在首个输出到达时缓存长 P，随后每次读回一个已选编号才增加一行，因此停下时有 P＋G−1 行（G≥1，未滑窗淘汰，从空缓存开始）。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "先算一个位置，再加上头、层和请求",
        "level": "beginner",
        "paragraphs": [
          "显存是 GPU 存数字的空间。教学例只看缓存中实际有效的 K/V。若按 FP32 记账，每个数 32 位，8 位为 1 字节（B），所以每数 4 B。一个位置有 2 个键分量、2 个值分量，共 4×4＝16 B。提示三行占 48 B，读回 T3 后 64 B，读回 T4 后 80 B。输出 T5 时缓存仍为这 80 B。这是表示这些数所需的理想字节，演示程序用什么容器存数另当别论。",
          "扩大到常见结构。一个头内的键和值各有 d 个数，每数 b 字节，合计 2×d×b 字节。若每层有 Hkv 组独立的键值头，就乘 Hkv。若 L 层都要保存各自的键值，就再乘 L。为什么层也要乘？每一层用上一层更新后的输入和本层独有的投影，层 2 不能拿层 1 的缓存来代替。相同布局下，一个位置跨所有层共占 2×L×Hkv×d×b 字节。",
          "对一条请求再乘已经写入的行数 T。两条互不共享的请求长 3 和 5 行，在教学配置中合计 (3＋5)×16＝128 B。这里的 2 表示 K 和 V 两份，不能再把 Q 加进去。模型权重是服务许多请求时共用的固定参数。各请求保存自己的历史，还要另算工作区和临时结果。",
          "换单位时 1024 B＝1 KiB，1024 KiB＝1 MiB，1024 MiB＝1 GiB。下方公式给出完整模型上所有请求的逻辑载荷。单卡保存所有层与头时，它也是该卡的有效 KV 字节。多卡部署要数本卡实际存了哪些层、分了或复制了哪些头，最后才和该卡预算比较。",
          "公式中的 Hkv 数实际存下的独立键值组。常见多头注意力 MHA 为每个查询头配一组 K/V；分组查询注意力 GQA 允许几个查询头共读一组。例如 32 个查询头读 8 组历史，缓存按 8 组计，查询仍有 32 个。下一章展开这种共享，并单独解释多头潜在注意力 MLA 的压缩表示。"
        ],
        "evidence": [
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ],
        "formula": {
          "tex": "M_{\\rm KV}=2L H_{\\rm kv}d b\\sum_i T_i",
          "symbols": [
            "L 为层数",
            "Hkv 为键值头数",
            "d 为头维",
            "b 为每元素字节",
            "T_i 为请求已缓存长度"
          ],
          "assumptions": "同构标准 MHA/GQA，K/V 等宽同类型，未共享与未切分；只计逻辑载荷。"
        }
      },
      {
        "title": "多个请求怎样相加",
        "level": "principles",
        "paragraphs": [
          "对互不共享的请求，用各自真实已缓存长度求和。直接用最大长度乘批大小描述的是等长或填充式预留。前缀共享时两个请求的逻辑视图各含一份共同前缀，物理载荷只计一份，同时还需要索引与引用元数据。",
          "把账本分成四栏有助于核对：请求可见的位置数、这些位置对应的逻辑载荷、不重复物理块数、池总容量。共享使第二栏大于第三栏对应的有效载荷；尾块碎片又会使物理分配大于实际用到的槽位。两种影响方向相反，仅凭“共享率”或“平均长度”都无法还原实际占用。",
          "有一种极端情况可以判断省下的是哪段工作：某条请求独占一个完全冷的前缀，只要求一个输出，也没有后来的请求复用它。此时从提示得到首个输出就已结束，留下的 K/V 没有被后续解码读取，持久保存这份历史在本请求中没有节省下一轮重算。长期占用缓存的价值取决于后来是否还会用它。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          },
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          }
        ]
      },
      {
        "title": "不同架构分别建模",
        "level": "principles",
        "paragraphs": [
          "GQA 的多个查询头共享键值头，公式里的头数使用 Hkv。MLA 的实现可缓存压缩潜变量与解耦位置键分量，需按实际存储张量宽度和类型逐项计数。有些实现展开历史或改变缓存布局，不能用查询头数直接套算。",
          "分片后的单卡公式尤其需要看实际 KV 头放置。若八个 KV 头恰均分到四卡，单卡可能只留两个；若只有一个 KV 头却配四个查询分片，某实现可能让每卡复制该头。两个例子都叫张量并行，但按卡数盲除会在第二种情况下低估容量。以实际引擎配置和块说明为准。"
        ],
        "evidence": [
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          },
          {
            "sourceId": "deepseek-v2",
            "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
          }
        ]
      },
      {
        "title": "由预算得到上限",
        "level": "engineering",
        "paragraphs": [
          "从可用显存扣除权重、运行时常驻、峰值激活与安全余量，剩余才可能交给 KV。再考虑块大小、分配策略、复制或切分。引擎常预留一个池，因此操作系统报告的“已占用”不能直接转成正在服务的词元数。"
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
        "title": "核验每个乘数",
        "level": "engineering",
        "paragraphs": [
          "用模型配置核对层数、KV 头数、头维与实际缓存类型，再检查并行分片是否复制部分头。以增加一块的预计字节对照引擎报告的可用块数。遇到差异先查单位和是否按单卡、整模型或单层计数。",
          "做增长测试时，选择刚好跨过块边界的长度，而非只看连续追加一个位置。逻辑载荷每个位置都增加，物理块分配却可能长时间不变后突然跳一级。若变更了 KV 类型也要重算每块，观察引擎是增加了可容纳块数，还是保持块数而把余量留作其他资源，两种情况都合理。"
        ],
        "evidence": [
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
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
        "title": "逐级算单条缓存",
        "steps": [
          "给单条请求配 32 层、每层 8 个 KV 头，每头 128 维。BF16 中每个数占 2 B。一头一位置的 K 和 V 各占 128×2＝256 B，两份合计 512 B。",
          "一层共有 8×512＝4096 B，即 4 KiB。32 层合计 128 KiB，才得到模型在一个位置上的字节数。",
          "把 4096 个已缓存位置算进去，4096×128＝524288 KiB，再除以 1024 转成 MiB。这里所有层的 K/V 都在同一卡，没有共享、分片或空尾块。"
        ],
        "result": "逻辑载荷 512 MiB；三个等长且无共享请求合计 1.5 GiB。"
      },
      {
        "title": "变长批与预留之差",
        "steps": [
          "若每词元实际 KV 为 64 KiB，两条序列已缓存 100、300 个，互不共享。",
          "有效载荷 (100＋300)×64＝25600 KiB；两条都按 300 预留是 38400 KiB。"
        ],
        "result": "有效 25 MiB，等长预留 37.5 MiB，二者差 12.5 MiB。"
      }
    ],
    "takeaways": [
      "标准公式先从一层一位置建立",
      "物理占用还要算分块、索引与共享",
      "变长批应对各请求的真实长度求和"
    ],
    "pitfalls": [
      "将查询头数用于 GQA 缓存",
      "把 MLA 当作普通双份全头缓存",
      "把预留池大小等同于有效载荷"
    ],
    "quizzes": [
      {
        "question": "32 个查询头共享 8 个 KV 头，缓存公式的头数取多少？",
        "options": [
          "32",
          "40",
          "8"
        ],
        "correct": 2,
        "explanation": "持久化的是实际键值张量，查询头数量决定读取与计算的组织方式。"
      },
      {
        "question": "两请求共享前 128 个已缓存位置，物理计数如何处理？",
        "options": [
          "共同物理块只计一次并保留引用",
          "总要按两份物理载荷计",
          "把两个请求都从逻辑计数中删除"
        ],
        "correct": 0,
        "explanation": "每个请求仍能逻辑访问前缀，物理去重取决于是否指向同一块。"
      },
      {
        "question": "教学模型中每位置占 16 B，长度 3 的提示只生成一个输出，立即停止。请求有效 KV 占多少？",
        "options": [
          "48 B",
          "64 B",
          "16 B"
        ],
        "correct": 0,
        "explanation": "三个输入位置均已写入，所以是 3×16＝48 B。唯一的新输出尚未作为模型输入。"
      }
    ],
    "labIds": [
      "kv-budget",
      "paging"
    ],
    "evidence": [
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "gqa",
        "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
      },
      {
        "sourceId": "sglang",
        "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
      },
      {
        "sourceId": "deepseek-v2",
        "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
      },
      {
        "sourceId": "trtllm-docs",
        "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
      }
    ]
  },
  {
    "id": "attention-layout",
    "index": 13,
    "moduleId": "cache",
    "title": "比较 MHA、GQA 与 MLA 的布局",
    "kicker": "注意力表示",
    "summary": "把模型参数里的头数翻译成查询、键和值的形状。跟踪共享和压缩分别省去了哪些持久状态，又保留了哪些计算。",
    "question": "两种模型都宣称减少 KV，为何不能用同一个“缩小倍数”解释？",
    "prerequisites": [
      "kv-cache"
    ],
    "objectives": [
      "画出查询头到键值头的映射",
      "区分多查询共享与潜变量压缩",
      "按实际存储分量重建 MLA 账本"
    ],
    "analogy": {
      "text": "多位读者共借几套索引卡，像 GQA；先保存摘要再按需要变换，像 MLA。",
      "limit": "潜变量是参与训练的数值表示，不能把任意模型的 K/V 临时写成文字摘要替代。"
    },
    "sections": [
      {
        "title": "同一个位置，四个查询头可以各看什么",
        "level": "beginner",
        "paragraphs": [
          "设每层有四个查询头。可以把一个头看成一位读者：它用自己的查询向量，分别给可见历史位置打分，加权取回对应的值。四个头可以在同一位置寻找不同信息，模型随后合并四份结果。画表时每行代表历史位置，每列代表一组键和值。每追加一个输入，就要为各列加一行。",
          "多头注意力（MHA）给四个查询头各配一列 K/V。假设每列的键有两个数、值有两个数，均按 FP32 每数 4 B 记账。一列一行需 (2＋2)×4＝16 B，四列每位置占 64 B。五个位置的一层缓存为 320 B。只改变查询时产生的临时分数，不会多出一行历史。"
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
        "title": "把四列历史改成两列，还剩几份查询",
        "level": "beginner",
        "paragraphs": [
          "分组查询注意力（GQA）把读取者分组。设头 0、1 读列 A，头 2、3 读列 B。历史只留 A 和 B 两份，每位置 2×16＝32 B，五个位置为 160 B。多查询注意力（MQA）让四头都读一列，五个位置为 80 B。三种设定都保留四个查询。这个比较假定层数、长度、头维与数据类型相同，并且实现按共享布局保存历史。",
          "两头共用一列为何仍能得出两个答案？只取 A 列的两个可见位置。键依次为 [1, 0]、[0, 1]，值为 [1, 2]、[2, 1]。头 0 的查询取 [1, 0]，缩放后的分数是 [1/√2, 0]，softmax 后的权重约 [0.6698, 0.3302]。头 1 查询取 [0, 1]，分数左右互换，权重也互换。",
          "按列给两行值做加权平均，头 0 得 [1.3302, 1.6698]，头 1 得 [1.6698, 1.3302]（用未舍入的权重计算）。两头读了同一组键值，却各自做了两次匹配。读完再问：把四列改成两列，五行缓存从 320 B 降到 160 B，这能说明模型每步快一倍吗？运行时间还要计入查询计算、线性层与实际读写，单凭这笔容量账推不出时间。"
        ],
        "evidence": [
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          }
        ]
      },
      {
        "title": "MLA 给一个位置留下哪两样东西",
        "level": "beginner",
        "paragraphs": [
          "再换一种模型设计。多头潜在注意力（MLA）学习把多头需要的内容信息压进一行较短的数字，称为潜变量。新查询要用时，可通过模型学到的变换取得各头需要的信息。DeepSeek-V2 还单独留下与位置有关的一行键，使打分时能考虑次序。模型训练时就约定这种表示，不能对任意已有模型随意截掉它的 K/V 分量。",
          "在一个只用于算账的例子中，每位置存 128 个内容分量、32 个位置分量，每数 2 B。一层一位置的账为 128×2＋32×2＝320 B。这里两个数组分别只存一次，下一步应乘层数和有效位置数。若实现选择展开并保存每个头的完整 K/V，就要重新照着实际存下的数组数一遍。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
          }
        ]
      },
      {
        "title": "潜变量承担什么",
        "level": "principles",
        "paragraphs": [
          "DeepSeek-V2 的 MLA 将内容相关键值信息压到一个低维潜变量，另有解耦旋转位置编码相关的键分量。推理可利用线性变换的组合，避免物化整个历史的所有展开头。必须核对实现究竟缓存压缩态还是展开态。",
          "潜变量保存了供后续投影使用的信息。一种直接思路是读出潜变量后还原各头内容键和值，但这样可能增加临时内存与搬运；另一种思路是利用线性投影可组合，把部分变换移到查询或最终输出侧。数学重写和实际内核能否获益是两个问题，旋转位置相关部分还要单独处理。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
          }
        ],
        "formula": {
          "tex": "M_{\\rm latent}=LT(d_c b_c+d_r b_r)",
          "symbols": [
            "d_c、d_r 分别为潜变量和位置键宽度",
            "b_c、b_r 为元素字节",
            "L、T 为层数和长度"
          ],
          "assumptions": "每层每位置各存一份上述向量，无其他缓存、复制或对齐；需核对具体 MLA 实现。"
        }
      },
      {
        "title": "省容量怎样转为速度",
        "level": "principles",
        "paragraphs": [
          "较小历史表示降低理想持久字节，需要的读流量还取决于同一 KV 组在查询头间是否有效复用。若内核把共享组展开成副本，实际流量和峰值分配可能回升。MLA 的计算重组也会改变矩阵形状和并行策略。",
          "用“每层每位置字节”作为跨模型比较单位时，必须同时列出精度、潜维和位置维。即使两个模型该项相同，层数、注意力头维或输出投影不同，整模型显存和计算也可能不同。把压缩率的基线写清，例如对比的是相同查询头数的普通 MHA，还是另一个已有 GQA 的部署。"
        ],
        "evidence": [
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          },
          {
            "sourceId": "deepseek-v2",
            "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ]
      },
      {
        "title": "位置分量不能随意丢",
        "level": "engineering",
        "paragraphs": [
          "旋转位置编码会让某些变换依赖位置。MLA 的解耦设计保留相应位置键，否则单独缓存内容潜变量不能还原模型所需的分数。写预算时明确位置宽度、存储类型与是否跨头共享，再按每层实际布局相加。"
        ],
        "evidence": [
          {
            "sourceId": "deepseek-v2",
            "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
          }
        ]
      },
      {
        "title": "选内核要看形状契约",
        "level": "engineering",
        "paragraphs": [
          "验证输入布局、头维、查询与 KV 头比例、位置编码和分片约束。先在小形状上比较参考注意力输出，再逐步增大批和上下文观察内存。一个框架接受模型名称，不代表每种部署配置都使用同一种压缩内核。",
          "检验布局映射可给每个 KV 组设计不同的常数值，并令全部分数相等。此时每个查询头的输出应直接显出它读取的组。先在单个位置验证组号，再加入多个历史位置和不同位置键验证分数；这样能把“组映射错误”和“位置编码错误”拆成两个可定位的测试。"
        ],
        "evidence": [
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          },
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          },
          {
            "sourceId": "deepseek-v2",
            "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "一组四个查询头",
        "steps": [
          "Hq＝16、Hkv＝4、d＝64、b＝2 B。每层每位置 K/V 为 2×4×64×2＝1024 B。",
          "同宽 MHA 需要 2×16×64×2＝4096 B。每个 KV 组服务 16/4 个查询头。"
        ],
        "result": "此例逻辑缓存降到 1/4，仍有 16 个查询头分别计算分数。"
      },
      {
        "title": "潜变量与位置键分别记",
        "steps": [
          "教学 MLA 布局每位置存 128 维潜变量和 32 维位置键，均 2 B。",
          "每层每位置 (128＋32)×2＝320 B。8 层、100 个位置再乘 800。"
        ],
        "result": "总计 256000 B＝250 KiB，未另乘 K/V 两份。"
      }
    ],
    "takeaways": [
      "共享 KV 不合并查询分数",
      "MLA 需列出实际存储的每个分量",
      "内核实现决定物理读写是否保留收益"
    ],
    "pitfalls": [
      "把 MQA 理解为只剩一个查询头",
      "MLA 潜变量再乘全部查询头数",
      "据缓存缩减比例承诺等比加速"
    ],
    "quizzes": [
      {
        "question": "GQA 中两头共享同一 K/V，它们的输出是否必相同？",
        "options": [
          "不一定，查询向量可不同",
          "必然相同",
          "只有第一个头有输出"
        ],
        "correct": 0,
        "explanation": "不同查询与同一键集合产生不同权重，加权的结果也能不同。"
      },
      {
        "question": "计算潜变量布局时遗漏位置键会怎样？",
        "options": [
          "只影响词表容量",
          "低估需要持久保存的字节",
          "自动由缓存块表修正"
        ],
        "correct": 1,
        "explanation": "位置相关键是该布局单独保留的状态，块地址不能替代其数值。"
      }
    ],
    "labIds": [
      "attention-layout",
      "kv-budget"
    ],
    "evidence": [
      {
        "sourceId": "attention",
        "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
      },
      {
        "sourceId": "gqa",
        "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
      },
      {
        "sourceId": "deepseek-v2",
        "locator": "Architecture · Multi-head Latent Attention 与 Decoupled RoPE"
      },
      {
        "sourceId": "flashinfer",
        "locator": "Design · Attention State、KV Cache Layout 与动态负载"
      },
      {
        "sourceId": "trtllm-docs",
        "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
      }
    ]
  },
  {
    "id": "paging",
    "index": 14,
    "moduleId": "cache",
    "title": "把连续历史映射到离散物理块",
    "kicker": "分页管理",
    "summary": "学习按需追加、块表、尾部碎片与引用计数。把一次访问从序列位置翻译成物理页号，并解释释放和复制的正确顺序。",
    "question": "逻辑上连续的第十七个词元，为什么不必紧跟第十六个存放？",
    "prerequisites": [
      "kv-cache"
    ],
    "objectives": [
      "由位置求逻辑块与块内偏移",
      "分开计算整块、有效槽与尾部浪费",
      "追踪共享块分叉后的引用"
    ],
    "analogy": {
      "text": "书的各页可以存进不同抽屉，目录记下页号；按页取纸，不必开一整段连续柜子。",
      "limit": "块内仍有固定布局，寻址和非连续读取需要支持分页的内核与元数据。"
    },
    "sections": [
      {
        "title": "五个位置怎样装进两块显存",
        "level": "beginner",
        "paragraphs": [
          "沿用单层单头、每个有效位置 16 B 的教学模型。分配器负责把可用显存交给请求，这里规定每次交出 4 个位置的空间，称为一块。一个能容纳一对 K/V 的位置称为一个槽，所以每块 4×16＝64 B。物理块号是实际存储块的编号。逻辑位置是第几个输入，始终从 0 开始连续计数。",
          "假设块池只剩物理块 7 和 2。T0、T1、T2 依次写入块 7 的槽 0、1、2，还有一格空。第一次解码写 T3，填满块 7。第二次写 T4，再申请块 2，写到它的槽 0。这两个块可以相隔很远。若要求一整段连续的八个槽，即使总空闲量够，也可能找不到相邻的两块。",
          "五个有效位置占 5×16＝80 B，两块已经分配的空间是 2×64＝128 B，差 48 B 来自块 2 末尾的三个空槽。填到第八个位置仍只需两块。第九个位置才要第三块。逻辑字节每写一行就长，已分配字节在块边界才跳变。这里没有计入块表、程序预留的空闲池和其他设备内存。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "拿着块表找到第 5 个输入",
        "level": "beginner",
        "paragraphs": [
          "给这个请求列一张块表 [7, 2]。表的第 0 项说“位置 0 至 3 存在物理块 7”，第 1 项说“位置 4 至 7 的可用槽在物理块 2”。查 T4（第 5 个输入，位置号 4）时，用 4 除以块长 4，整数商是 1，余数是 0。商用来查表，余数用来选块内槽，因此取块 2 的槽 0。",
          "试倒着查 T3：3 除以 4，整数商 0、余数 3，故取块 7 的槽 3。虽然物理块号是从大到小，注意力依然按请求自己的顺序读，使用第 0 至 4 个键和值。注意力计算程序直接按表取数，省去了把历史搬成一长排的拷贝。块 2 槽 1 以后尚未写入，不能作为可见历史。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          },
          {
            "sourceId": "flashinfer",
            "locator": "Design · Attention State、KV Cache Layout 与动态负载"
          }
        ],
        "formula": {
          "tex": "k=\\lfloor t/B\\rfloor,\\quad o=t\\bmod B",
          "symbols": [
            "t 为从零开始的位置",
            "B 为块容量",
            "k 为逻辑块号",
            "o 为块内偏移"
          ],
          "assumptions": "固定块长，同一请求使用自己的块表映射 k 到物理块号。"
        }
      },
      {
        "title": "分叉后谁能写：满块和半满块各走一遍",
        "level": "beginner",
        "paragraphs": [
          "让刚写完 T4 的这条序列在此分成 A、B 两个候选。先让它们的块表都指向 [7, 2]。两个候选各有五个可读位置，却只占两块。给物理块挂上引用计数，表示有几条块表还在使用它。此刻块 7 和块 2 的计数都是 2。假设分配器还可提供新的块 6。",
          "现在 A、B 想在位置 5 分别写入不同值。块 2 槽 0 已有两者共用的 T4，直接向同一块的槽 1 各写一次会使后写者覆盖先写者。让 A 取得块 6，把旧尾块的有效内容 T4 复制过去，更新 A 的表为 [7, 6]，然后写自己的槽 1。这叫写时复制（copy-on-write）。块 2 的计数从 2 降到 1，B 可以独占原块，在槽 1 写自己的值。整块 7 从头到尾都可以共享。",
          "两条长 6 的序列，逻辑位置共 12 个。实际写过的物理槽共 8 个（块 7 有 4 个，块 6 和块 2 各 2 个），分配了 12 个槽，空着 4 个槽。完整共享、复制尾部和各自尾块的空槽分别怎样影响显存，可以逐块数出来。此时 A 若结束，块 6 可在设备停止访问后归还，块 7 还有 B 在读。",
          "换一个分叉点：只写完 T3，前缀长 4，刚好填满块 7。A、B 的下一个位置各自申请空块即可，旧块没有任何槽需要修改，复制旧数据的数量为零。某些前缀缓存实现只共享填满的块，半满块从一开始就各自持有。判断写时复制是否发生要看两个条件：是否有共享写入目标、追加会不会落在那一块。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "碎片转移到尾部",
        "level": "principles",
        "paragraphs": [
          "若每块 B 个词元，一条长度 T 的非空序列至少需向上取整 T/B 个块。最后一块最多浪费 B−1 个槽。块变小能降低尾部浪费，却增加块表项和寻址次数；数据布局与硬件读粒度会影响折中点。",
          "可以构造两个总有效长度相同的负载。块长八时，一条长度十六的请求正好用两块；十六条各长一的请求却各要一块，合计十六块。由此可见，容量评估不能只给活动词元总数，还要有各请求长度分布和块边界。输出长度变化时，碎片比例也会随时间而变。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "共享之后谁可写",
        "level": "principles",
        "paragraphs": [
          "多个逻辑序列可以读取同一份前缀块。如果一方要修改仍有其他读者的物理块，应在可写之前制作独占副本或从新块继续，具体取决于边界与实现。引用计数降到零且设备不再使用后，块方能回到空闲池。",
          "还可以计清复制成本。教学分叉例中，为了写一个新位置，给 A 分配了完整的 64 B；若实现只复制有效数据，则需复制一行即 16 B，若实现整块复制则可能实际搬运 64 B。分配字节、有效复制字节与设备传输字节描述不同事件，应按引擎实现分别核验。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "不能算错可接纳数量",
        "level": "engineering",
        "paragraphs": [
          "调度器需要预留本轮可能新增的块，尤其是在多个请求恰好同时跨边界时。按平均剩余槽位估计容易出错，一条序列尾块中的空位通常不能赠给另一条无关序列。检查空闲块数、共享状态和所需增量。"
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
        "title": "验证块表边缘",
        "level": "engineering",
        "paragraphs": [
          "用长度 B−1、B、B＋1 的样本逐一追加，观察块数轨迹；构造共享后分叉并让其中一条先结束，比较剩余请求的输出与独立执行结果。这样能区分引用计数错误、越界访问以及释放后的旧页复用。",
          "在复用刚释放的物理块时，还要更新有效长度与逻辑映射。即使块里仍残留上一个请求的数字，只要所有读取严格限制在当前有效位置，就不会把旧值当作历史；若错误把整块尾部也作为可见键，短请求结果会随前一个用户内容改变。因此边界测试要故意留下不同旧数据。"
        ],
        "evidence": [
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
    ],
    "workedExamples": [
      {
        "title": "地址翻译",
        "steps": [
          "每块 4 槽，某请求块表为 [9,2,7]，要访问从 0 数起的位置 6。",
          "6 整除 4 得逻辑块 1，余 2；查块表下标 1 得物理块 2。"
        ],
        "result": "访问物理块 2 的偏移 2；按平坦槽编号就是 2×4＋2＝10。"
      },
      {
        "title": "两请求的尾部",
        "steps": [
          "块长 8，长度分别为 9、15，无共享。每条都需要向上取整到 2 块。",
          "分配 4×8＝32 槽，实际使用 9＋15＝24 槽。"
        ],
        "result": "浪费 8 槽，分配利用率 24/32＝75%；两条各自尾部浪费 7 和 1。"
      }
    ],
    "takeaways": [
      "逻辑块需要查请求自己的块表",
      "最后一块是内碎片主要来源",
      "共享物理块必须跟踪读写权"
    ],
    "pitfalls": [
      "把物理块号当时间顺序",
      "跨请求挪用任意尾部空槽",
      "只按有效词元数做整块准入"
    ],
    "quizzes": [
      {
        "question": "块大小 16，长度刚从 16 变 17 时至少多要几块？",
        "options": [
          "16 块",
          "1 块",
          "0 块"
        ],
        "correct": 1,
        "explanation": "原块刚好填满，位置 16 属于逻辑块 1，需要下一块承载。"
      },
      {
        "question": "共享尾块需要写入不同内容时，什么操作能保护旧读者？",
        "options": [
          "直接在原地址覆盖",
          "删除所有块表",
          "先获得独占副本再写"
        ],
        "correct": 2,
        "explanation": "写时复制保持仍引用旧块的序列可读到原有历史。"
      },
      {
        "question": "每块 4 槽，两个分支共享了刚写满的 4 个位置。两边各追加不同的一个位置，旧块有多少槽必须复制？",
        "options": [
          "4 个，整块复制",
          "1 个，只复制最后的词元",
          "0 个，各分支在新块追加"
        ],
        "correct": 2,
        "explanation": "追加目标都在下一个块。旧整块继续只读共享，每个分支申请自己的新块便可。"
      }
    ],
    "labIds": [
      "paging",
      "kv-budget"
    ],
    "evidence": [
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "flashinfer",
        "locator": "Design · Attention State、KV Cache Layout 与动态负载"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
      }
    ]
  },
  {
    "id": "prefix-cache",
    "index": 15,
    "moduleId": "cache",
    "title": "命中同一段前缀",
    "kicker": "跨请求复用",
    "summary": "共同前缀可省下部分预填充计算。沿一棵分叉的提示树识别命中边界、兼容条件、驱逐与命中代价，解释缓存适用的流量。",
    "question": "两条提示只有末尾问题不同，怎样复用历史而保持结果正确？",
    "prerequisites": [
      "tokens",
      "paging"
    ],
    "objectives": [
      "识别最长可复用前缀",
      "区分请求命中率和词元命中率",
      "根据代价选择保留或驱逐"
    ],
    "analogy": {
      "text": "树状档案柜按共同开头分岔，找到了前一段路径，才知道后面的索引属于哪条记录。",
      "limit": "文本相同还需模型和位置等状态兼容；命中后仍有后缀、采样与缓存读取成本。"
    },
    "sections": [
      {
        "title": "复用的是已算出的状态",
        "level": "beginner",
        "paragraphs": [
          "系统提示、工具说明、同文档问答通常含稳定前段。模型与位置条件相同，前缀各位置的因果历史相同，就可能复用已有的逐层状态。它与直接返回上次回答不同，后续问题和采样仍可产生各自的新输出。",
          "用两轮对话思考缓存能复用到哪里。第二轮若完整保留上一轮提示和真实回复，其输入序列可能从同一开头延伸；若应用重排了工具说明、插入动态时间或归一化空格，早期位置就可能分叉。先逐词元比较模板渲染后的序列，再检查引擎整块匹配结果，可明确损失发生在哪一层。"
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
        "title": "找到最长匹配",
        "level": "beginner",
        "paragraphs": [
          "把两串实际输入一格格对齐。旧串 [7, 4, 9, 2, 8]，新串 [7, 4, 9, 6, 8]：前三格相同，第四格开始分歧，最后的 8 因前文已变也不能接着复用。设块长为 2 且只缓存整块。可复用的完整块只有 [7, 4]，共 2 个位置。第三个编号 9 虽相同，含它的旧块 [9, 2] 与新的 [9, 6] 不同。新串仍要计算位置 2、3、4 三行。",
          "基数树（radix tree）把相同的开头共用一条路径，分歧处再分支，树边可一次记录连续多个编号。可以沿这种树按词元前缀查找，也可以用前一块标识加本块编号序列构造可复用的块键。遇到第一个不同词元，后面的相同字符串也不能跳过分歧继续命中。整块方案还会把可命中长度向下取整到块边界。"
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
        ],
        "formula": {
          "tex": "H=B\\lfloor P/B\\rfloor",
          "symbols": [
            "P 为最长兼容共同前缀词元数",
            "B 为块大小",
            "H 为整块可复用位置数"
          ],
          "assumptions": "仅整块命中，目标块均已驻留且未驱逐；最后位置分数是否需重算由实现决定。"
        }
      },
      {
        "title": "哪些条件必须相容",
        "level": "principles",
        "paragraphs": [
          "相同词元编号只有在相同模型权重、适配器、位置处理与有效条件下才代表同样状态。多模态输入还要核对视觉特征身份；同样的图像占位编号可能代表完全不同的图片。隔离域也可能限制不同用户间复用。",
          "兼容性还涉及运行方式。例如同一基础模型加载两个不同适配器，同编号序列通过不同线性层后可能得到不同状态。缓存索引若只采用提示文字，会把一种条件下的计算交给另一种条件。验证时刻意构造文本相同而适配器或图片不同的负例，同时用完全相同的正例确认确能命中。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          },
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          }
        ]
      },
      {
        "title": "命中率有不同分母",
        "level": "principles",
        "paragraphs": [
          "十次请求有九次复用一个很短前缀，按请求计命中率很高，实际省下的输入词元却可能很少。分别统计可复用的提示词元、真正跳过的计算量、命中请求数和查找耗时。稠密注意力的每位置成本还随上下文变化。",
          "设计命中指标时可以按请求类画分布。系统说明重复的短对话可能有高标准化命中，用户上传文档则常为一次性内容；两者流量比例稍变就会拉动全局命中率。要比较策略，应固定输入轨迹并分别看每类的命中词元、实际首字改善以及因此占用的物理块时间。"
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
        ]
      },
      {
        "title": "驱逐影响未来等待",
        "level": "engineering",
        "paragraphs": [
          "缓存块占用本可服务新请求的空间。优先保留近期或高复用前缀是一种策略，正在被活跃序列使用的块需要受保护。热点更替、并发分支和长尾一次性文档都可能使保留旧状态的成本大于重算收益。"
        ],
        "evidence": [
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          },
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "局部热度与排队",
        "level": "engineering",
        "paragraphs": [
          "多副本路由时，命中最多的实例也许最忙。估计复用节约的预填充时间，再与额外排队及远程搬运比较。用相同到达轨迹分别测试冷缓存、预热和流量切换后，才能判断策略在稳态与突发下的效果。",
          "从冷启动开始重放同一组有共享的提示，记录第一次必需构建前缀的成本，后续命中收益以及驱逐后的重建。若实验只让所有提示重复顺序执行，结果会高估生产中多人交错、缓存受压力时的命中。再加入只使用一次的长提示，观察它会否挤走随后马上需要的热点。"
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
      }
    ],
    "workedExamples": [
      {
        "title": "整块命中",
        "steps": [
          "两条长度 25 的提示前 19 个词元相同，块长 8，前缀对应块都已在池内。",
          "19/8 向下取整为 2，命中 16 个；第 3 块含分歧，不可作为同一块复用。"
        ],
        "result": "新提示至少还需处理 25−16＝9 个后缀词元。"
      },
      {
        "title": "请求率和词元率",
        "steps": [
          "10 条请求中，9 条各长 10 并命中 2 个，另 1 条长 910 且未命中。",
          "有命中的请求占 9/10；总提示词元 90＋910＝1000，命中共 18。"
        ],
        "result": "请求命中率 90%，词元命中率仅 1.8%，两者应并列标明。"
      }
    ],
    "takeaways": [
      "复用需要相同因果历史",
      "兼容性键应覆盖模型和输入状态",
      "缓存节省需与驻留成本及排队共同计量"
    ],
    "pitfalls": [
      "把相同后缀当命中",
      "用请求命中率代替省下的计算",
      "假定冷启动就有热前缀"
    ],
    "quizzes": [
      {
        "question": "两条多模态请求占位符相同但图片不同，可仅按编号共享吗？",
        "options": [
          "可以，编号相同即可",
          "只要输出上限相同即可",
          "应核对图片或视觉特征身份"
        ],
        "correct": 2,
        "explanation": "视觉表示参与前缀前向，编号相同不足以证明历史状态相同。"
      },
      {
        "question": "缓存命中最多的副本为何可能不是最快？",
        "options": [
          "额外排队可超过省下的预填充",
          "命中必然使模型质量下降",
          "所有副本永远同时空闲"
        ],
        "correct": 0,
        "explanation": "总等待同时受队列和剩余工作影响，路由需要估算两者。"
      }
    ],
    "labIds": [
      "prefix-cache",
      "paging"
    ],
    "evidence": [
      {
        "sourceId": "sglang",
        "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
      },
      {
        "sourceId": "preble",
        "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "dynamo-docs",
        "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
      }
    ]
  }
]
