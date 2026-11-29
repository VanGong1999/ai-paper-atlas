import { useState } from 'react'
import { evidenceTables } from '../../../data/papers/deepseek-r1/evidence'
import '../../../styles/deepseek-r1.css'

const pdfLink=(page:number)=>`${import.meta.env.BASE_URL}article/deepseek/2501.12948v1.pdf#page=${page}`

export function R1Evidence({initial=4}:{initial?:number}){
  const [number,setNumber]=useState(initial)
  const [metric,setMetric]=useState(0)
  const [query,setQuery]=useState('')
  const table=evidenceTables.find(t=>t.number===number)??evidenceTables[0]
  const shown=table.rows.filter(row=>row.join(' ').toLowerCase().includes(query.toLowerCase()))
  const isBenchmarkTable=number===4
  const chartRows=table.rows.filter(row=>row.slice(1).some(value=>Number.isFinite(Number(value))))
  const chosenRow=chartRows[Math.min(metric,chartRows.length-1)]
  const values=isBenchmarkTable
    ? chosenRow.slice(1).map((value,i)=>({label:table.headers[i+1],value:Number(value)})).filter(v=>Number.isFinite(v.value))
    : table.rows.map(row=>({label:row[0],value:Number(row[Math.min(metric+1,table.headers.length-1)])})).filter(v=>Number.isFinite(v.value))
  const needle=query.trim().toLowerCase()
  const visibleValues=values.filter(v=>!needle || (isBenchmarkTable
    ? chosenRow.join(' ').toLowerCase().includes(needle) || v.label.toLowerCase().includes(needle)
    : shown.some(row=>row[0]===v.label)))
  const denominator=Math.max(1,...visibleValues.map(v=>v.value))
  return <div className="r1-evidence">
    <div className="r1-scene-meta"><span>原始表格 · arXiv v1</span><a href={pdfLink(table.page)} target="_blank" rel="noreferrer">PDF p.{table.page}</a></div>
    <div className="r1-evidence-controls">
      <label>原表<select aria-label="R1 原始表格" value={number} onChange={e=>{setNumber(Number(e.target.value));setMetric(0);setQuery('')}}>{evidenceTables.map(t=><option key={t.number} value={t.number}>Table {t.number} · {t.title}</option>)}</select></label>
      <label>筛选<input aria-label="搜索 R1 表格" value={query} onChange={e=>setQuery(e.target.value)} placeholder="模型或指标"/></label>
      {number!==1&&number!==3&&<label>比较口径<select aria-label="R1 比较指标" value={metric} onChange={e=>setMetric(Number(e.target.value))}>{(isBenchmarkTable?chartRows:table.headers.slice(1)).map((item,i)=><option key={i} value={i}>{Array.isArray(item)?item[0]:item}</option>)}</select></label>}
    </div>
    {number!==1&&number!==3&&<div className="r1-data-bars" aria-label={`同一指标比较：${isBenchmarkTable?chosenRow[0]:table.headers[metric+1]}`}>
      {visibleValues.map(v=><div key={v.label}><span>{v.label}</span><i><b style={{width:`${Math.max(2,v.value/denominator*100)}%`}}/></i><strong>{v.value}</strong></div>)}
    </div>}
    {(number===1||number===3)&&<figure className="r1-original-table"><a href={pdfLink(table.page)} target="_blank" rel="noreferrer"><img src={`${import.meta.env.BASE_URL}article/deepseek/r1/pages/page-${table.page}.webp`} alt={`原始 Table ${number}，PDF 第 ${table.page} 页`} loading="lazy"/></a><figcaption>上方是完整原页图像；下面是中文阅读提示。</figcaption></figure>}
    <div className="r1-table-scroll"><table><thead><tr>{table.headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{shown.map((row,i)=><tr key={i}>{row.map((value,j)=><td key={j}>{value}</td>)}</tr>)}</tbody></table></div>
    <p className="r1-caption">{table.note} {number===1||number===3?'上表是中文阅读提示，并非原表逐字转录；完整原表见原页图像。':'上图只对比同一指标或同一模型列；表格数值逐项核对初版原页。'}</p>
  </div>
}
