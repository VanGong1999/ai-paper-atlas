import test from 'node:test'
import assert from 'node:assert/strict'
import { softmax, prediction, packing, budget, routeExperts, contrastive, modalityBudget, trainableModules, learningRate, csvCell, comparable, parseTopicState, parameterBillions, pipelineBubble, communicationBudget, trainingDays } from '../src/data/pretraining/math.ts'

test('stable probabilities and CE gradients conserve mass', () => {
  assert.deepEqual(softmax([1000, 1000]), [.5, .5])
  const p = prediction([0,0,0,0],2)
  assert.ok(Math.abs(p.loss-Math.log(4))<1e-12)
  assert.deepEqual(p.gradient,[.25,.25,-.75,.25])
  assert.throws(()=>softmax([1,2],0),/temperature/)
  assert.throws(()=>prediction([0],1),/target/)
})
test('packing preserves documents and excludes cross-document targets', () => {
  const p=packing([3,4,2],8)
  assert.equal(p.blocks.length,2)
  assert.equal(p.used,9)
  assert.equal(p.validTargets,6)
  assert.ok(p.blocks.every(b=>b.length===8))
  assert.equal(p.blocks[0][3].target,false)
  assert.throws(()=>packing([9],8),/length/)
})
test('budget uses decimal FLOPs and binary memory with explicit precision', () => {
  const a=budget(1,20,2,1),b=budget(2,20,2,1)
  assert.equal(a.flops,6*1e9*20e9)
  assert.equal(b.flops,2*a.flops)
  assert.equal(a.stateGiB,16e9/2**30)
  assert.equal(b.stateGiB,2*a.stateGiB)
  assert.equal(budget(1,20,2,.25).flops,a.flops/4)
})
test('MoE top-k counts conserve assignments and selected gates sum to one',()=>{
  const r=routeExperts(8,2,.5)
  assert.equal(r.counts.reduce((a,b)=>a+b,0),32)
  assert.ok(r.tokens.every(t=>t.experts.length===2 && Math.abs(t.gates.reduce((a,b)=>a+b,0)-1)<1e-12))
  assert.equal(routeExperts(8,1,.5).counts.reduce((a,b)=>a+b,0),16)
})
test('contrastive loss is symmetric, temperature affects actual probabilities',()=>{
  const r=contrastive(.2,0)
  assert.ok(r.loss>0 && Number.isFinite(r.loss))
  assert.ok(r.probabilities.every(row=>Math.abs(row.reduce((a,b)=>a+b,0)-1)<1e-12))
  assert.ok(contrastive(.1,0).loss<contrastive(1,0).loss)
  assert.notEqual(contrastive(.2,1).loss,r.loss)
})
test('modality budget handles ceil patch grids and temporal counts',()=>{
  const r=modalityBudget(224,16,10,2,50)
  assert.equal(r.imageTokens,196)
  assert.equal(r.frames,20)
  assert.equal(r.videoTokens,3920)
  assert.equal(r.audioTokens,500)
  assert.equal(modalityBudget(225,16,10,2,50).imageTokens,225)
})
test('training stages expose exactly the modules whose gradients update',()=>{
  assert.deepEqual(trainableModules('alignment'),['connector'])
  assert.deepEqual(trainableModules('joint'),['encoder','connector','language'])
})
test('warmup and cosine schedule has correct endpoints',()=>{
  assert.equal(learningRate(0,100,10,1),0)
  assert.equal(learningRate(10,100,10,1),1)
  assert.ok(Math.abs(learningRate(100,100,10,1)-.1)<1e-12)
})
test('CSV quotes commas and prevents spreadsheet formula execution',()=>{
  assert.equal(csvCell('a,"b"'),'"a,""b"""')
  assert.equal(csvCell('=1+2'),'"\'=1+2"')
})
test('metric compatibility requires identical protocol, unit, stage and metric',()=>{
  const m={name:'MMLU',unit:'%',stage:'base',protocol:'5-shot / harness-v1'}
  assert.equal(comparable(m,{...m}),true)
  for(const k of ['name','unit','stage','protocol'])assert.equal(comparable(m,{...m,[k]:'other'}),false)
})
test('malformed URL and duplicate model selection are normalized',()=>{
  const a=parseTopicState(new URLSearchParams('mode=wat&level=x&chapter=missing&models=a,a,b,c,d,e'),['first'],['a','b','c','d','e'])
  assert.equal(a.mode,'learn');assert.equal(a.level,'beginner');assert.equal(a.chapter,'first')
  assert.deepEqual(a.models,['a','b','c','d'])
})
test('parameter normalization converts explicit scales without guessing component totals',()=>{
  assert.equal(parameterBillions('1.6T'),1600)
  assert.equal(parameterBillions('约 16.4B（型号简称 16B）'),16.4)
  assert.equal(parameterBillions('1,550M'),1.55)
  assert.equal(parameterBillions('FlanT5 11B + QFormer 188M'),null)
  assert.equal(parameterBillions('未披露'),null)
  assert.equal(parameterBillions('456B，M1 架构继承自 Text-01'),456)
  assert.equal(parameterBillions('13.0B 可训练参数'),13)
  assert.equal(parameterBillions('每 token 激活 9.8B'),9.8)
  assert.equal(parameterBillions('短上下文 33B / 长上下文 49B'),null)
  assert.equal(parameterBillions('33B / 49B'),null)
  assert.equal(parameterBillions('400m'),.4)
})
test('new visitors land on engineering; chapter links retain the learning reader',()=>{
  assert.equal(parseTopicState(new URLSearchParams(),['overview'],[]).mode,'engineering')
  assert.equal(parseTopicState(new URLSearchParams('chapter=overview'),['overview'],[]).mode,'learn')
})
test('simple pipeline bubble exposes stage/microbatch limits without claiming overlap',()=>{
  assert.equal(pipelineBubble(1,16),0)
  assert.equal(pipelineBubble(4,16),3/19)
  assert.ok(pipelineBubble(4,32)<pipelineBubble(4,16))
})
test('MoE payload includes dispatch and combine for a source rank and uses decimal bandwidth',()=>{
  const c=communicationBudget(1024,8,4096,2,.75,50)
  assert.equal(c.bytes,100663296)
  assert.equal(c.milliseconds,c.bytes/(50*1e9)*1000)
  assert.equal(communicationBudget(1024,8,4096,2,0,50).bytes,0)
})
test('estimated compute time scales with count and utilization in declared units',()=>{
  assert.equal(trainingDays(1e21,100,1000,.5),1e21/(100*1000*1e12*.5)/86400)
  assert.equal(trainingDays(1e21,200,1000,.5),trainingDays(1e21,100,1000,.5)/2)
  assert.throws(()=>trainingDays(1e21,100,1000,0),/positive/)
})
