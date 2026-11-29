# PagedAttention 专用提示词

```text
请按 prompts/papers/master.md 整理或完善 Efficient Memory Management for Large Language Model Serving with PagedAttention。
论文 ID：2309.06180；记录实际 PDF 版本，以该版本为唯一主依据，官方 vLLM 当前代码只能作为另行标注的实现补充。

本篇专用重点：
1. 从自回归、prefill/decode、KV Cache 大小和动态长度解释服务瓶颈，区分 reserved、internal fragmentation、external fragmentation。数字预算明确精度、层数、头数、维度、batch 和 token 长度；不从 KV 槽位占比直接推出完整显存占比。
2. 展示逻辑块、物理块、block table、槽位、filled count、引用计数和 free pool。可操作 append、allocate、fork、COW、read、free，明确每步修改哪张表、哪个槽位以及所有权。
3. fork 后共享只读前缀，写入共享尾块时按条件 COW；释放一个序列不破坏仍被引用的块。支持逐步查看映射、引用数与读取的原始 token/KV。
4. 分页只改变布局与求和分组，不改变注意力定义。按块读取全部有效位置后使用全局 softmax 分母；不能每块独立归一化再相加。尾槽掩码、因果条件与输出等价性可数值验证。
5. 展示 parallel sampling、beam search、共享前缀和 mixed decoding 的管理差异，不将同一 fork 动画当作所有解码算法的完整解释。
6. 调度明确 FCFS、整序列 all-or-nothing、序列组 gang scheduling、抢占、swap/recompute 与恢复。区分 CPU 控制、GPU KV pool、worker、tensor parallel head 分片、相同物理 ID 与通信步骤。
7. 实现讲清内存布局、kernel 融合、块大小权衡、间接寻址与离散 copy。操作系统分页是类比，不能直接宣称使用操作系统缺页机制执行全部 KV 管理。
8. 全部实验保留模型、GPU、数据集长度分布、到达过程、延迟归一化和 baseline 实现条件。吞吐与 kernel 延迟分开，原图无明确数值时不编柱高；Figures 的实验归属和页码逐一核对。
9. 讲清 compute-bound、静态工作负载等不适用边界，不把“约 2–4 倍”当作任意模型、请求和硬件均成立。

专用解释卡：逻辑/物理块、页表项、尾槽、引用计数、共享、COW、free、全局归一化、调度队列、抢占、重算、swap、worker、kernel、normalized latency、throughput；包含当前状态变化及例子。

专用验收：分配守恒、无悬空映射、引用数正确、COW 后另一分支不变、最后引用释放归池、分页/连续注意力输出相同、无效槽为零、调度容量不超限、真实原表和图例条件完整。
```
