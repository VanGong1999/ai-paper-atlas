# 169项开发清单覆盖表

2026-11-30。82个目录入口复用既有机制，87项补齐独立演算；既有80项均保留。重复专家并行和同算法不同视角共享实现，不按目录重复开发。

| ID | 用户清单项 | 实现 | 主要来源 |
| --- | --- | --- | --- |
| TF01 | BPE Tokenization | 独立 TF01 | [Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909) |
| TF02 | SentencePiece Tokenization | 独立 TF02 | [SentencePiece official repository](https://github.com/google/sentencepiece) |
| TF03 | Token Embedding | 独立 TF03 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF04 | Output Embedding | 独立 TF04 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF05 | Weight Tying | 独立 TF05 | [Using the Output Embedding to Improve Language Models](https://arxiv.org/abs/1608.05859) |
| TF06 | Encoder | 独立 TF06 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF07 | Decoder | 独立 TF07 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF08 | Encoder-Decoder | 独立 TF08 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF09 | Residual Connection | 复用 D08 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF10 | LM Head | 独立 TF10 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF11 | Logits | 独立 TF11 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| TF12 | Autoregressive Generation | 独立 TF12 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT01 | Self-Attention | 复用 A01 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT02 | Cross-Attention | 独立 AT02 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT03 | Causal Attention | 复用 A02 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT04 | Bidirectional Attention | 复用 A01 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT05 | MHA | 复用 A03 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT06 | MQA | 复用 A04 | [GQA](https://arxiv.org/abs/2305.13245) |
| AT07 | GQA | 复用 A05 | [GQA](https://arxiv.org/abs/2305.13245) |
| AT08 | MLA | 复用 A06 | [DeepSeek-V2](https://arxiv.org/abs/2405.04434) |
| AT09 | Sliding Window Attention | 复用 A07 | [Mistral 7B](https://arxiv.org/abs/2310.06825) |
| AT10 | Global Attention | 复用 A08 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT11 | Sparse Attention | 复用 A09 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT12 | DeepSeek Sparse Attention | 复用 A10 | [DeepSeek-V3.2](https://arxiv.org/abs/2512.02556) |
| AT13 | Lightning Indexer | 独立 AT13 | [DeepSeek-V3.2](https://arxiv.org/abs/2512.02556) |
| AT14 | Linear Attention | 复用 A11 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT15 | Lightning Attention | 复用 A12 | [Lightning Attention-2](https://arxiv.org/abs/2401.04658) |
| AT16 | Gated Attention | 复用 A13 | [Gated Attention for Large Language Models](https://arxiv.org/abs/2505.06708) |
| AT17 | Gated DeltaNet | 复用 A14 | [Gated Delta Networks](https://arxiv.org/abs/2412.06464) |
| AT18 | Kimi Delta Attention | 复用 A15 | [Kimi Linear](https://arxiv.org/abs/2510.26692) |
| AT19 | Attention Sink | 复用 A16 | [OpenAI gpt-oss reference implementation](https://github.com/openai/gpt-oss/blob/main/gpt_oss/torch/model.py) |
| AT20 | QK-Norm | 复用 A17 | [Query-Key Normalization](https://arxiv.org/abs/2010.04245) |
| AT21 | Attention Bias | 复用 A19 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT22 | Attention Mask | 复用 A18 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| AT23 | Attention Soft-Capping | 独立 AT23 | [Gemma 2](https://arxiv.org/abs/2408.00118) |
| AT24 | Hybrid Attention | 复用 A20 | [Gated Delta Networks](https://arxiv.org/abs/2412.06464) |
| MO01 | Dense FFN | 复用 B01 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| MO02 | Standard MoE | 复用 B02 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO03 | Top-1 Routing | 独立 MO03 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO04 | Top-K Routing | 复用 B06 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO05 | Fine-Grained Expert Segmentation | 复用 B03 | [DeepSeekMoE](https://arxiv.org/abs/2401.06066) |
| MO06 | Shared Expert Isolation | 复用 B04 | [DeepSeekMoE](https://arxiv.org/abs/2401.06066) |
| MO07 | Softmax Router | 独立 MO07 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO08 | Sigmoid Router | 独立 MO08 | [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437) |
| MO09 | Expert Capacity | 独立 MO09 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO10 | Token Dropping | 独立 MO10 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO11 | Load Balancing Loss | 复用 B08 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO12 | Auxiliary-Loss-Free Balancing | 复用 B09 | [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437) |
| MO13 | Expert Output Aggregation | 复用 B10 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO14 | Latent MoE | 复用 B11 | [DeepSeekMoE](https://arxiv.org/abs/2401.06066) |
| MO15 | Expert Parallelism | 复用 G12 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| MO16 | All-to-All Dispatch | 独立 MO16 | [GShard](https://arxiv.org/abs/2006.16668) |
| MO17 | All-to-All Combine | 独立 MO17 | [GShard](https://arxiv.org/abs/2006.16668) |
| MO18 | Expert Placement | 独立 MO18 | [GShard](https://arxiv.org/abs/2006.16668) |
| PO01 | Absolute Position Embedding | 复用 C01 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| PO02 | Sinusoidal PE | 复用 C02 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| PO03 | Relative Position Bias | 独立 PO03 | [T5 official Transformers implementation](https://github.com/huggingface/transformers/blob/main/src/transformers/models/t5/modeling_t5.py) |
| PO04 | RoPE | 复用 C03 | [RoFormer](https://arxiv.org/abs/2104.09864) |
| PO05 | Partial RoPE | 复用 C04 | [RoFormer](https://arxiv.org/abs/2104.09864) |
| PO06 | Decoupled RoPE | 复用 C05 | [DeepSeek-V2](https://arxiv.org/abs/2405.04434) |
| PO07 | NoPE | 复用 C06 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| PO08 | YaRN | 复用 C07 | [YaRN](https://arxiv.org/abs/2309.00071) |
| PO09 | RoPE Scaling | 复用 C08 | [RoFormer](https://arxiv.org/abs/2104.09864) |
| PO10 | M-RoPE | 独立 PO10 | [Qwen2-VL](https://arxiv.org/abs/2409.12191) |
| PO11 | ALiBi | 独立 PO11 | [Train Short, Test Long](https://arxiv.org/abs/2108.12409) |
| NA01 | LayerNorm | 复用 D01 | [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745) |
| NA02 | RMSNorm | 复用 D02 | [RMSNorm](https://arxiv.org/abs/1910.07467) |
| NA03 | Pre-Norm | 复用 D03 | [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745) |
| NA04 | Post-Norm | 复用 D04 | [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745) |
| NA05 | Sandwich Norm | 复用 D05 | [CogView: Mastering Text-to-Image Generation](https://arxiv.org/abs/2105.13290) |
| NA06 | Depth-Scaled Norm | 复用 D06 | [CogView and MiniMax-01 normalization](https://arxiv.org/abs/2501.08313) |
| NA07 | Per-Head QK-Norm | 复用 A17 | [Query-Key Normalization](https://arxiv.org/abs/2010.04245) |
| NA08 | Per-Layer QK-Norm | 复用 D07 | [Query-Key Normalization](https://arxiv.org/abs/2010.04245) |
| NA09 | ReLU | 复用 D09 | [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202) |
| NA10 | GELU | 复用 D10 | [Gaussian Error Linear Units](https://arxiv.org/abs/1606.08415) |
| NA11 | SiLU | 复用 D11 | [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202) |
| NA12 | SwiGLU | 复用 D12 | [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202) |
| NA13 | GeGLU | 独立 NA13 | [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202) |
| NA14 | Sigmoid | 独立 NA14 | [PyTorch tensor operations](https://docs.pytorch.org/docs/stable/torch.html) |
| NA15 | Softmax | 复用 E07 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM01 | Matrix Multiplication | 复用 E01 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM02 | Linear Projection | 复用 E02 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM03 | Tensor Reshape | 复用 E03 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM04 | Tensor Transpose | 复用 E04 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM05 | Broadcasting | 复用 E05 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM06 | Head Split | 复用 E06 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM07 | Head Merge | 复用 E06 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM08 | Tensor Concatenation | 独立 TM08 | [PyTorch tensor operations](https://docs.pytorch.org/docs/stable/torch.html) |
| TM09 | Element-wise Multiplication | 复用 E08 | [PyTorch tensor operations](https://pytorch.org/docs/stable/torch.html) |
| TM10 | Dot Product | 独立 TM10 | [PyTorch tensor operations](https://docs.pytorch.org/docs/stable/torch.html) |
| TM11 | Outer Product | 独立 TM11 | [PyTorch tensor operations](https://docs.pytorch.org/docs/stable/torch.html) |
| TM12 | Low-Rank Projection | 复用 E09 | [DeepSeek-V2](https://arxiv.org/abs/2405.04434) |
| TM13 | Weight Absorption | 复用 E10 | [DeepSeek-V2](https://arxiv.org/abs/2405.04434) |
| TM14 | Numerical Stability | 独立 TM14 | [PyTorch tensor operations](https://docs.pytorch.org/docs/stable/torch.html) |
| TM15 | Online Softmax | 独立 TM15 | [FlashAttention](https://arxiv.org/abs/2205.14135) |
| SS01 | State Space Model | 复用 F01 | [Mamba](https://arxiv.org/abs/2312.00752) |
| SS02 | Mamba | 复用 F02 | [Mamba](https://arxiv.org/abs/2312.00752) |
| SS03 | Mamba-2 | 复用 F03 | [Transformers are SSMs](https://arxiv.org/abs/2405.21060) |
| SS04 | Selective Scan | 独立 SS04 | [Mamba](https://arxiv.org/abs/2312.00752) |
| SS05 | State Space Duality | 复用 F03 | [Transformers are SSMs](https://arxiv.org/abs/2405.21060) |
| SS06 | Delta Rule | 复用 F04 | [Gated Delta Networks](https://arxiv.org/abs/2412.06464) |
| SS07 | Gated State Update | 复用 F05 | [Lightning Attention-2](https://arxiv.org/abs/2401.04658) |
| SS08 | Short Convolution | 独立 SS08 | [Mamba](https://arxiv.org/abs/2312.00752) |
| SS09 | recurrent state memory | 复用 F05 | [Lightning Attention-2](https://arxiv.org/abs/2401.04658) |
| SS10 | Chunkwise Computation | 复用 F06 | [Transformers are SSMs](https://arxiv.org/abs/2405.21060) |
| SS11 | RWKV Time Mixing | 独立 SS11 | [RWKV-v4 reference implementation](https://github.com/BlinkDL/RWKV-LM/blob/main/RWKV-v4neo/src/model.py) |
| SS12 | RWKV Channel Mixing | 独立 SS12 | [RWKV-v4 reference implementation](https://github.com/BlinkDL/RWKV-LM/blob/main/RWKV-v4neo/src/model.py) |
| IO01 | Prefill | 复用 G01 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| IO02 | Decode | 复用 G02 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| IO03 | KV Cache | 复用 G03 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
| IO04 | Latent KV Cache | 复用 G04 | [DeepSeek-V2](https://arxiv.org/abs/2405.04434) |
| IO05 | Ring Buffer Cache | 复用 G05 | [Mistral 7B](https://arxiv.org/abs/2310.06825) |
| IO06 | Prefix Caching | 独立 IO06 | [PagedAttention 原论文](https://arxiv.org/abs/2309.06180) |
| IO07 | PagedAttention | 复用 G10 | [PagedAttention](https://arxiv.org/abs/2309.06180) |
| IO08 | FlashAttention | 复用 G09 | [FlashAttention](https://arxiv.org/abs/2205.14135) |
| IO09 | Continuous Batching | 独立 IO09 | [Orca: A Distributed Serving System for Transformer-Based Generative Models](https://www.usenix.org/conference/osdi22/presentation/yu) |
| IO10 | Chunked Prefill | 独立 IO10 | [Sarathi-Serve: Taming Throughput-Latency Tradeoff in LLM Inference](https://arxiv.org/abs/2403.02310) |
| IO11 | Speculative Decoding | 复用 G07 | [Fast Inference from Transformers via Speculative Decoding](https://arxiv.org/abs/2211.17192) |
| IO12 | Multi-Token Prediction | 复用 G06 | [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437) |
| IO13 | CUDA Graph | 独立 IO13 | [CUDA Programming Guide — CUDA Graphs](https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/cuda-graphs.html) |
| IO14 | PD Disaggregation | 独立 IO14 | [DistServe](https://arxiv.org/abs/2401.09670) |
| IO15 | Temperature | 独立 IO15 | [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751) |
| IO16 | Top-K Sampling | 独立 IO16 | [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751) |
| IO17 | Top-P Sampling | 独立 IO17 | [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751) |
| IO18 | Repetition Penalty | 独立 IO18 | [CTRL: A Conditional Transformer Language Model for Controllable Generation](https://arxiv.org/abs/1909.05858) |
| QN01 | FP32 | 独立 QN01 | [NVIDIA Floating Point and IEEE 754](https://docs.nvidia.com/cuda/floating-point/index.html) |
| QN02 | TF32 | 独立 QN02 | [NVIDIA Ampere Tuning Guide](https://docs.nvidia.com/cuda/ampere-tuning-guide/index.html) |
| QN03 | FP16 | 独立 QN03 | [NVIDIA Floating Point and IEEE 754](https://docs.nvidia.com/cuda/floating-point/index.html) |
| QN04 | BF16 | 独立 QN04 | [NVIDIA Floating Point and IEEE 754](https://docs.nvidia.com/cuda/floating-point/index.html) |
| QN05 | FP8 | 独立 QN05 | [NVIDIA Transformer Engine FP8 primer](https://docs.nvidia.com/deeplearning/transformer-engine-releases/release-2.5/user-guide/examples/fp8_primer.html) |
| QN06 | INT8 | 独立 QN06 | [NVIDIA TensorRT Quantization](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-quantized-types.html) |
| QN07 | INT4 | 独立 QN07 | [NVIDIA TensorRT Quantization](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-quantized-types.html) |
| QN08 | MXFP4 | 独立 QN08 | [OCP Microscaling Formats v1.0](https://www.opencompute.org/documents/ocp-microscaling-formats-mx-v1-0-spec-final-pdf/) |
| QN09 | Weight-only Quantization | 独立 QN09 | [NVIDIA TensorRT Quantization](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-quantized-types.html) |
| QN10 | Activation Quantization | 独立 QN10 | [NVIDIA TensorRT Quantization](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-quantized-types.html) |
| QN11 | Group Quantization | 独立 QN11 | [NVIDIA TensorRT Quantization](https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/work-quantized-types.html) |
| QN12 | Block Scaling | 独立 QN12 | [NVIDIA Transformer Engine FP8 primer](https://docs.nvidia.com/deeplearning/transformer-engine-releases/release-2.5/user-guide/examples/fp8_primer.html) |
| QN13 | GPTQ | 独立 QN13 | [GPTQ 原论文](https://arxiv.org/abs/2210.17323) |
| QN14 | AWQ | 独立 QN14 | [AWQ 原论文](https://arxiv.org/abs/2306.00978) |
| QN15 | GGUF / K-quants | 独立 QN15 | [llama.cpp ggml-quants.c](https://github.com/ggml-org/llama.cpp/blob/master/ggml/src/ggml-quants.c) |
| GD01 | GPU Memory Hierarchy | 独立 GD01 | [CUDA C++ Best Practices — Memory Optimizations](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html) |
| GD02 | HBM | 独立 GD02 | [CUDA C++ Best Practices — Memory Optimizations](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html) |
| GD03 | SRAM | 独立 GD03 | [CUDA C++ Best Practices — Memory Optimizations](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html) |
| GD04 | Tensor Core | 独立 GD04 | [NVIDIA PTX ISA — Matrix Multiply-Accumulate](https://docs.nvidia.com/cuda/parallel-thread-execution/index.html) |
| GD05 | GEMM | 独立 GD05 | [NVIDIA Matrix Multiplication Background User Guide](https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html) |
| GD06 | GEMV | 独立 GD06 | [NVIDIA Matrix Multiplication Background User Guide](https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html) |
| GD07 | Tiling | 独立 GD07 | [CUDA C++ Best Practices — Memory Optimizations](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html) |
| GD08 | Operator Fusion | 独立 GD08 | [CUDA C++ Best Practices — Memory Optimizations](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html) |
| GD09 | Memory Coalescing | 独立 GD09 | [CUDA C++ Best Practices — Memory Optimizations](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html) |
| GD10 | Tensor Parallelism | 复用 G11 | [Megatron-LM](https://arxiv.org/abs/1909.08053) |
| GD11 | Pipeline Parallelism | 独立 GD11 | [GPipe](https://arxiv.org/abs/1811.06965) |
| GD12 | Data Parallelism | 独立 GD12 | [PyTorch Distributed: Experiences on Accelerating Data Parallel Training](https://arxiv.org/abs/2006.15704) |
| GD13 | Expert Parallelism | 复用 G12 | [Switch Transformers](https://arxiv.org/abs/2101.03961) |
| GD14 | Sequence Parallelism | 独立 GD14 | [Reducing Activation Recomputation in Large Transformer Models](https://arxiv.org/abs/2205.05198) |
| GD15 | Context Parallelism | 独立 GD15 | [Megatron Core Context Parallelism](https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/features/context_parallel.html) |
| GD16 | All-Reduce | 独立 GD16 | [NVIDIA NCCL Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html) |
| GD17 | All-Gather | 独立 GD17 | [NVIDIA NCCL Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html) |
| GD18 | Reduce-Scatter | 独立 GD18 | [NVIDIA NCCL Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html) |
| GD19 | All-to-All | 独立 GD19 | [NVIDIA NCCL Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html) |
| GD20 | Roofline Model | 独立 GD20 | [Roofline: An Insightful Visual Performance Model](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-134.html) |
| MM01 | Vision Transformer | 独立 MM01 | [An Image is Worth 16x16 Words](https://arxiv.org/abs/2010.11929) |
| MM02 | Image Patch Embedding | 独立 MM02 | [An Image is Worth 16x16 Words](https://arxiv.org/abs/2010.11929) |
| MM03 | Vision Encoder | 独立 MM03 | [An Image is Worth 16x16 Words](https://arxiv.org/abs/2010.11929) |
| MM04 | Audio Encoder | 独立 MM04 | [Whisper](https://arxiv.org/abs/2212.04356) |
| MM05 | Multimodal Projector | 独立 MM05 | [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485) |
| MM06 | Visual Token Compression | 独立 MM06 | [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485) |
| MM07 | Image-Text Token Fusion | 独立 MM07 | [Visual Instruction Tuning](https://arxiv.org/abs/2304.08485) |
| MM08 | Multimodal Position Encoding | 独立 MM08 | [Qwen2-VL](https://arxiv.org/abs/2409.12191) |
| MM09 | Cross-Modal Attention | 独立 MM09 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) |
