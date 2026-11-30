import { appendixForSource,currentAppendixForSource } from '../../data/pretraining/appendix/index'
import type { EvidenceRef } from '../../data/pretraining/types'
const statusNames={added:'补入新细节','already-covered':'已有内容覆盖',excluded:'明确排除'}
export function AppendixReviewTable({sourceId,onEvidence}:{sourceId:string;onEvidence:(r:EvidenceRef[])=>void}){
  const patch=appendixForSource(sourceId)
  if(!patch)return null
  const counts={added:0,'already-covered':0,excluded:0}
  patch.units.forEach(u=>counts[u.status]++)
  return <details className="pt-appendix-review"><summary>{currentAppendixForSource(sourceId)?'本轮':'首轮'}逐表与附录复核 <small>{patch.units.length} 个单元 · 补入 {counts.added} · 已覆盖 {counts['already-covered']} · 排除 {counts.excluded}</small></summary><p>“已有覆盖”指向原条目；“明确排除”说明与本轮预训练问题的关系。表中原值作为对照基线时，不重复计新增。</p><div className="pt-table-scroll" role="region" aria-label="附录与原表复核明细" tabIndex={0}><table><thead><tr><th>原表 / 小节</th><th>处理</th><th>判定依据与去重</th><th>原文</th></tr></thead><tbody>{patch.units.map(u=><tr key={u.id} data-appendix-unit={u.id}><th scope="row">{u.locator}<small>PDF p.{u.page}</small></th><td><span className={`pt-appendix-status ${u.status}`}>{statusNames[u.status]}</span></td><td>{u.reason}{u.priorCoverage.length>0&&<small>已有位置：{u.priorCoverage.join('；')}</small>}</td><td><button className="pt-source-button" onClick={()=>onEvidence(u.evidence)}>核对原表</button></td></tr>)}</tbody></table></div></details>
}
