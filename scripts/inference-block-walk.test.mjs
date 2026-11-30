import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateLab } from '../src/data/inference/math.ts'
const value=(r,label)=>r.metrics.find(m=>m.label===label)?.value

test('per-block attention advances exactly one tile and defers the dense comparison until the final frame',()=>{
 const p={tokens:19,tile:6,spread:8,query:1.5},counts=[]
 for(let frame=0;frame<=5;frame++){
  const r=calculateLab('attention-tiles',p,frame,{tileByTile:true})
  counts.push(value(r,'已合并合法 K/V'))
  assert.equal(value(r,'与密集结果绝对误差')!==undefined,frame===5)
  assert.equal(r.rows.filter(row=>/^Tile \d+$/.test(row.label)).length,Math.min(frame,4))
 }
 assert.deepEqual(counts,[0,6,12,18,19,19])
 assert.ok(value(calculateLab('attention-tiles',p,5,{tileByTile:true}),'与密集结果绝对误差')<1e-12)
})

test('per-block walk clamps to the actual number of tiles for partial, single and many-block inputs',()=>{
 for(const [tokens,tile] of [[4,16],[10,4],[64,2]]){
  const p={tokens,tile,spread:20,query:3},blocks=Math.ceil(tokens/tile)
  for(let f=0;f<=blocks;f++)assert.equal(value(calculateLab('attention-tiles',p,f,{tileByTile:true}),'已合并合法 K/V'),Math.min(f*tile,tokens))
  const last=calculateLab('attention-tiles',p,1000,{tileByTile:true})
  assert.equal(value(last,'已合并合法 K/V'),tokens)
  assert.ok(value(last,'与密集结果绝对误差')<1e-12)
 }
})

test('readers can reconstruct the displayed denominator and weighted sum from per-position intermediates',()=>{
 const p={tokens:19,tile:6,spread:8,query:1.5}
 for(const frame of [1,2,3,4]){
  const r=calculateLab('attention-tiles',p,frame,{tileByTile:true}),table=r.inputTable
  assert.ok(table,'Actual Q/K/V and current exponent contributions must be visible')
  assert.equal(table.rows.length,p.tokens)
  const seen=table.rows.filter(row=>row.cells[4]!=='未合并')
  assert.equal(seen.length,Math.min(frame*p.tile,p.tokens))
  const sum=seen.reduce((n,row)=>n+Number(row.cells[4]),0)
  const weighted=seen.reduce((n,row)=>n+Number(row.cells[5]),0)
  assert.ok(Math.abs(sum-value(r,'当前归一化分母'))<2e-5)
  assert.ok(Math.abs(weighted-value(r,'当前带权和'))<2e-5)
  for(const row of table.rows)assert.ok(Math.abs(p.query*Number(row.cells[1])-Number(row.cells[3]))<2e-6)
 }
})

test('quantization walkthrough exposes the actual integer codes and stored scale used to reconstruct each example',()=>{
 const r=calculateLab('quantization',{values:65,group:32,bits:4,outlier:6},2)
 assert.ok(r.columns.includes('整数码 q'))
 assert.equal(r.rows.length,6)
 for(const row of r.rows){
  const scale=Number(row.cells[1]),code=Number(row.cells[2]),restored=Number(row.cells[3])
  assert.ok(scale>0&&Number.isInteger(code)&&Math.abs(code)<=7)
  assert.ok(Math.abs(scale*code-restored)<=0.000051)
 }
 assert.equal(Number(r.rows[0].cells[2]),7)
})
