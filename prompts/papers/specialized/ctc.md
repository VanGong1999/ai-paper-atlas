# CTC · Connectionist Temporal Classification（ICML 2006）

后续整理按 [通用主提示词](../master.md) 执行。以下既有覆盖记录用于定位内容和缺口。

## 论文信息与专属重点

- Graves, Fernández, Gomez, Schmidhuber，发表于 ICML 2006；以用户提供的多伦多大学 PDF 为准（8 个物理页）。
- 核心贡献：以 blank 扩展帧级字母表，通过多对一映射将路径折叠成标签序列，并对映射到目标的路径求和；以 CTC 前向/后向递推高效计算似然与梯度。
- 重点讲明 blank、相邻重复合并顺序、重复目标字符的分隔要求、路径概率与标签概率区别、贪心解码不是精确标签 MAP。
- PyTorch 2.15 对照重点：log_probs 默认 [T,N,C]、类别维含 blank、targets 支持拼接或 padded 形式、input_lengths/target_lengths 的含义、reduction 与 zero_infinity。
- 实验必须保留 TIMIT 音素识别设置、数据切分、MFCC 特征、BLSTM 与 LER 定义；数值结论标明只在论文设置成立。

## 原文与实现覆盖图

| 原文技术单元 | 位置 | 页面 | 覆盖状态 |
|---|---|---|---|
| 问题、目标空间与 LER | §1–2.1，印刷页 1–2 | 背景和指标说明 | 中文已解释；LER 公式以文字概述 |
| blank、路径分布、折叠映射 B、路径求和 | §3.1，式 (2)(3)，印刷页 2–3 | 路径选择交互、概率公式 | 已交互演示；路径概率数值为教学模拟 |
| best path 与 prefix search 解码 | §3.2，式 (4)，印刷页 3 | 贪心与 beam 的比较 | 中文已解释；未独立实现 prefix beam search |
| 前向/后向变量和递推 | §4.1，式 (5)–(11)，印刷页 3–4 | 扩展目标与状态迁移交互讲解 | 中文已解释；未实现逐格前向概率演算 |
| 最大似然目标、梯度 | §4.2，式 (12)–(16)，印刷页 4–5 | CTC loss 负对数似然概述 | 部分解释；未交互呈现梯度矩阵 |
| TIMIT 实验、数据与设置 | §5、§5.1–5.2，印刷页 5–6 | 实验卡片列出任务、输入、训练集、模型 | 中文已解释；结果表未完整重绘 |
| 对比结果、讨论、结论 | §5.3–7，印刷页 6–7 | 结论摘要和解码限制 | 部分解释；完整表格/逐项消融未呈现 |
| PyTorch CTCLoss API | 2.15 文档 | 形状示意与参数说明 | 已解释；张量矩阵是教学数据，不调用 PyTorch |

## 页面入口

- `/papers/ctc`
- 实现：`src/pages/CtcPage.tsx`、`src/styles/ctc-paper.css`
- 来源：`src/data/papers/ctc/source-map.md`
