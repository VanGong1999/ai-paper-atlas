import type { ModelRecipe } from '../types'
import type { OrganizationId } from '../focus-types'
export function organizationForModel(model: Pick<ModelRecipe,'id'|'name'|'family'>):OrganizationId|'other' {
  const name=`${model.id} ${model.name} ${model.family}`.toLowerCase()
  if(/deepseek/.test(name))return 'deepseek'
  if(/\bglm|chatglm|智谱/.test(name))return 'glm'
  if(/minimax/.test(name))return 'minimax'
  if(/kimi|moonlight|moonshot/.test(name))return 'kimi'
  if(/qwen/.test(name))return 'qwen'
  if(/seed|bagel|bytedance|doubao/.test(name))return 'bytedance'
  if(/gpt|whisper|\bclip-/.test(name))return 'openai'
  if(/palm|gemini|gemma|chinchilla|siglip|flamingo|align-|\bt5\b/.test(name))return 'google'
  return 'other'
}
/** A report-rich default is more useful than a newer release with undisclosed training. */
export function trainingDisclosureScore(model:ModelRecipe):number {
  const reported=Object.values(model.fields).filter(f=>f?.kind==='reported').length
  const core=['tokens','data','optimizer','batch','precision','parallelism','hardware'] as const
  return reported+core.filter(k=>model.fields[k]?.kind==='reported').length
}
