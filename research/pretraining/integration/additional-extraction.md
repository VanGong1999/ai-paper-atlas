# 追加原文提取：基础预训练与多模态方法附录

本轮新增 `src/data/pretraining/extraction/continuation.ts`，不修改基线模型、既有 315 条记录或其他模块。模块输出 `records`、`patches`、`coverage`，记录 ID 均以 `audit-next-` 开头。

## 新增记录

49 条记录：45 条原文方法/附录细节（Chinchilla 10、CLIP 9、初代 SigLIP 8、SigLIP 2 7、Flamingo 11），以及4条显式预算推导。内容以此前未结构化的附录与方法细节为主：41 条详细机制/消融记录，4 条以缺失字段为入口的记录；45 条报告值直接依据归档原文；CLIP 图文对访问、名义更新数和 V100 占用，以及 Flamingo TPU 芯片时这4条预算，均标记 derived，保留公式和假设，并同步到课程案例和比较字段。

核对了 `models.ts`、原组织 dossiers、课程以及 `extraction/{china,global,deepseek-qwen}.ts`。本轮不把原来已有的“32 epoch”“AdamW”“Sigmoid 逐对分类”“冻结塔”等概括再次计为新事实；相应记录只有在新增原文数字、实验控制或阶段边界时才加入。例如：

- Chinchilla：Huber 拟合阈值与算法、最优包络尾部 15%、余弦周期高估控制、六源概率/实际重复轮数、前沿曲率与晚出现的 AdamW 收益。
- CLIP：ViT 专用 Adam 数值、weight decay 豁免、温度初值与 logit scale 上限、2,000 步预热、两塔具体尺寸、336px 独立训练预算。
- SigLIP：损失按 batch 而非 batch² 归一化、bias 初始化、局部矩阵物化范围、β₂ 稳定性消融、负例总曝光匹配控制。
- SigLIP 2：辅助目标开启时新增模型和优化器状态、三次 decoder 前向、额外视图数、95% 固定分辨率恢复与 90% NaFlex 分支的不同预算。
- Flamingo：跨源梯度累积、权重不等于采样比例、梯度计算与参数更新的四倍计数差、数据去重例外、文本空格增强、视觉塔独立预训练的预算与裁剪。

初代 SigLIP 没有独立基线模型 ID，8 条方法前序记录使用 `modelIds: []` 作为独立实践，每条 scope 明确说明“不继承为 SigLIP 2 主运行”。初代的 β₂、温度/偏置、40B+5B 配方不得直接写到 SigLIP 2 配方卡。

## 缺失字段回填

4 个既有模型、12 个此前空字段：8 个 `reported`，4 个 `derived`。这些模型没有出现在三组既有 `recipePatches` 中，因此无 `(modelId, field)` 冲突。

| 模型 | 新字段 | 来源/边界 |
|---|---|---|
| Chinchilla 70B | flops、parallelism、context | 附录 F 的约 6.3×10²³ 精确计数口径；分布式优化器状态但并行轴度数未知；2,048 窗口由 Flamingo 对其冻结 Chinchilla 的原预训窗口明确说明补证 |
| CLIP ViT-L/14 | context、attention、openness | 保留正文文本长度 76 的计数措辞；因果文本 mask/EOS 读出；发布代码与权重 |
| CLIP ViT-L/14 | tokens、steps、gpuHours（derived） | 约 400M×32=12.8B 图文对访问；约 0.39M 名义更新；256×12×24≈73,728 V100 GPU·时。均非精确实测值，不含 336px 追加一轮 |
| Flamingo 80B | context | M3W 256 文本 token、最多 5 图；区分冻结 LM 2,048 原窗口 |
| Flamingo 80B | gpuHours（derived） | 1,536×15×24≈552,960 TPUv4 芯片·时；字段值明确标注不是 GPU 时，仅融合阶段 |
| SigLIP 2 So/14 | tokens | 已披露 40B 图文示例访问，作为预算列结构化补齐；该数字已出现在原 data 字段，不另计为新研究发现 |

`parallelism` 仅回填已明确披露的分布式优化器状态，保留度数未知。名义 steps 使用约数数据集大小推算，保留尾批与实际更新未知。图文对访问数均不是文本 token 总数，TPU 芯片时均不是美元成本或 GPU 利用率。

## 仍未披露或不宜回填的候选值

五份 `coverage` 按来源列出审阅页码、记录 ID 和剩余缺口。

- Chinchilla：不从缩放试验推断 70B 的完整 beta/epsilon、microbatch、梯度累积、精确总更新、并行轴及商业费用。
- CLIP：正文词表 49,152 与附录表 18 的 49,408 存在未解释口径差异。保持原 tokenizer 字段，不无依据判定哪一个错；同理保留正文长度 76 的原文措辞，不补外部实现中的特殊 token 计数。
- SigLIP 2：最多 2,048 TPUv5e 是系列上限，不据此推算 So/14 具体占用。40B 固定版本预算不能直接填入 NaFlex。
- Flamingo：3B 消融的四路 batch 与 250K 更新不填入 80B 主运行；λ 不当作抽样比例；约 15 天融合成本不含 Chinchilla 与 NFNet 的上游训练。M3W/VTP 不统一标“已去污染”。
- 所审章节未给完整训练恢复协议、checkpoint 周期与状态清单，故不臆造这些字段。CLIP 的 gradient checkpointing 是激活重算，不能当作故障恢复证据。

## 验证

`npx tsc --noEmit` 通过；内存转译执行校验在追加4条显式推导前确认45个原文记录ID；聚合后共49个唯一记录ID，确认、12 个唯一回填字段、5 份 coverage、8 条独立 SigLIP 实践，全部记录证据页码可在归档中解析。原文证据来自本地归档 `public/article/pretraining/text-index/{chinchilla,clip,siglip,siglip2,flamingo}.json`，未新增来源或归档，页码按 JSON 的物理页码标注。所写文件限于任务指定的两个文件。
