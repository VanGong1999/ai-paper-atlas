import type { ExplorerExtension } from '../types.ts'
import { foundationDefinitions } from './catalog.ts'
import { computeFoundation } from './compute.ts'
import { foundationTeaching } from './lessons.ts'
export const foundationExtensions:ExplorerExtension[]=foundationDefinitions.map(definition=>({definition,teaching:foundationTeaching[definition.id],compute:(values,frame,context)=>computeFoundation(definition,values,frame,context)}))
