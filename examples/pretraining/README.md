# 两个 CPU 预训练实验

这两个实验从随机权重开始，分别学习下一个字节和图文匹配。它们规模小、数据可查看，适合跟踪输入张量、目标函数、参数更新和验证分数。实验使用专门编写的短文和程序绘制的图形，适用范围就是这两套教学数据。

[实测报告](../../research/pretraining/experiment-report.md) · [默认运行数据](results.json) · [实测检索热图](retrieval-example.html)

## 本地运行

在仓库根目录使用 Python 3.12。首次安装需要下载 PyTorch 和 NumPy。训练、断点恢复和热图生成都在本机 CPU 上进行，数据和初始权重均在本地准备。

```sh
python3.12 -m venv output/pretraining-venv
PY=output/pretraining-venv/bin/python
"$PY" -m pip install -r examples/pretraining/requirements.txt

"$PY" examples/pretraining/text_train.py --smoke --out-dir output/pretraining-labs/smoke
"$PY" examples/pretraining/multimodal_train.py --smoke --out-dir output/pretraining-labs/smoke
"$PY" examples/pretraining/text_train.py
"$PY" examples/pretraining/multimodal_train.py
"$PY" -m unittest discover -s examples/pretraining -v
```

默认输出位于 `output/pretraining-labs/`。文本实验生成 `text-metrics.json` 和 `text-checkpoint.pt`。图文实验生成 `multimodal-metrics.json` 和可直接用浏览器打开的 `multimodal-retrieval.html`。两个脚本都接受 `--out-dir`，可把多次运行各自保留。冒烟模式各跑 8 步，适合检查运行环境。

## 文本实验 · 下一个字节

[harbor-notes.txt](harbor-notes.txt) 是 Codex 为本实验新写的 50 段英文港口短文，每行一段。脚本先用固定种子按整篇划分 40 篇训练、10 篇验证，再将 UTF-8 字节映射到固定的 0–255 编号。比如，训练窗口内连续 33 个字节 `[x₀, …, x₃₂]` 产生输入 `[x₀, …, x₃₁]` 和目标 `[x₁, …, x₃₂]`，切窗只在一篇内进行。默认每步从训练窗口有放回地抽取 16 条，输入及目标形状都是 `[16, 32]`。

字节嵌入加位置嵌入后形状为 `[16, 32, 64]`。两层 Transformer 的注意力只能读取当前或之前的位置。线性预测头生成 `[16, 32, 256]` 个 logits，逐位置的交叉熵对下一个字节的正确编号取负对数概率。调用 `loss.backward()` 后，梯度传到预测头、注意力、前馈层和嵌入。脚本检查梯度范数有限，在裁剪后让 AdamW 更新参数。

评估时关闭 dropout，将每篇划成最多 32 个目标的连续块，忽略末尾填充。每篇第一个字节用于开启上下文，从第二个起每个字节都恰好计分一次。两条曲线分别使用全部训练文档和全部验证文档，单位都是 nats/byte。验证字节困惑度等于 `exp(验证交叉熵)`，在同一字节编码和切块规则下，值越低表示模型给正确字节分配的概率总体越高。采样从 `At dawn, ` 开始，逐字节采样 96 次，输出可能出现断词和 Unicode 替换字符。

**恢复训练。** `--steps` 是累计目标。下面的第二条命令从第 120 步继续，执行额外 120 步。检查点保存模型、优化器、用于 dropout 的 PyTorch RNG、抽取窗口的 RNG、完成步数、窗口计数、配置和语料哈希。更换语料会让恢复报错。可用 `--corpus` 指定同格式的 UTF-8 文件，至少需要 5 个互异段落，且每段字节数须大于上下文长度。

```sh
"$PY" examples/pretraining/text_train.py --steps 120 --out-dir output/pretraining-labs/interrupted
"$PY" examples/pretraining/text_train.py \
  --resume output/pretraining-labs/interrupted/text-checkpoint.pt \
  --steps 240 --out-dir output/pretraining-labs/resumed
```

## 图文实验 · 两个编码器

程序绘制 `[3, 24, 24]` 的 RGB 图像，改变图形大小、位置、亮度和背景噪声。4 种颜色乘 4 种形状得到 16 个组合，8 种用于训练，另外 8 种整组留出。训练中每种颜色和形状均出现两次。例如，训练中有红色三角形和绿色圆形，验证中有红色圆形。描述 `a red circle` 的每个词都在训练词表里，整句组合只出现在验证。默认生成 240 张训练图和 96 张验证图。

每步从 8 个训练组合各抽取一张图，与 8 条互异的描述组成一批。图像 CNN 读取 `[8, 3, 24, 24]`，文本编码器读取 `[8, 3]` 个词编号并对词嵌入取均值。两塔各输出 `[8, 32]` 的单位向量。两组向量相乘得到 `[8, 8]` 相似度矩阵，乘以可学习的正缩放因子后，对行和列分别做交叉熵，再取两者均值。行内目标是图像对应的文本，列内目标是文本对应的图像。反向传播从同一目标更新两塔与缩放参数，也让同批其它组合充当负样本。

训练曲线固定取每个训练组合的第一张图，便于比较各步的对比损失。检索验证使用所有留出图和所有留出描述，按未缩放的余弦相似度排序。图搜文 R@1 在 96 张图上检查第一名描述是否正确。文搜图 R@1 在 8 条描述上检查第一名图像是否属于匹配组合，同一组合的任一张图都算正确。两个方向的随机基线都是 12.5%，但查询数和候选池不同。热图为每一类展示一张真实生成的图和对应的 8 个分数，热图顶部的 R@1 使用全部留出样本。

## 如何继续实验

文本实验的下一步可以更换题材相关度更低的验证文档，通过不同训练语料观察验证曲线何时与训练曲线分开。当前 10 篇验证文本来自同一港口题材，字节级指标适合这个受控设置。图文实验可以增加形状或背景变化，或换另一组留出配对再训练；默认文搜图只有 8 条查询，一条查询便对应 12.5 个百分点。训练损失、留出组合检索和生成文本分别回答不同问题，各自使用自己的数据和指标解释。
