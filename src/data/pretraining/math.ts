function positive(n: number, name: string) {
  if (!Number.isFinite(n) || n <= 0) throw new RangeError(`${name} must be positive`)
}
export function softmax(logits: number[], temperature = 1): number[] {
  positive(temperature, 'temperature')
  if (!logits.length || logits.some(v => !Number.isFinite(v))) throw new RangeError('finite logits required')
  const max = Math.max(...logits)
  const exps = logits.map(v => Math.exp((v - max) / temperature))
  const sum = exps.reduce((a, b) => a + b, 0)
  return exps.map(v => v / sum)
}
export function prediction(logits: number[], target: number) {
  if (!Number.isInteger(target) || target < 0 || target >= logits.length) throw new RangeError('invalid target')
  const probabilities = softmax(logits)
  const max = Math.max(...logits)
  const loss = Math.log(logits.reduce((s,v)=>s+Math.exp(v-max),0))+max-logits[target]
  return { probabilities, loss, gradient: probabilities.map((v, i) => v - Number(i === target)) }
}
export function packing(lengths: number[], size: number) {
  positive(size, 'block size')
  if (!Number.isInteger(size) || lengths.some(l=>!Number.isInteger(l) || l<1 || l>size)) throw new RangeError('invalid document length')
  type Cell = { doc: number; token: number; target: boolean }
  const blocks: (Cell | null)[][] = []
  let row: (Cell | null)[] = []
  for (const [doc, length] of lengths.entries()) {
    if (row.length+length>size) { blocks.push([...row,...Array<null>(size-row.length).fill(null)]); row=[] }
    row.push(...Array.from({length},(_,token)=>({doc,token,target:token>0})))
  }
  if(row.length) blocks.push([...row,...Array<null>(size-row.length).fill(null)])
  const used=lengths.reduce((a,b)=>a+b,0)
  return {blocks,used,validTargets:used-lengths.length,utilization:blocks.length?used/(blocks.length*size):0}
}
export function budget(parametersB: number, tokensB: number, weightBytes: number, activeFraction: number) {
  for(const [name,value] of Object.entries({parametersB,tokensB,weightBytes,activeFraction})) positive(value,name)
  if(activeFraction>1) throw new RangeError('activeFraction must be <= 1')
  const parameters=parametersB*1e9
  return {
    flops:6*parameters*activeFraction*tokensB*1e9,
    weightsGiB:parameters*weightBytes/2**30,
    stateGiB:parameters*16/2**30,
    tokensPerParameter:tokensB/parametersB,
  }
}
export function pipelineBubble(stages: number, microBatches: number) {
  positive(stages,'stages');positive(microBatches,'microBatches')
  return (stages-1)/(microBatches+stages-1)
}
export function communicationBudget(tokensPerRank:number,topK:number,hidden:number,bytesPerElement:number,remoteFraction:number,bandwidthGBs:number) {
  for(const [name,value] of Object.entries({tokensPerRank,topK,hidden,bytesPerElement,bandwidthGBs}))positive(value,name)
  if(!Number.isFinite(remoteFraction)||remoteFraction<0||remoteFraction>1)throw new RangeError('invalid remote fraction')
  const bytes=2*tokensPerRank*topK*hidden*bytesPerElement*remoteFraction
  return {bytes,milliseconds:bytes/(bandwidthGBs*1e9)*1000}
}
export function trainingDays(flops:number,gpus:number,peakTFLOPs:number,utilization:number) {
  for(const [name,value] of Object.entries({flops,gpus,peakTFLOPs,utilization}))positive(value,name)
  if(utilization>1)throw new RangeError('utilization must be <= 1')
  return flops/(gpus*peakTFLOPs*1e12*utilization)/86400
}
export function routeExperts(experts: number, topK: number, skew: number) {
  if(!Number.isInteger(experts)||experts<2||!Number.isInteger(topK)||topK<1||topK>experts) throw new RangeError('invalid experts/topK')
  const counts=Array<number>(experts).fill(0),probs=Array<number>(experts).fill(0)
  const tokens=Array.from({length:16},(_,t)=>{
    const scores=Array.from({length:experts},(_,e)=>Math.sin((t+1)*(e+1)*1.7)+Math.cos(t*.8+e*2)+skew*4*Number(e===0))
    const p=softmax(scores)
    p.forEach((v,e)=>{probs[e]+=v/16})
    const selected=scores.map((_,i)=>i).sort((a,b)=>scores[b]-scores[a]||a-b).slice(0,topK)
    selected.forEach(e=>counts[e]++)
    const z=selected.reduce((s,e)=>s+p[e],0)
    return {experts:selected,gates:selected.map(e=>p[e]/z)}
  })
  const fractions=counts.map(c=>c/(16*topK))
  return {tokens,counts,probabilities:probs,loss:experts*fractions.reduce((s,f,i)=>s+f*probs[i],0)}
}
export function contrastive(temperature: number, mismatch: number) {
  const angles=[.15,1.8,3.5]
  const image=angles.map(a=>[Math.cos(a),Math.sin(a)])
  const text=angles.map((a,i)=>[Math.cos(a+mismatch*(i===1?1.6:.4)),Math.sin(a+mismatch*(i===1?1.6:.4))])
  const scores=image.map(a=>text.map(b=>a[0]*b[0]+a[1]*b[1]))
  const probabilities=scores.map(row=>softmax(row,temperature))
  const columnProbabilities=scores.map((_,j)=>softmax(scores.map(row=>row[j]),temperature))
  const loss=-(probabilities.reduce((s,row,i)=>s+Math.log(Math.max(row[i],1e-300)),0)+columnProbabilities.reduce((s,row,i)=>s+Math.log(Math.max(row[i],1e-300)),0))/6
  return {scores,probabilities,columnProbabilities,loss,image,text}
}
export function modalityBudget(resolution: number, patch: number, seconds: number, fps: number, audioRate: number) {
  for(const [name,value] of Object.entries({resolution,patch,seconds,fps,audioRate})) positive(value,name)
  const imageTokens=Math.ceil(resolution/patch)**2,frames=Math.ceil(seconds*fps)
  return {imageTokens,frames,videoTokens:imageTokens*frames,audioTokens:Math.ceil(seconds*audioRate)}
}
export function trainableModules(stage: string): string[] {
  if(stage==='alignment') return ['connector']
  if(stage==='joint') return ['encoder','connector','language']
  if(stage==='adaptation') return ['connector','language']
  return []
}
export function learningRate(step: number, total: number, warmup: number, peak: number) {
  if(step<=0) return 0
  if(warmup>0&&step<warmup) return peak*step/warmup
  const t=Math.max(0,Math.min(1,(step-warmup)/Math.max(1,total-warmup)))
  return peak*(.1+.9*.5*(1+Math.cos(Math.PI*t)))
}
export function csvCell(value: string): string {
  const safe=/^[\s]*[=+@-]/.test(value)?`'${value}`:value
  return `"${safe.replaceAll('"','""')}"`
}
/** Normalize an explicitly stated scalar. Component accounting stays with the caller. */
export function parameterBillions(value: string): number|null {
  const match=value.match(/^\s*(?:(?:每\s*token\s*)?激活\s*)?(?:约\s*)?([\d,]+(?:\.\d+)?)\s*([BMT])(?=$|\s|[（(/，,；;。]|可训练参数|总参数)/i)
  if(!match)return null
  if(/^\s*(?:\/|\+|或|到|~|–)\s*[\d,.]+\s*[BMT]/i.test(value.slice(match[0].length)))return null
  const amount=Number(match[1].replaceAll(',',''))
  return Number.isFinite(amount)?amount*({B:1,M:.001,T:1000}[match[2].toUpperCase()]??1):null
}
export function comparable(a: {name:string;unit:string;stage:string;protocol:string},b: {name:string;unit:string;stage:string;protocol:string}) {
  return a.name===b.name&&a.unit===b.unit&&a.stage===b.stage&&a.protocol===b.protocol
}
export type TopicMode='engineering'|'learn'|'compare'|'extraction'|'labs'|'checklist'|'sources'
export function parseTopicState(params: URLSearchParams,chapters:string[],modelIds:string[]) {
  const modes:TopicMode[]=['engineering','learn','compare','extraction','labs','checklist','sources']
  const levels=['beginner','advanced','engineering'] as const
  const rawMode=params.get('mode') as TopicMode,rawLevel=params.get('level') as typeof levels[number]
  return {
    mode:modes.includes(rawMode)?rawMode:((params.has('chapter')||params.has('mode'))?'learn':'engineering') as TopicMode,
    level:levels.includes(rawLevel)?rawLevel:'beginner' as typeof levels[number],
    chapter:chapters.includes(params.get('chapter')??'')?params.get('chapter')!:chapters[0],
    models:[...new Set((params.get('models')??'').split(','))].filter(id=>modelIds.includes(id)).slice(0,4),
  }
}
