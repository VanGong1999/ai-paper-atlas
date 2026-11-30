import { packageData as deepseek } from './deepseek.ts'
import { packageData as qwen } from './qwen.ts'
import { packageData as china } from './china.ts'
import type { LessonSection } from '../types'
import { remainingPackages,remainingPatches,remainingComparisons,remainingLessonSections } from '../remaining/index.ts'
export { applyAppendixPatches,normalizeDetail } from './apply.ts'
export const appendixPackages=[deepseek,qwen,china]
export const appendixPatches=appendixPackages.flatMap(p=>p.papers)
export const appendixComparisons=appendixPackages.flatMap(p=>p.comparisons)
export const appendixLessonSections:Record<string,LessonSection[]>={}
for(const pkg of appendixPackages)for(const [chapter,sections]of Object.entries(pkg.lessonSections))appendixLessonSections[chapter]=[...(appendixLessonSections[chapter]??[]),...sections]
export const allAppendixPackages=[...appendixPackages,...remainingPackages]
export const allAppendixPatches=[...appendixPatches,...remainingPatches]
export const allAppendixComparisons=[...appendixComparisons,...remainingComparisons]
export const allAppendixLessonSections:Record<string,LessonSection[]>={}
for(const sectionsByChapter of [appendixLessonSections,remainingLessonSections])for(const [chapter,sections]of Object.entries(sectionsByChapter))allAppendixLessonSections[chapter]=[...(allAppendixLessonSections[chapter]??[]),...sections]
const byId=new Map(allAppendixPatches.map(p=>[p.sourceId,p]))
const currentById=new Map(remainingPatches.map(p=>[p.sourceId,p]))
export function appendixForSource(sourceId:string){return byId.get(sourceId)}
export function currentAppendixForSource(sourceId:string){return currentById.get(sourceId)}
