import type { Lesson } from '../types.ts'

export const applicationsLessons: Lesson[] = [
  {
    "id": "vision-language",
    "index": 36,
    "moduleId": "applications",
    "title": "一张图怎样进入语言模型",
    "kicker": "视觉语言推理",
    "summary": "沿解码、缩放、分块、视觉编码、投影和文本生成追踪一次图文请求。分开计算图像字节、视觉编码工作与语言模型位置数。",
    "question": "两张文件大小相同的图片，为什么会带来不同的首字延迟？",
    "prerequisites": [
      "tokens",
      "prefill-decode",
      "long-context"
    ],
    "objectives": [
      "将空间网格换成视觉位置数",
      "区分视觉编码成本与语言模型上下文",
      "说明图文前缀缓存的正确身份"
    ],
    "analogy": {
      "text": "图片先切成一组观察窗口，每个窗口提取一张特征卡，再把卡与文字一起交给读者。",
      "limit": "具体模型可能合并空间或时间邻域、跨层注入视觉特征；一张卡并非一段自然语言描述。"
    },
    "sections": [
      {
        "title": "从文件到像素",
        "level": "beginner",
        "paragraphs": [
          "压缩文件的字节数决定网络传输，却不能直接决定解码后的分辨率和像素张量大小。处理器会执行缩放、裁剪、填充或帧采样。先记录处理后高宽、有效帧数和处理器修订，才能计算后续工作和内存。",
          "把用户输入分成三份尺寸记录：传输的编码文件、解码后的像素缓冲、处理后送入视觉编码器（也常叫视觉塔）的张量。两张纹理复杂度不同的图片即便高宽相同，压缩文件大小也可能相差很大；两张大小相近的文件也可能有不同高宽。这样划分后，网络慢、CPU 解码慢和模型视觉阶段慢就有了可区分的解释。"
        ],
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          }
        ]
      },
      {
        "title": "视觉网格进入何处",
        "level": "beginner",
        "paragraphs": [
          "先把图块与文字词元连起来。一张图解码后，是按行列存放的像素，每个彩色像素通常有红、绿、蓝三个通道。用一个玩具处理器，把高 8、宽 12 的图切成边长 2 的小方块（patch）。纵向有 8/2＝4 行，横向有 12/2＝6 列，共 24 个图块。视觉编码器把每块像素转成一行数字描述，开始有 24 行。再把相邻 2×2 块合为一行，网格变成 2 行 3 列，即 6 个视觉位置。图像内容以这些向量参与模型计算。",
          "视觉编码器把图块或时空块映射成特征，模型再按其架构合并或投影，并在语言模型规定的位置引入视觉信息。Qwen3-VL 还设计多层视觉特征注入。不能仅以原始图块数推断每个阶段的序列长度。",
          "假定消息模板原来有 5 项 [A, 图片占位符, B, C, D]。这个玩具接口遇到占位符就展开为起始标记、6 个视觉位置、结束标记。展开后有 4 个原有文字位置，加 6 个图像位置，再加 2 个分隔位置，合计 12 个语言模型输入位置。占位符已经被替换，再把原来的 5 直接加上 8 就会多算 1。视觉位置也会占用这类模型的上下文与逐层 KV，具体边界标记和图块合并方式由实际模型规定。"
        ],
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          }
        ]
      },
      {
        "title": "合并怎样改预算",
        "level": "principles",
        "paragraphs": [
          "教学网格若每边可整除图块尺寸，每个图块先对应一个标记；纵横各合并 m 个，传给后续的标记数再除 m²。若处理器需要对齐或有特殊标记，要按真实配置补入。视频还要沿时间维分组与采样。",
          "网格换算前先查处理器怎样对齐宽高。如果需要把不足一块的边缘填充，直接向下取整会漏掉边界块；若处理器先缩放到约定倍数，则应使用缩放后的尺寸重新计算。可在模型实际输入中读取网格元信息，与手算位置逐张比对，尤其检查长图、多图和视频最后不足一组的帧。"
        ],
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          }
        ],
        "formula": {
          "tex": "N_v=(H/p)(W/p)/m^2",
          "symbols": [
            "H、W 为处理后高宽",
            "p 为正方形 patch 边长",
            "m 为空间合并边长",
            "N_v 为合并后位置数"
          ],
          "assumptions": "单帧教学规则，高宽与网格都整除，无填充、特殊标记和额外跨层特征。"
        }
      },
      {
        "title": "首字的额外阶段",
        "level": "principles",
        "paragraphs": [
          "图文首字还包含媒体读取、解码、处理器变换和视觉编码，这些环节可能在 CPU 或 GPU 上运行。语言模型预填充受文字加视觉位置影响，后续解码则从更长历史读取。图像内容相同也可能因预处理版本不同产生不同特征。",
          "一条图文请求的两种长尾可分别诊断。大图首次解码慢会集中影响首字，但码流完成后续字可能平稳；若视觉位置使历史显著变长，则整个解码阶段的注意力读取也会增加。固定文本和输出长度，只改变分辨率，再分阶段测时间，才能找到图片带来的真正代价。"
        ],
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "安全复用同一张图",
        "level": "engineering",
        "paragraphs": [
          "可复用原始媒体处理结果、视觉特征或完整前缀 KV，它们处在不同层。键应覆盖内容身份、处理器、缩放策略、模型及适配器；复用整段前缀还需词元顺序和位置一致。只匹配图片占位符会混淆不同视觉内容。"
        ],
        "evidence": [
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
        "title": "构造有区分度的测试",
        "level": "engineering",
        "paragraphs": [
          "相同文本分别配低分辨率、细字高分辨率和多图输入。记录视觉位置、预处理、编码、LM 预填充和任务准确率。若降分辨率使文档细字识别失败，即使首字变快，也未满足原问题对质量的要求。",
          "验证多图顺序时可构造一张红色数字和一张蓝色数字，交换它们在消息中的顺序，要求分别报告第一张与第二张的数字。若内容标识、视觉位置或缓存路由处理错误，可能出现单图都正确而多图互换。性能测试同时记录图数、有效位置与答案正确性，避免悄悄少处理一张图。"
        ],
        "evidence": [
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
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
        "title": "图像换算成位置",
        "steps": [
          "教学处理后 448×448，patch 边长 14，每边网格 32，先有 1024 个块。",
          "按 2×2 合并，每 4 块得到 1 个后续位置；文本另有 120 个位置。"
        ],
        "result": "视觉 256 个，语言模型输入合计 376 个，忽略占位分隔符。"
      },
      {
        "title": "分辨率的实际代价",
        "steps": [
          "教学例由 224×224 提高到 448×448，patch 14、合并 2 保持不变。",
          "前者网格 16×16，合并后 64；后者为 256。若每位置 KV 32 KiB。"
        ],
        "result": "仅新增视觉位置就多 (256−64)×32 KiB＝6 MiB KV，另计视觉编码工作区。"
      }
    ],
    "takeaways": [
      "文件字节、像素数、视觉位置分别计量",
      "核对具体处理器的合并与填充",
      "降分辨率须验证视觉任务质量"
    ],
    "pitfalls": [
      "按 JPEG 大小估语言模型窗口",
      "只把图片占位符算成一个位置",
      "用不同图像共享完整视觉缓存"
    ],
    "quizzes": [
      {
        "question": "压缩后同为 100 KB 的两图，决定 patch 数最直接的是？",
        "options": [
          "文件扩展名",
          "处理后高宽、图块与合并规则",
          "HTTP 响应状态"
        ],
        "correct": 1,
        "explanation": "编码文件字节数无法决定解码和预处理后的网格形状。"
      },
      {
        "question": "两图片占位编号相同，复用视觉特征需要什么？",
        "options": [
          "同一占位编号即可",
          "文本长度相同即可",
          "内容与预处理、模型等条件相容"
        ],
        "correct": 2,
        "explanation": "占位编号只标出插入位置，特征由真实图像和编码过程产生。"
      }
    ],
    "labIds": [
      "multimodal",
      "kv-budget"
    ],
    "evidence": [
      {
        "sourceId": "qwen3-vl",
        "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      }
    ]
  },
  {
    "id": "realtime",
    "index": 37,
    "moduleId": "applications",
    "title": "实时语音的时钟和缓冲",
    "kicker": "流式多模态",
    "summary": "把采集窗口、语音表示、文本推理、声学生成和播放缓冲画在同一条时间线上。既要尽快开口，也要持续供给音频并支持打断。",
    "question": "平均生成比实时快，为什么听众仍可能听到卡顿？",
    "prerequisites": [
      "streaming",
      "vision-language"
    ],
    "objectives": [
      "区别首音频与首文本",
      "由媒体时长推导实时因子与缓冲耗尽",
      "说明打断时的已播和未播状态"
    ],
    "analogy": {
      "text": "水箱连接不稳定的水泵与恒速水龙头，水箱过小会断流，过大则让改变水温反馈更慢。",
      "limit": "声音分块依赖语义上下文与声码器，不能将任意采样点独立解码。"
    },
    "sections": [
      {
        "title": "画出两种时间轴",
        "level": "beginner",
        "paragraphs": [
          "墙钟表示处理真实耗时，媒体时间表示采集或生成了多少毫秒的声音。以 20 ms 音频为一块，不代表每块 20 ms 就能出结果；编码器可能要攒多个块，模型也有调度等待。标明录音起点、语句端点和首段播放。端点就是系统判定“这段话说完了”的位置，通常需要观察一段停顿，因此用户闭口与系统确认并非同一时刻。",
          "使用者感到的“开口时间”还取决于何时认定对方说完。如果系统为了少打断自然停顿而延长端点等待，即使模型计算时间不变，体验也会变迟。按录音结束、检测到端点、语义首结果、生成首音频及开始播放依次标记，用同一段输入比较不同端点策略能分清这一项成本。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          }
        ]
      },
      {
        "title": "从语义到声音",
        "level": "beginner",
        "paragraphs": [
          "Qwen2.5-Omni 的 Thinker 与 Talker 将理解与语音生成联系起来，后续还需要音频解码及播放。流式输出可在整个回答完成前开始，但首文本和首可播放样本不是同一事件。端到端测试应包含客户端音频设备缓冲。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          }
        ]
      },
      {
        "title": "视频和声音同时到达，怎样算下一帧的期限",
        "level": "beginner",
        "paragraphs": [
          "用一组假设的同步输入练习。视频每秒 25 帧，每帧相隔 1000/25＝40 ms；声音每秒采 16000 个数，每 20 ms 形成一块，每块有 16000×20/1000＝320 个采样点。媒体从 0 ms 开始，40 ms 时已有两块声音和截至该时刻的一帧画面。假设应用要用这两块与这一帧做一次判断，在墙钟 80 ms 下一帧到来前交付结果。从输入齐备起，还剩 40 ms。",
          "假设输入必须齐备才开始，声音编码耗时 6 ms，视频编码 14 ms，两路可并行。40 ms 时两路同时出发，分别在 46、54 ms 完成，汇合点要等到 54 ms。随后网络与模型串行，各耗 7、10 ms，结果在 71 ms 完成。相对 80 ms 期限，余量为 9 ms。若网络这次花了 19 ms，完成时间改为 54＋19＋10＝83 ms，迟到 3 ms。这里的预算评估一次音视频判断能否按时交付。语音回复还要追踪首段声音何时能播放、之后是否断流。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          }
        ]
      },
      {
        "title": "音频库存和 RTF 分别算什么",
        "level": "beginner",
        "paragraphs": [
          "声音最终要成为按时间连续播放的采样值。音频解码器把模型给出的声音表示变成这些可播放数据；播放缓冲存放已经生成但还没播放的部分。缓冲里有 120 ms 的声音，意味着即使生成暂停，也还能连续播放 120 ms。",
          "实时系数 RTF＝生成所用墙钟秒数÷生成的媒体秒数。用 0.8 s 算出 1 s 声音得到 0.8，平均生成比播放快；但中间仍可能一次停供太久。欠载是缓冲已经播空而新声音还没到，所以下方算例还要用停供时长减库存，不能用整段平均 RTF 保证不断声。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          }
        ]
      },
      {
        "title": "实时因子衡量供给",
        "level": "principles",
        "paragraphs": [
          "处理时间除以对应媒体时长得到 RTF。小于 1 表示这一段平均生成速度可追上播放，大于 1 表示同段可能消耗缓冲。它是总量比值，两个系统平均相同，逐块抖动与首包开销仍可使听感不同。",
          "计算平均 RTF 时不要把各段比例不加权地平均。处理一小段与一大段同样慢的墙钟，短段的比例会特别大。若关心全次会话生成跟不跟得上，应以所有处理时间之和除相应媒体时长之和；若关心卡顿，则看逐块最小缓冲和欠载事件，两种统计各自保留。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          }
        ],
        "formula": {
          "tex": "\\mathrm{RTF}=t_{\\rm processing}/t_{\\rm media}",
          "symbols": [
            "t_processing 为墙钟处理时间",
            "t_media 为相应音频时长",
            "RTF 无量纲"
          ],
          "assumptions": "同一段媒体，明确是否含采集、排队、网络与声码器；不代表首包或抖动。"
        }
      },
      {
        "title": "缓冲收支",
        "level": "principles",
        "paragraphs": [
          "播放以墙钟每秒消耗一秒媒体。先积累少量媒体再开播可以吸收短暂中断，却直接增加首音频等待。按每次到达与播放事件更新可用媒体时长，若某时间段需要消费的量大于库存，就会产生欠载和静音间隙。",
          "缓冲策略可以设启动阈值与恢复阈值。启动时多攒一点可避免立即断续，但用户第一次等候变长；欠载后若只补一个很短块就重新播放，可能连着发生多次小停顿。以同一到达轨迹比较不同阈值，分别记录首声、总静音与最长停顿，才能选择符合互动目标的折中。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          }
        ]
      },
      {
        "title": "打断怎样生效",
        "level": "engineering",
        "paragraphs": [
          "当用户重新开口或点击停止，要停止提交新的语义或声学步骤，丢弃尚未播放的旧音频，同时把已播放的历史与下一轮上下文正确对齐。用响应代次识别迟到的旧帧，否则取消后缓存中的声音还会继续播放。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "评估自然度和可用性",
        "level": "engineering",
        "paragraphs": [
          "记录语音端点检测延迟、首可听延迟、分块间隔、欠载时长、打断后的余音，并同时测内容正确性与可懂度。对网络突发抖动、静音、长句与连续打断分别回放，避免用离线整段 RTF 替代互动体验。",
          "打断还要判断下一轮模型应“知道”哪些内容。若后台已生成一整句而用户只听到半句，直接把整句当作已说历史，下一轮回答可能引用用户从未听见的信息。保留已播放媒体对应的语义进度，或按接口定义清楚告知中断状态，再用连续追问验证对话上下文的一致性。"
        ],
        "evidence": [
          {
            "sourceId": "qwen2.5-omni",
            "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "平均可追上仍断流",
        "steps": [
          "生成 1 s 音频共用 0.8 s，RTF＝0.8。某时刻已缓冲 120 ms 音频，后续生成停 180 ms。",
          "120 ms 后库存归零，接下来 60 ms 没有音频可播。"
        ],
        "result": "尽管总体 RTF 0.8，此段仍欠载 60 ms。"
      },
      {
        "title": "首音频时间线",
        "steps": [
          "教学假设从用户说完开始，端点确认 90 ms，语义首结果 110 ms，首音频解码 40 ms，再攒 60 ms 播放缓冲。",
          "若四段均串行，首可听路径为 90＋110＋40＋60。"
        ],
        "result": "首可听 300 ms；若把端点确认当零点就只报 210 ms，要注明边界。"
      }
    ],
    "takeaways": [
      "媒体时间与墙钟分别画",
      "缓冲同时改变首音频和抗抖动",
      "打断要清理未播音频及旧代次"
    ],
    "pitfalls": [
      "以首文本代替首音频",
      "用全段平均 RTF 证明没有欠载",
      "取消后继续播放过期音频块"
    ],
    "quizzes": [
      {
        "question": "可播库存 100 ms，停供 150 ms，将出现多少欠载？",
        "options": [
          "100 ms",
          "250 ms",
          "50 ms"
        ],
        "correct": 2,
        "explanation": "恒速播放先消耗全部库存，剩余 150−100＝50 ms 无数据。"
      },
      {
        "question": "两个系统平均 RTF 一样，哪项仍能明显不同？",
        "options": [
          "首音频等待与逐块抖动",
          "媒体秒的定义",
          "输入采样率必然相同"
        ],
        "correct": 0,
        "explanation": "平均处理速度没有记录启动阶段与局部慢块，无法保证相同听感。"
      }
    ],
    "labIds": [
      "multimodal",
      "lifecycle",
      "metrics"
    ],
    "evidence": [
      {
        "sourceId": "qwen2.5-omni",
        "locator": "Architecture · Thinker–Talker 与 Streaming Processing"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
      }
    ]
  },
  {
    "id": "edge",
    "index": 38,
    "moduleId": "applications",
    "title": "把模型放到个人设备",
    "kicker": "端侧推理",
    "summary": "从模型文件、CPU 线程、内存映射和 GPU 卸载出发，判断一台个人设备能否稳定运行指定上下文。用端侧可测量的指标做取舍。",
    "question": "模型文件比物理内存小很多，为什么在笔记本上仍会卡顿甚至被系统终止？",
    "prerequisites": [
      "hardware",
      "kv-cache",
      "quantization"
    ],
    "objectives": [
      "估算权重、上下文与峰值驻留",
      "区分映射文件、物理内存与交换",
      "对照评估分层卸载和持续运行速度"
    ],
    "analogy": {
      "text": "把常用工具放桌面、其余放储物柜能腾出空间；频繁来回取放会增加时间。",
      "limit": "统一内存机器可能共享物理资源，不能不加区分地把系统内存和显存额度相加。"
    },
    "sections": [
      {
        "title": "辨认模型制品",
        "level": "beginner",
        "paragraphs": [
          "以 llama.cpp 的 GGUF 为例，文件包含模型元信息与已打包张量，不同组量化格式有不同实际字节与内核支持。加载时先核对架构、分词器、特殊标记和模型版本，用短提示验证输出，再扩上下文。",
          "端侧部署面对的是整机预算。系统还运行浏览器、桌面与其他应用，可用内存随时间变动；统一内存机器的 GPU 分配可能与 CPU 共享同一物理池。先记录启动前空闲和常驻应用，再运行固定提示逐渐扩大上下文。若交换开始，延迟尾部可能先显著恶化，随后才出现分配失败。"
        ],
        "evidence": [
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          }
        ]
      },
      {
        "title": "内存映射不等于装入",
        "level": "beginner",
        "paragraphs": [
          "映射把文件页纳入可访问地址空间，实际物理驻留随访问、系统缓存和内存压力变化。首次扫描可能有缺页与磁盘读。除权重外，还要留 KV、临时计算图、线程与操作系统余量，否则会交换或被系统回收。"
        ],
        "evidence": [
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ],
        "formula": {
          "tex": "M_{\\rm needed}=M_{\\rm resident}+M_{\\rm KV}+M_{\\rm work}+M_{\\rm reserve}",
          "symbols": [
            "resident 为实际驻留权重",
            "KV 为历史",
            "work 为峰值工作区",
            "reserve 为其他程序和系统余量"
          ],
          "assumptions": "同一物理池的教学预算，分离显存与主存应分别列账，避免共享页重复计数。"
        }
      },
      {
        "title": "用八页文件走一遍按需读取",
        "level": "beginner",
        "paragraphs": [
          "做一个按需映射的纸上例子：文件有八页，假定每页 4 KiB，总长 32 KiB。映射先建立“程序地址指向文件哪一页”的关系。若只访问第 0、3 页，在忽略预读与其他缓存的设定中，只需让这两页共 8 KiB 驻留内存，映射长度仍为 32 KiB。",
          "缺页是访问的页面当前不在可用物理内存中，需要系统取来，可能包含磁盘读；交换是内存压力下把部分内容移到磁盘支持的空间，后面再取会增加等待。真实页大小、预读和缓存策略由操作系统决定。文件大小、映射范围与实际驻留是三项不同观测。"
        ],
        "evidence": [
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          }
        ]
      },
      {
        "title": "分层卸载的路径",
        "level": "principles",
        "paragraphs": [
          "部分层在 CPU，部分在 GPU 时，权重、激活与缓存放置由后端与配置决定。沿实际执行顺序标出跨设备边界及拷贝，统一内存上仍可能发生带宽争用和迁移。增加卸载层数前后要同时记录两端峰值。",
          "分层放置要数跨边界次数。若连续若干前层在 CPU、后层在 GPU，每轮通常需要在阶段交接处搬激活；若层交错放置，则可能出现更多来回。实际后端还可能把输出投影、采样或 KV 放在不同设备，形成额外边界。检查真实日志与时间线，别从“卸载若干层”推定只有一次传输。"
        ],
        "evidence": [
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          },
          {
            "sourceId": "cuda-docs",
            "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
          }
        ]
      },
      {
        "title": "端侧也分两阶段",
        "level": "principles",
        "paragraphs": [
          "短提示单用户解码常需重复读取大量权重，预填充则可用更多位置做矩阵计算。分别测 prompt processing 和 token generation，记录线程数、量化格式、上下文和后端。线程过多可能争抢共享内存带宽及其他应用资源。",
          "调整 CPU 线程数也是一个资源实验。单线程不足以利用并行单元，增加线程可能提高吞吐；线程过多又可能放大调度开销、缓存竞争或内存带宽饱和。取几个线程档位分别测短提示与长提示，把每词元耗时和系统交互响应一起记录，避免为了后台速度让前台完全失去可用性。"
        ],
        "evidence": [
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          },
          {
            "sourceId": "roofline",
            "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
          }
        ]
      },
      {
        "title": "温度和能耗改变稳态",
        "level": "engineering",
        "paragraphs": [
          "同一设备刚启动的短跑与长时间持续生成可能处在不同功率和温度状态。固定电源模式、屏幕等背景负载，保留前后多个时间窗的速度与能耗。若能量读数包含整机，应报告整机焦耳/词元及空闲基线。"
        ],
        "evidence": [
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          }
        ]
      },
      {
        "title": "质量和隐私边界",
        "level": "engineering",
        "paragraphs": [
          "端侧运行减少向远程推理服务发送输入的需要，实际应用仍可能有更新、日志或联网检索。评估部署时记录模型能否离线完成核心任务，并在目标语言和格式上测低位质量。把用户可忍受的等待和电量作为验收条件。",
          "若比较本地与远程运行，需规定网络、模型质量和隐私条件是否可比。本地机器不需要每个词元跨公网传输，但仍可能带来较长冷启动、模型下载与电池成本；远程方案则有网络和并发排队。用同一任务的首次使用、已加载交互以及离线可用三种情境分别衡量更贴近用户体验。"
        ],
        "evidence": [
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          },
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          }
        ]
      }
    ],
    "workedExamples": [
      {
        "title": "算本机空间",
        "steps": [
          "设备可用预算 12 GiB，权重驻留 6 GiB，工作区 1.5 GiB，系统余量 2 GiB。",
          "剩余 2.5 GiB，假设每缓存位置 128 KiB，则可放 2.5×1024×1024/128。"
        ],
        "result": "忽略对齐和峰值时上限为 20480 个位置；模型或框架也可能设置更低上限。"
      },
      {
        "title": "持续能耗",
        "steps": [
          "教学整机 30 s 消耗 360 J，输出 120 个词元，空闲同窗需 90 J。",
          "总能量每词元 360/120＝3 J；扣除给定空闲基线为 (360−90)/120。"
        ],
        "result": "增量估计 2.25 J/词元，平均输出速度 4 词元/s；这组是假设数据。"
      }
    ],
    "takeaways": [
      "在真实物理池上算峰值",
      "预填充和生成分开测",
      "持续热态与短时突发分开报告"
    ],
    "pitfalls": [
      "把 mmap 长度直接当驻留内存",
      "统一内存按两份独立容量相加",
      "只以文件大小预测端侧速度"
    ],
    "quizzes": [
      {
        "question": "增加上下文后系统开始交换，最应补哪个测量？",
        "options": [
          "驻留权重、KV、工作区和系统余量",
          "模型文件名长度",
          "屏幕字体大小"
        ],
        "correct": 0,
        "explanation": "上下文增长会增加活动状态，物理内存压力由各类同时驻留的分配共同决定。"
      },
      {
        "question": "比较端侧热稳定性能，哪个协议更合适？",
        "options": [
          "只选第一次最快的词元",
          "固定电源模式并记录持续运行的时间窗",
          "只比较厂商理论峰值"
        ],
        "correct": 1,
        "explanation": "持续负载中的功率、温度及竞争会变化，分时记录才能看到稳定阶段。"
      }
    ],
    "labIds": [
      "kv-budget",
      "roofline",
      "quantization"
    ],
    "evidence": [
      {
        "sourceId": "llamacpp-docs",
        "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
      },
      {
        "sourceId": "cuda-docs",
        "locator": "CUDA Programming Guide · Programming Model、Asynchronous Execution 与 Memory Hierarchy"
      },
      {
        "sourceId": "roofline",
        "locator": "Roofline Model · Operational Intensity 与带宽屋顶"
      },
      {
        "sourceId": "awq",
        "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
      }
    ]
  },
  {
    "id": "frameworks",
    "index": 39,
    "moduleId": "applications",
    "title": "用同一协议比较推理框架",
    "kicker": "框架评估",
    "summary": "围绕工作负载比较 vLLM、SGLang、TensorRT-LLM 与 llama.cpp 的部署路径。以兼容性、可复现性与目标达标情况形成选择依据。",
    "question": "同一个模型在两个框架中输出速度不同，怎样证明比较的是同一份工作？",
    "prerequisites": [
      "benchmarking",
      "edge",
      "routing"
    ],
    "objectives": [
      "搭建模型与接口兼容性矩阵",
      "控制模板、输出、缓存和硬件",
      "根据实际服务目标解释比较结果"
    ],
    "analogy": {
      "text": "比较两家运输公司，必须同线路、同货物、同交付期限，再看达标率与成本。",
      "limit": "不同引擎可能支持不同量化和模型实现；无法对齐时需要把差异保留下来作为条件。"
    },
    "sections": [
      {
        "title": "从任务清单开始",
        "level": "beginner",
        "paragraphs": [
          "框架在这里指把模型权重、算子、缓存和执行调度组织起来的软件。API 是调用方遵守的接口规则，例如请求字段和流式消息格式；两个框架接受相同 API，并不保证内部的模板、停止规则或缓存行为相同。",
          "先写目标硬件、模型架构与 revision、上下文、并发、模态、预算与 SLO。框架适配是多条件交集：能加载权重只是第一步，还要支持所需算子、量化、并行、流式协议和观测。功能支持应查对应版本的官方文档。",
          "先制作一行最小可运行记录：实际模型版本、处理器、单卡或多卡布局、引擎启动状态、一次普通非流式请求和一次流式请求。若其中一项功能不可用，应把错误与版本留下，而非把该组速度写成零。只有相同功能契约的候选才进入性能表，未支持能力本身也属于选型信息。"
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
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          },
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          }
        ]
      },
      {
        "title": "认识不同执行入口",
        "level": "beginner",
        "paragraphs": [
          "vLLM 与 SGLang 可通过服务端接口接请求，同时各有调度和缓存设置；TensorRT-LLM 有针对 NVIDIA 后端的模型执行优化；llama.cpp 提供本地运行、量化与多后端路径。以实际版本可执行的组合制作候选表。"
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
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          },
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          }
        ]
      },
      {
        "title": "先做语义对齐",
        "level": "principles",
        "paragraphs": [
          "将同一条消息渲染成实际编号序列，在两端核对长度、停止词、EOS 处理、温度、生成上限和采样设置。权重格式或精度不同应作为独立变量记录。贪心短例可检验接口错误，完整任务集再检验量化或实现差异。",
          "两套引擎都提供相似的聊天接口，内部仍可能采用不同的模板默认值、特殊停止编号和最大上下文约束。发送同一 JSON 只是第一步；用实际提示词元数量、最后几个编号与解码输出对照能发现静默差异。若数值路径不同，可先在高精度短输入上确认基本兼容，再继续低位评测。"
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
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          },
          {
            "sourceId": "llamacpp-docs",
            "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
          }
        ]
      },
      {
        "title": "公平压测的两层",
        "level": "principles",
        "paragraphs": [
          "第一层固定可对齐参数、工作负载与资源，比较相同约束下的结果。第二层让各框架在相同质量与 SLO 下调到合适配置，比较可部署能力。两类表格需分别命名，不能一方用默认设置、另一方重度调参却称为相同条件。",
          "对于工程可落地性，还要记录一次冷启动所需准备。有的候选要生成或载入特定硬件的执行制品，有的在运行中按形状选择或编译内核。稳态吞吐相同的情况下，重启和弹性扩容所需时间仍可能差距明显。把构建时间、启动时间和首次有效请求分别记录，结果才适用于上线决策。"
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
          }
        ]
      },
      {
        "title": "观察内核和调度",
        "level": "engineering",
        "paragraphs": [
          "某框架首字快可能来自前缀命中、预编译或视觉预处理缓存，另一框架续字快可能使用不同量化内核。记录日志中的实际注意力后端、并行拓扑、缓存配置和编译预热。只看启动命令很难确认内核最终选了哪条分支。"
        ],
        "evidence": [
          {
            "sourceId": "trtllm-docs",
            "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Scheduler Configuration、Chunked Prefill 与 Prefix Caching"
          },
          {
            "sourceId": "sglang-docs",
            "locator": "SGLang 文档 · Server Arguments、Serving 与 Benchmark"
          }
        ]
      },
      {
        "title": "选择与复核",
        "level": "engineering",
        "paragraphs": [
          "按原任务将能力、失败原因、正确率、goodput、峰值内存和运维成本写成决策表。硬件不可用的组合标为待验证，把论文报告与本地实测分栏。升级后重放同一基准与兼容用例，保留回滚路径。",
          "建立回归包时选三类样本：最小输入验证接口和停止，大长度请求验证内存边界，共享前缀的并发流验证调度与缓存。升级或更换框架后先逐类比较功能，再运行同负载压测。若只复验平均 tokens/s，某一类负载完全回退到低效内核仍可能被其他流量的提升掩盖。"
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
          }
        ],
        "formula": {
          "tex": "C_{\\rm good}=C_{\\rm run}/N_{\\rm good}",
          "symbols": [
            "C_run 为观察窗运行成本",
            "N_good 为满足约定质量和 SLO 的请求数",
            "C_good 为每达标请求成本"
          ],
          "assumptions": "比较窗口和质量门槛一致，N_good>0；若用估算成本须标明来源。"
        }
      }
    ],
    "workedExamples": [
      {
        "title": "按达标成本比较",
        "steps": [
          "教学 A 在 10 分钟内 900 条达标，成本 3 元；B 有 1100 条达标，成本 4 元。",
          "A 每千条达标成本 3/900×1000≈3.33 元；B 为 4/1100×1000≈3.64 元。"
        ],
        "result": "B 达标吞吐更高，A 每千达标请求成本低约 0.31 元，选择取决于约束。"
      },
      {
        "title": "发现不公平的输出",
        "steps": [
          "两端各完成 100 条，A 实际平均输出 40，B 平均 25，均用 10 s。",
          "请求吞吐同为 10/s，词元吞吐分别 400 和 250/s。先检查停止规则、模板与生成内容。"
        ],
        "result": "输出总工作量为 4000 对 2500 个词元，不能只凭 10 请求/s 认定等效。"
      }
    ],
    "takeaways": [
      "以版本和实装路径为准",
      "先语义对齐再比较速度",
      "区分同配置对照与各自调优方案"
    ],
    "pitfalls": [
      "把兼容 API 当作内部语义完全一致",
      "一方热缓存另一方冷缓存",
      "把未经执行的 GPU 教程写成实测"
    ],
    "quizzes": [
      {
        "question": "同模型在两框架首字差很多，首先应排除什么？",
        "options": [
          "两端 HTML 主题色",
          "实际输入编号、缓存冷热与预热差异",
          "模型家族名字太长"
        ],
        "correct": 1,
        "explanation": "输入工作量和命中可直接改变预填充，必须控制后再归因执行引擎。"
      },
      {
        "question": "目标是最低达标请求成本，应使用哪个分母？",
        "options": [
          "全部发起数且忽略失败",
          "日志字符数",
          "同窗满足约定质量和 SLO 的请求数"
        ],
        "correct": 2,
        "explanation": "每单位有效结果的成本必须按达标产出计算，失败或超时不能贡献同等价值。"
      }
    ],
    "labIds": [
      "metrics",
      "prefix-cache",
      "slo-capacity"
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
        "sourceId": "trtllm-docs",
        "locator": "TensorRT-LLM 文档 · Attention、Quantization 与 In-flight Batching"
      },
      {
        "sourceId": "llamacpp-docs",
        "locator": "llama.cpp 项目文档 · GGUF、llama-server、llama-bench 与 GPU offload"
      },
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      }
    ]
  },
  {
    "id": "capstone",
    "index": 40,
    "moduleId": "applications",
    "title": "交付一套能解释取舍的推理服务",
    "kicker": "毕业设计",
    "summary": "把图文问答、长共享说明、实时短请求与突发负载放在一起。提交可复核的资源账本、服务目标、调度和验收方案。",
    "question": "面对一份新业务需求，你能从输入样本推导配置，并指出什么结果会推翻它吗？",
    "prerequisites": [
      "capacity",
      "troubleshooting",
      "frameworks",
      "vision-language"
    ],
    "objectives": [
      "把质量、延迟和容量写成可执行验收条件",
      "联合缓存、调度、路由和过载预算",
      "提交可复现测量、反例与回退条件"
    ],
    "analogy": {
      "text": "设计一条公交线先看客流时刻与路况，再决定车型、频次和备用车，最后用运行记录复核。",
      "limit": "模型的质量、生成长度、缓存命中与调度会相互影响，设计必须用目标任务回放检验。"
    },
    "sections": [
      {
        "title": "把需求改成可测试问题",
        "level": "beginner",
        "paragraphs": [
          "假设服务既有短交互，也有重复系统提示的文档问答和图片输入。为每类写出质量样例、输入输出联合分布、目标到达率、冷暖比例、首字与续字门槛。说清失败和单词元请求怎样判定，保存可公开的脱敏重放集。",
          "选择公开或可脱敏的代表性输入时，留出一组从未用于调参的验收样本。若路由亲和、量化尺度与分桶边界都根据同一批样本调整，最终结果容易只反映这批数据的重复规律。要用独立样本检验达标，再用压力反例检验失效模式。每条业务硬条件都应对应可运行的检查。"
        ],
        "evidence": [
          {
            "sourceId": "distserve",
            "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
          },
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          },
          {
            "sourceId": "vllm-docs",
            "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
          }
        ]
      },
      {
        "title": "先做最小可行账本",
        "level": "beginner",
        "paragraphs": [
          "从实际模型配置算权重与每位置 KV，单列图像预处理、视觉位置、临时激活和通信缓冲。把最长单请求与多请求并发都算一次，分别标理想逻辑大小和整块分配。在无法测量的机器上，保留算式和待测假设。"
        ],
        "evidence": [
          {
            "sourceId": "vllm",
            "locator": "PagedAttention · KV Cache Manager、Block Table 与 Copy-on-Write"
          },
          {
            "sourceId": "gqa",
            "locator": "Method · Multi-Query、Grouped-Query 与 Multi-Head 架构对照"
          },
          {
            "sourceId": "qwen3-vl",
            "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
          }
        ],
        "formula": {
          "tex": "N_{\\rm slots}=\\left\\lfloor M_{\\rm pool}/M_{\\rm block}\\right\\rfloor B",
          "symbols": [
            "M_pool 为可用 KV 池",
            "M_block 为一整块所有层实际字节",
            "B 为每块位置数",
            "N_slots 为总槽"
          ],
          "assumptions": "同质块、元数据已从池预算扣除；可接纳请求还受尾碎片、共享、未来生成和调度限制。"
        }
      },
      {
        "title": "选择执行与调度",
        "level": "principles",
        "paragraphs": [
          "从能满足功能的一份配置出发，固定质量对比量化与缓存设置。对长提示试分块，监测已有短流的续字；对重复前缀试亲和路由，比较额外排队与少算的时间。每个变更都写明预期改善哪个指标、可能牺牲哪类请求。",
          "在配置选择表中，为每个改变写一条因果链。例如增大块长预计减少元数据却提高短请求尾部浪费；长前缀亲和预计省预填充，却会增加热副本队列。为因果链指定能观察中间机制的字段，如物理块数或排队年龄。结果偏离时才知道是预测方向错了，还是机制根本未被触发。"
        ],
        "evidence": [
          {
            "sourceId": "sarathi-serve",
            "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
          },
          {
            "sourceId": "preble",
            "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
          },
          {
            "sourceId": "awq",
            "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
          }
        ]
      },
      {
        "title": "覆盖故障与突发",
        "level": "principles",
        "paragraphs": [
          "回放超长输入、取消风暴、单副本下线和冷缓存恢复。分别追踪活跃数、空闲块、队龄、错误与最后有效内容。若考虑 P/D 分离，加一项链路限速或目标不可用，验证转移中所有权与达标吞吐的变化。",
          "把需求写成故障演练也能暴露设计遗漏。若一张卡在流式输出中途退出，应由谁识别未完成请求，客户端看见什么，路由何时停止送新请求，恢复副本是否能安全重算。把这些事件加入甘特图与原始记录，能让容量、重试和用户可见行为成为同一份可讨论的设计。"
        ],
        "evidence": [
          {
            "sourceId": "k8s-docs",
            "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
          },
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
        "title": "做一张证据表",
        "level": "engineering",
        "paragraphs": [
          "每个数字注明来源：手算来自尺寸和假设，模拟来自明确规则，论文报告附原实验条件，实测附环境和原始事件。分别给出相同到达过程下的候选方案结果，避免把文献峰值或 CPU 玩具运行写成本机 GPU 生产能力。"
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
        "title": "写出上线与退路",
        "level": "engineering",
        "paragraphs": [
          "按目标选择优先级：所有质量硬门槛通过后，再比较达标吞吐和成本。定义金丝雀样本量、失败判据、资源余量和回滚目标；给值班同学留下可定位首字、续字、显存和链路问题的观测面。新数据不支持假设时修订账本。",
          "最后交付一份反事实说明：若输出长度翻倍，哪一池先饱和；若共享前缀比例下降，哪条成本上升；若图像分辨率提高，哪项质量与延迟需要重测。给每个问题一种能在教学实验或真实机器上检验的方法。能说明方案在哪些条件下会失败，才真正掌握了这些预算和观测工具。"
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
      }
    ],
    "workedExamples": [
      {
        "title": "从池容量算可行组合",
        "steps": [
          "教学池 1024 MiB，每块 16 槽、整块 2 MiB，可有 512 块。短请求总缓存长 100，长请求 1000。",
          "每条短需 ceil(100/16)＝7 块，长需 63 块；40 短加 3 长用 280＋189＝469 块。"
        ],
        "result": "剩 43 块；再加一条同长请求需 63 块，缺 20，须等待或改变资源安排。"
      },
      {
        "title": "做上线取舍",
        "steps": [
          "同一 120 s 回放 1200 条，教学方案 A 有 1080 条同时达标，B 有 1116 条；两者质量门槛均通过。",
          "goodput 分别为 9 与 9.3 请求/s，达标率为 90% 与 93%。若硬门槛是 95%。"
        ],
        "result": "两者均未通过，还分别少 60、24 条达标；不能只因 B 比 A 好就上线。"
      }
    ],
    "takeaways": [
      "每条结论都挂上适用负载与证据类型",
      "对所有硬门槛逐项验收",
      "用反例和回滚条件结束设计"
    ],
    "pitfalls": [
      "根据一次空载成功推算生产容量",
      "混合教学和实测数字求平均",
      "把相对改善当作绝对上线达标"
    ],
    "quizzes": [
      {
        "question": "候选方案比基线快 10%，但图文准确率未过硬门槛，应如何判定？",
        "options": [
          "速度增长自动抵消准确率",
          "删除困难样本后宣布通过",
          "未满足验收，继续核对降精度或预处理"
        ],
        "correct": 2,
        "explanation": "硬门槛定义了可接受功能，速度只有在满足该条件的候选间才可比较。"
      },
      {
        "question": "没有目标 GPU，哪种交付最可复核？",
        "options": [
          "给出假设推导、可运行协议与待测字段",
          "把论文峰值填入本机实测栏",
          "捏造几条端到端日志"
        ],
        "correct": 0,
        "explanation": "明确证据层级能保留可验证部分，后续可在真实环境按协议补测。"
      }
    ],
    "labIds": [
      "slo-capacity",
      "kv-budget",
      "pd-transfer",
      "prefix-cache"
    ],
    "evidence": [
      {
        "sourceId": "distserve",
        "locator": "Problem Formulation 与 Design · Goodput、Prefill/Decoding Placement"
      },
      {
        "sourceId": "qwen3-vl",
        "locator": "Model Architecture · Vision Encoder、视觉输入与位置编码"
      },
      {
        "sourceId": "vllm-docs",
        "locator": "vLLM 文档 · Serving、Metrics 与 Benchmarking"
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
        "sourceId": "sarathi-serve",
        "locator": "System Design · Chunked Prefills、Stall-free Scheduling"
      },
      {
        "sourceId": "preble",
        "locator": "Design · Distributed Prompt Scheduling 与缓存位置"
      },
      {
        "sourceId": "awq",
        "locator": "Method · Activation-aware Scaling 与 Weight-only Quantization"
      },
      {
        "sourceId": "k8s-docs",
        "locator": "Kubernetes 文档 · Pod Lifecycle、Probes 与 Deployment"
      },
      {
        "sourceId": "dynamo-docs",
        "locator": "NVIDIA Dynamo 文档 · Disaggregated Serving 与 KV-aware Routing"
      }
    ]
  }
]
