# 推理 Infra 学院 CPU 实验

在普通电脑上复现两种现象。合成的单层因果注意力分别走全前缀重算和 KV 缓存增量路径。独立的离散事件模拟用同一请求轨迹对照静态批与连续批。

## 运行

使用 Python 3.12。解压后进入本 README 所在的 `inference` 目录。

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -W error::RuntimeWarning -m unittest -v
python run_experiments.py --smoke
python run_experiments.py --output results.local.json --benchmark-output benchmark.local.json
```

`results.local.json` 保留两条实测运行与静态/连续批的模拟。将独立的 `benchmark.local.json` 导入课程实战页可查看逐请求记录。随包的 `results.json` 保留作者实际执行的完整测量与模拟样本。

## 实验一　KV 缓存和全前缀重算

1. 固定权重种子、输入种子、宽度 64、4 个注意力头及 FP32。标准运行以 192 个输入位置生成 12 个连续输出向量。每个输出向量可作为下一个位置的输入。
2. `run_recompute` 每步投影整个有效前缀并计算密集因果注意力。 `run_cached` 在 prefill 后保留各位置的 K/V，每步只投影新位置，以一个 query 访问全部合法 K/V。每条测量请求都从空缓存开始。
3. 运行器对每条路径预热 3 次，再串行测量 12 次。用单调时钟记录每个输出向量就绪的时刻。比较两条路径逐元素的输出、最大绝对误差、耗时及持久 KV 负载。assert 允许 `rtol=1e-5` 和 `atol=1e-6`。
4. 将 prompt 调长，或把输出数改成 1 再运行。前者放大密集重算的代价，后者使两条路径都只需 prefill。缓存为增量节省计算，但要保留 `2 × (输入位置 + 输出位置 − 1) × 宽度 × 4 B` 的 K/V。末个输出向量未再次作为输入。

计时覆盖进程内的投影、注意力、Python 控制与数组分配。算子采用 NumPy 的 `einsum(optimize=False)`。输出位置是数值向量，课程导入字段沿用 token 计数的命名，实验无文本 tokenizer、完整模型、网络、并发或 GPU。重算基线重做整个前缀的全部 query，其他未缓存实现可以只计算最后一个 query。两条路径的耗时比只描述这里采用的实现和机器。持久 KV 字节也只表示预分配的 K、V 数组，无缓存路径仍需为当前迭代临时创建 K/V 和注意力数组。

## 实验二　一次连续批接替

三个请求使用两个槽位，每个占用的槽位每 10 ms 生成一个 token。A 和 B 在零时刻到达，分别输出 5 和 1 个 token；C 在 10 ms 到达，输出 2 个 token。

| 策略 | C 首 token 时刻 | C 的 TTFT | 完成全轨迹 |
| --- | ---: | ---: | ---: |
| 静态批 | 60 ms | 50 ms | 70 ms |
| 连续批 | 20 ms | 10 ms | 50 ms |

修改槽位数、到达与输出长度，手推并运行 `scheduler.simulate` 对照。 `scheduler.summarize` 用 nearest-rank 计算分位。成功请求仅有一个输出时，TPOT 未定义且按 TTFT 判定达标。失败和取消保留在达标率的全到达分母，成功输出吞吐只用成功请求的 token。所有请求都计入观察窗口边界。

模拟假设每个 tick 同长且无 prefill，不代表真实 GPU 上的 batch 成本。GPU 本地实践见包内 `gpu/README.md`。
