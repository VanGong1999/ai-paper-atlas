# 课程与工程整合验收

日期：2026-11-29。

## 实际交付

- 原20章保留顺序与进度ID，正文100→147节；新增47节包括21节入门解释。
- 工程问题127→151个，事实389→431条；八团队各加3个完整六层解释。
- 原315条审计记录，加45条原文方法/附录细节和4条显式预算推导，合计364条；全部有课程归属，原课程和工程全景直接展示与过滤，不只跳到独立明细页。
- 六组比较图、18个可切换指标、五条长窗路径、四行冻结矩阵。图表区分跨模型描述、报告内实验、阶段变化与SFT后结果。
- 比较字段共1,091项；从最初快照补齐86项并细化/修正112项，当前新增12个空白字段。
- 相关来源的70项剩余问题已在课程与工程案例下方提供来源入口，空白不自动认定为未披露。

## 数据与计算检查

`node --test scripts/pretraining-*.test.mjs`：44项通过、0失败。新测试先观察缺失模块、旧文定位与术语搜索失败，再实现并复跑。校验全部记录的唯一归属、阶段边界、图表数值/单位/来源、空值、全部20章与8团队补充、不可变快照与补丁防重。

预训练完整组件依赖范围的TypeScript检查通过：`npx tsc --noEmit -p output/pretraining-integration-tsconfig.json`。临时配置仅包含预训练数据、组件、页面及实际传递依赖，未改仓库正式tsconfig。

Vite根路径及`/ai-paper-atlas/`子路径打包通过；根产物dist，子路径验收产物output/pretraining-integration-subpath-dist。既有大chunk提示仍存在。`git diff --check`通过。

审计可重建：`node scripts/pretraining-integration-audit.mjs` 与 `node scripts/pretraining-extraction-audit.mjs`。本轮未增加或更换原文PDF。

## 浏览器

- integration.browser.js：20章均有至少7节工程深度正文和训练闭环提示；在各章直接读到全部364个不同明细ID。
- 六张图、18个指标切换通过；图表指定页来源、线性/对数几何、恒定批量预算变化、PT/SFT/推理边界和默认冻结矩阵通过。
- 验证表格始终展示更新估算的预算分母，切回batch指标后仍保留当前假设。
- 工程跨团队/领域案例、团队过滤、中英术语查询、推导过滤与回到相关章节并聚焦标题通过。
- 3宽度×2主题×4代表页面=24组无根溢出；无pageerror。
- integration-final.browser.js：新增6组响应布局、标签不折行、紧凑12px/标准14px、剩余缺口弹层与四个原模式入口通过；无pageerror。字号切换等待React提交后检查，不用固定延时。
- 原pretraining-browser.js回归：42组布局、20章、8实验、比较与导出、来源弹层、受限存储与既有单篇页面通过；无pageerror。
- 目视检查课程桌面与手机截图，图表沿用主题、密集排版，表格在自身区域滚动。最终六组截图位于output/playwright/pretraining-integration-final-*.png。

## 独立语义复核

审查新增47节、24个工程问题、45条原文细节及新图表的数字/范围，抽查固定原文。修正预算分母展示、BAGEL sigmoid后时间变量、Chinchilla直接出处；澄清GLM-5消融与正式QK/V形状，修正Moonlight不存在的§2.4/2.5定位。

GLM-130B固定v2 PDF p.4经栅格图确认采用√(2N)，保留此报告口径并写明版本，不以常见DeepNorm公式替换。Qwen2-Audio图3的小时数再次渲染目视核验。四项名义预算计算另做显式推导记录，不称原文实测。

复核是针对新增内容与高风险口径的检查，不宣称对114篇原文所有句子完成穷尽人工复核。

## 全仓并行工作边界

工作区还在同时新增architecture页面。本轮整仓测试最初186/187，通过之外的唯一失败是当时尚不存在的architecture/labs.ts；该文件写入后已单独复跑architecture-labs.test.mjs，3/3通过。

后续整仓`npm run build`的类型阶段另报ArchitectureGraph.tsx的ReactFlow colorMode属性和TensorScene.tsx未使用Text导入问题，均在此次预训练修改范围之外。预训练范围类型检查和Vite打包通过，不能把这些结果描述成全仓npm构建通过；本轮保留并行代码未作改写。
