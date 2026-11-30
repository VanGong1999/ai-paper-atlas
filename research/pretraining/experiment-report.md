# 预训练 CPU 实测报告

2026 年 11 月 29 日在 Apple M4（arm64）上完成。系统为 macOS 15.7.3，Python 3.12.13、PyTorch 2.8.0、NumPy 2.2.6。两个模型均从随机权重开始，在 CPU 上使用一个 PyTorch 线程和固定种子。耗时是这一次运行的进程内墙钟时间，涵盖数据准备、训练、评估及主要产物生成。

[运行说明和实验机制](../../examples/pretraining/README.md) · [默认实测记录及每个评估点](../../examples/pretraining/results.json) · [实测图文检索热图](../../examples/pretraining/retrieval-example.html)

## 文本 · 字节级因果 Transformer

语料为此次实验编写的 50 段港口短文。先按文档划分 40 篇训练、10 篇验证，再编码为固定 UTF-8 字节词表。训练种子 23、划分种子 17，语料 SHA-256 为 `327812e26309843b839afe23fae1e4e7ca1a8dfb186d16f9aef010120a980607`。训练池有 3,067 个长 33 字节的窗口。默认运行用 32 字节上下文、批大小 16 和 2 层 Transformer，共 134,912 个可训练参数。每次验证对 1,078 个目标字节计分。

| 运行 | 梯度更新 | 训练 CE 起点 → 终点 | 验证 CE 起点 → 终点 | 最终验证字节困惑度 | 进程内耗时 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 默认 | 240 | 5.6992 → 1.6627 | 5.7038 → 1.8561 | 6.3991 | 5.00 秒 |
| 冒烟 | 8 | 5.6624 → 4.7885 | 5.6990 → 4.8301 | 125.2222 | 3.47 秒 |

CE 的单位为 nats/byte。默认每 20 步评估一次，留出 CE 在第 0、60、120、180、240 步依次为 5.7038、2.2987、2.1405、1.9880、1.8561。小模型捕捉到部分词形，样例仍有大量断词。下文是默认运行由固定种子直接采出的字节续写。

```text
At dawn, the raintwo bow arronte st the blo bog, tught ondo tt it tarred ce the rom ped the ey a the. The
```

两种断点检查均通过。单元测试比较了冒烟配置连续跑 5 步与 2 + 3 步恢复两条路径。默认命令比较了连续跑 240 步与 120 + 120 步恢复两条路径。CPU 上的模型参数、优化器状态、两个 RNG 状态、最终指标和样例均精确相等。默认分段点恰逢例行评估，整条评估曲线也完全相等。断在常规评估间隔中间时，曲线会额外记录该断点。

## 图文 · 彩色图形双塔

种子 41，训练和留出各有 8 个完整颜色与形状组合。默认共有 240 张训练图和 96 张留出图，9 个词均来自训练描述，模型有 22,521 个可训练参数。训练曲线是固定训练批次上的双向对比损失。留出 R@1 使用全部留出样本。

| 运行 | 梯度更新 | 固定训练批次损失 起点 → 终点 | 留出图搜文 R@1 | 留出文搜图 R@1 | 进程内耗时 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 默认 | 220 | 2.2113 → 0.2612 | 52 / 96（54.2%） | 7 / 8（87.5%） | 1.50 秒 |
| 冒烟 | 8 | 2.2110 → 0.8850 | 15 / 24（62.5%） | 5 / 8（62.5%） | 0.60 秒 |

默认的图搜文和文搜图 R@1 在训练前均为 12.5%，两个方向的均匀随机基线也都是 12.5%。两种配置的每类样本数不同，冒烟与默认两行分别对应自己的图像查询集。默认训练第 200 步固定批次的损失是 0.1638，第 220 步回升到 0.2612。图搜文有 44 张图的第一名描述错误。文搜图每条描述对应一组正确图，且描述查询只有 8 条。两项实测反映这套合成图对新组合的检索效果。

复跑默认配置时，曲线和检索分数完全一致。Chrome 在 1440 和 390 像素下通过浅色与深色模式检查，64 个分数和 8 张缩略图均加载，窄屏可用键盘横向滚动表格。

## 实际执行的命令

在仓库根目录运行。以下是本机采用的环境、训练与测试命令，README 中也提供了标准 `venv` 安装方式。

```sh
uv venv --python /opt/homebrew/bin/python3.12 output/pretraining-venv
PY=output/pretraining-venv/bin/python
uv pip install --python "$PY" -r examples/pretraining/requirements.txt

"$PY" -m unittest discover -s examples/pretraining -v
"$PY" examples/pretraining/text_train.py
"$PY" examples/pretraining/multimodal_train.py
"$PY" examples/pretraining/text_train.py --smoke --out-dir output/pretraining-labs/smoke
"$PY" examples/pretraining/multimodal_train.py --smoke --out-dir output/pretraining-labs/smoke
"$PY" examples/pretraining/text_train.py --steps 120 --out-dir output/pretraining-labs/interrupted
"$PY" examples/pretraining/text_train.py \
  --resume output/pretraining-labs/interrupted/text-checkpoint.pt \
  --steps 240 --out-dir output/pretraining-labs/resumed
```

9 项单元测试通过，覆盖文本数据分割、验证计数、未来信息掩码、有限且非零的梯度、精确恢复与更换语料校验，以及图文的组合留出、词表覆盖、两塔梯度、双向目标和检索计分。下面的检查核对默认命令生成的检查点和指标。

```sh
"$PY" - <<'PY'
import json
from pathlib import Path
import torch

root = Path("output/pretraining-labs")
runs = (root, root / "resumed")
left, right = [
    torch.load(run / "text-checkpoint.pt", map_location="cpu", weights_only=True) for run in runs
]
for key in ("model", "optimizer", "torch_rng", "batch_rng"):
    torch.testing.assert_close(left[key], right[key], atol=0, rtol=0)
left, right = [json.loads((run / "text-metrics.json").read_text()) for run in runs]
for key in ("curve", "sample", "steps", "split", "windows_seen"):
    assert left[key] == right[key], key
print("Default CLI resume matches exactly.")
PY
```

这组训练使用同题材短文和规则生成图形，度量集中于字节预测和合成组合检索。模型与数据专为教学设计，分数的适用范围由上述语料、切分、候选集和计分规则限定。
