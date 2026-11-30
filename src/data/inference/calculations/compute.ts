import { bar, kvPerToken, metric, MiB, ms, number, row } from './common.ts'
import type { Calculator } from './common.ts'

export const attentionTiles: Calculator = ({ tokens, tile, spread, query, mergedTiles }, step) => {
  const scores = Array.from({ length: tokens }, (_, i) => query * spread * (i / (tokens - 1) - 0.5 + Math.sin(i * 0.8) * 0.2))
  const values = scores.map((_, i) => Math.cos(i * 0.7) + i / tokens)
  const tileCount = Math.ceil(tokens / tile)
  const shown = mergedTiles ?? [0, Math.ceil(tileCount / 2), Math.ceil(tileCount * 2 / 3), tileCount][step]
  const mergedTokens = Math.min(tokens, tile * shown)
  const firstBlockScores = scores.slice(0, tile)
  const firstBlockMax = Math.max(...firstBlockScores)
  let maximum = -Infinity
  let normalizer = 0
  let weighted = 0
  const rows = step === 0
    ? [row('Tile 1 · 已读入', '0–' + (firstBlockScores.length - 1), number(firstBlockMax), '—', '—', '—', '—', '—')]
    : []
  for (let block = 0; block < shown; block++) {
    const start = block * tile
    const blockScores = scores.slice(start, start + tile)
    const blockMax = Math.max(...blockScores)
    const newMaximum = Math.max(maximum, blockMax)
    const oldRescale = Math.exp(maximum - newMaximum)
    weighted *= oldRescale
    normalizer *= oldRescale
    for (let k = 0; k < blockScores.length; k++) {
      const weight = Math.exp(blockScores[k] - newMaximum)
      normalizer += weight
      weighted += weight * values[start + k]
    }
    maximum = newMaximum
    rows.push(row('Tile ' + (block + 1), start + '–' + (start + blockScores.length - 1), number(blockMax), number(maximum), number(oldRescale), number(normalizer), number(weighted), step >= 2 ? number(weighted / normalizer) : '待归一化'))
  }
  const denseMax = Math.max(...scores)
  const weights = scores.map(score => Math.exp(score - denseMax))
  const dense = weights.reduce((sum, w, i) => sum + w * values[i], 0) / weights.reduce((sum, w) => sum + w, 0)
  const output = shown ? weighted / normalizer : 0
  if (step === 3) rows.push(row('密集参照', '0–' + (tokens - 1), number(denseMax), '—', '—', '—', '—', number(dense)))
  return {
    inputTable:{
      caption:'逐位置输入与中间量：Q='+query+'；指数以当前已合并最大分数 m 为基准。未合并位置不进入分母和带权和，显示值保留六位小数。',
      columns:['块号','键 K','值 V','分数 Q×K','exp(分数−m)','指数×V'],
      rows:scores.map((score,i)=>{
        const weight=i<mergedTokens?Math.exp(score-maximum):null
        return row('位置 '+i,String(Math.floor(i/tile)+1),(score/query).toFixed(6),values[i].toFixed(6),score.toFixed(6),weight===null?'未合并':weight.toFixed(6),weight===null?'未合并':(weight*values[i]).toFixed(6))
      }),
    },
    summary: step === 0 ? '首个 tile 已读入。先找块内最大 logit，作为指数计算基准。'
      : '已经纳入 ' + mergedTokens + ' 个合法 K/V。' + (
        step === 3 ? '现在可与一次性计算整行的结果对照。'
        : shown === tileCount ? '本设置下所有 tiles 已合并，可以用运行分母进行归一化。'
        : '当前输出只针对已合并的历史，尚不是完整答案。下一块可能提高运行最大值，届时会缩放之前所有贡献。'),
    columns: ['K/V 位置', '块最大值', '运行最大值', '历史缩放', '运行分母', '带权和', '当前输出'],
    rows,
    bars: [bar('已合并 K/V (token)', mergedTokens), bar('全部合法 K/V (token)', tokens)],
    metrics: [
      metric('已合并合法 K/V', mergedTokens, 'token'),
      ...(step === 0 ? [metric('首块最大值', firstBlockMax, 'logit')] : [
        metric('当前运行最大值', maximum, 'logit'), metric('当前归一化分母', normalizer, ''), metric('当前带权和', weighted, ''),
      ]),
      ...(step >= 2 ? [metric('当前 attention 输出', output, '')] : []),
      ...(step === 3 ? [metric('与密集结果绝对误差', Math.abs(dense - output), '')] : []),
    ],
    explanation: ['每块都改以新的最大 logit 为基准。分母与带权 V 的旧贡献都需乘 exp(m_old−m_new)，然后再加当前块。', '展开逐位置输入表，对已合并位置的指数列、指数×V列分别求和，就能复算当前分母和带权和；表格有显示舍入。当前输出等于带权和除以分母。', '这是一个固定 query 的单行问题。causal 掩码已在构造可见 K/V 时应用，最后一个 tile 只读取合法位置。'],
    warnings: ['计算使用 JS 双精度。FlashAttention 的实际 IO、并行布局、累加 dtype 和舍入误差需要独立分析。'],
    formula: 'm′=max(m,max(s_tile))；ℓ′=ℓe^(m−m′)+Σe^(s−m′)；u′=ue^(m−m′)+Σe^(s−m′)v；out=u′/ℓ′',
  }
}

export const quantization: Calculator = ({ values, group, bits, outlier }, step) => {
  const weights = Array.from({ length: values }, (_, i) => i === 0 ? outlier : ((i * 37 % 71) - 35) / 32)
  const count = Math.ceil(values / group)
  const range = 2 ** (bits - 1) - 1
  const maxError: number[] = []
  const scales: number[] = []
  const reconstructed: number[][] = []
  const codes:number[][]=[]
  let squaredError = 0
  for (let i = 0; i < count; i++) {
    const original = weights.slice(i * group, (i + 1) * group)
    const ideal = Math.max(...original.map(Math.abs)) / range
    // Use a harmless unit scale when all weights in the group are zero.
    const ulp = ideal ? 2 ** (Math.floor(Math.log2(ideal)) - 10) : 1
    const scale = ideal ? Math.round(ideal / ulp) * ulp : 1
    const quantized = original.map(weight => Math.sign(weight) * Math.min(range, Math.round(Math.abs(weight) / scale)))
    const restored = quantized.map(value => value * scale)
    const errors = restored.map((value, j) => (value - original[j]) ** 2)
    squaredError += errors.reduce((a, b) => a + b, 0)
    maxError.push(Math.sqrt(Math.max(...errors)))
    scales.push(scale)
    reconstructed.push(restored)
    codes.push(quantized)
  }
  const payload = Math.ceil(values * bits / 8)
  const metadata = count * 2
  const original = values * 2
  return {
    summary: step < 2 ? '先用每组的绝对最大值确定尺度。'
      : step < 3 ? '查看首组前六个值还原后的误差，离群值参与同一组的尺度选择。'
      : '计入位打包末尾和每组 FP16 尺度后，共需要 ' + (payload + metadata) + ' B。',
    columns: step === 0 ? ['FP16 示例'] : step === 1 ? ['权重数', '存储后的尺度'] : step === 2 ? ['原权重', '存储尺度 s', '整数码 q', '反量化 s×q', '绝对误差'] : ['尺度', '最大绝对误差'],
    rows: step === 0 ? weights.slice(0, 6).map((weight, i) => row('w' + i, number(weight)))
      : step === 1 ? scales.map((scale, i) => row('组 ' + (i + 1), number(Math.min(group, values - i * group)), String(scale)))
      : step === 2 ? reconstructed[0].slice(0, 6).map((weight, i) => row('w' + i, number(weights[i]),String(scales[0]),String(codes[0][i]),number(weight),number(Math.abs(weight - weights[i]))))
      : scales.map((scale, i) => row('组 ' + (i + 1), String(scale), number(maxError[i]))),
    bars: [bar('原始 FP16 (B)', original), ...(step >= 2 ? [bar('量化载荷 (B)', payload)] : []),
      ...(step === 3 ? [bar('尺度 (B)', metadata), bar('打包合计 (B)', payload + metadata)] : [])],
    metrics: [metric('原始载荷', original, 'B'),
      ...(step >= 1 ? [metric('分组数', count, '组')] : []),
      ...(step >= 2 ? [metric('首组最大误差', maxError[0], '')] : []),
      ...(step === 3 ? [metric('量化载荷字节', payload, 'B'), metric('尺度元数据字节', metadata, 'B'),
        metric('合计字节', payload + metadata, 'B'), metric('全张量 RMSE', Math.sqrt(squaredError / values), '')] : [])],
    explanation: ['所选权重值可由 FP16 表示。组尺度近似舍入至 FP16，再计算有符号整数与反量化值。', '整个向量允许跨组连续位打包，位流在末尾补齐为字节。这里没有零点数据。'],
    warnings: ['真实格式可能要求组、行和 tile 单独对齐，也可能带零点、异常值侧路。权重 RMSE 无法直接预测模型精度、反量化开销或 GPU 加速。'],
    formula: 'q_max=2^(b−1)−1；scale≈max(|w|)/q_max；ŵ=scale×clip(round(w/scale))；storage=ceil(Nb/8)+2ceil(N/g)',
  }
}

export const tensorParallel: Calculator = ({ ranks, payloadMB, bandwidthGB, alphaUs, computeMs }, step) => {
  const bytes = payloadMB * 1e6
  const phaseBytes = bytes * (ranks - 1) / ranks
  const startMs = (ranks - 1) * alphaUs / 1000
  const perPhase = startMs + phaseBytes / (bandwidthGB * 1e6)
  const comm = perPhase * 2
  const slow = computeMs + comm
  const overlapped = Math.max(computeMs, comm)
  const allEvents = [
    ms('给定计算', 0, computeMs, 'decode'),
    ms('Reduce-scatter', computeMs, perPhase, 'collective'),
    ms('All-gather', computeMs + perPhase, perPhase, 'collective'),
  ]
  return {
    summary: ranks === 1 ? '单 rank 没有跨 rank 规约流量。' : '每 rank 向相邻节点发送分块，两个阶段各需 ' + (ranks - 1) + ' 步。',
    events: allEvents.slice(0, step + 1),
    bars: step === 3 ? [bar('不重叠 (ms)', slow), bar('完全重叠下界 (ms)', overlapped)] : undefined,
    metrics: [
      metric('输入激活每 rank', bytes, 'B'),
      ...(step >= 1 ? [metric('单阶段发送字节', phaseBytes, 'B')] : []),
      ...(step >= 2 ? [metric('每 rank 发送字节', phaseBytes * 2, 'B'), metric('总启动步数', 2 * (ranks - 1), '步'), metric('通信模型', comm, 'ms')] : []),
      ...(step === 3 ? [metric('串行端到端', slow, 'ms'), metric('完全重叠下界', overlapped, 'ms')] : []),
    ],
    explanation: ['环上每 rank 共发送 2(p−1) 个大小为 M/p 的块。归约其余 rank 的传入数据同时发生，配合给定单向有效带宽计算。', '若依赖允许完全重叠，较大的计算或通信时长约束总时间；此处也列出完全串行的参考。'],
    warnings: ['公式只适用于均匀理想环及等长分片。NCCL 可能选择不同算法、协议和拓扑，rank 数增多不会自动让计算时间按比例下降。'],
    formula: 'bytes/rank=2(p−1)M/p；t_comm=2(p−1)α+[2(p−1)M/p]/B；max(C,t_comm)≤t_total≤C+t_comm（仅在此理想两项模型）',
  }
}

export const moeRouting: Calculator = ({ tokens, experts, topK, bias, capacityPct }, step) => {
  const k = Math.min(topK, experts)
  const hot = Math.floor(tokens * bias / 100)
  const requested = Array<number>(experts).fill(0)
  const assigned = Array<number>(experts).fill(0)
  const capacity = Math.ceil(tokens * k * capacityPct / (100 * experts))
  const seen = step === 0 ? 0 : step === 1 ? Math.ceil(tokens / 2) : tokens
  for (let token = 0; token < seen; token++) {
    const base = Array.from({ length: k }, (_, choice) => (token * k + choice) % experts)
    const route = token < hot ? [0, ...base.filter(expert => expert !== 0)].slice(0, k) : base
    for (const expert of route) {
      requested[expert]++
      if (requested[expert] <= capacity) assigned[expert]++
    }
  }
  const served = assigned.reduce((a, b) => a + b, 0)
  const overflow = seen * k - served
  return {
    summary: step === 3 ? '专家容量已约束执行分配，热点专家的多余分配进入溢出统计。' : '每个 token 产生 ' + k + ' 条不重复的专家分配。',
    columns: step < 3 ? ['请求分配', '状态'] : ['请求分配', '执行', '溢出'],
    rows: requested.map((count, i) => row('专家 ' + i, number(count), ...(step < 3 ? ['派发队列'] : [number(assigned[i]), number(count - assigned[i])]))),
    bars: requested.map((count, i) => bar('专家 ' + i + (step === 3 ? ' 执行 (分配)' : ' 请求 (分配)'), step === 3 ? assigned[i] : count)),
    metrics: [metric('已派发 token', seen, 'token'), metric('总路由分配', seen * k, '分配'), metric('完整路由需求', tokens * k, '分配'),
      ...(step >= 2 ? [metric('热点专家请求', Math.max(...requested), '分配'), metric('每专家容量', capacity, '分配')] : []),
      ...(step === 3 ? [metric('执行分配', served, '分配'), metric('溢出分配', overflow, '分配')] : [])],
    explanation: ['均匀队列从循环的专家编号取选项，指定比例的 token 则将专家 0 放在首位。', '容量约束下用同一输入顺序接收分配，已经满的专家将后续分配计入溢出。'],
    warnings: ['这里的溢出规则用于演示负载，不等于 DeepSeek 的路由策略。生产引擎可无丢弃、移交次选或通过专家复制分散流量；还需考虑跨设备 all-to-all 和专家 kernel 效率。'],
    formula: 'K_eff=min(K,E)；capacity=ceil(N×K_eff/E×factor)；Σrequested=N×K_eff；Σexecuted+Σoverflow=Σrequested',
  }
}

export const pdTransfer: Calculator = ({ context, layers, heads, headDim, bytes, bandwidthGB, fixedMs, queueMs }, step) => {
  const size = context * kvPerToken(layers, heads, headDim, bytes)
  const data = size / (bandwidthGB * 1e6)
  const transfer = fixedMs + data
  const stages = [ms('固定握手', 0, fixedMs, 'network'), ms('KV 负载传输', fixedMs, data, 'transfer'), ms('Decode 端排队', transfer, queueMs, 'queue')]
  return {
    summary: step === 3 ? '无重叠时，交接路径增加 ' + number(transfer + queueMs) + ' ms。' : '交接只给实际有效 KV 载荷计字节。',
    columns: ['字节或时间', '范围'],
    rows: [row('逻辑 KV', number(size / MiB) + ' MiB', context + ' 个已计算 token')],
    events: stages.slice(0, step),
    metrics: [metric('发送字节', size, 'B'),
      ...(step >= 1 ? [metric('固定开销', fixedMs, 'ms')] : []),
      ...(step >= 2 ? [metric('载荷搬运时间', data, 'ms'), metric('传输时间', transfer, 'ms')] : []),
      ...(step === 3 ? [metric('接收端排队', queueMs, 'ms'), metric('无重叠交接增量', transfer + queueMs, 'ms')] : [])],
    explanation: ['GQA KV 的每 token 成本乘实际有效长度得到逻辑发送量，除以有效带宽后加握手开销。', '假设 Decode 必须等全量 KV 到齐并走完等待后才能消费。'],
    warnings: ['真实协议可能传输 padding 或其他页元数据，分片、重排、NIC 争用、注册内存及分层传输会改变关键路径。'],
    formula: 'payload[B]=2×L×H_kv×D×T×bytes；t_transfer[ms]=t_fixed[ms]+payload[B]/(B_eff[GB/s]×10⁶)；t_handoff=t_transfer+t_decode_queue',
  }
}

export const multimodal: Calculator = ({ width, height, merge, images, text, output, context }, step) => {
  const patch = 16
  const gridWidth = Math.ceil(width / patch)
  const gridHeight = Math.ceil(height / patch)
  const mergedWidth = Math.ceil(gridWidth / merge)
  const mergedHeight = Math.ceil(gridHeight / merge)
  const raw = gridWidth * gridHeight
  const merged = mergedWidth * mergedHeight
  const visual = merged * images
  const input = visual + text
  const total = input + output
  const spare = context - total
  return {
    summary: step === 3 ? (spare < 0 ? '申请窗口超过上限 ' + number(-spare) + ' token。' : '预留输出后剩余 ' + number(spare) + ' token。') : '分别沿宽和高补齐，再计入模型位置。',
    columns: ['宽 × 高或输入数', '位置数'],
    rows: [
      row('每图原始网格', gridWidth + ' × ' + gridHeight, number(raw) + ' patch'),
      ...(step >= 1 ? [row('每图合并后的网格', mergedWidth + ' × ' + mergedHeight, number(merged) + ' token')] : []),
      ...(step >= 2 ? [row('全部图文输入', visual + ' + ' + text, number(input) + ' token')] : []),
      ...(step >= 3 ? [row('输出后总窗口', input + ' + ' + output, number(total) + ' token')] : []),
    ],
    bars: step === 0 ? [bar('原始视觉网格 (patch/图)', raw)] : [
      bar('每图视觉 token (token/图)', merged), ...(step >= 2 ? [bar('图文输入 (token)', input)] : []),
      ...(step === 3 ? [bar('含输出保留 (token)', total), bar('上限 (token)', context)] : []),
    ],
    metrics: [metric('每图原始 patch', raw, 'patch'),
      ...(step >= 1 ? [metric('合并后每图 token', merged, 'token')] : []),
      ...(step >= 2 ? [metric('全部视觉 token', visual, 'token'), metric('图文输入', input, 'token')] : []),
      ...(step === 3 ? [metric('所需窗口 token', total, 'token'), metric('窗口余额', spare, 'token')] : [])],
    explanation: ['教学 patch 固定为 16×16 px。分别在两个轴上补齐，然后对每 m×m 个 patch 合并为一个 token，再乘图数。', '给定文本口径已包括模板和分隔标记。窗口预算要加最大输出，以避免生成中途超窗。'],
    warnings: ['真实模型通常先 resize、裁剪或动态 tiling，也可有时间维和额外 token。请从实际处理器的 grid 或输入 ID 核对数量。'],
    formula: 'V_img=ceil(ceil(W/16)/m)×ceil(ceil(H/16)/m)；window=N_img×V_img+T_text+N_output',
  }
}
