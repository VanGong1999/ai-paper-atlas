import type { LabDefinition } from './types'
export const labs: LabDefinition[] = [
  {id:'next-token',title:'预测一个词，更新一次参数',question:'模型猜错以后，究竟改了什么？',description:'从 logits 到概率、损失和梯度，一步步算清楚。',sources:[{sourceId:'gpt3',locator:'§2 Approach'},{sourceId:'attention',locator:'§3.2.3 / §5 Training'}]},
  {id:'packing',title:'把数据装进训练窗口',question:'拼接文档后，每个位置都应该计算损失吗？',description:'观察填充、有效 token 和文档边界的关系。',sources:[{sourceId:'llama3',locator:'§3.3 Pre-training'},{sourceId:'olmo3',locator:'Pretraining data and training recipe'}]},
  {id:'budget',title:'算力与显存预算',question:'参数变大一倍，训练代价怎么变？',description:'区分计算量、模型权重和优化器状态。',sources:[{sourceId:'chinchilla',locator:'§2 Related work / §3 Estimating the optimal parameter/data allocation'},{sourceId:'zero',locator:'§3 Memory consumption in model training'}]},
  {id:'moe',title:'让专家协作，而非挤向一处',question:'每个 token 只用两个专家，其他专家有什么用？',description:'可计算的 Top-K、门控与负载分配。',sources:[{sourceId:'deepseek-moe',locator:'§2 Architecture'},{sourceId:'mixtral',locator:'§2 Architecture'}]},
  {id:'contrastive',title:'图像与文字如何对齐',question:'正确配对的相似度，怎样变成训练信号？',description:'调整温度与错位程度，观察双向对比损失。',sources:[{sourceId:'clip',locator:'§2.3 Selecting an efficient pre-training method / Figure 3'}]},
  {id:'modalities',title:'一张图片，一段声音，多少 token',question:'同样十秒的视频，为什么可以有不同成本？',description:'把空间、时间与压缩率转换为序列预算。',sources:[{sourceId:'vit',locator:'§3.1 Vision Transformer'},{sourceId:'encodec',locator:'§3 Method'},{sourceId:'qwen3-vl',locator:'Architecture / multimodal pre-training'}]},
  {id:'stages',title:'多阶段训练的参数开关',question:'接入图片时，为什么不立即更新整个模型？',description:'看清编码器、连接器与语言模型在哪一阶段更新。',sources:[{sourceId:'llava',locator:'§4.2 Training'},{sourceId:'blip2',locator:'§3 Method'}]},
  {id:'stability',title:'读懂训练过程中的异常',question:'loss 抖了一下，就说明训练坏了吗？',description:'联合学习率、损失与梯度信号判断问题。',sources:[{sourceId:'llama3',locator:'§3.3 Pre-training'},{sourceId:'olmo3',locator:'Training stability and optimization'},{sourceId:'adamw',locator:'§2 Decoupled weight decay regularization'}]},
]
