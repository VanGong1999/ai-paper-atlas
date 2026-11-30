import { useState } from 'react'
import type { EvidenceRef } from '../../data/pretraining/types'

const terms=[
  ['Token','分词单位','模型读入的离散单位，可能是子词、汉字、字节或特殊符号。一个词可以对应多个 token。','“预训练”切成几段取决于分词器，token 数不能直接换算为汉字数。','sentencepiece','§3 Design and Implementation'],
  ['Logit','预测分数','归一化之前的实数分数。它不是概率，允许负数，也不要求总和等于一。','[2, 1, 0] 是三个候选的 logits；softmax 后才得到概率。','attention','§3.4 Embeddings and Softmax'],
  ['Softmax','归一化指数','把一组分数变成非负且总和为一的概率。相对分数决定结果，整体平移不改变概率。','[0, 0] 对应 [0.5, 0.5]；[10, 10] 也相同。','attention','§3.2.1 Scaled Dot-Product Attention'],
  ['Cross-entropy','交叉熵损失','衡量模型给真实目标分配的概率有多低。单个正确类别的损失是 −ln p，单位通常是 nat。','正确项概率 0.5 时损失约 0.693；概率 0.1 时约 2.303。','attention','§3.4 / §5 Training'],
  ['Gradient','梯度','损失对某个变量的变化率。沿负梯度方向小步更新，是降低当前目标的一种方法。','对 CE 的输出 logits，梯度为 p − y；网络参数的梯度还需链式传播。','gpt3','§2 Approach / Appendix B'],
  ['Batch','批次','一次更新中一起计入梯度的数据。要区分每设备微批、梯度累积后的全局批和实际有效 token。','4 张卡 × 每卡 2 条 × 累积 8 次 = 全局 64 条，尚需考虑序列长度。','megatron-scaling','Batch size and microbatches'],
  ['Epoch','数据遍历轮次','对一个定义明确的数据池遍历一次。重复采样或多来源混合时，各来源的有效轮次可以不同。','数据池有 100B token，实际访问 200B 不一定意味着每条样本都恰好出现两次。','data-constrained','Data repetition and training epochs'],
  ['Parameter','参数','训练通过梯度更新的模型标量。总参数、可训练参数、每 token 激活参数是不同计数。','冻结的视觉编码器仍有参数，也仍参与前向传播。','deepseek-moe','§2 Architecture'],
  ['Activation','激活','前向传播产生的中间张量，部分要留给反向传播。这里的“激活”不同于 MoE 的激活参数规模。','batch 或上下文变长可能增加激活显存，即使权重参数数目没变。','zero','Memory consumption during training'],
  ['Checkpoint','检查点','保存训练状态的快照。精确续训通常还需优化器、随机状态、数据位置和配置。','只有权重可以做推理，但不一定能重现中断前的下一次训练更新。','olmo3','Full model flow and training checkpoints'],
  ['Packing','序列打包','把多个样本放进固定长度的训练窗口，提高有效占用率。边界注意力和损失规则需单独定义。','两个文档相邻，不意味着后者必须允许读取前者。','llama3','§3.4 Training Recipe'],
  ['Mask','遮罩','注意力遮罩决定哪些位置能被读取；标签或损失遮罩决定哪些目标参与计分。','提示词可能不计回复损失，却仍是回答能看到的上下文。','attention','§3.2.3 / §3.1 Decoder'],
  ['Perplexity','困惑度','以自然对数计算平均交叉熵时，困惑度是 exp(loss)。比较时必须对齐分词、数据与计分规则。','同样的原文换一个分词器，困惑度可能改变，不能据此直接判优。','t5','Pre-training objectives and evaluation'],
  ['Contrastive learning','对比学习','让对应样本的表示更接近，并与不对应样本区分。负样本、归一化和温度共同影响学习信号。','图文批次的相似度矩阵中，正确配对常放在对角线。','clip','§2.3 / Figure 3'],
  ['Encoder','编码器','把输入映射为表征的模块。图像编码器可以输出 patch 向量，音频编码器可以输出时间序列。','“编码器”指功能角色，不保证一定使用双向 Transformer。','vit','§3.1 Vision Transformer'],
  ['Connector','模态连接器','把模态表征接入语言模型的接口，可以是投影、重采样器或查询模块。','把视觉向量从 1,024 维投影到 4,096 维，是一种最简单的接口。','blip2','§3 Method'],
  ['Codebook','离散码本','将连续特征量化为离散索引的一组候选向量；多个码本可以共同表示一个时间步。','每秒 50 个时间步、8 个码本，不能直接只算每秒 50 个最终符号。','encodec','§3 Method / residual vector quantization'],
  ['FLOPs / GPU-hours','运算量与卡时','FLOPs 是运算次数，GPU 时是卡数与使用时间的乘积。两者之间取决于硬件、利用率与系统。','100 张卡跑 10 小时是 1,000 GPU 时，但还不能推出统一货币成本。','deepseek-v3','Table 1 Training costs'],
]
export function Glossary({onEvidence}:{onEvidence:(r:EvidenceRef[])=>void}) {
  const [q,setQ]=useState('')
  return <details className="pt-glossary"><summary>遇到陌生词？打开预训练术语速查 <span>18 个概念</span></summary><input aria-label="搜索术语" placeholder="搜索 token、梯度、对比学习…" value={q} onChange={e=>setQ(e.target.value)}/><div>{terms.filter(term=>term.join(' ').toLowerCase().includes(q.toLowerCase())).map(([en,zh,definition,example,sourceId,locator])=><article key={en}><h3>{zh} <small>{en}</small></h3><p>{definition}</p><p className="pt-term-example">例如：{example}</p><button className="pt-source-button" onClick={()=>onEvidence([{sourceId,locator}])}>参考来源 ↗</button></article>)}</div></details>
}
