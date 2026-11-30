import { mkdirSync,writeFileSync } from 'node:fs'
import { models,unpatchedModels } from '../src/data/pretraining/models.ts'
import { extractionRecords,recipePatches,extractionCoverage } from '../src/data/pretraining/extraction/index.ts'
import { summarizePatches } from '../src/data/pretraining/extraction/apply.ts'
import { recipeFields } from '../src/data/pretraining/types.ts'
import { organizations } from '../src/data/pretraining/focus-types.ts'
import { organizationForModel } from '../src/data/pretraining/focus/selectors.ts'
import { csvCell } from '../src/data/pretraining/math.ts'

const root=new URL('../research/pretraining/extraction-audit/',import.meta.url)
mkdirSync(root,{recursive:true})
const stats=summarizePatches(unpatchedModels,recipePatches)
const changes=recipePatches.flatMap(p=>Object.entries(p.fields).map(([field,after])=>{
  const model=unpatchedModels.find(m=>m.id===p.modelId),before=model.fields[field]
  return {modelId:p.modelId,name:model.name,organization:organizationForModel(model),field,label:recipeFields.find(([id])=>id===field)[1],before:before??null,after,change:!before?'filled':JSON.stringify(before)===JSON.stringify(after)?'unchanged':'enriched',reason:p.reason}
}))
const byTeam=organizations.map(([id,name])=>{
  const before=unpatchedModels.filter(m=>organizationForModel(m)===id),after=models.filter(m=>organizationForModel(m)===id)
  return {id,name,models:after.length,records:extractionRecords.filter(r=>r.organization===id).length,beforeFields:before.reduce((n,m)=>n+Object.keys(m.fields).length,0),afterFields:after.reduce((n,m)=>n+Object.keys(m.fields).length,0),filled:changes.filter(c=>c.organization===id&&c.change==='filled').length,enriched:changes.filter(c=>c.organization===id&&c.change==='enriched').length}
})
const summary={date:'2026-11-29',...stats,records:extractionRecords.length,newRecords:extractionRecords.filter(r=>r.novelty==='new').length,expandedRecords:extractionRecords.filter(r=>r.novelty==='expanded').length,structuredRecords:extractionRecords.filter(r=>r.novelty==='structured').length,correctedRecords:extractionRecords.filter(r=>r.novelty==='corrected').length,sources:new Set(extractionCoverage.map(c=>c.sourceId)).size,beforeFields:unpatchedModels.reduce((n,m)=>n+Object.keys(m.fields).length,0),afterFields:models.reduce((n,m)=>n+Object.keys(m.fields).length,0),byTeam,changes}
writeFileSync(new URL('summary.json',root),JSON.stringify(summary,null,2)+'\n')
const lines=['# 预训练缺口审计与补提取结果','',`本轮保留 ${models.length} 个模型版本，在固定原文中补提取 ${summary.records} 条审计记录（其中全新提取 ${summary.newRecords} 条、细节扩展 ${summary.expandedRecords} 条、既有说明结构化 ${summary.structuredRecords} 条、旧值纠正 ${summary.correctedRecords} 条），补齐 ${stats.filled} 个空白比较字段，细化或修正 ${stats.enriched} 个已有字段，涉及 ${stats.models} 个版本、${summary.sources} 份实际审计来源。`,'',`比较字段由 ${summary.beforeFields} 项增至 ${summary.afterFields} 项。细节记录、补丁与机器全文索引分别统计，未将索引页数当作人工提取量。`,'','| 团队 | 本轮细节 | 补齐空项 | 细化 / 修正 | 字段前 → 后 |','| --- | ---: | ---: | ---: | ---: |',...byTeam.map(t=>`| ${t.name} | ${t.records} | ${t.filled} | ${t.enriched} | ${t.beforeFields} → ${t.afterFields} |`),'','## 典型补齐与修正','']
for(const team of byTeam){lines.push(`### ${team.name}`,'');for(const c of changes.filter(c=>c.organization===team.id&&c.change!=='unchanged').slice(0,5)){const e=c.after.evidence;lines.push(`- **${c.name} · ${c.label}**：原记录“${c.before?.value??'尚未提取'}” → “${c.after.value}”。${e.sourceId}，${e.locator}${e.page?`，PDF p.${e.page}`:''}。`)}lines.push('')}
lines.push('## 核对范围与剩余缺口','',...extractionCoverage.map(c=>`- **${c.sourceId}**：核对 ${c.reviewedLocators.join('；')}。${c.scopeNote}${c.remainingGaps.length?` 仍需保留：${c.remainingGaps.map(g=>`${g.topic}（${g.reason}）`).join('；')}。`:''}`),'','## 数据文件','','- before.json：补提取前的不可变快照。','- summary.json：逐字段的原值、补充值、性质、来源及变更原因。','- remaining-fields.csv：仍为空白或明确未披露的字段；空白不推断为未披露。','- 各团队审计报告提供训练阶段、原文摘录及具体残余缺口。','')
writeFileSync(new URL('summary.md',root),lines.join('\n'))
const missing=[['团队','模型','阶段','字段','状态','原文范围']]
for(const model of models){const org=organizationForModel(model);if(org==='other')continue;for(const [field,label]of recipeFields){const fact=model.fields[field];if(!fact||fact.kind==='unreported'||fact.kind==='not-extracted')missing.push([organizations.find(([id])=>id===org)?.[1]??org,model.name,model.stage,label,!fact?'尚未提取，未判定披露状态':fact.kind==='unreported'?'原文未披露':'尚未提取',fact?.evidence?`${fact.evidence.sourceId} / ${fact.evidence.locator} / p.${fact.evidence.page??'—'}`:model.sources.join(' / ')])}}
writeFileSync(new URL('remaining-fields.csv',root),'\uFEFF'+missing.map(row=>row.map(csvCell).join(',')).join('\r\n'))
console.log(JSON.stringify({...stats,records:summary.records,sources:summary.sources,beforeFields:summary.beforeFields,afterFields:summary.afterFields}))
