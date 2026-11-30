import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {paperKnowledge,knowledgeForScope,coverageForSources,searchPaperKnowledge} from '../src/data/pretraining/paper-knowledge/index.ts'
import {paperCoverageBaseline} from '../src/data/pretraining/paper-knowledge/baseline.ts'
import {appendixForSource} from '../src/data/pretraining/appendix/index.ts'
import {lessons} from '../src/data/pretraining/lessons.ts'
import {engineeringDomains,organizations} from '../src/data/pretraining/focus-types.ts'
const json=n=>JSON.parse(readFileSync(new URL(`../src/data/pretraining/${n}`,import.meta.url),'utf8'))
const sources=[...json('corpus.json'),...['china','global','deepseek-qwen'].flatMap(n=>json(`focus/${n}.sources.json`))]
const bySource=new Map(sources.map(s=>[s.id,s]))
function checkEvidence(ref){const source=bySource.get(ref.sourceId);assert.ok(source,ref.sourceId);assert.ok(ref.locator.trim().length>=2);if(source.status==='available')assert.ok(Number.isInteger(ref.page)&&ref.page>0&&ref.page<=source.pages,`${ref.sourceId}:p${ref.page}`)}
test('every archived paper and official reference has a source-specific knowledge entry',()=>{
  assert.equal(paperKnowledge.length,sources.length);assert.equal(new Set(paperKnowledge.map(p=>p.sourceId)).size,sources.length)
  for(const s of sources)assert.ok(paperKnowledge.some(p=>p.sourceId===s.id),`uncurated ${s.id}`)
  assert.equal(paperCoverageBaseline.length,sources.length)
  const c=coverageForSources(sources)
  assert.equal(c.papers,114);assert.equal(c.references,17);assert.equal(c.curatedPapers,114);assert.equal(c.curatedReferences,17)
  assert.ok(c.details>=sources.length*3);assert.ok(c.takeaways>=sources.length*2)
})
test('details and learning gains retain evidence, procedure and limits',()=>{
  const chapters=new Set(lessons.map(l=>l.id)),orgs=new Set(organizations.map(([id])=>id)),domains=new Set(engineeringDomains.map(([id])=>id))
  for(const p of paperKnowledge){
    assert.ok(p.problem.length>=10&&p.mechanism.length>=15,p.sourceId)
    assert.ok(p.chapterIds.length&&p.chapterIds.every(id=>chapters.has(id)),p.sourceId)
    assert.ok(p.domains.length&&p.domains.every(d=>domains.has(d)),p.sourceId)
    assert.ok(p.organizations.every(o=>orgs.has(o)),p.sourceId)
    assert.ok(p.details.length>=3&&p.takeaways.length>=2,p.sourceId)
    assert.ok(p.reviewedSections.length&&Array.isArray(p.remainingQuestions)&&p.coverageNote.length>=20,p.sourceId)
    // Reviewed sources can have no unresolved question; deferred scope must still be explicit in their unit ledger.
    assert.ok(p.remainingQuestions.length||appendixForSource(p.sourceId)?.units.some(u=>u.status==='excluded'&&u.reason.length>10),p.sourceId)
    for(const d of p.details){for(const key of ['topic','content','whyItMatters','scope'])assert.ok(d[key]?.length>=({topic:2,content:10,whyItMatters:8,scope:4}[key]),`${p.sourceId}/${d.topic}/${key}`);assert.ok(['reported','mechanism','derived'].includes(d.kind));assert.ok(d.evidence.some(e=>e.sourceId===p.sourceId),`${p.sourceId}/${d.topic}`);d.evidence.forEach(checkEvidence);if(d.kind==='derived')assert.ok(d.derivation?.length>10)}
    for(const t of p.takeaways){for(const key of ['idea','whenToUse','howToApply','howToCheck','limit'])assert.ok(t[key]?.length>=(key==='whenToUse'?4:8),`${p.sourceId}/${key}`);assert.ok(t.evidence.some(e=>e.sourceId===p.sourceId));t.evidence.forEach(checkEvidence)}
  }
})
test('all curated sources are accessible inside original chapters and scoped engineering reading',()=>{
  const reached=new Set(lessons.flatMap(l=>knowledgeForScope({chapterId:l.id}).map(p=>p.sourceId)))
  assert.equal(reached.size,sources.length)
  assert.equal(knowledgeForScope({chapterId:'invalid'}).length,0)
  assert.equal(knowledgeForScope({organization:'all',domain:'all'}).length,sources.length)
  const ds=knowledgeForScope({organization:'deepseek'})
  assert.ok(ds.some(p=>p.sourceId==='deepseek-v3'));assert.ok(ds.every(p=>p.organizations.includes('deepseek')))
  const attention=paperKnowledge.find(p=>p.sourceId==='attention')
  assert.ok(knowledgeForScope({organization:'deepseek',sourceIds:['attention']}).some(p=>p===attention))
  const prior=json('../../../research/pretraining/paper-coverage/before.json')
  assert.deepEqual(paperCoverageBaseline,prior.sources.map(({sourceId,originalSections,originalClaims,extractedRecords,hasSourceAudit})=>({sourceId,originalSections,originalClaims,extractedRecords,hasSourceAudit})))
})
test('coverage presentation never equates curated methods with exhaustive extraction',()=>{
  const component=readFileSync(new URL('../src/components/pretraining/PaperKnowledgeShelf.tsx',import.meta.url),'utf8')
  assert.match(component,/复核范围|核对范围/);assert.match(component,/剩余|尚未/)
  assert.equal(searchPaperKnowledge(paperKnowledge,'  ').length,paperKnowledge.length)
  assert.equal(searchPaperKnowledge(paperKnowledge,'__no_such_paper__').length,0)
  const lesson=readFileSync(new URL('../src/components/pretraining/LessonReader.tsx',import.meta.url),'utf8'),desk=readFileSync(new URL('../src/components/pretraining/EngineeringDesk.tsx',import.meta.url),'utf8'),library=readFileSync(new URL('../src/components/pretraining/SourceLibrary.tsx',import.meta.url),'utf8')
  assert.match(lesson,/PaperKnowledgeShelf/);assert.match(desk,/PaperKnowledgeShelf/);assert.match(library,/PaperKnowledgeCard/)
})


test('high-risk source claims keep exact initialization and stage evidence',()=>{
  const sigmoid=paperKnowledge.find(p=>p.sourceId==='siglip').details.find(d=>d.topic.includes('初始化'))
  assert.match(sigmoid.content,/log\s?10/);assert.match(sigmoid.content,/[-−]10/)
  assert.doesNotMatch(sigmoid.content,/log\(batch/)
  const qwen=paperKnowledge.find(p=>p.sourceId==='qwen3').details.find(d=>d.topic.includes('合成'))
  assert.match(qwen.content,/推理/);assert.ok(qwen.evidence.some(e=>e.page===4))
  const doremi=paperKnowledge.find(p=>p.sourceId==='doremi').details.find(d=>d.topic.includes('权重优化'))
  assert.match(doremi.content,/逐token/);assert.match(doremi.content,/裁到非负/)
})

test('composite method claims use the actual method pages rather than adjacent sections',()=>{
  const doremi=paperKnowledge.find(p=>p.sourceId==='doremi')
  assert.ok(doremi.reviewedSections.some(x=>x.includes('§2')))
  const algorithm=doremi.details.find(d=>d.topic.includes('权重优化'))
  assert.ok(algorithm.evidence.some(e=>e.page===4&&e.locator.includes('Algorithm')))
  const blip=paperKnowledge.find(p=>p.sourceId==='blip2').takeaways.find(t=>t.idea.includes('可见性'))
  assert.ok(blip.evidence.some(e=>e.page===3&&e.locator.includes('3.2')))
  const gemini=paperKnowledge.find(p=>p.sourceId==='gemini15')
  assert.ok(gemini.details.some(d=>d.content.includes('Pro')&&d.content.includes('MoE')&&d.evidence.some(e=>e.page===5)))
  assert.ok(gemini.details.some(d=>d.evidence.some(e=>e.locator.includes('5.2.1.1'))))
})
