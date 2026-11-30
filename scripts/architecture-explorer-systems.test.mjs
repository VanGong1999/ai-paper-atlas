import test from 'node:test'
import assert from 'node:assert/strict'
let api;try{api=await import('../src/data/architecture/explorer/systems/index.ts')}catch{}
const near=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`)
test('42 systems mechanisms are executable, documented, synchronized and finite at every control extreme',()=>{
 assert.ok(api,'systems module exists');assert.equal(api.systemExtensions.length,42)
 for(const e of api.systemExtensions){const d=e.definition;assert.ok(d.steps.length>=4,d.id);assert.ok(e.teaching.walkthrough.length>=3);for(const s of d.steps)for(const n of s.codeLines)assert.ok(n>=0&&n<d.code.length)
 for(const edge of ['initial','min','max']){const v=Object.fromEntries(d.parameters.map(p=>[p.key,p[edge]]));for(let f=0;f<d.steps.length;f++){const r=e.compute(v,f);assert.equal(r.id,d.id);assert.ok(r.nodes.length&&r.edges.length&&r.matrices.length);for(const m of r.matrices)assert.ok(m.values.flat().every(Number.isFinite),`${d.id} ${m.id}`);for(const m of r.metrics)assert.ok(Number.isFinite(m.value),d.id)}}
 }
})
test('IEEE sign, exponent, fraction, ties-even and subnormal bit patterns',()=>{
 assert.ok(api);assert.equal(api.encodeFloat(1,'fp32').bits,0x3f800000);assert.equal(api.encodeFloat(-0,'fp16').bits,0x8000);assert.equal(api.encodeFloat(1,'bf16').bits,0x3f80)
 assert.equal(api.encodeFloat(2**-24,'fp16').bits,1);assert.equal(api.encodeFloat(1+2**-11,'fp16').value,1);assert.equal(api.encodeFloat(1+3*2**-11,'fp16').value,1+2**-9)
 assert.equal(api.encodeFloat(999,'e4m3').value,448);assert.equal(api.encodeFloat(1,'e5m2').bits,60);assert.equal(api.encodeFloat(6,'e2m1').bits,7)
 const b=api.mxBlock([0,.5,1,6,12,...Array(27).fill(0)]);assert.equal(b.scale,2);assert.equal(b.scaleBits,128);assert.equal(b.bits.length,32);near(b.values[4],12)
})
test('sampling temperature zero, nucleus boundary and sign-sensitive repetition',()=>{
 assert.ok(api);assert.deepEqual(api.sampleDistribution([2,1,0],{temperature:0}),[1,0,0]);near(api.sampleDistribution([2,1,0],{topK:1})[0],1)
 const p=api.sampleDistribution([Math.log(.5),Math.log(.3),Math.log(.2)],{topP:.5});assert.deepEqual(p,[1,0,0]);assert.deepEqual(api.penalize([-2,2,1],[0,1],2),[-4,1,1])
})
test('prefix COW preserves shared page and exact references',()=>{
 assert.ok(api);const r=api.prefixCow(3,2);assert.deepEqual(r.tables,[[0,1],[0,2]]);assert.deepEqual(r.pages[1],[2]);assert.deepEqual(r.pages[2],[2,99]);assert.deepEqual(r.refs,[2,1,1]);assert.equal(r.savedSlots,2)
})
test('continuous batching admits arrivals, chunked prefill respects per-step budget',()=>{
 assert.ok(api);for(const chunk of [1,3,8]){const r=api.scheduleRequests(2,chunk,4);assert.ok(r.events.every(e=>e.prefill+e.decode<=4));assert.ok(r.events.every(e=>e.tick>=e.arrival));assert.equal(r.completed,3);assert.ok(r.events.every(e=>e.prefill<=chunk))}
})
test('collectives actual per-rank payload and ring bytes conserve values',()=>{
 assert.ok(api);const x=[[1,2,3,4],[10,20,30,40]]
 assert.deepEqual(api.collective(x,'allreduce').outputs,[[11,22,33,44],[11,22,33,44]]);assert.deepEqual(api.collective(x,'reduce-scatter').outputs,[[11,22],[33,44]]);assert.deepEqual(api.collective(x,'allgather').outputs,[[1,2,3,4,10,20,30,40],[1,2,3,4,10,20,30,40]])
 assert.deepEqual(api.collective(x,'alltoall').outputs,[[1,2,10,20],[3,4,30,40]]);assert.equal(api.collective(x,'allreduce').sentBytes,32);assert.equal(api.collective(x,'alltoall').sentBytes,16)
})
test('pipeline has dependency-correct microbatches and finite fill-drain utilization',()=>{
 assert.ok(api);const r=api.pipelineSchedule(3,4);assert.equal(r.slots,6);near(r.utilization,2/3);for(let s=1;s<3;s++)for(let m=0;m<4;m++)assert.equal(r.timeline[s].indexOf(m+1),r.timeline[s-1].indexOf(m+1)+1)
})
test('TF32 rounds operands while preserving FP32 storage and FP32 accumulation',()=>{
 assert.ok(api);const r=api.numericExperiment('QN02',{value:1.0007,variant:0});assert.equal(r.storageBits,32);assert.equal(r.operandBits,19);assert.notEqual(r.input[0],r.reconstructed[0]);assert.equal(r.encoding[0].bits,api.encodeFloat(r.input[0],'tf32').bits)
})
test('GPTQ error correction depends on calibration covariance; AWQ preserves equivalent real weights before rounding',()=>{
 assert.ok(api);const a=api.quantExperiment('QN13',{calibration:0}),b=api.quantExperiment('QN13',{calibration:1});assert.notDeepEqual(a.adjusted,b.adjusted);const awq=api.quantExperiment('QN14',{strength:1});for(let i=0;i<awq.weight.length;i++)near(awq.weight[i]*awq.activation[i],awq.scaledWeight[i]*awq.scaledActivation[i])
})
test('activation-only INT8 payload includes every group scale',()=>{
 assert.equal(api.quantExperiment('QN10',{group:2}).payload,96)
 assert.equal(api.quantExperiment('QN10',{group:1}).payload,160)
})
test('TF32 first respects FP32 input storage before operand rounding',()=>{
 const r=api.numericExperiment('QN02',{value:1.0004882813});assert.equal(r.reconstructed[0],1)
})
test('Tensor Core teaching rounds operands to FP16 before FP32 accumulation',()=>{
 const e=api.systemExtensions.find(e=>e.definition.id==='GD04'),r=e.compute({size:3,batch:2,tile:2},3),a=r.matrices.find(m=>m.id==='operand-a');assert.ok(a)
 assert.equal(a.values[0][0],api.encodeFloat(.25,'fp16').value)
})
test('rendered formulas retain LaTeX backslashes and do not contain escape control bytes',()=>{
 for(const e of api.systemExtensions)for(const step of e.definition.steps)assert.ok(!/[\x00-\x09\x0b-\x1f]/.test(step.formula),e.definition.id)
 assert.ok(api.systemExtensions.find(e=>e.definition.id==='IO06').definition.steps[0].formula.includes('\\lfloor'))
})
test('GPU hierarchy records concrete HBM and shared tile addresses',()=>{
 for(const id of ['GD01','GD02','GD03']){const r=api.systemExtensions.find(e=>e.definition.id===id).compute({},2),addresses=r.matrices.find(m=>m.id==='addresses');assert.ok(addresses,id);assert.ok(addresses.values.every(row=>row[2]%4===0))}
})
test('all-zero shared context preserves finite exact-zero quantized outputs',()=>{
 for(const id of ['QN06','QN07','QN09','QN10','QN11','QN13','QN14','QN15']){const e=api.systemExtensions.find(e=>e.definition.id===id),r=e.compute({},3,{tokens:[[0,0,0,0]]});assert.ok(r.matrices.every(m=>m.values.flat().every(Number.isFinite)),id);if(id!=='QN10')assert.equal(r.matrices.find(m=>m.id==='output').values[0][1],0,id)}
})
test('collective transfers and schedule iteration totals match their stated budgets',()=>{
 for(const p of [2,3,4])for(const kind of ['allreduce','allgather','reduce-scatter','alltoall']){const r=api.collective(Array.from({length:p},(_,i)=>Array.from({length:p*2},(_,j)=>i*10+j)),kind);near(r.transfer.flat().reduce((a,b)=>a+b,0),r.sentBytes)}
 for(const slots of [1,2,3])for(const budget of [1,4,8]){const r=api.scheduleRequests(slots,3,budget);for(let t=0;t<r.ticks;t++)assert.ok(r.events.filter(e=>e.tick===t).reduce((s,e)=>s+e.prefill+e.decode,0)<=budget);assert.equal(r.events.reduce((s,e)=>s+e.prefill+e.decode,0),19)}
})
test('each declared systems control changes a computation or displayed estimate',()=>{
 for(const e of api.systemExtensions){const base=Object.fromEntries(e.definition.parameters.map(p=>[p.key,p.initial]));for(const p of e.definition.parameters){const a=e.compute({...base,[p.key]:p.min},3),b=e.compute({...base,[p.key]:p.max},3);assert.notDeepEqual([a.matrices,a.metrics],[b.matrices,b.metrics],e.definition.id+' '+p.key)}}
})
test('all 42 lessons have topic-specific deep principles and worked arithmetic',()=>{
 for(const e of api.systemExtensions){assert.ok(e.teaching.principle.length>=120,e.definition.id);assert.ok(e.teaching.example.includes('手算展开：'),e.definition.id);assert.ok(e.teaching.example.length>=100,e.definition.id)}
 const fp8=api.systemExtensions.find(e=>e.definition.id==='QN05').compute({},3);assert.ok(!fp8.note.includes('TF32是计算模式'));assert.ok(!fp8.metrics.find(m=>m.label==='存储位宽').description.includes('存储32位'))
})
