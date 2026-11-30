import { labs } from './labs.ts'
import { attentionLayout, kvBudget, paging, prefixCache } from './calculations/cache.ts'
import { attentionTiles, moeRouting, multimodal, pdTransfer, quantization, tensorParallel } from './calculations/compute.ts'
import { batching, chunkedPrefill, fairness, speculation } from './calculations/scheduling.ts'
import { lifecycle, metrics, roofline, sloCapacity } from './calculations/service.ts'
import type { Calculator } from './calculations/common.ts'
import type { LabId, LabResult } from './types.ts'

const calculators: Record<LabId, Calculator> = {
  lifecycle,
  metrics,
  roofline,
  'kv-budget': kvBudget,
  'attention-layout': attentionLayout,
  paging,
  'prefix-cache': prefixCache,
  'attention-tiles': attentionTiles,
  quantization,
  batching,
  'chunked-prefill': chunkedPrefill,
  fairness,
  speculation,
  'tensor-parallel': tensorParallel,
  'moe-routing': moeRouting,
  'pd-transfer': pdTransfer,
  multimodal,
  'slo-capacity': sloCapacity,
}

export function calculateLab(id: LabId, params: Record<string, number>, step = 0, options?:{tileByTile?:boolean}): LabResult {
  const lab = labs.find(entry => entry.id === id)
  if (!lab) throw new RangeError('Unknown lab: ' + id)

  const inputs = Object.fromEntries(lab.parameters.map(parameter => {
    const supplied = params[parameter.key]
    const raw = Number.isFinite(supplied) ? supplied : parameter.initial
    const bounded = Math.max(parameter.min, Math.min(parameter.max, raw))
    return [parameter.key, Number.isInteger(parameter.step) ? Math.round(bounded) : bounded]
  }))
  if(id==='attention-tiles'&&options?.tileByTile){
    const blocks=Math.ceil(inputs.tokens/inputs.tile)
    const frame=Math.min(blocks+1,Math.max(0,Math.floor(step||0)))
    return attentionTiles({...inputs,mergedTiles:Math.min(frame,blocks)},frame===0?0:frame>blocks?3:2)
  }
  const index = Math.min(lab.steps.length - 1, Math.max(0, Math.floor(step || 0)))
  return calculators[id](inputs, index)
}
