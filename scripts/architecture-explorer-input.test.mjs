import test from 'node:test';import assert from 'node:assert/strict';import {computeCore} from '../src/data/architecture/core/compute.ts'
const x=[[1,0],[0,1]],q=[[1,0],[0,1]],k=[[1,0],[0,1]],v=[[2,4],[6,8]]
test('editable attention QKV are used directly and preserve actual weighted values',()=>{
 const r=computeCore('A01',{},99,{tokens:x,q,k,v});assert.deepEqual(r.matrices.find(m=>m.id==='q').values,q)
 const w=r.matrices.find(m=>m.id==='weights').values;const out=r.matrices.find(m=>m.id==='output').values;assert.ok(Math.abs(out[0][0]-(w[0][0]*2+w[0][1]*6))<1e-12)
 const changed=computeCore('A01',{},99,{tokens:x,q,k,v:[[20,40],[60,80]]});assert.ok(Math.abs(changed.matrices.find(m=>m.id==='output').values[0][0]-out[0][0]*10)<1e-12)
})
test('malformed QKV is rejected before any matrix product',()=>{assert.throws(()=>computeCore('A01',{},0,{tokens:x,q:[[1]],k,v}),/QKV/);assert.throws(()=>computeCore('A01',{},0,{tokens:x,q,k,v:[[NaN,0],[0,0]]}),/QKV/)})
