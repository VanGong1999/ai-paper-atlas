import assert from 'node:assert/strict'
import test from 'node:test'
import { productionLessons } from '../src/data/inference/curriculum/production.ts'
import { schedulingLessons } from '../src/data/inference/curriculum/scheduling.ts'
import { schedulerJourney } from '../src/data/inference/guides/scheduler.ts'
import { summarizeBenchmark } from '../src/data/inference/state.ts'

function example(lesson, title) {
  const found = [...schedulingLessons, ...productionLessons]
    .find(chapter => chapter.id === lesson).workedExamples.find(item => item.title === title)
  assert.ok(found, `${lesson}: ${title}`)
  return found
}

test('the static trace keeps B’s slot idle and emits C only after the full prompt', () => {
  const { steps, result } = example('batching', '两槽追踪 A、B、C：静态批')
  const guide = schedulerJourney({ policy: 'static', budget: 16, chunk: 3, prompt: 8 })
  const intervals = steps.flatMap(step => Array.from(step.matchAll(/(\d+)–(\d+) ms/g), match => match.slice(1).map(Number)))
  assert.deepEqual(intervals, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 9], [9, 12], [12, 14], [14, 15]])
  assert.deepEqual(intervals, guide.frames.map(({ start, end }) => [start, end]))
  for (const frame of guide.frames.slice(2, 6)) {
    assert.deepEqual(frame.decode, ['A'])
    assert.deepEqual(frame.queue, ['C'])
  }
  assert.match(steps.join('\n'), /B 完成.*C 仍排队/)
  assert.match(steps.join('\n'), /12–14 ms.*C1/)
  assert.match(result, /14−1＝13 ms/)
})

test('continuous batching charges every C prompt position and advances A at each mixed boundary', () => {
  const { steps, result } = example('batching', '两槽追踪 A、B、C：连续批')
  const guide = schedulerJourney({ policy: 'continuous', budget: 16, chunk: 3, prompt: 8 })
  const rounds = steps.flatMap(step => Array.from(step.matchAll(/(\d+)–(\d+) ms.*?C 处理 (\d+) 个位置/g), match => match.slice(1).map(Number)))
  assert.deepEqual(rounds, [[2, 6, 3], [6, 10, 3], [10, 13, 2]])
  assert.deepEqual(rounds, guide.frames.filter(frame => frame.prefillTokens).map(({ start, end, prefillTokens }) => [start, end, prefillTokens]))
  assert.equal(rounds.reduce((sum, [, , prompt]) => sum + prompt, 0), 8)
  for (const [start, end, prompt] of rounds) assert.equal(end - start, prompt + 1)
  assert.deepEqual(guide.frames[4].decode, ['A'])
  assert.deepEqual(new Set(guide.frames[4].emitted), new Set(['A', 'C']))
  assert.deepEqual(guide.frames[5].decode, ['A', 'C'])
  assert.match(steps.join('\n'), /10–13 ms.*C1/)
  assert.match(steps.join('\n'), /13–14 ms.*A6、C2.*完成/)
  assert.match(result, /13−1＝12 ms/)
})

test('smaller chunks narrow A’s largest decode gap while making C wait longer for its first token', () => {
  const { steps, result } = example('chunked-prefill', '同一组请求：段长 3 与段长 8')
  const streams = steps.flatMap(step => Array.from(step.matchAll(/A 输出时刻 \[([\d,]+)\] ms，C 输出时刻 \[([\d,]+)\] ms/g), match =>
    match.slice(1).map(times => times.split(',').map(Number))))
  assert.deepEqual(streams, [[[1, 2, 6, 10, 13, 14], [13, 14]], [[1, 2, 11, 12, 13, 14], [11, 12]]])
  const guideStreams = [3, 8].map(chunk => {
    const { outputTimes: { A, C } } = schedulerJourney({ policy: 'continuous', budget: 16, chunk, prompt: 8 })
    return [A, C]
  })
  assert.deepEqual(streams, guideStreams)
  const [[shortChunkA, shortChunkC], [fullChunkA, fullChunkC]] = streams
  const largestGap = times => Math.max(...times.slice(1).map((time, i) => time - times[i]))
  assert.deepEqual([largestGap(shortChunkA), largestGap(fullChunkA), shortChunkC[0] - 1, fullChunkC[0] - 1], [4, 9, 12, 10])
  assert.match(result, /4 ms.*9 ms.*12 ms.*10 ms/)
})

test('the scheduler preserves decode positions when the per-round budget is tighter than the chunk cap', () => {
  const guide = schedulerJourney({ policy: 'continuous', budget: 3, chunk: 3, prompt: 8 })
  const prefill = guide.frames.filter(frame => frame.prefillTokens)
  assert.deepEqual(prefill.map(frame => frame.prefillTokens), [2, 2, 2, 2])
  for (const frame of prefill) assert.equal(frame.decodeBudget + frame.prefillTokens, 3)
  assert.deepEqual(guide.outputTimes.C, [14, 15])
})

test('a wider batch can improve throughput while delaying the first result', () => {
  const { steps, result } = example('batching', '反例：批变大，首个结果变慢')
  const times = steps.flatMap(step => Array.from(step.matchAll(/(\d+) ms/g), match => Number(match[1])))
  assert.deepEqual(times, [2, 4, 3])
  assert.ok(2 / times[2] > 2 / times[1])
  assert.ok(times[2] > times[0])
  assert.match(result, /1 ms/)
})

test('goodput uses the request-level intersection and counts unsuccessful arrivals', () => {
  const { steps, result } = example('capacity', '逐条算达标，失败也留在分母里')
  const pairs = steps.flatMap(step => Array.from(step.matchAll(/([A-D])\((\d+),(\d+)\)/g), ([, id, ttft, tpot]) =>
    ({ id, ttft: Number(ttft), tpot: Number(tpot) })))
  assert.equal(pairs.length, 4)
  assert.deepEqual(pairs.filter(r => r.ttft <= 50).map(r => r.id), ['A', 'B', 'D'])
  assert.deepEqual(pairs.filter(r => r.tpot <= 10).map(r => r.id), ['A', 'C', 'D'])
  const joint = pairs.filter(r => r.ttft <= 50 && r.tpot <= 10)
  assert.deepEqual(joint.map(r => r.id), ['A', 'D'])
  assert.match(result, new RegExp(`${100 * joint.length / 5}%.*${joint.length / 2} 请求/s`))
})

test('the worked percentiles agree with the benchmark viewer for raw times and a timeout', () => {
  const { steps, result } = example('benchmarking', '从六条记录求首词元分位')
  const requests = steps.flatMap(step => Array.from(step.matchAll(/([A-E])\((\d+),(\d+)\)/g), ([, id, sent, first]) =>
    ({ id, sentMs: Number(sent), firstMs: Number(first), endMs: Number(first), outputTokens: 1, status: 'ok' })))
  assert.equal(requests.length, 5)
  assert.match(steps.join('\n'), /F.*超时/)
  requests.push({ id: 'F', sentMs: 50, firstMs: null, endMs: 200, outputTokens: 0, status: 'failed' })
  const summary = summarizeBenchmark({ requests })
  assert.deepEqual([summary.total, summary.ok, summary.failed, summary.ttftP50, summary.ttftP95], [6, 5, 1, 30, 100])
  assert.match(result, new RegExp(`P50＝${summary.ttftP50} ms，P95＝${summary.ttftP95} ms`))
})
