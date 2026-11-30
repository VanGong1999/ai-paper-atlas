import test from 'node:test'
import assert from 'node:assert/strict'
import { parseArchitectureState, parseLearned } from '../src/data/architecture/state.ts'
test('invalid URLs fall back to valid model lab and concept',()=>{const s=parseArchitectureState(new URLSearchParams('mode=evil&model=no&lab=bad&concept=missing'));assert.equal(s.mode,'architecture');assert.equal(s.model,'gpt2');assert.equal(s.lab,'pipeline');assert.equal(s.concept,'transformer')})
test('valid deep links remain navigable',()=>{assert.equal(parseArchitectureState(new URLSearchParams('mode=labs&model=deepseek-v3&lab=mla&concept=mla')).lab,'mla')})
test('corrupt learned progress is ignored and duplicate ids normalized',()=>{assert.deepEqual(parseLearned('{broken'),[]);assert.deepEqual(parseLearned('["mla","mla","bad",4]'),['mla']);assert.deepEqual(parseLearned('{}'),[])})
test('prototype keys are never accepted as concepts or progress ids',()=>{for(const id of ['constructor','__proto__','toString']){assert.equal(parseArchitectureState(new URLSearchParams({mode:'learn',concept:id})).concept,'transformer');assert.deepEqual(parseLearned(JSON.stringify([id])),[])}})
