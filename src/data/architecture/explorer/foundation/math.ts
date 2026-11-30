import { matmul, softmax, gelu } from '../../math.ts'
export { matmul, softmax, gelu }
export type M=number[][]
export const sum=(a:number[])=>a.reduce((s,z)=>s+z,0)
export const dot=(a:number[],b:number[])=>sum(a.map((z,i)=>z*b[i]))
export const transpose=(a:M):M=>a[0].map((_,j)=>a.map(r=>r[j]))
export const sigmoid=(x:number)=>1/(1+Math.exp(-x))
export const weight=(n:number,d:number,seed=1):M=>Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>Math.sin((i+1)*(j+2)+seed)*.48/Math.sqrt(n)))
export const project=(a:M,d:number,seed=1)=>matmul(a,weight(a[0].length,d,seed))
export const add=(a:M,b:M)=>a.map((r,i)=>r.map((z,j)=>z+b[i][j]))
export const rms=(a:M)=>a.map(r=>{const s=Math.sqrt(sum(r.map(z=>z*z))/r.length+1e-6);return r.map(z=>z/s)})
export const ff=(a:M)=>project(project(a,a[0].length*2,5).map(r=>r.map(gelu)),a[0].length,6)
export function attention(q:M,k:M,v:M,mask?:M,bias?:M){const scores=q.map((r,i)=>k.map((z,j)=>dot(r,z)/Math.sqrt(r.length)+(bias?.[i]?.[j]??0))),weights=scores.map((r,i)=>softmax(r.map((z,j)=>!mask||mask[i][j]?z:-Infinity)));return {scores,weights,output:matmul(weights,v)}}
export function checked(a:M,label='input'):M{if(!a.length||!a[0].length||a.some(r=>r.length!==a[0].length||r.some(z=>!Number.isFinite(z))))throw new Error(`${label} 必须是有限等宽非空二维张量`);return a.map(r=>[...r])}
export const causal=(n:number,m=n)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>Number(j<=i)))
