import type { CoreEdge, CoreNode } from './types.ts'
export type StatePoint={x:number;y:number;w:number;h:number}
export type StateRoute=CoreEdge&{points:[number,number][];bridges?:{at:[number,number];axis:'h'|'v'}[]}
const deltaPoints:Record<string,StatePoint>={
 input:{x:310,y:35,w:180,h:80},q:{x:40,y:165,w:130,h:80},k:{x:220,y:165,w:130,h:80},v:{x:430,y:165,w:140,h:80},'write-gates':{x:620,y:165,w:130,h:80},'normalized-key':{x:220,y:260,w:130,h:70},
 'old-state':{x:35,y:350,w:160,h:80},decayed:{x:260,y:350,w:170,h:80},prediction:{x:510,y:350,w:190,h:80},gates:{x:35,y:495,w:160,h:80},error:{x:510,y:495,w:190,h:80},write:{x:510,y:640,w:190,h:80},state:{x:260,y:740,w:170,h:80},output:{x:260,y:885,w:170,h:80}
}
const diagonalPoints:Record<string,StatePoint>={input:{x:310,y:35,w:180,h:80},gates:{x:45,y:180,w:180,h:80},'selective-b':{x:310,y:180,w:180,h:80},'selective-c':{x:575,y:180,w:180,h:80},'old-state':{x:45,y:365,w:180,h:80},decayed:{x:310,y:365,w:180,h:80},write:{x:575,y:365,w:180,h:80},state:{x:310,y:640,w:180,h:80},output:{x:310,y:800,w:180,h:80}}
const deltaRoutes:Record<string,[number,number][]>={
 'input:q':[[400,115],[400,140],[105,140],[105,165]],'input:k':[[400,115],[400,140],[285,140],[285,165]],'input:v':[[400,115],[400,140],[500,140],[500,165]],'input:write-gates':[[400,115],[400,140],[685,140],[685,165]],
 'input:gates':[[310,75],[20,75],[20,535],[35,535]],'k:normalized-key':[[285,245],[285,260]],'old-state:decayed':[[195,390],[260,390]],'gates:decayed':[[195,535],[225,535],[225,390],[260,390]],
 'decayed:prediction':[[430,390],[510,390]],'normalized-key:prediction':[[350,295],[605,295],[605,350]],'normalized-key:write':[[350,295],[450,295],[450,615],[550,615],[550,640]],
 'prediction:error':[[605,430],[605,495]],'v:error':[[500,245],[500,260],[735,260],[735,535],[700,535]],'error:write':[[605,575],[605,640]],'write-gates:write':[[750,205],[780,205],[780,680],[700,680]],
 'decayed:state':[[345,430],[345,740]],'write:state':[[510,680],[345,680],[345,740]],'state:output':[[345,820],[345,885]],'q:output':[[40,205],[5,205],[5,925],[260,925]]
}
const diagonalRoutes:Record<string,[number,number][]>={
 'input:gates':[[310,75],[135,75],[135,180]],'input:selective-b':[[400,115],[400,180]],'input:selective-c':[[490,75],[665,75],[665,180]],'input:write':[[490,75],[790,75],[790,405],[755,405]],
 'old-state:decayed':[[225,405],[310,405]],'gates:decayed':[[135,260],[135,300],[265,300],[265,405],[310,405]],'selective-b:write':[[400,260],[400,300],[665,300],[665,365]],
 'decayed:state':[[400,445],[400,640]],'write:state':[[575,405],[530,405],[530,570],[400,570],[400,640]],'state:output':[[400,720],[400,800]],'selective-c:output':[[755,220],[765,220],[765,840],[490,840]]
}
/** Fixed semantic ordering deliberately excludes affine/block auxiliaries from the primary update graph. */
export function semanticStateLayout(id:string,nodes:Pick<CoreNode,'id'|'active'>[],edges:CoreEdge[]){
 const diagonal=id==='F01'||id==='F02',fixed=diagonal?diagonalPoints:deltaPoints,paths=diagonal?diagonalRoutes:deltaRoutes,ids=new Set(nodes.map(n=>n.id)),points=Object.fromEntries(Object.entries(fixed).filter(([key])=>ids.has(key))),seen=new Set<string>()
 const routes:StateRoute[]=edges.flatMap(edge=>{const key=`${edge.source}:${edge.target}`,path=paths[key];if(!path||!points[edge.source]||!points[edge.target]||seen.has(key))return [];seen.add(key)
  const bridges:StateRoute['bridges']=key==='normalized-key:write'?[{at:[450,390],axis:'v'}]:key==='q:output'?[{at:[20,205],axis:'h'}]:key==='selective-c:output'?[{at:[765,405],axis:'v'}]:undefined
  return [{...edge,points:path,bridges}]
 })
 return {diagonal,points,routes,auxiliary:nodes.filter(n=>!points[n.id]).map(n=>n.id),height:diagonal?925:1010}
}
/** A small bridge makes crossing wires visibly separate rather than suggesting an arithmetic junction. */
export function stateRoutePath(route:Pick<StateRoute,'points'|'bridges'>){
 let d=`M${route.points[0].join(',')}`
 for(let i=1;i<route.points.length;i++){
  const a=route.points[i-1],b=route.points[i],axis=a[0]===b[0]?'v':'h',index=axis==='v'?1:0,sign=Math.sign(b[index]-a[index]),crossings=(route.bridges??[]).filter(c=>c.axis===axis&&c.at[1-index]===a[1-index]&&c.at[index]>Math.min(a[index],b[index])&&c.at[index]<Math.max(a[index],b[index])).sort((c,e)=>sign*(c.at[index]-e.at[index]))
  for(const {at:[x,y]} of crossings)d+=axis==='v'?` L${x},${y-sign*7} Q${x-13},${y} ${x},${y+sign*7}`:` L${x-sign*7},${y} Q${x},${y-13} ${x+sign*7},${y}`
  d+=` L${b.join(',')}`
 }
 return d
}
export function stateTraceLabels(count:number){return Array.from({length:count},(_,i)=>`S${i+1}`)}
