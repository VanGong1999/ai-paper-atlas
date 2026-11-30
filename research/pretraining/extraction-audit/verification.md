# 补提取验收记录

日期：2026-11-29。基线为本目录 before.json 和 before-dossiers.json；原始 81 个模型记录保持不变，比较时应用有依据的补丁。此次没有新增或更换 PDF。

## 内容与比较

- 实际审计 61 份来源，315 条细节：143 全新、98 扩展、68 原有内容结构化、6 修正。
- 55 个版本补齐 74 个空白字段（73 原文报告、1 显式推导），细化 / 修正 112 个字段。比较字段总量 1,005→1,079。
- 所有细节有版本与阶段范围、原文定位；非全新内容注明此前位置。覆盖记录关联所有 315 条记录；残余缺口另列，空白不自动判定为未披露。
- 独立审查抽查八团队高风险参数、阶段和计量口径，发现并修正 Gemma 3 RoPE 时点混淆、GLM-5 LR 新增性质、PaLM 末步已有覆盖。不是对全部 315 条的第二遍人工逐条复核。Qwen2-Audio 图 3 的训练小时数由提取阶段直接查看栅格图核实。
- 根线程同步修正工程档案中的 BAGEL 条件掩码适用任务，以及 PaLM 语料一轮与评测检查点差别。

## 自动检查

- `node --test scripts/pretraining-*.test.mjs`：38/38 通过。覆盖补丁不可变性、目标和重复字段保护、来源与页码边界、原始快照一致性、记录覆盖、既有事实分类，以及关键训练 / 评测 / 模态边界。
- 本轮预训练及既有已接入模块 TypeScript 范围检查通过；临时配置位于忽略提交的 output/pretraining-tsconfig.json，仅排除同时在编写的 inference 目录。
- Vite 根路径及 `/ai-paper-atlas/` 子路径构建通过；根路径产物保留在 dist，子路径验收产物位于 output/pretraining-subpath-dist。
- `git diff --check` 通过。

## 浏览器

- `scripts/pretraining-extraction.browser.js`：3 种宽度 × 2 主题共 6 组无根页面溢出；8 团队、4 种已有覆盖分类、搜索与空结果、原文指定页、更新前后值、审计范围和筛选后 CSV 通过；无 pageerror。
- 导出的 GPT-3 明细有 16 条、12 列，所有行列数一致且模型符合筛选。
- `scripts/pretraining-browser.js`：7 模式 × 3 宽度 × 2 主题 = 42 组，20 章、8 实验、比较与导出、来源弹层、受限存储及既有页面回归通过；无 pageerror。
- 直接检查新增明细页截图，保留紧凑布局，表格在小屏自身横向滚动。
- 日志和截图位于 output/playwright/pretraining-extraction-*；Node 日志为 output/pretraining-extraction-focused-tests.log。

## 全仓检查边界

全仓 `npx tsc --noEmit` 仍因工作区同时在编写的 `src/components/inference/LabWorkbench.tsx` 导入尚不存在的 `src/data/inference/math` 而失败，并产生关联隐式 any 错误。全仓测试在该并行写入期间为 137/139，失败项均位于 inference 内容或计算测试。本轮没有修改这些文件或其测试，不能将有范围的检查描述成全仓通过。

公开资料仍缺的生产批量、完整优化器、设备、卡时或数据比例见 summary.md 和 remaining-fields.csv；卡时容量、系统对照、开放权重 dtype、SFT、RL 与生产预训练分别标口径。
