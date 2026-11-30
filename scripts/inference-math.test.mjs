import test from 'node:test'
import assert from 'node:assert/strict'
import { labs } from '../src/data/inference/labs.ts'
import { calculateLab } from '../src/data/inference/math.ts'

const metric = (result, label) => {
  const entry = result.metrics.find(item => item.label === label)
  assert.ok(entry, `missing metric: ${label}`)
  return entry.value
}
const visual = ({ bars, rows, events }) => ({ bars, rows, events })

test('the first and last stage of each lab expose different data', () => {
  assert.equal(new Set(labs.map(lab => lab.id)).size, 18)
  for (const lab of labs) {
    const first = calculateLab(lab.id, {}, 0)
    const last = calculateLab(lab.id, {}, lab.steps.length - 1)
    assert.notDeepEqual(visual(first), visual(last), lab.id)
    assert.ok(last.formula && last.warnings.length, lab.id)
    assert.deepEqual(last, calculateLab(lab.id, {}, Infinity), lab.id)
  }
})

test('each slider changes a calculation or execution trace within its supported range', () => {
  for (const lab of labs) {
    const values = parameterValues => lab.steps.map((_, step) => {
      const { metrics, ...result } = calculateLab(lab.id, parameterValues, step)
      return { ...visual(result), metrics }
    })
    for (const { key, min, max } of lab.parameters) {
      assert.notDeepEqual(values({ [key]: min }), values({ [key]: max }), `${lab.id}:${key}`)
    }
  }
})

test('prefill and first decode token have separate request timeline stages', () => {
  const result = calculateLab('lifecycle', { queueMs: 5, inputTokens: 64, outputTokens: 4, prefillRate: 8000, decodeMs: 20 }, 4)
  assert.equal(metric(result, '客户端 TTFT'), 37)
  assert.equal(metric(result, '客户端 E2E'), 97)
  assert.equal(result.events.at(-1).start + result.events.at(-1).duration, 97)
})

test('one output token has no TPOT and failed/cancelled arrivals remain in goodput denominator context', () => {
  const result = calculateLab('metrics', { outputTokens: 1, failed: 2, cancelled: 1 }, 4)
  assert.ok(!result.metrics.some(item => item.label === '成功 TPOT p95'))
  assert.equal(metric(result, '有 TPOT 的成功请求'), 0)
  assert.equal(metric(result, '全部到达'), 6)
  assert.equal(metric(result, '成功'), 3)
})

test('roofline uses the maximum of compute and bandwidth times for a lower bound', () => {
  const result = calculateLab('roofline', { flopsG: 200, dataMB: 500, computeTF: 100, bandwidthGB: 500 }, 3)
  assert.equal(metric(result, '算力时间'), 2)
  assert.equal(metric(result, '带宽时间'), 1)
  assert.equal(metric(result, '时间下界'), 2)
})

test('KV storage sums ragged lengths and accounts for slot waste and metadata separately', () => {
  const result = calculateLab('kv-budget', { layers: 8, heads: 4, headDim: 64, longTokens: 128, shortTokens: 80, blockTokens: 32, bytes: 2 }, 3)
  assert.equal(metric(result, '每 token 字节'), 8192)
  assert.equal(metric(result, '逻辑载荷') * 2**20, 1703936)
  assert.equal(metric(result, '物理槽位') * 2**20, 1835008)
  assert.equal(metric(result, '表项元数据'), 56)
})

test('MLA uses a single latent and a single RoPE key per layer and not an MHA factor of two', () => {
  const result = calculateLab('attention-layout', { qHeads: 32, kvHeads: 8, headDim: 128, layers: 32, latent: 512, rope: 64 }, 2)
  assert.equal(metric(result, 'GQA 字节 / token'), 131072)
  assert.equal(metric(result, 'MLA 字节 / token'), 36864)
})

test('paging copies a shared partial tail and returns each page once after both requests finish', () => {
  const page = step => calculateLab('paging', { capacity: 8, blockTokens: 4, prefixTokens: 6, appendTokens: 2 }, step)
  assert.equal(metric(page(1), '引用计数总和'), 4)
  assert.equal(metric(page(1), '已占物理页'), 2)
  assert.equal(metric(page(2), 'COW 次数'), 1)
  assert.equal(metric(page(2), '已占物理页'), 3)
  for (let step = 0; step < 5; step++) {
    assert.equal(metric(page(step), '已占物理页') + metric(page(step), '空闲物理页'), 8)
  }
  assert.equal(metric(page(4), '引用计数总和'), 0)
})

test('a total allocation failure preserves existing shared references', () => {
  const result = calculateLab('paging', { capacity: 2, blockTokens: 4, prefixTokens: 6, appendTokens: 4 }, 2)
  assert.equal(metric(result, '引用计数总和'), 4)
  assert.equal(metric(result, 'COW 次数'), 0)
  assert.equal(metric(result, '空闲物理页'), 0)
  assert.equal(metric(result, '追加成功 token'), 0)
})

test('prefix cache only reuses a contiguous chain and checks multimodal or tenant namespace', () => {
  const result = calculateLab('prefix-cache', { commonTokens: 64, branchA: 32, branchB: 48, splitTokens: 16, sameNamespace: 0, capacity: 192 }, 3)
  assert.equal(metric(result, '连续命中'), 0)
  const shared = calculateLab('prefix-cache', { commonTokens: 64, branchA: 32, branchB: 48, splitTokens: 16, sameNamespace: 1, capacity: 192 }, 3)
  assert.equal(metric(shared, '连续命中'), 64)
})

test('online softmax matches dense output with a partial final tile', () => {
  const result = calculateLab('attention-tiles', { tokens: 10, tile: 4, spread: 8, query: 1.5 }, 3)
  assert.equal(metric(result, '已合并合法 K/V'), 10)
  assert.ok(metric(result, '与密集结果绝对误差') < 1e-12)
})

test('int4 charges ceiling byte packing and per-group metadata', () => {
  const result = calculateLab('quantization', { values: 65, group: 32, bits: 4, outlier: 6 }, 3)
  assert.equal(metric(result, '量化载荷字节'), 33)
  assert.equal(metric(result, '尺度元数据字节'), 6)
  assert.equal(metric(result, '合计字节'), 39)
})

test('continuous batching fills a freed decode slot for a later arrival', () => {
  const result = calculateLab('batching', { slots: 2, longTokens: 5, shortTokens: 1, arrival: 1, tickMs: 10 }, 4)
  assert.equal(metric(result, '连续批完成 token'), 8)
  assert.ok(metric(result, '连续批利用率') > metric(result, '静态批利用率'))
})

test('chunked prefill accounts for every prompt token and interleaves waiting decode', () => {
  const result = calculateLab('chunked-prefill', { prompt: 96, chunk: 32, quantum: 4, prefillPerToken: 0.25, decodeMs: 2 }, 3)
  assert.equal(metric(result, '已完成 prefill token'), 96)
  assert.equal(metric(result, '已发 decode token'), 4)
  assert.equal(metric(result, '最大 decode 间隔'), 10)
})

test('preemption trades interactive wait for replay time', () => {
  const result = calculateLab('fairness', { adminAt: 4, jobTicks: 10, replayTicks: 3, preempt: 1 }, 3)
  assert.equal(metric(result, '交互队列等待'), 0)
  assert.equal(metric(result, '重放开销'), 3)
  assert.equal(metric(result, '后台完成时间'), 15)
})

test('first speculative rejection drops the suffix and commits one target correction', () => {
  const result = calculateLab('speculation', { candidates: 5, acceptPrefix: 2, draftMs: 1, verifyMs: 8, targetMs: 5 }, 3)
  assert.equal(metric(result, '接受草稿 token'), 2)
  assert.equal(metric(result, '丢弃草稿 token'), 3)
  assert.equal(metric(result, '本轮已提交 token'), 3)
  assert.equal(metric(result, '本轮时间'), 13)
})

test('ring all-reduce accounts for reduce-scatter, all-gather and startup counts', () => {
  const result = calculateLab('tensor-parallel', { ranks: 4, payloadMB: 12, bandwidthGB: 24, alphaUs: 10, computeMs: 4 }, 3)
  assert.equal(metric(result, '每 rank 发送字节'), 18000000)
  assert.ok(Math.abs(metric(result, '通信模型') - 0.81) < 1e-12)
  const one = calculateLab('tensor-parallel', { ranks: 1 }, 3)
  assert.equal(metric(one, '通信模型'), 0)
})

test('MoE dispatched assignments are conserved and per-expert capacity is enforced', () => {
  const result = calculateLab('moe-routing', { tokens: 32, experts: 4, topK: 2, bias: 100, capacityPct: 100 }, 3)
  assert.equal(metric(result, '总路由分配'), 64)
  assert.equal(metric(result, '每专家容量'), 16)
  assert.equal(metric(result, '执行分配') + metric(result, '溢出分配'), 64)
  assert.ok(metric(result, '溢出分配') > 0)
})

test('PD transfer charges context KV bytes plus fixed transport overhead', () => {
  const result = calculateLab('pd-transfer', { context: 128, layers: 8, heads: 4, headDim: 64, bytes: 2, bandwidthGB: 1, fixedMs: 0.5, queueMs: 0 }, 3)
  assert.equal(metric(result, '发送字节'), 1048576)
  assert.ok(Math.abs(metric(result, '传输时间') - 1.548576) < 1e-12)
})

test('partial image patch rows and columns round up independently', () => {
  const result = calculateLab('multimodal', { width: 336, height: 352, merge: 2, images: 2, text: 256, output: 128, context: 1024 }, 3)
  assert.equal(metric(result, '每图原始 patch'), 462)
  assert.equal(metric(result, '全部视觉 token'), 242)
  assert.equal(metric(result, '所需窗口 token'), 626)
})

test('capacity rounds up replicas and computes cost from achieved SLO goodput', () => {
  const result = calculateLab('slo-capacity', { arrival: 100, perReplica: 24, headroom: 80, pass: 90, price: 4, sloTarget: 95 }, 3)
  assert.equal(metric(result, '所需副本'), 6)
  assert.equal(metric(result, '预计 SLO goodput'), 90)
  assert.ok(Math.abs(metric(result, '每千个 SLO 成功成本') - 24 / 324) < 1e-12)
})

test('an all-zero partial quantization group preserves finite exact zeros', () => {
  const result = calculateLab('quantization', { values: 48, group: 47, bits: 4, outlier: 6 }, 3)
  assert.equal(result.rows[1].cells.at(-1), '0')
  assert.ok(Number.isFinite(metric(result, '全张量 RMSE')))
})

test('a full shared tail appends to a new page and never copies history', () => {
  const result = calculateLab('paging', { capacity: 4, blockTokens: 4, prefixTokens: 8, appendTokens: 2 }, 2)
  assert.equal(metric(result, '已占物理页'), 3)
  assert.equal(metric(result, '引用计数总和'), 5)
  assert.equal(metric(result, 'COW 次数'), 0)
})

test('an all-accepted window commits one extra target token and discards nothing', () => {
  const result = calculateLab('speculation', { candidates: 4, acceptPrefix: 4 }, 3)
  assert.equal(metric(result, '本轮已提交 token'), 5)
  assert.equal(metric(result, '丢弃草稿 token'), 0)
})

test('small attention traces expose distinct input, accumulator and normalization stages', () => {
  for (const params of [{ tokens: 4, tile: 16 }, { tokens: 12, tile: 6 }]) {
    const stages = Array.from({ length: 4 }, (_, step) => calculateLab('attention-tiles', params, step))
    assert.equal(new Set(stages.map(result => JSON.stringify(visual(result)))).size, 4)
    assert.equal(metric(stages[0], '已合并合法 K/V'), 0)
  }
})

test('the SSE example includes the chunk that carries a lone output token', () => {
  const result = calculateLab('metrics', { outputTokens: 1 }, 4)
  const example = result.rows.find(row => row.label === 'S1').cells[3]
  assert.match(example, /25.*模型 token/)
  assert.match(example, /28.*流结束/)
})
