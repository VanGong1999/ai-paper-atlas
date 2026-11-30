import {readFileSync,writeFileSync} from 'node:fs'
import {remainingPatches,remainingComparisons,remainingLessonSections} from '../src/data/pretraining/remaining/index.ts'
const expected={papers:remainingPatches.map(p=>({id:p.sourceId,details:p.details.length,units:p.units.length})),details:remainingPatches.reduce((n,p)=>n+p.details.length,0),charts:remainingComparisons.length,metrics:remainingComparisons.reduce((n,c)=>n+c.metrics.length,0),lessons:Object.fromEntries(Object.entries(remainingLessonSections).map(([id,ss])=>[id,ss.map(s=>s.title)])),screenshotChapter:Object.keys(remainingLessonSections)[0]}
if(expected.papers.length!==81)throw Error('Expected all81 papers before browser verification')
const template=readFileSync(new URL('./pretraining-remaining.browser.template.js',import.meta.url),'utf8')
writeFileSync(new URL('../output/playwright/pretraining-remaining.browser.js',import.meta.url),template.replace('__REMAINING_EXPECTATIONS__',JSON.stringify(expected)))
console.log(JSON.stringify({papers:expected.papers.length,details:expected.details,charts:expected.charts,metrics:expected.metrics}))
