import corpus from './corpus.json'
import china from './focus/china.sources.json'
import global from './focus/global.sources.json'
import deepseekQwen from './focus/deepseek-qwen.sources.json'
import type { SourceRecord } from './types'
export const allSources: SourceRecord[] = [...corpus, ...china, ...global, ...deepseekQwen] as SourceRecord[]
