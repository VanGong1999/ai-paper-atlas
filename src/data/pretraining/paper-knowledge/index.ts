import { papers as foundations } from './foundations.ts'
import { papers as multimodal } from './multimodal.ts'
import { papers as teams } from './teams.ts'
import { allAppendixPatches,applyAppendixPatches } from '../appendix/index.ts'
import { matchesPracticeQuery } from '../integration/search.ts'
import type { PaperKnowledge } from './types'
import type { SourceRecord } from '../types'

export const basePaperKnowledge:PaperKnowledge[]=[...foundations,...multimodal,...teams]
export const paperKnowledge:PaperKnowledge[]=applyAppendixPatches(basePaperKnowledge,allAppendixPatches)
export const knowledgeBySource=new Map(paperKnowledge.map(p=>[p.sourceId,p]))
export type KnowledgeScope={chapterId?:string;organization?:string;domain?:string;sourceIds?:string[]}
export function knowledgeForScope({chapterId,organization='all',domain='all',sourceIds=[]}:KnowledgeScope={}):PaperKnowledge[]{
  const related=new Set(sourceIds)
  return paperKnowledge.filter(p=>(!chapterId||p.chapterIds.includes(chapterId))&&(organization==='all'||p.organizations.some(o=>o===organization)||related.has(p.sourceId))&&(domain==='all'||p.domains.some(d=>d===domain)))
}
const texts=new Map<PaperKnowledge,string>()
export function searchPaperKnowledge(papers:PaperKnowledge[],query:string):PaperKnowledge[]{
  return papers.filter(p=>{
    if(!texts.has(p))texts.set(p,`${p.sourceId} ${p.problem} ${p.mechanism} ${p.details.map(d=>`${d.topic} ${d.content} ${d.scope} ${d.whyItMatters}`).join(' ')} ${p.takeaways.map(t=>`${t.idea} ${t.whenToUse} ${t.howToApply} ${t.howToCheck} ${t.limit}`).join(' ')} ${p.remainingQuestions.join(' ')}`)
    return matchesPracticeQuery(texts.get(p)!,query)
  })
}
export function coverageForSources(sources:Pick<SourceRecord,'id'|'status'>[]){
  const relevant=sources.map(s=>knowledgeBySource.get(s.id)).filter((p):p is PaperKnowledge=>!!p)
  return {papers:sources.filter(s=>s.status==='available').length,references:sources.filter(s=>s.status==='reference').length,curatedPapers:sources.filter(s=>s.status==='available'&&knowledgeBySource.has(s.id)).length,curatedReferences:sources.filter(s=>s.status==='reference'&&knowledgeBySource.has(s.id)).length,details:relevant.reduce((n,p)=>n+p.details.length,0),takeaways:relevant.reduce((n,p)=>n+p.takeaways.length,0),uncovered:sources.filter(s=>!knowledgeBySource.has(s.id)).map(s=>s.id)}
}
