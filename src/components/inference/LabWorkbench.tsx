import { useEffect, useMemo, useState } from 'react'
import { calculateLab } from '../../data/inference/math'
import type { EvidenceRef, LabDefinition } from '../../data/inference/types'
import { EvidenceButton, formatNumber } from './Primitives'
import { MechanismScene } from './MechanismScene'
import { labReading } from '../../data/inference/lab-reading'

export function LabWorkbench({lab,onEvidence,compact=false}:{lab:LabDefinition;onEvidence:(refs:EvidenceRef[])=>void;compact?:boolean}) {
  const defaults=()=>Object.fromEntries(lab.parameters.map(p=>[p.key,p.initial]))
  const [params,setParams]=useState<Record<string,number>>(defaults),[step,setStep]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(1200)
  const tileWalk=lab.id==='attention-tiles'
  const steps=tileWalk?['读入首块，找本块最大分数',...Array.from({length:Math.ceil(params.tokens/params.tile)},(_,i)=>`只合并第 ${i+1} 块，更新最大值、分母与带权和`),'全部归一化，与独立密集计算对照']:lab.steps
  const activeStep=Math.min(step,steps.length-1)
  const route=labReading[lab.id]
  const result=useMemo(()=>{try{return {data:calculateLab(lab.id,params,activeStep,tileWalk?{tileByTile:true}:undefined),error:null}}catch(e){return {data:null,error:e instanceof Error?e.message:'无法计算，请检查参数。'}}},[lab.id,params,activeStep,tileWalk])
  useEffect(()=>{
    if(!playing)return
    const timer=window.setInterval(()=>setStep(current=>{if(current>=steps.length-1){setPlaying(false);return current}return current+1}),speed)
    return()=>clearInterval(timer)
  },[playing,speed,steps.length])
  const data=result.data, maxBar=Math.max(1,...(data?.bars??[]).map(b=>Math.abs(b.value)))
  const minTime=Math.min(0,...(data?.events??[]).map(e=>e.start)), maxTime=Math.max(1,...(data?.events??[]).map(e=>e.start+e.duration))
  return <section className={`if-lab ${compact?'if-lab-embedded':''}`} aria-label={lab.title} data-lab={lab.id}>
    <header className="if-lab-header"><div><span className="if-eyebrow">可操作的原理 / 教学模拟</span><h3>{lab.title}</h3><p>{lab.question}</p></div><span className="if-tag">确定性教学模型</span></header>
    <div className="if-lab-reading"><h4>第一次操作，先沿这条路线看</h4><p>{route.orientation}</p><details open><summary>默认参数的逐步读图路线（可收起）</summary><p>先点“重置”回到默认值，再逐次单步；以下数值对应默认参数，改参后以当前计算结果为准。</p><ol>{route.steps.map((s,i)=><li key={i}>{s}</li>)}</ol></details><p><b>看完后只改一个量：</b>{route.experiment}</p></div>
    <p>{lab.description}</p>
    <div className="if-lab-layout"><div className="if-lab-controls">{lab.parameters.map(p=><label className="if-parameter" key={p.key}><span><b>{p.label}</b><output htmlFor={`${compact?'inline':'full'}-${lab.id}-${p.key}`}>{formatNumber(params[p.key])} {p.unit}</output></span><input id={`${compact?'inline':'full'}-${lab.id}-${p.key}`} type="range" min={p.min} max={p.max} step={p.step} value={params[p.key]} onChange={e=>{setParams(old=>({...old,[p.key]:Number(e.target.value)}));setPlaying(false);if(tileWalk)setStep(0)}}/><small>{p.help}</small></label>)}</div>
    <div className="if-lab-scene">
      <div className="if-playback"><button onClick={()=>{if(!playing&&step===steps.length-1)setStep(0);setPlaying(p=>!p)}} aria-pressed={playing}>{playing?'暂停':'播放推演'}</button><button disabled={step===0} onClick={()=>{setPlaying(false);setStep(s=>s-1)}}>上一步</button><button disabled={step>=steps.length-1} onClick={()=>{setPlaying(false);setStep(s=>s+1)}}>单步</button><button onClick={()=>{setPlaying(false);setStep(0);setParams(defaults())}}>重置</button><label>速度<select aria-label="播放速度" value={speed} onChange={e=>setSpeed(Number(e.target.value))}><option value={2000}>慢</option><option value={1200}>中</option><option value={500}>快</option></select></label></div>
      <div className="if-stage-progress" aria-label="推演进度">{steps.map((label,i)=><button key={i} className={i===step?'active':i<step?'done':''} aria-label={`阶段 ${i+1}：${label}`} aria-current={i===step?'step':undefined} onClick={()=>{setPlaying(false);setStep(i)}}><span>{i+1}</span></button>)}</div>
      <div className="if-current-step" aria-live="polite"><span>阶段 {activeStep+1} / {steps.length}</span><strong>{steps[activeStep]}</strong></div>
      {result.error&&<p role="alert" className="if-error">{result.error}</p>}
      {data&&<><p className="if-scene-summary">{data.summary}</p><MechanismScene id={lab.id} result={data} params={params} step={activeStep}/><div className="if-metrics">{data.metrics.map((m,i)=><div key={i}><span>{m.label}</span><strong>{formatNumber(m.value)} <small>{m.unit}</small></strong>{m.detail&&<p>{m.detail}</p>}</div>)}</div>
      {!!data.events?.length&&<div className="if-timeline" role="group" aria-label={`${lab.title}时序图；各行列出开始时间与持续时间。`}><div className="if-axis"><span>{formatNumber(minTime)}</span><span>教学时间轴（单位见阶段说明）</span><span>{formatNumber(maxTime)}</span></div>{data.events.map((event,i)=><div className="if-timeline-row" key={i}><span>{event.label}</span><div><i className={`if-event ${event.kind??''}`} style={{left:`${(event.start-minTime)/(maxTime-minTime)*100}%`,width:`${Math.max(.5,event.duration/(maxTime-minTime)*100)}%`}}><b>{formatNumber(event.duration)}</b></i></div><small>起点 {formatNumber(event.start)} · 时长 {formatNumber(event.duration)}</small></div>)}</div>}
      {!!data.bars?.length&&<div className="if-bars" aria-label="数值比较图">{data.bars.map((bar,i)=><div className="if-bar-row" key={i}><span>{bar.label}</span><div><i style={{width:`${Math.max(.5,Math.abs(bar.value)/maxBar*100)}%`,background:bar.color}}/></div><b>{formatNumber(bar.value)}</b></div>)}</div>}
      {!!data.rows?.length&&<div className="if-table-wrap"><table><caption>{lab.title} · 当前阶段的可读数据</caption><thead><tr><th>对象 / 状态</th>{(data.columns??data.rows[0].cells.map((_,i)=>`字段 ${i+1}`)).map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{data.rows.map((r,i)=><tr key={i}><th scope="row">{r.label}</th>{r.cells.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>}
      {data.inputTable&&<details className="if-lab-inputs"><summary>展开每个位置的 K/V、匹配分数与加权项</summary><div className="if-table-wrap"><table><caption>{data.inputTable.caption}</caption><thead><tr><th>输入位置</th>{data.inputTable.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{data.inputTable.rows.map(r=><tr key={r.label}><th scope="row">{r.label}</th>{r.cells.map((c,i)=><td key={i}>{c}</td>)}</tr>)}</tbody></table></div></details>}
      {data.formula&&<details className="if-lab-formula"><summary>展开完整公式，与当前阶段账本核对</summary><pre className="if-lab-equation"><code>{data.formula}</code></pre></details>}<div className="if-explanation"><h4>刚才发生了什么，为什么？</h4>{data.explanation.map((p,i)=><p key={i}>{p}</p>)}</div>{data.warnings.map((w,i)=><p className="if-note" key={i}>{w}</p>)}</>}
    </div></div><footer className="if-lab-footer"><span>改变一个变量，观察因果；该实验不测量你的 GPU。</span><EvidenceButton refs={lab.evidence} onEvidence={onEvidence}/></footer>
  </section>
}
