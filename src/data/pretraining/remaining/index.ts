import type { AppendixPackage } from '../appendix/types'
import type { LessonSection } from '../types'
import { packageData as foundations } from './foundations.ts'
import { packageData as multimodal } from './multimodal.ts'
import { packageData as global } from './global.ts'

export const remainingPackages:AppendixPackage[]=[foundations,multimodal,global]
export const remainingPatches=remainingPackages.flatMap(p=>p.papers)
export const remainingComparisons=remainingPackages.flatMap(p=>p.comparisons)
export const remainingLessonSections:Record<string,LessonSection[]>={}
for(const pkg of remainingPackages)for(const [chapter,sections]of Object.entries(pkg.lessonSections))remainingLessonSections[chapter]=[...(remainingLessonSections[chapter]??[]),...sections]
