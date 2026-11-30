import test from 'node:test';import assert from 'node:assert/strict'
import {technologies} from '../src/data/architecture/explorer/checklist.ts'
import {comparisonTopics} from '../src/data/architecture/explorer/comparison-topics.ts'
import {parseArchitectureState} from '../src/data/architecture/state.ts'
let api;try{api=await import('../src/data/architecture/explorer/runtime.ts')}catch{}
test('every explicit technology has a real executable lesson and no missing extensions',()=>{
 assert.ok(api,'runtime must resolve all extension modules');assert.equal(api.explorerExtensions.length,87);assert.equal(technologies.filter(t=>t.coreId).length,82)
 for(const t of technologies){const r=api.technologyRuntime(t.id),d=r.definition;assert.ok(d&&r.teaching&&r.compute,t.id);assert.ok(d.steps.length>=4,t.id);for(const s of d.steps){assert.ok(s.codeLines.length,t.id);for(const i of s.codeLines)assert.ok(i>=0&&i<d.code.length,t.id)}for(let f=0;f<d.steps.length;f++){const result=r.compute({},f);assert.equal(result.stage.title,d.steps[f].title,t.id);assert.ok(result.matrices.length&&result.nodes.length,t.id);for(const m of result.metrics)assert.ok(Number.isFinite(m.value),t.id)} }
})
test('comparison topics cover at least20 named questions and all participants execute the shared input',()=>{
 assert.ok(api);assert.equal(comparisonTopics.length,23);assert.equal(new Set(comparisonTopics.map(t=>t.id)).size,23)
 const tokens=[[1,0,0,1],[0,1,1,0],[.1,.2,.3,.4],[.4,.3,.2,.1]]
 for(const topic of comparisonTopics)for(const id of topic.ids){assert.ok(api.mechanismDefinition(id),id);const r=api.mechanismCompute(id,{},99,{tokens});assert.ok(r.matrices.length,id);assert.ok(r.metrics.every(m=>Number.isFinite(m.value)),id)}
})
test('technology/model study URLs restore169-entry learning state',()=>{
 const s=parseArchitectureState(new URLSearchParams('mode=explorer&tech=QN08&center=gpu&entry=bert&section=attention'));assert.equal(s.mode,'explorer');assert.equal(s.technology,'QN08');assert.equal(s.center,'gpu');assert.equal(s.entry,'bert');assert.equal(s.section,'attention')
 assert.equal(parseArchitectureState(new URLSearchParams('mode=explorer&tech=unknown')).technology,'TF01')
})
