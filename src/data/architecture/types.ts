export type AttentionKind='mha'|'mqa'|'gqa'|'mla'|'dsa'|'delta'|'kda'|'lightning'|'mamba'|'sliding'
export type Evidence={title:string;url:string;locator:string;local?:string}
export type Model={id:string;name:string;family:string;year:number;date:string;size:string;active:string;attention:AttentionKind;layers:number;width:number;qHeads:number;kvHeads:number;headDim:number;experts:number;topK:number;shared:number;denseFirst:number;norm:'layernorm'|'rmsnorm';activation:string;position:string;features:string[];question:string;change:string;benefit:string;tradeoff:string;predecessor?:string;config:Record<string,unknown>;sources:Evidence[];configStatus:string;revision?:string;multimodal:boolean}
export type LayerKind={attention:AttentionKind;ffn:'dense'|'moe'|'latent-moe'|'none';standalone?:boolean;nope?:boolean}
export type GraphNode={id:string;label:string;detail:string;concept:string;role:string;layer?:number;x:number;y:number}
export type GraphEdge={id:string;source:string;target:string;residual?:boolean;feedback?:boolean}
export type Concept={id:string;title:string;english:string;level:'基础'|'模块'|'算子'|'推理'|'训练';question:string;intuition:string;mechanism:string;example:string;benefit:string;limit:string;formula:string;shape:string;lab:string;source:Evidence}
