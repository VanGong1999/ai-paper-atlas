import { useId,useState } from 'react'
import { Link } from 'react-router-dom'
import { recordsForChapter,recordsForEngineering,chapterForRecord,chapterGuides } from '../../data/pretraining/integration/placements'
import { matchesPracticeQuery } from '../../data/pretraining/integration/search'
import { organizations,engineeringDomains } from '../../data/pretraining/focus-types'
import { extractionCoverage } from '../../data/pretraining/extraction/index'
import { lessons } from '../../data/pretraining/lessons'
import { models } from '../../data/pretraining/models'
import type { EvidenceRef } from '../../data/pretraining/types'
import '../../styles/pretraining-integration.css'

type Props={chapterId?:string;organization?:string;domain?:string;onChapter?:(chapterId:string)=>void;onEvidence:(refs:EvidenceRef[])=>void}
export function IntegratedPractice({chapterId,organization='all',domain='all',onChapter,onEvidence}:Props){
  const [team,setTeam]=useState('all'),[query,setQuery]=useState(''),[derivedOnly,setDerivedOnly]=useState(false)
  const headingId=useId()
  const records=chapterId?recordsForChapter(chapterId):recordsForEngineering(organization,domain)
  const matches=records.filter(r=>(team==='all'||r.organization===team)&&(!derivedOnly||r.kind==='derived')&&matchesPracticeQuery(`${r.id} ${r.topic} ${r.value} ${r.scope} ${r.explanation} ${r.modelIds.map(id=>models.find(m=>m.id===id)?.name??id).join(' ')} ${r.evidence.map(e=>e.sourceId).join(' ')}`,query))
  const visibleIds=new Set(matches.map(r=>r.id))
  const audits=extractionCoverage.filter(c=>c.remainingGaps.length&&c.recordIds.some(id=>visibleIds.has(id)))
  if(!records.length)return null
  return <section className="pt-integrated-practice" aria-labelledby={headingId}>
    <header className="pt-integration-heading"><div><span className="pt-eyebrow">PAPER → PRACTICE / 就在这里核对细节</span><h3 id={headingId}>{chapterId?'这一章，模型实际上怎么做？':'把当前工程选择落实到配方与数值'}</h3></div><small>{records.length} 条完整案例 · 包括细节、消融和口径修正</small></header>
    <p className="pt-case-intro">先读“为何重要”，再看具体值与适用范围。这里直接展示原文细节；系统对照、后训练和权重发布配置均在范围中单列。</p>
    <div className="pt-case-controls"><input aria-label="搜索章内工程案例" placeholder="查具体模型、beta、预热、梯度、窗口、恢复…" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="章内工程案例团队" value={team} onChange={e=>setTeam(e.target.value)}><option value="all">全部相关团队</option>{organizations.filter(([id])=>records.some(r=>r.organization===id)).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select><label><input type="checkbox" checked={derivedOnly} onChange={e=>setDerivedOnly(e.target.checked)}/>只看推导</label><span role="status">{matches.length} / {records.length} 条</span></div>
    <div className="pt-case-scroll pt-table-scroll" role="region" aria-label="课程与工程整合案例，可滚动" tabIndex={0}><table className="pt-case-table"><thead><tr><th>团队 / 问题</th><th>具体值与适用范围</th><th>为何重要，怎样理解</th><th>原文依据</th></tr></thead><tbody>{matches.map(r=><tr key={r.id} data-integrated-record={r.id}><th scope="row"><span>{organizations.find(([id])=>id===r.organization)?.[1]} · {engineeringDomains.find(([id])=>id===r.domain)?.[1]}</span><b>{r.topic}</b><small>{r.modelIds.length?r.modelIds.map(id=>models.find(m=>m.id===id)?.name??id).join(' / '):'独立方法或工程实践；版本以右列为准'}</small></th><td><strong>{r.value}</strong><p>{r.scope}</p><small>{r.kind==='derived'?'由已披露数字推导':'原文报告'}</small>{r.derivation&&<code>{r.derivation}</code>}</td><td><p>{r.explanation}</p>{!chapterId&&<Link to={`?mode=learn&chapter=${chapterForRecord(r)}&level=engineering`} onClick={event=>{if(onChapter&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&event.button===0){event.preventDefault();onChapter(chapterForRecord(r))}}}>回到“{lessons.find(l=>l.id===chapterForRecord(r))?.title}”的原理讲解</Link>}</td><td>{r.evidence.map((ref,i)=><button className="pt-source-button" key={i} onClick={()=>onEvidence([ref])}>{ref.sourceId}{ref.page&&<span>PDF p.{ref.page}</span>}<small>{ref.locator}</small></button>)}</td></tr>)}</tbody></table></div>
    {!matches.length&&<p className="pt-empty">当前筛选没有匹配案例，清空关键词或切换团队后可继续阅读。</p>}
    {audits.length>0&&<details className="pt-integrated-gaps"><summary>相关原文还没有回答哪些问题？ <small>{audits.reduce((n,c)=>n+c.remainingGaps.length,0)} 项范围明确的缺口</small></summary><p>下面是本组案例所用原文的剩余缺口。未找到披露不自动代表所有版本都不公开，也不用其他模型或阶段的设置补数。</p>{audits.map((audit,i)=><article key={`${audit.sourceId}-${i}`}><h4>{audit.sourceId}</h4><ul>{audit.remainingGaps.map((gap,j)=><li key={j}><b>{gap.topic}</b>：{gap.reason}<button className="pt-source-button" onClick={()=>onEvidence(gap.evidence)}>核对范围</button></li>)}</ul></article>)}</details>}
    <p className="pt-case-footnote">模型名相同也要核对阶段。推导、控制实验、精度缓存格式和生产运行总账不可互相替代。</p>
  </section>
}
export function ChapterBridge({chapterId}:{chapterId:string}){
  const guide=chapterGuides.find(g=>g.chapterId===chapterId)
  if(!guide)return null
  return <aside className="pt-chapter-bridge"><div><b>把这一章接到训练闭环里</b><p>{guide.reason}</p></div><div><b>读完先自问</b><p>{guide.check}</p><small>{guide.bridge}</small></div></aside>
}
