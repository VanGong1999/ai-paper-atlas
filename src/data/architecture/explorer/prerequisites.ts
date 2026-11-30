import {technologies,technologyById} from './checklist.ts'
import {coreById} from '../core/catalog.ts'
const normalize=(s:string)=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const aliases:Record<string,string>={'矩阵乘法':'TM01','点积':'TM10','Embedding':'TF03','输出投影':'TF04','矩阵转置':'TM04','FFN':'MO01','残差':'TF09','因果掩码':'AT22','归一化':'NA01','多头投影':'AT05','专家 FFN':'MO01','Token 索引':'TF03','Dispatch':'MO16','scatter-add':'MO17','索引查表':'TF03','二维旋转':'PO04','线性投影':'TM02','逐元素乘法':'TM09','张量轴':'TM03','形状':'TM03','广播':'TM05','矩阵秩':'TM12','浮点范围':'QN01','递推':'SS09','仿射组合':'SS10','卷积':'SS08','递推状态':'SS09','Patch Embedding':'MM02','双向 Attention':'AT04','位置编码':'PO04','图像形状':'MM02','reshape':'TM03','Attention':'AT01','视觉Token':'MM06','Projector':'MM05','Concatenation':'TM08','分页':'IO07','因果前缀':'IO06','KV生命周期':'IO03','请求队列':'IO09','内存地址':'GD01','KV维度':'IO03','线性层':'TM02','warp':'GD09','层依赖':'GD11','微批':'GD11','序列维hidden维':'GD14','分片':'GD10','带宽':'GD02','GEMM形状':'GD05'}
const lookup=Object.fromEntries([...technologies.map(t=>[normalize(t.title),t.id]),...Object.entries(aliases).map(([name,id])=>[normalize(name),id])])
export function resolvePrerequisite(value:string):{target:string;label:string}|null{
 if(coreById[value])return {target:value,label:coreById[value].title}
 const id=technologyById[value]?value:lookup[normalize(value)]
 return id?{target:id,label:technologyById[id].title}:null
}
