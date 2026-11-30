import { attentionLabels, layerKinds } from './models.ts'
import type { GraphNode, GraphEdge, Model } from './types.ts'
export function buildGraph(m:Model,expanded:boolean){
 if(m.id==='transformer')return transformerGraph(expanded)
 const nodes:GraphNode[]=[],edges:GraphEdge[]=[];let y=0,prev=''
 const add=(id:string,label:string,concept:string,role='module',detail='',x=200,layer?:number)=>{nodes.push({id,label,concept,role,detail,x,y,layer});if(prev)edges.push({id:`${prev}-${id}`,source:prev,target:id});prev=id;y+=105;return id}
 const skip=(source:string,target:string)=>edges.push({id:`skip-${source}-${target}`,source,target,residual:true})
 if(m.multimodal){nodes.push({id:'vision',label:'视觉编码器 + Projector',detail:'图像块 → 视觉特征 → 主干宽度',concept:'vision',role:'input',x:-120,y:0});edges.push({id:'vision-embedding',source:'vision',target:'embedding'})}
 add('tokens','文本 → Token IDs','tokenization','input','整数编号 [B,T]')
 add('embedding','Token Embedding','embedding','input',`[B,T,${m.width}]`)
 if(m.position==='Absolute'||m.id==='transformer')add('position',m.position==='Absolute'?'Absolute Position +':'Sinusoidal Position +',m.position==='Absolute'?'absolute':'sinusoidal','module','逐元素相加')
 const kinds=layerKinds(m)
 const indices=expanded?kinds.map((_,i)=>i):kinds.map((_,i)=>i).filter(i=>kinds.findIndex(k=>k.attention===kinds[i].attention&&k.ffn===kinds[i].ffn)===i)
 for(const i of indices){
  const k=kinds[i],suffix=expanded?` · L${i+1}`:` ×${kinds.filter(x=>x.attention===kinds[i].attention&&x.ffn===kinds[i].ffn).length}`,start=prev
  if(k.standalone){add(`norm-block-${i}`,'RMSNorm','rmsnorm','norm','混合块输入归一化',200,i);const isExpert=k.ffn!=='none',concept=isExpert?k.ffn==='latent-moe'?'latent-moe':'moe':k.attention;add(`block-${i}`,isExpert?`${k.ffn==='latent-moe'?'Latent ':''}MoE${suffix}`:`${attentionLabels[k.attention]}${suffix}`,concept,isExpert?'ffn':'attention',`官方混合块 ${i+1} / ${m.layers}`,200,i);const end=add(`add-${i}`,'残差 +','residual','residual',`[B,T,${m.width}]`,200,i);skip(start,end);continue}
  const post=m.id==='transformer',norm=m.norm,attStart=prev
  if(!post)add(`norm-a-${i}`,norm==='rmsnorm'?'RMSNorm':'LayerNorm',norm,'norm','沿隐藏特征轴',200,i)
  add(`att-${i}`,`${m.features.includes('gated-attention')&&k.attention==='gqa'?'Gated ':''}${attentionLabels[k.attention]}${suffix}`,k.attention,'attention',attentionDetail(m,k),200,i)
  if(m.features.includes('postnorm'))add(`post-a-${i}`,'Post-Attention Norm','postnorm','norm','子层内输出归一化',200,i)
  const endA=add(`res-a-${i}`,post?'Add & LayerNorm':'残差 +',post?'postnorm':'residual','residual','保留子层输入',200,i);skip(attStart,endA)
  if(!post)add(`norm-f-${i}`,norm==='rmsnorm'?'RMSNorm':'LayerNorm',norm,'norm','FFN 输入归一化',200,i)
  add(`ffn-${i}`,`${k.ffn==='dense'?m.activation+' FFN':k.ffn==='latent-moe'?'Latent MoE':'MoE · Top-'+m.topK}${suffix}`,k.ffn==='dense'?'ffn':k.ffn==='latent-moe'?'latent-moe':'moe','ffn',k.ffn==='dense'?`逐位置 · ${m.width} → d_ff → ${m.width}`:`${m.experts} 路由 / Top-${m.topK} / ${m.shared} 共享`,200,i)
  if(m.id==='gemma4-moe'){
   add(`post-routed-${i}`,'Routed FFN RMSNorm','postnorm','norm','路由专家输出先归一化',200,i)
   const merge=add(`merge-ffn-${i}`,'Dense + Routed 分支合并','moe','merge','两个归一化输出相加',200,i),branch=`parallel-dense-${i}`,branchNorm=`post-dense-${i}`
   nodes.push({id:branch,label:'并行 Dense GeGLU FFN',concept:'ffn',role:'ffn',detail:'与路由专家同时计算',x:-170,y:y-315,layer:i},{id:branchNorm,label:'Dense FFN RMSNorm',concept:'postnorm',role:'norm',detail:'稠密分支单独归一化',x:-170,y:y-210,layer:i})
   edges.push({id:`norm-to-dense-${i}`,source:`norm-f-${i}`,target:branch},{id:`dense-to-norm-${i}`,source:branch,target:branchNorm},{id:`dense-merge-${i}`,source:branchNorm,target:merge})
  }else if(m.features.includes('postnorm'))add(`post-f-${i}`,'Post-FFN Norm','postnorm','norm','子层内输出归一化',200,i)
  const endF=add(`res-f-${i}`,post?'Add & LayerNorm':'残差 +',post?'postnorm':'residual','residual',expanded?`第 ${i+1} 层完成`:`共 ${m.layers} 层，展开查看完整排列`,200,i);skip(endA,endF)
  void start
 }
 add('finalnorm','Final Norm',m.norm,'norm',`主干输出 [B,T,${m.width}]`)
 add('head','LM Head → Logits','logits','output','隐藏宽度 → 词表大小')
 add('softmax','Softmax → Sampling','sampling','output','概率分布 → 下一颗 Token')
 edges.push({id:'autoregressive',source:'softmax',target:'tokens',feedback:true})
 if(m.features.includes('mtp')){nodes.push({id:'mtp',label:'MTP 训练 / 草稿分支',concept:'mtp',role:'training',detail:'不计入主干层数 · 需验证',x:570,y:y-315});edges.push({id:'head-mtp',source:'finalnorm',target:'mtp'})}
 return {nodes,edges}
}

function transformerGraph(expanded:boolean){
 const nodes:GraphNode[]=[],edges:GraphEdge[]=[]
 const n=(id:string,label:string,concept:string,role:string,x:number,y:number,layer?:number)=>{nodes.push({id,label,concept,role,detail:'Transformer Base · d=512 · 8 heads · d_ff=2048',x,y,layer});return id}
 const e=(a:string,b:string,residual=false)=>edges.push({id:`${a}-${b}${residual?'-skip':''}`,source:a,target:b,residual})
 const count=expanded?6:1;let encoder=n('source-tokens','源句 Token IDs','tokenization','input',-220,0),decoder=n('tokens','目标前缀 Token IDs','tokenization','input',300,0)
 for(const [prefix,x] of [['source',-220],['target',300]] as const){const emb=n(prefix+'-embedding','Embedding × √512','embedding','input',x,105),pos=n(prefix+'-position','Sinusoidal Position +','sinusoidal','input',x,210);e(prefix==='source'?encoder:decoder,emb);e(emb,pos);if(prefix==='source')encoder=pos;else decoder=pos}
 for(let i=0;i<count;i++){let y=315+i*420;const start=encoder,att=n(`enc-att-${i}`,`Encoder Self-Attention${expanded?` · L${i+1}`:' ×6'}`,'encoder','encoder-attention',-220,y,i);e(encoder,att);encoder=n(`enc-add-a-${i}`,'Add & LayerNorm','postnorm','norm',-220,y+105,i);e(att,encoder);e(start,encoder,true);const before=encoder,f=n(`enc-ffn-${i}`,'ReLU FFN','ffn','ffn',-220,y+210,i);e(encoder,f);encoder=n(`enc-add-f-${i}`,'Add & LayerNorm','postnorm','norm',-220,y+315,i);e(f,encoder);e(before,encoder,true)}
 for(let i=0;i<count;i++){const y=315+i*630,start=decoder,a=n(`att-${i}`,`Causal Self-Attention${expanded?` · L${i+1}`:' ×6'}`,'mha','attention',300,y,i);e(decoder,a);decoder=n(`res-a-${i}`,'Add & LayerNorm','postnorm','norm',300,y+105,i);e(a,decoder);e(start,decoder,true);const preCross=decoder,cross=n(`cross-${i}`,'Cross-Attention · Q目标 / KV源句','cross','attention',300,y+210,i);e(decoder,cross);e(encoder,cross);decoder=n(`res-cross-${i}`,'Add & LayerNorm','postnorm','norm',300,y+315,i);e(cross,decoder);e(preCross,decoder,true);const preF=decoder,f=n(`ffn-${i}`,'ReLU FFN','ffn','ffn',300,y+420,i);e(decoder,f);decoder=n(`res-f-${i}`,'Add & LayerNorm','postnorm','norm',300,y+525,i);e(f,decoder);e(preF,decoder,true)}
 const y=315+count*630,head=n('head','Linear → Logits','logits','output',300,y),sample=n('softmax','Softmax → Sampling','sampling','output',300,y+105);e(decoder,head);e(head,sample);edges.push({id:'autoregressive',source:'softmax',target:'tokens',feedback:true});return {nodes,edges}
}
function attentionDetail(m:Model,k:ReturnType<typeof layerKinds>[number]){
 const c=m.config
 if(['delta','kda','lightning'].includes(k.attention)){const linear=c.linear_attn_config as Record<string,unknown>|undefined;return `${c.linear_num_key_heads??linear?.num_heads??m.qHeads} K / ${c.linear_num_value_heads??linear?.num_heads??m.qHeads} V 状态头 · 固定矩阵状态 · ${k.attention==='lightning'?'分块累积':'门控状态更新'}`}
 if(k.attention==='mamba')return `Mamba-2 · ${c.mamba_num_heads??'配置指定'} SSM头 · 状态维 ${c.ssm_state_size??128}`
 const global=k.attention==='gqa'&&m.features.includes('kvshare'),kv=global?Number(c.num_global_key_value_heads??m.kvHeads):m.kvHeads,dim=global?Number(c.global_head_dim??m.headDim):m.headDim
 let position=k.nope||m.id==='kimi-linear'&&c.mla_use_nope?'NoPE':m.position
 if(m.id.startsWith('gemma4'))position=global?'Partial RoPE':'Full RoPE'
 if(k.attention==='mla'||k.attention==='dsa')return `${m.qHeads} Q · latent ${c.kv_lora_rank??512} + ${position==='NoPE'?'未旋转附加键':'RoPE键'} ${c.qk_rope_head_dim??64} · ${position}`
 return `${m.qHeads} Q / ${kv} KV · d_head=${dim} · ${position}${m.features.includes('qknorm')?' · QK-Norm':''}`
}

export function foldLayers(graph:{nodes:GraphNode[];edges:GraphEdge[]},folded:Set<number>){
 if(!folded.size)return graph
 const groups=[...folded].map(layer=>{const nodes=graph.nodes.filter(n=>n.layer===layer),first=nodes[0],attention=nodes.find(n=>n.role==='attention')??nodes.find(n=>n.role==='ffn');return {layer,nodes,first,attention,min:Math.min(...nodes.map(n=>n.y)),max:Math.max(...nodes.map(n=>n.y))}}).filter(g=>g.nodes.length)
 const mapping=new Map<string,string>();for(const g of groups)for(const n of g.nodes)mapping.set(n.id,`folded-${g.layer}`)
 const shift=(y:number)=>y-groups.filter(g=>g.min<y).reduce((sum,g)=>sum+g.max-g.min,0)
 const nodes=graph.nodes.filter(n=>!mapping.has(n.id)).map(n=>({...n,y:shift(n.y)}))
 for(const g of groups)nodes.push({id:`folded-${g.layer}`,label:`Layer ${g.layer+1} · 已折叠`,concept:g.attention?.concept??'transformer',role:'layer',detail:`${g.attention?.label??'网络层'} · ${g.nodes.length} 个内部模块`,x:g.first.x,y:shift(g.min),layer:g.layer})
 const edges=[...new Map(graph.edges.map(e=>({...e,source:mapping.get(e.source)??e.source,target:mapping.get(e.target)??e.target})).filter(e=>e.source!==e.target).map(e=>[`${e.source}:${e.target}:${e.residual??false}`,e])).values()]
 return {nodes,edges}
}
