import type { Lesson } from '../types.ts'

export const schedulingLessons: Lesson[] = [
  {
    "id": "batching",
    "index": 21,
    "moduleId": "scheduling",
    "title": "让不同请求在迭代边界交接",
    "kicker": "连续批处理",
    "summary": "跟踪 A、B、C 在每轮开始和结束时的状态，比较固定成员与途中补位如何影响新请求首词元和已有请求的续字。",
    "question": "为什么一个长回答不必让同批所有短回答一直占着位置？",
    "prerequisites": [
      "prefill-decode",
      "metrics"
    ],
    "objectives": [
      "手排静态批与连续批的槽位",
      "分别核对序列槽、每轮词元预算和 KV 容量",
      "解释吞吐与排队的折中"
    ],
    "analogy": {
      "text": "拼车允许途中下客后再上客，使座位不必一直空着。",
      "limit": "推理要在迭代与资源允许的边界换人，不能随时在正在执行的矩阵中插入新行。"
    },
    "sections": [
      {
        "title": "一轮里到底合并什么",
        "level": "beginner",
        "paragraphs": [
          "假设 A、B 各生成了一部分答案。下一步，A 把上一词元的编号送回模型，B 也送入自己的上一词元。两条序列在同一次前向中使用同一套模型权重，各自读取自己的 KV 缓存，所以 A 看不到 B 的历史。普通解码每条序列本轮输入一个位置，结束时各产出一个新编号。",
          "迭代（iteration）是调度器一次选定工作、提交模型计算、收回结果并更新状态的轮次。模型计算可能包括许多层和多个算子。一轮可以推进多条解码，也可以处理预填充，后者可一次消耗多个输入位置。结果通过本轮行号映射回请求 ID，下一轮同一行可以属于另一个请求。"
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
        ]
      },
      {
        "title": "排队、接纳、活跃和完成",
        "level": "beginner",
        "paragraphs": [
          "请求到达后可以先留在等待队列。接纳（admission）是在资源检查通过后，让等待请求取得一个活跃序列槽，进入模型执行范围。活跃表示已经接纳，某一轮仍可能因预算用尽而没有推进。完成表示达到停止条件，下一轮不再为它安排输入位置。",
          "空槽表示有一个序列名额没被活跃请求占用。比如 B 结束后空出一个槽，C 仍可能排队。固定批暂不允许补位，连续批接纳 C 时也可能缺可分配的 KV 空间。观察时间线时分别写下活跃集合、实际执行的工作、已完成请求和等待队列，就能看出空槽为什么没填上。"
        ],
        "evidence": [
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "在批处理实验里追踪 A、B、C",
        "level": "beginner",
        "paragraphs": [
          "从 0 ms 起看一段教学轨迹。A、B 的首词元已在演示前交付，现在分别还需解码 6 个和 2 个续写词元。后文的 A1、B1 表示演示中的第一个续写词元。C 在 1 ms 到达，提示长 8 个词元，共需 2 个输出。有 2 个序列槽，每轮最多处理 16 个输入位置，C 的提示每段最多处理 3 个位置，缓存充足。每个提示位置耗时 1 ms，只要一轮内有解码就另加 1 ms，多条解码共享这个 1 ms。忽略网络和其他固定开销，输出统一在轮末交付。",
          "两种规则都在 1 ms 交付 A1、B1，在 2 ms 交付 A2、B2。此时 B 完成、C 已排队。静态批到 A 完成才允许 C 补入，2–6 ms 的四轮都只执行 A，B 原来的位置没有计算工作，但仍留在这批的名额里。连续批在 2 ms 边界就接纳 C，下一轮同时执行 A 的一步和 C 的 3 个提示位置，4 ms 之后在 6 ms 交付 A3。完整轮次与队列变化见本章两则算例，可在批处理实验中跟着时间推进。",
          "C 的首词元时间（TTFT）从它自己的 1 ms 到达算起。静态批排队 5 ms，再完成 8 ms 的预填充，TTFT 为 13 ms。连续批排队只要 1 ms，但交付首词元之前的三轮都含 A 的解码，各多 1 ms，所以 TTFT 是 1＋8＋3＝12 ms。少等的 4 ms 抵掉这三轮的额外时间，净省 1 ms。看 A 的相邻输出，静态批间隔都是 1 ms，连续批有两次 4 ms。"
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
        "title": "把三个上限写在不同的账上",
        "level": "beginner",
        "paragraphs": [
          "序列槽的单位是条，回答有几条活跃序列。词元预算的单位是本轮新算的输入位置，回答一次前向要处理几个新位置。KV 容量的单位可以是块或字节，回答已经记下的历史和新写入的状态能否同时放进显存。A+C 这轮用 2 条序列、1＋3＝4 个输入位置，仍要保留 A 以前的 KV。",
          "举个独立的缓存例子。一个物理块能存 4 个位置，池里恰好只剩 1 个空闲块。A 已用满自己最后一块，解码一步需要新分配 1 块。C 是新请求，处理头 3 个位置也需要 1 块。两者要 2 块而只剩 1 块。即使有两个槽且 4 个输入位置远低于 16 的当轮预算，调度器也可能只能先让 A 扩块，C 继续排队。"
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
        "title": "有效槽位如何计数",
        "level": "principles",
        "paragraphs": [
          "用本章第一个纯解码小题来数槽位：两条序列共贡献 4 个有效步，2 个槽乘以 3 轮有 6 个槽轮，得到 4/6。这个比值只描述有用解码行占了多少槽轮。换到混合预填充时，一条 C 可以占一个槽却计算多个位置；要比较延迟或设备上实际完成的工作，还需要记每轮时长与输入位置。"
        ],
        "evidence": [
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ],
        "formula": {
          "tex": "U=\\frac{\\sum_t a_t}{C R}",
          "symbols": [
            "a_t 为第 t 轮有效活跃行数",
            "C 为固定槽位上限",
            "R 为轮数",
            "U 为槽位利用率"
          ],
          "assumptions": "教学等成本解码步，不代表 GPU 实测利用率；未计预填充。"
        }
      },
      {
        "title": "同样的预算可能花不同的时间",
        "level": "principles",
        "paragraphs": [
          "普通解码给两条历史长度分别为 10 和 1000 的活跃序列各分配一个输入位置。按稠密因果注意力计算，新查询分别比较 11 和 1001 个可见位置，包括它当前写入缓存的位置。两个解码位置用掉相同数量的当轮预算，读取的历史规模却很不同。相同预算能否在同样时限内跑完，还需看历史长度、设备与算子。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "公平与凑批",
        "level": "principles",
        "paragraphs": [
          "为了扩大批而多等一会儿，可提升权重复用，却直接延长新请求的排队。连续批可以用已有解码工作填满轮次，空载时则可能没有同伴。对交互业务应按到达率扫描，分别观察系统吞吐与首词元等待。",
          "对一批的“平均等待”要说明从何时开始。若服务端故意等十毫秒以凑满批，后到者可能只等一毫秒，早到者等了全部十毫秒。设备处理每人所用的平均资源虽下降，早到用户的首字仍可能变慢。可画请求到达时刻与批启动的间距分布，直接展示谁承担凑批成本。"
        ],
        "evidence": [
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "把状态带回正确请求",
        "level": "engineering",
        "paragraphs": [
          "批行号只是本轮临时位置，请求标识与缓存块表需跨轮稳定。若移除第零行后错误沿用旧行号，采样结果可能交给另一用户。使用不同长度、不同停止标志和取消事件的固定输入，对照独立执行的输出。"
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
        ]
      },
      {
        "title": "区分可行与最优批",
        "level": "engineering",
        "paragraphs": [
          "更大批需要更多历史缓存和工作区，也可能让单轮延长。当显存压力触发抢占或重算，吞吐可能回落。观察每轮批大小、单轮耗时、排队长度和空闲块数，在服务目标下选择工作点。",
          "为验证连续批的价值，固定同一组不同结束长度的序列，比较固定成员与允许途中换人两种调度。不要同时更换内核或扩大显存池，否则很难解释差异。记录每轮有效行、空槽、跨块新增和完成时刻；若无等待请求，原有空槽无工作可填，连续机制本身不会凭空增加吞吐。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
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
        "title": "静态批里的空位",
        "steps": [
          "先用独立的纯解码小题练习数槽位。两槽容纳 X、Y，分别还需 1、3 个解码步，固定批持续 3 轮。",
          "轮中有效行数为 2、1、1，槽位总容量 2×3＝6。"
        ],
        "result": "有效占比 4/6≈66.7%；其中 2 个槽轮可望由后续新请求使用。"
      },
      {
        "title": "连续补入",
        "steps": [
          "令已完成预填充的 Z 在队列里，还需 2 个解码步。与上一例相同，X、Y 在首轮开始。",
          "首轮 X、Y，次轮 Y、Z，第三轮 Y、Z。忽略补位的额外时间开销。"
        ],
        "result": "3 轮完成 6 个有效步，槽位利用率 100%，Z 的首轮仍等了 1 轮。"
      },
      {
        "title": "两槽追踪 A、B、C：静态批",
        "steps": [
          "0–1 ms：活跃 A、B，发 A1、B1。C 在 1 ms 到达并入队。1–2 ms：A、B 发 A2、B2。B 完成，C 仍排队。",
          "2–3 ms：A 发 A3。3–4 ms：A 发 A4。4–5 ms：A 发 A5。5–6 ms：A 发 A6 后完成。这四轮，B 的位置都没有执行工作，固定批暂时不允许 C 补位。",
          "6–9 ms：接纳 C，处理提示位置 1–3。9–12 ms：处理位置 4–6。12–14 ms：处理位置 7–8，轮末发 C1。三轮只有 C，一个槽空着，等待队列已空。",
          "14–15 ms：C 把 C1 作为输入解码，发 C2，C 完成。"
        ],
        "result": "C 排队 6−1＝5 ms，TTFT 为 14−1＝13 ms。A 输出时刻为 [1,2,3,4,5,6] ms，C 为 [14,15] ms。"
      },
      {
        "title": "两槽追踪 A、B、C：连续批",
        "steps": [
          "0–1 ms：活跃 A、B，发 A1、B1。C 在 1 ms 入队。1–2 ms：A、B 发 A2、B2。B 完成。",
          "2–6 ms：接纳 C，队列清空。A 解码一步发 A3，C 处理 3 个位置，累计 3/8。",
          "6–10 ms：A 解码一步发 A4，C 处理 3 个位置，累计 6/8。",
          "10–13 ms：A 解码一步发 A5，C 处理 2 个位置。条件已覆盖完整提示，轮末发 C1。",
          "13–14 ms：A 和 C 各解码一步，发 A6、C2，两条都完成，两个槽释放。"
        ],
        "result": "C 排队 2−1＝1 ms，TTFT 为 13−1＝12 ms。A 输出时刻为 [1,2,6,10,13,14] ms，C 为 [13,14] ms。"
      },
      {
        "title": "反例：批变大，首个结果变慢",
        "steps": [
          "独立教学例。两条单步任务同时到达。假设各自执行要 2 ms，依次完成共要 4 ms。",
          "若把两条合为一轮，假设这一轮花 3 ms 并在轮末交付两个结果。把同一时钟下两个结果的交付时刻并排比较。"
        ],
        "result": "合批完成率从 2/4＝0.5 提高到 2/3≈0.67 条/ms，第一个结果却晚了 1 ms。若只有一条正在跑且队列始终为空，连续批也没有等候者可以补入。"
      }
    ],
    "takeaways": [
      "合批复用权重但保留各自历史",
      "行号只在本轮有效",
      "按服务目标选择批量"
    ],
    "pitfalls": [
      "把槽位利用率当作 GPU 算力利用率",
      "忽略新加入请求的预填充",
      "认为调大批上限就会自动满批"
    ],
    "quizzes": [
      {
        "question": "连续批最基本的接纳边界是？",
        "options": [
          "每条请求整段生成结束后",
          "一次迭代结束并更新状态后",
          "任意硬件乘法中途"
        ],
        "correct": 1,
        "explanation": "迭代边界提供安全点，可回收结束序列并建立新一轮的输入映射。"
      },
      {
        "question": "两批活跃序列数相同，解码耗时为何可能不同？",
        "options": [
          "每条请求一定同速",
          "模型词表跟随批大小改变",
          "可见历史长度与内存访问量不同"
        ],
        "correct": 2,
        "explanation": "相同行数只固定一种形状，注意力还要读取各序列自己的历史。"
      },
      {
        "question": "有一个空序列槽，当轮预算还有 6 个输入位置。C 的第一段需 3 个位置，但 KV 池所有块都在使用。C 能直接开始吗？",
        "options": [
          "能，因为 6 大于 3",
          "能，把空序列槽换成 KV 块",
          "需先获得可分配的 KV 块，或等待资源可用"
        ],
        "correct": 2,
        "explanation": "C 尚无块来存提示历史。空槽代表还有活跃序列名额，剩余词元预算代表还能计算新输入位置。两者都不会替 C 保存 KV。"
      }
    ],
    "labIds": [
      "batching",
      "lifecycle"
    ],
    "evidence": [
      {
        "sourceId": "orca",
        "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  },
  {
    "id": "chunked-prefill",
    "index": 22,
    "moduleId": "scheduling",
    "title": "把长提示拆进多轮",
    "kicker": "分块预填充",
    "summary": "一段很长的输入既影响自身首字，也可能拖住正在输出的邻居。用逐轮预算把长工作拆开，追踪跨段依赖与首词元产生时机。",
    "question": "把提示拆成小段会让第一个答案词元提前出现吗？",
    "prerequisites": [
      "batching"
    ],
    "objectives": [
      "为混合迭代分配解码与提示预算",
      "说明片段之间如何复用缓存",
      "解释块大小对 TTFT 和续字间隔的双向影响"
    ],
    "analogy": {
      "text": "柜台处理一厚摞文件时分批盖章，间隙可服务只需一步的客户。",
      "limit": "提示的后段依赖此前全部状态，不能把每一叠当作独立问题提交给模型。"
    },
    "sections": [
      {
        "title": "为什么已有请求会卡在长提示前",
        "level": "beginner",
        "paragraphs": [
          "仍看批处理章的 A、B、C。B 在 2 ms 完成，已经持续输出的 A 上一个续写词元也在 2 ms 发出。若把 C 的 8 个提示位置和 A 的下一次解码放在同一轮，按教学计时成本，这轮要 8×1＋1＝9 ms。该轮在 11 ms 交付，A 两个相邻输出之间等了 9 ms。",
          "分块预填充（chunked prefill）把同一个提示的计算拆成连续的几段，分别安排到不同迭代。每轮都能重新给 A 一个解码位置。若 C 每段最多 3 个位置，第一轮耗时 3×1＋1＝4 ms，A 在 6 ms 就能继续输出。C 自己还得完成后两段，首词元可能更晚。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "分段后，后面的词元还能看见什么",
        "level": "beginner",
        "paragraphs": [
          "给 C 的提示依序编号 1–8。第一段处理 1–3，留下这三个位置的 KV。第二段继续按 4–6 的原位置计算。以位置 5 为例，它既能读第一段缓存的 1–3，也能读本段中的 4、5。因果遮罩规定每个查询只看自身和前面的位置，因此位置 6 对位置 5 不可见。第三段的位置 8 读全体 1–8。",
          "逐位置数可见连接，三段各有 1＋2＋3＝6、4＋5＋6＝15、7＋8＝15 对，共 36 对，正好等于一次处理完整提示的 8×9/2。如果把 3、3、2 个词元当成三个独立提示，只有 6＋6＋3＝15 对，21 个跨段连接会丢失。这里数的是单层单头的合法查询与键位置对，实际内核执行量另算。"
        ],
        "evidence": [
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          },
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          }
        ]
      },
      {
        "title": "首词元出现在最后一段的轮末",
        "level": "beginner",
        "paragraphs": [
          "C 处理完位置 3 时，只知道提示的前三个词元。处理完位置 6 时，仍缺最后两个。到 13 ms 时，位置 8 的计算给出基于完整提示的下一个词元分数，从这组分数选出 C1，并在该轮末交付。排在 13–14 ms 的普通解码才会把 C1 作为新输入，交付 C2。",
          "把这两件事分在时间线上：C1 的产生依赖全提示，C2 的产生还依赖 C1。C 的两个输出只需一次普通解码。若服务期望生成 G 个输出，在典型自回归路径里，最后一段预填充给出第一个输出，之后还有 G−1 次普通解码。生成完就停止时，最后发出的词元可以从未作为输入写入 KV。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "拿余下预算切下一段",
        "level": "beginner",
        "paragraphs": [
          "当轮预算为 16 个新输入位置。2 ms 边界上先为 A 保留 1 个，剩下 15 个。C 还余 8 个，但段长上限为 3，所以实际接着算 3 个。6 ms 边界 C 余 5 个，取 3。10 ms 边界 C 只余 2 个，取 2。任何剩余预算都可以空着。到 13 ms，A、C 各保留一个解码位置，C 已无提示位置待处理。",
          "段长上限约束一次最多给这条提示多少位置。当轮词元预算约束所有入选工作之和。独立地把预算降到 3、保留 A 的 1 个位置，即使段长上限仍为 3，C 当轮最多只获 2 个新位置。若预算全部交给解码，C 可以处于活跃状态却没有推进。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "把预算规则写成可核算的式子",
        "level": "principles",
        "paragraphs": [
          "先给入选的 d 条普通解码各分配一个输入位置，再从剩余预算里选提示段。在只有一条待做预填充的教学规则下，从段长上限、提示余量和预算余量中取最小值。这一轮能否实际执行还要检查序列槽、可分配 KV 与后端约束。",
          "若每轮都固定优先解码，且每轮解码位置数等于预算，公式每轮都给出 c＝0。让长提示占用一个活跃槽并不能保证它有任何进展。后续公平调度章会用服务份额和等待年龄处理这个情况。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ],
        "formula": {
          "tex": "c=\\min(K,R,Q-d)",
          "symbols": [
            "Q 为本轮新输入位置预算",
            "d 为优先服务的解码位置数",
            "K 为每段位置数上限",
            "R 为提示剩余长度",
            "c 为可处理段长"
          ],
          "assumptions": "0≤d≤Q，只有一条待做预填充的提示，每条普通解码消耗一个位置，其他资源也允许这些位置执行。"
        }
      },
      {
        "title": "工作量并非只看段长",
        "level": "principles",
        "paragraphs": [
          "相同大小的后段拥有更长的历史，注意力访问较多。切得太小会增加调度与启动次数，并减弱大矩阵的复用；切得太大则增加单轮延迟。选择块大小时，应比较每段实际耗时、首字分布与已有请求的最大停顿。",
          "预算也可能因内存而无法用完。假定本轮还能容纳八个提示位置，但空闲块只有一个，且多个请求都卡在扩块边界。即使算术预算尚余，物理槽仍可能只允许某一条请求向前。应同时记录因 token 预算、序列上限和缓存不足被推迟的原因，再决定调整哪种限制。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "避免首字饥饿",
        "level": "engineering",
        "paragraphs": [
          "同时对正在输出的请求和等待首字的请求设目标。可限制极长预填充占用、给等待过久的请求保留预算，或在低解码负载时允许更大段。规则要能解释当 d 已占满预算时，新提示何时获得实质进展。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          }
        ]
      },
      {
        "title": "验证分段等价",
        "level": "engineering",
        "paragraphs": [
          "使用相同输入、模型和位置编码，将整段与不同切分点的输出分数比较。重点测跨页、块长减一、最后只剩一个位置的情况。再对混合到达轨迹记录每轮预填充数与解码数，避免把形状变化误归因给算法错误。",
          "扫描段长时可选择固定输入、不同背景解码数量的二维对照。低负载下小段可能只增加发起次数；高负载下它让短请求更均匀地出字。记录最慢的相邻输出间隔而不只平均 TPOT，能揭示单个长段造成的一次明显卡顿。对新长请求则报告实际等了多少轮才进入第一段。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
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
        "title": "排出四轮",
        "steps": [
          "提示余 21 个位置，每轮预算 10，每轮已有 4 个解码位置。",
          "每轮至多留 6 个给提示，依序处理 6、6、6、3；最后一轮仍给解码留 4。"
        ],
        "result": "提示需 4 轮才能产生针对全提示的首个输出，最后一轮剩余预算 3。"
      },
      {
        "title": "同一组请求：段长 3 与段长 8",
        "steps": [
          "连续批在 2 ms 接纳 C。预算 16，段长 3 时，从 2 ms 起有三次混合迭代，时长为 4、4、3 ms。C 在最后一段结束时发 C1。A 输出时刻 [1,2,6,10,13,14] ms，C 输出时刻 [13,14] ms。",
          "只把段长改为 8。2–11 ms 花 8＋1＝9 ms 处理整条 C 提示和一步 A 解码，轮末发 A3 和 C1。11–12 ms 两条各解码一步，发 A4 和 C2，C 完成。12–13 ms 只发 A5，13–14 ms 只发 A6，A 完成。A 输出时刻 [1,2,11,12,13,14] ms，C 输出时刻 [11,12] ms。",
          "把两种配置的相邻 A 输出时刻相减，分别得到 [1,4,4,3,1] 和 [1,9,1,1,1] ms。C 之前都等待 1 ms，也都计算 8 个提示位置。段长 3 在 C 发首词元前插入了 3 步 A 的解码，段长 8 只插入了 1 步，因此 C 的 TTFT 相差 2 ms。两种配置都在 14 ms 结束。"
        ],
        "result": "段长 3 与 8 给 A 的最大续字间隔分别为 4 ms 和 9 ms，给 C 的 TTFT 分别为 12 ms 和 10 ms。此结果依赖教学计时。实机每段成本随所读历史、批形状、内核与启动开销变化。"
      }
    ],
    "takeaways": [
      "先留解码预算再分配提示只是策略之一",
      "分段必须延续同一因果历史",
      "分别评价首字与流式停顿"
    ],
    "pitfalls": [
      "每一段都独立从位置零编码",
      "把分块误认为更少的有效注意力连接",
      "无限优先解码而无首字进展保障"
    ],
    "quizzes": [
      {
        "question": "中间段处理完可以当作完整提示生成回答吗？",
        "options": [
          "可以，前缀一定已包含答案",
          "只看段大小是否为偶数",
          "应等最后一段补齐问题"
        ],
        "correct": 2,
        "explanation": "下一个答案词元以完整提示为条件，中间阶段只构建部分历史状态。"
      },
      {
        "question": "Q＝16，d＝14，剩余提示 9，段长上限 3，本轮按给定规则处理多少提示位置？",
        "options": [
          "2 个位置",
          "9 个位置",
          "16 个位置"
        ],
        "correct": 0,
        "explanation": "扣除已有解码需求剩余两个位置，未完成提示延续到后续轮次。"
      }
    ],
    "labIds": [
      "chunked-prefill",
      "batching"
    ],
    "evidence": [
      {
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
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
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
      },
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      },
      {
        "sourceId": "fastserve",
        "locator": "Design · Preemptive Scheduling 与内存管理"
      },
      {
        "sourceId": "flashinfer",
        "locator": "Design · Attention State、KV Cache Layout 与动态负载"
      }
    ]
  },
  {
    "id": "scheduling",
    "index": 23,
    "moduleId": "scheduling",
    "title": "谁先上卡，谁能持续前进",
    "kicker": "公平调度",
    "summary": "从到达、等待、服务与完成画出请求甘特图，比较先来先服务、短任务优先与抢占。把公平目标写成可观察的最大等待和服务份额。",
    "question": "当输出长度在生成前未知，调度器怎样照顾短请求又避免长请求挨饿？",
    "prerequisites": [
      "batching",
      "chunked-prefill"
    ],
    "objectives": [
      "区分响应时间、排队时间和服务量",
      "构造短优先下的长请求饥饿",
      "计算抢占后的附加成本"
    ],
    "analogy": {
      "text": "医院分诊可以按到达顺序、紧急程度和等待时间安排，但重新转床本身也耗时。",
      "limit": "生成长度事先未知，暂停请求还占历史缓存或需要未来重算，移动代价不可忽略。"
    },
    "sections": [
      {
        "title": "先定义谁在等",
        "level": "beginner",
        "paragraphs": [
          "接着读 A、B、C 的连续批。C 从 1 ms 到 2 ms 还在等待队列，首次执行要等 1 ms。从到达直到首词元的 TTFT 为 13−1＝12 ms，其中包括接纳后的三轮预填充。C 到 14 ms 才完成，响应时间为 14−1＝13 ms。日志同时记录到达、接纳、首词元和完成时刻，才能看出等待在哪一段。",
          "对于已经开始流式输出的 A，还要看中途两个词元之间的等待。例如 2 ms 交付 A2、6 ms 交付 A3，中间 4 ms。这个例子里两条请求共用混合迭代，不能把共同的 4 ms 当作两条请求各自独占的设备时间。下面的等待公式只用于可逐段计量服务时间的串行例子。"
        ],
        "evidence": [
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ],
        "formula": {
          "tex": "W_i=C_i-A_i-S_i",
          "symbols": [
            "A_i、C_i 为到达与完成时刻",
            "S_i 为实际服务总时长",
            "W_i 为累计等待"
          ],
          "assumptions": "单服务器串行教学模型，无并行服务，抢占时各段服务累计。"
        }
      },
      {
        "title": "顺序决定尾部",
        "level": "beginner",
        "paragraphs": [
          "先来先服务（FIFO）按到达次序选请求。队首先占住唯一槽，后到的小请求就得等。严格按队首接纳也会遇到队首暂时缺资源的情况，安全地跳过它需要另订规则。短任务优先试着先完成最短的一条。提示长度能在分词后数出来，生成长度通常要等停止时才知道。将最大输出长度当真实长度会把本来很短的回答估长。低估则可能让长请求挤占快车道。",
          "假设只有一个槽，两条同时到达，后台工作要 8 ms，交互工作要 2 ms。后台先行让交互等 8 ms。让交互先行则由后台等 2 ms。两种排法都在 10 ms 清完，同一次排序能改变等待分布，却没有省掉计算。"
        ],
        "evidence": [
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          },
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          }
        ]
      },
      {
        "title": "一直有短请求时，长请求怎样挨饿",
        "level": "beginner",
        "paragraphs": [
          "饥饿（starvation）是一个有资格得到服务的请求持续得不到进展。独立教学例使用单执行槽，长请求 L 在 0 ms 到达，需要 4 个可分批执行的 1 ms 步。每个整数毫秒到来一个只需 1 ms 的短请求 S0、S1、S2……，同一边界先把新请求入队。严格短优先依次服务 S0、S1、S2，之后仍总有更短的活可选，L 获得 0 步，等待年龄一直上升。",
          "保留一条例外：只要 L 资源可行且已连续等满 3 轮，接下来先给它 1 步。于是 0–3 ms 的前三轮同前，3–4 ms 给 L，它还剩 3 步，S3 至少晚 1 ms 得到服务。这个例子说明公平保障的成本：固定产能下，给 L 的每一轮都会挤占短请求的服务时间。若短请求以每轮一条持续到达，积压也必须计入。"
        ],
        "evidence": [
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "重分轮次、暂停和释放各发生在何时",
        "level": "beginner",
        "paragraphs": [
          "在 A、B、C 的例子里，B 已经正常完成，接下来用它空出的槽给 C，B 无需恢复。如果所有槽都被未完成的请求占用，立刻服务 C 则可能要等一个安全边界，再暂停其中一条并交出所需资源。这种让未完成任务先让位的操作叫抢占（preemption）。",
          "暂停后有三种去处。保留已有 KV 可以直接续算，缓存空间仍被占着。移到别的内存可以腾出显存，但需要搬出、搬回。丢弃旧 KV 可以腾出空间，恢复时要重算历史。先决定缺的是序列槽还是显存块，再算短请求节省的时间、后台增加的时间和额外设备工作。"
        ],
        "evidence": [
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "用服务历史修正优先级",
        "level": "principles",
        "paragraphs": [
          "可按已经消耗的工作量调整优先级，为短任务提供快速通道；又可给等待过久者提升优先级，或为各类任务保留服务配额。设计规则时必须明确调度点是每轮、每段还是达到时间片之后，以及何谓进展。",
          "服务历史可按不同单位计量。按已获得词元数计简单，但一个长历史解码词元可能比短历史昂贵；按设备毫秒计更接近资源公平，却需在合批时决定怎样归属共同成本。选择哪一单位取决于承诺的是服务进度、计算份额还是用户等待上限，不能用一种指标自动代表三者。"
        ],
        "evidence": [
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "暂停的状态去哪",
        "level": "principles",
        "paragraphs": [
          "若暂停后要双向搬运相同大小的 KV，且两次拷贝完全串行，纯传输时间约为 2×字节数÷有效带宽。这个估算还需加同步、重新入队和缓存分配成本。比如教学例中搬出和搬入各耗 1 ms，系统就要用 2 ms 的切换开销交换短请求较早的完成时刻。",
          "抢占的价值还取决于剩余时间。如果长任务几乎完成，此时搬出巨大缓存再切回来，短任务提前的时间可能很少。相反，若后面还有大量工作且高优先级请求马上到期，值得支付一定切换费。由于剩余输出未知，应明确估计依据，记录预测误差与错误抢占带来的重复工作。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          },
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          }
        ]
      },
      {
        "title": "验证公平需看谁被漏掉",
        "level": "engineering",
        "paragraphs": [
          "平均延迟只对完成者计量时，尚未完成的长流量会在统计中消失。记录每个租户到达量、完成量、被拒与等待中的年龄，分输出长度和优先级报告。最大等待、长期服务份额和首字达标率分别回答不同问题。"
        ],
        "evidence": [
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      },
      {
        "title": "设计反例",
        "level": "engineering",
        "paragraphs": [
          "制造一个持续有新短请求的轨迹，再加入一条早到的长请求，观察它是否在有限轮数内前进。随后制造缓存接近上限的场景，检查老化规则是否能在资源可行时兑现服务，并记录不可接纳时的明确结果。",
          "给公平性设置一个能被推翻的验收条件，例如“只要资源可行，任何保持等待的租户在连续若干轮内至少获得一次服务”。这比只说兼顾公平更容易验证。再定义例外情形，例如单请求已超过物理容量时应明确拒绝，而不能一直放在优先队首堵住所有可执行请求。"
        ],
        "evidence": [
          {
            "sourceId": "fastserve",
            "locator": "Design · Preemptive Scheduling 与内存管理"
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
        "title": "比较两种顺序",
        "steps": [
          "A、B 同时到达，服务分别需 8、2 ms，均不可抢占。A 先时 A 等 0 ms、B 等 8 ms。",
          "B 先时 A 等 2 ms、B 等 0 ms。分别对两条请求取平均，完成整批仍需 10 ms。"
        ],
        "result": "平均等待由 4 ms 变为 1 ms，A 的等待同时从 0 增为 2 ms。"
      },
      {
        "title": "算抢占是否值得",
        "steps": [
          "长任务还需 6 ms，新短任务需 1 ms。教学假设切出和切回各用 1 ms，完全串行。",
          "不抢占时长任务 6 ms 后完成，短任务 7 ms 后完成。抢占时先切出 1 ms，再服务 1 ms，短任务在 2 ms 完成。再切回 1 ms，长任务从 3 ms 继续，直到 9 ms 完成。"
        ],
        "result": "短任务提前 5 ms，但整批由 7 ms 延至 9 ms，须依据目标决定。"
      }
    ],
    "takeaways": [
      "等待包括中途暂停",
      "优先级需有防饥饿条件",
      "把缓存去向计入抢占成本"
    ],
    "pitfalls": [
      "假定输出长度已知",
      "只对已完成者证明公平",
      "将暂停与显存立即释放混为一谈"
    ],
    "quizzes": [
      {
        "question": "严格短作业优先时不断有新短作业，最该追踪哪个量？",
        "options": [
          "最长等待者的年龄与已获服务量",
          "最快十条的均值",
          "权重文件日期"
        ],
        "correct": 0,
        "explanation": "平均值可能持续好看，长请求却得不到服务，年龄和进展能揭示饥饿。"
      },
      {
        "question": "抢占后决定丢弃 KV，恢复时增加什么成本？",
        "options": [
          "自动减少前向层数",
          "重建被丢弃前缀的计算",
          "词表永远变小"
        ],
        "correct": 1,
        "explanation": "恢复完整条件分布需要对应历史状态，丢弃的状态须由前缀重算得到。"
      }
    ],
    "labIds": [
      "fairness",
      "batching"
    ],
    "evidence": [
      {
        "sourceId": "fastserve",
        "locator": "Design · Preemptive Scheduling 与内存管理"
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
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  },
  {
    "id": "speculation",
    "index": 24,
    "moduleId": "scheduling",
    "title": "草稿提出，目标模型验证",
    "kicker": "投机解码",
    "summary": "用一条候选链理解多位置验证、接受与纠正。把接受长度换成单位有效输出时间，区分贪心一致性与随机采样的分布保持。",
    "question": "让小模型猜答案，怎样既省目标调用又保留目标模型的生成规则？",
    "prerequisites": [
      "prefill-decode",
      "metrics"
    ],
    "objectives": [
      "追踪首个拒绝位置之后的状态",
      "解释随机采样接受概率与残差",
      "用每轮成本和有效输出量判断收益"
    ],
    "analogy": {
      "text": "校对员一次检查一串预填答案，直到第一处错误后改正，再继续下一批。",
      "limit": "随机采样需要按概率纠正分布，简单比较两个随机抽样的编号不具备同样保证。"
    },
    "sections": [
      {
        "title": "一轮发生什么",
        "level": "beginner",
        "paragraphs": [
          "草稿模型从当前前缀逐个提议若干编号。目标模型把这些已知候选视作一段序列并行算出条件分布，用因果遮罩确保每一位置只看已接受前缀与此前候选。验证一次能覆盖多步，草稿的生成成本仍然存在。",
          "把一轮提案写成甲、乙、丙。目标验证第二个时必须以甲为条件，验证第三个时必须以甲乙为条件，因此仍是因果计算；便利之处在于候选编号已经给出，可以用一次前向得到这些条件下的分数。若第一项就失败，后面两行虽然算过，但它们属于错误条件，不能直接拿来输出。"
        ],
        "evidence": [
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
          }
        ]
      },
      {
        "title": "贪心与随机分开",
        "level": "beginner",
        "paragraphs": [
          "若目标采用贪心，可逐位比较候选与目标最大分数编号；首次不同时发出目标选择，并舍弃后续依赖错误前缀的草稿。随机采样要保留目标概率，不能把“两个随机候选相同才接受”当作正确替代。"
        ],
        "evidence": [
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
          }
        ]
      },
      {
        "title": "把 p、q 和一次拒绝说清楚",
        "level": "beginner",
        "paragraphs": [
          "概率分布是一组总和为 1 的候选概率。q 表示草稿模型在当前前缀下的分布，p 表示我们希望保留的目标模型分布。草稿先按 q 抽一个候选 x，再以 min(1,p(x)/q(x)) 的概率接受它；min 表示取较小值。被实际抽中的候选有 q(x)>0，未被抽中的零概率项无需相除。",
          "用下方二词元例子演算：q 给甲 0.8、乙 0.2，p 各给 0.5。甲的接受率 0.625，让直接交付甲的概率变为 0.8×0.625＝0.5；乙接受率为 1，直接交付乙的概率为 0.2。余下总拒绝概率 0.3，从目标比草稿多的正残差中补抽；本例只有乙缺 0.3，所以最终乙也为 0.5。这些是概率，不承诺每十次实验恰好有五次甲。",
          "贪心路径更容易先看懂：草稿依次给甲、乙、丙；目标在相应前缀下选甲、丁。先交付甲，再交付目标纠正的丁，丢弃丙，因为丙以甲乙为前文，无法作为甲丁之后的结果。随机采样的接受公式是在此基础上保持目标分布的要求。",
          "算例二另设草稿长度 k＝2，每步在前面已接受的条件下接受概率都为 a＝0.5；两步都通过时还能从目标多拿一个。至少发一个，能发第二个的概率为 a，第三个为 a²，所以期望数 1＋a＋a²。期望是大量重复时每轮输出数的平均，不是某轮真的交付 1.75 个词元。真实接受率会随位置和前文改变，这里的固定 a 只是估时假设。"
        ],
        "evidence": [
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
          }
        ]
      },
      {
        "title": "接受和纠正",
        "level": "principles",
        "paragraphs": [
          "草稿在某位置按 q 产生 x，目标概率 p(x)。对 q(x)>0 的候选，以 min(1,p(x)/q(x)) 接受；拒绝则从归一化的正残差 max(p−q,0) 采样。全部候选通过时，标准算法还可从目标额外给出一个词元。",
          "接受规则也可以从概率质量拆解理解。对任一候选 x，提案产生且直接通过的总质量为 min(p(x),q(x))。把这些质量从目标各项扣掉，只剩那些提案概率偏低的词元还缺质量；拒绝时按这部分重新分配，就能补回目标分布。若遗漏残差采样，仅保留通过结果会系统偏向提案。"
        ],
        "evidence": [
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
          }
        ]
      },
      {
        "title": "成功率如何影响产量",
        "level": "principles",
        "paragraphs": [
          "后面的候选只有在前面全部通过时才有价值。若每位条件接受率都近似 a，长度 k 的单链期望发出量为 1＋a＋⋯＋a^k，包含纠正或额外词元。真实接受率随位置、话题和温度变化，应从轨迹估计。",
          "提案越长不一定越划算。第一个额外候选只需前一项通过才有价值，更远位置须更长连续前缀全部通过；与此同时草稿开销和验证形状却会增长。可用每个提案深度的“被实际提交比例”画曲线，再比较增加一位的边际产量与新增时间，而不是只报告统一的平均接受率。"
        ],
        "evidence": [
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
          }
        ],
        "formula": {
          "tex": "\\mathbb E[N]=\\sum_{j=0}^{k}a^j",
          "symbols": [
            "k 为提案长度",
            "a 为每位置在此前通过条件下的接受率",
            "N 为一轮发出数"
          ],
          "assumptions": "链式验证，恒定条件接受率，含纠正或奖励词元，无提前停止与输出长度截断。"
        }
      },
      {
        "title": "计算盈亏点",
        "level": "engineering",
        "paragraphs": [
          "每轮时间包括草稿串行步骤、目标验证、状态更新和可能的排队。用每轮平均用时除以平均有效输出，再和基线每词元成本比较。高并发时目标原本已充分利用权重，验证额外位置会与其他请求抢预算。"
        ],
        "evidence": [
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
          },
          {
            "sourceId": "orca",
            "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
          }
        ]
      },
      {
        "title": "缓存提交与回滚",
        "level": "engineering",
        "paragraphs": [
          "候选被拒后，后续状态依赖错误历史，不能直接保留为已提交前缀。让两个模型各自维护兼容状态，记录提议数、通过的连续前缀长度、实际发出量与回滚开销。设定停止标志时还要截断多发的后续词元。",
          "对随机验证应比较分布而非要求同一种子生成逐位相同文本，不同实现使用随机数的次序可能不同。可先在极小词表上枚举或大量抽样检查经验概率，再验证停止和缓存回滚；贪心模式则可以逐位置与目标单独生成对齐。质量验证完毕后，再单独测单位有效词元成本。"
        ],
        "evidence": [
          {
            "sourceId": "speculative",
            "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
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
        "title": "检查两类概率",
        "steps": [
          "词表只有甲乙，q＝(0.8,0.2)，p＝(0.5,0.5)。甲的接受率 0.5/0.8＝0.625，乙总是接受。",
          "直接发甲概率 0.8×0.625＝0.5，直接发乙 0.2。拒绝质量 0.3 只落到正残差乙。"
        ],
        "result": "最终概率为 (0.5,0.5)，正好还原给定目标分布。"
      },
      {
        "title": "算是否合算",
        "steps": [
          "k＝2、a＝0.5，期望发出 1＋0.5＋0.25＝1.75 个。教学假设一轮草稿和验证总计 21 ms。",
          "21/1.75＝12 ms/有效词元；与相同负载基线 10 ms/词元比较。"
        ],
        "result": "这组假设下每词元多 2 ms，即使某些轮能一次发 3 个也无整体收益。"
      }
    ],
    "takeaways": [
      "单链只保留连续通过前缀",
      "随机接受需要目标与提案概率",
      "成本分母用实际发出词元"
    ],
    "pitfalls": [
      "把两次随机抽样碰巧相等当接受规则",
      "拒绝后继续使用后面的缓存",
      "只报接受率不报验证时间"
    ],
    "quizzes": [
      {
        "question": "一处候选被拒后为何丢弃后续候选？",
        "options": [
          "所有草稿都必须永久删除",
          "后续候选基于已被否决的前缀",
          "目标模型无法处理多位置"
        ],
        "correct": 1,
        "explanation": "后续条件分布已经改变，原提案链的后段无法作为当前连续前缀直接提交。"
      },
      {
        "question": "一轮平均发 2 个且耗 18 ms，基线 10 ms/词元，教学收益怎样？",
        "options": [
          "平均每词元 18 ms",
          "每词元 36 ms",
          "平均每词元 9 ms"
        ],
        "correct": 2,
        "explanation": "用总轮时除以平均有效产量，得到同口径的 9 ms/词元。"
      }
    ],
    "labIds": [
      "speculation"
    ],
    "evidence": [
      {
        "sourceId": "speculative",
        "locator": "Algorithm 1 · Speculative Sampling 与 Expected Improvement"
      },
      {
        "sourceId": "orca",
        "locator": "Design · Iteration-Level Scheduling 与 Selective Batching"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      }
    ]
  },
  {
    "id": "long-context",
    "index": 25,
    "moduleId": "scheduling",
    "title": "长窗口的三笔不同成本",
    "kicker": "长上下文",
    "summary": "把“支持很长输入”拆为能否接纳、能否及时生成、能否正确使用远处信息。逐项计算预填充连接、解码扫描与历史状态。",
    "question": "窗口长度翻倍，哪些量约翻倍，哪些可能接近四倍？",
    "prerequisites": [
      "kv-cache",
      "flashattention",
      "chunked-prefill"
    ],
    "objectives": [
      "推导稠密因果连接数",
      "分别估计解码单步流量与缓存容量",
      "比较截断、检索与精确分块的语义差异"
    ],
    "analogy": {
      "text": "翻旧档时，存放档案的柜子、第一次建立全套索引和每次查一条的时间是三张账。",
      "limit": "模型能读到远处位置，并不意味着它能在众多干扰项中准确使用该信息。"
    },
    "sections": [
      {
        "title": "长度从哪里开始算",
        "level": "beginner",
        "paragraphs": [
          "系统提示、聊天历史、检索片段、视觉表示及待生成输出可能共用一个上下文上限。先按模型实际输入统计长度，再看框架限制和可用显存。位置编码宣称可扩展并不保证本机能接纳，更不等于长文检索质量达标。",
          "把可用长度看成几道同时满足的门槛。模型配置允许的位置、部署限制、服务显存、首字时限以及任务质量都可能先触顶。若超长请求完成但已经超过业务等待门槛，系统在“可运行”上通过，在“可服务”上仍失败。记录最先越界的一项，比只报告能提交的最大整数更加可复核。"
        ],
        "evidence": [
          {
            "sourceId": "qwen3",
            "locator": "Architecture 与 Evaluation · Thinking Mode 和 Inference"
          },
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          }
        ]
      },
      {
        "title": "预填充的三角形",
        "level": "beginner",
        "paragraphs": [
          "稠密因果注意力中第一个位置只能看自己，第 t 个可看前 t 个。将 1 到 T 相加得 T(T＋1)/2 个可见查询键对。设备实现可能仍算掩掉的部分；而线性投影和前馈层的工作主要随有效位置数增长。"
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
        ],
        "formula": {
          "tex": "A(T)=T(T+1)/2",
          "symbols": [
            "T 为序列有效长度",
            "A 为单层单头预填充的可见查询键对数"
          ],
          "assumptions": "全因果稠密注意力且含自身；该计数未含头维、层数、FFN 或内核多做的运算。"
        }
      },
      {
        "title": "解码与缓存各自增长",
        "level": "principles",
        "paragraphs": [
          "在固定单头维度下，新查询要同历史可见位置作比较，单步点积项随当前长度线性增长。标准 KV 逻辑载荷也随长度线性增长。持续生成时每步面对的历史又在增长，要以各步长度相加估总量。",
          "等长输出下，可把一轮解码拆成随历史增长的注意力部分和主要随模型宽度决定的线性层部分。输入翻倍时前者可能明显上升，后者未必同倍变化，所以端到端单步时长通常不能由长度比例直接推出。实际测量还受有效带宽、并发、缓存布局和内核选择共同影响。"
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
        "title": "哪些优化保持语义",
        "level": "principles",
        "paragraphs": [
          "分块和在线归一化可在正确遮罩、位置与数值容差下保留完整稠密注意力。滑窗只看最近位置，检索挑选部分文档，摘要把历史改写成新文本，都会改变模型获得的信息。应依据模型训练方式与业务质量选择。",
          "滑窗、截断和检索的语义代价也不同。滑窗由模型的可见规则限制每层的依赖范围，简单截断直接删去输入，检索则试图选择与当前问题相关的材料。若答案需要综合两段相距很远的证据，仅保留最相关的一段就可能答错；评测题应能暴露这种遗漏，而非全部用局部事实。"
        ],
        "evidence": [
          {
            "sourceId": "flashattention",
            "locator": "Algorithm 1 · 分块计算、在线归一化与 IO Complexity"
          },
          {
            "sourceId": "attention",
            "locator": "Transformer 原文 · Scaled Dot-Product Attention 与 Multi-Head Attention"
          }
        ]
      },
      {
        "title": "给远处信息出考题",
        "level": "engineering",
        "paragraphs": [
          "把同一关键事实放在开头、中部和末尾，加入语义相近的干扰，再要求引用证据或完成多步关联。记录长度、位置和正确率，用短上下文对照确认问题本身可解。单一关键词“找针”无法代表全部长文能力。"
        ],
        "evidence": [
          {
            "sourceId": "qwen3",
            "locator": "Architecture 与 Evaluation · Thinking Mode 和 Inference"
          },
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          }
        ]
      },
      {
        "title": "准入与隔离",
        "level": "engineering",
        "paragraphs": [
          "长请求会占用大量块并拖长混合迭代。按长度分桶观察 TTFT、续字与内存，测试超长请求到来时短流量是否受阻。可采用分块、配额或专池，但每种策略都须报告长请求自己等待多久及拒绝率。",
          "测试资源隔离时，可让一类短交互保持稳定到达，再在某个时刻插入一条长文请求。比较插入前后已有流的最大续字间隔、短请求首字和长请求自身完成时刻。接着改变分块预算或专池策略重复相同轨迹。这样得到的折中可以归因于隔离规则，而不是不同的流量样本。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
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
        "title": "长度翻倍",
        "steps": [
          "T＝100 时连接数 100×101/2＝5050；T＝200 时为 200×201/2＝20100。",
          "比值 20100/5050≈3.98，标准 KV 位置数只从 100 变到 200。"
        ],
        "result": "连接数量约 3.98 倍，逻辑缓存 2 倍，两者单位不同。"
      },
      {
        "title": "估算长请求可接纳数",
        "steps": [
          "预算 8 GiB，教学标准缓存每位置 64 KiB，长度固定 32768。",
          "每请求 32768×64 KiB＝2 GiB；无共享、额外开销与尾块浪费时用 8/2。"
        ],
        "result": "理想可接纳 4 条；若每条继续生成，还需为增长留位置。"
      }
    ],
    "takeaways": [
      "显存、时延、质量分别验证",
      "稠密预填充连接数近似二次增长",
      "改变可见信息需要单独质量评估"
    ],
    "pitfalls": [
      "用最大窗口宣传值作为容量测试",
      "认为 FlashAttention 消除二次点积",
      "把截断后结果视为完整上下文结果"
    ],
    "quizzes": [
      {
        "question": "长提示只保留最后一半再跑得更快，应同时报告什么？",
        "options": [
          "只报速度就足够",
          "把输出标记为数学等价",
          "历史丢失后的任务质量"
        ],
        "correct": 2,
        "explanation": "截断改变了模型条件，速度比较需要配套信息保留与准确性证据。"
      },
      {
        "question": "标准稠密模型单个解码查询面对两倍长历史，键比较数怎样变？",
        "options": [
          "约为两倍",
          "约为四倍",
          "保持不变"
        ],
        "correct": 0,
        "explanation": "本轮只有一个查询，每个可见历史键贡献一次比较，固定头维时随长度线性增长。"
      }
    ],
    "labIds": [
      "kv-budget",
      "attention-tiles",
      "chunked-prefill"
    ],
    "evidence": [
      {
        "sourceId": "qwen3",
        "locator": "Architecture 与 Evaluation · Thinking Mode 和 Inference"
      },
      {
        "sourceId": "qwen3-vl",
        "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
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
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  }
]
