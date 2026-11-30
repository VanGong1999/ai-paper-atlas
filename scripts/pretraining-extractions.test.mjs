import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { applyRecipePatches, summarizePatches } from '../src/data/pretraining/extraction/apply.ts'
import { extractionRecords,recipePatches,extractionCoverage } from '../src/data/pretraining/extraction/index.ts'
import { unpatchedModels,models } from '../src/data/pretraining/models.ts'
import { organizations,engineeringDomains } from '../src/data/pretraining/focus-types.ts'

const json=name=>JSON.parse(readFileSync(new URL(`../src/data/pretraining/${name}`,import.meta.url),'utf8'))
const sources=[...json('corpus.json'),...['china','global','deepseek-qwen'].flatMap(g=>json(`focus/${g}.sources.json`))]
const byId=new Map(sources.map(s=>[s.id,s]))
function evidence(ref){const s=byId.get(ref.sourceId);assert.ok(s,ref.sourceId);assert.ok(ref.locator.trim());if(ref.page!==undefined)assert.ok(Number.isInteger(ref.page)&&ref.page>=1&&ref.page<=s.pages,`${ref.sourceId}/${ref.page}`)}
test('patches add scoped facts immutably and attach their original sources',()=>{
  const original={id:'m',fields:{parameters:{value:'7B',kind:'reported',evidence:{sourceId:'a',locator:'Table1'}}},sources:['a']}
  const patches=[{modelId:'m',reason:'missing optimizer',fields:{optimizer:{value:'AdamW',kind:'reported',evidence:{sourceId:'b',locator:'§2'}}}}]
  const result=applyRecipePatches([original],patches)
  assert.equal(result[0].fields.optimizer.value,'AdamW');assert.equal(original.fields.optimizer,undefined)
  assert.deepEqual(result[0].sources,['a','b'])
  assert.deepEqual(summarizePatches([original],patches),{models:1,filled:1,enriched:0,reviewedFields:1})
  assert.throws(()=>applyRecipePatches([original],[{...patches[0],modelId:'unknown'}]),/unknown model/i)
  assert.throws(()=>applyRecipePatches([original],[patches[0],patches[0]]),/duplicate/i)
})
test('supplemented details are new, evidenced and specific about model and stage',()=>{
  assert.ok(extractionRecords.length>=90,'missing supplemental detail extraction')
  assert.equal(new Set(extractionRecords.map(r=>r.id)).size,extractionRecords.length)
  for(const [org]of organizations)assert.ok(extractionRecords.some(r=>r.organization===org),org)
  for(const r of extractionRecords){
    assert.ok(engineeringDomains.some(([id])=>id===r.domain),r.id)
    for(const k of ['topic','scope','explanation'])assert.ok(r[k]?.length>3,`${r.id}/${k}`)
    assert.ok(r.value?.trim(),`${r.id}/value`)
    assert.ok(['new','expanded','structured','corrected'].includes(r.novelty),r.id)
    if(r.novelty!=='new')assert.ok(r.priorLocation?.trim(),`${r.id}/priorLocation`)
    assert.ok(r.evidence.length>0,r.id);r.evidence.forEach(evidence)
    r.modelIds.forEach(id=>assert.ok(models.some(m=>m.id===id),`${r.id}/${id}`))
    if(r.kind==='derived')assert.ok(r.derivation?.length>5,r.id)
  }
})
test('comparison additions and coverage reconcile to the unmodified starting records',()=>{
  assert.ok(recipePatches.length>10)
  const summary=summarizePatches(unpatchedModels,recipePatches)
  assert.ok(summary.filled>10,'new records must fill actual comparison gaps')
  assert.equal(models.length,unpatchedModels.length)
  const old=JSON.parse(readFileSync(new URL('../research/pretraining/extraction-audit/before.json',import.meta.url),'utf8'))
  assert.equal(old.models.length,unpatchedModels.length)
  for(const m of unpatchedModels)assert.deepEqual(JSON.parse(JSON.stringify(m.fields)),old.models.find(o=>o.id===m.id).fields,`original altered: ${m.id}`)
  for(const patch of recipePatches){assert.ok(patch.reason);Object.values(patch.fields).forEach(f=>{assert.ok(f.value&&f.evidence);evidence(f.evidence)})}
  assert.ok(extractionCoverage.length>=12)
  const recorded=new Set()
  for(const entry of extractionCoverage){
    assert.ok(byId.has(entry.sourceId));assert.ok(entry.reviewedLocators.length&&entry.scopeNote)
    for(const id of entry.recordIds){assert.ok(extractionRecords.some(r=>r.id===id),id);recorded.add(id)}
    entry.remainingGaps.forEach(g=>{assert.ok(g.topic&&g.reason&&g.evidence.length);g.evidence.forEach(evidence)})
  }
  extractionRecords.forEach(r=>assert.ok(recorded.has(r.id),`unaccounted record ${r.id}`))
})

test('corrections preserve training, evaluation and modality boundaries',async()=>{
  const v2=models.find(m=>m.id==='deepseek-v2-base').fields.extendedContext
  assert.match(v2.value,/32K/);assert.match(v2.value,/128K/)
  const glm=models.find(m=>m.id==='focus-glm5').fields.attention
  assert.match(glm.value,/192/);assert.match(glm.value,/256/)
  const palm=extractionRecords.find(r=>r.id==='audit-global-palm-token-scope')
  assert.equal(palm.novelty,'corrected');assert.ok(palm.evidence.some(e=>e.page===34));assert.ok(palm.evidence.some(e=>e.page===66))
  const {dossiers}=await import('../src/data/pretraining/focus/dossiers.ts')
  const bagel=dossiers.flatMap(d=>d.claims).find(c=>c.id==='seed-bagel-mask')
  assert.match(bagel.mechanism,/图文交错/);assert.match(bagel.mechanism,/多图或视频/);assert.match(bagel.mechanism,/历史带噪/)
  const gemma=models.find(m=>m.id==='gemma3-27b-base').fields.extendedContext
  assert.match(gemma.value,/相对 Gemma 2/);assert.match(gemma.value,/跨代基频差异不等于扩窗时改动/)
  const kimi=recipePatches.find(p=>p.modelId==='focus-kimi-k2-base').fields.steps
  assert.equal(kimi.kind,'derived');assert.match(kimi.value,/67M/);assert.match(kimi.note,/未另加尾段/)
})


test('existing dossier facts do not inflate newly discovered detail counts',()=>{
  const dsa=extractionRecords.find(r=>r.id==='audit-cn-g5-dsa-lr-complete')
  assert.equal(dsa.novelty,'expanded');assert.match(dsa.priorLocation,/glm-5-dsa/)
  const palm=extractionRecords.find(r=>r.id==='audit-global-palm-final-step')
  assert.equal(palm.novelty,'structured');assert.match(palm.priorLocation,/google-palm-optimizer-zloss/)
})
