import {coreById} from '../core/catalog.ts'
import {coreTeaching} from '../core/teaching.ts'
import {computeCore} from '../core/compute.ts'
import {foundationExtensions} from './foundation/index.ts'
import {systemExtensions} from './systems/index.ts'
import {technologies,technologyById} from './checklist.ts'
import type {CoreInput} from '../core/types.ts'
import type {ExplorerContext} from './types.ts'
import type {ExplorerExtension} from './types.ts'
export const explorerExtensions=[...foundationExtensions,...systemExtensions]
export const extensionById:Record<string,ExplorerExtension>=Object.fromEntries(explorerExtensions.map(x=>[x.definition.id,x]))
export function technologyRuntime(id:string):ExplorerExtension{
 const t=technologyById[id]??technologies[0]
 if(t.coreId){const coreId=t.coreId;return {definition:coreById[coreId],teaching:coreTeaching[coreId],compute:(v,f,c)=>computeCore(coreId,v,f,c)}}
 const extension=extensionById[t.id];if(!extension)throw new Error(`Missing implementation: ${t.id}`)
 return extension
}
export const coreTechnologyId=(coreId:string)=>technologies.find(t=>t.coreId===coreId)?.id
export const mechanismDefinition=(id:string)=>coreById[id]??extensionById[id]?.definition
export const mechanismCompute=(id:string,values:CoreInput={},frame=0,context?:ExplorerContext)=>extensionById[id]?extensionById[id].compute(values,frame,context):computeCore(id,values,frame,context)
