import test from 'node:test'
import assert from 'node:assert/strict'
import { cacheLessons } from '../src/data/inference/curriculum/cache.ts'
import { foundationsLessons } from '../src/data/inference/curriculum/foundations.ts'

const chapters = new Map([...foundationsLessons, ...cacheLessons].map(chapter => [
  chapter.id, chapter.sections.filter(s => s.level === 'beginner').flatMap(s => s.paragraphs).join('\n')
]))

test('the beginner attention walk gives reproducible normalized weights and the resulting two channels', () => {
  const keys = [[1, 0], [0, 1], [1, 1]]
  const query = [1, 1]
  const values = keys.map(([a, b]) => [a + 2 * b, 2 * a + b])
  const logits = keys.map(key => key.reduce((sum, x, i) => sum + x * query[i], 0) / Math.sqrt(2))
  const exps = logits.map(Math.exp)
  const weights = exps.map(x => x / exps.reduce((a, b) => a + b))
  const channels = query.map((_, j) => weights.reduce((sum, w, i) => sum + w * values[i][j], 0))
  const text = chapters.get('kv-cache')
  for (const [label, expected] of [['权重约为', weights], ['注意力输出约为', channels]]) {
    const reported = text.match(new RegExp(label + '\\s*\\[([0-9., ]+)\\]'))?.[1]
    assert.ok(reported, label)
    assert.deepEqual(reported.split(',').map(Number), expected.map(x => Number(x.toFixed(4))))
  }
})

test('the three-output trajectory distinguishes emitted IDs, KV rows, and all-query causal pairs', () => {
  const prompt = 3
  const outputs = 3
  const prefixes = Array.from({ length: outputs }, (_, i) => prompt + i)
  const triangular = n => n * (n + 1) / 2
  const cachedPairs = triangular(prompt) + prefixes.slice(1).reduce((a, b) => a + b, 0)
  const recomputedPairs = prefixes.reduce((sum, n) => sum + triangular(n), 0)
  const prefill = chapters.get('prefill-decode')
  assert.match(prefill, /T4.*发出 T5.*停止/)
  assert.ok(prefill.includes('3＋1＋1＝' + (prompt + outputs - 1)))
  assert.ok(prefill.includes('3＋4＋5＝' + prefixes.reduce((a, b) => a + b)))
  assert.ok(prefill.includes('6＋4＋5＝' + cachedPairs))
  assert.ok(prefill.includes('6＋10＋15＝' + recomputedPairs))
  const kv = chapters.get('kv-cache')
  assert.ok(kv.includes((prompt + outputs - 1) * 2 * 2 * 4 + ' B'))
  assert.match(kv, /P＋G−1/)
})

test('the beginner COW example accounts separately for both logical views, live rows and allocated slots', () => {
  const branches = [[7, 6], [7, 2]]
  const blockSize = 4
  const length = 6
  const rows = branches.flatMap(table => Array.from({ length }, (_, t) =>
    table[Math.floor(t / blockSize)] * blockSize + t % blockSize))
  const used = new Set(rows).size
  const slots = new Set(branches.flat()).size * blockSize
  const text = chapters.get('paging')
  assert.ok(text.includes('逻辑位置共 ' + rows.length + ' 个'))
  assert.ok(text.includes('实际写过的物理槽共 ' + used + ' 个'))
  assert.ok(text.includes('分配了 ' + slots + ' 个槽'))
  assert.ok(text.includes('空着 ' + (slots - used) + ' 个槽'))
})

test('query heads sharing two stored keys can produce different attention outputs', () => {
  const high = Math.exp(1 / Math.sqrt(2)) / (1 + Math.exp(1 / Math.sqrt(2)))
  const a = (high + 2 * (1 - high)).toFixed(4)
  const b = (2 * high + (1 - high)).toFixed(4)
  const text = chapters.get('attention-layout')
  assert.ok(text.includes('[' + a + ', ' + b + ']'))
  assert.ok(text.includes('[' + b + ', ' + a + ']'))
})
