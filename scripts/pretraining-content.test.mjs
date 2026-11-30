import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { lessons } from '../src/data/pretraining/lessons.ts'
import { baselineModels as models } from '../src/data/pretraining/models.ts'
import { labs } from '../src/data/pretraining/labs.ts'
import { recipeFields } from '../src/data/pretraining/types.ts'


const loadSources=name=>JSON.parse(readFileSync(new URL(`../src/data/pretraining/${name}`,import.meta.url),'utf8'))
const corpus=[...loadSources('corpus.json'),...['china','global','deepseek-qwen'].flatMap(n=>loadSources(`focus/${n}.sources.json`))]
const bySource=new Map(corpus.map(s=>[s.id,s]))
function evidence(ref) {
  const s=bySource.get(ref.sourceId)
  assert.ok(s,`Unknown source: ${ref.sourceId}`)
  assert.ok(ref.locator.trim().length>0,`Missing locator: ${ref.sourceId}`)
  if(ref.page!==undefined)assert.ok(Number.isInteger(ref.page)&&ref.page>0&&ref.page<=s.pages,`${ref.sourceId}: p${ref.page}/${s.pages}`)
}
test('20 complete layered chapters link real sources, labs and self checks',()=>{
  assert.equal(lessons.length,20);assert.equal(new Set(lessons.map(l=>l.id)).size,20)
  lessons.forEach((l,i)=>{
    assert.equal(l.index,i+1)
    for(const field of ['title','summary','question','analogy'])assert.ok(l[field].length>5,`${l.id}/${field}`)
    assert.ok(l.sections.length>=5,l.id)
    for(const level of ['beginner','advanced','engineering'])assert.ok(l.sections.some(s=>s.level===level),`${l.id}: ${level}`)
    assert.ok(l.objectives.length>=3&&l.takeaways.length>=3&&l.pitfalls.length>=3,l.id)
    l.sections.forEach(s=>{assert.ok(s.body.length>=80,`${l.id}/${s.title}`);assert.ok(s.evidence.length>0);s.evidence.forEach(evidence)})
    assert.equal(l.quiz.options.length,4);assert.ok(l.quiz.correct>=0&&l.quiz.correct<4)
    assert.ok(l.quiz.explanation.length>10)
    l.sources.forEach(id=>assert.ok(bySource.has(id),id))
    if(l.lab)assert.ok(labs.some(lab=>lab.id===l.lab),l.lab)
  })
})
test('model facts use supported fields and real sources without ungrounded reports',()=>{
  const fields=new Set(recipeFields.map(([id])=>id))
  assert.ok(models.length>=24)
  for(const modality of ['text','multimodal'])assert.ok(models.filter(m=>m.modality===modality).length>=12)
  for(const m of models){
    for(const [field,f] of Object.entries(m.fields)){
      assert.ok(fields.has(field),field)
      assert.ok(f.value.length>0)
      if(['reported','derived'].includes(f.kind))assert.ok(f.evidence,`${m.id}/${field}`)
      if(f.evidence)evidence(f.evidence)
    }
    m.metrics.forEach(metric=>{assert.ok(Number.isFinite(metric.value));assert.ok(metric.protocol&&metric.stage&&metric.unit);evidence(metric.evidence)})
  }
})
test('all eight deterministic labs have traceable definitions',()=>{
  assert.equal(labs.length,8);assert.equal(new Set(labs.map(l=>l.id)).size,8)
  labs.forEach(l=>{assert.ok(l.description&&l.question);l.sources.forEach(evidence)})
})
test('measured results retain actual sample, curves, protocol sizes and source artifact',()=>{
  const raw=readFileSync(new URL('../examples/pretraining/results.json',import.meta.url),'utf8')
  const r=JSON.parse(raw)
  assert.equal(r.evidence,'measured_cpu_teaching_experiment')
  assert.ok(r.text.resume_verified);assert.ok(r.text.curve.length>5);assert.ok(r.text.sample.length>10)
  assert.equal(r.multimodal.heldout_text_queries,8);assert.equal(r.multimodal.heldout_image_queries,96)
  assert.equal(readFileSync(new URL('../public/experiments/pretraining-results.json',import.meta.url),'utf8'),raw)
})
