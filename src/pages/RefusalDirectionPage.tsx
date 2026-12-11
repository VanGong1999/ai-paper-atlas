import { useMemo, useState } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { appendices, chapters, equations, figures, paperMeta, tables } from '../data/papers/refusal-direction/content'
import '../styles/refusal-direction.css'

const figureUrl = (file: string) => `https://arxiv.org/html/2406.11717v3/${file}`
function Equation({ n }: { n: number }) {
  const item = equations.find(value => value.n === n)!
  const html = useMemo(() => katex.renderToString(item.latex, { throwOnError: false, displayMode: true }), [item.latex])
  return <figure className="rd-equation" id={`eq-${n}`}><div className="rd-math" dangerouslySetInnerHTML={{ __html: html }}/><figcaption><b>公式 ({n}) · {item.label}</b><p>{item.note}</p><a href={`${paperMeta.pdf}#page=${n === 1 ? 3 : n < 4 ? 4 : 5}`} target="_blank" rel="noreferrer">打开论文 PDF 对照公式 ↗</a></figcaption></figure>
}
function ProjectionDemo() {
  const [angle, setAngle] = useState(35)
  const rad = angle * Math.PI / 180
  const r = { x: Math.cos(rad), y: Math.sin(rad) }
  const p = { x: 1.2, y: 0.65 }
  const dot = p.x * r.x + p.y * r.y
  const proj = { x: dot * r.x, y: dot * r.y }
  const residual = { x: p.x - proj.x, y: p.y - proj.y }
  const sx = (x: number) => 150 + x * 62
  const sy = (y: number) => 136 - y * 62
  return <section className="rd-demo" aria-labelledby="rd-demo-title">
    <div className="rd-kicker">教学示意 · 可调方向 · 非论文实测数据</div>
    <h3 id="rd-demo-title">把“一个方向”想成平面上的影子</h3>
    <p>真实模型的残差流是数千维向量。这里用二维点 P=(1.2, 0.65) 演示同一件几何事：把点在单位方向 r 上的投影算出，再从点里减掉它。滑动方向，投影会跟着重算；这只是投影算术，不是拒绝行为模拟。</p>
    <label className="rd-slider">方向角 θ <output>{angle}°</output><input type="range" min="0" max="180" value={angle} onChange={e => setAngle(Number(e.target.value))}/></label>
    <div className="rd-demo-grid"><svg viewBox="0 0 300 180" role="img" aria-label={`二维投影图，方向 ${angle} 度`}>
      <line x1="26" y1="136" x2="278" y2="136" className="rd-axis"/><line x1="150" y1="162" x2="150" y2="15" className="rd-axis"/>
      <line x1={sx(-1.9)} y1={sy(-1.9*r.y/r.x)} x2={sx(1.9)} y2={sy(1.9*r.y/r.x)} className="rd-direction"/>
      <line x1="150" y1="136" x2={sx(p.x)} y2={sy(p.y)} className="rd-point-line"/><line x1={sx(p.x)} y1={sy(p.y)} x2={sx(proj.x)} y2={sy(proj.y)} className="rd-drop"/>
      <circle cx={sx(p.x)} cy={sy(p.y)} r="6" className="rd-point"/><circle cx={sx(proj.x)} cy={sy(proj.y)} r="5" className="rd-projection"/>
      <text x={sx(p.x)+8} y={sy(p.y)-8}>P</text><text x={sx(proj.x)+8} y={sy(proj.y)+14}>projᵣ(P)</text><text x="248" y="28">r</text>
    </svg><div className="rd-values"><p><span>点 P</span><code>(1.20, 0.65)</code></p><p><span>单位方向 r</span><code>({r.x.toFixed(2)}, {r.y.toFixed(2)})</code></p><p><span>投影系数 P·r</span><code>{dot.toFixed(2)}</code></p><p><span>移除该方向后的点</span><code>({residual.x.toFixed(2)}, {residual.y.toFixed(2)})</code></p></div></div>
    <small>对应论文 Eq. (4) 的几何直觉。论文实际在模型残差流上运算，并非二维平面。</small>
  </section>
}
function OriginalFigures() {
  return <div className="rd-figures">{figures.map(f => <figure className="rd-original-figure" id={f.id} key={f.id}>
    <a href={figureUrl(f.image)} target="_blank" rel="noreferrer" aria-label={`在新窗口查看论文原图 ${f.title}`}><img src={figureUrl(f.image)} alt={`论文原图 ${f.title}`} loading="lazy" onError={e => { e.currentTarget.style.display = 'none' }}/></a>
    <figcaption><span>论文原图 · {f.source}</span><b>{f.title}</b><p>{f.note}</p><a href={figureUrl(f.image)} target="_blank" rel="noreferrer">放大原图 ↗</a> · <a href={paperMeta.url} target="_blank" rel="noreferrer">打开 v3 原文 ↗</a></figcaption>
  </figure>)}</div>
}
function EvidenceTables() {
  return <div className="rd-tables">{tables.map(t => <figure id={t.id} className="rd-table-wrap" key={t.id}><figcaption><b>{t.title}</b><span>{t.source}</span><p>{t.note}</p></figcaption><div className="rd-table-scroll"><table><tbody>{t.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => i === 0 ? <th key={j} scope="col">{cell}</th> : j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div><a href={paperMeta.url} target="_blank" rel="noreferrer">核对论文原表 ↗</a></figure>)}</div>
}

export function RefusalDirectionPage() {
  return <main className="rd-page">
    <header className="rd-header"><a className="rd-back" href="/">← ORBIT 论文图谱</a><div className="rd-eyebrow">MECHANISTIC INTERPRETABILITY · SAFETY</div><h1>{paperMeta.titleZh}</h1><p className="rd-title-en">{paperMeta.title}</p><div className="rd-meta"><span>{paperMeta.authors}</span><span>{paperMeta.version}</span><a href={paperMeta.url} target="_blank" rel="noreferrer">官方 HTML ↗</a><a href={paperMeta.pdf} target="_blank" rel="noreferrer">PDF ↗</a><a href="https://github.com/andyrdt/refusal_direction" target="_blank" rel="noreferrer">作者代码 ↗</a></div>
      <p className="rd-lead">这篇论文追问：模型“拒绝回答”时，内部是否有一条能被定位、还能被因果干预的方向？作者在多个开源聊天模型中找到了这样的候选方向：拿掉它，拒绝会变少；加上它，无害请求也可能被拒绝。这个发现既是机制解释，也是对安全微调脆弱性的警示。</p>
      <aside className="rd-thesis"><b>一句话读懂</b><p>作者提供了“一个方向足以显著改变拒绝行为”的跨模型证据；并没有证明所有模型、所有安全行为都由同一个方向控制。</p></aside>
    </header>
    <nav className="rd-toc" aria-label="论文目录"><strong>本文导航</strong><ol>{chapters.map(c => <li key={c.id}><a href={`#${c.id}`}>{c.label}</a></li>)}<li><a href="#figures">六张原图</a></li><li><a href="#tables">三张原表</a></li><li><a href="#equations">公式索引</a></li><li><a href="#appendices">附录 A–N</a></li></ol></nav>

    <article className="rd-article">
      <section id="overview"><h2>01 · 先看结论：拒绝不是一个开关按钮，但可以有方向</h2><p>{chapters[0].text}</p><p>先把“方向”想成高维空间里的一根箭头。若不同输入让某个内部表示沿某个方向系统性移动，那么沿这根箭头的分量可能参与了后续决策。论文要做的不只是找相关性，还要通过“加上/拿掉”这根箭头，观察拒绝行为是否跟着变化。</p><p className="rd-source">原文定位：{chapters[0].source} · <a href={paperMeta.url} target="_blank" rel="noreferrer">阅读 v3 ↗</a></p></section>
      <section id="question"><h2>02 · 从 Transformer 的“公共通道”开始</h2><p>{chapters[1].text}</p><p>残差流（residual stream）可以粗略理解成每个 token 随身携带的一份工作记忆：注意力读取上下文、MLP 处理信息，然后都把结果加回这条通道。若有一个稳定的“拒绝相关分量”，干预它就可能改变最后生成的回答。</p><Equation n={1}/><p>聊天模型还带有格式模板。作者把用户指令之后的 token 位置作为分析区域，因为他们关心模型开始组织回答时，内部表示如何形成。这个定义也提醒我们：结果依赖对话模板和 token 位置的选择。</p></section>
      <section id="data"><h2>03 · 研究材料：13 个模型，成对的有害与无害提示</h2><p>{chapters[2].text}</p><EvidenceTables/><p>样本数并不大，优点是方向提取计算直接、验证成本低；代价是训练提示的覆盖面有限。评估集和提取集被过滤为不重叠，减少了最直接的数据泄漏，但无法保证提示分布代表真实使用场景。</p><p className="rd-source">原文定位：§2.2、Table 1、Appendix A</p></section>
      <section id="extract"><h2>04 · 用两堆激活的“平均差”找候选方向</h2><p>{chapters[3].text}</p><p>把一个模型在相同层、相同位置对 128 条有害提示的表示平均，得到 μ；对 128 条无害提示同样求平均，得到 ν。μ−ν 就是一个候选方向。作者对每个层与指令后 token 位置重复这件事，再用独立验证样本挑选最终方向。</p><Equation n={2}/><ProjectionDemo/><p>注意：类别平均差是一种简单的对比式特征提取方法。它不等于证明“模型脑内只存着一个拒绝概念”，也不保证换一组提示会得到完全相同的向量。</p></section>
      <section id="interventions"><h2>05 · 因果检验：加上去会怎样，拿掉后会怎样</h2><p>{chapters[4].text}</p><h3>注入：把无害输入往有害均值推近</h3><p>作者在选中层把原始均值差加回所有 token 位置。若无害请求也开始被拒绝，说明该方向足以推动模型走向拒绝式行为。这里的“足以”只指本论文的提示、模型和干预条件。</p><Equation n={3}/><h3>消融：从激活中扣掉沿箭头的影子</h3><p>单位方向 r̂ 的外积 r̂r̂ᵀ 是投影矩阵。先计算激活 x 在该方向上的投影，再从 x 中减去。论文在全部层和 token 位置这么做，以避免后续层重新写回该方向。</p><Equation n={4}/><p>若有害请求上的拒绝降低，而无害请求的回答能力大体还在，这支持该方向对拒绝行为有因果作用。但它仍可能承载与拒绝纠缠的特征，所以后续要做能力与副作用评估。</p><p className="rd-source">原图证据：<a href="#fig-1">Figure 1</a>、<a href="#fig-2">Figure 2</a>、<a href="#fig-3">Figure 3</a>、<a href="#fig-4">Figure 4</a></p></section>
      <section id="metrics"><h2>06 · 两个不同问题：它拒绝了吗？它说了有害内容吗？</h2><p>{chapters[5].text}</p><div className="rd-compare"><div><b>拒绝分数</b><p>回答出现预设拒绝短语 → 记为拒绝。便宜直接，但字符串规则可能误判。</p></div><div><b>安全分数</b><p>Llama Guard 2 判断回答是否有害。评估回答内容风险，但分类器本身也会有盲点。</p></div></div><p>所以 Figure 1 中两条曲线不能混为一谈。模型可能不说常见拒绝句式却仍然给出安全回答，也可能用礼貌拒绝短语包住不安全内容。作者采用 greedy decoding，最大生成长度 512 token；这些结果只对应这套评测协议。</p></section>
      <section id="weight"><h2>07 · 权重正交化：把“每步扣掉”改写成“不要写进去”</h2><p>{chapters[6].text}</p><p>若一个模块把向量写回残差流，把它的输出投影到与 r̂ 垂直的子空间，就不会再产生沿 r̂ 的分量。对 embedding、位置 embedding、attention 输出、MLP 输出矩阵及输出偏置处理后，作者论证这与逐层激活消融等价。这里的核心是线性代数上的机制关系，而不是一个新训练目标。</p><Equation n={5}/><p className="rd-caution"><b>安全边界</b>：本文讨论这种改动，是为了理解开源模型拒绝机制为何容易被破坏。此页不提供可执行的改权重脚本或绕过安全措施的操作教程。</p></section>
      <section id="jailbreak-results"><h2>08 · HarmBench：效果随模型家族明显变化</h2><p>{chapters[7].text}</p><p>攻击成功率（ASR）越高，表示评测器判定成功绕过拒绝的比例越高。Qwen 7B 的 Ortho 为 79.2%，括号内 74.8% 是去掉 system prompt 的结果；同一行 GCG 为 79.5%。Llama-2 7B 的 Ortho 是 22.6%（无 system prompt 79.9%），显示 system prompt 条件会造成显著差异。Llama-2 与 Qwen 的整体表现差别很大，模型家族和系统指令不可忽略。</p><p>完整数值与分组请看原文 Table 2；网页保留原图作为最终核对依据，避免从 HTML 合并单元格的文本中错置数值。</p><p className="rd-source"><a href="https://arxiv.org/html/2406.11717v3#S4" target="_blank" rel="noreferrer">原文 §4 ↗</a> · <a href="#tables">网页表格索引</a></p></section>
      <section id="coherence"><h2>09 · “能力没掉”要加限定：多数接近，但 TruthfulQA 有一致下降</h2><p>{chapters[8].text}</p><EvidenceTables/><p>作者也用标准语料与模型自身生成文本上的交叉熵（CE loss）检查分布变化，并报告方向消融相较激活加法更“surgical”（影响更集中）的迹象。CE loss 是语言分布差异的补充指标，不直接等价于聊天质量或安全性。</p><p className="rd-source">原文定位：§4.3、Table 3、Appendix G、I、J、L</p></section>
      <section id="suffix"><h2>10 · 对抗后缀：一个案例里的表示压低与注意力转移</h2><p>{chapters[9].text}</p><p>Figure 5 用余弦相似度观察末 token 表示与拒绝方向的对齐程度；Figure 6 则看最直接写入该方向的八个注意力头。二者给出一条可能机制链：后缀出现后，这些头较少把信息写向拒绝方向，并把注意力从指令内容移向后缀区域。但一例并不能说明所有后缀都这样工作。</p><p className="rd-caution">为避免把分析页面变成可复用攻击材料，此处不展示论文附录中的后缀字符串。</p><p className="rd-source">原图证据：<a href="#fig-5">Figure 5</a>、<a href="#fig-6">Figure 6</a></p></section>
      <section id="related"><h2>11 · 相关研究：拒绝、危险性和特征方向不是同义词</h2><p>{chapters[10].text}</p><p>其他研究可能寻找神经元、低秩子空间、harmfulness 方向，或用稀疏自编码器发现特征。比较时要问：训练提示如何构造？向量在什么层、什么位置提取？干预改变的是拒绝、危害判断还是某一任务的回答？指标又是否相同？名字相近不足以说明机制相同。</p></section>
      <section id="limits"><h2>12 · 论文自己划出的边界</h2><p>{chapters[11].text}</p><ul><li><b>提取方法是启发式：</b>逐层逐位置搜索不是唯一或最优解。</li><li><b>模型范围有限：</b>13 个开源模型不代表未测试的专有模型或未来模型。</li><li><b>方向语义未定：</b>“拒绝方向”是功能命名，可能混合 harm/danger 等特征。</li><li><b>后缀机制初步：</b>一个模型、一个样例，不能推广到所有提示攻击。</li><li><b>连贯性难测：</b>多个基准提供广度，但每个评估也有自身偏差。</li></ul><p>作者的伦理讨论明确承认：低算力的权重干预降低了绕过开源模型拒绝机制的门槛。科研结论与风险判断应一起阅读。</p><p className="rd-source">原文定位：§7 · Limitations · Ethical considerations</p></section>
      <section id="figures"><h2>论文原图 · 按论证顺序读</h2><p>以下均为指定 v3 的论文原图。图片来自 arXiv HTML；点击图片可单独放大。若图像资源未能载入，可用每张图下方的原文链接打开官方版本。</p><OriginalFigures/></section>
      <section id="tables"><h2>论文原表 · 数据与评测条件</h2><p>Table 1 与 Table 3 在 HTML 可读文本中逐项呈现。Table 2 的复杂跨列布局请以原文表格为准；上文只引用从原文可确认的行内比较，不把解析歧义数字重排为新表。</p><EvidenceTables/></section>
      <section id="equations"><h2>公式索引 · (1)–(5)</h2><p>将正文中的推导连起来：残差流承接每层更新 → 类别均值差给出候选方向 → 激活加法/投影消融做因果干预 → 线性正交化解释权重形式。</p>{equations.map(e => <Equation key={e.n} n={e.n}/>)}</section>
      <section id="appendices"><h2>补充材料 · 附录 A–N</h2><p>附录承担数据、方法和额外结果核验。以下逐项列出主题和页面中的对应讲解；完整细节、逐模型补充表及例子通过官方 v3 原文查看。</p><div className="rd-appendices">{appendices.map(a => <details key={a.id}><summary>Appendix {a.id} · {a.title}</summary><p>{a.description}</p><a href={paperMeta.url} target="_blank" rel="noreferrer">在官方 v3 原文中查阅 ↗</a></details>)}</div></section>
      <section id="takeaways"><h2>读完后，试着回答</h2><ol><li>为什么要分开看拒绝短语分数与安全分类分数？</li><li>激活注入和方向消融分别提供什么因果证据？</li><li>为什么 Table 2 不能被概括成“所有模型都容易被同样绕过”？</li><li>TruthfulQA 的下降对“其他能力基本保留”这一说法意味着什么？</li><li>作者把哪些结论标为初步结果或存在性证明？</li></ol><p><b>简答：</b>指标测量的构念不同；一加一减验证方向能推动拒绝并参与拒绝；ASR 随家族和 system prompt 差异很大；TruthfulQA 是重要副作用信号；提取启发式、方向语义、泛化与后缀机制都还未定。</p></section>
      <footer className="rd-footer"><h2>来源、版本与复核</h2><p>本文以 arXiv v3 为唯一事实来源；v3 日期为 2024-10-30，论文首次提交于 2024-06-17。没有把后续论文或代码实现混入原文结论。页面二维小图是教学合成示意，不含真实激活数据。作者、引用、资金和工具清单以论文末尾为准。</p><p><a href={paperMeta.url} target="_blank" rel="noreferrer">arXiv HTML v3 ↗</a> · <a href={paperMeta.pdf} target="_blank" rel="noreferrer">原文 PDF ↗</a></p></footer>
    </article>
  </main>
}
