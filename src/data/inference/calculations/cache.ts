import { bar, kvPerToken, metric, MiB, number, row } from './common.ts'
import type { Calculator } from './common.ts'

export const kvBudget: Calculator = ({ layers, heads, headDim, longTokens, shortTokens, blockTokens, bytes }, step) => {
  const perToken = kvPerToken(layers, heads, headDim, bytes)
  const lengths = [longTokens, shortTokens]
  const pages = lengths.map(length => Math.ceil(length / blockTokens))
  const totalPages = pages[0] + pages[1]
  const totalTokens = longTokens + shortTokens
  const slots = totalPages * blockTokens
  const logicalMiB = perToken * totalTokens / MiB
  const physicalMiB = perToken * slots / MiB
  const metadata = 8 * totalPages
  return {
    summary: step < 2 ? '先处理每个真实 token 的逻辑 K 和 V。' : '每条请求独立分配页，页尾的空槽仍占物理容量。元数据另外结算。',
    columns: step < 2 ? ['逻辑 token', '逻辑 MiB'] : ['逻辑 token', '页数', '空槽', '物理 MiB'],
    rows: step === 0 ? [row('每 token', '1', number(perToken / MiB))]
      : lengths.map((length, i) => row('请求 ' + (i === 0 ? 'A' : 'B'), number(length),
        ...(step < 2 ? [number(perToken * length / MiB)] : [number(pages[i]), number(pages[i] * blockTokens - length), number(perToken * pages[i] * blockTokens / MiB)]))),
    bars: [
      bar('逻辑 KV (MiB)', step < 1 ? perToken / MiB : logicalMiB),
      ...(step >= 2 ? [bar('已分配槽位 (MiB)', physicalMiB)] : []),
      ...(step === 3 ? [bar('页尾空槽 (MiB)', (slots - totalTokens) * perToken / MiB)] : []),
    ],
    metrics: [
      metric('每 token 字节', perToken, 'B'),
      ...(step >= 1 ? [metric('逻辑载荷', logicalMiB, 'MiB')] : []),
      ...(step >= 2 ? [metric('物理槽位', physicalMiB, 'MiB'), metric('空槽', slots - totalTokens, 'token')] : []),
      ...(step === 3 ? [metric('表项元数据', metadata, 'B'), metric('载荷和表项合计', (physicalMiB * MiB + metadata) / MiB, 'MiB')] : []),
    ],
    explanation: ['先乘每个 token 的 K/V 载荷，再对各请求页数量分别取整。页尾、逻辑业务载荷和页表大小是不同的容量项。', '页表简化为每个物理映射 8 B，当前样例不做跨请求共享。'],
    warnings: ['未计模型权重、激活、临时 workspace、缓存索引和真实分配器开销。TP 的 KV 分片或复制、量化尺度及共享会改变物理大小。'],
    formula: 'b_token=2×L×H_kv×D×b；logical=b_token×ΣT_i；physical=b_token×B×Σceil(T_i/B)；table=8×Σceil(T_i/B)',
  }
}

export const attentionLayout: Calculator = ({ qHeads, kvHeads, headDim, layers, latent, rope, context }, step) => {
  let actualHeads = Math.min(qHeads, kvHeads)
  while (qHeads % actualHeads !== 0) actualHeads--
  const structures = [
    { name: 'MHA', shape: '逐头 K/V × ' + qHeads + ' 头', bytes: kvPerToken(layers, qHeads, headDim, 2) },
    { name: 'GQA', shape: '逐头 K/V × ' + actualHeads + ' 头', bytes: kvPerToken(layers, actualHeads, headDim, 2) },
    { name: 'MLA', shape: 'KV latent ' + latent + ' + RoPE key ' + rope, bytes: layers * (latent + rope) * 2 },
  ].slice(0, step + 1)
  return {
    summary: step < 2 ? '按头数核算 K 与 V；GQA 的每个 KV 头服务一个 Q 组。' : 'MLA 缓存联合 latent 与解耦 RoPE key 的各一份载荷。',
    columns: ['每层、每 token 的布局', 'B/token', '总 MiB'],
    rows: structures.map(layout => row(layout.name, layout.shape, number(layout.bytes), number(layout.bytes * context / MiB))),
    bars: structures.map(layout => bar(layout.name + ' 全上下文 (MiB)', layout.bytes * context / MiB)),
    metrics: [...structures.map(layout => metric(layout.name + ' 字节 / token', layout.bytes, 'B/token')),
      ...(step >= 1 ? [metric('每个 KV 头服务 Q 头', qHeads / actualHeads, '头')] : [])],
    explanation: ['所有元素按 2 B，三种布局对同一上下文长度与层数比较。GQA 选能整除 Q 头的最大允许 KV 头数。', 'MLA 的联合 latent 和位置 key 分别保存一次，计算不沿用 GQA 的双张量乘头数公式。'],
    warnings: ['本模型只展示采用压缩 MLA KV 的缓存载荷；展开后的缓存、分片/复制、内核算子、数值行为与吞吐需要另估。'],
    formula: 'MHA/GQA=2×L×H_kv×D×2 B/token；MLA=L×(D_latent+D_rope)×2 B/token；total=T×bytes_per_token',
  }
}

export const paging: Calculator = ({ capacity, blockTokens, prefixTokens, appendTokens }, step) => {
  const filled = new Map<number, number>()
  const aPages: number[] = []
  const bPages: number[] = []
  const allocate = (tokens: number) => {
    const id = Array.from({ length: capacity }, (_, index) => index + 1).find(candidate => !filled.has(candidate))!
    filled.set(id, tokens)
    return id
  }
  const references = (pageId: number) =>
    Number(aPages.includes(pageId)) + Number(bPages.includes(pageId))
  const releaseUnreferenced = () => {
    for (const id of filled.keys()) {
      if (!references(id)) filled.delete(id)
    }
  }
  const trace: string[] = []
  const initialPages = Math.ceil(prefixTokens / blockTokens)
  let cow = 0
  let appended = 0
  let copied = 0
  let status = 'A 已写入前缀。'
  if (initialPages > capacity) {
    status = '前缀所需的页超过容量，整次写入未提交。'
    trace.push(status)
    if (step >= 1) trace.push('B 没有可继承的块表。')
    if (step >= 2) trace.push('B 无法追加到尚未创建的前缀。')
    if (step >= 3) trace.push('A 没有可归还的页。')
    if (step >= 4) trace.push('B 没有可归还的页。')
  } else {
    for (let cursor = 0; cursor < prefixTokens; cursor += blockTokens) {
      aPages.push(allocate(Math.min(blockTokens, prefixTokens - cursor)))
    }
    trace.push('A 分配 ' + initialPages + ' 个物理页。')
    if (step >= 1) {
      bPages.push(...aPages)
      status = 'B 共享 A 的物理页，各页引用数加一。'
      trace.push(status)
    }
    if (step >= 2) {
      const tail = bPages.at(-1)!
      const tailCount = filled.get(tail)!
      const inTail = Math.min(appendTokens, blockTokens - tailCount)
      const newPages = Math.ceil((appendTokens - inTail) / blockTokens)
      if (filled.size + Number(inTail > 0) + newPages <= capacity) {
        if (inTail > 0) {
          bPages[bPages.length - 1] = allocate(tailCount + inTail)
          cow++
          copied = tailCount
        }
        for (let cursor = inTail; cursor < appendTokens; cursor += blockTokens) {
          bPages.push(allocate(Math.min(blockTokens, appendTokens - cursor)))
        }
        appended = appendTokens
        status = 'B 追加 ' + appended + ' 个 token，额外申请 ' + (newPages + cow) + ' 页。'
      } else {
        status = '容量不足，B 的写入未提交，旧页与引用保持。'
      }
      trace.push(status)
    }
    if (step >= 3) {
      aPages.length = 0
      releaseUnreferenced()
      status = 'A 已完成，只归还引用数归零的页。'
      trace.push(status)
    }
    if (step >= 4) {
      bPages.length = 0
      releaseUnreferenced()
      status = 'B 已完成，所有页均已空闲。'
      trace.push(status)
    }
  }
  return {
    summary: status,
    columns: ['使用者', '已写入 / 槽位', '引用计数'],
    rows: [
      ...Array.from({ length: capacity }, (_, index) => {
        const id = index + 1
        const users = [aPages.includes(id) ? 'A' : '', bPages.includes(id) ? 'B' : ''].filter(Boolean)
        return row('页 ' + id, users.join(' + ') || '空闲', (filled.get(id) ?? 0) + ' / ' + blockTokens, String(references(id)))
      }),
      row('请求 A', aPages.join(' → ') || '—', '块表', '—'),
      row('请求 B', bPages.join(' → ') || '—', '块表', '—'),
      row('最近操作', trace.at(-1)!, '—', '—'),
    ],
    bars: [bar('已占物理页 (页)', filled.size), bar('空闲物理页 (页)', capacity - filled.size)],
    metrics: [
      metric('已占物理页', filled.size, '页'), metric('空闲物理页', capacity - filled.size, '页'),
      metric('引用计数总和', aPages.length + bPages.length, '引用'),
      metric('COW 次数', cow, '次'), metric('复制历史 token', copied, 'token'), metric('追加成功 token', appended, 'token'),
    ],
    explanation: [...trace, '尾页满时可直接新增后继页。未满的共享尾页必须先复制已有 token，B 再写到自己的页。'],
    warnings: ['这里在一次 append 前预检全部新页。真实服务的块缓存驱逐、逐 token 分配或写入策略会改变容量不足的处理。'],
    formula: 'occupied + free = pool_capacity；Σref = len(A.block_table)+len(B.block_table)；只有 ref=0 的页可归还',
  }
}

export const prefixCache: Calculator = ({ commonTokens, branchA, branchB, splitTokens, sameNamespace, capacity }, step) => {
  const a = commonTokens + branchA
  const b = commonTokens + branchB
  const initialA = Math.min(a, capacity)
  const bHit = sameNamespace ? Math.min(initialA, commonTokens) : 0
  const budgetB = Math.min(b, capacity)
  const bShared = sameNamespace ? Math.min(commonTokens, budgetB) : 0
  const budgetA = sameNamespace ? bShared + (budgetB >= commonTokens ? Math.min(branchA, capacity - budgetB) : 0)
    : Math.min(a, capacity - budgetB)
  const actualCommon = sameNamespace ? Math.min(commonTokens, budgetA, budgetB) : 0
  const resident = step < 3 ? (step < 2 ? initialA : a + b - (sameNamespace ? commonTokens : 0)) : budgetA + budgetB - actualCommon
  const cDepth = Math.min(splitTokens, commonTokens, a)
  const cHit = Math.min(cDepth, budgetA)
  const scope = sameNamespace ? '与 A 共用 namespace' : '隔离 namespace B'
  const bPath = sameNamespace ? branchB : b
  const rows = step < 2 ? [row('ROOT → A', number(initialA), '原始压缩边，namespace A')]
    : [
      ...(sameNamespace ? [row('ROOT → 分叉', number(step === 3 ? actualCommon : commonTokens), '共同 token')] : []),
      row(sameNamespace ? '分叉 → A' : 'ROOT → A', number(step === 3 ? budgetA - actualCommon : sameNamespace ? branchA : a), '旧路径'),
      row(sameNamespace ? '分叉 → B' : 'ROOT → B', number(step === 3 ? budgetB - actualCommon : bPath), scope),
    ]
  if (step === 1) rows.push(row('B 查询', number(bHit), '连续读取后停止'))
  if (step === 3) rows.push(row('C 查询 (namespace A)', number(cHit), 'C 在共同词元或缺失页的位置停止'))
  return {
    summary: step === 0 ? '从根分配 A 的单条压缩边。'
      : step === 1 ? 'B 复用 ' + bHit + ' 个连续位置，剩余 ' + (b - bHit) + ' 个位置需要 prefill。'
      : step === 2 ? '拟插入 B 的新边，若超出物理预算，下一步会淘汰旧路径。'
      : '最终驻留 ' + resident + ' / ' + capacity + ' 个 token 槽，C 可复用 ' + cHit + ' 个连续位置。',
    columns: ['边或匹配长度 (token)', '语义'],
    rows,
    bars: [bar(step === 2 ? '计划占用 (token)' : '驻留占用 (token)', resident), bar('物理预算 (token)', capacity), ...(step >= 1 ? [bar('B 查询命中 (token)', bHit)] : []),
      ...(step === 3 ? [bar('C 查询命中 (token)', cHit)] : [])],
    metrics: [metric('缓存占用', resident, 'token'),
      ...(step >= 1 ? [metric('连续命中', bHit, 'token', 'B 对初始缓存的查询'), metric('B 重算量', b - bHit, 'token')] : []),
      ...(step === 3 ? [metric('C 连续命中', cHit, 'token'), metric('C 首个不再复用的位置', cHit + 1, '位置')] : [])],
    explanation: ['B 只能复用相同 namespace 内从根开始的已驻留位置。命名空间包括会改变 KV 的模型修订、有效 token/多模态输入和隔离策略。', '教学容量规则优先保留 B，再将剩余槽位交给 A。相同命名空间时两条路径共同部分只占一次。'],
    warnings: ['此 toy radix 以 token 为分配单位并支持保留链的连续部分。引擎可能按完整块复用，依据引用、优先级或 LRU 淘汰。'],
    formula: 'hit_B = same_namespace ? min(common, resident_A) : 0；recomputed_B = T_B−hit_B；shared resident bytes count only once',
  }
}
