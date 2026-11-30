import type { EvidenceRef, Fact, RecipeField } from '../types'
import type { EngineeringDomain, OrganizationId } from '../focus-types'

export type ExtractionRecord = {
  id:string; organization:OrganizationId; modelIds:string[]; domain:EngineeringDomain;
  topic:string; value:string; scope:string; explanation:string;
  gap:'missing-field'|'missing-detail'|'missing-ablation'|'correction';
  kind:'reported'|'derived'; evidence:EvidenceRef[]; derivation?:string;
  novelty:'new'|'expanded'|'structured'|'corrected'; priorLocation?:string;
}
export type RecipePatch = {
  modelId:string; reason:string; fields:Partial<Record<RecipeField,Fact>>;
}
export type SourceExtractionAudit = {
  sourceId:string; reviewedLocators:string[]; recordIds:string[];
  remainingGaps:{topic:string;reason:string;evidence:EvidenceRef[]}[]; scopeNote:string;
}
