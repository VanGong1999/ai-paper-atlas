import { records as dsqRecords, patches as dsqPatches, coverage as dsqCoverage } from './deepseek-qwen.ts'
import { records as chinaRecords, patches as chinaPatches, coverage as chinaCoverage } from './china.ts'
import { records as globalRecords, patches as globalPatches, coverage as globalCoverage } from './global.ts'
import { records as nextRecords, patches as nextPatches, coverage as nextCoverage } from './continuation.ts'
export const extractionRecords=[...dsqRecords,...chinaRecords,...globalRecords,...nextRecords]
export const recipePatches=[...dsqPatches,...chinaPatches,...globalPatches,...nextPatches]
export const extractionCoverage=[...dsqCoverage,...chinaCoverage,...globalCoverage,...nextCoverage]
