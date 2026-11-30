import test from 'node:test'
import assert from 'node:assert/strict'
import { tokenJourney } from '../src/data/inference/guides/token.ts'
import { schedulerJourney } from '../src/data/inference/guides/scheduler.ts'
import { ringJourney } from '../src/data/inference/guides/ring.ts'
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`)

test('prefill emits first token; two decode forwards emit next two, last emitted token is not cached',()=>{
 const frames=tokenJourney({prompt:3,outputs:3,cache:true})
 const emitted=frames.filter(f=>f.operation==='emit')
 assert.deepEqual(emitted.map(f=>f.emitted),[[3],[3,4],[3,4,5]])
 assert.deepEqual(emitted.map(f=>f.kvTokens.length),[3,4,5])
 assert.deepEqual(emitted.map(f=>f.queryTokens.length),[3,1,1])
 assert.equal(frames.at(-1).persistentBytes,80)
 assert.equal(frames.at(-1).projections,5)
 assert.equal(frames.at(-1).pairs,15)
 assert.ok(!frames.at(-1).kvTokens.includes(5))
})
test('tiny attention exposes QK, scale, one denominator and weighted V, with no future positions',()=>{
 const f=tokenJourney({prompt:3,outputs:1,cache:true}).find(f=>f.operation==='attention')
 assert.deepEqual(f.query,[1,1]);assert.deepEqual(f.values,[[1,2],[2,1],[3,3]])
 near(f.scores[0],Math.SQRT1_2);near(f.scores[2],Math.SQRT2)
 near(f.probabilities.reduce((a,b)=>a+b,0),1)
 const expected=3*(1-1/(2+Math.exp(Math.SQRT1_2)))
 near(f.output[0],expected);near(f.output[1],expected)
 assert.equal(f.pairs,6)
})
test('cached and full-prefix recomputation agree while actually counting different work',()=>{
 const cached=tokenJourney({prompt:3,outputs:3,cache:true}),full=tokenJourney({prompt:3,outputs:3,cache:false})
 assert.deepEqual(cached.filter(f=>f.operation==='emit').map(f=>f.output),full.filter(f=>f.operation==='emit').map(f=>f.output))
 assert.equal(full.at(-1).projections,12);assert.equal(full.at(-1).pairs,31);assert.equal(full.at(-1).persistentBytes,0)
 for(let p=1;p<=6;p++)for(let g=1;g<=4;g++){
  const a=tokenJourney({prompt:p,outputs:g,cache:true}),b=tokenJourney({prompt:p,outputs:g,cache:false})
  assert.equal(a.at(-1).kvTokens.length,p+g-1)
  assert.deepEqual(a.filter(f=>f.operation==='emit').map(f=>f.output),b.filter(f=>f.operation==='emit').map(f=>f.output))
 }
})
test('work counters come from executed projection and causal attention rows, not formula-only ledgers',()=>{
 const cached=tokenJourney({prompt:3,outputs:3,cache:true}),full=tokenJourney({prompt:3,outputs:3,cache:false})
 assert.deepEqual(cached.filter(f=>f.operation==='project').map(f=>f.projectedTokens),[[0,1,2],[3],[4]])
 assert.deepEqual(full.filter(f=>f.operation==='project').map(f=>f.projectedTokens),[[0,1,2],[0,1,2,3],[0,1,2,3,4]])
 assert.deepEqual(cached.filter(f=>f.operation==='attention').map(f=>f.attentionRows.length),[3,1,1])
 assert.deepEqual(full.filter(f=>f.operation==='attention').map(f=>f.attentionRows.length),[3,4,5])
 for(const frames of [cached,full])for(const f of frames.filter(f=>f.operation==='attention'))for(const row of f.attentionRows)assert.ok(row.keys.every(k=>k<=row.query))
 assert.equal(full.filter(f=>f.operation==='attention').flatMap(f=>f.attentionRows).reduce((n,row)=>n+row.keys.length,0),31)
})
test('invalid journey inputs are rejected rather than creating impossible states',()=>{
 for(const prompt of [0,-1,NaN,7])assert.throws(()=>tokenJourney({prompt,outputs:3,cache:true}),/prompt/)
 assert.throws(()=>tokenJourney({prompt:3,outputs:0,cache:true}),/outputs/)
 assert.throws(()=>ringJourney({ranks:1,sizeMiB:12,bandwidthGB:50,alphaUs:10}),/ranks/)
})
test('static and continuous admission differ at an actual freed slot, including real prefill and first output',()=>{
 const a=schedulerJourney({policy:'static',budget:16,chunk:3,prompt:8})
 const b=schedulerJourney({policy:'continuous',budget:16,chunk:3,prompt:8})
 assert.equal(a.first.C,14);assert.equal(a.end.C,15);assert.equal(a.makespan,15)
 assert.equal(b.first.C,13);assert.equal(b.end.C,14);assert.equal(b.makespan,14)
 assert.deepEqual(b.outputTimes.A,[1,2,6,10,13,14]);assert.deepEqual(b.outputTimes.C,[13,14])
 assert.equal(b.frames.find(f=>f.prefillTokens>0).start,2)
 assert.equal(a.frames.find(f=>f.prefillTokens>0).start,6)
 for(const trace of [a,b])for(const f of trace.frames){assert.ok(f.prefillTokens+f.decode.length<=16);assert.ok(f.admitted.length<=2)}
})
test('larger prefill chunk improves newcomer first time but worsens ongoing gap in the same workload',()=>{
 const small=schedulerJourney({policy:'continuous',budget:16,chunk:3,prompt:8})
 const big=schedulerJourney({policy:'continuous',budget:16,chunk:8,prompt:8})
 assert.equal(small.maxGapA,4);assert.equal(big.maxGapA,9)
 assert.equal(small.first.C-1,12);assert.equal(big.first.C-1,10)
 assert.equal(small.makespan,big.makespan)
 for(let budget=2;budget<=16;budget++)for(const policy of ['static','continuous']){
  const run=schedulerJourney({policy,budget,chunk:8,prompt:12})
  assert.equal(run.outputTimes.C.length,2)
  for(const f of run.frames)assert.ok(f.prefillTokens+f.decode.length<=budget)
 }
})
test('a continuous batch never explains occupied slots as a static-batch lock',()=>{
 const r=schedulerJourney({policy:'continuous',budget:16,chunk:3,prompt:8})
 assert.ok(r.frames.slice(0,2).every(f=>!f.decision.includes('静态批')))
 const small=schedulerJourney({policy:'continuous',budget:2,chunk:3,prompt:8})
 const big=schedulerJourney({policy:'continuous',budget:2,chunk:8,prompt:8})
 assert.equal(small.first.C,big.first.C);assert.equal(small.maxGapA,big.maxGapA)
})
test('four-rank ring really adds disjoint contributions then copies complete chunks',()=>{
 const frames=ringJourney({ranks:4,sizeMiB:12,bandwidthGB:50,alphaUs:10})
 assert.equal(frames.length,7)
 assert.deepEqual(frames[0].buffers[0].map(c=>c.value),[1,2,3,4])
 assert.equal(frames[1].buffers[0][2].value,3003)
 assert.deepEqual(frames[3].owned,[0,1,2,3])
 for(const rank of frames.at(-1).buffers)assert.deepEqual(rank.map(c=>c.value),[1111,2222,3333,4444])
 for(const f of frames)for(const rank of f.buffers)for(const cell of rank)assert.equal(cell.contributors.length,new Set(cell.contributors).size)
 assert.ok(frames.filter(f=>f.phase==='gather').flatMap(f=>f.transfers).every(t=>t.contributors.length===4))
 near(frames.at(-1).perRankSendMiB,18);near(frames.at(-1).globalSendMiB,72);near(frames.at(-1).elapsedMs,.43748736)
})
test('ring supports smaller groups, never counts received bytes twice as globally sent bytes',()=>{
 for(const [ranks,total,send]of [[2,11,12],[3,111,16]]){
  const f=ringJourney({ranks,sizeMiB:12,bandwidthGB:50,alphaUs:10}).at(-1)
  for(const rank of f.buffers)assert.deepEqual(rank.map(c=>c.value),Array.from({length:ranks},(_,i)=>total*(i+1)))
  near(f.perRankSendMiB,send);near(f.globalSendMiB,send*ranks)
 }
})
