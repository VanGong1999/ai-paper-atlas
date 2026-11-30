import type { CoreTeaching } from './teaching-types.ts'
import { teachingA } from './teaching-a.ts'
import { teachingB } from './teaching-b.ts'
import { teachingC } from './teaching-c.ts'
import { teachingD } from './teaching-d.ts'
import { teachingE } from './teaching-e.ts'
import { teachingF } from './teaching-f.ts'
import { teachingG } from './teaching-g.ts'
export const coreTeaching:Record<string,CoreTeaching>=Object.fromEntries([...teachingA,...teachingB,...teachingC,...teachingD,...teachingE,...teachingF,...teachingG].map(entry=>[entry.id,entry]))
