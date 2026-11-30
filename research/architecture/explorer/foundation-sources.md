# 基础机制扩展：来源、计算边界与验证

核对日期：2026-11-30。全部45项使用可执行的小矩阵计算；来源提供机制依据，手工确定性权重与数值例子由页面明确说明。未声称重现训练模型、真实内核吞吐或完整软件库行为。

| 覆盖项 | 一手来源与定位 | 页面采用的计算与明确边界 |
| --- | --- | --- |
| TF01 | [Sennrich et al., BPE](https://arxiv.org/abs/1508.07909), §3 | 编码时应用固定有序相邻merge表，提供完整rank/位置轨迹；只演示字符初始符号，不冒充byte-level tokenizer或词表训练。 |
| TF02 | [SentencePiece官方库](https://github.com/google/sentencepiece)、[Kudo, Subword Regularization](https://arxiv.org/abs/1804.10959)、[SentencePiece论文](https://arxiv.org/abs/1808.06226) | 库支持BPE和Unigram；这里选择Unigram，以真实显式词表格和Viterbi回溯求最小负对数代价。保留▁空格，Unicode字符fallback使任意文本可达；省略训练、正规化、采样，手工代价不声称是已归一化训练参数。 |
| TF03/04/06/07/08/10/11/12, AT02 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762), §3 | 查表、词表投影、双向/因果/交叉Attention、FFN、残差、真实greedy循环。教学块用Pre-RMSNorm替代原论文的Post-LayerNorm。TF12每轮重算前缀、不使用KV Cache或EOS。 |
| TF05 | [Using the Output Embedding to Improve Language Models](https://arxiv.org/abs/1608.05859) | 输入E与输出Eᵀ真实共用一张表，展示查行与分类点积；六词小词表，明确转置不产生独立参数。 |
| AT13 | [DeepSeek-V3.2](https://arxiv.org/html/2512.02556v1), §2.1 Equation1–2；[官方实现入口](https://github.com/deepseek-ai/DeepSeek-V3.2-Exp) | 严格按公式使用多个窄Query头、**共享索引Key**、Query生成的**线性头权重**及ReLU点积加权和，再做因果Top-k。不是Lightning Attention状态递推。省略索引器RoPE、量化、训练KL目标；不引入原公式没有的sigmoid约束。 |
| AT23 | [Gemma2](https://arxiv.org/abs/2408.00118), §2 | 实算c*tanh(scores/c)，**之后**再施加因果mask，避免把−∞变成有限−c。Q/K/V可由context独立编辑；有限logits软上限不等同温度或硬clamp。 |
| MO03/07/09/10 | [Switch Transformers](https://arxiv.org/html/2101.03961v3), §2.1–2.2, Equation3及残差说明 | Top-1保留原始softmax门值；C=max(1,ceil(f*T/E))，按输入到达顺序接收。拒收**仅令专家分支为零，输出残差仍是原输入**，不删除Token、不自动重路由。四专家为教学规模。 |
| MO08 | [DeepSeek-V3](https://arxiv.org/abs/2412.19437), §2.1.2 | 独立sigmoid affinity，不约束总和为1；与完整DeepSeek-V3的Top-k后归一化、偏置平衡清楚区分。 |
| MO16/17/18 | [GShard](https://arxiv.org/abs/2006.16668), §3 | 两设备Top-1教学：dispatch记录[token,expert,device,slot,...payload]，返回[token,expert,...FFN output]，按原token_id一次加权scatter回序列。所有有效接收记录恰好一次发送/返回。placement改变设备目的地，不改变逻辑专家函数；不模拟真实网络延迟或所有GShard训练细节。 |
| PO03 | [T5官方Transformers实现](https://github.com/huggingface/transformers/blob/main/src/transformers/models/t5/modeling_t5.py), T5Attention._relative_position_bucket | decoder单向分桶；8桶、max_distance=128，前4桶精确、后4桶对数并饱和；桶号查手工偏置表再加到logits。明确区别于ALiBi线性偏置。 |
| PO10/MM08 | [Qwen2-VL](https://arxiv.org/html/2409.12191v2), §2.1 M-RoPE | 时间/高度/宽度分别分配通道对，不能把t+h+w合成一个标量。六维最小例子，每轴单频率1；真实模型有更多维度/频率及模态编号安排，输入不足时循环取维仅为教学。 |
| PO11 | [ALiBi](https://arxiv.org/abs/2108.12409), §3 | 因果分数加−slope*(query−key)，当前偏置为零；单头可调斜率，不旋转Q/K，不使用T5桶。公式可延伸不代表无限长度质量保证。 |
| NA13 | [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202), §2 | 独立内容/门升维、GELU门乘内容、下降投影。复用既有tanh近似GELU，并在同步Python指定approximate="tanh"。 |
| NA14/TM08/TM10/TM11/TM14 | [PyTorch官方算子文档](https://docs.pytorch.org/docs/stable/torch.html) | Sigmoid逐元素、cat指定轴、点积缩减与外积不缩减；稳定Softmax先逐行减最大值。与既有项目matmul/softmax/gelu共用数学实现。 |
| TM15 | [FlashAttention](https://arxiv.org/abs/2205.14135), Algorithm1 | 独立在线(m,l)重标定，完整概率采用第二遍读取；保存trace供检查，不冒充实际GPU内存测量或FlashAttention内核。 |
| SS04/08 | [Mamba](https://arxiv.org/abs/2312.00752), Algorithm2及短卷积分支 | 输入相关对角仿射scan，块内组合(a2*a1,a2*b1+b2)保持顺序；与逐步结果一致。短卷积为真实因果FIR，左侧补零、核按当前到过去排列。非完整多状态Mamba或并行GPUscan实现。 |
| SS11/12 | [RWKV-v4官方源码](https://github.com/BlinkDL/RWKV-LM/blob/main/RWKV-v4neo/src/model.py), RWKV_TimeMix / RWKV_ChannelMix；[RWKV论文](https://arxiv.org/abs/2305.13048) | **明确固定v4**：移位混合、归一化逐通道WKV、当前bonus、exp(k)状态写入、receptance、输出投影；channel分支为squared-ReLU升/降维。共享μ为教学简化，省略LayerNorm/残差包装和log-space稳定化；不冒充v6/v7更新。 |
| MM01/02/03 | [ViT](https://arxiv.org/abs/2010.11929), §3 | 真实4×4单通道图像、无重叠patch、线性投影、位置、双向Attention和GELU FFN；ViT视角读CLS，Encoder视角保留所有patch。Pre-RMSNorm为教学替换，未加载识别模型。 |
| MM04 | [Whisper](https://arxiv.org/abs/2212.04356), §2 | 16点波形→4点非周期Hann窗/hop2→7帧→3频点实DFT功率→log1p→投影/GELU→帧间双向Attention。**没有mel滤波器**，不声称使用Whisper16kHz/80bin参数、卷积下采样或训练权重。 |
| MM05/06/07 | [LLaVA Visual Instruction Tuning](https://arxiv.org/abs/2304.08485), §3 | 真实视觉投影到语言宽度、视觉文本cat、因果融合；MM06使用透明相邻Token均值基线，**不冒充可学习Resampler**。维度匹配不等于随机权重已有语义对齐。 |
| MM09 | [Transformer Cross-Attention](https://arxiv.org/abs/1706.03762), §3.2.3；[ViT](https://arxiv.org/abs/2010.11929) | 默认真实像素→patch投影/位置→视觉Attention记忆，再由文本Q读取视觉K/V；也支持独立context.q/k/v验证不同长度与Value载荷。 |

## 校验与红绿记录

- 首先创建14个数学/契约测试，运行时45项模块尚缺，全部因明确的缺失断言失败（RED）。
- 初实现后抓到Array.map直接传softmax使index误用为temperature的问题，修正为显式row回调；浮点卷积用独立手算值及容差验证。
- 另写RED测试锁定官方索引器共享Key/线性权重、音频无无关视觉张量、AT23自定义K和MM09真实图块路径，再实现至GREEN。
- `node --experimental-strip-types --test scripts/architecture-explorer-foundation.test.mjs`：19/19通过。
- 每项遍历4个步骤×initial/min/max，验证结果ID、步骤对象、有限矩阵、节点、边、指标和同步代码行范围；总计45×4×3=540次计算。
- 所有声明控件的min/max都改变真实矩阵；默认分词、空文本、中文、表情与空格均可还原且所有代价有限。
- 独立fixture覆盖查表/共享分类点积、Encoder/Decoder因果性、Cross-Attention精确权重、软上限、容量残差、dispatch/combine守恒、T5/ALiBi/三轴差异、拼接/点积/外积、1000平移softmax、scan分块一致、短卷积边界、RWKV首步恒等式与平方ReLU、patch像素覆盖、DFT非负功率、压缩与融合方向。
- 全部45段同步Python经Python `ast.parse`语法验证。本环境未安装PyTorch，因此未将这些符号化教学输入的PyTorch片段作为完整独立模型执行；本页实际数值引擎为TypeScript。
- 未运行全仓测试：父级统一负责整合、TypeScript、生产构建与浏览器验证。
