import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import '../styles/reading.css'

const base = import.meta.env.BASE_URL
const topics = ['模型编辑','去审查','模型量化']
const intros = ['比较直接改权重、外挂记忆与模块路由，追踪更新后的连带变化。','从拒答方向读到误拒与风险评测，分开观察拒答和回答内容。','从 GPTQ、AWQ 到 QLoRA，比较精度、内存和实际推理速度。']
type Paper = { id:string; title:string; name:string; tags:string[]; group:string; pages:number; url:string }

function html(source:string) {
  const math:string[] = []
  const text = source.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_,block,inline) => {
    math.push(katex.renderToString(block || inline,{ displayMode:!!block,throwOnError:false }))
    return 'FORMULA'+math.length+'END'
  }).replace(/\]\(([^()\s/]+)\.md\)/g, (_,name) =>
    ']('+base+'reading'+(name==='README'?'':'/'+name)+')')
  return DOMPurify.sanitize(marked.parse(text,{async:false})).replace(/FORMULA(\d+)END/g,(_,n)=>math[Number(n)-1])
}

export default function ReadingPage(){
  const {id} = useParams()
  const [params,set] = useSearchParams()
  const [papers,save] = useState<Paper[]>([])
  const [body,show] = useState('')
  const [error,fail] = useState(false)
  const tag=params.get('topic')||'', q=params.get('q')||'', group=params.get('group')||''
  const query=params.toString()?'?'+params:''
  useEffect(()=>{
    let live=true
    window.scrollTo(0,0)
    show('');fail(false)
    async function read(){
      const res=await fetch(base+'reading/index.json')
      if(!res.ok) throw Error()
      const rows:Paper[]=await res.json()
      if(!live)return
      save(rows)
      if(!id)return
      if(![...topics,'原文','分类','进度', 'README'].includes(id)&&!rows.some(p=>p.id===id))throw Error()
      const md=await fetch(base+'reading/'+id+'.md')
      if(!md.ok)throw Error()
      const text=await md.text()
      if(live)show(html(text))
    }
    read().catch(()=>{if(live)fail(true)})
    return ()=>{live=false}
  },[id])
  const pool=papers.filter(p=>!tag||p.tags.includes(tag))
  const list=pool.filter(p=>(!group||group===p.group)&&[p.id,p.name,p.title,p.group,...p.tags].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
  const paper=papers.find(p=>p.id===id)
  const pos=list.findIndex(p=>p.id===id)
  const link=(p:Paper)=>'/reading/'+p.id+query
  if(error)return <div className="rd">页面加载失败。<Link to="/reading">返回精读目录</Link></div>
  if(id)return <div className="rd rd-detail">
    <div className="rd-bar"><Link to={'/reading'+query}>← 精读目录</Link>
    {paper&&<a href={paper.url}>{paper.url.includes('scholar')?'按标题检索':'arXiv 原文'} ↗ · {paper.pages} 页</a>}
    <a download href={base+'reading/'+id+'.md'}>下载 Markdown</a></div>
    {paper&&<div className="rd-bar">{paper.tags.map(t=><Link key={t} to={'/reading/'+t}>{t}综述 ↗</Link>)}{paper.group}</div>}
    <article dangerouslySetInnerHTML={{__html:body||'正在加载…'}}/>
    <div className="rd-bar">{pos>0&&<Link to={link(list[pos-1])}>← 上一篇 {list[pos-1].id}</Link>}
    {pos>=0&&list[pos+1]&&<Link to={link(list[pos+1])}>下一篇 {list[pos+1].id} →</Link>}
    {topics.includes(id)&&<Link to={'/reading?topic='+id}>浏览{ id }相关论文 →</Link>}</div>
  </div>
  return <div className="rd">
    <div className="rd-bar"><b>ORBIT / READING NOTES</b><a href={base+'reading200.zip'} download>下载完整笔记 ZIP ↓</a></div>
    <h1>200 篇论文精读</h1>
    <p>从专题综述开始，沿文中链接回到单篇实验、公式与工程笔记。跨方向论文可在多个专题找到。</p>
    <div className="rd-topics">{topics.map((t,i)=><Link key={t} to={'/reading/'+t}>
      <small>0{i+1}　主类 {papers.filter(p=>p.tags[0]===t).length} 篇</small><h2>{t} ↗</h2>{intros[i]}</Link>)}</div>
    <div className="rd-bar">{['',...topics].map(t=><button key={t} aria-pressed={tag===t} onClick={()=>set({topic:t,q})}>{t||'全部'} {papers.filter(p=>!t||p.tags.includes(t)).length}</button>)}
    <select aria-label="细分方向" value={group} onChange={e=>set({topic:tag,q,group:e.target.value})}><option value="">全部细分方向</option>{[...new Set(pool.map(p=>p.group))].map(g=><option key={g}>{g}</option>)}</select>
    <input type="search" aria-label="检索论文" placeholder="编号、标题或方法名" value={q} onChange={e=>set({topic:tag,group,q:e.target.value},{replace:true})}/></div>
    <small>共 {list.length} 篇 · 含跨方向关联</small>
    {list.map(p=><Link className="rd-row" key={p.id} to={link(p)}><b>{p.id}</b><span>{p.title}<small>{p.group}　·　{p.tags.join(' / ')}</small></span><small>{p.pages} 页 ↗</small></Link>)}
  </div>
}
