import type { PaperDetail,TransferTakeaway } from '../paper-knowledge/types'
import type { EvidenceRef,LessonSection } from '../types'
import type { ComparisonChart } from '../integration/comparisons'
export type AppendixDetail=PaperDetail&{id:string;newContribution:string;priorCoverage:string[]}
export type AppendixUnit={id:string;kind:'table'|'figure'|'appendix-section'|'section';locator:string;page:number;status:'added'|'already-covered'|'excluded';reason:string;detailIds:string[];priorCoverage:string[];evidence:EvidenceRef[]}
export type AppendixPaperPatch={sourceId:string;chapterIds:string[];details:AppendixDetail[];takeaways:TransferTakeaway[];units:AppendixUnit[];remainingQuestions:string[];coverageNote:string}
export type AppendixPackage={papers:AppendixPaperPatch[];comparisons:ComparisonChart[];lessonSections:Record<string,LessonSection[]>}
