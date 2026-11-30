import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {appendixPackages,appendixPatches,allAppendixPatches,appendixComparisons,appendixLessonSections,applyAppendixPatches,appendixForSource} from '../src/data/pretraining/appendix/index.ts'
import {paperKnowledge,basePaperKnowledge} from '../src/data/pretraining/paper-knowledge/index.ts'
import {comparisonCharts,metricValue,formatComparisonNumber} from '../src/data/pretraining/integration/comparisons.ts'
import {lessons} from '../src/data/pretraining/lessons.ts'
const before=JSON.parse(readFileSync(new URL('../research/pretraining/appendix-audit/before.json',import.meta.url),'utf8'))
const load=n=>JSON.parse(readFileSync(new URL(`../src/data/pretraining/${n}`,import.meta.url),'utf8'))
const sources=[...load('corpus.json'),...['china','global','deepseek-qwen'].flatMap(n=>load(`focus/${n}.sources.json`))],bySource=new Map(sources.map(s=>[s.id,s]))
const assigned=['deepseek','qwen','china'].flatMap(n=>JSON.parse(readFileSync(new URL(`../research/pretraining/appendix-audit/assignment-${n}.json`,import.meta.url),'utf8')))
function evidence(e){assert.ok(bySource.has(e.sourceId),e.sourceId);assert.ok(e.locator?.trim());assert.ok(Number.isInteger(e.page)&&e.page>=1&&e.page<=bySource.get(e.sourceId).pages,`${e.sourceId}/${e.page}`)}
test('appendix merge preserves original content and rejects duplicate facts and patch targets',()=>{
  const base=[{sourceId:'s',chapterIds:['data'],details:[{topic:'old',content:'specific old content'}],takeaways:[],reviewedSections:['old'],remainingQuestions:['old'],coverageNote:'old'}]
  const patch={sourceId:'s',chapterIds:['optimization'],details:[{id:'n',topic:'new',content:'specific new content',newContribution:'new control',priorCoverage:[]}],takeaways:[],units:[],remainingQuestions:['scoped gap'],coverageNote:'reviewed specific appendix'}
  const result=applyAppendixPatches(base,[patch]);assert.equal(result[0].details.length,2);assert.equal(base[0].details.length,1);assert.deepEqual(result[0].chapterIds,['data','optimization']);assert.deepEqual(result[0].remainingQuestions,['scoped gap'])
  assert.throws(()=>applyAppendixPatches(base,[patch,patch]),/duplicate.*source/i)
  assert.throws(()=>applyAppendixPatches(base,[{...patch,sourceId:'missing'}]),/unknown.*source/i)
  assert.throws(()=>applyAppendixPatches(base,[{...patch,details:[{...patch.details[0],content:'specific old content'}]}]),/duplicate.*detail/i)
})
test('all 33 assigned papers have explicit table and appendix audit decisions',()=>{
  assert.equal(appendixPackages.length,3);assert.equal(appendixPatches.length,assigned.length)
  assert.equal(new Set(appendixPatches.map(p=>p.sourceId)).size,33)
  assert.ok(appendixPatches.reduce((n,p)=>n+p.details.length,0)>=60,'expected substantive incremental extraction')
  const ids=new Set(),validChapters=new Set(lessons.map(l=>l.id))
  for(const p of appendixPatches){
    assert.ok(assigned.some(s=>s.sourceId===p.sourceId));assert.ok(p.units.length>=2,p.sourceId);assert.equal(new Set(p.units.map(u=>u.id)).size,p.units.length,`duplicate unit ${p.sourceId}`);assert.ok(p.coverageNote.length>20);assert.ok(p.chapterIds.every(id=>validChapters.has(id)))
    for(const d of p.details){assert.ok(!ids.has(d.id),d.id);ids.add(d.id);assert.ok(d.newContribution.length>10,d.id);assert.ok(d.scope&&d.whyItMatters&&d.content);assert.ok(Array.isArray(d.priorCoverage));d.evidence.forEach(evidence);assert.ok(d.evidence.some(e=>e.sourceId===p.sourceId));if(d.kind==='derived')assert.ok(d.derivation)}
    for(const u of p.units){assert.ok(['added','already-covered','excluded'].includes(u.status));assert.ok(u.reason&&u.locator&&u.page);u.evidence.forEach(evidence);if(u.status==='already-covered')assert.ok(u.priorCoverage.length>0,`${p.sourceId}/${u.id}`);u.detailIds.forEach(id=>assert.ok(p.details.some(d=>d.id===id),id))}
    for(const t of p.takeaways){assert.ok(t.whenToUse&&t.howToApply&&t.howToCheck&&t.limit);t.evidence.forEach(evidence)}
    assert.equal(appendixForSource(p.sourceId),p)
  }
})
test('deltas are merged into original lessons and paper details exactly once',()=>{
  assert.deepEqual(basePaperKnowledge,before.paperKnowledge)
  assert.equal(paperKnowledge.length,before.paperKnowledge.length)
  const added=allAppendixPatches.reduce((n,p)=>n+p.details.length,0)
  assert.equal(paperKnowledge.reduce((n,p)=>n+p.details.length,0),412+added)
  for(const p of appendixPatches){const merged=paperKnowledge.find(s=>s.sourceId===p.sourceId);p.details.forEach(d=>assert.equal(merged.details.filter(v=>v.content===d.content).length,1))}
  assert.ok(Object.values(appendixLessonSections).flat().length>=9)
  for(const [chapter,sections]of Object.entries(appendixLessonSections)){const l=lessons.find(l=>l.id===chapter);assert.ok(l,chapter);for(const s of sections){assert.ok(l.sections.some(x=>x.title===s.title));assert.ok(s.body.length>=80);s.evidence.forEach(evidence)}}
})
test('new comparisons identify changed, fixed and unreported conditions without mixing protocols',()=>{
  assert.ok(appendixComparisons.length>=9)
  assert.equal(new Set(comparisonCharts.map(c=>c.id)).size,comparisonCharts.length)
  for(const c of appendixComparisons){assert.ok(comparisonCharts.some(v=>v===c));assert.ok(c.experiment?.changed&&c.experiment?.heldConstant&&c.experiment?.notControlled&&c.experiment?.stage,c.id);assert.ok(c.caution.length>20);assert.ok(c.rows.length>=2)
    for(const m of c.metrics)assert.ok(m.unit&&m.label)
    for(const r of c.rows){assert.ok(r.scope&&r.evidence.length);r.evidence.forEach(evidence);for(const m of c.metrics){const v=metricValue(c,r,m.id);assert.ok(v===null||Number.isFinite(v),`${c.id}/${r.id}/${m.id}`)}}
  }
})


test('loss differences and tiny measured quantities remain visible in comparison labels',()=>{
  assert.equal(formatComparisonNumber(1.728),'1.728')
  assert.equal(formatComparisonNumber(1.731),'1.731')
  assert.notEqual(formatComparisonNumber(.000017),formatComparisonNumber(.0000017))
  assert.equal(formatComparisonNumber(5.514157,2),'5.51')
})

test('dataset splits and claimed old coverage match the underlying evidence',()=>{
  const chart=appendixComparisons.find(c=>c.id==='appendix-deepseek-moe-dense-experts')
  assert.match(chart.metrics.find(m=>m.id==='loss').label,/测试集.*交叉熵/)
  const glm=appendixPatches.find(p=>p.sourceId==='glm-infilling')
  const f3=glm.units.find(u=>u.id==='appendix-china-glm-infilling-f3')
  assert.equal(f3.status,'added');assert.ok(f3.detailIds.includes('appendix-china-glm-infilling-readout'))
  assert.ok(glm.details.find(d=>d.id==='appendix-china-glm-infilling-readout').evidence.some(e=>e.page===4))
})

test('confirmed prior engineering explanations are not counted again as new details',()=>{
  const ids=new Set(appendixPatches.flatMap(p=>p.details.map(d=>d.id)))
  assert.equal(ids.has('appendix-china-kimi-k25-paper-trajectory'),false,'dip and recovery was already explained')
  const construction=appendixPatches.find(p=>p.sourceId==='kimi-k3-paper').details.find(d=>d.id==='appendix-china-kimi-k3-paper-redundancy')
  assert.match(construction.content,/定理\s*2/)
  assert.ok(construction.evidence.some(e=>e.page===46))
  assert.ok(construction.priorCoverage.includes('kimi-k3-qb'))
  assert.match(construction.newContribution,/已有.*上界/)
  const k25=appendixPatches.find(p=>p.sourceId==='kimi-k25-paper')
  assert.ok(k25.units.some(u=>u.priorCoverage.includes('integrated-kimi-fusion-controls')))
  const body=(appendixLessonSections['training-step']??[]).map(s=>s.body).join('\n')
  assert.doesNotMatch(body,/独立计算分位数再平均会改变样本权重/)
})
