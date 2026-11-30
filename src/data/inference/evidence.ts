import locations from './evidence-locations.json' with { type: 'json' }
import type { EvidenceRef } from './types'

const byLocator=new Map(locations.map(location=>[`${location.sourceId}|${location.locator}`,location]))
export function resolveEvidence(ref: EvidenceRef): EvidenceRef & {quote?:string} {
  if(ref.page!==undefined)return ref
  const location=byLocator.get(`${ref.sourceId}|${ref.locator}`)
  return location?{...ref,page:location.page,quote:location.quote}:ref
}
