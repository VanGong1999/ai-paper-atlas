import { lazy, Suspense, useState } from 'react'
import type { Model } from '../../data/architecture/types'
import { ArchitecturePlate } from './ArchitecturePlate'
const Network=lazy(()=>import('./ArchitectureGraph').then(m=>({default:m.ArchitectureGraph})))
export function ModelArchitectureView({model,onConcept,onCore}:{model:Model;onConcept:(id:string)=>void;onCore:(id:string)=>void}){
 const [view,setView]=useState<'plate'|'network'>('plate')
 return <section className="ar-architecture-view"><div className="ar-diagram-switch" role="tablist" aria-label="架构图绘制模式"><button role="tab" aria-selected={view==='plate'} className={view==='plate'?'active':''} onClick={()=>setView('plate')}>架构精读图</button><button role="tab" aria-selected={view==='network'} className={view==='network'?'active':''} onClick={()=>setView('network')}>完整逐层网络</button><span>精读图看机制与尺寸；逐层网络看完整排列。</span></div>{view==='plate'?<ArchitecturePlate model={model} onConcept={onConcept} onCore={onCore}/>:<Suspense fallback={<div className="ar-note" role="status">正在展开可拖拽的完整网络…</div>}><Network model={model} onConcept={onConcept}/></Suspense>}</section>
}
