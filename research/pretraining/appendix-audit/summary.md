# 五团队附录、实验表与消融补充

范围：33 / 33 份固定PDF；逐项登记 700 个表/图/章节单元，其中新增 197、已有覆盖 109、明确排除 394。

新增 157 项差量细节、38 条实践收获、15 组原表对比（42 项指标）、16 节课程解释。逐篇细节由 412 增至 569；原内容保留，新增内容不另造重复论文卡。

## 逐篇结果

| 来源 | 新细节 | 新收获 | 已判定单元 | 复核边界 |
| --- | ---: | ---: | ---: | --- |
| deepseek-llm | 5 | 1 | 12 | 核对 §2–3、表 5 与附录 A.2–A.6。表 18–40 是评测输入格式，另记复现口径。 |
| deepseek-moe | 8 | 1 | 10 | 核对 §4 结构验证、§5–6 放大实验、附录 A–C 表 7–10 和训练曲线。 |
| deepseek-v2 | 6 | 1 | 10 | 核对主报告表 1–2 与长窗实验、附录 B–G；分列 Lite、注意力代理、历史 Chat 评测三类检查点。 |
| deepseek-v3 | 4 | 1 | 7 | 核对系统表 1–2、基座表 3、消融表 4–5、附录 B 精度验证和附录 C 的全层负载图；不把 Chat 蒸馏成绩写入底座。 |
| deepseek-nsa | 5 | 1 | 7 | 核对 §3–6、表 1–4、图 3–8；附录 A 是经过 SFT 的数学作答样例。 |
| deepseek-mhc | 4 | 1 | 5 | 核对原始 HC 部件消融、mHC 残差读写和重算、27B 的稳定性与任务结果、附录 A 的跨规模表。 |
| deepseek-engram | 5 | 1 | 7 | 核对图 3–8、表 1–6 与附录 A–C，区分同起始 loss 的扩窗、结构消融、推理关模块和主存卸载基准。 |
| deepseek-v3-insights | 4 | 1 | 5 | 核对双栏报告表 1–5、图 2–8。分别记录 BF16 缓存、4K 训练计算、拓扑成本模型、端到端训练与小包测试。该文没有独立附录。 |
| deepseek-v32 | 4 | 1 | 6 | 核对 §2、图 2–3、附录 A 图 7，区分继续预训练、公开偏好评估和推理价格。附录 B–D 分别是后训练模板、Agent 成绩和竞赛评测方法。 |
| deepseek-v4 | 5 | 1 | 7 | 核对 §2–4、专家波次图、训练基础模型表 1 与附录目录。附录 B 的搜索、写作和指令遵循属于对齐后功能评测。 |
| deepseek-v41 | 5 | 1 | 7 | 核对 §2–4 的系统、数据和基座结果，图 2–6；查验附录 B–C 的脚手架和推理控制实验所属阶段。 |
| qwen2-audio | 4 | 1 | 13 | 逐项核对第 3–6 页的训练和评估、图 1–10、表 1–2。第 7–13 页为交互案例，第 14–16 页为致谢与参考文献。 |
| qwen1 | 5 | 2 | 27 | 核对第 4–20 页的基座、专用模型与工具实验，附录 A.1–A.3（第 36–59 页）及图 1–5、表 1–17。 |
| qwen2 | 4 | 1 | 18 | 复核第 3–20 页的训练、长窗与污染分析，包括图 1 和表 1–15。第 21–26 页为文献。 |
| qwen25 | 5 | 1 | 22 | 核对第 3–18 页方法、奖励模型、长上下文实验，覆盖图 1–3 和表 1–17。报告未设独立实验附录。 |
| qwen3 | 6 | 2 | 43 | 核对第 3–22 页基座与后训练，附录 A.1.1–A.1.2、表 23–37（第 23–30 页）及正文表 1–22、图 1–2。 |
| qwen25-omni | 4 | 1 | 15 | 核对第 3–13 页的时间交织、语音解码、Thinker 与 Talker 训练和输出评测，登记图 1–4、表 1–10。 |
| qwen3-omni | 5 | 2 | 24 | 复核第 3–16 页的组件、三个预训练阶段和基座受控实验，以及第 17–20 页附录 §9.1–9.2 的音频评测及实例，登记图 1–3、表 1–18。 |
| qwen25-vl | 4 | 2 | 13 | 复核第 3–10 页的图文、视频和 GUI 数据及预训练/SFT，第 11–15 页评估，覆盖图 1、表 1–9。 |
| qwen3-vl | 6 | 2 | 30 | 核对第 3–13 页方法、14–25 页实验，附录 A（第 33 页）和 B.1–B.11（34–42 页）。阅读表 1–12、图 1–3，核对长视频热图、消融表及推理提示的坐标与时间格式。 |
| qwen35-omni | 6 | 1 | 21 | 复核第 3–9 页组件、预训练和后训练，第 10–16 页结果，以及附录 §8.1 与逐语言表 13–15（第 25–28 页）；核对正文表 1–12、图 1–3。 |
| glm-infilling | 5 | 1 | 25 | 复核正文第 5–8 页与附录 A–D（第 11–16 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| glm-130b-paper | 6 | 1 | 95 | 复核正文第 3–9 页与附录 A–H（第 20–56 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| chatglm-paper | 4 | 1 | 15 | 复核正文第 4–12 页；无独立技术附录。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| glm-45-paper | 5 | 1 | 26 | 复核正文第 3–21 页；报告未单列实验附录。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| glm-5-paper | 4 | 1 | 34 | 复核正文第 4–9、22–28 页与附录 A–B（第 36–40 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| minimax-01-paper | 5 | 1 | 51 | 复核正文第 4–39 页与附录 A–D（第 49–68 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| minimax-m1-paper | 4 | 1 | 10 | 复核正文第 3–15 页与附录 A（第 22 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。持续预训练的扩窗和分层衰减解释已由原课覆盖。本轮四条补充均为 RL 工程条件。 |
| minimax-m2-paper | 4 | 1 | 16 | 复核正文第 3–30 页与附录 A（第 35 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| moonlight-muon | 5 | 1 | 26 | 复核正文第 4–10 页与附录 A–F（第 14–19 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| kimi-k2-paper | 4 | 1 | 29 | 复核正文第 4–19 页与附录 A–G（第 25–32 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |
| kimi-k25-paper | 4 | 1 | 37 | 复核正文第 3–15 页与附录 A–F（第 20–31 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。附录 B 的数据与融合曲线归入联合预训练，视觉 RL 和群体智能体步数另属后训练与推理。 |
| kimi-k3-paper | 3 | 1 | 27 | 复核正文第 3–34 页与附录 A–F（第 41–47 页）。下列逐表、逐图和附录的处置记录注明了新增实验、既有课程出处或排除理由。 |

## 去重与取舍

已存在的内容通过 priorCoverage 指向起始快照中的条目或主题，旧结果在图中用作对照基线，不计新增细节。精确正文重复由合并器拒绝；语义相近项另作人工复核。新增图中列出改变项、固定项、未控制变量与阶段，不把不同基准或训练阶段平均排名。

## 逐单元判定

### deepseek-llm

- **表 1 · Common Crawl dumps · PDF p.4**：added。补足去重范围与八个实际删除率，既有记录只解释去重方法。 旧覆盖：deepseek-data-mixture。 新条目：appendix-deepseek-llm-dedup。
- **表 3；附录 A.2 图 6（页 30–31） · PDF p.10**：added。补两档模型的原表比值与附录重新拟合的误差方向。 旧覆盖：deepseek-budget-scaling。 新条目：appendix-deepseek-llm-proxy。
- **附录 A · 表 15，Pre-Trained Models 行 · PDF p.31**：added。补充原表多语言评测及其与 Python 行内分数的差异。 新条目：appendix-deepseek-llm-base-code。
- **图 1–3 · 调度器与近优区域 · PDF p.6**：already-covered。既有条目记录学习率台阶、近优定义与扫描方法。 旧覆盖：可复用调度；近优区域。
- **表 6–14、17 · 对齐、偏好和安全 · PDF p.16**：excluded。展示 Chat、DPO 与提示设置的结果，不能识别基础训练的单一增量。
- **附录评测格式 · 表 18–40（页 33–48） · PDF p.33**：excluded。各表给任务提示或候选答案示例；它们不构成训练数据或受控消融。
- **表 4 · 作者三组拟合 · PDF p.12**：already-covered。早期、当前、OpenWebText2 的成对指数已完整提取。 旧覆盖：deepseek-budget-scaling。
- **表 5 · Pile-test 与提示长度脚注 · PDF p.15**：added。补评测时缩减示例数的两种触发条件，以及同表 BPB 的分母。 新条目：appendix-deepseek-llm-shots。
- **表 2 · 7B / 67B 训练规格 · PDF p.5**：added。已有 67B 模型卡给出大档头数与批量；补 7B 的头数、层数、序列批，以及同 token 的组内配对。 新条目：appendix-deepseek-llm-model-shapes。
- **附录 A.4 表 16（同时参照页 31 表 15） · PDF p.32**：excluded。表 16 按思维链或程序辅助推理比较数学专模；这里仅将表 15 中可识别的 Base 行纳入预训练结果。
- **图 4–5 · 等算力谷底与 BPB 拟合 · PDF p.11**：already-covered。已收等算力配比、验证指标与不同数据的模型/数据指数。 旧覆盖：deepseek-budget-scaling。
- **附录 A.3 图 7 · 随步数的基座能力曲线 · PDF p.31**：excluded。图示趋势而未逐点公布原始序列；不根据像素反推各检查点分数。

剩余：公开材料未给出各语言去重召回率，因而不能将全局删除率当作各数据域的阈值。

### deepseek-moe

- **§4.4 · 图 3 下方 Ratios Between Shared and Routed Experts · PDF p.12**：added。补充实际三点 Pile loss，并标明固定总专家和激活数。 旧覆盖：共享与路由分工。 新条目：appendix-deepseek-moe-shared-count。
- **图 4–5 · 屏蔽高概率专家 · PDF p.13**：added。补充匹配基线损失、按 token 屏蔽并重选的方法。 旧覆盖：共享与路由分工。 新条目：appendix-deepseek-moe-disable。
- **附录 B 表 9 · Dense×4、Dense×16、DeepSeekMoE · PDF p.32**：added。补出等专家容量对照中的损失、代码与阅读反向结果。 新条目：appendix-deepseek-moe-dense。
- **附录 B 表 8；表 10（页 32） · PDF p.31**：added。补出附录两个尺度的激活专家预算和 MBPP 反例。 新条目：appendix-deepseek-moe-gshard。
- **附录 A 表 7 · 配置 · PDF p.31**：added。补齐附录 A 的三档宽度、共享数与激活路由数。 旧覆盖：deepseek-expert-granularity。 新条目：appendix-deepseek-moe-scale-config。
- **表 5 · SFT / Chat · PDF p.20**：excluded。该表衡量对齐后系统，未作为专家结构消融。
- **表 1–2 · 架构验证与独立成本列 · PDF p.10**：added。补同规模真实计算量与 Pile loss，区分表 1 与扩大基线表 2。 旧覆盖：等预算结构对照。 新条目：appendix-deepseek-moe-same-flops。
- **§7、表 6 · 245B-token 验证 · PDF p.23**：added。补 4 设备与两种均衡系数、半激活干预及 245B-token 对照。 旧覆盖：audit-dsq-moe-single-device。 新条目：appendix-deepseek-moe-production-pilot。
- **表 3–4 · 2T-token 的 7B / MoE 16B · PDF p.17**：added。补两套不同稠密基线的直接计算和相应 MMLU。 新条目：appendix-deepseek-moe-large-bases。
- **附录 C 图 7 · 16B 与稠密 7B 的曲线 · PDF p.33**：excluded。为多个训练检查点提供图示参照，数表能力和成本已在表 3–4 记录；未从图中猜测逐步数值。

剩余：表 8–10 没有给出各配置的端到端训练秒数与重复实验方差。

### deepseek-v2

- **附录 B.1 · Lite 架构与训练，续页 30 · PDF p.29**：added。补 Lite 的无查询压缩、专家宽度及仅启用一种平衡损失的放置条件。 旧覆盖：deepseek-mla。 新条目：appendix-deepseek-v2-lite-route。
- **附录 B 表 6 · 基础模型 · PDF p.29**：added。补训练量混杂、TriviaQA 反例及 Lite 主训批量口径。 新条目：appendix-deepseek-v2-lite-confounds。
- **附录 D 表 9 · KV cache、C-Eval · PDF p.32**：added。在已收 BBH/MMLU 与比例之外补绝对元素数、激活参数和 C-Eval 小档退化。 旧覆盖：audit-dsq-v2-mla-mha-ablation。 新条目：appendix-deepseek-v2-mla-chinese。
- **附录 E 表 10 · 420 个情境 · PDF p.33**：added。补 420 例标注协议、标签和标注者间的一致率。 新条目：appendix-deepseek-v2-label-agreement。
- **附录 C–D · 表 8 和表 9 已有行 · PDF p.32**：already-covered。表 8 四指标和表 9 的 BBH、MMLU 已收；本轮只在表 9 新增不同列。 旧覆盖：audit-dsq-v2-dense-attention-ablation；audit-dsq-v2-mla-mha-ablation。
- **图 4 · 32K 训练与 128K 评测 · PDF p.13**：already-covered。YaRN 扩窗训练批量、步数和检索测试界限已有证据。 旧覆盖：audit-dsq-v2-yarn-training-v-eval。
- **附录 F–G · 表 11–37、图 5 · PDF p.33**：excluded。表 11 和图 5 评测 RL Chat，表 12–37 是各基准的提示示例。
- **表 2 · CHID 的缺测及跨模型基座比较 · PDF p.15**：added。补明确的缺测原因，留下参考框架与分词器相容性的例子。 新条目：appendix-deepseek-v2-chinese-missing。
- **表 1 · Cache per token in elements · PDF p.9**：added。补 V2 明示的 2.25 组等价推导与分母，不以字节或延迟偷换。 旧覆盖：deepseek-mla。 新条目：appendix-deepseek-v2-cache-equivalence。
- **表 3–5 与附录 B 表 7（页 30） · PDF p.19**：excluded。Chat 与 RL 对齐后分数单列；不拿后训练赢家证明 MLA 代理消融的结论。

剩余：附录 D 的代理对照没有复现实测延迟和训练墙钟，附录 E 没有公开可隔离过滤作用的同配方对照。

### deepseek-v3

- **表 4 · Pile-test / NaturalQuestions · PDF p.26**：added。补充两档 Pile BPB 和问答行，定位小档平局与退化。 旧覆盖：audit-dsq-v3-mtp-control。 新条目：appendix-deepseek-v3-mtp-bpb。
- **表 5 · Pile-test / DROP · PDF p.27**：added。补足实际 BPB、持平的阅读指标，并识别跨表预算差异。 旧覆盖：audit-dsq-v3-bias-control。 新条目：appendix-deepseek-v3-balance-bpb。
- **附录 C 图 10（负载图，页 49–53） · PDF p.53**：added。补三域、分母、代理规模与正文两层到附录全层的证据。 旧覆盖：deepseek-router-balance。 新条目：appendix-deepseek-v3-domain-specialization。
- **表 3 · Pile-test BPB / BBH · PDF p.25**：added。补跨模型语言建模损失与任务排名的具体反例。 旧覆盖：deepseek-v3-context-cost。 新条目：appendix-deepseek-v3-base-bpb。
- **附录 B.1–B.2 · 精度图 10、Dgrad 负对照 · PDF p.47**：already-covered。两档 FP8/BF16 误差、EMA、分组方向及发散案例已提取。 旧覆盖：audit-dsq-v3-precision-control；audit-dsq-v3-dgrad-divergence。
- **表 1–2 · GPU 时与流水线 · PDF p.13**：already-covered。成本按阶段、DualPipe 的参数及峰值激活约束已有原文记录。 旧覆盖：deepseek-v3-context-cost；audit-dsq-v3-dualpipe-constraints。
- **表 6–9 · Chat、RewardBench、R1 蒸馏 · PDF p.31**：excluded。后训练或推理评测结果与基础模型消融使用不同检查点。

剩余：表 4–5 没有给出每个代理对照的重复种子方差或等墙钟训练结果；附录 C 未提供逐 token 路由原始日志。

### deepseek-nsa

- **表 2；§4.3 页 12 · LongBench 子集 · PDF p.11**：added。补三项任务的分数、筛选子集与稀疏基线预算。 新条目：appendix-deepseek-nsa-longbench。
- **表 4 · 解码时每次注意力的等价访存量 · PDF p.14**：added。补解码的四档访问量，并把预期加速与训练内核实测分开。 旧覆盖：audit-dsq-nsa-64k-kernel-speed。 新条目：appendix-deepseek-nsa-decode-access。
- **§6.1 图 7 · 3B 架构消融 · PDF p.15**：added。补替代选块方法、1,000 步热身负结果与代理规模。 新条目：appendix-deepseek-nsa-selection-ablation。
- **§3.4 图 3 · GQA kernel · PDF p.9**：added。补充调度并行轴和 4 组 / 64 头的实际实例。 旧覆盖：三分支门控。 新条目：appendix-deepseek-nsa-head-sharing。
- **表 1、图 4、图 6 · 预训练与内核计时 · PDF p.10**：already-covered。基座分数与 64K 前反向内核倍数已单独记录。 旧覆盖：audit-dsq-nsa-attention-control；audit-dsq-nsa-64k-kernel-speed。
- **表 3（页 13）；附录 A（页 21–25） · PDF p.21**：excluded。AIME 为监督微调后的解题测试与示例，不构成预训练稀疏机制的独立对照。
- **图 5 · Needle-in-a-Haystack；§4.3 页 11 · PDF p.12**：added。补检索深度覆盖与摘要反例的相同模型对照。 旧覆盖：显式配置与长度阶段。 新条目：appendix-deepseek-nsa-needle-scope。

剩余：解码表仅给等价访问量及预期加速。完整训练的墙钟与实际服务吞吐还需要相应工作负载测量。

### deepseek-mhc

- **表 1 · HC components · PDF p.6**：added。补全部四行差值与三个固定替代算子。 新条目：appendix-deepseek-mhc-hc-components。
- **表 2 · Memory Access Costs Per Token · PDF p.8**：added。补残差维护的读写公式、基线和排除项。 旧覆盖：系统共设计。 新条目：appendix-deepseek-mhc-io-scope。
- **表 3、式 20 · 激活重算 · PDF p.11**：added。补驻留与临时项、反向峰值及流水阶段边界。 旧覆盖：系统共设计。 新条目：appendix-deepseek-mhc-recompute。
- **附录 A 表 5 · 3B、9B、27B 与 3B 长跑 · PDF p.19**：added。在已有 27B 配置之外补齐两条 3B 与一条 9B 记录。 旧覆盖：audit-dsq-mhc-27b-appendix。 新条目：appendix-deepseek-mhc-scale-runs。
- **图 2–3、5–8 与表 4 · 稳定性及任务 · PDF p.14**：already-covered。复合增益约 1.6 对近 3,000，及 MATH 的非单调结果已有记录。 旧覆盖：deepseek-mhc-muon；audit-dsq-mhc-control-benchmarks。

剩余：未公开各个 HC 部件组合的多种子方差，也未给出跨互连与流水线配置的同条件墙钟复现。

### deepseek-engram

- **图 5；§6.2 页 16 · 固定记忆容量 · PDF p.15**：added。补固定预算下四元组负结果、轻量卷积和取消逐分支融合的实际操作。 旧覆盖：audit-dsq-engram-depth-control。 新条目：appendix-deepseek-engram-component-probes。
- **图 6 · Retained performance · PDF p.17**：added。补报告保留率的定义、两项任务及推理干预边界。 新条目：appendix-deepseek-engram-disable-memory。
- **表 4、§6.4 · End-to-end Inference Throughput · PDF p.18**：added。补两档实测吞吐、负载条件及使用稠密骨干的理由。 旧覆盖：deepseek-engram-memory。 新条目：appendix-deepseek-engram-host-throughput。
- **附录 C 表 6 · Tokenizer Compression · PDF p.35**：added。在已有机制说明之外补具体合并多重度与表报告的压缩率。 旧覆盖：查表前规范化。 新条目：appendix-deepseek-engram-compression。
- **表 2、表 5 · 等起点扩窗及训练配置 · PDF p.11**：already-covered。起始损失、46K/50K 与 32K 适配结果已有逐项提取。 旧覆盖：audit-dsq-engram-iso-loss-long-context；audit-dsq-engram-exact-steps。
- **表 1；附录 B 图 8（页 34） · PDF p.9**：added。补训练验证损失、代码反向变化、40B 容量增加及末段曲线边界。 旧覆盖：deepseek-engram-memory。 新条目：appendix-deepseek-engram-training-loss。
- **表 3、图 4 与图 7 · 实体案例、表示探针与门控可视化 · PDF p.14**：excluded。表 3 复引先前工作的单个实体例子，层间对齐与门控图作解释证据，未作为关模块后或等预算训练的独立分数。

剩余：100B 卸载实验的稠密骨干结果不能给出 MoE 集群中 PCIe 与专家通信并发的吞吐。

### deepseek-v3-insights

- **表 1 · BF16 KV cache · PDF p.4**：added。补 BF16 口径的三个绝对字节规模。 旧覆盖：deepseek-mla。 新条目：appendix-deepseek-v3-insights-bf16-bytes。
- **表 2 · Computational cost per token · PDF p.4**：added。补报告直接给出的四个计算量和固定长度。 新条目：appendix-deepseek-v3-insights-reported-flops。
- **表 3 · Network topology comparison · PDF p.9**：added。补表列交换机数与总价、每端点价的分母。 旧覆盖：audit-dsq-insights-network-planes。 新条目：appendix-deepseek-v3-insights-topology-cost。
- **表 5 · 64B CPU side end-to-end latency · PDF p.11**：added。补两种网络的同叶与跨叶小包测量，及 NVLink 的适用边界。 旧覆盖：audit-dsq-insights-network-control。 新条目：appendix-deepseek-v3-insights-small-packet。
- **表 4、图 5–7 · 训练与集体通信 · PDF p.10**：already-covered。网络训练吞吐、步时及两套 MFU 的已有记录；基准与拓扑命名保持原口径。 旧覆盖：audit-dsq-insights-network-control。

剩余：表 3 是拓扑成本估计，表 5 为 64 字节的 CPU 端到端试验；两者都缺少目标集群真实采购或整步性能数据。

### deepseek-v32

- **§2.1 式 1–2 · Lightning Indexer · PDF p.3**：added。补索引头公式的操作顺序及可用 FP8 的具体部件。 旧覆盖：deepseek-dsa-indexer。 新条目：appendix-deepseek-v32-relu-indexer。
- **图 3；§2.3 页 5 · H800 服务 · PDF p.6**：added。补短序列专用分支及成本曲线硬件和假定租价。 新条目：appendix-deepseek-v32-masked-prefill。
- **附录 A 图 7 · MHA / MQA modes · PDF p.20**：added。补前代三阶段的内核模式对照与 DSA 选中状态的共享边界。 旧覆盖：轻量索引与主注意力。 新条目：appendix-deepseek-v32-mla-modes。
- **§2.2 · Long Context Eval · PDF p.5**：added。补外部长任务、4 分差值与被评估检查点。 旧覆盖：相同后训练对照。 新条目：appendix-deepseek-v32-long-parity。
- **图 2、式 3–4 · 稠密预热与稀疏继续训练 · PDF p.4**：already-covered。两段步数、序列批及 token、梯度隔离与教师支持集已收录。 旧覆盖：deepseek-dsa-indexer；audit-dsq-v32-indexer-kl-target。
- **表 1–9、图 4–6、附录 B–D（页 20–23） · PDF p.20**：excluded。Agent 环境、RL 步数、思考模板、竞赛及工具模式属于后训练或推理评估，未转录为预训练能力。

剩余：短预填充切换 masked MHA 的具体长度阈值及调度细节未在图 3 给出。

### deepseek-v4

- **图 5；§3.1 页 16 · 专家波次 · PDF p.15**：added。补图示理论值、实测范围与推理负载边界。 新条目：appendix-deepseek-v4-wave-speed。
- **§3.1 · Computation–Communication Ratio · PDF p.16**：added。补报告明示的 6,144 比值和成立所需的通信口径。 新条目：appendix-deepseek-v4-bandwidth-bound。
- **§3.5.2 · On-Disk KV Cache Storage · PDF p.23**：added。补三种 SWA 磁盘策略、块尾与无本地状态时的回放上界。 新条目：appendix-deepseek-v4-checkpoint-cache。
- **表 1 · 基座评估 · PDF p.28**：added。补两类代码指标的反向排序及 Flash/Pro 数学反例。 新条目：appendix-deepseek-v4-base-counterexample。
- **§4.2.3 · Anticipatory Routing / SwiGLU Clamping · PDF p.26**：already-covered。旧步路由、启用期间墙钟影响和激活截断已经逐项收录。 旧覆盖：audit-dsq-v4-anticipatory-activation；audit-dsq-v4-swiglu-linear-gate。
- **表 2–14；附录 A–B（页 54–58） · PDF p.55**：excluded。作者信息、推理模式与模板、对齐后代码、搜索与中文写作评测，均不隔离基座训练因素。
- **图 6 · Classical KV cache and state cache · PDF p.22**：added。补状态块与分页的生命周期及最小公倍数对齐。 旧覆盖：deepseek-v4-context-parallel。 新条目：appendix-deepseek-v4-cache-layout。

剩余：未公开各代理复跑的方差或 V4-Pro 稠密起始阶段的确切 token 数。

### deepseek-v41

- **§3.1.1 · Balanced image sharding · PDF p.17**：added。在已有图像分片记录之外，补单 token 时间判据和小模型面临的反向瓶颈。 旧覆盖：audit-dsq-v41-separated-encoder。 新条目：appendix-deepseek-v41-io-cancel。
- **§3.2.2 · Encoder SWA Bounded Replay · PDF p.20**：added。补回放段与新后缀分别可写哪些状态，以及命中点改变近似结果。 旧覆盖：deepseek-v41-csa2。 新条目：appendix-deepseek-v41-replay。
- **表 1 · Base 模型同协议对照 · PDF p.24**：added。补基础模型代码与长文方向不同的原始行和等档规则。 新条目：appendix-deepseek-v41-base-metrics。
- **表 1 · Multimodal；图 6 页 25 · PDF p.24**：added。补视觉四项协议及其缺测对照，与留出文本 BPB 的不同分母。 新条目：appendix-deepseek-v41-vision-eval。
- **§4.2.2 · ViT 两阶段训练 · PDF p.23**：already-covered。图文对规模、分辨率、临时 LLM 与接入主干时的冻结边界已有记录。 旧覆盖：deepseek-v41-vision-pretraining；audit-dsq-v41-vision-unfreeze。
- **表 2–5、图 7–12；附录 A–C（页 46–51） · PDF p.47**：excluded。作者表、后训练与推理强度、脚手架版本、轨迹长度惩罚，不用于解释预训练基座得分。
- **图 2 · Single-token Decode FLOPs · PDF p.5**：added。补原文给出的序列增长倍数与单 token decode 计算增长幅度。 旧覆盖：deepseek-v41-csa2。 新条目：appendix-deepseek-v41-decode-scaling。

剩余：报告未把长序列预训练、视觉数据、骨干结构对 held-out BPB 的贡献逐项消融；不同命中位置的局部回放误差分布亦未给出。

### qwen2-audio

- **图 1 · 结果雷达图 · PDF p.2**：excluded。同一批结果的概览，可复核数值见表 2。
- **图 2 · 三阶段训练 · PDF p.3**：already-covered。已记录音频条件文字预测、SFT 和 DPO 的顺序。 旧覆盖：交互模式与后训练。
- **图 3 · 预训练时长 · PDF p.4**：already-covered。精确小时数已有抽取。 旧覆盖：audit-dsq-q2-audio-chart-hours。
- **表 1 · 任务、划分与指标 · PDF p.5**：added。对话裁判分还依赖实际返回的样本 新条目：appendix-qwen2-audio-air-coverage。
- **表 2 · 多任务和 AIR-Bench 结果 · PDF p.6**：added。同张 ASR 表的零样本条件因数据集而异；对话裁判分还依赖实际返回的样本；两类声音分类在同次模型更新中方向不同 新条目：appendix-qwen2-audio-asr-exposure、appendix-qwen2-audio-air-coverage、appendix-qwen2-audio-sound-tasks。
- **图 4 · 语音对话一 · PDF p.7**：excluded。该图展示一次交互，未给出重复样本或定量对照。
- **图 5 · 语音对话二 · PDF p.8**：excluded。该图展示一次交互，未给出重复样本或定量对照。
- **图 6 · 语音与环境声 · PDF p.9**：excluded。该图展示一次交互，未给出重复样本或定量对照。
- **图 7 · 语音分析 · PDF p.10**：excluded。该图展示一次交互，未给出重复样本或定量对照。
- **图 8 · 声音分析 · PDF p.11**：excluded。该图展示一次交互，未给出重复样本或定量对照。
- **图 9 · 音乐分析 · PDF p.12**：excluded。该图展示一次交互，未给出重复样本或定量对照。
- **图 10 · 混合音频分析 · PDF p.13**：excluded。该图展示一次交互，未给出重复样本或定量对照。
- **§2 · 音频条件下的偏好对与参照策略 · PDF p.4**：added。音频输入在偏好对中保持一致 新条目：appendix-qwen2-audio-preference-triplet。

剩余：报告未给出三类时长对应的文本目标数、各任务采样率，以及 AIR-Bench 所有系统都成功响应的共同子集得分。

### qwen1

- **图 1 · 模型谱系 · PDF p.3**：excluded。该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。
- **图 2 · 发布基座综合表现 · PDF p.5**：excluded。该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。
- **图 3 · 多语言压缩率 · PDF p.6**：already-covered。分词成本已有课程条目，图未控制语料外推。 旧覆盖：qwen-tokenizer-spending。
- **表 1 · 主训练结构和更新参数 · PDF p.7**：already-covered。初代批量和优化器已有课程锚点。 旧覆盖：qwen-early-optimization。
- **表 2 · 基座综合成绩 · PDF p.8**：excluded。OpenCompass/发布结果混合取强基线。提示条件已在附录 A.2.1 登记，完整排名留在原表。
- **表 3 · 推理外推组合 · PDF p.9**：added。同一 7B 基座逐项叠加外推开关 旧覆盖：audit-dsq-q1-context-inference-control。 新条目：appendix-qwen1-length-switches。
- **表 4 · 偏好预训练与奖励模型 · PDF p.11**：excluded。偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。
- **表 5 · 对齐后问答 · PDF p.12**：excluded。偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。
- **图 4 · 对话偏好人工比较 · PDF p.13**：excluded。偏好建模与聊天微调后的评估；与基座相同监督边界的对照缺失，附录人工案例另列。
- **表 6 · 中文工具调用 · PDF p.13**：excluded。此表考查工具选择/格式；课程此次选有明确判分器的解释器表 7、8 及附录 A.3。
- **表 7 · 工具代码可执行性 · PDF p.14**：added。执行成功和满足可视化请求分别打分 新条目：appendix-qwen1-tool-oracle。
- **表 8 · 工具最终回答正确性 · PDF p.14**：added。执行成功和满足可视化请求分别打分 新条目：appendix-qwen1-tool-oracle。
- **表 9 · Hugging Face Agent · PDF p.15**：excluded。此表考查工具选择/格式；课程此次选有明确判分器的解释器表 7、8 及附录 A.3。
- **表 10 · 代码 pass@1 · PDF p.18**：excluded。代码发布版或外部模型的 pass@1。训练条件由 §4.1 单列，表内未给同权重、同查询下的配方开关。
- **表 11 · 多语代码生成 · PDF p.19**：excluded。代码发布版或外部模型的 pass@1。训练条件由 §4.1 单列，表内未给同权重、同查询下的配方开关。
- **表 12 · 数学专用模型 · PDF p.19**：excluded。数学专用聊天模型的终点评分，混有提示及工具差别；第 5 节直接做数学 SFT，没有可分出的数学 CPT。
- **表 13 · MMLU 分科 · PDF p.37**：added。附录考试表的示例数与基线来源 新条目：appendix-qwen1-fewshot。
- **表 14 · C-Eval 分科 · PDF p.37**：added。附录考试表的示例数与基线来源 新条目：appendix-qwen1-fewshot。
- **表 15 · 其他考试集 · PDF p.38**：added。附录考试表的示例数与基线来源 新条目：appendix-qwen1-fewshot。
- **表 16 · 知识与理解任务 · PDF p.39**：excluded。OpenCompass 的知识/自然推理细目。A.2.1 已说明不同任务的 shot 和基线选取；题级得分留原表。
- **表 17 · 自然语言推理 · PDF p.39**：excluded。OpenCompass 的知识/自然推理细目。A.2.1 已说明不同任务的 shot 和基线选取；题级得分留原表。
- **图 5 · 工具读取 CSV 的案例 · PDF p.59**：added。执行成功和满足可视化请求分别打分 新条目：appendix-qwen1-tool-oracle。
- **§4.1 · 代码继续预训练 · PDF p.17**：added。代码继续预训练的 90B token 和分尺寸学习率 新条目：appendix-qwen1-code-cpt。
- **附录 A.1.1 · 对话数据格式 · PDF p.36**：added。ChatML 角色边界来自对齐阶段的专用符号 新条目：appendix-qwen1-chat-delimiters。
- **附录 A.2.1 · 自动评估的 shot 数与基线来源 · PDF p.36**：added。附录考试表的示例数与基线来源 新条目：appendix-qwen1-fewshot。
- **附录 A.2.2 · 人工评估及逐例 Elo · PDF p.40**：excluded。第 40–58 页给中文题及英译、各系统回答和评级，未构成训练对照。
- **附录 A.3 · 解释器分析 · PDF p.58**：added。执行成功和满足可视化请求分别打分 新条目：appendix-qwen1-tool-oracle。

剩余：未分别披露代码继续预训练的语言配比、各模型实际更新次数及其独立通用能力保留对照。

### qwen2

- **表 1 · 稠密与稀疏配置 · PDF p.5**：already-covered。已有稠密转专家结构与随机重置比例。 旧覆盖：qwen-upcycling-experts。
- **表 2 · 70B 级基座 · PDF p.9**：excluded。报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。
- **表 3 · 中型基座 · PDF p.10**：excluded。报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。
- **表 4 · 7B 级基座 · PDF p.11**：excluded。报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。
- **表 5 · 小型基座 · PDF p.12**：excluded。报告按基座规模选取对手，任务列显示能力分布。原本的数据质量 7T/12T 决策已有条目，此处没有相同架构对两份语料的逐项曲线。
- **表 6 · 70B 级指令模型 · PDF p.13**：excluded。按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。
- **表 7 · 中型指令模型 · PDF p.14**：excluded。按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。
- **表 8 · 7B 级指令模型 · PDF p.15**：excluded。按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。
- **表 9 · 小型指令模型 · PDF p.15**：excluded。按尺寸报告指令模型终点；对齐作业的样本和更新条件另见 §4.2，不把发布版差异记作基础训练消融。
- **表 10 · 内部中文自动评估 · PDF p.16**：excluded。中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。
- **表 11 · 内部英文自动评估 · PDF p.16**：excluded。中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。
- **图 1 · 单针按深度与长度测试 · PDF p.17**：excluded。热力图测单事实检索；独立任务的精确结果见表 12。
- **表 12 · 长度分层与推理外推 · PDF p.17**：added。7B 长窗检索与问答对外推配置的反应不同 新条目：appendix-qwen2-q2-window。
- **表 13 · 多语人工评分 · PDF p.18**：excluded。中英或多语言内部评估汇总；表中未披露相关题目对应的预训练采样权重。
- **表 14 · 安全评估 · PDF p.19**：excluded。安全评估仅报告各类有害回答比例，缺少同一基座开关训练措施的配对试验。
- **表 15 · 严格重叠测试子集 · PDF p.19**：added。严格匹配后 HumanEval 的题集发生明显变化 新条目：appendix-qwen2-clean-human。
- **§3.1 · 预训练数据来源与多任务指令 · PDF p.6**：added。基础预训练也混入多任务指令 新条目：appendix-qwen2-instruction-in-base。
- **§4.2 · 监督微调的步长与长度 · PDF p.8**：added。指令微调有一套单独的更新配置 新条目：appendix-qwen2-sft-boundary。

剩余：严格过滤会改变测试集构成；表 15 没有逐条标记、各子集的难度匹配结果或重复实验置信区间。

### qwen25

- **图 1 · 历代数据规模 · PDF p.1**：already-covered。已有 7T 到 18T 的分阶段数据。 旧覆盖：分阶段数据。
- **表 1 · 各尺寸层数、注意力头与许可 · PDF p.3**：added。嵌入是否共享、可用上下文与输出上限要分列 新条目：appendix-qwen25-tie-and-release。
- **表 2 · 70B 级基座 · PDF p.8**：excluded。这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。
- **表 3 · 14B–30B 级基座 · PDF p.9**：excluded。这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。
- **表 4 · 7B 级基座 · PDF p.9**：excluded。这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。
- **表 5 · 小型基座 · PDF p.10**：excluded。这些是按容量分组的基座知识、数学与代码终点；表 1 提供尺寸条件，表内无分数据域的检查点，无法从终点复原 18T 中各域贡献。
- **表 6 · 70B 级指令模型 · PDF p.11**：excluded。不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。
- **表 7 · 中型指令模型 · PDF p.11**：excluded。不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。
- **表 8 · 7B 指令模型 · PDF p.12**：excluded。不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。
- **表 9 · 2B–4B 指令模型 · PDF p.12**：excluded。不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。
- **表 10 · 0.5B–1.5B 指令模型 · PDF p.13**：excluded。不同发布规模的 Instruct 综合评测；本次提取长窗 SFT 与 GRPO 配置，完整聊天排名留在原表。
- **表 11 · 内部英文自动评估 · PDF p.13**：excluded。语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。
- **表 12 · 内部中文自动评估 · PDF p.14**：excluded。语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。
- **表 13 · 70B 多语 · PDF p.15**：excluded。语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。
- **表 14 · 7B–14B 多语 · PDF p.15**：excluded。语言/领域分项用于发布版对话质量，未列各语言所见语料和对齐前后的同组检查点。
- **表 15 · 奖励模型多基准 · PDF p.16**：excluded。这是奖励模型的多套外部测试；作者说明该排名不能可靠预测用相应奖励模型训练后的 RL 策略表现。
- **表 16 · RULER 推理外推 · PDF p.17**：already-covered。已有 72B 在 32K/64K/128K 的同模型开关对照。 旧覆盖：audit-dsq-q25-inference-context-control。
- **表 17 · LV-Eval 与长对话 · PDF p.17**：added。检索命中与长文关键词召回采用不同判据 新条目：appendix-qwen25-long-readout。
- **图 2 · 1M passkey 检索 · PDF p.17**：added。检索命中与长文关键词召回采用不同判据 新条目：appendix-qwen25-long-readout。
- **图 3 · 不同硬件下首次输出加速 · PDF p.18**：added。稀疏注意力的算子缩减和首 token 加速不同 新条目：appendix-qwen25-first-token。
- **§4.3 · GRPO 的采样与更新计数 · PDF p.7**：added。GRPO 的批量按问答样本计 新条目：appendix-qwen25-grpo-unit。
- **§4.4 · Turbo 的长窗监督与强化学习 · PDF p.7**：added。Turbo 的长窗 SFT 与短指令 RL 新条目：appendix-qwen25-turbo-sft。

剩余：稠密/MoE 缩放搜索范围与 Turbo 的训练长度公开，但最终各基座批量和优化器配置、稀疏内核对端到端成本的拆分未列出。

### qwen3

- **表 1 · 稠密结构 · PDF p.3**：added。发布表的 32K 与 128K 随稠密型号而变 旧覆盖：架构数值变动。 新条目：appendix-qwen3-dense-window。
- **表 2 · MoE 配置 · PDF p.3**：already-covered。已有总量、激活量和路由参数。 旧覆盖：qwen3-moe-and-qknorm。
- **表 3 · 235B 基座 · PDF p.6**：excluded。同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。
- **表 4 · 32B 基座 · PDF p.6**：excluded。同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。
- **表 5 · 14B 和 30B 基座 · PDF p.7**：added。同代稠密/稀疏基座在不同任务上互有得失 新条目：appendix-qwen3-dense-sparse。
- **表 6 · 8B 基座 · PDF p.7**：excluded。同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。
- **表 7 · 4B 基座 · PDF p.8**：excluded。同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。
- **表 8 · 小型基座 · PDF p.8**：excluded。同管线下的 Base 横向成绩，固定任务协议可作选型参照。本轮取表 5 同代稠密/稀疏且分项变化不同的案例，其余型号成绩可在此页逐项复查。
- **图 1 · 后训练流程 · PDF p.9**：excluded。用于解释后训练格式与步骤；阶段变化的实际效果已登记表 21、22。
- **表 9 · 思考模式 SFT 样本 · PDF p.11**：excluded。用于解释后训练格式与步骤；阶段变化的实际效果已登记表 21、22。
- **表 10 · 多语评测语言范围 · PDF p.13**：excluded。按多语基准列受测语言。附录另列实际纳入 Belebele 的语种与分母，未将不同基准覆盖数相加。
- **表 11 · 235B 思考 · PDF p.14**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 12 · 235B 非思考 · PDF p.14**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 13 · 32B 思考 · PDF p.16**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 14 · 32B 非思考 · PDF p.16**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 15 · 中型模型思考 · PDF p.17**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 16 · 中型模型非思考 · PDF p.17**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 17 · 8B/4B 思考 · PDF p.18**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 18 · 8B/4B 非思考 · PDF p.18**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 19 · 小模型思考 · PDF p.19**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **表 20 · 小模型非思考 · PDF p.19**：excluded。同系列不同规模的发布版按思考模式分表；本轮选择表 21 的共同学生起点和表 22 的连续阶段，其余终点分数可回查原页。
- **图 2 · 推理输出预算扫描 · PDF p.20**：excluded。显示推理输出预算与数学、代码、STEM 结果的关系；曲线没有独立给出对应预训练配方变化，保留原图。
- **表 21 · 8B 后训练分支 · PDF p.21**：added。相同 8B 起点的在线蒸馏与强化学习 新条目：appendix-qwen3-eight-b。
- **表 22 · 32B 连续后训练阶段 · PDF p.21**：added。通用 RL 改善模式切换时，部分思考任务回落 新条目：appendix-qwen3-stage-tradeoff。
- **表 23 · RULER 按模式与长度 · PDF p.23**：already-covered。已有两档 MoE 的 128K、YaRN 及思考预算。 旧覆盖：audit-dsq-q3-ruler-yarn-controls。
- **表 24 · 西班牙语分项（思考/非思考） · PDF p.24**：added。同语种同模型下按任务检验推理模式 新条目：appendix-qwen3-spanish-mode。
- **表 25 · 法语分项（思考/非思考） · PDF p.24**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 26 · 葡萄牙语分项（思考/非思考） · PDF p.25**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 27 · 意大利语分项（思考/非思考） · PDF p.25**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 28 · 阿拉伯语分项（思考/非思考） · PDF p.26**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 29 · 日语分项（思考/非思考） · PDF p.26**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 30 · 韩语分项（思考/非思考） · PDF p.27**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 31 · 印度尼西亚语分项（思考/非思考） · PDF p.27**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 32 · 俄语分项（思考/非思考） · PDF p.28**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 33 · 越南语分项（思考/非思考） · PDF p.28**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 34 · 德语分项（思考/非思考） · PDF p.29**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 35 · 泰语分项（思考/非思考） · PDF p.29**：excluded。与表 24 结构一致的逐语言逐模式细目。选西班牙语同一模型作读表示例；其他语言原始成绩保留在对应原表，不外推样例。
- **表 36 · Belebele 语种与语族 · PDF p.30**：added。Belebele 的覆盖分母是 80 种受测语言 新条目：appendix-qwen3-language-denom。
- **表 37 · Belebele 按语族评分 · PDF p.30**：added。Belebele 的覆盖分母是 80 种受测语言 新条目：appendix-qwen3-language-denom。
- **§3.2 · 预训练三阶段 · PDF p.4**：already-covered。约 5T 推理数据的 S2 仍是预训练；已有独立条目。 旧覆盖：qwen3-staged-36t。
- **附录 A.1.1 · 长上下文 · PDF p.23**：already-covered。长度、模式与开关已有抽取。 旧覆盖：audit-dsq-q3-ruler-yarn-controls。
- **附录 A.1.2 · 多语言评估 · PDF p.23**：added。Belebele 的覆盖分母是 80 种受测语言 新条目：appendix-qwen3-language-denom。
- **§3.3 · 基础模型代码与多语评估协议 · PDF p.5**：added。同代稠密/稀疏基座在不同任务上互有得失 新条目：appendix-qwen3-dense-sparse。

剩余：8B 蒸馏分支提供增量 GPU 时，但表 21 未列共同起点、教师训练或端到端管线成本；119 种语言与方言也无逐语预训练 token。

### qwen25-omni

- **图 1 · 输入输出示意 · PDF p.1**：excluded。该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。
- **图 2 · Thinker–Talker 总览 · PDF p.3**：already-covered。已有 Thinker 与语音续写边界。 旧覆盖：audit-dsq-q25omni-talker-continuation。
- **图 3 · 时间对齐位置与交织 · PDF p.4**：already-covered。已有真实时间格、分块和切换模态偏移。 旧覆盖：qwen-omni-time-alignment；audit-dsq-q25omni-position-offset。
- **图 4 · DiT 波形解码注意力窗口 · PDF p.5**：added。输出波形前需要下一个声码块 新条目：appendix-qwen25-omni-decoder-lookahead。
- **表 1 · 纯文本评测 · PDF p.8**：excluded。表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。
- **表 2 · 语音识别与翻译 · PDF p.9**：excluded。ASR、翻译等任务需要各自计分；相同 Qwen 权重的等预算前后实验未列，保留原表的完整测试集拆分。
- **表 3 · 音频理解与语音问答 · PDF p.10**：excluded。表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。
- **表 4 · 可朗读指令子集 · PDF p.10**：added。可朗读任务先筛题再与文本基座对照 新条目：appendix-qwen25-omni-spoken-subset。
- **表 5 · 图像理解 · PDF p.11**：excluded。表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。
- **表 6 · 图像定位 · PDF p.11**：excluded。表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。
- **表 7 · 视频理解 · PDF p.12**：excluded。表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。
- **表 8 · 音视频联合理解 · PDF p.12**：excluded。表给发布版或不同专用模型的终点；输入模态、训练数据和输出协议未统一，本轮选表 4 的语音化题目条件与表 9/10 的语音生成配对行。
- **表 9 · 零样本语音合成 · PDF p.13**：added。Talker 的偏好排序如何对应难例 新条目：appendix-qwen25-omni-talker-pairs。
- **表 10 · 定制音色合成 · PDF p.13**：added。指定音色后按说话人拆分难例 新条目：appendix-qwen25-omni-voice-subset。
- **§4.3 · Talker 的偏好对与音色适配 · PDF p.7**：added。Talker 的偏好排序如何对应难例 新条目：appendix-qwen25-omni-talker-pairs。

剩余：报告没有给出每个 DiT 块对应的固定毫秒数、DPO 两项奖励的权重和各音色适配的样本量。

### qwen3-omni

- **图 1 · 模态任务总览 · PDF p.2**：excluded。该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。
- **图 2 · 模型信息通路 · PDF p.3**：already-covered。既有条目列出 Thinker–Talker 接口和多码本流式输出。 旧覆盖：Thinker–Talker 接口变化。
- **图 3 · AuT 编码器 · PDF p.4**：already-covered。已有监督数据配比、速率。 旧覆盖：audit-dsq-q3omni-aut-supervised-mix。
- **表 1 · 各模块规模与单流首包 · PDF p.6**：added。30B-A3B 标在 Thinker 上，Talker 自有规格 新条目：appendix-qwen3-omni-module-cost。
- **表 2 · 并发时延与生成速度 · PDF p.6**：excluded。展示 30A3 的部署并发与流式延迟。课程同比例说明选用 3.5 报告的同型号并发行；两代端到端数值不能脱离硬件直接比较。
- **表 3 · 语言/方言适用模态 · PDF p.7**：excluded。表按文本输入、语音输入及语音输出列支持语言，属发布接口范围，不提供各语种训练权重。
- **表 4 · 文本指令模型 · PDF p.10**：excluded。发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。
- **表 5 · 文本思考模型 · PDF p.10**：excluded。发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。
- **表 6 · 指令版本转写/翻译 · PDF p.10**：added。思考版本在直接转写上的词错率较高 新条目：appendix-qwen3-omni-asr-mode。
- **表 7 · 语音交互和推理 · PDF p.11**：excluded。该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。
- **表 8 · 指令版本音乐任务 · PDF p.11**：added。音乐分类的指标随标签结构变化 新条目：appendix-qwen3-omni-music-mode。
- **表 9 · 视觉指令模型 · PDF p.12**：excluded。发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。
- **表 10 · 视觉思考模型 · PDF p.12**：excluded。发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。
- **表 11 · 视听指令模型 · PDF p.13**：excluded。发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。
- **表 12 · 视听思考模型 · PDF p.13**：excluded。发布版在对应输入/输出协议上的终点，后训练与模型条件共同变化。本轮用表 16 的等计算量 Base 实验抽取原模态保留条件。
- **表 13 · 零样本合成 · PDF p.13**：excluded。语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。
- **表 14 · 多语言合成 · PDF p.14**：excluded。语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。
- **表 15 · 跨语音色合成 · PDF p.14**：excluded。语音合成横向对照包含不同产品、语言和声线；语音训练顺序记录在 §4.2，本次没有转录全部产品排名。
- **表 16 · 同期 Base 的早期模态混合 · PDF p.15**：added。受控早期混合下，视觉指标也会回落 新条目：appendix-qwen3-omni-base-retention。
- **表 17 · 思考版本转写/翻译 · PDF p.17**：added。思考版本在直接转写上的词错率较高 新条目：appendix-qwen3-omni-asr-mode。
- **表 18 · 思考版本音乐任务 · PDF p.17**：added。音乐分类的指标随标签结构变化 新条目：appendix-qwen3-omni-music-mode。
- **附录 9.1 · 思考版本的转写与音乐 · PDF p.17**：added。思考版本在直接转写上的词错率较高；音乐分类的指标随标签结构变化 新条目：appendix-qwen3-omni-asr-mode、appendix-qwen3-omni-music-mode。
- **附录 9.2 · 音频描述案例 · PDF p.17**：excluded。三个有原声音频的定性示例，未提供同输入基线或幻觉发生率。
- **§4.2 · Talker 的四个训练步骤 · PDF p.8**：added。Talker 的 CPT 清理发生在多语偏好优化之前 新条目：appendix-qwen3-omni-talker-curriculum。

剩余：表 16 未报告多随机种子方差或其他规模的等算力对照；附录也未量化思考模式中转写幻觉的频度。

### qwen25-vl

- **图 1 · 框架及视觉序列 · PDF p.3**：already-covered。输入尺寸、patch 和 merger 机制已有条目。 旧覆盖：qwen-vl-image-budget。
- **表 1 · ViT 与语言骨干 · PDF p.4**：already-covered。已有四个全局注意力层、窗口与 patch 参数。 旧覆盖：audit-dsq-q25vl-window-indexes。
- **表 2 · 三个预训练阶段的预算 · PDF p.8**：already-covered。已有 1.5T/2T/0.6T、更新模块与打包长度。 旧覆盖：qwen-vl-stage-gates。
- **表 3 · 发布视觉任务 · PDF p.11**：excluded。发布版通用视觉排行包含多任务，复现实例选用表 8 有明确输入上限的同源视频测试。
- **表 4 · 70B 纯文本任务 · PDF p.12**：excluded。纯文本分数比较多个 70B 级发布模型；缺少同基座等 FLOPs 的独立视觉阶段开关，本轮另用 Qwen3-Omni 表 16 看原模态保留。
- **表 5 · 文档和图表理解 · PDF p.13**：excluded。表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。
- **表 6 · 指代表达定位 · PDF p.14**：excluded。表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。
- **表 7 · 计数 · PDF p.14**：excluded。表内按不同任务、尺寸或外部专用系统列发布结果；原有训练数据已覆盖表格、框和点，本轮补入图文打分与 GUI 轨迹监督条件。
- **表 8 · 视频预算与定位 · PDF p.14**：added。视频评测同时限制帧数与视觉 token 新条目：appendix-qwen25-vl-video-caps。
- **表 9 · GUI 评测的离线与在线条件 · PDF p.15**：excluded。屏幕元素定位、离线 Android Control 与在线 AndroidWorld/OSWorld 混列，指标的分母不同，不排序汇总。
- **§2.2.1 · 交错图文的筛选与评分 · PDF p.6**：added。相关性之外，还要看图文是否互补 新条目：appendix-qwen25-vl-complement。
- **§2.2.1 · Agent Data，预训练 GUI 操作意图标注 · PDF p.8**：added。动作前后截图为 GUI 轨迹补监督 新条目：appendix-qwen25-vl-gui-transitions。
- **§2.3.1 · 监督微调的数据构成 · PDF p.9**：added。50% 的多模态样本占用更多 token 新条目：appendix-qwen25-vl-sft-units。

剩余：没有给不同视频长度、分辨率、采帧率在预训练中的联合分布；第 14 页测试上限不能反推训练平均开销。

### qwen3-vl

- **图 1 · 特征接入和视觉塔 · PDF p.3**：excluded。该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。
- **表 1 · S0–S3 预训练预算和窗口 · PDF p.4**：already-covered。已有准确 token、冻结对象和长度。 旧覆盖：qwen-vl-stage-gates。
- **表 2 · 235B 视觉任务 · PDF p.15**：excluded。发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。
- **表 3 · 中型视觉模型 · PDF p.16**：excluded。发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。
- **图 2 · 自建多语 OCR 测试 · PDF p.17**：excluded。自建多语言 OCR 的发布版分语种汇总。自建题集与公共文档问答不是同一测试协议，课程使用原文的标注数据构造条件。
- **表 4 · 小型视觉模型 · PDF p.18**：excluded。发布模型按尺寸汇总视觉任务，附录 B 给每项提示。此次抽取了实际手段对照或数据接口，保留完整视觉排行榜在原页。
- **表 5 · 235B 指令版文本任务 · PDF p.21**：excluded。发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。
- **表 6 · 235B 思考版文本任务 · PDF p.22**：excluded。发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。
- **表 7 · 中型指令版文本任务 · PDF p.22**：excluded。发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。
- **表 8 · 中型思考版文本任务 · PDF p.23**：excluded。发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。
- **表 9 · 小型指令版文本任务 · PDF p.23**：excluded。发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。
- **表 10 · 小型思考版文本任务 · PDF p.24**：excluded。发布版文本能力按尺寸和思考设置分组，未提供表 12 那样的单变量基座消融；此处不重复逐项排行榜。
- **表 11 · 视觉塔对照 · PDF p.24**：already-covered。已有相同 1.7B 底座和 1.5T 训练量下的视觉塔对照。 旧覆盖：audit-dsq-q3vl-vision-encoder-control。
- **表 12 · DeepStack 开关 · PDF p.24**：already-covered。已有同预算 15B-A2B 小跑和 InfoVQA、DocVQA、TVQA、均分。 旧覆盖：audit-dsq-q3vl-deepstack-control。
- **图 3 · 长视频插针的长度与深度 · PDF p.25**：added。训练窗内与 YaRN 外推的单帧检索分开验收 新条目：appendix-qwen3-vl-video-needle。
- **§3.2.3 · 文档解析的两种标注格式 · PDF p.6**：added。同一文档的 HTML 与 Markdown 监督边界不同 新条目：appendix-qwen3-vl-document-schema。
- **§3.2.5 · 3D 定位监督与相机参考系 · PDF p.7**：added。三维框需要相机坐标和九个自由度 新条目：appendix-qwen3-vl-camera-frames。
- **§4.2.1 · SFT 的样本混合、轮次与长度 · PDF p.10**：added。指令样本比例与两轮 SFT 的长度课程 新条目：appendix-qwen3-vl-sft-mix。
- **附录 A · 评测清单 · PDF p.33**：excluded。列出任务分类与文献，不单独重复正文同一组成绩。
- **附录 B.1 · STEM 与谜题 · PDF p.34**：excluded。按基准区分短选项与分步推理，未另构造一组训练实验。
- **附录 B.2 · 通用 VQA · PDF p.35**：excluded。答案提示属于复跑模板，保留在附录。
- **附录 B.3 · 对齐评测 · PDF p.36**：excluded。HallusionBench 是单个提示模板。
- **附录 B.4 · 文档理解 · PDF p.36**：excluded。题目文本和选择题作答格式用于复跑，与标注语料分开。
- **附录 B.5 · 二维及三维定位 · PDF p.37**：added。三维框需要相机坐标和九个自由度 新条目：appendix-qwen3-vl-camera-frames。
- **附录 B.6 · 空间推理 · PDF p.37**：excluded。逐任务开闭问答格式留在附录。
- **附录 B.7 · 多图 · PDF p.38**：excluded。多图问答输入示例，未变更模型结构。
- **附录 B.8 · 视频理解 · PDF p.38**：added。同一个教学视频的末帧在不同测试中有不同作用 新条目：appendix-qwen3-vl-video-questions。
- **附录 B.9 · 带工具的感知 · PDF p.40**：excluded。提示给出裁剪工具及图像索引，属于发布版评估。
- **附录 B.10 · 代码 · PDF p.41**：excluded。按任务规定图像到代码输出格式。
- **附录 B.11 · GUI 动作 · PDF p.42**：added。屏幕点击工具接收左上角原点的像素坐标 新条目：appendix-qwen3-vl-gui-pixels。

剩余：视觉针测试只覆盖显著单帧；缺少细小短时动作、多跳视频推理在 1M 的对照。SFT 的长/短重采样比例及各模态有效监督 token 未给。

### qwen35-omni

- **图 1 · 模态应用总览 · PDF p.2**：excluded。该项按发布模型或示例展示结果，缺少可单独归因的预训练变量。
- **图 2 · Thinker 与 Talker · PDF p.3**：already-covered。原有条目覆盖 ARIA 与混合注意力。 旧覆盖：qwen-omni-talker-rvq；qwen-omni-hybrid-attention。
- **图 3 · AuT 的训练与推理窗口 · PDF p.4**：added。音频编码器的动态窗口服务两种读法 旧覆盖：audit-dsq-q35omni-aut-language-mix；qwen-omni-time-alignment。 新条目：appendix-qwen35-omni-aut-window。
- **表 1 · 组件与首包 · PDF p.5**：already-covered。已有 Plus 单请求音频/视频端到端时延。 旧覆盖：qwen-omni-talker-rvq。
- **表 2 · 并发与首个可播放包 · PDF p.6**：added。同一 Plus 配置的并发与关键路径 新条目：appendix-qwen35-omni-latency-path。
- **表 3 · 支持语言与任务方向 · PDF p.7**：excluded。发布端文本、语音输入及输出覆盖按不同任务计数，不能当作全部语言均有等量训练数据。
- **表 4 · 文本任务 · PDF p.10**：excluded。发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。
- **表 5 · 语音任务 · PDF p.11**：excluded。发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。
- **表 6 · 视觉任务 · PDF p.12**：excluded。发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。
- **表 7 · 音视频联合任务 · PDF p.13**：excluded。发布产品的文本、视觉或声学评测；表 13–15 单列了可复现的分语言单位和翻译方向，未合并各任务均分。
- **表 8 · 零样本合成 · PDF p.13**：excluded。零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。
- **表 9 · 多语合成 · PDF p.14**：excluded。零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。
- **表 10 · 内部多语合成 · PDF p.14**：excluded。零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。
- **表 11 · 跨语音色合成 · PDF p.15**：excluded。零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。
- **表 12 · 定制音色合成 · PDF p.16**：excluded。零样本、多语、跨语和定制音色属于不同语音生成协议，不能与附录 FLEURS 的语音理解错误率混排。
- **表 13 · FLEURS ASR 分语言 · PDF p.26**：added。FLEURS 表中斜体语种按字、其余按词算错 新条目：appendix-qwen35-omni-cer-wer。
- **表 14 · FLEURS 从英/中翻出 · PDF p.27**：added。翻译同一语种也需要标注音频源和目标文字 新条目：appendix-qwen35-omni-translation-directions。
- **表 15 · FLEURS 翻入英/中 · PDF p.28**：added。翻译同一语种也需要标注音频源和目标文字 新条目：appendix-qwen35-omni-translation-directions。
- **§4.1 · Thinker 的跨模态后训练蒸馏 · PDF p.8**：added。让同一查询的文字条件指导音频条件 新条目：appendix-qwen35-omni-paired-distill。
- **附录 8.1 · 多语言转写与定向翻译 · PDF p.25**：added。FLEURS 表中斜体语种按字、其余按词算错 新条目：appendix-qwen35-omni-cer-wer。
- **§2.4 · Talker 音色条件和上下文 · PDF p.5**：added。Talker 的音色提示可以同时容纳文字与声码 新条目：appendix-qwen35-omni-talker-voice-condition。

剩余：AuT 动态窗口训练未给该代窗口尺寸/采样频率；报告也未逐语言给配对训练量或 Plus 与 Flash 等部署资源的实测时延。

### glm-infilling

- **表 1 · SuperGLUE 开发集 · PDF p.6**：excluded。SuperGLUE 开发集展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 2 · 摘要生成 · PDF p.6**：excluded。摘要生成展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 3 · Gigaword · PDF p.7**：excluded。Gigaword展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 4 · SQuAD 问题生成 · PDF p.7**：excluded。SQuAD 问题生成展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 5 · Yahoo 文本填空 · PDF p.7**：added。本轮补录遮掉更多文字以后，文本重构的成绩怎样变？。 新条目：appendix-china-glm-infilling-maskratio。
- **表 6 · 目标和读出消融 · PDF p.8**：added。本轮补录恢复多个空白时，固定次序的代价、每个缺口使用独立标记的反例、多 token 标签怎样评分。 新条目：appendix-china-glm-infilling-order、appendix-china-glm-infilling-sentinels、appendix-china-glm-infilling-readout。
- **表 7 · 预训练超参数 · PDF p.12**：added。本轮补录同深度的两套不同训练日程。 新条目：appendix-china-glm-infilling-recipe。
- **表 8 · 任务模板与标签词 · PDF p.13**：added。本轮补录多 token 标签怎样评分。 新条目：appendix-china-glm-infilling-readout。
- **表 9 · GLUE 开发集 · PDF p.15**：excluded。GLUE 开发集展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 10 · SQuAD 抽取式问答 · PDF p.15**：excluded。SQuAD 抽取式问答展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 空白填充示意 · PDF p.1**：already-covered。既有机制涵盖把文中连续片段替成占位符再自回归恢复。 旧覆盖：glm-blank-mask。
- **图 2 · 两部分注意力与位置 · PDF p.3**：already-covered。已有 Part A/B 可见性、缺口乱序和二维位置构造。 旧覆盖：glm-blank-mask。
- **图 3 · 情感分类模板 · PDF p.4**：added。图示把正负情感标签映射成 good/bad，补入读出机制。原课程的 attention mask 条目没有覆盖该例。 新条目：appendix-china-glm-infilling-readout。
- **图 4 · 零样例语言建模 · PDF p.7**：excluded。同时变化模型尺寸、生成目标和上下文可见性，语言建模与下游微调图分开。
- **附录 A · 预训练设置 · PDF p.11**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 A.1 · 预训练语料 · PDF p.11**：excluded。预训练语料的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 A.2 · 超参数 · PDF p.11**：added。本轮补录同深度的两套不同训练日程。 新条目：appendix-china-glm-infilling-recipe。
- **附录 A.3 · 实现 · PDF p.12**：excluded。实现的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B · 下游任务 · PDF p.12**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 B.1 · SuperGLUE · PDF p.12**：added。本轮补录多 token 标签怎样评分。 新条目：appendix-china-glm-infilling-readout。
- **附录 B.2 · 序列生成 · PDF p.13**：excluded。序列生成的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.3 · 文本填空 · PDF p.13**：added。本轮补录遮掉更多文字以后，文本重构的成绩怎样变？。 新条目：appendix-china-glm-infilling-maskratio。
- **附录 B.4 · 语言模型 · PDF p.13**：excluded。语言模型的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C · 其他理解任务 · PDF p.14**：excluded。其他理解任务的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 D · 生成样例 · PDF p.14**：excluded。生成样例一节提供输入输出样例，样本不构成控制实验。

剩余：表 6 没有逐任务的多随机种子区间，不能判断细小分差是否稳定。

### glm-130b-paper

- **表 1 · 百亿模型配置 · PDF p.2**：excluded。百亿模型配置展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 2 · 量化比较 · PDF p.7**：excluded。同报告更完整的量化尺度对照收于表 10，此处不重复成绩；硬件列表属于部署条件。
- **表 3 · Pile 平均 BPB · PDF p.7**：excluded。此处是同类大模型混合语料 BPB 的整体比较，没有等训练语料对照。
- **表 4 · BIG-bench-lite · PDF p.8**：excluded。BIG-bench-lite展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 5 · CrowS-Pairs · PDF p.21**：excluded。CrowS-Pairs展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 6 · StereoSet · PDF p.22**：excluded。StereoSet展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 7 · ETHOS · PDF p.22**：excluded。ETHOS展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 8 · 位置编码和 FFN 消融 · PDF p.25**：added。本轮补录用小模型分开检验位置编码和门控。 新条目：appendix-china-glm-130b-paper-pe。
- **表 9 · 实测解码速度 · PDF p.27**：excluded。对比架构、实现及解码环境同时变化的推理吞吐，无法拆出训练因素。
- **表 10 · 量化精度与尺度 · PDF p.29**：added。本轮补录同一量化规则在不同尺寸上的损失。 新条目：appendix-china-glm-130b-paper-quant。
- **表 11 · 完整配置 · PDF p.48**：already-covered。旧记录明确覆盖 AdamW ε、以样本计的日程、微批、分片、FP32 softmax 与动态缩放。表 11 是这些配置的共同来源，不宣称其所有实现开关已逐项讲解。 旧覆盖：audit-cn-g13-adam-epsilon；audit-cn-g13-lr-samples；audit-cn-g13-microbatch；audit-cn-g13-dp-shard；audit-cn-g13-fp32-softmax；audit-cn-g13-loss-scale。
- **表 12 · MIP 数据集 · PDF p.49**：already-covered。74 个 MIP 数据集、混入比例和生产采样更正已有记录；逐个数据集名留在原表，不复制为 74 项工程结论。 旧覆盖：glm-130b-corpus；audit-cn-g13-mip-switch。
- **表 13 · Pile 分领域 BPB · PDF p.39**：excluded。Pile 分领域 BPB展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 14 · BIG-bench-lite 明细 · PDF p.50**：excluded。BIG-bench-lite 明细展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 15 · 中文理解评测 · PDF p.51**：excluded。中文理解评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 16 · 单样例 GEM · PDF p.41**：added。本轮补录双向读取源上下文能如何改变条件生成？。 新条目：appendix-china-glm-130b-paper-bidirectional。
- **表 17 · Winograd · PDF p.43**：excluded。Winograd展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 18 · 闭卷问答 · PDF p.43**：excluded。闭卷问答展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 19 · 常识推理 · PDF p.43**：excluded。常识推理展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 20 · NLI 标签 · PDF p.44**：excluded。NLI 标签展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 21 · P-tuning v2 · PDF p.45**：excluded。P-tuning v2展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 评测和伦理概览 · PDF p.2**：excluded。评测和伦理概览展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · 单向与双向上下文 · PDF p.3**：excluded。单向与双向上下文展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 3 · 规范化试验 · PDF p.3**：already-covered。图中规范化候选的稳定性动机和正式 DeepNorm 选择已有记载，不从各轨迹估算新数值。 旧覆盖：glm-deepnorm-egs。
- **图 4 · 嵌入梯度收缩 · PDF p.5**：already-covered。旧课已解释输入嵌入梯度收缩与下降的梯度幅度；不将每一条曲线读成新超参。 旧覆盖：glm-deepnorm-egs。
- **图 5 · 权重分布与 INT4 尺度曲线 · PDF p.6**：added。连同表 10 解释训练后权重量化的尺度差异，分开权重分布与图 12–13 的激活统计。 新条目：appendix-china-glm-130b-paper-quant。
- **图 6 · MMLU · PDF p.8**：excluded。MMLU展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 7 · BIG-bench-lite · PDF p.8**：excluded。BIG-bench-lite展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 8 · 中文理解 · PDF p.9**：excluded。中文理解展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 提示毒性 · PDF p.22**：excluded。提示毒性展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 10 · 训练失稳与各次运行的曲线 · PDF p.23**：already-covered。图的 GLM 部分显示试训和正式运行中的损失尖峰，旧条目已记正式运行后期三次发散。OPT 和 BLOOM 面板是异构历史曲线，无法构成等预算归因对照。 旧覆盖：glm-deepnorm-egs。
- **图 11 · 流水线调度 · PDF p.26**：added。本轮补录报告的 3.8% 流水线空泡如何得到。 新条目：appendix-china-glm-130b-paper-bubble。
- **图 12 · 异常激活维度 · PDF p.27**：already-covered。已记跨位置与层涉及约 30% 特征维度；图展示的是并行切片上随 token 的分布。 旧覆盖：audit-cn-g13-outlier-profile。
- **图 13 · 异常激活通道 · PDF p.28**：already-covered。单个隐藏状态中少数异常维度的幅值及 99.98% 正常坐标已有记录。 旧覆盖：audit-cn-g13-outlier-profile。
- **图 14 · MIP 与可见性归因 · PDF p.29**：added。本轮补录混入指令对任务的影响有方向差异。 新条目：appendix-china-glm-130b-paper-mip。
- **图 15 · 量化权重分布 · PDF p.31**：excluded。量化权重分布用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **图 16 · BIG-bench-lite 全任务 · PDF p.40**：excluded。BIG-bench-lite 全任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 17 · SuperGLUE 的可见性 · PDF p.45**：excluded。SuperGLUE 的可见性展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 18 · 思维链提示 · PDF p.45**：excluded。思维链提示展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 19 · 检查点平滑增长任务 · PDF p.46**：excluded。检查点平滑增长任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 20 · 检查点涌现型任务 · PDF p.47**：excluded。检查点涌现型任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 21 · 训练故障时间线 · PDF p.54**：added。新增 GAU 与 GeGLU 的定性权衡。图中另有加载器种子、FP32 softmax 和 DeepNorm，旧课已有专项；设备征集和服务部署事件不作训练消融。 新条目：appendix-china-glm-130b-paper-gau。
- **附录 A · 偏见与毒性 · PDF p.21**：excluded。偏见与毒性聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 A.1 · CrowS-Pairs · PDF p.21**：excluded。CrowS-Pairs聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 A.2 · StereoSet · PDF p.21**：excluded。StereoSet聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 A.3 · ETHOS · PDF p.22**：excluded。ETHOS聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 A.4 · RealToxicPrompts · PDF p.22**：excluded。RealToxicPrompts聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 B · 技术细节 · PDF p.23**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 B.1 · 分词 · PDF p.23**：already-covered。已记双语 Unigram、文本词项范围与换行映射。 旧覆盖：audit-cn-g13-tokenizer-unigram。
- **附录 B.2 · 规范化 · PDF p.24**：already-covered。旧条目记录该报告的残差系数、指定矩阵缩放和实测稳定性边界。 旧覆盖：glm-deepnorm-egs。
- **附录 B.3 · 位置与前馈 · PDF p.24**：added。本轮补录用小模型分开检验位置编码和门控。 新条目：appendix-china-glm-130b-paper-pe。
- **附录 B.4 · 流水线 · PDF p.25**：added。本轮补录报告的 3.8% 流水线空泡如何得到。 新条目：appendix-china-glm-130b-paper-bubble。
- **附录 B.5 · 推理加速 · PDF p.27**：excluded。推理加速的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.6 · 激活异常值 · PDF p.27**：already-covered。已分别说明跨位置维度覆盖与单状态幅值两个统计口径。 旧覆盖：audit-cn-g13-outlier-profile。
- **附录 B.7 · 权重量化 · PDF p.28**：excluded。权重量化的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.7.1 · 量化定义 · PDF p.28**：excluded。量化定义的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.8 · 量化设置 · PDF p.28**：added。本轮补录同一量化规则在不同尺寸上的损失。 新条目：appendix-china-glm-130b-paper-quant。
- **附录 B.8.1 · 不同尺度量化 · PDF p.28**：added。本轮补录同一量化规则在不同尺寸上的损失。 新条目：appendix-china-glm-130b-paper-quant。
- **附录 B.8.2 · 权重分布 · PDF p.29**：excluded。权重分布的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.9 · 贡献归因 · PDF p.29**：added。本轮补录混入指令对任务的影响有方向差异。 新条目：appendix-china-glm-130b-paper-mip。
- **附录 B.10 · 训练经验 · PDF p.30**：excluded。训练经验的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C · 数据与评测 · PDF p.32**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 C.1 · MIP · PDF p.32**：already-covered。训练 token 混入量、74 数据集与中途更正已有出处。 旧覆盖：glm-130b-corpus；audit-cn-g13-mip-switch。
- **附录 C.2 · DeepStruct 模板 · PDF p.32**：excluded。DeepStruct 模板的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.2.1 · 对话状态跟踪 · PDF p.32**：excluded。对话状态跟踪的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.2.2 · 事件提取 · PDF p.33**：excluded。事件提取的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.2.3 · 实体关系联合提取 · PDF p.34**：excluded。实体关系联合提取的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.2.4 · 命名实体识别 · PDF p.36**：excluded。命名实体识别的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.2.5 · 关系分类 · PDF p.37**：excluded。关系分类的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.2.6 · 语义角色标注 · PDF p.38**：excluded。语义角色标注的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.3 · 外部基线出处 · PDF p.39**：excluded。外部基线出处的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.4 · Pile · PDF p.39**：excluded。Pile的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.5 · BIG-bench-lite · PDF p.40**：excluded。BIG-bench-lite的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.6 · MMLU · PDF p.40**：excluded。MMLU的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.7 · 中文理解 · PDF p.40**：excluded。中文理解的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.8 · 自然语言生成 · PDF p.41**：added。本轮补录双向读取源上下文能如何改变条件生成？。 新条目：appendix-china-glm-130b-paper-bidirectional。
- **附录 C.9 · Winograd · PDF p.43**：excluded。Winograd的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.10 · 闭卷问答 · PDF p.43**：excluded。闭卷问答的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.11 · 常识推理 · PDF p.44**：excluded。常识推理的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.12 · NLI 标签 · PDF p.44**：excluded。NLI 标签的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.13 · SuperGLUE · PDF p.44**：excluded。SuperGLUE的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C.14 · 思维链提示 · PDF p.45**：excluded。思维链提示的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 D · 检查点与能力 · PDF p.46**：excluded。检查点与能力的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E · 分工 · PDF p.52**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 E.1 · 筹备分工 · PDF p.52**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 E.2 · 训练分工 · PDF p.52**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 E.3 · 后训练分工 · PDF p.52**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 E.4 · 项目管理 · PDF p.52**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 E.5 · 设备支持 · PDF p.52**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 F · 训练时间线 · PDF p.53**：added。新增 GAU 与 GeGLU 的定性权衡。图中另有加载器种子、FP32 softmax 和 DeepNorm，旧课已有专项；设备征集和服务部署事件不作训练消融。 新条目：appendix-china-glm-130b-paper-gau。
- **附录 G · 更广影响 · PDF p.55**：excluded。更广影响聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 G.1 · 研究影响 · PDF p.55**：excluded。研究影响聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 G.2 · 开发者影响 · PDF p.55**：excluded。开发者影响聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 G.3 · 社会影响 · PDF p.55**：excluded。社会影响聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 H · 环境影响 · PDF p.56**：already-covered。实际用电 442.4 MWh、电网排放因子和估算 257.01 吨 CO₂ 已分别计算。 旧覆盖：glm-130b-energy-accounting。

剩余：论文没有从同一随机初始化重训两套 130B 来隔离 MIP 的贡献。

### chatglm-paper

- **表 1 · 四代开源检查点 · PDF p.4**：excluded。四代开源检查点展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 2 · 学科基准 · PDF p.8**：excluded。学科基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 3 · IFEval · PDF p.8**：added。本轮补录同一回复可按整条提示或单条指令计分。 新条目：appendix-china-chatglm-paper-ifeval。
- **表 4 · AlignBench · PDF p.9**：excluded。AlignBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 5 · LongBench-Chat · PDF p.10**：added。本轮补录长文评估按语言和模型版本记分。 新条目：appendix-china-chatglm-paper-language。
- **表 6 · 自然语言代码请求 · PDF p.10**：added。本轮补录自然请求下同时分开编程语言和提示语言。 新条目：appendix-china-chatglm-paper-ncb。
- **表 7 · 函数调用 · PDF p.11**：excluded。函数调用展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 8 · AgentBench · PDF p.11**：excluded。AgentBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 9 · All Tools · PDF p.12**：excluded。All Tools展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 10 · SafetyBench · PDF p.12**：excluded。SafetyBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 系列时间线 · PDF p.2**：already-covered。只回指语言模型时间线中的 2K、32K 与 128K/1M 窗口演变。图中代码、视觉、智能体产品的发布目录没有用于比较基础训练。 旧覆盖：长上下文并非单开配置。
- **图 2 · All Tools 对话例 · PDF p.3**：excluded。All Tools 对话例展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 3 · 版本演变 · PDF p.5**：already-covered。已覆盖同图语言模型的窗口演进。图中的工具能力、发布日期与版本级 MMLU 同时改变，不作为单项技术收益。 旧覆盖：长上下文并非单开配置。
- **图 4 · 工具调用流程 · PDF p.7**：excluded。工具调用流程用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **§2 · 技术体系与训练损失 · PDF p.5**：added。本轮补录跟踪下游能力时将预训练损失作为横轴。 新条目：appendix-china-chatglm-paper-lossclock。

剩余：LongBench-Chat 没有逐题公开多次模型评判的离散程度。

### glm-45-paper

- **表 1 · 正式结构与参数口径 · PDF p.3**：already-covered。当前引用覆盖主型和 Air 的主干宽度、专家尺寸、Q/KV 头数、层数与 QK-Norm 差异。 旧覆盖：glm-45-sparse；audit-cn-g45-widths。
- **表 2 · 基础模型对比 · PDF p.14**：excluded。原表为跨模型基座评测，没有同规模同语料的训练干预。
- **表 3 · 智能体评测 · PDF p.15**：excluded。智能体评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 4 · 推理评测 · PDF p.16**：excluded。推理评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 5 · 软件任务评测 · PDF p.16**：excluded。软件任务评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 6 · 聊天基准 · PDF p.17**：excluded。聊天基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 7 · SafetyBench · PDF p.18**：excluded。SafetyBench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 8 · 英文人工评价 · PDF p.18**：excluded。英文人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 9 · 中文人工评价 · PDF p.18**：excluded。中文人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 10 · 其他语言人工评价 · PDF p.19**：excluded。其他语言人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 11 · 逻辑难题人工评价 · PDF p.20**：excluded。逻辑难题人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 12 · 翻译人工评价 · PDF p.21**：excluded。翻译人工评价展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 发布能力汇总 · PDF p.1**：excluded。发布能力汇总展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · SWE 分数与参数量 · PDF p.3**：excluded。SWE 分数与参数量展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 3 · 预训练与中训阶段 · PDF p.4**：already-covered。原论文卡的多阶段预算与组织条目的打包策略分别涵盖 15T、7T 和后续三段，保留不同阶段的 token 口径。 旧覆盖：glm-45-packing；多阶段预算。
- **图 4 · 工具模板 · PDF p.7**：excluded。工具模板用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **图 5 · 数学 RL 难度课程 · PDF p.8**：added。本轮补录如何筛出稀有但可解的 RL 题。 新条目：appendix-china-glm-45-paper-curriculum。
- **图 6 · 数学 RL 长度课程 · PDF p.8**：added。本轮补录短到长的生成预算可能留下差距。 新条目：appendix-china-glm-45-paper-length。
- **图 7 · 代码与科学 RL 消融 · PDF p.9**：added。本轮补录按序列还是按 token 平均影响收敛、增加题型与数量未必改善科学推理。 新条目：appendix-china-glm-45-paper-loss、appendix-china-glm-45-paper-science。
- **图 8 · 浏览交互轮数 · PDF p.11**：excluded。浏览交互轮数展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 指令跟随 RL · PDF p.11**：excluded。指令跟随 RL展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 10 · Slime 架构 · PDF p.13**：excluded。Slime 架构展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 11 · TAU 用户提示 · PDF p.16**：excluded。TAU 用户提示展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 12 · CC-Bench 人工偏好 · PDF p.19**：excluded。CC-Bench 人工偏好展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 13 · 工具成功率与 token · PDF p.19**：excluded。工具成功率与 token展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **§2.2 · 源码与网页采样 · PDF p.4**：added。本轮补录代码语料的过滤对象和训练目标不是一回事。 新条目：appendix-china-glm-45-paper-fim。

剩余：图 5 的第二阶段同时调整题目与采样数，没有两因素完全交叉的方差估计。

### glm-5-paper

- **表 1 · MLA 消融 · PDF p.5**：already-covered。旧记录分别给出 Muon Split 的正反向结果和 MLA-256 改头维、减头数的控制条件。 旧覆盖：audit-cn-g5-mla-score；audit-cn-g5-mla-dim。
- **表 2 · 推测接受长度 · PDF p.5**：already-covered。旧记录涵盖共享训练与四个推测步下两模型 2.76/2.55 的接受长度。 旧覆盖：audit-cn-g5-mtp-three。
- **表 3 · 正式基座 MLA/DSA · PDF p.5**：already-covered。既有 MLA/DSA 基座四项比较含 HotpotQA 回落。 旧覆盖：audit-cn-g5-base-dsa-score。
- **表 4 · 未继续训练的 SWA · PDF p.7**：already-covered。已有无需训练、相同 4K 窗与 1:1 布局条件及 128K 对照，未逐列重录短窗得分。 旧覆盖：audit-cn-g5-untrained-swa。
- **表 5 · 等预算适配 GLM-9B · PDF p.7**：added。本轮补录搜索保留全注意力的位置仍有代码检索代价。 新条目：appendix-china-glm-5-paper-repoqa。
- **表 6 · Flash 索引器热身和联训 · PDF p.8**：already-covered。已有 Flash 基座、冻结主干与联合训练三行的 128K 比较；短窗各列留在原表。 旧覆盖：audit-cn-g5-flash-dsa。
- **表 7 · 模型能力汇总 · PDF p.23**：excluded。模型能力汇总展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 8 · CC-Bench-V2 · PDF p.25**：excluded。CC-Bench-V2展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 9 · SWE-rebench · PDF p.27**：excluded。SWE-rebench展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 10 · 正式模型超参 · PDF p.36**：already-covered。正式架构表的 QK/V 头维、LoRA、层数拆分及词表已由三项旧记录说明。 旧覆盖：audit-cn-g5-head-dim-correction；audit-cn-g5-depth-table；audit-cn-g5-tokenizer-size。
- **表 11 · 基础检查点分项 · PDF p.37**：added。本轮补录基础模型的代码和数学指标并不同步。 新条目：appendix-china-glm-5-paper-base。
- **表 12 · 前端题目分布 · PDF p.39**：excluded。前端题目分布用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **表 13 · 技术栈与验收项 · PDF p.39**：excluded。技术栈与验收项展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 综合能力 · PDF p.1**：excluded。综合能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · 综合指数 · PDF p.2**：excluded。综合指数展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 3 · 竞技场投票 · PDF p.3**：excluded。竞技场投票展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 4 · 长程任务成绩 · PDF p.3**：excluded。长程任务成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 5 · 训练阶段 · PDF p.4**：already-covered。原课按阶段区分主训、中训和结束后的 20B 稀疏适配。图中 SFT、RL 与跨阶段蒸馏属于右侧后训练流程，不将其预算并入左侧。 旧覆盖：audit-cn-g5-dsa-adapt；audit-cn-g5-main-lr；audit-cn-g5-mid-lr。
- **图 6 · SFT 损失 · PDF p.6**：already-covered。原论文卡的「稀疏对照」明确写同一 SFT 数据比较原 MLA 和 DSA 的训练损失；不把同阶段 loss 当作正式预训练指标。 旧覆盖：稀疏对照。
- **图 7 · 思考模式 · PDF p.10**：excluded。思考模式展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 8 · 浏览上下文策略 · PDF p.19**：excluded。浏览上下文策略展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 幻灯片奖励漏洞 · PDF p.20**：excluded。幻灯片奖励漏洞展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 10 · 前端应用裁判 · PDF p.25**：excluded。前端应用裁判展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 11 · 应用工程体验 · PDF p.28**：excluded。应用工程体验展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 12 · Telecom 用户模拟器 · PDF p.38**：added。本轮补录模拟用户的终止规则会改变成功率。 新条目：appendix-china-glm-5-paper-simulator。
- **图 13 · Retail 用户模拟器 · PDF p.39**：added。本轮补录模拟用户的终止规则会改变成功率。 新条目：appendix-china-glm-5-paper-simulator。
- **附录 A · 正式超参 · PDF p.36**：already-covered。附录的正式配置及其从 4.5 继承的超参，与 5 的两段学习率例外，都有独立旧记录。 旧覆盖：audit-cn-g5-head-dim-correction；audit-cn-g5-recipe-transfer；audit-cn-g5-main-lr；audit-cn-g5-mid-lr。
- **附录 B · 评价方法 · PDF p.36**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 B.1 · 基础模型 · PDF p.36**：added。本轮补录基础模型的代码和数学指标并不同步。 新条目：appendix-china-glm-5-paper-base。
- **附录 B.2 · ARC 类评估 · PDF p.36**：excluded。ARC 类评估的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.3 · 用户模拟器 · PDF p.37**：added。本轮补录模拟用户的终止规则会改变成功率。 新条目：appendix-china-glm-5-paper-simulator。
- **附录 B.4 · 实际工程评测 · PDF p.39**：excluded。实际工程评测的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.4.1 · 前端评价 · PDF p.39**：excluded。前端评价的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **§2.2 · 数学和科学语料 · PDF p.8**：added。本轮补录用分块聚合给长科学文献打分。 新条目：appendix-china-glm-5-paper-documents。

剩余：表 5 未给各变体同精度、同硬件下的端到端训练耗时。

### minimax-01-paper

- **表 1 · 缩放试验 FLOPs 核算 · PDF p.8**：excluded。各结构的参数及 FLOPs 为理论口径，未把近似式当成单卡实测速度。
- **表 2 · 架构拟合系数 · PDF p.9**：excluded。系数对应不同架构各自拟合，适用尺度与预算单位不可省略，未据此前推正式模型损失。
- **表 3 · 混合线性结构 · PDF p.11**：already-covered。已记录 1B hybrid-Lightning 与 hybrid-hgrn2 的吞吐和 NIAH；原表其他任务作为分项，不重复赋予新结论。 旧覆盖：minimax-01-ablation。
- **表 4 · 混合局部窗口 · PDF p.11**：added。本轮补录局部窗加宽时，检索分数不单调。 新条目：appendix-china-minimax-01-paper-window。
- **表 5 · 两组不同规模模块消融 · PDF p.13**：added。本轮补录混合结构在同表的不同任务上有得有失。 新条目：appendix-china-minimax-01-paper-hybrid。
- **表 6 · 长窗扩展日程 · PDF p.25**：already-covered。三次长窗的 budget、RoPE 基数、短中长三桶比例已有逐段条目。 旧覆盖：audit-cn-m01-long-ratios。
- **表 7 · 对齐日程 · PDF p.29**：excluded。对齐日程展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 8 · 学科基准 · PDF p.30**：excluded。学科基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 9 · RULER · PDF p.32**：excluded。RULER展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 10 · LongBench v2 · PDF p.32**：excluded。LongBench v2展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 11 · MTOB · PDF p.33**：excluded。MTOB展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 12 · 内部测评 · PDF p.34**：excluded。内部测评展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 13 · 视觉语言基准 · PDF p.39**：excluded。视觉语言基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 14 · MEGA-Bench 输入预算 · PDF p.68**：added。本轮补录同一多模态基准的输入预算不同。 新条目：appendix-china-minimax-01-paper-screens。
- **图 1 · 核心成绩 · PDF p.1**：excluded。核心成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · 预填充延时 · PDF p.3**：excluded。预填充延时展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 3 · 正式架构 · PDF p.4**：already-covered。既有 7:1 层序、GQA、MoE 与参数边界解释了图中重复单元。 旧覆盖：minimax-01-lightning。
- **图 4 · 等算力 MoE 与稠密 · PDF p.5**：excluded。MoE 和稠密采用等 FLOPs，但模型容量与 token 分配不同，未单独归因为路由。
- **图 5 · 线性注意力计算 · PDF p.6**：already-covered。旧条目的机制段给出块内掩码、跨块历史矩阵及逐 token 更新。 旧覆盖：minimax-01-lightning。
- **图 6 · 三类注意力缩放 · PDF p.9**：excluded。与表 2 同一缩放拟合，未从曲线像素读取额外精确分数。
- **图 7 · 不同规模的任务分数 · PDF p.10**：excluded。尺度与模型结构共同变化，已另给等规模的表 4 与表 5 试验。
- **图 8 · 训练吞吐 · PDF p.10**：already-covered。原论文卡「速度对照范围」给出图 8 的 3B、单节点 H800、1,024–65,536 的测量范围。曲线上其余各点没有按像素转换成精确读数。 旧覆盖：速度对照范围。
- **图 9 · EP 重叠 · PDF p.15**：already-covered。已记录分组计算与专家派发/回收重叠；示意图不提供计时消融。 旧覆盖：minimax-01-balance。
- **图 10 · EP-ETP 重叠 · PDF p.16**：already-covered。已解释专家张量和专家数据并行分组，以及通信组内串行与组间计算重叠。 旧覆盖：minimax-01-balance。
- **图 11 · 变长 Ring · PDF p.17**：already-covered。已有按原样本偏移构造可变长因果掩码的实现。 旧覆盖：audit-cn-m01-varlen-offset。
- **图 12 · 变长 LASP+ · PDF p.18**：already-covered。已有 256 对齐、本地前缀和跨 rank 选择所需片段。 旧覆盖：audit-cn-m01-lasp-varlen。
- **图 13 · 临界批量拟合 · PDF p.24**：already-covered。已有 50M/150M/600M 激活规模的临界批量拟合及四个提批损失阈值。 旧覆盖：audit-cn-m01-critical-batch。
- **图 14 · 4M NIAH · PDF p.25**：already-covered。旧条目明确将 4M vanilla NIAH 记为推理外推检索，和 1M 实际训练分开。 旧覆盖：minimax-01-curriculum。
- **图 15 · 中英多针 · PDF p.31**：excluded。中英多针展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 16 · 扩窗期翻译成绩 · PDF p.32**：excluded。扩窗期翻译成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 17 · 视觉标签分布 · PDF p.36**：added。原标签分布并非训练模块日程。新增一百万图文指令的实际抽样协议和图中可见部分。 新条目：appendix-china-minimax-01-paper-tags。
- **附录 A · 作者 · PDF p.49**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 B · 文字模型演示 · PDF p.50**：excluded。文字模型演示一节提供输入输出样例，样本不构成控制实验。
- **附录 B.1 · 学习新语言 · PDF p.50**：excluded。学习新语言一节提供输入输出样例，样本不构成控制实验。
- **附录 B.2 · 长对话 · PDF p.51**：excluded。长对话一节提供输入输出样例，样本不构成控制实验。
- **附录 B.3 · 图文论文摘要 · PDF p.52**：excluded。图文论文摘要一节提供输入输出样例，样本不构成控制实验。
- **附录 B.4 · 论文翻译 · PDF p.53**：excluded。论文翻译一节提供输入输出样例，样本不构成控制实验。
- **附录 B.5 · 歌词 · PDF p.58**：excluded。歌词一节提供输入输出样例，样本不构成控制实验。
- **附录 B.6 · 故事 · PDF p.59**：excluded。故事一节提供输入输出样例，样本不构成控制实验。
- **附录 B.7 · 诗歌 · PDF p.60**：excluded。诗歌一节提供输入输出样例，样本不构成控制实验。
- **附录 B.8 · 安全 · PDF p.60**：excluded。安全聚焦伦理或外部影响，未隔离预训练工程变量。
- **附录 B.9 · 搜索 · PDF p.61**：excluded。搜索一节提供输入输出样例，样本不构成控制实验。
- **附录 C · 视觉使用案例 · PDF p.62**：excluded。视觉使用案例一节提供输入输出样例，样本不构成控制实验。
- **附录 C.1 · 自然 · PDF p.62**：excluded。自然一节提供输入输出样例，样本不构成控制实验。
- **附录 C.2 · 日常 · PDF p.63**：excluded。日常一节提供输入输出样例，样本不构成控制实验。
- **附录 C.3 · 数字场景 · PDF p.65**：excluded。数字场景一节提供输入输出样例，样本不构成控制实验。
- **附录 C.4 · 特殊成像 · PDF p.67**：excluded。特殊成像一节提供输入输出样例，样本不构成控制实验。
- **附录 D · 评测设置 · PDF p.68**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 D.1 · MMLongBench-Doc · PDF p.68**：excluded。MMLongBench-Doc的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 D.2 · MEGA-Bench · PDF p.68**：added。本轮补录同一多模态基准的输入预算不同。 新条目：appendix-china-minimax-01-paper-screens。
- **附录 D.3 · MMMU 与 DocVQA · PDF p.68**：added。本轮补录规则判错后才调用模型裁判。 新条目：appendix-china-minimax-01-paper-judge。

剩余：表 4 没有给各个局部窗口 NIAH 结果的多种子波动。

### minimax-m1-paper

- **表 1 · 最大输入和生成长度 · PDF p.3**：excluded。最大输入和生成长度展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 2 · M1 评测结果 · PDF p.13**：excluded。M1 评测结果展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 最终成绩与推理成本 · PDF p.1**：excluded。最终成绩与推理成本展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · Qwen 基座上的 CISPO · PDF p.6**：already-covered。既有条目已注明 Qwen2.5-32B 基座的零 RL 对照、AIME 口径，以及约一半训练步追平 DAPO；并未回填为 M1 预训练节省。 旧覆盖：minimax-cispo。
- **图 3 · 训练与推理概率对齐 · PDF p.8**：added。本轮补录逐 token 概率一致性如何验收。 新条目：appendix-china-minimax-m1-paper-precision。
- **图 4 · RL 训练中的准确率和输出长度 · PDF p.15**：excluded。曲线跟踪 RL 过程中输出长度和正确率，两者共同上升，不能识别长度本身的收益。
- **附录 A · 作者 · PDF p.22**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **§2.1 · 持续预训练 · PDF p.4**：already-covered。旧条目已记平滑扩窗、不同层衰减与早层局部偏好，也已区分续训数据域和学习率阶段。 旧覆盖：audit-cn-m1-four-context；audit-cn-m1-pretrain-domain；minimax-m1-continual。
- **§3.2 · RL 数值稳定性 · PDF p.7**：added。本轮补录小梯度下的 AdamW 数值项。 新条目：appendix-china-minimax-m1-paper-adam。
- **§5 · RL 输出长度与训练失衡 · PDF p.12**：added。本轮补录RL 扩长的切换触发信号、正负轨迹的长度失衡。 新条目：appendix-china-minimax-m1-paper-advance、appendix-china-minimax-m1-paper-tails。

剩余：报告没有给出进入下一档输出窗口时困惑度收敛的数值阈值。

### minimax-m2-paper

- **表 1 · 小模型架构消融 · PDF p.4**：added。本轮补录两个设计在不同推理题型上的细小分差。 新条目：appendix-china-minimax-m2-paper-arc。
- **表 2 · 预训练注意力对照 · PDF p.5**：added。本轮补录翻译方向与评分器绑定。 新条目：appendix-china-minimax-m2-paper-bilingual。
- **表 3 · SFT 注意力对照 · PDF p.6**：already-covered。既有 SFT 后注意力比较含 SWE、τ² Telecom、IFBench、XBench-ds，已保留反向结果。 旧覆盖：audit-cn-m2-swa-sft。
- **表 4 · M2.7 发布评测 · PDF p.28**：excluded。M2.7 发布评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · M2.7 最终能力 · PDF p.1**：excluded。M2.7 最终能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · MTP 模块 · PDF p.7**：added。新增共享嵌入与输出头、分开归一化与逐预测深度损失；此前条目讲冻结及复制日程。 新条目：appendix-china-minimax-m2-paper-mtpgraph。
- **图 3 · 代码智能体轨迹构造 · PDF p.8**：excluded。代码智能体轨迹构造展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 4 · Forge RL 系统 · PDF p.20**：excluded。Forge RL 系统展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 5 · 有界 FIFO · PDF p.22**：already-covered。已有生成队列、窗口大小、乱序容忍与陈旧度算例。 旧覆盖：minimax-m2-offpolicy。
- **图 6 · 前缀树合并 · PDF p.23**：already-covered。已有共用前缀与分支可见性说明，只认作多轮轨迹训练优化。 旧覆盖：minimax-m2-offpolicy。
- **图 7 · 交错思考 · PDF p.25**：excluded。交错思考展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 8 · 迭代系统 · PDF p.26**：excluded。迭代系统展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 系列能力变化 · PDF p.29**：excluded。系列能力变化展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 10 · MLE Bench 多次试验 · PDF p.30**：excluded。MLE Bench 多次试验展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **附录 A · 作者 · PDF p.35**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **§3 · 预训练数据与扩窗 · PDF p.6**：added。本轮补录长窗训练样本由三类来源组成。 新条目：appendix-china-minimax-m2-paper-decaydata。

剩余：衰减期天然长文、拼接代码与同主题打包的 token 比例没有逐项列出。

### moonlight-muon

- **表 1 · 更新 RMS 与矩阵形状 · PDF p.6**：already-covered。已说明更新 RMS 依赖矩阵形状与 AdamW 例外。 旧覆盖：audit-cn-moon-rms-shape。
- **表 2 · 稠密缩放实验配置 · PDF p.7**：added。本轮补录按预算调优 AdamW 后才比较 Muon。 新条目：appendix-china-moonlight-muon-grid。
- **表 3 · Muon 与 AdamW 拟合 · PDF p.7**：added。本轮补录按预算调优 AdamW 后才比较 Muon。 新条目：appendix-china-moonlight-muon-grid。
- **表 4 · 约 1.2T 检查点 · PDF p.8**：excluded。约 1.2T 检查点展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 5 · 最终基准 · PDF p.9**：excluded。最终基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 6 · 交叉选择预训与 SFT 优化器 · PDF p.10**：added。本轮补录预训练与 SFT 的优化器可以独立更换。 新条目：appendix-china-moonlight-muon-sft。
- **表 7 · Qwen 起点的 SFT · PDF p.10**：added。本轮补录在另一种预训练起点上复核 SFT 优化器。 新条目：appendix-china-moonlight-muon-public。
- **表 8 · 更新 RMS 扫描 · PDF p.14**：already-covered。已有 0.1、0.2、0.4、0.8 的验证损失扫描，不将每一格训练状态统计当作独立效果。 旧覆盖：audit-cn-moon-rms-ablation。
- **表 9 · AdamW 分配预算拟合 · PDF p.14**：added。本轮补录按预算调优 AdamW 后才比较 Muon。 新条目：appendix-china-moonlight-muon-grid。
- **表 10 · 高成本模型成绩 · PDF p.17**：excluded。高成本模型成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · Muon 缩放概览 · PDF p.1**：excluded。Muon 缩放概览展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · 权重衰减消融 · PDF p.4**：already-covered。原论文卡记录 800M/100B token 的 AdamW、Muon 与加权重衰减的 Muon 对照，以及验证损失早晚阶段的反转。 旧覆盖：长训权重漂移。
- **图 3 · 优化器缩放 · PDF p.7**：added。本轮补录按预算调优 AdamW 后才比较 Muon。 新条目：appendix-china-moonlight-muon-grid。
- **图 4 · 谱熵与样本组 · PDF p.10**：added。本轮补录谱熵统计的采样单位。 新条目：appendix-china-moonlight-muon-spectrum。
- **图 5 · AdamW 超参搜索 · PDF p.15**：added。本轮补录按预算调优 AdamW 后才比较 Muon。 新条目：appendix-china-moonlight-muon-grid。
- **图 6 · 门值缩放计算 · PDF p.16**：added。新增模拟门值缩放的估计程序；原课已列标定值 2.446。 新条目：appendix-china-moonlight-muon-gatesim。
- **图 7 · 训练动态 · PDF p.17**：already-covered。旧课已记 (c,d) 的第一层大 logit 与其占比。另两幅将 Moonlight 和 Moonlight-A 的 loss、梯度范数随步数并列，本轮不从非平滑曲线反推精确分数。 旧覆盖：audit-cn-moon-attn-outlier。
- **图 8 · GSM8K 与算力 · PDF p.18**：excluded。GSM8K 与算力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 注意力奇异谱 · PDF p.18**：added。本轮补录谱熵统计的采样单位。 新条目：appendix-china-moonlight-muon-spectrum。
- **图 10 · FFN 奇异谱 · PDF p.19**：added。本轮补录谱熵统计的采样单位。 新条目：appendix-china-moonlight-muon-spectrum。
- **附录 A · 更新 RMS 推导 · PDF p.14**：already-covered。已有理想正交矩阵更新的 RMS 形状规律和表 8 的小规模验证损失。 旧覆盖：形状校准；audit-cn-moon-rms-ablation。
- **附录 B · AdamW 基线拟合 · PDF p.14**：added。本轮补录按预算调优 AdamW 后才比较 Muon。 新条目：appendix-china-moonlight-muon-grid。
- **附录 C · 架构 · PDF p.15**：already-covered。已记 MTP 删除、门值缩放和路由偏置调整；图 6 的缩放估计程序另以新增条目列出。 旧覆盖：audit-cn-moon-no-mtp；audit-cn-moon-route-rate。
- **附录 D · 稳定性 · PDF p.15**：already-covered。已有条目覆盖大 logit 的占比及 RMSNorm γ 衰减。附录的本次运行稳定性观察不能当作所有 Muon 模型的保证。 旧覆盖：audit-cn-moon-attn-outlier；audit-cn-moon-gamma-decay。
- **附录 E · 与高预算模型比较 · PDF p.16**：excluded。与高预算模型比较的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 F · 权重奇异谱 · PDF p.16**：added。本轮补录谱熵统计的采样单位。 新条目：appendix-china-moonlight-muon-spectrum。

剩余：优化器交叉试验未报告多个 SFT 随机种子的置信区间。

### kimi-k2-paper

- **表 1 · 知识改写与重复 · PDF p.5**：already-covered。早期检查点的三组 Wiki 改写/重复与 SimpleQA 准确率在原课程中已完整出现。 旧覆盖：kimi-k2-data。
- **表 2 · 配置比较 · PDF p.6**：already-covered。已有 K2 总/激活量、专家数与路由数、稠密层和分组配置。 旧覆盖：kimi-k2-topology；audit-cn-k2-active-exact。
- **表 3 · Instruct 评测 · PDF p.16**：excluded。Instruct 评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 4 · Base 评测 · PDF p.18**：excluded。公开基座比较缺少等训练量与等参数控制，保留在原评测而不当作架构归因。
- **表 5 · 评测插件清单 · PDF p.19**：excluded。评测插件清单展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 6 · 安全评测 · PDF p.19**：excluded。安全评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 发布成绩 · PDF p.1**：excluded。发布成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · 异常注意力分数 · PDF p.4**：already-covered。旧条目明确引用图 2 的中等规模异常最大 logit 与阈值干预。 旧覆盖：kimi-k2-qkclip。
- **图 3 · 生产训练损失 · PDF p.5**：already-covered。旧条目的限制栏记载无 loss spike 是 K2 正式训练的观测；图略去开头、展示的逐步值不作平滑对照。 旧覆盖：kimi-k2-qkclip。
- **图 4 · 分块改写 · PDF p.6**：added。本轮补录改写长文时保留跨片段条件。 新条目：appendix-china-kimi-k2-paper-chunks。
- **图 5 · 稀疏度缩放 · PDF p.7**：added。本轮补录同损失的计算预算如何随专家池变化。 新条目：appendix-china-kimi-k2-paper-sparsity。
- **图 6 · 头数与验证损失 · PDF p.7**：added。本轮补录多一倍注意力头的预训练收益有多大。 新条目：appendix-china-kimi-k2-paper-heads。
- **图 7 · 流水线计算通信卸载 · PDF p.8**：already-covered。旧条目的 1F1B 调度含上一微批卸载与下一反向预取，该图并不报告速度对照。 旧覆盖：kimi-k2-activation。
- **图 8 · 工具轨迹 · PDF p.10**：excluded。工具轨迹展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 工具嵌入分布 · PDF p.10**：excluded。工具嵌入分布用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **图 10 · 检查点更新 · PDF p.14**：excluded。检查点更新展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 11 · 中文内部基准 · PDF p.29**：excluded。中文内部基准展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 12 · QK-Clip 小模型 · PDF p.30**：already-covered。已记小模型 τ=30 与不裁剪 Muon 的验证损失近似、下游未见明显退化。 旧覆盖：audit-cn-k2-qk-small。
- **图 13 · RL 权重同步 · PDF p.32**：excluded。RL 权重同步展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **附录 A · 作者 · PDF p.25**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 B · 工具模板 · PDF p.26**：excluded。工具模板的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 C · 评测协议 · PDF p.27**：excluded。评测协议的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 D · QK-Clip 小模型对照 · PDF p.29**：already-covered。同一 0.5B 激活/3B 总参数、τ=30 的规模与验证已由原记录处理。 旧覆盖：audit-cn-k2-qk-small。
- **附录 E · Muon 与 logit 爆炸假设 · PDF p.30**：added。本轮补录为何要监控投影的相对方向。 新条目：appendix-china-kimi-k2-paper-hypothesis。
- **附录 F · RL 裁判细则 · PDF p.31**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 F.1 · 核心量表 · PDF p.31**：excluded。核心量表的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 F.2 · 指定量表 · PDF p.31**：excluded。指定量表的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 F.3 · 局限 · PDF p.31**：excluded。局限的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 G · RL 引擎切换 · PDF p.32**：excluded。RL 引擎切换的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。

剩余：小模型稀疏度拟合没有给出相对于稀疏度 48 的生产集群墙钟或能耗倍数。

### kimi-k25-paper

- **表 1 · 融合时机对照 · PDF p.3**：already-covered。原记录已有三种时点与比例、OCR/视觉推理/文本推理逐项结果及预算条件。 旧覆盖：audit-cn-k25-vision-ratio-control；integrated-kimi-fusion-controls。
- **表 2 · 视觉 RL 前后文本能力 · PDF p.4**：added。本轮补录视觉 RL 前后可观测到文本任务变化。 新条目：appendix-china-kimi-k25-paper-visionrl。
- **表 3 · 训练模块日程 · PDF p.7**：already-covered。已有视觉塔、联合训练、中训的 token、序列长及可训练模块区分。 旧覆盖：kimi-k25-native-resolution；audit-cn-k25-vit-loss；audit-cn-k25-mid-yarn。
- **表 4 · 最终能力 · PDF p.12**：excluded。最终能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 5 · 输出与预算 · PDF p.13**：excluded。比较模型的输出长度与成绩，上游训练和解码协议不完全匹配，不归入基础训练。
- **表 6 · 单智能体与群体智能体 · PDF p.14**：added。本轮补录群体智能体的步数上限按角色记录。 新条目：appendix-china-kimi-k25-paper-limits。
- **图 1 · 最终成绩 · PDF p.1**：excluded。最终成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · 视觉 RL 曲线 · PDF p.4**：added。本轮补录视觉 RL 前后可观测到文本任务变化。 新条目：appendix-china-kimi-k25-paper-visionrl。
- **图 3 · 编排器与子智能体 · PDF p.5**：added。本轮补录并行工作的人时和完成时延怎样分开。 新条目：appendix-china-kimi-k25-paper-swarm。
- **图 4 · 群体 RL 动态 · PDF p.6**：added。本轮补录并行工作的人时和完成时延怎样分开。 新条目：appendix-china-kimi-k25-paper-swarm。
- **图 5 · token 效率 RL · PDF p.10**：excluded。token 效率 RL展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 6 · 智能体角色 · PDF p.14**：excluded。智能体角色用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **图 7 · 群体评测设置 · PDF p.14**：excluded。群体评测设置展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 8 · 延迟与正确率 · PDF p.15**：excluded。延迟与正确率展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 联合训练过程 · PDF p.22**：already-covered。旧条目已同时记录等图文预算、融入时点与比例联动，以及中晚融合时文本曲线先降再恢复。 旧覆盖：integrated-kimi-fusion-controls。
- **图 10 · 统一 RL 环境 · PDF p.24**：excluded。统一 RL 环境展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 11 · 长视频定性示例 · PDF p.29**：excluded。长视频定性示例用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **图 12 · 视觉工具示例 · PDF p.30**：excluded。视觉工具示例用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **附录 A · 作者 · PDF p.20**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 B · 预训练 · PDF p.22**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 B.1 · 图文联合训练 · PDF p.22**：already-covered。旧条目已同时记录等图文预算、融入时点与比例联动，以及中晚融合时文本曲线先降再恢复。 旧覆盖：integrated-kimi-fusion-controls。
- **附录 B.2 · 文本流 · PDF p.22**：excluded。文本流的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 B.3 · 视觉流 · PDF p.23**：added。本轮补录视觉资料可以兼有文字识别与问题重构监督。 新条目：appendix-china-kimi-k25-paper-visionmix。
- **附录 C · 基础设施 · PDF p.23**：already-covered。附录 C 的 C.1 描述存储和加载；已有源文件、动态混配、恢复时的随机状态与数据一致性。 旧覆盖：audit-cn-k25-loader-resume。
- **附录 C.1 · 存储与加载 · PDF p.23**：already-covered。旧记录专指 S3 存储、动态编码/打包和断点恢复后的重现。 旧覆盖：audit-cn-k25-loader-resume。
- **附录 D · 统一 RL 环境 · PDF p.23**：excluded。统一 RL 环境的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E · 评测设置 · PDF p.24**：excluded。父章节概述，具体协议或实验以其子章节及表图的记录为准。
- **附录 E.1 · 通用协议 · PDF p.24**：excluded。通用协议的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E.2 · 基线 · PDF p.25**：excluded。基线的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E.3 · 文本评测 · PDF p.25**：excluded。文本评测的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E.4 · 图像与视频 · PDF p.25**：excluded。图像与视频的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E.5 · 编程 · PDF p.26**：excluded。编程的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E.6 · 智能体 · PDF p.26**：excluded。智能体的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E.7 · 计算机使用 · PDF p.27**：excluded。计算机使用的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 E.8 · 编排器与子智能体 · PDF p.27**：added。本轮补录并行工作的人时和完成时延怎样分开、群体智能体的步数上限按角色记录。 新条目：appendix-china-kimi-k25-paper-swarm、appendix-china-kimi-k25-paper-limits。
- **附录 E.9 · GDPval · PDF p.28**：excluded。GDPval的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。
- **附录 F · 可视化 · PDF p.31**：excluded。可视化的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。

剩余：表 2 缺少相同步数的纯文本 RL 控制组，视觉 RL 的独立贡献尚不确定。

### kimi-k3-paper

- **表 1 · 模型结构 · PDF p.11**：already-covered。原课覆盖共享/路由分支宽度、回升前 RMSNorm、专家数、正式模型规模及视觉塔尺寸。这里只标记这些结构，不把表图全部数值认作旧条目。 旧覆盖：kimi-k3-situ；kimi-k3-qb；kimi-k3-train-boundary。
- **表 2 · 发布模型能力 · PDF p.27**：excluded。发布模型能力展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 3 · 内部评测 · PDF p.29**：excluded。内部评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 4 · 网页开发评测 · PDF p.29**：excluded。网页开发评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **表 5 · 第三方评测 · PDF p.32**：excluded。第三方评测展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 1 · 最终成绩 · PDF p.1**：excluded。最终成绩展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 2 · K3 结构 · PDF p.3**：already-covered。原课覆盖共享/路由分支宽度、回升前 RMSNorm、专家数、正式模型规模及视觉塔尺寸。这里只标记这些结构，不把表图全部数值认作旧条目。 旧覆盖：kimi-k3-situ；kimi-k3-qb；kimi-k3-train-boundary。
- **图 3 · 限制衰减下界 · PDF p.5**：already-covered。已记录 −5 的 log-decay 下界、16-token tile 的累加区间与 BF16 运算约束。 旧覆盖：audit-cn-k3-kda-bf16。
- **图 4 · SiTU-GLU · PDF p.7**：already-covered。旧记录给出两支软上限、4 和 25 的系数及乘积幅值上限 100。 旧覆盖：kimi-k3-situ。
- **图 5 · 分位数均衡 · PDF p.8**：already-covered。原条目说明以 top-(k+1) 作门限、按专家边际分位数设置偏置，以及 mk/n 的目标负载。 旧覆盖：kimi-k3-qb。
- **图 6 · 视觉塔梯度 · PDF p.9**：already-covered。已分开 SigLIP 初始化和从头训练，同图 14K–16K 放大段的梯度尖峰已有对照。 旧覆盖：audit-cn-k3-vision-ablation。
- **图 7 · K2 与 K3 缩放曲线 · PDF p.11**：already-covered。旧条目已写明 K3 相对 K2 的约 2.5 倍来自 OOD 验证损失和整套配方调整，不能拆作某一模块的收益。 旧覆盖：kimi-k3-train-boundary。
- **图 8 · RL 扩展 · PDF p.13**：excluded。RL 扩展展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 9 · 知识图谱任务生成 · PDF p.15**：excluded。知识图谱任务生成展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 10 · 黑盒交互任务 · PDF p.17**：excluded。黑盒交互任务展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 11 · 流水线与卸载 · PDF p.19**：already-covered。与旧课交集为流水线上的梯度缓冲、跨 rank 传输及卸载/预取；各阶段的示意长度不能解释成实测速度。 旧覆盖：audit-cn-k3-grad-offload；audit-cn-k3-attnres-memory。
- **图 12 · 推理前缀缓存 · PDF p.23**：excluded。推理前缀缓存展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 13 · 推理成本 · PDF p.32**：excluded。推理成本展示评测或设计观察，本轮没有据此新增独立可迁移的结论。
- **图 14 · 核函数优化案例 · PDF p.33**：excluded。核函数优化案例用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **图 15 · 编译器案例 · PDF p.34**：excluded。编译器案例用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **图 16 · 聊天模板 · PDF p.46**：excluded。聊天模板用于解释流程或展示样例，未提供可孤立比较的训练变量。
- **附录 A · 作者 · PDF p.41**：excluded。作者与资源贡献名单，不提供可归因的训练实验。
- **附录 B · SiTU-GLU · PDF p.43**：already-covered。旧课给出两支软上限、sigmoid 和坐标幅值 100 的推理。附录的局部展开、与硬截断比较不另立重复结构条目。 旧覆盖：kimi-k3-situ。
- **附录 C · 分位数均衡推导 · PDF p.43**：added。本轮补录训练的两套门限只有一套随权重保存。 新条目：appendix-china-kimi-k3-paper-inference。
- **附录 D · 直方图分位数 · PDF p.44**：added。本轮补录分布式分位数的误差如何预算。 新条目：appendix-china-kimi-k3-paper-bins。
- **附录 E · MoonEP 上界 · PDF p.45**：added。增补定理 2 的极端分布与 ⌈E(R−1)/R²⌉ 紧致性构造，原课仅给定理 1 的上界。 新条目：appendix-china-kimi-k3-paper-redundancy。
- **附录 F · 聊天模板 · PDF p.46**：excluded。聊天模板的协议、推导或例子保留原页索引，未单列新的训练对照或课程建议。

剩余：附录的最优规划存在性证明未给生产线上各批实际冗余专家数的分布。


[验收记录](verification.md) · [DeepSeek审查](deepseek.md) · [Qwen审查](qwen.md) · [GLM/MiniMax/Kimi审查](china.md)
