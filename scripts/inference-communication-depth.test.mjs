import test from 'node:test'
import assert from 'node:assert/strict'
import { distributedLessons } from '../src/data/inference/curriculum/distributed.ts'

const lesson = id => distributedLessons.find(item => item.id === id)
const example = (id, title) => {
  const item = lesson(id).workedExamples.find(item => item.title === title)
  assert.ok(item, title)
  return item
}
const arrays = line => [...line.matchAll(/\[(\d+(?:,\d+)*)\]/g)].map(match => match[1].split(',').map(Number))

test('four collectives give every rank the promised output from the same inputs', () => {
  const { steps } = example('communication', '同一对输入，四种收件方式')
  const [x, y] = arrays(steps[0])
  const sum = x.map((n, i) => n + y[i])
  const concatenated = x.concat(y)
  assert.deepEqual(arrays(steps[1]), [sum, sum])
  assert.deepEqual(arrays(steps[2]), sum.map(value => [value]))
  assert.deepEqual(arrays(steps[3]), [concatenated, concatenated])
  assert.deepEqual(arrays(steps[4]), x.map((value, i) => [value, y[i]]))
})

test('the published ring ledger can be replayed synchronously on each receiving rank', () => {
  const { steps, result } = example('communication', '照着六轮发送记录复算')
  const state = arrays(steps[0])
  const count = state.length
  assert.equal(count, 4)
  const sum = state[0].map((_, i) => state.reduce((s, row) => s + row[i], 0))
  const held = Array.from({length: count}, () => new Set())
  assert.equal(steps.length, 1 + 2 * (count - 1))

  for (const [i, line] of steps.slice(1).entries()) {
    const gather = i >= count - 1
    const round = i % (count - 1)
    const [chunks, sent] = arrays(line)
    assert.deepEqual(chunks, state.map((_, r) => (r - 1 + Number(gather) - round + count) % count))
    assert.deepEqual(sent, chunks.map((chunk, r) => state[r][chunk]))
    if (gather) {
      chunks.forEach((chunk, r) => assert.ok(held[r].has(chunk)))
    }
    sent.forEach((value, r) => {
      const dest = (r + 1) % count
      const chunk = chunks[r]
      state[dest][chunk] = gather ? value : state[dest][chunk] + value
      if (gather || round === count - 2) {
        assert.equal(state[dest][chunk], sum[chunk])
        held[dest].add(chunk)
      }
    })
    if (!gather && round === count - 2) {
      assert.deepEqual(held.map(chunks => [...chunks]), [[0], [1], [2], [3]])
    }
  }
  state.forEach(row => assert.deepEqual(row, sum))
  assert.deepEqual(arrays(result), [sum])
})

test('payload counts each send once and time converts binary chunks to decimal link units', () => {
  const ex = example('communication', '估经典环流量')
  const ranks = 4
  const chunkMiB = 12 / ranks
  const rounds = 2 * (ranks - 1)
  assert.ok(ex.result.includes(`每卡发送 ${rounds * chunkMiB} MiB`))
  assert.ok(ex.result.includes(`全组发送 ${ranks * rounds * chunkMiB} MiB`))
  const ms = rounds * (10e-6 + chunkMiB * 2 ** 20 / 50e9) * 1000
  assert.ok(ex.result.includes(ms.toFixed(8) + ' ms'))
})

test('row-sharded matrix products add to the column-sharded result', () => {
  const { steps } = example('parallelism', '同一层沿两条轴切开')
  const [x, ...weights] = arrays(steps[0])
  const parts = weights.map((row, r) => row.map(value => x[r] * value))
  const output = parts[0].map((_, c) => parts.reduce((sum, row) => sum + row[c], 0))
  assert.deepEqual(arrays(steps[1]), output.map(n => [n]))
  assert.deepEqual(arrays(steps[2]), parts)
  assert.deepEqual(arrays(steps[3]), [output])
})

test('P/D example accounts for both heads, both layers and all prompt positions', () => {
  const ex = example('pd-disaggregation', '从两张 P 卡交给一张 D 卡')
  const perPosition = 2 * 2 * 2 * 2 * 2
  const prompt = 3 * perPosition
  assert.ok(ex.steps.some(line => line.includes(`每张 P 卡发送 ${prompt / 2} B`)))
  assert.ok(ex.result.includes(`交接 ${prompt} B`))
  assert.ok(ex.result.includes(`解码后 ${prompt + perPosition} B`))
})

test('a slow rank delays entry, while all participants see the same communication finish', () => {
  const ex = example('communication', '拆开先到者的等待')
  const [ready] = arrays(ex.steps[0])
  const transfer = 2
  const allReady = Math.max(...ready)
  const finished = allReady + transfer
  assert.deepEqual(arrays(ex.steps[1]), [ready.map(start => finished - start)])
  assert.deepEqual(arrays(ex.steps[2]), [ready.map(start => allReady - start)])
})

test('MoE combine restores the token using each routed expert contribution once', () => {
  const ex = example('moe', '按两个信封找回甲')
  const [input] = arrays(ex.steps[0])
  const outputs = arrays(ex.steps[1])
  assert.deepEqual(outputs, [2, 3].map(scale => input.map(value => value * scale)))
  const combined = input.map((_, i) => 0.25 * outputs[0][i] + 0.75 * outputs[1][i])
  assert.ok(ex.result.includes(JSON.stringify(combined)))
})
