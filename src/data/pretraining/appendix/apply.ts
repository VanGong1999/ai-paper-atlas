import type { PaperKnowledge } from '../paper-knowledge/types'
import type { AppendixPaperPatch } from './types'

export const normalizeDetail=(text:string)=>text.normalize('NFKC').toLowerCase().replace(/\s+/gu,'').replace(/[，,；;。]/gu,'').replace(/[−–—]/gu,'-')
export function applyAppendixPatches(papers:PaperKnowledge[],patches:AppendixPaperPatch[]):PaperKnowledge[]{
  const byId=new Map(papers.map(p=>[p.sourceId,p])),seen=new Set<string>(),detailIds=new Set<string>()
  for(const patch of patches){
    const original=byId.get(patch.sourceId)
    if(!original)throw new Error(`Unknown appendix source: ${patch.sourceId}`)
    if(seen.has(patch.sourceId))throw new Error(`Duplicate appendix source: ${patch.sourceId}`)
    seen.add(patch.sourceId)
    const contents=new Set(original.details.map(d=>normalizeDetail(d.content))),ideas=new Set(original.takeaways.map(t=>normalizeDetail(t.idea)))
    for(const detail of patch.details){
      if(detailIds.has(detail.id))throw new Error(`Duplicate appendix detail ID: ${detail.id}`)
      detailIds.add(detail.id)
      const normalized=normalizeDetail(detail.content)
      if(contents.has(normalized))throw new Error(`Duplicate appendix detail content: ${patch.sourceId}/${detail.id}`)
      contents.add(normalized)
    }
    for(const takeaway of patch.takeaways){const idea=normalizeDetail(takeaway.idea);if(ideas.has(idea))throw new Error(`Duplicate appendix takeaway: ${patch.sourceId}/${takeaway.idea}`);ideas.add(idea)}
  }
  const additions=new Map(patches.map(p=>[p.sourceId,p]))
  return papers.map(p=>{
    const patch=additions.get(p.sourceId)
    if(!patch)return p
    return {...p,chapterIds:[...new Set([...p.chapterIds,...patch.chapterIds])],details:[...p.details,...patch.details],takeaways:[...p.takeaways,...patch.takeaways],reviewedSections:[...new Set([...p.reviewedSections,...patch.units.map(u=>`PDF p.${u.page} · ${u.locator}`)])],remainingQuestions:[...patch.remainingQuestions],coverageNote:patch.coverageNote}
  })
}
