import assert from 'node:assert/strict'
import {models} from '../src/data/architecture/models.ts'
import {plateLayout} from '../src/data/architecture/plate-layout.ts'
for (const model of models) {
 const p=plateLayout(model)
 assert.equal(p.layers.length,model.layers,model.id)
 assert.equal(p.variants.reduce((n,v)=>n+v.indices.length,0),model.layers,model.id)
 assert.equal(new Set(p.variants.flatMap(v=>v.indices)).size,model.layers,model.id)
 assert.ok(p.variants.every(v=>v.indices.every(i=>p.layers[i].key===v.key)),model.id)
}
const find=id=>plateLayout(models.find(m=>m.id===id))
assert.equal(find('deepseek-v3').variants.find(v=>v.kind.ffn==='dense').indices.length,3)
assert.equal(find('deepseek-v3').variants.find(v=>v.kind.ffn==='moe').indices.length,58)
assert.equal(find('qwen3-next').variants.find(v=>v.kind.attention==='delta').indices.length,36)
assert.equal(find('kimi-linear').variants.filter(v=>v.kind.attention==='kda').reduce((n,v)=>n+v.indices.length,0),20)
assert.equal(find('kimi-linear').layers[26].kind.attention,'mla')
assert.equal(find('kimi-linear').layers[26].kind.nope,true)
assert.equal(find('minimax-m1').variants.find(v=>v.kind.attention==='gqa').indices.length,10)
assert.equal(find('nemotron-super').layers.filter(l=>l.kind.ffn==='latent-moe').length,40)
assert.equal(find('deepseek-v3').denseWidth,18432)
assert.equal(find('deepseek-v3').expertWidth,2048)
assert.equal(find('chatglm').denseWidth,13696)
assert.equal(find('gpt2').denseWidth,3072)
assert.equal(find('transformer').denseWidth,2048)
assert.equal(find('llama4-maverick').variants.length,3)
console.log(`architecture plate: ${models.length} configurations, exact layer coverage and mechanism dimensions passed`)
