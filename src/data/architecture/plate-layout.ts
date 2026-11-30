import { layerKinds } from './models.ts'
import type { LayerKind, Model } from './types.ts'

export type PlateVariant = {key:string;kind:LayerKind;indices:number[]}
const positive = (c:Record<string,unknown>,keys:string[]) => {
 for(const key of keys) { const value=c[key]; if(typeof value==='number'&&value>0)return value }
 return undefined
}
/** Group equal operators without losing their positions in the real layer sequence. */
export function plateLayout(model:Model) {
 const layers=layerKinds(model).map((original,index)=>{
  const kind=model.id==='kimi-linear'&&original.attention==='mla'&&model.config.mla_use_nope?{...original,nope:true}:original
  return {index,kind,key:[kind.standalone?'block':'layer',kind.attention,kind.ffn,kind.nope?'nope':'position'].join(':')}
 })
 const variants:PlateVariant[]=[]
 for(const layer of layers) {
  let group=variants.find(v=>v.key===layer.key)
  if(!group){group={key:layer.key,kind:layer.kind,indices:[]};variants.push(group)}
  group.indices.push(layer.index)
 }
 const c=model.config
 const transcription:Record<string,{ffn:number;vocab?:number}>={transformer:{ffn:2048},llama3:{ffn:14336,vocab:128256},gemma3:{ffn:21504,vocab:262208},gemma3n:{ffn:16384,vocab:262400},'llama4-scout':{ffn:8192,vocab:202048},'llama4-maverick':{ffn:8192,vocab:202048}}
 const denseWidth=positive(c,['intermediate_size','ffn_hidden_size','n_inner'])??transcription[model.id]?.ffn??(model.id==='gpt2'?model.width*4:undefined)
 const expertWidth=positive(c,['moe_intermediate_size','expert_intermediate_size'])??(model.experts?denseWidth:undefined)
 const vocab=positive(c,['vocab_size','padded_vocab_size'])??transcription[model.id]?.vocab
 return {layers,variants,denseWidth,expertWidth,vocab,context:positive(c,['max_position_embeddings','n_positions','seq_length','max_seq_len']),latent:positive(c,['kv_lora_rank']),ropeDim:positive(c,['qk_rope_head_dim']),moeLatent:positive(c,['moe_latent_size']),source: model.revision?`固定配置 · ${model.revision.slice(0,8)}`:'论文 / 官方实现转录'}
}
export const plateCore:Record<string,string>={mha:'A03',mqa:'A04',gqa:'A05',mla:'A06',sliding:'A07',dsa:'A10',lightning:'A12','gated-attention':'A13',delta:'A14',kda:'A15',qknorm:'A17',moe:'B02',finegrain:'B03',shared:'B04',balance:'B09','latent-moe':'B11',ffn:'B01',absolute:'C01',sinusoidal:'C02',rope:'C03','partial-rope':'C04','decoupled-rope':'C05',nope:'C06',layernorm:'D01',rmsnorm:'D02',postnorm:'D04',residual:'D08',gelu:'D10',swiglu:'D12',matmul:'E01',tensor:'E06',absorption:'E10',mamba:'F03',ssd:'F03',chunk:'F06',cache:'G03',prefill:'G01',decode:'G02',mtp:'G06',quant:'G08',parallel:'G12'}
export function indexRanges(indices:number[]) {
 const ranges:string[]=[]
 for(let i=0;i<indices.length;i++) {const start=indices[i]+1;let end=start;while(i+1<indices.length&&indices[i+1]===indices[i]+1)end=indices[++i]+1;ranges.push(start===end?`${start}`:`${start}–${end}`)}
 return ranges.join(', ')
}
