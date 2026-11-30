import { gelu, matmul, normalize, quantize, silu, softmax, topKRoute } from '../math.ts'
import { coreById } from './catalog.ts'
import type { CoreContext, CoreInput, CoreResult, CoreMatrix } from './types.ts'
type M=number[][]
const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,Number.isFinite(x)?x:a))
const sum=(x:number[])=>x.reduce((a,b)=>a+b,0)
const dot=(a:number[],b:number[])=>sum(a.map((v,i)=>v*b[i]))
const zeros=(n:number,d:number):M=>Array.from({length:n},()=>Array(d).fill(0))
const clone=(m:M)=>m.map(r=>[...r])
const transpose=(m:M):M=>m[0].map((_,i)=>m.map(r=>r[i]))
const sigmoid=(x:number)=>1/(1+Math.exp(-x))
const weight=(n:number,m:number,seed=1):M=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>Math.sin((i+1)*(j+2)+seed)*.48/Math.sqrt(n)))
const project=(x:M,d:number,seed=1):M=>matmul(x,weight(x[0].length,d,seed))
const add=(a:M,b:M)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]))
const scale=(a:M,s:number)=>a.map(r=>r.map(v=>v*s))
const error=(a:M,b:M)=>Math.max(...a.flat().map((v,i)=>Math.abs(v-b.flat()[i])))
const ff=(x:M,hidden:number,seed=1)=>{const up=project(x,hidden,seed),activated=up.map(r=>r.map(gelu)),down=weight(hidden,x[0].length,seed+1);return {up,activated,down,output:matmul(activated,down)}}
const rms=(x:M)=>x.map(r=>normalize(r,'rms'))
function matrix(id:string,label:string,values:M,description=''):CoreMatrix{return {id,label,values,shape:`[${values.length}, ${values[0]?.length??0}]`,description}}
export function computeCore(id:string,values:CoreInput={},frame=0,context?:CoreContext):CoreResult{
 const definition=coreById[id];if(!definition)throw new Error(`未知核心组件 ${id}`)
 const defaults=Object.fromEntries(definition.parameters.map(p=>[p.key,p.initial]));const v={...defaults,...values}
 const n=Math.round(clamp(v.tokens??6,4,12)),width=2*Math.round(clamp(v.width??4,4,8)/2)
 const supplied=context?.tokens
 if(supplied&&(!supplied.length||!supplied[0].length||supplied.some(r=>r.length!==supplied[0].length||r.some(z=>!Number.isFinite(z)))))throw new Error('共享输入必须是非空、有限、等宽的二维张量')
 const x:M=supplied?clone(supplied):Array.from({length:n},(_,i)=>Array.from({length:width},(_,j)=>Math.sin((i+1)*.73+j*.91)+.15*(i-j)))
 const T=x.length,d=x[0].length,heads=Math.round(clamp(v.heads??2,2,4)),kvHeads=Math.round(clamp(v.kvHeads??1,1,heads)),contextLength=Math.round(clamp(v.context??1024,16,65536)),window=Math.round(clamp(v.window??3,1,12)),topK=Math.round(clamp(v.topK??2,1,4)),temperature=clamp(v.scale??1,.1,16),decay=clamp(v.decay??.8,.01,.999),beta=clamp(v.beta??.7,0,1),position=Math.round(clamp(v.position??3,0,65536))
 const fi=Math.round(clamp(frame,0,definition.steps.length-1))
 const result:CoreResult={id,frame:fi,stage:definition.steps[fi],matrices:[],nodes:[],edges:[],metrics:[],tokens:x.map((_,i)=>`t${i}`),note:definition.assumptions}
 const put=(mid:string,label:string,a:M,description='')=>{result.matrices.push(matrix(mid,label,a,description));return a}
 const metric=(label:string,value:number,unit:string,description:string)=>result.metrics.push({label,value,unit,description})
 const connect=(source:string,target:string,label?:string,kind:'data'|'residual'|'control'='data')=>result.edges.push({source,target,label,kind,active:true})
 put('input','共享输入 X',x,'所有对照分支使用同一份输入向量。')
 const readQKV=(key:'q'|'k'|'v',seed:number)=>{const a=context?.[key];if(a&&(!a.length||a.length!==T||a.some(row=>row.length!==d||row.some(z=>!Number.isFinite(z)))))throw new Error('QKV must match the finite input T × d shape');return a?clone(a):project(x,d,seed)}
 const q=readQKV('q',1),k=readQKV('k',2),val=readQKV('v',3)
 function attn(qq:M,kk:M,vv:M,mask:M,bias?:M){const logits=qq.map((r,i)=>kk.map((s,j)=>dot(r,s)/Math.sqrt(r.length)/temperature+(bias?.[i]?.[j]??0)));const weights=logits.map((r,i)=>softmax(r.map((z,j)=>mask[i][j]?z:-Infinity)));return {scores:logits,weights,output:matmul(weights,vv)}}
 const causal=x.map((_,i)=>x.map((_,j)=>Number(j<=i)))
 const causalQkv=()=>{put('q','Query Q',q);put('k','Key K',k);put('v','Value V',val);connect('input','q','Wq');connect('input','k','Wk');connect('input','v','Wv')}
 const attentionEdges=()=>{connect('q','scores','QKᵀ');connect('k','scores','QKᵀ');connect('scores','weights','softmax');connect('weights','output','PV');connect('v','output','Value')}
 if(id==='A20'){
  // Four actual residual layers, never a weighted mixture of unrelated outputs.
  let h=clone(x);const schedule=[0,0,0,1];put('layer-schedule','三层 Delta + 一层全局注意力',[schedule],'0=Gated DeltaNet, 1=full causal attention；四层教学周期，不等于整个模型。')
  for(let layer=0;layer<4;layer++){
   const child=computeCore(schedule[layer]?'A08':'A14',v,99,{tokens:h}),branch=child.matrices.find(m=>m.id==='output')!.values
   h=add(h,branch);put(`layer-${layer}`,`第 ${layer+1} 层：${schedule[layer]?'Full Attention':'Gated DeltaNet'} + Residual`,h)
   connect(layer?`layer-${layer-1}`:'input',`layer-${layer}`,schedule[layer]?'全历史因果读取':'门控状态递推');connect('layer-schedule',`layer-${layer}`,'层类型','control')
  }
  put('output','四层顺序执行输出',h);connect('layer-3','output','周期末输出');metric('固定状态层',3,'layers','明确展示 3:1 教学周期；与层内并行融合不同。');metric('完整 KV 层',1,'layers','四层周期中只有全注意力层保存完整 KV。');metric('周期缓存与状态',3*d*d*2+contextLength*2*heads*d*2,'bytes','三份 d×d FP16 Delta 状态，加一层 FP16 完整 MHA KV。');result.note+=' A20 固定展示 3 个 Gated DeltaNet 残差层之后 1 个全注意力残差层；是四层教学周期，不自动冒充所选模型的完整层列表。'
 }
 else if(id[0]==='A'&&!['A11','A12','A14','A15'].includes(id)||id==='D07'||id==='G01'||id==='G02'||id==='G09'){
  causalQkv()
  let qq=q,kk=k,vv=val;let mask=clone(causal),bias:M|undefined
  if(id==='A01')mask=zeros(T,T).map(r=>r.map(()=>1))
  if(id==='A07'||id==='A18'&&Math.round(v.mode??0)===1)mask=x.map((_,i)=>x.map((_,j)=>Number(j<=i&&j>i-window)))
  if(id==='A18'&&Math.round(v.mode??0)===2)mask=x.map((_,i)=>x.map((_,j)=>Number(j<=i&&(j%2===0||j===i))))
  if(id==='A09')mask=x.map((_,i)=>x.map((_,j)=>Number(j<=i&&(j%2===0||j===i))))
  if(id==='A10'){
   const iq=project(x,Math.max(2,d/2),21),ik=project(x,Math.max(2,d/2),22),indexScores=iq.map(r=>ik.map(z=>Math.max(0,dot(r,z))))
   mask=indexScores.map((r,i)=>{const indices=r.map((z,j)=>({z,j})).filter(z=>z.j<=i).sort((a,b)=>b.z-a.z||a.j-b.j).slice(0,topK).map(z=>z.j);return r.map((_,j)=>Number(indices.includes(j)))})
   put('index-scores','轻量索引器 ReLU 分数',indexScores);connect('input','index-scores','索引投影');connect('index-scores','scores','Top-k 掩码','control')
  }
  if(id==='A17'||id==='D07'){qq=rms(q);kk=rms(k);put('q-normalized','归一化 Q',qq);put('k-normalized','归一化 K',kk);connect('q','q-normalized','RMS');connect('k','k-normalized','RMS')}
  if(id==='A19')bias=x.map((_,i)=>x.map((_,j)=>-beta*Math.max(0,i-j)))
  if(id==='A06'){
   const rank=Math.max(2,d/2),latent=project(x,rank,11),contentK=project(latent,d,12),contentV=project(latent,d,13),rotaryK=rotate(project(x,2,14),position),rotaryQ=rotate(project(x,2,15),position)
   put('latent','潜在内容 C',latent);put('rotary-key','解耦旋转 Key',rotaryK);put('rotary-query','解耦旋转 Query',rotaryQ);kk=contentK;vv=contentV
   // Content and rotary contributions share the same total key dimension scale.
   bias=rotaryQ.map(r=>rotaryK.map(z=>dot(r,z)/Math.sqrt(d+2)/temperature))
   qq=scale(q,Math.sqrt(d/(d+2)))
   connect('input','latent','降维');connect('latent','k','恢复内容');connect('latent','v','恢复 Value');connect('input','rotary-key','独立辅助 Key 投影 + RoPE');connect('input','rotary-query','独立辅助 Query 投影 + RoPE');connect('rotary-key','scores','位置点积');connect('rotary-query','scores','位置点积')
   metric('标准 KV',contextLength*2*heads*d*2,'bytes','单层 FP16 MHA，2 × Query头数 × 头维度 × 上下文。');metric('潜在 KV',contextLength*(rank+2)*2,'bytes','单层 FP16：潜在秩 r + 旋转 Key 维度 2；不缓存展开 KV。')
   result.note+=' MLA 显式恢复内容用于教学；内容与旋转点积使用总维度 sqrt(d+2) 缩放。'
  }
  let a=attn(qq,kk,vv,mask,bias)
  if(id==='A06'){
   const latent=project(x,Math.max(2,d/2),11),nope=context?.model?.config.mla_use_nope===true,auxiliaryK=project(x,2,14),rotaryK=nope?auxiliaryK:rotate(auxiliaryK,position),headOutputs:M[]=[],lastWeights:M=[]
   for(let h=0;h<heads;h++){
    const hq=project(x,d,1+h*5),hk=project(latent,d,12+h*5),hv=project(latent,d,13+h*5),auxiliaryQ=project(x,2,15+h*5),rq=nope?auxiliaryQ:rotate(auxiliaryQ,position),denom=Math.sqrt(d+2),scores=hq.map((r,t)=>hk.map((z,j)=>(dot(r,z)+dot(rq[t],rotaryK[j]))/denom/temperature)),weights=scores.map((r,t)=>softmax(r.map((z,j)=>mask[t][j]?z:-Infinity))),output=matmul(weights,hv)
    headOutputs.push(output);lastWeights.push(weights[T-1]);if(h===0)a={scores,weights,output}
   }
   const merged=x.map((_,t)=>headOutputs.flatMap(h=>h[t]));put('head-outputs','潜在多头读取的拼接输出',merged);put('head-weights','各 Query 头最后一行概率',lastWeights);a.output=project(merged,d,8);connect('latent','head-outputs','共享潜在内容，各头恢复');connect('head-outputs','output','输出投影');metric('Query 头数',heads,'heads','每个 Query 头有独立内容/位置投影，共享压缩 KV 和旋转 Key。')
   if(nope){bias=undefined;result.matrices=result.matrices.filter(m=>!['rotary-key','rotary-query'].includes(m.id));put('auxiliary-key','未旋转辅助 Key（保留额外维度）',auxiliaryK);put('auxiliary-query','未旋转辅助 Query',project(x,2,15));connect('input','auxiliary-key','辅助 Key 投影，不旋转');connect('input','auxiliary-query','辅助 Query 投影，不旋转');connect('auxiliary-key','scores','未旋转辅助点积');connect('auxiliary-query','scores','未旋转辅助点积');result.note+=' mla_use_nope=true 只跳过 RoPE，仍保留辅助 Query/Key 投影并参与 d+2 维打分；概念压缩缓存仍为 r+2。公开 HF 实现可能缓存展开后的 Key/Value，本项概念载荷不冒充该后端实际占用。'}
  }
  if(['A03','A04','A05'].includes(id)){
   const groups=id==='A03'?heads:id==='A04'?1:kvHeads,headOutputs:M[]=[],lastWeights:number[][]=[]
   for(let h=0;h<heads;h++){const g=Math.floor(h*groups/heads),hq=project(x,d,1+h*5),hk=project(x,d,2+g*5),hv=project(x,d,3+g*5),ha=attn(hq,hk,hv,mask);headOutputs.push(ha.output);lastWeights.push(ha.weights[T-1]);if(h===0){a=ha;qq=hq;kk=hk;vv=hv}}
   put('head-map','Query 头 → KV 组',Array.from({length:heads},(_,h)=>[h,Math.floor(h*groups/heads)]),'映射 floor(h × KV组数 / Query头数)，允许不等分教学配置。')
   const merged=x.map((_,t)=>headOutputs.flatMap(h=>h[t]));put('head-outputs','拼接所有头',merged);a.output=project(merged,d,8)
   put('head-weights','各头最后 Query 权重',lastWeights);connect('head-map','k','KV共享映射','control');connect('head-map','v','KV共享映射','control');connect('weights','head-outputs','每头读取');connect('head-outputs','output','输出投影')
   put('head-groups','每 Query 头的 KV 组',Array.from({length:heads},(_,h)=>[Math.floor(h*groups/heads)]));metric('Query 头数',heads,'heads','每个头独立生成 Query。');metric('KV 头数',groups,'heads','每组拥有一份独立 Key 和 Value。');metric('缓存有效载荷',contextLength*2*groups*d*2,'bytes','单层 FP16；教学每头维度等于 width，投影后合并回 width。')
  }
  if(id==='A16'){
   const sink=beta;a.weights=a.scores.map((r,i)=>softmax([...r.map((z,j)=>mask[i][j]?z:-Infinity),sink]));a.output=matmul(a.weights.map(r=>r.slice(0,T)),vv)
   put('sink','零 Value Sink',[[sink,...Array(Math.max(0,d-1)).fill(0)]]);connect('sink','weights','分母中的额外 logit');metric('Sink 概率',a.weights[T-1][T],'probability','最后一个 Query 留给零 Value 的概率。')
  }
  if(id==='A13'){const gate=project(x,d,7).map(r=>r.map(sigmoid));put('gates','Sigmoid 输出门',gate);a.output=a.output.map((r,i)=>r.map((z,j)=>z*gate[i][j]));connect('input','gates','Wg, sigmoid');connect('gates','output','逐元素门控','control')}
  if(id==='G02'){
   qq=[q[T-1]];mask=[Array(T).fill(1)];a=attn(qq,k,val,mask);put('cache','已有与新增 KV',k.map((r,i)=>[...r,...val[i]]));connect('k','cache','追加');connect('v','cache','追加');connect('cache','scores','读取历史')
  }
  for(const [mid,a] of [['q',id==='G02'?[q[T-1]]:q],['k',kk],['v',vv]] as const){const m=result.matrices.find(m=>m.id===mid);if(m){m.values=a;m.shape=`[${a.length}, ${a[0].length}]`}}
  put('scores','未屏蔽有限分数 L',a.scores,'未来位置通过单独 mask 隐藏；避免在数值画布中渲染无穷大。');put('weights','注意力概率 P',a.weights);result.mask=mask;result.selected=mask[mask.length-1].flatMap((z,j)=>z?[j]:[]);result.weights=a.weights[a.weights.length-1]
  if(bias)put('bias','加性分数偏置',bias)
  if(id==='G09'){
   const flash=onlineAttention(q,k,val,2,temperature);put('reference','全量 Attention 参考',a.output);put('block-trace','末行在线状态 [块末,m,l,误差]',flash.trace);a.output=flash.output
   const names=['在线最大值 m','在线分母 l','与当前前缀精确输出误差'];result.series=names.map((label,j)=>({label,values:flash.trace.map(row=>({x:row[0],y:row[j+1]}))}))
   metric('最大绝对误差',error(a.output,result.matrices.find(m=>m.id==='reference')!.values),'absolute','与物化完整因果 softmax 的同输入参考比较。');metric('完整分数 / 权重',2*T*T,'elements','朴素实现保存分数和概率两个 T×T 中间矩阵。');metric('在线工作空间',T*(d+2)+T*2,'elements','Q整块教学实现：T×d 输出累加、每行 m/l 与 T×block_size 分数；不含公共 QKV/最终输出。');connect('scores','block-trace','按两 Key 一块');connect('block-trace','output','u/l')
   result.note+=' 工作空间数字是所述算法工作集估算；网页为核对同时保存了完整参考矩阵，因此它不是此页面的实测内存占用。'
  }
  put('output','输出 O',a.output);attentionEdges();if(id==='A17'||id==='D07'){result.edges=result.edges.filter(e=>!(e.target==='scores'&&(e.source==='q'||e.source==='k')));connect('q-normalized','scores','归一化 Q');connect('k-normalized','scores','归一化 K')};const actualHeads=['A03','A04','A05','A06'].includes(id)?heads:1,pairs=sum(mask.flat());metric('可见连接',pairs,'pairs','二值掩码中允许读取的 Query–Key 对数，未乘头数。');metric('Attention 乘加',2*pairs*actualHeads*(2*d+(id==='A06'?2:0)),'FLOPs',`仅 QKᵀ 与 PV；实际 ${actualHeads} 个 Query 头，Key 维度 ${d+(id==='A06'?2:0)}、Value 维度 ${d}，每乘加计 2；不含投影、softmax、门控与索引器。`)
  if(['A03','A04','A05','A06'].includes(id)){
   const groups=id==='A03'?heads:id==='A04'?1:kvHeads,rank=Math.max(2,d/2),parameters=id==='A06'?d*rank+2*heads*rank*d+heads*d*d+heads*d*2+d*2+heads*d*d:heads*d*d+2*groups*d*d+heads*d*d
   metric('投影权重参数',parameters,'parameters','按实际机制计算无偏置 Q、K、V 与输出投影；MLA 含共享低秩映射和辅助 Q/K 投影，NoPE 仍保留辅助权重。');metric('投影乘加',2*T*parameters,'FLOPs','这些线性投影逐 Token 各执行一次，乘与加各计一；不含打分与读取。')
  }
  if(id==='G01'){
   put('attention-output','所有前缀位置的 Attention 输出',a.output);put('cache','实际前缀 Key + Value',k.map((r,t)=>[...r,...val[t]]));const logits=project([a.output[T-1]],5,90),probabilities=[softmax(logits[0])];put('vocabulary-logits','末位置词表投影',logits);put('next-token','下一 Token greedy ID',[[argmax(probabilities[0])]]);const out=result.matrices.find(m=>m.id==='output')!;out.values=probabilities;out.shape='[1, 5]';out.label='下一 Token 词表概率';result.edges=result.edges.filter(e=>e.target!=='output');connect('k','cache','保存全部前缀');connect('v','cache','保存全部前缀');connect('weights','attention-output','PV');connect('v','attention-output','Value');connect('attention-output','vocabulary-logits','末位置 LM 投影');connect('vocabulary-logits','output','softmax');connect('output','next-token','argmax');metric('新增 Query',T,'tokens','Prefill 同时计算提示词中的所有 Query。')
  }
  if(id==='A08'){put('visible-history','各位置可读取历史数量',causal.map(r=>[sum(r)]));result.series=[{label:'全局因果连接随长度增长',values:Array.from({length:T},(_,i)=>({x:i+1,y:(i+1)*(i+2)/2}))}];metric('末 Query 完整历史',T,'tokens','无局部窗口下界；当前所有前缀 Token 都可见。');connect('visible-history','scores','完整历史范围','control')}
  if(id==='G02')metric('新增 Query',1,'tokens','Decode 仅计算当前新 Token 的 Query。')
 }
 else if(['A11','A12','A14','A15'].includes(id)||id[0]==='F'){
  const deltaPath=['A14','A15','F04'].includes(id),diagonal=id==='F01'||id==='F02'
  if(!diagonal)causalQkv()
  let S=zeros(d,d),h=Array(d).fill(0),z=Array(d).fill(0);const states:M[]=[],outputs:M=[],gates:M=[],predictions:M=[],errors:M=[],writes:M=[],decays:M=[]
  const keyNorm=k.map(r=>{const norm=Math.sqrt(dot(r,r));return r.map(z=>z/Math.max(norm,1e-12))})
  const mode=['A11','F01','F02'].includes(id)?0:Math.round(v.mode??0),chunk=mode===1?2:1
  const selectiveDelta=project(x,d,17),selectiveB=project(x,d,18),selectiveC=project(x,d,19),writeGates=project(x,1,20).map(r=>[beta*sigmoid(r[0])]),affineA:M[]=[],affineB:M[]=[]
  // Chunk mode preserves loop order and carries the same boundary state. It is an educational schedule, not a GPU kernel.
  for(let start=0;start<T;start+=chunk)for(let t=start;t<Math.min(start+chunk,T);t++){
   if(diagonal){
    const aa=x[t].map((_,j)=>id==='F01'?decay**(j+1):Math.exp(-Math.log1p(Math.exp(selectiveDelta[t][j]))*(j+1)))
    const bb=x[t].map((_,j)=>id==='F01'?beta:(aa[j]-1)/(-(j+1))*sigmoid(selectiveB[t][j]))
    const cc=x[t].map((_,j)=>id==='F01'?1:sigmoid(selectiveC[t][j]))
    const old=h.map((z,j)=>z*aa[j]),write=x[t].map((z,j)=>z*bb[j]);h=old.map((z,j)=>z+write[j]);gates.push(aa);decays.push(old);writes.push(write);predictions.push(Array(d).fill(0));errors.push(x[t]);outputs.push(h.map((z,j)=>z*cc[j]));states.push([[...h]])
   }else if(id==='A11'){
    const kt=k[t].map(z=>z>=0?z+1:Math.exp(z)),qt=q[t].map(z=>z>=0?z+1:Math.exp(z)),prior=clone(S),write=kt.map(a=>val[t].map(b=>a*b));S=add(prior,write);z=z.map((a,j)=>a+kt[j]);outputs.push(Array.from({length:d},(_,j)=>sum(qt.map((a,i)=>a*S[i][j]))/(dot(qt,z)+1e-6)));states.push(clone(S));gates.push(Array(d).fill(1));decays.push(prior.flat());writes.push(write.flat());predictions.push(Array(d).fill(0));errors.push(val[t])
   }else{
    const a=id==='F04'?Array(d).fill(1):id==='F03'?Array(d).fill(sigmoid(sum(x[t])/d)):id==='A15'?x[t].map((_,i)=>decay*sigmoid(selectiveDelta[t][i])):id==='A14'?Array(d).fill(decay*sigmoid(selectiveDelta[t][0])):Array(d).fill(decay)
    const kt=deltaPath?keyNorm[t]:k[t],retained=S.map((r,i)=>r.map(z=>z*a[i])),prediction=Array.from({length:d},(_,j)=>sum(kt.map((z,i)=>z*retained[i][j]))),err=val[t].map((z,j)=>z-(deltaPath?prediction[j]:0)),rate=deltaPath?writeGates[t][0]:['F05','F06'].includes(id)?beta:1,write=kt.map(z=>err.map(e=>rate*z*e))
    affineA.push(Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>((i===j?1:0)-(deltaPath?rate*kt[i]*kt[j]:0))*a[j])))
    affineB.push(kt.map(z=>val[t].map(v=>rate*z*v)))
    S=add(retained,write);outputs.push(Array.from({length:d},(_,j)=>sum(q[t].map((z,i)=>z*S[i][j]))));states.push(clone(S));gates.push(a);decays.push(retained.flat());predictions.push(prediction);errors.push(err);writes.push(write.flat())
   }
  }
  if(affineA.length){
   const composedA:M=[],composedB:M=[];let boundary=zeros(d,d)
   for(let start=0;start<T;start+=2){
    const A1=affineA[start],B1=affineB[start],first=add(matmul(A1,boundary),B1),hasSecond=start+1<T
    const A=hasSecond?matmul(affineA[start+1],A1):A1,B=hasSecond?add(matmul(affineA[start+1],B1),affineB[start+1]):B1,last=add(matmul(A,boundary),B)
    composedA.push(A.flat());composedB.push(B.flat())
    if(mode===1){states[start]=first;outputs[start]=matmul([q[start]],first)[0];if(hasSecond){states[start+1]=last;outputs[start+1]=matmul([q[start+1]],last)[0]}}
    boundary=last
   }
   put('affine-A','逐 Token 转移矩阵 Aₜ（按行展平）',affineA.map(a=>a.flat()));put('affine-B','逐 Token 写入矩阵 Bₜ（按行展平）',affineB.map(a=>a.flat()));put('block-A','两 Token 复合 A₂A₁',composedA);put('block-B','两 Token 复合 A₂B₁+B₂',composedB);connect('affine-A','block-A','矩阵复合');connect('affine-A','block-B','变换前一写入');connect('affine-B','block-B','加当前写入');connect('block-A','state','跨块转移');connect('block-B','state','块内累计写入')
  }
  if(deltaPath){put('normalized-key','单位 Key',keyNorm);put('write-gates','输入生成的写入门 βₜ',writeGates);connect('input','write-gates','β × sigmoid(XWβ)');connect('write-gates','write','控制写入','control')}
  put('old-state','最后一步之前的状态',T>1?states[T-2]:zeros(d,d))
  put('gates',id==='F02'?'输入选择的离散转移 Ā':'每步保留门 α',gates);put('decayed','最后一步旧状态衰减',diagonal?[decays[T-1]]:Array.from({length:d},(_,i)=>decays[T-1].slice(i*d,(i+1)*d)));put('prediction','每步 Value 预测',predictions);put('error','每步写入误差',errors);put('write','最后一步写入',diagonal?[writes[T-1]]:Array.from({length:d},(_,i)=>writes[T-1].slice(i*d,(i+1)*d)));put('state','最终矩阵状态',states[T-1]);put('output','逐 Token 读取输出',outputs);result.stateTrace=states
  result.series=[{label:'状态 Frobenius 范数',values:states.map((a,i)=>({x:i+1,y:Math.sqrt(sum(a.flat().map(z=>z*z)))}))}]
  connect('input','gates',id==='F01'?'固定系数':'选择性系数');connect('gates','decayed','遗忘','control');connect('old-state','decayed','上一步状态','residual');connect('decayed','prediction','kᵀS');connect(deltaPath?'normalized-key':'k','prediction','Key');if(deltaPath)connect('k','normalized-key','L2 norm');connect('prediction','error','减去预测');connect('v','error','新 Value');connect('error','write','外积纠错');connect(deltaPath?'normalized-key':'k','write','Key');connect('decayed','state','保留状态');connect('write','state','添加更新');connect('state','output','读取');connect('q','output','Query')
  metric('固定状态',diagonal?d:id==='A11'?d*d+d:d*d,'elements','不随上下文增长；线性注意力另有 d 维归一化向量 z。');metric('状态有效载荷',(diagonal?d:id==='A11'?d*d+d:d*d)*2,'bytes','教学单层单状态 FP16，不含 QKV 临时量。');metric('状态更新次数',T,'tokens','每个输入 Token 恰好推进一次状态。');metric('执行块数',Math.ceil(T/chunk),'blocks','mode 只改变分块边界，同一递推与同一顺序。')
  if(id==='A11'){const featureQ=q.map(r=>r.map(z=>z>=0?z+1:Math.exp(z))),featureK=k.map(r=>r.map(z=>z>=0?z+1:Math.exp(z)));put('feature-q','正值 Query 特征 φ(q)',featureQ);put('feature-k','正值 Key 特征 φ(k)',featureK);put('normalizer','累积归一化向量 z',[z]);put('denominator','最后 Query 的 φ(q)ᵀz+ε',[[dot(featureQ[T-1],z)+1e-6]]);result.edges=result.edges.filter(e=>!((e.source==='q'&&e.target==='output')||(e.source==='k'&&e.target==='write')));connect('q','feature-q','ELU+1');connect('k','feature-k','ELU+1');connect('feature-k','write','与 Value 外积');connect('feature-k','normalizer','求和');connect('feature-q','denominator','内积');connect('normalizer','denominator','归一化状态');connect('normalizer','output','分母依赖');connect('denominator','output','除法');connect('feature-q','output','正值 Query 读取')}
  if(id==='F03'){const kernel=x.map((_,i)=>x.map((_,j)=>{let a=Number(j<=i);for(let r=j+1;r<=i;r++)a*=gates[r][0];return a})),batch=matmul(q.map(qi=>k.map(kj=>dot(qi,kj))).map((row,i)=>row.map((z,j)=>z*kernel[i][j])),val);put('kernel','半可分离核 Lᵢⱼ=∏ aᵣ',kernel);put('batch-output','半可分离批量计算参考',batch);metric('SSD 批量 / 递推误差',error(outputs,batch),'absolute','用真实衰减连乘核 (QKᵀ ⊙ L)V 对照状态递推。');connect('gates','kernel','区间连乘');connect('kernel','batch-output','半可分离加权');connect('q','batch-output','QKᵀ');connect('k','batch-output','QKᵀ');connect('v','batch-output','读取 V')}
  if(id==='F02'){put('selective-b','输入选择 B',selectiveB.map(r=>r.map(sigmoid)));put('selective-c','输入选择 C',selectiveC.map(r=>r.map(sigmoid)));connect('input','selective-b','WB');connect('input','selective-c','WC');connect('selective-b','write','离散化 B');connect('selective-c','output','C读取')}
  if(!deltaPath){
   result.matrices=result.matrices.filter(m=>!['prediction','error'].includes(m.id))
   connect(diagonal?'input':'v','write',diagonal?'离散输入系数 × x':'Value 外积写入')
   if(diagonal){connect('input','gates',id==='F01'?'固定对角系数':'softplus Δ → exp(ΔA)');connect('write','state','输入写入');connect('state','output',id==='F01'?'固定 C':'输入选择 C');result.edges=result.edges.filter(e=>!['q','k','v'].includes(e.source))}
  }
  result.note+=id==='A11'?' 正值核化注意力使用 S 与 z 两份累积状态；本项不提供并行分块模式。':diagonal?' 此处状态是 d 维向量；展示真实系数递推，不声称实现并行内核。':' mode=1 使用两步仿射复合 A₂A₁ 与 A₂B₁+B₂ 直接计算块末状态；这是数学分块算法，未复现并行 GPU 内核。'
 }
 else if(id[0]==='B'||id==='G12'){
  let base=x;const hidden=id==='B03'?d:2*d,experts=id==='B03'?8:4
  if(id==='B01'){
   const f=ff(x,2*d,31);put('up','上投影',f.up);put('activation','GELU 中间层',f.activated);put('output','稠密 FFN 输出',f.output);connect('input','up','Wup');connect('up','activation','GELU');connect('activation','output','Wdown');metric('激活参数',4*d*d,'parameters','单个两层 FFN，隐藏维度 2d，无偏置。');metric('FFN 乘加',8*T*d*d,'FLOPs','所有 Token 使用完整 FFN，不含非线性算量。')
  }else{
   if(id==='B11'){base=project(x,Math.max(2,d/2),35);put('latent','低维输入',base);connect('input','latent','低秩压缩')}
   if(id==='B12'){const dense=ff(x,2*d,31);put('dense','前置 Dense FFN',dense.output);base=add(x,dense.output);put('dense-residual','Dense 残差输出',base);connect('input','dense','Dense');connect('input','dense-residual','残差','residual');connect('dense','dense-residual','加法')}
   const logits=project(base,experts,40),useSigmoid=Math.round(v.mode??0)===1,load=Array(experts).fill(0),affinities:M=[],routing:M=[],allIndices:number[][]=[],outputs:M=[],expertValues:M=[],initialBias=Array(experts).fill(0)
   for(let t=0;t<T;t++){
    const route=topKRoute(logits[t].map(z=>z/temperature),Math.min(topK,experts),initialBias,useSigmoid?'sigmoid':'softmax');affinities.push(route.affinities);allIndices.push(route.indices);routing.push(Array.from({length:experts},(_,e)=>route.indices.includes(e)?route.weights[route.indices.indexOf(e)]:0));route.indices.forEach(e=>load[e]++)
    const one=Array(base[0].length).fill(0)
    for(let e=0;e<experts;e++){
     const out=ff([base[t]],hidden,50+3*e).output[0];if(t===T-1)expertValues.push(out)
     const ri=route.indices.indexOf(e);if(ri>=0)out.forEach((z,j)=>one[j]+=route.weights[ri]*z)
    }
    outputs.push(one)
   }
   let out=outputs
   if(id==='B04'){const shared=ff(base,2*d,80).output;put('shared','常开共享专家',shared);out=add(out,shared);connect('input','shared','始终执行');connect('shared','output','共享分支相加')}
   if(id==='B11'){put('latent-output','潜在专家聚合',out);out=project(out,d,36);connect('latent-output','output','恢复隐藏维度')}
   if(id==='B12')out=add(base,out)
   if(id==='B05')out=allIndices.map(ids=>Array.from({length:experts},(_,e)=>Number(ids.includes(e))))
   if(id==='B06'||id==='B07')out=routing
   const freq=load.map(z=>z/(T*Math.min(topK,experts))),meanP=Array.from({length:experts},(_,e)=>sum(affinities.map(r=>r[e]))/T),loss=experts*dot(freq,meanP)
   if(id==='B08'){out=[freq,meanP];metric('负载平衡损失',loss,'loss','E × Σ f_e p_e；f 为归一化 Top-k 分配频率。')}
   let nextIndices:number[][]|undefined,nextRouting:M|undefined
   if(id==='B09'){
    const meanLoad=sum(load)/experts,bias=load.map(z=>beta*Math.sign(meanLoad-z));put('route-bias','负载反馈后的选择偏置',[bias]);nextIndices=[];nextRouting=[];out=logits.map((r)=>{const chosen=topKRoute(r.map(z=>z/temperature),Math.min(topK,experts),bias,useSigmoid?'sigmoid':'softmax');nextIndices!.push(chosen.indices);nextRouting!.push(r.map((_,e)=>chosen.indices.includes(e)?chosen.weights[chosen.indices.indexOf(e)]:0));return r.map((_,e)=>Number(chosen.indices.includes(e)))})
    put('selection-before','反馈前选择索引',allIndices);put('selection-after','反馈后下一轮选择索引',nextIndices);put('routing-before','反馈前混合权重',routing);put('routing-after','反馈后亲和度归一化权重',nextRouting)
    connect('load','route-bias','低载增 / 高载减','control');connect('route-bias','selection','仅改变下轮选择','control')
   }
   put('logits','专家原始 Logits',logits);put('affinities',useSigmoid?'Sigmoid 亲和度':'Softmax 亲和度',affinities);put('selection','当前阶段所选专家索引',nextIndices&&fi>=3?nextIndices:allIndices);put('routing','当前阶段稀疏混合权重',nextRouting&&fi>=3?nextRouting:routing);put('load','反馈前每专家分配次数',[load]);put('expert-output','末 Token 的各专家输出',expertValues);put('output',id==='B08'?'负载与概率统计':id==='B09'?'下一轮选择指示矩阵':'专家聚合输出',out)
   result.selected=nextIndices&&fi>=3?nextIndices[T-1]:allIndices[T-1];result.scores=logits[T-1];result.weights=nextRouting&&fi>=3?nextRouting[T-1]:routing[T-1]
   if(id==='B10'){
    const dispatch:M=[],gathered:M=[],contributions:M=[]
    for(let t=0;t<T;t++)for(const e of allIndices[t]){const value=ff([base[t]],hidden,50+3*e).output[0];dispatch.push([t,e,routing[t][e]]);gathered.push(value);contributions.push(value.map(z=>z*routing[t][e]))}
    put('dispatch-map','[Token 索引, 专家索引, 归一化权重]',dispatch);put('gathered-experts','实际派发后取回的专家结果',gathered);put('weighted-contributions','逐派发项的权重 × 专家结果',contributions);connect('selection','dispatch-map','Token / expert 索引');connect('dispatch-map','gathered-experts','gather');connect('gathered-experts','weighted-contributions','乘对应权重');connect('routing','weighted-contributions','gather 对应权重');connect('weighted-contributions','output','按 Token scatter-add')
   }
   const origin=id==='B11'?'latent':id==='B12'?'dense-residual':'input';connect(origin,'logits','路由线性');connect('logits','affinities','激活 / 温度');connect('affinities','selection','Top-k');connect('selection','routing','选择后归一化');connect('selection','load','计数');connect('selection','expert-output','派发','control');connect(origin,'expert-output','专家 FFN');connect('expert-output','output','专家结果');connect('routing','output','权重')
   metric('专家数量',experts,'experts','细粒度示例为 8 个窄专家，标准示例为 4 个宽专家。');metric('每 Token 激活专家',Math.min(topK,experts)+(id==='B04'?1:0),'experts','共享专家另计一个且不占 Top-k 配额。');metric('专家激活参数',2*base[0].length*hidden*Math.min(topK,experts)+(id==='B04'?4*d*d:0),'parameters','只统计所选专家两层无偏置权重；不含路由器和低秩映射。');metric('最大专家负载',Math.max(...load),'assignments','同一 Token 可分配给多个专家。')
   if(id==='G12'){put('devices','被选专家的设备',allIndices.map(r=>r.map(e=>e%2)));connect('selection','devices','expert mod 2');connect('devices','expert-output','All-to-all','control');metric('派发往返有效载荷',2*T*Math.min(topK,experts)*d*2,'bytes','2 设备 FP16 逻辑发送与返回上界，未扣除本地专家流量；不估计耗时。')}
   if(['B05','B06','B07','B08','B09'].includes(id))result.matrices=result.matrices.filter(m=>m.id!=='expert-output')
   if(['B05','B08','B09'].includes(id)){result.edges=result.edges.filter(e=>!(e.source==='routing'&&e.target==='output'));connect('selection','output',id==='B08'?'离散负载':'选择指示矩阵')}
   if(id==='B08'){connect('load','output','归一化频率 f');connect('affinities','output','均值概率 p')}
  }
 }
 else if(id[0]==='C'){
  const pairs=Math.floor(d/2),baseFreq=Array.from({length:pairs},(_,i)=>10000**(-2*i/d));let frequencies=[...baseFreq],source=x,output:M,amplitude=1
  if(id==='C08')frequencies=frequencies.map(z=>z/temperature)
  if(id==='C04')frequencies=frequencies.map((z,i)=>i<Math.max(1,Math.floor(pairs/2))?z:0)
  if(id==='C07'){
   const low=Math.max(0,Math.floor(d*Math.log(contextLength/(32*2*Math.PI))/(2*Math.log(10000)))),high=Math.min(d-1,Math.ceil(d*Math.log(contextLength/(2*Math.PI))/(2*Math.log(10000))))
   const gamma=frequencies.map((_,i)=>1-clamp((i-low)/Math.max(high-low,.001),0,1));frequencies=frequencies.map((z,i)=>(1-gamma[i])*z/temperature+gamma[i]*z);amplitude=1+.1*Math.log(temperature);put('frequency-blend','高频保留权重 γ',[gamma]);metric('Q/K 幅度修正',amplitude,'multiplier','常用 YaRN 近似 1 + 0.1 ln(s)；真实实现受模型配置影响。');metric('Attention Logit 修正',amplitude**2,'multiplier','Q 和 K 分别乘 m，因此点积乘 m²。');result.note+=' YaRN 采用 βslow=1、βfast=32 和维度索引线性 ramp；context 表示原训练窗口，scale 表示扩展倍率。'
  }
  if(id==='C05'){const content=project(x,d-2,61),pos=project(x,2,62);source=pos;frequencies=[1];put('content','非旋转内容分支',content);put('position-input','独立位置投影',pos);output=rotate(source,position,frequencies).map((r,i)=>[...content[i],...r]);connect('input','content','Wcontent');connect('input','position-input','Wposition');connect('content','output','拼接');connect('position-input','angles','位置旋转')}
  else if(id==='C01'){const pe=x.map((_,t)=>Array.from({length:d},(_,j)=>.2*Math.sin((position+t+1)*(j+1)*.17)));put('position-table','教学绝对位置查表',pe,'确定性表值代表可学习位置表，不假称从真实模型加载。');output=add(x,pe);connect('input','output','相加');connect('position-table','output','位置向量')}
  else if(id==='C02'){const pe=x.map((_,t)=>baseFreq.flatMap(z=>[Math.sin((position+t)*z),Math.cos((position+t)*z)]));put('sinusoidal','交错 Sin / Cos',pe);output=add(x,pe);connect('input','output','相加');connect('angles','sinusoidal','sin / cos');connect('sinusoidal','output','位置向量')}
  else if(id==='C06'){output=clone(x);result.mask=causal;put('position-delta','位置增量（恒零）',zeros(T,d));connect('input','output','恒等映射');connect('position-delta','output','不添加位置')}
  else output=scale(rotate(source,position,frequencies),amplitude)
  const angles=source.map((_,t)=>frequencies.map(z=>(position+t)*z));put('frequencies','每对通道频率 ω',[frequencies]);put('angles','每 Token 旋转角 θ',angles);put('output','位置处理输出',output)
  if(['C03','C04','C05','C07','C08'].includes(id))result.rotations=source[T-1].reduce<NonNullable<CoreResult['rotations']>>((acc,_,j)=>{if(j%2===0&&j+1<source[0].length){const theta=(position+T-1)*frequencies[j/2],a=source[T-1][j],b=source[T-1][j+1];acc.push({index:j/2,input:[a,b],output:[amplitude*(a*Math.cos(theta)-b*Math.sin(theta)),amplitude*(a*Math.sin(theta)+b*Math.cos(theta))],angle:theta,frequency:frequencies[j/2]})}return acc},[])
  if(!['C01','C06'].includes(id)){connect('input','angles','position');connect('frequencies','angles','p × ω');if(id!=='C02')connect('angles','output','二维旋转')}
  metric('起始位置',position,'tokens','本地第 t 行位置为 position+t。');metric('相对输入差异',Math.sqrt(sum(output.flat().map((z,i)=>(z-x.flat()[i])**2))),'L2','位置注入或旋转造成的输出差异；NoPE 恒为 0。')
 }
 else if(id[0]==='D'){
  let output:M=x
  if(id==='D01'||id==='D02'){
   const layer=id==='D01',mean=x.map(r=>[layer?sum(r)/d:0]),centered=x.map((r,i)=>r.map(z=>z-mean[i][0])),denominator=centered.map(r=>[Math.sqrt(sum(r.map(z=>z*z))/d+1e-5)]);output=centered.map((r,i)=>r.map(z=>z/denominator[i][0]));put('mean',layer?'通道均值':'不减均值，μ=0',mean);put('centered','中心化输入',centered);put('denominator','标准差 / 均方根',denominator);connect('input','mean','统计');connect('input','centered','减均值');connect('mean','centered','广播');connect('centered','denominator','均方 + ε');connect('centered','output','除法');connect('denominator','output','缩放','control')
  }else if(['D03','D04','D05','D06','D08'].includes(id)){
   const pre=['D03','D05','D06'].includes(id),sandwich=['D05','D06'].includes(id),branchInput=pre?rms(x):clone(x),raw=project(branchInput,d,71).map(r=>r.map(Math.tanh)),branch=sandwich?rms(raw):raw,alpha=temperature/(id==='D06'?Math.sqrt(2*contextLength):1),residual=add(x,scale(branch,alpha));output=id==='D04'?rms(residual):residual
   put('branch-input',pre?'分支前 RMSNorm':'原始分支输入',branchInput);put('branch','tanh 变换分支',raw);if(sandwich)put('branch-normalized','分支后 RMSNorm',branch);put('residual-sum','残差合并',residual);connect('input','branch-input',pre?'RMSNorm':'恒等');connect('branch-input','branch','线性 + tanh');if(sandwich){connect('branch','branch-normalized','RMSNorm');connect('branch-normalized','residual-sum','缩放分支')}else connect('branch','residual-sum','缩放分支');connect('input','residual-sum','恒等残差','residual');connect('residual-sum','output',id==='D04'?'RMSNorm':'输出');metric('分支残差比例',alpha,'multiplier','Depth-Scaled 示例明确使用 1/√(2L)，L=context；其他示例 scale。')
  }else if(id==='D12'){
   const gate=project(x,2*d,72),up=project(x,2*d,73),activation=gate.map(r=>r.map(silu)),product=up.map((r,i)=>r.map((z,j)=>z*activation[i][j]));output=project(product,d,74);put('gates','门投影',gate);put('up','内容上投影',up);put('activation','SiLU 门',activation);put('product','逐元素乘积',product);connect('input','gates','Wgate');connect('input','up','Wup');connect('gates','activation','SiLU');connect('activation','product','×');connect('up','product','×');connect('product','output','Wdown')
  }else {output=x.map(r=>r.map(z=>id==='D09'?Math.max(0,z):id==='D10'?gelu(z):silu(z)));put('positive','正半轴指示',x.map(r=>r.map(z=>Number(z>0))));connect('input','positive','符号');connect('input','output',definition.title);connect('positive','output','正负区域','control');result.series=[{label:definition.title,values:Array.from({length:61},(_,i)=>{const z=(i-30)/10;return {x:z,y:id==='D09'?Math.max(0,z):id==='D10'?gelu(z):silu(z)}})}]}
  put('output','归一化 / 激活输出',output);metric('输出均方根',Math.sqrt(sum(output.flat().map(z=>z*z))/output.flat().length),'RMS','直接由可见输出计算。');metric('输出均值',sum(output.flat())/output.flat().length,'value','LayerNorm 每行均值约为零；RMSNorm 不强制去均值。')
 }
 else if(id[0]==='E'){
  let output:M=x;const w=weight(d,d,81)
  if(id==='E01'||id==='E02'){
   put('weight','右侧权重 W',w);const product=matmul(x,w);put('products','第一个输出行的逐项乘积',x[0].map((z,i)=>w[i].map(a=>a*z)));output=product;connect('input','products','选取输入行');connect('weight','products','逐项相乘');connect('products','output','沿收缩轴求和')
   if(id==='E02'){const b=Array.from({length:d},(_,j)=>temperature*(j+1)/d*.1);put('bias','输出偏置',[b]);output=output.map(r=>r.map((z,j)=>z+b[j]));connect('bias','output','跨 Token 广播')}
   metric('矩阵乘加',2*T*d*d,'FLOPs','GEMM 乘和加各计一次；E02 另有 Td 次偏置加法。')
  }else if(id==='E03'){const flat=x.flat();output=Array.from({length:flat.length/2},(_,i)=>flat.slice(i*2,i*2+2));put('flat','逻辑展平输入',[flat]);connect('input','flat','不改变元素次序');connect('flat','output','重解释形状')}
  else if(id==='E04'){output=transpose(x);put('index-map','首行索引映射',x[0].map((_,j)=>[0,j,j,0]));connect('input','index-map','[t,c]');connect('index-map','output','[c,t]')}
  else if(id==='E05'||id==='E08'){
   const gate=id==='E05'?[x[0].map((_,j)=>temperature*(j+1)/d)]:x.map(r=>r.map(z=>sigmoid(temperature*z))),expanded=id==='E05'?x.map(()=>[...gate[0]]):gate;output=x.map((r,i)=>r.map((z,j)=>z*expanded[i][j]));put('gate',id==='E05'?'单行广播向量':'同形 Sigmoid 门',gate);put('expanded','逻辑扩展后的门',expanded);connect(id==='E08'?'input':'gate',id==='E08'?'gate':'expanded',id==='E08'?'sigmoid':'expand');if(id==='E08')connect('gate','expanded','同形');connect('input','output','逐元素 ×');connect('expanded','output','门控 ×')
  }else if(id==='E06'){
   const headDim=Math.max(1,Math.floor(d/heads)),z=project(x,heads*headDim,82),split=Array.from({length:heads*T},(_,i)=>z[i%T].slice(Math.floor(i/T)*headDim,(Math.floor(i/T)+1)*headDim));put('projected','头投影 [T,Hdₕ]',z);put('per-head','按头排列 [H×T,dₕ]',split,'二维画布将头轴和 Token 轴展平；前 T 行属于头 0。');output=clone(z);connect('input','projected','Wheads');connect('projected','per-head','reshape + transpose');connect('per-head','output','transpose + reshape');metric('头内维度',headDim,'channels','floor(width/heads)，头空间总宽可与原宽不同；先线性投影。')
  }else if(id==='E07'){
   const maximum=x.map(r=>[Math.max(...r)]),exponentials=x.map((r,i)=>r.map(z=>Math.exp(z-maximum[i][0]))),denom=exponentials.map(r=>[sum(r)]);output=exponentials.map((r,i)=>r.map(z=>z/denom[i][0]));put('maximum','行最大值',maximum);put('exponentials','稳定指数',exponentials);put('denominator','行分母',denom);connect('input','maximum','max');connect('input','exponentials','减最大值再 exp');connect('maximum','exponentials','稳定平移');connect('exponentials','denominator','sum');connect('exponentials','output','除以分母');connect('denominator','output','归一化','control')
  }else{
   const rank=Math.max(2,Math.floor(d/2)),u=weight(d,rank,83),vv=weight(rank,d,84),latent=matmul(x,u),absorbed=matmul(u,vv),reference=matmul(latent,vv);output=id==='E09'?reference:matmul(x,absorbed);put('down-weight','瓶颈矩阵 U',u);put('up-weight','恢复矩阵 V',vv);put('latent','潜在向量 XU',latent);put('absorbed','吸收后权重 UV',absorbed);put('reference','两次投影参考',reference);connect('input','latent','XU');connect('down-weight','latent','U');connect('latent','reference','乘 V');connect('up-weight','reference','V');connect('down-weight','absorbed','UV');connect('up-weight','absorbed','UV');connect(id==='E09'?'latent':'input','output',id==='E09'?'乘 V':'乘 UV');connect(id==='E09'?'up-weight':'absorbed','output','线性权重');metric('结合律误差',error(output,reference),'absolute','低秩结构下两条精确公式的浮点舍入差。');metric('分解权重参数',2*d*rank,'parameters','相对 d² 完整权重计数；低秩是结构假设。')
  }
  put('output','张量运算输出',output);metric('输出元素数',output.flat().length,'elements','按实际输出二维形状计算。')
 }
 else if(id==='G03'||id==='G04'){
  const rank=Math.max(2,Math.floor(d/2)),latent=project(x,rank,11),isLatent=id==='G04',nope=context?.model?.config.mla_use_nope===true,auxK=project(x,2,14),auxQ=project(x,2,15),packedK=nope?auxK:rotate(auxK,position),packedQ=nope?auxQ:rotate(auxQ,position),kk=isLatent?project(latent,d,12):k,vv=isLatent?project(latent,d,13):val,cache=isLatent?latent.map((r,t)=>[...r,...packedK[t]]):kk.map((r,t)=>[...r,...vv[t]])
  const probs=softmax(kk.map((r,t)=>(dot(q[T-1],r)+(isLatent?dot(packedQ[T-1],packedK[t]):0))/Math.sqrt(d+(isLatent?2:0))/temperature))
  put('q','最新内容 Query',[q[T-1]]);put('cache',isLatent?'潜在内容 + 辅助 Key（NoPE 时不旋转）':'展开 Key + Value',cache);put('k','恢复内容 Key',kk);put('v','恢复 Value',vv);put('weights','当前 Query 权重',[probs]);put('output','最新读取输出',matmul([probs],vv))
  if(isLatent){put(nope?'auxiliary-key':'rotary-key',nope?'未旋转辅助 Key':'旋转 Key',packedK);put(nope?'auxiliary-query':'rotary-query',nope?'未旋转辅助 Query':'旋转 Query',[packedQ[T-1]]);connect(nope?'auxiliary-key':'rotary-key','weights','辅助分支点积');connect(nope?'auxiliary-query':'rotary-query','weights','辅助分支点积')}
  connect('input','cache',isLatent?'共享低秩内容 + 辅助 Key':'投影后缓存');connect('input','q','新 Query');connect('cache','k','恢复 / 读取');connect('cache','v','恢复 / 读取');connect('q','weights','QKᵀ');connect('k','weights','QKᵀ');connect('weights','output','加权和');connect('v','output','Value');metric('标准 KV',contextLength*2*heads*d*2,'bytes','单层 FP16 完整 MHA 概念缓存。');metric('潜在 KV',contextLength*(rank+2)*2,'bytes','单层 FP16 r维内容潜在 + 2维辅助Key；NoPE 不删除辅助投影。');metric('本机制缓存',contextLength*(isLatent?rank+2:2*kvHeads*d)*2,'bytes','概念有效载荷；公开后端可能缓存展开 Key/Value，此处不声称实测后端分配量。')
 }
 else if(id==='G05'){
  const slots=zeros(window,d),slotOwners=Array(window).fill(-1),trace:M=[]
  for(let t=0;t<T;t++){const logical=position+t,slot=logical%window;slots[slot]=[...x[t]];slotOwners[slot]=logical;trace.push([logical,slot])}
  const first=Math.max(position,position+T-window),logical=Array.from({length:position+T-first},(_,i)=>first+i),out=logical.map(p=>slots[p%window]);put('slot-map','绝对位置 → 环形槽',trace);put('owners','物理槽中的当前位置',[slotOwners]);put('slots','物理槽内容',slots);put('output','按时间顺序读取窗口',out);result.selected=logical.map(p=>p%window);connect('input','slot-map','p mod window');connect('slot-map','slots','覆盖写入');connect('slots','owners','记录有效绝对位置');connect('slots','output','按逻辑次序读取');connect('owners','output','过滤失效旧位置','control');metric('物理缓存槽',window,'slots','环形缓存容量固定；窗口以外历史被覆盖。');metric('本轮覆盖次数',Math.max(0,T-window),'writes','从空缓冲开始写入 T 个 Token；超过 window 的写入覆盖前槽。');metric('缓存有效载荷',window*2*kvHeads*d*2,'bytes','单层 FP16 KV；每槽存所有 KV头的 Key 与 Value。')
 }
 else if(id==='G06'){
  const vocab=5,headsCount=Math.min(3,topK+1),h=project(x,d,91),ids=x.map(r=>Math.abs(Math.floor(sum(r)*3))%vocab),targets:M=[],losses:M=[],headPredictions:M=[]
  for(let head=0;head<headsCount;head++){
   const logits=project(h,vocab,92+head),target=ids.slice(head+1),loss=target.map((z,t)=>-Math.log(softmax(logits[t])[z]));targets.push([...target,...Array(T-target.length).fill(-1)]);losses.push([sum(loss)/loss.length]);headPredictions.push(logits[0])
  }
  put('backbone','共享骨干表示',h);put('targets','各头偏移目标（−1 为无效）',targets);put('head-logits','每预测头位置 0 的 Logits',headPredictions);put('output','每头交叉熵损失',losses);connect('input','backbone','共享骨干');connect('backbone','head-logits','独立预测头');connect('input','targets','未来目标偏移','control');connect('head-logits','output','交叉熵');connect('targets','output','有效目标');metric('训练总损失',sum(losses.flat())/headsCount,'nats','有效 Token 上先平均每头交叉熵，再平均预测头；示例无反向自动微分。');metric('训练预测头',headsCount,'heads','教学独立辅助头；不是推理时草稿接受次数。');result.note+=' MTP 为独立头教学损失模型；非 DeepSeek 串行 MTP 模块完整复现，也不执行反向传播。'
 }
 else if(id==='G07'){
  const trial=speculativeToy(x,Math.min(topK+1,T-1),v.forcedDraft??-1),{draft,verified,accepted,emitted}=trial
  put('draft-logits','按草稿前缀逐步计算的 Logits',trial.draftLogits);put('target-logits','目标在草稿前缀上的条件 Logits',trial.targetLogits);put('target-states','目标逐前缀隐藏状态',trial.targetStates);put('draft','草稿提出的 Token',[draft]);put('verified','条件目标验证 Token + 额外 Token',[verified]);put('accept','连续接受前缀',[draft.map((_,i)=>Number(i<accepted))]);put('ordinary-target','普通目标 greedy 对照',[targetGreedyToy(x,emitted.length)]);put('output','本次发出的 Token',[emitted]);result.selected=Array.from({length:accepted},(_,i)=>i)
  connect('input','draft-logits','草稿模型处理同一提示词');connect('draft-logits','draft','greedy 逐步展开');connect('input','target-states','目标模型提示词状态');connect('draft','target-states','逐前缀教师强制输入');connect('target-states','target-logits','条件目标分布');connect('target-logits','verified','greedy 验证');connect('draft','accept','逐位置比较');connect('verified','accept','首错即停');connect('accept','output','接受前缀');connect('verified','output','修正 / bonus Token')
  metric('接受草稿',accepted,'tokens','接受与条件目标 greedy 相同的最长前缀。');metric('本轮发出',emitted.length,'tokens','接受数 + 一个目标修正 / bonus Token。');metric('概念目标验证批次',1,'calls','将草稿前缀交给目标的一个 teacher-forced 验证请求；此教学递推用 CPU 顺序算条件状态，没有并行后端或计时。');metric('普通目标等价',Number(emitted.every((z,i)=>z===targetGreedyToy(x,emitted.length)[i])),'boolean','发出的序列与同一提示词的普通目标 greedy 前缀一致。');result.note+=' 固定的两套小型递推模型；每个后续分布都依赖此前草稿 Token。教师强制验证在此用显式循环计算，不声称运行并行 GPU 后端。随机采样版本仍需 p/q 接受率和残差分布校正。'
 }
 else if(id==='G08'){
  const bits=Math.round(clamp(v.bits??4,2,8)),quant=quantize(x.flat(),bits),out=x.map((r,i)=>r.map((_,j)=>quant.restored[i*d+j])),integers=x.map((r,i)=>r.map((_,j)=>quant.integers[i*d+j]));put('scale','单张量量化比例',[[quant.scale]]);put('integers','对称有符号整数',integers);put('error','反量化误差',x.map((r,i)=>r.map((z,j)=>out[i][j]-z)));put('output','反量化结果',out);connect('input','scale','max |x| / qmax');connect('input','integers','round(x/s)');connect('scale','integers','尺度','control');connect('integers','output','乘 s');connect('scale','output','恢复尺度');connect('input','error','原值');connect('output','error','恢复值');metric('均方量化误差',sum(x.flat().map((z,i)=>(z-quant.restored[i])**2))/(T*d),'MSE','由当前教学输入和位宽直接计算。');metric('整数有效载荷',Math.ceil(T*d*bits/8)+4,'bytes','理论紧密 bit packing，另加一个 FP32 scale；不含对齐/元数据。');metric('FP16 参考载荷',T*d*2,'bytes','以同样数量的 FP16 元素作为存储对照。');metric('整数位宽',bits,'bits','对称均匀整数；不能与 FP4、FP8 浮点格式直接等同。')
 }
 else if(id==='G10'){
  const pageSize=2,pages=Math.ceil(T/pageSize),table=Array.from({length:pages},(_,i)=>2*(pages-i)+1),physical=zeros((Math.max(...table)+1)*pageSize,d),addresses=x.map((r,t)=>{const page=table[Math.floor(t/pageSize)],offset=t%pageSize,address=page*pageSize+offset;physical[address]=[...r];return [t,page,offset,address]});put('page-table','逻辑页 → 物理页',[table]);put('addresses','[逻辑位置,物理页,偏移,物理地址]',addresses);put('physical-cache','非连续物理缓存',physical);put('output','按逻辑顺序读取',addresses.map(r=>physical[r[3]]));result.selected=addresses.map(r=>r[3]);connect('input','addresses','逻辑位置');connect('page-table','addresses','查表','control');connect('addresses','physical-cache','地址写入');connect('physical-cache','output','按地址聚集');connect('addresses','output','地址翻译','control');metric('已分配逻辑页',pages,'pages','每页容纳 2 个 Token；物理页号不连续。');metric('末页空闲',pages*pageSize-T,'slots','按当前实际 Token 数计算的尾页内部碎片。');metric('有效 KV 页载荷',pages*pageSize*2*kvHeads*d*2,'bytes','单层 FP16 KV，只统计已分配页，不把物理地址空间中的空洞当作占用。')
 }
 else if(id==='G11'){
  const hidden=2*d,up=weight(d,hidden,31),down=weight(hidden,d,32),partial0=matmul(matmul(x,up.map(r=>r.slice(0,d))).map(r=>r.map(gelu)),down.slice(0,d)),partial1=matmul(matmul(x,up.map(r=>r.slice(d))).map(r=>r.map(gelu)),down.slice(d)),out=add(partial0,partial1);put('shard-0','设备 0 局部输出',partial0);put('shard-1','设备 1 局部输出',partial1);put('reference','未分片 Dense 参考',ff(x,hidden,31).output);put('output','All-reduce 求和输出',out);connect('input','shard-0','列并行 Up / 行并行 Down');connect('input','shard-1','列并行 Up / 行并行 Down');connect('shard-0','output','All-reduce Σ');connect('shard-1','output','All-reduce Σ');metric('分片等价误差',error(out,ff(x,hidden,31).output),'absolute','分片后求和与未分片 GEMM 的浮点差。');metric('每设备权重',2*d*d,'parameters','两设备各持一半 Up 与一半 Down；不含激活。');metric('每设备环形 All-reduce',2*(2-1)/2*T*d*2,'bytes','2(P−1)/P × 输出元素数 × FP16 字节；P=2，仅有效载荷。')
 }
 // Stage thresholds describe algorithm dependencies, rather than the insertion order of matrices.
 let reveals:Record<string,number>={input:0,output:definition.steps.length-1}
 if(id[0]==='A'||id==='D07'||['G01','G02','G09'].includes(id))reveals={...reveals,q:0,k:0,v:0,scores:1,weights:2,'head-map':1,'head-groups':1,'head-weights':2,'head-outputs':3,'q-normalized':1,'k-normalized':1,latent:0,'rotary-key':1,'rotary-query':1,'index-scores':1,sink:1,gates:3,'block-trace':2,reference:3,bias:1,cache:2}
 if(id==='A06')reveals={...reveals,q:1,k:0,v:0,latent:0,'rotary-key':1,'rotary-query':1,'auxiliary-key':1,'auxiliary-query':1,scores:2,weights:2,'head-weights':2,'head-outputs':2,output:3}
 if(['A14','A15','F04'].includes(id))reveals={...reveals,q:0,k:0,v:0,gates:1,'write-gates':1,'normalized-key':2,'old-state':3,decayed:3,prediction:4,error:5,write:6,state:6,output:7,'affine-A':8,'affine-B':8,'block-A':8,'block-B':8}
 else if(['A11','A12'].includes(id)||id[0]==='F')reveals={...reveals,q:0,k:0,v:0,gates:id==='F02'?1:0,'old-state':0,decayed:1,write:2,state:2,normalizer:2,output:3,'selective-b':0,'selective-c':0,'affine-A':1,'affine-B':1,'block-A':2,'block-B':2}
 if(id==='A11')reveals={...reveals,'feature-q':1,'feature-k':1,'old-state':2,decayed:2,denominator:2}
 if(id==='F03')reveals={...reveals,kernel:1,'batch-output':2}
 if(id[0]==='B'||id==='G12')reveals={...reveals,logits:0,affinities:0,selection:1,routing:1,load:2,'expert-output':2,'route-bias':3,shared:2,latent:0,'latent-output':2,dense:1,'dense-residual':2,devices:1,up:0,activation:1,output:id==='B01'?2:3}
 if(id==='B09')reveals={...reveals,'selection-before':1,'selection-after':3,'routing-before':1,'routing-after':3}
 if(id==='B10')reveals={...reveals,'dispatch-map':0,'gathered-experts':1,'weighted-contributions':2}
 if(id[0]==='C')reveals={...reveals,frequencies:0,angles:1,'frequency-blend':1,content:0,'position-input':0,'position-table':1,sinusoidal:2,'position-delta':1,output:3}
 if(id[0]==='D'&&id!=='D07')reveals={...reveals,mean:0,centered:1,denominator:2,'branch-input':0,branch:1,'branch-normalized':2,'residual-sum':2,gates:0,up:0,activation:1,product:2,positive:1,output:3}
 if(id==='A20')reveals={input:0,'layer-schedule':0,'layer-0':0,'layer-1':1,'layer-2':2,'layer-3':3,output:3}
 if(id==='G07')reveals={input:0,draft:0,verified:1,accept:2,output:3}
 if(id==='G07')reveals={...reveals,'draft-logits':0,'target-states':1,'target-logits':1,'ordinary-target':3}
 if(id==='G01')reveals={...reveals,'attention-output':1,'vocabulary-logits':3,'next-token':3}
 if(id==='G04')reveals={...reveals,latent:0,cache:2,q:3,k:3,v:3,'rotary-key':1,'auxiliary-key':1,'rotary-query':3,'auxiliary-query':3,weights:3,output:3}
 if(id==='G06')reveals={input:0,backbone:0,targets:1,'head-logits':2,output:3}
 result.nodes=result.matrices.map(m=>({id:m.id,label:m.label,kind:m.id==='input'?'input':m.id==='output'?'output':definition.kind,shape:m.shape,detail:m.description||`${definition.title}：${m.label}`,active:fi>=(reveals[m.id]??Math.min(2,definition.steps.length-1)),values:m.values}))
 result.edges=result.edges.filter(e=>result.nodes.some(n=>n.id===e.source)&&result.nodes.some(n=>n.id===e.target)).map(e=>({...e,active:result.nodes.find(n=>n.id===e.target)?.active??false}))
 if(!result.edges.length)connect('input','output','计算')
 if(!result.metrics.length)metric('输出元素数',result.matrices.find(m=>m.id==='output')?.values.flat().length??0,'elements','由实际输出形状计算。')
 return result
}
function rotate(x:M,position:number,frequencies?:number[]):M{return x.map((r,t)=>r.map((_,j)=>{const pair=j-j%2,theta=(position+t)*(frequencies?.[pair/2]??10000**(-pair/r.length)),a=r[pair],b=r[pair+1];return j%2?a*Math.sin(theta)+b*Math.cos(theta):a*Math.cos(theta)-b*Math.sin(theta)}))}
function onlineAttention(q:M,k:M,v:M,block:number,temperature:number){
 const n=q.length,d=q[0].length,vd=v[0].length;let max=Array(n).fill(-Infinity),denom=Array(n).fill(0),u=zeros(n,vd);const trace:M=[]
 for(let start=0;start<k.length;start+=block){
  for(let i=0;i<n;i++){
   const scores=k.slice(start,start+block).map((kt,j)=>start+j<=i?dot(q[i],kt)/Math.sqrt(d)/temperature:-Infinity),m=Math.max(max[i],...scores),alpha=Math.exp(max[i]-m),p=scores.map(s=>Math.exp(s-m));denom[i]=alpha*denom[i]+sum(p);u[i]=u[i].map((z,c)=>alpha*z+sum(p.map((a,j)=>a*v[start+j][c])));max[i]=m
  }
  const last=n-1,upto=Math.min(start+block,k.length),reference=matmul([softmax(k.slice(0,upto).map(kt=>dot(q[last],kt)/Math.sqrt(d)/temperature))],v.slice(0,upto))[0],observed=u[last].map(z=>z/denom[last]);trace.push([upto,max[last],denom[last],Math.max(...observed.map((z,j)=>Math.abs(z-reference[j])))])
 }
 return {output:u.map((r,i)=>r.map(z=>z/denom[i])),trace}
}
/** Fixed, prefix-conditioned recurrent toy language models; no learned checkpoint or GPU backend. */
const toyEmbedding=(token:number,width:number)=>Array.from({length:width},(_,j)=>[[1,0,0,-1],[0,1,-1,0],[-1,0,1,0],[0,-1,0,1],[.5,-.5,.5,-.5]][token][j%4])
function toyStep(state:number[],input:number[],draft=false){return state.map((z,j)=>Math.tanh((draft?.56:.62)*z+(draft?.18:.14)*state[(j+state.length-1)%state.length]+(draft?.51:.48)*input[j]+(draft?-.012:.015)*(j+1)))}
function toyPrompt(prompt:M,draft=false){let h=Array(prompt[0].length).fill(0);for(const row of prompt)h=toyStep(h,row,draft);return h}
function toyLogits(h:number[],draft=false){const target=weight(h.length,5,101),other=weight(h.length,5,102),bias=draft?[.01,-.01,0,.02,-.03]:[.02,-.03,.01,0,-.02];return bias.map((b,c)=>b+sum(h.map((z,j)=>z*(draft?.96*target[j][c]+.04*other[j][c]:target[j][c]))))}
const argmax=(r:number[])=>r.indexOf(Math.max(...r))
export function targetGreedyToy(prompt:M,count:number):number[]{let h=toyPrompt(prompt);const ids:number[]=[];for(let i=0;i<count;i++){const token=argmax(toyLogits(h));ids.push(token);h=toyStep(h,toyEmbedding(token,h.length))}return ids}
export function speculativeToy(prompt:M,count:number,forcedDraft=-1){
 const K=Math.max(1,Math.floor(count)),draft:number[]=[],draftLogits:M=[],targetLogits:M=[],targetStates:M=[];let dh=toyPrompt(prompt,true)
 for(let i=0;i<K;i++){const logits=toyLogits(dh,true),token=i===0&&forcedDraft>=0?Math.round(clamp(forcedDraft,0,4)):argmax(logits);draftLogits.push(logits);draft.push(token);dh=toyStep(dh,toyEmbedding(token,dh.length),true)}
 let th=toyPrompt(prompt);for(let i=0;i<=K;i++){targetStates.push([...th]);targetLogits.push(toyLogits(th));if(i<K)th=toyStep(th,toyEmbedding(draft[i],th.length))}
 const verified=targetLogits.map(argmax);let accepted=0;while(accepted<K&&draft[accepted]===verified[accepted])accepted++
 return {draft,draftLogits,targetLogits,targetStates,verified,accepted,emitted:[...draft.slice(0,accepted),verified[accepted]]}
}
