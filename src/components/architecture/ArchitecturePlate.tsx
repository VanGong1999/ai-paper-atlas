import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import type { Model, LayerKind } from '../../data/architecture/types'
import { attentionLabels } from '../../data/architecture/models'
import { positionBranch,junctionMeaning } from '../../data/architecture/plate-semantics'
import { nodeFacts } from '../../data/architecture/facts'
import { indexRanges, plateCore, plateLayout } from '../../data/architecture/plate-layout'
import type { PlateVariant } from '../../data/architecture/plate-layout'
import { Term } from './ConceptReader'
import { Playback, usePlayback } from './Playback'
import '../../styles/architecture-plate.css'

type Tone = 'accent'|'purple'|'amber'|'neutral'
type Plate = ReturnType<typeof plateLayout>
type Drawing = {
 model:Model;layout:Plate;kind:LayerKind;marker:string;frame:number;
 go:(concept:string)=>void;
 node:(concept:string,label:string,x:number,y:number,w?:number,h?:number,detail?:string,tone?:Tone,step?:number)=>ReactNode;
 arrow:(d:string,tone?:Tone,dotted?:boolean)=>ReactNode;
 add:(x:number,y:number,multiply?:boolean,operation?:'residual'|'aggregate'|'elementwise'|'matmul')=>ReactNode;
}
const fmt=(n:unknown)=>typeof n==='number'?n.toLocaleString('en-US'):String(n??'未转录')
const isState=(kind:LayerKind)=>['delta','kda','lightning','mamba'].includes(kind.attention)&&kind.ffn!=='latent-moe'
function mainLabel(m:Model,k:LayerKind){
 if(k.standalone&&k.ffn!=='none')return k.ffn==='latent-moe'?'LatentMoE 独立块':'MoE 独立块'
 const a=k.attention==='delta'?'Gated DeltaNet':k.attention==='kda'?'Kimi Delta Attention':k.attention==='mamba'?'Mamba-2 / SSM':k.attention==='lightning'?'Lightning Attention':k.attention.toUpperCase()
 return `${m.features.includes('gated-attention')&&k.attention==='gqa'?'Gated ':''}${a}`
}
function Panel({x=660,y,w=540,h,title,code,open,onToggle,children}:{x?:number;y:number;w?:number;h:number;title:string;code:string;open:boolean;onToggle:()=>void;children:ReactNode}){
 return <g className="ap-panel"><rect x={x} y={y} width={w} height={h} rx="18" className="ap-panel-boundary"/><text x={x+22} y={y+32} className="ap-panel-title">{title}</text><text x={x+22} y={y+53} className="ap-panel-code">{code}</text><foreignObject x={x+w-66} y={y+12} width="48" height="34"><button type="button" className="ap-fold" aria-expanded={open} aria-label={`${open?'收起':'展开'}${title}`} onClick={onToggle}>{open?'−':'+'}</button></foreignObject>{open?children:<text x={x+w/2} y={y+h/2+10} textAnchor="middle" className="ap-small">内部计算已收起 · 点击 + 展开</text>}</g>
}
function AttentionPanel({d}:{d:Drawing}){
 const {model:m,kind:k,layout:p,node:n,arrow:a,add}=d,c=m.config
 if(isState(k))return <StateOperators d={d} top={110}/>
 if(k.standalone&&k.ffn!=='none')return <>
  {n('tensor','混合主干按块排列',780,175,300,48,'此处是独立专家块，而非 Attention + FFN 的一整层','purple')}
  {a('M930 340 V240','purple')}{n(k.ffn,'MoE / LatentMoE',800,280,260,50,`${m.experts} 专家 · Top-${m.topK}`,'purple')}
  <text x="930" y="380" textAnchor="middle" className="ap-small">M = Mamba · E = Expert · * = Attention</text>
 </>
 if(k.attention==='mla'||k.attention==='dsa')return <>
  {n('mla','输出投影 Wᴼ',850,163,210,40,`${m.qHeads} 头拼接 → ${fmt(m.width)}`,'accent')}{a('M955 224 V205')}
  {n('mla',k.nope?'Attention · 两条内容分支':'Attention · 内容 + 位置',813,225,285,44,k.nope?'softmax((qᶜkᶜᵀ + qᴬkᴬᵀ) / √d) · V':'softmax((qᶜkᶜᵀ + qᴿkᴿᵀ) / √d) · V','accent')}
  {a('M750 313 V247 H810')}{a('M956 313 V271')}{a('M1120 313 V247 H1101')}
  {n('mla','Q 分支',688,314,125,44,`Q rank ${fmt(c.q_lora_rank??'直接投影')}`)}
  {n('absorption','低秩 KV',867,314,172,44,`cᴷⱽ ∈ ℝ${fmt(p.latent)}`,'purple')}
  {n(k.nope?'nope':'decoupled-rope',k.nope?'附加 Key · 不旋转':'解耦 RoPE',1061,314,120,44,`${k.nope?'kᴬ':'kᴿ'} ∈ ℝ${fmt(p.ropeDim)}`,'amber')}
  {a('M749 394 V361')}{a('M955 394 V361','purple')}{a('M1121 394 V361','amber')}
  <text x="930" y="418" textAnchor="middle" className="ap-math">{k.attention==='dsa'?`Lightning Indexer → Top-${fmt(c.index_topk??c.indexer_topk??'K')} 历史位置`:`概念压缩 / Token：${fmt(p.latent)} + ${fmt(p.ropeDim)} 个元素`}</text>{k.nope&&<text x="930" y="438" textAnchor="middle" className="ap-small">无旋转；64附加内容通道保留 · HF参考实现缓存展开KV</text>}
 </>
 const global=k.attention==='gqa'&&m.features.includes('kvshare'),heads=global?Number(c.num_global_key_value_heads??m.kvHeads):m.kvHeads,hd=global?Number(c.global_head_dim??m.headDim):m.headDim
 return <>
  {n(m.features.includes('gated-attention')?'gated-attention':k.attention,m.features.includes('gated-attention')?'拼接 → 输出门 → Wᴼ':'多头拼接 → Wᴼ',852,159,217,39,m.features.includes('gated-attention')?'sigmoid(z) ⊙ Attention':`${m.qHeads} × ${fmt(hd)} → ${fmt(m.width)}`)}{a('M959 215 V200')}
  {add(960,235,true)}{a('M854 235 H940')}{a('M1091 350 V235 H980')}{a('M960 215 V199')}
  {n('softmax','Softmax / Mask',724,214,128,44,k.attention==='sliding'?`窗口 W=${fmt(c.sliding_window)}`:m.id==='transformer'?'双向 / 因果按分支':'因果屏蔽','purple')}
  {a('M788 282 V261','purple')}{n('matmul','QKᵀ / √dₕ',724,282,128,36,'逐头相关性')}
  {a('M746 350 V320')}{a('M929 350 V300 H854')}
  {n(k.attention,'Q',688,351,118,42,`${m.qHeads} 查询头`)}{n(k.attention,'K',871,351,118,42,`${heads} KV 头`)}{n(k.attention,'V',1050,351,118,42,`${heads} KV 头`)}
  <text x="930" y="418" textAnchor="middle" className="ap-small">{k.nope?'此子组使用 NoPE':m.features.includes('qknorm')?'Q / K → QK-Norm → RoPE':m.features.includes('partial-rope')?'Q / K 的部分通道执行 RoPE':`${m.position} 作用于 Q / K`} · dₕ={fmt(hd)}</text>
 </>
}
function StateOperators({d,top}:{d:Drawing;top:number}){
 const {kind:k,model:m,node:n,arrow:a}=d,c=m.config,base=top+35
 if(k.attention==='mamba')return <>
  {n('mamba','读取 Cₜ · hₜ → 输出门',775,base,335,44,'选择性读出，再执行输出投影','purple')}{a(`M943 ${base+66} V${base+46}`,'purple')}
  {n('ssd','hₜ = Āₜ hₜ₋₁ + B̄ₜ xₜ',775,base+67,335,48,`SSM 状态维 N=${fmt(c.ssm_state_size??128)}`,'purple')}
  {a(`M943 ${base+139} V${base+118}`,'purple')}{n('mamba','投影 → Conv → SiLU',775,base+140,335,44,`${fmt(c.mamba_num_heads)} SSM 头 · dₕ=${fmt(c.mamba_head_dim)}`)}
  <text x="943" y={base+224} textAnchor="middle" className="ap-math">选择 Δₜ、Bₜ、Cₜ · Mamba-2 / SSD</text>
 </>
 if(k.attention==='lightning')return <>
  {n('lightning','读取 · O = Q S + 块内项',755,base,365,46,'块内并行与块间状态相加','purple')}{a(`M938 ${base+72} V${base+48}`,'purple')}
  {n('chunk','Sⱼ = λᶜ Sⱼ₋₁ + Σᵣ λᶜ⁻¹⁻ʳ kᵣvᵣᵀ',755,base+73,365,46,'块间递推 · 固定大小矩阵状态','purple')}{a(`M938 ${base+145} V${base+121}`,'purple')}
  {n('lightning','Q / K / V → 分块',755,base+146,365,43,'因果衰减 · 非 softmax Attention')}
  <text x="938" y={base+225} textAnchor="middle" className="ap-small">仅线性层使用状态；全注意力层仍保留 KV</text>
 </>
 return <>
  {n(k.attention,'状态读取 · oₜ = qₜᵀ Sₜ',836,base-3,280,42,'S ∈ ℝᵈᵏˣᵈᵛ · 不随上下文 T 增长','purple')}{a(`M976 ${base+61} V${base+41}`,'purple')}
  {n(k.attention,'外积写入 · βₜ · kₜ eₜᵀ',836,base+62,280,43,'eₜ = vₜ − kₜᵀ S̄ₜ：先预测再修正','purple')}
  {a(`M976 ${base+129} V${base+107}`,'purple')}{n(k.attention,k.attention==='kda'?'通道衰减 · S̄ₜ = diag(αₜ) Sₜ₋₁':'衰减 · S̄ₜ = αₜ Sₜ₋₁',836,base+130,280,44,k.attention==='kda'?'细粒度向量门 αₜ':'逐头标量遗忘门 αₜ','purple')}
  {n(k.attention,'αₜ / βₜ',689,base+128,120,46,'从输入生成门','amber')}{a(`M810 ${base+151} H833`,'amber')}
  {n('shortconv','投影 + ShortConv',836,base+196,280,42,`kernel=${fmt(c.linear_conv_kernel_dim??(c.linear_attn_config as Record<string,unknown>)?.short_conv_kernel_size)}`)}{a(`M976 ${base+193} V${base+177}`)}
 </>
}
function FFNPanel({d}:{d:Drawing}){
 const {model:m,layout:p,kind:k,node:n,arrow:a,add}=d,expert=k.ffn==='moe'||k.ffn==='latent-moe',latent=k.ffn==='latent-moe'?p.moeLatent:undefined,dIn=latent??m.width,dFF=expert?p.expertWidth:p.denseWidth,gated=/SwiGLU|GeGLU/.test(m.activation),activation=/GeGLU|GELU/.test(m.activation)?'GELU':/ReLU/.test(m.activation)?m.activation:'SiLU'
 if(k.ffn==='none')return <>
  <text x="930" y="581" textAnchor="middle" className="ap-panel-title">此独立状态 / Attention 块不含 FFN</text>
  {n('tensor','下一独立 E 块执行专家计算',760,621,345,58,'MEM* 模式的 M、E、* 分别计为一个块','purple')}
  <text x="930" y="733" textAnchor="middle" className="ap-small">请在上方层序列选择 E 块查看专家内部</text>
 </>
 return <>
  {n('ffn','输出投影 W_down',828,519,270,43,`${fmt(dFF)} → ${fmt(dIn)}`,'amber')}{a('M962 590 V564','amber')}
  {gated?<>
   {add(963,612,true,'elementwise')}{a('M775 612 H942','amber')}{a('M1110 672 V612 H984','amber')}
   {n(activation==='GELU'?'gelu':'swiglu',activation,713,590,125,43,'门分支非线性','amber')}{a('M775 671 V635','amber')}
   {n('ffn','W_gate',699,672,153,46,`${fmt(dIn)} → ${fmt(dFF)}`,'amber')}{n('ffn','W_up',1036,672,153,46,`${fmt(dIn)} → ${fmt(dFF)}`,'amber')}
   {a('M962 752 V736 H775 V720','amber')}{a('M962 736 H1111 V720','amber')}
   <text x="963" y="774" textAnchor="middle" className="ap-math">{activation}(xW_gate) ⊙ (xW_up)</text>
  </>:<>
   {n(/ReLU/.test(activation)?'ffn':'gelu',activation,828,591,270,43,'逐元素非线性','amber')}{a('M962 589 V564','amber')}
   {n('ffn','输入投影 W_up',828,672,270,46,`${fmt(dIn)} → ${fmt(dFF)}`,'amber')}{a('M962 670 V636','amber')}
   <text x="963" y="774" textAnchor="middle" className="ap-math">{activation}(xW_up) W_down</text>
  </>}
 </>
}
function ExpertPanel({d}:{d:Drawing}){
 const {model:m,kind:k,layout:p,node:n,arrow:a,add}=d,isMoe=k.ffn==='moe'||k.ffn==='latent-moe',latent=k.ffn==='latent-moe'
 if(!isMoe)return <>
  {n('cache',isState(k)?'固定大小状态':'逐 Token 保存 KV',775,891,335,54,isState(k)?'只替换线性 / SSM 层的历史表示':'全局层的缓存仍随序列长度增加','purple')}
  {a('M942 974 V948','purple')}{n('cache',isState(k)?'Sₜ₋₁ → 更新 → Sₜ':'K₁…Kₜ / V₁…Vₜ',775,975,335,47,isState(k)?'状态是压缩记忆；不能随机精确读取过去':'局部层只保存滑动窗口中的历史','purple')}
  <text x="930" y="1084" textAnchor="middle" className="ap-small">{m.features.includes('sink')?'Attention Sink：额外 softmax 分母项，不配 Value':m.features.includes('kvshare')?'全局层按配置共享 K / V；局部层保持独立':m.id==='gpt2'?'绝对位置表上限：1,024 · KV 保留每个头':`当前子组 ${attentionLabels[k.attention]}`}</text>
 </>
 return <>
  {a('M951 880 V857','purple')}{add(951,898,false,'aggregate')}
  {a('M756 979 V944 L930 908','purple')}{a('M958 979 V919','purple')}{a('M1136 979 V944 L972 909','purple')}
  {n('ffn',m.id==='gemma4-moe'?'专家 + Norm':'专家 eᵢ',688,981,138,47,`d_ff=${fmt(p.expertWidth)}`,'amber')}{n('moe',`… / ${m.experts}`,875,981,153,47,`Top-${m.topK} 路由专家`,'purple')}
  {m.id==='gemma4-moe'?n('ffn','并行 Dense',1060,981,128,47,`GeGLU + Norm`,'accent'):m.shared>0?n('shared','共享专家',1060,981,128,47,`${m.shared} 个常驻`,'accent'):n('moe','稀疏选择',1060,981,128,47,'无共享专家','purple')}
  {a('M943 1090 V1050 H756 V1031','purple')}{a('M943 1050 H951 V1031','purple')}
  {(m.shared>0||m.id==='gemma4-moe')&&a('M1136 1132 V1031')}
  {n('moe',`Router · Top-${m.topK}`,805,1092,278,43,`${m.experts} 选 ${m.topK}；按路由权重加权求和`,'purple')}
  {latent?<text x="930" y="1167" textAnchor="middle" className="ap-math">先降维 {fmt(m.width)} → {fmt(p.moeLatent)} · 专家计算后升维</text>:<text x="930" y="1167" textAnchor="middle" className="ap-math">Σᵢ∈TopK gᵢ(x) Eᵢ(x){m.id==='gemma4-moe'?' + Dense(x)（分支独立 Norm）':m.shared?' + Σ E_shared(x)':''}</text>}
 </>
}
function Backbone({d,variant,collapsed,onToggle,particle}:{d:Drawing;variant:PlateVariant;collapsed:boolean;onToggle:()=>void;particle:React.RefObject<SVGCircleElement|null>}){
 const {model:m,layout:p,kind:k,node:n,arrow:a,add,frame}=d,norm=m.norm==='rmsnorm'?'RMSNorm':'LayerNorm',standalone=k.standalone,expert=k.ffn==='moe'||k.ffn==='latent-moe',ffn=expert?k.ffn==='latent-moe'?'LatentMoE':m.id==='gemma4-moe'?'MoE + Dense 分支':'MoE':`${m.activation} FFN`,hasPost=m.features.includes('postnorm'),blockConcept=standalone&&k.ffn!=='none'?k.ffn:k.attention
 return <>
  <rect x="32" y="95" width="584" height="1044" rx="28" className="ap-model-boundary"/>
  <text x="59" y="128" className="ap-section-label">完整文本主干 / {m.layers} {standalone?'个独立块':'层'}</text>
  <text x="59" y="150" className="ap-small">d_model = {fmt(m.width)} · {m.size} 总参数</text>
  {n('sampling','下一 Token · 概率分布',255,177,220,48,p.vocab?`词表 ${fmt(p.vocab)}`:'词表大小见官方实现','accent',7)}
  {a('M365 245 V227')}{n('logits','Linear · LM Head',255,247,220,48,`${fmt(m.width)} → ${fmt(p.vocab)}`,'neutral',6)}
  {a('M365 319 V298')}{n(m.norm,`最终 ${norm}`,255,321,220,42,`[B, T, ${fmt(m.width)}]`,'neutral',6)}
  {a('M365 449 V367')}
  {m.features.includes('mtp')&&<>{n('mtp','MTP 辅助分支',61,256,145,52,'训练 / 草稿验证','purple')}{a('M254 342 H231 V282 H209','purple',true)}<text x="61" y="328" className="ap-small">不计入主干层数</text></>}
  <rect x="193" y="449" width="377" height="542" rx="24" className={`ap-repeat-boundary ap-tone-${expert?'purple':'accent'}`}/>
  <text x="213" y="480" className="ap-section-label">{standalone?'Block':'Decoder'} × {variant.indices.length}</text>
  <foreignObject x="520" y="460" width="36" height="32"><button type="button" className="ap-fold" aria-expanded={!collapsed} aria-label={collapsed?'展开主干内部':'收起主干内部'} onClick={onToggle}>{collapsed?'+':'−'}</button></foreignObject>
  {collapsed?<>
   {n(blockConcept,mainLabel(m,k),242,648,245,80,`真实层序号：${indexRanges(variant.indices)}`,'purple',3)}
   {a('M365 958 V733')}{a('M365 643 V449')}
  </>:standalone?<>
   {a('M365 965 V908')}{n(m.norm,norm,255,864,220,42,'独立块输入归一化','neutral',1)}
   {a('M365 860 V748')}{n(blockConcept,mainLabel(m,k),245,677,240,68,expert?`${m.experts} 专家 / Top-${m.topK}`:'选择性状态更新 / 序列混合','purple',3)}
   {a('M365 673 V568')}{add(365,547)}{a('M365 526 V449')}{a('M365 953 H520 V547 H386','purple')}
   <text x="365" y="809" textAnchor="middle" className="ap-small">独立块只包含一个混合器</text>
  </>:<>
   {a('M365 973 V951')}{n(m.norm,`${norm} · 1`,255,909,220,40,'Attention 输入归一化','neutral',1)}
   {a('M365 905 V891')}{n(k.attention,mainLabel(m,k),245,836,240,53,attentionFact(d),'accent',2)}
   {hasPost?<>{a('M365 831 V815')}{n('postnorm','Post-Attention Norm',255,782,220,31,'子层输出归一化','neutral',3)}{a('M365 778 V771')}</>:a('M365 832 V771')}
   {add(365,750)}{a('M365 729 V716')}{n(m.norm,`${norm} · 2`,255,675,220,39,'FFN 输入归一化','neutral',4)}
   {a('M365 670 V657')}{n(expert?k.ffn:'ffn',ffn,245,601,240,54,expert?`${m.experts} 选 ${m.topK} + ${m.shared} 共享`:`d_ff = ${fmt(p.denseWidth)}`,'amber',5)}
   {hasPost?<>{a('M365 597 V588')}{n('postnorm',m.id==='gemma4-moe'?'分支 Norm → 合并':'Post-FFN Norm',255,556,220,30,'子层输出归一化','neutral',5)}{a('M365 552 V547')}</>:a('M365 597 V547')}
   {add(365,527)}{a('M365 506 V449')}
   {a('M365 967 H522 V750 H387','purple')}{a('M365 733 H503 V527 H387','purple')}
   {positionBranch(m,k)!=='absolute'&&<>{n(isState(k)?'shortconv':k.nope?'nope':m.features.includes('partial-rope')?'partial-rope':m.features.includes('decoupled-rope')?'decoupled-rope':'rope',isState(k)?k.attention==='lightning'?'块间状态':'ShortConv':k.nope?'NoPE':m.position,48,838,147,43,isState(k)?'线性层不套用 RoPE':k.nope?'此子组无位置旋转':'Q / K 位置分支','amber')}{a('M198 859 H242','amber')}</>}
   {m.features.includes('qknorm')&&<>{n('qknorm','QK-Norm',48,778,147,40,'归一化 Q / K','purple')}{a('M199 797 H220 V846 H242','purple')}</>}
   {m.features.includes('ple')&&<>{n('ple','PLE · 逐层嵌入',48,683,147,44,'每层另取词嵌入','purple')}{a('M198 705 H252','purple')}{n('altup','AltUp + MatFormer',48,602,147,47,'多流校正 / 嵌套 FFN','purple')}{a('M198 626 H242','purple')}</>}
   <text x="545" y="875" transform="rotate(-90 545 875)" className="ap-skip-label">Residual / identity</text>
  </>}
  <text x="214" y="1014" className="ap-small">{variant.indices.length===m.layers?`同构主干：L1–${m.layers}`:`子组层数：${variant.indices.length} / ${m.layers} · 排列见下方逐层索引`}</text>
  {a('M365 1031 V995')}{n('embedding','Token Embedding',255,1034,220,50,`[B,T] → [B,T,${fmt(m.width)}]`,'neutral',0)}
  {m.multimodal&&<>{n('vision','视觉编码 / 投影',48,1034,157,50,'图像 → 视觉 Token','purple')}{a('M208 1059 H252','purple')}</>}
  {m.position==='Absolute'&&<>{n('absolute','位置嵌入 +',47,951,139,43,'可学习位置表','amber')}{a('M188 971 H365','amber')}</>}
  {a('M365 1138 V1087')}{n('tokenization','文本 → Token IDs',255,1141,220,44,'整数编号 [B,T]','neutral',0)}
  {a('M485 862 H628 L655 291','accent',true)}{a('M486 628 H602 L655 580','amber',true)}
  {expert&&a('M486 645 H627 L655 1028','purple',true)}
  <circle ref={particle} cx="365" cy="1105" r="5" className={`ap-flow-particle ${frame>0?'is-active':''}`}/>
  <text x="59" y="1221" className="ap-small">↑ 前向计算从下向上 · 圆圈 + 为显式残差相加</text>
 </>
}
function attentionFact(d:Drawing){
 const {model:m,kind:k,layout:p}=d
 if(isState(k))return '固定状态 · 非完整 KV 历史'
 if(k.attention==='mla'||k.attention==='dsa')return `${m.qHeads} 头 · KV latent ${fmt(p.latent)}`
 const global=k.attention==='gqa'&&m.features.includes('kvshare')
 return `${m.qHeads} Q / ${global?m.config.num_global_key_value_heads??m.kvHeads:m.kvHeads} KV · dₕ=${global?m.config.global_head_dim??m.headDim:m.headDim}`
}
function TransformerBackbone({d}:{d:Drawing}){
 const {node:n,arrow:a,add,layout:p}=d
 return <>
  <rect x="32" y="95" width="584" height="1090" rx="28" className="ap-model-boundary"/>
  <text x="60" y="130" className="ap-section-label">Transformer Base · Encoder / Decoder</text>
  <text x="60" y="153" className="ap-small">d_model=512 · 8 heads · dₕ=64 · d_ff={fmt(p.denseWidth)}</text>
  {n('sampling','下一个目标 Token',372,179,184,42,'Softmax 概率分布','accent',7)}
  {a('M464 239 V224')}{n('logits','Linear → Softmax',372,242,184,45,'目标词表投影','neutral',6)}{a('M464 341 V290')}
  <rect x="61" y="342" width="245" height="675" rx="21" className="ap-repeat-boundary ap-tone-accent"/>
  <rect x="333" y="342" width="254" height="675" rx="21" className="ap-repeat-boundary ap-tone-purple"/>
  <text x="81" y="376" className="ap-section-label">Encoder × 6</text><text x="353" y="376" className="ap-section-label">Decoder × 6</text>
  {n('layernorm','LayerNorm',97,431,163,33,'Post-Norm','neutral',5)}{a('M179 426 V402')}{add(179,489)}{a('M179 468 V465')}
  {n('ffn','ReLU FFN',97,553,163,44,'512 → 2048 → 512','amber',5)}{a('M179 548 V510')}
  {a('M179 649 V600')}{n('layernorm','LayerNorm',97,652,163,33,'Post-Norm','neutral',3)}{add(179,713)}{a('M179 692 V688')}
  {n('encoder','双向 Self-Attention',90,810,178,51,'源句 Q / K / V','accent',2)}{a('M179 805 V734')}{a('M179 994 V864')}
  {a('M179 979 H283 V713 H201','purple')}{a('M179 627 H280 V489 H201','purple')}
  {n('layernorm','LayerNorm',371,402,182,30,'Post-Norm','neutral',5)}{a('M463 397 V381')}{add(463,455)}{a('M463 434 V433')}
  {n('ffn','ReLU FFN',371,495,182,42,'512 → 2048 → 512','amber',5)}{a('M463 491 V476')}
  {n('layernorm','LayerNorm',371,577,182,30,'Post-Norm','neutral',4)}{a('M463 573 V540')}{add(463,630)}{a('M463 609 V608')}
  {n('cross','Cross-Attention',371,672,182,49,'Q：目标 · K / V：源句','accent',4)}{a('M463 668 V651')}
  {n('layernorm','LayerNorm',371,762,182,30,'Post-Norm','neutral',3)}{a('M463 757 V724')}{add(463,816)}{a('M463 795 V794')}
  {n('mha','因果 Self-Attention',371,864,182,50,'右移的目标序列 · Mask','accent',2)}{a('M463 859 V837')}{a('M463 994 V917')}
  {a('M463 978 H568 V816 H485','purple')}{a('M463 745 H568 V630 H485','purple')}{a('M463 557 H568 V455 H485','purple')}
  {a('M179 398 H318 V697 H368','accent')}
  <text x="313" y="580" transform="rotate(-90 313 580)" className="ap-small">Encoder 输出提供 K / V</text>
  {[{x:97,cx:179,name:'源句'},{x:371,cx:463,name:'目标前缀'}].map(b=><g key={b.name}>
   {n('sinusoidal','Embedding + 位置',b.x,1041,b.cx===179?163:182,50,'缩放 √512 + Sinusoidal','amber',1)}{a(`M${b.cx} 1037 V1020`)}{a(`M${b.cx} 1128 V1094`)}{n('tokenization',b.name,b.x,1132,b.cx===179?163:182,35,'Token IDs','neutral',0)}
  </g>)}
  {a('M554 696 H634 L655 292','accent',true)}{a('M554 515 H655','amber',true)}
  <text x="60" y="1221" className="ap-small">每个圆圈 + 均保留子层输入；原始 Transformer 使用 Post-Norm</text>
 </>
}

export function ArchitecturePlate({model,onConcept,onCore}:{model:Model;onConcept:(id:string)=>void;onCore:(id:string)=>void}){
 const layout=useMemo(()=>plateLayout(model),[model]),[selectedKey,setSelectedKey]=useState<string|null>(null),[selectedLayer,setSelectedLayer]=useState<number|null>(null),[collapsed,setCollapsed]=useState(false),[open,setOpen]=useState([true,true,true]),[zoom,setZoom]=useState(1),[fullscreen,setFullscreen]=useState(false),[error,setError]=useState('')
 const root=useRef<HTMLElement>(null),viewport=useRef<HTMLDivElement>(null),particle=useRef<SVGCircleElement>(null),drag=useRef<{x:number;y:number;left:number;top:number}|null>(null),uid=useId().replace(/:/g,''),marker=`ap-arrow-${uid}`
 const variant=layout.variants.find(v=>v.key===selectedKey)??layout.variants.reduce((best,v)=>v.indices.length>best.indices.length?v:best,layout.variants[0]),kind=variant.kind
 const stages=['Token 化与输入嵌入','位置与输入归一化','序列混合 / Attention','第一条残差与归一化','交叉读取 / FFN 输入','前馈计算与第二条残差','最终归一化与词表投影','下一 Token 概率']
 const playback=usePlayback(stages.length,`${model.id}:${variant.key}`)
 useEffect(()=>{setSelectedKey(null);setSelectedLayer(null);setCollapsed(false);setZoom(1)},[model.id])
 useEffect(()=>{const change=()=>setFullscreen(document.fullscreenElement===root.current);document.addEventListener('fullscreenchange',change);return()=>document.removeEventListener('fullscreenchange',change)},[])
 useEffect(()=>{if(!particle.current)return;const tween=gsap.to(particle.current,{attr:{cy:[1105,930,858,750,695,628,342,198][playback.frame]},duration:.65,ease:'power2.inOut'});return()=>{tween.kill()}},[playback.frame,model.id,variant.key])
 const go=(concept:string)=>{const core=plateCore[concept];if(core)onCore(core);else onConcept(concept)}
 const drawing:Drawing={model,layout,kind,marker,frame:playback.frame,go,
  node:(concept,label,x,y,w=220,h=44,detail='',tone='neutral',step)=>{
   const annotation=nodeFacts(model,{id:concept,label,concept,detail,role:['rmsnorm','layernorm','postnorm'].includes(concept)?'norm':'module',x,y})
   return <g className={`ap-operator ap-tone-${tone} ${step===playback.frame?'is-current':''}`}><rect x={x} y={y} width={w} height={h} rx="8"/><foreignObject x={x+2} y={y+1} width={w-4} height={h-2}><Term id={concept} onSelect={()=>go(concept)} annotation={annotation} className="ap-node-term"><strong>{label}</strong>{detail&&h>=39&&<small>{detail}</small>}</Term></foreignObject></g>
  },
  arrow:(path,tone='neutral',dotted=false)=><path d={path} className={`ap-connection ap-tone-${tone} ${dotted?'is-callout':''}`} markerEnd={dotted?undefined:`url(#${marker}-${tone})`}/>,
  add:(x,y,multiply=false,operation)=>{const info=junctionMeaning(operation??(multiply?'matmul':'residual'));return <g className="ap-junction"><circle cx={x} cy={y} r="17"/><foreignObject x={x-17} y={y-17} width="34" height="34"><Term id={info.concept} onSelect={()=>onCore(info.core)} annotation={`${info.title}：${info.meaning} ${info.formula}；主干宽度 ${model.width}`} className="ap-add-term">{multiply?'×':'+'}</Term></foreignObject></g>},
 }
 const togglePanel=(i:number)=>setOpen(old=>old.map((v,j)=>i===j?!v:v))
 const chooseVariant=(key:string,index:number|null=null)=>{setSelectedKey(key);setSelectedLayer(index);setCollapsed(false)}
 const makeFullscreen=async()=>{setError('');try{if(document.fullscreenElement)await document.exitFullscreen();else await root.current?.requestFullscreen()}catch{setError('浏览器暂不支持全屏，可使用缩放与拖动画布。')}}
 return <section ref={root} className={`ap-plate ${fullscreen?'is-fullscreen':''}`} aria-label={`${model.name} 论文式架构精读图`}>
  <header className="ap-header"><div><span className="ap-eyebrow">ARCHITECTURE / 结构精读</span><h3>{model.name}<span>{model.size}</span></h3><p>真实主干、残差路径与算子内部 · 悬停或键盘聚焦查看解释，点击进入计算动画</p></div><div className="ap-tools"><button type="button" aria-label="缩小架构图" disabled={zoom<=.75} onClick={()=>setZoom(z=>Math.max(.75,z-.25))}>−</button><output aria-live="polite">{Math.round(zoom*100)}%</output><button type="button" aria-label="放大架构图" disabled={zoom>=2} onClick={()=>setZoom(z=>Math.min(2,z+.25))}>+</button><button type="button" onClick={()=>{setZoom(1);viewport.current?.scrollTo(0,0)}}>复位</button><button type="button" onClick={makeFullscreen}>{fullscreen?'退出全屏':'全屏'}</button></div></header>
  <div className="ap-variant-controls" aria-label="查看不同结构子组">{layout.variants.map(v=><button type="button" key={v.key} onClick={()=>chooseVariant(v.key)} className={v.key===variant.key?'is-selected':''} aria-pressed={v.key===variant.key}><i className={`ap-key-${isState(v.kind)?'state':v.kind.ffn==='dense'?'dense':'expert'}`}/>{mainLabel(model,v.kind)}{!v.kind.standalone&&` + ${v.kind.ffn==='dense'?'Dense':'MoE'}`}{v.kind.nope?' · NoPE':''}<b>× {v.indices.length}</b></button>)}</div>
  <div className="ap-selection-note">{model.id==='transformer'?'独立 Encoder 6 层 + Decoder 6 层；交叉注意力由源句提供 K / V':selectedLayer!==null?`正在查看 L${selectedLayer+1} · 同结构共 ${variant.indices.length} ${kind.standalone?'个块':'层'}`:`当前展示：${variant.indices.length} / ${model.layers} ${kind.standalone?'个独立块':'层'} · 选择子组或下方层序号切换内部结构`}<span>{layout.source}</span></div>
  {error&&<p role="status" className="ap-error">{error}</p>}
  <div ref={viewport} className="ap-viewport" tabIndex={0} role="region" aria-label="可滚动架构画布；拖动空白处平移" onPointerDown={event=>{if(event.button!==0||(event.target as Element).closest('button,a,input'))return;const element=viewport.current;if(!element)return;drag.current={x:event.clientX,y:event.clientY,left:element.scrollLeft,top:element.scrollTop};element.setPointerCapture(event.pointerId);element.classList.add('is-dragging')}} onPointerMove={event=>{if(!drag.current||!viewport.current)return;viewport.current.scrollLeft=drag.current.left+drag.current.x-event.clientX;viewport.current.scrollTop=drag.current.top+drag.current.y-event.clientY}} onPointerUp={()=>{drag.current=null;viewport.current?.classList.remove('is-dragging')}} onPointerCancel={()=>{drag.current=null;viewport.current?.classList.remove('is-dragging')}}>
   <div className="ap-paper" style={{width:`max(${1060*zoom}px, ${100*zoom}%)`}}><svg viewBox="0 0 1230 1250" className="ap-svg" role="group" aria-label={`${model.name}：底部输入、顶部输出；右侧是计算内部`}>
    <defs>{(['neutral','accent','purple','amber'] as Tone[]).map(tone=><marker key={tone} id={`${marker}-${tone}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" className={`ap-arrowhead ap-tone-${tone}`}/></marker>)}</defs>
    <text x="33" y="39" className="ap-figure-number">图 A · {model.id==='transformer'?'编码—解码结构':'整体模型与代表子组'}</text><text x="660" y="39" className="ap-figure-number">图 B–D · 子模块计算展开</text>
    {model.id==='transformer'?<TransformerBackbone d={drawing}/>:<Backbone d={drawing} variant={variant} collapsed={collapsed} onToggle={()=>setCollapsed(v=>!v)} particle={particle}/>}
    <Panel y={95} h={350} title={kind.standalone&&kind.ffn!=='none'?'B · 独立专家块':`B · ${isState(kind)?'状态更新':attentionLabels[kind.attention]}`} code={isState(kind)?'递推记忆 / 固定状态':'输入投影 → 序列混合 → 输出投影'} open={open[0]} onToggle={()=>togglePanel(0)}><AttentionPanel d={drawing}/></Panel>
    <Panel y={465} h={332} title={`C · ${kind.ffn==='none'?'块的计算边界':model.activation+' 前馈内部'}`} code={kind.ffn==='latent-moe'?'专家在低维 latent 空间内计算':kind.ffn==='moe'?'每个被选专家各自包含这组投影':'逐 Token 执行；不混合不同位置'} open={open[1]} onToggle={()=>togglePanel(1)}><FFNPanel d={drawing}/></Panel>
    <Panel y={817} h={385} title={`D · ${kind.ffn==='latent-moe'?'LatentMoE 路由':kind.ffn==='moe'?'专家路由与聚合':'历史记忆与缓存'}`} code={kind.ffn==='moe'||kind.ffn==='latent-moe'?`${model.size} 总量 / ${model.active} 激活 · 不等同实际 FLOPs`:'混合模型按子组分别核算缓存'} open={open[2]} onToggle={()=>togglePanel(2)}><ExpertPanel d={drawing}/></Panel>
   </svg></div>
  </div>
  <div className="ap-layer-sequence"><div><b>真实层序列</b><span>{model.id==='transformer'?'两座各 6 层的栈分别重复上图结构':'从左到右 = 从输入到输出；点击编号检查任意层'}{layout.context?` · 配置上下文 ${fmt(layout.context)}`:''}</span></div><div className="ap-layer-buttons" aria-label="选择主干层">{layout.layers.map(l=><button type="button" key={l.index} className={`${l.key===variant.key?'is-selected':''} ${selectedLayer===l.index?'is-focused':''} ap-key-${isState(l.kind)?'state':l.kind.ffn==='dense'?'dense':'expert'}`} title={`L${l.index+1} · ${mainLabel(model,l.kind)} · ${l.kind.ffn}${l.kind.nope?' · NoPE':''}`} aria-label={`查看第 ${l.index+1} 层：${mainLabel(model,l.kind)}，${l.kind.ffn}${l.kind.nope?'，NoPE':''}`} aria-pressed={selectedLayer===l.index} onClick={()=>chooseVariant(l.key,l.index)}>{l.index+1}</button>)}</div><div className="ap-legend"><span><i className="ap-key-dense"/>稠密 FFN / 注意力</span><span><i className="ap-key-expert"/>专家块 / MoE</span><span><i className="ap-key-state"/>线性 / SSM 状态层</span><span>虚线：展开关联 · 实线箭头：计算数据流</span></div></div>
  <Playback state={playback} steps={stages}/>
 </section>
}
