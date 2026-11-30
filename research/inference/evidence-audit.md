# 推理课程引用页码核对

逐条核对课程、互动实验与工程说明的 69 组唯一 `sourceId + locator`。26 篇论文对应的 54 组定位全部记录了固定 PDF 的 1 起始物理页码。15 组指向官方文档或源码，继续使用原来源链接。映射条目附所在页的连续短原文，保留 PDF 文本层的词形，只把换行等空白折叠成空格。

页码按课程问题选择。横跨多节的 locator 跳到其中与机制最直接相关的一页。例如：

- PagedAttention 的块表定位到第 6 页，引用计数与写时复制定位到第 7 页。第 7 页的图 8 和正文同时说明了共享引用与后续写入。
- DeepSeek-V2 MLA 的 Decoupled RoPE 定位到第 8 页。GQA、MQA、MLA 缓存容量的并列核算定位到第 9 页的表 1。
- DistServe 的 goodput 定义定位到第 2 页，通信代价到第 6 页，阶段放置求解到第 7 页。
- FlashAttention 的在线分块公式从第 4 页开始，第 5 页连接分块统计量、Algorithm 1 和 IO 分析。两个引用分别落在这两页。
- Qwen3-0.6B 的教学实验 locator 同时提到 model card 和推理支持。归档来源是 Qwen3 技术报告，第 3 页是该报告明确列出 0.6B 规格的页面。模型卡属于另一个发布入口。

使用相同 PyMuPDF 运行时直接从仓库归档 PDF 抽取证据所在页，与引文和 JSON 页索引核对。

```sh
output/pretraining-sources/.venv/bin/python scripts/inference-evidence.test.py --pdf --inventory .superpowers/inference/refs-inventory.json
# verified_anchors=54 papers=26 direct_pdf=True
```

[页码映射](../../src/data/inference/evidence-locations.json) · [离线核对脚本](../../scripts/inference-evidence.test.py)
