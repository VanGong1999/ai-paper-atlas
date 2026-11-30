import type { LayerKind,Model } from './types.ts'
export function positionBranch(m:Model,k:LayerKind){return m.position==='Absolute'?'absolute':['delta','kda','lightning','mamba'].includes(k.attention)?'state':k.nope?'none':'rotary'}
export function junctionMeaning(kind:'residual'|'aggregate'|'elementwise'|'matmul'){
 const items={residual:{core:'D08',concept:'residual',title:'残差逐元素相加',formula:'y = x + F(x)',meaning:'保留子层输入 identity 路径；两支必须同形。'},aggregate:{core:'B10',concept:'moe',title:'专家输出加权聚合',formula:'y = Σ gᵢ Eᵢ(x) + E_shared(x)',meaning:'将已选专家的加权输出与可选共享分支相加；此结点本身不是输入 identity 残差。'},elementwise:{core:'E08',concept:'swiglu',title:'门控逐元素乘法',formula:'z = SiLU(xW_gate) ⊙ (xW_up)',meaning:'同一位置、同一通道的两数相乘，保留张量形状；不同于沿共享轴求和的矩阵乘法。'},matmul:{core:'E01',concept:'matmul',title:'Attention 概率矩阵乘 Value',formula:'O = P V',meaning:'每个Query沿可见Key轴对Value加权求和，是矩阵乘法。'}}
 return items[kind]
}
