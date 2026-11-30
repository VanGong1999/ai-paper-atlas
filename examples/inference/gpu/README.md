# GPU 推理实战（可选，自备硬件）

网页模拟与随附 CPU 实测无需本目录。这里的命令由你在自己的 Linux x86_64 NVIDIA GPU 环境执行。当前项目没有可用的 CUDA GPU，**未宣称完成 GPU 性能实测**。基础服务、流式采样和 P/D 教学脚本分别提供；不调用云资源购买或外部模型 API。

## 1. 固定基线和检查环境

- Python 3.12、vLLM **0.8.5**、SGLang **0.4.6.post5**，分两个环境安装。
- `transformers==4.51.1`、`torch==2.6.0`（框架依赖）、`huggingface-hub==0.30.2`。
- 模型 `Qwen/Qwen3-0.6B`，revision `c1899de289a04d12100db370d81485cdf75e47ca`。这是 2026-11-29 从官方模型元数据核验的固定提交。
- 这是一组与命令配套的教学版本。硬件支持、CUDA wheel 与驱动要求按下面的版本文档核对。升级框架时另建环境并重新验证模型与参数。
- 建议先准备至少 8 GiB 的**可用**显存作为小模型教学预算；运行时还要计算 KV、激活、工作空间和框架预留，不能只看权重大小。

```sh
nvidia-smi
nvidia-smi topo -m
python3.12 --version
```

记录 GPU 型号、显存、驱动、CUDA、卡数、互联、GPU 上其他进程和操作系统。CPU 负载生成器可能与服务端不是同一台机器；`--hardware` 填服务端真实信息。

两个 `.lock` 文件已使用 uv 对 Linux x86_64 / Python 3.12 解析完整依赖（vLLM 156 项、SGLang 135 项，准确数量以 lock 为准）。SGLang 的 FlashInfer 0.2.5 CUDA 12.4 / torch 2.6 预编译包来自官方 `https://flashinfer.ai/whl/cu124/torch2.6` 索引；lock 内记录该索引。依赖解析通过不等同于 GPU 运行验证。

## 2. vLLM 单卡

从解压的 `inference` 目录运行。安装前核对版本文档中的 NVIDIA 驱动和 CUDA 要求。

```sh
python3.12 -m venv .venv-vllm
source .venv-vllm/bin/activate
python -m pip install -r gpu/requirements-vllm.lock
python -m pip check
python -m pip freeze > vllm.actual-env.txt

vllm serve Qwen/Qwen3-0.6B \
  --revision c1899de289a04d12100db370d81485cdf75e47ca \
  --tokenizer-revision c1899de289a04d12100db370d81485cdf75e47ca \
  --dtype float16 --max-model-len 2048 \
  --max-num-seqs 16 --gpu-memory-utilization 0.8 \
  --enable-prefix-caching --host 127.0.0.1 --port 8000
```

另开终端检查服务，并先完成一次小请求：

```sh
curl --fail http://127.0.0.1:8000/health
curl --fail http://127.0.0.1:8000/v1/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"Qwen/Qwen3-0.6B","prompt":"The capital of France is","max_tokens":16,"temperature":0,"stream":true,"stream_options":{"include_usage":true}}'
```

确认模型 revision、dtype 和 KV 配置出现在日志中。若 OOM，先记录失败发生在加载、预分配、图捕获还是运行期，再减少上下文、并发或预留；不要同时改变多个变量。

## 3. 用同一个客户端测量

`benchmark.py` 使用 Python 标准库，无需把压测工具装进服务端环境。合成 workload 使用种子固定、范围 100–1000 的有效 Token ID；相同模型与种子生成相同输入。它测系统，不测语言质量。

```sh
python gpu/benchmark.py \
  --framework vllm --framework-version 0.8.5 \
  --model-revision c1899de289a04d12100db370d81485cdf75e47ca \
  --hardware '填写实际服务端 GPU、显存、卡数和拓扑' \
  --requests 64 --input-tokens 256 --output-tokens 64 \
  --concurrency 4 --cache cold --output vllm.closed.json
```

实验矩阵应至少包括：并发 1/4/8；输入 256/1024；输出 16/64；冷/热前缀。一次只改变一个变量，超出模型最大长度前先核对输入＋输出预算。

- **固定并发／闭环**：不传 `--request-rate`；最多保持 `--concurrency` 条未完成请求，完成后才补入下一条。
- **固定到达率／开环**：加 `--request-rate 2`，使用固定种子的泊松到达。`--concurrency` 是客户端线程上限，超出该供给时会产生客户端排队，必须同时报告 offered arrival、实际发送与完成。
- **冷缓存**：新启动引擎，用不同前缀请求；warmup 使用另外的输入。`cache: cold` 记录实验意图，不能代替引擎命中计数。
- **热前缀**：改 `--cache warm`，warmup 与请求复用完全一致的输入。记录启用的缓存特性、命中 Token 和淘汰，不能仅比较开关名字。

结果为网页可导入的 `BenchmarkRun` JSON。每条请求保留计划到达、实际发送、首个非空输出块、最后输出块、结束与最终状态。最终 `usage.completion_tokens` 才是输出 Token 数，SSE 块数不能代替它。没有有效 usage 或缺少 `[DONE]` 会把该请求记为失败，原始错误保留在 `error`。

TTFT 是从实际发送到首个可见输出块；`lastOutputMs` 排除 usage 与流结束造成的尾部延迟。网络合包使客户端无法还原每个 Token 的独立到达时间，所以不把块间隔报告为真实逐 Token ITL。输出仅一个 Token 时 TPOT 无定义。所有请求保留在总请求分母，失败与取消不进入成功延迟分位和成功输出数。

## 4. 同协议 SGLang

停止自己启动的 vLLM 进程；另外建立环境。不要把两套依赖混装。

```sh
python3.12 -m venv .venv-sglang
source .venv-sglang/bin/activate
python -m pip install -r gpu/requirements-sglang.lock
python -m pip check
python -m pip freeze > sglang.actual-env.txt

python -m sglang.launch_server \
  --model-path Qwen/Qwen3-0.6B \
  --revision c1899de289a04d12100db370d81485cdf75e47ca \
  --dtype float16 --context-length 2048 --mem-fraction-static 0.8 \
  --host 127.0.0.1 --port 8000
```

运行同一个客户端，改为 `--framework sglang --framework-version 0.4.6.post5` 并另存 JSON。模型 revision、dtype、输入输出、种子、到达率、缓存策略、预热与服务器硬件保持一致。记录框架实际分配的 KV 容量；两种 memory fraction 参数不能自动视为等量资源。

## 5. 可选双卡 TP

复用 vLLM 环境，保持其余条件一致，仅设置：

```sh
CUDA_VISIBLE_DEVICES=0,1 vllm serve Qwen/Qwen3-0.6B \
  --revision c1899de289a04d12100db370d81485cdf75e47ca \
  --dtype float16 --tensor-parallel-size 2 \
  --max-model-len 2048 --gpu-memory-utilization 0.8 \
  --host 127.0.0.1 --port 8000
```

比较单请求延迟、两卡总吞吐、每卡吞吐和总资源成本。这个小模型用于观察通信开销，不保证 TP=2 更快。

## 6. 可选双卡 P/D 教学

固定为 vLLM 0.8.5 的 **V0 + PyNcclConnector** 路径。接口属于该版本实验功能，不能把当前 release 的连接器参数直接套进来。

```sh
source .venv-vllm/bin/activate
python gpu/launch_pd.py --help
python gpu/launch_pd.py
```

启动器沿用父进程 `CUDA_VISIBLE_DEVICES` 的前两个编号或 UUID（未设置时才默认 0,1），分别在 8100 端口执行 Prefill producer、8200 端口执行 Decode consumer；可见设备少于两个时会在启动前报错。两个健康检查通过后启动 8000 本地代理。模型为同一个固定 revision，上下文 2048、float16、eager 执行。代理先完成 producer 的一步，再把原请求交给 consumer，使相同前缀的 KV 经连接器传输。

使用第 2 节 curl 请求检查 8000 端口。Prefill/Decode 日志保存在 `pd-logs/`。先确认一次完整请求和 KV 传输，再设计更多压测。代理只用于教学，没有生产鉴权、配额、故障恢复和多实例路由。

按 Ctrl+C 会停止本启动器创建的进程组；它不会按进程名清理机器上的其他 Python 程序。以相同 GPU 总量比较混部与分离，报告传输、阶段干扰和资源池空闲。还可在网页 `pd-transfer` 实验先手算字节和传输下界。

## 7. 数据、可观测与验收

至少保留：环境 freeze、模型 revision、完整启动命令、引擎日志、请求 JSON、缓存状态、错误/取消/超时、队列与执行时间、显存峰值、通信与 SLO 达标率。发布前验证输入边界、客户端断连、长请求、冷启动、OOM、worker 退出与流量突发的行为。

结课提交：同一协议两种引擎的对照、对一次性能变化的原因解释，以及哪条证据会推翻自己的判断。绝对分数受机器与并发运行任务影响，不把这里的 CPU 实测结果用于 GPU 容量规划。

官方版本依据：

- https://docs.vllm.ai/en/v0.8.5/serving/engine_args.html
- https://docs.vllm.ai/en/v0.8.5/getting_started/installation/gpu.html
- https://github.com/vllm-project/vllm/tree/v0.8.5/examples/online_serving
- https://github.com/sgl-project/sglang/tree/v0.4.6.post5
- https://huggingface.co/Qwen/Qwen3-0.6B/tree/c1899de289a04d12100db370d81485cdf75e47ca
