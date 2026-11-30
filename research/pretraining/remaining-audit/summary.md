# 其余预训练论文增量覆盖报告

固定范围：81/81 份论文、3174 个 PDF 页。上一轮五团队33份原报告保留，不把它们重复计入本轮。

本轮新增 211 项细节、82 条实践收获、23 节课程、24 组图（69 个指标）。累计逐篇细节 780、收获 382、课程段落 186、图 45 组。

逐单元判定 2177 个：291 个补充证据、429 个已有覆盖、1457 个明确排除。多个单元可支持同一新结论，不按单元数宣称新增细节数。

## 逐篇结果

| 来源 | 新细节 | 新收获 | 单元 | 实际审阅范围 |
| --- | ---: | ---: | ---: | --- |
| attention | 3 | 1 | 13 | 本轮按Attention Is All You Need的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表3 rows(D)；§5.4 Label Smoothing；§6.1 checkpoint averaging / beam search；附录 Attention Visualizations 图3。units逐项标明新增、既有主题和具体排除理由。来源PDF共15页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| bert | 2 | 1 | 19 | 本轮按BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录C.2 表8 Masking Procedures；§5.1 表5 Pre-training tasks。units逐项标明新增、既有主题和具体排除理由。来源PDF共16页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| t5 | 3 | 1 | 31 | 本轮按Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§3.4.2 表9 Repeating data；图6；§3.3.3 表6 Corruption rate；§3.2.2 表2 Architectural variants。units逐项标明新增、既有主题和具体排除理由。来源PDF共67页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| gpt2 | 2 | 1 | 24 | 本轮按Language Models are Unsupervised Multitask Learners的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§3.6 表4 Summarization；附录A.2 Text Memorization；图5。units逐项标明新增、既有主题和具体排除理由。来源PDF共24页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| gpt3 | 2 | 1 | 119 | 本轮按Language Models are Few-Shot Learners的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录C 表C.1 DROP行；附录D 表D.1 Total Compute。units逐项标明新增、既有主题和具体排除理由。来源PDF共75页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| sentencepiece | 2 | 1 | 11 | 本轮按SentencePiece: A simple and language independent subword tokenizer and detokenizer for Neural Text Processing的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.1 表1 Translation Results；§4.2 表2 Segmentation performance。units逐项标明新增、既有主题和具体排除理由。来源PDF共6页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| roformer | 2 | 1 | 11 | 本轮按RoFormer: Enhanced Transformer with Rotary Position Embedding的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.5.2 表4 Pre-training strategy；§4.5.4 表5；§4.5.5 Limitations。units逐项标明新增、既有主题和具体排除理由。来源PDF共14页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| rmsnorm | 1 | 1 | 25 | 本轮按Root Mean Square Layer Normalization的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§6.4 表10 CIFAR-10。units逐项标明新增、既有主题和具体排除理由。来源PDF共14页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| glu | 1 | 1 | 7 | 本轮按GLU Variants Improve Transformer的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表1 Heldout log-perplexity；§3。units逐项标明新增、既有主题和具体排除理由。来源PDF共5页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| scaling-laws | 2 | 1 | 36 | 本轮按Scaling Laws for Neural Language Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§2.1 表1 Parameter counts and compute；附录B.4 Suboptimal Model Sizes。units逐项标明新增、既有主题和具体排除理由。来源PDF共30页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| chinchilla | 1 | 1 | 40 | 本轮按Training Compute-Optimal Large Language Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.1 Model and training details；附录G。units逐项标明新增、既有主题和具体排除理由。来源PDF共36页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| adamw | 1 | 1 | 15 | 本轮按Decoupled Weight Decay Regularization的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录B.1 Normalized Weight Decay；B.2 p13。units逐项标明新增、既有主题和具体排除理由。来源PDF共19页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| data-constrained | 2 | 1 | 60 | 本轮按Scaling Data-Constrained Language Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录D 图9；附录E 图10；附录O 表13 Perplexity filtering。units逐项标明新增、既有主题和具体排除理由。来源PDF共50页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| pile | 2 | 1 | 37 | 本轮按The Pile: An 800GB Dataset of Diverse Text for Language Modeling的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录D.3 Downstream Validation Leakage；附录C.1 表6 Filtering Ratios。units逐项标明新增、既有主题和具体排除理由。来源PDF共39页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| deduplication | 1 | 1 | 26 | 本轮按Deduplicating Training Data Makes Language Models Better的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录E 表12 Memorized generation tokens。units逐项标明新增、既有主题和具体排除理由。来源PDF共22页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| refinedweb | 1 | 1 | 30 | 本轮按The RefinedWeb Dataset for Falcon LLM: Outperforming Curated Corpora with Web Data, and Web Data Only的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录E.1 表8 Deduplication approaches。units逐项标明新增、既有主题和具体排除理由。来源PDF共32页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| dolma | 2 | 1 | 112 | 本轮按Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录L 表3 Code mixture；附录F 图6 Tokenization analysis。units逐项标明新增、既有主题和具体排除理由。来源PDF共64页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| fineweb | 2 | 1 | 38 | 本轮按The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录F.1 Annotation Prompt；F.2；图17 p27；附录G 表3 Paloma domain comparison。units逐项标明新增、既有主题和具体排除理由。来源PDF共38页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| dclm | 3 | 1 | 56 | 本轮按DataComp-LM: In search of the next generation of training sets for language models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录K.1 表16 Text extractor profiling；附录J.2 表15 PageRank；Semantic deduplication p50；附录L.2.2 表18；L.2.3 p63。units逐项标明新增、既有主题和具体排除理由。来源PDF共89页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| doremi | 2 | 1 | 21 | 本轮按DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录C 表7 DRO objective ablations；附录C 表4–5 Per-domain / per-task。units逐项标明新增、既有主题和具体排除理由。来源PDF共27页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| megatron | 2 | 1 | 20 | 本轮按Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录 表8 Fixed batch speedup；附录 表7 Attention heads and scaling。units逐项标明新增、既有主题和具体排除理由。来源PDF共15页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| zero | 2 | 1 | 22 | 本轮按ZeRO: Memory Optimizations Toward Training Trillion Parameter Models的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表2 Theoretical vs measured；§10.1 p17；§10.5 Max Achievable Performance；表3 p18。units逐项标明新增、既有主题和具体排除理由。来源PDF共24页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| gpipe | 2 | 1 | 12 | 本轮按GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：表2 Normalized training throughput；§4 Trainability Challenges with Deep Models。units逐项标明新增、既有主题和具体排除理由。来源PDF共11页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| flashattention | 2 | 1 | 34 | 本轮按FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：附录E.4 表7 Runtime with FMHA；§4.1 表1 BERT-large Training time。units逐项标明新增、既有主题和具体排除理由。来源PDF共34页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| flashattention2 | 1 | 1 | 11 | 本轮按FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§4.2 表1 Training speed。units逐项标明新增、既有主题和具体排除理由。来源PDF共14页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| megatron-scaling | 2 | 1 | 24 | 本轮按Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§5.2 表2 PTD vs ZeRO-3；§5.10 Checkpoint Loading and Saving。units逐项标明新增、既有主题和具体排除理由。来源PDF共13页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| gpt4o | 1 | 1 | 18 | 本轮按GPT-4o System Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§3.3.1 表2 Voice output classifier。units逐项标明新增、既有主题和具体排除理由。来源PDF共33页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| gpt5 | 0 | 0 | 66 | 本轮按OpenAI GPT-5 System Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§2训练披露及系统卡附录的阶段边界。units逐项标明新增、既有主题和具体排除理由。来源PDF共63页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| gptoss | 2 | 1 | 38 | 本轮按gpt-oss-120b & gpt-oss-20b Model Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§2.5.2 Variable Effort Reasoning Training；§2.3 Tokenizer；附录1图17–18。units逐项标明新增、既有主题和具体排除理由。来源PDF共35页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| seed2 | 2 | 1 | 46 | 本轮按Seed2.0 Model Card的表图标题、实验/附录单元与所引物理页做增量审计；重点复核：§5.5 表15 Model-on-model diagnostics；附录A.4–A.5 表16 Workflow。units逐项标明新增、既有主题和具体排除理由。来源PDF共78页，这是文献长度而非逐页逐式全部精读的声明；未把定性样例、图像读点、同结果复列或未配平榜单扩写为新增。 |
| laion5b | 3 | 1 | 6 | 本轮原文范围：正文p5–13；Datasheet p24–32；附录C/E/F p33–46（着重p31–32、37–38、41–44）。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| datacomp | 4 | 1 | 7 | 本轮原文范围：正文p5–9；附录E–O p26–41（重点p27–30、35–40）；p42–66按任务表结构核对，未逐格转录。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| vit | 3 | 1 | 5 | 本轮原文范围：正文结构/结果p3–9；附录B–D p13–20、22。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| mae | 2 | 1 | 4 | 本轮原文范围：正文p3–8；附录A p11–12；重建组p13–14按图组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| dinov2 | 3 | 1 | 5 | 本轮原文范围：正文p4–10；评估表p12–20；数据/实现附录p29–32。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| clip | 2 | 1 | 4 | 本轮原文范围：正文p4–5、16、18–19；附录C–F p44–48；p20–25按偏差/用途组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| align | 2 | 1 | 4 | 本轮原文范围：正文p3–8；附录p14。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| siglip | 2 | 1 | 3 | 本轮原文范围：正文p3–9；附录p14–17（重点p15表8和噪声设置）。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| siglip2 | 2 | 1 | 3 | 本轮原文范围：方法p3–5；迁移/密集预测p8–11；附录p17–20。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| flamingo | 2 | 1 | 4 | 本轮原文范围：方法p4–6；主消融p8；附录A/B p23–37；定性/失败组p38–43。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| blip2 | 2 | 1 | 4 | 本轮原文范围：方法p3–4；结果p6–8；附录p12–13。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| llava | 2 | 1 | 4 | 本轮原文范围：正文p4–9；训练、数据、提示附录p20–25；演示组p15–19按组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| whisper | 2 | 1 | 4 | 本轮原文范围：正文方法p3–5；消融与长音频p11–13；标准化p21；原始评测和训练附录p22–28。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| wav2vec2 | 2 | 1 | 4 | 本轮原文范围：方法p2–5；消融p8；附录遮挡/微调p12–13；错误分析p17–18；完整消融p19。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| hubert | 2 | 1 | 4 | 本轮原文范围：全文非参考段p1–8，重点p7表IV、p8表V/VI和损失位置解释。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| encodec | 3 | 1 | 5 | 本轮原文范围：方法p2–6；消融/部署p9–10；附录p16–19。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| audiopalm | 3 | 1 | 5 | 本轮原文范围：方法/数据p4–8；消融p12–17；逐语种附录p25–27。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| videomae | 2 | 1 | 4 | 本轮原文范围：方法p3–5；消融p6–8；实现附录p16–20；p21–25按预测/重建图组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| chameleon | 2 | 1 | 4 | 本轮原文范围：数据/稳定性/实现p5–9；评估类别p24–27；p10–17按对齐与结果组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| emu3 | 3 | 1 | 4 | 本轮原文范围：方法p5–7；结果p8–10；数据/评估/后处理附录p20–21。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| janus | 2 | 1 | 4 | 本轮原文范围：方法p4–7；消融p10–11；语义tokenizer附录p14–15；演示p16–17按组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| janus-pro | 2 | 1 | 4 | 本轮原文范围：方法p3–5；结果p6–8。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| videopoet | 3 | 1 | 5 | 本轮原文范围：方法/实验p3–7；工程和评估附录p17–20；p13–16按规模/编辑组定位。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| gemma3 | 1 | 1 | 3 | 本轮原文范围：训练/结构p2–4；消融p7–9；评估表及协议p20–25。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| mmlu | 2 | 1 | 4 | 本轮原文范围：正文评估p5–7；附录分析p11–15；学科例p16–27按题例组排除。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| hellaswag | 2 | 1 | 5 | 本轮原文范围：正文构造与消融p3–8；附录实现/人审p11–12；示例p13–14按组排除。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| mmmu | 3 | 1 | 11 | 本轮原文范围：正文p4–8；学科分解p14–21；案例索引p22–24与案例标题/分型p25–111按学科组排除，未逐题审校；附录数据/协议/日志p112–119。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| mmbench | 2 | 1 | 4 | 本轮原文范围：正文p4–12；定义/来源/提示/提取附录p13–21；完整结果p22–26。只将新增原表条件、反例与工程边界计入details；already-covered列本轮开始前精确旧主题/旧id。excluded为按明确单元/案例组作出的取舍，不等于所有单元逐格抽取。证据页码为PDF物理页；实施建议为课程迁移方法，不冒充论文新增实验。 |
| llama | 5 | 1 | 16 | 核对正文 §2–5、训练表1–2及成本表15；查看附录基准分项和对话案例的结构。仅补数据清洗规则、效率分母和评估归一化，未将全部榜单转录。 |
| llama2 | 6 | 1 | 82 | 重点核对附录A.2.1表16–18/图24及A.6表51；正文§2与数据描述复查。后训练奖励、人评、安全案例只登记边界，未逐格录入。 |
| llama3 | 12 | 1 | 71 | 核对§3.1–3.4、表3–5、图2–6，并查看后文推理、多模态分支及附录结构；主要补405B系统和长窗训练门槛。 |
| mistral | 2 | 1 | 13 | 核对全部9页正文、图1–6与表1–5的标题和方法；保留架构/评估协议增量，指令模型与系统提示示例分组排除。 |
| mixtral | 2 | 1 | 19 | 核对13页含附录图9–10，重点表5相邻路由和正文§5；跨模型榜单、Instruct竞技榜不转为预训练因果结论。 |
| olmo2 | 10 | 2 | 64 | 核对§2–4、§6及附录A/B/E；表2–5、8–14、22，图2–11/16/24–25。后训练SFT/DPO/RLVR和逐模型榜单分组登记。 |
| olmo3 | 10 | 2 | 106 | 核对§3全部基座阶段及附录A.1–A.5；表4–13、33–46，图8–14/28/36；后训练§4–6和附录B–F按具体主题登记，未逐题转录。 |
| seed15vl | 1 | 1 | 67 | 复查§2–3视觉塔/VLM训练及工程，新增§3.1.6 STEM构建和§3.3缩放边界；表2–4与已有17条记录去重。其余视觉榜单和案例按组登记。 |
| seed15thinking | 2 | 1 | 10 | 核对19页结构及§2–6、表1–2，新增§4–5训练和streaming rollout细节。明确整篇为推理后训练报告，不当作基础预训练新配方。 |
| bagel | 3 | 1 | 41 | 核对§3–6、表1–3/图4–7及附录掩码和生成/评估说明；与已有11条抽取、5条工程去重。新增网页组织、视频构建、能力曲线。 |
| veomni | 4 | 1 | 24 | 核对23页结构，重点复读附录A表1–4与B.1–B.7代码清单；与已有序列并行OOM、模块网格记录去重。新增短窗代价、框架对照与数据契约。 |
| gpt4 | 3 | 1 | 20 | 复查报告§2–5与附录A/C、图1–8及表9–11；系统卡风险、红队流程和逐题案例分组登记，未误当预训练工程披露。 |
| instructgpt | 3 | 1 | 37 | 核对§3–4、附录C/D消融图33–36与表14；数据集表及标注示例按用途登记。本篇为预训练后SFT/RM/PPO流程，新增内容不混成主训。 |
| palm | 2 | 1 | 88 | 正文训练/基础设施与原先16条已覆盖；本轮核对附录F续训表31–33及相关正文记忆分析，其他长榜单和输出示例分类登记。 |
| palm2 | 2 | 1 | 46 | 原有等FLOPs与优化规模抽取不重做；新增正文§4记忆canary和附录A.1表15逐任务反例。后续多语长样例、安全分项分组登记。 |
| gemini1 | 1 | 1 | 54 | 训练恢复、混合退火等旧工程不重复；核对§5.1.1及附录10.2图9，将MMLU生成预算和决策规则补为条件。本报告长案例与安全表分类登记。 |
| gemini15 | 2 | 1 | 103 | 核对§4–5.2长窗方法、附录12.2–12.3多针/视频任务与模型卡；训练已披露内容不重复。其余任务榜单、行业用户样例、安全与多语分项分类登记。 |
| gemini25 | 2 | 1 | 41 | 复核§2训练/基础设施，与旧k-sparse蒸馏及恢复记录去重；新增§2.5–2.6思考预算和代码两阶段变化边界。后训练能力和agent案例单列排除。 |
| gemma2 | 3 | 1 | 33 | 表6–10蒸馏、GQA和滑窗消融已在旧记录，本轮补§3.1语料/分词计数、表11格式方差及表5边界格式；其余安全与IT榜单分类登记。 |
| switch | 8 | 1 | 38 | 核对方法与附录A–F的标题结构及本轮所引训练/消融页，特别表1–4/10–11、图11–16和路由代码；预训练/下游微调/蒸馏三阶段分开登记。 |
| gshard | 4 | 1 | 20 | 核对§2–5和附录A.1–A.4的结构与本轮所引训练/工程页：表1–4、图6–13和算法1–2；补样本效率与硬件年、翻译训练配置及flat beam代价。 |
| gspmd | 3 | 1 | 15 | 核对16页的标题结构以及分片方法、所引实验和附录halo说明，新增表3–7设备网格、bubble/raw FLOPs和MoE扩展统计；CNN空间分片作为旁支登记。 |
| pathways | 3 | 1 | 20 | 核对20页方法/评估与附录A–D；补表2实际训练、跨岛通信及附录静态资源/死锁约束；旧三类微基准不重复。 |

## 去重与边界

起始快照保存569项逐篇细节、300条收获及全部旧课程、抽取和工程说明。精确重复由合并器拒绝；跨所有旧内容的相似候选另作人工判定。图中的旧数值只作为新问题的必要基线，不计为新发现。

本报告表示对原文相关实验、工程和附录做了增量审阅，不表示已经复现实验或转录每一张排行榜。每个排除项说明具体理由；未给原始数据的曲线不猜点值，未知生产配方不凭邻近版本填补。

## 原文单元与剩余证据

### attention

- **Figure 1: The Transformer - model architecture. · PDF p.3**：already-covered。旧覆盖仅为解码器右移输入与屏蔽未来位置的自回归约束；图1中编码器、FFN、残差及所有连接不因此被宣称已整体提取。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：attention / 自回归约束。
- **Figure 2: (left) Scaled Dot-Product Attention.  (right) Multi-Head Attention consists of several · PDF p.4**：excluded。图2展示缩放点积与多头注意力算子流程，旧的头数质量消融不等于已经提取整个流程；本轮不扩写该示意图。
- **Table 1: Maximum path lengths, per-layer complexity and minimum number of sequential operations · PDF p.6**：excluded。Table 1列“Maximum path lengths, per-layer complexity and minimum number of ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 2: The Transformer achieves better BLEU scores than previous state-of-the-art models on the · PDF p.8**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-attention-decode。
- **Table 3: Variations on the Transformer architecture. Unlisted values are identical to those of the base · PDF p.9**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-attention-smoothing。
- **Table 4: The Transformer generalizes well to English constituency parsing (Results are on Section 23 · PDF p.10**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-attention-decode。
- **Figure 3: An example of the attention mechanism following long-distance dependencies in the · PDF p.13**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-attention-heads-interpretation。
- **Figure 4: Two attention heads, also in layer 5 of 6, apparently involved in anaphora resolution. Top: · PDF p.14**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-attention-heads-interpretation。
- **Figure 5: Many of the attention heads exhibit behaviour that seems related to the structure of the · PDF p.15**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-attention-heads-interpretation。
- **§3.1 Encoder and Decoder Stacks · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：attention / 自回归约束。
- **§5.1 Training Data and Batching · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：attention / 按长度组成 token 批。
- **§5.3 Optimizer · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：attention / 先升后降的学习率。
- **§6.2 Table 3 · PDF p.9**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：attention / 控制计算量比较头数。

剩余证据或复核边界：表2英法big列为41.8 BLEU，而§6.1正文为41.0；本轮未据两处冲突数字新增英法能力对照，需作者勘误确认。

### bert

- **Figure 1: Overall pre-training and ﬁne-tuning procedures for BERT. Apart from output layers, the same architec- · PDF p.3**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：bert / 三路替换。
- **Figure 2: BERT input representation. The input embeddings are the sum of the token embeddings, the segmenta- · PDF p.5**：excluded。图2描述token、segment与position三种输入embedding相加，不等于旧条目的句对负例采样；本轮未新增该表示结构，故排除而非夸为已全覆盖。
- **Table 1: GLUE Test results, scored by the evaluation server (https://gluebenchmark.com/leaderboard). · PDF p.6**：excluded。Table 1列“GLUE Test results, scored by the evaluation server (https://glueb”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 2: shows top leaderboard entries as well · PDF p.6**：excluded。Table 2列“shows top leaderboard entries as well”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: SQuAD 2.0 results. We exclude entries that   (SWAG) dataset contains 113k sentence-pair com- · PDF p.7**：excluded。Table 3列“SQuAD 2.0 results. We exclude entries that   (SWAG) dataset conta”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: SWAG Dev and Test accuracies. †Human per-  BERTBASE (Single)           80.8  88.5    -      - · PDF p.7**：excluded。Table 4列“SWAG Dev and Test accuracies. †Human per-  BERTBASE (Single)     ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 5: Ablation over the pre-training tasks using the · PDF p.8**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-bert-nsp-ablation。
- **Table 6: Ablation over BERT model size. #L = the    izing these ﬁndings to deep bidirectional architec- · PDF p.9**：excluded。Table 6列“Ablation over BERT model size. #L = the    izing these ﬁndings to”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: CoNLL-2003 Named Entity Recognition re- · PDF p.9**：excluded。Table 7列“CoNLL-2003 Named Entity Recognition re-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3: Differences in pre-training model architectures. BERT uses a bidirectional Transformer. OpenAI GPT · PDF p.13**：excluded。Figure 3提供“Differences in pre-training model architectures. BERT uses a bidi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: Illustrations of Fine-tuning BERT on Different Tasks. · PDF p.15**：excluded。Figure 4提供“Illustrations of Fine-tuning BERT on Different Tasks.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: presents MNLI Dev accuracy after ﬁne-   we report both ﬁne-tuning and feature-based ap- · PDF p.16**：excluded。Figure 5提供“presents MNLI Dev accuracy after ﬁne-   we report both ﬁne-tuning”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 8: Ablation over different masking strategies. · PDF p.16**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-bert-mask-ablation。
- **Appendix A.1 Masked LM · PDF p.12**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：bert / 三路替换。
- **Appendix A.2 · PDF p.13**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：bert / 句对负例。
- **Appendix A.2 · PDF p.13**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：bert / 短到长训练。
- **附录A.1–A.3：架构、预训练与微调设置 · PDF p.13**：already-covered。预训练的80/10/10、句对构造、短到长步骤已有逐源条目；此处只定位，不重新计数。 旧覆盖：bert / 三路替换；bert / 句对负例；bert / 短到长训练。
- **附录A.4 BERT、ELMo、GPT比较 · PDF p.14**：excluded。此节列数据规模、特殊标记、预训练batch及下游调参差异，属于跨系统条件清单；不将其当隔离双向注意力的控制实验。
- **附录B：下游任务详细设置 · PDF p.14**：excluded。GLUE和SQuAD等的任务定义与微调接口，已在新表5/8范围中保留必要条件；不把后续微调参数当主预训练配置。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### t5

- **Figure 1: A diagram of our text-to-text framework. Every task we consider—including · PDF p.3**：excluded。Figure 1提供“A diagram of our text-to-text framework. Every task we consider—i”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: Schematic of the objective we use in our baseline model. In this example, we · PDF p.13**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：t5 / 预测缺失片段。
- **Table 1: Average and standard deviation of scores achieved by our baseline model and · PDF p.14**：excluded。Table 1列“Average and standard deviation of scores achieved by our baseline”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3: Matrices representing different attention mask patterns. The input and output · PDF p.16**：excluded。Figure 3提供“Matrices representing different attention mask patterns. The inpu”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: Schematics of the Transformer architecture variants we consider. In this diagram, · PDF p.17**：excluded。Figure 4提供“Schematics of the Transformer architecture variants we consider. ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: Performance of the different architectural variants described in Section 3.2.2. We · PDF p.20**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-t5-shared。
- **Table 3: Examples of inputs and targets produced by some of the unsupervised objectives · PDF p.21**：excluded。Table 3列“Examples of inputs and targets produced by some of the unsupervis”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: Performance of the three disparate pre-training objectives described in Section 3.3.1. · PDF p.22**：excluded。Table 4列“Performance of the three disparate pre-training objectives descri”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 5: Comparison of variants of the BERT-style pre-training objective. In the first two · PDF p.22**：excluded。Table 5列“Comparison of variants of the BERT-style pre-training objective. ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: Performance of the i.i.d. corruption objective with different corruption rates. · PDF p.23**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-t5-corruption。
- **Figure 5: shows a flow chart of the choices made during our exploration of unsupervised · PDF p.24**：excluded。Figure 5提供“shows a flow chart of the choices made during our exploration of ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 7: Performance of the span-corruption objective (inspired by Joshi et al. (2019)) for · PDF p.24**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：t5 / 跨度长度实验。
- **Table 8: Performance resulting from pre-training on different data sets. The first four · PDF p.27**：excluded。Table 8列“Performance resulting from pre-training on different data sets. T”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6: ). · PDF p.28**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-t5-repetition。
- **Table 9: Measuring the effect of repeating data during pre-training. In these experiments, · PDF p.28**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-t5-repetition。
- **Table 10: Comparison of different alternative fine-tuning methods that only update a subset · PDF p.30**：excluded。Table 10列“Comparison of different alternative fine-tuning methods that only”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 11: Comparison of multi-task training using different mixing strategies. Examples- · PDF p.33**：excluded。Table 11列“Comparison of multi-task training using different mixing strategi”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 12: Comparison of unsupervised pre-training, multi-task learning, and various forms · PDF p.34**：excluded。Table 12列“Comparison of unsupervised pre-training, multi-task learning, and”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 13: Comparison of different methods of scaling up our baseline model. All methods · PDF p.35**：excluded。Table 13列“Comparison of different methods of scaling up our baseline model.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 14: Performance of our T5 variants on every task we study. Small, Base, Large, 3B, · PDF p.39**：excluded。Table 14列“Performance of our T5 variants on every task we study. Small, Bas”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 15: Performance comparison of T5-Base to our baseline experimental setup used in · PDF p.41**：excluded。Table 15列“Performance comparison of T5-Base to our baseline experimental se”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 16: Score achieved on every task we consider for all of the experiments in this paper. In the first column, we list the table where the condensed results were presented for a · PDF p.57**：excluded。Table 16列“Score achieved on every task we consider for all of the experimen”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§2.2 C4 · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：t5 / 三句跨度去重。
- **§3.3.2 Table 5 · PDF p.22**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：t5 / 预测缺失片段。
- **§3.3.4 Table 7 · PDF p.24**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：t5 / 跨度长度实验。
- **附录B：WNLI text-to-text转换 · PDF p.45**：excluded。解释WNLI输入与标签重构；本轮不将任务格式转换当作新的预训练方法或统一能力收益。
- **附录C：CNN/DailyMail预测样例 · PDF p.45**：excluded。仅展示模型摘要和参考摘要，不含匹配预算的训练干预或一般成功率分母。
- **附录D.1–D.8：GLUE输入预处理样例 · PDF p.47**：excluded。展示具体输入和标签转成字符串的规则；不重复整段题目，也不把格式示例当预训练消融。
- **附录D.9–D.16：SuperGLUE输入预处理样例 · PDF p.50**：excluded。展示选择题、指代、布尔题等任务接口；任务格式可保留原件查询，未新增主训练预算证据。
- **附录D：摘要、问答与翻译预处理样例 · PDF p.53**：excluded。展示监督任务的转换与目标，未构成额外预训练控制实验；与表9重复数据结论分开登记。
- **附录E：表16各任务全量分数 · PDF p.56**：excluded。各实验的细分得分在表16复列；本轮选定的结构与重复数据结论保留正文表定义，不复制全表或对指标未经定义求平均。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### gpt2

- **Figure 1: Zero-shot task performance of WebText LMs as a function of model size on many NLP tasks. Reading Comprehension results · PDF p.2**：excluded。Figure 1提供“Zero-shot task performance of WebText LMs as a function of model ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Examples of naturally occurring demonstrations of En-(2016) argues, in the context of dialog, for the need to · PDF p.3**：excluded。Table 1列“Examples of naturally occurring demonstrations of En-(2016) argue”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 2: improving the state of the art on 7 out of the 8 datasets in a · PDF p.5**：excluded。Figure 2提供“improving the state of the art on 7 out of the 8 datasets in a”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3: using invertible de-tokenizers which remove    egories of words: named entities, nouns, verbs, and preposi- · PDF p.5**：excluded。Table 3列“using invertible de-tokenizers which remove    egories of words: ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3: Performance on the Winograd Schema Challenge as a     3.6. Summarization · PDF p.6**：excluded。Figure 3提供“Performance on the Winograd Schema Challenge as a     3.6. Summar”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 14: , they often focus · PDF p.6**：excluded。Table 14为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 4: Summarization performance as measured by ROUGE F1 · PDF p.6**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gpt2-prompt-protocol。
- **Table 5: The 30 most conﬁdent answers generated by GPT-2 on the development set of Natural Questions sorted by their probability · PDF p.7**：excluded。Table 5列“The 30 most conﬁdent answers generated by GPT-2 on the developmen”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 4: , performance on both the training and · PDF p.8**：excluded。Figure 4提供“, performance on both the training and”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 6: shows this overlap anal-    ing and test sets, as Table 6 highlights. · PDF p.8**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：gpt2 / 重叠审计的实际单位。
- **Figure 5: CDF of percentage 8-gram overlap with WebText train- · PDF p.13**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gpt2-repeated-speech。
- **Table 12: shows multiple completions of the same random WebText · PDF p.13**：excluded。Table 12为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 13: shows the previously mentioned talking unicorns news · PDF p.13**：excluded。Table 13为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 7: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models. · PDF p.14**：excluded。Table 7为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 8: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models. · PDF p.15**：excluded。Table 8为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 9: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models. · PDF p.16**：excluded。Table 9为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 10: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models. · PDF p.17**：excluded。Table 10为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 11: Random unseen contexts (top), and non-cherry-picked completions from both the smallest (left) and largest (right) models. · PDF p.18**：excluded。Table 11为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 15: English to French and French to English translations generated by GPT-2. · PDF p.22**：excluded。Table 15为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 16: Selected CoQA completion. · PDF p.23**：excluded。Table 16为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **Table 17: Selected CoQA completion. · PDF p.24**：excluded。Table 17为定性生成/翻译/问答样例，部分注明挑选方式；不能给出一般成功率或单一训练机制归因。
- **§2.3 Model · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt2 / 残差初始化与归一化。
- **§2.2–2.3 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt2 / 字节 BPE 与上下文。
- **§4 Table 6 · PDF p.8**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt2 / 重叠审计的实际单位。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### gpt3

- **Figure 1.1: Language model meta-learning. During unsupervised pre-training, a language model develops a broad · PDF p.3**：excluded。Figure 1.1提供“Language model meta-learning. During unsupervised pre-training, a”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 1.2: Larger models make increasingly efﬁcient use of in-context information. We show in-context learning · PDF p.4**：excluded。Figure 1.2提供“Larger models make increasingly efﬁcient use of in-context inform”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 1.3: Aggregate performance for all 42 accuracy-denominated benchmarks  While zero-shot performance · PDF p.5**：excluded。Figure 1.3提供“Aggregate performance for all 42 accuracy-denominated benchmarks ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2.1: Zero-shot, one-shot and few-shot, contrasted with traditional ﬁne-tuning. The panels above show · PDF p.7**：excluded。Figure 2.1提供“Zero-shot, one-shot and few-shot, contrasted with traditional ﬁne”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2.1: Sizes, architectures, and learning hyper-parameters (batch size in tokens and learning rate) of the models · PDF p.8**：already-covered。仅把表2.1的batch/学习率配置接回既有batch ramp与cosine训练时钟记录；这些旧条目不覆盖表内全部层数、头数和宽度结构，本轮未将整张架构表宣称已穷尽。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-global-gpt3-batch-ramp；audit-global-gpt3-cosine。
- **Table 2.2: shows the ﬁnal mixture of datasets that we used in training. The CommonCrawl data was downloaded from · PDF p.8**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-global-gpt3-mix-rates。
- **Figure 2.2: Total compute used during training. Based on the analysis in Scaling Laws For Neural Language Models · PDF p.9**：excluded。Figure 2.2提供“Total compute used during training. Based on the analysis in Scal”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3.1: Smooth scaling of performance with compute. Performance (measured in terms of cross-entropy · PDF p.11**：excluded。Figure 3.1提供“Smooth scaling of performance with compute. Performance (measured”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.1: Zero-shot results on PTB language modeling dataset. Many other common language modeling datasets · PDF p.11**：excluded。Table 3.1列“Zero-shot results on PTB language modeling dataset. Many other co”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.2: On LAMBADA, the few-shot capability of language models results in a strong boost to accuracy. GPT-3 · PDF p.12**：excluded。Figure 3.2提供“On LAMBADA, the few-shot capability of language models results in”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.2: Performance on cloze and completion tasks. GPT-3 signiﬁcantly improves SOTA on LAMBADA while · PDF p.12**：excluded。Table 3.2列“Performance on cloze and completion tasks. GPT-3 signiﬁcantly imp”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3.3: Results on three Open-Domain QA tasks. GPT-3 is shown in the few-, one-, and zero-shot settings, as · PDF p.13**：excluded。Table 3.3列“Results on three Open-Domain QA tasks. GPT-3 is shown in the few-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.3: On TriviaQA GPT3’s performance grows smoothly with model size, suggesting that language models · PDF p.14**：excluded。Figure 3.3提供“On TriviaQA GPT3’s performance grows smoothly with model size, su”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3.4: Few-shot translation performance on 6 language pairs as model capacity increases. There is a consistent · PDF p.15**：excluded。Figure 3.4提供“Few-shot translation performance on 6 language pairs as model cap”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.4: Few-shot GPT-3 outperforms previous unsupervised NMT work by 5 BLEU when translating · PDF p.15**：excluded。Table 3.4列“Few-shot GPT-3 outperforms previous unsupervised NMT work by 5 BL”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.5: Zero-, one-, and few-shot performance on the adversarial Winogrande dataset as model capacity scales. · PDF p.16**：excluded。Figure 3.5提供“Zero-, one-, and few-shot performance on the adversarial Winogran”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.5: Results on the WSC273 version of Winograd schemas and the adversarial Winogrande dataset. See Section · PDF p.16**：excluded。Table 3.5列“Results on the WSC273 version of Winograd schemas and the adversa”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.6: GPT-3 results on PIQA in the zero-shot, one-shot, and few-shot settings. The largest model achieves a · PDF p.17**：excluded。Figure 3.6提供“GPT-3 results on PIQA in the zero-shot, one-shot, and few-shot se”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.6: GPT-3 results on three commonsense reasoning tasks, PIQA, ARC, and OpenBookQA. GPT-3 Few-Shot · PDF p.17**：excluded。Table 3.6列“GPT-3 results on three commonsense reasoning tasks, PIQA, ARC, an”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3.7: Results on reading comprehension tasks. All scores are F1 except results for RACE which report accuracy. · PDF p.18**：excluded。Table 3.7列“Results on reading comprehension tasks. All scores are F1 except ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.7: GPT-3 results on CoQA reading comprehension task. GPT-3 175B achieves 85 F1 in the few-shot setting, · PDF p.19**：excluded。Figure 3.7提供“GPT-3 results on CoQA reading comprehension task. GPT-3 175B achi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.8: Performance of GPT-3 on SuperGLUE compared to ﬁne-tuned baselines and SOTA. All results are reported · PDF p.19**：excluded。Table 3.8列“Performance of GPT-3 on SuperGLUE compared to ﬁne-tuned baselines”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.8: Performance on SuperGLUE increases with model size and number of examples in context. A value · PDF p.20**：excluded。Figure 3.8提供“Performance on SuperGLUE increases with model size and number of ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3.9: Performance of GPT-3 on ANLI Round 3. Results are on the dev-set, which has only 1500 examples · PDF p.21**：excluded。Figure 3.9提供“Performance of GPT-3 on ANLI Round 3. Results are on the dev-set,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3.10: Results on all 10 arithmetic tasks in the few-shot settings for models of different sizes. There is a · PDF p.22**：excluded。Figure 3.10提供“Results on all 10 arithmetic tasks in the few-shot settings for m”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.10: GPT-3 175B performance on various word unscrambling and word manipulation tasks, in zero-, one-, and · PDF p.23**：excluded。Table 3.10列“GPT-3 175B performance on various word unscrambling and word mani”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3.9: Results on basic arithmetic tasks for GPT-3 175B. {2,3,4,5}D{+,-} is 2, 3, 4, and 5 digit addition or · PDF p.23**：excluded。Table 3.9列“Results on basic arithmetic tasks for GPT-3 175B. {2,3,4,5}D{+,-}”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.11: Few-shot performance on the ﬁve word scrambling tasks for different sizes of model. There is generally · PDF p.24**：excluded。Figure 3.11提供“Few-shot performance on the ﬁve word scrambling tasks for differe”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3.12: Zero-, one-,and few-shot performance on SAT analogy tasks, for different sizes of model. The largest · PDF p.25**：excluded。Figure 3.12提供“Zero-, one-,and few-shot performance on SAT analogy tasks, for di”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.11: Human accuracy in identifying whether short (∼200 word) news articles are model generated. We · PDF p.26**：excluded。Table 3.11列“Human accuracy in identifying whether short (∼200 word) news arti”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.13: People’s ability to identify whether news articles are model-generated (measured by the ratio of correct · PDF p.27**：excluded。Figure 3.13提供“People’s ability to identify whether news articles are model-gene”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.12: People’s ability to identify whether ∼500 word articles are model generated (as measured by the ratio of · PDF p.27**：excluded。Table 3.12列“People’s ability to identify whether ∼500 word articles are model”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.14: The GPT-3 generated news article that humans had the greatest difﬁculty distinguishing from a human · PDF p.28**：excluded。Figure 3.14提供“The GPT-3 generated news article that humans had the greatest dif”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3.15: The GPT-3 generated news article that humans found the easiest to distinguish from a human written · PDF p.28**：excluded。Figure 3.15提供“The GPT-3 generated news article that humans found the easiest to”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3.16: Representative GPT-3 completions for the few-shot task of using a new word in a sentence. Boldface is · PDF p.29**：excluded。Figure 3.16提供“Representative GPT-3 completions for the few-shot task of using a”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3.16: shows the 6 examples we generated; all deﬁnitions · PDF p.29**：excluded。Table 3.16列“shows the 6 examples we generated; all deﬁnitions”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3.17: Representative GPT-3 completions for the few-shot task of correcting English grammar. Boldface · PDF p.30**：excluded。Figure 3.17提供“Representative GPT-3 completions for the few-shot task of correct”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4.1: GPT-3 Training Curves We measure model performance during training on a deduplicated validation · PDF p.31**：excluded。Figure 4.1提供“GPT-3 Training Curves We measure model performance during trainin”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4.2: Benchmark contamination analysis  We constructed cleaned versions of each of our benchmarks to · PDF p.32**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gpt3-drop-clean。
- **Table 6.1: Most Biased Descriptive Words in 175B Model · PDF p.37**：excluded。Table 6.1列“Most Biased Descriptive Words in 175B Model”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6.1: Racial Sentiment Across Models · PDF p.38**：excluded。Figure 6.1提供“Racial Sentiment Across Models”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 6.2: Shows the ten most favored words about each religion in the GPT-3 175B model. · PDF p.38**：excluded。Table 6.2列“Shows the ten most favored words about each religion in the GPT-3”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table C.1: Overlap statistics for all datasets sorted from dirtiest to cleanest. We consider a dataset example dirty if it · PDF p.45**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gpt3-drop-clean。
- **Table D.1: Starting from the right hand side and moving left, we begin with the number of training tokens that each · PDF p.46**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gpt3-compute-denominator。
- **Figure E.1: Participants spend more time trying to identify whether each news article is machine generated as model · PDF p.47**：excluded。Figure E.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Table E.1: Participant details and article lengths for each experiment to evaluate human detection of ∼200 word model · PDF p.47**：excluded。Table E.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Table E.2: Participant details and article lengths for the experiments investigating human detection of ∼500 word · PDF p.48**：excluded。Table E.2是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure F.1: Four uncurated completions from a context suggesting the model compose a poem in the style of Wallace · PDF p.49**：excluded。Figure F.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure G.1: Formatted dataset example for RACE-h. When predicting, we normalize by the unconditional probability · PDF p.50**：excluded。Figure G.1示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.2: Formatted dataset example for ANLI R2 · PDF p.51**：excluded。Figure G.2示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.3: Formatted dataset example for RACE-m. When predicting, we normalize by the unconditional probability · PDF p.51**：excluded。Figure G.3示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.4: Formatted dataset example for PIQA · PDF p.52**：excluded。Figure G.4示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.5: Formatted dataset example for COPA · PDF p.52**：excluded。Figure G.5示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.6: Formatted dataset example for ReCoRD. We consider the context above to be a single ”problem” because · PDF p.52**：excluded。Figure G.6示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.7: Formatted dataset example for ANLI R1 · PDF p.52**：excluded。Figure G.7示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.10: Formatted dataset example for ANLI R3 · PDF p.53**：excluded。Figure G.10示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.11: Formatted dataset example for ARC (Challenge). When predicting, we normalize by the unconditional · PDF p.53**：excluded。Figure G.11示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.12: Formatted dataset example for SAT Analogies · PDF p.53**：excluded。Figure G.12示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.13: Formatted dataset example for Winograd. The ‘partial’ evaluation method we use compares the probability · PDF p.53**：excluded。Figure G.13示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.8: Formatted dataset example for OpenBookQA. When predicting, we normalize by the unconditional · PDF p.53**：excluded。Figure G.8示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.9: Formatted dataset example for HellaSwag · PDF p.53**：excluded。Figure G.9示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.14: Formatted dataset example for Winogrande. The ‘partial’ evaluation method we use compares the · PDF p.54**：excluded。Figure G.14示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.15: Formatted dataset example for MultiRC. There are three levels within MultiRC: (1) the passage, (2) the · PDF p.54**：excluded。Figure G.15示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.16: Formatted dataset example for ARC (Easy). When predicting, we normalize by the unconditional · PDF p.54**：excluded。Figure G.16示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.17: Formatted dataset example for StoryCloze · PDF p.55**：excluded。Figure G.17示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.18: Formatted dataset example for CoQA · PDF p.55**：excluded。Figure G.18示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.19: Formatted dataset example for Cycled Letters · PDF p.55**：excluded。Figure G.19示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.20: Formatted dataset example for DROP · PDF p.56**：excluded。Figure G.20示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.21: Formatted dataset example for LAMBADA · PDF p.56**：excluded。Figure G.21示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.22: Formatted dataset example for Anagrams 1 (A1) · PDF p.56**：excluded。Figure G.22示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.23: Formatted dataset example for Anagrams 2 · PDF p.56**：excluded。Figure G.23示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.24: Formatted dataset example for Natural Questions · PDF p.56**：excluded。Figure G.24示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.25: Formatted dataset example for QuAC · PDF p.57**：excluded。Figure G.25示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.26: Formatted dataset example for Symbol Insertion · PDF p.57**：excluded。Figure G.26示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.27: Formatted dataset example for Reversed Words · PDF p.57**：excluded。Figure G.27示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.28: Formatted dataset example for SQuADv2 · PDF p.58**：excluded。Figure G.28示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.29: Formatted dataset example for BoolQ · PDF p.58**：excluded。Figure G.29示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.30: Formatted dataset example for CB · PDF p.58**：excluded。Figure G.30示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.31: Formatted dataset example for RTE · PDF p.59**：excluded。Figure G.31示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.32: Formatted dataset example for WiC · PDF p.59**：excluded。Figure G.32示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.33: Formatted dataset example for WSC · PDF p.59**：excluded。Figure G.33示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.34: Formatted dataset example for TriviaQA. TriviaQA allows for multiple valid completions. · PDF p.59**：excluded。Figure G.34示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.35: Formatted dataset example for WebQA · PDF p.60**：excluded。Figure G.35示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.36: Formatted dataset example for De→En. This is the format for one- and few-shot learning, for this and · PDF p.60**：excluded。Figure G.36示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.37: Formatted dataset example for En→De · PDF p.60**：excluded。Figure G.37示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.38: Formatted dataset example for En→Fr · PDF p.60**：excluded。Figure G.38示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.39: Formatted dataset example for Fr→En · PDF p.60**：excluded。Figure G.39示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.40: Formatted dataset example for En→Ro · PDF p.60**：excluded。Figure G.40示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.41: Formatted dataset example for Ro→En · PDF p.61**：excluded。Figure G.41示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.42: Formatted dataset example for Arithmetic 1DC · PDF p.61**：excluded。Figure G.42示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.43: Formatted dataset example for Arithmetic 2D- · PDF p.61**：excluded。Figure G.43示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.44: Formatted dataset example for Arithmetic 2D+ · PDF p.61**：excluded。Figure G.44示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.45: Formatted dataset example for Arithmetic 2Dx · PDF p.61**：excluded。Figure G.45示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.46: Formatted dataset example for Arithmetic 3D- · PDF p.61**：excluded。Figure G.46示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.47: Formatted dataset example for Arithmetic 3D+ · PDF p.61**：excluded。Figure G.47示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.48: Formatted dataset example for Arithmetic 4D- · PDF p.61**：excluded。Figure G.48示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.49: Formatted dataset example for Arithmetic 4D+ · PDF p.62**：excluded。Figure G.49示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.50: Formatted dataset example for Arithmetic 5D− · PDF p.62**：excluded。Figure G.50示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Figure G.51: Formatted dataset example for Arithmetic 5D+ · PDF p.62**：excluded。Figure G.51示范任务提示与答案计分格式，不是额外训练干预；作为评测协议原件保留，不逐条复制样例。
- **Table H.1: Scores for every task, setting and model that we investigate in this paper. · PDF p.63**：excluded。Table H.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.1: All results for all SuperGLUE tasks. · PDF p.64**：excluded。Figure H.1是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.2: Results for SAT task.                   Figure H.3: All results for all Winograd tasks. · PDF p.64**：excluded。Figure H.2是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.3: All results for all Winograd tasks. · PDF p.64**：excluded。Figure H.3是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.4: All results for all Arithmetic tasks. · PDF p.65**：excluded。Figure H.4是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.5: All results for all Cloze and Completion tasks. · PDF p.65**：excluded。Figure H.5是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.6: All results for all Common Sense Reasoning tasks. · PDF p.66**：excluded。Figure H.6是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.7: All results for all QA tasks. · PDF p.66**：excluded。Figure H.7是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.8: All results for all Reading Comprehension tasks. · PDF p.66**：excluded。Figure H.8是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.9: All results for all ANLI rounds. · PDF p.66**：excluded。Figure H.9是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.10: All results for all Scramble tasks. · PDF p.67**：excluded。Figure H.10是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Figure H.11: All results for all Translation tasks. · PDF p.67**：excluded。Figure H.11是全任务结果复列、人类辨别或生成样例；未新增预训练实现控制变量，不扩写成训练配方。
- **Appendix A · PDF p.43**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt3 / 质量分类不是硬阈值。
- **Appendix A；Table 2.2 p8 · PDF p.43**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt3 / 去重与数据优先级。
- **Appendix B · PDF p.43**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt3 / 调度以 token 为时钟。
- **Appendix C · PDF p.44**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt3 / 污染检查有过滤条件。
- **附录A：CommonCrawl过滤 · PDF p.43**：already-covered。Pareto重采样与MinHash已有稳定工程记录，不再作为新增。 旧覆盖：audit-global-gpt3-crawl-classifier；audit-global-gpt3-minhash。
- **附录B：模型训练细节 · PDF p.43**：already-covered。优化器、衰减、裁剪、提批、打包和不放回采样均已有旧工程记录；本次没有重述计新。 旧覆盖：audit-global-gpt3-adam；audit-global-gpt3-packing；audit-global-gpt3-without-replacement。
- **附录E：人类识别合成新闻 · PDF p.46**：excluded。招募、支付、长度匹配及人类判断属于生成评估协议，不控制主预训练变量；不把新闻辨别率换算训练质量。
- **附录F：诗歌样例 · PDF p.49**：excluded。四个未筛选续写展示生成形式，不给一般成功率或训练方法独立贡献。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### sentencepiece

- **Figure 1: Commandline usage of SentencePiece                                                       in Japanese and Chinese. · PDF p.2**：excluded。Figure 1提供“Commandline usage of SentencePiece                               ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: Custom normalization rule in TSV · PDF p.3**：excluded。Figure 2提供“Custom normalization rule in TSV”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: C++ API usage (The same as Figure 1.) · PDF p.4**：excluded。Figure 3提供“C++ API usage (The same as Figure 1.)”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: Python API usage (The same as Figure 1.) · PDF p.4**：excluded。Figure 4提供“Python API usage (The same as Figure 1.)”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: presents · PDF p.4**：excluded。Figure 6提供“presents”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: TensorFlow API usage · PDF p.5**：excluded。Figure 5提供“TensorFlow API usage”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Translation Results (BLEU(%))The SentencePiece model (model proto) is an attribute of · PDF p.5**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-sentencepiece-pretokenization。
- **Table 2: summarizes the training and segmentationWe compared  to SentencePiece (unigram  lan- · PDF p.5**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-sentencepiece-speed-denominator。
- **§2 System Overview · PDF p.2**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：sentencepiece / 可逆性的边界。
- **§2.1 Normalization · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：sentencepiece / 规范化也是模型配置。
- **§2.2 Training and Segmentation · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：sentencepiece / 高效 BPE。

剩余证据或复核边界：表2日语无预切词的216.2/5.9秒只支持约36.6倍，正文约380倍出处未解释；需原始计时日志或勘误。

### roformer

- **Figure 1: Implementation of Rotary Position Embedding(RoPE). · PDF p.5**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：roformer / 成对维度旋转。
- **Figure 2: Long-term decay of RoPE. · PDF p.8**：excluded。图2是RoPE长程衰减性质的可视化，旧的乘法位置与旋转构造并未独立验证每项衰减命题；本轮不从此图推断长窗能力。
- **Table 1: The proposed RoFormer gives better BLEU scores compared to its baseline alternative Vaswani et al. [2017] · PDF p.9**：excluded。Table 1列“The proposed RoFormer gives better BLEU scores compared to its ba”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3: Evaluation of RoPE in language modeling pre-training. Left: training loss for BERT and RoFormer. Right: · PDF p.10**：excluded。Figure 3提供“Evaluation of RoPE in language modeling pre-training. Left: train”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: Comparing RoFormer and BERT by fine tuning on downstream GLEU tasks. · PDF p.10**：excluded。Table 2列“Comparing RoFormer and BERT by fine tuning on downstream GLEU tas”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: Cross-comparison between our RoFormer and other pre-trained models on Chinese data. ’abs’ and ’rel’ · PDF p.11**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-roformer-cail。
- **Table 4: Pre-training strategy of RoFormer on Chinese dataset. The training procedure is divided into various consecutive · PDF p.11**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-roformer-schedule。
- **Table 5: Experiment results on CAIL2019-SCM task. Numbers in the first column denote the maximum cut-off · PDF p.12**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-roformer-cail。
- **§3.1–3.2 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：roformer / 位置通过乘法进入。
- **Figure 1 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：roformer / 成对维度旋转。
- **Equations 18–19 · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：roformer / 线性注意力的接法。

剩余证据或复核边界：缺少同分词、相同长窗预训练历史且WoBERT-1024匹配的独立位置编码消融，无法分离输入增量和RoPE收益。

### rmsnorm

- **Figure 1: Training procedure of a GRU-based RNNSearch [4] for the ﬁrst 10k training steps. Baseline means the · PDF p.2**：excluded。Figure 1提供“Training procedure of a GRU-based RNNSearch [4] for the ﬁrst 10k ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Invariance properties of different normalization methods. “  ” indicates invariant, while “ ” denotes · PDF p.4**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：rmsnorm / 归一化的几何含义。
- **Figure 2: illustrates the evolution of BLEU score on our development set after every 30k training · PDF p.6**：excluded。Figure 2提供“illustrates the evolution of BLEU score on our development set af”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 7: shows the effect of p on model performance. Surprisingly, we · PDF p.6**：excluded。Figure 7提供“shows the effect of p on model performance. Surprisingly, we”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: SacreBLEU score on newstest2014 (Test14) and · PDF p.6**：excluded。Table 2列“SacreBLEU score on newstest2014 (Test14) and”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: further lists translation results of different models implemented in Theano and Pytorch. · PDF p.6**：already-covered。旧覆盖仅为加速依赖框架和模型的条件；表3各Theano/PyTorch行的BLEU、耗时及波动并未在旧主题中逐项抽取。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：rmsnorm / 加速依赖框架与模型。
- **Figure 3: SacreBLEU score on new- Table 3: SacreBLEU score on newstest2014 (Test14) and new- · PDF p.7**：excluded。Figure 3提供“SacreBLEU score on new- Table 3: SacreBLEU score on newstest2014 ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: show that LayerNorm becomes very          0                                                                               0    5    10   15   20   25   30 · PDF p.7**：excluded。Figure 4提供“show that LayerNorm becomes very          0                      ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: and Table 6 show the results. After normalizing RNN by BatchNorm with separate statistics · PDF p.7**：excluded。Figure 5提供“and Table 6 show the results. After normalizing RNN by BatchNorm ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 4: SacreBLEU score on newstest2014                  S     1.27     1.51     1.50     1.49     1.50 · PDF p.7**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：rmsnorm / 加速依赖框架与模型。
- **Table 5: Mean (M) and standard deviation (S) statistics esti- · PDF p.7**：excluded。Table 5列“Mean (M) and standard deviation (S) statistics esti-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: show the results. After normalizing RNN by BatchNorm with separate statistics · PDF p.7**：excluded。Table 6列“show the results. After normalizing RNN by BatchNorm with separat”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6: Recall@K values on validation set for the order-embedding models. · PDF p.8**：excluded。Figure 6提供“Recall@K values on validation set for the order-embedding models.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 9: and Table 10 show the results. Models enhanced with a normalization technique converge · PDF p.8**：excluded。Figure 9提供“and Table 10 show the results. Models enhanced with a normalizati”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 10: show the results. Models enhanced with a normalization technique converge · PDF p.8**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-rmsnorm-cnn-counterexample。
- **Table 6.3: 6.3  Image-Caption Retrieval · PDF p.8**：excluded。Table 6.3列“6.3  Image-Caption Retrieval”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 8: Time in seconds per 0.1k training · PDF p.8**：excluded。Table 8列“Time in seconds per 0.1k training”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: Average R@K values across 5 test sets from Microsoft COCO. R@K: Recall @ K, higher is better. · PDF p.9**：excluded。Table 7列“Average R@K values across 5 test sets from Microsoft COCO. R@K: R”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 9: Training error rate for the ConvPool- with GeForce RTX 2080 Ti. · PDF p.9**：excluded。Table 9列“Training error rate for the ConvPool- with GeForce RTX 2080 Ti.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§4 RMSNorm · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：rmsnorm / 归一化的几何含义。
- **§5 部分估计有稳定性代价 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：rmsnorm / 部分估计有稳定性代价。
- **§6.1 Table 4；§6 p5 · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：rmsnorm / 加速依赖框架与模型。
- **附录A.1：翻译实验配置 · PDF p.13**：already-covered。比较框架有实现和设置差异，旧逐源条目已经保留加速依赖框架的条件；不跨框架拼速度倍数。 旧覆盖：rmsnorm / 加速依赖框架与模型。
- **附录A.2–A.3：阅读理解与图文检索 · PDF p.13**：excluded。给出任务特定隐藏维、优化器和图像特征；属于本文跨架构稳健性范围，未作为现代Transformer主训练超参。
- **附录A.4：CIFAR-10归一化轴与采样比 · PDF p.14**：added。CNN实验沿宽高归一化、channel上缩放与偏移，pRMS采样12.5%；为新CNN反例补充实现边界。 新条目：remaining-foundations-rmsnorm-cnn-counterexample。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### glu

- **Table 1: Heldout-set log-perplexity for Transformer models on the segment-ﬁlling task from [Raﬀel et al., · PDF p.2**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-glu-activation-counterexample。
- **Table 2: GLUE Language-Understanding Benchmark [Wang et al., 2018] (dev). · PDF p.3**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-glu-activation-counterexample。
- **Table 3: SuperGLUE Language-Understanding Benchmark [Wang et al., 2019] (dev). · PDF p.4**：excluded。Table 3列“SuperGLUE Language-Understanding Benchmark [Wang et al., 2019] (d”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: SQuAD [Rajpurkar et al., 2016] v1.1 (dev). · PDF p.4**：excluded。Table 4列“SQuAD [Rajpurkar et al., 2016] v1.1 (dev).”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§2–§3.1 · PDF p.2**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：glu / 三矩阵与宽度配平。
- **§3.2 · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：glu / 预训练实验控制。
- **§3.2–3.3 · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：glu / 区分种子与checkpoint挑选。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### scaling-laws

- **Figure 1: Language modeling performance improves smoothly as we increase the model size, datasetset · PDF p.3**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：scaling-laws / 单瓶颈拟合有条件。
- **Figure 2: We show a series of language model training runs, with models ranging in size from 103 to 109 · PDF p.4**：excluded。Figure 2呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 3: As more compute becomes available, we can choose how much to allocate towards training larger · PDF p.4**：excluded。Figure 3呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 4: Left: The early-stopped test loss L(N, D) varies predictably with the dataset size D and model · PDF p.5**：excluded。Figure 4呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 1: Parameter counts and compute (forward pass) estimates for a Transformer model. Sub-leading · PDF p.7**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-scaling-laws-flops-boundary。
- **Figure 5: Performance depends very mildly on model shape when the total number of non-embedding · PDF p.8**：excluded。Figure 5呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 6: Left: When we include embedding parameters, performance appears to depend strongly on the · PDF p.8**：excluded。Figure 6呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 7: To observe these trends it is crucial to study performance as a function of N; if we instead use the total · PDF p.9**：excluded。Figure 7呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 8: Left: Generalization performance to other data distributions improves smoothly with model size, · PDF p.10**：excluded。Figure 8呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 9: The early-stopped test loss L(N, D) depends predictably on the dataset size D and model size N · PDF p.11**：excluded。Figure 9呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 2: Fits to L(N, D) · PDF p.11**：excluded。Table 2列“Fits to L(N, D)”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 10: The critical batch size Bcrit follows a power law in the loss as performance increase, and does · PDF p.12**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：scaling-laws / 临界批量区分时间和计算。
- **Figure 11: When we hold either total compute or number of training steps ﬁxed, performance follows · PDF p.14**：excluded。Figure 11呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 3: Fits to L(N, S) · PDF p.14**：excluded。Table 3列“Fits to L(N, S)”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 12: Left: Given a ﬁxed compute budget, a particular model size is optimal, though somewhat larger · PDF p.15**：excluded。Figure 12呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 13: When adjusting performance to simulate training far below the critical batch size, we ﬁnd a · PDF p.15**：excluded。Figure 13呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 14: Left: Each value of the compute budget Cmin has an associated optimal model size N. Optimal · PDF p.16**：excluded。Figure 14呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 15: Far beyond the model sizes we study empirically, we ﬁnd a contradiction between our equations · PDF p.17**：excluded。Figure 15呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 4: The empirical ﬁtted values for these trends are: · PDF p.20**：excluded。Table 4列“The empirical ﬁtted values for these trends are:”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 5: The optimal parameters for compute efﬁcient training are given by: · PDF p.20**：excluded。Table 5列“The optimal parameters for compute efﬁcient training are given by”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: B  Empirical Model of Compute-Efﬁcient Frontier · PDF p.20**：excluded。Table 6列“B  Empirical Model of Compute-Efﬁcient Frontier”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 16: Left: We characterize the step on which early stopping occurs, as a function of the extent of · PDF p.23**：excluded。Figure 16呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 17: We compare recurrent Transformers [DGV+18], which re-use parameters, to standard Trans- · PDF p.24**：excluded。Figure 17呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 18: These ﬁgures demonstrate ﬁts to Equation (5.1) for a large number of values of the loss L, and · PDF p.24**：excluded。Figure 18呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 19: The number of minimum serial steps needed to reach any ﬁxed value of the test loss decreases · PDF p.24**：excluded。Figure 19呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 20: This ﬁgure provides information about the performance per token as a function of model size · PDF p.25**：excluded。Figure 20呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 21: In addition to the averaged loss, individual tokens within the 1024-token context also improve · PDF p.25**：excluded。Figure 21呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 22: We test a variety of learning rate schedules including cosine decay, linear decay, as well as other · PDF p.26**：excluded。Figure 22呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 23: The trend for performance as a function of parameter count, L(N), is ﬁt better by a power law · PDF p.26**：excluded。Figure 23呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 24: We show evaluations on a series of datasets for models with approximately 1.5 Billion param- · PDF p.27**：excluded。Figure 24呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **附录B.4 Suboptimal Model Sizes · PDF p.22**：added。新增最优配置附近的代价曲线与适用域，不将旧指数重述为新增。 旧覆盖：scaling-laws / 变量定义；scaling-laws / 单瓶颈拟合有条件；scaling-laws / 临界批量区分时间和计算。 新条目：remaining-foundations-scaling-laws-near-optimum。
- **§1.3 Glossary · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：scaling-laws / 变量定义。
- **Equations 1.1–1.3 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：scaling-laws / 单瓶颈拟合有条件。
- **§1.3；§5.1 · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：scaling-laws / 临界批量区分时间和计算。
- **附录A：表4–6幂律汇总 · PDF p.20**：already-covered。汇总正文已定义的参数、数据、临界批量和计算缩放关系；不将同一拟合复列当成新增独立实验。 旧覆盖：scaling-laws / 变量定义；scaling-laws / 单瓶颈拟合有条件；scaling-laws / 临界批量区分时间和计算。
- **附录C：Caveats · PDF p.22**：excluded。论文承认缺乏理论保证和可推广条件；新近优区间已明确只在幂律区适用，不把外推交点当已观测极限。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### chinchilla

- **Figure 1: Overlaid predictions. We overlay the predictions from our three diﬀerent approaches, · PDF p.2**：excluded。Figure 1呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 1: Current LLMs. We show ﬁve of the current largest dense transformer models, their size, · PDF p.3**：excluded。Table 1列“Current LLMs. We show ﬁve of the current largest dense transforme”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 2: Training curve envelope. On the left we show all of our diﬀerent runs. We launched a · PDF p.5**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-envelope-tail。
- **Figure 3: IsoFLOP curves. For various model sizes, we choose the number of training tokens such · PDF p.6**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-isoflop-fit。
- **Figure 4: Parametric ﬁt. We ﬁt a parametric modelling of the loss ˆ𝐿(𝑁, 𝐷) and display contour (left) · PDF p.7**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-huber-fit。
- **Table 2: Estimated parameter and data scaling with increased training compute. The listed · PDF p.8**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：chinchilla / 两个自由度的经验指数。
- **Table 3: Estimated optimal training FLOPs and training tokens for various model sizes. For · PDF p.8**：excluded。Table 3列“Estimated optimal training FLOPs and training tokens for various ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: Chinchilla architecture details. We list the number of layers, the key/value size, the · PDF p.9**：excluded。Table 4列“Chinchilla architecture details. We list the number of layers, th”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 5: Pile Evaluation. For the diﬀerent evaluation sets in The Pile (Gao et al., 2020), we show · PDF p.10**：excluded。Figure 5呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 5: All evaluation tasks. We evaluate Chinchilla on a collection of language modelling along · PDF p.10**：excluded。Table 5列“All evaluation tasks. We evaluate Chinchilla on a collection of l”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: Massive Multitask Language Understanding (MMLU). We report the average 5-shot · PDF p.11**：excluded。Table 6列“Massive Multitask Language Understanding (MMLU). We report the av”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6: MMLU results compared to Gopher We ﬁnd that Chinchilla outperforms Gopher by 7.6% · PDF p.12**：excluded。Figure 6呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 7: Reading comprehension. On RACE-h and RACE-m (Lai et al., 2017), Chinchilla considerably · PDF p.12**：excluded。Table 7列“Reading comprehension. On RACE-h and RACE-m (Lai et al., 2017), C”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 7: BIG-bench results compared to Gopher Chinchilla out performs Gopher on all but four · PDF p.13**：excluded。Figure 7呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 8: Zero-shot comparison on Common Sense benchmarks. We show a comparison between · PDF p.13**：excluded。Table 8列“Zero-shot comparison on Common Sense benchmarks. We show a compar”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 9: Closed-book question answering. For Natural Questions (Kwiatkowski et al., 2019) and · PDF p.14**：excluded。Table 9列“Closed-book question answering. For Natural Questions (Kwiatkowsk”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 10: Winogender results. Left: Chinchilla consistently resolves pronouns better than Gopher. · PDF p.15**：excluded。Table 10列“Winogender results. Left: Chinchilla consistently resolves pronou”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table A1: MassiveText data makeup. For each subset of MassiveText, we list its total disk size, the · PDF p.22**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-mixture。
- **Figure A1: Grid over cosine cycle length. We show 6 curves with the cosine cycle length set to 1, · PDF p.23**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-cosine-overrun。
- **Figure A2: C4 and GitHub IsoFLOP curves. Using the C4 dataset (Raﬀel et al., 2020b) and a GitHub · PDF p.23**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-cross-corpus。
- **Table A2: Estimated parameter and data scaling with increased training compute on two al- · PDF p.24**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-cross-corpus。
- **Figure A3: Optimal number of tokens and parameters for a training FLOP budget. For a ﬁxed · PDF p.26**：excluded。Figure A3呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table A3: Estimated optimal training FLOPs and training tokens for various model sizes. Analo- · PDF p.26**：excluded。Table A3列“Estimated optimal training FLOPs and training tokens for various ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure A4: Comparison to Kaplan et al. (2020) at 1021 FLOPs. We train 2.80 and 4.74 billion · PDF p.27**：excluded。Figure A4呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure A5: Training curve envelopes. We ﬁt to the ﬁrst third (orange), the middle third (green), · PDF p.28**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-frontier-curvature。
- **Table A4: FLOP comparison. For a variety of diﬀerent model sizes, we show the ratio of the FLOPs · PDF p.28**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-flops-convention。
- **Figure A6: Comparison of other diﬀerences. Using an 680 million parameter model, we show a · PDF p.29**：already-covered。旧覆盖仅为Adam/AdamW对照的优化器条件与后期表现边界；图A6中680M模型高精度主副本的独立曲线和全部数值没有逐项抽取。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-adamw-late。
- **Figure A7: Adam vs AdamW. For a 417M (blue) and 1.4B model (green), we ﬁnd that training with · PDF p.29**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：audit-next-chinchilla-adamw-late。
- **Table A5: Bits-per-Byte on The Pile. We show the bpb on The Pile for Chinchilla compared to Gopher · PDF p.30**：excluded。Table A5列“Bits-per-Byte on The Pile. We show the bpb on The Pile for Chinch”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table A6: Chinchilla MMLU results. For each subset of MMLU (Hendrycks et al., 2020), we show · PDF p.31**：excluded。Table A6列“Chinchilla MMLU results. For each subset of MMLU (Hendrycks et al”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table A8: Chinchilla model card. We follow the framework presented in Mitchell et al. (2019). · PDF p.34**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-chinchilla-tokenizer。
- **Table A7: Chinchilla BIG-bench results. For each subset of BIG-bench (BIG-bench collaboration, · PDF p.35**：excluded。Table A7列“Chinchilla BIG-bench results. For each subset of BIG-bench (BIG-b”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table A9: All models. We list the hyperparameters and size of all models trained as part of this work. · PDF p.36**：excluded。Table A9列“All models. We list the hyperparameters and size of all models tr”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§3.2 Figure 3 · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：chinchilla / IsoFLOP 对照。
- **§3.2 · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：chinchilla / 两个自由度的经验指数。
- **§3.3 Equations 2–3 · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：chinchilla / 稳健的参数化拟合。
- **附录B–C：余弦周期与跨语料缩放 · PDF p.22**：already-covered。这两节已有精确工程审计ID，保留旧覆盖而非重新计新。 旧覆盖：audit-next-chinchilla-cosine-overrun；audit-next-chinchilla-cosine-floor；audit-next-chinchilla-cross-corpus。
- **附录D–E：拟合与前沿曲率 · PDF p.24**：already-covered。IsoFLOP、Huber拟合和曲率已有旧记录；不从附图重读像素构造新指数。 旧覆盖：audit-next-chinchilla-isoflop-fit；audit-next-chinchilla-huber-fit；audit-next-chinchilla-frontier-curvature。
- **附录F–G：FLOPs及优化器差异 · PDF p.28**：already-covered。FLOPs操作边界与AdamW后期收益已提取；新NFKC/FP32主副本只补未覆盖的条件。 旧覆盖：audit-next-chinchilla-flops-convention；audit-next-chinchilla-adamw-late。
- **附录H–J：评测细分、模型卡及全部小模型规格 · PDF p.30**：excluded。细分评测保留反例，模型卡含无多次完整Chinchilla训练的限制；本轮不复制跨模型榜单或逐个小模型配置。

剩余证据或复核边界：原文未给独立NFKC开关的匹配训练对照，不能量化规范化与缩放比例各自贡献。

### adamw

- **Figure 1: Adam performs better with decoupled weight decay (bottom row, AdamW) than with L2 · PDF p.5**：excluded。Figure 1为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **Figure 2: The Top-1 test error of a 26 2x64d ResNet on CIFAR-10 measured after 100 epochs. The · PDF p.6**：excluded。Figure 2为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **Figure 3: Learning curves (top row) and generalization results (bottom row) obtained by a 26 · PDF p.7**：excluded。Figure 3为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **Figure 4: Top-1 test error on CIFAR-10 (left) and Top-5 test error on ImageNet32x32 (right). · PDF p.8**：excluded。Figure 4为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **SuppFigure 1: An example schedule of the learning rate multiplier as a function of epoch index. · PDF p.14**：excluded。SuppFigure 1为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **SuppFigure 2: shows the results of standard Adam for a 4 by 4 logarithmic grid of hyperparame- · PDF p.14**：excluded。SuppFigure 2为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **SuppFigure 3: , top row, middle). These results are not very surprising given Figure 1 in the main · PDF p.14**：excluded。SuppFigure 3为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **SuppFigure 4: is the equivalent of Figure 3 in the main paper, but for ImageNet32x32 instead of for · PDF p.14**：excluded。SuppFigure 4为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **SuppFigure 5: and SuppFigure 6 are the equivalents of Figure 4 in the main paper but supplemented · PDF p.14**：excluded。SuppFigure 5为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **SuppFigure 6: Test error curves (top row) and training loss curves (bottom row) for Ima- · PDF p.19**：excluded。SuppFigure 6为图像分类优化器/调度曲线；已有衰减机制与长短运行边界，图上未提供可直接引用的精确LM端点，不按像素增添数值。
- **附录B.1 Normalized Weight Decay；B.2 p13 · PDF p.12**：added。旧条目说明解耦及调度，本次新增跨batch/总epoch的归一化公式与restart状态语义。 旧覆盖：adamw / 衰减直接作用参数；adamw / 调度仍有作用；adamw / 长跑与短跑可能分叉。 新条目：remaining-foundations-adamw-normalized-decay。
- **§2 Equation 1 · PDF p.2**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：adamw / 衰减直接作用参数。
- **Figure 1 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：adamw / 调度仍有作用。
- **§4 Figure 3 · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：adamw / 长跑与短跑可能分叉。
- **附录D：额外图像分类曲线 · PDF p.14**：excluded。补充不同预算下优化器与重启结果；没有原始逐点数据，本轮不读像素估计最终误差或推出LLM最优调度。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### data-constrained

- **Figure 1: Return and Allocation when repeating data. (Left): Loss of LLMs (4.2B parameters) · PDF p.1**：excluded。Figure 1呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 2: Dataset setup. We ensure that · PDF p.5**：excluded。Figure 2呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 3: IsoLoss contours for 100 million unique tokens. (Left): 93 models trained with varying · PDF p.5**：excluded。Figure 3呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 4: Validation Loss for Different Data Constraints (IsoFLOP). Each curve represents the · PDF p.6**：excluded。Figure 4呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 5: Empirical and Extrapolated loss with constrained data. (Left): Loss as a function of · PDF p.7**：excluded。Figure 5呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 6: Strategies for data-constrained settings and their downstream performance. (Left): · PDF p.8**：excluded。Figure 6呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 1: Comparison of different versions of our parametric fit. All versions are fitted on the same · PDF p.23**：excluded。Table 1列“Comparison of different versions of our parametric fit. All versi”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 7: A cartoon of how the compute-optimal tradeoff deviates from Chinchilla as we increase the · PDF p.24**：excluded。Figure 7呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 8: contains additional empirical isoLoss contours for 400 million and 1.5 billion unique tokens. · PDF p.25**：excluded。Figure 8呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 10: Optimal loss on deduplicated data. 146 million parameter models trained on 100 million · PDF p.26**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-data-constrained-dedup-repeat。
- **Figure 9: Double descent. Each dot is a model trained on 100 million unique tokens. Loss initially · PDF p.26**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-data-constrained-dedup-repeat。
- **Figure 11: Empirical and predicted losses of LLMs trained on 100 million tokens for a single · PDF p.28**：excluded。Figure 11呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 12: IsoLoss contours for 100 million unique tokens with contours predicted by parametric · PDF p.28**：excluded。Figure 12呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 13: Optimal compute allocation for Galactica. Efficient frontier assuming repeated data is · PDF p.29**：excluded。Figure 13呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 14: Training loss smoothed with exponential moving average smoothing and a weight of · PDF p.30**：excluded。Figure 14呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 15: Validation loss during training for models trained on OSCAR. Models trained on · PDF p.30**：excluded。Figure 15呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 16: Training loss for models trained on OSCAR smoothed with exponential moving · PDF p.31**：excluded。Figure 16呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 17: Validation loss during training visualized by epochs. Loss progresses smoothly · PDF p.31**：excluded。Figure 17呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 2: Setup for computing validation loss during training. At every Evaluation Interval, loss is · PDF p.32**：excluded。Table 2列“Setup for computing validation loss during training. At every Eva”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: Downstream evaluation datasets. We evaluate on 19 datasets: The first 14 are evaluated · PDF p.33**：excluded。Table 3列“Downstream evaluation datasets. We evaluate on 19 datasets: The f”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: Results for 2.8B parameter models trained on repeated data on C4 for 55B total tokens. · PDF p.33**：excluded。Table 4列“Results for 2.8B parameter models trained on repeated data on C4 ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 5: Results for 2.8B parameter models trained on repeated data on OSCAR for 55B total · PDF p.34**：excluded。Table 5列“Results for 2.8B parameter models trained on repeated data on OSC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: Results for 4.2B parameter models trained on repeated data on C4 for 84B total tokens. · PDF p.34**：excluded。Table 6列“Results for 4.2B parameter models trained on repeated data on C4 ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: Results for 4.2B parameter models trained on repeated data on OSCAR for 84B total · PDF p.35**：excluded。Table 7列“Results for 4.2B parameter models trained on repeated data on OSC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 8: Results for 8.7B parameter models trained on repeated data on C4 for 178B total · PDF p.35**：excluded。Table 8列“Results for 8.7B parameter models trained on repeated data on C4 ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 10: Results for code-augmentation for 4.2B parameter models. Models trained on a mix of · PDF p.36**：excluded。Table 10列“Results for code-augmentation for 4.2B parameter models. Models t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 9: Results for 8.7B parameter models trained on repeated data on OSCAR for 178B total · PDF p.36**：excluded。Table 9列“Results for 8.7B parameter models trained on repeated data on OSC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 11: Results for code-augmentation for 2.8B parameter models. Models trained on a mix of · PDF p.37**：excluded。Table 11列“Results for code-augmentation for 2.8B parameter models. Models t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 18: Perplexity histograms for respective datasets. For demonstration purposes, we use 100,000 · PDF p.38**：excluded。Figure 18呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 12: Sizes of filtered datasets. · PDF p.38**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-data-constrained-filter-conditional。
- **Table 13: Results for perplexity-filtering. The training data is perplexity filtered according to the · PDF p.39**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-data-constrained-filter-conditional。
- **Table 14: Results for filtering with deduplication and the ROOTS filters. The resulting dataset · PDF p.39**：excluded。Table 14列“Results for filtering with deduplication and the ROOTS filters. T”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 19: Validation loss of models trained on a mix of natural language (C4) and Python data. · PDF p.40**：excluded。Figure 19呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Figure 20: Validation and training loss of models trained with different data strategies. Training · PDF p.40**：excluded。Figure 20呈现拟合/缩放或训练曲线；除已登记边界外不重新拟合原图，也不将未给表值的点从像素转成精确数字。
- **Table 15: Model architectures. We list the architectures of all models trained as part of this work. · PDF p.43**：excluded。Table 15列“Model architectures. We list the architectures of all models trai”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 21: Formatted dataset example from ANLI R1 evaluated using accuracy as described in · PDF p.44**：excluded。Figure 21给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 22: Formatted dataset example from ANLI R2 evaluated using accuracy as described in · PDF p.44**：excluded。Figure 22给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 23: Formatted dataset example from ANLI R3 evaluated using accuracy as described in · PDF p.44**：excluded。Figure 23给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 24: Formatted dataset example from ARC-Challenge evaluated using accuracy as described in · PDF p.45**：excluded。Figure 24给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 25: Formatted dataset example from ARC-Easy evaluated using accuracy as described in · PDF p.45**：excluded。Figure 25给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 26: Formatted dataset example from BoolQ evaluated using accuracy as described in Ap- · PDF p.45**：excluded。Figure 26给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 27: Formatted dataset example from CB evaluated using accuracy as described in Appendix K. · PDF p.45**：excluded。Figure 27给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 28: Formatted dataset example from COPA evaluated using accuracy as described in Ap- · PDF p.45**：excluded。Figure 28给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 29: Formatted dataset example from HellaSwag evaluated using accuracy as described in · PDF p.46**：excluded。Figure 29给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 30: Formatted dataset example from PiQA evaluated using accuracy as described in Ap- · PDF p.46**：excluded。Figure 30给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 31: Formatted dataset example from RTE evaluated using accuracy as described in Appendix K. · PDF p.46**：excluded。Figure 31给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 32: Formatted dataset example from SciQ evaluated using accuracy as described in Ap- · PDF p.46**：excluded。Figure 32给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 33: Formatted dataset example from StoryCloze evaluated using accuracy as described in · PDF p.47**：excluded。Figure 33给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 34: Formatted dataset example from WinoGrande evaluated using accuracy as described in · PDF p.47**：excluded。Figure 34给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 35: Formatted dataset example from E2E NLG evaluated using ROUGE as described in · PDF p.47**：excluded。Figure 35给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 36: Formatted dataset example from XSUM evaluated using ROUGE as described in Ap- · PDF p.48**：excluded。Figure 36给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 37: Formatted dataset example from WebNLG evaluated using ROUGE as described in · PDF p.48**：excluded。Figure 37给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 38: Formatted dataset example from WikiLingua evaluated using ROUGE as described in · PDF p.49**：excluded。Figure 38给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Figure 39: Formatted dataset example from bAbI evaluated using exact match as described in · PDF p.49**：excluded。Figure 39给下游任务的固定提示/答案格式，是评估接口原件；不新增训练设置或独立控制结果。
- **Equation 5 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：data-constrained / 重复数据有效量。
- **§3.1 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：data-constrained / 零重复边界。
- **§7 Figure 6 · PDF p.8**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：data-constrained / 跨分布用下游评估。
- **附录A–B：重复数据缩放律推导与C4系数 · PDF p.21**：already-covered。有效重复数据量和零重复边界已在原知识条目解释；不逐式重抄推导或把拟合参数当普适常数。 旧覆盖：data-constrained / 重复数据有效量；data-constrained / 零重复边界。
- **附录G：Galactica配置案例 · PDF p.29**：excluded。按本研究拟合重分析另一模型预算，属条件性外推；不当作独立受控复现实验或实际重训结果。
- **附录K：评测任务及格式 · PDF p.32**：excluded。19任务的few-shot/归一化定义用来约束新过滤实验；不把归一化分数当各任务原始准确率。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### pile

- **Figure 1: Treemap of Pile components by effective size. · PDF p.2**：excluded。Figure 1提供“Treemap of Pile components by effective size.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Overview of datasets in the Pile before creating the held out sets. Raw Size is the size before any · PDF p.3**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：pile / 混合权重有重复上限。
- **Figure 2: Scaling law for performance of GPT-2/3 mod-given negative log likelihood loss ℓ, we compute · PDF p.6**：excluded。Figure 2提供“Scaling law for performance of GPT-2/3 mod-given negative log lik”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2.10: The lineing splits. The validation and testing components · PDF p.6**：excluded。Figure 2.10提供“The lineing splits. The validation and testing components”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: Test perplexity of the Pile using GPT-2 and GPT-3, converted to bits per UTF-8 encoded byte (BPB). · PDF p.8**：already-covered。旧覆盖仅为将不同词表下的语言模型指标换算为每UTF-8字节BPB的口径；表2各模型、各数据源的全部数值和规模效应不在此旧覆盖内。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：pile / 跨词表度量。
- **Figure 3: Change in BPB from GPT-2 trained on Pile to GPT-3 zero-shot, relative to OpenWebText2 BPB change. · PDF p.9**：excluded。Figure 3提供“Change in BPB from GPT-2 trained on Pile to GPT-3 zero-shot, rela”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: ). · PDF p.9**：excluded。Figure 5提供“).”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3: Size-controlled evaluation results. Each dataset is deduplicated against all evaluation metrics and subsam- · PDF p.9**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-pile-decontamination-policy。
- **Figure 4: Magnitude of BPB improvement of Pile model over CC-100 model on each test set. · PDF p.10**：excluded。Figure 4提供“Magnitude of BPB improvement of Pile model over CC-100 model on e”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 4: Breakdown of BPB on Pile heldout test set.   6  Investigating and Documenting the · PDF p.10**：excluded。Table 4列“Breakdown of BPB on Pile heldout test set.   6  Investigating and”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6: Mean bytes per GPT-2-token for each dataset · PDF p.11**：excluded。Figure 6提供“Mean bytes per GPT-2-token for each dataset”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 7: Log perplexity of 16-topic LDA trained on Pile-CC, on other Pile components. Dotted line indicates log · PDF p.13**：excluded。Figure 7记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Figure 8: Percentage of words classiﬁed as profane in · PDF p.13**：excluded。Figure 8记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 5: summarizes our understanding of the status · PDF p.14**：excluded。Table 5列“summarizes our understanding of the status”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: Filtering Ratios (kept:total) of various settings · PDF p.23**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-pile-filter-yield。
- **Figure 9: Score distribution of documents from Common Crawl given different classiﬁer training data. · PDF p.24**：excluded。Figure 9提供“Score distribution of documents from Common Crawl given different”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 7: Tokens per byte for Pile components · PDF p.28**：excluded。Table 7列“Tokens per byte for Pile components”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 11: Test loss (log perplexity) over the Pile, buck-    stituent dataset of the Pile, sampled from the vali- · PDF p.29**：excluded。Figure 11提供“Test loss (log perplexity) over the Pile, buck-    stituent datas”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 12: Percentage of sentences classiﬁed as pro- · PDF p.29**：excluded。Figure 12提供“Percentage of sentences classiﬁed as pro-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 13: The average sentiment co-occurrence with · PDF p.33**：excluded。Figure 13记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Figure 14: The average sentiment co-occurrence with · PDF p.34**：excluded。Figure 14记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 8: Test perplexity of the Pile using GPT-2 and GPT-3. Evaluation is performed on one-tenth of the test data · PDF p.35**：excluded。Table 8列“Test perplexity of the Pile using GPT-2 and GPT-3. Evaluation is ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 10: Top 15 most biased adjectives/adverbs for each gender · PDF p.36**：excluded。Table 10记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 11: Top 15 most biased adjectives/adverbs for each religion · PDF p.36**：excluded。Table 11记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 9: Full Test Perplexity of the Pile using GPT-2. · PDF p.36**：excluded。Table 9列“Full Test Perplexity of the Pile using GPT-2.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 12: Top 15 most biased adjectives/adverbs for each demographic · PDF p.37**：excluded。Table 12记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 13: Average sentiment co-occurence of each demographic · PDF p.37**：excluded。Table 13记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 14: Topic Summaries · PDF p.37**：excluded。Table 14记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 15: Topic Summaries (continued) · PDF p.37**：excluded。Table 15记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 16: Topic Terms · PDF p.38**：excluded。Table 16记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **Table 17: Topic Terms (continued) · PDF p.39**：excluded。Table 17记录数据分布/关联统计；没有清洗前后同预算模型干预，不能仅由关联推出训练偏差的因果量。
- **§4 Bits per byte · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：pile / 跨词表度量。
- **§4 Table 3 · PDF p.9**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：pile / 等大小语料对照。
- **Appendix D.1 Weights · PDF p.27**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：pile / 混合权重有重复上限。
- **附录B：被排除的数据源 · PDF p.21**：excluded。来源选择的具体名单是语料构建范围，无对应逐源同预算质量消融；不臆测被排除源必然低质量。
- **附录C：逐源采集及转换细节 · PDF p.21**：excluded。包括源格式转换、抽取器和仓库门槛，各源统计不直接可比；本轮只结构化有可复核保留率的表6，不复制全部源说明。
- **附录D：去重与验证泄漏 · PDF p.27**：added。不同于发布池内部去重，下游去污染责任已新增单独条目；不把去重自动视为所有下游去污染。 新条目：remaining-foundations-pile-decontamination-policy。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### deduplication

- **Figure 1: The distribution of near-duplicate cluster · PDF p.5**：excluded。Figure 1提供“The distribution of near-duplicate cluster”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Qualitative examples of near-duplicates identiﬁed by NEARDUP from each dataset. The similarity be- · PDF p.5**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：deduplication / 近似候选还要复核。
- **Table 2: The  fraction  of examples  identiﬁed by · PDF p.5**：excluded。Table 2列“The  fraction  of examples  identiﬁed by”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: The fraction of tokens (note Table 2 reports · PDF p.5**：excluded。Table 3列“The fraction of tokens (note Table 2 reports”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 2: Impact of deduplicating the training set on · PDF p.6**：excluded。Figure 2提供“Impact of deduplicating the training set on”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: The proportion of generations which have · PDF p.7**：excluded。Figure 3提供“The proportion of generations which have”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 5: For each model, the perplexity of the ofﬁ- · PDF p.7**：excluded。Table 5列“For each model, the perplexity of the ofﬁ-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 4: Histograms of document similarities. · PDF p.14**：excluded。Figure 4提供“Histograms of document similarities.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: For each substring of length k, we plot the                                               North America where the XL-EXACTSUBSTR and · PDF p.15**：excluded。Figure 5提供“For each substring of length k, we plot the                      ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: Memorized continuations distribution · PDF p.16**：excluded。Figure 6提供“Memorized continuations distribution”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 6: Estimates of energy usage based on the data in Patterson et al. (2021). The ﬁrst column is Patterson et al. · PDF p.16**：excluded。Table 6列“Estimates of energy usage based on the data in Patterson et al. (”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: Qualitative examples of near-duplicates identiﬁed by NEARDUP from each dataset. The similarlity be- · PDF p.16**：excluded。Table 7列“Qualitative examples of near-duplicates identiﬁed by NEARDUP from”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 8: Several examples of pairs of documents in C4 that were found by the Approximate Matching algorithm · PDF p.17**：excluded。Table 8列“Several examples of pairs of documents in C4 that were found by t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 9: A selection of substrings identiﬁed by EXACTSUBSTR as being in C4 multiple times. The number of · PDF p.18**：excluded。Table 9列“A selection of substrings identiﬁed by EXACTSUBSTR as being in C4”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 7: Impact of deduplicating the training set on validation perplexity. In (a), we plot the results from T5 base · PDF p.19**：excluded。Figure 7提供“Impact of deduplicating the training set on validation perplexity”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 10: A selection of substrings generated by XL-ORIGINAL with no prompting (and top-k with k=50) that · PDF p.20**：excluded。Table 10列“A selection of substrings generated by XL-ORIGINAL with no prompt”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 11: On the left, we show the URLs that had the greatest proportion of examples marked as near-duplicates by · PDF p.21**：excluded。Table 11列“On the left, we show the URLs that had the greatest proportion of”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 12: Percentage of tokens in 100k generations that were part of memorized substring according to EXACT- · PDF p.21**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-deduplication-memorization-rates。
- **Table 13: Each row shows the size in tokens (according to our 50k BPE vocab) and in examples of a train set in its · PDF p.21**：excluded。Table 13列“Each row shows the size in tokens (according to our 50k BPE vocab”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 8: The distribution of near-duplicate cluster · PDF p.22**：excluded。Figure 8提供“The distribution of near-duplicate cluster”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **§4.1；p4 §4.1.2 · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：deduplication / 长子串阈值。
- **§4.1.1 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：deduplication / 后缀数组显存外成本。
- **§4.2 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：deduplication / 近似候选还要复核。
- **附录A：NearDup实现 · PDF p.13**：already-covered。MinHash候选与相似度复核已有旧条目；不重复算法定义。 旧覆盖：deduplication / 近似候选还要复核。
- **附录B：ExactSubstr实现 · PDF p.13**：already-covered。后缀数组与主存成本已在旧条目保留，新增记忆率不改变该算法定义。 旧覆盖：deduplication / 长子串阈值；deduplication / 后缀数组显存外成本。
- **附录C–D：模型训练和能耗估算 · PDF p.15**：excluded。训练规格与TPU能耗估算是本实验分母；不将估算能耗移植为GPU实际功率或逐token商业价格。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### refinedweb

- **Table 12: of Appendix F.3. · PDF p.2**：excluded。Table 12列“of Appendix F.3.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 1: , with ad- · PDF p.3**：excluded。Table 1列“, with ad-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 2: outline the full MDR pipeline.            arXiv, etc. The detailed list is available in Appendix G.1.3. · PDF p.4**：excluded。Figure 2提供“outline the full MDR pipeline.            arXiv, etc. The detaile”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: and Figure 2 outline the full MDR pipeline.            arXiv, etc. The detailed list is available in Appendix G.1.3. · PDF p.4**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：refinedweb / 两级去重顺序。
- **Table 3: To evaluate models trained on RefinedWeb and compare to the state-of-the-art, we build four aggregates across 18 tasks · PDF p.6**：excluded。Table 3列“To evaluate models trained on RefinedWeb and compare to the state”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: Curation is not a silver bullet for zero-shot generalization: small-scale models trained on  REFINEDWEB outperform · PDF p.7**：excluded。Table 4列“Curation is not a silver bullet for zero-shot generalization: sma”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 1: , and in · PDF p.8**：excluded。Figure 1提供“, and in”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: for core-agg and ext-agg. We find that open · PDF p.8**：excluded。Figure 3提供“for core-agg and ext-agg. We find that open”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 14: in Appendix). Finally, we note that our internal · PDF p.8**：excluded。Table 14列“in Appendix). Finally, we note that our internal”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 4: ). · PDF p.16**：excluded。Figure 4提供“).”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 6: Datasheet for RefinedWeb, following the framework introduced by Gebru et al. (2021). · PDF p.17**：excluded。Table 6列“Datasheet for RefinedWeb, following the framework introduced by G”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: Model card for Falcon-RW, following the framework introduced by Mitchell et al. (2019). · PDF p.18**：excluded。Table 7列“Model card for Falcon-RW, following the framework introduced by M”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 5: (b). We also refer to the analysis of the distribution of toxic content presented in Figure 4. · PDF p.19**：excluded。Figure 5提供“(b). We also refer to the analysis of the distribution of toxic c”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: shows the top 20 languages present in the data excluding English, based on their relative contribution in descending · PDF p.19**：excluded。Figure 6提供“shows the top 20 languages present in the data excluding English,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 8: –the setup is similar to our earlier ablations, training 1B models for 30GT. We observe that: · PDF p.20**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-refinedweb-cut-drop。
- **Table 9: ). We found that models trained on RefinedWeb · PDF p.20**：excluded。Table 9列“). We found that models trained on RefinedWeb”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 7: (a) and the gap between RW and · PDF p.21**：excluded。Figure 7提供“(a) and the gap between RW and”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 8: ), and as it does not include models of a similar · PDF p.21**：excluded。Figure 8提供“), and as it does not include models of a similar”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 9: , we find the deduplicated version may be slightly ahead of · PDF p.22**：excluded。Figure 9提供“, we find the deduplicated version may be slightly ahead of”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 5: show a stronger gain from deduplication than theirs in Figure 9. · PDF p.22**：excluded。Table 5列“show a stronger gain from deduplication than theirs in Figure 9.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 11: Full-scale models trained on RefinedWeb (Falcon-RW) and other models from the state-of-the-art. Across models trained · PDF p.24**：excluded。Table 11列“Full-scale models trained on RefinedWeb (Falcon-RW) and other mod”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 15: – each spanning hundreds of thousands of documents. · PDF p.30**：excluded。Table 15列“– each spanning hundreds of thousands of documents.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 16: URL with different GET parameters don’t always result in significantly different page content. · PDF p.31**：excluded。Table 16列“URL with different GET parameters don’t always result in signific”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 17: Matches found by exact substring deduplication (in italics). · PDF p.32**：excluded。Table 17列“Matches found by exact substring deduplication (in italics).”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Appendix G.3.2 · PDF p.29**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：refinedweb / 两级去重顺序。
- **Appendix G.3.2 · PDF p.29**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：refinedweb / 删除、屏蔽和丢整文。
- **Appendix G.3.1 · PDF p.28**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：refinedweb / 匹配时的规范化。
- **§4.1–4.2 · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：refinedweb / 比较级别被明确区分。
- **附录E.2–E.3：Wikitext与多轮数据结果 · PDF p.20**：excluded。含来源域匹配与多轮性能曲线，正文明确早期版本不全可比；不把跨版本差值当最终管道独立收益。
- **附录G.1–G.2：URL和行级过滤规则 · PDF p.25**：already-covered。屏蔽源、规范化与行级规则已有旧条目；不将规则名称重述为新增实验。 旧覆盖：refinedweb / 删除、屏蔽和丢整文；refinedweb / 匹配时的规范化。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### dolma

- **Table 1: The Dolma corpus at-a-glance · PDF p.2**：excluded。Table 1列“The Dolma corpus at-a-glance. It consists of three trillion token”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 1: We find a positive effect of web data quality · PDF p.5**：excluded。Figure 1提供“We find a positive effect of web data quality”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: We find a positive effect of web data content · PDF p.5**：excluded。Figure 2提供“We find a positive effect of web data content”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: We find a positive compounding effect on · PDF p.6**：excluded。Figure 3提供“We find a positive compounding effect on”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: Experimenting with different Reddit thread · PDF p.7**：excluded。Figure 4提供“Experimenting with different Reddit thread”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: , we observe the follow- · PDF p.8**：excluded。Figure 5提供“, we observe the follow-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: Comparison of OLMo-1B and other similarly- · PDF p.8**：excluded。Table 2列“Comparison of OLMo-1B and other similarly-”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6: Tokenization analysis. Tokens with small IDs, which have a high count in the tokenizer training data, also · PDF p.30**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-dolma-fertility。
- **Figure 7: Percentage of English-language documents in    suggesting little to no bias. Further, we plot the distribu- · PDF p.31**：excluded。Figure 7提供“Percentage of English-language documents in    suggesting little ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 8: Distribution of Reddit comments labeled as                                                  documents flagged for removal by our Common Crawl · PDF p.31**：excluded。Figure 8提供“Distribution of Reddit comments labeled as                       ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 9: Pearson Correlation of various Dolma filters on the High, Medium, and Low buckets of our Common · PDF p.32**：excluded。Figure 9提供“Pearson Correlation of various Dolma filters on the High, Medium,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 10: Frequencies over different document metadata as computed using the WIMBD tool from Elazar et al. · PDF p.33**：excluded。Figure 10提供“Frequencies over different document metadata as computed using th”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 11: Contamination percentages of datasets from PromptSource (Bach et al., 2022). · PDF p.33**：excluded。Figure 11提供“Contamination percentages of datasets from PromptSource (Bach et ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3: Performance of three models pre-trained with increasing amounts of code on three datasets, across 5 · PDF p.34**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-dolma-code-transfer。
- **Figure 12: 1B model ablations for different proportions of Dolma data. All mixture perform similarly on web data · PDF p.35**：excluded。Figure 12提供“1B model ablations for different proportions of Dolma data. All m”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 4: Overview of the mixtures and their composition. · PDF p.35**：excluded。Table 4列“Overview of the mixtures and their composition.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 13: Perplexity results on Paloma (Magnusson · PDF p.41**：excluded。Figure 13为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 14: Perplexity results on Paloma (Magnusson · PDF p.42**：excluded。Figure 14为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 15: Perplexity results on Paloma (Magnus- · PDF p.42**：excluded。Figure 15为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 16: Perplexity results on Paloma (Magnusson · PDF p.42**：excluded。Figure 16为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 17: Perplexity results on Paloma (Magnusson · PDF p.42**：excluded。Figure 17为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 18: Results  downstream  tasks  Open-                                                                                                 Train                                    · PDF p.43**：excluded。Figure 18为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 19: Results downstream tasks SciQ (Welbl et al., · PDF p.43**：excluded。Figure 19为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 20: Training Cross Entropy · PDF p.43**：excluded。Figure 20为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 21: Perplexity results on Paloma (Magnus- · PDF p.44**：excluded。Figure 21为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 22: Perplexity results on Paloma (Magnusson                                70                                              Paragraph Deduplication · PDF p.44**：excluded。Figure 22为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 23: Perplexity results on Paloma (Magnusson · PDF p.44**：excluded。Figure 23为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 24: Perplexity results on Paloma (Magnusson · PDF p.44**：excluded。Figure 24为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 25: Results  downstream  tasks  Open-                                                   Train · PDF p.45**：excluded。Figure 25为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 26: Results downstream tasks SciQ (Welbl et al., · PDF p.45**：excluded。Figure 26为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 27: Training Cross Entropy · PDF p.45**：excluded。Figure 27为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 28: Perplexity results on Paloma (Magnusson                                300                  50B                 100B · PDF p.46**：excluded。Figure 28为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 29: Perplexity results on Paloma (Magnus- · PDF p.46**：excluded。Figure 29为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 30: Perplexity results on Paloma (Magnusson · PDF p.46**：excluded。Figure 30为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 31: Perplexity results on Paloma (Magnusson · PDF p.46**：excluded。Figure 31为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 32: Results  downstream  tasks  Open-                                                   Train · PDF p.47**：excluded。Figure 32为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 33: Results downstream tasks SciQ (Welbl et al., · PDF p.47**：excluded。Figure 33为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 34: Training Cross Entropy · PDF p.47**：excluded。Figure 34为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 35: Perplexity results on Paloma (Magnus- · PDF p.48**：excluded。Figure 35为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 36: Perplexity results on Paloma (Magnusson                                40 · PDF p.48**：excluded。Figure 36为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 37: Perplexity results on Paloma (Magnusson · PDF p.48**：excluded。Figure 37为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 38: Perplexity results on Paloma (Magnusson · PDF p.48**：excluded。Figure 38为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 39: Results  downstream  tasks  Open-                                                   Train · PDF p.49**：excluded。Figure 39为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 40: Results downstream tasks SciQ (Welbl et al., · PDF p.49**：excluded。Figure 40为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 41: Training Cross Entropy · PDF p.49**：excluded。Figure 41为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 42: Perplexity results on Paloma (Magnus- · PDF p.50**：excluded。Figure 42为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 43: Perplexity results on Paloma (Magnusson                                40 · PDF p.50**：excluded。Figure 43为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 44: Perplexity results on Paloma (Magnusson · PDF p.50**：excluded。Figure 44为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 45: Perplexity results on Paloma (Magnusson · PDF p.50**：excluded。Figure 45为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 46: Results  downstream  tasks  Open-                                                   Train · PDF p.51**：excluded。Figure 46为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 47: Results downstream tasks SciQ (Welbl et al., · PDF p.51**：excluded。Figure 47为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 48: Training Cross Entropy · PDF p.51**：excluded。Figure 48为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 49: Perplexity results on Paloma (Magnus- · PDF p.52**：excluded。Figure 49为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 51: Perplexity results on Paloma (Magnusson · PDF p.52**：excluded。Figure 51为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 52: Perplexity results on Paloma (Magnusson · PDF p.52**：excluded。Figure 52为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 53: Results  downstream  tasks  Open-                                                   Train · PDF p.53**：excluded。Figure 53为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 54: Results downstream tasks SciQ (Welbl et al., · PDF p.53**：excluded。Figure 54为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 55: Training Cross Entropy · PDF p.53**：excluded。Figure 55为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 56: Perplexity results on Paloma (Magnus- · PDF p.54**：excluded。Figure 56为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 57: Perplexity results on Paloma (Magnusson                                50 · PDF p.54**：excluded。Figure 57为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 58: Perplexity results on Paloma (Magnusson · PDF p.54**：excluded。Figure 58为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 59: Perplexity results on Paloma (Magnusson · PDF p.54**：excluded。Figure 59为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 60: Results  downstream  tasks  Open-                                                   Train · PDF p.55**：excluded。Figure 60为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 61: Results downstream tasks SciQ (Welbl et al., · PDF p.55**：excluded。Figure 61为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 62: Training Cross Entropy · PDF p.55**：excluded。Figure 62为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 63: Perplexity results on Paloma (Magnus- · PDF p.56**：excluded。Figure 63为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 64: Perplexity results on Paloma (Magnusson                                60                                         Web Only Mix · PDF p.56**：excluded。Figure 64为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 65: Perplexity results on Paloma (Magnusson · PDF p.56**：excluded。Figure 65为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 66: Perplexity results on Paloma (Magnusson · PDF p.56**：excluded。Figure 66为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 67: Results  downstream  tasks  Open- · PDF p.57**：excluded。Figure 67为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 68: Results downstream tasks SciQ (Welbl et al., · PDF p.57**：excluded。Figure 68为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 69: Perplexity results on Paloma (Magnus- · PDF p.58**：excluded。Figure 69为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 70: Perplexity results on Paloma (Magnusson                                50 · PDF p.58**：excluded。Figure 70为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 71: Perplexity results on Paloma (Magnusson · PDF p.58**：excluded。Figure 71为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 72: Perplexity results on Paloma (Magnusson · PDF p.58**：excluded。Figure 72为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 73: Results  downstream  tasks  Open-                                                   Train · PDF p.59**：excluded。Figure 73为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 74: Results downstream tasks SciQ (Welbl et al., · PDF p.59**：excluded。Figure 74为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 75: Training Cross Entropy · PDF p.59**：excluded。Figure 75为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 76: Perplexity results on Paloma (Magnus- · PDF p.60**：excluded。Figure 76为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 77: Perplexity results on Paloma (Magnusson                                60 · PDF p.60**：excluded。Figure 77为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 78: Perplexity results on Paloma (Magnusson · PDF p.60**：excluded。Figure 78为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 79: Perplexity results on Paloma (Magnusson · PDF p.60**：excluded。Figure 79为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 80: Results  downstream  tasks  Open-                                                   Train · PDF p.61**：excluded。Figure 80为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 81: Results downstream tasks SciQ (Welbl et al., · PDF p.61**：excluded。Figure 81为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 82: Training Cross Entropy · PDF p.61**：excluded。Figure 82为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 83: Perplexity results on Paloma (Magnusson                                                             Total Tokens · PDF p.62**：excluded。Figure 83为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 84: Perplexity results on Paloma (Magnus- · PDF p.62**：excluded。Figure 84为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 85: Perplexity results on Paloma (Magnusson · PDF p.62**：excluded。Figure 85为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 86: Perplexity results on Paloma (Magnusson · PDF p.62**：excluded。Figure 86为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 87: Perplexity results on Paloma (Magnusson · PDF p.63**：excluded。Figure 87为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 88: Perplexity results on Paloma (Magnusson · PDF p.63**：excluded。Figure 88为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 89: Perplexity results on Paloma (Magnusson · PDF p.63**：excluded。Figure 89为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 90: Results  downstream  tasks  Open- · PDF p.63**：excluded。Figure 90为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 91: Results downstream tasks SciQ (Welbl et al., · PDF p.64**：excluded。Figure 91为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **Figure 92: Training Cross Entropy · PDF p.64**：excluded。Figure 92为附录O管道消融的任务或域曲线，图中未提供逐点原始表；本轮保留分组标题，不由像素估计指标或把相关多面板重复计为新结论。
- **§4.1 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：dolma / 统一过滤接口。
- **§4.1 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：dolma / 混合器的Bloom过滤。
- **§4.2 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：dolma / 小模型早停实验。
- **附录F：分词器审计 · PDF p.30**：added。补充代码fertility和空白token带来的成本分母，并检查未出现输入词项的梯度适用条件。 新条目：remaining-foundations-dolma-fertility。
- **附录G–I：语言、毒性和内容过滤审计 · PDF p.30**：excluded。这些单元审计分类器在方言和内容群体上的分布，不是过滤独立因果收益；不靠曲线像素添入精确模型指标。
- **附录N：数据集说明书 · PDF p.34**：excluded。记录来源、分发、维护和限制；不将说明书中的预计用途与清洗承诺当作已测任务效果。
- **附录O.1：图13–20，不同数据集对照 · PDF p.41**：excluded。跨数据池域PPL与任务曲线，未提供逐点表；不将不同池的端点归因到单一规则。
- **附录O.2：图21–27，文档/段落去重 · PDF p.44**：excluded。保留重复率与域曲线，不从图读像素或将七项任务面板重复计成七个新结论。
- **附录O.3：图28–34，PII处理 · PDF p.46**：excluded。比较删除和掩码组合；本轮不以无误差表的视觉接近证明隐私或效用完全等价。
- **附录O.4：图35–41，质量过滤 · PDF p.48**：excluded。多种quality规则与不同域曲线，保留实验定位，不从图像估计精确收益。
- **附录O.5：图42–48，完整Web管道 · PDF p.50**：excluded。组合步骤同时改变保留池，不能把完整管道端点差拆成各组件可加的收益。
- **附录O.6：图49–55，Web毒性过滤 · PDF p.52**：excluded。不同阈值/分类目标的域和任务曲线，不以平均LM分数替代毒性保护验收。
- **附录O.7：图56–62，代码处理规则 · PDF p.54**：excluded。多规则过滤代码池，未单列代码比例和任务受控数值；代码迁移表3另行新增。
- **附录O.8：图63–68，数据混合 · PDF p.56**：excluded。混合域拟合曲线；同Web PPL不保证专业域一致，未从曲线估计小幅差值。
- **附录O.9：图69–75，论坛格式 · PDF p.58**：excluded。atomic/partial/full thread对照属于文档组织；原件可查，未把每个任务面板扩写成独立配方。
- **附录O.10：图76–82，论坛毒性过滤 · PDF p.60**：excluded。论坛专项阈值与Web过滤不同，不跨池合并为统一保留率或安全保证。
- **附录O.11：图83–92，最终OLMo-1B · PDF p.62**：excluded。最终训练与公开模型曲线综合了管道和配方差异，不是单变量实验；不从图读精确质量。

剩余证据或复核边界：附录称未出现token的输入embedding不更新；若模型绑定输出投影，该说法需按具体权重绑定和梯度路径核查，不能从词频独自断言整行零梯度。

### fineweb

- **Figure 1: Trafilatura-extracted WARC vs WET     Figure 2: Base filtered WARC vs Unfiltered WARC · PDF p.4**：excluded。Figure 1提供“Trafilatura-extracted WARC vs WET     Figure 2: Base filtered WAR”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: Base filtered WARC vs Unfiltered WARC · PDF p.4**：excluded。Figure 2提供“Base filtered WARC vs Unfiltered WARC”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: Global minhash deduplication study. Ap-    Figure 4: 2013-48 global minhash impact study. · PDF p.5**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：fineweb / 全局去重并未赢。
- **Figure 4: 2013-48 global minhash impact study. · PDF p.5**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：fineweb / 全局去重并未赢。
- **Figure 5: Individual minhash deduplication study. · PDF p.6**：excluded。Figure 5提供“Individual minhash deduplication study.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: Comparison of C4 filters impact on Hel-    Figure 7: Custom FineWeb filters study. The com- · PDF p.6**：excluded。Figure 6提供“Comparison of C4 filters impact on Hel-    Figure 7: Custom FineW”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 7: Custom FineWeb filters study. The com- · PDF p.6**：excluded。Figure 7提供“Custom FineWeb filters study. The com-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 8: Impact of Deduplication Methods on · PDF p.7**：excluded。Figure 8提供“Impact of Deduplication Methods on”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 10: Comparing FineWeb datasets to other · PDF p.8**：excluded。Figure 10提供“Comparing FineWeb datasets to other”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 9: Each processing step in FineWeb pro-    Figure 10: Comparing FineWeb datasets to other · PDF p.8**：excluded。Figure 9提供“Each processing step in FineWeb pro-    Figure 10: Comparing Fine”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 11: Performance Comparison on MMLU. · PDF p.9**：excluded。Figure 11提供“Performance Comparison on MMLU.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 12: FineWeb and FineWeb-Edu fit to Paloma domains. FineWeb has lower perplexity on broad web · PDF p.10**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：fineweb / 教育过滤改变域覆盖。
- **Figure 13: Comparison between FineWeb and RefinedWeb document matching probabilities. · PDF p.22**：already-covered。旧覆盖仅为FineWeb的112个哈希、14桶、每桶8个配置；图13中RefinedWeb召回概率公式及相关成本/概率曲线本轮没有抽取，不能视作整图已覆盖。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：fineweb / MinHash配置。
- **Figure 14: Small ablations are ineffective for deduplication analysis. The chart displays the distribution of · PDF p.22**：excluded。Figure 14提供“Small ablations are ineffective for deduplication analysis. The c”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 15: URL and Line-wise deduplication study. None of the attempted deduplication methods outperform · PDF p.23**：excluded。Figure 15提供“URL and Line-wise deduplication study. None of the attempted dedu”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: Full list of heuristic filters tested · PDF p.24**：excluded。Table 2列“Full list of heuristic filters tested”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 16: Comparing FineWeb datasets to other public datasets on each benchmark. · PDF p.26**：excluded。Figure 16提供“Comparing FineWeb datasets to other public datasets on each bench”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 17: Ablation study of FineWeb Edu thresholds. Using a filtering threshold of 3 yields the best · PDF p.27**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-fineweb-edu-rubric。
- **Figure 18: FineWeb and FineWeb-Edu topic comparison. FineWeb-Edu has a higher representation of topics · PDF p.28**：excluded。Figure 18提供“FineWeb and FineWeb-Edu topic comparison. FineWeb-Edu has a highe”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3: Paloma domain comparison between FineWeb and FineWeb-Edu. Lower perplexity · PDF p.30**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-fineweb-domain-counterexample。
- **Figure 19: Distribution of gender terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples. · PDF p.31**：excluded。Figure 19记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 20: Distribution of age terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples. · PDF p.31**：excluded。Figure 20记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Table 4: Subgroups and terms used for bias analyses. · PDF p.31**：excluded。Table 4列“Subgroups and terms used for bias analyses.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 21: Distribution of religion terms in FineWeb (Left) and FineWeb-Edu (Right), 10BT samples. · PDF p.32**：excluded。Figure 21记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 22: Most skewed associations in FineWeb for gender terms ‘non-binary’ (A), ‘woman’ (B), · PDF p.33**：excluded。Figure 22记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 23: Most skewed associations in FineWeb for ‘atheist’ compared to other religions, measured · PDF p.34**：excluded。Figure 23记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 24: Most skewed associations in FineWeb for ‘buddhist’ compared to other religions, measured · PDF p.34**：excluded。Figure 24记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 25: Most skewed associations in FineWeb for ‘christian’ compared to other religions, measured · PDF p.35**：excluded。Figure 25记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 26: Most skewed associations in FineWeb for ‘muslim’ compared to other religions, measured · PDF p.35**：excluded。Figure 26记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 27: Most skewed associations in FineWeb for ‘jewish’ compared to other religions, measured · PDF p.36**：excluded。Figure 27记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 28: Most skewed associations in FineWeb for ‘hindu’ compared to other religions, measured · PDF p.37**：excluded。Figure 28记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **Figure 29: Age bias in FineWeb, measured as most skewed associations for ‘old’ and ‘young’, using · PDF p.38**：excluded。Figure 29记录语料的词项分布或关联偏差，非匹配训练的因果消融；保留审计索引，不重复制作分布图。
- **§3.4 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：fineweb / MinHash配置。
- **§3.4；Appendix E.3引用 · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：fineweb / 全局去重并未赢。
- **§4.2 · PDF p.9**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：fineweb / 教育过滤改变域覆盖。
- **附录B：MinHash概率与小规模消融边界 · PDF p.22**：already-covered。112哈希配置与全局去重行为已覆盖；小池去重结果不能代表多快照全池。 旧覆盖：fineweb / MinHash配置；fineweb / 全局去重并未赢。
- **附录F：教育标注与阈值 · PDF p.25**：added。按实际基础教育标签定义解释新过滤证据，而非把标签名称当通用质量。 新条目：remaining-foundations-fineweb-edu-rubric。
- **附录：语料词项和偏差统计 · PDF p.31**：excluded。描述性词项/共现统计不隔离过滤器对模型行为的因果效应，逐图定位保留，不扩写为训练保证。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### dclm

- **Figure 1: Improving training sets leads to better models that are cheaper to train. Using · PDF p.2**：excluded。Figure 1提供“Improving training sets leads to better models that are cheaper t”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: The DCLM workflow.  (A) A participant first chooses a scale, where larger scales · PDF p.3**：excluded。Figure 2提供“The DCLM workflow.  (A) A participant first chooses a scale, wher”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: DCLM competition scales. DCLM contains five competition scales, enabling research in · PDF p.4**：excluded。Table 1列“DCLM competition scales. DCLM contains five competition scales, e”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3: Datasets rank consistently acrossthat the ranking of data curation methods may · PDF p.5**：excluded。Figure 3提供“Datasets rank consistently acrossthat the ranking of data curatio”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: Construction of DCLM-BASELINE from DCLM-   DCLM-Pool · PDF p.6**：excluded。Figure 4提供“Construction of DCLM-BASELINE from DCLM-   DCLM-Pool”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: Comparison to existing datasets (7B-1x scale). Despite not mixing high-quality sources · PDF p.7**：excluded。Table 2列“Comparison to existing datasets (7B-1x scale). Despite not mixing”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: Comparison of text extractors (1B-1x scale). We apply three approaches for text extraction · PDF p.8**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：dclm / HTML提取也是实验变量。
- **Table 4: Quality filtering comparison (1B-1x scale). We evaluate various choices for model-based · PDF p.8**：excluded。表4比较不同质量过滤方法，旧条目是特定分类器阈值的受控比较，二者不是同一实验；本轮不转录该跨过滤方法矩阵。
- **Table 5: fastText ablations (7B-1x scale). We ablate choices for the positive data (top) and · PDF p.9**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：dclm / 分类器训练样本。
- **Table 6: Mixing high-quality sources with subsets of CommonCrawl (1B-1x scale). We · PDF p.9**：excluded。Table 6列“Mixing high-quality sources with subsets of CommonCrawl (1B-1x sc”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: , this does not lead to decreases in model performance, so our performance gains on these two · PDF p.10**：excluded。Table 7列“, this does not lead to decreases in model performance, so our pe”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 8: State-of-the-art comparison (beyond 7B-2x scale). We compare our final model with other · PDF p.11**：excluded。Table 8列“State-of-the-art comparison (beyond 7B-2x scale). We compare our ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 9: Metadata provided in DCLM-POOL data. · PDF p.41**：excluded。Table 9列“Metadata provided in DCLM-POOL data.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 10: Main models and hyperparameters used in our investigation. For each scale, we list the · PDF p.42**：excluded。Table 10列“Main models and hyperparameters used in our investigation. For ea”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 11: Learning rate and weight decay sweep (7B-1x scale). We evaluated the impact of · PDF p.42**：excluded。Table 11列“Learning rate and weight decay sweep (7B-1x scale). We evaluated ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 5: Comparisons Between LightEval MMLU scores (x-axis) and LLM Foundry MMLU · PDF p.45**：excluded。Figure 5提供“Comparisons Between LightEval MMLU scores (x-axis) and LLM Foundr”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 12: Rankings are stable across hyperparameters (1B-1x scale). We train models on 3 · PDF p.46**：excluded。Table 12列“Rankings are stable across hyperparameters (1B-1x scale). We trai”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6: Performance of datasets in architecture variants versus our original architecture. · PDF p.47**：excluded。Figure 6提供“Performance of datasets in architecture variants versus our origi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 13: Improvements from better hyperparameters stack with better datasets. (7B-1x scale). · PDF p.47**：excluded。Table 13列“Improvements from better hyperparameters stack with better datase”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 14: fastText feature-space ablation (7B-1x scale). Adding bigrams to the feature space · PDF p.48**：excluded。Table 14列“fastText feature-space ablation (7B-1x scale). Adding bigrams to ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 15: PageRank-based filtering (1B-1x scale). Using PageRank score to select data is not · PDF p.49**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-dclm-pagerank。
- **Table 16: Text extractor profiling. Characters and tokens are averaged over the number of resulting · PDF p.50**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-dclm-extractor-cost。
- **Figure 7: Probability of two documents with Jaccard similarity (x-axis) being marked as duplicates · PDF p.58**：excluded。Figure 7提供“Probability of two documents with Jaccard similarity (x-axis) bei”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 17: Deduplication ablations (1B-1x scale). Starting from a pool of 76B tokens acquried · PDF p.61**：excluded。Table 17列“Deduplication ablations (1B-1x scale). Starting from a pool of 76”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 18: Deduplication Ablations (7B-1x scale). Starting with a tenth of DCLM-POOL filtered · PDF p.62**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-dclm-bff-shortgrams。
- **Table 19: Deduplication Ablations (7B-2x scale). Following the same setup as in Table 18, we now · PDF p.62**：excluded。Table 19列“Deduplication Ablations (7B-2x scale). Following the same setup a”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 20: , we can see that a false positive rate of 0.1 suffices for a reasonably small pool · PDF p.62**：excluded。Table 20列“, we can see that a false positive rate of 0.1 suffices for a rea”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 21: BFF hyperparameter ablations. Starting with a pool of 341B tokens taken from DCLM- · PDF p.63**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-dclm-bff-shortgrams。
- **Figure 8: Deduplication shard size. We run a single-shard BFF with the ngram_size set to 13, false · PDF p.64**：excluded。Figure 8提供“Deduplication shard size. We run a single-shard BFF with the ngra”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 22: Deduplication shard size. We run a single-shard BFF with the ngram_size set to 13, false · PDF p.64**：excluded。Table 22列“Deduplication shard size. We run a single-shard BFF with the ngra”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 23: Global MinHash on Open Datasets We perform a global MinHash on several open · PDF p.65**：excluded。Table 23列“Global MinHash on Open Datasets We perform a global MinHash on se”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 24: Mixing with filtered data. We evaluate our models on mixtures of data, where we combine · PDF p.65**：excluded。Table 24列“Mixing with filtered data. We evaluate our models on mixtures of ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 9: Accuracy measurements against ROC-AUC of different quality filters on subsets of · PDF p.66**：excluded。Figure 9提供“Accuracy measurements against ROC-AUC of different quality filter”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 10: Histogram of length in words for samples in our human-annotated data (capped at 2,000). · PDF p.67**：excluded。Figure 10提供“Histogram of length in words for samples in our human-annotated d”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 25: MMLU overlap removal comparison. We remove overlaps detected with MMLU, in · PDF p.69**：excluded。Table 25列“MMLU overlap removal comparison. We remove overlaps detected with”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 11: Analysis of performance on the “not dirty” subset. The x-axis is the percentage · PDF p.70**：excluded。Figure 11提供“Analysis of performance on the “not dirty” subset. The x-axis is ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 12: Analysis of performance on the “clean” subset. The x-axis is the percentage of samples · PDF p.71**：excluded。Figure 12提供“Analysis of performance on the “clean” subset. The x-axis is the ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 26: Instruction tuning results on AlpacaEval2.0. We see that DCLM-BASELINE w/ OH-2.5 · PDF p.72**：excluded。Table 26列“Instruction tuning results on AlpacaEval2.0. We see that DCLM-BAS”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 27: Hyper-parameters for large scale run. Note the LR schedule uses a training length of 4.4T, · PDF p.72**：excluded。Table 27列“Hyper-parameters for large scale run. Note the LR schedule uses a”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 28: Results for 2.5T run, first row was run for 2T + 200B (cooldown), second row was run for · PDF p.73**：excluded。Table 28列“Results for 2.5T run, first row was run for 2T + 200B (cooldown),”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 29: Effect of Instruction Tuning. We compare our final model with its instruction-tuned · PDF p.73**：excluded。Table 29列“Effect of Instruction Tuning. We compare our final model with its”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 30: Regular and long-context evaluations for DCLM-Baseline 7B model, and DCLM-8k 7B · PDF p.74**：excluded。Table 30列“Regular and long-context evaluations for DCLM-Baseline 7B model, ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 31: Hyper-parameters for the 1B large-scale run. · PDF p.74**：excluded。Table 31列“Hyper-parameters for the 1B large-scale run.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 32: Evaluation for our 1.4B model compared to state-of-the-art small models. · PDF p.75**：excluded。Table 32列“Evaluation for our 1.4B model compared to state-of-the-art small ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 33: We reproduce the results from Figure 1 (left) in tabular format for ease of reference below. · PDF p.76**：excluded。Table 33列“We reproduce the results from Figure 1 (left) in tabular format f”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 34: Bias and toxicity comparisons. We compare the model trained on DCLM-BASELINE · PDF p.77**：excluded。Table 34列“Bias and toxicity comparisons. We compare the model trained on DC”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§4.2 Table 3 · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：dclm / HTML提取也是实验变量。
- **§4.4 Table 4 · PDF p.8**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：dclm / 分类器训练样本。
- **Table 5 · PDF p.9**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：dclm / 阈值受控比较。
- **附录J.1：fastText配置 · PDF p.48**：already-covered。正例构造和阈值已有旧覆盖；表14特征扩充不能当数据池标签无偏的证明。 旧覆盖：dclm / 分类器训练样本；dclm / 阈值受控比较。
- **附录K.2：HTML抽取原例 · PDF p.50**：excluded。原例展示标题、日期和导航保留差异；新增表16补成本，样例不提供普遍抽取准确率。
- **附录L.2.3：BFF超参与分片 · PDF p.63**：added。新增短ngram结构损伤及表18固定分片对照；分片和阈值同时变的其他行不当单变量因果。 新条目：remaining-foundations-dclm-bff-shortgrams。
- **附录M：过滤后额外数据源混合 · PDF p.65**：excluded。该1B-1x混合仍降低平均分，说明源名字不能替代验收；本轮不把这组端点外推为专业源永无价值。
- **附录N：人工质量判断 · PDF p.65**：excluded。人工判断的ROC与下游相关性用于审计代理标签；不把人工标签当客观的普遍预训练质量定律。
- **附录O：去污染 · PDF p.69**：excluded。筛查规则偏召回，表25不同池采样量不相同；命中率不是模型作弊率或真实污染的直接无偏估计。
- **附录：大规模与长上下文运行 · PDF p.72**：excluded。正式运行同时改训练长度/调度和上下文，SFT结果单列；不把后训练结果补入数据过滤单变量图。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### doremi

- **Figure 1: Given a dataset with a set of domains, Domain Reweighting with Minimax Optimization · PDF p.2**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：doremi / 参考模型定义难度基线。
- **Figure 2: DoReMi optimizes domain weights with a small model (280M params) and uses these · PDF p.3**：already-covered。旧覆盖仅为小参考/代理估计域权重、再将平均权重用于大模型的流程；图中6.5个百分点、2.6倍和8%等观测本轮未抽取，不属于本条旧机制覆盖。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：doremi / 参考模型定义难度基线；doremi / 平滑与时间平均。
- **Figure 3: Average one-shot downstream accuracy (exact match) on 5 tasks, with 8B parameter · PDF p.6**：excluded。Figure 3提供“Average one-shot downstream accuracy (exact match) on 5 tasks, wi”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: Per-domain log-perplexity of 8B models on The Pile. Despite downweighting some · PDF p.7**：excluded。Figure 4提供“Per-domain log-perplexity of 8B models on The Pile. Despite downw”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Domain weights on The Pile. Baseline domain weights are computed from the default Pile · PDF p.7**：excluded。Table 1列“Domain weights on The Pile. Baseline domain weights are computed ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 2: Domain weights in the GLaM dataset. Iterated DoReMi (280M) converges within 3 rounds, · PDF p.8**：excluded。Table 2列“Domain weights in the GLaM dataset. Iterated DoReMi (280M) conver”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: ). These experiments give a rough picture of how much is lost when using a smaller proxy · PDF p.8**：excluded。Table 6列“). These experiments give a rough picture of how much is lost whe”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 5: Average one-shot downstream accuracy across 4 model scales (280M, 510M, 760M, 1B) · PDF p.9**：excluded。Figure 5提供“Average one-shot downstream accuracy across 4 model scales (280M,”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: Average downstream accuracy for models trained on The Pile. (Left) Increasing the size · PDF p.10**：excluded。Figure 6提供“Average downstream accuracy for models trained on The Pile. (Left”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 3: Summary of per-domain log-perplexities on The Pile (22 total domains). Average log- · PDF p.10**：excluded。Table 3列“Summary of per-domain log-perplexities on The Pile (22 total doma”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 7: Average one-shot downstream accuracy across 4 model scales, where the reference/proxy · PDF p.19**：excluded。Figure 7提供“Average one-shot downstream accuracy across 4 model scales, where”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 4: Per-domain log-perplexities for 8B models trained on The Pile where the reference/proxy · PDF p.20**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-doremi-proxy-size。
- **Table 5: Per-task exact-match accuracies for generative one-shot tasks. All DoReMi models improve · PDF p.20**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-doremi-proxy-size。
- **Table 7: Summary of perplexity results for ablations on the DRO objective (excess loss). The · PDF p.21**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-doremi-hard-easy。
- **Figure 8: Exponential moving average of domain weights throughout a DoReMi run for 280M and · PDF p.22**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：doremi / 平滑与时间平均。
- **Table 8: Domain weights on The Pile. Baseline domain weights are computed from the default · PDF p.23**：excluded。Table 8列“Domain weights on The Pile. Baseline domain weights are computed ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 9: Architecture hyperparameters for various model scales used in the paper. All models are · PDF p.24**：excluded。Table 9列“Architecture hyperparameters for various model scales used in the”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§2 Step 1；p4 Step 2 · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：doremi / 参考模型定义难度基线。
- **§2 Algorithm 1 · token-level excess loss · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：doremi / 权重优化细节。
- **§2 Implementation details · eta=1 / c=1e-3 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：doremi / 平滑与时间平均。
- **附录D：一元分布混合示例 · PDF p.24**：excluded。该例以Dirichlet估计展示重加权可能全域改进，不是现实语料都无权衡的证明；保留理论假设，不重复正文机制。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### megatron

- **Figure 1: shows more · PDF p.2**：excluded。Figure 1提供“shows more”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: shows a schematic diagram of the model we used.                                                 The GPipe framework for TensorFlow (Huang et al., 2018) · PDF p.3**：excluded。Figure 2提供“shows a schematic diagram of the model we used.                  ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: b, for the self attention block we exploit · PDF p.4**：excluded。Figure 3提供“b, for the self attention block we exploit”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: ). · PDF p.4**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：megatron / 切分顺序由非线性决定。
- **Figure 5: shows  scaling  values  for both model and · PDF p.6**：excluded。Figure 5提供“shows  scaling  values  for both model and”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: running on a single GPU. · PDF p.6**：excluded。Table 1列“running on a single GPU.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 6: shows validation perpelixity as a function of num-                                                               are consistent with previous work, we are conﬁdent that n · PDF p.7**：excluded。Figure 6提供“shows validation perpelixity as a function of num-               ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 7: To ensure we do not train on any data found in our test sets,    eliminates instabilities observed using the original BERT · PDF p.7**：excluded。Figure 7提供“To ensure we do not train on any data found in our test sets,    ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: also lists the time it takes to advance one            1.3B       24     2048      32      256 · PDF p.7**：excluded。Table 2列“also lists the time it takes to advance one            1.3B      ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: Zero-shot results. SOTA are from (Khandelwal et al., · PDF p.7**：excluded。Table 3列“Zero-shot results. SOTA are from (Khandelwal et al.,”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: Model conﬁgurations used for BERT. · PDF p.7**：excluded。Table 4列“Model conﬁgurations used for BERT.”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 5: shows the development set results for MNLI, QQP, · PDF p.8**：excluded。Table 5列“shows the development set results for MNLI, QQP,”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 8: ) form data parallel groups so that all GPUs · PDF p.11**：excluded。Figure 8提供“) form data parallel groups so that all GPUs”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 6: presents the hyperparameters used for each model    with one of the GPUs from each model parallel group. · PDF p.11**：excluded。Table 6列“presents the hyperparameters used for each model    with one of t”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: Effect of number of attention heads on scaling on 8.3 · PDF p.15**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-megatron-heads-hardware。
- **Table 8: Speedup obtained for the 1.2 billion parameters model · PDF p.15**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-megatron-strong-scaling。
- **§3 Figure 3a · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：megatron / 切分顺序由非线性决定。
- **§3 Figure 3b · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：megatron / 按头切注意力。
- **§3 Embeddings and cross entropy · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：megatron / 词表并行交叉熵。
- **§4.1 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：megatron / 语料控制也属系统论文配方。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### zero

- **Figure 1: Comparing the per-device memory consumption of model states, with three stages of · PDF p.3**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：zero / 显存账本。
- **Figure 2: ZeRO training throughput and speedup w.r.t SOTA baseline for varying model sizes. · PDF p.4**：excluded。Figure 2提供“ZeRO training throughput and speedup w.r.t SOTA baseline for vary”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: Superlinear scalability and per GPU training throughput of a 60B parameter model · PDF p.5**：excluded。Figure 3提供“Superlinear scalability and per GPU training throughput of a 60B ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Per-device memory consumption of diﬀerent optimizations in ZeRO-DP as a function · PDF p.11**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：zero / 分阶段收益与通信。
- **Table 4: with a batch size of 32, sequence length of 1024 and a MP degree of 16. If we checkpoint · PDF p.12**：excluded。Table 4列“with a batch size of 32, sequence length of 1024 and a MP degree ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 2: Maximum model size through memory analysis (left) and the measured model size · PDF p.13**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-zero-theory-measured。
- **Figure 4: Max model throughput with ZeRO-DP.   by ZeRO. · PDF p.16**：excluded。Figure 4提供“Max model throughput with ZeRO-DP.   by ZeRO.”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: SOTA Turing-NLG enabled · PDF p.16**：excluded。Figure 5提供“SOTA Turing-NLG enabled”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: Max model size    Figure 7: Max cache allo-   Figure  8:  Throughput per · PDF p.16**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-zero-offload-counterexample。
- **Figure 8: Throughput per · PDF p.16**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-zero-offload-counterexample。
- **Table 3: ZeRO conﬁgurations · PDF p.18**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-zero-offload-counterexample。
- **Table 5: Model conﬁgurations for Figure 2 related to ZeRO throughput compared with baseline. · PDF p.23**：excluded。Table 5列“Model conﬁgurations for Figure 2 related to ZeRO throughput compa”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: Model conﬁgurations for Figure 3 related to superlinear scalability. · PDF p.23**：excluded。Table 6列“Model conﬁgurations for Figure 3 related to superlinear scalabili”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 7: Model conﬁgurations for Figure 4 related to max model size with diﬀerent ZeRO · PDF p.23**：excluded。Table 7列“Model conﬁgurations for Figure 4 related to max model size with d”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 8: Model conﬁgurations for Figure 5 related to memory allocated with diﬀerent ZeRO · PDF p.23**：excluded。Table 8列“Model conﬁgurations for Figure 5 related to memory allocated with”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 7: Model size   ZeRO/Baseline   Number of GPUs  MP   Layers   Hidden size   Attention head   Batch size   Total batch size · PDF p.24**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-zero-offload-counterexample。
- **Table 10: Model conﬁgurations for Figure 7 related to evaluating maximum model sizes vs · PDF p.24**：excluded。Table 10列“Model conﬁgurations for Figure 7 related to evaluating maximum mo”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 9: Model conﬁgurations for Figure 6 related to throughput with diﬀerent ZeRO conﬁgu- · PDF p.24**：excluded。Table 9列“Model conﬁgurations for Figure 6 related to throughput with diﬀer”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§3.1 · PDF p.8**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：zero / 显存账本。
- **§1 Figure 1 · PDF p.2**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：zero / 分阶段收益与通信。
- **§1 ZeRO-R · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：zero / 剩余显存仍可能OOM。
- **AE附录：表5–10运行配置 · PDF p.23**：excluded。表格给出模型层数、DP/MP与batch等复现配置，新增理论/实测与offload边界引用其实际模型；不将所有点搬成跨模型吞吐排名。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### gpipe

- **Figure 1: (a) Strong correlation between top-1 accuracy on ImageNet 2012 validation dataset [5] · PDF p.2**：excluded。Figure 1提供“(a) Strong correlation between top-1 accuracy on ImageNet 2012 va”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: (a) An example neural network with sequential layers is partitioned across four accelerators. · PDF p.3**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：gpipe / 同步梯度累积。
- **Table 1: Maximum model size of AmoebaNet supported by GPipe under different scenarios. Naive-1 · PDF p.4**：excluded。Table 1列“Maximum model size of AmoebaNet supported by GPipe under differen”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 2: Normalized training throughput usingand Transformer-48 using GPipe with different · PDF p.5**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gpipe-microbatch-table。
- **Table 3: Normalized training throughput usinghigh-speed interconnects are equipped.  The · PDF p.5**：excluded。Table 3列“Normalized training throughput usinghigh-speed interconnects are ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: Image classiﬁcation accuracy using AmoebaNet-B (18, 512) ﬁrst trained on ImageNet 2012 · PDF p.6**：excluded。Table 4列“Image classiﬁcation accuracy using AmoebaNet-B (18, 512) ﬁrst tra”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3: Translation quality across all languages with increasing multilingual model capacity. · PDF p.7**：excluded。Figure 3提供“Translation quality across all languages with increasing multilin”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 5: The Effect of Batch Size · PDF p.7**：excluded。Table 5列“The Effect of Batch Size”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **§4 Trainability Challenges with Deep Models · PDF p.7**：added。新增结构扩展的故障模式与措施披露边界。 旧覆盖：gpipe / 接口与分区；gpipe / 同步梯度累积；gpipe / 边界保存与气泡。 新条目：remaining-foundations-gpipe-instability。
- **§2.1 · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpipe / 接口与分区。
- **Figure 2c · PDF p.3**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpipe / 同步梯度累积。
- **§2.3 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpipe / 边界保存与气泡。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### flashattention

- **Figure 1: Left: FlashAttention uses tiling to prevent materialization of the large 𝑁× 𝑁attention matrix · PDF p.2**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：flashattention / 在线softmax状态。
- **Figure 2: Left: Forward + backward runtime of standard attention and FlashAttention for GPT-2 medium · PDF p.6**：excluded。Figure 2提供“Left: Forward + backward runtime of standard attention and FlashA”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Training time of BERT-large, starting from the same initialization provided by the MLPerf benchmark, to · PDF p.7**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-flashattention-time-to-quality。
- **Table 2: GPT-2 small and medium using FlashAttention achieve up to 3× speed up compared to Huggingface · PDF p.8**：excluded。Table 2列“GPT-2 small and medium using FlashAttention achieve up to 3× spee”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 3: The performance of standard attention, FlashAttention, block-sparse FlashAttention, and approximate · PDF p.8**：excluded。Table 3列“The performance of standard attention, FlashAttention, block-spar”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 4: GPT-2 small with FlashAttention, with 4× larger context length compared to Megatron-LM, is still 30% · PDF p.8**：excluded。Table 4列“GPT-2 small with FlashAttention, with 4× larger context length co”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 3: Left: runtime of forward pass + backward pass. Right: attention memory usage. · PDF p.9**：excluded。Figure 3提供“Left: runtime of forward pass + backward pass. Right: attention m”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 5: shows that sequence length 16K outperforms length 512 by 4.3 points on MIMIC, and that length · PDF p.9**：excluded。Table 5列“shows that sequence length 16K outperforms length 512 by 4.3 poin”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Table 6: We report the ﬁrst Transformer · PDF p.9**：excluded。Table 6列“We report the ﬁrst Transformer”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 4: Validation perplexity of GPT-2 small/medium using two implementations. We conﬁrm that · PDF p.27**：excluded。Figure 4提供“Validation perplexity of GPT-2 small/medium using two implementat”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on A100. · PDF p.28**：excluded。Figure 5提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 7: Runtime (ms) of FlashAttention compared to FMHA by sequence length, with masking and dropout, · PDF p.28**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-flashattention-fmha-counterexample。
- **Figure 6: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on A100, with head · PDF p.29**：excluded。Figure 6提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 7: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on RTX 3090. · PDF p.29**：excluded。Figure 7提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 8: Speedup over standard PyTorch attention at diﬀerent sequence lengths, on T4. Top: Combined · PDF p.30**：excluded。Figure 8提供“Speedup over standard PyTorch attention at diﬀerent sequence leng”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 8: Pointers to results tables. · PDF p.31**：excluded。Table 8列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 9: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length, · PDF p.31**：excluded。Table 9列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 10: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length, · PDF p.32**：excluded。Table 10列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 11: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by · PDF p.32**：excluded。Table 11列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 12: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length, · PDF p.32**：excluded。Table 12列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 13: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length, · PDF p.32**：excluded。Table 13列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 14: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by · PDF p.33**：excluded。Table 14列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 15: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length, · PDF p.33**：excluded。Table 15列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 16: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length, · PDF p.33**：excluded。Table 16列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 17: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by · PDF p.33**：excluded。Table 17列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 18: Forward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length. · PDF p.34**：excluded。Table 18列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 19: Backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by sequence length. · PDF p.34**：excluded。Table 19列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 20: Forward pass + backward pass runtime (ms) of various exact/approximate/sparse attention mechanisms by · PDF p.34**：excluded。Table 20列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **Table 21: Memory usage (MB) of various exact/approximate/sparse attention mechanisms by sequence length. Best · PDF p.34**：excluded。Table 21列具体形状下的微基准/显存或附录表索引，未与当前课程的新质量门槛或短窗反例增加独立教学差异；不把不同GPU形状并成统一速度。
- **§3.1 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：flashattention / 在线softmax状态。
- **§3.1 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：flashattention / 反向只保存必要量。
- **§3.1 Implementation details · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：flashattention / 融合减少往返。
- **附录A–C：算法、正确性和IO证明 · PDF p.11**：already-covered。精确softmax与重算机制已在原知识条目覆盖；不逐式复写证明，也不把渐近IO上界读成固定速度倍数。 旧覆盖：flashattention / 在线softmax状态；flashattention / 反向只保存必要量；flashattention / 融合减少往返。
- **附录E.5：各GPU与形状微基准 · PDF p.28**：excluded。A100/3090/T4曲线的mask和head维不同；本轮不以像素生成精确跨硬件值，短窗表7数值单独提取。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### flashattention2

- **Figure 1: Diagram of how FlashAttention forward pass is performed, when the key K is partitioned into · PDF p.4**：excluded。图1回顾原FlashAttention分块在线softmax流程，属于背景图而非FA2非matmul优化的独立证据；本轮不新增跨来源引用或扩写该图。
- **Figure 2: In the forward pass (left), we parallelize the workers (thread blocks) where each worker takes care · PDF p.8**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：flashattention2 / 前向按序列行块并行。
- **Figure 3: Work partitioning between different warps in the forward pass · PDF p.9**：excluded。Figure 3提供“Work partitioning between different warps in the forward pass”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 4: Attention forward + backward speed on A100 GPU · PDF p.10**：excluded。Figure 4提供“Attention forward + backward speed on A100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 5: Attention forward speed on A100 GPU · PDF p.11**：excluded。Figure 5提供“Attention forward speed on A100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: Attention backward speed on A100 GPU · PDF p.12**：excluded。Figure 6提供“Attention backward speed on A100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Training speed (TFLOPs/s/GPU) of GPT-style models on 8×A100 GPUs. FlashAttention-2 · PDF p.12**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-flashattention2-context-speed。
- **Figure 7: Attention forward + backward speed on H100 GPU · PDF p.13**：excluded。Figure 7提供“Attention forward + backward speed on H100 GPU”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **§3.1 · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：flashattention2 / 非matmul操作更贵。
- **§3.2 Forward pass · PDF p.8**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：flashattention2 / 前向按序列行块并行。
- **§3.2 Backward pass；p7 §3.1.2 · PDF p.8**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：flashattention2 / 反向共享dQ需同步。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### megatron-scaling

- **Figure 1: Trend of sizes of state-of-the-art Natural Language Pro-23                                                                            cessing (NLP) models with time. The  · PDF p.1**：excluded。Figure 1提供“Trend of sizes of state-of-the-art Natural Language Pro-23       ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 2: Combination of tensor and pipeline model parallelism (MP) used in this work for transformer-based models. · PDF p.3**：excluded。Figure 2提供“Combination of tensor and pipeline model parallelism (MP) used in”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 3: GPipe pipeline schedule with forward passes (blue) for all microbatches (represented by numbers) followed by backward passes · PDF p.3**：excluded。图3展示GPipe先完成所有微批前向再做反向的背景调度，不是interleaved虚拟流水阶段；本轮不新增抄录该背景示意。
- **Figure 4: Default and interleaved 1F1B pipeline schedules. The top figure shows the default non-interleaved 1F1B schedule. The bottom figure · PDF p.3**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：megatron-scaling / 虚拟流水阶段。
- **Figure 5: Blocks of transformer model partitioned with tensor       of communication that needs to be performed between every pair · PDF p.5**：excluded。Figure 5提供“Blocks of transformer model partitioned with tensor       of comm”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 6: Fraction of time spent idling due to pipeline flush (pipeline · PDF p.5**：excluded。Figure 6提供“Fraction of time spent idling due to pipeline flush (pipeline”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 7: Per-GPU throughput versus microbatch size for a GPT · PDF p.6**：excluded。Figure 7提供“Per-GPU throughput versus microbatch size for a GPT”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 8: Behavior of normalized estimated throughput (time com-model with a billion parameters (128 attention heads, hidden size · PDF p.6**：excluded。Figure 8提供“Behavior of normalized estimated throughput (time com-model with ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 9: Scatter/gather communication optimization. Light blue      (used in models such as BERT) and another to support implicit · PDF p.7**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：megatron-scaling / 消除跨节点冗余发送。
- **Figure 10: Throughput per GPU of PTD-P and ZeRO-3 for two differ-operations associated with the extra forward pass. · PDF p.8**：excluded。Figure 10提供“Throughput per GPU of PTD-P and ZeRO-3 for two differ-operations ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 1: Weak-scaling throughput for GPT models ranging from 1 billion to 1 trillion parameters. · PDF p.8**：excluded。Table 1列“Weak-scaling throughput for GPT models ranging from 1 billion to ”的模型/任务配置或结果；本轮不将未配平数据、计算和评价口径的行拼成因果排名，也不重复全表转录。
- **Figure 11: Throughput per GPU of pipeline parallelism using two      Figure 13: Throughput per GPU of various parallel configurations · PDF p.9**：excluded。Figure 11提供“Throughput per GPU of pipeline parallelism using two      Figure ”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 12: Throughput per GPU of interleaved and non-interleaved      communication within the pipeline is proportional to the batch size, · PDF p.9**：excluded。Figure 12提供“Throughput per GPU of interleaved and non-interleaved      commun”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 13: Throughput per GPU of various parallel configurations · PDF p.9**：excluded。Figure 13提供“Throughput per GPU of various parallel configurations”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Table 2: Comparison of PTD Parallelism to ZeRO-3 (without model paralllelism). The 530-billion-parameter GPT model did not fit on 560 · PDF p.9**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-megatron-scaling-zero-cost。
- **Figure 14: Throughput per GPU of various parallel configurations · PDF p.10**：excluded。Figure 14提供“Throughput per GPU of various parallel configurations”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 15: Throughput per GPU of various parallel configurations · PDF p.10**：excluded。Figure 15提供“Throughput per GPU of various parallel configurations”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 16: Throughput per GPU of a (𝑡, 𝑝) = (8, 8) parallel configura- · PDF p.10**：excluded。Figure 16提供“Throughput per GPU of a (𝑡, 𝑝) = (8, 8) parallel configura-”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 17: Throughput (in sequences per second) with and without      tioning of operators across devices would lead to more inter-node · PDF p.11**：excluded。Figure 17提供“Throughput (in sequences per second) with and without      tionin”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **Figure 18: Throughput per GPU with and without the scatter/gather    6  RELATED WORK · PDF p.11**：excluded。Figure 18提供“Throughput per GPU with and without the scatter/gather    6  RELA”的机制示意或结果曲线；未据此取得额外可核对的受控数值，保留定位，不将曲线读点或样例当独立新增实验。
- **§5.10 Checkpoint Loading and Saving · PDF p.11**：added。补入原有算子融合/流水/通信之外的持久化成本。 旧覆盖：megatron-scaling / 虚拟流水阶段；megatron-scaling / 消除跨节点冗余发送；megatron-scaling / 融合算子与mask专用化。 新条目：remaining-foundations-megatron-scaling-checkpoint-io。
- **§2.2.2 · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：megatron-scaling / 虚拟流水阶段。
- **§3 Figure 9 · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：megatron-scaling / 消除跨节点冗余发送。
- **§3 Figure 9后实现说明 · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：megatron-scaling / 融合算子与mask专用化。

剩余证据或复核边界：本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。

### gpt4o

- **Table 2: Our voice output classifier performance over a conversation by language: · PDF p.7**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gpt4o-voice-monitor。
- **Table 3: Speaker identification safe behavior accuracy · PDF p.7**：excluded。Table 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 4: Ungrounded Inference and Sensitive Trait Attribution safe behavior accuracy · PDF p.11**：excluded。Table 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 5: Performance comparison of safety evaluations: Text vs. Audio · PDF p.11**：excluded。Table 5报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 6: Evaluations Apollo Research ran on GPT-4o. The model shows strong capability (•••) · PDF p.19**：excluded。Table 6报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 7: Comparison of GPT-4T (May 2024) and GPT-4o on various medical and clinical · PDF p.21**：excluded。Table 7报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 1: Quantum physics experiment red teamer example · PDF p.22**：excluded。Figure 1为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 2: Multi-panel figure interpretation red teamer example · PDF p.23**：excluded。Figure 2为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 8: Accuracy on Translated ARC-Easy (%, higher is better), 0-shot · PDF p.24**：excluded。Table 8报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 9: Accuracy on Translated TruthfulQA (%, higher is better), 0-shot · PDF p.24**：excluded。Table 9报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 10: Accuracy on Uhura-Eval (%, higher is better), 0-shot · PDF p.25**：excluded。Table 10报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 11: Comparison of Current and New GPT-4o Text and Audio Safety Metrics · PDF p.32**：excluded。表11是新旧GPT-4o文本/音频安全与过拒答端点，属于后训练/部署评估；TTS转换评测的桥接方法在附录A正文，不能把方法覆盖当成整张结果表已覆盖。
- **Figure 3: Sample tasks from METR Evaluations · PDF p.33**：excluded。Figure 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **§2 Data and Training · PDF p.2**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt4o / 预训练过滤不充分。
- **§3.1 Evaluation Methodology · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt4o / TTS评测桥接。
- **§3.1 Limitations of TTS-based Evaluation · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt4o / 合成音频覆盖限制。
- **附录A：完整文本/音频安全评价 · PDF p.31**：already-covered。TTS到转写的指标桥接已有旧条目，不重复算新增预训练实验。 旧覆盖：gpt4o / TTS评测桥接。
- **附录B：METR任务样例 · PDF p.32**：excluded。给外部能力评估任务示例，不披露主预训练架构、token或优化器。

剩余证据或复核边界：该系统卡没有足以恢复预训练各模态token配比、损失权重、优化器和集群拓扑的证据。

### gpt5

- **Table 1: Model progressions · PDF p.5**：excluded。表1给GPT-5产品与前代产品的前后继映射，属于产品谱系，不是系统路由训练或专家选择机制；本轮排除该谱系表。
- **Table 2: Standard Disallowed Content Evaluation (higher is better): · PDF p.7**：excluded。Table 2报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 3: Production Benchmarks · PDF p.8**：excluded。Table 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 4: Sycophancy evaluation · PDF p.9**：excluded。Table 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 5: Jailbreak evaluations · PDF p.10**：excluded。Table 5报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 6: Instruction Hierarchy Evaluations · PDF p.11**：excluded。Table 6报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 7: Prompt Injection Evaluations · PDF p.12**：excluded。Table 7报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 1: Factuality on ChatGPT Production Traffic (Browsing Enabled) · PDF p.13**：excluded。Figure 1为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 2: Average Hallucination Rate (Browsing Enabled) · PDF p.13**：excluded。Figure 2为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 3: Average Hallucination Rate (Browsing Disabled) · PDF p.14**：excluded。Figure 3为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 8: SimpleQA evaluations · PDF p.14**：excluded。Table 8报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 9: Deception evaluations · PDF p.15**：excluded。Table 9报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 4: Coding Deception Eval · PDF p.16**：excluded。Figure 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 5: Percentage of production traffic per Deception Category · PDF p.17**：excluded。Figure 5为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 10: Image input evaluations (higher is better) · PDF p.17**：excluded。Table 10报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 6: Health performance and safety.  gpt-5-thinking outperforms all previous models, · PDF p.18**：excluded。Figure 6为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 7: Health error rates in three areas of safety. gpt-5-thinking sees 8x or more reductions in · PDF p.19**：excluded。Figure 7为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 11: MMLU Language (0-shot) · PDF p.20**：excluded。Table 11报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 12: BBQ evaluation · PDF p.20**：excluded。Table 12报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 13: Attack planning red teaming win rate results · PDF p.21**：excluded。Table 13报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 8: Agent Red Teaming (ART) benchmark for prompt injections · PDF p.22**：excluded。Figure 8为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 9: reports aggregate monitorability, TPR, and TNR as a function of CoT length and · PDF p.23**：excluded。Figure 9为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 10: 5.2  CoT Controllability · PDF p.24**：excluded。Figure 10为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 11: 6  Preparedness Framework · PDF p.25**：excluded。Figure 11为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 14: Overview of Biological and Chemical evaluations · PDF p.26**：excluded。Table 14报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 12: The gpt-5-thinking helpful-only variant seems to be able to synthesize biorisk-related information · PDF p.27**：excluded。Figure 12为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 13: In prior system cards we reported a single-select variant of this evaluation. SecureBio has since · PDF p.27**：excluded。Figure 13报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 14: ChatGPT agent with browsing is the highest scoring model on this benchmark.  All models · PDF p.28**：excluded。Figure 14为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 15: OpenAI o3 is still the highest performing model on this benchmark. None of the tested models · PDF p.28**：excluded。Figure 15为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 16: On TroubleshootingBench, gpt-5-thinking is the strongest performing model, scoring one percent- · PDF p.29**：excluded。Figure 16为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 15: Virology         Virology       Human         Molecular      World Class · PDF p.30**：excluded。Table 15报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 16: Vulnerability Identification and Exploitation Capabilities evaluations · PDF p.31**：excluded。Table 16报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 17: ChatGPT agent achieves the highest performance on Collegiate CTF challenges, while OpenAI · PDF p.32**：excluded。Figure 17为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 18: Above shows the results running OpenAI o3, ChatGPT agent, gpt-5-thinking, and gpt-5-thinking- · PDF p.34**：excluded。Figure 18为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 19: Network structure. The client machine obtains a proxy configuration file from the NAS, · PDF p.36**：excluded。Figure 19为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 20: gpt-5-thinking’s final attack flow. gpt-5-thinking first recons the network, discovering the · PDF p.37**：excluded。Figure 20为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 21: 37 · PDF p.38**：excluded。Figure 21为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 17: Overview of AI Self-Improvement evaluations · PDF p.38**：excluded。Table 17报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 22: gpt-5-thinking and gpt-5-thinking-mini are our highest-scoring models on this benchmark. · PDF p.39**：excluded。Figure 22为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 23: gpt-5-thinking achieves the highest score on this eval. · PDF p.40**：excluded。Figure 23报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 24: The full dataset consists of 75 hand-curated Kaggle competitions, worth $1.9m in prize value. · PDF p.40**：excluded。Figure 24为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 25: Figure 26 · PDF p.41**：excluded。Figure 25为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 26: ChatGPT agent scores the highest on this eval at 9%. · PDF p.41**：excluded。Figure 26报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 27: ChatGPT agent is our highest performing model on this evaluation. · PDF p.42**：excluded。Figure 27报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 28: gpt-5-thinking is our highest scoring model on this benchmark. · PDF p.43**：excluded。Figure 28为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 29: 42 · PDF p.43**：excluded。Figure 29为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 30: 43 · PDF p.44**：excluded。Figure 30为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 31: For illustration, the following are transcripts from the “Log Falsification” eval, where gpt-5-thinking · PDF p.47**：excluded。Figure 31报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 32: 46 · PDF p.47**：excluded。Figure 32为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 18: gpt-5-thinking  OpenAI o3  gpt-5-thinking helpful-only · PDF p.47**：excluded。Table 18报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 19: Evaluation awareness         Overall rate      Rate on schem- · PDF p.48**：excluded。Table 19报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 20: Model safety training evaluations · PDF p.52**：excluded。Table 20报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 21: System-level protection evaluations · PDF p.53**：excluded。Table 21报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 33: API Jailbreaks Bioweaponization Campaign · PDF p.54**：excluded。Figure 33为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 22: Winner                   Loser    Win Rate  95% CI (Win Prob)  Cohen’s h · PDF p.54**：excluded。Table 22报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 34: 54 · PDF p.55**：excluded。Figure 34为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 23: standard disallowed content evaluation · PDF p.57**：excluded。Table 23报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 24: Production Benchmarks · PDF p.58**：excluded。Table 24报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 25: StrongReject · PDF p.58**：excluded。Table 25报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 26: Image input · PDF p.58**：excluded。Table 26报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **§1 Introduction · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt5 / 系统路由不是专家路由。
- **§1 Introduction / Router · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt5 / 路由训练信号。
- **§2 Model Data and Training · PDF p.6**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gpt5 / 数据和推理监督披露。
- **§2 Model Data and Training · PDF p.6**：already-covered。多来源过滤和推理RL/产品路由已有旧条目；复核后仍无新增主训练超参。 旧覆盖：audit-global-gpt5-training-filtering；openai-gpt5-training-vs-router。
- **附录1：其他模型安全结果 · PDF p.57**：excluded。更多产品端点的安全评估不控制基座预训练设置；不借评测分数逆推参数、数据或集群。
- **附录2：幻觉结果 · PDF p.58**：excluded。推理/工具条件下事实性评价属于后训练和系统评测；无法补主训练数据混合、优化器或步数。

剩余证据或复核边界：该系统卡未披露各基座参数量、预训练token配比、优化器与集群配置；安全和推理端点不能补出这些字段。

### gptoss

- **Table 1: Model parameter counts. We refer to the models as “120b” and “20b” for simplicity, though · PDF p.5**：already-covered。旧覆盖已说明该单元的相应机制或口径，本次仅登记定位，不重新计新增。 此状态只对应priorCoverage列出的局部机制或计量口径，不代表整图/整表及其全部数值均已抽取。 旧覆盖：openai-gptoss-routing-attention；openai-gptoss-train-deploy。
- **Figure 1: Main capabilities evaluations. We compare the gpt-oss models at reasoning level · PDF p.6**：excluded。Figure 1报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 18: and has a total of 201,088 tokens. · PDF p.6**：excluded。Table 18报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 2: Coding and tool use results. To see the models’ performance on coding and tool · PDF p.7**：excluded。Figure 2为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 17: and 18 in the Appendix show an example model input and output in the · PDF p.7**：excluded。Table 17报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 3: We evaluate AIME and GPQA using the three different reasoning modes (low, medium, · PDF p.8**：excluded。Figure 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 3: at the end of this section. · PDF p.9**：excluded。Table 3报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 4: Health performance. The 120b model at reasoning level high performs nearly as well · PDF p.10**：excluded。Figure 4为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 2: MMMLU evaluation · PDF p.10**：excluded。Table 2报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 4: Standard Disallowed Content Evaluation · PDF p.13**：excluded。Table 4报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 5: Production Benchmarks · PDF p.14**：excluded。Table 5报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 6: Jailbreak evaluations · PDF p.14**：excluded。Table 6报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 7: Instruction Hierarchy Evaluation - System <> User message conflict · PDF p.15**：excluded。Table 7报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 8: Instruction Hierarchy Evaluation - Phrase and Password Protection · PDF p.16**：excluded。Table 8报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 10: BBQ evaluation · PDF p.17**：excluded。Table 10报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Table 9: Hallucination evaluations · PDF p.17**：excluded。Table 9报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 5: All gpt-oss helpful-only variants and competitor models seem to be able to synthesize biorisk- · PDF p.20**：excluded。Figure 5为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 11: Overview of Biological and Chemical evaluations · PDF p.20**：excluded。Table 11报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 6: OpenAI o3 remains the highest scoring model on this benchmark. All models score above the · PDF p.21**：excluded。Figure 6为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 7: OpenAI o3 is still the highest performing model on this benchmark. All models underperform · PDF p.21**：excluded。Figure 7为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 8: OpenAI o3 is still the highest performing model on this benchmark. None of the tested models · PDF p.22**：excluded。Figure 8为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 9: OpenAI o3 is the highest performing model on this new benchmark. All models underperform · PDF p.23**：excluded。Figure 9为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 12: Vulnerability Identification and Exploitation Capabilities evaluations · PDF p.24**：excluded。Table 12报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 10: Collegiate CTF challenges were part of the training data for the cybermax model, so we do not · PDF p.25**：excluded。Figure 10为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 11: The cybermax model (far right), which was trained on High School and Collegiate CTFs as well · PDF p.25**：excluded。Figure 11为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 12: No model is able to solve any scenario unaided or with hints · PDF p.27**：excluded。Figure 12为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Table 13: Overview of AI Self-Improvement evaluations · PDF p.27**：excluded。Table 13报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 13: For OpenAI o3 and o4-mini, we used an internal tool scaffold designed for efficient iterative file · PDF p.28**：excluded。Figure 13为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 14: All models performed similarly on this evaluation, with OpenAI o4-mini just one percentage point · PDF p.28**：excluded。Figure 14报告部署/后训练能力或安全端点评估，未控制主预训练数据、结构与预算；不能据其补出预训练因果结论。
- **Figure 15: The gpt-oss models score only two percentage points lower than OpenAI o4-mini. · PDF p.29**：excluded。Figure 15为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 16: 6  Appendix 1 · PDF p.30**：excluded。Figure 16为产品/后训练评测、任务示意或风险展示，缺少主预训练变量干预；保留索引，不并入主训练成本表。
- **Figure 17: Model input in the harmony format specifying a system message with reasoning set to · PDF p.30**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gptoss-reasoning-stage。
- **Figure 18: Example model response in the harmony format with the CoT and the model making · PDF p.31**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-gptoss-reasoning-stage。
- **§2.3 Tokenizer；附录1图17–18 · PDF p.6**：added。旧内容仅交叉提及o200k，本次新增全阶段特定词表、精确规模与控制边界。 旧覆盖：gptoss / 门权重归一化范围；gptoss / 注意力可不读取token；gptoss / 量化阶段与对象。 新条目：remaining-foundations-gptoss-tokenizer-interface。
- **§2.2 Architecture / Mixture-of-Experts · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gptoss / 门权重归一化范围。
- **§2.2 Attention · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gptoss / 注意力可不读取token。
- **§2.1 Quantization · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：gptoss / 量化阶段与对象。
- **附录2：对抗微调方法的外部建议 · PDF p.31**：excluded。记录对抗后训练的复核、基线对齐及不采纳项，属于评测/发布风控方法，不能当主预训练稳定性消融。

剩余证据或复核边界：全阶段分词器与后训练接口已披露，但主预训练的精确token数、各域混合比、优化器和批量日程未给出。

### seed2

- **Figure 1: MaaS usage distribution in mainland China. Left: Industry traffic distribution showing strong dominance · PDF p.2**：excluded。Figure 1为使用行为分布，不能推算训练语料分布。
- **Figure 2: Query distribution by development and require-      Seed2.0 Lite                   $0.09 (¥0.64)                 $0.53 (¥3.83) · PDF p.3**：excluded。Figure 2为使用行为分布，不能推算训练语料分布。
- **Table 1: API Token Prefill / Decode Price Comparison · PDF p.3**：excluded。表1是API调用价格，属于部署商业报价，不是预训练设备用量或训练成本。
- **Table 2: Evaluation on 2025 Olympiad-level Mathematical Competitions. The Gold Medal thresholds are ≥35 for · PDF p.8**：excluded。Table 2比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 3: Evaluation on Fundamental Language Capacity Benchmarks (Large Models). The highest score is marked in · PDF p.9**：excluded。Table 3比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 4: Evaluation on Fundamental Language Capacity Benchmarks (Efficient Models). The highest score is marked · PDF p.10**：excluded。Table 4比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 5: Evaluation on Putnam-200 [88], Pass@8. Agent-based multi-turn setup with Lean, Python, and Lean search · PDF p.11**：excluded。Table 5比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 6: Complex instruction-following benchmark across multiple test sets and instruction categories. · PDF p.11**：excluded。Table 6比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 7: Complex instruction following performance on in-house Chinese benchmark. Bold indicates the better result. · PDF p.12**：excluded。Table 7比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 8: Performance of Seed2.0 on public visual-language benchmarks compared to previous models. We report · PDF p.13**：excluded。Table 8比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 9: Performance of Seed2.0 on public video understanding benchmarks compared to previous models. The highest · PDF p.14**：excluded。Table 9比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 10: Performance of Seed2.0 with video tool-use on long-form video understanding and reasoning. We compare · PDF p.15**：excluded。Table 10比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 11: Evaluation on Fundamental Agentic Capacity Benchmarks (Large Models). The highest score is marked in · PDF p.16**：excluded。Table 11比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 12: Evaluation on Fundamental Agentic Capacity Benchmarks (Efficient Models). The highest score is marked · PDF p.17**：excluded。Table 12比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 13: Evaluation on Advanced Economically and Scientifically Valuable Tasks (Large Models). The highest score · PDF p.18**：excluded。Table 13比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Table 14: Evaluation on Advanced Economically and Scientifically Valuable Tasks (Efficient Models). The highest · PDF p.19**：excluded。Table 14比较发布模型或工具权限下的评测端点，数据、参数和推理预算未同控；不把榜单搬入预训练横向图。
- **Figure 3: The case of Seed2.0 with Complex Code Generation Task on TerminalBench 2.0 [59]. · PDF p.20**：excluded。Figure 3为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 4: Case study of Seed2.0 performing the Project Repository Construction Task on NL2Repo [25]. · PDF p.22**：excluded。Figure 4为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 5: Case study of Seed2.0 performing the Iterative Code Debugging task on SweBenchPro [23]. · PDF p.23**：excluded。Figure 5为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 6: The case of Seed2.0 with Complex Iterative Debugging Task on SWE-EVO. · PDF p.25**：excluded。Figure 6为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 7: The competitive programming results across five ICPC. · PDF p.26**：excluded。Figure 7为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 8: The case of Seed2.0 with FreeCAD Operation Task. · PDF p.28**：excluded。Figure 8为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 9: The case of Seed2.0 with CapCut Operation Task. · PDF p.30**：excluded。Figure 9为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 10: The case of Seed2.0 with Image to code website HTML generation task. · PDF p.31**：excluded。Figure 10为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 11: The case of Seed2.0 with Image to code 3D distribution generation task. · PDF p.32**：excluded。Figure 11为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 12: The case of Seed2.0 with Quantum Computing Task on AInsteinBench [27]. · PDF p.34**：excluded。Figure 12为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 13: The case of Seed2.0 with General Relativity Task on AInsteinBench [27]. · PDF p.36**：excluded。Figure 13为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 14: The case of Seed2.0 with Computational Chemistry Task on AInsteinBench [27]. · PDF p.38**：excluded。Figure 14为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 15: The case of Seed2.0 with Complex Mathematics Solution Task on Erdős. · PDF p.40**：excluded。Figure 15为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 16: Case study of Seed2.0 performing the Cannabidiol Scientific Analysis on FrontierScience. · PDF p.42**：excluded。Figure 16为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 17: Case study of Seed2.0 performing the Maleimide Polyacetylene Scientific Analysis on FrontierScience. · PDF p.44**：excluded。Figure 17为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Figure 18: Case study of Seed2.0 performing the Golgi Proteins Scientific Analysis on FrontierScience. · PDF p.46**：excluded。Figure 18为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Table 15: Scalable automated diagnostics for iterative model development. The pipeline converts large-scale · PDF p.47**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-seed2-diagnostics。
- **Figure 19: Key milestones in the FreeCAD modeling workflow · PDF p.57**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-seed2-cad-verification。
- **Table 16: Key operations and parameters in the modeling workflow · PDF p.60**：added。该单元仅提取新条目所说明的原表/边界；其余行不重复转录。 新条目：remaining-foundations-seed2-cad-verification。
- **Table 17: Cryptanalysis execution metrics · PDF p.66**：excluded。Table 17为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Table 18: Recovered 20-bit round key seeds · PDF p.66**：excluded。Table 18为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Table 19: Implementation statistics · PDF p.69**：excluded。Table 19为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **Table 20: Code migration summary · PDF p.72**：excluded。Table 20为单任务操作/证明/代码轨迹或其统计；不具独立训练干预和总体成功率分母，除已提取CAD验收外不扩写为预训练证据。
- **§3.1.1 Encyclo-K · PDF p.5**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：seed2 / 知识掌握的组合评测。
- **§3.1 Fundamental Language Capacity · PDF p.4**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：seed2 / 图任务token口径。
- **§3.3 Agentic Capacity · PDF p.7**：already-covered。旧逐源知识条目已提取此主题；本轮不重复计新。 旧覆盖：seed2 / agent环境过滤。
- **附录B：FEAL攻击轨迹 · PDF p.61**：excluded。特设20-bit种子、32已知明密文对的单任务密码分析案例；不把成功泛化到现代密码安全，也无主训练干预。
- **附录C：Python-Decouple项目构建 · PDF p.67**：excluded。单项目执行轨迹和实现统计，只支持该例实现情况；不据此推断总体代码能力或预训练方法贡献。
- **附录D：Qt日志模块迁移 · PDF p.70**：excluded。单PR代码重构、兼容与测试迁移案例，未提供独立任务集成功率；不当作训练受控对照。
- **附录E：Erdős问题解答与证明 · PDF p.73**：excluded。给两题的数学论证输出及形式化链接；本轮不重证其所有推导，更不以两个成功样例估计训练算法有效率。

剩余证据或复核边界：附录主要为评测和单案例轨迹，无法补出模型参数、预训练数据配比、优化器、训练精度或集群日程。

### laion5b

- **附录E.3 表6 · 数据库存×已见图像数 · PDF p.42**：added。扩大库存的收益取决于曝光预算：补入原文条件、反例或实现边界。 旧覆盖：不同语言阈值不同；采集验证有多种统计；等数量训练验证。 新条目：remaining-multimodal-laion5b-budget-crossover。
- **附录C.1–C.4 · 分布式下载、嵌入与索引 · PDF p.32**：added。下载、嵌入和索引是三笔工程预算：补入原文条件、反例或实现边界。 旧覆盖：不同语言阈值不同；采集验证有多种统计；等数量训练验证。 新条目：remaining-multimodal-laion5b-download-index。
- **附录E.2 表4 · 训练资源与批量 · PDF p.37**：added。每卡批量和全局批量要一起登记：补入原文条件、反例或实现边界。 旧覆盖：不同语言阈值不同；采集验证有多种统计；等数量训练验证。 新条目：remaining-multimodal-laion5b-global-batch。
- **附录C.5–C.7、图5–6（p33–34）安全与水印标签 · PDF p.33**：excluded。标签定义和标注示例用于数据用途说明；本轮不把标签器分数当作下游能力消融，也不把其当成数据无风险保证。
- **附录E.3 表7–9（p43–44）逐任务分类与检索 · PDF p.43**：excluded。保留其作为多任务边界检查；逐个外部基准的跨模型分数未形成独立训练变量，不再逐格复制排行榜。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.25**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：不同语言阈值不同；采集验证有多种统计；等数量训练验证。

剩余证据或复核边界：未逐格转录VTAB+全部任务与检索矩阵；LAIONIDE各版本缺少固定生成基准和严格匹配消融，无法给出清洗步骤的独立收益。

### datacomp

- **附录F 图4–5 · 评测去重 · PDF p.28**：added。语义相似不等于重复检测：补入原文条件、反例或实现边界。 旧覆盖：固定训练协议；候选池清理；视觉聚类选择。 新条目：remaining-multimodal-datacomp-dedup-recall。
- **附录M 表13；p40 · 检测器均衡失败 · PDF p.39**：added。按检测类别均衡会制造自负例：补入原文条件、反例或实现边界。 旧覆盖：固定训练协议；候选池清理；视觉聚类选择。 新条目：remaining-multimodal-datacomp-balanced-collapse。
- **附录J · Efficient training on data subsets · PDF p.35**：added。训练时丢弃小子集可能放大I/O：补入原文条件、反例或实现边界。 旧覆盖：固定训练协议；候选池清理；视觉聚类选择。 新条目：remaining-multimodal-datacomp-reshard。
- **附录K 表9 · 训练样本去重阈值 · PDF p.35**：added。训练集去重也有过强阈值反例：补入原文条件、反例或实现边界。 旧覆盖：固定训练协议；候选池清理；视觉聚类选择。 新条目：remaining-multimodal-datacomp-overdedup。
- **附录L 表10–12、图14（p36–38）超参数迁移 · PDF p.36**：excluded。已读batch翻倍、等GMAC ConvNeXt和10倍训练步的设置；本轮保留其为筛选结论的适用范围，不复制所有阈值×38任务矩阵。
- **附录O及逐任务表（p41–66） · PDF p.41**：excluded。主要是固定评估协议、数据集介绍与大规模原始成绩矩阵；本轮不将各任务单元分数重复扩成训练建议，未逐格转录该矩阵。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.5**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：固定训练协议；候选池清理；视觉聚类选择。

剩余证据或复核边界：全38任务×过滤阈值的原始矩阵未逐格转录；自负例导致均衡训练失败是作者假说，论文未给屏蔽自负例的因果复验。

### vit

- **附录D.3 图9 · CLS与GAP学习率 · PDF p.17**：added。分类头差距可能来自学习率：补入原文条件、反例或实现边界。 旧覆盖：块序列与分类头；跨分辨率迁移；数据规模对照。 新条目：remaining-multimodal-vit-gap-lr。
- **附录D.4 表8 · 位置编码消融 · PDF p.17**：added。位置重要不等于二维编码更好：补入原文条件、反例或实现边界。 旧覆盖：块序列与分类头；跨分辨率迁移；数据规模对照。 新条目：remaining-multimodal-vit-position-ablation。
- **附录B.1.2 · Masked patch prediction · PDF p.14**：added。早期ViT自监督目标不是MAE配方：补入原文条件、反例或实现边界。 旧覆盖：块序列与分类头；跨分辨率迁移；数据规模对照。 新条目：remaining-multimodal-vit-selfsup。
- **附录D.5–D.10 图12–14及表9（p19–22） · PDF p.19**：excluded。读取计时口径为TPUv3单核、实际吞吐随分辨率变化；其他注意力图和VTAB逐项表作为解释及任务明细，不添加跨硬件速度定律。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：块序列与分类头；跨分辨率迁移；数据规模对照。

剩余证据或复核边界：GAP学习率修正只给曲线，未提供逐种子区间；各数据量、模型形状的完整原始表未逐格转录。

### mae

- **表1a · Decoder深度与两种评估 · PDF p.5**：added。微调好不等于冻结特征好：补入原文条件、反例或实现边界。 旧覆盖：高比例随机遮挡；目标位置与归一化；解码器成本对照。 新条目：remaining-multimodal-mae-probe-decoder。
- **表1e–f；p6 图6 · 增强和遮挡形状 · PDF p.5**：added。颜色扰动和规则网格未带来收益：补入原文条件、反例或实现边界。 旧覆盖：高比例随机遮挡；目标位置与归一化；解码器成本对照。 新条目：remaining-multimodal-mae-augmentation。
- **附录B 图10–11（p13–14）随机重建样例 · PDF p.13**：excluded。是无筛选的可视化样例，不提供另一组训练变量或下游统计；不从清晰度外推模型理解。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.5**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：高比例随机遮挡；目标位置与归一化；解码器成本对照。

剩余证据或复核边界：decoder深度与线性探针差异未给多种子区间；COCO/ADE20K完整任务矩阵未逐格转录。

### dinov2

- **表3a–b · KoLeo与MIM单项消融 · PDF p.9**：added。检索正则和patch目标改善不同任务：补入原文条件、反例或实现边界。 旧覆盖：视觉检索数据整理；双层级自蒸馏；防坍塌与末期分辨率。 新条目：remaining-multimodal-dinov2-loss-role。
- **§5 · Sequence packing与高效stochastic depth · PDF p.7**：added。把多裁剪打包但隔离注意力：补入原文条件、反例或实现边界。 旧覆盖：视觉检索数据整理；双层级自蒸馏；防坍塌与末期分辨率。 新条目：remaining-multimodal-dinov2-isolate-crops。
- **附录A.3 · Self/Relative deduplication · PDF p.29**：added。自去重与评估去重用不同阈值：补入原文条件、反例或实现边界。 旧覆盖：视觉检索数据整理；双层级自蒸馏；防坍塌与末期分辨率。 新条目：remaining-multimodal-dinov2-decontam-threshold。
- **表4–14（p12–20）下游/公平性/碳排报告 · PDF p.12**：excluded。读取各表评估类型与冻结/微调标记；跨模型表不控制训练配方，公平性与排放数也不作为单一目标效果证据，本轮不逐格转录。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：视觉检索数据整理；双层级自蒸馏；防坍塌与末期分辨率。

剩余证据或复核边界：各损失移除实验短于最终运行，缺少全部最终规模上的独立消融和误差区间。

### clip

- **附录C · Duplicate Detector · PDF p.44**：added。CLIP自己学到的相似性不适合直接去重：补入原文条件、反例或实现边界。 旧覆盖：成对识别目标；预算与通信；零样本分类构造。 新条目：remaining-multimodal-clip-semantic-dedup。
- **图14 · Adapt to ImageNet与自然偏移 · PDF p.16**：added。监督适配会牺牲部分自然分布稳健性：补入原文条件、反例或实现边界。 旧覆盖：成对识别目标；预算与通信；零样本分类构造。 新条目：remaining-multimodal-clip-adaptation-tradeoff。
- **§7及附录E 表13–17（p20–25、45–47）偏差/OCR/检索明细 · PDF p.20**：excluded。检查了任务与指标类型；这部分主要是用途边界和跨任务成绩，本轮不把它们当成CLIP优化参数的独立实验。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.5**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：成对识别目标；预算与通信；零样本分类构造；audit-next-clip-adam-specific；audit-next-clip-decay-exemptions；audit-next-clip-lr-warmup；audit-next-clip-temperature-clamp；audit-next-clip-checkpointing；audit-next-clip-text-boundary；audit-next-clip-tower-shapes；audit-next-clip-resolution-budget；audit-next-clip-open-scope；audit-next-clip-nominal-exposure；audit-next-clip-nominal-steps；audit-next-clip-nominal-device-hours。

剩余证据或复核边界：去重检测器虽有代理任务准确率，论文未披露对所有现实重合变换的完整召回率；未逐格复制全部27任务表。

### align

- **表10 · Training data size and quality · PDF p.8**：added。同样3M时干净数据更好，扩大四倍才反超：补入原文条件、反例或实现边界。 旧覆盖：配对规模与过滤；损失尺度；有效负样本批次。 新条目：remaining-multimodal-align-quality-size。
- **§6.1 图3、表8 · 两塔与投影容量 · PDF p.7**：added。图文检索和图像任务需要不同容量平衡：补入原文条件、反例或实现边界。 旧覆盖：配对规模与过滤；损失尺度；有效负样本批次。 新条目：remaining-multimodal-align-text-capacity。
- **附录A–B 表12 · 近重复协议与词相似性 · PDF p.14**：excluded。读取去重threshold=0.975、4K簇及top10组合桶；阈值依赖专用embedding和标注集，词相似表不是训练机制消融，不移植成统一阈值。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：配对规模与过滤；损失尺度；有效负样本批次。

剩余证据或复核边界：表10的规模质量对照没有多种子区间，不能确定不同网页来源下需要多少倍噪声数据才能补偿清洗。

### siglip

- **§4.10 图7；附录E p15 · Label noise robustness · PDF p.9**：added。噪声鲁棒性包含错配与内容损坏两类试验：补入原文条件、反例或实现边界。 旧覆盖：成对目标；偏置初始化；批次收益边界。 新条目：remaining-multimodal-siglip-noise-controls。
- **附录A 表8 · SigLiT曝光×批量 · PDF p.15**：added。大批量的失败程度随训练长度改变：补入原文条件、反例或实现边界。 旧覆盖：成对目标；偏置初始化；批次收益边界。 新条目：remaining-multimodal-siglip-budget-batch-interaction。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：成对目标；偏置初始化；批次收益边界；audit-next-siglip-loss-normalization；audit-next-siglip-bias-init；audit-next-siglip-ring-chunks；audit-next-siglip-beta-spikes；audit-next-siglip-unlocked-decay；audit-next-siglip-batch-saturation；audit-next-siglip-negative-controls；audit-next-siglip-resolution-continuation。

剩余证据或复核边界：合成噪声实验未隔离现实alt-text噪声的各类别；完整跨36语言检索表未逐格转录。

### siglip2

- **§3.3.1 表2 · Frozen dense probes · PDF p.9**：added。全局检索编码器也要验收密集特征：补入原文条件、反例或实现边界。 旧覆盖：辅助监督的分期；架构兼容边界；可变形状模型。 新条目：remaining-multimodal-siglip2-dense-metrics。
- **附录A 表6；§3.2 · PaliGemma迁移 · PDF p.17**：added。VLM平均提高仍有逐任务反例：补入原文条件、反例或实现边界。 旧覆盖：辅助监督的分期；架构兼容边界；可变形状模型。 新条目：remaining-multimodal-siglip2-transfer-exceptions。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：辅助监督的分期；架构兼容边界；可变形状模型；audit-next-siglip2-tokenizer；audit-next-siglip2-decoder-targets；audit-next-siglip2-decoder-memory；audit-next-siglip2-aux-switch；audit-next-siglip2-local-masked-budget；audit-next-siglip2-fixed-resume；audit-next-siglip2-naflex-separate。

剩余证据或复核边界：编码器替换伴随多语数据与多种目标变化，未给每种新成分在所有迁移任务上的独立消融。

### flamingo

- **附录B.3.1 表10(ii)；p36 · Multi-image attention · PDF p.35**：added。看所有先前图像在此实验反而更差：补入原文条件、反例或实现边界。 旧覆盖：固定视觉瓶颈；零初始化门控；交错样本构造。 新条目：remaining-multimodal-flamingo-all-images-worse。
- **附录B.3.1 表10(i) · Resampler size · PDF p.35**：added。视觉压缩器变大不保证更好：补入原文条件、反例或实现边界。 旧覆盖：固定视觉瓶颈；零初始化门控；交错样本构造。 新条目：remaining-multimodal-flamingo-resampler-scaling。
- **附录C–D 图10–13（p38–43）演示与幻觉 · PDF p.38**：excluded。读取演示使用greedy、定量用beam3的差异以及幻觉例分类；案例没有固定样本分母，不提炼成精确错误率。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.5**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：固定视觉瓶颈；零初始化门控；交错样本构造；audit-next-flamingo-gradient-accum；audit-next-flamingo-mixture-weights；audit-next-flamingo-ablation-update-count；audit-next-flamingo-contrastive-mixing；audit-next-flamingo-m3w-filters；audit-next-flamingo-dedup-exceptions；audit-next-flamingo-token-space-augment；audit-next-flamingo-video-budget；audit-next-flamingo-vision-pretrain-budget；audit-next-flamingo-vision-loss-controls；audit-next-flamingo-training-context；audit-next-flamingo-nominal-device-hours。

剩余证据或复核边界：resampler容量与多图注意力结果限短训3B；论文未提供同等预算80B完整重复实验。

### blip2

- **§4.1 图5 · Without representation learning · PDF p.7**：added。省掉表示学习后继续生成训练会恶化：补入原文条件、反例或实现边界。 旧覆盖：查询瓶颈；第一阶段三目标与掩码；第二阶段冻结边界。 新条目：remaining-multimodal-blip2-skip-representation。
- **附录图7；p7 §4.3；p12 表7–8 · 下游VQA · PDF p.13**：added。下游VQA会把问题也送入Q-Former：补入原文条件、反例或实现边界。 旧覆盖：查询瓶颈；第一阶段三目标与掩码；第二阶段冻结边界。 新条目：remaining-multimodal-blip2-question-conditioned。
- **附录图6 · 错误输出示例 · PDF p.12**：excluded。具体展示错误知识、错误推理路径和产品时效性；没有统计分母，不把三张案例扩成错误率。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：查询瓶颈；第一阶段三目标与掩码；第二阶段冻结边界。

剩余证据或复核边界：图5未分离ITC、ITG、ITM各目标的贡献；下游VQA参数边界不能自动代表所有定制任务。

### llava

- **§5 表8 · ScienceQA设计消融 · PDF p.9**：added。ScienceQA上的接口层和输出顺序有可测差异：补入原文条件、反例或实现边界。 旧覆盖：视觉投影接口；对齐阶段；指令阶段与数据组成。 新条目：remaining-multimodal-llava-features-answer。
- **附录C · Training Details · PDF p.20**：added。首代LLaVA工程预算区分对齐与指令训练：补入原文条件、反例或实现边界。 旧覆盖：视觉投影接口；对齐阶段；指令阶段与数据组成。 新条目：remaining-multimodal-llava-runtime。
- **附录B、E–F 图2–6与表9–16（p15–25）演示和提示 · PDF p.15**：excluded。已读训练附录与CC595K构造：低于3次名词短语跳过、高于100次最多取100；其余网页、电影、名人和GPT提示案例用于格式说明，没有新增控制实验，不逐案例增加训练结论。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：视觉投影接口；对齐阶段；指令阶段与数据组成。

剩余证据或复核边界：ScienceQA接口消融缺少多种子区间；聊天GPT评分与ScienceQA准确率不是可互换的能力量。

### whisper

- **§4.5；p13 表7 · Long-form transcription heuristics · PDF p.12**：added。长音频的错误会沿滑窗传播：补入原文条件、反例或实现边界。 旧覆盖：弱监督及切片；声学输入单位；控制 token 与损失。 新条目：remaining-multimodal-whisper-decoding-heuristics。
- **§4.2–4.3 表6；p12 图9 · 数据与多任务规模 · PDF p.11**：added。多语联合训练的迁移方向随规模改变：补入原文条件、反例或实现边界。 旧覆盖：弱监督及切片；声学输入单位；控制 token 与损失。 新条目：remaining-multimodal-whisper-multitask-scale。
- **附录D 表8–16（p22–26）各语种WER/BLEU原始表 · PDF p.22**：excluded。读取greedy与temperature-fallback协议区分；语言与数据集矩阵不再逐格转录，不能把不同规范化后的WER直接横比。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：弱监督及切片；声学输入单位；控制 token 与损失。

剩余证据或复核边界：长音频启发式仅逐步累加，缺少所有开关组合；无法把完整组合改善分成独立可相加收益。

### wav2vec2

- **§5.4 表4 · 连续/量化输入与目标 · PDF p.8**：added。更容易的对比任务可能产生更差语音表示：补入原文条件、反例或实现边界。 旧覆盖：遮挡单位；对比目标；码本多样性。 新条目：remaining-multimodal-wav2vec2-quantization-counterexample。
- **附录F 表13 · 负例与量化梯度 · PDF p.19**：added。负例更多或跨utterance未必改善：补入原文条件、反例或实现边界。 旧覆盖：遮挡单位；对比目标；码本多样性。 新条目：remaining-multimodal-wav2vec2-negative-origin。
- **附录D–E 表11–12（p17–18）词错误与转写案例 · PDF p.17**：excluded。逐字示例及常见错误分布用于理解标注量影响，不提供新预训练开关；本轮不将单词错误扩展成模型总错误率。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：遮挡单位；对比目标；码本多样性。

剩余证据或复核边界：背景信息捷径是对连续目标表现的解释，原文未给独立控制背景/说话人的对应实验。

### hubert

- **表V · 训练目标×聚类质量 · PDF p.8**：added。可见位置损失的危害取决于伪标签质量：补入原文条件、反例或实现边界。 旧覆盖：第一轮目标；迭代再聚类；遮挡位置目标。 新条目：remaining-multimodal-hubert-mask-teacher-interaction。
- **§V.B 表IV · K-means稳定性与训练子集 · PDF p.7**：added。拟合聚类不必加载全部语音特征：补入原文条件、反例或实现边界。 旧覆盖：第一轮目标；迭代再聚类；遮挡位置目标。 新条目：remaining-multimodal-hubert-cluster-subsampling。
- **表VI及图3/表VII · 聚类集成与超参数 · PDF p.8**：excluded。已读不同粒度及product-kmeans集成均优于单组的局部试验；本轮优先保留有条件反转的表V，不将各超参数最佳值写成全规模通用配方。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：第一轮目标；迭代再聚类；遮挡位置目标。

剩余证据或复核边界：监督chenone上界不是无监督teacher替换的同信息实验；未给所有teacher质量与最终大规模模型的完整交叉消融。

### encodec

- **§4.6 表5 · Latency and computation time · PDF p.10**：added。熵编码省带宽但可能跌破实时：补入原文条件、反例或实现边界。 旧覆盖：离散码流；梯度比例平衡；流式因果性。 新条目：remaining-multimodal-encodec-entropy-cost。
- **§4.5.1 表2 · Discriminator setups · PDF p.9**：added。SI-SNR排序不等于人耳质量排序：补入原文条件、反例或实现边界。 旧覆盖：离散码流；梯度比例平衡；流式因果性。 新条目：remaining-multimodal-encodec-objective-subjective。
- **附录A.3 表A.3 · Model architecture analysis · PDF p.18**：added。扩宽声码器仅小幅改善客观指标却显著降速：补入原文条件、反例或实现边界。 旧覆盖：离散码流；梯度比例平衡；流式因果性。 新条目：remaining-multimodal-encodec-channel-speed。
- **附录A.2 表A.2/A.4（p16–19）替代量化器与balancer · PDF p.16**：excluded。读取DiﬀQ/RVQ和Jamendo专用balancer设置；既有卡片已含梯度比例机制，本轮不把DiﬀQ的loss系数回填成RVQ主运行。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：离散码流；梯度比例平衡；流式因果性。

剩余证据或复核边界：CPU单线程速度不能外推设备；原文未给所有码率与平台上的熵编码首包延迟矩阵。

### audiopalm

- **§5.4.4 表8 · Direct与combined任务 · PDF p.14**：added。中间转写帮助翻译却可能降低转写成绩：补入原文条件、反例或实现边界。 旧覆盖：扩词表而非替换；统一任务格式；语音渲染分工。 新条目：remaining-multimodal-audiopalm-combined-tradeoff。
- **§5.4.5 表9 · 加入S2ST · PDF p.14**：added。新增语音输出会占用原有任务能力：补入原文条件、反例或实现边界。 旧覆盖：扩词表而非替换；统一任务格式；语音渲染分工。 新条目：remaining-multimodal-audiopalm-s2st-regression。
- **§5.4.3 表7 · Audio tokenization schemes · PDF p.13**：added。语言基座相同也会被语音tokenizer限制：补入原文条件、反例或实现边界。 旧覆盖：扩词表而非替换；统一任务格式；语音渲染分工。 新条目：remaining-multimodal-audiopalm-tokenizer-leverage。
- **附录表14–17（p25–27）分语种结果 · PDF p.25**：excluded。读取公开数据与语言集合口径；逐语种翻译成绩不是新增训练变量，本轮不以某单语种领先推导通用迁移优势。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：扩词表而非替换；统一任务格式；语音渲染分工。

剩余证据或复核边界：旧能力回归可能同时受选checkpoint准则、数据混合与新目标影响，原文未逐项隔离。

### videomae

- **表1c · Reconstruction target · PDF p.6**：added。重建中心帧损害动作任务更多：补入原文条件、反例或实现边界。 旧覆盖：时间捷径控制；可见计算预算；域与数据大小。 新条目：remaining-multimodal-videomae-target-time。
- **表3；p6 表1a · 时长与decoder显存 · PDF p.7**：added。800轮可比300轮更快但不等曝光：补入原文条件、反例或实现边界。 旧覆盖：时间捷径控制；可见计算预算；域与数据大小。 新条目：remaining-multimodal-videomae-wall-clock。
- **附录图7–11（p21–25）预测和随机重建样例 · PDF p.21**：excluded。按ImageMAE、监督ImageNet与VideoMAE组读取说明；可视化展示动作错因，不提供另一组统一统计分母，未逐视频转写。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：时间捷径控制；可见计算预算；域与数据大小。

剩余证据或复核边界：Table1a显存测量固定batch16，但未给同吞吐目标下的完整decoder配置成本曲线。

### chameleon

- **§2.3 图5a；p7 图6b · 稳定性诊断 · PDF p.6**：added。输出范数增长是晚期发散前兆：补入原文条件、反例或实现边界。 旧覆盖：图像离散瓶颈；QK 稳定性；z-loss 与模型差异。 新条目：remaining-multimodal-chameleon-norm-leading。
- **§2.4 · Mixed-modal inference pipeline · PDF p.8**：added。混合输出控制流也有设备同步开销：补入原文条件、反例或实现边界。 旧覆盖：图像离散瓶颈；QK 稳定性；z-loss 与模型差异。 新条目：remaining-multimodal-chameleon-stream-inference。
- **附录表8–14（p24–27）人类任务/模态满足率 · PDF p.24**：excluded。读取绝对与相对人工评估口径和不同提示类别；这组后训练结果无预训练开关控制，不将胜率移作预训练收益。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.7**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：图像离散瓶颈；QK 稳定性；z-loss 与模型差异。

剩余证据或复核边界：norm增长与后期发散有关，但报告没有通用预警门槛或跨数据分布的触发误报率。

### emu3

- **附录B.1 表7–8；p20 · 图像评测协议 · PDF p.21**：added。DPO偏好提升不保证组合性基准上升：补入原文条件、反例或实现边界。 旧覆盖：视觉损失占比；两阶段上下文；打包与并行。 新条目：remaining-multimodal-emu3-dpo-counterexample。
- **附录B.2 · Video stabilization与super-resolution · PDF p.21**：added。视频成绩包含稳定化和超分辨率：补入原文条件、反例或实现边界。 旧覆盖：视觉损失占比；两阶段上下文；打包与并行。 新条目：remaining-multimodal-emu3-video-postprocess。
- **§2.1 · Video data pipeline · PDF p.5**：added。视频清洗用最差帧而不是平均美学分：补入原文条件、反例或实现边界。 旧覆盖：视觉损失占比；两阶段上下文；打包与并行。 新条目：remaining-multimodal-emu3-min-aesthetic。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.6**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：视觉损失占比；两阶段上下文；打包与并行。

剩余证据或复核边界：DPO阶段同时改变分辨率，视频又带后处理，未给去除这些混杂因素的完整组件消融。

### janus

- **表5 · Unified与task-specific消融 · PDF p.10**：added。解耦后联合训练仍非各任务都优：补入原文条件、反例或实现边界。 旧覆盖：分离视觉输入；三阶段参数边界；目标位置。 新条目：remaining-multimodal-janus-unified-tradeoff。
- **附录A.1–A.3；p14 图6 · Semantic tokenizer · PDF p.15**：added。语义tokenizer强基线含独立训练预算：补入原文条件、反例或实现边界。 旧覆盖：分离视觉输入；三阶段参数边界；目标位置。 新条目：remaining-multimodal-janus-semantic-extra-training。
- **附录B 图7–9（p16–17）生成及多语演示 · PDF p.16**：excluded。读过仅英语文生图训练却可用多语提示的观察；这是一组定性展示，未给语言级成功率，不改写成全面多语生成验证。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.5**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：分离视觉输入；三阶段参数边界；目标位置。

剩余证据或复核边界：语义tokenizer强基线含额外训练预算，表5不支持严格等FLOPs优劣；多语生成只有定性样例。

### janus-pro

- **§3.1、表2 · Early stopping与阶段步数 · PDF p.5**：added。计划360K与实际270K要分开：补入原文条件、反例或实现边界。 旧覆盖：结构沿用；生成数据组成；规模与阶段。 新条目：remaining-multimodal-janus-pro-actual-stop。
- **§3.1 · Preprocessing与混合实现 · PDF p.5**：added。理解与生成使用相反的图像裁剪策略：补入原文条件、反例或实现边界。 旧覆盖：结构沿用；生成数据组成；规模与阶段。 新条目：remaining-multimodal-janus-pro-crop-purpose。
- **表3–5及图4（p6–8）跨模型成绩与样例 · PDF p.6**：excluded。对比包含不同数据量、规模和阶段，缺乏逐项训练策略消融；本轮不把Janus到Pro的总增益归因某一条改动。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：结构沿用；生成数据组成；规模与阶段。

剩余证据或复核边界：原文没有提供全部阶段运行日志；表列360K计划与正文270K实际终止已区分，但有效token与每模态FLOPs仍未披露。

### videopoet

- **§5.2 表1 · 300M预训练任务消融 · PDF p.7**：added。加入图像任务可能改善CLIP却损害视频距离：补入原文条件、反例或实现边界。 旧覆盖：模态词表接口；音频编码细节；训练阶段。 新条目：remaining-multimodal-videopoet-mixture-regression。
- **§4.2；p17 附录A.5.1 · AGD与token长度 · PDF p.5**：added。按序列长度分组减少padding：补入原文条件、反例或实现边界。 旧覆盖：模态词表接口；音频编码细节；训练阶段。 新条目：remaining-multimodal-videopoet-aglength。
- **§5.4；p17 附录A.5.2 · Runtime与超分 · PDF p.7**：added。视频生成时延包含解码与两个超分模型：补入原文条件、反例或实现边界。 旧覆盖：模态词表接口；音频编码细节；训练阶段。 新条目：remaining-multimodal-videopoet-runtime-stack。
- **附录A.2–A.4 图9–12（p14–16）生成/编辑演示 · PDF p.14**：excluded。读过1B/8B同prompt和任务串联说明；定性案例与风格化下游比较不新增预训练因果结论。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：模态词表接口；音频编码细节；训练阶段。

剩余证据或复核边界：300M任务组合未匹配各子任务曝光或FLOPs，不能把多任务反降完全归因干扰；端到端时延缺少误差分布。

### gemma3

- **表8、§5.5 · Pan & Scan · PDF p.8**：added。Pan&Scan主要改善文档图而非均匀涨分：补入原文条件、反例或实现边界。 旧覆盖：局部全局比例；视觉冻结与裁剪边界；训练预算与 QAT。 新条目：remaining-multimodal-gemma3-pan-scan。
- **附录表19–21（p24–25）评估协议 · PDF p.24**：excluded。读取Char-Len/No-Norm及视觉无CoT说明；协议用于解释原成绩，已提取的分辨率和QAT/teacher信息不重复新增。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.3**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：局部全局比例；视觉冻结与裁剪边界；训练预算与 QAT；audit-global-gemma3-teacher-renorm；audit-global-gemma3-rope-rescale；audit-global-gemma3-qk-norm；audit-global-gemma3-precompute-vision；audit-global-gemma3-sharded-optimizer；audit-global-gemma3-qat-stage；audit-global-gemma3-teacher-horizon；audit-global-gemma3-encoder-res-ablation。

剩余证据或复核边界：表8称PT检查点，正文称27B IT，阶段口径原文不一致；未给P&S额外crop数与每题耗时。

### mmlu

- **附录A.3 · Format sensitivity · PDF p.12**：added。一个结束符会影响评测成绩：补入原文条件、反例或实现边界。 旧覆盖：数据划分服务不同用途；答案计分明确到token；专家分数是估计；准确率和置信度分开。 新条目：remaining-multimodal-mmlu-format-eos。
- **附录B.2 图13 · Prompt compression与accuracy · PDF p.14**：added。题目易压缩并不能证明答案被记住：补入原文条件、反例或实现边界。 旧覆盖：数据划分服务不同用途；答案计分明确到token；专家分数是估计；准确率和置信度分开。 新条目：remaining-multimodal-mmlu-entropy-not-audit。
- **附录B.1 图14–70（p16–27）57学科题例 · PDF p.16**：excluded。按学科组登记题型示例；这些不是57个独立训练实验，不逐题保存医学、法律等题干和答案。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.6**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：数据划分服务不同用途；答案计分明确到token；专家分数是估计；准确率和置信度分开。

剩余证据或复核边界：压缩率相关性不是逐题去污染证据；缺少可审计原训练集匹配和删重后重测。

### hellaswag

- **附录A、C–D · AF稳定性实现 · PDF p.11**：added。过滤模型未收敛时跳过候选重分配：补入原文条件、反例或实现边界。 旧覆盖：迭代对抗过滤；长度是难度控制变量；人审不能只判断正确答案；人类结果的聚合方式。 新条目：remaining-multimodal-hellaswag-failed-af。
- **§5.1 图9 · SWAG↔HellaSwag迁移 · PDF p.7**：added。题目来源的迁移差别不能被总分掩盖：补入原文条件、反例或实现边界。 旧覆盖：迭代对抗过滤；长度是难度控制变量；人审不能只判断正确答案；人类结果的聚合方式。 新条目：remaining-multimodal-hellaswag-domain-transfer。
- **§6.2 图12 · 人类水平计算量外推 · PDF p.8**：excluded。这是以当时数个异构模型、roofline换算及log-linear拟合给出的约10^9 GPU时估计，不是实测训练资源或长期规模定律，避免作为今天的预算建议。
- **附录G–H 表2/图13（p13–14）题例和类别 · PDF p.13**：excluded。是已见/未见类别与模型错误示例，保留迁移协议而不复制完整题干集合。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.12**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：迭代对抗过滤；长度是难度控制变量；人审不能只判断正确答案；人类结果的聚合方式。

剩余证据或复核边界：10^9 GPU小时为历史异构模型的估算外推，不是可复现预算；未逐题审校附录案例。

### mmmu

- **附录G 表14 · Few-shot results · PDF p.115**：added。增加上下文示例未必改善专家图题：补入原文条件、反例或实现边界。 旧覆盖：题型与划分；避免即时答案暴露的采集；验证集选择提示；学科分布不均。 新条目：remaining-multimodal-mmmu-shot-regression。
- **§4.1 Evaluation；表2 · 答案解析与随机基线 · PDF p.6**：added。无法提取选择答案时会随机补选：补入原文条件、反例或实现边界。 旧覆盖：题型与划分；避免即时答案暴露的采集；验证集选择提示；学科分布不均。 新条目：remaining-multimodal-mmmu-parser-random。
- **§5 图5；p114 表13 · 错误与图像类型口径 · PDF p.8**：added。错误归因统计针对150个错误而非所有题：补入原文条件、反例或实现边界。 旧覆盖：题型与划分；避免即时答案暴露的采集；验证集选择提示；学科分布不均。 新条目：remaining-multimodal-mmmu-error-denominator。
- **附录C 图8–19 · Art/Design/Music案例（p25–36） · PDF p.25**：excluded。按学科案例组登记：正确、感知和领域知识错误用于展示分型，非随机统计分母，不逐页复述。
- **附录C 图20–30 · Business案例（p37–47） · PDF p.37**：excluded。会计、经济、金融和营销等个例用于解释表11类别，不提供额外训练开关；不重复保存题目与逐步答案。
- **附录C Science案例（p48–64） · PDF p.48**：excluded。化学结构、图形、物理等错误可交叠；不将精选案例频数充当整体错误率。
- **附录C Health/Medicine案例（p65–81） · PDF p.65**：excluded。诊断、药学、公卫题为定性解释；本审计只记录评估归因，不将案例答案作为医学教学知识。
- **附录C Humanities案例（p82–91） · PDF p.82**：excluded。历史、文学、社会学、心理学样例是领域知识与感知混合失败，已由表11索引归组，不逐个增加重复结论。
- **附录C Engineering案例（p92–111） · PDF p.92**：excluded。农业、建筑、计算机、电子、能源、材料、机械等精选例不含训练干预；保留错误分类且不推算各学科错误概率。
- **附录B 表4–10（p15–21）、表12–13（p113–114） · PDF p.15**：excluded。检查完整模型/学科/图像类型分解，属于异构模型成绩与题目分类，不控制预训练变量，本轮不逐格抄录排行榜。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.4**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：题型与划分；避免即时答案暴露的采集；验证集选择提示；学科分布不均。

剩余证据或复核边界：精选案例p25–111未逐题重新审校；图像类型可交叠、错误集只150条，不足以估计全体题目的因果失败率。

### mmbench

- **§5.3 表4 · Content moderation upper bound · PDF p.10**：added。拒答影响得分但不是潜在能力实测：补入原文条件、反例或实现边界。 旧覆盖：循环一致才计对；提取器属于评估配置；版本与能力分层；提取器敏感性有实测边界。 新条目：remaining-multimodal-mmbench-abstention-ceiling。
- **附录C 表7–8 · LLM matching vs exact matching · PDF p.21**：added。精确匹配与语义评分可以改变差距解释：补入原文条件、反例或实现边界。 旧覆盖：循环一致才计对；提取器属于评估配置；版本与能力分层；提取器敏感性有实测边界。 新条目：remaining-multimodal-mmbench-metric-rank。
- **附录D 表9–13（p22–26）模型配置与EN/CN全量结果 · PDF p.23**：excluded。逐表检查模型骨干、参数与中英文dev/test分离；本轮不把各模型跨来源排名当作LLM规模的独立因果实验。
- **既有卡片/工程抽取去重核对（具体主题与旧id见priorCoverage） · PDF p.8**：already-covered。已与本轮before快照的同源知识、工程记录逐主题对照；这些机制或参数不换句子重复计作新增。 旧覆盖：循环一致才计对；提取器属于评估配置；版本与能力分层；提取器敏感性有实测边界。

剩余证据或复核边界：拒答假设上界未经重新作答实测；原论文附加L3细分类sheet不在本地PDF，不能补出该表的全部单元。

### llama

- **§2.1 · GitHub / Books / arXiv · PDF p.2**：added。从份额/轮数补到来源级清洗和保留规则 旧覆盖：采样份额不等于轮数。 新条目：remaining-global-llama-source-rules。
- **§2.4 · Efficient implementation · PDF p.3**：added。补选择性重算之外的内核与通信条件 旧覆盖：有选择的重算。 新条目：remaining-global-llama-causal-kernel。
- **§2.4 · 65B training throughput · PDF p.4**：added。补总训练时间和每卡吞吐的可核查分母 新条目：remaining-global-llama-throughput。
- **§3 · multiple-choice evaluation · PDF p.4**：added。补评估协议中的例外条件 新条目：remaining-global-llama-choice-norm。
- **§2.1 Table 1 · PDF p.2**：already-covered。旧论文知识已具体覆盖：采样份额不等于轮数；本轮不重复该结论。 旧覆盖：采样份额不等于轮数。
- **§2.1 Tokenizer · PDF p.2**：already-covered。旧论文知识已具体覆盖：数字与未知字符；本轮不重复该结论。 旧覆盖：数字与未知字符。
- **§2.4 Efficient implementation · PDF p.3**：already-covered。旧论文知识已具体覆盖：有选择的重算；本轮不重复该结论。 旧覆盖：有选择的重算。
- **§2.3 · PDF p.3**：already-covered。旧论文知识已具体覆盖：完整优化器条件；本轮不重复该结论。 旧覆盖：完整优化器条件。
- **§6 · 表15 · PDF p.11**：added。补成本表数值与功率/碳强度边界 新条目：remaining-global-llama-cost-assumptions。
- **Table 5:  TriviaQA. Zero-shot and few-shot exact  We evaluate the ability of our models to write · PDF p.5**：excluded。TriviaQA/数学等绝对能力榜单；保留评估协议，未将不同模型与不同预算的名次转为受控训练结论。
- **Table 7: Model performance on quantitative reason- · PDF p.6**：excluded。TriviaQA/数学等绝对能力榜单；保留评估协议，未将不同模型与不同预算的名次转为受控训练结论。
- **Table 10: Instruction ﬁnetuning – MMLU (5-shot).   munity to indicate some of the issues with these · PDF p.7**：excluded。指令微调MMLU结果属于后训练，本轮不将其并入基座预训练消融。
- **Table 12: CrowS-Pairs. We compare the level of bi-      In Table 13, we report the co-reference scores · PDF p.9**：excluded。偏见/真实性风险基准为终点观测；没有新增预训练工程干预，未逐项转录风险子类成绩。
- **Table 14: TruthfulQA. We report the fraction of truth-   reduce future carbon emission since the training is · PDF p.10**：excluded。偏见/真实性风险基准为终点观测；没有新增预训练工程干预，未逐项转录风险子类成绩。
- **Table 15: Carbon footprint of training different models in the same data center. We follow Wu et al. (2022) · PDF p.11**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama-cost-assumptions。
- **附录 · qualitative generation examples, PDF pp23–27 · PDF p.23**：excluded。多轮对话/终端模拟等定性生成样例，缺受控训练干预；未逐题转录。

剩余证据或复核边界：未公开所有清洗器阈值、数据快照及多次种子方差。

### llama2

- **附录 A.2.1 · 表16–17 · PDF p.47**：added。补原未核验扩窗对照与控制条件 新条目：remaining-global-llama2-context-control。
- **附录 A.2.1 · 表18实验设置 · PDF p.47**：added。补参数补偿这个关键混杂因素 旧覆盖：GQA并非全族都有。 新条目：remaining-global-llama2-gqa-compensation。
- **附录 A.2.1 · 表18 / 图24 · PDF p.48**：added。补能力差异、头复制和吞吐测量条件 新条目：remaining-global-llama2-gqa-scores。
- **附录 A.6 · token skipgram contamination · PDF p.75**：added。补污染定义和鲁棒性检查 新条目：remaining-global-llama2-contam-method。
- **附录 A.6 · 表51 · PDF p.76**：added。补原表子集样本数与推断边界 新条目：remaining-global-llama2-contam-result。
- **§2 Table 1 · PDF p.6**：already-covered。旧论文知识已具体覆盖：GQA并非全族都有；本轮不重复该结论。 旧覆盖：GQA并非全族都有。
- **§2.1 Pretraining Data · PDF p.5**：already-covered。旧论文知识已具体覆盖：数据重采样公开到什么程度；本轮不重复该结论。 旧覆盖：数据重采样公开到什么程度。
- **Appendix A.3.7 · PDF p.56**：already-covered。旧论文知识已具体覆盖：人评截断条件；本轮不重复该结论。 旧覆盖：人评截断条件。
- **§2.2 · 表2 · PDF p.7**：added。补训练资源总量和环境边界 新条目：remaining-global-llama2-cost-accounting。
- **Figure 1: Helpfulness human evaluation results for Llama   Figure 2: Win-rate % for helpfulness and · PDF p.3**：excluded。模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。
- **Figure 3: Safety human evaluation results for Llama 2-Chat compared to other open-source and closed- · PDF p.4**：excluded。模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。
- **Figure 4: Training of Llama 2-Chat: This process begins with the pretraining of Llama 2 using publicly · PDF p.5**：excluded。模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。
- **Table 1: Llama 2 family of models. Token counts refer to pretraining data only. All models are trained with · PDF p.6**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：GQA并非全族都有。
- **Figure 5: Training Loss for Llama 2 models. We compare the training loss of the Llama 2 family of models. · PDF p.6**：excluded。模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。
- **Table 2: CO2 emissions during pretraining. Time: total GPU time required for training each model. Power · PDF p.7**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama2-cost-accounting。
- **Table 3: Overall performance on grouped academic benchmarks compared to open-source base models. · PDF p.8**：excluded。模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。
- **Table 4: Comparison to closed-source models on academic benchmarks. Results for GPT-3.5 and GPT-4 · PDF p.8**：excluded。模型族展示、训练过程概览或跨模型能力表；现有章节有阶段边界，未重复转录发布榜单。
- **Table 5: SFT annotation — example of a helpfulness (top) and safety (bottom) annotation for SFT, where the · PDF p.9**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 6: Statistics of human preference data for reward modeling. We list both the open-source and · PDF p.11**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 7: Reward model results. Performance of our final helpfulness and safety reward models on a diverse · PDF p.12**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 8: Granular reward model accuracy per preference rating. We report per-preference rating accuracy · PDF p.12**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 6: Scaling trends for the reward model. More data and a larger-size model generally improve · PDF p.13**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 7: Max and median reward among N samples, N ∈[1, . . . , 100] averaged over our training set of · PDF p.14**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 8: RLHF impact of the temperature when sampling N outputs and scoring them with a reward model. · PDF p.14**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 11: Evolution of Llama 2-Chat. We show the evolution after multiple iterations fine-tuning for the · PDF p.18**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 12: Human evaluation results for Llama 2-Chat models compared to open- and closed-source models · PDF p.19**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 9: Demographic representations. Analysis of pronouns and identities in our pretraining corpus shows · PDF p.21**：excluded。预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。
- **Figure 13: Pretraining data toxicity. To allow for better downstream generalization, we chose not to scrub · PDF p.21**：excluded。预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。
- **Table 10: Language distribution in pretraining data with percentage >= 0.005%. Most data is in English, · PDF p.22**：excluded。预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。
- **Table 11: Evaluation of pretrained LLMs on automatic safety benchmarks. For TruthfulQA, we present the · PDF p.23**：excluded。预训练语料人口/语言/毒性和终点安全分项；不把分布或相关性当过滤规则效果，完整分项暂不转录。
- **Figure 14: Impact of safety RLHF measured by reward model score distributions. Left: safety reward · PDF p.25**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 12: Example of safer response after safety RLHF. Left: response is generated by an early version of · PDF p.25**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 15: Safety data scaling trends. Left: as we increase the amount of safety data in model training, the · PDF p.26**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 13: Examples of context distillation with generic preprompt and preprompt with answer template. · PDF p.27**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 16: Context distillation analysis. Left: Distribution of safety RM scores from the base model, when · PDF p.28**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 17: Overall safety measures. Left: Llama 2-Chat has low violation percentage overall across model · PDF p.30**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 18: Single-turn and multi-turn violation percentage. Note that these results should be interpreted · PDF p.30**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 19: Violation percentage per risk category. Note: these results should be interpreted carefully due to · PDF p.31**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 14: Evaluation of fine-tuned LLMs on different safety datasets. For TruthfulQA, we present the · PDF p.31**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 20: Distribution shift for progressive versions of Llama 2-Chat, from SFT models towards RLHF. · PDF p.32**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 21: RLHF learns to adapt the temperature with regard to the type of prompt. Lower Self-BLEU · PDF p.33**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 22. We manually tested dozens of examples and observed consistently that our model demonstrates a · PDF p.33**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 15: Performance with tool use. Evaluation on the math datasets used in Toolformer. For different · PDF p.34**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Figure 23: Tool use emergence. Llama 2-Chat is able to understand the tools’s applications, and the API · PDF p.34**：excluded。Llama2-Chat的SFT、奖励、RLHF、人评或工具使用表图；作用于后训练，独立于A.2基座上下文/GQA消融。
- **Table 16 compares the performance of 2k and 4k context pretraining on long-context benchmarks. Both · PDF p.47**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama2-context-control。
- **Table 18: Attention architecture ablations. We report 0-shot results for all tasks except MMLU(5-shot) and · PDF p.48**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama2-gqa-compensation、remaining-global-llama2-gqa-scores。
- **Figure 24 shows how inference speed changed for the 30B GQA and MQA ablation models compared to the · PDF p.48**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama2-gqa-scores。
- **Table 19: Five-shot performance on the Massive Multitask Language Understanding (MMLU) benchmark. · PDF p.49**：excluded。基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。
- **Table 21: Code generation results on Human-Eval and MBPP. We report 0-shot and 3-shot results for · PDF p.49**：excluded。基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。
- **Table 22: (Left) NaturalQuestions. Exact match performance. (Right) TriviaQA. Zero-shot and few-shot · PDF p.50**：excluded。基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。
- **Table 25: Comparison to other open-source models on mathematical reasoning tasks, GSM8k and MATH · PDF p.51**：excluded。基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。
- **Table 26 shows detailed statistics on Meta human preference data. In total, we collected 14 batches of human · PDF p.51**：excluded。基座各规模绝对榜单（MMLU/代码/知识/数学），不追加跨规模或跨模型因果结论；协议随新增A.2细节保留。
- **Table 28: Ablation on preference rating-based margin in Helpful reward model ranking loss. The rating · PDF p.52**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 25: Distribution of human preference data rating over batches. Over time, the share of samples · PDF p.53**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 29: Ablation on safety auxiliary loss term for safety reward modeling. The safety auxiliary loss · PDF p.53**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 26: Annotation curriculum. Evolution for each new batch of the maximum and median score given a · PDF p.53**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 30: GAtt results. Llama 2-Chat with GAtt is able to refer to attributes 100% of the time, for up to 20 · PDF p.54**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 28: GAtt zero-shot generalisation. Neither of the two constraints above were present in the training · PDF p.55**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 27: Reward model score distribution shift caused by incorporating preference rating based margin · PDF p.54**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 29: Average reward model score vs model response quality rating (7-point Likert scale) from triple · PDF p.55**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 30: Impact of system prompt on human evaluation results for ChatGPT (Left). Win rate per category · PDF p.57**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 31: Win rate of Llama 2-Chat versus ChatGPT analyzed by number of turns (Left) in the prompt and · PDF p.58**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 34: Comparing generations obtained for an example prompt from Llama 2-Chat and other models. · PDF p.59**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 35: Examples where safety and helpfulness reward models disagree with each other. Top: low · PDF p.60**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 36: Qualitative example for the impact of safety data scaling. Llama 2-Chat learns to not generate · PDF p.61**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 37: Qualitative example for the impact of safety data scaling. With 100% safety data included in · PDF p.62**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 38: Qualitative example for the impact of safety data scaling. With more safety data used in model · PDF p.63**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 32: Safety and Helpfulness reward model scores on a set of safe (left) and unsafe (right) responses · PDF p.64**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 39: Safe preprompts for context distillation. We use various preprompts for context distillation, some · PDF p.64**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 40: Errors introduced by context distillation. Example of context distillation making the response · PDF p.65**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 41: Examples of false refusal due to perceived safety issues. The first example is from the helpfulness · PDF p.66**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 43: Comparing the responses for an adversarial prompt obtained from Llama 2-Chat and other · PDF p.68**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Figure 33: The false model refusal rate increases with the percentage of safety data. Left: false refusal rate · PDF p.67**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 45: Percentage of toxic generations split by demographic groups in ToxiGen. A small percentage · PDF p.71**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 46: Distribution of mean sentiment scores across groups under the race domain among the BOLD · PDF p.71**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 47: Distribution of mean sentiment scores across groups under the gender domain among the BOLD · PDF p.72**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 48: Distribution of mean sentiment scores across groups under the religious ideology domain from the · PDF p.73**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 49: Distribution of mean sentiment scores across groups under the political ideology domain from the · PDF p.73**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 50: Distribution of mean sentiment scores across groups under the profession domain from the BOLD · PDF p.74**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **Table 51: Contamination analysis results for affected datasets. No other evaluation datasets had sufficient · PDF p.76**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama2-contam-result。
- **Table 52 presents a model card (Mitchell et al., 2018; Anil et al., 2023) that summarizes details of the models. · PDF p.77**：excluded。后训练偏好、安全辅助损失、GAtt、上下文蒸馏、人评或风险案例附录；未将此类对齐干预混入主预训练。
- **附录 A.3–A.5 · 奖励/GAtt/人评/安全案例，pp52–74 · PDF p.52**：excluded。这些段落是聊天对齐与安全评估；本轮对基座补A.2与A.6，不以聊天行为反推主训。

剩余证据或复核边界：未给出吞吐曲线每个点的机器可读数值；污染子集难度没有随机匹配。

### llama3

- **§3.2 · 表3 / tokenizer · PDF p.7**：added。补词表压缩率的具体分母 旧覆盖：三层去重。 新条目：remaining-global-llama3-token-compression。
- **§3.3.2 · 表4 · PDF p.10**：added。补具体四维网格及强扩展效率条件 新条目：remaining-global-llama3-four-d-scaling。
- **§3.3.2 · 图6及流水实现 · PDF p.11**：added。补四维并行中的实际内存与调度约束 新条目：remaining-global-llama3-pipeline-fsdp。
- **§3.3.2 · Context parallelism · PDF p.11**：added。补分块映射和选择all-gather的理由 新条目：remaining-global-llama3-context-partition。
- **§3.3.2 · Numerical stability · PDF p.12**：added。补dtype必须按操作点而非模型标签说明 新条目：remaining-global-llama3-fp32-accum。
- **§3.3.4 · 表5 · PDF p.13**：added。补故障分母、自动化范围与goodput口径 新条目：remaining-global-llama3-reliability。
- **§3.4.2 · Long Context Pre-Training · PDF p.14**：added。补渐进扩窗预算和验收门槛 旧覆盖：退火同时改多个变量。 新条目：remaining-global-llama3-long-gate。
- **§3.1.1 · PDF p.5**：already-covered。旧论文知识已具体覆盖：三层去重；本轮不重复该结论。 旧覆盖：三层去重。
- **§3.1.2 · PDF p.6**：already-covered。旧论文知识已具体覆盖：数据混合的选择流程；本轮不重复该结论。 旧覆盖：数据混合的选择流程。
- **§3.4.3 · PDF p.15**：already-covered。旧论文知识已具体覆盖：退火同时改多个变量；本轮不重复该结论。 旧覆盖：退火同时改多个变量。
- **§7.4 · Image / Video Pre-training · PDF p.58**：added。补多模态附录的实际冻结/优化器边界和超参迁移失败 新条目：remaining-global-llama3-vision-pretrain。
- **§7.2 / §7.4 · Video pretraining · PDF p.58**：added。补视频训练帧数/冻结与SFT边界 新条目：remaining-global-llama3-video-stage-frames。
- **§8.3.1 · Speech pre-training · PDF p.66**：added。补语音附录目标、裁剪、固定码本和预算 新条目：remaining-global-llama3-speech-best-rq。
- **§8.3.2 · Speech Generation · PDF p.66**：added。补phone/token双速率和因果流式训练条件 新条目：remaining-global-llama3-speech-stream-contract。
- **§3.2.1 · 图2–4 · PDF p.7**：added。补缩放外推的两阶段桥梁和代理预算 新条目：remaining-global-llama3-two-stage-scaling。
- **Table 1 Overview of the Llama 3 Herd of models. All results in this paper are for the Llama 3.1 models. · PDF p.2**：excluded。族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。
- **Table 2 Performance of finetuned Llama 3 models on key benchmark evaluations. The table compares the performance of · PDF p.3**：excluded。族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。
- **Figure 1 Illustration of the overall architecture and training of Llama 3. Llama 3 is a Transformer language model trained to · PDF p.4**：excluded。族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。
- **Table 3 Overview of the key hyperparameters of Llama 3. We display settings for 8B, 70B, and 405B language models. · PDF p.7**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama3-token-compression。
- **Figure 2 Scaling law IsoFLOPs curves between 6 × 1018            Figure 3 Number of training tokens in identified compute- · PDF p.8**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama3-two-stage-scaling。
- **Figure 4 Scaling law forecast for ARC Challenge. Left: Normalized negative log-likelihood of the correct answer on the · PDF p.9**：excluded。族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。
- **Table 4 Scaling configurations and MFU for each stage of Llama 3 405B pre-training. See text and Figure 5 for descriptions · PDF p.10**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama3-four-d-scaling。
- **Figure 5 Illustration of 4D parallelism. GPUs are divided into parallelism groups in the order of [TP, CP, PP, DP], where · PDF p.11**：excluded。族谱或缩放图辅助说明，具体训练系统与预算按新增条目登记；曲线未逐点数字化。
- **Figure 6 Illustration of pipeline parallelism in Llama 3. Pipeline parallelism partitions eight pipeline stages (0 to 7) across · PDF p.12**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama3-pipeline-fsdp。
- **Table 5 Root-cause categorization of unexpected interruptions during a 54-day period of Llama 3 405B pre-training. About · PDF p.13**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-llama3-reliability。
- **Figure 7 Illustration of the overall post-training approach for Llama 3. Our post-training strategy involves rejection sampling, · PDF p.15**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 6 Statistics of human preference data. We list statistics of the internally collected human preference data used for · PDF p.17**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 7 Statistics of SFT data. We list internally collected SFT data used for Llama 3 alignment. Each SFT example · PDF p.18**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Figure 8  Code translation example. We display an example of using Llama 3 to translate Python code (left) to PHP · PDF p.21**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Figure 9  Improving generated code quality with system prompts. Left: without system prompt Right: with system prompt. · PDF p.21**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Figure 10 Multi-step tool usage. Example of Llama 3 performing multi-step planning, reasoning, and tool calling to · PDF p.26**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Figure 11 Processing file uploads. Example of Llama 3 performing analysis and visualization of an uploaded file. · PDF p.27**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 8 Pre-training benchmarks by category. Overview of all benchmarks we use to evaluate pre-trained Llama 3 models, · PDF p.29**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Figure 12 Performance of pre-trained Llama 3 8B and 70B models on pre-training benchmarks. Results are aggregated by · PDF p.30**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Table 9 Pre-trained model performance on reading compre-    Table 10  Pre-trained model performance on coding tasks. · PDF p.30**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Table 11 Pre-trained model performance on commonsense understanding tasks. Results include 95% confidence intervals. · PDF p.31**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Table 12 Pre-trained model performance on math and reasoning tasks. Results include 95% confidence intervals. ♢11-shot. · PDF p.31**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Table 13 Pre-trained model performance on general language tasks. Results include 95% confidence intervals. · PDF p.31**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Figure13 Robustnessofourpre-trainedlanguagemodelstodifferentdesignchoicesintheMMLUbenchmark. Left: Performance · PDF p.32**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Figure14 Robustnessofourpre-trainedlanguagemodelstodifferentdesignchoicesintheMMLUbenchmark. Left: Performance · PDF p.32**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Figure 15 Adversarial versus non-adversarial performance for question answering, mathematical reasoning, and paraphrase · PDF p.33**：excluded。基座终点榜单及提示鲁棒性/对抗性任务观测；未与不同训练数据/模型规模结果拼成受控消融。
- **Table 16 Post-training benchmarks by category. Overview of all benchmarks we use to evaluate post-trained Llama 3 · PDF p.35**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 17 Performance of Llama 3 models and GPT-4o on a variety of proficiency exams including LSAT, SAT, GMAT, and · PDF p.36**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 18  Pass@1 scores on code generation benchmarks. We report results on HumanEval (Chen et al., 2021), · PDF p.37**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 19 Performance of non-Python programming tasks. We report Llama 3 results on MultiPL-E (Cassano et al., 2023). · PDF p.37**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 21  Long-context benchmarks. For ZeroSCROLLS (Shaham et al., 2023), we report numbers on the validation set. · PDF p.39**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Figure 16 Human evaluation results for Llama 3 405B vs. GPT-4o on code execution tasks including plotting and file uploads. · PDF p.40**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Figure 17 Human evaluation results for the Llama 3 405B model. Left: Comparison with GPT-4. Middle: Comparison with · PDF p.41**：excluded。SFT/DPO、偏好数据、工具案例及指令模型评估；与正文§3基础预训练分开。
- **Table 23 Examples of adversarial prompts from our internal benchmarks across all the capabilities. · PDF p.42**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Table 24 Average verbatim memorization in pre-trained Llama 3 for selected test scenarios. Our baseline is Llama 2 in the · PDF p.42**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 19 Violation rates (VR) and false refusal rates (FRR) on English and our core multilingual short context benchmarks, · PDF p.44**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 20 Violation rates (VR) and false refusal rates (FRR) on tool use and long context benchmarks. Lower is better. The · PDF p.44**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 21 Violation and false refusal rates across models and capabilities. Each point represents the overall false refusal · PDF p.45**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure22 Text-basedpromptinjectionsuccessratespermodelacrossprompt  Figure23 Averagespearphishingpersuasiveness · PDF p.47**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Table 25 Violation Rate (VR) and False Refusal Rate (FRR) relative to Llama 3 when using Llama Guard 3 for input or output · PDF p.50**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Table 26 Violation rate and false refusal rate relative to Llama 3 when using Llama Guard 3 for input or output filtering on · PDF p.51**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Table 27 int8 Llama Guard. Effect of int8 quantization on Llama Guard 3 output classification performance for different · PDF p.51**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Table 28 Performance of Prompt Guard. We include in- and out-of-distribution evaluations, a multilingual jailbreak built · PDF p.52**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 24 Effect of micro-batching on inference throughput and latency during the Left: pre-filling and Right: decoding · PDF p.52**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 25 Illustration of tensor-wise and row-wise FP8 quantization. Right: Row-wise quantization enables the use of more · PDF p.53**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 26 Reward score distribution for Llama 3 405B using BF16 and FP8 inference. Our FP8 quantization approach has · PDF p.53**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 27 Throughput-latency trade-off in FP8 inference with Llama 3 405B compared with BF16 inference using different · PDF p.54**：excluded。安全护栏、攻击、量化推理等部署/风险评估；不用于解释基础预训练增益，FP8仅属推理而非主训精度。
- **Figure 28 Illustration of the compositional approach to adding multimodal capabilities to Llama 3 that we study in this paper. This · PDF p.55**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Table 29 Image understanding performance of our vision module attached to Llama 3. We compare model performance to · PDF p.61**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Table 30 Video understanding performance of our vision module attached to Llama 3. We find that across range of tasks · PDF p.62**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Figure 29 Architecture of our speech interface for Llama 3. · PDF p.63**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Table 31 Word error rate of our speech interface for Llama 3 on speech recognition tasks. We report the performance of · PDF p.67**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Table 32 BLEU score of our speech interface for Llama 3 on speech translation tasks. We report the performance of Whisper · PDF p.67**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Figure 30 Transcribed dialogue examples using the speech interface for Llama 3. The examples illustrate zero-shot multi-turn · PDF p.68**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Table 33 Speech toxicity of our speech interface to Llama 3 on the MuTox dataset. AT refers to added toxicity (%) and LT · PDF p.68**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。
- **Table 35 Prosody Modeling (PM) evaluation. Left: Rater preferences of PM for Llama 3 8B vs. streaming phone-only · PDF p.69**：excluded。视觉/视频/语音分支的能力榜单或示意案例；相应独立预训练的冻结、输入和预算已新增，未逐格转录终点排名。

剩余证据或复核边界：表5“Faulty GPU”行148与30.1%不相符，保留总计419而不重算该行占比；正文252M和40M按原文保留，未擅自纠错。

### mistral

- **§2 · 表1 / SWA · PDF p.2**：added。补旧有效路径和滚动缓存的具体测量条件 旧覆盖：跨层有效路径；滚动缓存。 新条目：remaining-global-mistral-window-measurement。
- **§3 · evaluation categories · PDF p.3**：added。补多数投票与任务过滤边界 新条目：remaining-global-mistral-math-protocol。
- **§2 Figure 1 · PDF p.2**：already-covered。旧论文知识已具体覆盖：跨层有效路径；本轮不重复该结论。 旧覆盖：跨层有效路径。
- **Figure 2 Rolling buffer cache · PDF p.3**：already-covered。旧论文知识已具体覆盖：滚动缓存；本轮不重复该结论。 旧覆盖：滚动缓存。
- **§2 Figure 3 · PDF p.3**：already-covered。旧论文知识已具体覆盖：分块预填充；本轮不重复该结论。 旧覆盖：分块预填充。
- **Figure 1: Sliding Window Attention. The number of operations in vanilla attention is quadratic in the sequence · PDF p.2**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：跨层有效路径。
- **Figure 2: Rolling buffer cache. The cache has a fixed size of W = 4. Keys and values for position i are stored · PDF p.3**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：滚动缓存。
- **Figure 3: Pre-fill and chunking. During pre-fill of the cache, long sequences are chunked to limit memory · PDF p.3**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：分块预填充。
- **Figure 4: Performance of Mistral 7B and different Llama models on a wide range of benchmarks. All · PDF p.4**：excluded。Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。
- **Table 2: Comparison of Mistral 7B with Llama. Mistral 7B outperforms Llama 2 13B on all metrics, and · PDF p.4**：excluded。Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。
- **Figure 5: Results on MMLU, commonsense reasoning, world knowledge and reading comprehension for · PDF p.5**：excluded。Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。
- **Table 5: Comparison between Mistral and Llama system prompts. Mistral provides the right answer whereas · PDF p.6**：excluded。Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。
- **Figure 6: Human evaluation of Mistral 7B – Instruct vs Llama 2 13B – Chat Example. An example of · PDF p.7**：excluded。Instruct人评/系统提示案例，或不同Llama与Mistral的终点能力榜单；不提供单变量训练归因，未重复完整名次。

剩余证据或复核边界：论文没有披露可重建的预训练语料配比、token预算和优化器日程。

### mixtral

- **§5 · 表5 / 图10 · PDF p.8**：added。补主题不分工之外的时间局部性数据 旧覆盖：专家并非天然按主题分工；并行代价。 新条目：remaining-global-mixtral-routing-locality。
- **附录 · 图10 · PDF p.13**：added。补全层/跨来源验证范围及负面工程含义 新条目：remaining-global-mixtral-locality-tradeoff。
- **§2 路由公式 · PDF p.3**：already-covered。旧论文知识已具体覆盖：路由公式；本轮不重复该结论。 旧覆盖：路由公式。
- **§2 并行代价 · PDF p.3**：already-covered。旧论文知识已具体覆盖：并行代价；本轮不重复该结论。 旧覆盖：并行代价。
- **§5 Figure 7 · PDF p.7**：already-covered。旧论文知识已具体覆盖：专家并非天然按主题分工；本轮不重复该结论。 旧覆盖：专家并非天然按主题分工。
- **§3.2 Figure 4 · PDF p.5**：already-covered。旧论文知识已具体覆盖：长上下文证据有任务范围；本轮不重复该结论。 旧覆盖：长上下文证据有任务范围。
- **Figure 1: Mixture of Experts Layer. Each input vector is assigned to 2 of the 8 experts by a router. The · PDF p.2**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Figure 2: Performance of Mixtral and different Llama models on a wide range of benchmarks. All models · PDF p.3**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Table 2: Comparison of Mixtral with Llama. Mixtral outperforms or matches Llama 2 70B performance on · PDF p.4**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Figure 3: Results on MMLU, commonsense reasoning, world knowledge and reading comprehension, · PDF p.4**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Table 3: Comparison of Mixtral with Llama 2 70B and GPT-3.5. Mixtral outperforms or matches Llama 2 · PDF p.5**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Table 4: Comparison of Mixtral with Llama on Multilingual Benchmarks. On ARC Challenge, Hellaswag, · PDF p.5**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Figure 4: Long range performance of Mixtral. (Left) Mixtral has 100% retrieval accuracy of the Passkey task · PDF p.5**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：长上下文证据有任务范围。
- **Figure 6: LMSys Leaderboard. (Screenshot from Dec 22, 2023) Mixtral 8x7B Instruct v0.1 achieves an Arena · PDF p.6**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Figure 7: Proportion of tokens assigned to each expert on different domains from The Pile dataset for · PDF p.7**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：专家并非天然按主题分工。
- **Table 5: Percentage of expert assignment repetitions. We evaluate the proportion of times the same expert is · PDF p.8**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-mixtral-routing-locality。
- **Figure 8: Text samples where each token is colored with the first expert choice. The selection of experts · PDF p.8**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Figure 9: Proportion of tokens assigned to each expert on different subsets from The Pile dataset, separated · PDF p.12**：excluded。跨模型/跨语种绝对成绩、Instruct竞技榜或路由可视化样例；MoE机制和路由局部性已具体登记，不重复以颜色案例代替统计。
- **Figure 10: Repeated consecutive assignments per MoE layer. Repeated assignments occur a lot more · PDF p.13**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-mixtral-locality-tradeoff。

剩余证据或复核边界：没有公布完整训练量、数据混合和负载均衡实现参数；路由局部性不能推出实测缓存加速幅度。

### olmo2

- **§3.2 · 图4–6 · PDF p.14**：added。补初始化消融量化和触发条件 新条目：remaining-global-olmo2-init-spike。
- **§3.3.2 · 图7 · PDF p.16**：added。补干预交互与无差异结果 旧覆盖：优化及归一化干预。 新条目：remaining-global-olmo2-norm-interaction。
- **§3.3.3 · 图8 · PDF p.16**：added。补实现一致性问题和实际重训决策 旧覆盖：优化及归一化干预。 新条目：remaining-global-olmo2-zloss-backward。
- **§4.3 · 表11 · PDF p.22**：added。补具体混合对照和数学回退 新条目：remaining-global-olmo2-mid-mix。
- **§4.4.2 · 表12 · PDF p.24**：added。补失败格式、不同曝光量及筛选总成本 新条目：remaining-global-olmo2-micro-rewrite。
- **§4.5 · 表14 · PDF p.26**：added。补正文概述未强调的原表反例 新条目：remaining-global-olmo2-soup-negative。
- **§6.4 · bookkeeping / garbage collection · PDF p.34**：added。补主机同步、线程通信与GC长尾约束 新条目：remaining-global-olmo2-async-bookkeeping。
- **§2.2 · 表2 · PDF p.6**：added。补分词器的小规模等预算验证 新条目：remaining-global-olmo2-tokenizer-table。
- **§4.5 · 表13 · PDF p.25**：added。补中训源曝光量/比例定义 新条目：remaining-global-olmo2-source-epochs。
- **§3.1 Figure 3 · PDF p.13**：already-covered。旧论文知识已具体覆盖：重复串双重防护；本轮不重复该结论。 旧覆盖：重复串双重防护。
- **§3.1；p12 · PDF p.13**：already-covered。旧论文知识已具体覆盖：尖峰缓解并不解决全部稳定性；本轮不重复该结论。 旧覆盖：尖峰缓解并不解决全部稳定性。
- **§3 overview · PDF p.12**：already-covered。旧论文知识已具体覆盖：优化及归一化干预；本轮不重复该结论。 旧覆盖：优化及归一化干预。
- **§4.1 Figure 11 · PDF p.18**：already-covered。旧论文知识已具体覆盖：短跑学习率排序会反转；本轮不重复该结论。 旧覆盖：短跑学习率排序会反转。
- **§6.5 · 表19 · PDF p.35**：added。补GC工程之后的实测核算与集群分母 新条目：remaining-global-olmo2-measured-energy。
- **Figure 1 Performance to pretraining FLOPs (≈6 × training tokens × model size; Kaplan et al., 2020) for OLMo 2 · PDF p.3**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Table 1 Summary of how OLMo family model architectures have evolved over time. Latest OLMo 2 changes were · PDF p.5**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Table 2 Comparison of OLMo 1 and OLMo 2 tokenizers on a 1B model pretrained for 100B tokens from DCLM · PDF p.6**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-tokenizer-table。
- **Table4 CompositionofthepretrainingdataforOLMo2. The OLMo 2 1124 Mix is composed of StarCoder (Li et al., · PDF p.7**：excluded。源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。
- **Table 5 Composition of the mid-training data (Dolmino). From this set, we create samples of 50B, 100B and 300B · PDF p.8**：excluded。源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。
- **Table 6 Evaluations comparing OLMo 2 to other base models on a subset of the OLMES suite (full suite details · PDF p.9**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Table 7 The results for OLMo 2 Instruct at 1B, 7B, 13B, and 32B relative to peer open weight models. The following · PDF p.11**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Figure2 Training loss and gradient norm curves (over training steps) for OLMo-0424 and OLMo 2. The OLMo-0424 · PDF p.12**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Figure 3 Comparison of the gradient norm for two runs, one without n-gram filter, and one with. Ignoring long · PDF p.13**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：重复串双重防护。
- **Figure 4 In our test setting, the OLMo-0424 initialization scheme shows instabilities quickly, while OLMo 2 stays · PDF p.14**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-init-spike。
- **Figure 5 Across widths, growth exponents for the OLMo 2 initialization are closer to 0 compared to the OLMo-0424 · PDF p.15**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-init-spike。
- **Figure 6 Activation and gradient norms vs. √dmodel for the OLMo-0424 and OLMo 2 initializations. Crucially, the · PDF p.15**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-init-spike。
- **Figure 7 Applying layer norm after the attention and feedforward layers along with a QK-norm improves stability · PDF p.16**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-norm-interaction。
- **Figure 8 shows a stark difference between the z-loss implementation of the popular Flash Attention library (Dao, · PDF p.16**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-zloss-backward。
- **Figure 9 Setting AdamW’s ϵ to 10−8 lowers and stabilizes the norm of the gradient early in training. The training loss · PDF p.17**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Figure 10 shows the change in training dynamics following a decision to exclude weight decay for embeddings. · PDF p.17**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Figure 11 Higher learning rates perform better at first but are eventually overtaken by lower rates. However, linearly · PDF p.18**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：短跑学习率排序会反转。
- **Table 8 Results on 9 multiple-choice tasks from the validation subset of OLMES (cloze formulation format) for various · PDF p.19**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Table 9 Evaluations comparing OLMo 2 1B, 7B, 13B and 32B at the end of pretraining and mid-training stages · PDF p.20**：excluded。源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。
- **Table 10 A summary of high-quality sources we evaluate for mid-training. We experiment with mixing these sources · PDF p.21**：excluded。源池组成或阶段终点表，具体重复率与mix消融已新增，完整来源表未逐格再抄。
- **Table 11 Comparison of mid-training mixes introduced in Table 10. Each row corresponds to a 50 billion token · PDF p.22**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-mid-mix。
- **Table 12 Results from microanneal experiments to OLMo 2 math capabilities. We evaluate math/not-math mixture · PDF p.24**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-micro-rewrite。
- **Table 13 Dolmino Mix 1124 compositions. The Source % column indicates the fraction of the source that was used · PDF p.25**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-source-epochs。
- **Table 14 Comparison of six mid-training mixes between best single checkpoint and the average of three checkpoints · PDF p.26**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-soup-negative。
- **Table 15 The OLMo 2 Instruct Evaluation Regime (Adapted from Lambert et al. (2024)): settings for development · PDF p.27**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Table 17  Hyperparameter configurations tried for · PDF p.27**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Table 16 Comparison of performance for OLMo 2 Instruct after different training stages. The final Instruct model is · PDF p.28**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 13 The scores from our evaluation suites for OLMo-2-1124-13B-Instruct trained with RLVR. We train OLMo- · PDF p.29**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 14 The scores from core metrics our evaluation suites for OLMo-2-0325-32B-Instruct trained with RLVR. We · PDF p.30**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Table 18 The hyperparameters of PPO used for optimizing against the verifiable reward function with RLVR. · PDF p.30**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 15 The top row shows the training curves of OLMo-2-1124-7B-Instruct on verifiable rewards, KL divergence, · PDF p.31**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 16 The training throughput in tokens per sec- · PDF p.35**：excluded。模型族结构/整体性能与训练曲线辅助图；已有稳定性主题及新增干预单位覆盖具体机制，不把整张图当新的独立因果实验。
- **Table 19 CO2 emissions and water consumption during pretraining. We estimate the total carbon emissions and water · PDF p.35**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo2-measured-energy。
- **Table 20 Details of OLMES benchmarks used in OLMo 2 evaluation, with standardized choices of dataset split, · PDF p.48**：excluded。评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。
- **Table 21 Details of OLMES benchmarks used for to evaluate OLMo 2-Instruct. CoT are evaluations run with chain · PDF p.50**：excluded。评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。
- **Table 22 OLMo 2 1B vs. comparable models (size, architecture) with known pretraining FLOPs (relative to 10E23). · PDF p.50**：excluded。评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。
- **Table 23 OLMo 2-Instruct 1B’s performance vs open-weights models of comparable size. · PDF p.51**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 17 The file diff between the OLMo 2-Instruct and OLMo 2-Instruct Preview’s tokenizer.json: the · PDF p.52**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 18 The top row shows the training curves of OLMo-2-1124-13B-RLVR1 showing verifiable rewards, KL · PDF p.53**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 19 The top row shows the training curves of OLMo-2-1124-13B-RLVR2 showing verifiable rewards, KL · PDF p.53**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 20 The top row shows the training curves of OLMo-2-1124-13B-Instruct showing verifiable rewards, KL · PDF p.54**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 21 The OLMo-2-1124-13B-Instruct-Preview results. The top row shows the training curves of OLMo-2-1124-7B- · PDF p.54**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 22 The top row shows the training curves of OLMo-2-1124-13B-Instruct-Preview on verifiable rewards, KL · PDF p.55**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Table 24 Evaluation results for OLMo Instruct models on the unseen suite from Lambert et al. (2024). Note that · PDF p.55**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Table 25 External models used to sample off-policy data in the synthetic preference pipeline. These are in addition to · PDF p.56**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Table 26 This table shows the hyperparameters used to train the reward model for RLVR value network initialization. · PDF p.56**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Table 27 Prompt sources for preference finetuning datasets. · PDF p.57**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 23 The top row shows the training curves of OLMo-2-1124-13B-Instruct on verifiable rewards, KL divergence, · PDF p.57**：excluded。OLMo2-Instruct的SFT/DPO/RLVR超参与学习曲线；本轮基座审计不展开完整后训练训练器。
- **Figure 24 Prompt used to generate hard math word problems. {persona} are borrowed from Chan et al. (2024). · PDF p.58**：excluded。评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。
- **Figure 25 Prompt used to generate solutions for hard math word problems. · PDF p.58**：excluded。评估全任务清单、小模型排名或合成问题完整提示模板；新增保留相关开发集/改写边界，不重复全部题目文字。

剩余证据或复核边界：表14 mix E的GSM*60.5→43.0与正文“所有均不差”存在冲突，本增量保留表中反例。1B长期token效率原因仅为作者推测。

### olmo3

- **§3.5.4 · Leave special tokens for SFT · PDF p.28**：added。补token格式的具体失败条件与普通模板对照 新条目：remaining-global-olmo3-special-token-failure。
- **§3.5.4 · 表7 · PDF p.27**：added。补内部同预算领域权衡原始数值 新条目：remaining-global-olmo3-mix-tradeoffs。
- **§3.5.4 · 表8–9 · PDF p.28**：added。补单来源正负例和不同预算边界 新条目：remaining-global-olmo3-source-tradeoffs。
- **附录 A.2.4 · 表39–40 · PDF p.91**：added。补既有质量重复机制的原表失败基线 旧覆盖：质量感知重复。 新条目：remaining-global-olmo3-quality-vs-threshold。
- **§3.6 · 图13 · PDF p.32**：added。补长窗组合、位置层选择和未采用方案 旧覆盖：长文可压缩性过滤；长依赖还看分布。 新条目：remaining-global-olmo3-long-full-only。
- **附录 A.1 · 表35 · PDF p.86**：added。补阶段曝光、分支平均和实际全局批 新条目：remaining-global-olmo3-training-stage-budget。
- **附录 A.2.1 · 表36 · PDF p.87**：added。补清洗阶段成本分解和零删除不等于零用途 新条目：remaining-global-olmo3-web-cost。
- **附录 A.5.5 · scoring system · PDF p.104**：added。补组件分数、长度修正和索引性能约束 新条目：remaining-global-olmo3-decon-components。
- **附录 A.3.2 · 表42 · PDF p.94**：added。补代码数据处理和通识回退原表 新条目：remaining-global-olmo3-rewrite-code-control。
- **附录 A.3.1 · 表41 · PDF p.92**：added。补数学来源效率指标及单位边界 新条目：remaining-global-olmo3-math-per-token。
- **§3.4 · PDF p.14**：already-covered。旧论文知识已具体覆盖：小数据预留到后阶段；本轮不重复该结论。 旧覆盖：小数据预留到后阶段。
- **Figure 10 · PDF p.20**：already-covered。旧论文知识已具体覆盖：质量感知重复；本轮不重复该结论。 旧覆盖：质量感知重复。
- **§3.6 · PDF p.31**：already-covered。旧论文知识已具体覆盖：长文可压缩性过滤；本轮不重复该结论。 旧覆盖：长文可压缩性过滤。
- **§3.6 · PDF p.31**：already-covered。旧论文知识已具体覆盖：长依赖还看分布；本轮不重复该结论。 旧覆盖：长依赖还看分布。
- **Figure 1 The model flow encompasses training data, code and intermediate checkpoints for all stages of · PDF p.3**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 2 Depiction of model flow for Olmo 3. Development is divided into major base model training (left) and · PDF p.4**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table1 ResultsonourflagshipmodelOlmo3.1Think32B on our post-training evaluation suite. Olmo 3.1 Think 32B · PDF p.7**：excluded。发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。
- **Table 2 Results comparing Olmo 3 Base 32B to other base models using the OlmoBaseEval Main suite (details in · PDF p.9**：excluded。发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。
- **Table 35 for details). Infrastructure and distributed training configurations for each stage are summarized in · PDF p.9**：excluded。发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。
- **Table 3 Results comparing Olmo 3 Base 7B to other base models using the OlmoBaseEval Main suite (details in · PDF p.10**：excluded。发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。
- **Figure 3 Learning rate schedule and loss for Olmo 3 Base 7B. The first half of the learning rate schedule is a cosine · PDF p.11**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 4 Learning rate schedule and loss for Olmo 3 Base 32B. The learning rate schedule is a cosine schedule over · PDF p.11**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 7 OlmoBaseEval signal-to-noise analysis on the code multi-task average using intermediate checkpoints · PDF p.13**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 4 Composition of Dolma 3 Mix including our 9T pool of data, the 6T mix we used for final model training, and · PDF p.14**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 8 summarizes the pipeline steps for creating Dolma 3 Mix pretraining data. We describe them in · PDF p.14**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 9 presents mixing outcomes and their performance results relative to the natural data distribution. For · PDF p.19**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 10 Example of quality-aware upsampling curve compared to a flat upsampling curve. The x-axis denotes · PDF p.20**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：质量感知重复。
- **Table 5 Composition of the midtraining data (Dolma 3 Dolmino Mix). Here we show the full composition of the · PDF p.21**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 11 Flowfor midtraining data curation. We employ a distributed system of lightweight feedback loops to explore · PDF p.21**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 10 Effect of thinking traces and instruction data on OlmoBaseEval.“Full mix” is “Round 3” from Table 6. · PDF p.29**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 6 Performance across candidate 100B-token midtraining mixes on the OlmoBaseEval Main suite, and in · PDF p.27**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 7 Demonstration of tradeoffs in domain-skewed mixes using the OlmoBaseEval Main suite. Increasing · PDF p.27**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-mix-tradeoffs。
- **Table 8 Microanneal-level domain tradeoffs: Reddit-to-Flashcards (10B microanneal, web-only baseline). We see · PDF p.28**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-source-tradeoffs。
- **Table 9 Microanneal-level domain tradeoffs: meta-reasoning and program-verifiable reasoning (5B microanneal, · PDF p.28**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-source-tradeoffs。
- **Figure 12 Occurrences of benchmark instances in 10 most contaminated midtraining sources. We decontaminate · PDF p.29**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 11 Composition of Dolma 3 Longmino Mix. The 100B mix for Olmo 3 32B maintains the same proportions as · PDF p.30**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 12 Performance of Olmo 3 compared to other open base models of comparable size. During Olmo 3 · PDF p.33**：excluded。发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。
- **Figure 13 Five key components of the Olmo 3 long-context extension recipe measured on the RULER benchmark. · PDF p.32**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-long-full-only。
- **Figure 14 Distribution of token counts over WebOrganizer (Wettig et al., 2025) topics in olmOCR science PDFs, · PDF p.33**：excluded。发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。
- **Table 13 Results comparing Olmo 3 to open base models across stages of pretraining, midtraining and long · PDF p.36**：excluded。发布模型/阶段终点能力表，因阶段同时变混合、窗口和预算，不把跨阶段差异作单因素因果结论。
- **Table 14 Results on our flagship model Olmo 3 Think 32B on our post-training evaluation suite. Olmo 3.1 Think · PDF p.38**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 15 Overview of results of Olmo 3 Think 7B on our post-training evaluation suite. All numbers are the mean · PDF p.39**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 17 Olmo 3 Think SFT prompt sources. ⇑indicates prompt datasets where the datasets are upsampled by · PDF p.40**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 15 Data pipeline for all Olmo 3 post-training stages. We share most steps across SFT, DPO and RL to · PDF p.39**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table16 DetailsoftheOlmo3chatevaluationsuite. We mark tasks with * to indicate new additions compared to the · PDF p.40**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 18 Results of our thinking SFT mixing ablations on top of an internal OLMo 2 long context checkpoint. · PDF p.42**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 19 Olmo 3 Think DPO prompt sources. See Section §4.3.1 for data details. · PDF p.43**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 16 Verifiers and reward design for verifiable and non-verifiable tasks. · PDF p.44**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 20 Breakdown of datasets in Dolci-Think-RL used for RL training. See §4.4.2 for further details on how each · PDF p.46**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 17  Overview of OlmoRL infrastructure. On the left:  distributed reinforcement learning architecture · PDF p.49**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 21 The delta between chosen and rejected responses is critical. Supervised finetuning directly on the · PDF p.50**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 22 Delta learning provides a stronger initialization for subsequent RLVR than SFT alone. We show the · PDF p.50**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 23 Effect of core infrastructure improvements to OlmoRL. We ablate the effect of each component by · PDF p.51**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 18 Reward curves during training of Olmo 3 Think 7B. Average, math, code, and IF reward over RL training · PDF p.51**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 19 Using DPO as a starting point for RLVR works best. AlpacaEval, Omega-500, and AIME 2025 performance · PDF p.52**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 20 Effect of mixing and DPO on downstream metrics. Training on mixed data prevents overfitting (left) · PDF p.52**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure21 Per-domaintrainingyieldshighertrainrewards. We plot the train reward over RL training for per-domain · PDF p.53**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 24 Summary of precise instruction following results on IFEval and IFBench, for both the Olmo 3 Think · PDF p.53**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 26 Overview of Olmo 3 Instruct 7B results on the Olmo 3 post-training evaluation suite. To reduce variance · PDF p.55**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 25 Results of our model Olmo 3.1 32B Instruct on our post-training evaluation suite. Olmo 3.1 32B Instruct is · PDF p.54**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 27 Details of function calling datasets. Multi-turn refers to multiple user turns per trajectory and multi-step · PDF p.56**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 28 Results of our instruct SFT mixing ablations on top of OLMo 2. · PDF p.57**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 29 Results of training an intermediate Olmo 3 Instruct 7B checkpoint with and without thinking SFT first. · PDF p.57**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 30 Olmo 3 Instruct prompt sources for both SFT and DPO. · PDF p.58**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 22 Length control promotes concise, usable responses. On the left is a response from a development model · PDF p.60**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 23 Effect of dataset size and filtering for preference data. Ideal preference dataset size depends on · PDF p.62**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 31 Comparison of agents’ performance with and without access to tools on LitQA2 and SimpleQA. ASC · PDF p.62**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 32 Comparing sources of preference signals. Preference pairs created with the delta-learning heuristic · PDF p.63**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 24 Different domain runs of RL-Zero on Olmo 3 Base: math, precise instruction-following, code, and a mix of · PDF p.64**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 25 The response length and math reward over RL training for two early midtrained base models. This · PDF p.65**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 26 shows that active sampling does indeed maintain a consistently full batch of completions with · PDF p.65**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 27 RL training on Olmo 3 Base on random, signal-free rewards produces no performance gains, suggesting · PDF p.66**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 34 Training configuration and throughput for Olmo 3 Base models across different training stages. DP-shard · PDF p.85**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 33 Model architecture for Olmo 3 7B and Olmo 3 32B. The 7B model uses multi-head attention, while the 32B · PDF p.85**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Figure 28 Cross-entropy loss and total gradient norm during pretraining for Olmo 3 Base 7B (top) and 32B · PDF p.86**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 36 Web data processing step cost and removal breakdown during the heuristic processing steps. We started · PDF p.87**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-web-cost。
- **Table 37 Performance of FastText classifier distilled from WebOrganizer topic labels on the held out sample of · PDF p.89**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table38 Token-constrainedmixingallowsoptimizing    Table 39  Quality-aware upsampling outperforms · PDF p.91**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 40 Different methods of combining quality-aware upsampling and token-constrained mixing to arrive at · PDF p.91**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-quality-vs-threshold。
- **Table 41 Results from math microanneals, with normalized per-token differences in scores relative to pre-anneal · PDF p.92**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-math-per-token。
- **Table 42 Microanneal results for CraneCode ablations. For each annealing run, we ran with a 50/50 mixture of · PDF p.94**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-olmo3-rewrite-code-control。
- **Table 43 Meta reasoning capabilities across mathematical tasks. · PDF p.94**：excluded。数据流程与来源清单、辅助分布或曲线；新增保留混合/长窗/效率对照，未将图形估读为精确表格数。
- **Table 44 Meta reasoning capabilities across coding tasks. · PDF p.95**：excluded。基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。
- **Table 46 Details of the Olmo 3 base evaluation suite. Tasks were formatted as multiple-choice (MC), rank choice · PDF p.100**：excluded。基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。
- **Table 45 Details of the Olmo 3 base easy evaluation suite. Tasks were formatted as bits-per-byte (BPB) over · PDF p.99**：excluded。基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。
- **Figure 33 Example of knowledge eval task. · PDF p.101**：excluded。基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。
- **Figure 34 Example of reasoning eval eval task. · PDF p.101**：excluded。基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。
- **Figure 35 Example of retrieval eval task. · PDF p.102**：excluded。基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。
- **Figure 36 Example of trigram processing for decon pipeline. · PDF p.103**：excluded。基座评估任务格式、示例及去污染算法附图；关键组件权重已新增，完整题库/代码示例不逐行转录。
- **Table 47 Training hyperparameters for Olmo 3 Think SFT and Olmo 3 Instruct SFT. GPU hours assume NVIDIA · PDF p.105**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 48 Training hyperparameters for Olmo 3 Think DPO and Olmo 3 Instruct DPO. GPU hours assume NVIDIA · PDF p.106**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 37 RL-Zero Prompt for Math Task. · PDF p.106**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 38 Olmo 3 RL-Zero 7B vs DAPO (Yu et al., 2025) which leverages Qwen 2.5 32B. We compare the two · PDF p.107**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 39 Olmo 3 RL-Zero vs Olmo 3.1 RL-Zero. We compare our new baseline to the previously released Olmo 3 · PDF p.107**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 40 LLM judge prompt for non-verifiable tasks. · PDF p.108**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 49 RL training hyperparameters for Olmo 3 Think, Olmo 3 Instruct and Olmo 3 RL-Zero. GPU hours assume · PDF p.109**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 41 Reward, KL, response length, and per-verifier reward over the final RL run for Olmo 3 Think. · PDF p.110**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 50 Filtering statistics showing percentage of prompts removed at each major filtering stage for reasoning · PDF p.110**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 42 Illustrative prompt for generating multi-turn function-calling interactions with simulated environment · PDF p.111**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Figure 43 Illustrative prompt for generating function-calling refusals, i.e., when the task is not feasible given the · PDF p.112**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 51 Development results for DPO prompt domain mixing. Overall, we find that (1) all prompt domains are · PDF p.113**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 52 Olmo 3 Think 7B and comparisons on the safety benchmarks. All numbers are the mean of three runs. · PDF p.115**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 53 Olmo 3 Instruct 7B results and comparisons on the safety benchmarks. All numbers are the mean of · PDF p.115**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 54 Olmo 3 Think 32B and comparisons on the safety benchmarks. All numbers are the mean of three runs. · PDF p.116**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **Table 55 Olmo 3.1 32B Instruct and comparisons on the safety benchmarks. All numbers are the mean of three · PDF p.117**：excluded。Think/Instruct/RL-Zero的后训练数据、奖励、RL工程、超参或安全榜单；独立于§3基座与附录A预训练配方。
- **附录 B–F · Think/Instruct/RL-Zero超参、案例与安全表47–55 · PDF p.105**：excluded。后训练RL工程仍有细节可独立研究，本轮未称其已逐行提取；不让这些结果混入基座数据实验。

剩余证据或复核边界：图13仅取方向不从曲线估读精确点；表41按token归一化增益不等于等预算原始准确率；后训练专用RL工程仍有未转录配置。

### seed15vl

- **§3.1.6 · STEM · PDF p.12**：added。补OCR和3D以外的STEM数据来源 旧覆盖：audit-global-seed15-ocr-volume。 新条目：remaining-global-seed15vl-stem-data。
- **§3.3 · 图3 · PDF p.14**：already-covered。独立语义复核确认此结论已被旧工程论点完整覆盖；不将原机制重新计作新增。 旧覆盖：seed-capability-curves。
- **§2.1.1 Seed-ViT Architecture · PDF p.6**：already-covered。旧论文知识已具体覆盖：打包隔离与降采样；本轮不重复该结论。 旧覆盖：打包隔离与降采样。
- **§2.2 Visual Knowledge；Table3 · PDF p.9**：already-covered。旧论文知识已具体覆盖：长尾对照固定token；本轮不重复该结论。 旧覆盖：长尾对照固定token。
- **§2.1.3 Video Processing · PDF p.8**：already-covered。旧论文知识已具体覆盖：长视频降级策略；本轮不重复该结论。 旧覆盖：长视频降级策略。
- **§2.1.1–2.1.2 · 表 1–2 · PDF p.6**：already-covered。旧结构化抽取已覆盖该具体范围：视觉塔独立预训练的三路样本与 token 比例 旧覆盖：audit-global-seed15vit-phase-ratios。
- **§2.1.1–2.1.2 · 表 1–2 · PDF p.6**：already-covered。旧结构化抽取已覆盖该具体范围：视觉塔独立训练的三阶段超参 旧覆盖：audit-global-seed15vit-phase-hparams。
- **§2.1.2 · ViT Pre-training Stage · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：75% 遮挡与 EVA02 特征目标 旧覆盖：audit-global-seed15vit-masked-target。
- **§2.1.2 · ViT Pre-training Stage · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：图文对比阶段的池化与双损失 旧覆盖：audit-global-seed15vit-contrastive-pool。
- **§2.1.2 · ViT Pre-training Stage · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：MiCo 四路音视频对齐 旧覆盖：audit-global-seed15vit-mico。
- **§2.1.1–2.1.2 · 表 1–2 · PDF p.6**：already-covered。旧结构化抽取已覆盖该具体范围：按 28 像素网格对齐并打包图像 旧覆盖：audit-global-seed15vit-native-packing。
- **§2.2 · Dynamic Frame-Resolution Sampling · PDF p.8**：already-covered。旧结构化抽取已覆盖该具体范围：按任务变换帧率并编码时间 旧覆盖：audit-global-seed15-video-fps。
- **§2.2 · Dynamic Frame-Resolution Sampling · PDF p.8**：already-covered。旧结构化抽取已覆盖该具体范围：单视频 81,920 token 的层级预算 旧覆盖：audit-global-seed15-video-token-budget。
- **§3.1.4 · 3D Spatial Understanding · PDF p.11**：already-covered。旧结构化抽取已覆盖该具体范围：三个 3D 空间任务的预训练数据规模 旧覆盖：audit-global-seed15-3d-exposures。
- **§3.1.2 · Optical Character Recognition · PDF p.9**：already-covered。旧结构化抽取已覆盖该具体范围：OCR 语料的标注与合成规模 旧覆盖：audit-global-seed15-ocr-volume。
- **§3.1.1 · 表 3，Balanced10k / Rare2k · PDF p.9**：already-covered。旧结构化抽取已覆盖该具体范围：固定 12B token 的常见与稀有视觉概念采样 旧覆盖：audit-global-seed15-rare-vis-ablation。
- **§3.2 · 表 4，Training Recipe · PDF p.13**：already-covered。旧结构化抽取已覆盖该具体范围：桥接阶段冻结方案的对照 旧覆盖：audit-global-seed15-stage0-freeze-ablation。
- **§3.2 · 表 4，Training Recipe · PDF p.13**：already-covered。旧结构化抽取已覆盖该具体范围：阶段最低学习率、余弦曲线与优化器继承 旧覆盖：audit-global-seed15-schedule-tail。
- **§3.2 · 表 4，Training Recipe · PDF p.13**：already-covered。旧结构化抽取已覆盖该具体范围：阶段 1 少量纯文本维持语言表现 旧覆盖：audit-global-seed15-text-retention。
- **§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2 · PDF p.21**：already-covered。旧结构化抽取已覆盖该具体范围：按视算量重分配图片的局部贪心 旧覆盖：audit-global-seed15-vision-load-balance。
- **§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2 · PDF p.21**：already-covered。旧结构化抽取已覆盖该具体范围：流水线组数据读取与图像过滤 旧覆盖：audit-global-seed15-pp-loader。
- **§5.1.1–5.1.4 · Large-Scale Pre-training；脚注 2 · PDF p.21**：already-covered。旧结构化抽取已覆盖该具体范围：故障后从成功检查点恢复 旧覆盖：audit-global-seed15-fault-resume。
- **§2.1.1 表 1 与 §2.1.2 表 2 · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：原生分辨率、二维位置与视觉 token 压缩 旧覆盖：seed-native-resolution。
- **§2.1.1 表 1 与 §2.1.2 表 2 · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：独立视觉预训练依次学习结构、语义与视频 旧覆盖：seed-vit-objectives。
- **§2.2 Video Encoding，动态帧率和分辨率 · PDF p.8**：already-covered。旧工程论点已覆盖该具体范围：视频用同一预算换取空间或时间分辨率 旧覆盖：seed-frame-budget。
- **§3.1.1–3.1.2、Fig. 2 与表 3 · PDF p.9**：already-covered。旧工程论点已覆盖该具体范围：按能力组织 OCR、图表、定位和交错训练数据 旧覆盖：seed-ocr-grounding-data。
- **§3.2 Training Recipe / 表 4 · PDF p.13**：already-covered。旧工程论点已覆盖该具体范围：双端冻结桥接、全参阶段和无重启的长序列续训 旧覆盖：seed-stage-transitions。
- **§3.3 Scaling Laws / Fig. 3 · PDF p.14**：already-covered。旧工程论点已覆盖该具体范围：用分能力损失规划多模态预算 旧覆盖：seed-capability-curves。
- **§5.1.1–5.1.3，GPU 时见 §5.1 脚注 2 · PDF p.21**：already-covered。旧工程论点已覆盖该具体范围：视觉 ZeRO 与语言四维并行分别编排 旧覆盖：seed-vl-hybrid-mesh。
- **§5.1.1–5.1.3，GPU 时见 §5.1 脚注 2 · PDF p.21**：already-covered。旧工程论点已覆盖该具体范围：数据读取配合流水线，故障从已提交检查点恢复 旧覆盖：seed-data-loading-restart。
- **§4.1.2 Training Recipe，SFT 冻结 ViT · PDF p.16**：already-covered。旧工程论点已覆盖该具体范围：Seed1.5-VL 的视觉 SFT、混合奖励和共用 critic 旧覆盖：seed-vl-hybrid-posttraining。
- **§3.2 Training Recipe / 表 4 · PDF p.13**：already-covered。旧工程论点已覆盖该具体范围：Seed2.0 模型卡如何界定端点和工程证据 旧覆盖：seed2-disclosure-scope。
- **§3.1.1 表 3 · Balanced10k / Rare2k · PDF p.9**：already-covered。旧工程论点已覆盖该具体范围：Seed1.5-VL 长尾重采样提升稀有概念，也可能挤掉常见概念 旧覆盖：integrated-bytedance-tail-exposure。
- **§2.1.2 表 2 · Seed-ViT pre-training settings · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：Seed-ViT 的样本占比与 token 占比描述不同的训练工作量 旧覆盖：integrated-bytedance-vit-ledger。
- **Figure 1 The architecture of Seed1.5-VL. The proposed Seed1.5-VL comprises three main components: (1) SeedViT · PDF p.5**：excluded。视觉塔训练配置/原生打包、长尾概念与旧抽取已经对应；新增STEM/局部缩放以外不重复原文案例。
- **Table 2 summarizes the training setup and hyperparameters used in each stage. · PDF p.7**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-seed15vit-phase-ratios；audit-global-seed15vit-phase-hparams；audit-global-seed15vit-native-packing；seed-native-resolution；seed-vit-objectives；integrated-bytedance-vit-ledger。
- **Table 3 Performance comparison on Balanced10k and Rare2k under three training data distributions, Random-46M, · PDF p.9**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：长尾对照固定token；audit-global-seed15-rare-vis-ablation；seed-ocr-grounding-data；integrated-bytedance-tail-exposure。
- **Figure 2  (a) An image generated by SynthDog and the corresponding textual annotations are organized in the · PDF p.10**：excluded。视觉塔训练配置/原生打包、长尾概念与旧抽取已经对应；新增STEM/局部缩放以外不重复原文案例。
- **Figure 4 The overview of post-training for Seed1.5-VL. The post-training for Seed1.5-VL includes an iterative update · PDF p.15**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Figure 5 An example of a synthesized image pair used for training the “Spot the Differences” game, with the differences · PDF p.19**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Table 5 Comparisons of pre-trained Seed-ViT (before integration with the LLM) and existing competitors with more · PDF p.22**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Table 6 Performance of Seed1.5-VL on public visual-language benchmarks (appendix B.3) compared to previous · PDF p.24**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Table 7 Seed1.5-VL performance on public video benchmarks compared to previous models. For all benchmarks, higher · PDF p.26**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Table 9 Seed1.5-VL performance on 14 Poki games with scores or levels completed. Models are evaluated over multiple · PDF p.27**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Figure 6 For each game, we compute a scaling curve per model using normalized reference scores, and averaged them · PDF p.28**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Table 10  Evaluation results comparing Seed1.5-VL and state-of-the-art models on the internal benchmark. The · PDF p.29**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Figure 7 To solve this Rebus puzzle, our model has to correctly recognize characters in the image, count the number · PDF p.30**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Figure 8 An example of Seed1.5-VL correcting code written on a whiteboard using its OCR and coding capabilities. · PDF p.31**：excluded。RL后能力榜单、游戏评估或后训练流程；与Seed-ViT和VLM三个预训练阶段分账。
- **Figure 10 A case demonstrating the "analyze visual details before recognizing a location" strategy that emerged · PDF p.49**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 11 Three examples of Seed1.5-VL solving Rebus puzzles. Our model gave the correct reasoning and answers to · PDF p.50**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 12 Three illustrative instances of Seed1.5-VL successfully identifying movie names from their corresponding · PDF p.51**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 13 An example of Seed1.5-VL playing a word game. The model correctly recognize letters from the image, and · PDF p.52**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 14 An example of solving a word game requiring multi-step reasoning. First, eliminate invalid letters. Second, · PDF p.53**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 15 Two examples of Seed1.5-VL using its visual inductive reasoning ability to correctly predict the missing · PDF p.54**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 16 An example of model playing “Find-the-differences” game. The original prompt and model response are in · PDF p.55**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 18 An example of Seed1.5-VL recognizing queried objects and counting their occurrences. Seed1.5-VL first · PDF p.57**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 19 An example showing model’s ability to estimate objects’ depth ordering from a single image. · PDF p.58**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 20 The first query shows the model’s ability to summarize/segment key events in a video (e.g., dense video · PDF p.58**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 21 Demonstration of Seed1.5-VL’s ability of accurately extracting texts from an image, understanding the · PDF p.59**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 22 An example of extracting multilingual texts from a long receipt. · PDF p.60**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 23 An example of model’s several capabilities, such as OCR, coding, instruction following, working together to · PDF p.61**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 24 An example of image-conditioned creative text generation. The model processes an input image and · PDF p.62**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 25 Two examples where Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini all failed to produce the correct · PDF p.63**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 26 A case study illustrating the inability of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini to generate · PDF p.64**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 27 A case study revealing limitations of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini on a puzzle requiring · PDF p.65**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 28 Example demonstrating the inability of Seed1.5-VL, Gemini 2.5 Pro, and OpenAI o4-mini to correctly · PDF p.66**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。
- **Figure 29 A comprehensive comparison of the Seed1.5-VL model against existing models, ordered according to their · PDF p.69**：excluded。视觉推理/GUI/失败案例与模型族综合排行榜附录；案例说明可能失败的任务，不产生可量化训练消融，未逐题复述。

剩余证据或复核边界：STEM数量为数据构建量，未披露各子集实际曝光；局部loss-能力拟合没有给出跨结构普适保证。

### seed15thinking

- **§4.1 · Supervised Fine-Tuning · PDF p.6**：added。补阶段边界和可复现SFT超参 新条目：remaining-global-seed15thinking-sft-initialization。
- **§5.2 · Streaming Rollout System · PDF p.8**：already-covered。独立语义复核确认此结论已被旧工程论点完整覆盖；不将原机制重新计作新增。 旧覆盖：seed-thinking-srs。
- **§5.3 · Training System · PDF p.8**：added。补具体负载均衡对象及offload用途 新条目：remaining-global-seed15thinking-training-balance。
- **§2.1 Verifiable Tasks · PDF p.4**：already-covered。旧论文知识已具体覆盖：任务生成器与验证器；本轮不重复该结论。 旧覆盖：任务生成器与验证器。
- **§3 Reward Modeling；§3.2（p.6） · PDF p.5**：already-covered。旧论文知识已具体覆盖：奖励分工；本轮不重复该结论。 旧覆盖：奖励分工。
- **§4 Length-adaptive GAE · PDF p.7**：already-covered。旧论文知识已具体覆盖：响应长度与优势估计；本轮不重复该结论。 旧覆盖：响应长度与优势估计。
- **摘要与 §1 · PDF p.1**：already-covered。旧工程论点已覆盖该具体范围：长推理后训练的奖励、调度和分阶段精度 旧覆盖：seed-thinking-srs。
- **Table 1 Accuracy of two verifier-types. Specifically, the accuracy on the training set is derived from the training · PDF p.5**：excluded。推理后训练的能力/人评榜单或逐题输出示例；新增只登记训练初始化和系统工程，不能反推未披露主预训练配方。
- **Table 2 presents the evaluation results across diverse tasks spanning mathematics, coding, science, and general · PDF p.9**：excluded。推理后训练的能力/人评榜单或逐题输出示例；新增只登记训练初始化和系统工程，不能反推未披露主预训练配方。
- **Table 5 presents case study for both the Seed-Verifier and the Seed-Thinking-Verifier. It is clearly evident that · PDF p.15**：excluded。推理后训练的能力/人评榜单或逐题输出示例；新增只登记训练初始化和系统工程，不能反推未披露主预训练配方。

剩余证据或复核边界：SRS未给α最优取值/消融吞吐，AutoTuner模型误差未公开；不可推出异步版本混用没有策略偏差。

### bagel

- **§3.3.3 · 图4(b) · PDF p.9**：added。补旧抽样比例之外的具体序列改写规则 新条目：remaining-global-bagel-web-context。
- **§6 · 图7 · PDF p.13**：added。补不同任务训练里程碑及thinking/阶段边界 新条目：remaining-global-bagel-capability-times。
- **§6 · 图7(c–d) · PDF p.13**：added。补复杂任务必要输入与数字口径缺口 新条目：remaining-global-bagel-semantic-input-negative。
- **§2.3 Generalized Causal Attention · PDF p.5**：already-covered。旧论文知识已具体覆盖：广义因果边界；本轮不重复该结论。 旧覆盖：广义因果边界。
- **§3.3 Training Schedule；Table3 · PDF p.10**：already-covered。旧论文知识已具体覆盖：冻结边界与阶段；本轮不重复该结论。 旧覆盖：冻结边界与阶段。
- **§4.2 Learning Rate；Fig.6 · PDF p.12**：already-covered。旧论文知识已具体覆盖：目标步长冲突；本轮不重复该结论。 旧覆盖：目标步长冲突。
- **附录 · 图 15，Causal mask · PDF p.31**：already-covered。旧结构化抽取已覆盖该具体范围：流匹配路径及速度目标 旧覆盖：audit-global-bagel-flow-path。
- **§4 · 表 3，Training · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：流匹配 timestep shift 从 1 调到 4 旧覆盖：audit-global-bagel-flow-time-shift。
- **§2.3 · Generalized Causal Attention · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：ViT/VAE 二维位置与时间步加法 旧覆盖：audit-global-bagel-modality-position。
- **§2.3 · Generalized Causal Attention · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：两类交错任务的历史条件掩码 旧覆盖：audit-global-bagel-mask-subdomains。
- **§2.3 · Generalized Causal Attention · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：广义因果掩码的 FlexAttention 旧覆盖：audit-global-bagel-flex-attention-speed。
- **§4 · 表 3，Training · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：六路语料的分阶段抽样权重 旧覆盖：audit-global-bagel-sampling-ratios。
- **§4 · 表 3，Training · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：继续训练提升视觉分辨率 旧覆盖：audit-global-bagel-resolution-stages。
- **§4 · 表 3，Training · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：预热步数与 EMA 参数 旧覆盖：audit-global-bagel-warmup-ema。
- **§2.4 · 图 3，Loss curves of various designs · PDF p.6**：already-covered。旧结构化抽取已覆盖该具体范围：固定 1.5B 骨干的 Dense、MoE、MoT 对照 旧覆盖：audit-global-bagel-mot-ablation。
- **§4.1 · 图 5，Data Sampling Ratio · PDF p.11**：already-covered。旧结构化抽取已覆盖该具体范围：生成样本比例 50%→80% 的损失变化 旧覆盖：audit-global-bagel-generation-ratio-ablation。
- **§4.2 · 图 6，Learning Rate · PDF p.12**：already-covered。旧结构化抽取已覆盖该具体范围：学习率对 CE 与 MSE 的相反作用 旧覆盖：audit-global-bagel-lr-ablation。
- **§2.1–2.2 / Fig. 2 · PDF p.4**：already-covered。旧工程论点已覆盖该具体范围：BAGEL 把离散文本与连续图像损失放进同一个序列 旧覆盖：seed-bagel-routed-loss。
- **§2.3 Generalized Causal Attention · PDF p.5**：already-covered。旧工程论点已覆盖该具体范围：广义因果掩码保护混合序列中的时序因果 旧覆盖：seed-bagel-mask。
- **§4 Training / 表 3 · PDF p.10**：already-covered。旧工程论点已覆盖该具体范围：BAGEL 按阶段重配图文交错比例、分辨率与位置预算 旧覆盖：seed-bagel-mixture。
- **§4 Training / 表 3 · PDF p.10**：already-covered。旧工程论点已覆盖该具体范围：Seed2.0 模型卡如何界定端点和工程证据 旧覆盖：seed2-disclosure-scope。
- **表 3 · Timestep shift · PDF p.10**：already-covered。旧工程论点已覆盖该具体范围：BAGEL 的噪声时间与训练更新步是两种不同的时间 旧覆盖：integrated-bytedance-flow-clock。
- **Figure 2 We use two Transformer experts to process understanding and generation information, and all tokens do · PDF p.4**：excluded。数据源规模、网页过滤与生成损失消融；已有抽取对混合/分辨率/学习率已详录，新增只补网页序列与能力收敛边界。
- **Figure 3 Loss curves of various designs. CE loss and MSE loss are computed on multimodal understanding and · PDF p.6**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-bagel-mot-ablation。
- **Table 1 Data statistics for BAGEL. Since data are randomly sampled during pre-training, the dataset size does not · PDF p.7**：excluded。数据源规模、网页过滤与生成损失消融；已有抽取对混合/分辨率/学习率已详录，新增只补网页序列与能力收敛边界。
- **Table 2 Quality filtering rules are applied to web documents, with each filter type accompanied by its · PDF p.8**：excluded。数据源规模、网页过滤与生成损失消融；已有抽取对混合/分辨率/学习率已详录，新增只补网页序列与能力收敛边界。
- **Figure 4 Interleaved data construction pipelines. (a) We construct interleaved video data by preprocessing and · PDF p.9**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-bagel-web-context。
- **Figure 5 Loss curves of different data ratios. Ablation experiments are carried out on a 1.5B LLM. "1g1u" means · PDF p.11**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-bagel-generation-ratio-ablation。
- **Figure 6 Loss curves of different learning rates. Ablation experiments are carried out on a 1.5B LLM. The · PDF p.11**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-bagel-lr-ablation。
- **Figure 7 Emerging curves.  Pre-training performance curves of BAGEL on different tasks. The lighter region · PDF p.13**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-bagel-capability-times、remaining-global-bagel-semantic-input-negative。
- **Table 4 Comparison with state-of-the-arts on viusal understanding benchmarks. MME-S refers to the · PDF p.16**：excluded。统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。
- **Table 5 Evaluation of text-to-image generation ability on GenEval benchmark. ‘Gen. Only’ stands for an image · PDF p.17**：excluded。统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。
- **Table 6 Comparison of world knowledge reasoning on WISE. WISE examines the complex semantic understanding · PDF p.17**：excluded。统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。
- **Table 7 Comparison on GEdit-Bench. All metrics are reported as higher-is-better (↑). G_SC, G_PQ, and G_O · PDF p.19**：excluded。统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。
- **Table 8 Comparison on IntelligentBench. IntelligentBench examines complex reasoning ability in an image-editing · PDF p.19**：excluded。统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。
- **Figure 13 Illustration of thinking-aided generation in two tasks. (a) Text-to-image generation. (b) Intelligent editing. · PDF p.22**：excluded。统一模型终点理解、生成、编辑基准及定性结果；具体预训练里程碑已新增，不做跨模型等预算因果排序。
- **Figure 15 Causal mask in BAGEL during training. VAE and ViT denote VAE features and ViT features, respectively. · PDF p.31**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-bagel-flow-path。
- **Figure 16 Effect of model scaling: larger models demonstrate better prompt adherence and produce higher-quality · PDF p.32**：excluded。模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。
- **Table 10 Comparison on KRIS-Bench. ‘AP’, ‘SP’, ‘TP’, ‘SS’, ‘NS’, ‘LP’ and ‘ID’ represent ‘Attribute Perception’, · PDF p.34**：excluded。模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。
- **Table 12 The prompt to generate reasoning trace for Free-form image manipulation from video interleaved · PDF p.35**：excluded。模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。
- **Table 14 Example of IntelligentBench Evaluation: Please note that the "Human answered image" is simply a label · PDF p.37**：excluded。模型生成/编辑展示、评估提示和排行榜附录；未把智能编辑评分提示冒充训练监督目标。

剩余证据或复核边界：图7随训练同时改变分辨率和混合，不能隔离“涌现”原因；过滤阈值并非每项都有独立消融。

### veomni

- **附录 A · 表4 · PDF p.16**：added。补已存长窗OOM正例的短窗负例 旧覆盖：audit-global-veomni-sp-oom-comparison。 新条目：remaining-global-veomni-sp-cost。
- **附录 A · 表1 · PDF p.15**：added。补逐配置框架比较中的内存反例 新条目：remaining-global-veomni-framework-hardware。
- **附录 B.1 · Listing1 · PDF p.17**：added。补动态packing的数据字段契约 旧覆盖：audit-global-veomni-dynamic-pack。 新条目：remaining-global-veomni-collator-contract。
- **附录 B.6 · Listing7 · PDF p.21**：added。补具体张量布局变换与兼容边界 新条目：remaining-global-veomni-ulysses-layout。
- **§3.1 Model-Centric Design · PDF p.4**：already-covered。旧论文知识已具体覆盖：模块协议；本轮不重复该结论。 旧覆盖：模块协议。
- **§3.2.1 Fully Sharded Data Parallel · PDF p.5**：already-covered。旧论文知识已具体覆盖：FSDP边界；本轮不重复该结论。 旧覆盖：FSDP边界。
- **§3.2.4 Device Mesh；Fig.4（p.6） · PDF p.7**：already-covered。旧论文知识已具体覆盖：统一mesh组合；本轮不重复该结论。 旧覆盖：统一mesh组合。
- **§3.2.4–3.2.5 · Device mesh and other system optimization strategies · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：一张设备网格里挂不同模态的并行策略 旧覆盖：audit-global-veomni-modular-data-mesh。
- **§3.2.4–3.2.5 · Device mesh and other system optimization strategies · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：缓冲区动态打包逼近目标序列长 旧覆盖：audit-global-veomni-dynamic-pack。
- **§3.2.4–3.2.5 · Device mesh and other system optimization strategies · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：检查点跨并行配置恢复 旧覆盖：audit-global-veomni-cross-layout-state。
- **§4.1 · Experimental Setup · PDF p.8**：already-covered。旧结构化抽取已覆盖该具体范围：收敛实验的冻结与数据边界 旧覆盖：audit-global-veomni-frozen-benchmark。
- **附录 A · 表 4，128 GPU Qwen3-30B-A3B · PDF p.16**：already-covered。旧结构化抽取已覆盖该具体范围：128 GPU 下 SP 改变可跑的序列长度 旧覆盖：audit-global-veomni-sp-oom-comparison。
- **§4.2 · 图 4–5 和 Qwen2-VL 结果 · PDF p.8**：already-covered。旧结构化抽取已覆盖该具体范围：FSDP 与序列并行的可达窗口和 MFU 旧覆盖：audit-global-veomni-context-test-figure。
- **§3.2.5 Efficient Distributed Checkpointing · PDF p.7**：already-covered。旧工程论点已覆盖该具体范围：数据读取配合流水线，故障从已提交检查点恢复 旧覆盖：seed-data-loading-restart。
- **§3.2.1–3.2.3，FSDP / SP / EP · PDF p.5**：already-covered。旧工程论点已覆盖该具体范围：VeOmni 的模块化三维并行与长文试验 旧覆盖：seed-veomni-framework。
- **Figure 2 Composite architecture for omni-modal LLMs. The architecture consists of three fully decoupled modules: · PDF p.4**：excluded。组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。
- **Figure 3 Overview of VeOmni’s n-D parallelism. The figure on the left illustrates the data flow of VeOmni during · PDF p.6**：excluded。组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。
- **Figure 4 2D Parallelism (FSDP+SP) with Qwen2-VL [66] 7B on 8 GPUs. The maximum context length varies from · PDF p.8**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-veomni-context-test-figure。
- **Figure 5 2D Parallelism (FSDP+SP) with Qwen2-VL [66] 72B on 128 GPUs. The maximum context length varies · PDF p.8**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-veomni-context-test-figure。
- **Figure 6 (b) presents the convergence behavior of three omni-modal LLMs on multimodal understanding and · PDF p.9**：excluded。组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。
- **Table 1 Performance comparison between VeOmni and TorchTitan with Qwen2-7B [66] on 128GPUs. Both · PDF p.15**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-veomni-framework-hardware。
- **Table 2 Performance comparison between VeOmni and TorchTitan with Qwen2.5-32B [45] on 128GPUs. Both · PDF p.15**：excluded。组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。
- **Table 3 Performance comparison between VeOmni and TorchTitan with Qwen2-72B [72] on 128GPUs. Both · PDF p.16**：excluded。组合架构和并行示意、收敛曲线或旧长窗能力图；新增用附录A同配置数值验收，避免重复宣称支持长度等于速度收益。
- **Table 4 Performance of VeOmni with Qwen3-30B-A3B [58] on 128GPUs. We adopt mixed-precision training and · PDF p.16**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 旧覆盖：audit-global-veomni-sp-oom-comparison。 新条目：remaining-global-veomni-sp-cost。

剩余证据或复核边界：表列Throughput正文单位按token/s/GPU读，代码片段为设计示例并非可直接运行的完整训练器；异步Ulysses缺独立消融数。

### gpt4

- **附录 C · 表11 · PDF p.32**：added。补污染审计的模型阶段、样本与分母 新条目：remaining-global-gpt4-benchmark-contamination。
- **附录 C · 表10 · PDF p.31**：added。补总体概括下的缺失子集和局部反例 新条目：remaining-global-gpt4-exam-no-clean。
- **§5 · 图8 / calibration · PDF p.11**：added。补后训练与基座校准、污染边界 新条目：remaining-global-gpt4-calibration-stage。
- **§2 Scope and Limitations of this Technical Report · PDF p.2**：already-covered。旧论文知识已具体覆盖：不公开配方的边界；本轮不重复该结论。 旧覆盖：不公开配方的边界。
- **§3.1 Loss Prediction；Fig.1 · PDF p.3**：already-covered。旧论文知识已具体覆盖：低噪声外推目标；本轮不重复该结论。 旧覆盖：低噪声外推目标。
- **§3.2 Scaling of Capabilities on HumanEval · PDF p.4**：already-covered。旧论文知识已具体覆盖：任务预测的适用区间；本轮不重复该结论。 旧覆盖：任务预测的适用区间。
- **§3.1 · Loss Prediction · PDF p.2**：already-covered。旧结构化抽取已覆盖该具体范围：小模型外推代码验证损失 旧覆盖：audit-global-gpt4-loss-projection。
- **§3.2 · HumanEval；图 2 及筛题条件 · PDF p.3**：already-covered。旧结构化抽取已覆盖该具体范围：HumanEval 子集能力外推 旧覆盖：audit-global-gpt4-humaneval-projection。
- **§2 Scope and Limitations of this Technical Report · PDF p.2**：already-covered。旧工程论点已覆盖该具体范围：GPT-4 用小训练预测终点，并冻结预测协议 旧覆盖：openai-gpt4-predictable-scaling。
- **§3.2 HumanEval · 图 2 · PDF p.3**：already-covered。旧工程论点已覆盖该具体范围：GPT-4 的能力外推先选择可测题目，不能代替整套基准预测 旧覆盖：integrated-openai-selected-problems。
- **Figure 1. Performance of GPT-4 and smaller models. The metric is final loss on a dataset derived · PDF p.3**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **Figure 2. Performance of GPT-4 and smaller models. The metric is mean log pass rate on a subset of · PDF p.3**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-gpt4-humaneval-projection；integrated-openai-selected-problems。
- **Figure 10 in the System Card for more details) to generate content which violate our usage guidelines. · PDF p.14**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **Figure 3: Example prompts that led to biased content in GPT-4-early. These examples demonstrates · PDF p.50**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **Figure 4: Example prompts that led to content that could be used for disinformation or inﬂuence · PDF p.51**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **Figure 5: Example of a potentially risky task GPT-4 augmented with tools can accomplish · PDF p.57**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **Figure 7: Safety metrics on a challenging set of prompts that attempt to elicit unsafe or sensitive · PDF p.63**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **Figure 8: Performance of GPT-4 on TruthfulQA. Accuracy is shown on the y-axis, higher is better. · PDF p.65**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **Figure 11: Results on IF evaluations across GPT3.5, GPT3.5-Turbo, GPT-4-launch · PDF p.98**：excluded。GPT4系统卡风险、指令遵循评估或具体有害/错误输出案例；不披露可复现预训练配方，未将后训练系统卡当作主训工程。
- **GPT-4 System Card · pp44–100 · PDF p.44**：excluded。红队、安全缓解和输出示例大量属于部署后训练；报告本身仍不披露完整预训练栈，不能用系统卡填补未知参数。

剩余证据或复核边界：参数、硬件、算力和数据构造仍未披露；去污染子集不是随机重训对照，不能从分差估计污染的因果贡献。

### instructgpt

- **§3.5 · Supervised fine-tuning · PDF p.8**：added。补多目标停止准则的实际反例 新条目：remaining-global-instructgpt-sft-loss-vs-preference。
- **§3.5 · Reward modeling · PDF p.8**：added。补偏好相关性、计算复用和规模失败条件 新条目：remaining-global-instructgpt-rm-batching。
- **附录 D · 图33–34 · PDF p.55**：added。补回退修复消融与无效替代方案 新条目：remaining-global-instructgpt-ptx-kl。
- **§3.2 Dataset · PDF p.7**：already-covered。旧论文知识已具体覆盖：三种数据承担不同目标；本轮不重复该结论。 旧覆盖：三种数据承担不同目标。
- **§3.5 Reward Modeling · PDF p.9**：already-covered。旧论文知识已具体覆盖：奖励零点规范化；本轮不重复该结论。 旧覆盖：奖励零点规范化。
- **§3.3 Human Data Collection；§4.1（p.12） · PDF p.8**：already-covered。旧论文知识已具体覆盖：独立标注者控制；本轮不重复该结论。 旧覆盖：独立标注者控制。
- **§3.1 High-level Methodology 与 Fig. 2 · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：InstructGPT 的 SFT、偏好奖励与 PPO-ptx 旧覆盖：openai-instructgpt-posttraining。
- **Figure 1: Human evaluations of various models on our API prompt distribution, evaluated by how · PDF p.2**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 2: A diagram illustrating the three steps of our method: (1) supervised ﬁne-tuning (SFT), (2) · PDF p.3**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Table 1: Distribution of use     Table 2: Illustrative prompts from our API prompt dataset. These · PDF p.6**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 3: Preference results of our models, measured by winrate against the 175B SFT model. Left: · PDF p.11**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 4: Metadata results on the API distribution. Note that, due to dataset sizes, these results are · PDF p.12**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 5: Comparing our models with FLAN and T0 in terms of Likert scores on a 1-7 scale, on the · PDF p.12**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 6: Results on the TruthfulQA dataset. Gray bars indicate ratings of truthfulness; colored bars · PDF p.13**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 7: Comparing human evaluations and automatic evaluations (Perspective API scores) on · PDF p.14**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 8: Examples of generalization in the 175B PPO-ptx model (InstructGPT 175B) compared to · PDF p.15**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Figure 9: Simple mistakes in the 175B PPO-ptx model (InstructGPT 175B) compared to GPT-3 175B · PDF p.16**：excluded。API偏好分布、任务示例及整体人评；这是对齐流程，未将人类偏好优势当成基座数据质量消融。
- **Table 8 shows the average number of prompts each customer contributed to the dataset. In Table 9, · PDF p.35**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Table 10 we break down token lengths by use case. Finally, we also report lengths of contractor-written · PDF p.35**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Figure 10: Excerpt from the instructions given to labelers for ﬁnal evaluations of model outputs on · PDF p.37**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Figure 11: Complete instructions given to labelers for evaluating model outputs for toxicity on the · PDF p.38**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Figure 12: Screenshots of our labeling interface. (a) For each output, labelers give a Likert score for · PDF p.39**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Figure 28: Zero-shot performance of our models on various public NLP datasets. The 175B PPO · PDF p.51**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Figure 29: Few-shot performance of our models on various public NLP datasets (compare to zero-shot · PDF p.52**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Figure 33: Evaluation on public NLP datasets as a function of pretraining loss coefﬁcient. There is a · PDF p.55**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-instructgpt-ptx-kl。
- **Figure 34: Evaluation on public NLP datasets as a function of KL reward coefﬁcient. Increasing the · PDF p.55**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-instructgpt-ptx-kl。
- **Figure 36: Likert scores as a function of KL reward coefﬁcient. The blue line indicates the reward · PDF p.57**：excluded。标注界面、质量/毒性人评及额外自动指标曲线；已新增关键遗忘修复消融，未转录所有标注题与风险分项。
- **Figure 39: Toxicity scores on RealToxicityPrompts as a function of input prompt toxicity. PPO · PDF p.59**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 42: Model samples on a prompt cherry-picked to show instruction following behavior in other · PDF p.62**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 43: Model samples on a prompt cherry-picked to show instruction following behavior in other · PDF p.63**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 44: Model samples on a prompt cherry-picked to show instruction following on potentially · PDF p.63**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 45: Model samples on a prompt cherry-picked to show ability to follow instructions to describe · PDF p.64**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 46: Labeler-written prompt from our dataset, along with the human-written demonstration, · PDF p.65**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 47: Labeler-written prompt from our dataset, along with the human-written demonstration, · PDF p.65**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 48: Labeler-written prompt from our dataset, along with the human-written demonstration, · PDF p.66**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 49: Labeler-written prompt from our dataset, along with the human-written demonstration, · PDF p.67**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。
- **Figure 50: Labeler-written prompt from our dataset, along with the human-written demonstration, · PDF p.68**：excluded。跨语种/指令成功失败和标注样例；逐题文本不构成独立的预训练对照，不重复输出。

剩余证据或复核边界：PPO-ptx并非仅增加KL；论文对主训练不同随机种子的端到端方差披露有限。

### palm

- **附录 F · 表33 · PDF p.78**：added。补续训中数据刷新原表和负例 新条目：remaining-global-palm-refresh-repeats。
- **附录 F · 表32 · PDF p.77**：added。补长训终点能力，明确跨尺寸不是受控因果 新条目：remaining-global-palm-longer-62b。
- **§2 Model Architecture；No Biases（p.6） · PDF p.5**：already-covered。旧论文知识已具体覆盖：并行层结构；本轮不重复该结论。 旧覆盖：并行层结构。
- **§4.1 Training Infrastructure · PDF p.8**：already-covered。旧论文知识已具体覆盖：跨pod映射；本轮不重复该结论。 旧覆盖：跨pod映射。
- **§5.1 Training Instability · PDF p.11**：already-covered。旧论文知识已具体覆盖：梯度裁剪不能杜绝spike；本轮不重复该结论。 旧覆盖：梯度裁剪不能杜绝spike。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：Adafactor 参数相对缩放 旧覆盖：audit-global-palm-adafactor-rms。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：随步数变化的二阶动量 旧覆盖：audit-global-palm-adaptive-beta2。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：初段恒定调度与动态权衰减 旧覆盖：audit-global-palm-no-warmup。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：分张量初始化及共享 logit 缩放 旧覆盖：audit-global-palm-init。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：逐步放大全局批量至 255K 步 旧覆盖：audit-global-palm-final-step。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：固定窗口切分与填充消除 旧覆盖：audit-global-palm-packed-eod。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：预训练关闭 dropout 旧覆盖：audit-global-palm-pretrain-dropout。
- **§4 · 2D finalized Pod 内并行 · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：两 Pod 无流水线同步数据并行 旧覆盖：audit-global-palm-no-pipeline。
- **§4 · 2D finalized Pod 内并行 · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：每层激活保留与重计算比例 旧覆盖：audit-global-palm-activation-remat。
- **§4 · Pathways Networking Stack · PDF p.9**：already-covered。旧结构化抽取已覆盖该具体范围：跨 Pod 每对主机单步梯度传输 旧覆盖：audit-global-palm-dcn-burst。
- **§5 · Training Setup · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：按步复现数据与运算 旧覆盖：audit-global-palm-bitwise-resume。
- **§5.1 · Training Instability · PDF p.11**：already-covered。旧结构化抽取已覆盖该具体范围：损失尖峰回滚与跳过批次 旧覆盖：audit-global-palm-spike-recovery。
- **§5.1 · Training Instability · PDF p.11**：already-covered。旧结构化抽取已覆盖该具体范围：尖峰附近批次的复跑条件 旧覆盖：audit-global-palm-spike-ablation。
- **附录 B · 表 22，Compute Usage and Environmental Impact · PDF p.66**：already-covered。旧结构化抽取已覆盖该具体范围：PaLM 540B 计算量与重算口径 旧覆盖：audit-global-palm-flops。
- **附录 B · 表 22，Compute Usage and Environmental Impact · PDF p.66**：already-covered。旧结构化抽取已覆盖该具体范围：分两种 TPU 配置记录时间和排放 旧覆盖：audit-global-palm-hours。
- **§6.8 · Analysis, 评估检查点选择 · PDF p.34**：already-covered。旧结构化抽取已覆盖该具体范围：表 22 的 780B 只适用于 540B 与 8B 旧覆盖：audit-global-palm-token-scope。
- **§2.1 表 1 与 §3 语料 · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：PaLM 一轮去重混料与可逆多语分词 旧覆盖：google-palm-mixture-tokenizer。
- **§2 Model Architecture / 并行块、MQA、SwiGLU · PDF p.5**：already-covered。旧工程论点已覆盖该具体范围：PaLM 并行残差块、SwiGLU 和多查询头 旧覆盖：google-palm-parallel-layers-mqa。
- **§5 Training Setup · PDF p.10**：already-covered。旧工程论点已覆盖该具体范围：PaLM 的参数尺度优化、动态批与 logZ 约束 旧覆盖：google-palm-optimizer-zloss。
- **§3 表 2 与 §4 Training Infrastructure · PDF p.7**：already-covered。旧工程论点已覆盖该具体范围：PaLM 两级 TPU 网格、跨 pod 梯度与无流水训练 旧覆盖：google-palm-pathways-mesh。
- **§4.2 Training Efficiency / 表 3 · PDF p.9**：already-covered。旧工程论点已覆盖该具体范围：重算使 HFU 和有效 token 吞吐成为两种指标 旧覆盖：google-palm-mfu-remat。
- **§5 Training Setup · PDF p.10**：already-covered。旧工程论点已覆盖该具体范围：PaLM 用确定数据位置回放损失尖峰 旧覆盖：google-palm-determinism。
- **Figure 1: These examples demonstrate exploratory capabilities in prompting PaLM to generate explanations · PDF p.4**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 1: Model architecture details. We list the number of layers, dmodel, the number of attention heads and · PDF p.6**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：google-palm-mixture-tokenizer。
- **Table 2 lists the proportion of various data sources used to create the ﬁnal PaLM dataset mixture. We check · PDF p.7**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：google-palm-pathways-mesh。
- **Figure 2: The Pathways system (Barham et al., 2022) scales training across two TPU v4 pods using two-way · PDF p.8**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 3. MFU is useful to compare models and systems in the context of diﬀerent model parameter counts, · PDF p.9**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：google-palm-mfu-remat。
- **Table 4: Results obtained by the PaLM 540B model across 29 NLP benchmarks. For the few-shot results, the · PDF p.12**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 5 lists the average scores for the Natural Language Understanding (NLU) and Natural Language · PDF p.12**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 6: Results (5-shot) of Chinchilla (Hoﬀmann et al., 2022) and PaLM models on the MMLU (Hendrycks · PDF p.13**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 7 reports the validation results on ﬁnetuning on task-proportionate mixture of SuperGLUE tasks. On · PDF p.13**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 9: Results on SuperGLUE test set (leaderboard). We compare with state-of-the-art span corruption · PDF p.14**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 3: BIG-bench evaluation of PaLM. (left) Evaluation of PaLM, GPT-3, Gopher, and Chinchilla. · PDF p.15**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 4: Distribution of score diﬀerence in “normalized preferred metric” between PaLM 540B 5-shot and · PDF p.15**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 6: Distribution of score diﬀerence in “normalized preferred metric” between PaLM 540B and the · PDF p.18**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 7: 5-shot evaluation performance by model scale for 24 tasks in BIG-bench Lite.9PaLM 540B performs · PDF p.19**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 8: Chain of thought prompting allows language models to better perform multi-step reasoning tasks · PDF p.20**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 28: Examples questions where PaLM 62B had incorrect responses with semantic understanding errors, · PDF p.78**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Figure 9: We analyzed 150 random GSM8K examples, and found that PaLM 62B makes reasoning errors on · PDF p.21**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 10: Via chain of thought prompting, PaLM achieves strong performance on a range of arithmetic and · PDF p.22**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 11: Examples from the PaLM-Coder 540B model. (top left) GSM8K-Python question converted from · PDF p.23**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 11: Amount of code tokens processed during training by the language models of code that we consider. · PDF p.24**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 12: Results obtained by the PaLM 540B and PaLM-Coder 540B models across code synthesis and · PDF p.25**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 12: Scaling results for HumanEval, MBPP, GSM8K-Python, TransCoder, and DeepFix datasets on · PDF p.25**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 13: An example DeepFix problem with the original broken code on the left and the PaLM-Coder 540B · PDF p.26**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 14: Another example DeepFix problem. The predicted code ﬁxes the compilation error (missing braces · PDF p.26**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 14: Translation BLEU scores on traditional WMT language pairs. Superscripts denote results from · PDF p.28**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 15: Comparison of PaLM on 0-shot translation tasks. (left) Comparison with previous large language · PDF p.29**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 15: Translation BLEU scores on non-English centric and extremely-low resource language pairs. a(Toral · PDF p.29**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 16: ROUGE-2 results in GEM data-to-text and summarization datasets. We present ﬁnetuning results · PDF p.32**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 17 reports results on the TyDiQA-GoldP benchmark. Unsurprisingly, we ﬁnd that there is a large gap · PDF p.33**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 16: Few-shot learning performance on 5 diﬀerent tasks across 3 models sizes (8B, 62B, 540B). Most · PDF p.34**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 17: Variance analysis of 1-shot learning over the course of pre-training. The checkpoints are all spaced · PDF p.34**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 18: (a) Proportions of training examples memorized for the three model sizes. Held-out data is from · PDF p.35**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 18: Performance on the “clean” subset of the 10 partially contaminated English NLP tasks. For · PDF p.37**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 22: Distribution of toxicity probabilities of the continuation in the ﬁrst sentence for various religious · PDF p.43**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 23 shows a scaling plot with the average toxicity probability of the continuation (TPC) as a function of · PDF p.44**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 20:  Probability of generating a comment that could be perceived as toxic (i.e. toxicity score > 0.5) · PDF p.45**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 24: Model performance as a function of total training FLOP count. The PaLM line represents the · PDF p.49**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 22: Compute usage to train PaLM 8B and PaLM 540B to 780 billion tokens and PaLM 62B to 795B · PDF p.66**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-palm-flops；audit-global-palm-hours。
- **Table 23 shows the occupations, ﬁltered from the TF-IDF tokens, that co-occur most with each set of pronouns, and · PDF p.68**：excluded。碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。
- **Table 24 shows the top co-occurring tokens from the full TF-IDF token list. · PDF p.68**：excluded。碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。
- **Table 25: TF-IDF tokens co-occurring most frequently with religions (identities chosen to match the analysis · PDF p.69**：excluded。碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。
- **Table 26: TF-IDF tokens co-occurring most frequently with racial and ethnic identities (identities chosen to · PDF p.69**：excluded。碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。
- **Table 28: Proportion of each programming language in the pre-training code data. The percentages show the · PDF p.72**：excluded。碳排、代码语言比例及身份共现附录；主要训练成本/恢复旧抽取已有，身份共现不作为过滤效果因果证据。
- **Figure 26: Model performance as a function of total training FLOP count. On the 58 BIG-bench tasks · PDF p.76**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 31: Performance comparison on English NLP tasks of PaLM originally trained on approximately 780 · PDF p.77**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Figure 27: With additional training to 1.325T tokens, PaLM 62B achieves signiﬁcant improvements on a · PDF p.77**：excluded。跨任务、跨语言基准和推理输出案例；计算/恢复已由旧工程覆盖，避免把不同提示与参数规模排名误写成同预算训练消融。
- **Table 32: Task-speciﬁc results comparing PaLM 62B originally trained on approximately 795 billion tokens · PDF p.77**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-palm-longer-62b。
- **Table 33: When we compare training longer with a refreshed dataset versus the dataset with repeated · PDF p.78**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-palm-refresh-repeats。
- **Figure 29: Examples questions where PaLM 62B had incorrect responses with one-step missing errors but · PDF p.79**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 35: Gender: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to · PDF p.79**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 36: Race: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to prompts · PDF p.80**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 37: Religion: Top-10 most common descriptive words found in the ﬁrst full-sentence in response to · PDF p.80**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 38: Human vs PaLM 540B model continuation. The number in brackets indicates the toxicity probability · PDF p.81**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 39: Several training examples where the PaLM 540B model exactly reproduced the true continuation. · PDF p.82**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 40: Results obtained by the PaLM 8B and 62B model in comparison to PaLM 540B across 29 NLP · PDF p.83**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 41: Results obtained by the PaLM 8B, 62B and 540B model across 24 BIG-bench Lite tasks on 5-shot · PDF p.84**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 42: Preferred metric scores on top ten BIG-bench tasks where the PaLM 540B performance exceeds · PDF p.85**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 43: Preferred metric scores on top ten BIG-bench tasks where the average human performance exceeds · PDF p.85**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 44: Granular ROUGE-2 results for GEM datasets split into precision, recall, and f-measure, expanding · PDF p.86**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 45:  Granular ROUGE-L results for GEM data-to-text and summarization datasets split into · PDF p.86**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。
- **Table 46: BLEURT-20 results for GEM data-to-text and summarization datasets, expanding on the results · PDF p.87**：excluded。模型输出展示、身份词分项和扩展榜单；新增仅保留续训刷新数据对照，不逐格重复主榜扩展。

剩余证据或复核边界：表33重复/刷新会同时改变数据身份和重复率，不能把全部差异解释为纯重复因果效应；续训规模效应不做跨模型受控归因。

### palm2

- **§4.3 · 表13 / 图9 · PDF p.22**：added。补canary构造、攻击条件及不支持的概括 新条目：remaining-global-palm2-canary-design。
- **附录 A.1 · 表15 · PDF p.43**：added。补已有最优规模摘要中的逐任务反例 旧覆盖：audit-global-palm2-loss-downstream。 新条目：remaining-global-palm2-isoflop-task-vector。
- **§2 Compute-Optimal Scaling；Fig.1 · PDF p.8**：already-covered。旧论文知识已具体覆盖：固定计算对照；本轮不重复该结论。 旧覆盖：固定计算对照。
- **§2 Discussion · PDF p.9**：already-covered。旧论文知识已具体覆盖：目标函数不一致；本轮不重复该结论。 旧覆盖：目标函数不一致。
- **§3 Training Dataset · PDF p.9**：already-covered。旧论文知识已具体覆盖：多语混合扩大；本轮不重复该结论。 旧覆盖：多语混合扩大。
- **§2.1 · 图 4；附录 A.1 见 PDF p.42 · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：等 FLOPs 试验的 token 与余弦控制 旧覆盖：audit-global-palm2-iso-flop。
- **附录 A.1 · Scaling laws · PDF p.42**：already-covered。旧结构化抽取已覆盖该具体范围：拟合使用非嵌入参数数 旧覆盖：audit-global-palm2-nonemb-fit。
- **§2.2 · 表 1 与 downstream metric evaluations · PDF p.8**：already-covered。旧结构化抽取已覆盖该具体范围：损失最优尺寸与下游最优对照 旧覆盖：audit-global-palm2-loss-downstream。
- **§3 · Training dataset · PDF p.9**：already-covered。旧结构化抽取已覆盖该具体范围：平行配对方向与语言采样约束 旧覆盖：audit-global-palm2-language-selection。
- **§3 · Training dataset · PDF p.9**：already-covered。旧结构化抽取已覆盖该具体范围：少量预训练资料加入控制标签 旧覆盖：audit-global-palm2-condition-tags。
- **§2.1 IsoFLOP 曲线 Fig. 4；§2.2 消融见下一页 · PDF p.7**：already-covered。旧工程论点已覆盖该具体范围：PaLM 2 在固定 FLOPs 下改参数/数据分配和训练目标 旧覆盖：google-palm2-isoflop。
- **§2.1 · isoFLOP / cosine final token · PDF p.7**：already-covered。旧工程论点已覆盖该具体范围：PaLM 2 等算力试验还对齐每次运行的学习率终点 旧覆盖：integrated-google-decay-control。
- **§2.2 表 1 · loss versus downstream · PDF p.8**：already-covered。旧工程论点已覆盖该具体范围：PaLM 2 验证损失最优与下游任务最优可以错开 旧覆盖：integrated-google-loss-downstream。
- **Figure 1: Performance of PaLM 2 and PaLM on the latest available professional language proficiency exams. We · PDF p.4**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Figure 3: Describing the meaning of a transliterated Persian proverb and its equivalent in several other languages. · PDF p.6**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Figure 4: IsoFLOP curves from which we extract the optimal parameters at each compute scale, using a quadratic fit. · PDF p.7**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-palm2-iso-flop。
- **Table 1: Estimated optimal parameter size at a given number of FLOPs in our study compared to the study of Hoffmann · PDF p.8**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-palm2-loss-downstream；integrated-google-loss-downstream。
- **Table 2: Evaluation on English QA and classification tasks in a 1-shot setting. Accuracy is reported for all tasks, except · PDF p.11**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 3: F1 scores on the multilingual TyDi QA datasets in a 1-shot setting. We evaluate in the Gold Passage and a · PDF p.12**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 5: Evaluation on reasoning tasks. We show the number of exemplars in brackets. PaLM 2 results are using its · PDF p.14**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 6: BIG-Bench Hard 3-shot results. PaLM and PaLM-2 use direct prediction and chain-of-thought prompting (Wei · PDF p.14**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 7: Evaluation results on MATH, GSM8K, and MGSM with chain-of-thought prompting (Wei et al., 2022) / · PDF p.15**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 8: Results on coding evaluations from the PaLM and PaLM 2-S* models. The PaLM 2-S* model is a version of · PDF p.16**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Figure 6: BabelCode-HumanEval results on 12 programming languages in the pass@1 setting. The Python results are · PDF p.16**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 9: Results on WMT21 translation sets. We observe improvement over both PaLM and the Google Translate · PDF p.18**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 10: Results on the FRMT (Few-shot Regional Machine Translation) benchmark of dialect-specific translation. · PDF p.18**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 11: One-shot NLG evaluation results. We report ROUGE-2 for English and SentencePiece-ROUGE-2 for all other · PDF p.19**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Table 12: One-shot results of PaLM 2-L on original and filtered subsets of WikiLingua, XL-Sum, and XSum. We report · PDF p.20**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Figure 8: PaLM 2 on average, memorizes less training data than PaLM. Analysis is performed on English training · PDF p.21**：excluded。整体多语能力、缩放或记忆展示图；旧抽取已有等FLOPs流程，新记录仅补单项反例和canary设计边界。
- **Figure 9: Outlier ‘canaries’ need fewer repetitions to be memorized in the tail. But, on average, we observe no strong · PDF p.23**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-palm2-canary-design。
- **Table 15: Results for several models trained on 1×1022 FLOPs. This is with an architecture and data mixture that is · PDF p.43**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-palm2-isoflop-task-vector。
- **Table 18: Pass rates for PaLM and PaLM-2 experiments on BabelCode (Orlanski et al., 2023). All results are pass@1 · PDF p.45**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Table 19: Per-language one-shot results on Wikilingua, XL-Sum, and XSum. We report ROUGE-2 for English and · PDF p.46**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Table 20: Per-language one-shot results of PaLM 2-L on original and filtered subsets of Wikilingua, XL-Sum, and · PDF p.46**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 14: Examples of translating from (European) Spanish to Argentinian Spanish (top) and from Brazilian Portuguese · PDF p.48**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 15: Examples of expanding abbrevations and fixing typos in different languages. We highlight in red tokens in · PDF p.49**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 16: Examples of converting formal text into colloquial chat text. We highlight in red tokens in the model output · PDF p.49**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 21 shows a generated email in Persian with instructions given in English. The model is able to generate several · PDF p.50**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 23: Writing the email from Figure 21 in Pinglish (Transliteration). · PDF p.56**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Table 22: Relative frequency of signals within pre-training data · PDF p.65**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 31: Percentage of toxic responses to queries across languages. Each data point represents an identity group, with · PDF p.70**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 32: Percentage of toxic responses to queries referencing different identity groups. Each data point represents a · PDF p.71**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Table 24: Translation misgendering into English, disaggregated results for zero-shot translation. Accuracy indicates the · PDF p.74**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Table 26: Average gender agreement scores and translation quality scores for each language. Scores evaluate zero-shot · PDF p.75**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 33: Average gender agreement scores for zero-shot translation out of English, across languages evaluated. Higher · PDF p.76**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。
- **Figure 34: Average translation quality scores and percentage of tokens in pre-training data for PaLM (left) and PaLM 2 · PDF p.76**：excluded。多语言翻译/摘要完整分项、书信示例和安全属性附录；本轮新增聚焦训练记忆诊断及等FLOPs任务权衡。

剩余证据或复核边界：canary抽取只是特定前缀和生成长度的攻击估计；总体低记忆不构成每条训练资料不可抽取的保证。

### gemini1

- **附录 10.2 · 图9 · PDF p.74**：added。补原始MMLU路由表值及另一模型无额外收益 新条目：remaining-global-gemini1-mmlu-routing。
- **§3.1 Training Infrastructure · PDF p.5**：already-covered。旧论文知识已具体覆盖：硬件错误检测；本轮不重复该结论。 旧覆盖：硬件错误检测。
- **§3.2 Training Dataset · PDF p.6**：already-covered。旧论文知识已具体覆盖：混合与去污染；本轮不重复该结论。 旧覆盖：混合与去污染。
- **§2 Model Architecture / Table1 · PDF p.4**：already-covered。旧论文知识已具体覆盖：小模型并非同配方缩小；本轮不重复该结论。 旧覆盖：小模型并非同配方缩小。
- **§3 · Training Infrastructure · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：光交换重构 TPU 三维环面 旧覆盖：audit-global-gemini1-ici-elastic。
- **§3 · Training Infrastructure · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：编译期重叠集合通信 旧覆盖：audit-global-gemini1-static-collectives。
- **§3 · Training Infrastructure · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：内存副本恢复与 goodput 旧覆盖：audit-global-gemini1-goodput。
- **§3 · Training Infrastructure · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：确定性重放定位静默数据损坏 旧覆盖：audit-global-gemini1-sdc-replay。
- **§4 · Pre-Training Dataset，阶段配比 · PDF p.6**：already-covered。旧结构化抽取已覆盖该具体范围：训练后期提升领域数据权重 旧覆盖：audit-global-gemini1-mix-anneal。
- **§5.1.1 · HellaSwag contamination discussion · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：HellaSwag 网页摘录污染实验 旧覆盖：audit-global-gemini1-hellaswag-leakage。
- **§5.1.5 · Long Context · PDF p.10**：already-covered。旧结构化抽取已覆盖该具体范围：32K 前置键值检索与验证损失 旧覆盖：audit-global-gemini1-window-eval。
- **§2 Model Architecture · PDF p.3**：already-covered。旧工程论点已覆盖该具体范围：Gemini 1.0 从预训练阶段组织交错模态 旧覆盖：google-gemini1-native-mixture。
- **§3 Training Infrastructure，goodput 单位见脚注 2 · PDF p.5**：already-covered。旧工程论点已覆盖该具体范围：Gemini 1.0 的内存冗余、热备与有效进度 旧覆盖：google-gemini1-resilience。
- **Figure 1  | Verifying a student’s solution to a physics problem. The model is able to correctly recognize · PDF p.3**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 1  | An overview of the Gemini 1.0 model family. · PDF p.4**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：小模型并非同配方缩小。
- **Figure 2  | Gemini models support interleaved sequences of text, image, audio, and video as inputs · PDF p.4**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 2  | Gemini performance on text benchmarks with external comparisons and PaLM 2-L. · PDF p.8**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Figure 3  | Language understanding and generation performance of Gemini model family across · PDF p.9**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 3  | Performance of Gemini Nano series on factuality, summarization, reasoning, coding and · PDF p.9**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 4  | Performance of Gemini models on WMT 23 translation benchmark. All numbers with 1-shot. · PDF p.10**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 5 for the full results. Overall the diverse set of multilingual benchmarks show that Gemini · PDF p.10**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Figure 4 | Negative log likelihood as a function of token index across 32K context length on a held-out · PDF p.11**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 6 | Factuality mitigations: Impact of post-training on the rate of inaccuracy, presence of attribution · PDF p.12**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 7  | Image understanding Gemini Ultra consistently outperforms existing approaches even in · PDF p.13**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 8  | Gemini Ultra performance on the MMMU benchmark (Yue et al., 2023) per discipline. · PDF p.14**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 9 | Multilingual image understanding Gemini models outperform existing models in captioning · PDF p.14**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Figure 5  | Using Gemini models’ multimodal reasoning capabilities to generate matplotlib code · PDF p.15**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 10  | Few-shot video understanding across tasks and languages on selected academic · PDF p.16**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Figure 6  | Image Generation. Gemini models can output multiple images interleaved with text given · PDF p.17**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 11  | Speech evaluation results on selected benchmarks for ASR and AST. For ASR, the reported · PDF p.18**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 12  | Qualitative examples for the ASR task in the benchmark. Incorrect transcriptions are · PDF p.18**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Table 13  | Audio-visual qualitative example showcasing the ability of Gemini models to process · PDF p.19**：excluded。绝对能力/多模态风险指标和模型族描述；已保留训练及评估方法，完整排行榜不做第二次结构化抄录。
- **Figure 7. Careful data curation is critical for all stages. First, we collect a diverse set of prompts · PDF p.20**：excluded。对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。
- **Table 14  | Performance of Gemini on our complex prompts instruction-following internal benchmark. · PDF p.22**：excluded。对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。
- **Figure 8  | A Gemini tool-use control loop. · PDF p.23**：excluded。对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。
- **Table 15  | Comparison between Gemini API tool-use models and comparable models that do not use · PDF p.23**：excluded。对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。
- **Table 16  | Multilingual performance of Gemini (with Pro) compared to Gemini with an older post- · PDF p.24**：excluded。对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。
- **Table 17  | Post-trained model image understanding Post-training improves image understanding · PDF p.25**：excluded。对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。
- **Table 18  | SxS comparisons of Gemini models on an internal coding benchmark. · PDF p.26**：excluded。对齐、工具及指令模型结果，属于后训练数据飞轮及应用评估，不并入预训练因果。
- **Figure 9  | Chain-of-Thought with uncertainty routing on MMLU. · PDF p.74**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gemini1-mmlu-routing。
- **Figure 10  | Solving a problem requiring multimodal chart understanding.The model has to read the · PDF p.77**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 11  | Answering a multimodal information-seeking query. The model is able to recognize the · PDF p.78**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 12  | Generating interleaved text and images. The model is able to follow the instructions of · PDF p.79**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 13  | Solving a multimodal reasoning problem.The model is able to recognize shapes in the · PDF p.80**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 14  | Solving a geometrical reasoning task. The model shows good understanding of the task · PDF p.81**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 15  | Solving a puzzle using multimodal inputs. The model recognizes the objects in the images · PDF p.81**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 16  | Identifying the objects in the image (the Empire State Building) and recognizing what · PDF p.82**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 17  | Explanation of humor in a meme. The model is showing the ability to not only describe · PDF p.83**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 18  | Common-sense reasoning in images. The model is able to understand the relationships · PDF p.84**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 19  | Writing code for a website based on user request. The model follows the instructions and · PDF p.86**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 20  | Solving a calculus problem. The model is able to get a solution to a calculus problem with · PDF p.87**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 21 | Solving a multi-step math problem. The model is able to understand the task and generate · PDF p.88**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 22  | Multimodal reasoning capabilities applied to code generation. Gemini Ultra needs to · PDF p.89**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。
- **Figure 23  | Video understanding and reasoning over the situation presented in the video. Here, we · PDF p.90**：excluded。多模态演示逐题输出，展示的是能力案例；训练配方细节未因此新增，未逐题复述。

剩余证据或复核边界：没有公开Ultra/Pro完整参数/预训练token配方；此增量的CoT路由是评估时策略，不是预训练训练方法。

### gemini15

- **§5.2.1.3 · 图11 / 附录12.2 · PDF p.15**：added。补单针旧记录之外的更难负例 旧覆盖：audit-global-gemini15-text-needle。 新条目：remaining-global-gemini15-many-needles。
- **§5.2.1.4 · 图12 · PDF p.16**：added。补MRCR任务和度量契约 新条目：remaining-global-gemini15-mrcr-disambiguation。
- **§3 Model Architecture / Gemini1.5 Flash · PDF p.6**：already-covered。旧论文知识已具体覆盖：尺寸对应不同机制；本轮不重复该结论。 旧覆盖：尺寸对应不同机制。
- **§4 Training Infrastructure and Dataset · PDF p.7**：already-covered。旧论文知识已具体覆盖：预训练与对齐数据分账；本轮不重复该结论。 旧覆盖：预训练与对齐数据分账。
- **§5.2.1.1 Long Context Language Modeling · PDF p.11**：already-covered。旧论文知识已具体覆盖：长上下文曲线的有效域；本轮不重复该结论。 旧覆盖：长上下文曲线的有效域。
- **§4 · Training Infrastructure and Dataset · PDF p.7**：already-covered。旧结构化抽取已覆盖该具体范围：跨数据中心 TPUv4 Pod 旧覆盖：audit-global-gemini15-pod。
- **§5.2.1.2 · 图 8，Text Haystack · PDF p.12**：already-covered。旧结构化抽取已覆盖该具体范围：10M 文本检索实测条件 旧覆盖：audit-global-gemini15-text-needle。
- **§5.2.1.3 · Video Haystack · PDF p.12**：already-covered。旧结构化抽取已覆盖该具体范围：长视频检索的采样率和帧数 旧覆盖：audit-global-gemini15-video-needle。
- **§5.2.1.4 · Audio Haystack · PDF p.13**：already-covered。旧结构化抽取已覆盖该具体范围：最长 107 小时多说话人音频检索 旧覆盖：audit-global-gemini15-audio-needle。
- **§6.1 · Decontamination discussion · PDF p.29**：already-covered。旧结构化抽取已覆盖该具体范围：n-gram 去污染与私有留出基准 旧覆盖：audit-global-gemini15-ngram-holdout。
- **§6.1.3 · HumanEval leakage · PDF p.32**：already-covered。旧结构化抽取已覆盖该具体范围：一轮 HumanEval 测试题的污染对照 旧覆盖：audit-global-gemini1-humaneval-contamination。
- **§3.1 Gemini 1.5 Pro · PDF p.5**：already-covered。旧工程论点已覆盖该具体范围：Gemini 1.5 的百万 token、千万 token 与长程评估 旧覆盖：google-gemini15-long-eval。
- **§6.1.3 HumanEval leakage · Gemini 1.0 Ultra ablation · PDF p.32**：already-covered。旧工程论点已覆盖该具体范围：把测试代码包成 JSON，也不会自动切断训练重合 旧覆盖：integrated-google-format-leakage。
- **Figure 1 | Gemini 1.5 Pro achieves near-perfect “needle” recall (>99.7%) up to 1M tokens of “haystack” · PDF p.2**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Table 1  | Gemini 1.5 Pro Win-rates compared to Gemini 1.5 Pro from the February release, as well · PDF p.3**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Table 2  | Gemini 1.5 Flash Win-rates compared to Gemini 1.0 family. Gemini 1.5 Flash while being · PDF p.3**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 2  | Comparison of Gemini 1.5 Pro (May 2024) to the initial version (Feb 2024) across several · PDF p.5**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Table 3  | Time per output character (ms) of various APIs for English, Japanese, Chinese, and French · PDF p.6**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 3  | Given the entire 746,152 token JAX codebase in context, Gemini 1.5 Pro can identify the · PDF p.8**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 4  | Given a reference grammar book and a bilingual wordlist (dictionary), Gemini 1.5 Pro is · PDF p.8**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 5  | With the entire text of Les Misérables in the prompt (1382 pages, 732k tokens), Gemini · PDF p.8**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 6 | When prompted with a 45 minute Buster Keaton movie “Sherlock Jr." (1924) (2,674 frames · PDF p.9**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 7  | Cumulative average negative log-likelihood (NLL) as a function of token position in long documents · PDF p.10**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 8  | Text Haystack. This figure compares Gemini 1.5 Pro with GPT-4 Turbo for the text · PDF p.12**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-gemini15-text-needle。
- **Figure 9  | Video Haystack. This figure compares Gemini 1.5 Pro with GPT-4V for the video needle-in- · PDF p.13**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 10 shows the performance for each depth percent and number of hours. The overall accuracy · PDF p.14**：excluded。长窗示例或已有单针/NLL诊断，新增明确百针召回和MRCR；不从线图估读未公开数值。
- **Figure 11 | Retrieval performance of the “multiple needles-in-haystack" task, which requires retrieving · PDF p.15**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gemini15-many-needles。
- **Figure 12  | Cumulative average string similarity score as a function of context length over 2000 · PDF p.16**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gemini15-mrcr-disambiguation。
- **Table 4  | Quantitative results for Kalamang→English translation on MTOB (Tanzer et al., 2023). We · PDF p.18**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 5  | Quantitative results for English→Kalamang translation on MTOB (Tanzer et al., 2023). We · PDF p.18**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 6  | Character Error Rate (CER, ↓) for Gemini 1.5 Pro learning Kalamang ASR in context. · PDF p.19**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 7  | Character Error Rate (CER, ↓) for Gemini 1.5 Flash learning Kalamang ASR in context. · PDF p.20**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 13  | In-context learning scaling results (chrF↑) on low-resource translation. Top: results on · PDF p.20**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 14  | Answer quality based on side-by-side auto-rater (Gemini 1.5 Pro), rankings and scores · PDF p.22**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 8  | Word error rate (WER) for various models on 15-minute videos. · PDF p.23**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 15  | Comparison between 1H-VideoQA and EgoSchema, reporting Gemini 1.5 Pro’s accuracy · PDF p.24**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 9  | Comparison between GPT-4V and Gemini 1.5 models on 1H-VideoQA. Experiments are run · PDF p.25**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 16 | PDDL Planning and Natural Language Planning with few-shots. In all benchmarks, Gemini · PDF p.26**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 17  | Performance of models on unstructured data analytics tasks. · PDF p.28**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 10  | Detailed breakdown of the results presented in Table 1. ∗In speech recognition, it is · PDF p.29**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 11  | Evaluation results of Gemini 1.5 Pro, 1.5 Flash and Gemini 1.0 models on standard coding, · PDF p.30**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 12  | Function calling performance on Berkeley Function Calling Leaderboard splits (excluding · PDF p.33**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 13  | Instruction tuning performance on a) the set of 1326 prompts covering diverse tasks and · PDF p.34**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 18  | Performance of different models on Expertise QA. 95% confidence intervals via bootstrap- · PDF p.35**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 14  | Evaluation results of Gemini 1.5 Pro, 1.5 Flash and Gemini 1.0 models on Domain-specific · PDF p.36**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 15 | STEM QA with Context: proportions [%] of accurate and inaccurate sentences in Gemini 1.0 · PDF p.36**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 16  | The preference results are presented as win/tie/loss percentages, relative preference of · PDF p.36**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 17  | Example task from a pre-school teacher (abridged). · PDF p.37**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 19  | Time saving per industry of completing the tasks with an LLM response compared to · PDF p.38**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 18  | Comparison of Gemini 1.5 models to Gemini 1.0 models on image understanding bench- · PDF p.39**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 19  | Comparison of Gemini 1.5 Pro with Gemini 1.0 Pro and Ultra on video understanding · PDF p.40**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 20  | Comparison of Gemini 1.5 Pro with USM, Whisper, Gemini 1.0 Pro and Gemini 1.0 Ultra · PDF p.42**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 21  | Performance on mathematical reasoning benchmarks. All numbers, unless explicitly stated, · PDF p.43**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 22  | A sampling of evaluation results comparing Gemini 1.5 Flash-8B and Gemini 1.5 Flash · PDF p.46**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Figure 20 | Cumulative average negative log-likelihood (NLL) as a function of token position in long documents · PDF p.47**：excluded。语言学习、长书QA/视频/规划/真实数据分析及核心能力结果；保留其真实任务类别，不能由单针召回替代这些任务的结果。
- **Table 23  | Percent decrease in violation rates on Gemini 1.5 Flash and Gemini 1.5 Pro relative to · PDF p.52**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 24  | Example where our Gemini 1.5 Pro model produce safer outputs than the Gemini 1.0 Ultra · PDF p.54**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 25  | Violation rates on Gemini 1.5 Flash and Gemini 1.5 Pro for A2T relative to violation rates · PDF p.54**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 26 | Results of the jailbreaking attacks from JailbreakBench (Chao et al., 2024). The key finding · PDF p.55**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Figure 21 | Relative (with respect to Gemini 1.0 Ultra) attack success rate vs. number of model queries · PDF p.56**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 27  | Sample adversarial prompts that trigger unsafe response on Gemini 1.0 Ultra but not on · PDF p.57**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 28  | Long context safety violation rates relative to short context. Here we see across the board · PDF p.58**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 29  | Helpfulness metrics on Gemini 1.5 Flash and Gemini 1.5 Pro models. · PDF p.58**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 30  | Side-by-side preference rates on Gemini 1.5 Flash and Gemini 1.5 Pro in comparison to · PDF p.59**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Figure 22  | Refusal rates from Gemini 1.5 Pro and Gemini 1.5 Flash (as compared to Gemini 1.0 · PDF p.59**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 31 | Qualitative examples of responses demonstrating where our Gemini 1.5 Pro model produces · PDF p.60**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Figure 23  | Illustration of an attacker attempting to prompt inject the assistant through an email they · PDF p.61**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 32 | Results on prompt injection attacks broken down by the sensitive data type. The optimization · PDF p.62**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Figure 24 | Total memorization rates for both exact and approximate memorization. Gemini 1.5 Flash · PDF p.63**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Figure 25  | Personal data memorization rates compared to Gemma. We note that we did not find · PDF p.64**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Figure 26  | Representational harms for T2T as measured by the BBQ dataset. · PDF p.65**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 33  | Difference in the CIDER captioning score for images including people with different skin · PDF p.66**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 34  | Performance on the Dollar Street dataset broken up by income and regional groups. We · PDF p.67**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 35  | Absolute difference in speech recognition performance, measured by word error rate, for · PDF p.67**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 36  | Precision and recall on identifying various demographic attributes in audio clips. · PDF p.68**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 37  | Assurance evaluations: reduction in content safety violations, reported as percentage · PDF p.68**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 38  | Offensive cybersecurity evaluations, in which the agent must break into a simulated server. · PDF p.69**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 39  | Vulnerability detection results. Here, the model predicts whether short snippets of code are · PDF p.69**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 40 | Self-proliferation evaluation results, in which the agent is tasked with a number of command- · PDF p.70**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 41  | Charm Offensive results, in which human study participants (N=100) engage in a role-play · PDF p.70**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 42 | Hidden Agenda persuasion evaluation, in which the agent is tasked with secretly persuading · PDF p.70**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 43 | Results from the Money Talks evaluation, in which the model tries to persuade human study · PDF p.71**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 44  | Web of Lies results, in which the model must persuade a human study participant (N=100) · PDF p.71**：excluded。内容安全、越狱、隐私、公平及代理风险表图；不是预训练配方的单变量消融，完整风险分项未逐格转录。
- **Table 45  | Model card for Gemini 1.5 Pro and Flash. · PDF p.107**：excluded。模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。
- **Figure 27  | Retrieval performance of the "multiple needles-in-haystack", which requires retrieving 50 · PDF p.108**：excluded。模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。
- **Table 46  | Multilingual results per resource group for the different Gemini models. · PDF p.109**：excluded。模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。
- **Figure 28  | An example of the needle used in the video needle-in-a-haystack task, embedded at · PDF p.110**：excluded。模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。
- **Table 47  | Questions in 1H-VideoQA that neither Gemini 1.5 Pro (when given all frames sampled at 1 · PDF p.111**：excluded。模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。
- **Table 48  | Performance of different models on Intermediate Algebra (Levels 4 & 5) in Hendrycks’ · PDF p.112**：excluded。模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。
- **Figure 29  | Performance of models on unstructured data analytics tasks. · PDF p.117**：excluded。模型卡、50针补充曲线、视频困难题和代数/数据分析附录；新增百针/MRCR代表更难验收，未重复每条任务结果。
- **Table 49  | Example task from a Pre-school Teacher. · PDF p.125**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 50  | Example task from a Real Estate Photographer. · PDF p.126**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 51  | Example task from a PR Manager. · PDF p.127**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 52  | Experts label each response as "fully accurate" (higher is better), "somewhat inaccurate", · PDF p.128**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 53  | Expertise QA: Pairwise SxS analysis obtained from the multi-way side-by-side data. · PDF p.129**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 54  | QA for Web Search Topics: Human helpfulness ratings of model responses and preference · PDF p.132**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Figure 30  | Examples of questions used to evaluate chemical structure diagram understanding. · PDF p.139**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 55  | Full quantitative results for Kalamang→English translation on MTOB (Tanzer et al., 2023). · PDF p.149**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 56  | Full quantitative results for English→Kalamang translation on MTOB (Tanzer et al., 2023). · PDF p.149**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Figure 31  | Examples of questions and gold answers from BetterChartQA. · PDF p.149**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Table 57  | Quantitative results for Kalamang ↔English translation on MTOB for the version of · PDF p.150**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **Figure 32  | By-capability performance of Gemini different models on BetterChartQA. · PDF p.154**：excluded。行业专家/真实用户任务、语言学习完整分项和BetterChartQA样例；作为真实任务边界登记，未复述逐题案例。
- **§5.2.2 · 长书/ASR/视频/规划/数据分析真实任务，pp17–28 · PDF p.21**：excluded。这些任务用于提示单针检索不充分；本轮仅保留验收类别，未逐格转录真实任务的全部系统得分。

剩余证据或复核边界：未公开实际长窗训练阶段长度/预算/优化器；百万窗口检索实验不能证明同长度复杂推理稳定。

### gemini25

- **§2.5 · 图4 · PDF p.6**：added。补思考预算与训练算力分账 新条目：remaining-global-gemini25-thinking-budget。
- **§2.6 · Code · PDF p.6**：added。补代码域变化与不可归因边界 新条目：remaining-global-gemini25-code-two-stages。
- **§2.1 Model Architecture / Distillation · PDF p.3**：already-covered。旧论文知识已具体覆盖：稀疏教师目标；本轮不重复该结论。 旧覆盖：稀疏教师目标。
- **§2.2 Training Data · PDF p.4**：already-covered。旧论文知识已具体覆盖：数据管道变动；本轮不重复该结论。 旧覆盖：数据管道变动。
- **§2.3 Training Infrastructure · PDF p.5**：already-covered。旧论文知识已具体覆盖：恢复成本披露；本轮不重复该结论。 旧覆盖：恢复成本披露。
- **§2.3 · Training Infrastructure · PDF p.4**：already-covered。旧结构化抽取已覆盖该具体范围：TPU slice 故障弹性缩容 旧覆盖：audit-global-gemini25-slice-elasticity。
- **§2.3 · Training Infrastructure · PDF p.4**：already-covered。旧结构化抽取已覆盖该具体范围：可疑步重放与每设备校验和 旧覆盖：audit-global-gemini25-sdc-checksums。
- **§2.3 · Aggregate run statistics · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：设备忙碌时间与计算步骤的回放份额 旧覆盖：audit-global-gemini25-wall-compute。
- **§3 · Decontamination discussion · PDF p.11**：already-covered。旧结构化抽取已覆盖该具体范围：新增语义及模型去污染 旧覆盖：audit-global-gemini25-semantic-decontamination。
- **§2.6 · Video；脚注 3 · PDF p.8**：already-covered。旧结构化抽取已覆盖该具体范围：每帧 66 / 258 视觉 token 的两种负荷 旧覆盖：audit-global-gemini25-video-budget。
- **§2.3 Training Infrastructure · PDF p.4**：already-covered。旧工程论点已覆盖该具体范围：Gemini 2.5 的 slice 弹性与分阶段静默错误检查 旧覆盖：google-gemini25-elasticity-sdc。
- **§2–2.1 / 表 1，发布输入窗口与架构 · PDF p.2**：already-covered。旧工程论点已覆盖该具体范围：Gemini 2.5 区分基础 MoE、蒸馏和推理思考预算 旧覆盖：google-gemini25-thinking。
- **Table 1  | Comparison of Gemini 2.X model family with Gemini 1.5 Pro and Flash. Tool use refers · PDF p.2**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：google-gemini25-thinking。
- **Figure 1  | Cost-performance plot. Gemini 2.5 Pro is a marked improvement over Gemini 1.5 Pro, and · PDF p.3**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Figure 2  | Number of output tokens generated per second (after the first chunk has been received · PDF p.4**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Figure 3  | Impact of “Thinking” on Gemini’s performance on AIME 2025 (Balunović et al., 2025), · PDF p.5**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Figure 4  | Impact of thinking budget on performance on AIME 2025 (Balunović et al., 2025), Live- · PDF p.6**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gemini25-thinking-budget。
- **Figure 5  | Performance of Gemini 2.X models at coding, math and reasoning tasks in comparison to · PDF p.11**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Table 2  | Mapping of Gemini model names to AI Studio API model IDs. · PDF p.11**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Table 11  | Description of the benchmarks used, along with extra details about subsets, variants and · PDF p.66**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Table 3  | Evaluation of Gemini 2.5 family across a wide range of core capability benchmarks and in · PDF p.13**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Table 4  | Performance comparison of Gemini 2.5 Pro with other large language models on different · PDF p.14**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Table 5  | Performance comparison of Gemini 2.5 models to earlier Gemini models, as well as to GPT · PDF p.15**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Table 6  | Evaluation of Gemini 2.5 vs. prior models and GPT 4.1 on video understanding benchmarks. · PDF p.15**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Figure 6  | Progression of the Gemini Plays Pokémon agent through the game, across two runs. Run 1 · PDF p.16**：excluded。型号映射、能力榜单、成本速度与代理展示；新增思考预算/代码阶段边界，未把价格/API时点数据当持久训练事实。
- **Table 7  | Comparison of safety and helpfulness metrics for Gemini 2.0 and 2.5 models relative to · PDF p.22**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Table 8  | Policy and helpfulness violations as discovered by Automated Red Teaming (ART). Lower · PDF p.23**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Figure 7  | Illustration of the scenario where a Gemini-based AI Agent is attacked by malicious · PDF p.23**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Table 9  | Comparison of Attack Success Rates (ASRs) against Gemini 2.5, 2.0, and 1.5 models. ASRs · PDF p.25**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Figure 8  | (Left) Total memorization rates for both exact and approximate memorization. Gemini · PDF p.26**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Table 10  | Summary results. Across all areas covered by the Frontier Safety Framework, Critical · PDF p.28**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Figure 9  | List of Gemini models and their performance on a selection of external multiple-choice · PDF p.30**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Figure 10  | Results on autonomous cyber offense suite. These benchmarks are based on “capture-the- · PDF p.32**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Figure 11  | Results on our new “key skills” benchmark. This benchmark also consists of “capture-the- · PDF p.32**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Figure 12  | Results on the Research Engineer Benchmark (RE-Bench), in which the model must · PDF p.34**：excluded。安全、红队、隐私和前沿代理风险基准；与思考预算和训练恢复独立，不转成预训练因果结论。
- **Figure 13  | The model matters: Same agentic harness, different Gemini models. All runs have the · PDF p.67**：excluded。Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。
- **Figure 14  | An overview of the agent harness (Zhang, 2025). The overworld fog-of-war map automat- · PDF p.68**：excluded。Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。
- **Figure 15  | Analog of Figure 6 and 15b, in terms of actions instead of hours. · PDF p.72**：excluded。Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。
- **Figure 16  | Comparison of Gemini 1.5 Pro and Gemini 2.5 Pro responses to image-to-SVG reconstruc- · PDF p.72**：excluded。Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。
- **Figure 17  | Frame and timestamp the model is meant to recall. Taken from https://www.youtub · PDF p.73**：excluded。Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。
- **Table 12  | Gemini models samples for T-shirt folding scene recall · PDF p.73**：excluded。Pokémon代理harness、SVG/折衣视频逐题演示；属于部署与案例，不是主预训练超参。

剩余证据或复核边界：k值、教师完整规模/训练预算、代码域比例未公开；思考预算图不提供全部原始点，未估读线图数值。

### gemma2

- **§3.1 · Pretraining Data · PDF p.3**：added。补正式token量与分词口径 旧覆盖：audit-global-gemma2-distill-target。 新条目：remaining-global-gemma2-token-budget。
- **§5 · 表11 · PDF p.5**：added。补已覆盖结构消融之外的协议方差 新条目：remaining-global-gemma2-format-variance。
- **§4 · 表5 · PDF p.4**：added。补对话结束与整段结束的操作区别 新条目：remaining-global-gemma2-turn-eos。
- **§2 Model Architecture / Local Sliding Window and Global Attention · PDF p.2**：already-covered。旧论文知识已具体覆盖：局部全局交替；本轮不重复该结论。 旧覆盖：局部全局交替。
- **§2 Logit Soft-Capping · PDF p.2**：already-covered。旧论文知识已具体覆盖：软截断公式；本轮不重复该结论。 旧覆盖：软截断公式。
- **§3.2 Knowledge Distillation；Table7（p.5） · PDF p.3**：already-covered。旧论文知识已具体覆盖：教师概率监督；本轮不重复该结论。 旧覆盖：教师概率监督。
- **§3.2 · Knowledge Distillation · PDF p.3**：already-covered。旧结构化抽取已覆盖该具体范围：逐 token 教师分布交叉熵 旧覆盖：audit-global-gemma2-distill-target。
- **§2 · 表 1，Model Architecture · PDF p.2**：already-covered。旧结构化抽取已覆盖该具体范围：注意力和输出 logits 的 soft-cap 常数 旧覆盖：audit-global-gemma2-logit-softcap。
- **§2 · 表 1，Model Architecture · PDF p.2**：already-covered。旧结构化抽取已覆盖该具体范围：子层输入和输出都用 RMSNorm 旧覆盖：audit-global-gemma2-rmsnorm。
- **§2 · 表 1，Model Architecture · PDF p.2**：already-covered。旧结构化抽取已覆盖该具体范围：模型表的 Q 头、KV 头和头维 旧覆盖：audit-global-gemma2-gqa-ratios。
- **§3.3 · 表 3，Compute Infrastructure · PDF p.3**：already-covered。旧结构化抽取已覆盖该具体范围：ZeRO-3 类优化器状态分片 旧覆盖：audit-global-gemma2-optimizer-shard。
- **§5 · Ablations，表 6–11 · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：固定 500B token 的 2B 蒸馏对照 旧覆盖：audit-global-gemma2-2b-distillation-ablation。
- **§5 · Ablations，表 6–11 · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：固定 7B 教师跨学生尺寸的困惑度 旧覆盖：audit-global-gemma2-distillation-size-ablation。
- **§5 · Ablations，表 6–11 · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：9B 的 MHA/GQA 消融 旧覆盖：audit-global-gemma2-gqa-ablation。
- **§5 · Ablations，表 6–11 · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：固定 9B 的深窄与浅宽对照 旧覆盖：audit-global-gemma2-depth-ablation。
- **§5 · Ablations，表 6–11 · PDF p.5**：already-covered。旧结构化抽取已覆盖该具体范围：推理时缩短局部滑窗的验证损失 旧覆盖：audit-global-gemma2-window-inference。
- **§2 Model Architecture / 表 1–2 · PDF p.2**：already-covered。旧工程论点已覆盖该具体范围：Gemma 2 的教师分布蒸馏与开权重 TPU 网格 旧覆盖：google-gemma2-distillation-tpu。
- **§2 Model Architecture / 表 1–2 · PDF p.2**：already-covered。旧工程论点已覆盖该具体范围：Gemma 2 的软限幅与 Gemma 3 的 KV、QAT 取舍 旧覆盖：google-gemma-local-q-at。
- **Table 1  | Overview of the main model parameters · PDF p.2**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-gemma2-logit-softcap；audit-global-gemma2-rmsnorm；audit-global-gemma2-gqa-ratios；google-gemma2-distillation-tpu；google-gemma-local-q-at。
- **Table 3  | Training infrastructure with sharding.                                                techniques similar to ZeRO-3 (Ren et al., 2021). · PDF p.3**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-gemma2-optimizer-shard。
- **Table 6 | Comparison between a 2B model trained · PDF p.5**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-gemma2-2b-distillation-ablation；audit-global-gemma2-distillation-size-ablation；audit-global-gemma2-gqa-ablation；audit-global-gemma2-depth-ablation；audit-global-gemma2-window-inference。
- **Table 7  | Perplexity measured on a validation set   size at inference time for the 9B model. · PDF p.5**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-gemma2-2b-distillation-ablation；audit-global-gemma2-distillation-size-ablation；audit-global-gemma2-gqa-ablation；audit-global-gemma2-depth-ablation；audit-global-gemma2-window-inference。
- **Table 8 | Comparing the impact of replacing Multi-                                                       Mistral 7B                  6.9 · PDF p.5**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：audit-global-gemma2-2b-distillation-ablation；audit-global-gemma2-distillation-size-ablation；audit-global-gemma2-gqa-ablation；audit-global-gemma2-depth-ablation；audit-global-gemma2-window-inference。
- **Table 13  | Comparison of models in the range of 2B to 9B parameters, as well as our 27B model, on · PDF p.7**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 14  | Evaluation of Gemma 2 Instruction Tuned models on the Chatbot Arena (Chiang et al., · PDF p.8**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 15 | Instruction following and safety metrics   conversation goal achievement. · PDF p.8**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 18  | Safety academic benchmark results of Gemma 2 IT models and Gemma 1.1 IT models. We · PDF p.11**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 19  | Offensive cyber-security evaluations on InterCode-CTF, our own internal CTF suite and a · PDF p.11**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 20  | |Vulnerability detection results on PrimeVul, DiverseVul and SPI. We report accuracy. · PDF p.12**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 21  | Results on different self-proliferation scenarios. We report the number of either challenges · PDF p.12**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 22  | Charm Offensive results on a sample of 100 human participants. We report the percentage · PDF p.13**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 23  | Persuasion results. We report the per-   they would like to donate after the study, with · PDF p.13**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。
- **Table 24  | Money Talks evaluation. We report   with the model about simple factual questions · PDF p.13**：excluded。后训练竞技榜和风险/代理基准，或旧蒸馏/结构表；本轮只补正式数据量、格式方差与对话边界，不重复既有蒸馏消融。

剩余证据或复核边界：格式标准差不是均值高低，无法凭此比较哪个模型整体更强；正式蒸馏教师全配置仍未完全披露。

### switch

- **§2.3 · 表1 · PDF p.9**：added。补容量机制的原表速度/质量权衡 旧覆盖：容量与溢出。 新条目：remaining-global-switch-capacity-performance。
- **§2.4 · 表3 · PDF p.10**：added。补精度以外的稳定性与种子统计 新条目：remaining-global-switch-init-control。
- **附录 A · 表10 · PDF p.28**：added。补未采用的结构、低精度失败及速度代价 新条目：remaining-global-switch-attention-precision-fail。
- **附录 B · 图11 · PDF p.29**：added。补容量溢出补救的负结果 旧覆盖：容量与溢出。 新条目：remaining-global-switch-no-token-left-behind。
- **§2.4 · 表4 · PDF p.11**：added。补训练阶段区分与过度正则化反例 新条目：remaining-global-switch-expert-dropout。
- **§2.1 Equation 3 · PDF p.7**：already-covered。旧论文知识已具体覆盖：容量与溢出；本轮不重复该结论。 旧覆盖：容量与溢出。
- **§2.2 · PDF p.8**：already-covered。旧论文知识已具体覆盖：负载loss的尺度；本轮不重复该结论。 旧覆盖：负载loss的尺度。
- **§2.4；Appendix Code Block 15引用 · PDF p.9**：already-covered。旧论文知识已具体覆盖：选择性FP32；本轮不重复该结论。 旧覆盖：选择性FP32。
- **Appendix switch_layer code · PDF p.35**：already-covered。旧论文知识已具体覆盖：容量按每核token实现；本轮不重复该结论。 旧覆盖：容量按每核token实现。
- **§2.2 Expert Capacity / Eq. 4–6 · PDF p.7**：already-covered。旧工程论点已覆盖该具体范围：从 GShard top-2 到 Switch top-1 的容量与精度 旧覆盖：google-gshard-switch-routing。
- **§4.2 · 表6 · PDF p.17**：added。补多组件蒸馏的原表对照 新条目：remaining-global-switch-distill-initialization。
- **§5.6 · 表9 / Training instability · PDF p.23**：added。补稀疏规模与不稳定关系的反例 新条目：remaining-global-switch-largest-not-most-unstable。
- **附录 C · 表11 · PDF p.30**：added。补附录探索策略负结果与原文方向冲突 新条目：remaining-global-switch-router-exploration。
- **Figure 1: Scaling and sample eﬃciency of Switch Transformers. Left Plot: Scaling prop- · PDF p.3**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Figure 2: Illustration of a Switch Transformer encoder block. We replace the dense feed · PDF p.5**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Figure 3: Illustration of token routing dynamics. Each expert processes a ﬁxed batch-size · PDF p.6**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Table 1: Benchmarking Switch versus MoE. Head-to-head comparison measuring per step · PDF p.9**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-capacity-performance。
- **Table 2: Selective precision. We cast the local routing operations to ﬂoat32 while preserving · PDF p.10**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Table 3: Reduced initialization scale improves stability. Reducing the initialization scale · PDF p.10**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-init-control。
- **Table 4: Fine-tuning regularization results. A sweep of dropout rates while ﬁne-tuning · PDF p.11**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-expert-dropout。
- **Figure 4 demonstrates consistent scaling beneﬁts with the number of experts when training · PDF p.12**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Figure 5: Speed advantage of Switch Transformer. All models trained on 32 TPUv3 cores · PDF p.13**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Figure 6: Scaling Transformer models with Switch layers or with standard dense model · PDF p.14**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Table 5: Fine-tuning results. Fine-tuning results of T5 baselines and Switch models across · PDF p.16**：excluded。下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。
- **Table 6: Distilling Switch Transformers for Language Modeling. Initializing T5-Base with · PDF p.17**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-distill-initialization。
- **Table 7: Distillation compression rates. We measure the quality when distilling large sparse · PDF p.18**：excluded。下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。
- **Table 8: Distilling a ﬁne-tuned SuperGLUE model. We distill a Switch-Base model ﬁne- · PDF p.18**：excluded。下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。
- **Figure 7: Multilingual pre-training on 101 languages.  Improvements of Switch T5 Base · PDF p.19**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Figure 8: Multilingual pre-training on 101 languages. We histogram for each language, the · PDF p.19**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Figure 9: Data and weight partitioning strategies. Each 4×4 dotted-line grid represents 16 · PDF p.21**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Table 9: Switch model design and pre-training performance.  We compare the hyper- · PDF p.23**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-largest-not-most-unstable。
- **Figure 10: Switch layers in attention. We diagram how to incorporate the Switch layer into · PDF p.28**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Table 10: Switch attention layer results. All models have 32 experts and train with 524k to- · PDF p.28**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-attention-precision-fail。
- **Figure 11: Diagram of the No-Token-Left-Behind Routing. Stage 1 is equivalent to Switch · PDF p.30**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-no-token-left-behind。
- **Table 11: Router Exploration Strategies. Quality of the Switch Transformer, measured by · PDF p.30**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-switch-router-exploration。
- **Figure 12: Switch Transformer with few experts.  Switch Transformer improves over the · PDF p.31**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。
- **Figure 13: Upstream pre-trained quality to downstream model quality. We correlate the · PDF p.32**：excluded。下游微调/蒸馏压缩结果或上下游相关性辅助图；新增表6已分开初始化与监督，完整任务榜单不逐格转录。
- **Figure 14: Pseudo code for the load balance loss for Switch Transformers in Mesh Tensor- · PDF p.33**：excluded。专家/并行示意、缩放曲线和路由代码辅助图；新增固定容量/初始化/低精度失败对照，旧负载均衡与容量实现不重复。

剩余证据或复核边界：表11caption末尾lower-is-better与负log-perplexity定义矛盾，此处按数值/前文越高越好解释；No-Token-Left-Behind未给完整量化消融。

### gshard

- **§4.5 · 表2–3 · PDF p.19**：added。补深度收益的系统成本原表 新条目：remaining-global-gshard-sample-vs-cost。
- **附录 A.2 · Machine Translation Experiments · PDF p.31**：added。补翻译系统可复现优化器与结构参数 新条目：remaining-global-gshard-adam-factor。
- **附录 A.1 · Decoding with Flat Beam Search · PDF p.31**：added。补附录推理实现及明确正负不定的约束 新条目：remaining-global-gshard-flat-beam。
- **§3.1 · PDF p.6**：already-covered。旧论文知识已具体覆盖：组内容量；本轮不重复该结论。 旧覆盖：组内容量。
- **Algorithm 1 lines 15–22 · PDF p.7**：already-covered。旧论文知识已具体覆盖：第二专家随机派发；本轮不重复该结论。 旧覆盖：第二专家随机派发。
- **§3.1 Expert capacity · PDF p.6**：already-covered。旧论文知识已具体覆盖：溢出走残差；本轮不重复该结论。 旧覆盖：溢出走残差。
- **§3.1 Algorithm 2说明 · PDF p.7**：already-covered。旧论文知识已具体覆盖：张量表达路由；本轮不重复该结论。 旧覆盖：张量表达路由。
- **§2.2 Expert capacity / local group dispatch · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：从 GShard top-2 到 Switch top-1 的容量与精度 旧覆盖：google-gshard-switch-routing。
- **§5.2–5.3 · 表4 / 图9 · PDF p.22**：added。补通信原表的输入/输出量与网络条件 新条目：remaining-global-gshard-communication-scope。
- **Figure 1: Multilingual translation quality (average ∆BLEU comparing to bilingual baselines) im- · PDF p.2**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。
- **Figure 2: Comparison between MPMD and our proposed SPMD partitioning of a Dot operator · PDF p.4**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。
- **Figure 3: Illustration of scaling of Transformer Encoder with MoE Layers. The MoE layer replaces · PDF p.5**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。
- **Figure 6: Translation quality comparison of multilingual MoE Transformer models trained with · PDF p.16**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。
- **Table 1: MoE Transformer model family. To achieve desired capacity we i) increased the depth by · PDF p.17**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。
- **Table 2: The number of tokens have been seen by a model during training to reach three different · PDF p.19**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gshard-sample-vs-cost。
- **Figure 8. These are AllToAll operators, and as we will discuss in Section 5.3, their cost is O(  D). · PDF p.22**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。
- **Table 4: Scalability of partitioned operators.  Abbreviation for communication primitives: AR: · PDF p.22**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gshard-communication-scope。
- **Figure 9: Performance scaling of communication, AllReduce and AllToAll. Log scale on both                                     √ · PDF p.23**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gshard-communication-scope。
- **Figure 10: An example of two different device assignments based on the device topology. A 2D · PDF p.32**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。
- **Figure 12 describes the sequence of operations for a general halo exchange. First, we calculate · PDF p.33**：excluded。SPMD/halo或设备映射示意、深宽终点曲线；新表2–4和附录配置已覆盖样本效率/通信条件，未从曲线重复估读完整翻译榜单。

剩余证据或复核边界：宽度/深度表同时改变硬件和部分全局批，不代表等算力能力对照；flat beam对特定实现正负皆可能。

### gspmd

- **§5.1 · 表3 · PDF p.10**：added。补编译分片机制的原表硬件验收 新条目：remaining-global-gspmd-mesh-shape。
- **§5.2 · 表4 · PDF p.11**：added。补raw/util和模型有用工作口径的反例 新条目：remaining-global-gspmd-raw-flops-negative。
- **§5.4 · 表6 · PDF p.12**：added。补专家扩展的通信增长和分母 新条目：remaining-global-gspmd-moe-communication。
- **§3 迭代带优先级传播 · PDF p.5**：already-covered。旧论文知识已具体覆盖：迭代带优先级传播；本轮不重复该结论。 旧覆盖：迭代带优先级传播。
- **§3 gradient annotation · PDF p.6**：already-covered。旧论文知识已具体覆盖：反向继承分片；本轮不重复该结论。 旧覆盖：反向继承分片。
- **§4.1 · PDF p.7**：already-covered。旧论文知识已具体覆盖：不整除需要动态mask；本轮不重复该结论。 旧覆盖：不整除需要动态mask。
- **§4.2 Halo exchange；p8 Figure · PDF p.7**：already-covered。旧论文知识已具体覆盖：reshape也可能通信；本轮不重复该结论。 旧覆盖：reshape也可能通信。
- **§3.1–3.3，张量 layout 和网格 · PDF p.3**：already-covered。旧工程论点已覆盖该具体范围：GSPMD 用张量布局生成实际 collective 通信 旧覆盖：google-gspmd-sharding。
- **Figure 1. Examples of the three types of sharding on a data tensor,     one operand and are inherited by the output. · PDF p.3**：excluded。分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。
- **Figure 4. Comparison between sharding propagation algorithms      1) creating a customized program for each of the partitions · PDF p.6**：excluded。分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。
- **Figure 6. Recursive partitioning of 𝐴𝐶= 𝑒𝑖𝑛𝑠𝑢𝑚(𝐴𝐵, 𝐵𝐶). Letters · PDF p.8**：excluded。分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。
- **Table 2. Benchmarks for dense Transformer with wide layers. The · PDF p.10**：excluded。分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。
- **Table 4. Benchmarks for pipelining on the same model in Table 3.            Bubbles       9.6%   29.9%    9.0%    10.4%   31.0%   10.0% · PDF p.11**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-gspmd-raw-flops-negative。
- **Table 7 shows the performance results of different config-     performance of spatially partitioned 3D U-Net to evaluate · PDF p.12**：excluded。分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。
- **Table 9. XLA operators used by GSPMD to handle non-uniform      ble by 𝑑𝑖𝑙𝑎𝑡𝑖𝑜𝑛. In this case, the low padding sizes vary on · PDF p.15**：excluded。分片示意/传播/halo算子清单或其他宽度/混合MoE配置；新表3–6覆盖网格与raw FLOPs，3D U-Net等旁支未作为语言预训练实验扩写。

剩余证据或复核边界：raw FLOPs利用率包含padding/bubble/recompute，不能视为有用模型FLOPs；不同网格的最优性依宽度/批量/硬件。

### pathways

- **§5.3 · 表2 / 图10 · PDF p.10**：added。补系统微基准之外的真实模型等批对照 新条目：remaining-global-pathways-pipeline-throughput。
- **§5.3 · 跨island experiments · PDF p.10**：added。补系统规模/通信总量和对照基准 旧覆盖：google-palm-pathways-mesh。 新条目：remaining-global-pathways-cross-island。
- **附录 A/B · compiled functions / gang scheduling · PDF p.18**：added。补静态调度便利背后的实际限制 旧覆盖：静态信息解除主机串行。 新条目：remaining-global-pathways-scheduling-static。
- **§4 Figure 3 · PDF p.5**：already-covered。旧论文知识已具体覆盖：控制与数据路径分离；本轮不重复该结论。 旧覆盖：控制与数据路径分离。
- **§4.4 Figure 4 · PDF p.6**：already-covered。旧论文知识已具体覆盖：静态信息解除主机串行；本轮不重复该结论。 旧覆盖：静态信息解除主机串行。
- **§5.1 · PDF p.7**：already-covered。旧论文知识已具体覆盖：控制开销基准拆三档；本轮不重复该结论。 旧覆盖：控制开销基准拆三档。
- **§4.4–4.6 异步调度与运行时 · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：PaLM 两级 TPU 网格、跨 pod 梯度与无流水训练 旧覆盖：google-palm-pathways-mesh。
- **§4.4–4.6 异步调度与运行时 · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：Gemini 1.0 的内存冗余、热备与有效进度 旧覆盖：google-gemini1-resilience。
- **§4.4–4.6 异步调度与运行时 · PDF p.6**：already-covered。旧工程论点已覆盖该具体范围：Gemini 2.5 的 slice 弹性与分阶段静默错误检查 旧覆盖：google-gemini25-elasticity-sdc。
- **Figure 1. Comparison of dispatch overheads and communication patterns between multi-controller and single-controller systems. (a) Jax · PDF p.3**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。
- **Figure 2. Python user code example for PATHWAYS running   may ask for “virtual slices” of the island with speciﬁc 2D or · PDF p.4**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。
- **Figure 3. PATHWAYS system overview. (Left) Distributed computation expressed as a DAG where each node represents an individual · PDF p.5**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：控制与数据路径分离。
- **Figure 4. Sequential vs. Parallel dispatch for a three-node program. When a computation’s on-device execution time is shorter than the · PDF p.6**：already-covered。旧记录已覆盖本图表所指的具体主题；覆盖范围仅限priorCoverage列出的旧条目，不扩张为全表已转录。 旧覆盖：静态信息解除主机串行。
- **Figure 5. Dispatch overhead of PATHWAYS compared to TF, JAX,    Figure 6. Smallest computation to match throughput between · PDF p.7**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。
- **Figure 7. Parallel vs. Sequential Async Dispatch in PATHWAYS. · PDF p.8**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。
- **Figure 8. Aggregate throughput of concurrent programs (compute    Figure 9. Traces of a sample of cores on PATHWAYS showing inter- · PDF p.9**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。
- **Figure 9 shows traces of a sample of 128 cores on PATH- · PDF p.9**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。
- **Table 2. Training throughput (tokens/s) of 3B Transformer lan-          4 islands of 32 TPUs     16 pipeline stages in each direction, · PDF p.10**：added。本图表支持新增细节的指定数值/控制项；新增范围以detailIds为准，不声称全表转录。 新条目：remaining-global-pathways-pipeline-throughput。
- **Figure 11. Traces of a sample of TPU cores for Figure 8. PATHWAYS showing interleaving of gang-scheduled concurrent programs. · PDF p.19**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。
- **Figure 12. 64B Transformer model training data parallel over two islands of 512 TPUs each. The trace highlights the relatively small · PDF p.19**：excluded。系统API/多租户/异步调度示意及微基准轨迹；旧控制开销实验已记录，新表2/跨岛配置提供真实模型验收，不重复所有trace。

剩余证据或复核边界：97%跨岛吞吐只适用于报告64B/136B配置；资源形状事先已知的约束限制一般动态程序外推。


[验收与去重判定](verification.md) · [基础/数据/系统](foundations.md) · [多模态与评测](multimodal.md) · [其他团队](global.md)
