import type { CoreInput } from '../../core/types.ts'
export type FloatFormat='fp32'|'tf32'|'fp16'|'bf16'|'e4m3'|'e5m2'|'e2m1'
export const formats:Record<FloatFormat,{e:number;m:number;bias:number;max:number;finiteOnly?:boolean}>={fp32:{e:8,m:23,bias:127,max:(2-2**-23)*2**127},tf32:{e:8,m:10,bias:127,max:(2-2**-10)*2**127},fp16:{e:5,m:10,bias:15,max:65504},bf16:{e:8,m:7,bias:127,max:(2-2**-7)*2**127},e4m3:{e:4,m:3,bias:7,max:448,finiteOnly:true},e5m2:{e:5,m:2,bias:15,max:57344},e2m1:{e:2,m:1,bias:1,max:6,finiteOnly:true}}
export const roundEven=(x:number)=>{const lo=Math.floor(x),f=x-lo;return f<.5?lo:f>.5?lo+1:lo%2===0?lo:lo+1}
/** Finite-input saturating RNE conversion. E4M3 is NVIDIA E4M3FN; E5M2 has IEEE specials.
 * TF32 bits are the logical 19-bit operand, not an in-memory tensor dtype. */
export function encodeFloat(x:number,format:FloatFormat){
 const f=formats[format],sign=x<0||Object.is(x,-0)?1:0,a=Math.min(Math.abs(x),f.max),emin=1-f.bias
 let exponent=0,fraction=0,value=0
 if(a>0){const e=Math.max(emin,Math.floor(Math.log2(a))),q=2**(e-f.m);value=Math.min(roundEven(a/q)*q,f.max)
 if(value>=2**emin){const actual=Math.floor(Math.log2(value));exponent=actual+f.bias;fraction=roundEven((value/2**actual-1)*2**f.m)}else fraction=roundEven(value/2**(emin-f.m))}
 const bits=sign*2**(f.e+f.m)+exponent*2**f.m+fraction
 return {sign,exponent,fraction,bits,value:sign?-value:value,totalBits:1+f.e+f.m,saturated:Math.abs(x)>f.max,subnormal:exponent===0&&fraction!==0}
}
export function mxBlock(input:number[]){
 const x=Array.from({length:32},(_,i)=>input[i]??0),amax=Math.max(...x.map(Math.abs))
 // Conservative range-preserving power-of-two scaling; one valid policy among MX conversions.
 const exp=amax===0?-127:Math.max(-127,Math.min(127,Math.ceil(Math.log2(amax/6)))),scale=2**exp,enc=x.map(v=>encodeFloat(v/scale,'e2m1'))
 return {scale,scaleBits:exp+127,bits:enc.map(v=>v.bits),values:enc.map(v=>v.value*scale),encoding:enc}
}
export function numericExperiment(id:string,v:CoreInput,input?:number[]){
 const value=v.value??1.0007,x=input??[value,-value,value/1024,0,2**-24,448,1+2**-11,-0]
 const format:FloatFormat=({QN01:'fp32',QN02:'tf32',QN03:'fp16',QN04:'bf16',QN05:v.variant===1?'e5m2':'e4m3'} as Record<string,FloatFormat>)[id]??'e2m1'
 const storageInput=id==='QN02'?x.map(a=>encodeFloat(a,'fp32').value):x,encoding=storageInput.map(a=>encodeFloat(a,format)),reconstructed=encoding.map(a=>a.value)
 let sum=0;for(let i=0;i<x.length;i++)sum=Math.fround(sum+Math.fround(reconstructed[i]*reconstructed[i]))
 return {input:x,storageInput,encoding,reconstructed,format,storageBits:id==='QN02'?32:encoding[0].totalBits,operandBits:encoding[0].totalBits,output:sum}
}
export const integerQuant=(x:number[],bits:number,group:number,asymmetric=false)=>{
 const q:number[]=[],scales:number[]=[],zeros:number[]=[],out:number[]=[]
 for(let i=0;i<x.length;i+=group){const block=x.slice(i,i+group),qmin=asymmetric?0:-(2**(bits-1)),qmax=asymmetric?2**bits-1:2**(bits-1)-1
 const min=Math.min(0,...block),max=Math.max(0,...block),scale=asymmetric?(max-min)/qmax||1:Math.max(...block.map(Math.abs))/qmax||1,zero=asymmetric?Math.max(qmin,Math.min(qmax,roundEven(-min/scale))):0
 scales.push(scale);zeros.push(zero);for(const a of block){const z=Math.max(qmin,Math.min(qmax,roundEven(a/scale)+zero));q.push(z);out.push((z-zero)*scale)}}
 return {q,scales,zeros,out}
}
const inverse=(a:number[][])=>{const n=a.length,b=a.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>i===j?1:0)])
 for(let i=0;i<n;i++){const d=b[i][i];for(let j=0;j<2*n;j++)b[i][j]/=d;for(let k=0;k<n;k++)if(k!==i){const f=b[k][i];for(let j=0;j<2*n;j++)b[k][j]-=f*b[i][j]}}
 return b.map(r=>r.slice(n))}
export function quantExperiment(id:string,v:CoreInput,input?:number[]){
 const weight=(input?.slice(0,4)??[.23,-.87,1.41,.38]).map(z=>z*(v.value??1)),activation=[.2,3,.6,1.4].map((z,i)=>z*(v.calibration===1?(i%2? .5:2):1)),bits=id==='QN06'?8:4,group=id==='QN11'?Math.max(1,Math.round(v.group??2)):4
 let scaledWeight=[...weight],scaledActivation=[...activation],adjusted=[...weight],qResult=integerQuant(weight,bits,group),hessian:number[][]=[],scales:number[]=[],metadata:number[][]=[],payload=weight.length*bits+32*Math.ceil(weight.length/group)
 if(id==='QN10'){const activationGroup=Math.max(1,Math.round(v.group??2));qResult=integerQuant(activation,8,activationGroup);payload=activation.length*8+32*Math.ceil(activation.length/activationGroup)}
 if(id==='QN14'){
 const strength=v.strength??.5;scales=activation.map(a=>Math.max(.1,Math.abs(a))**strength);scaledWeight=weight.map((w,i)=>w*scales[i]);scaledActivation=activation.map((a,i)=>a/scales[i]);qResult=integerQuant(scaledWeight,4,4);adjusted=qResult.out.map((w,i)=>w/scales[i])
 }else if(id==='QN13'){
 const samples=[activation,[1,.4,-.3,.8],[.5,-1,.7,.2],[.3,.8,1,-.5]],n=4
 hessian=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>2*samples.reduce((s,x)=>s+x[i]*x[j],0)/samples.length+(i===j?.05:0)))
 let hinv=inverse(hessian);const work=[...weight],out:number[]=[],step=Math.max(...weight.map(Math.abs))/7||1
 for(let i=0;i<n;i++){const z=Math.max(-8,Math.min(7,roundEven(work[i]/step)))*step;out.push(z);const err=(work[i]-z)/hinv[i][i];for(let j=i+1;j<n;j++)work[j]-=err*hinv[i][j];const pivot=hinv[i][i],old=hinv.map(r=>[...r]);for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)hinv[j][k]=old[j][k]-old[j][i]*old[i][k]/pivot}
 adjusted=work;qResult={q:out.map(z=>roundEven(z/step)),scales:[step],zeros:[0],out}
 }else if(id==='QN15'){
 // Q4_K logical layout: 256 elements, 8 groups of32, two fp16 super scales, 6-bit scale/min.
 const w=Array.from({length:256},(_,i)=>weight[i%4]*(1+Math.floor(i/32)/8)),local=Array.from({length:8},(_,i)=>w.slice(i*32,(i+1)*32)),mins=local.map(b=>-Math.min(0,...b)),ss=local.map((b,i)=>(Math.max(...b)+mins[i])/15)
 const ds=encodeFloat(Math.max(...ss)/63,'fp16').value||2**-24,dm=encodeFloat(Math.max(...mins)/63,'fp16').value||2**-24,qs=ss.map(s=>Math.max(0,Math.min(63,roundEven(s/ds)))),qm=mins.map(m=>Math.max(0,Math.min(63,roundEven(m/dm)))),q:number[]=[],out:number[]=[]
 local.forEach((b,i)=>{for(const z of b){const s=ds*qs[i]||1,t=Math.max(0,Math.min(15,roundEven((z+dm*qm[i])/s)));q.push(t);out.push(ds*qs[i]*t-dm*qm[i])}})
 metadata=qs.map((s,i)=>[i,s,qm[i],ds,dm]);qResult={q,scales:qs.map(s=>s*ds),zeros:qm,out};payload=144*8
 }
 if(!['QN13','QN14'].includes(id))adjusted=qResult.out
 const output=id==='QN10'?weight.reduce((s,w,i)=>s+w*qResult.out[i],0):qResult.out.slice(0,4).reduce((s,w,i)=>s+w*(id==='QN14'?scaledActivation[i]:activation[i]),0)
 return {weight,activation,scaledWeight,scaledActivation,adjusted,hessian,metadata,scales,q:qResult.q,reconstructed:qResult.out,groupScales:qResult.scales,zeros:qResult.zeros,payload,output,reference:weight.reduce((s,w,i)=>s+w*activation[i],0)}
}
