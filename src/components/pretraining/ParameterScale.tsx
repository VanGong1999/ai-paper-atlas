import { parameterBillions } from '../../data/pretraining/math'
import type { EvidenceRef, ModelRecipe } from '../../data/pretraining/types'

export function ParameterScale({models,onEvidence}:{models:ModelRecipe[];onEvidence:(r:EvidenceRef[])=>void}) {
  const values=models.filter(m=>m.modality==='text'&&m.fields.parameters?.kind==='reported').map(model=>({model,total:parameterBillions(model.fields.parameters!.value),active:model.fields.activeParameters?.kind==='reported'?parameterBillions(model.fields.activeParameters.value):null})).filter((r):r is typeof r&{total:number}=>r.total!==null)
  if(values.length<2)return null
  const max=Math.max(...values.map(v=>v.total))
  return <div className="pt-param-scale"><div><h4>总参数与激活参数，看的是不同维度。</h4><span>仅展示已选文本模型 · 线性刻度 · 单位 B（10⁹）</span></div>{values.map(({model,total,active})=><div className="pt-param-row" key={model.id}><b>{model.name}</b><div className="pt-param-tracks"><span><i style={{width:`${total/max*100}%`}}/><em>{model.fields.parameters!.value}</em></span>{active!==null&&<span className="active-track"><i style={{width:`${active/max*100}%`}}/><em>每 token 激活 {model.fields.activeParameters!.value}</em></span>}</div><button className="pt-source-button" onClick={()=>onEvidence([model.fields.parameters!.evidence!,...(active!==null?[model.fields.activeParameters!.evidence!]:[])].filter(Boolean))}>来源 ↗</button></div>)}<p>绿色表示总参数，蓝色表示报告的激活规模。未记录激活规模时不补造数值；参数数量本身不等于计算量、显存、速度或模型质量。多模态模型的组件口径不同，不在这里合并绘图。</p></div>
}
