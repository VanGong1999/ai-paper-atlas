"""Write an offline HTML heatmap using measured cosine scores and actual rendered images."""

import base64
from html import escape
from pathlib import Path
import struct
import zlib

import torch

from runtime import atomic_write


def image_data_url(image: torch.Tensor) -> str:
    # PNG scanlines use filter byte 0, then RGB channels per pixel.
    pixels = (image.permute(1, 2, 0) * 255).round().to(torch.uint8).numpy()
    height, width, _ = pixels.shape

    def chunk(kind: bytes, payload: bytes) -> bytes:
        return struct.pack(">I", len(payload)) + kind + payload + struct.pack(">I", zlib.crc32(kind + payload))

    header = struct.pack(">2I5B", width, height, 8, 2, 0, 0, 0)
    scanlines = b"".join(b"\x00" + row.tobytes() for row in pixels)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(scanlines)) + chunk(b"IEND", b"")
    return "data:image/png;base64," + base64.b64encode(png).decode("ascii")


def write_retrieval(
    path: Path,
    captions: list[str],
    images: torch.Tensor,
    scores: torch.Tensor,
    heldout: dict,
    steps: int,
) -> None:
    headings = "".join(f'<th scope="col">{escape(caption)}</th>' for caption in captions)
    rows = []
    for row_index, (image, caption, row_scores) in enumerate(zip(images, captions, scores, strict=True)):
        winner = row_scores.argmax().item()
        thumb = image_data_url(image)
        cells = []
        for column, score in enumerate(row_scores.tolist()):
            positive = "217" if score >= 0 else "28"
            lightness = 97 - 31 * abs(score)
            css_class = "reference" if row_index == column else ""
            star = '<span aria-hidden="true"> ★</span><span class="sr-only">行首选</span>' if column == winner else ""
            match = '<span class="sr-only">正确配对</span>' if row_index == column else ""
            cells.append(
                f'<td class="{css_class}" style="background:hsl({positive} 74% {lightness:.1f}%)">'
                f"{score:+.3f}{star}{match}</td>"
            )
        rows.append(
            f'<tr><th scope="row"><img src="{thumb}" width="30" height="30" alt="">'
            f' {escape(caption)}</th>{"".join(cells)}</tr>'
        )

    body = "\n".join(rows)
    html = f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>彩色几何图形 · 留出组合检索</title>
<link rel="icon" href="data:,">
<style>
:root {{ color-scheme: light dark; font: 16px/1.5 system-ui, sans-serif; }}
body {{ margin: 0; color: CanvasText; background: Canvas; }}
main {{ max-inline-size: 79rem; margin: auto; padding: clamp(1rem, 4vw, 3rem); }}
h1 {{ font-size: clamp(1.5rem, 4vw, 2.4rem); line-height: 1.15; }}
.stats {{ display: flex; flex-wrap: wrap; gap: .6rem 2rem; margin-block: 1.4rem; }}
.stats div {{ display: grid; gap: .2rem; }}
dt {{ font-size: .9rem; }}
dd {{ margin: 0; font-size: 1.5rem; font-weight: 700; }}
.scroll {{ position: relative; overflow: auto; }}
table {{ border-collapse: separate; border-spacing: .25rem; font-size: .88rem; width: 100%; min-width: 55rem; }}
th, td {{ padding: .5rem; text-align: center; white-space: nowrap; }}
th:first-child {{ text-align: left; }}
td {{ color: #121a29; font-variant-numeric: tabular-nums; }}
td.reference {{ box-shadow: inset 0 0 0 2px #14233a; }}
img {{ vertical-align: middle; margin-inline-end: .3rem; image-rendering: pixelated; }}
caption {{ text-align: left; font-weight: 700; padding-bottom: .6rem; }}
.sr-only {{ position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); }}
</style>
</head>
<body>
<main>
<h1>留出组合的图文检索</h1>
<p>彩色几何图形实验，CPU 训练 {steps} 步。模型训练时看过每种颜色和形状，以下八种具体配对均为留出组合。</p>
<dl class="stats">
<div><dt>图搜文 R@1 · {heldout['image_queries']} 张图</dt><dd>{heldout['image_to_text_recall_at_1']:.1%}</dd></div>
<div><dt>文搜图 R@1 · {heldout['caption_queries']} 条文本</dt><dd>{heldout['text_to_image_recall_at_1']:.1%}</dd></div>
<div><dt>均匀随机基线</dt><dd>{heldout['chance_recall_at_1']:.1%}</dd></div>
</dl>
<p id="legend">分值为余弦相似度，范围 −1 至 +1。蓝色表示正值，橙色表示负值。
方框标记正确配对，★ 标记该行得分最高的文本。下表每种组合只展示一张图，顶部指标使用全部留出图像。</p>
<div class="scroll" role="region" aria-label="相似度表，可横向滚动" tabindex="0">
<table aria-describedby="legend">
<caption>留出组合的余弦相似度示例</caption>
<thead><tr><th scope="col">查询图像</th>{headings}</tr></thead>
<tbody>
{body}
</tbody>
</table>
</div>
</main>
</body>
</html>
"""
    atomic_write(path, html.encode("utf-8"))
