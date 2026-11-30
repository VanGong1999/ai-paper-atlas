# 多模态组原文增量审计

清单28篇，PDF总页数825。新增65条detail、28条可执行takeaway、8张ComparisonChart、8节课程。登记unit：{'added': 65, 'excluded': 34, 'already-covered': 28}。

## 阅读与去重口径

读取本地text-index原文正文、关键表/图标题与对应解释、训练/实现/评估附录；将prior details及额外工程记录与本轮before快照对照。825页是论文总长度，不声称每页逐字审校；长篇案例按明确学科组排除，逐任务排行榜未逐格转录。各源的实际精读/分组定位范围与余下真实缺口见下表及package coverageNote。

已用fitz渲染并视觉检查14个表页：LAION p42；DataComp p28/35/39；MAE p5；DINOv2 p9；HuBERT p8；EnCodec p9/10/18；Janus p10；Emu3 p21；VideoPoet p7；Gemma3 p8。图片及4张检查拼版在output/remaining-multimodal/。

## 实质增量

- 保留反例：LAION低曝光大库存反降、DataComp均衡发散、ViT分类头差距可由学习率解释、MAE重建/表示不一致、HuBERT teacher质量改变mask-only优势。
- 分清阶段与代价：Flamingo短训桥接消融、BLIP2下游更新边界、Whisper解码回退、EnCodec熵编码RTF、Janus语义tokenizer额外预算、Janus-Pro实际early stop、VideoPoet超分链路。
- 不抹去回归：AudioPaLM新增输出退化旧ASR/AST、Emu3-DPO组合性反降、SigLIP2逐任务例外、Janus统一训练任务取舍。
- 评测协议补充：MMLU格式敏感与污染证据边界、HellaSwag过滤未收敛恢复、MMMU解析失败随机回退和150错误分母、MMBench拒答假设上界与非准确率语义评分。

## 逐源范围与真实缺口

|来源|新增数|阅读/定位范围|余下缺口|
|---|---:|---|---|
|laion5b|3|正文p5–13；Datasheet p24–32；附录C/E/F p33–46（着重p31–32、37–38、41–44）|未逐格转录VTAB+全部任务与检索矩阵；LAIONIDE各版本缺少固定生成基准和严格匹配消融，无法给出清洗步骤的独立收益。|
|datacomp|4|正文p5–9；附录E–O p26–41（重点p27–30、35–40）；p42–66按任务表结构核对，未逐格转录|全38任务×过滤阈值的原始矩阵未逐格转录；自负例导致均衡训练失败是作者假说，论文未给屏蔽自负例的因果复验。|
|vit|3|正文结构/结果p3–9；附录B–D p13–20、22|GAP学习率修正只给曲线，未提供逐种子区间；各数据量、模型形状的完整原始表未逐格转录。|
|mae|2|正文p3–8；附录A p11–12；重建组p13–14按图组定位|decoder深度与线性探针差异未给多种子区间；COCO/ADE20K完整任务矩阵未逐格转录。|
|dinov2|3|正文p4–10；评估表p12–20；数据/实现附录p29–32|各损失移除实验短于最终运行，缺少全部最终规模上的独立消融和误差区间。|
|clip|2|正文p4–5、16、18–19；附录C–F p44–48；p20–25按偏差/用途组定位|去重检测器虽有代理任务准确率，论文未披露对所有现实重合变换的完整召回率；未逐格复制全部27任务表。|
|align|2|正文p3–8；附录p14|表10的规模质量对照没有多种子区间，不能确定不同网页来源下需要多少倍噪声数据才能补偿清洗。|
|siglip|2|正文p3–9；附录p14–17（重点p15表8和噪声设置）|合成噪声实验未隔离现实alt-text噪声的各类别；完整跨36语言检索表未逐格转录。|
|siglip2|2|方法p3–5；迁移/密集预测p8–11；附录p17–20|编码器替换伴随多语数据与多种目标变化，未给每种新成分在所有迁移任务上的独立消融。|
|flamingo|2|方法p4–6；主消融p8；附录A/B p23–37；定性/失败组p38–43|resampler容量与多图注意力结果限短训3B；论文未提供同等预算80B完整重复实验。|
|blip2|2|方法p3–4；结果p6–8；附录p12–13|图5未分离ITC、ITG、ITM各目标的贡献；下游VQA参数边界不能自动代表所有定制任务。|
|llava|2|正文p4–9；训练、数据、提示附录p20–25；演示组p15–19按组定位|ScienceQA接口消融缺少多种子区间；聊天GPT评分与ScienceQA准确率不是可互换的能力量。|
|whisper|2|正文方法p3–5；消融与长音频p11–13；标准化p21；原始评测和训练附录p22–28|长音频启发式仅逐步累加，缺少所有开关组合；无法把完整组合改善分成独立可相加收益。|
|wav2vec2|2|方法p2–5；消融p8；附录遮挡/微调p12–13；错误分析p17–18；完整消融p19|背景信息捷径是对连续目标表现的解释，原文未给独立控制背景/说话人的对应实验。|
|hubert|2|全文非参考段p1–8，重点p7表IV、p8表V/VI和损失位置解释|监督chenone上界不是无监督teacher替换的同信息实验；未给所有teacher质量与最终大规模模型的完整交叉消融。|
|encodec|3|方法p2–6；消融/部署p9–10；附录p16–19|CPU单线程速度不能外推设备；原文未给所有码率与平台上的熵编码首包延迟矩阵。|
|audiopalm|3|方法/数据p4–8；消融p12–17；逐语种附录p25–27|旧能力回归可能同时受选checkpoint准则、数据混合与新目标影响，原文未逐项隔离。|
|videomae|2|方法p3–5；消融p6–8；实现附录p16–20；p21–25按预测/重建图组定位|Table1a显存测量固定batch16，但未给同吞吐目标下的完整decoder配置成本曲线。|
|chameleon|2|数据/稳定性/实现p5–9；评估类别p24–27；p10–17按对齐与结果组定位|norm增长与后期发散有关，但报告没有通用预警门槛或跨数据分布的触发误报率。|
|emu3|3|方法p5–7；结果p8–10；数据/评估/后处理附录p20–21|DPO阶段同时改变分辨率，视频又带后处理，未给去除这些混杂因素的完整组件消融。|
|janus|2|方法p4–7；消融p10–11；语义tokenizer附录p14–15；演示p16–17按组定位|语义tokenizer强基线含额外训练预算，表5不支持严格等FLOPs优劣；多语生成只有定性样例。|
|janus-pro|2|方法p3–5；结果p6–8|原文没有提供全部阶段运行日志；表列360K计划与正文270K实际终止已区分，但有效token与每模态FLOPs仍未披露。|
|videopoet|3|方法/实验p3–7；工程和评估附录p17–20；p13–16按规模/编辑组定位|300M任务组合未匹配各子任务曝光或FLOPs，不能把多任务反降完全归因干扰；端到端时延缺少误差分布。|
|gemma3|1|训练/结构p2–4；消融p7–9；评估表及协议p20–25|表8称PT检查点，正文称27B IT，阶段口径原文不一致；未给P&S额外crop数与每题耗时。|
|mmlu|2|正文评估p5–7；附录分析p11–15；学科例p16–27按题例组排除|压缩率相关性不是逐题去污染证据；缺少可审计原训练集匹配和删重后重测。|
|hellaswag|2|正文构造与消融p3–8；附录实现/人审p11–12；示例p13–14按组排除|10^9 GPU小时为历史异构模型的估算外推，不是可复现预算；未逐题审校附录案例。|
|mmmu|3|正文p4–8；学科分解p14–21；案例索引p22–24与案例标题/分型p25–111按学科组排除，未逐题审校；附录数据/协议/日志p112–119|精选案例p25–111未逐题重新审校；图像类型可交叠、错误集只150条，不足以估计全体题目的因果失败率。|
|mmbench|2|正文p4–12；定义/来源/提示/提取附录p13–21；完整结果p22–26|拒答假设上界未经重新作答实测；原论文附加L3细分类sheet不在本地PDF，不能补出该表的全部单元。|

## 原表对照

- `appendix-remaining-multimodal-laion-budget`：扩大图文库存，训练少时也会反降（laion5b，附录E.3 表6）
- `appendix-remaining-multimodal-balanced-negatives`：均衡类别为何可能使对比训练失败（datacomp，附录M 表13；p40 发散解释）
- `appendix-remaining-multimodal-mae-probe`：同一个encoder，微调和冻结探针给出不同偏好（mae，表1a）
- `appendix-remaining-multimodal-hubert-teacher`：可见位置监督的作用取决于teacher质量（hubert，表V）
- `appendix-remaining-multimodal-encodec-entropy`：省下带宽后，编码器还能实时运行吗（encodec，表5；§4.6）
- `appendix-remaining-multimodal-janus-unified`：联合理解和生成：哪些任务进步，哪些退步（janus，表5）
- `appendix-remaining-multimodal-emu3-dpo`：偏好训练后，组合性和密集提示可能分道（emu3，附录B.1 表7–8；p20 分辨率）
- `appendix-remaining-multimodal-videopoet-mixture`：多任务预训练的增益并非每一项都一致（videopoet，§5.2 表1）

## 校验

结构校验：来源集合与assignment完全一致；detail id唯一且统一前缀；每个added unit均指向同源新增detail；already-covered只指本轮开始前旧主题或旧id；所有证据页在本源物理页界内；每图2+行、完整experiment、指标单位/方向；课程body均超过100中文字。定向TypeScript校验通过：`npx tsc --noEmit --skipLibCheck --target ES2022 --module ESNext --moduleResolution bundler --allowImportingTsExtensions src/data/pretraining/remaining/multimodal.ts`。全项目`tsc --noEmit`在本轮运行时仅报告并行中的architecture/explorer缺少foundation/index.ts、systems/index.ts以及runtime/operations类型错误，本模块无诊断。

OrganizationId以外机构行使用other及organizationLabel（LAION、DataComp合作团队、Meta、BAAI等）；共享类型由主线程支持，本文件未改共享类型。
