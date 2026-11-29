# DeepSeek-R1 专用提示词

```text
请按 prompts/papers/master.md 整理 DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning。2025-01 时间线以 arXiv:2501.12948v1 为主：22 个 PDF 物理页，正文 §1–5、3 个编号公式、3 张 Figure、6 张 Table、References 与 Appendix A。后续 v2 是不同版本，不能把其补充实验、表格或安全声明倒灌至初版。

本篇核心：
1. 清楚分开 DeepSeek-V3-Base、DeepSeek-R1-Zero、DeepSeek-R1 与六个蒸馏小模型。R1-Zero 是无冷启动 SFT 的纯 RL；R1 有冷启动 SFT → 推理 RL → 拒绝采样和混合数据 SFT → 全场景 RL 两轮 SFT/两轮 RL；蒸馏模型仅用 SFT，不声称做了 RL。
2. 交互演示 GRPO 式(1)–(3)：同一问题采样一组响应、组均值/标准差和优势、策略比值与正负优势下裁剪目标、reference KL。若组奖励标准差为零，教学实验明确处理；不要把教学数值冒充论文真实训练轨迹。
3. R1-Zero 奖励为规则准确率与格式奖励，训练模板仅约束 think/answer 结构，不强制教反思策略。区分 R1 后续阶段的语言一致性、生成式奖励模型及偏好奖励；不能笼统说整篇都不用神经奖励模型。
4. 保留 Fig.2 的 AIME 训练曲线、Fig.3 的平均响应长度和 Table3 的 aha 样例原图；只有论文明确给出的 15.6→71.0、cons@64 86.7 等数值可写成精确数据。推理变长是观察，不直接证明所有样本都更会推理。
5. R1 的拒绝采样约 600k 推理样本与约 200k 非推理样本，约 800k 总样本，SFT 两个 epoch。R1 的冷启动是“数千”样本，不自行补造精确数量。语言一致性奖励提升可读性同时稍降性能。
6. pass@1 是多次采样的平均正确率；cons@64 是 64 次答案多数投票。评测温度 0.6、top-p 0.95，最大 32768 token，k 因测试集而异。Figure1/Table4、Table2、Table5、Table6 的模型与指标条件不得混合。
7. 蒸馏基座分别为 Qwen2.5-Math 1.5B/7B、Qwen2.5 14B/32B、Llama3.1 8B、Llama3.3 70B Instruct。Table6 的 Qwen32B 纯 RL 与蒸馏比较有特定训练条件，不能推成所有小模型的定律。
8. §4.2 PRM 与 MCTS 是本研究尝试不成功，不应写为普遍无效；§5 说明工具调用、多轮、复杂角色、JSON、其他语言混用、few-shot 敏感性、软件工程 RL 覆盖不足。

详细悬停包含组内奖励/优势、策略比值、裁剪、KL、规则奖励、格式、语言一致性、拒绝采样、SFT、蒸馏、pass@1 和 cons@64 的输入输出、具体例子、来源与边界。验收核对所有表图和 22 页原文档案，以及亮暗主题、移动布局和交互数值不变量。
```
