import type { BenchmarkRequest, BenchmarkRun, Level, Mode } from './types'

const modes: Mode[] = ['learn','systems','labs','practice','sources','reference']
const levels: Level[] = ['beginner','principles','engineering']
export function parseState(params: URLSearchParams, chapters: string[], labs: string[]) {
  const mode = params.get('mode') as Mode, level = params.get('level') as Level
  const chapter = params.get('chapter') ?? '', lab = params.get('lab') ?? ''
  const practice = params.get('practice') ?? ''
  return {
    mode: modes.includes(mode) ? mode : 'learn' as Mode,
    chapter: chapters.includes(chapter) ? chapter : chapters[0],
    level: levels.includes(level) ? level : 'beginner' as Level,
    lab: labs.includes(lab) ? lab : labs[0],
    practice: ['cpu','single','distributed','design'].includes(practice) ? practice : 'cpu',
  }
}
export function parseReadProgress(raw: string | null, ids: string[]): string[] {
  try {
    const value: unknown = JSON.parse(raw ?? '[]')
    return Array.isArray(value) ? [...new Set(value.filter((x): x is string => typeof x === 'string' && ids.includes(x)))] : []
  } catch { return [] }
}

function record(v: unknown, field: string): Record<string, unknown> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error(`${field}: expected object`)
  return v as Record<string, unknown>
}
function text(v: unknown, field: string) {
  if (typeof v !== 'string' || !v.trim() || v.length > 2000) throw new Error(`${field}: nonempty text required`)
}
function finite(v: unknown, field: string, integer = false, min = 0) {
  if (typeof v !== 'number' || !Number.isFinite(v) || v < min) throw new Error(`${field}: finite value >= ${min} required`)
  if (integer && !Number.isInteger(v)) throw new Error(`${field}: integer required`)
  return v
}
export function validateBenchmark(value: unknown): BenchmarkRun {
  const run = record(value, 'run')
  if (run.schemaVersion !== 1) throw new Error('schemaVersion must be 1')
  if (typeof run.kind!=='string' || !['teaching','measured'].includes(run.kind)) throw new Error('kind: teaching or measured required')
  for (const field of ['label','model','modelRevision','framework','frameworkVersion','hardware','dtype','startedAt']) text(run[field], field)
  if (!Number.isFinite(Date.parse(String(run.startedAt)))) throw new Error('startedAt: ISO date required')
  for (const field of ['inputTokens','outputTokens','warmups']) finite(run[field],field,true)
  finite(run.concurrency,'concurrency',true,1)
  if (run.requestRate !== null) finite(run.requestRate,'requestRate',false,Number.MIN_VALUE)
  if (typeof run.cache!=='string' || !['cold','warm'].includes(run.cache)) throw new Error('cache: cold or warm required')
  if (!Array.isArray(run.requests) || !run.requests.length || run.requests.length > 100000) throw new Error('requests: 1–100000 records required')
  const ids = new Set<string>()
  for (const [index,value] of run.requests.entries()) {
    const row=record(value,`requests[${index}]`)
    text(row.id,'request.id')
    if (ids.has(String(row.id))) throw new Error('request.id: duplicate')
    ids.add(String(row.id))
    const start=finite(row.sentMs,'sentMs'), end=finite(row.endMs,'endMs')
    if (end<start) throw new Error('request time: end precedes send')
    if (typeof row.status!=='string' || !['ok','failed','cancelled'].includes(row.status)) throw new Error('request status invalid')
    const tokens=finite(row.outputTokens,'outputTokens',true)
    if (row.firstMs !== null) {
      const first=finite(row.firstMs,'firstMs')
      if (first<start || first>end) throw new Error('request time: first response outside interval')
    }
    if (row.status==='ok' && tokens>0 && row.firstMs===null) throw new Error('request time: successful token output needs firstMs')
    if (row.lastOutputMs !== undefined) {
      const last=finite(row.lastOutputMs,'lastOutputMs')
      if(last<start || last>end || (row.firstMs!==null && last<Number(row.firstMs))) throw new Error('request time: last output outside interval')
    }
    if(row.scheduledMs !== undefined && finite(row.scheduledMs,'scheduledMs')>start) throw new Error('request time: offered arrival follows actual send')
    if (row.chunkTimesMs !== undefined) {
      if (!Array.isArray(row.chunkTimesMs)) throw new Error('chunkTimesMs: array required')
      let previous=start
      for (const v of row.chunkTimesMs) {
        const time=finite(v,'chunk time')
        if (time<previous || time>end || (row.firstMs!==null&&time<Number(row.firstMs))) throw new Error('chunk time: invalid order')
        previous=time
      }
    }
  }
  return run as unknown as BenchmarkRun
}
function csv(value: unknown): string {
  let s = String(value ?? '')
  if (/^[\s]*[=+@-]/.test(s)) s = `'${s}`
  return `"${s.replaceAll('"','""')}"`
}
function tpot(r: BenchmarkRequest): number|null {
  const last=r.lastOutputMs??r.chunkTimesMs?.at(-1)
  return r.status==='ok'&&r.firstMs!==null&&r.outputTokens>1&&last!==undefined?(last-r.firstMs)/(r.outputTokens-1):null
}
export function benchmarkCsv(run: BenchmarkRun): string {
  const rows: unknown[][] = [['label','kind','model','framework','request_id','status','scheduled_ms','sent_ms','first_ms','last_output_ms','end_ms','output_tokens','ttft_ms','tpot_ms']]
  for (const r of run.requests) rows.push([run.label,run.kind,run.model,run.framework,r.id,r.status,r.scheduledMs,r.sentMs,r.firstMs,r.lastOutputMs??r.chunkTimesMs?.at(-1),r.endMs,r.outputTokens,r.status==='ok' && r.firstMs!==null?r.firstMs-r.sentMs:null,tpot(r)])
  return rows.map(row=>row.map(csv).join(',')).join('\r\n')
}
export function summarizeBenchmark(run: BenchmarkRun) {
  const ok=run.requests.filter(r=>r.status==='ok')
  const quantile=(a:number[],q:number)=>{
    if(!a.length)return null
    return [...a].sort((a,b)=>a-b)[Math.max(0,Math.ceil(a.length*q)-1)]
  }
  const ttft=ok.flatMap(r=>r.firstMs===null?[]:[r.firstMs-r.sentMs])
  const tpotValues=ok.flatMap(r=>{const value=tpot(r);return value===null?[]:[value]})
  const duration=run.requests.reduce((max,r)=>Math.max(max,r.endMs),0)-run.requests.reduce((min,r)=>Math.min(min,r.sentMs),Infinity)
  return {total:run.requests.length,ok:ok.length,failed:run.requests.filter(r=>r.status==='failed').length,cancelled:run.requests.filter(r=>r.status==='cancelled').length,ttftP50:quantile(ttft,.5),ttftP95:quantile(ttft,.95),tpotP50:quantile(tpotValues,.5),tokensPerSecond:duration>0?ok.reduce((n,r)=>n+r.outputTokens,0)*1000/duration:null}
}
