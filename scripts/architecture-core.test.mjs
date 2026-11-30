import test from 'node:test'
import assert from 'node:assert/strict'
let api
try { api=await import('../src/data/architecture/core/compute.ts') } catch {}
let catalog
try { catalog=await import('../src/data/architecture/core/catalog.ts') } catch {}
const input={tokens:6,width:4,heads:2,kvHeads:1,context:1024,window:2,topK:2,position:3,scale:2,beta:.7,decay:.8,mode:0}
const run=(id,v={},f=99,c)=>api.computeCore(id,{...input,...v},f,c)
const matrix=(r,id)=>r.matrices.find(m=>m.id===id)?.values
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`)
test('all 80 stable IDs have valid stages, formulas, synchronized code and finite metrics',()=>{
 assert.ok(api&&catalog,'core engine and catalog must exist')
 assert.equal(catalog.coreComponents.length,80)
 for(const [c,n] of Object.entries({A:20,B:12,C:8,D:12,E:10,F:6,G:12}))for(let i=1;i<=n;i++){
  const id=c+String(i).padStart(2,'0'),d=catalog.coreById[id];assert.ok(d,id);assert.ok(d.steps.length>=4,id)
  for(const s of d.steps){assert.ok(s.formula&&s.explanation);assert.ok(s.codeLines.length);for(const l of s.codeLines)assert.ok(l>=0&&l<d.code.length,`${id} ${l}`)}
  const r=run(id);assert.ok(r.matrices.length&&r.nodes.length&&r.edges.length,id)
  for(const m of r.metrics)assert.ok(Number.isFinite(m.value),`${id} ${m.label}`)
 }
})
test('sliding attention changes window and never reveals future tokens',()=>{
 const a=run('A07',{window:1}),b=run('A07',{window:3});assert.notDeepEqual(a.mask,b.mask)
 for(let i=0;i<a.mask.length;i++)for(let j=i+1;j<a.mask.length;j++)assert.equal(a.mask[i][j],0)
})
test('pre, post and sandwich normalization have distinct outputs',()=>{
 assert.notDeepEqual(matrix(run('D03'),'output'),matrix(run('D04'),'output'))
 assert.notDeepEqual(matrix(run('D04'),'output'),matrix(run('D05'),'output'))
})
test('state recurrent and chunk execution match',()=>{
 for(const id of ['A12','A14','A15','F03','F06']){const a=matrix(run(id,{mode:0}),'output').flat(),b=matrix(run(id,{mode:1}),'output').flat();a.forEach((z,i)=>close(z,b[i]))}
})
test('sink normalization includes the sink probability',()=>{
 const r=run('A16');for(const row of matrix(r,'weights'))close(row.reduce((a,b)=>a+b,0),1)
})
test('MLA counts latent and rotary cache bytes against full KV',()=>{
 const r=run('A06');const metrics=Object.fromEntries(r.metrics.map(x=>[x.label,x.value]));assert.ok(metrics['标准 KV']>metrics['潜在 KV']);assert.equal(metrics['潜在 KV'],1024*(2+2)*2)
})
test('MTP training and speculative inference have separate execution',()=>{
 assert.notDeepEqual(catalog.coreById.G06.steps.map(x=>x.title),catalog.coreById.G07.steps.map(x=>x.title));assert.notDeepEqual(matrix(run('G06'),'output'),matrix(run('G07'),'output'))
})
test('online flash recurrence exactly matches materialized attention',()=>{
 const r=run('G09');matrix(r,'output').flat().forEach((x,i)=>close(x,matrix(r,'reference').flat()[i]));assert.ok(r.series.length>=3)
})
test('paged translation uses physical page table and offset',()=>{
 const r=run('G10'),table=matrix(r,'page-table').flat(),addresses=matrix(r,'addresses');for(const [logical,page,offset,physical] of addresses){assert.equal(page,table[Math.floor(logical/2)]);assert.equal(offset,logical%2);assert.equal(physical,page*2+offset)}
})
test('shared comparison honors the exact same supplied token vectors',()=>{
 const tokens=[[.2,.4,.6,.8],[.3,.1,-.2,.4],[.8,-.4,.2,.3],[.1,.7,.2,-.3]]
 for(const id of ['A03','A05','A06','A14','B01','C03','F02','G09'])assert.deepEqual(matrix(run(id,{},99,{tokens}),'input'),tokens,id)
})
test('Delta gates include input-dependent beta and chunk mode composes affine transforms',()=>{
 for(const id of ['A14','A15']){const r=run(id,{mode:1});const b=matrix(r,'write-gates').flat();assert.ok(new Set(b).size>1);assert.ok(b.every(z=>z>0&&z<input.beta));assert.ok(matrix(r,'block-A'));assert.ok(matrix(r,'block-B'))}
})
test('hybrid attention is a sequential three-state-one-full layer schedule',()=>{
 const r=run('A20');assert.deepEqual(matrix(r,'layer-schedule').flat(),[0,0,0,1]);assert.ok(matrix(r,'layer-0'));assert.ok(matrix(r,'layer-3'))
})
test('diagonal SSM, selective Mamba, and SSD retain distinct actual state mechanisms',()=>{
 const s=run('F01'),m=run('F02'),ssd=run('F03');assert.notDeepEqual(matrix(s,'output'),matrix(m,'output'));assert.notDeepEqual(matrix(m,'output'),matrix(ssd,'output'));assert.equal(matrix(s,'state').length,1);assert.ok(!s.nodes.some(n=>n.id==='prediction'));assert.ok(m.nodes.some(n=>n.id==='selective-b'))
})
test('MLA NoPE retains unrotated auxiliary keys and the same conceptual latent payload',()=>{
 const model={config:{mla_use_nope:true}},a=run('A06',{heads:4}),b=run('A06',{heads:4},99,{model});assert.equal(matrix(a,'head-weights').length,4);assert.ok(!b.matrices.some(m=>m.id==='rotary-key'));assert.ok(matrix(b,'auxiliary-key'));assert.equal(b.metrics.find(m=>m.label==='潜在 KV').value,a.metrics.find(m=>m.label==='潜在 KV').value)
 const c=run('A06',{heads:4,position:99},99,{model});assert.deepEqual(matrix(b,'output'),matrix(c,'output'))
})
test('all declared parameter extremes produce finite real matrices',()=>{
 for(const def of catalog.coreComponents)for(const edge of ['min','max']){const params=Object.fromEntries(def.parameters.map(p=>[p.key,p[edge]])),r=api.computeCore(def.id,params,def.steps.length-1);for(const m of r.matrices)for(const z of m.values.flat())assert.ok(Number.isFinite(z),`${def.id} ${edge} ${m.id}`)}
})

test('attention FLOPs count every actual query head and MLA auxiliary key channels',()=>{
 for(const id of ['A03','A04','A05'])assert.equal(run(id,{tokens:4,width:4,heads:4}).metrics.find(m=>m.label==='Attention 乘加').value,640)
 assert.equal(run('A06',{tokens:4,width:4,heads:4}).metrics.find(m=>m.label==='Attention 乘加').value,800)
})
test('speculative greedy outputs equal ordinary conditional target decoding',()=>{
 assert.equal(typeof api.speculativeToy,'function');assert.equal(typeof api.targetGreedyToy,'function')
 const prompt=matrix(run('G07'),'input')
 for(const forced of [-1,0,1,2,3,4]){const r=api.speculativeToy(prompt,4,forced);assert.deepEqual(r.emitted,api.targetGreedyToy(prompt,r.emitted.length))}
 const a=api.speculativeToy(prompt,4,0),b=api.speculativeToy(prompt,4,1);assert.notDeepEqual(a.targetLogits[1],b.targetLogits[1])
})
test('YaRN displayed rotated pair includes its amplitude correction',()=>{
 const r=run('C07',{scale:4}),last=matrix(r,'output').at(-1);for(const p of r.rotations){close(p.output[0],last[2*p.index]);close(p.output[1],last[2*p.index+1])}
})
test('linear attention displays actual prior state and outer-product write',()=>{
 const r=run('A11'),old=matrix(r,'decayed'),write=matrix(r,'write'),state=matrix(r,'state');assert.equal(write.length,4);for(let i=0;i<4;i++)for(let j=0;j<4;j++)close(old[i][j]+write[i][j],state[i][j]);assert.ok(r.edges.some(e=>e.source==='normalizer'&&e.target==='output'))
})
test('visible controls change computed data or explicitly teach NoPE invariance',()=>{
 const payload=r=>JSON.stringify({matrices:r.matrices,metrics:r.metrics,mask:r.mask,selected:r.selected,weights:r.weights,stateTrace:r.stateTrace,rotations:r.rotations})
 for(const d of catalog.coreComponents)for(const p of d.parameters){if(d.id==='C06'&&p.key==='position')continue;const baseline=Object.fromEntries(d.parameters.map(p=>[p.key,p.initial]));assert.ok(payload(api.computeCore(d.id,{...baseline,[p.key]:p.min},99))!==payload(api.computeCore(d.id,{...baseline,[p.key]:p.max},99)),`${d.id}.${p.key} is inert`)}
})
test('feedback routing exposes phase-correct selections and weights',()=>{
 const before=run('B09',{},1),after=run('B09',{},3);assert.deepEqual(before.selected,matrix(after,'selection-before').at(-1));assert.deepEqual(after.selected,matrix(after,'selection-after').at(-1));const sparse=matrix(after,'routing-after').at(-1);assert.deepEqual(after.weights,sparse);assert.deepEqual(matrix(after,'output').at(-1).map((z,i)=>z?i:-1).filter(i=>i>=0).sort(),[...after.selected].sort())
})
test('prefill stores real KV and emits normalized next-token vocabulary probabilities',()=>{
 const r=run('G01');assert.ok(matrix(r,'cache'));assert.ok(matrix(r,'attention-output'));close(matrix(r,'output')[0].reduce((a,b)=>a+b,0),1);assert.ok(matrix(r,'next-token'))
})
test('SSD displays its semiseparable kernel and matches recurrent output',()=>{
 const r=run('F03');assert.ok(matrix(r,'kernel'));assert.ok(matrix(r,'batch-output'));matrix(r,'output').flat().forEach((z,i)=>close(z,matrix(r,'batch-output').flat()[i]))
})
test('latent cache reads auxiliary key dot products consistently with MLA head zero',()=>{
 const a=run('A06'),b=run('G04');a.matrices.find(m=>m.id==='weights').values.at(-1).forEach((z,i)=>close(z,matrix(b,'weights')[0][i]))
})
test('mask operator exposes causal, sliding and sparse choices',()=>{
 const a=run('A18',{mode:0}),b=run('A18',{mode:1}),c=run('A18',{mode:2});assert.notDeepEqual(a.mask,b.mask);assert.notDeepEqual(b.mask,c.mask)
})
test('expert aggregation exposes selected weighted contributions and their exact sum',()=>{
 const r=run('B10'),parts=matrix(r,'weighted-contributions'),out=matrix(r,'output'),map=matrix(r,'dispatch-map');for(let t=0;t<out.length;t++)for(let j=0;j<out[0].length;j++)close(parts.reduce((s,row,i)=>s+(map[i][0]===t?row[j]:0),0),out[t][j])
})
test('NoPE auxiliary channels contribute numerically to the actual scores',()=>{
 const r=run('A06',{tokens:4,width:4,scale:2},99,{model:{config:{mla_use_nope:true}}}),q=matrix(r,'q'),k=matrix(r,'k'),aq=matrix(r,'auxiliary-query'),ak=matrix(r,'auxiliary-key'),scores=matrix(r,'scores')
 for(let i=0;i<q.length;i++)for(let j=0;j<k.length;j++)close(scores[i][j],(q[i].reduce((s,z,c)=>s+z*k[j][c],0)+aq[i].reduce((s,z,c)=>s+z*ak[j][c],0))/Math.sqrt(6)/2)
})
test('all stages retain valid code links and actual active dependency endpoints',()=>{
 for(const d of catalog.coreComponents)for(let f=0;f<d.steps.length;f++){const r=run(d.id,{},f);assert.equal(r.stage.title,d.steps[f].title);assert.ok(r.nodes.some(n=>n.active),`${d.id}:${f}`);for(const e of r.edges){assert.ok(r.nodes.some(n=>n.id===e.source));assert.ok(r.nodes.some(n=>n.id===e.target))}}
})
test('attention projection parameter budgets match the actual head layouts',()=>{
 const p=id=>run(id,{tokens:4,width:4,heads:4,kvHeads:2}).metrics.find(m=>m.label==='投影权重参数').value
 assert.equal(p('A03'),256);assert.equal(p('A04'),160);assert.equal(p('A05'),192);assert.equal(p('A06'),240)
})
test('conditional speculative equality holds across prompt lengths, widths and forced draft ids',()=>{
 for(const n of [4,7])for(const d of [4,6,8]){const prompt=matrix(run('G07',{tokens:n,width:d}),'input');for(let forced=-1;forced<5;forced++){const r=api.speculativeToy(prompt,5,forced);assert.deepEqual(r.emitted,api.targetGreedyToy(prompt,r.emitted.length))}}
})
