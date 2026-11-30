import type { GraphNode, Model } from './types.ts'
export function nodeFacts(m:Model,n:GraphNode){
 const c=m.config,d=m.width,vocab=Number(c.vocab_size??50257),inter=Number(c.intermediate_size??c.ffn_hidden_size??d*4),expert=Number(c.moe_intermediate_size??inter),gated=/SwiGLU|GeGLU/.test(m.activation)?3:2
 let count:number|undefined,boundary='主矩阵权重，不含bias和Norm仿射项'
 if(n.concept==='embedding')count=vocab*d
 else if(n.concept==='absolute')count=Number(c.n_positions??1024)*d
 else if(['mha','gqa','mqa'].includes(n.concept)){const global=m.features.includes('kvshare')&&n.concept==='gqa',kv=global?Number(c.num_global_key_value_heads??m.kvHeads):m.kvHeads,hd=global?Number(c.global_head_dim??m.headDim):m.headDim;count=d*m.qHeads*hd*2+d*kv*hd*(global?1:2)}
 else if(n.concept==='ffn')count=gated*d*inter
 else if(n.concept==='moe'||n.concept==='latent-moe'){const latent=n.concept==='latent-moe'?Number(c.moe_latent_size??d):d;count=gated*latent*expert*m.experts;boundary='仅路由专家主矩阵总量；不含共享、router、并行Dense或latent投影'}
 else if(n.role==='norm')count=m.norm==='layernorm'?2*d:d
 else if(n.concept==='residual')count=0
 else if(n.concept==='logits')count=d*vocab
 const shape=`主干 [B,T,${d}]；${n.detail}`
 return `${shape}。模型总参数 ${m.size}；激活 / 有效参数 ${m.active}。${count!==undefined?`本模块参数约 ${count.toLocaleString('en-US')}（${boundary}${n.concept==='logits'?'；若与Embedding绑定不另增同量权重':''}）。`:'该复杂模块的精确分项参数取决于低秩、门控和分组；此处不以全模型参数代替，按官方配置中的投影维度核算。'}`
}
