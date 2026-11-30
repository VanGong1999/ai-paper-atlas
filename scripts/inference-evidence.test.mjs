import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync}from'node:fs'
import{lessons}from'../src/data/inference/lessons.ts'
import{labs}from'../src/data/inference/labs.ts'
import{practices}from'../src/data/inference/practice.ts'
import{resolveEvidence}from'../src/data/inference/evidence.ts'
const corpus=JSON.parse(readFileSync(new URL('../src/data/inference/corpus.json',import.meta.url)))
const sources=new Map(corpus.map(s=>[s.id,s]))
test('every in-course paper citation resolves to a verified physical PDF page',()=>{
 const refs=[...lessons.flatMap(l=>[...l.evidence,...l.sections.flatMap(s=>s.evidence)]),...labs.flatMap(l=>l.evidence),...practices.flatMap(p=>p.evidence)]
 for(const ref of refs){const source=sources.get(ref.sourceId);assert.ok(source,ref.sourceId);if(source.kind!=='paper')continue;const resolved=resolveEvidence(ref);assert.ok(resolved.page>0&&resolved.page<=source.pages,ref.sourceId+' '+ref.locator)}
})
test('explicit search-hit pages take precedence and docs do not get a made-up PDF page',()=>{
 assert.equal(resolveEvidence({sourceId:'vllm',locator:'search result',page:14}).page,14)
 assert.equal(resolveEvidence({sourceId:'cuda-docs',locator:'CUDA Programming Guide'}).page,undefined)
})
