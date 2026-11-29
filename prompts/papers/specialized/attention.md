# Attention Is All You Need 专用提示词

```text
请按 prompts/papers/master.md 整理或完善 Attention Is All You Need。
论文 ID：1706.03762；优先使用用户指定版本。本项目现有来源为 public/article/1706.03762v7.pdf。下面要求以实际版本原文为准。

本篇专用重点：
1. 清楚区分 encoder self-attention、decoder masked self-attention、encoder-decoder attention。逐一展示 Q/K/V 来自哪里，输入输出长度、形状和残差位置；原始 post-norm 不可改成后续 pre-norm 架构。
2. 交互计算 QKᵀ、除 √d_k、掩码、按 key 轴 softmax、乘 V。允许改变教学输入、维度和当前查询位置；非法位置概率严格为 0，有效行和为 1。解释数值稳定性，不能把注意力概率当成词表概率。
3. 展示多头的独立投影、分头、拼接和输出矩阵，各阶段维度一致；切头应改变当前投影或清楚说明共享的教学设置，不编造“某头专门负责语法”等语义。
4. 完整解释 FFN、ReLU、残差、LayerNorm、Embedding 缩放、权重共享、正弦/余弦位置编码以及输入右移。可展示原文 base 配置，但注明不同配置，不能一套尺寸套全部实验。
5. 训练图分清已知目标并行计算与推理自回归，涵盖数据和词表、组批、Adam、学习率与 warmup、dropout、标签平滑、检查点平均、束搜索及长度约束。
6. 实验逐表核对翻译、结构变体和句法分析的指标与条件。英法束宽、base/big 检查点平均、开发/测试集设置要分别核对；保留正文与表格存在的数值差异，不擅自“统一”。
7. 覆盖复杂度、串行操作、依赖路径与 n/d 条件，说明作者对受限注意力、其他模态等的展望边界。附录真实注意力图使用原图与图注，不反推没有公开的数值矩阵。

专用解释卡：Q/K/V、各投影矩阵、缩放、掩码、softmax 轴、注意力权重、head、concat、输出投影、FFN 中间维、残差、位置、warmup、标签平滑、BLEU/F1、beam 与 checkpoint average。展示当前元素的数值/形状和具体例子。

专用验收：注意力与掩码不变量、分头/拼接维度、位置编码联动、学习率计算、训练/推理图不同、表格与来源定位、全部附录图注及不确定措辞。不要将 FlashAttention、RoPE、MLA 等后续机制写成本文提出。
```
