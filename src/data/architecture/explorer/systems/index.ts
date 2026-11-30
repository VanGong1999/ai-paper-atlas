import type { ExplorerExtension } from '../types.ts'
import type { CoreInput, CoreContext, CoreResult, CoreDefinition } from '../../core/types.ts'
import { systemDefinitions, systemTeaching } from './catalog.ts'
import { numericExperiment, mxBlock, encodeFloat, quantExperiment } from './numeric.ts'
import { inferenceExperiment, gpuExperiment, matrix, metric } from './operations.ts'
import type { Experiment } from './operations.ts'
export { numericExperiment, mxBlock, encodeFloat, quantExperiment, formats, roundEven, integerQuant } from './numeric.ts'
export { sampleDistribution, penalize, prefixCow, scheduleRequests, collective, pipelineSchedule } from './operations.ts'
const error=(a:number[],b:number[])=>a.reduce((s,z,i)=>s+(z-b[i])**2,0)/a.length
function precisionExperiment(id:string,v:CoreInput,c?:CoreContext):Experiment{
 const shared=c?.tokens?.flat()
 if(['QN01','QN02','QN03','QN04','QN05'].includes(id)){
 const r=numericExperiment(id,v,shared),err=r.input.map((z,i)=>r.reconstructed[i]-z)
 return {matrices:[matrix('input','原始浮点输入',[r.input],'共享context可直接提供相同输入值'),...(id==='QN02'?[matrix('stored-input','FP32存储值',[r.storageInput],'先舍入到FP32存储，再缩短为TF32乘法操作数')]:[]),matrix('encoding',r.format+' 字段',r.encoding.map(e=>[e.sign,e.exponent,e.fraction,e.bits,e.value]),'每行 [sign,biased exponent,fraction,logical bits,reconstructed]'+(id==='QN02'?'；TF32 logical bits为19位操作数':'；位预算按'+r.format+'实际布局计算')),matrix('output','重建值与FP32平方点积',[r.reconstructed,[r.output,...Array(Math.max(0,r.reconstructed.length-1)).fill(0)]],'第一行重建输入；第二行首格为逐项FP32累加的sum(x_hat²)，其他格padding'),matrix('error','逐元素误差',[err],'重建值−原始值，保留subnormal和负零编码')],metrics:[metric('存储位宽',r.storageBits,'bit/element',id==='QN02'?'TF32仍按FP32存储32位':r.format+'的数据位宽，包含符号/指数/尾数'),metric('乘法操作数位',r.operandBits,'bit','sign+exponent+fraction；不是累加位宽'),metric('重建MSE',error(r.input,r.reconstructed),'','实际逐元素误差平方均值'),metric('饱和值数',r.encoding.filter(e=>e.saturated).length,'个','有限输入超出格式最大值时饱和')],note:'逻辑编码逐位可复算。normal含隐含1，subnormal没有。'+(id==='QN02'?'TF32是计算模式，存储FP32、乘法按10位尾数近似、累加FP32。':r.format+'按其自身位布局存储；本页平方点积采用FP32累加。')+'本页选择有限饱和RNE，不模拟NaN/Inf传播、FTZ或硬件执行。'}
 }
 if(id==='QN08'||id==='QN12'){
 const raw=shared?.length?Array.from({length:32},(_,i)=>shared[i%shared.length]):Array.from({length:32},(_,i)=>[.5,1,2,3,-.5,-1,-2,-3][i%8]*(v.value??1));raw[31]=v.outlier??12
 const block=id==='QN08'?32:Math.round(v.block??8),reconstructed:number[]=[],encoding:number[][]=[],scales:number[][]=[]
 for(let i=0;i<32;i+=block){const a=raw.slice(i,i+block)
 if(id==='QN08'){const r=mxBlock(a);reconstructed.push(...r.values);encoding.push(...r.encoding.map(e=>[e.sign,e.exponent,e.fraction,e.bits,e.value]));scales.push([i/block,r.scale,r.scaleBits])}
 else{const exp=Math.max(-127,Math.min(127,Math.ceil(Math.log2(Math.max(...a.map(Math.abs))/448)))),scale=2**exp;scales.push([i/block,scale,exp+127]);for(const z of a){const e=encodeFloat(z/scale,'e4m3');reconstructed.push(e.value*scale);encoding.push([e.sign,e.exponent,e.fraction,e.bits,e.value])}}}
 const bits=32*(id==='QN08'?4:8)+scales.length*8
 return {matrices:[matrix('input','32元素输入',[raw],'末元素为可控离群值'),matrix('block-scales','[块号,scale,E8M0 bits]',scales,'尺度为2的整数次幂，biased exponent=e+127'),matrix('encoding','组内浮点编码',encoding,'每行 sign,exponent,fraction,bits,normalized value'),matrix('output','反量化',[reconstructed],'组内浮点值乘对应共享尺度'),matrix('error','误差',[reconstructed.map((z,i)=>z-raw[i])],'与同一原始值逐项对齐')],metrics:[metric('逻辑存储',bits,'bit','含每块8位尺度，不含padding与容器'),metric('每元素位',bits/32,'bit/element','实际逻辑位预算'),metric('重建MSE',error(raw,reconstructed),'','逐元素计算')],note:id==='QN08'?'OCP MXFP4固定32个E2M1数据+E8M0共享尺度，网格为±{0,.5,1,1.5,2,3,4,6}。此处采用保守ceil(log2(amax/6))尺度策略，不宣称模拟硬件打包或吞吐。':'这是可调块长的FP8 E4M3FN block-scaling教学，不称为MXFP8。共享尺度用8位指数表达；有限饱和RNE，未模拟硬件kernel。'}
 }
 const r=quantExperiment(id,v,shared),source=id==='QN10'?r.activation:r.weight,shown=r.reconstructed.slice(0,source.length)
 const extra=id==='QN13'?[matrix('hessian','阻尼校准Hessian',r.hessian,'H=2XᵀX/N+0.05I'),matrix('adjusted','顺序误差补偿后的待量化权重',[r.adjusted],'不是独立round；按逆Hessian更新未量化列')]:id==='QN14'?[matrix('channel-scales','激活感知通道尺度',[r.scales],'s=|X|^α；scale保护高激活通道'),matrix('scaled-weight','等价缩放W′',[r.scaledWeight],'W′=W·s'),matrix('scaled-activation','等价缩放X′',[r.scaledActivation],'X′=X/s；量化前W′X′=WX')]:id==='QN15'?[matrix('k-metadata','Q4_K逻辑元数据',r.metadata,'每行[组号,6-bit scale,6-bit min,fp16 d,fp16 dmin]；256元素已实际量化')]:[]
 return {matrices:[matrix('input','原始权重与浮点激活',[r.weight,r.activation],'两行区分W和X；本页只量化标题指定的张量'),...extra,matrix('quantized','整数codes（最多前32项）',[r.q.slice(0,32)],'INT有符号，Q4_K无符号0..15；其余K块也参与真实计算'),matrix('scales','组尺度与zero/min字段',[r.groupScales,r.zeros],'普通对称INT的zero-point为0，Q4_K使用独立min项'),matrix('reconstructed','反量化（最多前32项）',[r.reconstructed.slice(0,32)],'解码到实数后参与实际层点积'),matrix('output','[参考点积,量化点积,误差]',[[r.reference,r.output,r.output-r.reference]],'层输出误差与纯权重MSE分开')],metrics:[metric('层输出误差',r.output-r.reference,'','实际点积差'),metric('重建MSE',error(id==='QN14'?r.scaledWeight:source,shown),'',id==='QN14'?'缩放权重域MSE，不等价于模型精度':id==='QN15'?'首4个展示通道MSE；完整256元素参与编码':'被量化张量的逐元素MSE'),metric('逻辑载荷',r.payload,'bit','普通INT含FP32尺度，Q4_K含完整256元素元数据')],note:id==='QN15'?'Q4_K实际计算256元素与8组元数据，重建d·scale·q−dmin·min；144B/块。显示截取前32项。本实现没有字节packing、GGUF头、llama.cpp加权搜索或其他K格式。':id==='QN13'?'4通道阻尼逆Hessian与Schur补偿演示GPTQ思想；未复现大模型lazy batching/Cholesky/act-order。':id==='QN14'?'AWQ候选通道缩放W′=W·s、X′=X/s，量化前函数严格相同。α为手动候选；未实现校准集网格搜索与clipping优化。':'对称均匀整数RNE小向量实验，明确区分weight-only、activation-only与group scales；不宣称具体压缩文件或硬件吞吐。'}
}
const compute=(definition:CoreDefinition,values:CoreInput,frame:number,context?:CoreContext):CoreResult=>{
 const v={...Object.fromEntries(definition.parameters.map(p=>[p.key,p.initial])),...values},f=Math.max(0,Math.min(definition.steps.length-1,Math.floor(frame))),exp=definition.id.startsWith('QN')?precisionExperiment(definition.id,v,context):definition.id.startsWith('IO')?inferenceExperiment(definition.id,v,context):gpuExperiment(definition.id,v,context)
 const matrices=exp.matrices.map(m=>({...m,shape:`${m.values.length}×${m.values[0]?.length??0}`})),nodes=definition.steps.map((s,i)=>({id:'stage-'+i,label:s.title,kind:definition.kind,shape:matrices[Math.min(i,matrices.length-1)].shape,detail:s.explanation,active:i===f,values:matrices[Math.min(i,matrices.length-1)].values}))
 return {id:definition.id,frame:f,stage:definition.steps[f],matrices,nodes,edges:nodes.slice(1).map((n,i)=>({source:nodes[i].id,target:n.id,label:definition.steps[i+1].title,kind:'data',active:i+1<=f})),metrics:exp.metrics,tokens:exp.tokens??[],note:exp.note+' 当前阶段：'+definition.steps[f].explanation}
}
export const systemExtensions:ExplorerExtension[]=systemDefinitions.map(definition=>({definition,teaching:systemTeaching[definition.id],compute:(v,f,c)=>compute(definition,v,f,c)}))
