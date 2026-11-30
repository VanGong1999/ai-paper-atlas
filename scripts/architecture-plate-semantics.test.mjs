import test from 'node:test'
import assert from 'node:assert/strict'
import { models,layerKinds } from '../src/data/architecture/models.ts'
import { positionBranch,junctionMeaning } from '../src/data/architecture/plate-semantics.ts'
test('absolute embeddings are not also injected into Q/K as RoPE',()=>{const m=models.find(m=>m.id==='gpt2');assert.equal(positionBranch(m,layerKinds(m)[0]),'absolute')})
test('different arithmetic junctions preserve their actual operation and drill target',()=>{assert.equal(junctionMeaning('elementwise').core,'E08');assert.equal(junctionMeaning('aggregate').core,'B10');assert.equal(junctionMeaning('matmul').core,'E01');assert.equal(junctionMeaning('residual').core,'D08')})
