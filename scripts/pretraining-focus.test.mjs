import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dossiers } from '../src/data/pretraining/focus/dossiers.ts'
import { models } from '../src/data/pretraining/models.ts'
import { organizations, engineeringDomains } from '../src/data/pretraining/focus-types.ts'

const load=name=>JSON.parse(readFileSync(new URL(`../src/data/pretraining/${name}`,import.meta.url),'utf8'))
const extra=['china','global','deepseek-qwen'].flatMap(name=>load(`focus/${name}.sources.json`))
const sources=[...load('corpus.json'),...extra],byId=new Map(sources.map(s=>[s.id,s]))
function evidence(ref){
  const source=byId.get(ref.sourceId);assert.ok(source,ref.sourceId);assert.ok(ref.locator?.trim())
  if(ref.page!==undefined)assert.ok(ref.page>0&&ref.page<=source.pages,`${ref.sourceId} p${ref.page}`)
}
test('eight priority teams have complete first-principles engineering dossiers',()=>{
  assert.equal(dossiers.length,8)
  assert.deepEqual([...new Set(dossiers.map(d=>d.id))].sort(),organizations.map(([id])=>id).sort())
  const ids=new Set()
  for(const d of dossiers){
    assert.ok(d.thesis.length>30,d.id)
    assert.ok(d.claims.length>=(['deepseek','qwen'].includes(d.id)?12:8),d.id)
    assert.ok(d.disclosures.length>=6&&d.stages.length>=3,d.id)
    assert.ok(d.modelIds.length>0&&d.modelIds.every(id=>models.some(m=>m.id===id)),d.id)
    d.sources.forEach(id=>assert.ok(byId.has(id),id))
    for(const c of d.claims){
      assert.ok(!ids.has(c.id),c.id);ids.add(c.id)
      assert.ok(engineeringDomains.some(([id])=>id===c.domain),c.domain)
      for(const k of ['constraint','principle','mechanism','implementation','example','tradeoff'])assert.ok(c[k]?.length>=20,`${d.id}/${c.id}/${k}`)
      assert.ok(c.evidence.length>0);c.evidence.forEach(evidence)
      c.facts.forEach(f=>{assert.ok(f.label&&f.value&&f.scope);assert.ok(f.evidence.length>0);f.evidence.forEach(evidence)})
    }
    d.stages.forEach(s=>{assert.ok(s.name&&s.input&&s.objective&&s.trainable&&s.output);assert.ok(s.evidence.length>0);s.evidence.forEach(evidence)})
    d.disclosures.forEach(s=>{assert.ok(['reported','partial','unreported'].includes(s.status));assert.ok(s.detail&&s.evidence.length);s.evidence.forEach(evidence)})
  }
})
test('new original sources are archived and official engineering references stay distinct',()=>{
  assert.equal(byId.size,sources.length)
  assert.ok(extra.length>=24,'Missing priority reports')
  for(const s of extra){
    assert.ok(s.title&&s.url.startsWith('https://')&&s.version,s.id)
    if(s.status==='available'){
      assert.ok(s.pdfPath&&s.pages>0,s.id)
      const bytes=readFileSync(new URL(`../public/${s.pdfPath}`,import.meta.url))
      assert.equal(bytes.subarray(0,5).toString(),'%PDF-',s.id)
      assert.equal(createHash('sha256').update(bytes).digest('hex'),s.sha256,s.id)
    }else{
      assert.equal(s.status,'reference',s.id)
      assert.ok(['official-code','official-doc','model-card'].includes(s.kind),s.id)
      if(s.textPath){const bytes=readFileSync(new URL(`../public/${s.textPath}`,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),s.sha256,s.id)}
    }
  }
})
test('priority model recipes cite the aggregated source collection',()=>{
  assert.equal(new Set(models.map(m=>m.id)).size,models.length)
  for(const m of models){
    m.sources.forEach(id=>assert.ok(byId.has(id),`${m.id}/${id}`))
    Object.values(m.fields).forEach(f=>{if(f.evidence)evidence(f.evidence)})
    m.metrics.forEach(metric=>evidence(metric.evidence))
  }
})
test('reading paths resolve explicit report references rather than source-array positions',()=>{
  for(const d of dossiers)for(const step of d.readingOrder){assert.equal(typeof step.label,'string');assert.ok(step.evidence.length);step.evidence.forEach(evidence)}
  const find=(team,text)=>dossiers.find(d=>d.id===team).readingOrder.find(step=>step.label.includes(text)).evidence.map(e=>e.sourceId)
  assert.deepEqual(find('kimi','Kimi K2 §'),['kimi-k2-paper'])
  assert.deepEqual(find('openai','gpt-oss §2'),['gptoss'])
  assert.deepEqual(find('google','Gemma 2'),['gemma2','gemma3'])
})


test('every original PDF has a complete page index tied to its pinned hash',()=>{
  const manifest=JSON.parse(readFileSync(new URL('../public/article/pretraining/text-index/manifest.json',import.meta.url),'utf8'))
  const pdfs=sources.filter(s=>s.status==='available'&&s.pdfPath)
  assert.equal(manifest.length,pdfs.length)
  for(const source of pdfs){
    const index=manifest.find(i=>i.sourceId===source.id);assert.ok(index,source.id)
    assert.equal(index.sourceHash,source.sha256,source.id);assert.equal(index.pages,source.pages,source.id)
    const body=JSON.parse(readFileSync(new URL(`../public/${index.path}`,import.meta.url),'utf8'))
    assert.equal(body.pages.length,source.pages)
    body.pages.forEach((p,i)=>{assert.equal(p.page,i+1);assert.equal(typeof p.text,'string')})
  }
})
