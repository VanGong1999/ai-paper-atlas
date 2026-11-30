import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {remainingPackages,remainingPatches,remainingComparisons,remainingLessonSections} from '../src/data/pretraining/remaining/index.ts'
import {allAppendixPatches,appendixPatches,currentAppendixForSource,appendixForSource} from '../src/data/pretraining/appendix/index.ts'
import {paperKnowledge} from '../src/data/pretraining/paper-knowledge/index.ts'
import {comparisonCharts,metricValue} from '../src/data/pretraining/integration/comparisons.ts'
import {lessons} from '../src/data/pretraining/lessons.ts'
import {packageData as globalPackage} from '../src/data/pretraining/remaining/global.ts'
import {packageData as foundationsPackage} from '../src/data/pretraining/remaining/foundations.ts'

const read=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url),'utf8'))
const before=read('research/pretraining/remaining-audit/before.json')
const assigned=['foundations','multimodal','global'].flatMap(g=>read(`research/pretraining/remaining-audit/assignment-${g}.json`))
const bySource=new Map(assigned.map(s=>[s.sourceId,s])),chapters=new Set(lessons.map(l=>l.id))
const evidence=e=>{assert.ok(bySource.has(e.sourceId),e.sourceId);assert.ok(e.locator?.trim());assert.ok(Number.isInteger(e.page)&&e.page>=1&&e.page<=bySource.get(e.sourceId).pages,`${e.sourceId}/${e.page}`)}

test('remaining audit covers exactly the 81 complementary papers with explicit review decisions',()=>{
  assert.equal(remainingPackages.length,3)
  assert.equal(assigned.length,81);assert.equal(new Set(assigned.map(s=>s.sourceId)).size,81)
  assert.equal(remainingPatches.length,81)
  assert.deepEqual([...remainingPatches.map(p=>p.sourceId)].sort(),[...bySource.keys()].sort())
  assert.equal(allAppendixPatches.length,114)
  assert.equal(new Set(allAppendixPatches.map(p=>p.sourceId)).size,114)
  const ids=new Set()
  for(const p of remainingPatches){
    assert.ok(p.chapterIds.length&&p.chapterIds.every(c=>chapters.has(c)),p.sourceId)
    assert.ok(p.coverageNote.length>20&&p.units.length>1,p.sourceId)
    assert.equal(new Set(p.units.map(u=>u.id)).size,p.units.length,p.sourceId)
    for(const d of p.details){assert.ok(!ids.has(d.id),d.id);ids.add(d.id);assert.ok(d.newContribution.length>10&&d.content&&d.scope&&d.whyItMatters,d.id);assert.ok(Array.isArray(d.priorCoverage));assert.ok(d.evidence.length);d.evidence.forEach(evidence);assert.ok(d.evidence.some(e=>e.sourceId===p.sourceId));if(d.kind==='derived')assert.ok(d.derivation,d.id)}
    for(const u of p.units){assert.ok(['added','already-covered','excluded'].includes(u.status));assert.ok(u.reason.length>10,u.id);assert.ok(u.evidence.length);u.evidence.forEach(evidence);assert.ok(u.page>=1&&u.page<=bySource.get(p.sourceId).pages);if(u.status==='added'){assert.ok(u.detailIds.length,u.id);u.detailIds.forEach(id=>assert.ok(p.details.some(d=>d.id===id),id))}if(u.status==='already-covered')assert.ok(u.priorCoverage.length,u.id)}
    for(const t of p.takeaways){assert.ok(t.idea&&t.whenToUse&&t.howToApply&&t.howToCheck&&t.limit,p.sourceId);t.evidence.forEach(evidence)}
  }
})

test('all existing knowledge and original lesson sections survive once, with current-round filtering separate',()=>{
  assert.equal(paperKnowledge.length,before.paperKnowledge.length)
  for(const old of before.paperKnowledge){const merged=paperKnowledge.find(p=>p.sourceId===old.sourceId);for(const d of old.details)assert.equal(merged.details.filter(x=>x.content===d.content).length,1,old.sourceId+'/'+d.topic);for(const t of old.takeaways)assert.equal(merged.takeaways.filter(x=>x.idea===t.idea).length,1,old.sourceId+'/'+t.idea)}
  for(const l of before.lessons){const merged=lessons.find(m=>m.id===l.id);for(const s of l.sections)assert.equal(merged.sections.filter(x=>x.title===s.title&&x.body===s.body).length,1,l.id+'/'+s.title)}
  assert.equal(paperKnowledge.reduce((n,p)=>n+p.details.length,0),569+remainingPatches.reduce((n,p)=>n+p.details.length,0))
  for(const p of remainingPatches){assert.equal(currentAppendixForSource(p.sourceId),p);assert.equal(appendixForSource(p.sourceId),p);const merged=paperKnowledge.find(x=>x.sourceId===p.sourceId);for(const d of p.details)assert.equal(merged.details.filter(x=>x.content===d.content).length,1,d.id)}
  for(const p of appendixPatches){assert.equal(currentAppendixForSource(p.sourceId),undefined);assert.equal(appendixForSource(p.sourceId),p)}
})

test('new experiments preserve conditions, provenance and original metric units',()=>{
  assert.ok(remainingComparisons.length>=9)
  assert.equal(new Set(comparisonCharts.map(c=>c.id)).size,comparisonCharts.length)
  for(const c of remainingComparisons){assert.ok(comparisonCharts.includes(c),c.id);assert.ok(c.principle.length>30&&c.caution.length>30,c.id);assert.ok(c.chapterIds.every(id=>chapters.has(id)),c.id);assert.ok(c.experiment&&['stage','changed','heldConstant','notControlled'].every(k=>c.experiment[k]?.trim()),c.id);assert.ok(bySource.has(c.experiment.sourceId));assert.ok(c.rows.length>=2);assert.equal(new Set(c.rows.map(r=>r.id)).size,c.rows.length,c.id);for(const m of c.metrics)assert.ok(m.label&&m.unit,c.id+'/'+m.id);for(const r of c.rows){assert.ok(r.scope&&r.evidence.length);if(r.organization==='other')assert.ok(r.organizationLabel,c.id+'/'+r.id);r.evidence.forEach(evidence);for(const m of c.metrics){const v=metricValue(c,r,m.id);assert.ok(v===null||(Number.isFinite(v)&&v>=0),c.id+'/'+r.id+'/'+m.id)}}}
})

test('new explanations connect paper evidence to original chapters without repeated titles',()=>{
  assert.ok(Object.values(remainingLessonSections).flat().length>=12)
  for(const [id,sections] of Object.entries(remainingLessonSections)){const lesson=lessons.find(l=>l.id===id);assert.ok(lesson,id);for(const s of sections){assert.ok(s.body.length>=100,s.title);assert.equal(lesson.sections.filter(x=>x.title===s.title).length,1,s.title);assert.ok(s.evidence.length);s.evidence.forEach(evidence)}}
})

test('counterexamples verified in the primary PDFs retain metric direction and evaluation scope',()=>{
  const attention=remainingComparisons.find(c=>c.experiment.sourceId==='attention'&&c.rows.some(r=>Object.values(r.values).includes(4.67)))
  assert.ok(attention,'Transformer label smoothing comparison')
  const ppl=attention.metrics.find(m=>/PPL|困惑度/i.test(m.label)),bleu=attention.metrics.find(m=>/BLEU/i.test(m.label+' '+m.unit))
  assert.equal(ppl.direction,'lower');assert.equal(bleu.direction,'higher')
  assert.ok(attention.rows.some(r=>r.values[ppl.id]===4.92&&r.values[bleu.id]===25.8))
  assert.ok(attention.rows.some(r=>r.values[ppl.id]===4.67&&r.values[bleu.id]===25.3))
  assert.match(JSON.stringify(attention),/word.?piece|子词|词片/i)
  const olmo2=remainingPatches.find(p=>p.sourceId==='olmo2').details.find(d=>/60\.5/.test(d.content)&&/43\.0|43/.test(d.content))
  assert.ok(olmo2,'mix E numerical exception');assert.match(olmo2.content+' '+olmo2.scope,/GSM\*/)
  assert.ok(olmo2.evidence.some(e=>e.page===26))
  const olmo3=remainingPatches.find(p=>p.sourceId==='olmo3').details.find(d=>/49\.43/.test(d.content))
  assert.ok(olmo3);assert.match(olmo3.content+' '+olmo3.whyItMatters,/解析|parsing/i)
  assert.ok(olmo3.evidence.some(e=>e.page===28))
  const initialization=remainingComparisons.find(c=>c.id==='appendix-remaining-global-switch-init')
  assert.ok(initialization)
  const loss=initialization.metrics.find(m=>m.id==='quality')
  assert.equal(loss.direction,'lower')
  assert.ok(initialization.rows.some(r=>r.values.quality===3.6))
  assert.ok(initialization.rows.some(r=>r.values.quality===2.72))
  assert.match(JSON.stringify(initialization),/取反|相反数/,'chart explicitly transforms reported negative logPPL')
})

test('capacity repair diagnosis treats a lower loss as improvement',()=>{
  const section=globalPackage.lessonSections.architecture.find(s=>s.title==='稀疏路由修复要验目标质量')
  assert.ok(section)
  assert.doesNotMatch(section.example,/loss不升反降/,'a falling loss cannot be the stated evidence of broken routing')
  assert.match(section.example,/未改善|不降反升|上升/)
})

test('previous Seed engineering conclusions are referenced instead of counted as new',()=>{
  const ids=new Set(globalPackage.papers.flatMap(p=>p.details.map(d=>d.id)))
  assert.equal(ids.has('remaining-global-seed15vl-local-scaling'),false)
  assert.equal(ids.has('remaining-global-seed15thinking-streaming-version'),false)
  for(const [sourceId,claimId] of [['seed15vl','seed-capability-curves'],['seed15thinking','seed-thinking-srs']]){
    assert.ok(before.dossiers.flatMap(d=>d.claims).some(c=>c.id===claimId))
    assert.ok(globalPackage.papers.find(p=>p.sourceId===sourceId).units.some(u=>u.status==='already-covered'&&u.priorCoverage.includes(claimId)))
  }
})

test('audit does not claim unrelated old topics cover whole figures or result tables',()=>{
  const units=new Map(foundationsPackage.papers.flatMap(p=>p.units.map(u=>[u.id,u])))
  for(const id of ['bert-f2','attention-f2','roformer-f2','gpt4o-t11','megatron-scaling-f3','dclm-t4','gpt5-t1','flashattention2-f1']){
    assert.equal(units.get('remaining-foundations-unit-'+id)?.status,'excluded',id)
  }
  const dedup=units.get('remaining-foundations-unit-fineweb-f13')
  assert.equal(dedup.status,'already-covered');assert.match(dedup.reason,/RefinedWeb/i);assert.match(dedup.reason,/未|不/)
  const proxy=units.get('remaining-foundations-unit-doremi-f2')
  assert.equal(proxy.status,'already-covered');assert.match(proxy.reason,/局部|流程/);assert.match(proxy.reason,/未|不/)
})
