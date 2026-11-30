import { focusChinaModels } from './china.models.ts'
import { focusGlobalModels } from './global.models.ts'
import { focusDeepseekQwenModels } from './deepseek-qwen.models.ts'
export const focusModels = [...focusChinaModels, ...focusGlobalModels, ...focusDeepseekQwenModels]
