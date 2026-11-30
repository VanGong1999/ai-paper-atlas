import katex from 'katex'
import 'katex/dist/katex.min.css'
import { ConceptHelp } from '../paper/ConceptHelp'
import { concepts } from '../../data/architecture/concepts'
import type { Concept } from '../../data/architecture/types'
import type { ReactNode } from 'react'
export function Formula({math}:{math:string}){return <div className="ar-formula" dangerouslySetInnerHTML={{__html:katex.renderToString(math,{throwOnError:false,displayMode:true,strict:false})}}/>}
export function Term({id,children,onSelect,className='',annotation=''}:{id:string;children?:ReactNode;onSelect?:(id:string)=>void;className?:string;annotation?:string}){
 const c=concepts[id]??concepts.transformer
 return <ConceptHelp className={`ar-term ${className}`} concept={{title:c.title,what:c.intuition,why:c.question,how:c.mechanism,example:c.example,shape:annotation||c.shape,formula:c.formula,source:`${c.source.title} · ${c.source.locator}`,href:c.source.url,caution:c.limit}} onActivate={()=>onSelect?.(c.id)}>{children??c.english}</ConceptHelp>
}
export function ConceptReader({concept:c,onLab,compact=false}:{concept:Concept;onLab:(id:string)=>void;compact?:boolean}){
 return <article className={`ar-concept ${compact?'is-compact':''}`}><div className="ar-eyebrow">{c.level} / FIRST PRINCIPLES</div><h2 tabIndex={-1}>{c.title}</h2><p className="ar-question">{c.question}</p><div className="ar-intuition"><b>先建立直觉</b><p>{c.intuition}</p></div><section><h3>一步步发生什么</h3><p>{c.mechanism}</p></section><Formula math={c.formula}/><code className="ar-shape">{c.shape}</code><section><h3>用具体数字理解</h3><p>{c.example}</p></section><div className="ar-benefit"><div><b>为什么这样做</b><p>{c.benefit}</p></div><div><b>代价与边界</b><p>{c.limit}</p></div></div><button className="ar-button ar-primary" onClick={()=>onLab(c.lab)}>打开计算实验</button><a className="ar-source" href={c.source.url} target="_blank" rel="noreferrer">{c.source.title}<small>{c.source.locator}</small></a></article>
}
