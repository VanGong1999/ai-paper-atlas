import { bar, metric, ms, number, row } from './common.ts'
import type { Calculator } from './common.ts'

export const lifecycle: Calculator = ({ queueMs, inputTokens, outputTokens, prefillRate, decodeMs }, step) => {
  const prefillMs = 1000 * inputTokens / prefillRate
  const ready = 2 + queueMs + prefillMs
  const ttft = ready + decodeMs + 2
  const end = ttft + (outputTokens - 1) * decodeMs
  const events = [
    ms('入站与输入准备', 0, 2, 'network'),
    ms('服务端排队', 2, queueMs, 'queue'),
    ms('Prefill 与首步 logits', 2 + queueMs, prefillMs, 'prefill'),
    ms('抽样交付处理与出口', ready, decodeMs + 2, 'network'),
    ...Array.from({ length: outputTokens - 1 }, (_, i) => ms('交付 token ' + (i + 2), ttft + i * decodeMs, decodeMs, 'decode')),
    ms('输出流结束', end, 0, 'network'),
  ]
  const shown = step === 4 ? events : events.slice(0, step + 1)
  return {
    summary: step < 3 ? '首个 token 尚未到达，时间从客户端发送起算。' : '首个 token 已到达，后续只需生成余下的 N−1 个。',
    metrics: [
      metric('已过去', shown.at(-1)!.start + shown.at(-1)!.duration, 'ms'),
      metric('已发 token', step === 4 ? outputTokens : Number(step === 3), 'token'),
      ...(step >= 3 ? [metric('客户端 TTFT', ttft, 'ms')] : []),
      ...(step === 4 ? [metric('客户端 E2E', end, 'ms')] : []),
    ],
    events: shown,
    explanation: ['入站与最后一跳分别固定为 2 ms。prefill 得到首步 logits，首 token 抽样和交付准备时间用输出节拍作简化代理。', '首 token 到达后，每次生成和交付间隔固定。输出长度为 1 时，端到端时间与 TTFT 相同。'],
    warnings: ['环节按串行相加，真实服务可能重叠、动态批处理、流式合包或间隔抖动。首 token 的抽样交付代理是教学参数。'],
    formula: 'TTFT = 2 + t_queue + 1000 × N_in / rate_prefill + t_first_prepare + 2；E2E = TTFT + (N_out−1) × t_decode',
  }
}

type Trace = {
  id: string; sent: number; first: number | null; end: number; tokens: number
  status: 'ok' | 'failed' | 'cancelled'; chunks: string[]
}
const nearestRank = (values: number[], percentile: number) =>
  [...values].sort((a, b) => a - b)[Math.ceil(values.length * percentile) - 1]

export const metrics: Calculator = ({ outputTokens, failed, cancelled, ttftSlo, tpotSlo }, step) => {
  const successful: Trace[] = [25, 45, 80].map((firstDelay, index) => {
    const sent = index * 10
    const first = sent + firstDelay
    const end = first + (outputTokens - 1) * [8, 14, 24][index]
    const chunks = [
      (sent + 4) + ' 元数据', first + ' 首模型 token',
      ...(end > first ? [end + ' 含末模型 token'] : []),
      (end + 3) + ' 流结束',
    ]
    return { id: 'S' + (index + 1), sent, first, end, tokens: outputTokens, status: 'ok', chunks }
  })
  const traces = [
    ...successful,
    ...Array.from({ length: failed }, (_, i): Trace => ({ id: 'F' + (i + 1), sent: i * 13, first: null, end: 65 + i * 13, tokens: 0, status: 'failed', chunks: [(i * 13 + 6) + ' 元数据', (65 + i * 13) + ' 错误'] })),
    ...Array.from({ length: cancelled }, (_, i): Trace => ({ id: 'C' + (i + 1), sent: i * 17, first: 20 + i * 17, end: 90 + i * 17, tokens: 1, status: 'cancelled', chunks: [(i * 17 + 4) + ' 元数据', (i * 17 + 20) + ' 首模型 token'] })),
  ]
  const ttft = (trace: Trace) => trace.first === null ? null : trace.first - trace.sent
  const tpot = (trace: Trace) => trace.status === 'ok' && trace.first !== null && trace.tokens > 1
    ? (trace.end - trace.first) / (trace.tokens - 1) : null
  const validTpot = successful.flatMap(trace => tpot(trace) ?? [])
  const meetsSlo = (trace: Trace) => trace.status === 'ok' && ttft(trace)! <= ttftSlo && (tpot(trace) ?? 0) <= tpotSlo
  const count = successful.filter(meetsSlo).length
  const windowSec = (Math.max(...traces.map(trace => trace.end)) - Math.min(...traces.map(trace => trace.sent))) / 1000
  const statuses = { ok: '成功', failed: '失败', cancelled: '取消' }
  const columns = ['状态', '发送 / 完成 (ms)', ...(step >= 1 ? ['首 token (ms)', '选取的 SSE 块 (ms)'] : []), ...(step >= 2 ? ['TPOT (ms/token)'] : []), ...(step >= 4 ? ['SLO'] : [])]
  return {
    summary: step === 4 ? '达标率以全部到达为分母，goodput 以全观测窗口为分母。' : '先确定事件的时钟与采样集合，再计算延迟。',
    columns,
    rows: traces.map(trace => row(trace.id, statuses[trace.status], trace.sent + ' / ' + trace.end,
      ...(step >= 1 ? [trace.first === null ? '无' : number(trace.first), trace.chunks.join(' / ')] : []),
      ...(step >= 2 ? [tpot(trace) === null ? '未定义' : number(tpot(trace)!)] : []),
      ...(step >= 4 ? [meetsSlo(trace) ? '达标' : '未达标'] : []))),
    bars: step >= 3
      ? [bar('成功 TTFT p95 (ms)', nearestRank(successful.map(trace => ttft(trace)!), 0.95)), bar('成功 E2E p95 (ms)', nearestRank(successful.map(trace => trace.end - trace.sent), 0.95))]
      : [bar('成功 (请求)', successful.length), bar('失败 (请求)', failed), bar('取消 (请求)', cancelled)],
    metrics: [
      metric('全部到达', traces.length, '请求'), metric('成功', successful.length, '请求'),
      ...(step >= 2 ? [metric('有 TPOT 的成功请求', validTpot.length, '请求')] : []),
      ...(step >= 3 ? [
        metric('成功 TTFT p95', nearestRank(successful.map(trace => ttft(trace)!), 0.95), 'ms'),
        metric('成功 E2E p95', nearestRank(successful.map(trace => trace.end - trace.sent), 0.95), 'ms'),
        ...(validTpot.length ? [metric('成功 TPOT p95', nearestRank(validTpot, 0.95), 'ms/token')] : []),
      ] : []),
      ...(step >= 4 ? [
        metric('观测窗口', windowSec, 's'), metric('成功输出吞吐', successful.length * outputTokens / windowSec, 'token/s'),
        metric('全部到达达标率', 100 * count / traces.length, '%'), metric('SLO goodput', count / windowSec, '请求/s'),
      ] : []),
    ],
    explanation: ['同一客户端时钟记录发送、首个模型 token 与最后 token 或失败/取消终止。SSE 列只选取几个关键块，省略中间块。元数据和流结束消息不贡献输出 token，单个块也可能携带多个模型 token。', '成功延迟使用 nearest-rank 分位。只有一个输出的请求没有 TPOT，只按 TTFT 判定是否达标。'],
    warnings: ['小样本 p95 通常就是当前最大值。生产测量应统一分词口径，并同步记录失败和取消。'],
    formula: 'TTFT[ms]=t_first−t_send；TPOT[ms/token]=(t_end−t_first)/(N_out−1)，N_out>1；goodput[请求/s]=1000×N_SLO/(t_last_end[ms]−t_first_send[ms])',
  }
}

export const roofline: Calculator = ({ flopsG, dataMB, computeTF, bandwidthGB }, step) => {
  const intensity = 1000 * flopsG / dataMB
  const ridge = 1000 * computeTF / bandwidthGB
  const computeMs = flopsG / computeTF
  const ioMs = dataMB / bandwidthGB
  const lower = Math.max(computeMs, ioMs)
  return {
    summary: step === 3 ? (intensity === ridge ? '位于理想 Roofline 交点。' : '当前理想模型由' + (computeMs > ioMs ? '计算' : '数据搬运') + '主导。') : '逐项预算，再取较强的时间约束。',
    bars: step === 0 ? [bar('算术强度 (FLOP/B)', intensity), bar('交点 (FLOP/B)', ridge)]
      : [bar('计算 (ms)', computeMs), ...(step >= 2 ? [bar('数据搬运 (ms)', ioMs)] : []), ...(step === 3 ? [bar('时间下界 (ms)', lower)] : [])],
    metrics: [
      metric('算术强度', intensity, 'FLOP/B'), metric('交点强度', ridge, 'FLOP/B'),
      ...(step >= 1 ? [metric('算力时间', computeMs, 'ms')] : []),
      ...(step >= 2 ? [metric('带宽时间', ioMs, 'ms')] : []),
      ...(step === 3 ? [metric('时间下界', lower, 'ms'), metric('有效算力上界', flopsG / lower, 'TFLOP/s')] : []),
    ],
    explanation: ['用给定 FLOP 除以所关注的存储层级的读写字节得到算术强度。设备的算力/带宽之比就是瓶颈交点。', '若两项工作可理想重叠，耗时至少等于两者中更大的下界。实际重叠程度需要测量。'],
    warnings: ['该下界无法预测 launch、同步、内存访问效率或模型服务延迟。prefill 可受 IO 或小算子限制，decode 在某些 batch 和布局下也可受计算限制。'],
    formula: 'I=F/Q；I_ridge=P/B；P_effective≤min(P, I×B)；t≥max(F/P, Q/B)',
  }
}

export const sloCapacity: Calculator = ({ arrival, perReplica, headroom, pass, price, sloTarget }, step) => {
  const usable = perReplica * headroom / 100
  const replicas = Math.ceil(arrival / usable)
  const goodput = Math.min(arrival, usable * replicas) * pass / 100
  const cost = replicas * price
  const gap = Math.max(0, sloTarget - pass)
  return {
    summary: step < 3 ? '先对照同 workload 的单副本基准，再应用预留和达标率。'
      : gap ? '副本容量已覆盖目标到达率，预测达标率距目标还差 ' + number(gap) + ' 个百分点。' : '给定的达标率已达到目标，成本按预计达标请求计。',
    bars: [bar('要求覆盖 (请求/s)', arrival), bar('单副本基准 (请求/s)', perReplica),
      ...(step >= 1 ? [bar('计划总容量 (请求/s)', usable * replicas)] : []),
      ...(step >= 2 ? [bar('SLO goodput (请求/s)', goodput)] : [])],
    columns: ['输入或推导', '数值'],
    rows: [
      row('基准', '单副本基准吞吐', number(perReplica) + ' 请求/s'),
      ...(step >= 1 ? [row('扩容', '使用比例 × 单副本容量 × 副本数', number(usable * replicas) + ' 请求/s')] : []),
      ...(step >= 2 ? [row('达标预测', '全到达达标率', number(pass) + '%')] : []),
      ...(step >= 3 ? [row('服务目标', '目标达标率', number(sloTarget) + '%'), row('小时支出', number(replicas) + ' 副本', number(cost) + ' 元/h')] : []),
    ],
    metrics: [
      metric('目标到达', arrival, '请求/s'),
      ...(step >= 1 ? [metric('可用单副本容量', usable, '请求/s'), metric('所需副本', replicas, '个')] : []),
      ...(step >= 2 ? [metric('预计 SLO goodput', goodput, '请求/s')] : []),
      ...(step === 3 ? [
        metric('达标率缺口', gap, '百分点'), metric('每小时实例成本', cost, '元/h'),
        ...(goodput ? [metric('每千个 SLO 成功成本', cost * 1000 / (3600 * goodput), '元')] : []),
      ] : []),
    ],
    explanation: ['副本数需要向上取整，单副本可用容量还需先乘预留后的允许比例。达标率是独立输入，不能从副本数自动推断。', '总支出除以预计达标请求数，得到每千次达标请求的成本。goodput 为零时该价格未定义。'],
    warnings: ['未建模突发、队列、负载偏斜、故障、增量基础设施成本和利用率曲线。实际规划需压测全链路与副本各档位。'],
    formula: 'R=ceil(λ/(C_replica×u))；G=min(λ,R×C_replica×u)×p_pass；cost_per_1000=R×price×1000/(3600×G)',
  }
}
