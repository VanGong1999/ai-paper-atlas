import type { EvidenceRef } from '../types'
import type { EngineeringDomain,OrganizationId } from '../focus-types'
export type PaperDetail={topic:string;content:string;whyItMatters:string;scope:string;kind:'reported'|'derived'|'mechanism';evidence:EvidenceRef[];derivation?:string}
export type TransferTakeaway={idea:string;whenToUse:string;howToApply:string;howToCheck:string;limit:string;evidence:EvidenceRef[]}
export type PaperKnowledge={sourceId:string;chapterIds:string[];organizations:OrganizationId[];domains:EngineeringDomain[];problem:string;mechanism:string;details:PaperDetail[];takeaways:TransferTakeaway[];reviewedSections:string[];remainingQuestions:string[];coverageNote:string}
