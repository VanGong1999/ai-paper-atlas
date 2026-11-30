import { bar, metric, ms, number, row } from './common.ts'
import type { Calculator } from './common.ts'

type Job = { id: string; arrival: number; tokens: number }
type BatchTick = { active: string[]; ready: string[]; completed: string[] }

const runBatch = (jobs: Job[], slots: number, continuous: boolean) => {
  const remaining = new Map(jobs.map(job => [job.id, job.tokens]))
  const completedAt = new Map<string, number>()
  let active: Job[] = []
  const trace: BatchTick[] = []
  for (let tick = 0; completedAt.size < jobs.length; tick++) {
    const ready = jobs.filter(job => job.arrival <= tick && !active.includes(job) && remaining.get(job.id)! > 0)
    if (continuous || !active.length) active.push(...ready.splice(0, slots - active.length))
    const work = active.filter(job => remaining.get(job.id)! > 0)
    const completed: string[] = []
    for (const job of work) {
      const left = remaining.get(job.id)! - 1
      remaining.set(job.id, left)
      if (left === 0) {
        completedAt.set(job.id, tick + 1)
        completed.push(job.id)
      }
    }
    trace.push({ active: work.map(job => job.id), ready: ready.map(job => job.id), completed })
    if (continuous) active = active.filter(job => remaining.get(job.id)! > 0)
    else if (active.every(job => remaining.get(job.id) === 0)) active = []
  }
  return { trace, completedAt }
}

export const batching: Calculator = ({ slots, longTokens, shortTokens, arrival, tickMs }, step) => {
  const jobs: Job[] = [{ id: 'X', arrival: 0, tokens: longTokens }, { id: 'Y', arrival: 0, tokens: shortTokens }, { id: 'Z', arrival, tokens: 2 }]
  const staticBatch = runBatch(jobs, slots, false)
  const continuous = runBatch(jobs, slots, true)
  const totalTicks = Math.max(staticBatch.trace.length, continuous.trace.length)
  const shown = 1 + Math.ceil((totalTicks - 1) * step / 4)
  const staticShown = staticBatch.trace.slice(0, shown)
  const continuousShown = continuous.trace.slice(0, shown)
  const count = (trace: BatchTick[]) => trace.reduce((sum, tick) => sum + tick.active.length, 0)
  const efficiency = (trace: BatchTick[]) => 100 * count(trace) / (Math.min(shown, trace.length) * slots)
  const text = (tick?: BatchTick) => (tick ? tick.active.join(' + ') || '空闲' : '—')
  const done = (tick?: BatchTick) => tick?.completed.join(', ') || '—'
  const events = (trace: BatchTick[], policy: string, kind: string) => trace.flatMap((tick, index) =>
    tick.active.length ? [ms(policy + ' · ' + tick.active.join('+'), index * tickMs, tickMs, kind)] : [])
  return {
    summary: '已观察至 ' + number(shown * tickMs) + ' ms，比较相同到达序列的槽位接替与完成情况。',
    columns: ['静态 / 运行', '连续 / 运行', '静态 / 等待', '连续 / 等待', '各自完成'],
    rows: Array.from({ length: Math.min(shown, totalTicks) }, (_, index) => {
      const a = staticShown[index]
      const b = continuousShown[index]
      return row('Tick ' + index, text(a), text(b), a?.ready.join(', ') || '—', b?.ready.join(', ') || '—', done(a) + ' / ' + done(b))
    }),
    bars: [bar('静态批已完成 (token)', count(staticShown)), bar('连续批已完成 (token)', count(continuousShown))],
    events: [...events(staticShown, '静态', 'static'), ...events(continuousShown, '连续', 'continuous')],
    metrics: [
      metric('静态批完成 token', count(staticShown), 'token'), metric('连续批完成 token', count(continuousShown), 'token'),
      metric('静态批利用率', efficiency(staticShown), '%'), metric('连续批利用率', efficiency(continuousShown), '%'),
      ...(step === 4 ? [metric('Z 静态完工', staticBatch.completedAt.get('Z')! * tickMs, 'ms'),
        metric('Z 连续完工', continuous.completedAt.get('Z')! * tickMs, 'ms')] : []),
    ],
    explanation: ['静态批只有整批全部完成时才补入等待任务。连续批每 tick 边界按到达顺序补空位。', '每种策略用自己的已观察 tick 数乘槽位数作为利用率分母。到达前的内部空闲 tick 也计入。'],
    warnings: ['固定 tick 模拟请求槽位利用率。真实耗时取决于运行时、shape、KV、状态开销和每迭代的批大小。'],
    formula: '利用率=Σ_t active_slots(t)/(slots×observed_ticks)；每个活跃槽位每 tick 完成 1 token',
  }
}

export const chunkedPrefill: Calculator = ({ prompt, chunk, quantum, prefillPerToken, decodeMs }, step) => {
  const timeline: { label: string; work: number; duration: number; kind: string }[] = []
  const decode = () => timeline.push({ label: '发出 decode token', work: 1, duration: decodeMs, kind: 'decode' })
  const prefill = (count: number) => timeline.push({ label: 'Prefill ' + count + ' token', work: count, duration: count * prefillPerToken, kind: 'prefill' })
  decode()
  let left = prompt
  for (let i = 1; i < quantum; i++) {
    if (left > 0) {
      const count = Math.min(chunk, left)
      prefill(count)
      left -= count
    }
    decode()
  }
  while (left > 0) {
    const count = Math.min(chunk, left)
    prefill(count)
    left -= count
  }
  const shown = step === 0 ? 1 : step === 1 ? 3 : step === 2 ? Math.max(3, Math.ceil(timeline.length * 2 / 3)) : timeline.length
  let time = 0
  let encoded = 0
  let decoded = 0
  let lastToken: number | null = null
  let maxGap = 0
  const events = timeline.slice(0, shown).map(item => {
    const event = ms(item.label, time, item.duration, item.kind)
    time += item.duration
    if (item.kind === 'decode') {
      decoded++
      if (lastToken !== null) maxGap = Math.max(maxGap, time - lastToken)
      lastToken = time
    } else encoded += item.work
    return event
  })
  const monolithicGap = decodeMs + prompt * prefillPerToken
  return {
    summary: '已运行 ' + number(time) + ' ms，长 prompt 还剩 ' + (prompt - encoded) + ' token。',
    bars: [bar('已执行 prefill (token)', encoded), bar('待执行 prefill (token)', prompt - encoded),
      ...(step === 3 ? [bar('已发 decode (token)', decoded)] : [])],
    events,
    metrics: [
      metric('已完成 prefill token', encoded, 'token'), metric('已发 decode token', decoded, 'token'),
      ...(decoded >= 2 ? [metric('最大 decode 间隔', maxGap, 'ms')] : []),
      ...(step === 3 ? [metric('一次性 prefill 间隔', monolithicGap, 'ms'), metric('执行时间', time, 'ms')] : []),
    ],
    explanation: ['第一个 decode token 提供间隔起点。随后每轮先做一个 prefill 块，再为正在运行的请求生成一个 token。', '观察的 decode 结束后，剩余 prefill 仍照常执行。整个序列的工作量在两种方案中相同。'],
    warnings: ['本教学模型将块和 decode 串行计时，也不收额外 launch 成本。联合 kernel、动态调度和对新请求 TTFT 的影响需另外量测。'],
    formula: 't_gap = t_decode + t_prefill_per_token×chunk_tokens；t_total = t_decode×N_decode + t_prefill_per_token×N_prompt',
  }
}

export const fairness: Calculator = ({ adminAt, jobTicks, replayTicks, preempt }, step) => {
  const pause = Boolean(preempt) && adminAt < jobTicks
  const service = 2
  const interactionStart = pause ? adminAt : Math.max(adminAt, jobTicks)
  const interactionEnd = interactionStart + service
  const replay = pause ? Math.min(replayTicks, adminAt) : 0
  const jobEnd = pause ? jobTicks + service + replay : jobTicks
  const finish = Math.max(jobEnd, interactionEnd)
  const firstWork = pause ? adminAt : jobTicks
  const ticks = (label: string, start: number, duration: number, kind: string) => ({ label: label + ' · tick', start, duration, kind })
  const timeline = [
    ticks('后台运行', 0, firstWork, 'static'),
    ticks('交互到达', adminAt, 0, 'network'),
    ...(interactionStart > adminAt ? [ticks('交互排队', adminAt, interactionStart - adminAt, 'queue')] : []),
    ticks('处理交互', interactionStart, service, 'continuous'),
    ...(pause ? [ticks('重放已执行工作', interactionEnd, replay, 'replay'), ticks('后台继续', interactionEnd + replay, jobTicks - firstWork, 'static')] : []),
  ]
  const cutoff = [Math.min(firstWork, adminAt), interactionStart, interactionEnd, finish][step]
  const events = timeline.filter(event => event.start < cutoff || (step >= 1 && event.start === cutoff && event.duration === 0))
    .map(event => ({ ...event, duration: Math.min(event.duration, cutoff - event.start) }))
  return {
    summary: pause ? '交互直接运行，后台让出执行槽并承担恢复代价。' : '本次没有打断后台请求，交互请求等到槽位可用。',
    events,
    bars: step === 3 ? [bar('后台完成 (tick)', jobEnd), bar('交互排队 (tick)', interactionStart - adminAt), bar('重放 (tick)', replay)] : undefined,
    metrics: [metric('已观察到', cutoff, 'tick'),
      ...(step >= 1 ? [metric('交互队列等待', interactionStart - adminAt, 'tick')] : []),
      ...(step >= 2 ? [metric('交互完成时间', interactionEnd, 'tick'), metric('重放开销', replay, 'tick')] : []),
      ...(step === 3 ? [metric('后台完成时间', jobEnd, 'tick'), metric('FIFO 的交互队列等待', Math.max(0, jobTicks - adminAt), 'tick')] : [])],
    explanation: ['交互工作固定占用 2 tick。仅当后台未结束且允许抢占，才暂停后台并立即执行交互。', '若抢占丢失状态，重放量不会超过后台在当时已经完成的量。'],
    warnings: ['这里只追踪两条工作和一个执行槽。真实服务要用多租户到达过程考察饥饿、限流、SLO 与何时保留 KV。'],
    formula: 'FIFO_wait=max(J−t_arrival,0)；preempted_job_end=J+2+min(replay,t_arrival)',
  }
}

export const speculation: Calculator = ({ candidates, acceptPrefix, draftMs, verifyMs, targetMs }, step) => {
  const accepted = Math.min(candidates, acceptPrefix)
  const discarded = candidates - accepted
  const proposed = candidates * draftMs
  const round = proposed + verifyMs
  const committed = accepted + 1
  const baseline = committed * targetMs
  const events = [
    ...Array.from({ length: candidates }, (_, i) => ms('草稿 token ' + (i + 1), i * draftMs, draftMs, 'draft')),
    ...(step >= 1 ? [ms('目标并行验证', proposed, verifyMs, 'verify')] : []),
    ...(step >= 2 && discarded > 0 ? [ms('回退后缀', round, 0, 'replay')] : []),
    ...(step === 3 ? [ms('提交输出', round, 0, 'decode'), ms('逐 token 基线', 0, baseline, 'static')] : []),
  ]
  const statuses = ['待验', '已验', '已接受', '已提交']
  return {
    summary: step < 2 ? '本轮沿草稿路径提出候选，再由目标计算对应条件分布。'
      : discarded > 0 ? '首个拒绝位置为 ' + (accepted + 1) + '，后续候选条件前缀失效，必须丢弃。'
      : '全部草稿获接受，目标可在末尾再提交一个 token。',
    columns: ['状态', '目标路径'],
    rows: Array.from({ length: candidates }, (_, i) => {
      const status = step < 2 || i < accepted ? statuses[step] : '已丢弃'
      const route = step < 2 ? '草稿位置 ' + (i + 1) : i < accepted ? '保留' : i === accepted ? '目标校正取代此位' : '条件前缀改变'
      return row('D' + (i + 1), status, route)
    }).concat(step === 3 ? [row('目标 token', '已提交', discarded > 0 ? '校正抽样' : '额外抽样')] : []),
    events,
    metrics: [
      metric('提出草稿 token', candidates, 'token'),
      ...(step >= 2 ? [metric('接受草稿 token', accepted, 'token'), metric('丢弃草稿 token', discarded, 'token')] : []),
      ...(step === 3 ? [metric('本轮已提交 token', committed, 'token'), metric('本轮时间', round, 'ms'),
        metric('等量基线时间', baseline, 'ms'), metric('本轮相对基线速率', baseline / round, '×')] : []),
    ],
    explanation: ['接受数是本轮教学轨迹的输入。第一次拒绝后，丢弃依赖被拒 token 的整段候选和未提交状态。', '接受整段时可用目标的下一步分布再抽一个 token。有拒绝时用与目标采样算法匹配的校正分布。'],
    warnings: ['模型省略 EOS、长度上限、回退调度的额外开销与 draft/target KV 开销。精确概率校正只适用于满足对应算法条件的实现；本轨迹没有模拟采样分布。'],
    formula: 'committed=accepted_prefix+1；discarded=K−accepted_prefix；t_round=K×t_draft+t_verify；speedup=committed×t_target/t_round',
  }
}
