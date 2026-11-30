import { useState } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import type { EvidenceRef, Quiz as QuizData } from '../../data/inference/types'

export function Formula({tex}:{tex:string}) {
  return <div className="if-formula" dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{displayMode:true,throwOnError:false,strict:false})}}/>
}
export function EvidenceButton({refs,onEvidence,label='查看原文依据'}:{refs:EvidenceRef[];onEvidence:(refs:EvidenceRef[])=>void;label?:string}) {
  return refs.length ? <button className="if-evidence-button" onClick={()=>onEvidence(refs)}>{label} <span aria-hidden>↗</span></button> : null
}
export function Quiz({quiz,index}:{quiz:QuizData;index:number}) {
  const [selected,setSelected]=useState<number|null>(null)
  return <section className="if-quiz"><span className="if-eyebrow">理解检查 {index+1}</span><h4>{quiz.question}</h4><div className="if-quiz-options">{quiz.options.map((option,i)=><button key={i} aria-pressed={selected===i} className={selected===i?(i===quiz.correct?'correct':'incorrect'):''} onClick={()=>setSelected(i)}><b>{String.fromCharCode(65+i)}</b>{option}</button>)}</div>{selected!==null&&<p className="if-feedback" role="status"><strong>{selected===quiz.correct?'回答正确。':'再推演一步。'}</strong>{quiz.explanation}</p>}</section>
}
export function Download({path,children}:{path:string;children:React.ReactNode}) {
  return <a className="if-button" href={`${import.meta.env.BASE_URL}${path}`} download>{children}</a>
}
export function formatNumber(value:number,digits=2) {
  if(!Number.isFinite(value))return '不适用'
  if(value!==0&&(Math.abs(value)>=1e8||Math.abs(value)<.001))return value.toExponential(2)
  return value.toLocaleString('zh-CN',{maximumFractionDigits:digits})
}
