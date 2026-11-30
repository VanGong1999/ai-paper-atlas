import { allAppendixComparisons } from '../appendix/index.ts'
import type { EvidenceRef } from '../types'
import type { EngineeringDomain,OrganizationId } from '../focus-types'

export type ComparisonMetric={id:string;label:string;unit:string;decimals?:number;computed?:'share'|'updates';direction?:'higher'|'lower'|'descriptive'}
export type ComparisonRow={id:string;label:string;organization:OrganizationId|'other';organizationLabel?:string;scope:string;values:Record<string,number|null>;evidence:EvidenceRef[];note?:string}
export type ComparisonChart={id:string;title:string;question:string;principle:string;reading:string;caution:string;chapterIds:string[];domains:EngineeringDomain[];kind:'cross-model'|'cross-stage'|'controlled'|'post-training';metrics:ComparisonMetric[];rows:ComparisonRow[];experiment?:{sourceId:string;stage:string;changed:string;heldConstant:string;notControlled:string}}
export type ContextJourney={id:string;label:string;steps:{label:string;kind:'training'|'evaluation'|'inference'}[];explanation:string;evidence:EvidenceRef[]}
const e=(sourceId:string,locator:string,page?:number):EvidenceRef=>({sourceId,locator,page})
export function formatComparisonNumber(value:number,decimals?:number):string{
  if(value!==0&&Math.abs(value)<1e-4&&decimals===undefined)return value.toExponential(2)
  const precision=Math.max(0,Math.min(8,decimals??(Math.abs(value)<10?6:2)))
  return value.toLocaleString('zh-CN',{maximumFractionDigits:precision})
}
export function estimateUpdates(tokenBudget:number,batchTokens:number):number|null{return Number.isFinite(tokenBudget)&&Number.isFinite(batchTokens)&&tokenBudget>0&&batchTokens>0?tokenBudget/batchTokens:null}
export function metricValue(chart:ComparisonChart,row:ComparisonRow,metricId:string,budgetB=100):number|null {
  const metric=chart.metrics.find(m=>m.id===metricId)
  if(!metric)return null
  if(metric.computed==='share'){const t=row.values.total,a=row.values.active;return t!==null&&a!==null&&Number.isFinite(t)&&Number.isFinite(a)&&t>0?a/t*100:null}
  if(metric.computed==='updates')return row.values.batch!==null?estimateUpdates(budgetB*1e9,row.values.batch*1e6):null
  const value=row.values[metricId];return typeof value==='number'&&Number.isFinite(value)?value:null
}
export const comparisonCharts:ComparisonChart[]=[
  {
    id:'capacity',title:'总容量和每 token 激活：MoE 节省了哪部分？',question:'存一整套专家，和每次只调用其中几位，分别花什么资源？',
    principle:'总参数决定需要存放的模型容量；激活参数描述每 token 被选中的参数规模。MoE 只访问部分专家，因此激活比例可以很低，但专家权重、优化器状态和分发通信仍要付费。激活比例不是实测 FLOPs 比例。',
    reading:'切换总参数、激活参数与激活比例。看同一行的两种规模，再回到结构与通信开销；稠密行的激活值是按全部主干参与运算做的近似。',
    caution:'不同年份、数据与任务的发布配置，不是等预算的能力实验。GLM-4.5 表 1 含 MTP、排除嵌入与输出层；其他报告的计数边界各异。稠密近似与论文激活参数不可当作逐算子 FLOPs。',
    chapterIds:['overview','architecture','scaling','recipes'],domains:['architecture','systems','evaluation'],kind:'cross-model',
    metrics:[{id:'share',label:'激活 / 总参数',unit:'%',computed:'share',decimals:2},{id:'total',label:'报告总参数',unit:'B'},{id:'active',label:'激活参数',unit:'B'}],
    rows:[
      {id:'deepseek-v3-base',label:'DeepSeek-V3',organization:'deepseek',scope:'基础模型架构，每 token 激活',values:{total:671,active:37},evidence:[e('deepseek-v3','§4.2 Model Hyper-Parameters',22)]},
      {id:'focus-glm45-base',label:'GLM-4.5',organization:'glm',scope:'表 1；含 MTP，排除嵌入与输出层',values:{total:355,active:32},evidence:[e('glm-45-paper','表 1 · 参数计数口径',3)]},
      {id:'focus-minimax-text01',label:'MiniMax-Text-01',organization:'minimax',scope:'Text-01 架构，非 VL-01 视觉塔合计',values:{total:456,active:45.9},evidence:[e('minimax-01-paper','§2 Architecture · 456B / 45.9B',4)]},
      {id:'focus-kimi-k2-base',label:'Kimi K2',organization:'kimi',scope:'表 2；摘要的 32B 为近似',values:{total:1040,active:32.6},evidence:[e('kimi-k2-paper','表 2 · 1.04T / 32.6B',6)]},
      {id:'qwen3-235b-a22b-base',label:'Qwen3-235B-A22B',organization:'qwen',scope:'表 2 的 MoE 235B 版本',values:{total:235,active:22},evidence:[e('qwen3','§2 表 2',3)]},
      {id:'seed-oss-36b-base',label:'Seed-OSS-36B',organization:'bytedance',scope:'稠密模型：激活近似总参数',values:{total:36,active:36},note:'激活值为稠密近似，非单独测量。',evidence:[e('seedoss-card','Model Summary · dense architecture / 36B')]},
      {id:'gpt-oss-120b',label:'gpt-oss-120b',organization:'openai',scope:'公开架构表；不借此推断预训练 token',values:{total:116.83,active:5.13},evidence:[e('gptoss','§2 表 1',5)]},
      {id:'palm-540b',label:'PaLM 540B',organization:'google',scope:'稠密模型：激活近似总参数',values:{total:540.35,active:540.35},note:'激活值为稠密近似，非逐算子 FLOPs。',evidence:[e('palm','§2 表 1 · 540.35B',6)]},
    ],
  },
  {
    id:'batch',title:'同样读一批 token，多久更新一次参数？',question:'微批、序列条数、全局 token 批为什么不能直接比较？',
    principle:'一次优化器更新汇总多个位置、微批和数据副本的梯度。先换成全局 token/更新，才知道相同曝光预算大约会更新几次。下面的更新次数只是恒定批量的教学计算，真实运行的提批、padding 和重跑必须逐步累计。',
    reading:'默认画主训后段或目标批量；切到“恒定批量更新估算”并调节假设预算，看同一曝光量怎样对应不同更新次数。注意：更大的批量没有被证明更好。',
    caution:'各行是不同模型、不同阶段的目标批量，数据和优化器没有匹配。GPT-3 和 GLM 会提批，MiniMax 多次翻倍，DeepSeek 扩窗后序列条数另变；用这里的末段值除预算得不到真实总步数。M 表示十进制百万。',
    chapterIds:['training-step','optimization','scaling','recipes','practice'],domains:['optimization','systems'],kind:'cross-model',
    metrics:[{id:'batch',label:'主训目标 / 后段全局批',unit:'M token / 更新'},{id:'updates',label:'恒定批量更新估算',unit:'次',computed:'updates'}],
    rows:[
      {id:'gpt3-175b',label:'GPT-3 175B',organization:'openai',scope:'175B 目标 3.2M；系列先从 32K token 提批',values:{batch:3.2},evidence:[e('gpt3','表 2.1；附录 B 提批',8),e('gpt3','附录 B',43)]},
      {id:'palm-540b',label:'PaLM 540B',organization:'google',scope:'最终 2,048 条 × 2,048 token，前期更小',values:{batch:2048*2048/1e6},note:'由序列条数 × 长度换算。',evidence:[e('palm','§5 Training Setup',10)]},
      {id:'deepseek-v3-base',label:'DeepSeek-V3',organization:'deepseek',scope:'主训末段 15,360 条 × 4,096；扩窗不沿用条数',values:{batch:15360*4096/1e6},note:'由序列条数 × 长度换算。',evidence:[e('deepseek-v3','§4.2–4.3 · batch schedule',23)]},
      {id:'focus-glm45-base',label:'GLM-4.5',organization:'glm',scope:'主训练由 16M 提升至 64M token',values:{batch:64},evidence:[e('glm-45-paper','§2.4 · 首 500B 提批',5)]},
      {id:'focus-kimi-k2-base',label:'Kimi K2',organization:'kimi',scope:'主曲线全局约 67M token/更新',values:{batch:67},evidence:[e('kimi-k2-paper','§2.5 Training Recipe',9)]},
      {id:'focus-minimax-text01',label:'MiniMax-Text-01',organization:'minimax',scope:'初训在 4.7T 后到 128M；后续长训另记',values:{batch:128},evidence:[e('minimax-01-paper','§4.2 · 16M→32M→64M→128M',24)]},
    ],
  },
  {
    id:'m2-attention-pt',title:'短题看不出的差距：全注意力与混合 SWA',question:'为什么“32K 看起来相同”不能替代 128K 的检验？',
    principle:'局部窗口减少读取范围，也可能切断跨段信息路径。短窗口任务没用到的远处依赖，在长窗口和多跳任务里才暴露。选不同协议看同一个实验，能发现平均分掩盖的失败方式。',
    reading:'这是 MiniMax-M2 表 2 的预训练检查点评估。切换 RULER 的窗口与任务，以及 MTOB 翻译，观察差距如何随测试问题变化。',
    caution:'只比较同一报告的全注意力基线和混合 SWA，不与其他厂商成绩混排。报告概述探索了多种 SWA 比例和配方，但表 2 没完整逐项匹配所有预算；图能说明所报对照差异，不能证明所有局部注意力都失败。',
    chapterIds:['architecture','evaluation','recipes'],domains:['architecture','context','evaluation'],kind:'controlled',
    metrics:[{id:'cwe128',label:'RULER 128K CWE',unit:'分'},{id:'mq128',label:'RULER 128K MQ',unit:'分'},{id:'cwe32',label:'RULER 32K CWE',unit:'分'},{id:'mtob',label:'MTOB e-k ChrF',unit:'分'}],
    rows:[
      {id:'full',label:'全注意力基线',organization:'minimax',scope:'M2 架构尺度 · 预训练评估表 2',values:{cwe128:90,mq128:99,cwe32:99,mtob:44.8},evidence:[e('minimax-m2-paper','表 2 · Pretraining evaluation',5)]},
      {id:'swa',label:'混合 SWA',organization:'minimax',scope:'M2 架构尺度 · 预训练评估表 2',values:{cwe128:72,mq128:93,cwe32:99,mtob:27.2},evidence:[e('minimax-m2-paper','表 2 · Pretraining evaluation',5)]},
    ],
  },
  {
    id:'m2-design-pt',title:'固定 500B token 的小模型：MTP 和细粒度专家',question:'同样训练量，改变辅助目标或专家切分会怎样？',
    principle:'实验控制住参数规模和 token，才能更清楚地观察一个设计的作用。MTP 增加预测位置上的监督，细粒度专家增加组合方式；两者在这里分别与同一基线比较，不能把提升直接相加。',
    reading:'三组均为 17.8B 总、2B 激活、500B token。专家由 32 选 2 改成 128 选 8；MTP 列沿用 32 选 2。切换基准观察收益是否一致。',
    caution:'这是结构筛选实验，不是正式 MiniMax-M2 主训练的规模或成绩。参数与 token 一致也不意味着所有算子 FLOPs 和运行时间完全相同；表内 MMLU 的 MTP 结果略降，应保留反例而非只展示上升项目。',
    chapterIds:['objectives','architecture','scaling','evaluation'],domains:['architecture','evaluation','optimization'],kind:'controlled',
    metrics:[{id:'math',label:'MATH · 4-shot',unit:'分'},{id:'mmlu',label:'MMLU · 5-shot',unit:'分'},{id:'humaneval',label:'HumanEval · 0-shot',unit:'分'}],
    rows:[
      {id:'baseline',label:'32 专家 / 选 2',organization:'minimax',scope:'17.8B / A2B / 500B token · 基线',values:{math:19.6,mmlu:39.8,humaneval:29.7},evidence:[e('minimax-m2-paper','表 1 · Ablation studies',4)]},
      {id:'mtp',label:'基线 + MTP',organization:'minimax',scope:'17.8B / A2B / 500B token · 仅增加 MTP',values:{math:21.3,mmlu:39.7,humaneval:30.1},evidence:[e('minimax-m2-paper','表 1 · Ablation studies',4)]},
      {id:'fine',label:'128 专家 / 选 8',organization:'minimax',scope:'17.8B / A2B / 500B token · 细粒度专家',values:{math:24.1,mmlu:40.2,humaneval:32.5},evidence:[e('minimax-m2-paper','表 1 · Ablation studies',4)]},
    ],
  },
  {
    id:'m2-attention-sft',title:'阶段反例：SFT 后短任务未必全注意力领先',question:'为什么需要把后训练结果与预训练对照分开放？',
    principle:'后训练改变数据、目标位置和能力分布，因此同一结构在新协议下的相对表现可能改变。看到一个反向结果应先检查阶段、任务和上下文，而不是把它抹去或拼成一个总排名。',
    reading:'此图单列 M2 表 3 的 SFT 检查点，作为阶段边界教学。它不能补进上一张“预训练评估”图的同一列。',
    caution:'这张图明确属于 SFT 后评估，不属于主预训练配方。只读同表原始分数，多个基准协议和难度不同，不能跨指标比较柱长或计算未经定义的平均分。报告也指出长任务和短任务的 SWA 差异不同。',
    chapterIds:['overview','evaluation'],domains:['evaluation'],kind:'post-training',
    metrics:[{id:'ifbench',label:'IFBench',unit:'分'},{id:'gpqa',label:'GPQA-Diamond',unit:'分'},{id:'swe',label:'SWE-verified',unit:'分'}],
    rows:[
      {id:'full',label:'全注意力基线',organization:'minimax',scope:'SFT 后评估 · 表 3',values:{ifbench:23.1,gpqa:75.3,swe:54.7},evidence:[e('minimax-m2-paper','表 3 · SFT benchmark',6)]},
      {id:'swa',label:'混合 SWA',organization:'minimax',scope:'SFT 后评估 · 表 3',values:{ifbench:27.2,gpqa:72.7,swe:50.2},evidence:[e('minimax-m2-paper','表 3 · SFT benchmark',6)]},
    ],
  },
]
comparisonCharts.push({
  id:'bagel-mixture',title:'同一个 BAGEL，继续训练时在多练什么？',question:'提高交错样本抽样率，为什么不等于同样提高 token 份额？',
  principle:'采样概率决定选哪类样本，样本长度决定这一次带入多少 token，损失权重决定每个目标怎样影响参数。三个分母不同。BAGEL 把更多采样机会移给多图和交错任务，同时调整分辨率及长度。',
  reading:'仅显示表 3 的 PT 与 CT。切换纯文本、文生图和三类交错数据合计的抽样权重；合计由原表三项相加，不能读成 token 配比或算力占比。',
  caution:'PT 与 CT 同时改变分辨率、打包长度和数据组成，不能把能力变化单独归因于一个比例。样本长度和各模态损失不同，45% 交错抽样并不保证45% token 或梯度。此图没有混入后续 SFT。',
  chapterIds:['data','vision','bridges','native','video','omni','multimodal-recipes'],domains:['data','context','optimization'],kind:'cross-stage',
  metrics:[{id:'t2i',label:'文生图抽样权重',unit:'%'},{id:'interleaved',label:'三类交错抽样合计',unit:'%'},{id:'text',label:'纯文本抽样权重',unit:'%'}],
  rows:[
    {id:'pt',label:'BAGEL · PT',organization:'bytedance',scope:'表3 · 预训练2.5T token；抽样权重',values:{t2i:60,interleaved:10+10+5,text:5},note:'交错合计为三项原表权重相加。',evidence:[e('bagel','表3 · sampling ratios',10)]},
    {id:'ct',label:'BAGEL · CT',organization:'bytedance',scope:'表3 · 继续预训练2.6T token；抽样权重',values:{t2i:40,interleaved:15+15+15,text:5},note:'交错合计为三项原表权重相加。',evidence:[e('bagel','表3 · sampling ratios',10)]},
  ],
})
export const moduleSchedules=[
  {id:'seed-align',model:'Seed1.5-VL · Stage 0',budget:'16B token',vision:'冻结',projector:'更新',language:'冻结',purpose:'先让已有视觉与语言表示通过 MLP 对齐。',evidence:[e('seed15vl','§3.2 表4 · VLM stages',13)]},
  {id:'seed-joint',model:'Seed1.5-VL · Stage 1',budget:'3T token',vision:'更新',projector:'更新',language:'更新',purpose:'在对齐后共同适应图文任务，保留少量文本练习。',evidence:[e('seed15vl','§3.2 表4 · VLM stages',13)]},
  {id:'bagel-align',model:'BAGEL · Alignment',budget:'4.9B token',vision:'冻结',projector:'更新',language:'冻结',purpose:'先训练 MLP 桥接；生成所用 VAE 冻结。',evidence:[e('bagel','表3 · Trainable Modules',10)]},
  {id:'bagel-pt',model:'BAGEL · PT',budget:'2.5T token',vision:'更新',projector:'更新',language:'更新',purpose:'除 VAE 外联合更新；文字 CE 与图像流匹配并行监督。',evidence:[e('bagel','表3 · Trainable Modules',10)]},
]
export const contextJourneys:ContextJourney[]=[
  {id:'deepseek-v2',label:'DeepSeek-V2',steps:[{label:'4K 主训',kind:'training'},{label:'32K · 1,000 步扩窗',kind:'training'},{label:'128K NIAH 检验',kind:'evaluation'}],explanation:'扩窗批为 576 条 32K 序列；实际训练长度不等于检验上限。',evidence:[e('deepseek-v2','§3.2 · Long Context Extension',13)]},
  {id:'deepseek-v3',label:'DeepSeek-V3',steps:[{label:'4K 主训',kind:'training'},{label:'32K · 1,000 步',kind:'training'},{label:'128K · 1,000 步',kind:'training'}],explanation:'两段批为 1,920 / 480 条，长度四倍、条数四分之一，标称全局 token 批相同。',evidence:[e('deepseek-v3','§4.3 Long Context Extension',23)]},
  {id:'qwen3',label:'Qwen3',steps:[{label:'4K 通识与推理主训',kind:'training'},{label:'32,768 长窗训练',kind:'training'},{label:'128K 推理扩展',kind:'inference'}],explanation:'阶段二强化推理不等于 RL；报告没有把第三列作为 128K 主训窗口。',evidence:[e('qwen3','§3.2 Pre-training Stage；表 2',4)]},
  {id:'minimax-text01',label:'MiniMax-Text-01',steps:[{label:'8,192 初训',kind:'training'},{label:'128K → 512K → 1M',kind:'training'},{label:'4M vanilla NIAH',kind:'evaluation'}],explanation:'表 6 长训三段 300B / 32B / 26B token；作者指出单一 NIAH 很早饱和，需更难评估。',evidence:[e('minimax-01-paper','§4.2 Initial Pre-training',24),e('minimax-01-paper','表 6；图 14',25)]},
  {id:'glm45',label:'GLM-4.5',steps:[{label:'4,096 主训',kind:'training'},{label:'32,768 中训',kind:'training'},{label:'131,072 长窗中训',kind:'training'}],explanation:'中训同时改变上下文与数据组成，单看终点不能把全部提升归于扩窗。',evidence:[e('glm-45-paper','§2.3 Mid-training；§2.4',5)]},
]

comparisonCharts.push(...allAppendixComparisons)
