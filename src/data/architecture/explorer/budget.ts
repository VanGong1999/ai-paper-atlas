export type ExplorerBudgetInput={mode:'kv'|'mla'|'state';sharedKV?:boolean;layers:number;context:number;batch:number;heads:number;keyDim:number;valueDim:number;latent:number;positionDim:number;bytes:number;window:number;parametersBillions:number;weightBits:number}
export function estimateExplorerBudget(v:ExplorerBudgetInput){
 for(const [key,value] of Object.entries(v))if(typeof value==='number'&&(!Number.isFinite(value)||value<0))throw new Error(`Invalid budget field ${key}`)
 const retained=v.window>0?Math.min(v.context,v.window):v.context,perLayer=v.mode==='state'?v.heads*v.keyDim*v.valueDim*v.bytes:v.mode==='mla'?retained*(v.latent+v.positionDim)*v.bytes:retained*v.heads*(v.keyDim+(v.sharedKV?0:v.valueDim))*v.bytes
 return {retained,payload:perLayer*v.layers*v.batch,weights:v.parametersBillions>0?v.parametersBillions*1e9*v.weightBits/8:undefined,historyDependent:v.mode!=='state'}
}
export function budgetConfigDefaults(raw:Record<string,unknown>){
 const c=(raw.text_config??raw) as Record<string,unknown>,n=(keys:string[],fallback:number)=>{for(const k of keys)if(typeof c[k]==='number'&&Number.isFinite(c[k])&&Number(c[k])>0)return Number(c[k]);return fallback},qHeads=n(['num_attention_heads','n_head','num_heads'],8),width=n(['hidden_size','n_embd','d_model'],qHeads*128),dim=n(['head_dim','d_kv'],width/qHeads)
 return {layers:n(['num_hidden_layers','n_layer','num_layers'],32),heads:n(['num_key_value_heads','multi_query_group_num'],qHeads),keyDim:dim,valueDim:n(['v_head_dim'],dim),latent:n(['kv_lora_rank'],512),positionDim:n(['qk_rope_head_dim'],64),window:n(['sliding_window'],0)}
}
