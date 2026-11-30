# 预训练专题验收记录

日期：2026-11-29。分支：`codex/pretraining-topic`。入口：`/topics/pretraining`。

## 资料与内容

- 73/73 份固定版本原始 PDF 离线验证通过，共 2,443 页；67 份新增、6 份复用。所有文件的哈希、页数、身份与版本均有记录。
- 20 章课程、100 个分层段落与具体示例、20 道四选一自测题、14 个公式；课程中的 223 个原文引用均连到归档，其中 102 个有 PDF 页定位。
- 33 个明确模型变体，17 个文本、16 个多模态；418 个有原文定位的配方字段和 13 条保留协议的评测观测。未提取字段明确展示为待提取。
- 八个网页计算实验、18 个术语速查条目、两个可下载的 CPU 实验及真实测量结果。

## 自动检查

- `PDF_PYTHON=output/pretraining-venv/bin/python node --test scripts/*.test.mjs`：114/114 通过。
- `output/pretraining-venv/bin/python -m unittest discover -s examples/pretraining -v`：9/9 通过。
- `output/pretraining-venv/bin/python scripts/pretraining-source-refresh.test.py -v`：3/3 通过。
- `output/pretraining-venv/bin/python scripts/pretraining-sources.py --validate`：73/73 PDF 无网络核验通过。
- 根路径构建、`VITE_BASE=/ai-paper-atlas/ npm run build` 和 TypeScript 严格检查通过。原项目已有大 chunk 提示仍存在；新专题单独按需加载。
- 实验 ZIP 含 11 个源码、说明与实测文件，压缩包完整，无环境、权重、检查点或字节码。

## 浏览器检查

使用已有 Playwright CLI 和真实 Chrome，在开发端口 5190 运行 `scripts/pretraining-browser.js`：

- 五个专题模式 × 三种宽度（1440、1024、390）× 两种主题，共 30 组检查通过，无根级横向溢出。
- 20 章工程深度均可打开，公式无渲染错误；八个实验的控件改变实际计算或训练模块状态。
- 检查了四模型选择上限、详细比较、CSV 下载、来源弹层、键盘焦点、Escape、分类与搜索、进度持久化、移动目录、减少动画和存储不可用。
- 首页、论文库与七个既有论文路由完成移动窄屏回归；未捕获页面运行异常。
- 生产预览以匹配的 `VITE_BASE=/ai-paper-atlas/` 启动，专题、PDF 与实验 ZIP 在子路径下正常加载。

浏览器日志与截图保存在忽略提交的 `output/playwright/`。完整检查结果为 30 组响应式用例、20 章、8 个实验、0 个页面错误。

## 独立审查修复

独立审查发现三项问题，均先复现再修复：

1. 网络错误曾把有效来源改成不可用：现在校验并保留旧版本，刷新错误单独记录且返回失败状态；三项 Python 回归通过。
2. 手机切换章节保留深滚动位置：现在等待新章节提交后聚焦标题，并避开顶部固定导航；回归测得标题 y=145 px。
3. 梯度更新超出滑块范围：现在范围随计算值扩展，允许连续实数；30 次更新后数值约 4.73，控件上界为 5，数值保持同步。

专项浏览器复现脚本为 `scripts/pretraining-navigation.browser.js` 和 `scripts/pretraining-logit-range.browser.js`。

## 使用边界

报告值、教学数值和粗略预算分开解释；不同模型阶段和评测协议不混排。CPU 实验是专门编写短文和规则生成图形上的教学测量，保留生成断词和检索失败结果。部分训练配方字段尚未提取，未用推测填补。交付为当前项目本地实现，未发布线上。
