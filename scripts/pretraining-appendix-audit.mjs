import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {appendixPatches,appendixComparisons,appendixLessonSections} from '../src/data/pretraining/appendix/index.ts'
import {basePaperKnowledge} from '../src/data/pretraining/paper-knowledge/index.ts'
import {normalizeDetail,applyAppendixPatches} from '../src/data/pretraining/appendix/apply.ts'
const paperKnowledge=applyAppendixPatches(basePaperKnowledge,appendixPatches)
const root=new URL('../research/pretraining/appendix-audit/',import.meta.url);mkdirSync(root,{recursive:true})
const before=JSON.parse(readFileSync(new URL('before.json',root),'utf8'))
const assigned=['deepseek','qwen','china'].flatMap(n=>JSON.parse(readFileSync(new URL(`assignment-${n}.json`,root),'utf8')))
const absent=assigned.filter(s=>!appendixPatches.some(p=>p.sourceId===s.sourceId)).map(s=>s.sourceId)
if(process.argv.includes('--require-complete')&&absent.length)throw new Error('Missing appendix audit: '+absent.join(', '))
const units=appendixPatches.flatMap(p=>p.units.map(u=>({...u,sourceId:p.sourceId})))
const stats={date:'2026-11-30',expectedPapers:assigned.length,reviewedPapers:appendixPatches.length,absent,details:appendixPatches.reduce((n,p)=>n+p.details.length,0),takeaways:appendixPatches.reduce((n,p)=>n+p.takeaways.length,0),charts:appendixComparisons.length,chartMetrics:appendixComparisons.reduce((n,c)=>n+c.metrics.length,0),lessonSections:Object.values(appendixLessonSections).flat().length,units:units.length,addedUnits:units.filter(u=>u.status==='added').length,alreadyCoveredUnits:units.filter(u=>u.status==='already-covered').length,excludedUnits:units.filter(u=>u.status==='excluded').length,beforePaperDetails:basePaperKnowledge.reduce((n,p)=>n+p.details.length,0),afterPaperDetails:paperKnowledge.reduce((n,p)=>n+p.details.length,0),bySource:appendixPatches.map(p=>({sourceId:p.sourceId,details:p.details.length,takeaways:p.takeaways.length,units:p.units.length,remaining:p.remainingQuestions,coverageNote:p.coverageNote}))}
writeFileSync(new URL('summary.json',root),JSON.stringify(stats,null,2)+'\n')
const lines=['# 五团队附录、实验表与消融补充','',`范围：${stats.reviewedPapers} / ${stats.expectedPapers} 份固定PDF；逐项登记 ${stats.units} 个表/图/章节单元，其中新增 ${stats.addedUnits}、已有覆盖 ${stats.alreadyCoveredUnits}、明确排除 ${stats.excludedUnits}。`,'',`新增 ${stats.details} 项差量细节、${stats.takeaways} 条实践收获、${stats.charts} 组原表对比（${stats.chartMetrics} 项指标）、${stats.lessonSections} 节课程解释。逐篇细节由 ${stats.beforePaperDetails} 增至 ${stats.afterPaperDetails}；原内容保留，新增内容不另造重复论文卡。`,'','## 逐篇结果','','| 来源 | 新细节 | 新收获 | 已判定单元 | 复核边界 |','| --- | ---: | ---: | ---: | --- |',...stats.bySource.map(p=>`| ${p.sourceId} | ${p.details} | ${p.takeaways} | ${p.units} | ${p.coverageNote.replaceAll('|','/')} |`),'','## 去重与取舍','','已存在的内容通过 priorCoverage 指向起始快照中的条目或主题，旧结果在图中用作对照基线，不计新增细节。精确正文重复由合并器拒绝；语义相近项另作人工复核。新增图中列出改变项、固定项、未控制变量与阶段，不把不同基准或训练阶段平均排名。','','## 逐单元判定','',...appendixPatches.flatMap(p=>[`### ${p.sourceId}`,'',...p.units.map(u=>`- **${u.locator} · PDF p.${u.page}**：${u.status}。${u.reason}${u.priorCoverage.length?` 旧覆盖：${u.priorCoverage.join('；')}。`:''}${u.detailIds.length?` 新条目：${u.detailIds.join('、')}。`:''}`),'',`剩余：${p.remainingQuestions.join('；')||'当前范围内没有新的未决项；不代表作者未公开配置已能复现。'}`,'']),'','[验收记录](verification.md) · [DeepSeek审查](deepseek.md) · [Qwen审查](qwen.md) · [GLM/MiniMax/Kimi审查](china.md)','']
writeFileSync(new URL('summary.md',root),lines.join('\n'))
const grams=t=>{const s=normalizeDetail(t);return new Set(Array.from({length:Math.max(0,s.length-3)},(_,i)=>s.slice(i,i+4)))}
const jaccard=(a,b)=>{let n=0;for(const x of a)if(b.has(x))n++;return n/(a.size+b.size-n||1)}
const candidates=[]
for(const p of appendixPatches){
 const old=[...(before.paperKnowledge.find(x=>x.sourceId===p.sourceId)?.details??[]).map(d=>({ref:'paper:'+p.sourceId+':'+d.topic,text:d.content})),...before.extractionRecords.filter(r=>r.evidence.some(e=>e.sourceId===p.sourceId)).map(r=>({ref:r.id,text:r.value+' '+r.scope}))]
 for(const c of before.dossiers.flatMap(d=>d.claims).filter(c=>[...c.evidence,...c.facts.flatMap(f=>f.evidence)].some(e=>e.sourceId===p.sourceId))){for(const key of ['mechanism','implementation','example','tradeoff'])old.push({ref:c.id+':'+key,text:c[key]});for(const f of c.facts)old.push({ref:c.id+':'+f.label,text:f.value+' '+f.scope})}
 for(const l of before.lessons)for(const s of l.sections.filter(s=>s.evidence.some(e=>e.sourceId===p.sourceId)))for(const text of [...s.body.split('\n'),s.example??''].filter(Boolean))old.push({ref:'lesson:'+l.id+':'+s.title,text})
 const prior=old.map(o=>({...o,grams:grams(o.text)}))
 for(const d of p.details){const dg=grams(d.content);for(const o of prior){const score=jaccard(dg,o.grams);if(score>=.18)candidates.push({sourceId:p.sourceId,id:d.id,score:Number(score.toFixed(3)),old:o.ref,oldText:o.text,newText:d.content,newContribution:d.newContribution,priorCoverage:d.priorCoverage})}}
}
writeFileSync(new URL('dedupe-candidates.json',root),JSON.stringify(candidates.sort((a,b)=>b.score-a.score),null,2)+'\n')
console.log(JSON.stringify({...stats,bySource:undefined,units:stats.units,dedupeCandidates:candidates.length}))
