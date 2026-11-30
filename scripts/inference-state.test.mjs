import test from 'node:test'
import assert from 'node:assert/strict'
import { parseState, parseReadProgress, validateBenchmark, benchmarkCsv, summarizeBenchmark } from '../src/data/inference/state.ts'

test('first-time learner starts at the first lesson; explicit valid deep links survive',()=>{
  assert.deepEqual(parseState(new URLSearchParams(),['infra','request'],['paging']),{mode:'learn',chapter:'infra',level:'beginner',lab:'paging',practice:'cpu'})
  assert.equal(parseState(new URLSearchParams('mode=labs&lab=paging&chapter=request&level=engineering'),['infra','request'],['paging']).chapter,'request')
})
test('untrusted URL parameters and malformed stored progress never escape allowlists',()=>{
  const s=parseState(new URLSearchParams('mode=constructor&chapter=../../bad&lab=x&level=toString&practice=bad'),['infra'],['paging'])
  assert.equal(s.mode,'learn');assert.equal(s.chapter,'infra');assert.equal(s.level,'beginner');assert.equal(s.practice,'cpu')
  assert.deepEqual(parseReadProgress('["infra","infra",null,"bad"]',['infra']),['infra'])
  assert.deepEqual(parseReadProgress('{broken',['infra']),[])
})
const run={schemaVersion:1,label:'=example',kind:'teaching',model:'tiny',modelRevision:'fixed',framework:'reference',frameworkVersion:'1',hardware:'CPU',dtype:'fp32',inputTokens:10,outputTokens:2,concurrency:1,requestRate:null,cache:'cold',warmups:0,startedAt:'2026-11-29T00:00:00Z',requests:[{id:'a',sentMs:0,firstMs:10,endMs:20,outputTokens:2,status:'ok'}]}
test('benchmark import validates ordering, finite values and measured provenance',()=>{
  assert.equal(validateBenchmark(run).requests.length,1)
  assert.throws(()=>validateBenchmark({...run,kind:'measured',hardware:''}),/hardware/)
  assert.throws(()=>validateBenchmark({...run,requests:[{...run.requests[0],firstMs:30}]}),/time/)
  assert.throws(()=>validateBenchmark({...run,requests:[{...run.requests[0],endMs:Infinity}]}),/finite/)
  assert.throws(()=>validateBenchmark({...run,requests:[{...run.requests[0],status:'wat'}]}),/status/)
  assert.throws(()=>validateBenchmark({...run,requests:[{...run.requests[0],outputTokens:1.5}]}),/integer/)
})
test('CSV exports keep commas and formula-looking labels as data',()=>{
  const csv=benchmarkCsv(run)
  assert.ok(csv.includes("'=example"));assert.ok(csv.includes('sent_ms'));assert.ok(csv.includes('teaching'))
})
test('TPOT uses the last output event, not delayed stream teardown; singleton is undefined',()=>{
  const sampled={...run,requests:[{...run.requests[0],lastOutputMs:15,endMs:120}]}
  assert.equal(summarizeBenchmark(sampled).tpotP50,5)
  assert.equal(summarizeBenchmark({...run,requests:[{...run.requests[0],outputTokens:1}]}).tpotP50,null)
  assert.throws(()=>validateBenchmark({...run,requests:[{...run.requests[0],lastOutputMs:21}]}),/time/)
})
test('failed/cancelled rows do not enter successful latency or throughput numerators',()=>{
  const sampled={...run,requests:[run.requests[0],{id:'fail',sentMs:0,firstMs:null,endMs:100,outputTokens:0,status:'failed'},{id:'cancel',sentMs:0,firstMs:10,endMs:50,outputTokens:10,status:'cancelled'}]}
  const s=summarizeBenchmark(sampled)
  assert.equal(s.total,3);assert.equal(s.ok,1);assert.equal(s.tokensPerSecond,20);assert.equal(s.ttftP50,10)
})
test('legacy stream rows use final content time while unknown output time leaves TPOT undefined',()=>{
  const sampled={...run,requests:[{...run.requests[0],chunkTimesMs:[10,20],endMs:1000}]}
  assert.equal(summarizeBenchmark(sampled).tpotP50,10)
  assert.ok(benchmarkCsv(sampled).endsWith('"10","10"'))
  assert.equal(summarizeBenchmark(run).tpotP50,null)
})
test('enum fields are primitive strings, never coercible arrays',()=>{
  for(const field of ['kind','cache'])assert.throws(()=>validateBenchmark({...run,[field]:[run[field]]}),new RegExp(field))
  assert.throws(()=>validateBenchmark({...run,requests:[{...run.requests[0],status:['ok']}]}),/status/)
})
test('percentiles follow the nearest-rank convention taught in the course',()=>{
  const rows=[20,25,30,35,100].map((t,i)=>({...run.requests[0],id:String(i),firstMs:t,endMs:t+20,lastOutputMs:t+10}))
  assert.equal(summarizeBenchmark({...run,requests:rows}).ttftP95,100)
})
