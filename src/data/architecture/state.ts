import {technologyById} from './explorer/checklist.ts'
import { validCoreId } from './core/navigation.ts'
import { models } from './models.ts'
import { concepts } from './concepts.ts'
import { labs } from './labs.ts'
export const architectureModes=['architecture','learn','components','comparison','labs','compare','sources','explorer','zoo'] as const
export type ArchitectureMode=typeof architectureModes[number]
export function parseArchitectureState(p:URLSearchParams){return {technology:technologyById[p.get('tech')??'']?p.get('tech')!:'TF01',entry:p.get('entry')??'gpt2',section:p.get('section')??'overview',center:['all','operators','inference','gpu'].includes(p.get('center')??'')?p.get('center')!:'all',core:validCoreId(p.get('core'))?p.get('core')!:'A02',mode:architectureModes.includes(p.get('mode') as ArchitectureMode)?p.get('mode') as ArchitectureMode:'architecture',model:models.some(m=>m.id===p.get('model'))?p.get('model')!:'gpt2',lab:labs.some(l=>l.id===p.get('lab'))?p.get('lab')!:'pipeline',concept:Object.hasOwn(concepts,p.get('concept')??'')?p.get('concept')!:'transformer'}}
export function parseLearned(raw:string|null):string[]{try{const v=JSON.parse(raw??'[]');return Array.isArray(v)?[...new Set(v.filter((x:unknown):x is string=>typeof x==='string'&&Object.hasOwn(concepts,x)))]:[]}catch{return []}}
