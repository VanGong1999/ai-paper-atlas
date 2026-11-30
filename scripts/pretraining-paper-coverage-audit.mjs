import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {paperKnowledge,knowledgeBySource,coverageForSources} from '../src/data/pretraining/paper-knowledge/index.ts'
import {paperCoverageBaseline} from '../src/data/pretraining/paper-knowledge/baseline.ts'
import {lessons} from '../src/data/pretraining/lessons.ts'
import {appendixForSource} from '../src/data/pretraining/appendix/index.ts'
const load=n=>JSON.parse(readFileSync(new URL(`../src/data/pretraining/${n}`,import.meta.url),'utf8'))
const sources=[...load('corpus.json'),...['china','global','deepseek-qwen'].flatMap(n=>load(`focus/${n}.sources.json`))]
const root=new URL('../research/pretraining/paper-coverage/',import.meta.url);mkdirSync(root,{recursive:true})
const coverage=coverageForSources(sources)
if(process.argv.includes('--require-complete')&&coverage.uncovered.length)throw new Error('Missing source curation: '+coverage.uncovered.join(', '))
const rows=sources.map(s=>{
  const p=knowledgeBySource.get(s.id),prior=paperCoverageBaseline.find(b=>b.sourceId===s.id),audit=appendixForSource(s.id)
  const appendixReview=audit?{units:audit.units.length,added:audit.units.filter(u=>u.status==='added').length,alreadyCovered:audit.units.filter(u=>u.status==='already-covered').length,excluded:audit.units.filter(u=>u.status==='excluded').length}:null
  return {sourceId:s.id,title:s.title,kind:s.kind??'paper',status:s.status,url:s.url,pages:s.pages,prior,appendixReview,curated:!!p,details:p?.details.length??0,takeaways:p?.takeaways.length??0,chapters:p?.chapterIds??[],reviewedSections:p?.reviewedSections??[],remainingQuestions:p?.remainingQuestions??[],coverageNote:p?.coverageNote??'尚未完成本轮逐篇提炼'}
})
const summary={date:'2026-11-30',...coverage,pdfWithUnitReview:rows.filter(r=>r.status==='available'&&r.appendixReview).length,pdfWithoutUnitReview:rows.filter(r=>r.status==='available'&&!r.appendixReview).map(r=>r.sourceId),pdfWithoutPriorRecords:rows.filter(r=>r.status==='available'&&!r.prior?.extractedRecords).length,pdfWithoutPriorEngineeringClaims:rows.filter(r=>r.status==='available'&&!r.prior?.extractedRecords&&!r.prior?.originalClaims).length,scope:'已提炼所列关键方法与细节，收获为证据支持下的迁移建议；不宣称所有附录、实验及未公开配方已穷尽。',sources:rows}
writeFileSync(new URL('summary.json',root),JSON.stringify(summary,null,2)+'\n')
const escape=s=>s.replaceAll('|','\\|').replaceAll('\n',' ')
const lines=['# 预训练逐篇关键细节与实践收获覆盖','',`核对现有资料清单：${coverage.papers} 份 PDF、${coverage.references} 份官方参考。当前已有 ${coverage.curatedPapers} 份 PDF 和 ${coverage.curatedReferences} 份参考的逐来源提炼，共 ${coverage.details} 个细节条目、${coverage.takeaways} 条可迁移收获。`,'',`本轮开始时，${summary.pdfWithoutPriorRecords} 篇 PDF 没有独立结构化提取记录，其中 ${summary.pdfWithoutPriorEngineeringClaims} 篇还没有对应工程解释。原课程中的引用不等同于每篇方法、实验条件和经验已完整展开。`,'','## 怎么使用','','课程按章节展示相关论文；工程全景按团队与问题展示；论文库每一项可以展开细节与收获。每条收获分何时使用、执行步骤、验证方法、适用边界，并保留原文证据。默认紧凑小字，展开/折叠与检索按需使用。','','## 计数与完成边界','','“已建立逐篇提炼”只表示每份来源有自己的问题、机制、关键细节、可迁移经验和复核范围，不表示逐句提取所有内容。细节条目含之前已有事实的重新解释，不能全部计作新增独立事实，也不能与原364条审计记录直接相加。论文参考文献、全部逐项实验/图表和作者没有公开的生产配置，仍以每篇剩余问题为准。','',`已有 ${summary.pdfWithUnitReview} 份 PDF 建立逐单元复核台账；尚无台账：${summary.pdfWithoutUnitReview.join('、')||'无'}。这是增量审阅状态，仍不表示逐表全部单元格已转录。详见 [首轮五团队](../appendix-audit/summary.md) 与 [其余论文](../remaining-audit/summary.md)。`,'','## 逐份覆盖','','| 来源 | 类型 | 原独立提取数 | 本轮细节 | 收获 | 对应章节 | 实际复核范围 |','| --- | --- | ---: | ---: | ---: | --- | --- |',...rows.map(r=>`| [${escape(r.title)}](${r.url}) | ${r.kind} | ${r.prior?.extractedRecords??0} | ${r.details} | ${r.takeaways} | ${r.chapters.map(id=>lessons.find(l=>l.id===id)?.title??id).join(' / ')} | ${escape(r.reviewedSections.join('；'))} |`),'','## 仍未覆盖或未公开的部分','',...rows.map(r=>`- **${r.sourceId}**：${r.remainingQuestions.length?r.remainingQuestions.join('；'):'尚无逐篇复核条目'}。${r.coverageNote}`),'','[验收记录](verification.md) · [基础、数据、系统与评测](foundations.md) · [多模态、GLM与MiniMax](multimodal.md) · [重点团队及官方实现](teams.md)','']
writeFileSync(new URL('summary.md',root),lines.join('\n'))
console.log(JSON.stringify({...coverage,uncovered:coverage.uncovered.length,pdfWithoutPriorRecords:summary.pdfWithoutPriorRecords}))
