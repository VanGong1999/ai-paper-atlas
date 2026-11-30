# 系统扩展：证据与计算边界

本文件对应42个新增IO/QN/GD机制，检查日期2026-11-30。来源仅使用原始论文、NVIDIA官方文档、OCP规范和llama.cpp。浏览核实了格式、调度和通信语义，数值示例由本地小规模计算推导，不是来源中的硬件基准。

## 主来源映射

| 覆盖ID | 主来源 | 定位 |
|---|---|---|
| IO06 | [PagedAttention 原论文](https://arxiv.org/abs/2309.06180) | §4.2 block sharing and copy-on-write; §4.3 scheduling |
| IO09 | [Orca: A Distributed Serving System for Transformer-Based Generative Models](https://www.usenix.org/conference/osdi22/presentation/yu) | §3 iteration-level scheduling |
| IO10 | [Sarathi-Serve: Taming Throughput-Latency Tradeoff in LLM Inference](https://arxiv.org/abs/2403.02310) | §3 chunked-prefills and decode-maximal batching |
| IO13 | [CUDA Programming Guide — CUDA Graphs](https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/cuda-graphs.html) | Graphs, capture, instantiation and execution |
| IO14 | [DistServe](https://arxiv.org/abs/2401.09670) | §3 disaggregated prefill and decode; KV transfer |
| IO15、IO16、IO17 | [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751) | §3 nucleus sampling |
| IO18 | [CTRL: A Conditional Transformer Language Model for Controllable Generation](https://arxiv.org/abs/1909.05858) | §4.1 repetition penalty |
| QN01、QN03、QN04 | [NVIDIA Floating Point and IEEE 754](https://docs.nvidia.com/cuda/floating-point/index.html) | §2 formats, rounding, FMA |
| QN02 | [NVIDIA Ampere Tuning Guide](https://docs.nvidia.com/cuda/ampere-tuning-guide/index.html) | §1.4.1.5 third-generation Tensor Cores; TF32 |
| QN05、QN12 | [NVIDIA Transformer Engine FP8 primer](https://docs.nvidia.com/deeplearning/transformer-engine-releases/release-2.5/user-guide/examples/fp8_primer.html) | E4M3/E5M2 encodings; scaling |
| QN08 | [OCP Microscaling Formats v1.0](https://www.opencompute.org/documents/ocp-microscaling-formats-mx-v1-0-spec-final-pdf/) | §5 E2M1/E8M0 and 32-element MXFP4 blocks |
| QN06、QN07、QN09、QN10、QN11 | [NVIDIA TensorRT Quantization](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-quantized-types.html) | Explicit quantization; INT8/INT4; per-channel and block scaling |
| QN13 | [GPTQ 原论文](https://arxiv.org/abs/2210.17323) | §3 Algorithm 1, inverse Hessian error compensation |
| QN14 | [AWQ 原论文](https://arxiv.org/abs/2306.00978) | §3 activation-aware equivalent scaling |
| QN15 | [llama.cpp ggml-quants.c](https://github.com/ggml-org/llama.cpp/blob/master/ggml/src/ggml-quants.c) | quantize_row_q4_K_ref / dequantize_row_q4_K |
| GD01、GD02、GD03、GD07、GD08、GD09 | [CUDA C++ Best Practices — Memory Optimizations](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html) | §10 device memory spaces, coalescing and shared memory tiled matrix multiplication |
| GD04 | [NVIDIA PTX ISA — Matrix Multiply-Accumulate](https://docs.nvidia.com/cuda/parallel-thread-execution/index.html) | Warp-level matrix instructions mma, wmma; supported types and shapes |
| GD05、GD06 | [NVIDIA Matrix Multiplication Background User Guide](https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html) | §2 math and memory bounds; GEMM dimensions |
| GD11 | [GPipe](https://arxiv.org/abs/1811.06965) | §2 microbatch pipelining and bubble overhead |
| GD12 | [PyTorch Distributed: Experiences on Accelerating Data Parallel Training](https://arxiv.org/abs/2006.15704) | §3 gradient synchronization |
| GD14 | [Reducing Activation Recomputation in Large Transformer Models](https://arxiv.org/abs/2205.05198) | §4.2 sequence parallelism |
| GD15 | [Megatron Core Context Parallelism](https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/features/context_parallel.html) | KV communication and sequence partitioning for attention |
| GD16、GD17、GD18、GD19 | [NVIDIA NCCL Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html) | AllReduce, AllGather, ReduceScatter, AlltoAll |
| GD20 | [Roofline: An Insightful Visual Performance Model](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-134.html) | §2 operational intensity and attainable performance |

## 已落实的计算

- 浮点：独立sign/biased-exponent/fraction字段；FP32、TF32、FP16、BF16、E4M3FN、E5M2、E2M1按各自网格执行有限输入饱和RNE，包含signed zero与subnormal。TF32先舍入到FP32存储再缩短乘法尾数，存储位与操作数位分别显示。
- MXFP4：32元素E2M1+8位E8M0共享尺度。选用ceil(log2(amax/6))的保守尺度，规范v1.0未强制唯一尺度选取算法。记录136位/32元素，不把它误称为128位。
- INT/weight-only/activation/group各有独立输入路径；FP32 scale元数据纳入载荷。GPTQ使用4×4阻尼校准Hessian、逆矩阵、顺序误差补偿及Schur消元；AWQ以通道尺度保持量化前的WX等价再量化。
- Q4_K：实际量化256元素，8组6-bit scale/min和两个FP16超级尺度，重建d·scale·q−dmin·min，逻辑载荷144B/块。
- 缓存：前缀物理页、两请求页表、真实引用计数和写时复制；共享尾页受保护。
- 调度：先按到达时间补位，先decode再分配prefill预算，prefill本轮完成最早下轮decode；真实事件与每tick工作量守恒。
- 抽样：温度零走argmax，Top-K重新归一化，Top-P保留跨阈值项，重复惩罚对正负logit方向分别处理，固定u进行CDF抽样。
- 并行：实际per-rank collective缓冲；传输矩阵总和等于声明的network sent bytes，排除self-copy。DP先归约再平均并同步SGD；SP本地完整hidden的RMSNorm不同于CP跨rank全局attention统计合并。
- GPU：真实小矩阵、HBM/shared局部地址、tile搬运、32lane合并访问、融合链流量、FP16操作数/FP32累加参考；Roofline与PD/CUDA Graph均显示假设，不冒充GPU测量。

## 明确限制

- 有限数编码不实现NaN/Inf传播、异常标志、FTZ、完整IEEE算术环境、硬件FMA顺序或Tensor Core指令。
- 普通FP8 block scaling允许教学块长，不把它命名为OCP MXFP8。MXFP4尺度策略不是对某硬件转换指令的逐位承诺。
- GPTQ不实现大矩阵lazy batch、act-order、分组或高效Cholesky；AWQ只展示单候选尺度，不声称复现论文校准与clipping搜索。
- Q4_K是逻辑字段和解码实验，未生成packed bytes或GGUF容器，未复现llama.cpp加权搜索及其他K-quants。AWQ载荷仅计本量化张量codes+group scale，未计通道变换被吸收前的辅助scale。
- Pipeline仅为等耗时stage的前向fill/drain，无反向1F1B或实测通信；CP通信计朴素KV all-gather基线，不声称复现优化ring attention。
- Python42段通过AST语法检查；当前环境未安装PyTorch，因此未运行Python数值执行。TypeScript中的数值fixture独立执行。

## 验证记录

测试先在模块缺失时观察9项RED，再实现为GREEN。新增缺陷fixture分别观察activation INT8元数据、TF32双舍入、Tensor Core操作数、GPU地址、GPTQ全零、无效tile控件的RED并修正。

命令：`node --experimental-strip-types --test scripts/architecture-explorer-systems.test.mjs`。测试涵盖42项、所有阶段、参数初值/最小/最大、位模式与ties、预算与总工作量、COW、rank通信、流水依赖和每个控件的实际影响。
