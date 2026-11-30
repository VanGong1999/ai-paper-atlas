# 五团队附录增量验收

日期：2026-11-30。范围为已归档的 DeepSeek 11 份、Qwen 10 份、GLM / MiniMax / Kimi 12 份固定 PDF，共 33 份、1,123 页。本轮使用本地原文、逐页文本及必要的 PDF 裁片复核；版本、文件与页码沿用来源清单。没有新增来源文件或依赖。

## 内容与整合

| 项目 | 本轮增量 | 当前结果 |
| --- | ---: | ---: |
| 逐篇细节 | 157 | 569（原 412） |
| 可迁移实践收获 | 38 | 300（原 262） |
| 课程段落 | 16 | 163（原 147，仍为 20 章） |
| 横向比较图 | 15 | 21（原 6） |
| 比较指标 | 42 | 60（原 18） |
| 表 / 图 / 章节审查单元 | 700 | 197 补充证据、109 已有覆盖、394 明确排除 |

一个结论可引用多个审查单元，197 个补充证据单元不等于 197 条新细节。151 个原工程解释、431 条事实、364 条独立抽取记录和 1,091 个配方字段未以研究实验配置充数；新内容接入原课程、训练工程全景的逐篇知识与比较图。

每条新细节保留增量意义、此前覆盖与来源页码。每张新图注明阶段、改变项、固定项、未控制变量；图中保留负面结果，并显示方向、单位和足够小数位。后训练及推理测量有独立阶段标签，不能作为预训练的单因素收益。

原逐篇知识由起始快照做不可变合并，精确重复及重复来源 / ID 会报错。跨逐篇知识、独立抽取、工程解释和旧课程进行相似内容检查；最终仅 Engram 匹配预算条件有一个候选，新增的是验证损失、40B 容量与 HumanEval 反向结果，旧预算只作必要条件。语义审查另外删除或替换了四项重复内容，包括已讲过的 K2.5 融合先降后恢复曲线、M1 分层衰减和 K3 既有解释。旧数值作为新对照基线时不计新增。

页面提供“只看本轮附录补充”；单篇的“原文单元复核”列出三种判定、理由、此前覆盖和 PDF 页码。默认沿用 12px 正文与紧凑布局，没有另建重复论文卡。

## 原文独立复核

独立复核检查新增 15 张图的 47 个配置行、42 项指标及相应来源，抽查新增课程、证据页与语义去重。修正并再次核对：

- DeepSeekMoE 的 Pile 数值为测试集交叉熵，原先的“验证损失”标签已改正；专家容量不当作端到端成本。
- GLM 填空论文图 3 的情感模板与 verbalizer 原未收录，现标新增并补 PDF p.4；GLM-5 图 6 旧覆盖改指实际的 SFT 对照主题。
- GLM-130B 图 21 不再整体宣称被加载器记录覆盖；补 p.54 的 GAU 早期收敛更快、微调后 SuperGLUE 更差的定性反例。p.41 表 16 双向 / 单向可见性的生成读数另列适用条件。
- Kimi-K3 原有 E/R 冗余专家上界没有重算新发现；保留的新内容为 p.46 Theorem 2 的下界构造和紧性条件：rank 0 所有专家为零，token 在其余 R−1 个 rank 间均匀路由，至少需导入 ⌈E(R−1)/R²⌉ 个专家。未把此有限 R 下界写成与 E/R 完全相等。
- K3 分位数课程改为解释局部分位数丢失顺序 / 桶计数信息，不能恢复全局分位；不再错误归因为等量 rank 的权重改变。

这是对固定来源相关正文、表图及附录的增量复核，不等于每一张表的每一单元都已转录。后训练排行榜、提示样本、作者表、无原始数值的曲线和重复结果逐项注明取舍；没有通过曲线像素猜测数据。各篇剩余证据问题保留在 [覆盖报告](summary.md) 与页面中。全部 114 份 PDF 的附录也不在本轮 33 份范围内。

## 自动检查

`node --experimental-strip-types --experimental-specifier-resolution=node --test scripts/pretraining-*.test.mjs`：57 / 57 通过，无失败。新增测试检查不可变合并、防重、全部 33 份来源及页码、审查单元与引用、图表范围与数值精度、关键原文修正和语义去重回归。日志：`output/pretraining-appendices-tests.log`。

`node scripts/pretraining-appendix-audit.mjs --require-complete`：33 / 33，无缺失；输出本轮覆盖与相似候选。`node scripts/pretraining-paper-coverage-audit.mjs --require-complete`：114 份论文与 17 份官方资料均有逐篇知识条目；569 细节、300 收获。后者的“无缺失”只表示有条目，不表示已穷尽原文。

工作区 TypeScript 检查通过。完整应用根路径构建使用 `npm run build -- --outDir output/pretraining-appendices-root-dist`，退出码 0；日志 `output/pretraining-appendices-build.log`。使用独占输出目录避免其他聊天同时写 `dist` 的目录冲突。Vite 仍有大 chunk 提示，未作为失败隐去。

子路径构建使用 `VITE_BASE=/ai-paper-atlas/ npx vite build --outDir output/pretraining-appendices-subpath-dist`，退出码 0；日志 `output/pretraining-appendices-subpath-build.log`。

## 浏览器与视觉检查

`scripts/pretraining-appendices.browser.js` 在既有 Playwright CLI 会话执行：

```json
{"papers":33,"newDetails":157,"charts":15,"metrics":42,"unitDecisions":700,"conditions":true,"latestFilter":true,"sourcePage":true,"responsiveCases":6,"errors":[]}
```

逐一展开所有来源与审查台账，验证仅显示本轮增量、原 PDF 指定页入口、全部新图 / 指标、四类实验条件。1440 / 1024 / 390 宽度及明暗主题没有根页面横向溢出。日志：`output/playwright/pretraining-appendices-check.log`。

原 `scripts/pretraining-browser.js` 回归结果：42 组响应布局、20 章、8 个实验，页面错误为零。日志：`output/playwright/pretraining-appendices-regression.log`。

已查看桌面与手机截图，确认密集卡片、补充标记、原文入口与课程正文可读。截图：`output/playwright/pretraining-appendices-course.png`、`output/playwright/pretraining-appendices-mobile.png`。

复核分册：[DeepSeek](deepseek.md)、[Qwen](qwen.md)、[GLM / MiniMax / Kimi](china.md)。起始完整内容快照保存在 `before.json`，不随报告重建覆盖。
