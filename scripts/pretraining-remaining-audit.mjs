import {readFileSync,writeFileSync} from 'node:fs'
import {remainingPackages,remainingPatches,remainingComparisons,remainingLessonSections} from '../src/data/pretraining/remaining/index.ts'
import {paperKnowledge} from '../src/data/pretraining/paper-knowledge/index.ts'
import {lessons} from '../src/data/pretraining/lessons.ts'
import {comparisonCharts} from '../src/data/pretraining/integration/comparisons.ts'
import {normalizeDetail} from '../src/data/pretraining/appendix/apply.ts'

const root=new URL('../research/pretraining/remaining-audit/',import.meta.url)
const read=name=>JSON.parse(readFileSync(new URL(name,root),'utf8'))
const before=read('before.json'),assigned=['foundations','multimodal','global'].flatMap(g=>read(`assignment-${g}.json`))
const absent=assigned.filter(s=>!remainingPatches.some(p=>p.sourceId===s.sourceId)).map(s=>s.sourceId)
const unexpected=remainingPatches.filter(p=>!assigned.some(s=>s.sourceId===p.sourceId)).map(p=>p.sourceId)
if(process.argv.includes('--require-complete')&&(absent.length||unexpected.length))throw Error('Coverage mismatch '+JSON.stringify({absent,unexpected}))
const units=remainingPatches.flatMap(p=>p.units.map(u=>({...u,sourceId:p.sourceId})))
const countDetails=ps=>ps.reduce((n,p)=>n+p.details.length,0),countTakeaways=ps=>ps.reduce((n,p)=>n+p.takeaways.length,0)
const stats={date:'2026-11-30',expectedPapers:assigned.length,reviewedPapers:remainingPatches.length,pages:assigned.reduce((n,s)=>n+s.pages,0),absent,unexpected,details:countDetails(remainingPatches),takeaways:countTakeaways(remainingPatches),charts:remainingComparisons.length,chartMetrics:remainingComparisons.reduce((n,c)=>n+c.metrics.length,0),lessonSections:Object.values(remainingLessonSections).flat().length,units:units.length,addedUnits:units.filter(u=>u.status==='added').length,alreadyCoveredUnits:units.filter(u=>u.status==='already-covered').length,excludedUnits:units.filter(u=>u.status==='excluded').length,beforePaperDetails:countDetails(before.paperKnowledge),afterPaperDetails:countDetails(paperKnowledge),afterTakeaways:countTakeaways(paperKnowledge),afterLessonSections:lessons.reduce((n,l)=>n+l.sections.length,0),afterCharts:comparisonCharts.length,afterChartMetrics:comparisonCharts.reduce((n,c)=>n+c.metrics.length,0),groups:remainingPackages.map((pkg,i)=>({group:['foundations','multimodal','global'][i],papers:pkg.papers.length,details:countDetails(pkg.papers),takeaways:countTakeaways(pkg.papers),charts:pkg.comparisons.length,sections:Object.values(pkg.lessonSections).flat().length})),bySource:remainingPatches.map(p=>({sourceId:p.sourceId,details:p.details.length,takeaways:p.takeaways.length,units:p.units.length,remaining:p.remainingQuestions,coverageNote:p.coverageNote}))}
writeFileSync(new URL('summary.json',root),JSON.stringify(stats,null,2)+'\n')
const lines=['# 其余预训练论文增量覆盖报告','',`固定范围：${stats.reviewedPapers}/${stats.expectedPapers} 份论文、${stats.pages} 个 PDF 页。上一轮五团队33份原报告保留，不把它们重复计入本轮。`,'',`本轮新增 ${stats.details} 项细节、${stats.takeaways} 条实践收获、${stats.lessonSections} 节课程、${stats.charts} 组图（${stats.chartMetrics} 个指标）。累计逐篇细节 ${stats.afterPaperDetails}、收获 ${stats.afterTakeaways}、课程段落 ${stats.afterLessonSections}、图 ${stats.afterCharts} 组。`,'',`逐单元判定 ${stats.units} 个：${stats.addedUnits} 个补充证据、${stats.alreadyCoveredUnits} 个已有覆盖、${stats.excludedUnits} 个明确排除。多个单元可支持同一新结论，不按单元数宣称新增细节数。`,'','## 逐篇结果','','| 来源 | 新细节 | 新收获 | 单元 | 实际审阅范围 |','| --- | ---: | ---: | ---: | --- |',...stats.bySource.map(p=>`| ${p.sourceId} | ${p.details} | ${p.takeaways} | ${p.units} | ${p.coverageNote.replaceAll('|','/')} |`),'','## 去重与边界','','起始快照保存569项逐篇细节、300条收获及全部旧课程、抽取和工程说明。精确重复由合并器拒绝；跨所有旧内容的相似候选另作人工判定。图中的旧数值只作为新问题的必要基线，不计为新发现。','','本报告表示对原文相关实验、工程和附录做了增量审阅，不表示已经复现实验或转录每一张排行榜。每个排除项说明具体理由；未给原始数据的曲线不猜点值，未知生产配方不凭邻近版本填补。','','## 原文单元与剩余证据','',...remainingPatches.flatMap(p=>[`### ${p.sourceId}`,'',...p.units.map(u=>`- **${u.locator} · PDF p.${u.page}**：${u.status}。${u.reason}${u.priorCoverage.length?` 旧覆盖：${u.priorCoverage.join('；')}。`:''}${u.detailIds.length?` 新条目：${u.detailIds.join('、')}。`:''}`),'',`剩余证据或复核边界：${p.remainingQuestions.join('；')||'本轮所审阅单元没有新增未决项；不等于生产配置已可完全复现。'}`,'']),'','[验收与去重判定](verification.md) · [基础/数据/系统](foundations.md) · [多模态与评测](multimodal.md) · [其他团队](global.md)','']
writeFileSync(new URL('summary.md',root),lines.join('\n'))

const grams=t=>{const s=normalizeDetail(t);return new Set(Array.from({length:Math.max(0,s.length-3)},(_,i)=>s.slice(i,i+4)))}
const jaccard=(a,b)=>{let n=0;for(const x of a)if(b.has(x))n++;return n/(a.size+b.size-n||1)}
const candidates=[]
for(const p of remainingPatches){
  const old=[...(before.paperKnowledge.find(x=>x.sourceId===p.sourceId)?.details??[]).map(d=>({ref:'paper:'+p.sourceId+':'+d.topic,text:d.content})),...(before.extractionRecords.filter(r=>r.evidence.some(e=>e.sourceId===p.sourceId))).map(r=>({ref:r.id,text:r.value+' '+r.scope}))]
  for(const c of before.dossiers.flatMap(d=>d.claims).filter(c=>[...c.evidence,...c.facts.flatMap(f=>f.evidence)].some(e=>e.sourceId===p.sourceId))){for(const k of ['mechanism','implementation','example','tradeoff'])old.push({ref:c.id+':'+k,text:c[k]});for(const f of c.facts)old.push({ref:c.id+':'+f.label,text:f.value+' '+f.scope})}
  for(const l of before.lessons)for(const s of l.sections.filter(s=>s.evidence.some(e=>e.sourceId===p.sourceId)))for(const t of [s.body,s.example??''].filter(Boolean))old.push({ref:'lesson:'+l.id+':'+s.title,text:t})
  const prior=old.map(o=>({...o,grams:grams(o.text)}))
  for(const d of p.details){const dg=grams(d.content);for(const o of prior){const score=jaccard(dg,o.grams);if(score>=.18)candidates.push({sourceId:p.sourceId,id:d.id,score:Number(score.toFixed(3)),old:o.ref,oldText:o.text,newText:d.content,newContribution:d.newContribution,priorCoverage:d.priorCoverage})}}
}
writeFileSync(new URL('dedupe-candidates.json',root),JSON.stringify(candidates.sort((a,b)=>b.score-a.score),null,2)+'\n')
const unresolvedPrior=[]
for(const p of remainingPatches){
  const old=assigned.find(s=>s.sourceId===p.sourceId)
  const text=normalizeDetail(JSON.stringify({prior:old.prior,records:old.priorRecords,claims:old.priorClaims,sections:old.priorSections}))
  for(const u of p.units.filter(u=>u.status==='already-covered'))for(const ref of u.priorCoverage)if(!text.includes(normalizeDetail(ref.startsWith(p.sourceId+' / ')?ref.slice((p.sourceId+' / ').length):ref)))unresolvedPrior.push({sourceId:p.sourceId,unitId:u.id,locator:u.locator,priorCoverage:ref,reason:u.reason})
}
writeFileSync(new URL('prior-coverage-check.json',root),JSON.stringify(unresolvedPrior,null,2)+'\n')
console.log(JSON.stringify({...stats,bySource:undefined,groups:undefined,dedupeCandidates:candidates.length,priorReferencesNeedingReview:unresolvedPrior.length}))
