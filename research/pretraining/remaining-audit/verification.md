# 其余论文增量验收

日期：2026-11-30。用户授权继续沿用覆盖报告，补其余论文、实验和工程细节，去重接入原课程与比较。固定范围为剩余81份PDF、3,174页；首轮33份、1,123页的审计保留。来源总页数是清单规模，不表示每页每式都经过人工精读。

## 实际增量

| 范围 | 论文 | 新细节 | 新收获 | 新图 | 新课程节 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 基础、数据、系统及补充报告 | 30 | 53 | 29 | 8 | 8 |
| 多模态及评测 | 28 | 65 | 28 | 8 | 8 |
| 其他团队报告 | 23 | 93 | 25 | 8 | 7 |
| 合计 | 81 | 211 | 82 | 24 | 23 |

新图包含69项指标。累计逐篇知识780项细节、382条收获；20章课程186节；45组比较图、129项指标。原151个工程解释、431条事实、364条独立抽取记录、1,091个配方字段不与本轮知识增量混算。新内容直接接入原课程、工程全景逐篇知识及比较组件，未另建重复论文卡。

本轮2,177个审查单元中291个提供新增证据、429个对应已有局部内容、1,457个明确排除。单元包括具体表图、相关正文/附录及旧内容锚点，可有多个单元支持同一结论；自动标题含交叉引用或邻栏文字，不能将单元数当作不同完整原表总数，更不能当作逐格抽取量。所有114份PDF均已有台账，官方17份参考的原知识保持。

## 去重与原文边界

`before.json`冻结本轮开始时569条细节、300条收获，以及全部旧课程、比较图、工程解释和抽取记录；不随报告重建覆盖。三组清单互不重叠，与首轮33份互补。

精确重复由合并器拒绝。4字片段相似检查跨旧论文卡、抽取、工程解释及课程，最终无阈值以上候选；这不等于语义去重已可自动完成。独立人工复核另外识别并删除两条纯语义重复：Seed1.5-VL局部缩放解释已由`seed-capability-curves`覆盖；Seed1.5-Thinking流式快照、FP8及范围补偿已由`seed-thinking-srs`覆盖。关联单元改为已有覆盖，未凑数添加替代条目。

全部已有覆盖引用均能解析到本源快照的原ID或实际主题（允许`sourceId / topic`格式）。人工核对进一步修正了引用虽存在、内容却不对应的映射：Attention图2、BERT图2、RoFormer图2、DCLM表4、GPT4o表11、GPT5表1、FA2图1、Megatron-scaling图3改为明确排除；GPT3表2.1换成真实批量/学习率引用。FineWeb两套MinHash曲线与DoReMi流程图明确哪些局部已覆盖、哪些数值未提取；其他正式表图也不再暗示整图整表穷尽。

GPT-5系统卡复核后没有新增主预训练细节，保留零增量及公开边界。没有为满足计数编造未知配方，也未将后训练或服务配置追溯成历史预训练配方。个别来源复核后没有新增未决问题，可保留空`remainingQuestions`，但已排除/延后范围仍必须在有具体理由的单元台账与coverageNote中列明；不为满足旧测试捏造“未公开”问题。

## 重要核对与修正

- Transformer标签平滑：不平滑的wordpiece PPL/BLEU为4.67/25.3，0.1时4.92/25.8；PPL越低越好、BLEU越高越好。保留newstest2013、100K步、无checkpoint平均及不可与逐词PPL混比的条件。
- SentencePiece表2的216.2/5.9秒复算约36.6倍，与正文“约380倍”不一致；明确以表值展示，不悄悄沿用正文倍数。
- OLMo2表14保留mix E的GSM*60.5→43.0，不能因其他列提高或caption概括而抹去反例。OLMo3特殊token导致49.43→0的例子注明主要为答案解析影响。
- Switch初始化图把原负logPPL透明取反为正logPPL3.60/2.72，方向改为lower；图注和row note披露计算，逐篇细节保留原负数。原表标准差不变。避免将负数塞入既有非负柱图或`log(1+x)`。
- 修正路由课例中“loss下降表示失败”的反向逻辑，改为丢弃率减少但验证质量未改善，并将次选专家破坏关联明确为作者猜测。
- 真正派生条目保留SentencePiece速度比和CAD几何校验的显式计算式；原文报告的拟合预测与机制说明各按reported/mechanism标注。

独立复核通读三包211条新细节与23节课程，核对所有24张新图、68行、188个非空指标格，按风险回到原文检查阶段、分母、条件与去重；约50个基础正式表图旧覆盖做主题级核对。最终无未处理的P1/P2发现。实际检查范围与未做的逐题/逐格工作见[独立复核](review.md)。

## 自动与浏览器验收

- `node --test scripts/pretraining-*.test.mjs`：65/65通过。覆盖不可变合并、原内容恰好保留一次、81份范围、证据页、当前/累计区分、图表条件与指标、方向和推导，以及Seed语义去重/错映射/课程逻辑回归。日志：`output/pretraining-remaining-tests.log`。首次失败与修正验证日志在`output/pretraining-remaining-*-red.log`及对应green日志保留。
- `node scripts/pretraining-remaining-audit.mjs --require-complete`：81/81，无缺失或多余来源，旧引用待复核数0；逐篇与全局覆盖报告已重建。
- `node scripts/pretraining-paper-coverage-audit.mjs --require-complete`：114份PDF与17份官方参考均有知识条目，114份PDF均有单元台账。该完成检查不代表全文全部细节穷尽。
- 预训练页面传递依赖范围TypeScript检查通过（`output/pretraining-remaining.tsconfig.json`，继承仓库严格配置）；完整工作区TypeScript最终也通过。日志分别为`output/pretraining-remaining-types.log`和`output/pretraining-remaining-workspace-types.log`。
- `npm run build -- --outDir output/pretraining-remaining-root-dist`退出0，完整应用构建成功。使用独占输出目录避免其他聊天同时写dist；最终日志`output/pretraining-remaining-build.log`。Vite仍提示大chunk，预训练chunk约3.49MB、gzip约955kB；未伪装为无警告。中途的架构并行编辑类型错误未由本任务修改，最终构建时已消除。

本轮浏览器模板经`node scripts/pretraining-remaining-browser-build.mjs`从实际清单生成后，在既有Playwright CLI执行：

```json
{"papers":81,"newDetails":211,"unitDecisions":2177,"charts":24,"metrics":69,"currentOnly":true,"oldRoundRetained":true,"sourcePage":true,"responsiveCases":6,"lessonSections":23,"errors":[]}
```

逐一展开81份来源、全部211项新细节和2,177条台账；检查本轮筛选、首轮内容与标签保留、指定PDF页、24图的69指标、四类实验条件、全部23节课程。三种宽度1440/1024/390与明暗主题无根页面横向溢出，正文仍为12px。日志：`output/playwright/pretraining-remaining-check.log`。

原完整页面回归使用`scripts/pretraining-browser.js`，另记录42组响应布局、20章、8实验及错误检查，日志`output/playwright/pretraining-remaining-regression.log`。已人工查看桌面课程、手机新增课节及PPL原表对照截图，确认紧凑双栏/单栏、补充标签、数字精度、条件区与来源入口可读：`output/playwright/pretraining-remaining-course.png`、`pretraining-remaining-mobile.png`、`pretraining-remaining-chart.png`。

分册：[基础/数据/系统](foundations.md)、[多模态/评测](multimodal.md)、[其他团队](global.md)。[本轮覆盖报告](summary.md)与[首轮报告](../appendix-audit/summary.md)分别保留，不把历史首轮的569条结果改写成本轮累计量。
