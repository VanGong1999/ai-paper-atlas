import test from 'node:test'
import assert from 'node:assert/strict'
let checklist
try {checklist=await import('../src/data/architecture/explorer/checklist.ts')} catch {}
import {coreById} from '../src/data/architecture/core/catalog.ts'
test('explicit user checklist preserves169 entries and eleven exact category sizes',()=>{
 assert.ok(checklist,'checklist must exist');assert.equal(checklist.technologies.length,169)
 const counts={TF:12,AT:24,MO:18,PO:11,NA:15,TM:15,SS:12,IO:18,QN:15,GD:20,MM:9}
 assert.equal(new Set(checklist.technologies.map(t=>t.id)).size,169)
 for(const [id,count] of Object.entries(counts))assert.equal(checklist.technologies.filter(t=>t.category===id).length,count,id)
 for(const t of checklist.technologies)if(t.coreId)assert.ok(coreById[t.coreId],t.id)
})
test('duplicate expert parallel entries reuse the same existing implementation',()=>{
 assert.ok(checklist);assert.equal(checklist.technologyById.MO15.coreId,'G12');assert.equal(checklist.technologyById.GD13.coreId,'G12')
})
