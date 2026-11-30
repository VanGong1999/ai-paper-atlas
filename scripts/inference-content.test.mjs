import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import katex from 'katex'
import { lessons, modules, glossary } from '../src/data/inference/lessons.ts'

const order = 'infra request tokens tensors metrics hardware gemm roofline cuda timing prefill-decode kv-cache attention-layout paging prefix-cache flashattention fusion precision quantization kv-quantization batching chunked-prefill scheduling speculation long-context parallelism communication moe pd-disaggregation routing streaming capacity benchmarking production troubleshooting vision-language realtime edge frameworks capstone'.split(' ')
const types = readFileSync(new URL('../src/data/inference/types.ts', import.meta.url), 'utf8')
const labIds = new Set([...types.match(/export type LabId = ([^\n]+)/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]))

test('course order, entry points and prerequisites form a self-contained progression', () => {
  assert.deepEqual(lessons.map(x => x.id), order)
  assert.deepEqual(modules.map(m => m.id), 'foundations hardware cache kernels scheduling distributed production applications'.split(' '))
  lessons.forEach((lesson, i) => {
    assert.equal(lesson.index, i + 1)
    assert.equal(lesson.moduleId, modules[Math.floor(i / 5)].id)
    for (const id of lesson.prerequisites) assert.ok(order.indexOf(id) >= 0 && order.indexOf(id) < i, id)
    assert.ok(lesson.labIds.length && lesson.labIds.every(id => labIds.has(id)))
  })
  for (const module of modules) assert.ok(module.task.length && module.criteria.length >= 2)
  assert.ok(glossary.length >= 45 && glossary.every(entry => order.includes(entry.chapterId) && entry.definition && entry.english))
})
test('each reading level explains mechanisms and links the reader to specific evidence', () => {
  for (const chapter of lessons) {
    for (const level of ['beginner','principles','engineering']) {
      const sections = chapter.sections.filter(s => s.level === level)
      assert.ok(sections.length >= 2, chapter.id)
      for (const s of sections) {
        assert.ok(s.paragraphs.join('').length >= 65, chapter.id + s.title)
        assert.ok(s.evidence.length && s.evidence.every(e => e.sourceId && e.locator.length >= 4))
        if (s.formula) {
          assert.ok(s.formula.symbols.length && s.formula.assumptions.length)
          assert.doesNotThrow(() => katex.renderToString(s.formula.tex, {throwOnError:true}))
        }
      }
    }
    assert.ok(chapter.analogy.limit && chapter.objectives.length >= 2 && chapter.evidence.length)
    assert.ok(chapter.takeaways.length >= 3 && chapter.pitfalls.length >= 3)
  }
})
test('worked examples have intermediate quantities and quizzes have distinct defensible options', () => {
  for (const chapter of lessons) {
    assert.ok(chapter.workedExamples.length >= 2 && chapter.quizzes.length >= 2)
    for (const ex of chapter.workedExamples) {
      assert.ok(ex.steps.length >= 2 && ex.steps.some(x => /\d/.test(x)) && /\d/.test(ex.result), chapter.id)
    }
    for (const q of chapter.quizzes) {
      assert.ok(q.options.length >= 3 && new Set(q.options).size === q.options.length)
      assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length)
      assert.ok(q.explanation.length >= 15)
    }
  }
})

test('reader links resolve against the shipped corpus and each chapter offers its cited sections', () => {
  const corpus = JSON.parse(readFileSync(new URL('../src/data/inference/corpus.json', import.meta.url), 'utf8'))
  const byId = new Map(corpus.map(record => [record.id, record]))
  const usedLabs = new Set()
  for (const chapter of lessons) {
    const cited = new Set(chapter.evidence.map(e => e.sourceId))
    for (const ref of chapter.sections.flatMap(section => section.evidence)) {
      assert.ok(cited.has(ref.sourceId), chapter.id + ' / ' + ref.sourceId)
      const source = byId.get(ref.sourceId)
      assert.ok(source && source.status !== 'failed', ref.sourceId)
      if (ref.page) assert.ok(ref.page >= 1 && ref.page <= source.pages)
    }
    chapter.labIds.forEach(id => usedLabs.add(id))
    const mainText = chapter.sections.flatMap(s => s.paragraphs).join('')
    const examples = chapter.workedExamples.map(e => e.steps.join('') + e.result).join('')
    assert.ok(mainText.length + examples.length >= 1200, chapter.id + ' substantive body and examples')
  }
  assert.deepEqual(usedLabs, labIds)
})

test('unit-sensitive worked examples retain their independent numerical results', () => {
  const checks = [
    ['metrics', 0, ((420 - 220) / (6 - 1)) + ' ms/词元'],
    ['hardware', 0, (12 / 600 * 1000) + ' ms'],
    ['kv-cache', 0, (2 * 32 * 8 * 128 * 2 * 4096 / 2 ** 20) + ' MiB'],
    ['attention-layout', 1, ((128 + 32) * 2 * 8 * 100 / 1024) + ' KiB'],
    ['paging', 1, (24 / (2 * Math.ceil(9 / 8) * 8) * 100) + '%'],
    ['flashattention', 0, '＝' + ((0.5 * 2 + 8) / (0.5 + 1)) + '，'],
    ['quantization', 1, ((1024 * 0.5 + 1024 / 64 * 2) * 8 / 1024) + ' bit/权重'],
    ['kv-quantization', 0, String(20 * 64 * 2 + 80 * 64 * 0.5) + ' B'],
    ['batching', 0, (4 / 6 * 100).toFixed(1) + '%'],
    ['communication', 1, (2 * (4 - 1) * 12 / 4) + ' MiB'],
    ['moe', 1, (2 * 3 * 128 * 2) + ' B'],
    ['pd-disaggregation', 0, (600 / 30 + 3 - 15) + ' ms'],
    ['capacity', 0, (480 / 60) + ' 请求/s'],
    ['edge', 0, ((12 - 6 - 1.5 - 2) * 2 ** 20 / 128) + ' 个位置'],
    ['capstone', 0, (512 - 40 * Math.ceil(100 / 16) - 3 * Math.ceil(1000 / 16)) + ' 块'],
  ]
  for (const [id, example, expected] of checks) {
    const result = lessons.find(l => l.id === id).workedExamples[example].result
    assert.ok(result.includes(expected), id + ' expected ' + expected + ' in ' + result)
  }
})
