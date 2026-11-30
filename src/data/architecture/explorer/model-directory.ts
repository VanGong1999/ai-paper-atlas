import {models} from '../models.ts'
import type {Evidence,Model} from '../types.ts'
import manifestJson from './model-evidence/manifest.json' with {type:'json'}
import curatedJson from './model-evidence/curated-models.json' with {type:'json'}

export type ExplorerModel={
 id:string;name:string;family:string;year:number;organization:string
 topology:'encoder'|'decoder'|'encoder-decoder'|'ssm'|'hybrid'|'rwkv'|'framework'|'unknown'
 existingModelId?:string;aliases?:string[];multimodal?:boolean
 variants:{name:string;parameters?:string;active?:string;config?:Record<string,unknown>;sourceUrl:string}[]
 mechanisms:string[];motivation:string;innovation:string;benefit:string;tradeoff:string
 training:string;inference:string;sources:Evidence[]
 status:'config'|'paper'|'implementation'|'limited'
 facts:{label:string;value:string;sourceUrl:string}[];relations?:string[]
 evidenceNote?:string;verifiedAt:string
}
type FileEvidence={url:string;local:string;revision:string;sha256:string}
type Snapshot={id:string;repo:string;status:string;url:string;revision?:string;local?:string;config?:Record<string,unknown>;card?:FileEvidence;implementation?:FileEvidence}
type Curated={id:string;name:string;family:string;year:number;organization:string;size:string;mechanisms:string[];motivation:string;innovation:string;benefit:string;tradeoff:string;training:string;inference:string;topology:ExplorerModel['topology'];paper?:string;aliases?:string[];evidenceNote?:string}
const manifest=manifestJson as unknown as Snapshot[]
const curated=curatedJson as Curated[]
const verifiedAt='2026-11-30'
const features:Record<string,string[]>={
 'encoder-decoder':['TF08','AT02','AT04','AT03'],sinusoidal:['PO02'],postnorm:['NA04'],absolute:['PO01'],layernorm:['NA01'],gelu:['NA10'],rope:['PO04'],rmsnorm:['NA02'],swiglu:['NA12'],gqa:['AT07'],moe:['MO02','MO04'],shared:['MO06'],finegrain:['MO05'],balance:['MO11'],mla:['AT08','TM12','IO04'],absorption:['TM13'],'decoupled-rope':['PO06'],mtp:['IO12'],fp8:['QN05','QN12'],parallel:['GD10','GD13'],dsa:['AT12'],indexer:['AT13'],qknorm:['AT20'],delta:['AT17','SS06','SS07'],'gated-attention':['AT16'],'partial-rope':['PO05'],shortconv:['SS08'],vision:['MM03','MM05','MM07'],nope:['PO07'],sliding:['AT09'],matformer:['MO01'],ple:['TF03'],altup:['TM02'],kvshare:['IO03'],sink:['AT19'],mxfp4:['QN08','QN12'],kda:['AT18','SS06'],lightning:['AT15','SS10'],chunk:['SS10'],mamba:['SS03','SS09'],ssd:['SS05'],'latent-moe':['MO14'],relu2:['MO01'],
}
const learning:Record<string,[string,string]>={
 transformer:['使用编码器输出与右移目标训练翻译，目标端用因果掩码阻止未来泄漏。','Encoder先编码源序列，Decoder每步读取源表示和目标前缀；两侧拓扑分别展开。'],
 gpt2:['在文本上做下一词预训练，所有目标位置可以在因果掩码下并行计算。','Prefill建立每层MHA KV，之后每步只对新Token投影QKV并采样。'],
 llama3:['自回归预训练与指令后训练分开；Tokenizer改变序列长度而非Attention公式。','32Q共享8KV降低缓存元素；8B与70B/405B规格必须分别核算。'],
 'deepseek-moe':['语言建模损失联合训练共享和路由专家，并用均衡项改善负载。','首层Dense后进入MoE；选中专家和常驻共享专家并行后聚合。'],
 'deepseek-v2':['联合训练MLA投影与细粒度MoE，不能将吸收后的推理矩阵误当训练路径。','保存KV潜向量与RoPE分支；满足条件时吸收投影以减少重建和搬运。'],
 'deepseek-v3':['结合MTP、FP8训练和无辅助损失均衡；仍需区分序列级均衡项。','主干用MLA潜缓存与Top-8路由；MTP推测需框架支持和目标验证。'],
 'deepseek-r1':['继承V3骨干，冷启动与强化学习等后训练促成推理行为；蒸馏版另属骨干。','自回归生成思考与答案，思考长度增加decode步数；不增加新的Attention种类。'],
 'deepseek-v32':['DSA包含索引器训练过程，先学习相关性再稀疏读取主Attention。','Lightning Indexer先选历史位置，主MLA只读取候选；历史Top-K不同于专家Top-K。'],
 'qwen3-dense':['在稠密主干上训练思考与非思考行为；QK-Norm稳定注意力输入尺度。','先按头归一化Q/K并施加RoPE，再使用GQA缓存执行因果Attention。'],
 'qwen3-moe':['联合训练无共享专家MoE及路由；训练目标与思考模式不属于专家结构。','每Token选128个专家中的8个，缓存仍由GQA而非专家数量决定。'],
 'qwen3-next':['混合骨干结合MTP训练；Gated DeltaNet可采用chunkwise并行实现。','多数层递推状态，每第四层读取Attention KV；同时管理两种内存。'],
 'qwen3-coder-next':['在Next骨干上面向代码与代理任务训练；增强任务能力不等于新增层。','Gated DeltaNet与全Attention交替；工具执行是模型外部的调用回路。'],
 'qwen35-dense':['多模态联合训练连接视觉表示与混合文本骨干，FFN保持稠密。','视觉Token融合后进入混合层；线性状态与全Attention KV分别计量。'],
 'qwen35-moe':['将多模态训练、混合序列层与高稀疏MoE结合；每一维设计分别分析。','一边更新线性状态，一边在全Attention层缓存历史，再路由少量专家。'],
 'llama4-scout':['原生多模态训练结合稀疏MoE，视觉输入与文本共同训练。','按官方NoPE/RoPE安排读取历史，16路由专家选1并加共享分支。'],
 'llama4-maverick':['同代多模态训练使用更大专家容量；与Scout的规模变化不是单变量消融。','Dense和MoE交替，MoE从128个路由专家选1；所有权重仍需可访问。'],
 gemma3:['结合教师蒸馏和多模态训练；局部层与全局层共同学习长短程信息。','5个局部层后接全局层，局部缓存可淘汰窗口外Token而全局缓存保留。'],
 gemma3n:['MatFormer让嵌套模型共享训练；PLE与AltUp承担不同的参数与计算作用。','按选定切片运行，并由支持的实现安排PLE访问；有效参数不同于总权重。'],
 'gemma4-dense':['沿用多模态与混合注意力训练；K/V共享以当前发布配置为准。','逐层区分局部/全局头维和K/V共享，不能用统一GQA头维估计全模型缓存。'],
 'gemma4-moe':['稀疏FFN训练结合共享缓存设计；与31B稠密版的宽度深度也不同。','局部/全局访问后执行Top-8路由，缓存压缩与专家稀疏化分别计算收益。'],
 gptoss20:['训练结合稀疏专家与推理后训练；MXFP4是公开专家权重存储格式。','Attention Sink参与softmax分母，局部/全局层交替；专家权重解量化后计算。'],
 gptoss120:['与20B同系列训练，增加层数和专家容量；不把参数规模当训练数据规模。','36层128专家Top-4；总权重与每步激活参数分别决定存储与计算。'],
 'kimi-k2':['在大规模MLA/MoE骨干上训练，Muon为优化器而不是推理网络层。','384路由专家选8加共享分支，使用MLA潜缓存支持自回归生成。'],
 'kimi-thinking':['在K2类骨干上进行推理与工具调用后训练，结构继承与行为变化分开。','生成思考、工具请求与答案；外部工具往返不能画成神经网络Attention层。'],
 'kimi-k25':['视觉编码器与语言主干通过多模态训练对齐，视频时间结构需单独说明。','视觉编码后投影为序列表示，再由MLA/MoE主干生成；图像数量改变上下文成本。'],
 'kimi-linear':['KDA状态更新可用分块并行训练，与MLA层联合优化。','官方27层配置按full_attn_layers执行，KDA保存固定状态，MLA保留潜缓存。'],
 chatglm:['此既有条目固定为ChatGLM3-6B，模型训练和模板不与第一代ChatGLM混用。','按多查询组配置共享KV并应用RoPE；工具模板行为不意味着新增骨干层。'],
 glm45:['MoE预训练结合MTP，再进行推理/代理后训练；Air另有独立较小配置。','3层Dense后执行MoE，160专家Top-8加共享分支；按GQA保存KV。'],
 glm47:['发布配置延续4.5类骨干，版本变化由权重、数据和后训练共同承载。','复用GQA/专家内核，生成策略和思考行为不能通过同配置推断完全相同。'],
 glm5:['训练采用MLA与DSA相关设计，MTP和发布主干层数口径分开。','压缩潜缓存并用稀疏索引选历史位置，之后再执行MoE专家计算。'],
 'minimax-m1':['混合Lightning与全Attention训练，分块并行降低长序列训练开销。','每8层有1层全Attention；递推状态与全局KV缓存分别维护。'],
 'minimax-m2':['转向全Attention高稀疏MoE训练，不能把旧M1线性层继续沿用。','62层全Attention保存GQA缓存，QK处理与Partial RoPE按官方实现执行。'],
 'minimax-m25':['延续M2骨干，通过后训练提升任务行为；配置继承不证明训练相同。','保持全Attention与Top-8路由，长思考和工具调用仍增加实际服务成本。'],
 'nemotron-nano':['在Mamba-2/Attention/MoE混合块上联合训练；独立块按MEM模式展开。','SSM保持固定状态，Attention块保存KV，MoE块单独进行专家分发。'],
 'nemotron-super':['LatentMoE降低专家表示维度，MTP训练支持共享权重推测路径。','先降维再执行专家与升维，MTP候选经验证提交；量化训练与发布精度分开。'],
}
function familyOf(m:Model){
 if(m.id==='transformer')return 'Transformer'
 if(m.id==='gpt2')return 'GPT'
 if(m.id.startsWith('llama'))return 'Llama'
 if(m.id.startsWith('gemma'))return 'Gemma'
 if(m.id.startsWith('nemotron'))return 'Nemotron'
 return m.family
}
function existingEntry(m:Model):ExplorerModel{
 const sources=m.sources.map(s=>({...s,...(s.local?{local:`public/${s.local}`}:{})}))
 const configSource=sources.find(s=>s.title.includes('固定 revision'))
 const [training,inference]=learning[m.id]
 return {id:m.id,name:m.name,family:familyOf(m),organization:({基础:'Google / 原论文作者',Qwen:'Alibaba',Kimi:'Moonshot AI',GLM:'Z.ai / THUDM'})[m.family]??m.family,year:m.year,
  topology:m.id==='transformer'?'encoder-decoder':['delta','kda','lightning','mamba'].includes(m.attention)?'hybrid':'decoder',existingModelId:m.id,
  variants:[{name:m.name,parameters:m.size,active:m.active,config:m.config,sourceUrl:(configSource??sources[0]).url}],
  mechanisms:[...new Set([...(m.id==='transformer'?['TF08','AT02']:['TF07','AT03']),...m.features.flatMap(f=>features[f]??[]),...({mha:['AT05'],mqa:['AT06'],gqa:['AT07'],mla:['AT08'],dsa:['AT08','AT12'],delta:['AT17'],kda:['AT18'],lightning:['AT15'],mamba:['SS03'],sliding:['AT09']}[m.attention])])],
  motivation:m.question,innovation:m.change,benefit:m.benefit,tradeoff:m.tradeoff,training,inference,sources,
  status:configSource?'config':m.id==='transformer'?'paper':'implementation',facts:configSource?configFacts(m.config,configSource.url):[],
  relations:m.predecessor?[m.predecessor]:[],verifiedAt,multimodal:m.multimodal,
  evidenceNote:configSource?'复用既有详细模型及其固定官方配置，目录不另设一份结构数值。':'复用既有论文或官方实现转录；未将回退配置当作新下载的原始配置。'}
}
const factKeys=['model_type','num_hidden_layers','num_layers','n_layer','n_layers','hidden_size','d_model','dim','num_attention_heads','num_key_value_heads','multi_query_group_num','num_experts','num_local_experts','n_routed_experts','num_experts_per_tok','moe_num_experts','moe_top_k','kv_lora_rank','q_lora_rank','sliding_window','use_sliding_window','max_position_embeddings','seq_length','num_nextn_predict_layers','position_encoding_2d','hybrid_override_pattern']
function configFacts(c:Record<string,unknown>,sourceUrl:string):ExplorerModel['facts']{
 return factKeys.filter(k=>c[k]!==undefined).map(label=>({label,value:typeof c[label]==='string'?c[label] as string:JSON.stringify(c[label]),sourceUrl}))
}
function curatedEntry(s:Curated):ExplorerModel{
 const snapshot=manifest.find(x=>x.id===s.id)
 const sources:Evidence[]=[]
 if(snapshot?.status==='verified')sources.push({title:'官方配置 · 固定 revision',url:snapshot.url,locator:snapshot.url.endsWith('params.json')?'原生 params.json；moe / n_layers / kv_lora_rank':'config.json：结构字段；文本与视觉子配置分开',local:snapshot.local})
 if(snapshot?.card)sources.push({title:'官方模型卡 · 固定 revision',...snapshot.card,locator:'Model details / Architecture / Training / Usage'})
 if(snapshot?.implementation)sources.push({title:'官方模型实现 · 固定 revision',...snapshot.implementation,locator:'Attention / layer construction / state update / forward'})
 if(s.paper)sources.push({title:`${s.name} · 原论文或官方说明`,url:s.paper,locator:'模型架构、训练方法与规格表'})
 if(!sources.length)throw new Error(`Missing primary evidence: ${s.id}`)
 const unknown=s.topology==='unknown',config=snapshot?.config
 const textConfig=(config?.text_config??config) as Record<string,unknown>|undefined
 const evidenceNote=s.evidenceNote??(snapshot?.status==='verified'?'数字来自固定官方配置；模型机制与训练说明同时参考官方模型卡或实现。':'官方配置下载受限或未提供，以已公开论文/模型卡为界；未披露数字不补默认值。')
 return {...s,variants:unknown||s.topology==='framework'?[]:[{name:s.name,parameters:s.size,...(textConfig?{config:textConfig}:{}),sourceUrl:snapshot?.status==='verified'?snapshot.url:sources[0].url}],
  sources,status:unknown?'limited':snapshot?.status==='verified'?'config':s.id==='tiny-aya'?'limited':'paper',
  facts:textConfig?configFacts(textConfig,snapshot!.url):[],verifiedAt,evidenceNote,
  multimodal:!!config?.vision_config||!!config?.vision_encoder||s.mechanisms.some(k=>k.startsWith('MM')),
 }
}
export const explorerModels:ExplorerModel[]=[...models.map(existingEntry),...curated.map(curatedEntry)].sort((a,b)=>a.year-b.year||a.family.localeCompare(b.family)||a.id.localeCompare(b.id))
export const explorerModelById:Record<string,ExplorerModel>=Object.fromEntries(explorerModels.map(m=>[m.id,m]))

// Every table row in the user's attachment is mapped explicitly. Extra specifications stay separate.
export const requestedModelCoverage:{requested:string;modelId:string}[]=[
 ['Transformer（2017）','transformer'],['BERT','bert'],['GPT-1','gpt1'],['GPT-2','gpt2'],['GPT-3','gpt3'],['T5','t5'],['Switch Transformer','switch-transformer'],['Mixtral 8×7B','mixtral-8x7b'],
 ['DeepSeek LLM','deepseek-llm'],['DeepSeekMoE','deepseek-moe'],['DeepSeek-V2','deepseek-v2'],['DeepSeek-V2.5','deepseek-v25'],['DeepSeek-V3','deepseek-v3'],['DeepSeek-R1','deepseek-r1'],['DeepSeek-V3.1','deepseek-v31'],['DeepSeek-V3.2','deepseek-v32'],
 ['Qwen','qwen'],['Qwen1.5','qwen15'],['Qwen2','qwen2'],['Qwen2.5','qwen25'],['Qwen2.5-VL','qwen25-vl'],['Qwen3 Dense','qwen3-dense'],['Qwen3 MoE','qwen3-moe'],['Qwen3-Next','qwen3-next'],['Qwen3-Coder-Next','qwen3-coder-next'],['Qwen3-VL','qwen3-vl'],['Qwen3.5 Dense','qwen35-dense'],['Qwen3.5 MoE','qwen35-moe'],
 ['Llama 1','llama1'],['Llama 2','llama2'],['Llama 3','llama3'],['Llama 3.1','llama31'],['Llama 3.2','llama32'],['Llama 3.3','llama33'],['Llama 4 Scout','llama4-scout'],['Llama 4 Maverick','llama4-maverick'],
 ['Gemma 1','gemma1'],['Gemma 2','gemma2'],['Gemma 3','gemma3'],['Gemma 3n','gemma3n'],['Gemma 4 Dense','gemma4-dense'],['Gemma 4 MoE','gemma4-moe'],
 ['Kimi K2','kimi-k2'],['Kimi K2 Thinking','kimi-thinking'],['Kimi K2.5','kimi-k25'],['Kimi Linear','kimi-linear'],
 ['GLM','glm'],['ChatGLM-6B','chatglm-6b'],['ChatGLM2','chatglm2'],['ChatGLM3','chatglm'],['GLM-4','glm4'],['GLM-4.5 / Air','glm45'],['GLM-4.5-Air','glm45-air'],['GLM-4.6','glm46'],['GLM-4.7','glm47'],['GLM-5','glm5'],
 ['MiniMax-01','minimax01'],['MiniMax-M1','minimax-m1'],['MiniMax-M2','minimax-m2'],['MiniMax-M2.1','minimax-m21'],['MiniMax-M2.5','minimax-m25'],
 ['GPT-OSS-20B','gptoss20'],['GPT-OSS-120B','gptoss120'],
 ['Mamba','mamba'],['Mamba-2','mamba2'],['Jamba','jamba'],['Nemotron-H','nemotron-h'],['Nemotron 3 Nano','nemotron-nano'],['Nemotron 3 Super','nemotron-super'],
 ['Mistral 7B','mistral7'],['Mistral Small 3.1','mistral-small31'],['Mistral Large 3','mistral-large3'],['OLMo 1','olmo1'],['OLMo 2','olmo2'],['Olmo 3','olmo3'],['SmolLM3','smollm3'],['Grok 2.5','grok25'],['Xiaomi MiMo','mimo'],['Xiaomi MiMo-V2-Flash','mimo-v2-flash'],['Arcee Trinity Large','trinity-large'],['Step 3.5 Flash','step35-flash'],['Ling 2.5 1T','ling25'],['Ring 2.5 1T','ring25'],['RWKV','rwkv'],['Falcon-H1','falcon-h1'],['Phi 系列','phi'],['DeepSpeed-MoE','deepspeed-moe'],['Tiny Aya','tiny-aya'],['Sarvam 系列','sarvam'],['Nanbeige 4.1','nanbeige41'],
 ['GPT-4（知识介绍）','gpt4'],['GPT-4o（知识介绍）','gpt4o'],['GPT-5（知识介绍）','gpt5'],
].map(([requested,modelId])=>({requested,modelId}))
