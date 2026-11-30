import type { Lesson } from '../types.ts'

export const productionLessons: Lesson[] = [
  {
    "id": "streaming",
    "index": 31,
    "moduleId": "production",
    "title": "从模型词元到屏幕增量",
    "kicker": "流式协议",
    "summary": "把模型生成、服务器编码、代理缓冲和客户端渲染连成时间线。理解首内容、块间抖动、反压、取消和中途失败。",
    "question": "模型每步都按时完成，用户为什么仍会几百毫秒才看见一大段文字？",
    "prerequisites": [
      "request",
      "metrics"
    ],
    "objectives": [
      "辨认不同层的首事件",
      "从块记录判断哪些指标可恢复",
      "追踪缓慢消费者与取消链"
    ],
    "analogy": {
      "text": "自来水厂连续供水，用桶攒够再倒出会让下游看见一阵一阵的流量。",
      "limit": "网络和渲染还会重排时间边界，无法根据杯中水滴反推厂里每个泵的启停。"
    },
    "sections": [
      {
        "title": "从编号到网络块",
        "level": "beginner",
        "paragraphs": [
          "引擎采样出编号，解码器积累形成可见文本，服务将内容增量编码成协议帧，代理和网络再交付客户端。协议帧是按约定格式封装的一条消息，可能只含角色、保持连接的心跳、用量或结束标记。定义首内容时应排除无可见输出的事件，并另存首字节。",
          "设服务一次发送两个应用事件，第一个只报告助手角色，第二个才含文本。如果代理把它们合在一次 TCP 字节流读取中（TCP 提供有序字节传输，不保留应用消息边界），应用解析仍应产出两个事件；若一个事件被拆成两次读取，则必须等它完整再交给业务。这解释了为什么记录网络 read 次数既不能算词元数，也不能算应用输出块数。"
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
        "title": "块数不是词元数",
        "level": "beginner",
        "paragraphs": [
          "多个词元可以合为一块，一个文本增量也可能拆成多个传输片段。网络库的读取边界不等于应用事件边界，解析时需要缓存不完整帧和字符。若缺少服务端词元时间，只能报告块到达分布和带假设的平均量。",
          "SSE 是服务端持续向客户端发送文本事件的一种格式，事件通常以空行分隔；代理是夹在客户端与模型服务之间转发数据的程序，可能先攒数据再发。生产速度大于消费速度时，让上游减速或暂停，称为反压；否则缓冲队列会继续增长直到耗尽。HTTP 200 只说明响应已开始成功，不能保证之后没有断流。"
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
        "title": "缓冲与抖动从哪来",
        "level": "principles",
        "paragraphs": [
          "服务器定时刷新、代理聚合、客户端事件循环和 UI 批量渲染都可能延迟显示。将服务端首生成、首发送、客户端首收到与首渲染分别打点。若不能同步跨机时钟，可比较各端内部间隔及同一次请求事件序列。",
          "为诊断末端缓冲，可以让服务在生成每个应用块时写下同一请求内的序号与相对时刻，客户端记录相同序号的到达时刻。若服务序号间隔稳定而客户端多项在同一时刻到达，说明聚合发生在二者之间。若客户端到达均匀但画面成串刷新，则应检查渲染批量更新而非服务端调度。"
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
        "title": "消费者慢会怎样",
        "level": "principles",
        "paragraphs": [
          "生产者持续生成而客户端读取慢时，待发送数据累积，可能占内存并延长资源持有。设有限队列和明确的慢消费者处理策略；暂停、超时或取消各有不同用户体验。队列长度与最老未发块年龄能区分瞬时抖动和持续积压。",
          "反压的边界同样需要契约。引擎停止向发送队列写入，不代表已经停止生成；若编码器仍无界缓存编号，内存压力只从一处转到另一处。把每一层队列的上限、满时行为和释放条件写在流程图上，再用一个故意慢读的客户端验证后台内存能够有界，并且其他正常连接仍能获得服务。"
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
        ],
        "formula": {
          "tex": "Q(t)=Q(0)+A(t)-S(t)",
          "symbols": [
            "Q 为缓冲字节数",
            "A 为累计进入的字节",
            "S 为累计实际发出的字节"
          ],
          "assumptions": "同一队列边界，无丢弃；若有取消丢弃则须另减对应数量。"
        }
      },
      {
        "title": "取消需要穿透全链",
        "level": "engineering",
        "paragraphs": [
          "用户点停止应关闭或取消客户端流，经代理通知服务与调度器，在安全边界停止新工作。已在执行的设备任务可能稍后才完成。记录从取消发生到活跃状态释放的时间，防止前端看似已停而后台持续消耗词元预算。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          }
        ]
      },
      {
        "title": "断流不是完成",
        "level": "engineering",
        "paragraphs": [
          "若连接在部分输出后丢失，应记录已发内容、结束原因和是否见到正常完成帧。盲目从头重试会产生重复文本，随机采样还可能走另一条路径。对外接口要明确能否恢复、幂等范围及何时将请求计入成功。",
          "在残缺帧末尾结束时，客户端不能把尚未完整解码的 UTF-8 片段当作乱码追加并声明完成。区分“正常结束帧”“传输中断”“用户取消”和“本地超时”，将可见的部分输出保留为部分结果。这样压测时不会将只送出一个开头就中断的请求错误算为极低延迟的成功样本。"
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
      }
    ],
    "workedExamples": [
      {
        "title": "比较到达和显示",
        "steps": [
          "教学流从 0 ms 发出，20 ms 收到角色帧，80 ms 收到首个文本块，115 ms 才渲染。",
          "首包延迟 20 ms，首内容到达 80 ms，客户端附加渲染等待 115−80。"
        ],
        "result": "首个可见文本延迟 115 ms，渲染环节占 35 ms。"
      },
      {
        "title": "估算缓冲积压",
        "steps": [
          "初始空队列，生产者稳定产生 6 KiB/s，客户端只能消费 4 KiB/s，保持 3 s。",
          "净增长为 (6−4)×3＝6 KiB；若队列上限 8 KiB 且速率持续。"
        ],
        "result": "距上限只余 2 KiB，约再过 1 s 就要触发反压或处置。"
      }
    ],
    "takeaways": [
      "首包、首内容和首渲染分别记录",
      "协议帧与网络读取边界不同",
      "断流和取消需追踪到资源释放"
    ],
    "pitfalls": [
      "给空角色帧记首词元",
      "将 chunk 时间平均分派给词元后当作实测",
      "收到 HTTP 200 就计请求完成"
    ],
    "quizzes": [
      {
        "question": "HTTP 头已到但只有心跳，用户的首内容时间应记在哪？",
        "options": [
          "HTTP 状态码出现时",
          "第一条有效文本或指定媒体内容到达时",
          "TCP 建连前"
        ],
        "correct": 1,
        "explanation": "心跳和响应头说明连接可用，无法说明模型已有可展示内容。"
      },
      {
        "question": "生成平稳而网络块间隔成串，下一步要保存什么？",
        "options": [
          "仅输出总长度",
          "只保留平均模型参数量",
          "同请求的生成、发送、到达与渲染事件"
        ],
        "correct": 2,
        "explanation": "这些边界可区分设备停顿、缓冲合并、网络和客户端渲染延迟。"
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
        "sourceId": "sglang-docs",
        "locator": "SGLang 文档 · Server Arguments、Serving 与 Benchmark"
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
  },
  {
    "id": "capacity",
    "index": 32,
    "moduleId": "production",
    "title": "在服务目标下计算容量",
    "kicker": "负载与 goodput",
    "summary": "把请求到达、在途数量和完成速度放进同一观察窗。识别饱和、过载、达标吞吐和每个成功服务的成本。",
    "question": "峰值吞吐 100 请求每秒，就能承诺持续接收每秒 100 个请求吗？",
    "prerequisites": [
      "metrics",
      "batching"
    ],
    "objectives": [
      "利用稳态守恒估计在途量",
      "计算同时符合多项 SLO 的 goodput",
      "根据突发和长尾设计余量"
    ],
    "analogy": {
      "text": "收费站每小时能通过的车辆数与保证大多数车辆少等待是两个目标，车队突发会拉长队列。",
      "limit": "请求有不同提示和输出长度，服务时间也会随并发和缓存状态变化。"
    },
    "sections": [
      {
        "title": "一秒能做完多少，和能接住多少",
        "level": "beginner",
        "paragraphs": [
          "到达率数每秒有多少请求送来，完成吞吐数每秒有多少请求成功结束，输出词元吞吐数每秒有多少词元交付。若 1 s 内成功结束 10 条各输出 2 个词元的请求，且窗口内只有这些输出，成功吞吐就是 10 请求/s，输出吞吐是 20 词元/s。把同样 10 条换成更长回答，设备需要完成更多工作。",
          "服务容量关注在给定工作负载和目标下，可以持续承担多大的到达率。它需要长度分布、到达节奏、缓存冷热及性能门槛。单次突发期间的峰值完成率可以作为观察值。要兑现持续接收的承诺，还要检查队列有没有越积越长。"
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
      },
      {
        "title": "流入与流出守恒",
        "level": "beginner",
        "paragraphs": [
          "在途是已经跨过观测入口、还没到终态的请求，包括排队和正在服务。在同一观测边界内，期末在途＝期初在途＋进入−离开。拒绝、失败、取消和成功都可定义为离开，先确定拒绝是否发生在观测入口内。",
          "独立教学例从 0 条在途开始，每秒到达 10 条，只能成功完成 8 条，且无人失败或取消。三秒后在途依次是 2、4、6 条，成功吞吐连续三秒都是 8 请求/s，仍然有越来越多的人等待。若把整个入口内的 10 条都算进来的同一秒另有 1 条取消，则这秒的在途净增长改为 10−8−1＝1 条。"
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
      },
      {
        "title": "把 SLO 写成每条请求都能判的条件",
        "level": "beginner",
        "paragraphs": [
          "服务等级目标（SLO，service-level objective）是用观测记录检验的服务标准。例如在指定负载下，每个观察窗至少 95% 的到达请求成功，并且各自同时满足 TTFT≤50 ms 和 TPOT≤10 ms/词元。TTFT 是从发送到首个输出的时间。有 N 个输出时，首尾之间有 N−1 个间隔，TPOT 就是这段时间除以 N−1。",
          "先决定哪些事件算完成与达标。本课示例规定失败、拒绝、取消都在到达分母内且不达标。成功但仅交付一个词元的请求没有续字间隔，按 TTFT 判。应用若要求任何一次续字均不得断太久，还可另设最大相邻间隔的门槛，因为均值会掩盖单次停顿。",
          "回看批处理教学轨迹，C 的端到端轨迹都记录完整。假设为 C 设置 TTFT≤11 ms、相邻词元间隔≤2 ms。静态批、段长 3 和段长 8 中，C 的续字间隔都为 1 ms。首词元分别要 13、12、10 ms，只有段长 8 的 C 同时达标。与此同时 A 的最大续字间隔在段长 8 时达到 9 ms。选策略还要看已有流的目标和足够多的请求。"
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
      },
      {
        "title": "从逐条达标数算出有效吞吐",
        "level": "beginner",
        "paragraphs": [
          "给每条请求加上成功、TTFT 达标、TPOT 达标三列。一次只数三项均通过的一行。达标率用达标请求数除以所有到达数，有效吞吐（goodput）用同一个达标请求数除以观察窗秒数。看两个值才能知道有多少人达标，以及服务每秒交付多少达标结果。",
          "假设两个观察窗各完成 80 条达标请求，第一个窗长 10 s，第二个窗长 20 s。两窗每秒交付分别为 8 条与 4 条，虽然计数相同，速度差了一倍。第一个窗的达标率还要看 80 条来自多少条到达，可能是 80/100＝80%，也可能是 80/80＝100%。能持续承受多高的到达率，还需在多档负载下重复观察。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ],
        "formula": {
          "tex": "G=\\frac{N_{\\rm pass}}{\\Delta t},\\quad a=\\frac{N_{\\rm pass}}{N_{\\rm offered}}",
          "symbols": [
            "G 为观察窗内达标请求数除以秒数，单位请求/s",
            "a 为达标比例，乘以 100 后以百分比表示",
            "N_pass 为同一请求逐项通过后计数，N_offered 为全部到达数",
            "Δt 为观察窗长度，单位 s"
          ],
          "assumptions": "教学闭合窗，窗内到达均有终态且各只计一次。无到达时达标比例未定义。"
        }
      },
      {
        "title": "平均在途数为何能用“速率乘时间”",
        "level": "beginner",
        "paragraphs": [
          "先用“请求·秒”看占用：一条请求在系统停留 0.5 s，就贡献 0.5 请求·秒。在稳定且足够长的观察窗中，若平均每秒进入并完成 12 条，每条平均停留 0.5 s，100 s 约有 1200 条，共贡献 600 请求·秒；除以 100 s 得平均在途 6 条。忽略窗口边缘的跨窗请求影响，这是 Little 定律的直观账本。",
          "同样把平均排队时间 0.2 s 代入，队列平均占用 12×0.2＝2.4 条；在服务平均数为 6−2.4＝3.6。2.4 不是说某一刻有零点四个人，而是时间平均。这笔账用于稳定流量和相同观测边界，不能推断瞬间最大队列或持续过载时的有限在途数。"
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
      },
      {
        "title": "平均在途与等待",
        "level": "principles",
        "paragraphs": [
          "在边界一致、系统稳定、观察足够长时，平均在途数量等于有效到达率乘平均停留时间。可将边界缩到等待队列，用排队到达率和等待时间估计排队数。不能拿 P99 替换平均值，也不能用持续发散阶段套稳态解释。",
          "平均在途公式可以由面积理解。每条请求从进入到离开画一条水平线，它的长度就是停留时间。把这些线长度相加等于在途数量曲线下的面积；再除以足够长的观察时间，就得到平均在途数等于每秒穿过边界的请求数乘平均停留时间。窗口首尾尚在途者需正确处理。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ],
        "formula": {
          "tex": "\\bar L=\\lambda\\bar W",
          "symbols": [
            "L̄ 为平均在途数",
            "λ 为同一边界的长期有效到达率",
            "W̄ 为平均停留时间"
          ],
          "assumptions": "稳定守恒系统、长时间平均，单位为请求/s 与 s；不适用于瞬时突发估 P99。"
        }
      },
      {
        "title": "达标交集怎样算",
        "level": "principles",
        "paragraphs": [
          "首字达标的集合与续字达标的集合要按请求标识求交。两个达标率相乘隐含统计独立，通常缺乏依据。失败、拒绝和客户端中断的分母要预先规定，防止平台通过丢弃慢请求提高表面达标率。",
          "当首字和续字各有一个百分位要求时，还要区别“两个总体分位都达标”和“每条请求同时达标的比例”。前者可以由不同的一组慢请求贡献，后者要求逐条同时满足。把 SLA 或内部目标写成可执行的逐条判断与聚合规则，尤其要注明失败、零输出和单输出的处理。"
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
      },
      {
        "title": "找到可运行区间",
        "level": "engineering",
        "paragraphs": [
          "固定请求分布和到达过程，逐档增加负载，分别观察 offered rate、完成吞吐、队列趋势、尾延迟与 goodput。首个明显违约或队列持续上升的档位标出容量边缘；上线还需根据突发、单副本故障和恢复时间确定余量。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          }
        ]
      },
      {
        "title": "成本除以有效产出",
        "level": "engineering",
        "paragraphs": [
          "用观察窗内实际机器成本除以同窗达标请求数，或按一致定义的有效词元数。未用满的副本仍消耗成本，失败重算也占用卡时。比较副本方案要使用相同 SLO 与样本分布，并注明成本是教学假设、报价还是账单。",
          "平稳流量的余量无法完全替代故障预算。若系统承诺一个副本故障后仍维持目标，可以直接在原负载下减少一份容量重放，检查剩余实例的 KV 与队列是否均衡。理想总速率相加没有考虑热点前缀集中到单副本、实例重建预热和短时重试风暴，这些都可能成为真实边界。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "从一个观察窗求 goodput",
        "steps": [
          "60 s 内收到 600 条，570 成功，其中同时满足两项时延门槛的有 480 条，窗内到达的请求都已记录终态。",
          "到达率 600/60＝10 请求/s，成功吞吐 9.5 请求/s，达标吞吐 480/60。"
        ],
        "result": "goodput 为 8 请求/s，以所有到达为分母的达标比例为 80%。"
      },
      {
        "title": "逐条算达标，失败也留在分母里",
        "steps": [
          "独立教学观察窗 2 s，阈值为 TTFT≤50 ms、TPOT≤10 ms/词元。四条成功请求的 (TTFT,TPOT) 分别为 A(20,8)、B(30,13)、C(70,8)、D(50,10)。E 在首词元前失败。",
          "TTFT 达标的是 A、B、D，TPOT 达标的是 A、C、D。D 正好卡在两个阈值上，仍计为通过。取交集得到 A、D。两项各有 3 条通过，交集只有 2 条。"
        ],
        "result": "到达达标率 2/5＝40%，goodput 为 2/2＝1 请求/s。如果要求至少 95% 达标，这档负载在此窗口没有通过。"
      },
      {
        "title": "在途量和排队量",
        "steps": [
          "稳定系统每秒完成并接纳 12 条，平均端到端 0.5 s，其中平均排队 0.2 s。",
          "同一批流量平均在途 12×0.5＝6；队列内平均 12×0.2＝2.4。"
        ],
        "result": "剩余平均在服务数为 3.6；时间平均数可以不是整数。"
      }
    ],
    "takeaways": [
      "容量需附工作负载与服务目标",
      "达标集合按请求求交",
      "先验证队列稳定再解释长期吞吐"
    ],
    "pitfalls": [
      "把峰值完成率当作可承诺流入率",
      "把两个分位数直接相加当端到端分位数",
      "用平均在途公式外推瞬时最大值"
    ],
    "quizzes": [
      {
        "question": "首字和续字各有 90% 达标，能直接宣布 81% 同时达标吗？",
        "options": [
          "总是 81%",
          "总是 90%",
          "需逐请求计算交集"
        ],
        "correct": 2,
        "explanation": "两项时延可能相关，乘积需要独立性，实际过程可直接从轨迹求交。"
      },
      {
        "question": "队列持续增长但完成率平稳，说明什么？",
        "options": [
          "当前到达量可能超过可持续服务能力",
          "系统必然已稳态",
          "所有请求都已达标"
        ],
        "correct": 0,
        "explanation": "完成端可在饱和点保持稳定，而多出的工作会积存在队列中。"
      }
    ],
    "labIds": [
      "slo-capacity",
      "metrics"
    ],
    "evidence": [
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "k8s-docs",
        "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
      }
    ]
  },
  {
    "id": "benchmarking",
    "index": 33,
    "moduleId": "production",
    "title": "设计可复验的压测",
    "kicker": "实验协议",
    "summary": "从可证伪的问题出发，固定模型、长度、到达、并发、缓存和计时口径。保存逐请求轨迹，避免漂亮的平均值掩盖失败。",
    "question": "两个压测程序都声称“并发 32”，为什么它们产生的流量可能完全不同？",
    "prerequisites": [
      "timing",
      "metrics",
      "capacity"
    ],
    "objectives": [
      "区别开放环与闭合环",
      "建立冷暖缓存和预热的对照",
      "从原始轨迹重建结果并报告不确定性"
    ],
    "analogy": {
      "text": "测餐厅接待能力，可以规定客人按时进门，也可规定桌子空出才让下一位进门。",
      "limit": "实际请求的提示共享、输出停止和服务速率会随系统状态变化，需要记录真实到达而非只写计划。"
    },
    "sections": [
      {
        "title": "一个问题配一组对照",
        "level": "beginner",
        "paragraphs": [
          "用压测检验 A、B、C 示范里的取舍。当长提示到达时，减小段长能否缩短已有解码流的最长续字间隔，同时让新请求的首词元达标？对照组和候选组使用相同模型版本、分词器、模板、硬件、输入输出长度、到达时间表和预热状态，只改段长。",
          "先用少量请求确认两组都能完整输出。然后用多批相同到达轨迹比较，分别记已有输出流的最大间隔分布和新长提示的 TTFT 分布，再比较全到达达标率与失败率。A、B、C 示例的 A、B 已在生成。因为缺少它们的初次发送时刻，只比较观测区间里的续字。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          }
        ]
      },
      {
        "title": "开放环与闭合环",
        "level": "beginner",
        "paragraphs": [
          "开放环（open-loop）按外部时刻表发请求，前一条未完也继续。闭合环（closed-loop）保持有限在途槽，一个请求结束才补一条。独立教学例中，服务一次做一条，每条用 25 ms。开放环在 0、10、20、30 ms 提交，四条各在 0、25、50、75 ms 开始执行，等待分别为 0、15、30、45 ms。",
          "若用一个在途槽的闭合环，实际发送时刻改成 0、25、50、75 ms，每条到达时都能立即开始。服务时间仍是 25 ms。相同四条请求的队列差异来自发压方式。记录外部计划发出时刻、实际发出时刻和客户端在途上限，才能知道服务收到多大的压力。"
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
        ],
        "formula": {
          "tex": "\\lambda_{\\rm closed}\\approx C/\\bar R",
          "symbols": [
            "C 为持续保持的并发槽数",
            "R̄ 为平均响应时间",
            "λ 为闭合环稳态完成率"
          ],
          "assumptions": "无思考时间，客户端及时补发，长窗且始终占满槽位；R 是负载下的响应时间。"
        }
      },
      {
        "title": "从发出与收到的时刻算一次延迟",
        "level": "beginner",
        "paragraphs": [
          "客户端的时钟可能已经运行很久。发送时刻记为 100 ms，130 ms 收到只含角色的帧，160 ms 收到首个模型词元，末个词元在 220 ms，结束标记在 230 ms。客户端 TTFT＝160−100＝60 ms。若共输出 4 个词元，TPOT＝(220−160)/(4−1)＝20 ms/词元。角色帧和结束标记各有自己的时刻。",
          "如果计划 90 ms 发出、实际 100 ms 才发出，客户端发压等待是 10 ms。从计划时刻计的首词元延迟是 70 ms。若被测端与客户端各用不同机器的时钟，先在同一处做时间差，再按请求 ID 对齐，避免将跨机器的时钟偏差算成延迟。"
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
        "title": "分位数从排序开始",
        "level": "beginner",
        "paragraphs": [
          "平均延迟把所有数加总再除以条数。分位数先把每条延迟从快到慢排好，再看覆盖指定比例的位置。用本课的最近秩法求 P95，数出 n 条样本，把 0.95×n 向上取整，找从 1 开始的该位延迟。这样至少 95% 的已选样本延迟小于或等于这个数。",
          "例如有 20 条合格样本，P95 取第 19 个，P50 取第 10 个。若只有 5 条，P95 取第 5 个，也就是最大值。失败或超时若没有收到首词元，保留在结果计数内，成功延迟样本中没有可供排序的值。比较尾延迟时一起报告样本数和失败率。"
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
        ],
        "formula": {
          "tex": "P_{100q}=x_{(\\lceil qn\\rceil)}",
          "symbols": [
            "q 为分位比例，P95 对应 0.95",
            "n 为选定集合内的样本数",
            "x_(k) 是升序排列后从 1 开始数的第 k 个样本"
          ],
          "assumptions": "最近秩（nearest-rank）规则，0<q≤1，n≥1。空样本集合的该分位数不定义。"
        }
      },
      {
        "title": "输入与输出如何约束",
        "level": "principles",
        "paragraphs": [
          "固定长度分布而非只有均值，并说明是否共享系统前缀。若设置最大输出长度，提前结束会造成不同实际输出量；如需定长微基准应写清停止策略。质量评估则应允许真实停止，不能把强制生成的填充当有效答案。",
          "开放环也可能被客户端悄悄变成受限流量。若发压机连接数或线程数饱和，实际发送时刻落后于计划时刻，服务端收到的突发会被抹平。保存计划到达与实际发出的差值，确认发压机自身没有成为瓶颈；若存在限流，要将提供的工作量与成功提交到服务的工作量分别报告。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "deepseek-r1",
            "locator": "Evaluation · Reasoning、推理长度与采样设置"
          }
        ]
      },
      {
        "title": "冷暖与编译分开",
        "level": "principles",
        "paragraphs": [
          "权重已装载、内核已预热、前缀缓存已命中是三种不同状态。先记录首次启动或首请求，再为稳态做指定次数预热；测冷前缀时用不同前缀或可验证的清理方式，维持运行时暖态。报告命中词元比验证操纵是否成功。",
          "分词耗时是否计入要看被测对象。比较模型内核时可以预先准备编号；比较对外文本服务时，分词、模板和网络序列化都应出现在端到端路径。二者可以同时测试以解释差异，但输出应注明入口。否则预分词的本地客户端与发送原始消息的远程服务并非在完成同一组工作。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          },
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "保存原始请求轨迹",
        "level": "engineering",
        "paragraphs": [
          "保留请求 ID、发送、首个有效内容、末尾或完成、输出词元、状态和可得的块时刻。失败、取消、超时也有记录。统一单调时钟域，区分缺测与数值零。用原始记录重算分位数、窗口吞吐和失败比例，便于复核。"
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
        "title": "运行次序和抖动",
        "level": "engineering",
        "paragraphs": [
          "A 总在 B 前执行会混入设备升温、缓存逐步变暖或后台负载趋势。交错运行或改变次序，保留每轮样本和版本快照，说明分位数算法、样本数与重复间差异。对测量边界外的结论保留条件，不从教学模拟推断真实 GPU。",
          "保存复验材料时，除汇总表外保留负载生成种子、输入数据版本、生成参数与逐请求结果。如果存在并发采样非确定性，同一随机种子也不能保证输出完全相同，应比较实际生成长度和任务质量。给出测试失败的命令与具体环境限制，读者才能分清未运行、运行失败和达标通过。"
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
      }
    ],
    "workedExamples": [
      {
        "title": "闭合环自动降速",
        "steps": [
          "固定 8 个槽，平均响应 0.2 s，理想稳态 8/0.2＝40 请求/s。",
          "若服务变慢到平均 0.4 s，槽数仍为 8，实际流量变成 8/0.4。"
        ],
        "result": "完成率下降至 20 请求/s；闭合环没有继续施加原先 40 请求/s 的压力。"
      },
      {
        "title": "从六条记录求首词元分位",
        "steps": [
          "独立教学轨迹。五条成功请求的（发送时刻,首词元时刻）以 ms 计，依次为 A(0,35)、B(10,30)、C(20,120)、D(30,60)、E(40,65)。F 从 50 ms 等到 200 ms 仍无首词元而超时。",
          "按请求相减得 TTFT [35,20,100,30,25] ms。成功延迟样本数为 5，升序为 [20,25,30,35,100] ms，失败数为 1，到达总数为 6。",
          "最近秩法计算 P50 的序位为 ceil(0.50×5)＝3，P95 的序位为 ceil(0.95×5)＝5。按从 1 开始计数的排序取值。"
        ],
        "result": "成功样本 P50＝30 ms，P95＝100 ms。尾部在这 5 条样本中只由 1 条决定。还需报告 1/6 到达超时。"
      }
    ],
    "takeaways": [
      "流量生成器也是实验条件",
      "冷前缀与冷启动分别控制",
      "保存失败样本并报告统计方法"
    ],
    "pitfalls": [
      "只保存一张汇总截图",
      "把实际输出数替换成最大输出上限",
      "比较不同模型或模板后归因框架"
    ],
    "quizzes": [
      {
        "question": "想观察固定外部突发到达对队列影响，应选哪种负载？",
        "options": [
          "开放环时刻表并记录实际发送",
          "完成才补下一条",
          "始终串行只发一条"
        ],
        "correct": 0,
        "explanation": "开放环能在服务变慢时继续施加已规定的外部到达。"
      },
      {
        "question": "预热后要测冷前缀效果，应控制哪一项？",
        "options": [
          "重新安装操作系统",
          "前缀未命中同时保持运行时已预热",
          "完全忽略缓存命中指标"
        ],
        "correct": 1,
        "explanation": "清楚地操纵共享前缀状态才能将差异归因给前缀命中。"
      },
      {
        "question": "有 20 条成功 TTFT 样本和 2 条首词元前超时。计算成功延迟的最近秩 P95 取排序后哪条？",
        "options": [
          "第 19 条成功样本，超时另计入 22 条到达",
          "第 21 条样本，把缺测延迟记作零",
          "第 20 条成功样本，因为有超时"
        ],
        "correct": 0,
        "explanation": "成功延迟集合有 20 条，0.95×20＝19。2 条超时仍是到达的一部分，但没有收到首词元，无法取得成功 TTFT。"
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
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "deepseek-r1",
        "locator": "Evaluation · Reasoning、推理长度与采样设置"
      },
      {
        "sourceId": "sglang",
        "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      }
    ]
  },
  {
    "id": "production",
    "index": 34,
    "moduleId": "production",
    "title": "把模型实例放进生产流量",
    "kicker": "上线生命周期",
    "summary": "从固定版本制品到就绪、扩缩、滚动更新和排空。把一次部署看作容量与长连接迁移，而非只要进程活着就成功。",
    "question": "新容器已经启动而旧容器被关闭，为何用户仍会中断回答？",
    "prerequisites": [
      "capacity",
      "streaming"
    ],
    "objectives": [
      "分清启动、存活和就绪",
      "计算滚动期间的可用余量",
      "设计长请求排空与回退条件"
    ],
    "analogy": {
      "text": "餐厅开灯、厨具可用和能接待客人是不同阶段；关店前要停止接新客并处理在座订单。",
      "limit": "流量入口传播有延迟，已经送入设备的请求和缓存也有明确生存期。"
    },
    "sections": [
      {
        "title": "固定可重建制品",
        "level": "beginner",
        "paragraphs": [
          "制品是可部署的一组文件与配置；revision 是它的固定修订标识。容器镜像打包服务程序和运行依赖，模型权重与模板可以另外提供，因此仅记镜像名还不足以重建相同服务。",
          "把模型、分词器、模板、量化制品、引擎镜像和配置版本放进部署记录，同时保存资源请求与拓扑。若模型 revision 或模板在重启后悄然改变，相同请求的长度、输出和前缀命中会同时变化，难以回溯。",
          "初次发布前写一份可逆的版本清单。包括模型权重校验、模板、量化配置、启动命令和实际镜像标识，再用一条固定输入保存词元数、输出结构及服务端版本回显。若回滚只恢复了镜像而模板仍是新版本，缓存、长度和输出可能依旧异常，这张清单可以直接发现不完整恢复。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          }
        ]
      },
      {
        "title": "三类探针职责不同",
        "level": "beginner",
        "paragraphs": [
          "探针就是管理系统定期做的一次检查。问“还在启动吗”“程序活着吗”“现在能接请求吗”，对应启动、存活、就绪三种检查，答案可以不同。",
          "启动探针允许较慢的权重加载初始化，存活探针用于判断进程是否需重启，就绪状态决定实例是否进入接流端点。监听端口成功只表明某层已启动，代表性的小请求和资源状态更接近“可以接流”的语义。"
        ],
        "evidence": [
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "摘流之后，先等在途请求排空",
        "level": "beginner",
        "paragraphs": [
          "摘流是停止把新请求发给旧实例；排空是让已经在它上面的请求结束。例如 10 s 摘流时 A、B 仍在输出，A 在 12 s 结束，B 在 15 s 结束。若宽限期允许等到 16 s，就可在 B 结束并释放状态后终止旧实例，而不是在 10 s 立即杀掉连接。",
          "如果 B 到宽限期仍未完成，就按事先规定的取消、失败或重试策略处理并记录状态。扩容同样不是进程一出现就有完整容量：装载、初始化、预热和就绪都需要时间，下面的容量算例把这段欠账单独计算。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          }
        ]
      },
      {
        "title": "扩容有时间差",
        "level": "principles",
        "paragraphs": [
          "从触发扩容到新副本就绪有调度、镜像和权重准备等延迟。突发期间队列继续增长，单看 GPU 利用率未必能及时反映等待。结合队龄、达标率、在途量与未来已知流量，并把启动时间计入预留容量。",
          "评估扩容时把队列形成与排空分开。新副本就绪只是将服务率抬高，扩容前积压还要靠超过当前流入率的那部分净能力逐渐消化。若扩容后总能力刚好等于新到达率，旧欠账会长期保留，平均等待仍高。观测恢复时间因此应到队列年龄和达标率都恢复为止。"
        ],
        "evidence": [
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          }
        ],
        "formula": {
          "tex": "Q_{\\rm growth}\\approx\\max(0,\\lambda-\\mu)\\Delta t",
          "symbols": [
            "λ 为到达率",
            "μ 为现有可服务率",
            "Δt 为扩容等待",
            "Q 为新增排队数"
          ],
          "assumptions": "恒定速率、无拒绝取消、队列未溢出，教学流体近似。"
        }
      },
      {
        "title": "滚动更新和排空",
        "level": "principles",
        "paragraphs": [
          "先让新副本就绪并接少量流，再让旧副本退出新请求路由，给正在流式生成的请求留出完成时间。端点更新传播、长连接和强制终止都会影响结果。定义宽限期到时如何取消、通知及记录未完成请求。",
          "滚动版本混用还会影响缓存与会话。一个用户第二轮请求可能被送到另一版本，原来的前缀状态既不兼容也不应复制。设计好版本路由和冷启动回退，让失去命中表现为可解释的重算。若上下文存在服务端会话状态，排空方案还要说明状态迁移或重新提交的途径。"
        ],
        "evidence": [
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "金丝雀需要同类对照",
        "level": "engineering",
        "paragraphs": [
          "新旧版本按相近长度、租户和缓存状态分桶，观察错误率、达标比例、质量与资源峰值。金丝雀天然更冷且流量少，首字尾部差异未必来自代码。设回滚阈值、样本量和持续时间，并保留上一可运行制品。"
        ],
        "evidence": [
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          },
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
        "title": "故障域与余量",
        "level": "engineering",
        "paragraphs": [
          "多副本若恰好落在同一节点，节点故障仍会同时失去服务。按约定的失效单位模拟丢一台机器或一个通信组，重新算剩余达标能力。就绪失败时摘除实例，但过度敏感的探针也可能在满载时反复摘除好实例。",
          "探针本身也是流量。高频执行昂贵生成作为探针会占用队列，负载高时又更易超时，形成实例被摘除、其他实例更忙的反馈。应按探针目的选取轻量检查、合理超时和连续失败门槛，并另外以低频代表性请求验证业务可用。观察摘除与恢复次数能识别这种振荡。"
        ],
        "evidence": [
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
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
        "title": "慢启动的欠账",
        "steps": [
          "现有容量 20 请求/s，流量跳到 26，请求需等 30 s 新副本就绪。",
          "差额 6 请求/s，30 s 内积 180 条。新容量若为 35，之后每秒净消化 9 条。"
        ],
        "result": "理想还需 180/9＝20 s 才清空突发期间的积压。"
      },
      {
        "title": "滚动期间的容量",
        "steps": [
          "4 个副本各达标服务 8 请求/s，常态负载 22。若停 1 个，剩 3×8＝24。",
          "再停一个仅余 16 请求/s，低于 22；还应扣除新副本预热和路由偏斜。"
        ],
        "result": "按此简化账本最多同时离线 1 个，剩余理想余量 2 请求/s。"
      }
    ],
    "takeaways": [
      "就绪与存活回答不同问题",
      "扩容延迟会转化为队列",
      "排空要覆盖已有长连接"
    ],
    "pitfalls": [
      "端口开放就接满流量",
      "只看模型是否加载而不核验输出",
      "滚动期间默认全容量仍可用"
    ],
    "quizzes": [
      {
        "question": "新进程运行良好但还在装载权重，怎样对待新流量？",
        "options": [
          "马上按满容量加入",
          "保持未就绪直到可服务",
          "让存活探针立即杀掉它"
        ],
        "correct": 1,
        "explanation": "就绪控制是否接新请求，启动期应给正常加载过程相应时间。"
      },
      {
        "question": "旧实例已从新请求路由移除，何时可安全终止？",
        "options": [
          "摘除瞬间必然无人使用",
          "只能等待所有集群都停机",
          "在途已排空或明确执行宽限期处置后"
        ],
        "correct": 2,
        "explanation": "已有流和设备任务仍可能运行，终止应按请求生命周期交代结局。"
      }
    ],
    "labIds": [
      "slo-capacity",
      "lifecycle"
    ],
    "evidence": [
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "k8s-docs",
        "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  },
  {
    "id": "troubleshooting",
    "index": 35,
    "moduleId": "production",
    "title": "从异常现象找到可证伪的原因",
    "kicker": "故障诊断",
    "summary": "用一份有时间边界的故障记录，在排队、算子、缓存、通信和输出路径之间缩小范围。用最小实验检验因果假设。",
    "question": "看到首字 P99 飙升、GPU 利用率却没变，先查哪条证据？",
    "prerequisites": [
      "benchmarking",
      "production"
    ],
    "objectives": [
      "按用户症状选择分段观测",
      "用差分实验区分至少两种原因",
      "验证修复和回滚均支持原服务目标"
    ],
    "analogy": {
      "text": "排查漏水先找第一处潮湿位置，再单独开关一根管道观测变化。",
      "limit": "多租户服务有反馈与排队效应，一次指标相关性不足以证明根因。"
    },
    "sections": [
      {
        "title": "写清异常窗口",
        "level": "beginner",
        "paragraphs": [
          "记录从何时起、哪些模型或租户、哪种输入长度、冷暖缓存、成功与错误各多少。先确认客户端和服务端对同一事件的定义，避免监控更新改变首内容口径。以发布、节点变化和流量变化构建同一时间线。",
          "先按请求标识抽取几条变慢轨迹和同类未变慢轨迹。若慢样本恰好都是长输入，应在相同长度桶内再比较；否则流量结构变化本身就可以造成全局 P99 上升。还要核对失败比例，若大量慢请求改成超时且从延迟表消失，表面延迟下降也可能是服务恶化的信号。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          }
        ]
      },
      {
        "title": "首字慢和续字慢分开",
        "level": "beginner",
        "paragraphs": [
          "首字含入口、排队、预填充与首帧传输，续字同时受迭代耗时、调度停顿、链路缓冲影响。对同一长短分桶比较排队时间和模型阶段；若服务端首采样正常而客户端异常，把调查移向输出代理与渲染。"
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
          "tex": "\\Delta T_{\\rm first}=\\Delta W+\\Delta P+\\Delta O",
          "symbols": [
            "W 为排队",
            "P 为已界定的预填充",
            "O 为其他串行首字阶段",
            "Δ 为同条件差值"
          ],
          "assumptions": "同一请求或可对齐的均值，阶段完整且不重叠；不同阶段的 P99 不可直接相加。"
        }
      },
      {
        "title": "显存不足从增量查",
        "level": "principles",
        "paragraphs": [
          "区分启动加载失败、单条长提示峰值、并发增长或取消后长期不回落。分别记录常驻权重、池块数、可用块、临时工作区和逻辑位置；池已预留时总显存持平也能耗尽空闲块。按预计每新增位置字节核验斜率。",
          "内存问题可按时间尺度拆开：一启动就失败多与常驻制品或预留池有关，进入某个长度才失败可查峰值与块边界，反复取消后逐步恶化可查引用和释放。三种情况都叫 OOM，却需要不同复现输入。用最短能触发异常的流程有助于把排查集中到对应生命周期。"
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
        "title": "吞吐低看时间线",
        "level": "principles",
        "paragraphs": [
          "设备空隙多时查 CPU 分词、请求到达、内核提交和跨卡等待；持续忙时再区分计算强度、显存带宽和额外重算。用同样形状的单算子或单卡通信基线削减干扰，不能把一个通用的 GPU 利用率百分数当作根因。",
          "低吞吐还可能是发压端供给不足。若设备大部分时间空闲、队列常为空，服务未必达到饱和；检查实际发送率、连接池和客户端解析速度。若队列很长而设备仍有空隙，则可能卡在调度、CPU 预处理或跨设备依赖。两个现象都能得到低利用率，却有完全不同的干预方式。"
        ],
        "evidence": [
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          },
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
        "title": "每次改变一个条件",
        "level": "engineering",
        "paragraphs": [
          "写两个竞争解释及其可预期结果。例如慢首字来自缓存失效，或来自流量突发。重放同一到达序列只变前缀冷热，再保持前缀相同只变到达。若两个实验均影响时延，应分别量化而非强迫只选一个。"
        ],
        "evidence": [
          {
            "sourceId": "sglang",
            "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
          },
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "修复需回到用户轨迹",
        "level": "engineering",
        "paragraphs": [
          "在相同样本与约束下，对照修复前后的达标数、失败数、长短请求和资源余量。观察恢复期是否还有积压，以及是否用降低质量、缩短输出或拒绝更多请求换来速度。保留复现条件、计数器和可回退版本。",
          "把修复前后的假设写成可保留的回归样本。例如取消后引用未释放，可循环执行“共享前缀、分叉、取消其中一条、等待另一条结束”，检查每轮最终空闲数回到基线。单次请求看似正常无法排除微小泄漏；重复轨迹还要保留输出校验，以免通过过早释放换来错误结果。"
        ],
        "evidence": [
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          },
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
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
        "title": "首字均值的变化",
        "steps": [
          "同一回放基线平均排队 12、预填充 45、其他 8 ms。异常时三项为 52、46、9 ms。",
          "基线 65 ms，异常 107 ms，增量 42 ms；排队贡献 40 ms。"
        ],
        "result": "约 40/42≈95% 的均值增量落在排队，下一步查到达和接纳，而非先换算子。"
      },
      {
        "title": "池内耗尽",
        "steps": [
          "缓存池 100 块，每块 16 槽，物理显存已固定。时刻一空闲 30 块，时刻二仅 2 块。",
          "若当轮要为三条跨边界序列各新增 1 块，需求 3 大于空闲 2。"
        ],
        "result": "缺 1 块即无法按原计划全接纳，系统总显存从头到尾可完全相同。"
      }
    ],
    "takeaways": [
      "对齐请求后才比较分段延迟",
      "把每种症状变成可证伪预测",
      "修复同时检查达标、失败与质量"
    ],
    "pitfalls": [
      "把阶段 P99 相加还原端到端 P99",
      "从单点相关性宣布根因",
      "只看成功样本宣称故障消失"
    ],
    "quizzes": [
      {
        "question": "服务端首词元时刻正常，客户端首内容异常，先查哪段？",
        "options": [
          "只调 GEMM tile",
          "改训练数据",
          "发送、代理缓冲和客户端读取"
        ],
        "correct": 2,
        "explanation": "两者之间的传输与呈现路径还未验证，观测边界已缩小范围。"
      },
      {
        "question": "显存总量一直持平，还可能是 KV 池耗尽吗？",
        "options": [
          "可能，应检查池内空闲块",
          "不可能，必须先看到总占用增长",
          "只有没有请求时才会耗尽"
        ],
        "correct": 0,
        "explanation": "预分配池的物理占用可恒定，有效块仍能被逐渐消耗完。"
      }
    ],
    "labIds": [
      "metrics",
      "kv-budget",
      "fairness"
    ],
    "evidence": [
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      },
      {
        "sourceId": "k8s-docs",
        "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "vllm",
        "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
      },
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      },
      {
        "sourceId": "nccl-docs",
        "locator": "NCCL User Guide · Collective Operations 与 Group Calls"
      },
      {
        "sourceId": "sglang",
        "locator": "RadixAttention · Radix Tree、Cache-aware Scheduling 与 Eviction"
      }
    ]
  }
]
