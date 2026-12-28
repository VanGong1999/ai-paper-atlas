# AI Paper Atlas / ORBIT

> 把 AI 论文变成可以阅读、计算、探索和复核的交互式学习地图。

[![Live Demo](https://img.shields.io/badge/Live%20Demo-在线体验-7c3aed?style=flat-square)](https://vangong1999.github.io/ai-paper-atlas/)
[![Built with React](https://img.shields.io/badge/Built%20with-React%20%2B%20TypeScript-61dafb?style=flat-square&logo=react&logoColor=white)](https://github.com/VanGong1999/ai-paper-atlas)
[![Deploy](https://github.com/VanGong1999/ai-paper-atlas/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/VanGong1999/ai-paper-atlas/actions/workflows/deploy-pages.yml)

**[打开在线 Demo ↗](https://vangong1999.github.io/ai-paper-atlas/)** · **[浏览论文库 ↗](https://vangong1999.github.io/ai-paper-atlas/library)** · **[Star this repo ⭐](https://github.com/VanGong1999/ai-paper-atlas)**

我在 [**X @huahua11022**](https://x.com/huahua11022) 分享 AI 前沿资讯、AI Agent 开发和 AI Infra 实践，也会解读论文、推荐开源项目。欢迎关注！

AI Paper Atlas 是一个面向 AI 学习者、研究者和工程师的开源交互式知识库。它将论文、模型、系统和训练方法组织成研究时间线、论文工作台、跨论文课程和可操作的数学/工程实验。

这里不只是“论文摘要列表”：你可以沿着引用和时间线理解一个方法为什么出现，拖动参数观察小规模计算，打开论文原文页码核对证据，再把学习路径保存到 URL 中分享给别人。

[200 篇中文精读与专题综述](https://vangong1999.github.io/ai-paper-atlas/reading) · [按方向浏览 Markdown](public/reading/分类.md) · [下载离线合集](https://vangong1999.github.io/ai-paper-atlas/reading200.zip)

## 为什么值得打开

- **从概念到机制**：用动画、公式、张量和小规模演算解释 Attention、MoE、KV Cache、RL、蒸馏等核心概念。
- **从论文到工程**：把论文里的数学结果连接到训练、推理、调度、显存、并行和服务系统。
- **从阅读到动手**：页面内置确定性实验、公式计算器、架构图、模型对比、检索和 CSV/ZIP 导出。
- **证据可追溯**：重要结论保留论文版本、PDF 物理页、原文片段和审计记录；教学数值与论文结果明确分开。
- **适合连续学习**：桌面三栏阅读、移动端布局、亮暗主题、键盘操作、URL 状态和浏览器本地进度。

## 在线入口

| 入口 | 适合做什么 |
| --- | --- |
| [研究地图](https://vangong1999.github.io/ai-paper-atlas/) | 在时间线、论文、模型和系统之间建立全局上下文 |
| [论文库](https://vangong1999.github.io/ai-paper-atlas/library) | 进入已经完成交互式精读的论文工作台 |
| [预训练专题](https://vangong1999.github.io/ai-paper-atlas/topics/pretraining) | 从数据、目标函数到多模态训练，比较不同模型的训练配方 |
| [推理 Infra 学院](https://vangong1999.github.io/ai-paper-atlas/topics/inference) | 学习 Attention、KV Cache、PagedAttention、调度、精度和 serving |
| [LLM Architecture Explorer](https://vangong1999.github.io/ai-paper-atlas/topics/architecture) | 按机制、模型版本和架构组件探索 Transformer、MoE、SSM 等 |

## 已有交互式论文工作台

- [Attention Is All You Need](https://vangong1999.github.io/ai-paper-atlas/papers/attention)：Q/K/V、缩放点积注意力、因果掩码、Transformer、图表和全文中译。
- [PagedAttention / vLLM](https://vangong1999.github.io/ai-paper-atlas/papers/pagedattention)：KV Cache 分页、block table、共享、复制写时复制和 serving 视角。
- [Knowledge Distillation](https://vangong1999.github.io/ai-paper-atlas/papers/distillation)：softmax、交叉熵、KL 散度、温度和混合损失的可计算演示。
- [ReAct](https://vangong1999.github.io/ai-paper-atlas/papers/react)：Thought / Action / Observation 轨迹、工具调用和失败回退条件。
- [DeepSeek-V2](https://vangong1999.github.io/ai-paper-atlas/papers/deepseek-v2)：MLA、DeepSeekMoE、低秩投影、矩阵吸收、路由和推理成本。
- [DeepSeek-R1](https://vangong1999.github.io/ai-paper-atlas/papers/deepseek-r1)：R1-Zero、R1 训练路径、GRPO、奖励、拒绝采样和评测采样。
- 以及 CRNN、CTC、DeepSeek-OCR、DeepSeekMoE 等持续接入中的专题。

## 预训练：从零到多模态

[进入预训练综合专题 ↗](https://vangong1999.github.io/ai-paper-atlas/topics/pretraining)

这是一个跨论文的中文学习专题，覆盖文本、图文、语音、视频与统一多模态训练，并把公开论文中的配方字段按阶段、团队、模型版本和证据来源整理成可比较的资料库。

- 分层课程：入门、进阶、工程三种阅读深度。
- 训练配方比较：数据、token、batch、学习率、优化器、并行、SFT/RL 和多模态阶段。
- 交互式计算：损失、预算、批量更新、采样、对比学习、检索和训练流程。
- 可下载实验：两个可在 CPU 上运行的教学训练实验，包含曲线、检查点和图文检索结果。
- 明确边界：未公开的字段保持“待提取”，不把缺失证据写成作者没有做过。

资料核验与实验说明：

- [预训练来源审计](research/pretraining/source-audit.md)
- [CPU 实验运行说明](examples/pretraining/README.md)
- [CPU 实测报告](research/pretraining/experiment-report.md)
- [预训练最终验收记录](research/pretraining/verification.md)

## 推理 Infra：一次请求的完整旅程

[进入推理 Infra 学院 ↗](https://vangong1999.github.io/ai-paper-atlas/topics/inference)

从 token 进入模型到结果返回，沿着一条请求理解计算、缓存、算子、精度、调度、并行和生产服务。专题提供分步实验、工程症状排查、CPU 实验和可选的 GPU 实践教程。

重点主题包括：

- Attention、FlashAttention、PagedAttention 与 KV Cache
- continuous batching、prefill/decode、chunked prefill 与调度
- quantization、FP8、吞吐/延迟/显存之间的取舍
- MoE 路由、专家并行、张量并行、流水线并行和通信
- vLLM、SGLang 等 serving 系统的工程边界

## 证据与研究边界

这个项目把“可视化好看”和“内容可核对”分开处理：

- 原文 PDF、HTML、表格、公式和页码索引按论文版本维护。
- 论文结果、教学示例、交互模拟和工程估算使用不同标签。
- 数值不确定时保留原文精度，不从曲线猜测未公布的中间点。
- 论文可达不等于所有内容都已动画化；每个专题的覆盖范围和未覆盖部分都在审计文档中说明。

相关资料：

- [DeepSeek-R1 原文覆盖核对](docs/deepseek-r1-source-review.md)
- [论文提示词与新增论文流程](prompts/papers/README.md)
- [项目级论文工作流](PROMPT.md)
- `research/`：来源、覆盖、实验与验收记录

## 本地运行

需要 Node.js 20+。

```bash
git clone https://github.com/VanGong1999/ai-paper-atlas.git
cd ai-paper-atlas
npm install
npm run dev
```

浏览器打开终端提示的地址，默认是 `http://localhost:5173`。

构建生产版本：

```bash
npm run build
npm run preview
```

GitHub Pages 会在推送到 `main` 后通过 [GitHub Actions](.github/workflows/deploy-pages.yml) 自动构建部署。项目站点使用仓库名作为 base path，并生成 `404.html` 支持前端路由直达。

如果在其他项目路径部署：

```bash
VITE_BASE=/your-repo-name/ npm run build
```

## 技术栈

`React 19` · `TypeScript` · `Vite` · `React Router` · `Framer Motion` · `D3` · `Three.js` · `react-force-graph-2d` · `KaTeX`

## 如何贡献

欢迎把它当作一张可以一起维护的 AI 学习地图：

1. 提交论文、模型或系统的来源建议，并尽量附上固定版本和页码。
2. 发现事实、公式、链接或交互问题时，欢迎提交 [Issue](https://github.com/VanGong1999/ai-paper-atlas/issues)。
3. 想新增一篇论文时，先阅读 [论文提示词使用说明](prompts/papers/README.md) 和 [PROMPT.md](PROMPT.md)。
4. 对课程结构、可视化方式或工程实验有改进想法，欢迎提交 Pull Request。

本项目更看重可复核的来源、清楚的边界和能帮助别人理解的交互，而不是堆叠未经核对的数字。

如果这个项目帮助你理解了一篇论文，欢迎点一个 ⭐；如果你想加入新的论文、实验或模型资料，欢迎 Fork 后提交 PR。

## 项目状态

AI Paper Atlas 仍在持续更新。研究时间线中的节点数量会大于已经完成交互式工作台的论文数量；尚未完成可视化的内容会保留在地图和资料索引中，并在后续逐步接入。

## License

仓库代码采用 [MIT License](LICENSE)。论文 PDF、原始图表、数据集、模型资料和第三方依赖不自动包含在该许可证中，请遵守各自的版权与许可证要求。
