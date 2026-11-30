import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/ctc-paper.css'

const chapters = [
  ['idea','为什么需要 CTC','不必为每一帧手工标注对应字符；直接最大化目标标签序列的概率。'],
  ['collapse','路径、blank 与重复','不同帧路径经 B 折叠后可以成为同一标签序列。'],
  ['sum','从路径求和到动态规划','前向变量把指数多条路径的求和压缩为有限状态递推。'],
  ['torch','读懂 PyTorch 张量','区分时间长度、批次、类别数和每个样本的有效长度。'],
  ['train','训练、解码与边界','CTC loss 是序列负对数似然；贪心路径不总是最可能标签。'],
  ['evidence','论文实验与来源','回到 2006 年论文的 TIMIT 设置和实验结论。'],
] as const
const paths = [
  ['a','—','a','b','—'],
  ['—','a','a','b','—'],
  ['a','—','b','b','—'],
  ['a','b','—','b','—'],
]
function collapse(path:string[]) { let prev=''; const out:string[]=[]; for(const t of path){if(t!==prev&&t!=='—')out.push(t);prev=t} return out.join('') }
const probs = [
  [0.65,0.25,0.10],[0.35,0.55,0.10],[0.55,0.20,0.25],[0.15,0.65,0.20],[0.20,0.20,0.60],
]
export function CtcPage(){
 const [chapter,setChapter]=useState<string>('idea'),[pathIndex,setPathIndex]=useState(1),[target,setTarget]=useState('ab')
 const decoded=useMemo(()=>collapse(paths[pathIndex]),[pathIndex])
 const valid=target.length<=5 && target.length>0
 return <div className="ctcp"><header><Link to="/">← ORBIT / PAPER ATLAS</Link><strong>CTC <small>CONNECTIONIST TEMPORAL CLASSIFICATION · ICML 2006</small></strong><a href="https://www.cs.toronto.edu/~graves/icml_2006.pdf" target="_blank" rel="noreferrer">论文 PDF ↗</a></header><div className="ctcp-layout"><nav><small>学习路径 · 6 节</small>{chapters.map(([id,title],i)=><button key={id} className={chapter===id?'active':''} onClick={()=>setChapter(id)}><i>0{i+1}</i>{title}</button>)}<p>Graves et al.<br/>ICML 2006 · 8 页</p></nav><main>
 <section className="ctcp-intro"><div className="eyebrow">{chapters.find(c=>c[0]===chapter)?.[1]} <span>· Graves et al., 2006</span></div><h1>从帧级概率，到标签序列</h1><p>网络每个时间步输出一个字符或 blank 的概率分布。CTC 定义多对一折叠规则，并把所有能折叠成目标的路径概率相加：无需逐帧对齐标签。</p></section>
 {chapter==='collapse' || chapter==='idea' ? <section className="ctcp-panel"><div className="panel-head"><div><small>可操作示例 · 教学路径</small><h2>这条路径会折叠成什么？</h2></div><span>— = blank</span></div><div className="pathrow">{paths[pathIndex].map((t,i)=><div className={t==='—'?'blank':''} key={i}><small>t={i+1}</small>{t}</div>)}</div><div className="rule">① 合并相邻重复　→　② 删除 blank</div><div className="result">{paths[pathIndex].join(' ')} <b>→</b> {decoded}</div><div className="path-buttons">{paths.map((_,i)=><button className={pathIndex===i?'selected':''} key={i} onClick={()=>setPathIndex(i)}>路径 {i+1}</button>)}</div><p className="note">注意顺序：先合并相邻重复，再移除 blank。因此 <code>a a → a</code>，但 <code>a — a → aa</code>。重复字符的目标“aa”至少需要 3 帧（a、blank、a）。</p></section> : null}
 {chapter==='sum'||chapter==='train' ? <section className="ctcp-panel"><div className="panel-head"><div><small>CTC 的概率目标</small><h2>把所有合法路径的概率加起来</h2></div><span>教学数值示意</span></div><div className="equation">p(z | x) = Σ<sub>π : B(π)=z</sub> p(π | x),　p(π | x)=∏<sub>t=1…T</sub> y<sup>t</sup><sub>πₜ</sub></div><div className="dp-flow"><article><b>扩展目标</b><strong>— a — b —</strong><small>blank 插入首尾及字符之间</small></article><b>→</b><article><b>状态递推</b><strong>停留 / 前进 / 跳过</strong><small>相隔字符相异时才允许跳过 blank</small></article><b>→</b><article><b>合并终态</b><strong>αT(S) + αT(S−1)</strong><small>最后 blank 状态 + 最后字符状态</small></article></div><p className="note">前向动态规划在 O(T·U) 个状态上累加概率，不枚举指数级路径。实现中通常用 log-space / log-sum-exp 避免连乘导致下溢。CTC loss = −log p(z|x)。</p><div className="equation small-eq">重复目标字符不能直接跨状态跳过：目标 aa 的扩展为 — a — a —，中间 blank 是必经状态。</div></section> : null}
 {chapter==='torch' ? <section className="ctcp-panel"><div className="panel-head"><div><small>PyTorch 2.15 · nn.CTCLoss</small><h2>输入张量与每条序列的有效长度</h2></div><span>batch_first=False</span></div><div className="tensor-demo"><div className="tensor"><label>log_probs</label><strong>[T, N, C]</strong><small>[5, 2, 3] · log-softmax 后</small><div className="tensor-grid">{probs.map((row,t)=><div key={t}><i>t{t+1}</i>{row.map((p,c)=><span key={c} title={`time=${t+1}, class=${['a','b','blank'][c]}: ${p}`}>{p.toFixed(2)}</span>)}</div>)}</div><small>类：a · b · blank；各行概率和为 1</small></div><div className="tensor-side"><div><label>targets</label><strong>拼接标签</strong><code>[a, b, b]</code><small>长度为 3，非 one-hot</small></div><div><label>input_lengths</label><strong>[5, 3]</strong><small>每个样本真正有效的帧数</small></div><div><label>target_lengths</label><strong>[2, 1]</strong><small>targets 中每条标签的长度</small></div></div></div><div className="shape-code"><code>loss = CTCLoss(blank=2)(log_probs, targets,<br/>　 input_lengths, target_lengths)</code><span>返回每个样本的损失（reduction='none'）</span></div><p className="note">类别数 C 包含 blank。默认输入布局是 [T,N,C]，需先对类别维做 log_softmax。targets 可用拼接的一维形式或 [N,S] padded 形式；lengths 定义有效区间，padding 帧不会参与该样本损失。PyTorch 文档也支持 [T,C] 的无批次输入。矩阵示意了一个样本的概率分布切片；N=2 的第 2 条序列只使用前 3 帧。</p></section> : null}
 {chapter==='evidence' ? <section className="ctcp-panel"><div className="panel-head"><div><small>论文 §5 · TIMIT</small><h2>论文验证了什么</h2></div><a href="https://www.cs.toronto.edu/~graves/icml_2006.pdf#page=6" target="_blank" rel="noreferrer">PDF p.6 ↗</a></div><div className="stats"><article><small>任务</small><b>音素标注</b><span>连续语音 → 音素序列</span></article><article><small>输入</small><b>26 维 / 10ms</b><span>MFCC + log-energy 与导数</span></article><article><small>训练集</small><b>4,620</b><span>句；另留 184 句验证</span></article><article><small>模型</small><b>BLSTM</b><span>双向各 100 个 hidden blocks</span></article></div><p className="note">论文将 CTC 与 HMM、HMM-RNN hybrid 比较，评价使用 label error rate（编辑距离 / 目标标签总数）。作者报告 CTC 优于所测基线；这是特定 TIMIT 划分、网络与训练设置的实验，不是对所有任务的普遍保证。论文也指出最佳单路径解码是近似，beam search 通常更好。</p></section> : null}
 <section className="ctcp-panel decode"><div className="panel-head"><div><small>交互练习 · PyTorch 长度约束</small><h2>目标能否由当前帧数表示？</h2></div></div><label htmlFor="target">目标字符串（字符集 a、b）</label><input id="target" value={target} onChange={e=>setTarget(e.target.value.replace(/[^ab]/g,''))}/><p>{valid?`目标长度 U=${target.length}。最少需要 ${target.length+[...target].slice(1).filter((c,i)=>c===[...target][i]).length} 帧；如果输入长度更短，目标不可达。`: '请输入 a 或 b。'}</p><div className="tensor-foot">CTC 还要求 input_lengths ≤ T。若序列时间步不足以容纳标签及重复字符分隔，目标路径集合为空，损失为无穷大；zero_infinity=True 可将无穷损失及梯度置零。</div></section>
 <footer><span>原文定位</span><a href={`https://www.cs.toronto.edu/~graves/icml_2006.pdf#page=${chapter==='evidence'?6:chapter==='sum'||chapter==='train'?4:3}`} target="_blank" rel="noreferrer">Connectionist Temporal Classification · ICML 2006 · §3–5 ↗</a><a href="https://docs.pytorch.org/docs/2.15/generated/torch.nn.CTCLoss.html" target="_blank" rel="noreferrer">PyTorch 2.15 CTCLoss 文档 ↗</a></footer>
 </main><aside><small>核心概念</small><h2>{chapters.find(c=>c[0]===chapter)?.[1]}</h2><p>{chapters.find(c=>c[0]===chapter)?.[2]}</p><h3>读论文时注意</h3><p>论文中的 label error rate（LER）是编辑距离除以目标长度；训练优化的是目标序列负对数似然，二者不是同一个指标。</p><h3>公式</h3><p>式 (2)：路径概率<br/>式 (3)：标签概率求和<br/>式 (6)–(8)：前向递推</p><p className="aside-note">路径概率矩阵、类别概率和例子均为教学模拟，不是论文模型输出。</p></aside></div></div>
}
