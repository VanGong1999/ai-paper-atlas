import type { EvidenceRef } from './types'

export const organizations = [
  ['deepseek','DeepSeek'],['glm','GLM / 智谱'],['minimax','MiniMax'],['kimi','Kimi / 月之暗面'],
  ['qwen','Qwen / 阿里'],['bytedance','字节 / Seed'],['openai','OpenAI'],['google','Google'],
] as const
export type OrganizationId = typeof organizations[number][0]
export const engineeringDomains = [
  ['data','数据工程'],['architecture','架构与目标'],['optimization','优化与调度'],
  ['systems','分布式与通信'],['precision','精度与内核'],['stability','稳定与恢复'],
  ['context','长上下文与多模态'],['evaluation','评估与成本'],
] as const
export type EngineeringDomain = typeof engineeringDomains[number][0]
export type EngineeringClaim = {
  id: string; title: string; domain: EngineeringDomain;
  constraint: string; principle: string; mechanism: string; implementation: string;
  example: string; tradeoff: string; evidence: EvidenceRef[];
  facts: {label:string;value:string;scope:string;evidence:EvidenceRef[]}[];
}
export type OrganizationDossier = {
  id: OrganizationId; name: string; thesis: string; readingOrder: {label:string;evidence:EvidenceRef[]}[]; modelIds: string[];
  stages: {name:string;input:string;objective:string;trainable:string;output:string;evidence:EvidenceRef[]}[];
  claims: EngineeringClaim[];
  disclosures: {field:string;status:'reported'|'partial'|'unreported';detail:string;evidence:EvidenceRef[]}[];
  sources: string[];
}
