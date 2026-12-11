# 论文提示词使用说明

这套模板适用于以后整理的每篇论文。默认产出单列中文精读长文，从第一性原理解释核心方法，覆盖正文和附录的技术细节，在相关段落呈现原图、原表、中文读图说明与可计算的教学图解。

## 推荐使用顺序

一般只需发送项目根目录 [PROMPT.md](../../PROMPT.md) 中的“日常最短用法”。助手应读取 [master.md](master.md)，再为本篇论文制定专用要求并完成实现。无需手动把所有模板逐次发送。

需要精细控制时，按下面组合：

| 场景 | 组合 |
|---|---|
| 新增未知论文 | 通用主提示词＋论文信息；由助手生成单篇专用要求 |
| 用户指定优化已有论文 | 通用主提示词＋对应专用要求＋本次修改范围 |
| 只核对原文 | 原文审查提示词；注明“只出报告”或“检查并修复” |
| 只优化图解 | 可视化优化提示词；提供论文、页面及具体问题 |
| 交付前检查 | 最终验收提示词 |
| 工作中断后继续 | 续做提示词＋现有代码和交接记录 |

在其他项目使用时，复制主提示词并更换“项目接入”部分；如果助手无法读取本地文件，直接粘贴文件正文，并提供原论文和界面参考。不要只发一个它无法访问的本地路径。

## 单篇专用模板

| 论文 | 文件 | 特别关注 |
|---|---|---|
| Attention Is All You Need | [attention.md](specialized/attention.md) | 张量形状、三种注意力、掩码、训练与搜索条件 |
| PagedAttention | [pagedattention.md](specialized/pagedattention.md) | 页表、分配与释放、COW、全局归一化、调度及吞吐口径 |
| Knowledge Distillation | [distillation.md](specialized/distillation.md) | 温度、CE/KL、T² 梯度、总体与条件指标、Specialist 边界 |
| ReAct | [react.md](specialized/react.md) | 环境观测来源、context、方法回退、提示与失败分析 |
| DeepSeekMoE | [deepseek-moe.md](specialized/deepseek-moe.md) | 细分预算、共享隔离、门值、负载与实验干预条件 |
| DeepSeek-V2 | [deepseek-v2.md](specialized/deepseek-v2.md) | MLA、RoPE、矩阵吸收、路由、GRPO、推理与评测条件 |
| DeepSeek-R1 | [deepseek-r1.md](specialized/deepseek-r1.md) | v1 纯 RL、四阶段训练、蒸馏、GRPO 与评测协议 |
| Connectionist Temporal Classification | [ctc.md](specialized/ctc.md) | blank、路径折叠、前向后向、解码与 LER |
| CRNN | [crnn.md](specialized/crnn.md) | 图像到序列、CTC、词典解码与评测口径 |
| DeepSeek-OCR | [deepseek-ocr.md](specialized/deepseek-ocr.md) | 视觉 token 压缩、训练数据和不同评测指标 |

使用任何专用模板都要先阅读指定版本，再按主提示词的单列布局、第一性原理讲解和原图表标准实施。专用模板细化内容重点与本篇验收项。涉及已有页面时，以用户指定的范围为准。

## 如何填写论文信息

```text
论文标题：
arXiv ID / DOI：
指定版本与日期：
PDF 路径或官方链接：
官方代码或补充材料（若有）：
页面 slug（可由助手生成）：
目标读者：默认中文读者，从前置基础到研究细节分层阅读
额外重点：
本次范围：完整新增 / 补全现有页 / 只审查 / 只改可视化
```

未指定版本时，让助手记录实际使用的版本、文件校验和和页码体系。不要默默拼接不同版本的表格、正文和公式。普通新增任务不必填写其他实现细节。

## 短指令示例

```text
完整新增：按 PROMPT.md 整理 [论文]，原文是 [附件/链接]，直接完成实现和验收。

单篇增强：按 master.md 和 specialized/pagedattention.md，补全当前 PagedAttention 页面，重点优化 COW 与调度。

检查修复：按 source-audit.md 对照 [指定版本] 审查 [页面]，发现问题后直接修复。

视觉改进：按 visual-refinement.md 优化 [页面/章节]，保留已核对事实与现有交互。

验收：按 acceptance.md 实测 [页面]，报告真实结果并修复发现的问题。

继续：按 resume.md 读取已有交接记录，接着整理 [论文]，不要从头重建。
```

以上简写中的文件均位于本目录；在新对话中最好写完整项目相对路径。模板本身不保证内容正确，必须实际执行原文核对、数值检查和浏览器验收。
