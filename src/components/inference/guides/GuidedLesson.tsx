import { TokenJourney } from './TokenJourney'
import { SchedulerJourney } from './SchedulerJourney'
import { RingJourney } from './RingJourney'

export function GuidedLesson({chapter}:{chapter:string}) {
  if(['prefill-decode','kv-cache'].includes(chapter))return <TokenJourney/>
  if(['batching','chunked-prefill','scheduling'].includes(chapter))return <SchedulerJourney/>
  if(['parallelism','communication'].includes(chapter))return <RingJourney/>
  return null
}
