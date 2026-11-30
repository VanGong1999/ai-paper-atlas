import type { CourseModule, EvidenceRef, LabDefinition, Lesson, Level } from '../../data/inference/types'
import { EvidenceButton, Formula, Quiz } from './Primitives'
import { LabWorkbench } from './LabWorkbench'
import { GuidedLesson } from './guides/GuidedLesson'
import { lessons } from '../../data/inference/lessons'
import { labIntroductions, readingBridges } from '../../data/inference/reading-path'

const depth:Record<Level,number>={beginner:0,principles:1,engineering:2}
const names:Record<Level,string>={beginner:'入门直觉',principles:'原理推导',engineering:'工程实现'}
export function LessonReader({lesson,module,level,labs,done,onDone,onChapter,onLab,onEvidence,onLevel,total}:{lesson:Lesson;module:CourseModule;level:Level;labs:LabDefinition[];done:boolean;onDone:()=>void;onChapter:(id:string)=>void;onLab:(id:string)=>void;onEvidence:(refs:EvidenceRef[])=>void;onLevel:(level:Level)=>void;total:number}) {
  const sections=lesson.sections.filter(s=>depth[s.level]<=depth[level]),lab=labs.find(l=>l.id===lesson.labIds[0])
  const labIntro=lab&&lessons.find(l=>l.id===labIntroductions[lab.id]),labReady=level==='engineering'||!labIntro||lesson.index>=labIntro.index
  const renderSection=(section:Lesson['sections'][number],i:number)=><section className="if-exposition" key={section.title}><header><span className="if-section-count">{String(i+1).padStart(2,'0')}</span><div><span className="if-eyebrow">{names[section.level]}</span><h3>{section.title}</h3></div></header>{section.paragraphs.map((p,j)=><p key={j}>{p}</p>)}{section.formula&&<><Formula tex={section.formula.tex}/><dl className="if-symbols">{section.formula.symbols.map((s,j)=><div key={j}>{s}</div>)}</dl><p className="if-note"><b>成立条件：</b>{section.formula.assumptions}</p></>}<EvidenceButton refs={section.evidence} onEvidence={onEvidence}/></section>
  return <article className="if-lesson" data-chapter={lesson.id}>
    <header className="if-lesson-heading"><div className="if-eyebrow">{module.title} / 第 {lesson.index} 章，共 {total} 章</div><h2 tabIndex={-1}>{lesson.title}</h2><p className="if-lead">{lesson.summary}</p><div className="if-prerequisites"><b>先修知识</b>{lesson.prerequisites.length?lesson.prerequisites.map(id=><button key={id} onClick={()=>onChapter(id)}>{lessons.find(l=>l.id===id)?.title??id}</button>):<span>无需 AI Infra 背景，从这里开始。</span>}</div></header>
    <div className="if-reader-depth" role="group" aria-label="阅读深度">{(Object.entries(names) as [Level,string][]).map(([id,name])=><button key={id} aria-pressed={level===id} onClick={()=>onLevel(id)}>{name}{id==='engineering'&&<small>完整内容</small>}</button>)}<span>逐层累积展开</span></div>
    <section className="if-reading-bridge" aria-label="本章怎样接着学"><h3>{lesson.index===1?'第一次学，怎样读这门课':'接着前面的结果，往下问一步'}</h3><p>{readingBridges[lesson.id]}</p>{lesson.index===1&&<p>先按“入门直觉”顺序读正文、算例和理解检查。动画先用“下一步/单步”逐格看，再改一个参数；“原理推导”增加公式，“工程实现”再增加部署细节，选择较深层时仍保留前面的内容。完成一章的标准是能解释一次状态变化，进度标记只帮你记位置。</p>}</section>
    <section className="if-question"><div><span className="if-eyebrow">先问一个具体问题</span><h3>{lesson.question}</h3><p>{lesson.analogy.text}</p><p className="if-analogy-limit"><b>类比的边界：</b>{lesson.analogy.limit}</p></div><aside><b>本章你将能够</b><ol>{lesson.objectives.map(o=><li key={o}>{o}</li>)}</ol></aside></section>
    <div className="if-section-grid">{sections.filter(s=>s.level==='beginner').map(renderSection)}</div>
    <GuidedLesson chapter={lesson.id}/>
    {level!=='beginner'&&<div className="if-section-grid">{sections.filter(s=>s.level!=='beginner').map((s,i)=>renderSection(s,i+sections.filter(s=>s.level==='beginner').length))}</div>}
    {sections.length<lesson.sections.length&&<div className="if-depth-notice"><p>当前展示直觉与必要背景。继续展开，可以看到公式推导和工程实现，共 {lesson.sections.length} 个小节。</p><button className="if-button if-primary" onClick={()=>onLevel(level==='beginner'?'principles':'engineering')}>继续深入一层</button></div>}
    <section className="if-worked"><div className="if-section-heading"><span className="if-eyebrow">用数字建立直觉</span><h3>跟着轨迹逐步算</h3></div><div className="if-two-col">{lesson.workedExamples.map((e,i)=><article className="if-example" key={e.title}><span className="if-eyebrow">算例 {i+1} / 教学输入</span><h4>{e.title}</h4><ol>{e.steps.map((s,j)=><li key={j}>{s}</li>)}</ol><p className="if-result"><b>得到什么：</b>{e.result}</p></article>)}</div></section>
    {lab&&<>{labReady?<LabWorkbench key={`${lesson.id}-${lab.id}`} lab={lab} compact onEvidence={onEvidence}/>:<section className="if-lab-preview"><h3>把实验接到已学的知识上</h3><p>本章先完成上面的解释与算例。“{lab.title}”还会用到第 {labIntro!.index} 章的概念；读到那一章会展开完整实验。你仍可随时打开它预览。</p><button className="if-button" onClick={()=>onChapter(labIntro!.id)}>先学：{labIntro!.title}</button></section>}<div className="if-related-labs">{lesson.labIds.map(id=><button className="if-button" key={id} onClick={()=>onLab(id)}>打开独立实验：{labs.find(l=>l.id===id)?.title??id}</button>)}</div></>}
    <div className="if-two-col if-review"><section><h3>应该带走的结论</h3><ul>{lesson.takeaways.map(t=><li key={t}>{t}</li>)}</ul></section><section><h3>最容易理解错的地方</h3><ul>{lesson.pitfalls.map(t=><li key={t}>{t}</li>)}</ul></section></div>
    <div className="if-two-col">{lesson.quizzes.map((q,i)=><Quiz key={`${lesson.id}-${i}`} quiz={q} index={i}/>)}</div>
    {lesson.index%5===0&&<section className="if-assignment"><span className="if-eyebrow">模块综合任务</span><h3>{module.task}</h3><ul>{module.criteria.map(c=><li key={c}>{c}</li>)}</ul><p>先写出假设和计算，再用实验核对；出现不同结果时解释差异。</p></section>}
    <footer className="if-lesson-sources"><EvidenceButton refs={lesson.evidence} onEvidence={onEvidence} label="本章参考原文与版本"/><button className={`if-button ${done?'if-primary':''}`} aria-pressed={done} onClick={onDone}>{done?'已完成本章 ✓':'标记本章已学'}</button></footer>
  </article>
}
