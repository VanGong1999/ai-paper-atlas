# DeepSeek-OCR 来源索引与覆盖地图

## 原始资料

- 标题：DeepSeek-OCR: Contexts Optical Compression
- 作者：Haoran Wei, Yaofeng Sun, Yukun Li（DeepSeek-AI）
- arXiv:2510.18234v1；首次提交日期 2025-10-20，PDF 标注日期 2025-10-21；使用用户提供的版本，文件 `public/article/deepseek-ocr/2510.18234v1.pdf`。
- HTML：<https://arxiv.org/abs/2510.18234>；PDF：<https://arxiv.org/pdf/2510.18234>；官方代码：<https://github.com/deepseek-ai/DeepSeek-OCR>。
- PDF 共 22 个物理页。物理页 1 为标题页（无印刷页码），物理页 2 对应印刷页 2（目录），物理页 3–19 对应印刷页 3–19，物理页 20–22 为参考文献。SHA-256：`a7297788968f8ad9ed21bcd273110814e4889efbbc99bfea86dca12205797a90`。

## 章节覆盖

| 原文单元 | 页面定位 | 状态 / 限制 |
|---|---|---|
| 摘要、§1 Introduction | 研究问题、压缩主张与初步探索边界 | 中文已解释；数值结论链接到实验表 |
| §2 Related Works | 页面右侧概述不同高分辨率视觉编码路径的问题 | 部分解释；相关工作的完整逐模型比较仅保留原文 |
| §3.1 Architecture | pipeline 交互图 | 已交互演示；以 1024² 教学输入呈现 |
| §3.2 DeepEncoder / 式 (1) | 16× 压缩、分辨率模式、padding 有效 token 计算器 | 已交互演示；长宽比为教学控制输入 |
| §3.3 MoE Decoder / 式 (2) | decoder 重建直观流程和激活参数说明 | 中文已解释；未独立仿真 MoE 路由 |
| §3.4.1 OCR 1.0 data | 文档数据规模、多语种与精标/粗标 | 中文已解释 |
| §3.4.2 OCR 2.0 data | 图表、化学式、几何数据规模与标注格式 | 中文已解释 |
| §3.4.3–3.4.4 | 通用视觉、文本数据占比与能力定位 | 中文已解释 |
| §3.5 training pipelines | DeepEncoder 训练、端到端模型训练与集群设置 | 部分解释；未完整列出所有 optimizer 步骤与学习率日程 |
| §4.1 / Table 2 | Fox 分箱的精度、压缩率和样本数 | 已交互查看模式；原值绘图，不是估读 |
| §4.2 / Table 3 | OmniDocBench overall EN/ZH edit distance 与 tokens | 部分表格重绘；详细类别指标保留原文 |
| §4.3 qualitative studies | 结构解析、多语种、通用视觉与遗忘示意 | 部分解释；示例图片与完整原图留在 PDF |
| §5 Discussion | 近似 10× 与 20× 边界作为初步结果 | 中文已解释；不把记忆压缩设想当成验证结论 |
| 参考文献、图注与全部附录材料 | 原始 PDF | 仅保留原文；尚未逐项中文讲解 |

## 数值说明

- Fox 的压缩率按 GT 文本 token / vision token；precision 越高越好。表 2 的样本共 100 页，分箱样本数为 7、28、28、14、11、8、4。页面数值按 v1 PDF 表 2；网页后续版本可能有个别小数变化。
- OmniDocBench 表 3 报告各类别 edit distance；本页面只呈现 overall 英文/中文及 token 数，完整指标需查原文。
- 交互公式估算仅演示论文式 (1)，分辨率模式 token 数取自论文表 1；不是官方预处理代码执行结果。
- PDF 页数、页码对应和 SHA-256 均经本地文件核验。arXiv HTML 可能对应后续版本；本页实验数值以归档 v1 PDF 为准。
