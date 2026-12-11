import { lazy, type ComponentType } from 'react'
import { AttentionPage } from '../../pages/AttentionPage'
import { PagedAttentionPage } from '../../pages/PagedAttentionPage'
import { DistillationPage } from '../../pages/DistillationPage'
import { ReactPage } from '../../pages/ReactPage'
const CrnnPage = lazy(() => import('../../pages/CrnnPage').then(module => ({ default: module.CrnnPage })))
import { CtcPage } from '../../pages/CtcPage'
import { DeepSeekOcrPage } from '../../pages/DeepSeekOcrPage'
import { DeepSeekMoEPage } from '../../pages/DeepSeekMoEPage'
const DeepSeekV2Page = lazy(() => import('../../pages/DeepSeekV2Page').then(module => ({ default: module.DeepSeekV2Page })))
const DeepSeekR1Page = lazy(() => import('../../pages/DeepSeekR1Page').then(module => ({ default: module.DeepSeekR1Page })))
const RefusalDirectionPage = lazy(() => import('../../pages/RefusalDirectionPage').then(module => ({ default: module.RefusalDirectionPage })))

/** 后续新论文页：在此注册 slug → 页面组件，时间线 visual 填 `/papers/<slug>` */
export const paperRegistry: Record<string, ComponentType> = {
  attention: AttentionPage,
  pagedattention: PagedAttentionPage,
  distillation: DistillationPage,
  react: ReactPage,
  crnn: CrnnPage,
  ctc: CtcPage,
  'deepseek-ocr': DeepSeekOcrPage,
  'deepseek-moe': DeepSeekMoEPage,
  'deepseek-v2': DeepSeekV2Page,
  'deepseek-r1': DeepSeekR1Page,
  'refusal-direction': RefusalDirectionPage,
}

export function getPaperPage(slug: string) {
  return paperRegistry[slug]
}
