# 推理 Infra 学院实验记录

## CPU 实测

2026-11-29 23:18（UTC+08:00），Apple M4 CPU，macOS 15.7.3 arm64，Python 3.12.13，NumPy 2.2.6，FP32。单层 4 头、宽度 64 的合成因果注意力，输入 192 个位置，生成 12 个向量，执行方式为并发 1。权重种子 1729，输入种子 2041。每种路径先预热 3 次，再各测 12 次。每条请求重新分配 KV，权重与 prompt 在计时开始前已准备好。

| 路径 | 总耗时中位数 | 首向量就绪中位数 | 首向量后的平均每向量时间中位数 | 持久 KV 载荷 |
| --- | ---: | ---: | ---: | ---: |
| 全前缀重算 | 122.547 ms | 9.067 ms | 10.392 ms | 0 B |
| KV 缓存增量计算 | 10.583 ms | 9.938 ms | 0.06748 ms | 103,936 B |

总耗时包括函数返回前记录耗时；请求轨迹中的结束时间对应最后一个向量就绪。两条路径 12 次输出分别逐元素对照，最大绝对差为 `1.1920928955078125e-7`。测试阈值 `rtol=1e-5, atol=1e-6`，并检查每项输出为有限值。持久 KV 载荷等于 `2 × (192 + 12 − 1) × 64 × 4 B`。重算每步仍创建临时 K/V 与注意力数组，表中的 0 B 只统计跨步保留的缓存。

计时采用进程内单调时钟，测量 `einsum(optimize=False)` 路径的 Python、数组分配和运算。两条路径顺序计时，未控制主机负载或热状态。全重算路径每一步重算整个前缀的所有 query；更优化的全重算参照可以只计算最后一个 query。此结果仅涵盖合成单层数值计算。数据字段中的 token 指数组位置。该实验没有模型文本、网络、并发或 GPU 性能数据。

公开的 `public/experiments/inference-results.json` 是可直接导入页面的实测缓存请求轨迹。完整的 `examples/inference/results.json` 和公开副本 `public/experiments/inference-comparison.json` 同时保存两种实测轨迹、统计和以下调度模拟。

## 调度模拟

两个执行槽位、固定 10 ms/tick、无 prefill。A 于 0 ms 到达并输出 5 token，B 于 0 ms 到达并输出 1 token，C 于 10 ms 到达并输出 2 token。SLO 阈值为 TTFT ≤ 30 ms，TPOT ≤ 15 ms/token。仅一个输出的 B 不产生 TPOT 样本，按 TTFT 判断。

| 策略 | C 的首 token 时刻 | 全部完成时刻 | 达标请求 | SLO goodput |
| --- | ---: | ---: | ---: | ---: |
| 静态批 | 60 ms | 70 ms | 2/3 | 28.571 请求/s |
| 连续批 | 20 ms | 50 ms | 3/3 | 60 请求/s |

这两个 `BenchmarkRun` 的 `kind` 均为 `teaching`，时间由离散事件模型算得。

## 复现

```sh
cd examples/inference
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -W error::RuntimeWarning -m unittest -v
python run_experiments.py --smoke
python run_experiments.py --output results.local.json --benchmark-output benchmark.local.json
```

网页实验解释参考原始论文和实现文档中的机制定位。 [PagedAttention 的块表与写时复制](https://arxiv.org/html/2309.06180#S4) · [FlashAttention 的分块](https://arxiv.org/abs/2205.14135) · [Orca 的迭代级调度](https://www.usenix.org/conference/osdi22/presentation/yu) · [DistServe 的 goodput 与双阶段](https://arxiv.org/html/2401.09670v3#S2)
