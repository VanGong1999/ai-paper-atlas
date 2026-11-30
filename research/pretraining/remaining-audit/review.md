# 其余预训练增量独立复核

状态：已完成三包内容、24张新比较图、基础正式表图主题覆盖及最终集成复核。所报告问题已修正，未留未处理的P1/P2发现。本报告仅针对本轮remaining增量，不评共享工作区的其他任务改动。

## 发现

- P2：`src/data/pretraining/remaining/global.ts` → `lessonSections.architecture[0].example`：写“将路由drop率降到零后若验证loss不升反降，检查次选专家是否破坏了已学关联”。loss下降代表改善，诊断条件反了。建议改“验证loss不降反升或未改善”。证据：Switch PDF物理p29附录B，No-Token-Left-Behind没有产生预期质量和稳定性收益。已通知主线程，现已修正为“drop率减少但验证质量未改善”，并明确次选专家破坏关联是作者机制猜测。

## 已完成的数表复核

多模态全部8张新图、24行、69个非空数值格：LAION p42表6；DataComp p39–40表13；MAE p5表1a；HuBERT p8表V；EnCodec p10表5；Janus p10表5；Emu3 p20–21表7–8；VideoPoet p6–7表1。逐项比较指标方向、单位、分母、物理页、changed/heldConstant/notControlled。当前未发现需要更正的数值。核对了EnCodec反常RTF定义、HuBERT监督teacher差异、Emu3后训练/分辨率混杂和Janus缺测null，条件均保留。

全球全部8张新图、20行、46个非空数值格：Llama2 p47表16–17及p48表18；OLMo2 p26表14；Olmo3 p27表7；VeOmni p8度量定义及p16表4；Switch p10表3；GSPMD p10表3；Pathways p9–10表2。Switch图已采用原负logPPL透明取反为正logPPL，方向lower，原文负值保留在细节/row note；复验通过。OLMo2表14的mix E中GSM*60.5→43.0与caption“均不差”不一致，新增内容明确保留该反例，处理正确。

基础全部8张新图、24行、73个非空数值格：Attention p8–9表3；BERT p16表8；T5 p20表2；GLU p2表1；DoReMi p21表7；DCLM p62表18；FlashAttention p28表7；FlashAttention2 p12表1。原表内部对照数值、方向、成本P/M的分母、时间单位及训练吞吐口径均一致。总计24图、68行、188个非空指标格。

## 细节、去重与筛选抽查

已通读三包53/65/93条新增细节及8/8/7个课程小节（基础/多模态/全球，复核时快照）；与before.json中对应81个来源的旧论文卡details、有同源evidence的工程记录及dossier claims做人工主题对照。识别新数字、额外条件或机制边界与纯改写的差别。旧MAE卡已提及decoder消融但未列数值，本轮加入冻结探针与微调分歧有实质差量；SigLIP旧批量饱和条目与新曝光×批量交互也不同。

原文额外抽查：DINOv2 p9/p29（KoLeo/MIM及两种去重）；SigLIP2 p9/p17（密集度量与负向迁移）；Flamingo p35–36（多图与resampler）；BLIP2 p7/p12–13；LLaVA p9/p20；HellaSwag p11；MMLU p14；Llama3 p11/p58/p66；Olmo3 p91–92；OLMo2 p14；GShard p31；GSPMD p11。以上检查未发现把推理或后训练结果归因于预训练、缺测当零或跨代单因素归因的问题。

新增语义去重发现（P2，已修正）：`remaining-global-seed15vl-local-scaling`（Seed1.5-VL p14图3）被旧`seed-capability-curves`完整覆盖；`remaining-global-seed15thinking-streaming-version`（p8 SRS）被旧`seed-thinking-srs`覆盖。二者已从新增details移除，转为already-covered并精确引用旧claim；原内容保留一次。新增SFT超参、KARP等有实质差量的条目保留。

基础包约50个正式表图already-covered条目逐一做主题级核对发现（P2，已修正并复验）：RoFormer p8图2的长距衰减并未被旧“位置通过乘法进入”覆盖；GPT4o p32表11为新旧安全/过拒答分数，不是旧“TTS评测桥接”；Megatron-scaling p3图3为GPipe全前向/全反向，不是旧“虚拟流水阶段”；GPT3 p8表2.1的批量/学习率不能仅引用旧梯度噪声量测。另有DCLM p8表4（跨过滤方法）误指旧fastText阈值消融；FineWeb p22图13（两套MinHash召回曲线）超出旧FineWeb配置；GPT5 p5表1（产品前后继映射）误指旧系统路由机制。DoReMi p3图2只能由旧条目覆盖代理→目标流程，不能包括图内6.5pp/2.6×/8%观察；FA2 p4图1为原FA在线softmax，不能直接用旧FA2减少非matmul的实现条目覆盖。建议明确排除、换真实覆盖引用或严格限缩覆盖范围。主线程另发现Attention图2、BERT图2也有过宽映射；现已统一修正。Attention图2、BERT图2、RoFormer图2、DCLM表4、GPT4o表11、GPT5表1、FA2图1及Megatron-scaling图3转为明确排除；GPT3表2.1改指真实批量/学习率记录；FineWeb图13与DoReMi图2限定旧覆盖的具体局部，并明确未提取数值。其余正式图表already-covered理由也增加局部范围限定，避免整图整表穷尽暗示。

审阅了全球包各来源排除单元清单，尤其长报告中标有ablation/training/scaling的候选；排行榜、后训练榜单和案例有明确取舍，未发现已核对的关键训练消融被误排。自动发现的图表locator有正文引用及邻栏文字混入，单元计数不能解读为不同完整表的数量，也不能解读为逐格阅读量。

## 验证与集成

静态检查remaining/index.ts、appendix/index.ts、apply.ts、lessons.ts、comparison集成和论文卡筛选：81份本轮来源与首轮33份不重叠，currentAppendixForSource只指向本轮，累计allAppendix*继续包含两轮；筛选与标签分别使用current和累计查找，未增加重复论文卡。

`node --experimental-strip-types --test scripts/pretraining-remaining.test.mjs`首次运行6/7通过；唯一失败为基础包5个kind=derived条目缺derivation字段，已通知主线程，属于已知修正项。旧details/takeaways/课程保留一次、本轮合并、数表控制项、loss逻辑及Seed重复回归均通过。补齐后复跑通过；正式图表映射修正后最终复跑为8/8通过（新增“unrelated old topics”回归）。

## 范围限制

81份PDF/3174页是本轮固定来源总规模，**不是本审阅逐页逐式精读量**。本审阅优先核验全部新比较图，通读新增文本，按风险抽查原文与去重，并没有逐题重做MMMU/Gemini长案例、逐格转录全部排行榜或重新审校每个公式。本审阅不替代主线程的浏览器、多宽度/双主题及全项目构建验收。此次仅修改本文件；辅助中间提取放在output/remaining-review/，未修改实现。
