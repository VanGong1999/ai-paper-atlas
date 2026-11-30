# Foundations 组原文增量审计

## 交付与计数

- 范围：30份来源，PDF合计1002页；1002是文献总长度，不是全文每页、每个证明已精读的声明。
- 新增：53条detail，覆盖29份来源；29条可迁移takeaway、8组原表横向图、8节课程补充。
- 1022个审阅单元：74 added、158 already-covered、790 excluded。added是证据单元，不是74个独立实验；同一detail可有多个同源证据单元。
- GPT-5没有凑数补新预训练细节：已有训练过滤、RL和产品路由覆盖，其他表图主要是后训练/部署评估，不能恢复参数、token混合和优化器。
- 数据只写入 `src/data/pretraining/remaining/foundations.ts`，审计写入本文件；辅助脚本、摘录和渲染位于 `output/remaining-foundations/`。没有修改共享文件或提交。

## 原文审阅的层次

先对30份本地text-index的物理页建立表图标题索引，再围绕当前覆盖缺口读取正文、原表、附录条件和相关失败例。`units`登记单个表图及有意义的附录分组：任务提示格式、定性生成样例、完整结果复列、不同硬件微基准、非预训练系统端点都有具体排除理由。去掉了把同一原表再登记成一个新增正文单元的重复。

新数值来自原表或明确正文，不由曲线像素估计。没有重录全部榜单，也没有重证每项数学附录。大量excluded图仅完成标题/实验类型和相关边界审查，未逐格转录或数字化。不能把excluded计为已穷尽该页全部内容。标题索引由文本抽取辅助，跨栏和无标题图仍以所引原件为准；本报告不声称穷尽所有未编号材料。

重点精读：Transformer表3及附录图3–5、BERT表5/8与C.2、T5表2/6/9、GPT-2摘要与记忆附录、GPT-3污染/算力附录、SentencePiece表1/2、RoFormer中文训练阶段、RMSNorm CNN及A.4、GLU表1–4、缩放律B.4、Chinchilla规范化/主副本、数据受限附录D/E/O、Pile发布池污染政策、去重记忆表12、RefinedWeb表8、Dolma代码表3与分词审计、FineWeb-Edu标签及域表、DCLM J/K/L附录、DoReMi表4–7、Megatron强缩放表、ZeRO实测/理论与offload、GPipe故障模式、FA/FA2实测、Megatron大规模checkpoint和OOM星号、系统卡阶段边界、Seed2行为诊断及CAD验收。

## 两处需特别保留的原文口径

1. Transformer标签平滑**使PPL变差而BLEU改善**：表3 ε=0是4.67/25.3，ε=0.1是4.92/25.8。PPL为BPE wordpiece，开发集newstest2013，无checkpoint平均。图中PPL direction=lower、BLEU direction=higher。
2. SentencePiece物理p6表2：日语无预分词切分216.2秒与5.9秒，复算约36.6倍；同页正文写约380倍。已渲染确认表、正文确实不同，按表值使用并保留未解冲突。

另一个反例是FA物理p28表7：128长度FMHA前反向合计0.27ms，FA为0.28ms；不因前向更快就宣称训练更快。RMSNorm CNN反例补入附录A.4的p=12.5%和归一化轴，避免套用NLP的6.25%。

## 逐源清单

表中单元计数为 added / already-covered / excluded。既有覆盖指向当前精确旧主题或稳定工程记录ID，未把本轮新detail伪作旧覆盖。

| 来源 | PDF页数 | 新detail | 单元A/C/E | 实际补入的主题 |
|---|---:|---:|---:|---|
| attention | 15 | 3 | 6 / 5 / 2 | 目标变软后，困惑度与翻译质量反向；最终译文分数还依赖checkpoint平均与搜索；附录展示的是选定头的行为线索 |
| bert | 16 | 2 | 2 / 5 / 12 | 纯MASK的代价在冻结表示时更明显；NSP收益在不同任务上并不等幅 |
| t5 | 67 | 3 | 4 / 5 / 22 | 相同34B曝光下，重复次数改变了泛化；更多监督目标也会拉长解码成本；共享权重与砍层数不是相同省参方法 |
| gpt2 | 24 | 2 | 2 / 4 / 18 | 零样本摘要质量对提示和抽样敏感；低总体重叠并不排除特定提示逐字背诵 |
| gpt3 | 75 | 2 | 3 / 8 / 108 | 删除重叠题后，剩下的是另一份考卷；6ND的N与D必须来自同一个执行分母 |
| sentencepiece | 6 | 2 | 2 / 3 / 6 | 预切词的收益会随翻译方向反转；切分速度必须加上外部分词耗时 |
| roformer | 14 | 2 | 3 / 4 / 4 | 长文结果来自多段长短交替训练；扩大输入带来的收益不等于位置方法独立收益 |
| rmsnorm | 14 | 1 | 2 / 7 / 16 | 部分RMS估计的速度收益不保证分类泛化 |
| glu | 5 | 1 | 2 / 3 / 2 | 无门非线性也有收益，SwiGLU并非每项领先 |
| scaling-laws | 30 | 2 | 2 / 6 / 28 | 忽略注意力项的条件可以写成宽长关系；算力谷底周围可有宽容区间 |
| chinchilla | 36 | 1 | 1 / 18 / 21 | 等算力比较还同时改变了规范化与数值状态 |
| adamw | 19 | 1 | 1 / 3 / 11 | 衰减强度还取决于批量和运行长度 |
| data-constrained | 50 | 2 | 4 / 4 / 52 | 重复最优轮数不由原始重复文本单独决定；低困惑度过滤的收益依赖模型和原池噪声 |
| pile | 39 | 2 | 3 / 5 / 29 | 发布大池与训练评测时去污染是两层责任；同类质量分类器的保留率可相差一个数量级 |
| deduplication | 22 | 1 | 1 / 6 / 19 | 记忆率按生成token计，且强烈依赖提示 |
| refinedweb | 32 | 1 | 1 / 6 / 23 | 最终采用cut也受语料产量约束 |
| dolma | 64 | 2 | 3 / 3 / 106 | 代码数据对程序辅助解题的收益更清楚；同样的词数不等于同样的训练成本 |
| fineweb | 38 | 2 | 3 / 8 / 27 | 教育分数针对基础教育用途，不是普遍质量；Edu过滤对方言和一般网页有显著域代价 |
| dclm | 89 | 3 | 5 / 6 / 45 | HTML抽取的成本分母是输入WARC字节；更中心的网站未必是更好的训练数据；过短去重片段会保住平均分却损害知识题 |
| doremi | 27 | 2 | 3 / 6 / 12 | 只追难域或易域都不能替代超额损失；更大代理不保证混合权重更好 |
| megatron | 15 | 2 | 2 / 5 / 13 | 固定批量的模型并行收益快速递减；同样隐藏宽度，分头也会改变并行效率 |
| zero | 24 | 2 | 5 / 5 / 12 | 理论三阶段上限与当时实现不能混写；更低显存也可能更低吞吐 |
| gpipe | 11 | 2 | 2 / 4 / 6 | 微批数增加改善气泡，但表内批量也需核实；加深流水模型还需要数值稳定措施 |
| flashattention | 34 | 2 | 2 / 5 / 27 | 短序列反向重算可能比存矩阵更慢；训练提速应在相同目标质量下计时 |
| flashattention2 | 14 | 1 | 1 / 4 / 6 | 同一内核升级在8k窗比2k窗获益更大 |
| megatron-scaling | 13 | 2 | 2 / 5 / 17 | 比较并行方案必须保留无法装下的行；训练吞吐之外还要支付checkpoint停顿 |
| gpt4o | 33 | 1 | 1 / 4 / 13 | 部署中的语音一致性来自独立流式检测器 |
| gpt5 | 63 | 0 | 0 / 4 / 62 |  |
| gptoss | 35 | 2 | 3 / 4 / 31 | 推理预算是在后训练中变成可控接口；聊天控制标记已进入全阶段词表 |
| seed2 | 78 | 2 | 3 / 3 / 40 | 平均多想并不保证agent更可靠；单个长轨迹可用物理不变量核查 |

## 横向图与课程

8组图全部含experiment的sourceId、stage、changed、heldConstant、notControlled，每行带scope和同源物理页；指标有单位、方向和原表精度。分别为：标签平滑；MLM替换；T5共享权重/砍层；GLU配平；DoReMi目标；DCLM短ngram；FA短窗；FA2端到端长度敏感性。非八团队行用organization=other并明确organizationLabel，不冒名。

8节课程挂在合法章id：objectives、architecture、scaling、data、optimization、systems、evaluation、practice。它们解释指标冲突、存储与调用次数、唯一数据与重复、过滤标签用途、固有熵与可改善差距、IO与重算、污染子集分母、可复算工程验收。

## 验证

- `node --experimental-strip-types`导入成功：30 papers、53 details、8 comparisons。
- 单模块TypeScript检查通过：`npx tsc --noEmit --skipLibCheck --target ES2022 --module ESNext --moduleResolution bundler --allowImportingTsExtensions src/data/pretraining/remaining/foundations.ts`。
- 程序核对：detail/unit ID唯一；added均指向同源已存在detail；already-covered均有精确旧引用；证据sourceId同源且页数有效；所有旧引用能解析到assignment的旧主题或记录ID；derived两条均有明确推导；课程正文超过100字、图principle/caution超过30字。
- 额外PDF渲染：SentencePiece p6、FlashAttention p28、BERT p16、DoReMi p21；前两者已直接视觉核对。渲染图保留在辅助目录。
- 全仓 `npx tsc --noEmit`当时受并行中的architecture/explorer缺失foundation/index.ts、systems/index.ts和未使用变量阻挡，未改越权文件。全仓最终检查由主线程统一执行。

## 仍实际未解的证据

- SentencePiece正文约380倍与表格约36.6倍冲突，需要原始计时日志/勘误。
- Transformer表2英法big 41.8与§6.1正文41.0冲突，未据此加新的英法能力对照。
- RoFormer缺少WoBERT-1024、同分词与相同长窗训练历史的匹配消融；Chinchilla没有独立NFKC开关训练对照。
- Dolma“未出现token的embedding不更新”需结合输入输出权重绑定核查；本次将该表述限制到输入查表访问，明确输出梯度的条件。
- GPT-4o/GPT-5/gpt-oss/Seed2卡没有足够证据恢复若干主预训练字段；后训练、部署保护及单案例结果不填补这些空白。
- 未把全部附图数字化、未逐式重证理论附录，也未给所有非受控榜单造出因果结论；对应单元明确排除，留在来源原件中查询。

## 最终映射复核

BERT图2、Transformer图2、RoFormer图2、GPT-4o表11、Megatron-scaling图3已改为具体excluded，避免用局部旧主题覆盖不相同内容。GPT-3表2.1的旧覆盖仅限batch/学习率配置及其训练时钟记录，不宣称整个结构表已提取。真实derived仅SentencePiece速度复算与CAD体积，两者补充derivation；原文拟合预测采用reported，机制条件采用mechanism。

## 独立复核的最后一批修正

DCLM表4（跨过滤方法）、GPT-5表1（产品谱系）、FA2图1（原FA背景）转excluded，不为改判增加新detail。FineWeb图13仅登记旧FineWeb 112/14/8配置，RefinedWeb召回公式及成本曲线不在旧覆盖内；DoReMi图2仅登记小代理到大模型流程，不覆盖图中6.5pp、2.6x、8%观测。全部formal表/图的already-covered说明统一限定为priorCoverage列出的局部机制/口径，未声称整图整表数值均已提取；prior-N旧主题锚点保持原义。最终单元统计74 added、158 already-covered、790 excluded，details仍为53。
