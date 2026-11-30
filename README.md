# ORBIT / AI 研究图谱

高密度交互式研究图谱，包含力导向网络、弯曲时间线和论文可视化工作台。

技术栈：Vite + React + TypeScript + Framer Motion + react-force-graph-2d。

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:5173`）。

## 构建

```bash
npm run build
npm run preview
```

产物在 `dist/`。论文 PDF 位于 `public/article/1706.03762v7.pdf`，构建时会复制进 `dist/article/`。

### GitHub Pages 子路径

若仓库不是 `username.github.io` 根站，构建前设置 base：

```bash
VITE_BASE=/your-repo-name/ npm run build
```

### GitHub Pages 自动部署

仓库已包含 `.github/workflows/deploy-pages.yml`。推送到 `main` 后，GitHub Actions 会自动构建并发布到 GitHub Pages。

首次使用时，在仓库的 `Settings → Pages → Build and deployment → Source` 中选择 `GitHub Actions`。本仓库的项目站点地址通常是：

```text
https://<github-username>.github.io/ai-paper-atlas/
```

Workflow 会自动设置 `/ai-paper-atlas/` 资源前缀，并生成 `404.html` 以支持直接打开论文详情等前端路由。

## 页面

| 路径 | 说明 |
|------|------|
| `/` | 力导向研究网络（主）/ 弯曲时间线（可切换）；顶部筛选、侧栏动态卡片、底部事件列表 |
| `/library` | 已收录论文库；只展示已经完成交互式可视化的论文 |
| `/library/:id` | 单篇摘要详情（无可视化时） |
| `/papers/attention` | 《Attention Is All You Need》工作台 |
| `/papers/pagedattention` | PagedAttention / vLLM 工作台 |
| `/papers/distillation` | Knowledge Distillation 工作台 |
| `/papers/react` | ReAct: Synergizing Reasoning and Acting 工作台 |
| `/papers/deepseek-v2` | DeepSeek-V2 三栏交互精读，支持亮暗主题 |

## 当前已收录论文

`/library` 当前列出已接入交互式可视化页面的论文：

1. **Attention Is All You Need** — `/papers/attention`
2. **PagedAttention / vLLM** — `/papers/pagedattention`
3. **Distilling the Knowledge in a Neural Network** — `/papers/distillation`
4. **ReAct: Synergizing Reasoning and Acting in Language Models** — `/papers/react`
5. **DeepSeek-V2** — `/papers/deepseek-v2`

时间线中尚未完成可视化的论文、开源权重和研究节点不会出现在“已收录论文”列表中；它们仍保留在首页研究时间线中，等待后续接入。

## Attention 论文工作台

| 模式 | 内容 |
|------|------|
| Learn | 按章节与步骤学习，含交互式舞台、公式、来源链接，以及播放、暂停和重放。可用鼠标悬停或键盘聚焦查看说明。 |
| Figures | 浏览 Figure 1–5 和 Table 1–4，切换 PDF 截图与重绘，按章节筛选并跳转至相关译文、步骤或 PDF 页。 |
| 全文中译 | 27 个中英对照阅读块，涵盖正文、作者贡献说明、致谢、40 条参考文献和附录图注。 |
| PDF | 在当前步骤所引页打开内嵌 PDF，也可在新标签页打开完整文件。 |

工作台的论文事实以仓库内的 [`1706.03762v7.pdf`](public/article/1706.03762v7.pdf) 为唯一来源。英译法大模型的 BLEU 按原文标注，摘要和表 2 为 **41.8**，§6.1 正文为 **41.0**。热力图中的手设权重和曲线代入值有教学示意标签。

Attention 与 PagedAttention 的速查模式还包含论文覆盖矩阵：按概念、公式、流程、实现、实验和边界列出关键论点，并保留章节/页码锚点。覆盖审计命令为：

```sh
node scripts/paper-coverage-audit.mjs
node --test scripts/paper-coverage-audit.test.mjs
```

覆盖矩阵明确区分两篇论文的边界：Attention 定义 Q/K/V 如何产生数学结果；PagedAttention 不改变 attention mathematics，只负责 KV Cache 的存储布局、block table 地址翻译、共享、调度与 serving 实验。

### 本地验证

需要 Node.js 22.18+ 和包含 `pdfplumber`、`pypdfium2`、`Pillow` 的 Python 环境。若 `python3` 不是该环境，请将 `PDF_PYTHON` 设为相应解释器路径。

```sh
node scripts/attention-audit.mjs
node scripts/attention-pdf-inventory.mjs --validate
node --test scripts/attention-audit.test.mjs scripts/attention-pdf-inventory.test.mjs scripts/attention-reader.test.mjs
npm run build
```

浏览器验收使用仓库提交的 11 个套件（Task 3 四个、Task 4 五个、Task 5 两个）。运行器需要 Chrome、ripgrep 和已缓存 Playwright CLI 的 Codex Playwright 包装脚本。用下面的命令启动开发服务器，在另一个终端运行套件。

```sh
npm run dev -- --host 127.0.0.1 --port 5184 --strictPort
```

```sh
s=.superpowers/sdd/2026-11-26-attention-workbench
bash "$s/task-5-run-browser.sh" \
  "$s/task-3-browser.js" "$s/task-3-round1-browser.js" "$s/task-3-round2-browser.js" "$s/task-3-round4-browser.js" \
  "$s/task-4-browser.js" "$s/task-4-round1-browser.js" "$s/task-4-round2-browser.js" "$s/task-4-round3-browser.js" "$s/task-4-round4-browser.js" \
  "$s/task-5-browser.js" "$s/task-5-final-browser.js"
```

`task-5-browser.js` 在 1440、1024、390 三种宽度下分别检查浅色和深色主题，共六种组合。每种组合都通过鼠标悬停和键盘聚焦检查图 4 提示卡摘要中的“似乎参与”。

审计输出 JSON，记录 PDF 校验和、关键事实、公式、中英映射、原图裁剪、表格行以及未引用的解释项。原图像素核对使用 `pdfplumber` 0.11.9、`pypdfium2` 5.13.0 和 `Pillow` 13.0.0 复验。

[Task 5 验收报告](.superpowers/sdd/2026-11-26-attention-workbench/task-5-report.md) 记录了 Chrome 浏览器矩阵与复跑命令。

## DeepSeek-V2 交互精读

入口：`/papers/deepseek-v2`。也已接入研究时间线与已收录论文列表。

- 19 章、76 个讲解步骤，三栏工作台支持目录/详解折叠、拖动调宽、概念悬停与固定解释。
- 亮色与暗色覆盖公式、SVG、图表和控件；右上角切换并自动记忆。
- 架构图支持 100%–300% 缩放和滚动查看；手机端可展开目录与讲解抽屉。
- 数值模拟：矩阵乘法、多头因果 Attention（自定义输入及 Q/K/V 投影）、KV 缓存预算、MLA 低秩投影、RoPE、矩阵吸收等价性、专家 Top-K 与设备限制路由、均衡损失、GRPO 组内优势。
- 原文证据：arXiv **2405.04434v5** 的 **47 个编号公式、37 张原始表格**；表 2 八个核心指标提供模型筛选与排序，数值原表支持通用绘图；附录提示模板按原表阅读。
- 原论文 PDF 使用项目已有的 `public/article/deepseek/2405.04434.pdf`；公式与表格来源索引由 arXiv v5 HTML 生成，包含源 HTML 的 SHA-256。
- 学习进度只保存在当前浏览器。URL 支持 `?chapter=mla&step=1`（步骤从 0 编号）。键盘 `←` / `→` 切步，`Space` 播放，`R` 重放，`⌘/Ctrl K` 搜索。

教学模拟使用确定性小矩阵，不运行 236B 模型，不在网页执行 PyTorch。完整模型配置、公开 HF 展开 K/V 的参考实现与论文内部优化推理路径分别说明。论文吞吐比较包含 FP8 权重和平均 6-bit KV 量化，不能用理论缓存比例推算速度。

```sh
node --test scripts/deepseek-v2-math.test.mjs scripts/deepseek-v2-content.test.mjs
npm run build
# 从下载的原文 HTML 重新提取，要求 47 式 / 37 表完整：
python3 scripts/deepseek-v2-source-inventory.py /path/to/2405.04434v5.html
```

浏览器验收函数位于 `scripts/deepseek-v2-browser.js`，使用 Playwright CLI 的 `run-code` 执行；开发服务需在 `http://127.0.0.1:5184`。截图与验收输出保存在忽略提交的 `output/` 目录。

## 全站论文原文复核与图解

现有五篇课程（Attention、PagedAttention、Knowledge Distillation、ReAct、DeepSeekMoE）已补充原文覆盖核对、重点事实修正及计算图讲解。DeepSeek-V2 中栏的重复章节标题区已移除。论文报告、逐节覆盖、已知边界与浏览器截图保存在本地 `output/other-papers-review.md` 及各篇 `*-source-review.md`。

- DeepSeekMoE 使用真实可计算的小维路由、FFN 聚合、共享预算和专家/设备负载；原文 17 式、10 表、33 页可以直接查阅。
- ReAct 补充 33 页原文档案，保留原始规模图，提供 Thought/Action/Observation 上下文轨迹和实际回退条件实验。
- 蒸馏支持真实 softmax、CE/KL、混合损失及梯度/T² 计算；PagedAttention 支持可操作页表和 COW；Attention 增加缩放、因果掩码和 FFN/训练流程。
- 教学权重、原文报告值和未验证设想有明确区分；原文可达不等于所有内容均有独立仿真。

```sh
# PDF 审计所用 Python 需安装 pdfplumber、pypdfium2 和 Pillow。
PDF_PYTHON=/path/to/pdf-enabled/python PATH=/path/to/pdf-enabled/bin:$PATH node --test scripts/*.test.mjs
npm run build
```

整站浏览器验收函数 `scripts/other-papers-browser.js` 检查 1440、715、390 三种宽度与两种主题；同样通过 Playwright CLI `run-code` 执行，使用端口 5184。

## 以后新增论文

从 [PROMPT.md](PROMPT.md) 复制日常指令即可。完整的通用主提示词、六篇现有论文专用要求，以及新论文要求生成、原文审查、图解优化、最终验收与续做模板，见 [论文提示词使用说明](prompts/papers/README.md)。

## DeepSeek-R1 交互精读

入口：`/papers/deepseek-r1`，已接入研究时间线与论文列表。2025 年 1 月节点以 [arXiv:2501.12948v1](https://arxiv.org/abs/2501.12948v1) 为唯一主来源，使用独立保存的 22 页初版 PDF；项目之前的 `2501.12948.pdf` 是后来修订的 86 页版本，不混入初版页面。

- 15 个中文学习章节，分清 R1-Zero 纯 RL、R1 两轮 SFT/两轮 RL 和六个仅 SFT 的蒸馏模型。
- 可调整奖励、策略比值、裁剪幅度与 KL 的 GRPO 小组计算器；可操作拒绝采样条件、pass@1 与多数投票类比。
- 初版 3 个编号公式、3 张原图、6 张原表，以及 22 页原文图像/文本档案；所有图表保留来源页码。教学数值与论文结果分别标注。
- 桌面三栏阅读、移动端目录、亮暗主题、概念悬停/固定与本地学习进度。
- 专用提示词见 [deepseek-r1.md](prompts/papers/specialized/deepseek-r1.md)；覆盖与验证见 [DeepSeek-R1 原文核对报告](docs/deepseek-r1-source-review.md)。

```sh
node --test scripts/deepseek-r1-math.test.mjs scripts/deepseek-r1-source.test.mjs
npm run build
```

## 数据维护索引

- 首页事件：`src/data/timeline.ts`
- 论文课程：`src/data/papers/attention/lessons.ts`
- 中译正文：`src/data/papers/attention/fulltext-zh.ts`
- 英文对照：`src/data/papers/attention/originals-en.ts` 管理来源映射，`scripts/attention-reader-assets.py` 从 PDF 生成正文和原图预览。
- DeepSeek 论文原文：`public/article/deepseek/`，清单见 `public/article/deepseek/manifest.json`；当前已拉取 13 篇，后续可按 arXiv ID 接入论文可视化。

## 说明

时间线收录精选研究事件，日期优先采用论文或公告首次公开的时间。


## 预训练综合专题

入口：`/topics/pretraining`，默认打开“训练工程全景”，首页、顶栏和论文库均提供链接。重点团队为 DeepSeek、GLM、MiniMax、Kimi、Qwen、字节 Seed、OpenAI 和 Google。专题作为跨论文课程独立存在，不计入已完成单论文工作台的目录。

- 20 章中文课程，186 个分层讲解段落，覆盖文本、图文、语音、视频与统一多模态；入门、进阶和工程三种阅读深度。
- 81 个明确模型版本、1,091 个有原文定位的配方字段，支持重点八团队筛选、选择最多 4 个版本、逐项对比、来源抽屉与 CSV 导出。未录入字段标为“待提取”，不等同于作者未披露。
- 114 份固定版本 PDF（4,297 页）与 17 份官方工程、代码或模型卡资料；基础清单为 `src/data/pretraining/corpus.json`，新增清单为 `src/data/pretraining/focus/*.sources.json`。
- 八个浏览器计算实验；两个 CPU Python 训练实验的实测曲线、生成样例和图文检索热图。页面可下载实验源码 ZIP。
- URL 保存章节、阅读深度、模式和比较模型；学习进度仅存本浏览器，禁用存储时仍可阅读。

[资料核验与比较口径](research/pretraining/source-audit.md) · [CPU 实验运行说明](examples/pretraining/README.md) · [CPU 实测报告](research/pretraining/experiment-report.md) · [实施计划](research/pretraining/implementation-plan.md) · [最终验收记录](research/pretraining/verification.md)

```sh
# 新专题的数据、来源、计算测试
node --test scripts/pretraining-*.test.mjs

# 重新打包实验下载文件（修改实验后运行）
python3 scripts/pretraining-package-experiments.py

# PDF 归档核验需要 PyMuPDF，安装和完整下载命令见资料核验报告。
# Python 实验依赖独立安装，见 examples/pretraining/README.md。
npm run build
```

浏览器验收脚本为 `scripts/pretraining-browser.js`，使用已有 Playwright CLI 的 `run-code` 运行，开发地址为 `http://127.0.0.1:5190`。覆盖 1440、1024、390 三种宽度与两种主题、20 章公式、八种计算、CSV、来源弹层、存储不可用及原七篇页面。截图与日志位于忽略提交的 `output/playwright/`。


### 重点团队训练工程

“训练工程全景”包含 151 个六层工程解释（约束、第一性原理、方法、实现、例子、取舍），431 条有出处的工程事实、57 个训练阶段和 63 项披露范围说明。总览表逐行切换具体模型，勾选 2–4 个团队后才进入比较；阅读路径使用显式证据引用，避免把报告顺序误当作来源映射。

默认紧凑布局压缩首屏、边距、字号与行距；工程正文 12px，桌面双栏，另可切换标准密度。原文证据检索按需加载逐页完整文本，支持中文工程术语别名和 PDF 页码跳转，机器抽取与人工解读分开标注。缓存搜索每 24 页让出主线程，切换查询或范围会取消旧扫描并隐藏旧结果。

[深化记录与验收](research/pretraining/deepening-verification.md) · [GLM/MiniMax/Kimi 来源核对](research/pretraining/focus-china-audit.md) · [DeepSeek/Qwen 来源核对](research/pretraining/focus-deepseek-qwen-audit.md) · [字节/OpenAI/Google 来源核对](research/pretraining/focus-global-audit.md)

```sh
# 新增来源离线核验（沿用已有 PyMuPDF 环境）
output/pretraining-sources/.venv/bin/python scripts/pretraining-focus-validate.py

# 修改 / 补充来源后，更新逐页检索索引
output/pretraining-sources/.venv/bin/python scripts/pretraining-evidence-index.py

# 原文检索 / 八团队档案 / 计算 / 比较的自动检查
node --test scripts/pretraining-*.test.mjs
```

新增各团队来源的重建脚本为 `scripts/pretraining-focus-china.py`、`scripts/pretraining-focus-global.py` 与 `scripts/pretraining-focus-deepseek-qwen.py`。下载与版本范围详见对应来源核对报告。新布局验收脚本为 `scripts/pretraining-focus-browser.js`，审查修复回归为 `scripts/pretraining-deepening-review.browser.js`。


### 预训练缺口复核与补提取

入口：`/topics/pretraining?mode=extraction`。复核 61 份固定来源，记录 315 条补提取明细：143 条全新提取、98 条细节扩展、68 条既有说明结构化、6 条旧值修正。比较器同步填补 74 个原空白字段、细化或修正 112 个已有字段，涉及 55 个模型版本。每条保留版本、阶段、范围、报告 / 推导性质、原文页码及此前覆盖位置，可按团队、工程问题与新增性质筛选和导出 CSV。

[补提取汇总](research/pretraining/extraction-audit/summary.md) · [GLM / MiniMax / Kimi](research/pretraining/extraction-audit/china.md) · [DeepSeek / Qwen](research/pretraining/extraction-audit/deepseek-qwen.md) · [字节 / OpenAI / Google](research/pretraining/extraction-audit/global.md) · [剩余字段](research/pretraining/extraction-audit/remaining-fields.csv)

`before.json` 与 `before-dossiers.json` 保存本轮起始快照。`node scripts/pretraining-extraction-audit.mjs` 重建逐字段前后值、分类统计与仍待核对的空项。没有填入值的字段不自动判成作者未披露；公开权重精度、系统小实验、SFT、RL 和服务配置各自标范围。

补提取交互验收脚本为 `scripts/pretraining-extraction.browser.js`。它检查八团队、四类已有覆盖、检索、CSV、PDF 指定页、字段更新记录，以及三种宽度和两种主题。


### 预训练课程与工程全景整合

原 20 章新增 47 节正文（其中入门 21 节），每章补因果解释、可算例子和真实配方；工程全景新增 24 个完整解释。全部 364 条审计明细已直接放入对应课程和工程阅读页，可筛选团队、中英文术语与推导。工程案例可回到相应章节，来源按钮跳转指定 PDF 页。相关原文仍缺的公开细节也在案例下方列出。

六组交互图表、18 个指标涵盖八团队容量/激活、全局 token 批与恒定批量更新估算、MiniMax-M2 的注意力与结构对照（PT/SFT 分列）、BAGEL 分阶段采样。另有五条长窗阶段图和四行多模态冻结矩阵。默认正文 12px，图表与案例沿用紧凑布局，可切标准密度。

本轮继续提取 Chinchilla、CLIP、SigLIP、SigLIP 2、Flamingo 的 45 条原文细节，并将4条显式预算推导接入课程。参数缺乏依据时保持空白；加速器时区分 GPU 和 TPU，不推算未公开的商业成本。

[整合覆盖报告](research/pretraining/integration/summary.md) · [追加原文审计](research/pretraining/integration/additional-extraction.md) · [本轮验收](research/pretraining/integration/verification.md)

```sh
node scripts/pretraining-integration-audit.mjs
node scripts/pretraining-extraction-audit.mjs
node --test scripts/pretraining-*.test.mjs
```

新浏览器检查：`scripts/pretraining-integration.browser.js`（20章、全部明细、图表交互、24组响应布局）与 `scripts/pretraining-integration-final.browser.js`（标签布局、紧凑/标准字号、剩余缺口与原页入口）。

### 五团队附录、原表和消融增量

2026-11-30 按覆盖报告复核 DeepSeek、GLM、MiniMax、Kimi、Qwen 的 33 份固定 PDF，共 1,123 页。相对起始快照新增 157 项细节、38 条实践收获、16 节课程解释与 15 组比较图（42 项指标）；逐篇细节共 569 项，实践收获共 300 条，比较图累计 21 组、60 项指标。训练工程全景和对应课程直接展示本轮增量，沿用 12px 紧凑正文。

逐篇卡片勾选“只看本轮附录补充”可读差量；“原文单元复核”展开表/图/章节的逐项决定、既有覆盖位置和 PDF 页码。共登记 700 个单元：197 个补充证据、109 个已有覆盖、394 个明确排除并说明理由。相同结论不因引用多个单元重复计数。对比选择器新增“附录 ·”选项，列出实际阶段、改变项、固定项和未控制变量，保留负面结果及小数精度。

本轮没有将全部发布排行榜、后训练案例或图示曲线转录成预训练结论；具体取舍和仍缺的公开证据逐篇列明。33 份重点来源的这轮复核不代表全部 114 份 PDF 的附录已穷尽。

[附录覆盖报告](research/pretraining/appendix-audit/summary.md) · [验收与去重记录](research/pretraining/appendix-audit/verification.md) · [DeepSeek](research/pretraining/appendix-audit/deepseek.md) · [Qwen](research/pretraining/appendix-audit/qwen.md) · [GLM / MiniMax / Kimi](research/pretraining/appendix-audit/china.md)

```sh
node scripts/pretraining-appendix-audit.mjs --require-complete
node scripts/pretraining-paper-coverage-audit.mjs --require-complete
node --test scripts/pretraining-*.test.mjs
```

专项浏览器检查为 `scripts/pretraining-appendices.browser.js`，遍历 33 份来源、全部本轮细节、15 张图的 42 项指标，以及三种宽度和两种主题。

### 其余论文的实验与工程增量

继续复核剩余 81 份固定 PDF（3,174 页）：基础、数据与系统 30 份，多模态与评测 28 份，其他团队报告 23 份。新增 211 项细节、82 条实践收获、23 节课程和 24 组原表对照（69 项指标）。累计 780 项逐篇细节、382 条收获、186 节课程、45 组比较图和 129 项指标；原 20 章与工程全景保留。

本轮 2,177 个原文单元中，291 个提供补充证据，429 个对应所列已有内容，1,457 个明确排除。已有覆盖只对照列明的局部机制或口径，不表示整张表的所有数值已提取；排除的榜单、曲线或案例保留实际理由。81 份来源均有台账，其中 GPT-5 系统卡未提供新的主预训练细节，未为凑数重复旧内容。此前 33 份台账保留，全部 114 份 PDF 现在都有逐单元增量复核记录。

“只看本轮附录补充”现在筛选本轮差量；首轮新增标为“首轮附录补充”。图表中的“本轮 ·”选项列出实验条件、未控制变量和指标方向。补入标签平滑的 PPL/BLEU 取舍、数据均衡失败、语音目标/teacher交互、统一模型能力回归、权重平均反例，以及并行、通信和部署成本边界；原文内部不一致保留说明。

已对照全部旧课程、工程解释、独立抽取和逐篇卡片去重。独立复核检查了 24 图、68 行、188 个非空数值格，删除两条与旧 Seed 工程主张重复的内容，并修正课程损失方向和审计错映射。来源总页数是范围统计，不宣称每页逐式精读或所有排行榜逐格转录；真实缺口和复核边界逐篇列明。

[本轮覆盖与剩余问题](research/pretraining/remaining-audit/summary.md) · [独立复核](research/pretraining/remaining-audit/review.md) · [验收](research/pretraining/remaining-audit/verification.md)

```sh
node scripts/pretraining-remaining-audit.mjs --require-complete
node scripts/pretraining-paper-coverage-audit.mjs --require-complete
node --test scripts/pretraining-*.test.mjs

# 生成本轮完整浏览器验收脚本（输出到 output/playwright/）
node scripts/pretraining-remaining-browser-build.mjs
```

浏览器模板为 `scripts/pretraining-remaining.browser.template.js`，覆盖 81 份来源、全部当前增量与新图指标、首轮保留、章节解释和三种宽度 / 两种主题。表图标题候选只是机器定位辅助，正式取舍以逐篇台账为准。

## 推理 Infra 学院

入口：`/topics/inference`。首页、顶栏和论文库均提供链接。以一次请求为主线的独立跨论文课程，覆盖计算、缓存、算子与精度、调度、分布式和生产服务，以及 MoE、长上下文与多模态。

- 40 章、240 个实质小节、80 个分步算例、80 道解析题、52 个术语；入门／原理／工程三层累积展开，每模块有综合任务。
- 18 个确定性交互实验，支持播放、暂停、单步、参数控制和状态图；区分教学模拟、推导和真实测量。
- 247 份固定版本论文 PDF、4,576 页按需全文索引、8 项官方版本资料。12 类官方 arXiv 检索各取前10条，9篇种子完整书目624条，744条候选逐条处理；这是一份有明确边界的检索快照。
- 课程与实验中的54组论文定位均有固定PDF物理页与原文片段核验，支持点击跳页。
- 工程手册按性能症状连接观测、机制、取舍、课程和实验；没有跨硬件混排的框架速度榜。
- 可下载 CPU 数值／调度实验与真实 Apple M4 结果。GPU 实战提供固定模型revision、Linux环境依赖锁、vLLM与SGLang同协议流式压测、可选TP和P/D示例；当前没有GPU运行成绩。
- 浏览器只本机保存学习进度。原文全文按需加载，论文PDF不进入JavaScript包；专题独立懒加载。

[课程与源码](src/pages/InferencePage.tsx) · [来源与检索审计](research/inference/source-audit.md) · [证据页码核验](research/inference/evidence-audit.md) · [CPU实验](examples/inference/README.md) · [GPU实践](examples/inference/gpu/README.md) · [CPU实测报告](research/inference/experiment-report.md) · [最终验收](research/inference/verification.md)

```sh
# 专题数据、数学、URL／导入与引用页码检查
node --test scripts/inference-*.test.mjs
# 标准库协议与下载包检查（不需要GPU）
python3 scripts/inference-benchmark.test.py
python3 scripts/inference-benchmark-http.test.py
python3 scripts/inference-launcher.test.py
python3 scripts/inference-package.test.py
# CPU实验依赖见 examples/inference/README.md
# 重新打包实验与GPU教程
python3 scripts/inference-package-experiments.py
# 已有PyMuPDF隔离环境（新环境安装见来源审计）
output/pretraining-sources/.venv/bin/python scripts/inference-sources.py --validate
output/pretraining-sources/.venv/bin/python scripts/inference-sources.test.py
output/pretraining-sources/.venv/bin/python scripts/inference-evidence.test.py --pdf
python3 scripts/inference-discovery.py --validate
npm run build
```

浏览器验收脚本为 `scripts/inference-browser.js`，通过仓库既有 Playwright CLI 的 `run-code` 运行。覆盖全部40章18实验、六模式、明暗主题及1440/1024/390宽度，以及原文搜索、PDF页定位、进度、JSON导入、CSV/ZIP下载、键盘焦点、无存储与旧页面。额外的 `inference-review.browser.js` 核对正文16px、时序可访问文本和全文命中页展开；`inference-playback.browser.js` 回归末帧暂停。截图和日志位于忽略提交的 `output/playwright/` 与 `.superpowers/inference/`。

## LLM Architecture Explorer

入口：`/topics/architecture`，完整技术目录：`/topics/architecture?mode=explorer`，模型版本库：`/topics/architecture?mode=zoo`。

- 用户169项开发清单逐项落地，分为11类。82个学习入口共享76个既有核心机制，87项新增独立演算；原80个核心组件完整保留，共167套机制实现。分词/专家容量/状态更新/多模态/精度/GPU通信各用真实教学计算。
- 每项具备存在原因、作用、通俗类比、深入原理、分步过程、可手算例子、收益与代价、使用场景、常见误解、先修内容和自测解析。播放、单步、历史seek、参数、悬浮/焦点/固定、全屏、公式/代码联动和张量数值使用共用能力。
- 新增浮点逐位编码与重建误差、BPE合并与Unigram路径、Token/Expert/Device派发桶、图像Patch、真实DFT音频频谱、流水线时间线、per-rank通信等专题画布。Self/Cross-Attention可直接编辑Q/K/V并观察真实权重。
- 94个模型/版本条目覆盖附件89行模型表；35个已有精读架构继续复用。模型页采用12类上下文视图，明确区分家族、版本与规格、Encoder/Decoder/SSM/RWKV和框架；公开证据不足的项明确标注。
- 保留29份已有固定官方配置，另有46份配置、53份模型卡和4份源码固定revision/SHA。新条目使用结构主题图与配置证据；已有35个保留论文式完整精读图和React Flow逐层网络，避免将主题图误称为真实全部层。
- 23组同步对比读取同一输入和一个时钟。原三维场景、论文归档、推理学院和预训练课程继续使用；六大学习中心提供统一入口。
- URL保存技术、模型条目、视图、筛选与搜索；进度存于浏览器，禁用存储不阻断学习。教学数值与真实配置分别标注；GPU性能为假设下的估算，PyTorch为可读教学片段。

```sh
node --test scripts/architecture-*.test.mjs
npm run build
# 更新原35模型配置快照（联网，会更新revision）：
python3 scripts/architecture-sources.py
```

[169项覆盖表](research/architecture/explorer/coverage.md) · [模型证据审计](research/architecture/explorer/model-audit.md) · [基础扩展来源](research/architecture/explorer/foundation-sources.md) · [系统扩展来源](research/architecture/explorer/systems-sources.md) · [当前验收](research/architecture/explorer/verification.md)


### 预训练逐篇关键细节与实践收获（2026-11-30）

现有114份PDF与17份官方参考资料均建立独立提炼条目：412项关键细节、262条实践收获。每条收获包含适用条件、执行办法、验证方式和边界；每份来源保留实际复核章节及剩余问题。数字为逐来源整理量，包含已讲内容的重新解释，与原364条审计记录不能直接相加，也不表示所有附录已穷尽。

内容直接接入原课程的“这一章涉及的论文，还能带走什么？”、工程全景的逐篇收获区和原文列表每项的展开卡。支持相关团队/内容检索、筛选此前无独立提取记录的来源、整组展开与折叠、指定页证据和返回原理章节。默认紧凑小字体；宽屏细节自动分栏，小屏顺序阅读。

[逐篇覆盖与剩余范围](research/pretraining/paper-coverage/summary.md) · [本轮验收](research/pretraining/paper-coverage/verification.md)

```sh
node scripts/pretraining-paper-coverage-audit.mjs --require-complete
node --test scripts/pretraining-paper-knowledge.test.mjs
```

浏览器验收脚本 `scripts/pretraining-paper-knowledge.browser.js` 逐一展开131个条目，并检查20章可达性、八团队、展开/折叠、检索、官方来源、指定页跳转及三宽度两主题。逐篇数据位于 `src/data/pretraining/paper-knowledge/`。

## 论文归档与 Git 提交

论文 PDF、下载的资料原文与自动生成的全文索引只保存在本地，已加入 `.gitignore`；课程代码、来源清单、证据定位、图表素材与模型配置继续提交。修改忽略规则不会删除本地论文。

新克隆的仓库不含这些归档文件。课程和计算演示可直接运行；本地 PDF 阅读、全文检索及依赖原文的核验需要先恢复对应资料。推理资料与预训练基础清单可用现有下载脚本重建；重点团队的增量资料另见 `scripts/pretraining-focus-*.py` 和对应核验报告：

```sh
# 在独立 Python 环境安装原文归档依赖
python3 -m venv output/paper-archive-venv
output/paper-archive-venv/bin/python -m pip install PyMuPDF

# 下载并生成本地归档；会访问原始来源并更新资料记录
output/paper-archive-venv/bin/python scripts/inference-sources.py
output/paper-archive-venv/bin/python scripts/pretraining-sources.py
```

其他论文的恢复入口及版本范围见对应 `research/` 资料核验报告。原文及全文索引不会随后续 `git add -A` 加入提交。
