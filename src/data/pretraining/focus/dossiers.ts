import { focusChinaDossiers } from './china.dossiers.ts'
import { focusGlobalDossiers } from './global.dossiers.ts'
import { focusDeepseekQwenDossiers } from './deepseek-qwen.dossiers.ts'
import { engineeringAdditions } from '../integration/engineering-additions.ts'
import type { OrganizationDossier } from '../focus-types'
const baseDossiers: OrganizationDossier[] = [...focusDeepseekQwenDossiers, ...focusChinaDossiers, ...focusGlobalDossiers]

export const dossiers:OrganizationDossier[]=baseDossiers.map(d=>{
  const claims=[...d.claims,...(engineeringAdditions[d.id]??[])]
  const sources=[...new Set([...d.sources,...claims.flatMap(c=>[...c.evidence,...c.facts.flatMap(f=>f.evidence)].map(e=>e.sourceId))])]
  return {...d,claims,sources}
})
