import type { CoreTeaching } from './teaching-types.ts'
/** Only field construction is shared. Every explanation and worked example is authored per operator. */
export function lesson(id:string,problem:string,intuition:string,principle:string,walkthrough:string[],example:string,benefit:string,tradeoff:string,scenario:string,misconception:string,prerequisites:string[],question:string,answer:string):CoreTeaching {
 return {id,problem,intuition,principle,walkthrough,example,benefits:[benefit],tradeoffs:[tradeoff],scenarios:[scenario],misconceptions:[misconception],prerequisites,check:{question,answer}}
}
