import { useEffect, useId, useRef } from 'react'
import type { ReactNode, SVGProps } from 'react'
import { line, scaleLinear } from 'd3'
import gsap from 'gsap'
import { semanticStateLayout, stateRoutePath, stateTraceLabels } from '../../data/architecture/core/architecture-comparison-state.ts'
import type { StatePoint } from '../../data/architecture/core/architecture-comparison-state.ts'
import { headMapGroups, maskQueryLabels, routingCandidateWeight, routingStageState } from '../../data/architecture/core/architecture-comparison.ts'
import type { CoreDefinition, CoreMatrix, CoreNode, CoreResult } from '../../data/architecture/core/types.ts'
import '../../styles/core-scenes.css'

export type CoreInspection={title:string;description:string;formula?:string;shape?:string;value?:string;anchor?:{x:number;y:number};pinned?:boolean}
type Inspect=(info:CoreInspection|null)=>void
type Point={x:number;y:number;w:number;h:number}
const number=(v:number)=>Number.isFinite(v)?Math.abs(v)>=10000?v.toExponential(2):Number.isInteger(v)?String(v):v.toFixed(3):v<0?'−∞':'∞'
const split=(s:string,limit=15)=>s.length<=limit?[s]:[s.slice(0,limit),s.slice(limit,limit*2)+(s.length>limit*2?'…':'')]
function interaction(info:CoreInspection,onInspect:Inspect){
  const enter=(e:{currentTarget:SVGElement|HTMLElement},pinned=false)=>{const r=e.currentTarget.getBoundingClientRect();onInspect({...info,pinned,anchor:{x:r.left+r.width/2,y:r.top+r.height}})}
  return {tabIndex:0,role:'button', 'aria-label':`${info.title}。${info.description}`,onMouseEnter:(e:{currentTarget:SVGElement|HTMLElement})=>enter(e),onFocus:(e:{currentTarget:SVGElement|HTMLElement})=>enter(e),onMouseLeave:()=>onInspect(null),onBlur:()=>onInspect(null),onClick:(e:{currentTarget:SVGElement|HTMLElement})=>enter(e,true),onKeyDown:(e:{key:string;preventDefault:()=>void;currentTarget:SVGElement|HTMLElement})=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter(e,true)}}}
}
/** The transparent stroke enlarges the actual connection, while preserving its visible width. */
function EdgeStroke({bridge,...props}:SVGProps<SVGPathElement>&{bridge?:boolean}){return <>{bridge&&<path d={props.d} className="core-edge-underlay" aria-hidden="true"/>}<path {...props}/><path d={props.d} className="core-edge-hit" aria-hidden="true"/></>}
function Grid({matrix:m,x,y,width=250,height=160,onInspect,compact=false}:{matrix:CoreMatrix;x:number;y:number;width?:number;height?:number;onInspect:Inspect;compact?:boolean}){
  const rows=m.values.length,cols=Math.max(1,...m.values.map(r=>r.length)),c=Math.min((width-30)/cols,(height-44)/Math.max(1,rows),compact?30:38),start=x+(width-cols*c)/2,top=y+32
  const max=Math.max(1e-6,...m.values.flat().filter(Number.isFinite).map(Math.abs)),opacity=scaleLinear().domain([0,max]).range([.05,.63]).clamp(true)
  return <g className="core-matrix"><text x={x+width/2} y={y+15} textAnchor="middle" className="core-caption">{m.label}</text>{m.values.map((row,i)=>row.map((v,j)=>{const active=m.activeCells?.some(([a,b])=>a===i&&b===j);return <g key={`${i}-${j}`} {...interaction({title:`${m.label} [${i}, ${j}]`,description:m.id==='visibility-mask'?`${m.rowLabels?.[i]??`Query ${i}`} → ${m.colLabels?.[j]??`Key ${j}`}：${v?'可见，参与归一化与读取。':'屏蔽，不参与归一化；对应注意力权重严格为零。'}`:m.description,shape:m.shape,value:m.id==='visibility-mask'?(v?'1 · 可见':'0 · 屏蔽'):number(v)},onInspect)} data-mask-cell={m.id==='visibility-mask'?`${i}-${j}`:undefined} data-allowed={m.id==='visibility-mask'?Boolean(v):undefined}><rect x={start+j*c+1} y={top+i*c+1} width={c-2} height={c-2} rx={3} className={active?'core-cell active':'core-cell'} style={{fill:!Number.isFinite(v)?'var(--surface-3)':`color-mix(in srgb, ${v<0?'var(--ar-purple)':'var(--ar-accent)'} ${opacity(Math.abs(v))*100}%, var(--surface))`}}/><text x={start+(j+.5)*c} y={top+(i+.5)*c+3.5} textAnchor="middle" className="core-cell-value" style={{fontSize:c>26?10:8}}>{c>=19?number(v).replace(/^0\./,'.').replace(/^-0\./,'−.'):''}</text><title>{`${m.rowLabels?.[i]??i} × ${m.colLabels?.[j]??j} = ${number(v)}`}</title></g>}))}<text x={x+width/2} y={top+rows*c+18} textAnchor="middle" className="core-micro">{m.shape}</text></g>
}
function Node({node:n,point:p,onInspect}:{node:CoreNode;point:Point;onInspect:Inspect}){
  const operator=/^(\+|×|⊙|Σ|⊕|σ)$/.test(n.label),lines=split(n.label,p.w<130?10:15)
  return <g className={`core-operator ${n.active?'is-active':''}`} {...interaction({title:n.label,description:n.detail,shape:n.shape,value:n.values?.map(row=>row.map(number).join('  ')).join('\n')},onInspect)}>
    {operator?<circle cx={p.x+p.w/2} cy={p.y+p.h/2} r={Math.min(p.w,p.h)/2}/>:<rect x={p.x} y={p.y} width={p.w} height={p.h} rx={n.kind==='state'?3:9}/>}
    <text x={p.x+p.w/2} y={p.y+p.h/2-(lines.length-1)*8-(n.shape?5:0)} textAnchor="middle" className="core-node-label">{lines.map((l,i)=><tspan key={i} x={p.x+p.w/2} dy={i?17:0}>{l}</tspan>)}</text>
    {n.shape&&<text x={p.x+p.w/2} y={p.y+p.h-11} textAnchor="middle" className="core-micro">{n.shape}</text>}
    <circle cx={p.x} cy={p.y+p.h/2} r={3} className="core-port"/><circle cx={p.x+p.w} cy={p.y+p.h/2} r={3} className="core-port"/>
  </g>
}
/** Place real engine nodes into family-specific, branched topologies. */
function nodePositions(kind:CoreDefinition['kind'],nodes:CoreNode[]):{points:Map<string,Point>;height:number}{
  const points=new Map<string,Point>(),n=nodes.length
  if(kind==='router'){
    nodes.forEach((node,i)=>{const router=i===0,merge=i===n-1;points.set(node.id,router?{x:28,y:180,w:160,h:70}:merge?{x:555,y:180,w:150,h:70}:{x:290,y:30+(i-1)*78,w:180,h:60})});return {points,height:Math.max(420,(n-2)*78+70)}
  }
  if(['heads','latent','attention','mask'].includes(kind)){
    const fixed:Record<string,Point>={input:{x:18,y:160,w:125,h:75},q:{x:195,y:35,w:145,h:65},k:{x:195,y:155,w:145,h:65},v:{x:195,y:275,w:145,h:65},scores:{x:395,y:70,w:150,h:72},weights:{x:395,y:225,w:150,h:72},output:{x:615,y:155,w:155,h:80}}
    let extra=0
    nodes.forEach(node=>{points.set(node.id,fixed[node.id]??{x:30+(extra%4)*190,y:390+Math.floor(extra++/4)*115,w:155,h:70})});return {points,height:Math.max(385,extra?Math.ceil(extra/4)*115+390:385)}
  }
  if(kind==='norm'){
    nodes.forEach((node,i)=>points.set(node.id,{x:35+(i%3)*240,y:70+Math.floor(i/3)*175,w:175,h:72}));return {points,height:Math.max(370,Math.ceil(n/3)*175+75)}
  }
  if(kind==='parallel'){
    nodes.forEach((node,i)=>points.set(node.id,{x:110+(i%2)*365,y:50+Math.floor(i/2)*105,w:215,h:65}));return {points,height:Math.max(370,Math.ceil(n/2)*105+45)}
  }
  if(kind==='generation'){
    nodes.forEach((node,i)=>points.set(node.id,{x:25+(i%3)*255,y:75+Math.floor(i/3)*165,w:185,h:72}));return {points,height:Math.max(380,Math.ceil(n/3)*165+70)}
  }
  if(kind==='state'||kind==='hybrid'){
    nodes.forEach((node,i)=>{const row=Math.floor(i/4),j=i%4;points.set(node.id,{x:22+(row%2?3-j:j)*195,y:65+row*185,w:150,h:76})});return {points,height:Math.max(400,Math.ceil(n/4)*185+20)}
  }
  if(kind==='tensor'||kind==='matrix'||kind==='ffn'||kind==='activation'||kind==='quantization'){
    nodes.forEach((node,i)=>points.set(node.id,{x:30+(i%3)*248,y:70+Math.floor(i/3)*160,w:180,h:80}));return {points,height:Math.max(370,Math.ceil(n/3)*160+65)}
  }
  nodes.forEach((node,i)=>points.set(node.id,{x:35+(i%3)*245,y:70+Math.floor(i/3)*145,w:175,h:72}));return {points,height:Math.max(370,Math.ceil(n/3)*145+60)}
}
function edgePath(a:Point,b:Point,residual=false){
  if(residual){const top=Math.min(a.y,b.y)-35;return `M${a.x+a.w/2},${a.y} V${top} H${b.x+b.w/2} V${b.y}`}
  if(Math.abs(a.y-b.y)>90&&Math.abs(a.x-b.x)<100)return `M${a.x+a.w/2},${a.y+a.h} V${b.y}`
  const forward=b.x>a.x,ax=forward?a.x+a.w:a.x,bx=forward?b.x:b.x+b.w,ay=a.y+a.h/2,by=b.y+b.h/2,m=(ax+bx)/2
  return `M${ax},${ay} C${m},${ay} ${m},${by} ${bx},${by}`
}
function HeadSharing({definition:d,result:r,onInspect,marker,playing}:{definition:CoreDefinition;result:CoreResult;onInspect:Inspect;marker:string;playing:boolean}){
  const mapping=r.matrices.find(m=>(m.id==='head-groups'||m.id==='head-map')),groups=headMapGroups(mapping?.values??[]),kv=[...new Set(groups)],rowY=(i:number,count:number)=>count===1?205:75+i*260/(count-1),active=r.frame>=1
  return <><text x={35} y={32} className="core-caption">{groups.length} 个独立查询视角 → {kv.length} 组 KV → 拼接输出</text>{groups.map((group,h)=>{const qy=rowY(h,groups.length),gy=rowY(kv.indexOf(group),kv.length),path=`M200,${qy} C290,${qy} 330,${gy} 420,${gy}`
    return <g key={h}><g className={`core-edge ${active?'is-active':''}`} {...interaction({title:`Q head ${h} → KV group ${group}`,description:'查询头使用此分组的 Key 和 Value；多个查询头共享缓存，但各自计算独立的注意力权重。',formula:'g(h) = floor(h × Hkv / Hq)',value:`g(${h}) = ${group}`},onInspect)}><EdgeStroke d={path} markerEnd={`url(#${marker})`} data-core-stream={active?'true':undefined}/>{active&&playing&&<circle data-core-dot={h} cx={200} cy={qy} r={4} className="core-flow-dot"/>}</g><Node node={{id:`head-${h}`,label:`Query head ${h}`,kind:'projection',shape:`KV 组 ${group}`,detail:`第 ${h} 个独立查询头；分组索引来自实际计算。`,active:r.frame>=0}} point={{x:30,y:qy-29,w:170,h:58}} onInspect={onInspect}/></g>
  })}{kv.map((group,i)=>{const y=rowY(i,kv.length);return <g key={group}><g className={`core-edge ${r.nodes.find(n=>n.id==='output')?.active?'is-active':''}`} {...interaction({title:`KV group ${group} → 逐头输出`,description:'共享 KV 的查询头仍产生各自的加权输出，然后沿头轴拼接并执行输出投影。'},onInspect)}><EdgeStroke d={`M585,${y} C620,${y} 610,200 650,200`} markerEnd={`url(#${marker})`}/></g><Node node={{id:`kv-${group}`,label:`K / V group ${group}`,kind:'cache',shape:`共享 ${groups.filter(g=>g===group).length} 个 Q`,detail:'这一组 KV 只有一份缓存；连接到它的查询头分别计算注意力并读取同一组 Value。',active}} point={{x:420,y:y-29,w:165,h:58}} onInspect={onInspect}/></g>})}<Node node={r.nodes.find(n=>n.id==='output')??{id:'output',label:'拼接 / 输出投影',kind:'output',shape:r.matrices.find(m=>m.id==='output')?.shape??'',detail:d.steps.at(-1)!.explanation,active:r.frame===d.steps.length-1}} point={{x:650,y:164,w:125,h:72}} onInspect={onInspect}/><text x={35} y={395} className="core-micro">连线来自实际 g(h) 分组 · 头间共享 K/V，不共享 Softmax 权重</text></>
}
function routeState(r:CoreResult){
  const active=(...ids:string[])=>r.nodes.some(n=>ids.includes(n.id)&&n.active)
  return routingStageState(r.id,r.frame,{selection:active('selection','routing','index-scores'),execution:active('expert-output','weights'),aggregation:active(r.id==='B11'?'latent-output':'output')})
}
/** Keep the engine's complete graph for variants with compression or a dense prefix. */
function semanticRouteNode(n:CoreNode,r:CoreResult):CoreNode{
  let stage=0
  if(r.id==='B12')stage=n.id==='dense-residual'?2:['input','dense'].includes(n.id)?0:3
  else if(r.id==='B11')stage=['logits','affinities','selection','routing','load'].includes(n.id)?1:['expert-output','latent-output'].includes(n.id)?2:n.id==='output'?3:0
  else if(r.id==='A10')stage=n.id==='index-scores'?1:n.id==='scores'?2:['weights','output'].includes(n.id)?3:0
  return {...n,active:n.active&&r.frame>=stage}
}
function ExpertRouting({definition:d,result:r,onInspect,marker,playing}:{definition:CoreDefinition;result:CoreResult;onInspect:Inspect;marker:string;playing:boolean}){
  const scores=r.scores??[],selected=r.selected??[],activity=routeState(r),controlOnly=['B05','B06','B07','B08','B09'].includes(d.id),mid=70+Math.max(0,scores.length-1)*35,shared=r.matrices.find(m=>/shared|共享/i.test(m.id+' '+m.label)),bottom=90+scores.length*70,scoreActive=r.nodes.some(n=>['logits','index-scores'].includes(n.id)&&n.active),sharedActive=!!shared&&r.frame>=2&&!!r.nodes.find(n=>n.id===shared.id)?.active
  let streamIndex=0
  return <><text x={30} y={30} className="core-caption">{d.id==='A10'?'索引器选择历史 Token':'当前末 Token · 实际路由分支'}</text>
    <Node node={{id:'route-input',label:r.tokens.at(-1)??'输入 Token',kind:'input',shape:`1 × ${r.matrices[0]?.values[0]?.length??0}`,detail:'当前末 Token 的向量经过路由投影；候选打分、选择、执行和合成对应不同阶段。',active:!!r.nodes.find(n=>n.id==='input')?.active,values:r.matrices[0]?.values.slice(-1)}} point={{x:25,y:mid-33,w:135,h:66}} onInspect={onInspect}/>
    <g className={`core-edge ${scoreActive?'is-active':''}`} {...interaction({title:'输入 → 路由打分',description:'先计算所有候选的分数，尚未完成 Top-k 选择时不会激活候选路径。'},onInspect)}><EdgeStroke d={`M160,${mid} H220`} markerEnd={`url(#${marker})`}/></g>
    <Node node={{id:'route',label:d.id==='A10'?'Indexer / Top-k':'Router / Top-k',kind:'router',shape:activity.selection?`选 ${selected.length} / ${scores.length}`:`${scores.length} 个候选 · 待选择`,detail:r.stage.explanation,active:scoreActive||activity.selection}} point={{x:220,y:mid-36,w:150,h:72}} onInspect={onInspect}/>
    {scores.map((score,i)=>{const y=70+i*70,chosen=activity.selection&&selected.includes(i),executing=activity.execution&&chosen,aggregating=activity.aggregation&&chosen,path=`M370,${mid} C400,${mid} 405,${y} 445,${y}`,weight=routingCandidateWeight(r,i),stream=chosen?streamIndex++:-1,returnStream=aggregating?streamIndex++:-1
      return <g key={i}>
        <g className={`core-edge ${chosen?'is-active':''} ${chosen?'':'control'}`} {...interaction({title:`${d.id==='A10'?'历史位置':'专家'} ${i}${chosen?' · 已选择':activity.selection?' · 未选择':' · 尚未选择'}`,description:chosen?'此候选已被 Top-k 选中；执行与聚合仍按各自阶段激活。':activity.selection?'此候选未被选中，不参与当前 Token 的计算。':'当前阶段只展示候选分数，Top-k 选择尚未完成。',value:`分数 ${number(score)}${activity.selection&&weight!==undefined?` · 候选 ${i} 的混合权重 ${number(weight)}`:''}`},onInspect)}>
          <EdgeStroke d={path} markerEnd={`url(#${marker})`} data-core-stream={chosen?'true':undefined}/>{chosen&&playing&&<circle data-core-dot={stream} cx={370} cy={mid} r={4} className="core-flow-dot"/>}
        </g>
        <g className={`core-edge ${aggregating?'is-active':''}`} {...interaction({title:`候选 ${i} → ${controlOnly?'路由结果':'加权合成'}`,description:aggregating?'当前聚合阶段接收此候选的结果。':'聚合阶段尚未激活；不会提前显示已合成的输出。'},onInspect)}>
          <EdgeStroke d={`M610,${y} C645,${y} 635,${mid} 675,${mid}`} markerEnd={`url(#${marker})`} data-core-stream={aggregating?'true':undefined}/>{aggregating&&playing&&<circle data-core-dot={returnStream} cx={610} cy={y} r={4} className="core-flow-dot"/>}
        </g>
        <Node node={{id:`expert-${i}`,label:`${d.id==='A10'?'历史位置':controlOnly?'Candidate':'Expert'} ${i}`,kind:'expert',shape:`分数 ${number(score)}`,detail:executing?'已选分支正在执行；合成由独立聚合阶段控制。':chosen?'候选已选中，是否执行取决于当前阶段。':'此阶段未激活该候选。',active:controlOnly?chosen:executing}} point={{x:445,y:y-27,w:165,h:54}} onInspect={onInspect}/>
      </g>
    })}
    <g className={`core-operator ${activity.aggregation?'is-active':''}`} {...interaction({title:controlOnly?'路由选择与统计':'加权合成',description:activity.aggregation?r.stage.explanation:'等待实际聚合阶段；选择候选不等于完成输出合成。',formula:d.steps.at(-1)?.formula},onInspect)}><circle cx={710} cy={mid} r={32}/><text x={710} y={mid+7} textAnchor="middle" className="core-sum-label">{controlOnly?'✓':'Σ'}</text></g>
    {shared&&<><Node node={{id:'shared-route',label:shared.label,kind:'expert',shape:shared.shape,detail:shared.description,active:sharedActive,values:shared.values}} point={{x:255,y:bottom,w:260,h:58}} onInspect={onInspect}/><g className={`core-edge residual ${sharedActive?'is-active':''}`} {...interaction({title:'共享专家常驻分支',description:'共享专家不占 Top-k 配额；常驻表示不受路由选择控制，执行与合成仍有明确的阶段。'},onInspect)}><EdgeStroke d={`M90,${mid+33} V${bottom+29} H255`} markerEnd={`url(#${marker})`}/></g><g className={`core-edge ${activity.aggregation&&sharedActive?'is-active':''}`} {...interaction({title:'共享输出 → 合成',description:activity.aggregation?'共享专家输出与路由专家输出相加。':'等待聚合阶段后再合成共享分支。'},onInspect)}><EdgeStroke d={`M515,${bottom+29} H710 V${mid+32}`} markerEnd={`url(#${marker})`}/></g><text x={535} y={bottom+17} className="core-micro">常驻 · 不占路由 Top-k</text></>}
  </>
}
function Rotation({result:r,onInspect}:{result:CoreResult;onInspect:Inspect}){
  const rotations=r.rotations??[],size=rotations.length>4?140:185
  return <>{rotations.map((rotation,i)=>{const x=125+(i%4)*190,y=130+Math.floor(i/4)*205,s=size/2-15,mag=Math.max(1,Math.hypot(...rotation.input)),[a,b]=rotation.input,[c,d]=rotation.output
    return <g key={rotation.index} {...interaction({title:`维度对 ${rotation.index} · 旋转`,description:'一对通道在二维平面内旋转；位置改变相位。标准 RoPE 保持长度，带额外幅度修正的机制以当前输出为准。',formula:'[x′, y′] = [x cos θ − y sin θ, x sin θ + y cos θ]',value:`输入 [${number(a)}, ${number(b)}]\n输出 [${number(c)}, ${number(d)}]\nθ=${number(rotation.angle)} rad · ω=${number(rotation.frequency)}`},onInspect)}>
      <circle cx={x} cy={y} r={s} className="core-rotation-ring"/><path d={`M${x-s-10},${y} H${x+s+10} M${x},${y-s-10} V${y+s+10}`} className="core-axis"/>
      <path d={`M${x},${y} L${x+a/mag*s},${y-b/mag*s}`} className="core-vector before"/><path d={`M${x},${y} L${x+c/mag*s},${y-d/mag*s}`} className="core-vector after"/>
      <circle cx={x+c/mag*s} cy={y-d/mag*s} r={4} className="core-dot-static"/>
      <text x={x} y={y-s-22} textAnchor="middle" className="core-caption">维度对 {rotation.index}</text><text x={x} y={y+s+26} textAnchor="middle" className="core-micro">θ {number(rotation.angle)} rad</text><text x={x} y={y+s+43} textAnchor="middle" className="core-micro">频率 {number(rotation.frequency)}</text>
    </g>})}<text x={30} y={rotations.length>4?465:285} className="core-micro">紫色：旋转前　绿色：旋转后 · 各维度对使用自己的频率</text></>
}
function RouterScores({result:r,onInspect,x=825,y=70}:{result:CoreResult;onInspect:Inspect;x?:number;y?:number}){
  const scores=r.scores??[],scale=scaleLinear().domain([0,Math.max(.001,...scores.map(Math.abs))]).range([0,175])
  return <g><text x={x} y={y-20} className="core-caption">候选分数 → 选择 → 混合</text>{scores.map((score,i)=>{const selected=routeState(r).selection&&r.selected?.includes(i),row=y+i*34,weight=routingCandidateWeight(r,i)
    return <g key={i} {...interaction({title:`候选 ${i}${selected?' · 已选择':''}`,description:'选择依据与输出混合权重分别展示；未选择的分支不参与本次路由计算。',value:`分数 ${number(score)}${routeState(r).selection&&weight!==undefined?` · 候选 ${i} 权重 ${number(weight)}`:''}`},onInspect)}><text x={x} y={row+13} className="core-micro">{i}</text><rect x={x+24} y={row} width={175} height={19} rx={3} className="core-score-bg"/><rect x={x+24} y={row} width={scale(Math.abs(score))} height={19} rx={3} className={selected?'core-score chosen':'core-score'}/><text x={x+210} y={row+13} className="core-micro">{number(score)}</text></g>
  })}</g>
}
function Curve({result:r,onInspect,x=815,y=80,width=270,height=195}:{result:CoreResult;onInspect:Inspect;x?:number;y?:number;width?:number;height?:number}){
  const series=r.series??[],all=series.flatMap(s=>s.values),sx=scaleLinear().domain([0,Math.max(1,...all.map(v=>v.x))]).range([x+35,x+width-15]),sy=scaleLinear().domain([0,Math.max(1,...all.map(v=>v.y))]).range([y+height-30,y+20]),path=line<{x:number;y:number}>().x(d=>sx(d.x)).y(d=>sy(d.y))
  return <g><text x={x+5} y={y} className="core-caption">规模曲线 · 引擎估算</text><path d={`M${x+35},${y+20} V${y+height-30} H${x+width-5}`} className="core-axis"/>{[0,.5,1].map(t=><g key={t}><text x={x+27} y={sy(sy.domain()[1]*t)+4} textAnchor="end" className="core-micro">{number(sy.domain()[1]*t)}</text><path d={`M${x+35},${sy(sy.domain()[1]*t)} H${x+width-10}`} className="core-gridline"/></g>)}{series.map((s,i)=><g key={s.label} style={{color:i%2?'var(--ar-purple)':'var(--ar-accent)'}}><path d={path(s.values)??''} className="core-curve"/>{s.values.map((v,j)=><circle key={j} cx={sx(v.x)} cy={sy(v.y)} r={3.5} className="core-curve-point" {...interaction({title:s.label,description:'来自当前参数与教学计算的规模估算；横轴为引擎给定规模，纵轴单位见当前指标。',value:`x=${number(v.x)} · y=${number(v.y)}`},onInspect)}/>)}<text x={x+35} y={y+height+4+i*18} fill="currentColor" className="core-micro">{s.label}</text></g>)}<text x={x+width-10} y={y+height-12} textAnchor="end" className="core-micro">{number(sx.domain()[1])}</text></g>
}
function PhysicalCache({result:r,onInspect}:{result:CoreResult;onInspect:Inspect}){
  const matrix=r.matrices.find(m=>/page|cache|缓存|物理|环|block/i.test(m.label))??r.matrices[0]
  if(!matrix)return null
  const rows=matrix.values.length,cols=Math.max(1,...matrix.values.map(a=>a.length)),cell=Math.min(40,500/cols),h=Math.max(34,Math.min(50,230/rows))
  return <g><text x={40} y={50} className="core-caption">{matrix.label} · 物理槽位</text>{matrix.values.map((row,i)=><g key={i}><text x={40} y={92+i*h} className="core-micro">槽 {i}</text>{row.map((v,j)=><g key={j} {...interaction({title:`${matrix.label} · 槽 ${i} / 偏移 ${j}`,description:matrix.description,shape:matrix.shape,value:number(v)},onInspect)}><rect x={110+j*cell} y={72+i*h} width={cell-3} height={h-5} rx={4} className="core-cache-slot"/><text x={110+(j+.5)*cell} y={72+i*h+h/2+2} textAnchor="middle" className="core-cell-value">{cell>25?number(v):''}</text></g>)}</g>)}<text x={40} y={105+rows*h} className="core-micro">逻辑位置与物理存储的对应关系由上方数值计算；颜色不代表 GPU 实测速度。</text></g>
}
const stateSymbols:Record<string,[string,string]>={input:['当前输入 xₜ','X[t]'],q:['Query · qₜ','xₜWq'],k:['Key · kₜ','xₜWk'],v:['Value · vₜ','xₜWv'],'write-gates':['写入门 · βₜ','β₀ σ(xₜWβ)'],'normalized-key':['单位 Key · k̂ₜ','kₜ / ‖kₜ‖₂'],'old-state':['旧记忆 · Sₜ₋₁','上一个位置的状态'],gates:['保留门 · αₜ','α₀ σ(xₜWα)'],decayed:['衰减记忆 · S̃ₜ','diag(αₜ) Sₜ₋₁'],prediction:['记忆预测 · v̂ₜ','k̂ₜᵀ S̃ₜ'],error:['预测误差 · eₜ','vₜ − v̂ₜ'],write:['外积增量 · ΔSₜ','βₜ k̂ₜ eₜᵀ'],state:['新记忆 · Sₜ','S̃ₜ + ΔSₜ'],output:['Query 读取 · oₜ','qₜᵀ Sₜ'],'selective-b':['输入选择 · Bₜ','σ(xₜWB)'],'selective-c':['输入选择 · Cₜ','σ(xₜWC)']}
function StateTile({node:n,point:p,diagonal,id,onInspect}:{node:CoreNode;point:StatePoint;diagonal:boolean;id:string;onInspect:Inspect}){
 const vector=['input','q','k','v','normalized-key','write-gates','gates','prediction','error','output','selective-b','selective-c'].includes(n.id),values=vector?n.values?.slice(-1):n.values,shape=values?`[${values.length}, ${values[0]?.length??0}]`:n.shape
 let [label,formula]=stateSymbols[n.id]??[n.label,'']
 if(diagonal){const specs:Record<string,[string,string]>={'old-state':['旧状态 · hₜ₋₁','逐通道记忆'],decayed:['保留旧状态','Āₜ ⊙ hₜ₋₁'],write:['输入写入','B̄ₜ ⊙ xₜ'],state:['新状态 · hₜ','保留项 + 写入项'],output:['状态读出 · yₜ',id==='F01'?'c ⊙ hₜ':'Cₜ ⊙ hₜ'],gates:['离散转移 · Āₜ',id==='F01'?'固定对角系数':'exp(Δₜ A)']};[label,formula]=specs[n.id]??[label,formula]}
 if(id==='F04'&&n.id==='gates')formula='αₜ = 1 · 不遗忘'
 const preview=values?.flat().slice(0,p.w<150?2:3).map(number).join('  ')
 return <g className={`core-operator core-state-node ${n.active?'is-active':''}`} data-state-node={n.id} {...interaction({title:label,description:`${n.detail}。${vector?'主图显示当前末 Token 的这一行，完整张量见下方数值区。':'主图显示当前末 Token 更新时的完整状态矩阵。'}`,formula,shape,value:values?.map(row=>row.map(number).join('  ')).join('\n')},onInspect)}>
  <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={9}/><text x={p.x+p.w/2} y={p.y+22} textAnchor="middle" className="core-state-title">{label}</text><text x={p.x+p.w/2} y={p.y+42} textAnchor="middle" className="core-state-formula">{formula}</text><text x={p.x+p.w/2} y={p.y+p.h-12} textAnchor="middle" className="core-state-values">{shape} {preview&&`· ${preview}${(values?.flat().length??0)>3?' …':''}`}</text>
  <circle cx={p.x} cy={p.y+p.h/2} r={3} className="core-port"/><circle cx={p.x+p.w} cy={p.y+p.h/2} r={3} className="core-port"/>
 </g>
}
function StateMechanism({result:r,onInspect,marker,playing}:{result:CoreResult;onInspect:Inspect;marker:string;playing:boolean}){
 const layout=semanticStateLayout(r.id,r.nodes,r.edges),find=(id:string)=>r.nodes.find(n=>n.id===id),diagonal=layout.diagonal,plus=diagonal?[400,570]:[345,680],times=diagonal?[265,405]:[225,390]
 let streamIndex=0
 const junction=(symbol:string,xy:number[],active:boolean,title:string,formula:string)=><g className={`core-state-junction ${active?'is-active':''}`} {...interaction({title,description:formula,formula},onInspect)}><circle cx={xy[0]} cy={xy[1]} r={17}/><text x={xy[0]} y={xy[1]+5.5} textAnchor="middle">{symbol}</text></g>
 return <g className="core-state-mechanism" data-state-layout={diagonal?'diagonal':'delta'}><text x={30} y={20} className="core-state-section">{diagonal?'固定 / 选择性系数 → 保留 → 写入 → 读取':'输入投影 → 旧记忆纠错 → 更新后读取'}</text>
  {layout.routes.map((edge,i)=>{const source=find(edge.source),target=find(edge.target),active=edge.active&&!!source?.active&&!!target?.active,index=active?streamIndex++:-1,path=stateRoutePath(edge),retained=edge.source==='decayed'&&edge.target==='state',key=edge.source==='normalized-key'
   return <g key={i} className={`core-edge core-state-edge ${active?'is-active':''} ${retained?'retained':key?'key-input':edge.kind??'data'}`} {...interaction({title:`${source?.label??edge.source} → ${target?.label??edge.target}`,description:edge.label??'沿方向传递实际计算的张量；线上的拱桥表示交叉而不相连。',value:active?'当前步骤活动路径':'此路径尚未激活'},onInspect)}><EdgeStroke bridge={!!edge.bridges?.length} d={path} markerEnd={`url(#${marker})`} data-core-stream={active?'true':undefined}/>{active&&playing&&<circle data-core-dot={index} cx={edge.points[0][0]} cy={edge.points[0][1]} r={4} className="core-flow-dot"/>}</g>
  })}
  {!diagonal&&<><text x={40} y={155} className="core-state-section">01 · 同一 Token 的不同投影</text><text x={35} y={339} className="core-state-section">02 · 保留旧记忆</text><text x={510} y={480} className="core-state-section">03 · 对照新 Value 纠错</text><text x={510} y={625} className="core-state-section">04 · 写入误差外积</text><text x={260} y={870} className="core-state-section">05 · 读取更新后的记忆</text><text x={356} y={562} className="core-state-wire-label">保留项</text><text x={747} y={470} className="core-state-wire-label" transform="rotate(90 747 470)">新 Value 目标</text></>}
  {diagonal&&<><text x={45} y={163} className="core-state-section">{r.id==='F01'?'01 · 固定系统系数':'01 · 输入选择系统系数'}</text><text x={45} y={345} className="core-state-section">02 · 逐通道保留与写入</text><text x={310} y={784} className="core-state-section">03 · 从当前状态读出</text></>}
  {Object.entries(layout.points).map(([id,point])=>{const node=find(id);return node?<StateTile key={id} node={node} point={point} diagonal={diagonal} id={r.id} onInspect={onInspect}/>:null})}
  {junction('×',times,!!find('decayed')?.active,'逐通道保留旧状态',diagonal?'Āₜ ⊙ hₜ₋₁':'S̃ₜ = diag(αₜ) Sₜ₋₁')}
  {junction('+',plus,!!find('state')?.active&&!!find('write')?.active,'合并保留项与写入项',diagonal?'hₜ = Āₜ ⊙ hₜ₋₁ + B̄ₜ ⊙ xₜ':'Sₜ = S̃ₜ + βₜ k̂ₜ eₜᵀ')}
  <text x={30} y={layout.height-17} className="core-micro">当前 t = {r.tokens.length} · {diagonal?'状态为真实的 1 × d 向量':'以末 Token 的一次状态更新为主线'} · 仿射 / 分块支持矩阵见下方数值区</text>
 </g>
}
function StateTrail({result:r,onInspect,y}:{result:CoreResult;onInspect:Inspect;y:number}){
  const trace=r.stateTrace??[],labels=stateTraceLabels(trace.length)
  return <g><text x={30} y={y} className="core-caption">状态随输入逐步更新 · S₁ → Sₜ（均为更新后状态）</text>{trace.map((values,i)=><Grid key={i} matrix={{id:`state-${i}`,label:labels[i],values,shape:`${values.length} × ${values[0]?.length??0}`,description:`处理 ${i+1} 个位置后的实际状态矩阵；所有历史通过状态递推传播。`}} x={25+(i%4)*190} y={y+15+Math.floor(i/4)*155} width={165} height={130} onInspect={onInspect} compact/>)}</g>
}
function VectorDistribution({result:r,onInspect,y}:{result:CoreResult;onInspect:Inspect;y:number}){
  const mats=[r.matrices[0],r.matrices.at(-1)].filter((m):m is CoreMatrix=>!!m),max=Math.max(1,...mats.flatMap(m=>m.values.flat().map(Math.abs))),sx=scaleLinear().domain([-max,max]).range([0,270])
  return <g>{mats.map((m,i)=><g key={`${m.id}-${i}`}><text x={35+i*370} y={y} className="core-caption">{i===0?'输入分布':'输出分布'} · {m.label}</text><path d={`M${35+i*370},${y+55} h270 M${35+i*370+sx(0)},${y+13} v84`} className="core-axis"/>{m.values.flat().map((v,j)=><circle key={j} cx={35+i*370+sx(v)} cy={y+55+((j%5)-2)*10} r={4.5} className={i?'core-value-dot output':'core-value-dot'} {...interaction({title:`${m.label} · 分量 ${j}`,description:m.description,value:number(v),shape:m.shape},onInspect)}/>)}<text x={35+i*370+sx(0)} y={y+116} textAnchor="middle" className="core-micro">0 · 两侧使用相同数轴</text></g>)}</g>
}

export function CoreCanvas({definition:d,result:r,playing,speed,onInspect}:{definition:CoreDefinition;result:CoreResult;playing:boolean;speed:number;onInspect:Inspect}){
  const svg=useRef<SVGSVGElement>(null),uid=useId().replace(/:/g,''),marker=`core-arrow-${uid}`,grid=`core-grid-${uid}`
  const layout=nodePositions(d.kind,r.nodes),semanticState=['A14','A15','F04','F01','F02'].includes(d.id),rotation=d.kind==='position'&&(r.rotations?.length??0)>0,cache=d.kind==='cache',heads=d.kind==='heads'&&!!r.matrices.find(m=>(m.id==='head-groups'||m.id==='head-map')),routing=(d.kind==='router'||d.category==='B')&&!['B11','B12'].includes(d.id)&&(r.scores?.length??0)>0,hasTrace=(r.stateTrace?.length??0)>0,hasDistribution=d.kind==='norm'||d.kind==='activation'||d.kind==='quantization',baseHeight=semanticState?semanticStateLayout(r.id,r.nodes,r.edges).height:routing?Math.max(400,(r.scores?.length??0)*70+190):heads?430:rotation?Math.max(345,Math.ceil((r.rotations?.length??0)/4)*205+80):cache?350:layout.height,height=Math.max(baseHeight+(hasTrace?Math.ceil((r.stateTrace?.length??0)/4)*155+35:hasDistribution?155:0),(r.scores?.length??0)*34+220)
  useEffect(()=>{
    const root=svg.current;if(!root||!playing||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const tweens:gsap.core.Tween[]=[]
    root.querySelectorAll<SVGPathElement>('[data-core-stream]').forEach((path,i)=>{const dot=root.querySelector<SVGCircleElement>(`[data-core-dot="${i}"]`);if(!dot)return;const progress={t:0};tweens.push(gsap.to(progress,{t:1,duration:1.7/Math.max(.25,speed),repeat:-1,ease:'none',onUpdate:()=>{const point=path.getPointAtLength(path.getTotalLength()*progress.t);dot.setAttribute('cx',`${point.x}`);dot.setAttribute('cy',`${point.y}`)}}))})
    return()=>tweens.forEach(t=>t.kill())
  },[d.id,r.frame,r.edges,playing,speed])
  const maskMatrix:CoreMatrix|undefined=r.mask?{id:'visibility-mask',label:'Mask · 行 Query / 列 Key · 1 可见 / 0 屏蔽',values:r.mask,shape:`${r.mask.length} × ${r.mask[0]?.length??0}`,description:'当前机制实际使用的可见性掩码；1 表示允许读取，0 表示严格屏蔽。',rowLabels:maskQueryLabels(r.tokens,r.mask.length),colLabels:r.tokens}:undefined
  const accentMatrix=r.matrices.find(m=>/weight|score|分数|权重|mask|掩码/i.test(m.label))??r.matrices.at(-1)
  let streamIndex=0
  const diagram:ReactNode=semanticState?<StateMechanism result={r} onInspect={onInspect} marker={marker} playing={playing}/>:heads?<HeadSharing definition={d} result={r} onInspect={onInspect} marker={marker} playing={playing}/>:routing?<ExpertRouting definition={d} result={r} onInspect={onInspect} marker={marker} playing={playing}/>:rotation?<Rotation result={r} onInspect={onInspect}/>:cache?<PhysicalCache result={r} onInspect={onInspect}/>:<>
    {d.kind==='parallel'&&Array.from({length:Math.ceil(r.nodes.length/2)},(_,i)=><g key={i}><rect x={25} y={32+i*105} width={740} height={95} rx={8} className="core-device-lane"/><text x={38} y={58+i*105} className="core-micro">设备 {i}</text></g>)}
    {d.kind==='generation'&&<><rect x={12} y={30} width={790} height={baseHeight-42} rx={12} className="core-generation-zone"/><text x={30} y={53} className="core-micro">{d.id==='G06'?'训练图 · 多步预测目标 / 梯度路径':d.id==='G07'?'推理图 · 草稿 → 验证 → 接受或回退':d.id==='G01'?'Prefill · 全提示词并行计算 / 写入缓存':'Decode · 单个新 Query / 增量追加 KV'}</text></>}
    {r.edges.map((originalEdge,i)=>{const edge={...originalEdge,active:originalEdge.active&&[originalEdge.source,originalEdge.target].every(id=>{const node=r.nodes.find(n=>n.id===id);return !node||semanticRouteNode(node,r).active})};const a=layout.points.get(edge.source),b=layout.points.get(edge.target);if(!a||!b)return null;const path=edgePath(a,b,edge.kind==='residual'),index=edge.active?streamIndex++:-1,title=`${r.nodes.find(n=>n.id===edge.source)?.label??edge.source} → ${r.nodes.find(n=>n.id===edge.target)?.label??edge.target}`
      return <g key={i} className={`core-edge ${edge.active?'is-active':''} ${edge.kind??'data'}`} {...interaction({title,description:edge.label??(edge.kind==='residual'?'保留输入表示并跨越子层传递到加法结点。':edge.kind==='control'?'控制路径决定哪些数据分支参与当前计算。':'沿箭头方向传递张量；端口连接对应算子的输入与输出。'),value:edge.active?'当前步骤活动路径':'当前步骤未激活'},onInspect)}><EdgeStroke d={path} markerEnd={`url(#${marker})`} data-core-stream={edge.active?'true':undefined}/>{edge.label&&<text x={(a.x+a.w+b.x)/2} y={Math.min(a.y+a.h/2,b.y+b.h/2)-11} textAnchor="middle" className="core-edge-label">{edge.label}</text>}{edge.active&&playing&&<circle data-core-dot={index} cx={a.x+a.w} cy={a.y+a.h/2} r={4} className="core-flow-dot"/>}</g>
    })}
    {r.nodes.map(node=><Node key={node.id} node={semanticRouteNode(node,r)} point={layout.points.get(node.id)!} onInspect={onInspect}/>)}
    {d.kind==='norm'&&<text x={35} y={baseHeight-22} className="core-micro">残差旁路与归一化位置由连线明确区分 · 焦点停留可查看归一化轴与公式</text>}
  </>
  return <div className="core-canvas" data-core-kind={d.kind}>
    <div className="core-canvas-caption"><span><i/> {d.id} · {d.title}</span><span>{String(r.frame+1).padStart(2,'0')} / {String(d.steps.length).padStart(2,'0')} · {r.stage.title}</span></div>
    <div className="core-svg-scroll" tabIndex={0} role="region" aria-label={`${d.title}机制图，可横向滚动`}><svg ref={svg} viewBox={`0 0 1130 ${height}`} role="group" aria-label={`${d.title} · ${r.stage.title} · 运算结点与数值`}>
      <defs><pattern id={grid} width={24} height={24} patternUnits="userSpaceOnUse"><circle cx={1} cy={1} r={.7} fill="var(--line-strong)" opacity={.5}/></pattern><marker id={marker} viewBox="0 0 10 10" refX={9} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--ar-accent)" strokeWidth={1.7}/></marker></defs>
      <rect width={1130} height={height} fill={`url(#${grid})`} pointerEvents="none"/><path d={`M800 20 V${height-20}`} className="core-separator"/>{diagram}
      {hasTrace&&<StateTrail result={r} y={baseHeight+5} onInspect={onInspect}/>}{hasDistribution&&!hasTrace&&<VectorDistribution result={r} y={baseHeight+5} onInspect={onInspect}/>}
      {(r.scores?.length??0)>0&&routing?<RouterScores result={r} onInspect={onInspect}/>:r.series?.length?<Curve result={r} onInspect={onInspect}/>:maskMatrix?<Grid matrix={maskMatrix} x={815} y={45} width={290} height={240} onInspect={onInspect}/>:accentMatrix?<Grid matrix={accentMatrix} x={815} y={45} width={290} height={240} onInspect={onInspect}/>:null}
      {semanticState&&r.matrices.find(m=>m.id==='state')&&<Grid matrix={r.matrices.find(m=>m.id==='state')!} x={815} y={475} width={290} height={220} onInspect={onInspect}/>}
      <g {...interaction({title:r.stage.title,description:r.stage.explanation,formula:r.stage.formula},onInspect)}><rect x={820} y={Math.min(height-115,Math.max(310,(r.scores?.length??0)*34+100))} width={280} height={88} rx={8} className="core-stage-card"/><text x={835} y={Math.min(height-115,Math.max(310,(r.scores?.length??0)*34+100))+26} className="core-caption">当前计算</text><text x={835} y={Math.min(height-115,Math.max(310,(r.scores?.length??0)*34+100))+49} className="core-micro">{r.stage.title.slice(0,26)}</text><text x={835} y={Math.min(height-115,Math.max(310,(r.scores?.length??0)*34+100))+70} className="core-micro">悬停 / Tab 焦点查看公式与张量语义</text></g>
    </svg></div>
    <div className="core-canvas-legend"><span><i className="active"/> 当前数据路径</span><span><i className="control"/> 控制 / 残差旁路</span><span><i className="value"/> 实际数值 · 可逐格检查</span><span className="core-scroll-hint">窄屏可在图内横向滚动 →</span></div>
    <div className="core-tensor-strip" aria-label="当前计算张量">{r.matrices.map(m=>{const width=Math.max(180,(m.values[0]?.length??1)*29+32),height=Math.max(120,m.values.length*29+65);return <figure key={m.id}><figcaption {...interaction({title:m.label,description:m.description,shape:m.shape},onInspect)}><strong>{m.label}</strong><span>{m.shape}</span></figcaption><div><svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="group" aria-label={`${m.label} 数值矩阵`}><Grid matrix={m} x={0} y={0} width={width} height={height-10} onInspect={onInspect}/></svg></div></figure>})}</div>
    <p className="core-canvas-note">{r.note}</p>
  </div>
}
