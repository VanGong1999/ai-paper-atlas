export type Level = 'beginner' | 'principles' | 'engineering'
export type Mode = 'learn' | 'systems' | 'labs' | 'practice' | 'sources' | 'reference'
export type EvidenceRef = { sourceId: string; locator: string; page?: number }
export type SourceRecord = {
  id: string; title: string; category: string; url: string; arxivId?: string;
  kind: 'paper' | 'official-doc' | 'official-code'; status: 'available' | 'reference' | 'failed';
  version?: string; published?: string; authors?: string; abstract?: string;
  pdfPath?: string; textPath?: string; sha256?: string; pages?: number;
  downloadedAt?: string; error?: string; reused?: boolean; modules?: string[];
}
export type LessonSection = {
  title: string; level: Level; paragraphs: string[];
  formula?: { tex: string; symbols: string[]; assumptions: string };
  evidence: EvidenceRef[];
}
export type Quiz = { question: string; options: string[]; correct: number; explanation: string }
export type Lesson = {
  id: string; index: number; moduleId: string; title: string; kicker: string;
  summary: string; question: string; prerequisites: string[]; objectives: string[];
  analogy: { text: string; limit: string }; sections: LessonSection[];
  workedExamples: { title: string; steps: string[]; result: string }[];
  takeaways: string[]; pitfalls: string[]; quizzes: Quiz[]; labIds: LabId[]; evidence: EvidenceRef[];
}
export type CourseModule = { id: string; title: string; description: string; task: string; criteria: string[] }
export type LabId = 'lifecycle' | 'metrics' | 'roofline' | 'kv-budget' | 'attention-layout' | 'paging' | 'prefix-cache' | 'attention-tiles' | 'quantization' | 'batching' | 'chunked-prefill' | 'fairness' | 'speculation' | 'tensor-parallel' | 'moe-routing' | 'pd-transfer' | 'multimodal' | 'slo-capacity'
export type LabParameter = { key: string; label: string; min: number; max: number; step: number; initial: number; unit: string; help: string }
export type LabDefinition = { id: LabId; title: string; question: string; description: string; parameters: LabParameter[]; steps: string[]; chapterIds: string[]; evidence: EvidenceRef[] }
export type LabResult = {
  summary: string; metrics: { label: string; value: number; unit: string; detail?: string }[];
  inputTable?:{caption:string;columns:string[];rows:{label:string;cells:string[]}[]};
  bars?: { label: string; value: number; color?: string }[];
  rows?: { label: string; cells: string[] }[]; columns?: string[];
  events?: { label: string; start: number; duration: number; kind?: string }[];
  explanation: string[]; warnings: string[]; formula?: string;
}
export type BenchmarkRequest = { id: string; sentMs: number; firstMs: number | null; endMs: number; outputTokens: number; status: 'ok' | 'failed' | 'cancelled'; chunkTimesMs?: number[]; lastOutputMs?: number; scheduledMs?: number; error?: string }
export type BenchmarkRun = {
  schemaVersion: 1; label: string; kind: 'measured' | 'teaching';
  model: string; modelRevision: string; framework: string; frameworkVersion: string;
  hardware: string; dtype: string; inputTokens: number; outputTokens: number;
  concurrency: number; requestRate: number | null; cache: 'cold' | 'warm'; warmups: number;
  startedAt: string; requests: BenchmarkRequest[];
}
