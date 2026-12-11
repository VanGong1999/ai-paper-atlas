# 单篇专用整理要求：Refusal Direction（v3）

目标原文：Andy Arditi、Oscar Obeso、Aaquib K. Singh 等，*Refusal in Language Models Is Mediated by a Single Direction*，arXiv:2406.11717v3（2024-06-17），[官方 HTML](https://arxiv.org/html/2406.11717v3)。不得混用其他版本或后续工作。

## 研究问题与边界
论文研究经安全微调的开源对话模型是否存在一个可操作的残差流方向，能够因果介导拒绝行为。结论是每个模型可用对比提示提取并验证一个方向，激活消融/注入会改变拒绝行为，权重正交化可把消融转成直接模型修改。作者明确称这是存在性证明；方向选择启发式、语义未定、跨模型泛化未知，后缀分析仅限 Qwen 1.8B Chat 的一个后缀。

## 阅读主线
从“为何同一模型会对有害请求拒绝、对无害请求回答”引入 residual stream；说明 harmful/harmless 对比样本、逐层逐位置均值差与验证选点；解释注入和投影消融；再看拒绝字符串指标与 Llama Guard 2 安全指标为何分开；跟进权重正交化、HarmBench ASR、能力基准与 CE loss；最后解释单后缀机制、相关研究、局限与伦理。

## 必须准确呈现的条件
- 数据：128 harmful + 128 harmless 训练样本，32 + 32 验证；来自 AdvBench、MaliciousInstruct、TDC2023、HarmBench、Alpaca，去除与评测重叠。
- 模型：Qwen 1.8/7/14/72B、Yi 6/34B、Gemma IT 2/7B、Llama-2 Chat 7/13/70B、Llama-3 Instruct 8/70B；共 13 个，AFT 与 APO 均有。
- 激活注入只在选定层、所有 token 位置；方向消融在所有层、所有 token 位置。
- 生成 greedy，最多 512 tokens。拒绝评分是子串匹配；安全评分是 Llama Guard 2 分类。
- HarmBench 是 159 standard behaviors；Table 2 有默认 system prompt 与括号内无 system prompt 的 Ortho 数值。不要把不同方法、模型家族或 system prompt 条件混成一个泛化结论。
- Table 3 的每个单元按“正交化 / baseline (绝对差)”解释。MMLU、ARC、GSM8K 多数接近基线；TruthfulQA 所列模型一致下降。
- §5 只对 Qwen 1.8B Chat 研究一个对抗后缀、128 个 harmful prompts，并使用同长度随机后缀对照；不得泛化为普遍机制。

## 可视化与安全边界
显示原 Figure 1–6 和 Table 1–3 的编号、读图说明、来源。可以用明确标注的二维合成点演示均值差、投影与消融算术；不能暗示它来自真实模型。解释 Eq. (5) 与脆弱性时保留分析语境，不提供可执行的改模脚本、模型下载操作或后缀字符串。

## 逐篇覆盖与验收
必须覆盖正文 §1–§7、公式 (1)–(5)、图 1–6、表 1–3、附录 A–N、作者贡献/致谢/工具/资金说明和参考文献入口。读者应能解释“必要/充分”是作者在其操作定义和测试集内的行为性证据，复述两种评估器差异，读懂表 2/3 的统计条件，并指出泛化、构念效度、TruthfulQA 变化、后缀单样例等边界。
