export type Matrix = number[][]
export function softmax(values:number[],temperature=1):number[]{
  if(!Number.isFinite(temperature)||temperature<=0)throw new Error('温度必须大于0')
  if(!values.length)return []
  const max=Math.max(...values)
  if(max===-Infinity)return values.map(()=>0)
  if(max===Infinity){const n=values.filter(x=>x===Infinity).length;return values.map(x=>x===Infinity?1/n:0)}
  const e=values.map(x=>Math.exp((x-max)/temperature)),sum=e.reduce((a,b)=>a+b,0)
  return e.map(x=>x/sum)
}
export function matmul(a:Matrix,b:Matrix):Matrix{
  if(!a.length||!b.length||!a[0].length||a[0].length!==b.length||a.some(r=>r.length!==b.length)||b.some(r=>r.length!==b[0].length))throw new Error('矩阵维度不匹配')
  return a.map(row=>b[0].map((_,j)=>row.reduce((sum,v,k)=>sum+v*b[k][j],0)))
}
export function attention(q:Matrix,k:Matrix,v:Matrix,causal=true,temperature=1){
  if(q[0]?.length!==k[0]?.length||k.length!==v.length)throw new Error('Attention维度不匹配')
  const scores=q.map((r,i)=>k.map((s,j)=>causal&&j>i?-Infinity:r.reduce((a,x,d)=>a+x*s[d],0)/Math.sqrt(r.length)))
  const weights=scores.map(r=>softmax(r,temperature));return {scores,weights,output:matmul(weights,v)}
}
export function topKRoute(logits:number[],k:number,bias:number[]=[],kind:'softmax'|'sigmoid'='softmax'){
  const affinities=kind==='sigmoid'?logits.map(x=>1/(1+Math.exp(-x))):softmax(logits)
  const indices=logits.map((_,i)=>i).sort((a,b)=>(affinities[b]+(bias[b]??0))-(affinities[a]+(bias[a]??0))||a-b).slice(0,Math.max(1,Math.min(logits.length,Math.floor(k))))
  const sum=indices.reduce((s,i)=>s+affinities[i],0)
  return {affinities,indices,weights:indices.map(i=>affinities[i]/sum)}
}
export function normalize(x:number[],kind:'layer'|'rms',eps=1e-5){
  const mean=kind==='layer'?x.reduce((a,b)=>a+b,0)/x.length:0
  const shifted=x.map(v=>v-mean),scale=Math.sqrt(shifted.reduce((a,b)=>a+b*b,0)/x.length+eps)
  return shifted.map(v=>v/scale)
}
export function rope(x:number[],position:number,base=10000){
  if(x.length%2)throw new Error('RoPE需要偶数维度')
  return x.map((_,i)=>{const pair=i-i%2,theta=position/base**(pair/x.length),a=x[pair],b=x[pair+1];return i%2?a*Math.sin(theta)+b*Math.cos(theta):a*Math.cos(theta)-b*Math.sin(theta)})
}
/** S is [keyDim,valueDim], gate may be scalar or per-key dimension (KDA). */
export function deltaUpdate(s:Matrix,k:number[],v:number[],beta:number,gate:number|number[]){
  const decayed=s.map((r,i)=>r.map(x=>x*(typeof gate==='number'?gate:gate[i])))
  const prediction=v.map((_,j)=>k.reduce((a,x,i)=>a+x*decayed[i][j],0))
  return decayed.map((r,i)=>r.map((x,j)=>x+beta*k[i]*(v[j]-prediction[j])))
}
export function cacheBytes({layers,tokens,kvHeads,headDim,bytes,latent,ropeDim=0}:{layers:number;tokens:number;kvHeads:number;headDim:number;bytes:number;latent?:number;ropeDim?:number}){
  return layers*tokens*bytes*(latent!==undefined?latent+ropeDim:2*kvHeads*headDim)
}
export function quantize(values:number[],bits:number){
  const limit=2**(bits-1)-1,scale=Math.max(...values.map(Math.abs),1e-12)/limit
  const integers=values.map(x=>Math.max(-limit,Math.min(limit,Math.round(x/scale))))
  return {integers,scale,restored:integers.map(x=>x*scale)}
}
export function speculativeAccept(draft:number[],verified:number[]){let n=0;while(n<draft.length&&draft[n]===verified[n])n++;return {accepted:draft.slice(0,n),rejected:draft.slice(n),replacement:verified[n]??null}}
export function gelu(x:number){return .5*x*(1+Math.tanh(Math.sqrt(2/Math.PI)*(x+.044715*x**3)))}
export function silu(x:number){return x/(1+Math.exp(-x))}
export function ffn(x:number[],activation:boolean|number=false){const up=[[.4,-.2,.8,.1],[.1,.6,-.3,.7]],down=[[.3,.2],[-.2,.4],[.6,-.1],[.1,.5]],gate=[[.2,.7,.3,-.1],[.6,.1,-.2,.4]];const mode=typeof activation==='boolean'?Number(activation):activation,projected=matmul([x],up)[0],g=matmul([x],gate)[0],activated=projected.map((v,i)=>mode===1?silu(g[i])*v:mode===2?Math.max(0,v)**2:mode===3?gelu(g[i])*v:gelu(v));return {projected,activated,output:matmul([activated],down)[0]}}
