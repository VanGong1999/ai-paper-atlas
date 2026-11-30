import type { CoreDefinition, CoreInput } from './types.ts'

/** One normalized clock; the last global phase always lands on the last local step. */
export function comparisonFrame(frame:number, clockLength:number, stepCount:number) {
  return Math.round(Math.max(0, Math.min(1, frame/Math.max(1,clockLength-1)))*Math.max(0,stepCount-1))
}
export function sharedTokenMatrix(count:number, width=4, first=.8):number[][] {
  return Array.from({length:Math.max(1,Math.min(8,Math.round(count)))},(_,i)=>Array.from({length:width},(_,j)=>i===0&&j===0?first:Math.round(Math.sin((i+1)*(j+2)*.71)*100)/100))
}
export function comparisonInputs(definition:Pick<CoreDefinition,'parameters'>, shared:CoreInput):CoreInput {
  return Object.fromEntries(definition.parameters.map(p=>[p.key,shared[p.key]??p.initial]))
}
/** Dense decoder approximation: QKVO=4d², FFN=8d² per block; a multiply-add is two FLOPs. */
export function networkComparison({layers,width,tokens}:{layers:number;width:number;tokens:number}) {
  const blockParameters=12*layers*width*width
  return {blockParameters,flops:2*tokens*blockParameters+4*layers*tokens*tokens*width,tokenLayers:tokens*layers}
}

/** Normalize the three head-map encodings used by mechanism results to g(h), in query-head order. */
export function headMapGroups(values:number[][]):number[]{
  if(!values.length)return []
  if(values.length===1)return [...values[0]]
  if(values.every(row=>row.length===1))return values.map(row=>row[0])
  if(values.every(row=>row.length===2)&&new Set(values.map(row=>row[0])).size===values.length){
    const pairs=[...values].sort((a,b)=>a[0]-b[0])
    if(pairs.every((row,i)=>row[0]===i))return pairs.map(row=>row[1])
  }
  return []
}
/** Decode supplies only the newest Query; square attention supplies all Query rows. */
export function maskQueryLabels(tokens:string[],rowCount:number):string[]{
  return tokens.slice(Math.max(0,tokens.length-rowCount))
}
type RoutingFlags={selection:boolean;execution:boolean;aggregation:boolean}
/** Zero-based semantic stages from the stable catalog. Engine activity is an additional gate. */
export function routingStageState(id:string,frame:number,engine:RoutingFlags):RoutingFlags{
  const stages:Record<string,[number,number,number]>={A10:[2,3,3],B07:[2,Infinity,3],B08:[1,Infinity,3],B09:[1,Infinity,3],B11:[1,2,2],B12:[3,3,3]}
  const [selection,execution,aggregation]=stages[id]??[1,2,3]
  return {selection:frame>=selection&&engine.selection,execution:frame>=execution&&engine.execution,aggregation:frame>=aggregation&&engine.aggregation}
}
/** Full-length weights are indexed by candidate id; short vectors are aligned to selected rank. */
export function routingCandidateWeight(result:{scores?:number[];selected?:number[];weights?:number[]},candidate:number):number|undefined{
  const {scores,selected,weights}=result
  if(!weights)return undefined
  if(scores&&weights.length===scores.length)return weights[candidate]
  if(selected&&weights.length===selected.length){const rank=selected.indexOf(candidate);return rank<0?0:weights[rank]}
  return undefined
}
