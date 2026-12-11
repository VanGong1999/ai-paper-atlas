# DeepSeek-OCR · Contexts Optical Compression

后续整理按 [通用主提示词](../master.md) 执行，并核对以下技术重点。

## 论文信息与专属整理要求

- Haoran Wei, Yaofeng Sun, Yukun Li, DeepSeek-AI. arXiv:2510.18234v1，PDF 日期 2025-10-21，arXiv 首次提交日期 2025-10-20。以用户提供的版本为准。
- 论文定位为视觉文本压缩的初步探索；不要把作者提出的长上下文/记忆遗忘方向写成已验证系统能力。
- 主线：高分辨率图像 → SAM-base 窗口注意力 → 16× 两层卷积压缩器 → CLIP-Large 全局注意力 → DeepSeek-3B-MoE 文本重建。
- 解释 1024² 图像产生 4096 patch tokens，16× 压缩为 256；分辨率模式 Tiny/Small/Base/Large/Gundam/Gundam-M；padding 有效 token 公式；宽高比、局部 tile 和 global view 的关系。
- MoE 解码器共 64 routed experts，token 推理激活 6 routed + 2 shared experts，约 570M 激活参数。不要混淆总参数 3B 与激活参数。
- 训练数据：OCR 文档/场景、OCR 2.0 图表/化学式/几何、通用视觉、纯文本；覆盖数据量和 70/20/10 配比，区分预训练阶段与完整模型训练阶段。
- 实验重点：Fox 文本/视觉 token 压缩率与 OCR decoding precision；OmniDocBench overall edit distance (lower is better) 及 token/page。二者指标不能混为准确率。保留样本量、模式、输入分辨率和评测范围。
- 生产吞吐报告要区分 20 节点训练设置与单 A100-40G 生产数据生成 200k+ 页/天，不把两者拼成同一测量。
- 专属易错点：论文 PDF / HTML 可能版本差异；原文表格中的指标口径不同；本页按随仓库保存的 PDF 与其 hash 为准。

## 覆盖地图

详见 `src/data/papers/deepseek-ocr/source-map.md`。交互入口 `/papers/deepseek-ocr`；机制计算、图表和数据应在 `src/pages/DeepSeekOcrPage.tsx` 中保持与 source map 一致。
