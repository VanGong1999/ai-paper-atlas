# LLM Architecture Explorer 补全验收

日期：2026-11-30。原仓库继续开发；未提交、推送或发布，保留其他任务的未提交改动。

## 清单覆盖

- 11类、169个明确技术入口，逐项见`coverage.md`。82个入口复用76套既有机制；87项新增独立计算。原80全部保留，合计167套机制实现。目录重复的Expert Parallelism与同一机制的不同视角共享实现。
- 新87项都有独立深度讲解、数字例子和自测；原理段最短153字。每项阶段均有对应公式、0-based代码行索引、实际Shape和数值，不将语法检查当成训练模型运行。
- 94个模型版本条目对应附件89表行；35条已有精读图复用，另以配置证据与结构主题图展示新条目。未知公开信息不补造，Grok2.5等请求名与已验证名称分开。Falcon-H1采用并行Attention/SSM主题图；RWKV6规格与v4前置课程明确分开。
- 12类模型视图、23组同步比较、六大学习中心均接入。新169目录保留原80和原推理/预训练/论文入口。

## 数值与自动检查

- `PDF_PYTHON=output/pretraining-venv/bin/python node --test scripts/*.test.mjs`：375/375通过，日志`output/architecture-explorer-repository-tests.log`。此前预训练文案检查失败在最新全仓运行中已消失。
- 核心与扩展专项覆盖BPE merge ranks/Unigram Viterbi、独立QKV、Mask、容量溢出/残差、dispatch/combine守恒、T5 buckets/ALiBi/M-RoPE、online Softmax、selective scan/RWKV-v4、Patch/DFT、COW、采样边界、浮点RNE/TF32双舍入、MX/Q4_K字段、GPTQ零向量、AWQ等价变换、pipeline预算和collective守恒。
- 167段教学Python全部通过AST语法检查；683条公式全部严格KaTeX渲染通过。PyTorch/CUDA未实际执行，不称为GPU实测。
- TypeScript与独立生产构建：`npm run build -- --outDir output/architecture-build`通过。构建日志`output/architecture-explorer-build.log`；生成文件留在忽略的output目录。
- 既有29配置SHA逐份核对；新增46配置/53模型卡/4源码的固定revision和SHA由模型测试逐份核验，配置事实逐字段比对原JSON。

## 浏览器

`scripts/architecture-explorer.browser.js`实际结果：169技术、18布局、5种代表模型、12模型视图、23比较主题，页面错误0。18布局为1440/1024/390三宽度×技术/模型/比较三模式×明暗主题。

还验证了独立Q编辑影响权重、Unicode分词、自定义数值、Query选择、URL搜索与模型筛选刷新、鼠标悬浮、键盘固定、Esc关闭、原生全屏内部浮层归属。原有80机制与旧入口的既有验证保留；本轮生产回归也已通过：94个版本逐个打开，均保留12视图；完整61层展开与定位、5扩展实验、8个三维场景和6个原页面路由均正常，页面错误0。另实际验证了Qwen3-Next的状态层/KV层组切换、文字先修跳转及FP8逐位编码。日志`output/architecture-explorer-production-browser.log`。

浏览器日志`output/architecture-explorer-browser.log`。重要截图：
- `output/playwright/explorer-explorer-1440-light.png`
- `output/playwright/explorer-zoo-390-dark.png`
- `output/playwright/explorer-detail-QN05.png`
- `output/playwright/explorer-detail-MO16.png`
- `output/playwright/explorer-detail-MM02.png`
- `output/playwright/explorer-detail-GD11.png`
- `output/playwright/explorer-falcon-parallel.png`

## 独立复核与边界

独立审查修复了Array.map向Softmax误传temperature、量化载荷遗漏、GPTQ全零NaN、旧模型头维别名、窗口初值、模型混合结构错误暗示、筛选URL和文字先修按钮无法跳转等实际问题，并补充回归。可解析先修名链接稳定ID，普通数学概念显示为文字标签。

GPU延迟/带宽是明确参数下的教学估算。Q4_K保留逻辑字段与实际解码而非生成GGUF文件；GPTQ/AWQ保留核心数值思想而非完整搜索；音频使用真实短DFT/log1p而非完整Whisper mel前端；视觉Token压缩为透明均值基线；RWKV课堂注明v4。完整系统以页面原文和实现链接为准。

收尾：停止本任务的5191开发预览和5192生产预览；保留已有5190服务，并将受测标签返回169项技术入口。Git diff --check通过。
