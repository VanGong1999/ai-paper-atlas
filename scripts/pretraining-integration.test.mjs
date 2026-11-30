import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lessons} from '../src/data/pretraining/lessons.ts'
import {dossiers} from '../src/data/pretraining/focus/dossiers.ts'
import {extractionRecords} from '../src/data/pretraining/extraction/index.ts'
import {chapterGuides,placedRecords,recordsForChapter,recordsForEngineering} from '../src/data/pretraining/integration/placements.ts'
import {comparisonCharts,contextJourneys,metricValue,estimateUpdates} from '../src/data/pretraining/integration/comparisons.ts'
const loadSources=name=>JSON.parse(readFileSync(new URL(`../src/data/pretraining/${name}`,import.meta.url),'utf8'))
const allSources=[...loadSources('corpus.json'),...['china','global','deepseek-qwen'].flatMap(n=>loadSources(`focus/${n}.sources.json`))]

const sourceIds=new Map(allSources.map(s=>[s.id,s]))
function evidence(ref){assert.ok(sourceIds.has(ref.sourceId),ref.sourceId);assert.ok(ref.locator?.trim());if(ref.page)assert.ok(ref.page>=1&&ref.page<=sourceIds.get(ref.sourceId).pages)}
test('every extracted detail is placed within the course and engineering panorama',()=>{
  assert.equal(placedRecords.length,extractionRecords.length)
  assert.equal(new Set(placedRecords.map(p=>p.record.id)).size,extractionRecords.length)
  assert.equal(chapterGuides.length,20)
  const ids=new Set(lessons.map(l=>l.id))
  for(const p of placedRecords){assert.ok(ids.has(p.chapterId),p.record.id);assert.ok(recordsForChapter(p.chapterId).some(r=>r.id===p.record.id));assert.ok(recordsForEngineering(p.record.organization,p.record.domain).some(r=>r.id===p.record.id))}
  for(const g of chapterGuides){assert.ok(ids.has(g.chapterId));assert.ok(g.reason.length>25&&g.check.length>10)}
  assert.equal(recordsForChapter('nonexistent').length,0)
  assert.equal(recordsForEngineering('all','all').length,extractionRecords.length)
  const find=id=>placedRecords.find(p=>p.record.id===id).chapterId
  assert.equal(find('audit-global-gpt3-batch-ramp'),'training-step')
  assert.equal(find('audit-global-bagel-mask-subdomains'),'native')
  assert.equal(find('audit-global-palm-token-scope'),'evaluation')
})
test('course and panorama add causal explanations with original evidence',()=>{
  assert.equal(lessons.length,20)
  for(const l of lessons){assert.ok(l.sections.length>=7,l.id);l.sections.forEach(s=>s.evidence.forEach(evidence));l.sources.forEach(id=>assert.ok(sourceIds.has(id)))}
  assert.ok(dossiers.flatMap(d=>d.claims).filter(c=>c.id.startsWith('integrated-')).length>=24)
  for(const d of dossiers){assert.ok(d.claims.some(c=>c.id.startsWith('integrated-')),d.id);d.claims.forEach(c=>c.evidence.forEach(evidence))}
})
test('comparison data is numeric, scoped, sourced, with missing values distinct from zero',()=>{
  assert.ok(comparisonCharts.length>=3);assert.ok(contextJourneys.length>=4)
  for(const chart of comparisonCharts){assert.ok(chart.principle.length>30&&chart.caution.length>30);assert.ok(chart.chapterIds.length);assert.ok(chart.rows.length>=2);assert.ok(chart.metrics.length)
    for(const row of chart.rows){assert.ok(row.scope&&row.evidence.length);row.evidence.forEach(evidence);for(const m of chart.metrics){const v=metricValue(chart,row,m.id,100);assert.ok(v===null||(Number.isFinite(v)&&v>=0),`${chart.id}/${row.id}/${m.id}`)}}
  }
  for(const row of contextJourneys){assert.ok(row.steps.length>=2);row.evidence.forEach(evidence);row.steps.forEach(s=>assert.ok(['training','evaluation','inference'].includes(s.kind)))}
  const capacity=comparisonCharts.find(c=>c.id==='capacity');assert.equal(new Set(capacity.rows.map(r=>r.organization)).size,8)
  const ds=capacity.rows.find(r=>r.id==='deepseek-v3-base');assert.equal(ds.values.total,671);assert.equal(ds.values.active,37);assert.ok(Math.abs(metricValue(capacity,ds,'share',100)-37/671*100)<1e-9)
  const batch=comparisonCharts.find(c=>c.id==='batch');const p=batch.rows.find(r=>r.id==='palm-540b');assert.equal(p.values.batch,2048*2048/1e6)
  assert.equal(estimateUpdates(1e11,1e7),10000);assert.equal(estimateUpdates(1e11,0),null);assert.equal(estimateUpdates(Infinity,1),null)
  const m2=comparisonCharts.find(c=>c.id==='m2-attention-pt');assert.equal(m2.rows.find(r=>r.id==='full').values.cwe128,90);assert.equal(m2.rows.find(r=>r.id==='swa').values.cwe128,72)
  assert.ok(m2.rows.every(r=>!r.scope.includes('SFT')))
})
test('new primary extraction adds distinct evidenced details beyond the original 315',async()=>{
  const {records,patches}=await import('../src/data/pretraining/extraction/continuation.ts')
  assert.ok(records.length>=20);assert.ok(patches.length>=3)
  for(const r of records){assert.ok(r.id.startsWith('audit-next-'));r.evidence.forEach(evidence);assert.ok(placedRecords.some(p=>p.record.id===r.id))}
  assert.equal(extractionRecords.length,315+records.length)
  const code=readFileSync(new URL('../src/components/pretraining/LessonReader.tsx',import.meta.url),'utf8')
  assert.match(code,/IntegratedPractice/);assert.match(code,/ComparisonCharts/)
  const desk=readFileSync(new URL('../src/components/pretraining/EngineeringDesk.tsx',import.meta.url),'utf8');assert.match(desk,/IntegratedPractice/);assert.match(desk,/ComparisonCharts/)
})

test('old engineering explanations retain report-specific formulas and corrected evidence',()=>{
  const claims=dossiers.flatMap(d=>d.claims)
  const glm=claims.find(c=>c.id==='glm-deepnorm-egs')
  assert.match(glm.implementation,/√\(2N\)/);assert.match(glm.implementation,/softmax.*FP32/)
  const mla=claims.find(c=>c.id==='glm-5-mla-split')
  assert.match(mla.implementation,/QK=192/);assert.match(mla.implementation,/V=256/)
  assert.ok(mla.evidence.some(e=>e.page===36))
  const moon=claims.find(c=>c.id==='kimi-muon-spectral')
  for(const f of moon.facts.slice(0,2)){assert.equal(f.evidence[0].page,4);assert.match(f.evidence[0].locator,/§2\.2/)}
})

test('case search connects beginner terminology to paper notation',async()=>{
  const {matchesPracticeQuery}=await import('../src/data/pretraining/integration/search.ts')
  assert.ok(matchesPracticeQuery('余弦衰减到峰值10%','cosine'))
  assert.ok(matchesPracticeQuery('β₁=0.9、β₂=0.95','beta'))
  assert.ok(matchesPracticeQuery('前1000步热身','warmup'))
  assert.ok(matchesPracticeQuery('ε=10⁻⁸','epsilon'))
  assert.ok(matchesPracticeQuery('任意正文',' '))
  assert.equal(matchesPracticeQuery('余弦衰减','unrelated'),false)
})
