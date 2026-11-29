# Knowledge Distillation 专用提示词

```text
请按 prompts/papers/master.md 整理或完善 Distilling the Knowledge in a Neural Network。
论文 ID：1503.02531；以实际指定版本为准，后续蒸馏方法只在明确标记的扩展区介绍。

本篇专用重点：
1. 从训练与部署的成本差异解释 teacher/ensemble、student、transfer set、soft targets 与 dark knowledge。图中明确同一输入、冻结 teacher、可训练 student、训练信号以及最终部署对象。
2. 对一组可编辑 logits 实际计算 softmax(z/T)，展示 T、类别间关系与概率归一化；不能仅让条形随滑块人为变化，也不能把高温分布直接当作更准确预测。
3. 分开 teacher/student、hard-label T=1 路径和同温度 soft 路径，明确混合权重约定。CE、KL 与 teacher 熵分别显示，解释常数项与相同 student 梯度的条件，不能把 CE 数值标为 KL。
4. T² 补偿演示真实 student-logit 梯度和混合目标，不以 loss 高低冒充梯度大小。高温近似保留 logits 中心化、温度足够高等条件，区分精确结果与近似误差。
5. 覆盖 MNIST、语音、JFT、specialist 与原文讨论。逐项保留转移数据、标签有无、训练配置、总体与条件统计、错误率/准确率单位及 baseline 条件。
6. 特别核对 specialist Table 3 的总体准确率与条件准确率及其分母，避免对调。完整保留原表所有行列，不能只取一组看起来最好的结果。
7. specialist 图清楚表示类别混淆、聚类、覆盖子集、dustbin、generalist top-1 选择与激活集合，以及原文的联合预测过程；无覆盖类别允许出现空激活集合。
8. 原文对 specialist ensemble 再回蒸到单模型及防遗忘方向有明确边界，不展示成已经验证成功的成果。后续 FitNets、Born-Again、量化等不混入原文贡献。
9. 保留 train/test 过拟合对照和数据量关系。原文未提供完整温度扫描时不能生成并标作真实准确率曲线。

专用解释卡：temperature、logit、softmax、dark knowledge、hard/soft target、transfer set、teacher/student、CE/KL、熵、T²、α、梯度、高温近似、specialist/dustbin、总体/条件准确率。示例必须对应当前计算数值。

专用验收：稳定 softmax、平移不变性、概率和、CE=KL+熵、精确梯度的有限差分、T²/α 对最终梯度的影响、近似条件、specialist 集合和指标分母、完整原表与未验证结论。
```
