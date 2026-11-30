import type { CoreDefinition, CoreInput, CoreContext, CoreResult } from '../core/types.ts'
import type { CoreTeaching } from '../core/teaching-types.ts'
export type ExplorerContext=CoreContext&{text?:string;q?:number[][];k?:number[][];v?:number[][]}
export type ExplorerExtension={definition:CoreDefinition;teaching:CoreTeaching;compute:(values:CoreInput,frame:number,context?:ExplorerContext)=>CoreResult}
