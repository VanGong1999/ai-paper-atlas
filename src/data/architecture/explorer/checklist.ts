export type TechnologyCategory='TF'|'AT'|'MO'|'PO'|'NA'|'TM'|'SS'|'IO'|'QN'|'GD'|'MM'
export type Technology={id:string;category:TechnologyCategory;title:string;coreId?:string}
export const technologyGroups:{id:TechnologyCategory;title:string;summary:string;count:number}[]=[
  {
    "id": "TF",
    "title": "Transformer 基础",
    "summary": "从文字到下一颗 Token",
    "count": 12
  },
  {
    "id": "AT",
    "title": "Attention 机制",
    "summary": "数据怎样选择要读取的历史",
    "count": 24
  },
  {
    "id": "MO",
    "title": "MoE 混合专家",
    "summary": "路由、容量、分发与聚合",
    "count": 18
  },
  {
    "id": "PO",
    "title": "位置编码",
    "summary": "距离、相位与多模态坐标",
    "count": 11
  },
  {
    "id": "NA",
    "title": "归一化与激活",
    "summary": "控制尺度、门控与非线性",
    "count": 15
  },
  {
    "id": "TM",
    "title": "张量与数学运算",
    "summary": "把每一步落实到轴、数值与索引",
    "count": 15
  },
  {
    "id": "SS",
    "title": "状态空间与循环架构",
    "summary": "用固定状态递推处理序列",
    "count": 12
  },
  {
    "id": "IO",
    "title": "推理优化",
    "summary": "从提示词到调度、采样与缓存",
    "count": 18
  },
  {
    "id": "QN",
    "title": "量化与数值精度",
    "summary": "看见位宽、舍入、尺度与误差",
    "count": 15
  },
  {
    "id": "GD",
    "title": "GPU 与分布式计算",
    "summary": "存储层级、数据搬运与设备协同",
    "count": 20
  },
  {
    "id": "MM",
    "title": "多模态扩展",
    "summary": "图像、音频与文本如何进入同一主干",
    "count": 9
  }
]
export const technologies:Technology[]=[
  {
    "id": "TF01",
    "category": "TF",
    "title": "BPE Tokenization"
  },
  {
    "id": "TF02",
    "category": "TF",
    "title": "SentencePiece Tokenization"
  },
  {
    "id": "TF03",
    "category": "TF",
    "title": "Token Embedding"
  },
  {
    "id": "TF04",
    "category": "TF",
    "title": "Output Embedding"
  },
  {
    "id": "TF05",
    "category": "TF",
    "title": "Weight Tying"
  },
  {
    "id": "TF06",
    "category": "TF",
    "title": "Encoder"
  },
  {
    "id": "TF07",
    "category": "TF",
    "title": "Decoder"
  },
  {
    "id": "TF08",
    "category": "TF",
    "title": "Encoder-Decoder"
  },
  {
    "id": "TF09",
    "category": "TF",
    "title": "Residual Connection",
    "coreId": "D08"
  },
  {
    "id": "TF10",
    "category": "TF",
    "title": "LM Head"
  },
  {
    "id": "TF11",
    "category": "TF",
    "title": "Logits"
  },
  {
    "id": "TF12",
    "category": "TF",
    "title": "Autoregressive Generation"
  },
  {
    "id": "AT01",
    "category": "AT",
    "title": "Self-Attention",
    "coreId": "A01"
  },
  {
    "id": "AT02",
    "category": "AT",
    "title": "Cross-Attention"
  },
  {
    "id": "AT03",
    "category": "AT",
    "title": "Causal Attention",
    "coreId": "A02"
  },
  {
    "id": "AT04",
    "category": "AT",
    "title": "Bidirectional Attention",
    "coreId": "A01"
  },
  {
    "id": "AT05",
    "category": "AT",
    "title": "MHA",
    "coreId": "A03"
  },
  {
    "id": "AT06",
    "category": "AT",
    "title": "MQA",
    "coreId": "A04"
  },
  {
    "id": "AT07",
    "category": "AT",
    "title": "GQA",
    "coreId": "A05"
  },
  {
    "id": "AT08",
    "category": "AT",
    "title": "MLA",
    "coreId": "A06"
  },
  {
    "id": "AT09",
    "category": "AT",
    "title": "Sliding Window Attention",
    "coreId": "A07"
  },
  {
    "id": "AT10",
    "category": "AT",
    "title": "Global Attention",
    "coreId": "A08"
  },
  {
    "id": "AT11",
    "category": "AT",
    "title": "Sparse Attention",
    "coreId": "A09"
  },
  {
    "id": "AT12",
    "category": "AT",
    "title": "DeepSeek Sparse Attention",
    "coreId": "A10"
  },
  {
    "id": "AT13",
    "category": "AT",
    "title": "Lightning Indexer"
  },
  {
    "id": "AT14",
    "category": "AT",
    "title": "Linear Attention",
    "coreId": "A11"
  },
  {
    "id": "AT15",
    "category": "AT",
    "title": "Lightning Attention",
    "coreId": "A12"
  },
  {
    "id": "AT16",
    "category": "AT",
    "title": "Gated Attention",
    "coreId": "A13"
  },
  {
    "id": "AT17",
    "category": "AT",
    "title": "Gated DeltaNet",
    "coreId": "A14"
  },
  {
    "id": "AT18",
    "category": "AT",
    "title": "Kimi Delta Attention",
    "coreId": "A15"
  },
  {
    "id": "AT19",
    "category": "AT",
    "title": "Attention Sink",
    "coreId": "A16"
  },
  {
    "id": "AT20",
    "category": "AT",
    "title": "QK-Norm",
    "coreId": "A17"
  },
  {
    "id": "AT21",
    "category": "AT",
    "title": "Attention Bias",
    "coreId": "A19"
  },
  {
    "id": "AT22",
    "category": "AT",
    "title": "Attention Mask",
    "coreId": "A18"
  },
  {
    "id": "AT23",
    "category": "AT",
    "title": "Attention Soft-Capping"
  },
  {
    "id": "AT24",
    "category": "AT",
    "title": "Hybrid Attention",
    "coreId": "A20"
  },
  {
    "id": "MO01",
    "category": "MO",
    "title": "Dense FFN",
    "coreId": "B01"
  },
  {
    "id": "MO02",
    "category": "MO",
    "title": "Standard MoE",
    "coreId": "B02"
  },
  {
    "id": "MO03",
    "category": "MO",
    "title": "Top-1 Routing"
  },
  {
    "id": "MO04",
    "category": "MO",
    "title": "Top-K Routing",
    "coreId": "B06"
  },
  {
    "id": "MO05",
    "category": "MO",
    "title": "Fine-Grained Expert Segmentation",
    "coreId": "B03"
  },
  {
    "id": "MO06",
    "category": "MO",
    "title": "Shared Expert Isolation",
    "coreId": "B04"
  },
  {
    "id": "MO07",
    "category": "MO",
    "title": "Softmax Router"
  },
  {
    "id": "MO08",
    "category": "MO",
    "title": "Sigmoid Router"
  },
  {
    "id": "MO09",
    "category": "MO",
    "title": "Expert Capacity"
  },
  {
    "id": "MO10",
    "category": "MO",
    "title": "Token Dropping"
  },
  {
    "id": "MO11",
    "category": "MO",
    "title": "Load Balancing Loss",
    "coreId": "B08"
  },
  {
    "id": "MO12",
    "category": "MO",
    "title": "Auxiliary-Loss-Free Balancing",
    "coreId": "B09"
  },
  {
    "id": "MO13",
    "category": "MO",
    "title": "Expert Output Aggregation",
    "coreId": "B10"
  },
  {
    "id": "MO14",
    "category": "MO",
    "title": "Latent MoE",
    "coreId": "B11"
  },
  {
    "id": "MO15",
    "category": "MO",
    "title": "Expert Parallelism",
    "coreId": "G12"
  },
  {
    "id": "MO16",
    "category": "MO",
    "title": "All-to-All Dispatch"
  },
  {
    "id": "MO17",
    "category": "MO",
    "title": "All-to-All Combine"
  },
  {
    "id": "MO18",
    "category": "MO",
    "title": "Expert Placement"
  },
  {
    "id": "PO01",
    "category": "PO",
    "title": "Absolute Position Embedding",
    "coreId": "C01"
  },
  {
    "id": "PO02",
    "category": "PO",
    "title": "Sinusoidal PE",
    "coreId": "C02"
  },
  {
    "id": "PO03",
    "category": "PO",
    "title": "Relative Position Bias"
  },
  {
    "id": "PO04",
    "category": "PO",
    "title": "RoPE",
    "coreId": "C03"
  },
  {
    "id": "PO05",
    "category": "PO",
    "title": "Partial RoPE",
    "coreId": "C04"
  },
  {
    "id": "PO06",
    "category": "PO",
    "title": "Decoupled RoPE",
    "coreId": "C05"
  },
  {
    "id": "PO07",
    "category": "PO",
    "title": "NoPE",
    "coreId": "C06"
  },
  {
    "id": "PO08",
    "category": "PO",
    "title": "YaRN",
    "coreId": "C07"
  },
  {
    "id": "PO09",
    "category": "PO",
    "title": "RoPE Scaling",
    "coreId": "C08"
  },
  {
    "id": "PO10",
    "category": "PO",
    "title": "M-RoPE"
  },
  {
    "id": "PO11",
    "category": "PO",
    "title": "ALiBi"
  },
  {
    "id": "NA01",
    "category": "NA",
    "title": "LayerNorm",
    "coreId": "D01"
  },
  {
    "id": "NA02",
    "category": "NA",
    "title": "RMSNorm",
    "coreId": "D02"
  },
  {
    "id": "NA03",
    "category": "NA",
    "title": "Pre-Norm",
    "coreId": "D03"
  },
  {
    "id": "NA04",
    "category": "NA",
    "title": "Post-Norm",
    "coreId": "D04"
  },
  {
    "id": "NA05",
    "category": "NA",
    "title": "Sandwich Norm",
    "coreId": "D05"
  },
  {
    "id": "NA06",
    "category": "NA",
    "title": "Depth-Scaled Norm",
    "coreId": "D06"
  },
  {
    "id": "NA07",
    "category": "NA",
    "title": "Per-Head QK-Norm",
    "coreId": "A17"
  },
  {
    "id": "NA08",
    "category": "NA",
    "title": "Per-Layer QK-Norm",
    "coreId": "D07"
  },
  {
    "id": "NA09",
    "category": "NA",
    "title": "ReLU",
    "coreId": "D09"
  },
  {
    "id": "NA10",
    "category": "NA",
    "title": "GELU",
    "coreId": "D10"
  },
  {
    "id": "NA11",
    "category": "NA",
    "title": "SiLU",
    "coreId": "D11"
  },
  {
    "id": "NA12",
    "category": "NA",
    "title": "SwiGLU",
    "coreId": "D12"
  },
  {
    "id": "NA13",
    "category": "NA",
    "title": "GeGLU"
  },
  {
    "id": "NA14",
    "category": "NA",
    "title": "Sigmoid"
  },
  {
    "id": "NA15",
    "category": "NA",
    "title": "Softmax",
    "coreId": "E07"
  },
  {
    "id": "TM01",
    "category": "TM",
    "title": "Matrix Multiplication",
    "coreId": "E01"
  },
  {
    "id": "TM02",
    "category": "TM",
    "title": "Linear Projection",
    "coreId": "E02"
  },
  {
    "id": "TM03",
    "category": "TM",
    "title": "Tensor Reshape",
    "coreId": "E03"
  },
  {
    "id": "TM04",
    "category": "TM",
    "title": "Tensor Transpose",
    "coreId": "E04"
  },
  {
    "id": "TM05",
    "category": "TM",
    "title": "Broadcasting",
    "coreId": "E05"
  },
  {
    "id": "TM06",
    "category": "TM",
    "title": "Head Split",
    "coreId": "E06"
  },
  {
    "id": "TM07",
    "category": "TM",
    "title": "Head Merge",
    "coreId": "E06"
  },
  {
    "id": "TM08",
    "category": "TM",
    "title": "Tensor Concatenation"
  },
  {
    "id": "TM09",
    "category": "TM",
    "title": "Element-wise Multiplication",
    "coreId": "E08"
  },
  {
    "id": "TM10",
    "category": "TM",
    "title": "Dot Product"
  },
  {
    "id": "TM11",
    "category": "TM",
    "title": "Outer Product"
  },
  {
    "id": "TM12",
    "category": "TM",
    "title": "Low-Rank Projection",
    "coreId": "E09"
  },
  {
    "id": "TM13",
    "category": "TM",
    "title": "Weight Absorption",
    "coreId": "E10"
  },
  {
    "id": "TM14",
    "category": "TM",
    "title": "Numerical Stability"
  },
  {
    "id": "TM15",
    "category": "TM",
    "title": "Online Softmax"
  },
  {
    "id": "SS01",
    "category": "SS",
    "title": "State Space Model",
    "coreId": "F01"
  },
  {
    "id": "SS02",
    "category": "SS",
    "title": "Mamba",
    "coreId": "F02"
  },
  {
    "id": "SS03",
    "category": "SS",
    "title": "Mamba-2",
    "coreId": "F03"
  },
  {
    "id": "SS04",
    "category": "SS",
    "title": "Selective Scan"
  },
  {
    "id": "SS05",
    "category": "SS",
    "title": "State Space Duality",
    "coreId": "F03"
  },
  {
    "id": "SS06",
    "category": "SS",
    "title": "Delta Rule",
    "coreId": "F04"
  },
  {
    "id": "SS07",
    "category": "SS",
    "title": "Gated State Update",
    "coreId": "F05"
  },
  {
    "id": "SS08",
    "category": "SS",
    "title": "Short Convolution"
  },
  {
    "id": "SS09",
    "category": "SS",
    "title": "recurrent state memory",
    "coreId": "F05"
  },
  {
    "id": "SS10",
    "category": "SS",
    "title": "Chunkwise Computation",
    "coreId": "F06"
  },
  {
    "id": "SS11",
    "category": "SS",
    "title": "RWKV Time Mixing"
  },
  {
    "id": "SS12",
    "category": "SS",
    "title": "RWKV Channel Mixing"
  },
  {
    "id": "IO01",
    "category": "IO",
    "title": "Prefill",
    "coreId": "G01"
  },
  {
    "id": "IO02",
    "category": "IO",
    "title": "Decode",
    "coreId": "G02"
  },
  {
    "id": "IO03",
    "category": "IO",
    "title": "KV Cache",
    "coreId": "G03"
  },
  {
    "id": "IO04",
    "category": "IO",
    "title": "Latent KV Cache",
    "coreId": "G04"
  },
  {
    "id": "IO05",
    "category": "IO",
    "title": "Ring Buffer Cache",
    "coreId": "G05"
  },
  {
    "id": "IO06",
    "category": "IO",
    "title": "Prefix Caching"
  },
  {
    "id": "IO07",
    "category": "IO",
    "title": "PagedAttention",
    "coreId": "G10"
  },
  {
    "id": "IO08",
    "category": "IO",
    "title": "FlashAttention",
    "coreId": "G09"
  },
  {
    "id": "IO09",
    "category": "IO",
    "title": "Continuous Batching"
  },
  {
    "id": "IO10",
    "category": "IO",
    "title": "Chunked Prefill"
  },
  {
    "id": "IO11",
    "category": "IO",
    "title": "Speculative Decoding",
    "coreId": "G07"
  },
  {
    "id": "IO12",
    "category": "IO",
    "title": "Multi-Token Prediction",
    "coreId": "G06"
  },
  {
    "id": "IO13",
    "category": "IO",
    "title": "CUDA Graph"
  },
  {
    "id": "IO14",
    "category": "IO",
    "title": "PD Disaggregation"
  },
  {
    "id": "IO15",
    "category": "IO",
    "title": "Temperature"
  },
  {
    "id": "IO16",
    "category": "IO",
    "title": "Top-K Sampling"
  },
  {
    "id": "IO17",
    "category": "IO",
    "title": "Top-P Sampling"
  },
  {
    "id": "IO18",
    "category": "IO",
    "title": "Repetition Penalty"
  },
  {
    "id": "QN01",
    "category": "QN",
    "title": "FP32"
  },
  {
    "id": "QN02",
    "category": "QN",
    "title": "TF32"
  },
  {
    "id": "QN03",
    "category": "QN",
    "title": "FP16"
  },
  {
    "id": "QN04",
    "category": "QN",
    "title": "BF16"
  },
  {
    "id": "QN05",
    "category": "QN",
    "title": "FP8"
  },
  {
    "id": "QN06",
    "category": "QN",
    "title": "INT8"
  },
  {
    "id": "QN07",
    "category": "QN",
    "title": "INT4"
  },
  {
    "id": "QN08",
    "category": "QN",
    "title": "MXFP4"
  },
  {
    "id": "QN09",
    "category": "QN",
    "title": "Weight-only Quantization"
  },
  {
    "id": "QN10",
    "category": "QN",
    "title": "Activation Quantization"
  },
  {
    "id": "QN11",
    "category": "QN",
    "title": "Group Quantization"
  },
  {
    "id": "QN12",
    "category": "QN",
    "title": "Block Scaling"
  },
  {
    "id": "QN13",
    "category": "QN",
    "title": "GPTQ"
  },
  {
    "id": "QN14",
    "category": "QN",
    "title": "AWQ"
  },
  {
    "id": "QN15",
    "category": "QN",
    "title": "GGUF / K-quants"
  },
  {
    "id": "GD01",
    "category": "GD",
    "title": "GPU Memory Hierarchy"
  },
  {
    "id": "GD02",
    "category": "GD",
    "title": "HBM"
  },
  {
    "id": "GD03",
    "category": "GD",
    "title": "SRAM"
  },
  {
    "id": "GD04",
    "category": "GD",
    "title": "Tensor Core"
  },
  {
    "id": "GD05",
    "category": "GD",
    "title": "GEMM"
  },
  {
    "id": "GD06",
    "category": "GD",
    "title": "GEMV"
  },
  {
    "id": "GD07",
    "category": "GD",
    "title": "Tiling"
  },
  {
    "id": "GD08",
    "category": "GD",
    "title": "Operator Fusion"
  },
  {
    "id": "GD09",
    "category": "GD",
    "title": "Memory Coalescing"
  },
  {
    "id": "GD10",
    "category": "GD",
    "title": "Tensor Parallelism",
    "coreId": "G11"
  },
  {
    "id": "GD11",
    "category": "GD",
    "title": "Pipeline Parallelism"
  },
  {
    "id": "GD12",
    "category": "GD",
    "title": "Data Parallelism"
  },
  {
    "id": "GD13",
    "category": "GD",
    "title": "Expert Parallelism",
    "coreId": "G12"
  },
  {
    "id": "GD14",
    "category": "GD",
    "title": "Sequence Parallelism"
  },
  {
    "id": "GD15",
    "category": "GD",
    "title": "Context Parallelism"
  },
  {
    "id": "GD16",
    "category": "GD",
    "title": "All-Reduce"
  },
  {
    "id": "GD17",
    "category": "GD",
    "title": "All-Gather"
  },
  {
    "id": "GD18",
    "category": "GD",
    "title": "Reduce-Scatter"
  },
  {
    "id": "GD19",
    "category": "GD",
    "title": "All-to-All"
  },
  {
    "id": "GD20",
    "category": "GD",
    "title": "Roofline Model"
  },
  {
    "id": "MM01",
    "category": "MM",
    "title": "Vision Transformer"
  },
  {
    "id": "MM02",
    "category": "MM",
    "title": "Image Patch Embedding"
  },
  {
    "id": "MM03",
    "category": "MM",
    "title": "Vision Encoder"
  },
  {
    "id": "MM04",
    "category": "MM",
    "title": "Audio Encoder"
  },
  {
    "id": "MM05",
    "category": "MM",
    "title": "Multimodal Projector"
  },
  {
    "id": "MM06",
    "category": "MM",
    "title": "Visual Token Compression"
  },
  {
    "id": "MM07",
    "category": "MM",
    "title": "Image-Text Token Fusion"
  },
  {
    "id": "MM08",
    "category": "MM",
    "title": "Multimodal Position Encoding"
  },
  {
    "id": "MM09",
    "category": "MM",
    "title": "Cross-Modal Attention"
  }
]
export const technologyById:Record<string,Technology>=Object.fromEntries(technologies.map(t=>[t.id,t]))
