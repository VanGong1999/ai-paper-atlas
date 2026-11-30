import test from 'node:test'
import assert from 'node:assert/strict'
let api
try {api=await import('../src/data/architecture/explorer/foundation/index.ts')}catch{}
const ids='TF01 TF02 TF03 TF04 TF05 TF06 TF07 TF08 TF10 TF11 TF12 AT02 AT13 AT23 MO03 MO07 MO08 MO09 MO10 MO16 MO17 MO18 PO03 PO10 PO11 NA13 NA14 TM08 TM10 TM11 TM14 TM15 SS04 SS08 SS11 SS12 MM01 MM02 MM03 MM04 MM05 MM06 MM07 MM08 MM09'.split(' ')
const ext=id=>{assert.ok(api,'foundation extension module must exist');return api.foundationExtensions.find(e=>e.definition.id===id)}
const run=(id,p={},c,f=99)=>ext(id).compute(p,f,c)
const m=(r,id)=>{const a=r.matrices.find(m=>m.id===id);assert.ok(a,`${r.id} missing ${id}`);return a.values}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`)
const x=[[1,2],[3,4],[5,6],[7,8]]
test('45 complete extensions preserve stage/code/teaching contracts at every frame and extreme',()=>{
 assert.ok(api,'foundation extension module must exist');assert.deepEqual(api.foundationExtensions.map(e=>e.definition.id).sort(),ids.sort())
 for(const e of api.foundationExtensions){const d=e.definition;assert.ok(d.steps.length>=4,d.id);assert.equal(e.teaching.id,d.id);assert.ok(e.teaching.walkthrough.length>=3,d.id)
 for(const field of ['problem','intuition','principle','example'])assert.ok(e.teaching[field].length>15,`${d.id} ${field}`)
 for(const s of d.steps){assert.ok(s.formula&&s.explanation);for(const n of s.codeLines)assert.ok(n>=0&&n<d.code.length,d.id)}
 for(const edge of ['initial','min','max'])for(let f=0;f<d.steps.length;f++){const r=e.compute(Object.fromEntries(d.parameters.map(p=>[p.key,p[edge]])),f);assert.equal(r.id,d.id);assert.equal(r.stage,d.steps[f]);assert.ok(r.matrices.length>=3&&r.nodes.length>=3&&r.edges.length>=2,d.id);for(const a of r.matrices)for(const row of a.values){assert.equal(row.length,a.values[0].length,`${d.id} ragged ${a.id}`);for(const z of row)assert.ok(Number.isFinite(z),`${d.id} ${a.id}`)}for(const z of r.metrics)assert.ok(Number.isFinite(z.value),d.id)}
 }
})
test('BPE follows ranked adjacent merges while Unigram chooses global vocabulary path',()=>{
 const b=run('TF01',{merges:2}),u=run('TF02');assert.deepEqual(b.tokens,['low','e','r']);assert.deepEqual(u.tokens,['▁','lower']);close(m(u,'path-cost').at(-1)[1],1.3)
 assert.deepEqual(run('TF01',{merges:0}).tokens,['l','o','w','e','r']);assert.deepEqual(run('TF01',{merges:4}).tokens,['lower'])
})
test('embedding lookup and tied output projection share one actual table',()=>{
 const r=run('TF05',{token:2});const E=m(r,'embedding-table'),h=m(r,'hidden')[0],logits=m(r,'logits')[0];assert.deepEqual(m(r,'lookup')[0],E[2]);logits.forEach((z,i)=>close(z,E[i].reduce((s,a,j)=>s+a*h[j],0)))
})
test('encoder sees future while decoder and generated trace stay causal',()=>{
 const enc=run('TF06',{}, {tokens:x}),dec=run('TF07',{}, {tokens:x});assert.equal(enc.mask[0][3],1);assert.equal(dec.mask[0][3],0);assert.equal(m(run('TF12',{steps:3}),'generation').length,3)
})
test('cross attention accepts independent editable Q/K/V and returns exact weighted values',()=>{
 const r=run('AT02',{}, {tokens:x,q:[[1,0]],k:[[1,0],[0,1]],v:[[10,0],[0,20]]});assert.deepEqual(m(r,'q'),[[1,0]]);assert.equal(m(r,'weights')[0].length,2);const p=Math.exp(1/Math.sqrt(2))/(Math.exp(1/Math.sqrt(2))+1);close(m(r,'output')[0][0],10*p);close(m(r,'output')[0][1],20*(1-p))
})
test('soft cap bounds finite logits without clipping gradients to flat plateaus',()=>{const r=run('AT23',{cap:2}, {tokens:x});for(const z of m(r,'capped-scores').flat())assert.ok(Math.abs(z)<2);assert.notDeepEqual(m(r,'scores'),m(r,'capped-scores'))})
test('capacity drops only MoE branch and dispatch/combine preserve accepted token identity',()=>{
 const r=run('MO10',{capacity:.25},{tokens:x});const accepted=m(r,'accepted').flat(),branch=m(r,'branch'),out=m(r,'output');assert.ok(accepted.includes(0));accepted.forEach((a,i)=>{if(!a){assert.deepEqual(branch[i],[0,0]);assert.deepEqual(out[i],x[i])}})
 const d=run('MO16',{capacity:2},{tokens:x}),c=run('MO17',{capacity:2},{tokens:x});assert.deepEqual(m(d,'dispatch'),m(c,'dispatch'));const dispatched=m(d,'dispatch'),returned=m(c,'returned');assert.equal(dispatched.length,returned.length);const weights=m(c,'route-weights').flat(),branchC=m(c,'branch');for(let i=0;i<x.length;i++)for(let j=0;j<2;j++){const row=returned.find(r=>r[0]===i);close(branchC[i][j],row?weights[i]*row[2+j]:0)}
})
test('T5 buckets, ALiBi and temporal/spatial RoPE are different coordinate functions',()=>{
 const b=run('PO03',{position:32}),a=run('PO11',{slope:.5},{tokens:x});assert.notDeepEqual(m(b,'buckets'),m(b,'bias'));assert.deepEqual(m(a,'bias')[3],[ -1.5,-1,-.5,0]);const r=run('PO10',{time:1,height:2,widthPos:3});assert.deepEqual(m(r,'coordinates')[0],[1,2,3]);assert.equal(m(r,'output')[0].length,6);assert.notDeepEqual(m(r,'output'),m(run('PO10',{time:2,height:2,widthPos:3}),'output'))
})
test('tensor concat, dot and outer product respect axes and exact fixture',()=>{
 assert.deepEqual(m(run('TM08',{axis:1},{tokens:[[1,2],[3,4]]}),'output'),[[1,2,1,2],[3,4,3,4]]);close(m(run('TM10',{}, {tokens:[[1,2],[3,4]]}),'output')[0][0],11);assert.deepEqual(m(run('TM11',{}, {tokens:[[1,2],[3,4]]}),'output'),[[3,4],[6,8]])
})
test('stable and online softmax agree with safe high-logit reference',()=>{for(const id of ['TM14','TM15']){const r=run(id,{offset:1000},{tokens:[[1,2,3,4]]});const p=m(r,'output')[0];close(p.reduce((a,b)=>a+b),1);close(p[3],1/(1+Math.exp(-1)+Math.exp(-2)+Math.exp(-3)))}})
test('selective scan chunk composition matches recurrent result and short convolution has left padding',()=>{
 assert.deepEqual(m(run('SS04',{chunk:1},{tokens:x}),'output'),m(run('SS04',{chunk:2},{tokens:x}),'output'));const r=run('SS08',{kernel:3},{tokens:[[1],[2],[3],[4]]});m(r,'output').flat().forEach((z,i)=>close(z,[.5,1.3,2.3,3.3][i]))
})
test('RWKV-v4 time mixing first token reads its own value and channel mix squares ReLU',()=>{
 const r=run('SS11',{}, {tokens:x});m(r,'wkv')[0].forEach((z,j)=>close(z,m(r,'v')[0][j]));const c=run('SS12',{}, {tokens:x});m(c,'activated').flat().forEach((z,i)=>close(z,Math.max(0,m(c,'k').flat()[i])**2))
})
test('vision patches cover all 16 pixels once and audio spectral frames are actual DFT powers',()=>{
 const r=run('MM02',{patch:2});assert.equal(m(r,'pixels').flat().length,16);assert.equal(m(r,'patches').length,4);assert.equal(m(r,'patches')[0].length,4);assert.deepEqual(m(r,'patches').flat().sort((a,b)=>a-b),m(r,'pixels').flat().sort((a,b)=>a-b));const a=run('MM04');assert.equal(m(a,'waveform')[0].length,16);assert.equal(m(a,'frames').length,7);assert.ok(m(a,'power').flat().every(z=>z>=0));assert.equal(m(a,'output')[0].length,4)
})
test('compression reduces token axis and image/text fusion retains modality and causal mask',()=>{
 const a=run('MM06',{pool:2});assert.equal(m(a,'output').length,2);const r=run('MM07',{}, {tokens:x});assert.equal(m(r,'fused').length,8);assert.equal(r.mask[0][7],0);assert.equal(r.mask[7][0],1)
})

test('every declared control changes real numerical tensors and arbitrary text stays reachable',()=>{
 for(const e of api.foundationExtensions)for(const p of e.definition.parameters){const a=e.compute({[p.key]:p.min},99),b=e.compute({[p.key]:p.max},99);assert.notDeepEqual(a.matrices,b.matrices,`${e.definition.id} inert ${p.key}`)}
 for(const text of ['','你好🙂 unknown','low lower lower'])for(const id of ['TF01','TF02']){const r=run(id,{}, {text}),surface=id==='TF01'?text:'▁'+text.replace(/ /g,'▁');assert.equal(r.tokens.join(''),surface);for(const v of r.matrices.flatMap(m=>m.values.flat()))assert.ok(Number.isFinite(v))}
})
test('Lightning Indexer uses shared Key across narrow Query heads and raw linear head weights',()=>{
 const r=run('AT13',{}, {tokens:x}),k=m(r,'index-key'),q0=m(r,'index-query-0'),q1=m(r,'index-query-1'),w=m(r,'index-head-weights'),scores=m(r,'index-scores');for(let i=0;i<x.length;i++)for(let j=0;j<x.length;j++)close(scores[i][j],w[i][0]*Math.max(0,q0[i].reduce((s,z,d)=>s+z*k[j][d],0))+w[i][1]*Math.max(0,q1[i].reduce((s,z,d)=>s+z*k[j][d],0)))
})
test('audio computation contains no unrelated visual pipeline tensors',()=>{const r=run('MM04');assert.ok(!r.matrices.some(m=>['pixels','patches','visual'].includes(m.id)))})
test('all synchronized Python programs have valid syntax',async()=>{
 const {spawnSync}=await import('node:child_process');const payload=api.foundationExtensions.map(e=>[e.definition.id,e.definition.code.join('\n')]);const r=spawnSync('python3',['-c','import sys,json,ast\nfor name,code in json.load(sys.stdin): ast.parse(code,filename=name)\nprint("45 Python programs parsed")'],{input:JSON.stringify(payload),encoding:'utf8'});assert.equal(r.status,0,r.stderr)
})

test('soft-capping honors edited Key and cross-modal defaults encode real image patches',()=>{
 const r=run('AT23',{cap:2},{tokens:x,q:[[1,0]],k:[[0,1],[1,0]],v:[[1,0],[0,1]]});assert.deepEqual(m(r,'k'),[[0,1],[1,0]]);close(m(r,'scores')[0][1],1/Math.sqrt(2));const cross=run('MM09',{}, {tokens:x});assert.equal(m(cross,'pixels').length,4);assert.equal(m(cross,'patches').length,4);assert.equal(m(cross,'k').length,4)
})
