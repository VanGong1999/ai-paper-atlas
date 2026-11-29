# ReAct 专用提示词

```text
请按 prompts/papers/master.md 整理或完善 ReAct: Synergizing Reasoning and Acting in Language Models。
论文 ID：2210.03629；本项目已有 public/article/2210.03629v3.pdf。按指定版本核对正文、全部 prompts、轨迹和附录，不仅阅读主实验。

本篇专用重点：
1. 说明原文的模型输出空间、动作和环境反馈边界。Thought 更新模型上下文，不会自行产生环境观测；Action 发送命令，Observation 来自工具/环境。模型推测与已观察事实不能同色同标签混用。
2. 建立真实上下文时间线：问题、Thought、Action、Observation、停止/答案，逐事件播放和回放；每步展示新增了什么、谁产生、哪些信息尚未知。速度、前后步和重置实际工作。
3. 分清 Standard、CoT、Act-only、ReAct 的结构与证据来源，不假定 ReAct 总是优于全部方法。解释 dense/sparse thought、任务分解、自我纠错和外部知识读取。
4. 完整覆盖 HotpotQA、FEVER、ALFWorld、WebShop 的任务、动作空间、数据划分、prompt 样本选择、模型规模和指标。EM、accuracy、success rate、score 与 best-of 多提示结果分别呈现。
5. CoT-SC 与 ReAct 组合的回退规则做成可操作条件实验，严格保留阈值的不等号、无答案与步数条件；不能用随机切换或含糊的“低置信度”代替实际规则。
6. 失败分析保留抽样策略与分组分母，成功组/失败组条件比例不是总体成功率。逐项解释 hallucination、reasoning error、search/观察不足等实际分类，不能改变因果方向。
7. 模型规模与 prompting/finetuning 的比较优先展示原始 Figure 3；未给精确数值的柱子不补造 EM。微调数据筛选、样本量、训练步数、batch 和目标按原文区分。
8. 附录中的 GPT-3 结果、标签过时、人类修改 Thought、ReAct-IM、完整提示、成功/失败案例，以及复现和伦理声明均有定位和适当中文解释。
9. 原论文自身省略的搜索结果不能补造。本页轨迹为离线教学回放；若要执行真实工具或购买等外部行为，另行说明能力和授权，不能把回放标成在线成功。

专用解释卡：context、policy、Thought/Action/Observation、工具结果来源、dense/sparse、SC、回退条件、成功率/score 分母、prompt selection、finetuning、failure category、人类编辑。说明当前已知与未知内容。

专用验收：Thought 不新增环境观察、Action 与对应 Observation 正确配对、未发生事件不可提前加入 context、停止条件正确、回退边界值正确、分组统计分母正确、原始提示和全部案例可达、播放/速度可用。
```
