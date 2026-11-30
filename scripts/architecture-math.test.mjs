import test from 'node:test'
import assert from 'node:assert/strict'
import { softmax, matmul, attention, topKRoute, normalize, rope, deltaUpdate, cacheBytes, quantize, speculativeAccept } from '../src/data/architecture/math.ts'
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`)
test('softmax is stable and temperature changes concentration',()=>{const p=softmax([1000,1000]);assert.deepEqual(p,[.5,.5]);near(softmax([0,Math.log(3)])[1],.75);assert.ok(softmax([0,2],.5)[1]>softmax([0,2],2)[1]);assert.deepEqual(softmax([-Infinity,-Infinity]),[0,0]);assert.throws(()=>softmax([1],0))})
test('matmul computes each dot product and rejects incompatible shapes',()=>{assert.deepEqual(matmul([[1,2],[3,4]],[[2,0],[1,2]]),[[4,4],[10,8]]);assert.throws(()=>matmul([[1,2]],[[1,2]]))})
test('causal attention never reads future values',()=>{const r=attention([[1],[1]],[[0],[0]],[[2],[10]],true);assert.deepEqual(r.weights,[[1,0],[.5,.5]]);assert.deepEqual(r.output,[[2],[6]])})
test('routing bias changes selection without contaminating mixture weights',()=>{const r=topKRoute([2,1,0],2,[0,0,10]);assert.deepEqual(r.indices,[2,0]);near(r.weights.reduce((a,b)=>a+b,0),1);assert.ok(r.weights[1]>r.weights[0]);assert.deepEqual(topKRoute([0,0,0],2).indices,[0,1])})
test('layernorm centers features while RMSNorm keeps the mean',()=>{const a=normalize([1,3],'layer',0),b=normalize([1,3],'rms',0);assert.deepEqual(a,[-1,1]);near(b[0],1/Math.sqrt(5));near(b[1],3/Math.sqrt(5))})
test('RoPE rotates pairs preserving length',()=>{const r=rope([1,0],Math.PI/2);near(r[0],0);near(r[1],1);assert.throws(()=>rope([1],0))})
test('delta update corrects memory prediction error',()=>{assert.deepEqual(deltaUpdate([[0,0],[0,0]],[1,0],[2,3],1,1),[[2,3],[0,0]]);assert.deepEqual(deltaUpdate([[2,3],[0,0]],[1,0],[4,5],.5,1),[[3,4],[0,0]])})
test('cache accounts for shared groups and MLA latent plus decoupled RoPE',()=>{assert.equal(cacheBytes({layers:2,tokens:3,kvHeads:2,headDim:4,bytes:2}),192);assert.equal(cacheBytes({layers:2,tokens:3,kvHeads:128,headDim:128,bytes:2,latent:512,ropeDim:64}),6912)})
test('quantization saturates representable range and reports reconstruction',()=>{const r=quantize([-2,0,1,2],4);assert.deepEqual(r.integers,[-7,0,4,7]);near(r.scale,2/7);assert.equal(r.restored[3],2)})
test('speculative rejection accepts only contiguous verified prefix',()=>{assert.deepEqual(speculativeAccept([3,4,5],[3,9,5]),{accepted:[3],rejected:[4,5],replacement:9});assert.deepEqual(speculativeAccept([3,4],[3,4]),{accepted:[3,4],rejected:[],replacement:null})})
test('FFN activation modes distinguish GELU, SwiGLU, ReLU squared and GeGLU',async()=>{const {ffn}=await import('../src/data/architecture/math.ts');const modes=[0,1,2,3].map(m=>ffn([.2,.8],m));assert.equal(new Set(modes.map(x=>JSON.stringify(x.output))).size,4);assert.ok(modes[2].activated.every(x=>x>=0))})
