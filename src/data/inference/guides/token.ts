export type Pair = [number,number]
export type TokenFrame = {
  operation:'prepare'|'project'|'attention'|'emit'|'finish'; phase:'准备'|'Prefill'|'Decode'|'完成'; title:string; why:string;
  processed:number[]; emitted:number[]; kvTokens:number[]; queryTokens:number[];
  query:Pair; keys:Pair[]; values:Pair[]; scores:number[]; probabilities:number[]; output:Pair;
  projections:number; pairs:number; persistentBytes:number; newTokens:number[];
  projectedTokens:number[]; attentionRows:{query:number;keys:number[];output:Pair}[];
}
export const tokenVector=(id:number):Pair=>{
  const values:Pair[]=[[1,0],[0,1],[1,1],[2,1],[1,2],[2,2],[3,1],[1,3],[3,2],[2,3]]
  return [...values[id%values.length]] as Pair
}
const valueVector=(id:number):Pair=>{const [x,y]=tokenVector(id);return [x+2*y,2*x+y]}
export function tokenJourney({prompt,outputs,cache}:{prompt:number;outputs:number;cache:boolean}):TokenFrame[] {
  if(!Number.isInteger(prompt)||prompt<1||prompt>6)throw new RangeError('prompt must be an integer in [1,6]')
  if(!Number.isInteger(outputs)||outputs<1||outputs>4)throw new RangeError('outputs must be an integer in [1,4]')
  const frames:TokenFrame[]=[],processed:number[]=[],emitted:number[]=[]
  let projections=0,pairs=0,queryTokens:number[]=[],newTokens:number[]=[],query:Pair=[0,0],keys:Pair[]=[],values:Pair[]=[],scores:number[]=[],probabilities:number[]=[],output:Pair=[0,0]
  let projectedTokens:number[]=[],queries:Pair[]=[],attentionRows:{query:number;keys:number[];output:Pair}[]=[]
  const snapshot=(operation:TokenFrame['operation'],phase:TokenFrame['phase'],title:string,why:string)=>{
    frames.push({operation,phase,title,why,processed:[...processed],emitted:[...emitted],kvTokens:[...processed],queryTokens:[...queryTokens],query:[...query],keys:keys.map(x=>[...x]),values:values.map(x=>[...x]),scores:[...scores],probabilities:[...probabilities],output:[...output],projections,pairs,persistentBytes:cache?processed.length*16:0,newTokens:[...newTokens],projectedTokens:[...projectedTokens],attentionRows:attentionRows.map(r=>({query:r.query,keys:[...r.keys],output:[...r.output]}))})
  }
  const project=(count:number,phase:TokenFrame['phase'])=>{
    newTokens=Array.from({length:count-processed.length},(_,i)=>processed.length+i)
    processed.push(...newTokens)
    projectedTokens=cache&&phase==='Decode'?[...newTokens]:[...processed]
    queryTokens=[...projectedTokens]
    queries=[]
    if(!cache||phase==='Prefill'){keys=[];values=[]}
    for(const id of projectedTokens){
      queries.push(tokenVector(id));keys.push(tokenVector(id));values.push(valueVector(id));projections++
    }
    query=[...queries.at(-1)!]
    scores=[];probabilities=[];output=[0,0];attentionRows=[]
    snapshot('project',phase,phase==='Prefill'?`投影 ${prompt} 个输入位置`:`把刚发出的 T${count-1} 喂回模型`,cache&&phase==='Decode'?`只投影新位置 T${count-1}；历史 K/V 已保存，直接取用。历史 Q 不需要保存。`:`为当前 ${count} 个输入位置计算 Q、K、V。${cache?'把 K/V 留作后续复用。':'本对照重算完整前缀；这些 K/V 是本轮临时数据，不留作下轮复用。'}`)
  }
  const attend=(phase:TokenFrame['phase'])=>{
    attentionRows=[]
    for(let row=0;row<queryTokens.length;row++){
      const id=queryTokens[row],q=queries[row],visibleKeys=keys.slice(0,id+1)
      const rowScores=visibleKeys.map(k=>{pairs++;return(q[0]*k[0]+q[1]*k[1])/Math.sqrt(2)})
      const max=Math.max(...rowScores),exp=rowScores.map(x=>Math.exp(x-max)),denom=exp.reduce((a,b)=>a+b,0)
      const weights=exp.map(x=>x/denom)
      const result=[0,1].map(d=>weights.reduce((sum,w,i)=>sum+w*values[i][d],0)) as Pair
      attentionRows.push({query:id,keys:processed.slice(0,id+1),output:result})
      if(row===queryTokens.length-1){scores=rowScores;probabilities=weights;output=result;query=[...q]}
    }
    const n=processed.length
    snapshot('attention',phase,`T${n-1} 的 Q 读取 ${n} 份 K/V`,`${cache&&phase==='Decode'?'这一轮只有一行新 Q。':'本轮各行 Q 只看自己和左边的位置，图中展开最后一行。'} 先做点积，再除以 √2，沿全部合法 K 做一次 softmax，最后按权重相加 V。不是挑一个 V，也不是每块各自归一化。`)
  }
  snapshot('prepare','准备','准备一条很短的请求',`输入是玩具词元 T0…T${prompt-1}，需要发出 ${outputs} 个新 Token。这些符号恰好依序出现在 p0、p1…位置；词元身份与位置是两回事。本例每个向量只有两个数，输出符号按预设轨迹给定。`)
  project(prompt,'Prefill');attend('Prefill')
  for(let i=0;i<outputs;i++){
    if(i>0){project(prompt+i,'Decode');attend('Decode')}
    emitted.push(prompt+i);newTokens=[]
    snapshot('emit',i===0?'Prefill':'Decode',`发出第 ${i+1} 个新 Token：T${prompt+i}`,i===0?`完整提示的最后一行已提供下一个位置的表示；真实模型还需输出投影和采样。此时就能发出首 Token，不需要再跑一次普通 Decode 前向。T${prompt} 还没有作为输入，所以没有它的 KV。`:`新 Token T${prompt+i} 是刚得到的输出，还没有再作为输入。若继续生成，下一轮才把它投影并追加 K/V。`)
  }
  snapshot('finish','完成',`得到 ${outputs} 个输出，只做 ${outputs-1} 轮普通 Decode`,`停止时输入过的总位置是 ${prompt}+${outputs}-1=${prompt+outputs-1}。最后发出的 T${prompt+outputs-1} 没有再送入模型，因此缓存不含它。${cache?'本例一层、K/V 各二维、按 FP32 载荷记账，每位置 2×2×4=16 B；Q 是当轮工作量，不是持久缓存。':'无缓存对照也得到相同结果，但每轮重建前缀状态。它不是所有无缓存实现的唯一计算方式。'}`)
  return frames
}
