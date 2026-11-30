export type Level = 'beginner' | 'advanced' | 'engineering'
export type EvidenceRef = { sourceId: string; locator: string; page?: number }
export type FactKind = 'reported' | 'derived' | 'teaching' | 'unreported' | 'not-applicable' | 'not-extracted'
export type Fact = { value: string; kind: FactKind; evidence?: EvidenceRef; note?: string }
export type SourceRecord = {
  id: string; title: string; category: string; arxivId?: string; url: string;
  version?: string; pdfUrl?: string; pdfPath?: string; status: string;
  sha256?: string; pages?: number; downloadedAt?: string; error?: string;
  reused?: boolean; authors?: string; abstract?: string;
  kind?: 'paper' | 'official-doc' | 'official-code' | 'model-card'; textPath?: string;
}
export const recipeFields = [
  ['parameters', '总参数'], ['activeParameters', '激活参数'], ['tokens', '训练数据量'],
  ['data', '数据配方'], ['curation', '清洗与去重'], ['tokenizer', '分词 / 模态编码'],
  ['objective', '训练目标'], ['architecture', '架构'], ['attention', '注意力与位置'],
  ['context', '训练上下文'], ['extendedContext', '扩展上下文'], ['stages', '训练阶段'],
  ['batch', '批大小'], ['optimizer', '优化器'], ['learningRate', '学习率 / 调度'],
  ['steps', '训练步数'], ['precision', '精度'], ['parallelism', '并行方式'],
  ['hardware', '训练硬件'], ['gpuHours', '加速器时'], ['flops', '计算量'],
  ['cost', '成本口径'], ['openness', '开放范围'],
] as const
export type RecipeField = typeof recipeFields[number][0]
export type MetricObservation = {
  name: string; value: number; unit: string; stage: string; protocol: string;
  evidence: EvidenceRef; higherIsBetter: boolean;
}
export type ModelRecipe = {
  id: string; name: string; family: string; modality: 'text' | 'multimodal'; year: number;
  stage: string; summary: string; strengths: string[]; tradeoffs: string[];
  fields: Partial<Record<RecipeField, Fact>>; metrics: MetricObservation[]; sources: string[];
}
export type LessonSection = {
  title: string; body: string; level?: Level; formula?: string; example?: string; evidence: EvidenceRef[];
}
export type Lesson = {
  id: string; index: number; title: string; kicker: string; summary: string; question: string;
  analogy: string; objectives: string[]; sections: LessonSection[];
  takeaways: string[]; pitfalls: string[];
  quiz: { question: string; options: string[]; correct: number; explanation: string };
  sources: string[]; lab?: string;
}
export type LabId = 'next-token' | 'packing' | 'budget' | 'moe' | 'contrastive' | 'modalities' | 'stages' | 'stability'
export type LabDefinition = { id: LabId; title: string; question: string; description: string; sources: EvidenceRef[] }
