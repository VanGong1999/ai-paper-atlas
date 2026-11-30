import { useEffect, useRef, useState } from 'react'
import type { EvidenceRef, SourceRecord } from '../../data/inference/types'
import { resolveEvidence } from '../../data/inference/evidence'

const asset=(path:string)=>`${import.meta.env.BASE_URL}${path}`
type PageRecord={page:number;text:string}
type TextFile={sourceId:string;pages:PageRecord[]}
type SearchHit={sourceId:string;page:number;snippet:string}
export function EvidenceDialog({refs,sources,onClose}:{refs:EvidenceRef[];sources:SourceRecord[];onClose:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const previous=document.activeElement as HTMLElement|null
    const modal=dialog.current
    modal?.showModal()
    return()=>{modal?.close();previous?.focus()}
  },[])
  return <dialog className="if-evidence-dialog" ref={dialog} onCancel={onClose} onClick={e=>{if(e.target===dialog.current)onClose()}} aria-labelledby="if-evidence-heading"><div className="if-dialog-inner"><header><div><span className="if-eyebrow">可回查的知识</span><h2 id="if-evidence-heading">跟着依据，回到原文</h2></div><button className="if-icon-button" aria-label="关闭原文依据" onClick={onClose}>×</button></header><p>这里的页码按所列 PDF 的物理页计算。教学解释、推导值与作者报告应分别阅读；版本改变可能影响页码与结论。</p>{refs.map((raw,i)=>{
    const ref=resolveEvidence(raw)
    const source=sources.find(s=>s.id===ref.sourceId)
    return <article key={`${ref.sourceId}-${i}`} className="if-evidence-record"><span className="if-tag">{source?.kind==='paper'?'论文 / 技术报告':'官方工程资料'} · {source?.version??'版本见来源'}</span><h3>{source?.title??ref.sourceId}</h3><p className="if-locator">{ref.locator}{ref.page?` · PDF 第 ${ref.page} 页`:''}</p>{ref.quote&&<blockquote className="if-evidence-quote"><small>该页核验片段</small><p>{ref.quote}</p></blockquote>}{source?<><div className="if-link-row"><a href={source.url} target="_blank" rel="noreferrer">原始发布页</a>{source.pdfPath&&source.status==='available'&&<a href={`${asset(source.pdfPath)}${ref.page?`#page=${ref.page}`:''}`} target="_blank" rel="noreferrer">阅读已归档 PDF</a>}{source.textPath&&<a href={asset(source.textPath)} target="_blank" rel="noreferrer">逐页文本快照</a>}</div><p className="if-secondary">{source.authors}{source.pages?` · ${source.pages} 页`:''}{source.published?` · ${source.published}`:''}</p>{source.error&&<p className="if-error">归档状态：{source.error}</p>}{source.sha256&&<details><summary>文件身份与校验和</summary><code className="if-hash">SHA-256 {source.sha256}</code><p>版本：{source.version} · 下载日期：{source.downloadedAt??'见归档记录'}。校验和用于核对文件身份，不代表所有教学解释均来自作者。</p></details>}</>:<p className="if-error">该来源未在资料清单中找到。</p>}</article>
  })}<footer>首版资料截止：2026-11-29。公开实现的行为可能随 release 改变，请同时核对版本。</footer></div></dialog>
}
export function SourceLibrary({sources,onEvidence}:{sources:SourceRecord[];onEvidence:(refs:EvidenceRef[])=>void}) {
  const [query,setQuery]=useState(''),[category,setCategory]=useState('all'),[status,setStatus]=useState('all')
  const [hits,setHits]=useState<SearchHit[]>([]),[searching,setSearching]=useState(false),[error,setError]=useState(''),[searched,setSearched]=useState(''),[searchedCategory,setSearchedCategory]=useState('all'),[searchedStatus,setSearchedStatus]=useState('all')
  const [expanded,setExpanded]=useState<Set<string>>(new Set())
  const cache=useRef(new Map<string,TextFile>()),controller=useRef<AbortController|null>(null)
  useEffect(()=>()=>controller.current?.abort(),[])
  const categories=[...new Set(sources.map(s=>s.category))]
  const q=query.trim().toLocaleLowerCase(),scoped=sources.filter(s=>(category==='all'||s.category===category)&&(status==='all'||s.status===status))
  const filtered=scoped.filter(s=>`${s.id} ${s.title} ${s.abstract??''} ${s.authors??''} ${s.arxivId??''}`.toLocaleLowerCase().includes(q))
  const activeHits=searched===q&&searchedCategory===category&&searchedStatus===status?hits:[]
  const list=q?[...new Map([...filtered,...scoped.filter(s=>activeHits.some(h=>h.sourceId===s.id))].map(s=>[s.id,s])).values()]:scoped
  const searchFulltext=async()=>{
    controller.current?.abort()
    const abort=new AbortController();controller.current=abort
    if(q.length<2){setError('请输入至少两个字符，再检索原文。');return}
    setSearching(true);setError('');setHits([]);setSearched(q);setSearchedCategory(category);setSearchedStatus(status)
    try {
      const response=await fetch(asset('article/inference/text-index/manifest.json'),{signal:abort.signal})
      if(!response.ok)throw new Error('原文索引暂时不可用，请先使用标题搜索或查看 PDF。')
      const manifest=await response.json() as {sources:{id:string;path:string}[]}
      const queue=manifest.sources.filter(s=>scoped.some(t=>t.id===s.id)),found:SearchHit[]=[],failed:string[]=[]
      const worker=async()=>{while(queue.length){
        const source=queue.shift()!
        let file=cache.current.get(source.id)
        if(!file){try{const res=await fetch(asset(source.path),{signal:abort.signal});if(!res.ok)throw new Error(source.id);file=await res.json() as TextFile;cache.current.set(source.id,file)}catch(e){if(abort.signal.aborted)throw e;failed.push(source.id);continue}}
        for(const page of file.pages){const index=page.text.toLocaleLowerCase().indexOf(q);if(index>=0)found.push({sourceId:source.id,page:page.page,snippet:`${index>70?'…':''}${page.text.slice(Math.max(0,index-70),index+q.length+180).replace(/\s+/g,' ')}…`})}
      }}
      await Promise.all([worker(),worker(),worker()])
      if(!abort.signal.aborted){setHits(found);if(failed.length)setError(`${failed.length} 份文本暂未加载成功，其余结果可正常使用。`)}
    } catch(e){if(!abort.signal.aborted)setError(e instanceof Error?e.message:'搜索失败，请重试。')}
    finally{if(!abort.signal.aborted)setSearching(false)}
  }
  return <section className="if-source-library"><div className="if-section-heading"><span className="if-eyebrow">论文是依据，也是继续深入的入口</span><h2 tabIndex={-1}>论文与工程原文库</h2><p>按系统问题组织资料，不要求先逐篇读完论文。元数据搜索即时响应；原文检索按需加载本地逐页文本。</p></div><div className="if-metrics"><div><span>已核验论文 PDF</span><strong>{sources.filter(s=>s.status==='available'&&s.kind==='paper').length}</strong></div><div><span>官方文档 / 代码</span><strong>{sources.filter(s=>s.kind!=='paper').length}</strong></div><div><span>待归档 / 失败</span><strong>{sources.filter(s=>s.status==='failed').length}</strong></div><div><span>首版资料截止</span><strong>2026.11.29</strong></div></div>
  <form className="if-source-toolbar" onSubmit={e=>{e.preventDefault();void searchFulltext()}}><label className="if-search"><span>搜索资料</span><input type="search" aria-label="搜索论文和原文" placeholder="论文、概念、作者、arXiv ID…" value={query} onChange={e=>setQuery(e.target.value)}/></label><label>主题<select aria-label="论文主题" value={category} onChange={e=>setCategory(e.target.value)}><option value="all">全部主题</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></label><label>资料状态<select aria-label="资料状态" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">全部资料</option><option value="available">已核验 PDF</option><option value="reference">官方工程资料</option><option value="failed">待完成 / 失败</option></select></label><button className="if-button if-primary" disabled={searching||q.length<2} type="submit">{searching?'正在检索…':'检索原文'}</button></form>
  {error&&<p role="status" className="if-note">{error}</p>}<p className="if-secondary" role="status">匹配 {list.length} 份资料{activeHits.length?`，${activeHits.length} 个原文页面。`:''}{searching?' · 首次搜索需要加载文本。':''}</p>
  <div className="if-source-grid">{list.map(s=><article key={s.id} className="if-source-card" data-source={s.id}><header><span className="if-eyebrow">{s.category}</span><span className={`if-tag ${s.status==='failed'?'if-warning':''}`}>{s.status==='available'?`已核验 · ${s.pages??'?'} 页`:s.status==='reference'?'官方工程资料':'待核验'}</span></header><h3>{s.title}</h3><p className="if-secondary">{s.arxivId??s.kind} · {s.version??'版本见来源'}{s.published?` · ${s.published}`:''}</p>{s.abstract&&<details><summary>摘要与研究问题</summary><p>{s.abstract}</p></details>}<div className="if-link-row"><a href={s.url} target="_blank" rel="noreferrer">原始来源</a>{s.pdfPath&&s.status==='available'&&<a href={asset(s.pdfPath)} target="_blank" rel="noreferrer">本地 PDF</a>}<button onClick={()=>onEvidence([{sourceId:s.id,locator:'完整原文、固定版本及文件身份'}])}>版本与证据</button></div>{s.error&&<p className="if-error">{s.error}</p>}{activeHits.filter(h=>h.sourceId===s.id).slice(0,expanded.has(s.id)?undefined:4).map(h=><button className="if-text-hit" key={h.page} onClick={()=>onEvidence([{sourceId:s.id,locator:h.snippet,page:h.page}])}><b>PDF 第 {h.page} 页</b><span>{h.snippet}</span></button>)}{activeHits.filter(h=>h.sourceId===s.id).length>4&&<button className="if-evidence-button" aria-expanded={expanded.has(s.id)} onClick={()=>setExpanded(current=>{const next=new Set(current);if(next.has(s.id))next.delete(s.id);else next.add(s.id);return next})}>{expanded.has(s.id)?'收起原文页面':`显示其余 ${activeHits.filter(h=>h.sourceId===s.id).length-4} 个原文页面`}</button>}</article>)}</div>{!list.length&&<p className="if-empty">没有匹配资料。尝试英文术语，或使用“检索原文”搜索正文。</p>}<p className="if-note">收录范围与检索时间可回查。待核验文件不计入已下载数量；官方文档不自动等于论文实验结论。</p></section>
}
