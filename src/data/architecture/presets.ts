import type { Model } from './types.ts'
export function labPresets(lab:string,concept:string,m:Model):Record<string,number>{
 if(lab==='linear'){const kind=['delta','kda','lightning','mamba'].includes(concept)?concept:m.attention;return {mode:kind==='kda'?1:kind==='lightning'?2:kind==='mamba'||concept==='ssd'?3:0}}
 if(lab==='ffn')return {gated:concept==='relu2'?2:m.activation.includes('GeGLU')?3:concept==='gelu'||m.activation==='GELU'?0:concept==='swiglu'||m.activation==='SwiGLU'?1:0}
 if(lab==='heads')return {kvHeads:concept==='mha'?4:concept==='mqa'?1:2}
 if(lab==='moe')return {topK:Math.min(32,m.topK||2),shared:m.shared>0?1:0,latent:concept==='latent-moe'?1:0}
 if(lab==='rope')return {partial:concept==='partial-rope'?.5:1}
 if(lab==='quantization')return {bits:concept==='mxfp4'?4:8}
 return {}
}
