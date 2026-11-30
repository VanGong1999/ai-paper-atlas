# 训练工程补提取整合

新增模块：`src/data/pretraining/integration/engineering-additions.ts`，导出 `engineeringAdditions: Partial<Record<OrganizationId, EngineeringClaim[]>>`。仅增加内容，不修改档案聚合、样式或依赖。

## 覆盖与写法

共 24 条新解释，每团队 3 条；每条完整提供约束、原理、机制、实现、算例、代价六层，并有带证据和阶段范围的事实表，共 42 条 fact。所有六层均超过 20 字；ID 统一使用 `integrated-<org>-` 前缀。覆盖数据、架构与目标、优化与调度、分布式与通信、精度与内核、稳定与恢复、长上下文与多模态、评估与成本八个领域。

| 团队 | 本轮补入的解释 |
| --- | --- |
| DeepSeek | LLM 原地交叉熵的存储生命周期；V4 BF16 梯度传输与 FP32 本地求和；V4 三类确定性归约 |
| GLM | 130B 累计样本钟、更新步与微批的关系；FP32 softmax 与动态 loss scale 分工；加载器种子和 PP 标签配对恢复 |
| MiniMax | Text-01 扩窗分桶与分期预算；VL-01 图文对/token/偏好对分账；M2.5 发布量化的模块例外 |
| Kimi | K2.5 动态加载与可重放 worker 状态；Moonlight 无 MTP 与 RMSNorm γ 衰减；K2.5 融合时机/比例共同变化的对照范围 |
| Qwen | Qwen2 双阈值 LCS 与表 15 的不同审计规则；2.5-VL 到 3-VL 坐标单位变化；2-Audio 小时、编码位置与目标 token 的关系 |
| 字节 | Seed1.5-VL 固定 token 长尾重采样的得失；BAGEL 流匹配时间与训练步分开；Seed-ViT 样本份额与 token 份额分账 |
| OpenAI | GPT-3 质量分到概率保留；GPT-4 条件筛题、六桶与图示 23 题；GPT-4o 图像指纹跨来源过滤 |
| Google | PaLM 2 等 FLOPs 的独立余弦终点；验证 loss 与下游最优错位；Gemini 1.0 Ultra 的 HumanEval 包装格式污染对照 |

已有档案通常概述一个机制；新增条目解释此前缺少的接口或计量关系，例如“FP8/FP32”进一步拆成计算、传输、缓存和求和，“恢复”进一步拆成参数、加载器与确定性算序。教学算例均显式标记，不冒充生产测量。

## 原文核对与来源边界

直接核对本地冻结全文的相应页，未以网页动态版本替换冻结版本。页码有效性由模块脚本逐项检查。Qwen2-Audio 图 3 的柱内数字无法由文本抽取读出，另将冻结 PDF 第 4 页渲染后目视确认：Speech 370k、Sound 10k、Music 140k 小时。

- GLM-130B 表 11 的 `lr_decay_samples` 是配置，不是最终训练量；图 21 的种子故障是开发经历，不写成最终生产持续故障。FP16 保留 FP32 attention softmax 例外；BF16 多约 15% 显存限于当时实现。
- MiniMax-Text-01 三段扩窗 300B+32B+26B=358B 是扩窗阶段推导合计；VL-01 摘要 512B 与逐阶段细项不擅自统一。M2.5 原始冻结 `minimax-m25-config.txt` 明确 FP8 块和排除模块，仅归发布制品，不写成主训精度。
- K2.5 表 1 的三个融合设置同时改变引入点与视觉:文本比例；虽匹配总预算，也不能拆出单变量贡献，更不能当生产图文配比。
- Qwen2 LCS 相对阈值分母是两文本较短长度。长训练文档完整含有一道短题仍可触发，不能误解为长文一律豁免。表 15 的 13-gram 标记与预训双阈值规则分开。
- Seed-ViT 表 2 在冻结 PDF 第 6 页，语言端表 4 在第 13 页。BAGEL 表 3 第 10 页与冻结 `bagel-model-code.txt` 的 forward 共同支持时间映射和速度目标；不将其推作推理解码步数。
- GPT-4 图 2 是第三容易桶的 23 题。正文还预测其他五桶，并提到最容易桶低于预测；不写成“只预测 23 题”或“整套 HumanEval 均同样准确”。
- PaLM 2 的 9.50B/16.1B 是 10²² FLOPs 缩放研究模型，非发布版参数；Gemini 1.5 报告中的 74.4%→89.0% 属于对 Gemini 1.0 Ultra 刻意加入测试题的续训实验，非代际正常增益。

新条目涉及的 sourceId（供根任务更新各档案 sources）：`deepseek-llm`、`deepseek-v4`、`glm-130b-paper`、`minimax-01-paper`、`minimax-m25-config`、`kimi-k25-paper`、`moonlight-muon`、`qwen2`、`qwen25-vl`、`qwen3-vl`、`qwen2-audio`、`seed15vl`、`bagel-model-code`、`bagel`、`gpt3`、`gpt4`、`gpt4o`、`palm2`、`gemini15`。

## 旧档案建议同步修正

以下未在本子任务修改，交根任务合并时处理：

1. `glm-deepnorm-egs` 的 implementation 只写 FP16 前后向，应补“attention softmax FP32”；其 DeepNorm 公式目前写 `√(2N)`，应回看论文层数缩放定义，避免与新提取的具体初始化矩阵缩放混用。
2. `glm-5-mla-split` 的“192→256”应持续标作表 1 筛选变体。生产配置另按表 10 分开列 QK=192、V=256；正文 80 层与分项 3 dense+75 MoE、另 1 MTP 的矛盾需保留两处口径。
3. `openai-gpt4-predictable-scaling` 当前 fact 已称 23 题是图示子集，新解释进一步补六桶筛选。若合并展示时提炼短摘要，不要丢掉这一范围。
4. Moonlight 旧 `kimi-muon-spectral` 的若干 locator 写 §2.4/§2.5；本轮核对的形状 RMS、五次 NS 与混合更新分别在 §2.1–2.3/Other Hyper-parameters，宜随最终证据审计复核旧 locator。

## 验证

- `npx tsc --noEmit` 通过。
- 运行时转译加载模块确认：24 个唯一 ID、每团队 3 条、42 个 facts、八领域齐全；六层无短于 20 字；所有带页码引用均存在于对应 text-index。
- 两个非 PDF 来源均读取冻结文本核对；未新增依赖或更改档案聚合。
