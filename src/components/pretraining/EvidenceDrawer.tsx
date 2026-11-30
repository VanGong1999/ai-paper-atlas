import { useEffect, useRef } from 'react'
import type { EvidenceRef, SourceRecord } from '../../data/pretraining/types'

export function EvidenceDrawer({refs,sources,onClose}:{refs:EvidenceRef[];sources:SourceRecord[];onClose:()=>void}) {
  const dialog=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const previous=document.activeElement as HTMLElement|null
    const oldOverflow=document.body.style.overflow
    document.body.style.overflow='hidden'
    dialog.current?.focus()
    const key=(e:KeyboardEvent)=>{
      if(e.key==='Escape')onClose()
      if(e.key==='Tab'){
        const items=dialog.current?.querySelectorAll<HTMLElement>('button,a[href]')
        if(!items?.length)return
        const first=items[0],last=items[items.length-1]
        if(e.shiftKey&&(document.activeElement===first||document.activeElement===dialog.current)){e.preventDefault();last.focus()}
        else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===dialog.current)){e.preventDefault();first.focus()}
      }
    }
    document.addEventListener('keydown',key)
    return()=>{document.removeEventListener('keydown',key);document.body.style.overflow=oldOverflow;previous?.focus()}
  },[onClose])
  return <div className="pt-drawer-backdrop" onClick={onClose}><div className="pt-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="pt-evidence-title" ref={dialog} tabIndex={-1} onClick={e=>e.stopPropagation()}><header><div><span className="pt-eyebrow">FOLLOW THE EVIDENCE</span><h2 id="pt-evidence-title">回到原文，看清依据。</h2></div><button aria-label="关闭来源" className="pt-icon-button" onClick={onClose}>×</button></header><p className="pt-muted">报告值、作者结论与教学解释分别阅读。页码指 PDF 文件页码；章节或表号按所列版本定位。</p>{refs.map((ref,i)=>{
    const source=sources.find(s=>s.id===ref.sourceId)
    return <article className="pt-evidence-item" key={`${ref.sourceId}-${i}`}><span className="pt-badge">来源 {i+1} · {source?.version??'版本见原文'}</span><h3>{source?.title??ref.sourceId}</h3><p className="pt-evidence-locator">{ref.locator}{ref.page?` · PDF p.${ref.page}`:''}</p>{source?<><div className="pt-source-links"><a href={source.url} target="_blank" rel="noreferrer">原始发布页 ↗</a>{source.status==='available'&&source.pdfPath&&<a href={`${import.meta.env.BASE_URL}${source.pdfPath}${ref.page?`#page=${ref.page}`:''}`} target="_blank" rel="noreferrer">本地 PDF {ref.page?`· p.${ref.page}`:''} ↗</a>}</div><small>{source.kind==='official-code'?'官方实现：代码行为不等于论文训练实测':source.kind==='model-card'?'模型卡 / 系统卡：按公开披露范围阅读':source.status==='available'?`已核验 · ${source.pages??'?'} 页`:source.status==='reference'?'官方技术资料':`资料状态：${source.status}`}</small>{source.textPath&&<a className="pt-source-button" href={`${import.meta.env.BASE_URL}${source.textPath}`} target="_blank" rel="noreferrer">查看已保存文本快照 ↗</a>}{source.sha256&&<code className="pt-hash">SHA-256 {source.sha256}</code>}</>:<p>该引用未在资料清单中找到，请核对来源。</p>}</article>
  })}<footer>资料截止：2026-11-29。未披露的训练细节不能由发布后模型表现倒推。</footer></div></div>
}
