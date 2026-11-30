# 模型架构专题验收

日期：2026-11-30。当前仓库直接实现，未推送、部署或提交。保留同一工作区中其他任务的改动。

## 内容与模型

- 35个具体架构版本、62个基础概念、80个核心组件、10个同步对比主题。80项均有存在原因、直觉、原理、至少3步拆解、可手算例子、收益/代价、使用场景、常见误解、先修入口和带解析的自测题。
- A20/B12按层组合，不虚构并行融合；G06训练MTP与G07推理验证分开；G07使用依赖提示词和已生成前缀的小递推模型，测试其贪心结果等于目标单独解码。
- 29份成功官方配置快照的SHA256已逐份核对；5份受限下载用明确标注的论文/代码转录。原始Transformer包含独立Encoder/Decoder。
- 图中真实配置维度与教学小矩阵维度分开。缓存是有效载荷，FLOPs按乘/加各一次；没有GPU吞吐或延迟实测。

## 自动检查

- `node --test scripts/architecture-*.test.mjs`：85/85通过，日志`output/architecture-tests.log`。
- 核心引擎30项算例覆盖Mask边界、多头缓存/投影/FLOPs、NoPE未旋转额外通道、MLA/latent cache读取、在线Softmax等价、分页地址、前缀条件推测验证、输入相关Delta门、真实仿射分块、SSD半可分核、路由反馈与逐项专家聚合。
- 80项教学代码均通过Python AST语法检查；代码为依赖命名输入/权重的教学片段，未将语法检查声称为PyTorch模型端到端运行。
- TypeScript检查及生产构建通过：`npm run build -- --outDir output/architecture-build`，日志`output/architecture-build.log`。构建仅输出至独立目录。
- 全仓检查`PDF_PYTHON=output/pretraining-venv/bin/python node --test scripts/*.test.mjs`为308/309通过。唯一失败来自预训练模块`pretraining-integration.test.mjs:36`的principle/caution文案长度条件；单独重跑该文件仍为5/6，未更改其所属内容。日志`output/architecture-full-tests.log`与`output/architecture-pretraining-recheck.log`。

## 浏览器与视觉

以Playwright CLI在独立预览端口验收。普通/全屏悬浮解释、焦点/Enter固定、Esc关闭、播放/暂停/单步/seek、公式与代码高亮、参数变化、Tensor数值与阅读进度纳入检查。连线使用透明加宽命中区域，避免必须精确指到细线。快速手动定位层号时取消初始化重定位，并暂停步骤跟随，防止视角被拉回；开发浏览器直接跳第61层后稳定保持定位。

- 1440/1024/390三宽度，架构/核心/对比三模式，明暗主题，共18种布局检查。
- 80个核心组件逐个打开并跳至末步骤，检查独立讲解、代码高亮与公式。
- DeepSeek-V3、GPT-2、Qwen3-Next、Gemma4-MoE、Kimi Linear、Nemotron Super和原始Transformer等结构检查。
- 状态图独立语义布局：Q/K/V和门分支、旧状态、保留、预测、误差、外积、合并、Query读取；F01/F02采用独立向量状态图。全历史状态快照从S1编号，仿射/块矩阵放在辅助数值区。

最终核心浏览器验收通过：18种布局、7种代表模型、80个组件、10组对比，页面运行错误0。另验证了共享输入修改影响全部面板、连线实际命中、全屏悬浮层归属、暂停停步和减少动画偏好。日志`output/architecture-refinement-browser.log`。全屏自动化前需将受测标签带到前台，以满足浏览器焦点/用户激活要求。

生产预览回归通过：完整61层展开与快速定位、5项扩展实验、8个Three.js场景、已学状态刷新、长短机制切换、演进模型钻取、禁用WebGL和本地存储降级，以及6个原页面路由。原生架构精读图全屏下的ConceptHelp浮层也通过归属检查。页面运行错误0；日志`output/architecture-regression-browser.log`。

## 截图

- 精读图：`output/playwright/architecture-refined-plate.png`
- 状态计算：`output/playwright/refined-delta-semantic.png`
- 三维矩阵：`output/playwright/architecture-final-3d-detail.png`
- 响应式：`output/playwright/refined-{architecture,components,comparison}-{1440,390}-{light,dark}.png`

## 运行边界

所有交互都运行确定性的小矩阵。分块切换验证数学等价，未在浏览器运行CUDA/Triton内核；SSM、Mamba与推测解码属于标明假设的机制示例，完整模型以组件内原文链接为准。禁用WebGL时使用二维数值；本地存储不可用时不阻断学习。

验收结束：停止本任务占用的5191开发预览与5192生产预览；保留原有5190服务，受测标签已返回5190的80项核心组件入口。
