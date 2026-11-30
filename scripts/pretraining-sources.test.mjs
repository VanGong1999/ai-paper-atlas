import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { baselineModels as models } from '../src/data/pretraining/models.ts'

const categories = {
  foundations: 'attention bert t5 gpt2 gpt3 sentencepiece roformer rmsnorm glu',
  scaling: 'scaling-laws chinchilla adamw data-constrained',
  data: 'pile deduplication refinedweb dolma fineweb dclm doremi laion5b datacomp',
  models: 'llama llama2 llama3 mistral mixtral deepseek-llm deepseek-moe deepseek-v2 deepseek-v3 deepseek-v4 qwen25 qwen3 olmo2 olmo3',
  systems: 'megatron zero gpipe flashattention flashattention2 megatron-scaling',
  vision: 'vit mae dinov2 clip align siglip siglip2 flamingo blip2 llava',
  'audio-video': 'whisper wav2vec2 hubert encodec audiopalm qwen2-audio qwen25-omni qwen3-omni videomae',
  unified: 'chameleon emu3 janus janus-pro videopoet qwen25-vl qwen3-vl gemma3',
  evaluation: 'mmlu hellaswag mmmu mmbench',
}

const corpus = JSON.parse(readFileSync(new URL('../src/data/pretraining/corpus.json', import.meta.url), 'utf8'))
const byId = new Map(corpus.map(source => [source.id, source]))

test('the fixed source corpus contains 73 unique, grouped records', () => {
  assert.equal(byId.size, 73)
  assert.equal(corpus.length, byId.size)
  for (const [category, ids] of Object.entries(categories)) {
    assert.deepEqual(corpus.filter(source => source.category === category).map(source => source.id), ids.split(' '))
  }
})

test('archived source links have pinned metadata and match the local PDF checksums', () => {
  const archivePaths = new Set()
  for (const source of corpus) {
    const { id, title, url, version, status, pages, pdfUrl, pdfPath, sha256, downloadedAt, arxivId, reused } = source
    assert.ok(title && url.startsWith('https://') && version && pdfUrl.startsWith('https://'), id)
    if (arxivId) assert.equal(url, `https://arxiv.org/abs/${arxivId}${version}`, id)
    assert.equal(status, 'available', id)
    if (reused) {
      const allowed = ['article', 'article/deepseek'].flatMap(dir => [
        `${dir}/${arxivId}.pdf`, `${dir}/${arxivId}${version}.pdf`,
      ])
      assert.ok(allowed.includes(pdfPath), id)
    } else {
      const filename = arxivId ? `${arxivId}${version}.pdf` : 'gpt2-2019.pdf'
      assert.equal(pdfPath, `article/pretraining/${filename}`, id)
    }
    assert.ok(!archivePaths.has(pdfPath), id)
    archivePaths.add(pdfPath)
    assert.ok(Number.isInteger(pages) && pages > 0, id)
    assert.ok(!Number.isNaN(Date.parse(downloadedAt)), id)
    const file = readFileSync(new URL(`../public/${pdfPath}`, import.meta.url))
    assert.equal(file.subarray(0, 5).toString(), '%PDF-', id)
    assert.equal(createHash('sha256').update(file).digest('hex'), sha256, id)
  }
})

test('explicit model variants have source-backed facts and observations', () => {
  assert.equal(new Set(models.map(model => model.id)).size, models.length)
  assert.ok(models.filter(model => model.modality === 'text').length >= 12)
  assert.ok(models.filter(model => model.modality === 'multimodal').length >= 12)
  for (const model of models) {
    assert.ok(model.sources.length > 0 && model.sources.every(id => byId.has(id)), model.id)
    assert.ok(Object.keys(model.fields).length >= 4, model.id)
    for (const fact of Object.values(model.fields)) {
      assert.ok(fact.value.length > 0, model.id)
      if (fact.kind === 'reported' || fact.kind === 'derived') assert.ok(fact.evidence, model.id)
      if (fact.evidence) checkEvidence(model, fact.evidence)
    }
    for (const metric of model.metrics) {
      assert.ok(metric.name && Number.isFinite(metric.value) && metric.unit && metric.stage && metric.protocol, model.id)
      checkEvidence(model, metric.evidence)
    }
  }
})

function checkEvidence(model, evidence) {
  assert.ok(model.sources.includes(evidence.sourceId), model.id)
  assert.ok(evidence.locator.length > 0, model.id)
  if (evidence.page !== undefined) {
    assert.ok(Number.isInteger(evidence.page) && evidence.page > 0, model.id)
    const pages = byId.get(evidence.sourceId).pages
    if (pages !== undefined) assert.ok(evidence.page <= pages, model.id)
  }
}
