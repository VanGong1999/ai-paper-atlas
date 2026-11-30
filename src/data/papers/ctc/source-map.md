# CTC 来源索引与覆盖地图

## 已核对来源

1. Alex Graves, Santiago Fernández, Faustino Gomez, Jürgen Schmidhuber. “Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks.” ICML 2006. 原始 PDF：<https://www.cs.toronto.edu/~graves/icml_2006.pdf>（物理页 1–8；正文印刷页 1–7）。
2. PyTorch 2.15 `torch.nn.CTCLoss`：<https://docs.pytorch.org/docs/2.15/generated/torch.nn.CTCLoss.html>。

## 论文覆盖

| 区域 | 原文位置 | 本页处理 | 状态 |
|---|---|---|---|
| 摘要与引言 | PDF p.1–2 | 说明未对齐序列标注问题和 CTC 目标 | 中文已解释 |
| 时间分类与 LER | §2–2.1, PDF p.2 | 右栏定义 LER 与训练目标区别 | 中文已解释 |
| 输出、blank、路径映射与求和 | §3.1, Eq. (2)(3), PDF p.2–3 | 交互路径折叠；路径/标签概率公式 | 已交互演示 |
| 解码 | §3.2, Eq. (4), PDF p.3 | 说明 best path 只是近似、beam search 通常更好 | 部分解释 |
| Forward-backward | §4.1, Eq. (5)–(11), PDF p.3–4 | 解释扩展目标与有效状态递推 | 中文已解释，未逐格仿真 |
| 最大似然与梯度 | §4.2, Eq. (12)–(16), PDF p.4–5 | 展示负对数似然并概述梯度回传 | 部分解释 |
| TIMIT 实验 | §5–5.3, PDF p.5–7 | 摘要任务/特征/数据规模/网络/结论 | 部分解释；原表未重绘 |
| 讨论与结论 | §6–7, PDF p.7 | 简述解码近似与适用范围 | 部分解释 |

页面教学概率矩阵和路径示例并非论文输出或实测模型数据。未取得独立校验和；PDF 内容由链接在线读取。参考文献列表仅保留于原文，未逐条讲解。完整实验结果、所有梯度细节与讨论仍可沿原 PDF 阅读，故本覆盖图不宣称覆盖了论文全部细节。
