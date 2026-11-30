import type { Evidence, Model } from '../types.ts'
export type CoreCategory='A'|'B'|'C'|'D'|'E'|'F'|'G'
export type CoreKind='attention'|'heads'|'latent'|'mask'|'state'|'router'|'ffn'|'position'|'norm'|'activation'|'matrix'|'tensor'|'cache'|'generation'|'quantization'|'parallel'|'hybrid'
export type CoreParameter={key:string;label:string;min:number;max:number;step:number;initial:number;unit?:string;options?:{value:number;label:string}[]}
export type CoreStep={title:string;explanation:string;formula:string;codeLines:number[]}
export type CoreDefinition={id:string;title:string;category:CoreCategory;kind:CoreKind;concept:string;summary:string;steps:CoreStep[];parameters:CoreParameter[];code:string[];source:Evidence;assumptions:string}
export type CoreMatrix={id:string;label:string;values:number[][];shape:string;description:string;rowLabels?:string[];colLabels?:string[];activeCells?:[number,number][]}
export type CoreMetric={label:string;value:number;unit:string;description:string}
export type CoreNode={id:string;label:string;kind:string;shape:string;detail:string;active:boolean;values?:number[][]}
export type CoreEdge={source:string;target:string;label?:string;kind?:'residual'|'control'|'data';active:boolean}
export type CoreResult={id:string;frame:number;stage:CoreStep;matrices:CoreMatrix[];nodes:CoreNode[];edges:CoreEdge[];metrics:CoreMetric[];tokens:string[];note:string;mask?:number[][];scores?:number[];selected?:number[];weights?:number[];stateTrace?:number[][][];rotations?:{index:number;input:[number,number];output:[number,number];angle:number;frequency:number}[];series?:{label:string;values:{x:number;y:number}[]}[]}
export type CoreInput=Record<string,number>
export type CoreContext={model?:Model;tokens?:number[][];q?:number[][];k?:number[][];v?:number[][]}
