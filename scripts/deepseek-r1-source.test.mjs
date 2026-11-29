import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import crypto from 'node:crypto'
import inventory from '../src/data/papers/deepseek-r1/source-inventory.json' with {type:'json'}
import pages from '../src/data/papers/deepseek-r1/source-pages.json' with {type:'json'}
import {evidenceTables} from '../src/data/papers/deepseek-r1/evidence.ts'

test('the January 2025 R1 page is bound to v1, not the later 86-page revision',()=>{
 const data=fs.readFileSync('public/article/deepseek/2501.12948v1.pdf')
 assert.equal(crypto.createHash('sha256').update(data).digest('hex'),inventory.pdfSha256)
 assert.equal(pages.pages.length,22)
 assert.equal(inventory.numberedEquations.length,3)
 assert.equal(inventory.figures.length,3)
 assert.equal(inventory.tables.length,6)
 assert.equal(inventory.sections.length,24)
})
test('high-risk first-version facts agree with the actual PDF pages',()=>{
 const text=pages.pages.map(p=>p.text).join(' ')
 for(const fact of ['15.6%','71.0%','86.7%','600k','200k','800k','0.6','0.95','32,768'])assert.ok(text.includes(fact),`Missing original fact ${fact}`)
 assert.deepEqual(evidenceTables[1].rows[2].slice(1,3),['71.0','86.7'])
 assert.deepEqual(evidenceTables[4].rows[7].slice(1,3),['72.6','83.3'])
 assert.deepEqual(evidenceTables[5].rows[1].slice(1,3),['47.0','60.0'])
 assert.equal(evidenceTables[3].rows.length,24)
 assert.deepEqual(evidenceTables[3].rows.slice(0,3).map(row=>row[0]),['Architecture','Activated params','Total params'])
})
