import type { Lesson, CourseModule } from './types.ts'
import { foundationsLessons } from './curriculum/foundations.ts'
import { hardwareLessons } from './curriculum/hardware.ts'
import { cacheLessons } from './curriculum/cache.ts'
import { kernelsLessons } from './curriculum/kernels.ts'
import { schedulingLessons } from './curriculum/scheduling.ts'
import { distributedLessons } from './curriculum/distributed.ts'
import { productionLessons } from './curriculum/production.ts'
import { applicationsLessons } from './curriculum/applications.ts'

export const lessons: Lesson[] = [
  ...foundationsLessons,
  ...hardwareLessons,
  ...cacheLessons,
  ...kernelsLessons,
  ...schedulingLessons,
  ...distributedLessons,
  ...productionLessons,
  ...applicationsLessons,
]

export const modules: CourseModule[] = [
  {
    "id": "foundations",
    "title": "推理从一个请求开始",
    "description": "跟随一句提问，辨认服务边界、张量与计时。",
    "task": "为一次聊天绘制带时间戳的请求轨迹，计算用户看到的等待。",
    "criteria": [
      "标明客户端、服务端和 GPU 边界",
      "区分首 token、最后 token 与最后数据包"
    ]
  },
  {
    "id": "hardware",
    "title": "从晶体管到时间线",
    "description": "从数据移动和计算两项成本读懂 GPU 工作。",
    "task": "给一层线性投影画 Roofline，设计能推翻瓶颈判断的对照实验。",
    "criteria": [
      "统一 FLOP、Byte 和秒的单位",
      "区分理论下界与事件计时"
    ]
  },
  {
    "id": "cache",
    "title": "注意力与缓存",
    "description": "推导历史状态的形状、容量、分配和复用条件。",
    "task": "为三条长度不一、共享系统提示的请求手算物理块账本。",
    "criteria": [
      "单列逻辑 token、实际占用和块表",
      "指出共享边界与释放时机"
    ]
  },
  {
    "id": "kernels",
    "title": "算子与数值精度",
    "description": "沿计算图追踪中间结果、量化尺度和误差。",
    "task": "比较两种实现的显存流量，并用逐层误差定位质量偏差。",
    "criteria": [
      "列出候选公式和适用格式",
      "分别验证速度、内存和任务质量"
    ]
  },
  {
    "id": "scheduling",
    "title": "批处理与调度",
    "description": "从一次迭代的预算推导吞吐、公平和尾延迟。",
    "task": "对混合长短请求手排三轮，给出能兼顾首字和续字的政策。",
    "criteria": [
      "记录每轮可用槽位与 token 预算",
      "说明饥饿、抢占与长上下文影响"
    ]
  },
  {
    "id": "distributed",
    "title": "跨卡与跨机",
    "description": "把一次推理拆到多张卡，跟踪激活、权重、缓存与通信。",
    "task": "为两节点分别画张量并行、专家并行与 P/D 分离的数据路径。",
    "criteria": [
      "给每条链路标注方向、字节和同步点",
      "对比最慢分片及缓存迁移代价"
    ]
  },
  {
    "id": "production",
    "title": "线上服务与诊断",
    "description": "从客户端事件到服务端队列建立可检验的容量与故障模型。",
    "task": "交付一份可回放的压测记录和一次带证据的故障诊断。",
    "criteria": [
      "报告分位数、失败、流量分布和缓存状态",
      "给出可推翻假设的单变量实验"
    ]
  },
  {
    "id": "applications",
    "title": "多模态与系统综合",
    "description": "把同一套预算方法用于视觉、实时语音、端侧与框架选择。",
    "task": "在规定延迟、内存与质量下提交端到端方案并设计验收。",
    "criteria": [
      "同时交代输入预处理、模型执行和输出链路",
      "区分手算、模拟、来源报告及本地实测"
    ]
  }
]

export const glossary = [
  {
    "term": "请求",
    "english": "Request",
    "definition": "一次带有输入、生成约束与终止条件的服务调用，可能产生多个输出块。",
    "chapterId": "request"
  },
  {
    "term": "预填充",
    "english": "Prefill",
    "definition": "并行处理已知提示，建立各层历史状态并得到首个待采样位置。",
    "chapterId": "prefill-decode"
  },
  {
    "term": "解码",
    "english": "Decode",
    "definition": "利用已有状态，根据上一步采样结果继续生成下一个位置。",
    "chapterId": "prefill-decode"
  },
  {
    "term": "词元",
    "english": "Token",
    "definition": "分词器为模型分配整数编号的输入或输出单位。",
    "chapterId": "tokens"
  },
  {
    "term": "词表",
    "english": "Vocabulary",
    "definition": "模型的嵌入和输出层支持的一组离散词元编号。",
    "chapterId": "tokens"
  },
  {
    "term": "聊天模板",
    "english": "Chat template",
    "definition": "把角色、消息和分隔符转换成模型训练时约定的序列。",
    "chapterId": "tokens"
  },
  {
    "term": "张量",
    "english": "Tensor",
    "definition": "按多个轴索引的一块数值数据，形状和类型共同决定解释方式。",
    "chapterId": "tensors"
  },
  {
    "term": "步长",
    "english": "Stride",
    "definition": "沿某一维移动一个位置时，底层存储索引跨过的元素数。",
    "chapterId": "tensors"
  },
  {
    "term": "对数分数",
    "english": "Logits",
    "definition": "采样前输出层给每个候选词元的实数分数。",
    "chapterId": "request"
  },
  {
    "term": "首词元延迟",
    "english": "TTFT",
    "definition": "请求发出至收到首个有效输出词元之间的时间。",
    "chapterId": "metrics"
  },
  {
    "term": "平均续词元耗时",
    "english": "TPOT",
    "definition": "首末输出时间差除以后续词元数，需要至少两个输出词元。",
    "chapterId": "metrics"
  },
  {
    "term": "词元间隔",
    "english": "ITL",
    "definition": "相邻两个词元各自到达的时间差，需要词元级时间戳。",
    "chapterId": "metrics"
  },
  {
    "term": "有效吞吐",
    "english": "Goodput",
    "definition": "单位时间内满足指定服务目标的工作量，应注明按请求还是按词元计。",
    "chapterId": "capacity"
  },
  {
    "term": "服务目标",
    "english": "SLO",
    "definition": "面向特定流量、指标、时间窗和达标比例的可测试承诺。",
    "chapterId": "capacity"
  },
  {
    "term": "显存带宽",
    "english": "Memory bandwidth",
    "definition": "某时间段内从某一级内存搬运的字节数除以时间。",
    "chapterId": "hardware"
  },
  {
    "term": "乘加",
    "english": "FMA",
    "definition": "一次乘法加一次加法的融合运算，性能估算通常计两个浮点运算。",
    "chapterId": "gemm"
  },
  {
    "term": "算术强度",
    "english": "Arithmetic intensity",
    "definition": "运算次数与指定内存层实际搬运字节之比。",
    "chapterId": "roofline"
  },
  {
    "term": "线程束",
    "english": "Warp",
    "definition": "CUDA GPU 上由硬件成组调度的一组线程，分支会影响有效执行。",
    "chapterId": "cuda"
  },
  {
    "term": "流",
    "english": "CUDA stream",
    "definition": "设备操作的有序队列，不同流之间的依赖需要显式处理。",
    "chapterId": "cuda"
  },
  {
    "term": "事件",
    "english": "CUDA event",
    "definition": "插入设备执行序列的标记，用于建立依赖或测量区间。",
    "chapterId": "timing"
  },
  {
    "term": "键值缓存",
    "english": "KV cache",
    "definition": "为后续注意力读取而保存的历史键和值或其压缩表示。",
    "chapterId": "kv-cache"
  },
  {
    "term": "查询头",
    "english": "Query head",
    "definition": "独立计算查询向量并对历史位置加权的一条注意力分支。",
    "chapterId": "attention-layout"
  },
  {
    "term": "分组查询注意力",
    "english": "GQA",
    "definition": "多个查询头共享一组键值头，减少历史键值存储。",
    "chapterId": "attention-layout"
  },
  {
    "term": "多头潜在注意力",
    "english": "MLA",
    "definition": "以压缩潜变量和位置相关分量表示历史信息的注意力结构。",
    "chapterId": "attention-layout"
  },
  {
    "term": "物理块",
    "english": "Physical block",
    "definition": "缓存分配器作为单位管理的一组真实存储槽。",
    "chapterId": "paging"
  },
  {
    "term": "块表",
    "english": "Block table",
    "definition": "由请求的逻辑块索引找到物理块编号的映射。",
    "chapterId": "paging"
  },
  {
    "term": "写时复制",
    "english": "Copy-on-write",
    "definition": "修改共享状态前分配独占副本，避免影响其他读取者。",
    "chapterId": "paging"
  },
  {
    "term": "前缀命中",
    "english": "Prefix hit",
    "definition": "一段连续且兼容的已有提示状态可以复用的事件。",
    "chapterId": "prefix-cache"
  },
  {
    "term": "在线归一化",
    "english": "Online softmax",
    "definition": "分块更新最大值、分母和加权和以求完整的注意力结果。",
    "chapterId": "flashattention"
  },
  {
    "term": "融合算子",
    "english": "Fused kernel",
    "definition": "在一次设备内核中完成多个运算并复用片上中间值。",
    "chapterId": "fusion"
  },
  {
    "term": "尾数",
    "english": "Significand",
    "definition": "浮点数中表示有效数字的部分，位数影响相对精度。",
    "chapterId": "precision"
  },
  {
    "term": "量化尺度",
    "english": "Scale",
    "definition": "离散整数刻度与原数值单位之间的换算因子。",
    "chapterId": "quantization"
  },
  {
    "term": "零点",
    "english": "Zero point",
    "definition": "仿射量化中表示实数零的整数码。",
    "chapterId": "quantization"
  },
  {
    "term": "校准",
    "english": "Calibration",
    "definition": "通过代表性输入估计量化范围或敏感通道的过程。",
    "chapterId": "quantization"
  },
  {
    "term": "连续批处理",
    "english": "Continuous batching",
    "definition": "在迭代边界更新活跃请求集合，使空出的槽可被复用。",
    "chapterId": "batching"
  },
  {
    "term": "分块预填充",
    "english": "Chunked prefill",
    "definition": "把一条提示的计算拆成保持依赖顺序的多个调度单位。",
    "chapterId": "chunked-prefill"
  },
  {
    "term": "抢占",
    "english": "Preemption",
    "definition": "让正在服务的请求暂时让出资源，随后恢复或重算。",
    "chapterId": "scheduling"
  },
  {
    "term": "投机解码",
    "english": "Speculative decoding",
    "definition": "用低成本提案配合目标模型验证多步候选的生成方法。",
    "chapterId": "speculation"
  },
  {
    "term": "上下文窗口",
    "english": "Context window",
    "definition": "模型及实现允许一次序列可使用的位置范围。",
    "chapterId": "long-context"
  },
  {
    "term": "张量并行",
    "english": "Tensor parallelism",
    "definition": "把同一层的张量运算拆给多个设备并交换部分结果。",
    "chapterId": "parallelism"
  },
  {
    "term": "流水线并行",
    "english": "Pipeline parallelism",
    "definition": "不同设备承载连续的模型层并交换阶段边界激活。",
    "chapterId": "parallelism"
  },
  {
    "term": "全归约",
    "english": "All-reduce",
    "definition": "跨参与者对同位置元素归约，并让每个参与者得到完整结果。",
    "chapterId": "communication"
  },
  {
    "term": "全互换",
    "english": "All-to-all",
    "definition": "各参与者向其他参与者发送各自指定的数据分片。",
    "chapterId": "moe"
  },
  {
    "term": "专家",
    "english": "Expert",
    "definition": "稀疏前馈层中仅对路由选中的词元执行的一组参数。",
    "chapterId": "moe"
  },
  {
    "term": "反压",
    "english": "Backpressure",
    "definition": "下游的接收能力反馈到上游，限制继续生产或缓存。",
    "chapterId": "streaming"
  },
  {
    "term": "开放环负载",
    "english": "Open-loop load",
    "definition": "依据外部到达计划发起请求，前一请求完成不会决定下一次到达。",
    "chapterId": "benchmarking"
  },
  {
    "term": "闭合环负载",
    "english": "Closed-loop load",
    "definition": "完成一个请求后才释放并发槽并补发下一个请求。",
    "chapterId": "benchmarking"
  },
  {
    "term": "就绪探针",
    "english": "Readiness probe",
    "definition": "控制正在运行的服务实例能否加入流量端点的检查。",
    "chapterId": "production"
  },
  {
    "term": "视觉词元",
    "english": "Visual token",
    "definition": "经视觉编码与映射后供语言模型处理的一段视觉表示。",
    "chapterId": "vision-language"
  },
  {
    "term": "实时因子",
    "english": "Real-time factor",
    "definition": "处理音视频片段所用时间除以片段媒体时长。",
    "chapterId": "realtime"
  },
  {
    "term": "内存映射",
    "english": "Memory mapping",
    "definition": "把文件内容映射到进程地址空间，实际驻留由访问和系统决定。",
    "chapterId": "edge"
  },
  {
    "term": "预热",
    "english": "Warm-up",
    "definition": "在正式记录前执行代表性请求以触发初始化、编译和分配。",
    "chapterId": "benchmarking"
  }
]

