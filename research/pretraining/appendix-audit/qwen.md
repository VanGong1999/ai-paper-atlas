# Qwen 原表与附录复核

10 份本地报告共 300 个 PDF 文件页。逐一登记 152 张编号表、35 幅编号图和 39 个方法或附录章节，共 226 个复核单元。逐页定位使用 PDF 文件页码。

对照起始快照中的 412 项逐篇细节、364 条抽取记录、151 条证据主张、147 个课程段落及 6 张比较图。已有数值只作选取新对照时的基线；发布规格、预训练、指令微调与推理测量分别记录。此次 Qwen 补充 49 项细节、15 条实践收获、5 个数值对照与 6 个课程段落。

| 报告 | PDF 页数 | 新细节 | 实践收获 | 补充证据单元 | 已有覆盖 | 留原文 |
|---|---:|---:|---:|---:|---:|---:|
| [Qwen](../../../public/article/pretraining/2309.16609v1.pdf) | 59 | 5 | 2 | 11 | 2 | 14 |
| [Qwen2](../../../public/article/pretraining/2407.10671v4.pdf) | 26 | 4 | 1 | 4 | 1 | 13 |
| [Qwen2.5](../../../public/article/pretraining/2412.15115v2.pdf) | 26 | 5 | 1 | 6 | 2 | 14 |
| [Qwen3](../../../public/article/pretraining/2505.09388v1.pdf) | 35 | 6 | 2 | 9 | 4 | 30 |
| [Qwen2-Audio](../../../public/article/pretraining/2407.10759v1.pdf) | 16 | 4 | 1 | 3 | 2 | 8 |
| [Qwen2.5-VL](../../../public/article/pretraining/2502.13923v1.pdf) | 23 | 4 | 2 | 4 | 3 | 6 |
| [Qwen3-VL](../../../public/article/pretraining/2511.21631v2.pdf) | 42 | 6 | 2 | 7 | 3 | 20 |
| [Qwen2.5-Omni](../../../public/article/pretraining/2503.20215v1.pdf) | 20 | 4 | 1 | 5 | 2 | 8 |
| [Qwen3-Omni](../../../public/article/pretraining/2509.17765v1.pdf) | 25 | 5 | 2 | 8 | 2 | 14 |
| [Qwen3.5-Omni](../../../public/article/pretraining/2604.15804v2.pdf) | 28 | 6 | 1 | 8 | 2 | 11 |

表中“留原文”表示已检查该单元，并在下文给出未转录该结果的理由。不同状态的数量统计以表、图和章节为单位，同一新结论可以引用多个单元。

## Qwen

核对第 4–20 页的基座、专用模型与工具实验，附录 A.1–A.3（第 36–59 页）及图 1–5、表 1–17。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 模型谱系 · p.3](../../../public/article/pretraining/2309.16609v1.pdf#page=3) | 留原文 | 该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。 |
| [图 2 · 发布基座综合表现 · p.5](../../../public/article/pretraining/2309.16609v1.pdf#page=5) | 留原文 | 该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。 |
| [图 3 · 多语言压缩率 · p.6](../../../public/article/pretraining/2309.16609v1.pdf#page=6) | 已有 | 分词成本已有课程条目，图未控制语料外推。 原条目 qwen-tokenizer-spending。 |
| [表 1 · 主训练结构和更新参数 · p.7](../../../public/article/pretraining/2309.16609v1.pdf#page=7) | 已有 | 初代批量和优化器已有课程锚点。 原条目 qwen-early-optimization。 |
| [表 2 · 基座综合成绩 · p.8](../../../public/article/pretraining/2309.16609v1.pdf#page=8) | 留原文 | OpenCompass/发布结果混合取强基线。提示条件已在附录 A.2.1 登记，完整排名留在原表。 |
| [表 3 · 推理外推组合 · p.9](../../../public/article/pretraining/2309.16609v1.pdf#page=9) | 补充 | 同一 7B 基座逐项叠加外推开关。 原条目 audit-dsq-q1-context-inference-control。 |
| [表 4 · 偏好预训练与奖励模型 · p.11](../../../public/article/pretraining/2309.16609v1.pdf#page=11) | 留原文 | 偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。 |
| [表 5 · 对齐后问答 · p.12](../../../public/article/pretraining/2309.16609v1.pdf#page=12) | 留原文 | 偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。 |
| [图 4 · 对话偏好人工比较 · p.13](../../../public/article/pretraining/2309.16609v1.pdf#page=13) | 留原文 | 偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。 |
| [表 6 · 中文工具调用 · p.13](../../../public/article/pretraining/2309.16609v1.pdf#page=13) | 留原文 | 此表考查工具选择/格式；课程此次选有明确判分器的解释器表 7、8 及附录 A.3。 |
| [表 7 · 工具代码可执行性 · p.14](../../../public/article/pretraining/2309.16609v1.pdf#page=14) | 补充 | 执行成功和满足可视化请求分别打分。 |
| [表 8 · 工具最终回答正确性 · p.14](../../../public/article/pretraining/2309.16609v1.pdf#page=14) | 补充 | 执行成功和满足可视化请求分别打分。 |
| [表 9 · Hugging Face Agent · p.15](../../../public/article/pretraining/2309.16609v1.pdf#page=15) | 留原文 | 此表考查工具选择/格式；课程此次选有明确判分器的解释器表 7、8 及附录 A.3。 |
| [§4.1 · 代码继续预训练 · p.17](../../../public/article/pretraining/2309.16609v1.pdf#page=17) | 补充 | 代码继续预训练的 90B token 和分尺寸学习率。 |
| [表 10 · 代码 pass@1 · p.18](../../../public/article/pretraining/2309.16609v1.pdf#page=18) | 留原文 | 代码发布版或外部模型的 pass@1。训练条件由 §4.1 单列，表内未给同权重、同查询下的配方开关。 |
| [表 11 · 多语代码生成 · p.19](../../../public/article/pretraining/2309.16609v1.pdf#page=19) | 留原文 | 代码发布版或外部模型的 pass@1。训练条件由 §4.1 单列，表内未给同权重、同查询下的配方开关。 |
| [表 12 · 数学专用模型 · p.19](../../../public/article/pretraining/2309.16609v1.pdf#page=19) | 留原文 | 数学专用聊天模型的终点评分，混有提示及工具差别；第 5 节直接做数学 SFT，没有可分出的数学 CPT。 |
| [附录 A.1.1 · 对话数据格式 · p.36](../../../public/article/pretraining/2309.16609v1.pdf#page=36) | 补充 | ChatML 角色边界来自对齐阶段的专用符号。 |
| [附录 A.2.1 · 自动评估的 shot 数与基线来源 · p.36](../../../public/article/pretraining/2309.16609v1.pdf#page=36) | 补充 | 附录考试表的示例数与基线来源。 |
| [表 13 · MMLU 分科 · p.37](../../../public/article/pretraining/2309.16609v1.pdf#page=37) | 补充 | 附录考试表的示例数与基线来源。 |
| [表 14 · C-Eval 分科 · p.37](../../../public/article/pretraining/2309.16609v1.pdf#page=37) | 补充 | 附录考试表的示例数与基线来源。 |
| [表 15 · 其他考试集 · p.38](../../../public/article/pretraining/2309.16609v1.pdf#page=38) | 补充 | 附录考试表的示例数与基线来源。 |
| [表 16 · 知识与理解任务 · p.39](../../../public/article/pretraining/2309.16609v1.pdf#page=39) | 留原文 | OpenCompass 的知识/自然推理细目。A.2.1 已说明不同任务的 shot 和基线选取；题级得分留原表。 |
| [表 17 · 自然语言推理 · p.39](../../../public/article/pretraining/2309.16609v1.pdf#page=39) | 留原文 | OpenCompass 的知识/自然推理细目。A.2.1 已说明不同任务的 shot 和基线选取；题级得分留原表。 |
| [附录 A.2.2 · 人工评估及逐例 Elo · p.40](../../../public/article/pretraining/2309.16609v1.pdf#page=40) | 留原文 | 第 40–58 页给中文题及英译、各系统回答和评级，未构成训练对照。 |
| [附录 A.3 · 解释器分析 · p.58](../../../public/article/pretraining/2309.16609v1.pdf#page=58) | 补充 | 执行成功和满足可视化请求分别打分。 |
| [图 5 · 工具读取 CSV 的案例 · p.59](../../../public/article/pretraining/2309.16609v1.pdf#page=59) | 补充 | 执行成功和满足可视化请求分别打分。 |

未分别披露代码继续预训练的语言配比、各模型实际更新次数及其独立通用能力保留对照。

## Qwen2

复核第 3–20 页的训练、长窗与污染分析，包括图 1 和表 1–15。第 21–26 页为文献。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [表 1 · 稠密与稀疏配置 · p.5](../../../public/article/pretraining/2407.10671v4.pdf#page=5) | 已有 | 已有稠密转专家结构与随机重置比例。 原条目 qwen-upcycling-experts。 |
| [§3.1 · 预训练数据来源与多任务指令 · p.6](../../../public/article/pretraining/2407.10671v4.pdf#page=6) | 补充 | 基础预训练也混入多任务指令。 |
| [§4.2 · 监督微调的步长与长度 · p.8](../../../public/article/pretraining/2407.10671v4.pdf#page=8) | 补充 | 指令微调有一套单独的更新配置。 |
| [表 2 · 70B 级基座 · p.9](../../../public/article/pretraining/2407.10671v4.pdf#page=9) | 留原文 | 报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。 |
| [表 3 · 中型基座 · p.10](../../../public/article/pretraining/2407.10671v4.pdf#page=10) | 留原文 | 报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。 |
| [表 4 · 7B 级基座 · p.11](../../../public/article/pretraining/2407.10671v4.pdf#page=11) | 留原文 | 报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。 |
| [表 5 · 小型基座 · p.12](../../../public/article/pretraining/2407.10671v4.pdf#page=12) | 留原文 | 报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。 |
| [表 6 · 70B 级指令模型 · p.13](../../../public/article/pretraining/2407.10671v4.pdf#page=13) | 留原文 | 按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。 |
| [表 7 · 中型指令模型 · p.14](../../../public/article/pretraining/2407.10671v4.pdf#page=14) | 留原文 | 按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。 |
| [表 8 · 7B 级指令模型 · p.15](../../../public/article/pretraining/2407.10671v4.pdf#page=15) | 留原文 | 按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。 |
| [表 9 · 小型指令模型 · p.15](../../../public/article/pretraining/2407.10671v4.pdf#page=15) | 留原文 | 按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。 |
| [表 10 · 内部中文自动评估 · p.16](../../../public/article/pretraining/2407.10671v4.pdf#page=16) | 留原文 | 中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。 |
| [表 11 · 内部英文自动评估 · p.16](../../../public/article/pretraining/2407.10671v4.pdf#page=16) | 留原文 | 中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。 |
| [图 1 · 单针按深度与长度测试 · p.17](../../../public/article/pretraining/2407.10671v4.pdf#page=17) | 留原文 | 热力图测单事实检索；独立任务的精确结果见表 12。 |
| [表 12 · 长度分层与推理外推 · p.17](../../../public/article/pretraining/2407.10671v4.pdf#page=17) | 补充 | 7B 长窗检索与问答对外推配置的反应不同。 |
| [表 13 · 多语人工评分 · p.18](../../../public/article/pretraining/2407.10671v4.pdf#page=18) | 留原文 | 中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。 |
| [表 14 · 安全评估 · p.19](../../../public/article/pretraining/2407.10671v4.pdf#page=19) | 留原文 | 安全评估仅报告各类有害回答比例，缺少同一基座开关训练措施的配对试验。 |
| [表 15 · 严格重叠测试子集 · p.19](../../../public/article/pretraining/2407.10671v4.pdf#page=19) | 补充 | 严格匹配后 HumanEval 的题集发生明显变化。 |

严格过滤会改变测试集构成；表 15 没有逐条标记、各子集的难度匹配结果或重复实验置信区间。

## Qwen2.5

核对第 3–18 页方法、奖励模型、长上下文实验，覆盖图 1–3 和表 1–17。报告未设独立实验附录。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 历代数据规模 · p.1](../../../public/article/pretraining/2412.15115v2.pdf#page=1) | 已有 | 已有 7T 到 18T 的分阶段数据。 原条目 分阶段数据。 |
| [表 1 · 各尺寸层数、注意力头与许可 · p.3](../../../public/article/pretraining/2412.15115v2.pdf#page=3) | 补充 | 嵌入是否共享、可用上下文与输出上限要分列。 |
| [§4.3 · GRPO 的采样与更新计数 · p.7](../../../public/article/pretraining/2412.15115v2.pdf#page=7) | 补充 | GRPO 的批量按问答样本计。 |
| [§4.4 · Turbo 的长窗监督与强化学习 · p.7](../../../public/article/pretraining/2412.15115v2.pdf#page=7) | 补充 | Turbo 的长窗 SFT 与短指令 RL。 |
| [表 2 · 70B 级基座 · p.8](../../../public/article/pretraining/2412.15115v2.pdf#page=8) | 留原文 | 这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。 |
| [表 3 · 14B–30B 级基座 · p.9](../../../public/article/pretraining/2412.15115v2.pdf#page=9) | 留原文 | 这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。 |
| [表 4 · 7B 级基座 · p.9](../../../public/article/pretraining/2412.15115v2.pdf#page=9) | 留原文 | 这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。 |
| [表 5 · 小型基座 · p.10](../../../public/article/pretraining/2412.15115v2.pdf#page=10) | 留原文 | 这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。 |
| [表 6 · 70B 级指令模型 · p.11](../../../public/article/pretraining/2412.15115v2.pdf#page=11) | 留原文 | 不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。 |
| [表 7 · 中型指令模型 · p.11](../../../public/article/pretraining/2412.15115v2.pdf#page=11) | 留原文 | 不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。 |
| [表 8 · 7B 指令模型 · p.12](../../../public/article/pretraining/2412.15115v2.pdf#page=12) | 留原文 | 不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。 |
| [表 9 · 2B–4B 指令模型 · p.12](../../../public/article/pretraining/2412.15115v2.pdf#page=12) | 留原文 | 不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。 |
| [表 10 · 0.5B–1.5B 指令模型 · p.13](../../../public/article/pretraining/2412.15115v2.pdf#page=13) | 留原文 | 不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。 |
| [表 11 · 内部英文自动评估 · p.13](../../../public/article/pretraining/2412.15115v2.pdf#page=13) | 留原文 | 语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。 |
| [表 12 · 内部中文自动评估 · p.14](../../../public/article/pretraining/2412.15115v2.pdf#page=14) | 留原文 | 语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。 |
| [表 13 · 70B 多语 · p.15](../../../public/article/pretraining/2412.15115v2.pdf#page=15) | 留原文 | 语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。 |
| [表 14 · 7B–14B 多语 · p.15](../../../public/article/pretraining/2412.15115v2.pdf#page=15) | 留原文 | 语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。 |
| [表 15 · 奖励模型多基准 · p.16](../../../public/article/pretraining/2412.15115v2.pdf#page=16) | 留原文 | 这是奖励模型的多套外部测试；作者说明该排名不能可靠预测用相应奖励模型训练后的 RL 策略表现。 |
| [表 16 · RULER 推理外推 · p.17](../../../public/article/pretraining/2412.15115v2.pdf#page=17) | 已有 | 已有 72B 在 32K/64K/128K 的同模型开关对照。 原条目 audit-dsq-q25-inference-context-control。 |
| [表 17 · LV-Eval 与长对话 · p.17](../../../public/article/pretraining/2412.15115v2.pdf#page=17) | 补充 | 检索命中与长文关键词召回采用不同判据。 |
| [图 2 · 1M passkey 检索 · p.17](../../../public/article/pretraining/2412.15115v2.pdf#page=17) | 补充 | 检索命中与长文关键词召回采用不同判据。 |
| [图 3 · 不同硬件下首次输出加速 · p.18](../../../public/article/pretraining/2412.15115v2.pdf#page=18) | 补充 | 稀疏注意力的算子缩减和首 token 加速不同。 |

稠密/MoE 缩放搜索范围与 Turbo 的训练长度公开，但最终各基座批量和优化器配置、稀疏内核对端到端成本的拆分未列出。

## Qwen3

核对第 3–22 页基座与后训练，附录 A.1.1–A.1.2、表 23–37（第 23–30 页）及正文表 1–22、图 1–2。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [表 1 · 稠密结构 · p.3](../../../public/article/pretraining/2505.09388v1.pdf#page=3) | 补充 | 发布表的 32K 与 128K 随稠密型号而变。 原条目 架构数值变动。 |
| [表 2 · MoE 配置 · p.3](../../../public/article/pretraining/2505.09388v1.pdf#page=3) | 已有 | 已有总量、激活量和路由参数。 原条目 qwen3-moe-and-qknorm。 |
| [§3.2 · 预训练三阶段 · p.4](../../../public/article/pretraining/2505.09388v1.pdf#page=4) | 已有 | 约 5T 推理数据的 S2 仍是预训练；已有独立条目。 原条目 qwen3-staged-36t。 |
| [§3.3 · 基础模型代码与多语评估协议 · p.5](../../../public/article/pretraining/2505.09388v1.pdf#page=5) | 补充 | 同代稠密/稀疏基座在不同任务上互有得失。 |
| [表 3 · 235B 基座 · p.6](../../../public/article/pretraining/2505.09388v1.pdf#page=6) | 留原文 | 同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。 |
| [表 4 · 32B 基座 · p.6](../../../public/article/pretraining/2505.09388v1.pdf#page=6) | 留原文 | 同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。 |
| [表 5 · 14B 和 30B 基座 · p.7](../../../public/article/pretraining/2505.09388v1.pdf#page=7) | 补充 | 同代稠密/稀疏基座在不同任务上互有得失。 |
| [表 6 · 8B 基座 · p.7](../../../public/article/pretraining/2505.09388v1.pdf#page=7) | 留原文 | 同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。 |
| [表 7 · 4B 基座 · p.8](../../../public/article/pretraining/2505.09388v1.pdf#page=8) | 留原文 | 同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。 |
| [表 8 · 小型基座 · p.8](../../../public/article/pretraining/2505.09388v1.pdf#page=8) | 留原文 | 同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。 |
| [图 1 · 后训练流程 · p.9](../../../public/article/pretraining/2505.09388v1.pdf#page=9) | 留原文 | 用于解释后训练格式与步骤；阶段变化的实际效果已登记表 21、22。 |
| [表 9 · 思考模式 SFT 样本 · p.11](../../../public/article/pretraining/2505.09388v1.pdf#page=11) | 留原文 | 用于解释后训练格式与步骤；阶段变化的实际效果已登记表 21、22。 |
| [表 10 · 多语评测语言范围 · p.13](../../../public/article/pretraining/2505.09388v1.pdf#page=13) | 留原文 | 按多语基准列受测语言。附录另列实际纳入 Belebele 的语种与分母，未将不同基准覆盖数相加。 |
| [表 11 · 235B 思考 · p.14](../../../public/article/pretraining/2505.09388v1.pdf#page=14) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 12 · 235B 非思考 · p.14](../../../public/article/pretraining/2505.09388v1.pdf#page=14) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 13 · 32B 思考 · p.16](../../../public/article/pretraining/2505.09388v1.pdf#page=16) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 14 · 32B 非思考 · p.16](../../../public/article/pretraining/2505.09388v1.pdf#page=16) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 15 · 中型模型思考 · p.17](../../../public/article/pretraining/2505.09388v1.pdf#page=17) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 16 · 中型模型非思考 · p.17](../../../public/article/pretraining/2505.09388v1.pdf#page=17) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 17 · 8B/4B 思考 · p.18](../../../public/article/pretraining/2505.09388v1.pdf#page=18) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 18 · 8B/4B 非思考 · p.18](../../../public/article/pretraining/2505.09388v1.pdf#page=18) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 19 · 小模型思考 · p.19](../../../public/article/pretraining/2505.09388v1.pdf#page=19) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [表 20 · 小模型非思考 · p.19](../../../public/article/pretraining/2505.09388v1.pdf#page=19) | 留原文 | 同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。 |
| [图 2 · 推理输出预算扫描 · p.20](../../../public/article/pretraining/2505.09388v1.pdf#page=20) | 留原文 | 显示推理输出预算与数学、代码、STEM 结果的关系；曲线没有独立给出对应预训练配方变化，保留原图。 |
| [表 21 · 8B 后训练分支 · p.21](../../../public/article/pretraining/2505.09388v1.pdf#page=21) | 补充 | 相同 8B 起点的在线蒸馏与强化学习。 |
| [表 22 · 32B 连续后训练阶段 · p.21](../../../public/article/pretraining/2505.09388v1.pdf#page=21) | 补充 | 通用 RL 改善模式切换时，部分思考任务回落。 |
| [表 23 · RULER 按模式与长度 · p.23](../../../public/article/pretraining/2505.09388v1.pdf#page=23) | 已有 | 已有两档 MoE 的 128K、YaRN 及思考预算。 原条目 audit-dsq-q3-ruler-yarn-controls。 |
| [附录 A.1.1 · 长上下文 · p.23](../../../public/article/pretraining/2505.09388v1.pdf#page=23) | 已有 | 长度、模式与开关已有抽取。 原条目 audit-dsq-q3-ruler-yarn-controls。 |
| [附录 A.1.2 · 多语言评估 · p.23](../../../public/article/pretraining/2505.09388v1.pdf#page=23) | 补充 | Belebele 的覆盖分母是 80 种受测语言。 |
| [表 24 · 西班牙语分项（思考/非思考） · p.24](../../../public/article/pretraining/2505.09388v1.pdf#page=24) | 补充 | 同语种同模型下按任务检验推理模式。 |
| [表 25 · 法语分项（思考/非思考） · p.24](../../../public/article/pretraining/2505.09388v1.pdf#page=24) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 26 · 葡萄牙语分项（思考/非思考） · p.25](../../../public/article/pretraining/2505.09388v1.pdf#page=25) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 27 · 意大利语分项（思考/非思考） · p.25](../../../public/article/pretraining/2505.09388v1.pdf#page=25) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 28 · 阿拉伯语分项（思考/非思考） · p.26](../../../public/article/pretraining/2505.09388v1.pdf#page=26) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 29 · 日语分项（思考/非思考） · p.26](../../../public/article/pretraining/2505.09388v1.pdf#page=26) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 30 · 韩语分项（思考/非思考） · p.27](../../../public/article/pretraining/2505.09388v1.pdf#page=27) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 31 · 印度尼西亚语分项（思考/非思考） · p.27](../../../public/article/pretraining/2505.09388v1.pdf#page=27) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 32 · 俄语分项（思考/非思考） · p.28](../../../public/article/pretraining/2505.09388v1.pdf#page=28) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 33 · 越南语分项（思考/非思考） · p.28](../../../public/article/pretraining/2505.09388v1.pdf#page=28) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 34 · 德语分项（思考/非思考） · p.29](../../../public/article/pretraining/2505.09388v1.pdf#page=29) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 35 · 泰语分项（思考/非思考） · p.29](../../../public/article/pretraining/2505.09388v1.pdf#page=29) | 留原文 | 与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。 |
| [表 36 · Belebele 语种与语族 · p.30](../../../public/article/pretraining/2505.09388v1.pdf#page=30) | 补充 | Belebele 的覆盖分母是 80 种受测语言。 |
| [表 37 · Belebele 按语族评分 · p.30](../../../public/article/pretraining/2505.09388v1.pdf#page=30) | 补充 | Belebele 的覆盖分母是 80 种受测语言。 |

8B 蒸馏分支提供增量 GPU 时，但表 21 未列共同起点、教师训练或端到端管线成本；119 种语言与方言也无逐语预训练 token。

## Qwen2-Audio

逐项核对第 3–6 页的训练和评估、图 1–10、表 1–2。第 7–13 页为交互案例，第 14–16 页为致谢与参考文献。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 结果雷达图 · p.2](../../../public/article/pretraining/2407.10759v1.pdf#page=2) | 留原文 | 同一批结果的概览，可复核数值见表 2。 |
| [图 2 · 三阶段训练 · p.3](../../../public/article/pretraining/2407.10759v1.pdf#page=3) | 已有 | 已记录音频条件文字预测、SFT 和 DPO 的顺序。 原条目 交互模式与后训练。 |
| [图 3 · 预训练时长 · p.4](../../../public/article/pretraining/2407.10759v1.pdf#page=4) | 已有 | 精确小时数已有抽取。 原条目 audit-dsq-q2-audio-chart-hours。 |
| [§2 · 音频条件下的偏好对与参照策略 · p.4](../../../public/article/pretraining/2407.10759v1.pdf#page=4) | 补充 | 音频输入在偏好对中保持一致。 |
| [表 1 · 任务、划分与指标 · p.5](../../../public/article/pretraining/2407.10759v1.pdf#page=5) | 补充 | 对话裁判分还依赖实际返回的样本。 |
| [表 2 · 多任务和 AIR-Bench 结果 · p.6](../../../public/article/pretraining/2407.10759v1.pdf#page=6) | 补充 | 同张 ASR 表的零样本条件因数据集而异；对话裁判分还依赖实际返回的样本；两类声音分类在同次模型更新中方向不同。 |
| [图 4 · 语音对话一 · p.7](../../../public/article/pretraining/2407.10759v1.pdf#page=7) | 留原文 | 该图展示一次交互，未给出重复样本或定量对照。 |
| [图 5 · 语音对话二 · p.8](../../../public/article/pretraining/2407.10759v1.pdf#page=8) | 留原文 | 该图展示一次交互，未给出重复样本或定量对照。 |
| [图 6 · 语音与环境声 · p.9](../../../public/article/pretraining/2407.10759v1.pdf#page=9) | 留原文 | 该图展示一次交互，未给出重复样本或定量对照。 |
| [图 7 · 语音分析 · p.10](../../../public/article/pretraining/2407.10759v1.pdf#page=10) | 留原文 | 该图展示一次交互，未给出重复样本或定量对照。 |
| [图 8 · 声音分析 · p.11](../../../public/article/pretraining/2407.10759v1.pdf#page=11) | 留原文 | 该图展示一次交互，未给出重复样本或定量对照。 |
| [图 9 · 音乐分析 · p.12](../../../public/article/pretraining/2407.10759v1.pdf#page=12) | 留原文 | 该图展示一次交互，未给出重复样本或定量对照。 |
| [图 10 · 混合音频分析 · p.13](../../../public/article/pretraining/2407.10759v1.pdf#page=13) | 留原文 | 该图展示一次交互，未给出重复样本或定量对照。 |

报告未给出三类时长对应的文本目标数、各任务采样率，以及 AIR-Bench 所有系统都成功响应的共同子集得分。

## Qwen2.5-VL

复核第 3–10 页的图文、视频和 GUI 数据及预训练/SFT，第 11–15 页评估，覆盖图 1、表 1–9。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 框架及视觉序列 · p.3](../../../public/article/pretraining/2502.13923v1.pdf#page=3) | 已有 | 输入尺寸、patch 和 merger 机制已有条目。 原条目 qwen-vl-image-budget。 |
| [表 1 · ViT 与语言骨干 · p.4](../../../public/article/pretraining/2502.13923v1.pdf#page=4) | 已有 | 已有四个全局注意力层、窗口与 patch 参数。 原条目 audit-dsq-q25vl-window-indexes。 |
| [§2.2.1 · 交错图文的筛选与评分 · p.6](../../../public/article/pretraining/2502.13923v1.pdf#page=6) | 补充 | 相关性之外，还要看图文是否互补。 |
| [表 2 · 三个预训练阶段的预算 · p.8](../../../public/article/pretraining/2502.13923v1.pdf#page=8) | 已有 | 已有 1.5T/2T/0.6T、更新模块与打包长度。 原条目 qwen-vl-stage-gates。 |
| [§2.2.1 · Agent Data，预训练 GUI 操作意图标注 · p.8](../../../public/article/pretraining/2502.13923v1.pdf#page=8) | 补充 | 动作前后截图为 GUI 轨迹补监督。 |
| [§2.3.1 · 监督微调的数据构成 · p.9](../../../public/article/pretraining/2502.13923v1.pdf#page=9) | 补充 | 50% 的多模态样本占用更多 token。 |
| [表 3 · 发布视觉任务 · p.11](../../../public/article/pretraining/2502.13923v1.pdf#page=11) | 留原文 | 发布版通用视觉排行包含多任务，复现实例选用表 8 有明确输入上限的同源视频测试。 |
| [表 4 · 70B 纯文本任务 · p.12](../../../public/article/pretraining/2502.13923v1.pdf#page=12) | 留原文 | 纯文本分数比较多个 70B 级发布模型；缺少同基座等 FLOPs 的独立视觉阶段开关，本轮另用 Qwen3-Omni 表 16 看原模态保留。 |
| [表 5 · 文档和图表理解 · p.13](../../../public/article/pretraining/2502.13923v1.pdf#page=13) | 留原文 | 表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。 |
| [表 6 · 指代表达定位 · p.14](../../../public/article/pretraining/2502.13923v1.pdf#page=14) | 留原文 | 表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。 |
| [表 7 · 计数 · p.14](../../../public/article/pretraining/2502.13923v1.pdf#page=14) | 留原文 | 表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。 |
| [表 8 · 视频预算与定位 · p.14](../../../public/article/pretraining/2502.13923v1.pdf#page=14) | 补充 | 视频评测同时限制帧数与视觉 token。 |
| [表 9 · GUI 评测的离线与在线条件 · p.15](../../../public/article/pretraining/2502.13923v1.pdf#page=15) | 留原文 | 屏幕元素定位、离线 Android Control 与在线 AndroidWorld/OSWorld 混列，指标的分母不同，不排序汇总。 |

没有给不同视频长度、分辨率、采帧率在预训练中的联合分布；第 14 页测试上限不能反推训练平均开销。

## Qwen3-VL

核对第 3–13 页方法、14–25 页实验，附录 A（第 33 页）和 B.1–B.11（34–42 页）。阅读表 1–12、图 1–3，核对长视频热图、消融表及推理提示的坐标与时间格式。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 特征接入和视觉塔 · p.3](../../../public/article/pretraining/2511.21631v2.pdf#page=3) | 留原文 | 该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。 |
| [表 1 · S0–S3 预训练预算和窗口 · p.4](../../../public/article/pretraining/2511.21631v2.pdf#page=4) | 已有 | 已有准确 token、冻结对象和长度。 原条目 qwen-vl-stage-gates。 |
| [§3.2.3 · 文档解析的两种标注格式 · p.6](../../../public/article/pretraining/2511.21631v2.pdf#page=6) | 补充 | 同一文档的 HTML 与 Markdown 监督边界不同。 |
| [§3.2.5 · 3D 定位监督与相机参考系 · p.7](../../../public/article/pretraining/2511.21631v2.pdf#page=7) | 补充 | 三维框需要相机坐标和九个自由度。 |
| [§4.2.1 · SFT 的样本混合、轮次与长度 · p.10](../../../public/article/pretraining/2511.21631v2.pdf#page=10) | 补充 | 指令样本比例与两轮 SFT 的长度课程。 |
| [表 2 · 235B 视觉任务 · p.15](../../../public/article/pretraining/2511.21631v2.pdf#page=15) | 留原文 | 发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。 |
| [表 3 · 中型视觉模型 · p.16](../../../public/article/pretraining/2511.21631v2.pdf#page=16) | 留原文 | 发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。 |
| [图 2 · 自建多语 OCR 测试 · p.17](../../../public/article/pretraining/2511.21631v2.pdf#page=17) | 留原文 | 自建多语言 OCR 的发布版分语种汇总。自建题集与公共文档问答不是同一测试协议，课程使用原文的标注数据构造条件。 |
| [表 4 · 小型视觉模型 · p.18](../../../public/article/pretraining/2511.21631v2.pdf#page=18) | 留原文 | 发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。 |
| [表 5 · 235B 指令版文本任务 · p.21](../../../public/article/pretraining/2511.21631v2.pdf#page=21) | 留原文 | 发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。 |
| [表 6 · 235B 思考版文本任务 · p.22](../../../public/article/pretraining/2511.21631v2.pdf#page=22) | 留原文 | 发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。 |
| [表 7 · 中型指令版文本任务 · p.22](../../../public/article/pretraining/2511.21631v2.pdf#page=22) | 留原文 | 发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。 |
| [表 8 · 中型思考版文本任务 · p.23](../../../public/article/pretraining/2511.21631v2.pdf#page=23) | 留原文 | 发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。 |
| [表 9 · 小型指令版文本任务 · p.23](../../../public/article/pretraining/2511.21631v2.pdf#page=23) | 留原文 | 发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。 |
| [表 10 · 小型思考版文本任务 · p.24](../../../public/article/pretraining/2511.21631v2.pdf#page=24) | 留原文 | 发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。 |
| [表 11 · 视觉塔对照 · p.24](../../../public/article/pretraining/2511.21631v2.pdf#page=24) | 已有 | 已有相同 1.7B 底座和 1.5T 训练量下的视觉塔对照。 原条目 audit-dsq-q3vl-vision-encoder-control。 |
| [表 12 · DeepStack 开关 · p.24](../../../public/article/pretraining/2511.21631v2.pdf#page=24) | 已有 | 已有同预算 15B-A2B 小跑和 InfoVQA、DocVQA、TVQA、均分。 原条目 audit-dsq-q3vl-deepstack-control。 |
| [图 3 · 长视频插针的长度与深度 · p.25](../../../public/article/pretraining/2511.21631v2.pdf#page=25) | 补充 | 训练窗内与 YaRN 外推的单帧检索分开验收。 |
| [附录 A · 评测清单 · p.33](../../../public/article/pretraining/2511.21631v2.pdf#page=33) | 留原文 | 列出任务分类与文献，不单独重复正文同一组成绩。 |
| [附录 B.1 · STEM 与谜题 · p.34](../../../public/article/pretraining/2511.21631v2.pdf#page=34) | 留原文 | 按基准区分短选项与分步推理，未另构造一组训练实验。 |
| [附录 B.2 · 通用 VQA · p.35](../../../public/article/pretraining/2511.21631v2.pdf#page=35) | 留原文 | 答案提示属于复跑模板，保留在附录。 |
| [附录 B.3 · 对齐评测 · p.36](../../../public/article/pretraining/2511.21631v2.pdf#page=36) | 留原文 | HallusionBench 是单个提示模板。 |
| [附录 B.4 · 文档理解 · p.36](../../../public/article/pretraining/2511.21631v2.pdf#page=36) | 留原文 | 题目文本和选择题作答格式用于复跑，与标注语料分开。 |
| [附录 B.5 · 二维及三维定位 · p.37](../../../public/article/pretraining/2511.21631v2.pdf#page=37) | 补充 | 三维框需要相机坐标和九个自由度。 |
| [附录 B.6 · 空间推理 · p.37](../../../public/article/pretraining/2511.21631v2.pdf#page=37) | 留原文 | 逐任务开闭问答格式留在附录。 |
| [附录 B.7 · 多图 · p.38](../../../public/article/pretraining/2511.21631v2.pdf#page=38) | 留原文 | 多图问答输入示例，未变更模型结构。 |
| [附录 B.8 · 视频理解 · p.38](../../../public/article/pretraining/2511.21631v2.pdf#page=38) | 补充 | 同一个教学视频的末帧在不同测试中有不同作用。 |
| [附录 B.9 · 带工具的感知 · p.40](../../../public/article/pretraining/2511.21631v2.pdf#page=40) | 留原文 | 提示给出裁剪工具及图像索引，属于发布版评估。 |
| [附录 B.10 · 代码 · p.41](../../../public/article/pretraining/2511.21631v2.pdf#page=41) | 留原文 | 按任务规定图像到代码输出格式。 |
| [附录 B.11 · GUI 动作 · p.42](../../../public/article/pretraining/2511.21631v2.pdf#page=42) | 补充 | 屏幕点击工具接收左上角原点的像素坐标。 |

视觉针测试只覆盖显著单帧；缺少细小短时动作、多跳视频推理在 1M 的对照。SFT 的长/短重采样比例及各模态有效监督 token 未给。

## Qwen2.5-Omni

核对第 3–13 页的时间交织、语音解码、Thinker 与 Talker 训练和输出评测，登记图 1–4、表 1–10。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 输入输出示意 · p.1](../../../public/article/pretraining/2503.20215v1.pdf#page=1) | 留原文 | 该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。 |
| [图 2 · Thinker–Talker 总览 · p.3](../../../public/article/pretraining/2503.20215v1.pdf#page=3) | 已有 | 已有 Thinker 与语音续写边界。 原条目 audit-dsq-q25omni-talker-continuation。 |
| [图 3 · 时间对齐位置与交织 · p.4](../../../public/article/pretraining/2503.20215v1.pdf#page=4) | 已有 | 已有真实时间格、分块和切换模态偏移。 原条目 qwen-omni-time-alignment、audit-dsq-q25omni-position-offset。 |
| [图 4 · DiT 波形解码注意力窗口 · p.5](../../../public/article/pretraining/2503.20215v1.pdf#page=5) | 补充 | 输出波形前需要下一个声码块。 |
| [§4.3 · Talker 的偏好对与音色适配 · p.7](../../../public/article/pretraining/2503.20215v1.pdf#page=7) | 补充 | Talker 的偏好排序如何对应难例。 |
| [表 1 · 纯文本评测 · p.8](../../../public/article/pretraining/2503.20215v1.pdf#page=8) | 留原文 | 表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。 |
| [表 2 · 语音识别与翻译 · p.9](../../../public/article/pretraining/2503.20215v1.pdf#page=9) | 留原文 | ASR、翻译等任务需要各自计分；相同 Qwen 权重的等预算前后实验未列，保留原表的完整测试集拆分。 |
| [表 3 · 音频理解与语音问答 · p.10](../../../public/article/pretraining/2503.20215v1.pdf#page=10) | 留原文 | 表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。 |
| [表 4 · 可朗读指令子集 · p.10](../../../public/article/pretraining/2503.20215v1.pdf#page=10) | 补充 | 可朗读任务先筛题再与文本基座对照。 |
| [表 5 · 图像理解 · p.11](../../../public/article/pretraining/2503.20215v1.pdf#page=11) | 留原文 | 表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。 |
| [表 6 · 图像定位 · p.11](../../../public/article/pretraining/2503.20215v1.pdf#page=11) | 留原文 | 表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。 |
| [表 7 · 视频理解 · p.12](../../../public/article/pretraining/2503.20215v1.pdf#page=12) | 留原文 | 表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。 |
| [表 8 · 音视频联合理解 · p.12](../../../public/article/pretraining/2503.20215v1.pdf#page=12) | 留原文 | 表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。 |
| [表 9 · 零样本语音合成 · p.13](../../../public/article/pretraining/2503.20215v1.pdf#page=13) | 补充 | Talker 的偏好排序如何对应难例。 |
| [表 10 · 定制音色合成 · p.13](../../../public/article/pretraining/2503.20215v1.pdf#page=13) | 补充 | 指定音色后按说话人拆分难例。 |

报告没有给出每个 DiT 块对应的固定毫秒数、DPO 两项奖励的权重和各音色适配的样本量。

## Qwen3-Omni

复核第 3–16 页的组件、三个预训练阶段和基座受控实验，以及第 17–20 页附录 §9.1–9.2 的音频评测及实例，登记图 1–3、表 1–18。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 模态任务总览 · p.2](../../../public/article/pretraining/2509.17765v1.pdf#page=2) | 留原文 | 该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。 |
| [图 2 · 模型信息通路 · p.3](../../../public/article/pretraining/2509.17765v1.pdf#page=3) | 已有 | 既有条目列出 Thinker–Talker 接口和多码本流式输出。 原条目 Thinker–Talker 接口变化。 |
| [图 3 · AuT 编码器 · p.4](../../../public/article/pretraining/2509.17765v1.pdf#page=4) | 已有 | 已有监督数据配比、速率。 原条目 audit-dsq-q3omni-aut-supervised-mix。 |
| [表 1 · 各模块规模与单流首包 · p.6](../../../public/article/pretraining/2509.17765v1.pdf#page=6) | 补充 | 30B-A3B 标在 Thinker 上，Talker 自有规格。 |
| [表 2 · 并发时延与生成速度 · p.6](../../../public/article/pretraining/2509.17765v1.pdf#page=6) | 留原文 | 展示 30A3 的部署并发与流式延迟。课程同比例说明选用 3.5 报告的同型号并发行；两代端到端数值不能脱离硬件直接比较。 |
| [表 3 · 语言/方言适用模态 · p.7](../../../public/article/pretraining/2509.17765v1.pdf#page=7) | 留原文 | 表按文本输入、语音输入及语音输出列支持语言，属发布接口范围，不提供各语种训练权重。 |
| [§4.2 · Talker 的四个训练步骤 · p.8](../../../public/article/pretraining/2509.17765v1.pdf#page=8) | 补充 | Talker 的 CPT 清理发生在多语偏好优化之前。 |
| [表 4 · 文本指令模型 · p.10](../../../public/article/pretraining/2509.17765v1.pdf#page=10) | 留原文 | 发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。 |
| [表 5 · 文本思考模型 · p.10](../../../public/article/pretraining/2509.17765v1.pdf#page=10) | 留原文 | 发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。 |
| [表 6 · 指令版本转写/翻译 · p.10](../../../public/article/pretraining/2509.17765v1.pdf#page=10) | 补充 | 思考版本在直接转写上的词错率较高。 |
| [表 7 · 语音交互和推理 · p.11](../../../public/article/pretraining/2509.17765v1.pdf#page=11) | 留原文 | 该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。 |
| [表 8 · 指令版本音乐任务 · p.11](../../../public/article/pretraining/2509.17765v1.pdf#page=11) | 补充 | 音乐分类的指标随标签结构变化。 |
| [表 9 · 视觉指令模型 · p.12](../../../public/article/pretraining/2509.17765v1.pdf#page=12) | 留原文 | 发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。 |
| [表 10 · 视觉思考模型 · p.12](../../../public/article/pretraining/2509.17765v1.pdf#page=12) | 留原文 | 发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。 |
| [表 11 · 视听指令模型 · p.13](../../../public/article/pretraining/2509.17765v1.pdf#page=13) | 留原文 | 发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。 |
| [表 12 · 视听思考模型 · p.13](../../../public/article/pretraining/2509.17765v1.pdf#page=13) | 留原文 | 发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。 |
| [表 13 · 零样本合成 · p.13](../../../public/article/pretraining/2509.17765v1.pdf#page=13) | 留原文 | 语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。 |
| [表 14 · 多语言合成 · p.14](../../../public/article/pretraining/2509.17765v1.pdf#page=14) | 留原文 | 语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。 |
| [表 15 · 跨语音色合成 · p.14](../../../public/article/pretraining/2509.17765v1.pdf#page=14) | 留原文 | 语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。 |
| [表 16 · 同期 Base 的早期模态混合 · p.15](../../../public/article/pretraining/2509.17765v1.pdf#page=15) | 补充 | 受控早期混合下，视觉指标也会回落。 |
| [表 17 · 思考版本转写/翻译 · p.17](../../../public/article/pretraining/2509.17765v1.pdf#page=17) | 补充 | 思考版本在直接转写上的词错率较高。 |
| [表 18 · 思考版本音乐任务 · p.17](../../../public/article/pretraining/2509.17765v1.pdf#page=17) | 补充 | 音乐分类的指标随标签结构变化。 |
| [附录 9.1 · 思考版本的转写与音乐 · p.17](../../../public/article/pretraining/2509.17765v1.pdf#page=17) | 补充 | 思考版本在直接转写上的词错率较高；音乐分类的指标随标签结构变化。 |
| [附录 9.2 · 音频描述案例 · p.17](../../../public/article/pretraining/2509.17765v1.pdf#page=17) | 留原文 | 三个有原声音频的定性示例，未提供同输入基线或幻觉发生率。 |

表 16 未报告多随机种子方差或其他规模的等算力对照；附录也未量化思考模式中转写幻觉的频度。

## Qwen3.5-Omni

复核第 3–9 页组件、预训练和后训练，第 10–16 页结果，以及附录 §8.1 与逐语言表 13–15（第 25–28 页）；核对正文表 1–12、图 1–3。

| 单元和原文页 | 判定 | 内容与既有覆盖 |
|---|---|---|
| [图 1 · 模态应用总览 · p.2](../../../public/article/pretraining/2604.15804v2.pdf#page=2) | 留原文 | 该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。 |
| [图 2 · Thinker 与 Talker · p.3](../../../public/article/pretraining/2604.15804v2.pdf#page=3) | 已有 | 原有条目覆盖 ARIA 与混合注意力。 原条目 qwen-omni-talker-rvq、qwen-omni-hybrid-attention。 |
| [图 3 · AuT 的训练与推理窗口 · p.4](../../../public/article/pretraining/2604.15804v2.pdf#page=4) | 补充 | 音频编码器的动态窗口服务两种读法。 原条目 audit-dsq-q35omni-aut-language-mix、qwen-omni-time-alignment。 |
| [表 1 · 组件与首包 · p.5](../../../public/article/pretraining/2604.15804v2.pdf#page=5) | 已有 | 已有 Plus 单请求音频/视频端到端时延。 原条目 qwen-omni-talker-rvq。 |
| [§2.4 · Talker 音色条件和上下文 · p.5](../../../public/article/pretraining/2604.15804v2.pdf#page=5) | 补充 | Talker 的音色提示可以同时容纳文字与声码。 |
| [表 2 · 并发与首个可播放包 · p.6](../../../public/article/pretraining/2604.15804v2.pdf#page=6) | 补充 | 同一 Plus 配置的并发与关键路径。 |
| [表 3 · 支持语言与任务方向 · p.7](../../../public/article/pretraining/2604.15804v2.pdf#page=7) | 留原文 | 发布端文本、语音输入及输出覆盖按不同任务计数，不能当作全部语言均有等量训练数据。 |
| [§4.1 · Thinker 的跨模态后训练蒸馏 · p.8](../../../public/article/pretraining/2604.15804v2.pdf#page=8) | 补充 | 让同一查询的文字条件指导音频条件。 |
| [表 4 · 文本任务 · p.10](../../../public/article/pretraining/2604.15804v2.pdf#page=10) | 留原文 | 发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。 |
| [表 5 · 语音任务 · p.11](../../../public/article/pretraining/2604.15804v2.pdf#page=11) | 留原文 | 发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。 |
| [表 6 · 视觉任务 · p.12](../../../public/article/pretraining/2604.15804v2.pdf#page=12) | 留原文 | 发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。 |
| [表 7 · 音视频联合任务 · p.13](../../../public/article/pretraining/2604.15804v2.pdf#page=13) | 留原文 | 发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。 |
| [表 8 · 零样本合成 · p.13](../../../public/article/pretraining/2604.15804v2.pdf#page=13) | 留原文 | 零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。 |
| [表 9 · 多语合成 · p.14](../../../public/article/pretraining/2604.15804v2.pdf#page=14) | 留原文 | 零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。 |
| [表 10 · 内部多语合成 · p.14](../../../public/article/pretraining/2604.15804v2.pdf#page=14) | 留原文 | 零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。 |
| [表 11 · 跨语音色合成 · p.15](../../../public/article/pretraining/2604.15804v2.pdf#page=15) | 留原文 | 零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。 |
| [表 12 · 定制音色合成 · p.16](../../../public/article/pretraining/2604.15804v2.pdf#page=16) | 留原文 | 零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。 |
| [附录 8.1 · 多语言转写与定向翻译 · p.25](../../../public/article/pretraining/2604.15804v2.pdf#page=25) | 补充 | FLEURS 表中斜体语种按字、其余按词算错。 |
| [表 13 · FLEURS ASR 分语言 · p.26](../../../public/article/pretraining/2604.15804v2.pdf#page=26) | 补充 | FLEURS 表中斜体语种按字、其余按词算错。 |
| [表 14 · FLEURS 从英/中翻出 · p.27](../../../public/article/pretraining/2604.15804v2.pdf#page=27) | 补充 | 翻译同一语种也需要标注音频源和目标文字。 |
| [表 15 · FLEURS 翻入英/中 · p.28](../../../public/article/pretraining/2604.15804v2.pdf#page=28) | 补充 | 翻译同一语种也需要标注音频源和目标文字。 |

AuT 动态窗口训练未给该代窗口尺寸/采样频率；报告也未逐语言给配对训练量或 Plus 与 Flash 等部署资源的实测时延。

