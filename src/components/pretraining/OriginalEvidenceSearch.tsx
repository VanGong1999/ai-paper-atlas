import { useEffect, useRef, useState } from 'react'
import { searchOriginalPages } from '../../data/pretraining/evidence-search'
import type { EvidenceRef, SourceRecord } from '../../data/pretraining/types'

type Entry={sourceId:string;title:string;version:string;pages:number;emptyPages:number;captionCandidates:number;path:string;sourceHash:string}
type Original={sourceId:string;sourceHash:string;pages:{page:number;text:string;captions:string[]}[]}
type Hit={sourceId:string;page:number;snippet:string;captions:string[];query:string}
export function OriginalEvidenceSearch({sources,scope,onEvidence}:{sources:SourceRecord[];scope:string[];onEvidence:(refs:EvidenceRef[])=>void}) {
  const [open,setOpen]=useState(false),[manifest,setManifest]=useState<Entry[]>([]),[sourceId,setSourceId]=useState('scope'),[query,setQuery]=useState(''),[status,setStatus]=useState(''),[hits,setHits]=useState<Hit[]>([]),[resultKey,setResultKey]=useState('')
  const cache=useRef(new Map<string,Original>())
  useEffect(()=>{
    if(!open||manifest.length)return
    const controller=new AbortController()
    fetch(`${import.meta.env.BASE_URL}article/pretraining/text-index/manifest.json`,{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error('index');return r.json() as Promise<Entry[]>}).then(setManifest).catch(e=>{if(e.name!=='AbortError')setStatus('原文索引暂时无法读取；可直接打开本地 PDF。')})
    return()=>controller.abort()
  },[open,manifest.length])
  const scopeKey=scope.join(',')
  const searchKey=`${sourceId}\u0000${query.trim().toLowerCase()}\u0000${scopeKey}`
  const visibleHits=resultKey===searchKey?hits:[]
  useEffect(()=>{
    if(!open||!manifest.length)return
    setHits([])
    const controller=new AbortController()
    const timer=setTimeout(async()=>{
      const q=query.trim().toLowerCase();setHits([])
      if(q.length<2){setStatus('输入至少两个字符，在固定版本的完整逐页文本中检索。');return}
      const selected=manifest.filter(s=>sourceId==='all'||(sourceId==='scope'?scope.includes(s.sourceId):s.sourceId===sourceId))
      setStatus(`正在检索 ${selected.length} 份原文…`)
      const found:Hit[]=[];let failed=0
      for(const entry of selected){
        if(controller.signal.aborted)return
        try{
          let original=cache.current.get(entry.sourceId)
          if(!original){const response=await fetch(`${import.meta.env.BASE_URL}${entry.path}`,{signal:controller.signal});if(!response.ok)throw new Error('original');original=await response.json() as Original;if(original.sourceHash!==entry.sourceHash)throw new Error('stale');cache.current.set(entry.sourceId,original)}
          const matches=await searchOriginalPages(original.pages,q,controller.signal)
          if(matches===null)return
          found.push(...matches.map(match=>({...match,sourceId:entry.sourceId,query:query.trim()})))
        }catch(e){if(controller.signal.aborted)return;failed++}
      }
      if(controller.signal.aborted)return
      setHits(found);setResultKey(searchKey);setStatus(`找到 ${found.length} 个匹配页，检索 ${selected.length} 份原文${failed?`；${failed} 份暂时读取失败`:''}。每条为机器抽取片段，按页回原文核对。`)
    },300)
    return()=>{clearTimeout(timer);controller.abort()}
  // scopeKey is a stable representation of the selected team's source list.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[open,manifest,sourceId,query,scopeKey])
  const local=manifest.filter(s=>scope.includes(s.sourceId))
  return <details className="pt-original-search" open={open} onToggle={e=>setOpen(e.currentTarget.open)}><summary>原文工程证据检索：正文、图表、公式与附录 <small>逐页全文覆盖，机器抽取与人工讲解分开标注</small></summary>{open&&<div><div className="pt-original-search-controls"><input aria-label="检索原文工程细节" placeholder="例如 micro-batch、FP8、MuonClip、deduplication、checkpoint…" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="原文检索范围" value={sourceId} onChange={e=>setSourceId(e.target.value)}><option value="scope">当前团队相关报告（{local.length}）</option><option value="all">全部原文（{manifest.length}）</option>{manifest.map(s=><option key={s.sourceId} value={s.sourceId}>{s.title}</option>)}</select></div><p role="status">{status||`索引包括 ${manifest.length} 份原文。输入关键词，按 PDF 页定位。`}</p><div className="pt-original-hits">{visibleHits.slice(0,60).map((h,i)=><article key={`${h.sourceId}-${h.page}-${i}`}><header><b>{sources.find(s=>s.id===h.sourceId)?.title??h.sourceId}</b><button className="pt-source-button" onClick={()=>onEvidence([{sourceId:h.sourceId,locator:`原文关键词检索：${h.query}`,page:h.page}])}>PDF p.{h.page} ↗</button></header><p>{h.snippet}</p>{h.captions.length>0&&<small>本页图表候选：{h.captions.join(' · ')}</small>}</article>)}</div>{visibleHits.length>60&&<p>显示前 60 个匹配页；选择具体报告或增加关键词可缩小范围。</p>}</div>}</details>
}
