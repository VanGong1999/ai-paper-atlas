import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
let directory
try { directory=await import('../src/data/architecture/explorer/model-directory.ts') } catch {}
import {models} from '../src/data/architecture/models.ts'
import {technologyById} from '../src/data/architecture/explorer/checklist.ts'
test('full requested model scope has unique version entries and explicit coverage',()=>{
 assert.ok(directory,'model directory exists')
 const {explorerModels,explorerModelById,requestedModelCoverage}=directory
 assert.ok(explorerModels.length>=90)
 assert.equal(new Set(explorerModels.map(m=>m.id)).size,explorerModels.length)
 const scope=JSON.parse(fs.readFileSync('src/data/architecture/explorer/model-evidence/requested-scope.json','utf8'))
 assert.equal(scope.requiredNames.length,89)
 for(const requested of scope.requiredNames)assert.ok(requestedModelCoverage.some(r=>r.requested===requested),requested)
 for(const request of requestedModelCoverage) assert.ok(explorerModelById[request.modelId],request.requested)
 for(const m of models) assert.equal(explorerModels.filter(x=>x.existingModelId===m.id).length,1,m.id)
})
test('mechanisms, sources, facts and local configuration evidence remain traceable',()=>{
 assert.ok(directory)
 for(const m of directory.explorerModels){
  assert.ok(m.sources.length,m.id)
  for(const key of ['motivation','innovation','benefit','tradeoff','training','inference'])assert.ok(m[key].length>10,`${m.id}: ${key}`)
  for(const mechanism of m.mechanisms)assert.ok(technologyById[mechanism],`${m.id}: ${mechanism}`)
  for(const fact of m.facts){
   const source=m.sources.find(s=>s.url===fact.sourceUrl)
   assert.ok(source,`${m.id}: ${fact.label}`)
   if(source.local?.endsWith('.json')){
    const raw=JSON.parse(fs.readFileSync(source.local,'utf8').replace(/\bInfinity\b/g,'"Infinity"'))
    const config=raw.text_config??raw
    const value=typeof config[fact.label]==='string'?config[fact.label]:JSON.stringify(config[fact.label])
    assert.equal(fact.value,value,`${m.id}: ${fact.label} matches primary evidence`)
   }
  }
  for(const source of m.sources){assert.match(source.url,/^https:\/\//);assert.ok(source.locator);if(source.local)assert.ok(fs.existsSync(source.local),source.local)}
  for(const variant of m.variants)assert.ok(m.sources.some(s=>s.url===variant.sourceUrl),`${m.id}: ${variant.name}`)
 }
 const manifest=JSON.parse(fs.readFileSync('src/data/architecture/explorer/model-evidence/manifest.json','utf8'))
 for(const s of manifest.filter(s=>s.status==='verified')){
  assert.match(s.revision,/^[a-f0-9]{40}$/)
  assert.ok(fs.existsSync(s.local))
  assert.equal(createHash('sha256').update(fs.readFileSync(s.local)).digest('hex'),s.sha256)
  for(const file of [s.card,s.implementation].filter(Boolean))assert.equal(createHash('sha256').update(fs.readFileSync(file.local)).digest('hex'),file.sha256)
  assert.deepEqual(JSON.parse(fs.readFileSync(s.local,'utf8').replace(/\bInfinity\b/g,'"Infinity"')),s.config)
 }
})
test('early GLM, classic topology, frameworks and undisclosed models stay distinct',()=>{
 assert.ok(directory)
 const d=directory.explorerModelById
 assert.equal(d.bert.topology,'encoder')
 for(const id of ['transformer','t5','switch-transformer'])assert.equal(d[id].topology,'encoder-decoder')
 assert.equal(d['chatglm-6b'].existingModelId,undefined)
 assert.equal(d.chatglm.existingModelId,'chatglm')
 assert.equal(d['deepspeed-moe'].topology,'framework')
 for(const id of ['gpt4','gpt4o','gpt5']){assert.equal(d[id].topology,'unknown');assert.equal(d[id].status,'limited');assert.equal(d[id].variants.length,0)}
})
