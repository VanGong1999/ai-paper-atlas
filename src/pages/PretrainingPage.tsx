import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { allSources } from '../data/pretraining/sources'
import { organizations } from '../data/pretraining/focus-types'
import type { OrganizationId } from '../data/pretraining/focus-types'
import { EngineeringDesk } from '../components/pretraining/EngineeringDesk'
import { lessons } from '../data/pretraining/lessons'
import { models, unpatchedModels } from '../data/pretraining/models'
import { ExtractionLedger } from '../components/pretraining/ExtractionLedger'
import { labs } from '../data/pretraining/labs'
import { parseTopicState } from '../data/pretraining/math'
import type { TopicMode } from '../data/pretraining/math'
import type { EvidenceRef, LabId, SourceRecord } from '../data/pretraining/types'
import { LessonReader } from '../components/pretraining/LessonReader'
import { RecipeCompare } from '../components/pretraining/RecipeCompare'
import { SourceLibrary } from '../components/pretraining/SourceLibrary'
import { EvidenceDrawer } from '../components/pretraining/EvidenceDrawer'
import { PretrainingLabs } from '../components/pretraining/PretrainingLabs'
import { MeasuredExperiments } from '../components/pretraining/MeasuredExperiments'
import { Glossary } from '../components/pretraining/Glossary'
import '../styles/pretraining.css'
import '../styles/pretraining-dense.css'

const sources=allSources as SourceRecord[]
const modes:{id:TopicMode;label:string;number:string}[]=[{id:'engineering',label:'训练工程全景',number:'01'},{id:'learn',label:'从零学习',number:'02'},{id:'compare',label:'模型配方对比',number:'03'},{id:'extraction',label:'补提取明细',number:'04'},{id:'labs',label:'动手实验',number:'05'},{id:'checklist',label:'配方与速查',number:'06'},{id:'sources',label:'论文与工程原文',number:'07'}]
const checklist=[
  {title:'定义目标与预算',items:['先明确领域、语言、模态和评测任务，再决定模型。','区分从零训练、继续预训练和后训练的成本与收益。','同时估算计算量、显存、数据准备与推理成本；记录假设。']},
  {title:'让数据成为可重复的输入',items:['保留来源、许可、去重规则、质量过滤和混合权重。','先划分训练与验证，再处理词表、统计和数据配方。','检查污染、重复、语言失衡与模态对齐；版本化数据清单。']},
  {title:'训练前，先证明小规模流程正确',items:['检查输入右移、因果遮罩、padding / 文档边界损失遮罩。','手算一次 CE，并验证梯度、参数更新和有效 token 数。','固定随机种子，过拟合一个小 batch，测试断点恢复的一致性。']},
  {title:'扩到多模态，先确定接口与目标',items:['说明编码器输出、连接器形状、模态 token 与位置表示。','明确每阶段冻结哪些模块、在哪些 token 上计算什么损失。','检查时间同步、分辨率、帧采样、码本率和模态混合比例。']},
  {title:'训练期间记录可定位的证据',items:['一起观察训练 / 验证损失、梯度范数、吞吐、显存与非有限值。','区分数据尖峰、数值问题和系统错误；保存可复现 batch 信息。','检查点保存权重、优化器、随机状态与数据游标。']},
  {title:'评估时，回答“好在哪里”',items:['固定模型阶段、prompt、shot 数、解码与评估代码版本。','同时看任务收益、计算成本、迁移损失和消融，不只看一个平均分。','把论文报告、自己的测量、估算和未知分别标注。']},
]

function Hero({onMode}:{onMode:(mode:TopicMode)=>void}) {
  const count=sources.filter(s=>s.status==='available'&&s.pdfPath).length
  return <header className="pt-hero pt-compact-hero"><div><div className="pt-eyebrow">ORBIT / 预训练研究与工程手册</div><h1>大模型预训练：从第一性原理到工程配方</h1><p>按数据、结构、优化、并行、精度、稳定性和成本拆解八个团队的公开实践；每项数字保留模型版本、训练阶段与原文定位。</p></div><div className="pt-compact-meta"><span><b>{count}</b> 份已核验原文</span><span><b>{models.length}</b> 个模型版本</span><span><b>{lessons.length}</b> 章基础课程</span><button onClick={()=>onMode('learn')}>从零学习 →</button><button onClick={()=>onMode('compare')}>横向比较 →</button></div></header>
}
function Checklist({onLab,onEvidence}:{onLab:()=>void;onEvidence:(r:EvidenceRef[])=>void}) {
  const [checked,setChecked]=useState<string[]>([])
  return <section><div className="pt-section-heading"><span className="pt-eyebrow">FROM READING TO MAKING</span><h2>训练之前，先想清楚这些。</h2><p>把学习过程变成一套可以执行、可以回查的工作顺序。</p></div><div className="pt-checklist-grid">{checklist.map((group,i)=><section className="pt-checklist-card" key={group.title}><span>0{i+1}</span><h3>{group.title}</h3>{group.items.map((item,j)=>{const id=`${i}-${j}`;return <label key={id}><input type="checkbox" checked={checked.includes(id)} onChange={()=>setChecked(a=>a.includes(id)?a.filter(v=>v!==id):[...a,id])}/><span>{item}</span></label>})}</section>)}</div><div className="pt-callout"><b>一次只改变一个关键变量</b><p>数据、模型、训练预算和评测一起改变时，很难知道收益从哪里来。先做受控小实验，再决定是否扩大训练。</p><button className="pt-source-button" onClick={()=>onEvidence([{sourceId:'dclm',locator:'Controlled data curation benchmark'},{sourceId:'chinchilla',locator:'§3 Estimating compute-optimal model size and training tokens'}])}>为什么要控制变量 ↗</button></div><button className="pt-primary" onClick={onLab}>进入实验室 →</button></section>
}
function LocalExperiments() {
  return <section className="pt-local-experiments"><div className="pt-section-heading"><span className="pt-eyebrow">RUN SOMETHING REAL</span><h2>在自己的 CPU 上，完成一次训练。</h2><p>网页实验帮助理解计算；以下两个 Python 项目实际优化参数，记录真实结果。它们是微型教学实验。</p></div><MeasuredExperiments/><div className="pt-local-grid"><article><span className="pt-badge">EXPERIMENT 01 / TEXT</span><h3>从随机参数到下一个字节</h3><p>使用本地小语料，训练因果 Transformer。观察训练与验证损失、生成文本，并恢复一次中断的训练。</p><ol><li>检查训练 / 验证切分与输入右移。</li><li>运行 smoke，再运行默认训练。</li><li>比较保存前后的恢复结果。</li></ol><code>python text_train.py --smoke</code></article><article><span className="pt-badge">EXPERIMENT 02 / MULTIMODAL</span><h3>让图形和描述相互找到</h3><p>生成颜色和形状组合，训练两个小编码器。用没见过的属性组合检验检索结果。</p><ol><li>查看图文配对与留出组合。</li><li>训练并观察双向对比损失。</li><li>比较检索率与机会水平。</li></ol><code>python multimodal_train.py --smoke</code></article></div><div className="pt-callout"><b>从仓库中的 examples/pretraining 开始</b><p>按该目录 README 创建 Python 3.12 独立环境、安装固定依赖，再运行命令。完整步骤、测试和测量结果随源码交付；网页不直接启动本地 Python。</p><a className="pt-secondary" href={`${import.meta.env.BASE_URL}experiments/pretraining.zip`} download>下载完整实验与运行说明 ↓</a><p>文本实验的低损失不等于语言能力；合成图文检索也不能代表真实图像泛化。</p></div></section>
}

export default function PretrainingPage() {
  const [params,setParams]=useSearchParams(),state=parseTopicState(params,lessons.map(l=>l.id),models.map(m=>m.id))
  const lesson=lessons.find(l=>l.id===state.chapter)??lessons[0]
  const [evidence,setEvidence]=useState<EvidenceRef[]|null>(null),[navOpen,setNavOpen]=useState(false),[lessonSearch,setLessonSearch]=useState(''),[lab,setLab]=useState<LabId>('next-token')
  const [read,setRead]=useState<string[]>(()=>{try{const value:unknown=JSON.parse(localStorage.getItem('orbit-pretraining-read')??'[]');return Array.isArray(value)?value.filter((v):v is string=>typeof v==='string'&&lessons.some(l=>l.id===v)):[]}catch{return []}})
  const [storageFailed,setStorageFailed]=useState(false)
  const [density,setDensity]=useState<'compact'|'standard'>('compact')
  const org=(organizations.some(([id])=>id===params.get('org'))?params.get('org'):'deepseek') as OrganizationId
  const [pendingNavigation,setPendingNavigation]=useState<{mode:TopicMode;chapter?:string}|null>(null)
  useEffect(()=>{
    if(!pendingNavigation||pendingNavigation.mode!==state.mode||(pendingNavigation.chapter&&pendingNavigation.chapter!==lesson.id))return
    const target=document.querySelector<HTMLElement>(pendingNavigation.chapter?'.pt-lesson-heading h2':'#pt-main')
    target?.focus({preventScroll:true})
    target?.scrollIntoView({block:'start'})
    setPendingNavigation(null)
  },[pendingNavigation,state.mode,lesson.id])
  useEffect(()=>{try{localStorage.setItem('orbit-pretraining-read',JSON.stringify(read))}catch{setStorageFailed(true)}},[read])
  useEffect(()=>{document.title='预训练，从零到多模态 · ORBIT';return()=>{document.title='ORBIT / AI 研究图谱'}},[])
  const closeEvidence=useCallback(()=>setEvidence(null),[])
  const update=(patch:Record<string,string>)=>setParams(current=>{const next=new URLSearchParams(current);Object.entries(patch).forEach(([k,v])=>{if(v)next.set(k,v);else next.delete(k)});return next},{replace:false})
  const setMode=(mode:TopicMode)=>{setPendingNavigation({mode});update({mode});setNavOpen(false)}
  const chooseLesson=(id:string)=>{setPendingNavigation({mode:'learn',chapter:id});update({chapter:id,mode:'learn'});setNavOpen(false)}
  const openLab=(id:string)=>{setLab(labs.some(l=>l.id===id)?id as LabId:'next-token');setMode('labs')}
  const list=lessons.filter(l=>`${l.title} ${l.summary} ${l.kicker}`.toLowerCase().includes(lessonSearch.toLowerCase()))
  return <div className={`pt-page pt-density-${density}`}><a className="pt-skip" href="#pt-main">跳到专题内容</a><Hero onMode={setMode}/><nav className="pt-mode-nav" aria-label="预训练专题导航">{modes.map(mode=><button key={mode.id} className={state.mode===mode.id?'active':''} aria-current={state.mode===mode.id?'page':undefined} onClick={()=>setMode(mode.id)}><span>{mode.number}</span>{mode.label}</button>)}<div className="pt-density-controls" role="group" aria-label="信息密度"><button aria-pressed={density==='compact'} onClick={()=>setDensity('compact')}>紧凑</button><button aria-pressed={density==='standard'} onClick={()=>setDensity('standard')}>标准</button></div></nav><section id="pt-main" aria-label="预训练专题内容" tabIndex={-1} className={`pt-workspace ${state.mode==='learn'?'learning':''}`}>
  {state.mode==='engineering'?<EngineeringDesk models={models} sources={sources} org={org} onOrg={id=>update({mode:'engineering',org:id})} onEvidence={setEvidence} onCompare={ids=>{setPendingNavigation({mode:'compare'});update({mode:'compare',models:ids.join(',')})}} onLearn={id=>id?chooseLesson(id):setMode('learn')}/>:state.mode==='learn'?<><div className="pt-mobile-reader-tools"><button className="pt-secondary" aria-expanded={navOpen} onClick={()=>setNavOpen(v=>!v)}>☰ 学习目录 · {lesson.index}/20</button><span>{read.length}/20 已学</span></div><aside className={`pt-course-nav ${navOpen?'open':''}`} aria-label="章节目录"><header><span className="pt-eyebrow">YOUR LEARNING PATH</span><h2>从零开始，逐层深入。</h2><div className="pt-progress-track"><i style={{width:`${read.length/lessons.length*100}%`}}/></div><small>{read.length} / {lessons.length} 章已学 · 进度仅存本机</small></header><input aria-label="搜索章节" placeholder="查找章节或概念…" value={lessonSearch} onChange={e=>setLessonSearch(e.target.value)}/><div className="pt-chapter-list">{list.map(l=><button key={l.id} aria-current={l.id===lesson.id?'step':undefined} className={l.id===lesson.id?'active':''} onClick={()=>chooseLesson(l.id)}><span className={read.includes(l.id)?'read':''}>{read.includes(l.id)?'✓':String(l.index).padStart(2,'0')}</span><div><small>{l.index<=3?'建立直觉':l.index<=10?'文本与训练系统':l.index<=18?'深入多模态':'综合与实践'}</small><b>{l.title}</b></div>{l.id===lesson.id&&<i>↗</i>}</button>)}</div>{!list.length&&<p className="pt-muted">没有匹配的章节。</p>}</aside><div className="pt-reader-main"><div className="pt-reader-toolbar"><div role="group" aria-label="阅读深度">{([['beginner','入门'],['advanced','进阶'],['engineering','工程']] as const).map(([id,label])=><button key={id} aria-pressed={state.level===id} onClick={()=>update({level:id})}>{label}</button>)}</div><button className="pt-source-button" onClick={()=>setEvidence(lesson.sources.map(sourceId=>({sourceId,locator:'本章参考 / 相关论点请见各节来源'})))}>本章原文 ↗</button></div>{storageFailed&&<p className="pt-storage-notice" role="status">浏览器暂时不能保存进度，当前学习仍可继续。</p>}<Glossary onEvidence={setEvidence}/><LessonReader key={lesson.id} lesson={lesson} level={state.level} done={read.includes(lesson.id)} onDone={()=>setRead(a=>a.includes(lesson.id)?a.filter(id=>id!==lesson.id):[...a,lesson.id])} onNavigate={d=>{const next=lessons[lessons.indexOf(lesson)+d];if(next)chooseLesson(next.id)}} onLab={openLab} onEvidence={setEvidence} total={lessons.length} onChapter={chooseLesson}/></div></>:state.mode==='compare'?<RecipeCompare models={models} selected={state.models} onSelection={ids=>update({models:ids.join(',')})} onEvidence={setEvidence}/>:state.mode==='extraction'?<ExtractionLedger models={models} original={unpatchedModels} sources={sources} onEvidence={setEvidence}/>:state.mode==='labs'?<><PretrainingLabs key={lab} initial={lab} onEvidence={setEvidence}/><LocalExperiments/></>:state.mode==='checklist'?<Checklist onLab={()=>setMode('labs')} onEvidence={setEvidence}/>:<SourceLibrary sources={sources} onEvidence={setEvidence} onChapter={chooseLesson}/>}
  </section><footer className="pt-site-footer"><span>ORBIT FIELD GUIDE / PRETRAINING</span><p>先建立直觉，再比较配方，最后回到证据。</p><span>资料截止 2026.11.29</span></footer>{evidence&&<EvidenceDrawer refs={evidence} sources={sources} onClose={closeEvidence}/>}</div>
}
