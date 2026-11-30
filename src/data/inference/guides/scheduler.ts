export type RequestState={id:string;remainingPrompt:number;emitted:number;target:number;status:'等待'|'预填充'|'解码'|'已完成';held:boolean}
export type ScheduleFrame={start:number;end:number;decode:string[];prefillTokens:number;admitted:string[];newlyAdmitted:string[];queue:string[];states:RequestState[];decision:string;emitted:string[];decodeBudget:number;remainingBudget:number}
export type ScheduleRun={frames:ScheduleFrame[];first:Record<string,number>;end:Record<string,number>;outputTimes:Record<string,number[]>;makespan:number;maxGapA:number}
export function schedulerJourney({policy,budget,chunk,prompt}:{policy:'static'|'continuous';budget:number;chunk:number;prompt:number}):ScheduleRun {
  if(policy!=='static'&&policy!=='continuous')throw new RangeError('unknown policy')
  for(const [name,value,min,max]of [['budget',budget,2,16],['chunk',chunk,1,12],['prompt',prompt,2,12]] as const)if(!Number.isInteger(value)||value<min||value>max)throw new RangeError(`${name} out of range`)
  const goals:Record<string,number>={A:6,B:2,C:2},counts:Record<string,number>={A:0,B:0,C:0},times:Record<string,number[]>={A:[],B:[],C:[]}
  const frames:ScheduleFrame[]=[],first:Record<string,number>={},end:Record<string,number>={}
  let held=['A','B'],remainingPrompt=prompt,clock=0,cAdmitted=false
  const done=(id:string)=>counts[id]===goals[id]
  while(!['A','B','C'].every(done)){
    if(policy==='continuous')held=held.filter(id=>!done(id));else if(held.every(done))held=[]
    const newlyAdmitted:string[]=[]
    if(!cAdmitted&&clock>=1&&held.length<2){held.push('C');cAdmitted=true;newlyAdmitted.push('C')}
    const decode=held.filter(id=>!done(id)&&(id!=='C'||remainingPrompt===0))
    const remainingBudget=budget-decode.length
    const prefillTokens=held.includes('C')&&remainingPrompt>0?Math.min(chunk,remainingPrompt,remainingBudget):0
    const duration=prefillTokens+(decode.length?1:0)
    if(duration===0)throw new Error('scheduler failed to make progress')
    const finish=clock+duration,emitted:string[]=[]
    const emit=(id:string)=>{counts[id]++;times[id].push(finish);first[id]??=finish;if(done(id))end[id]=finish;emitted.push(id)}
    decode.forEach(emit)
    if(prefillTokens){remainingPrompt-=prefillTokens;if(remainingPrompt===0)emit('C')}
    const queue=!cAdmitted&&finish>=1?['C']:[]
    const states=['A','B','C'].map(id=>({id,remainingPrompt:id==='C'?remainingPrompt:0,emitted:counts[id],target:goals[id],status:done(id)?'已完成':id==='C'&&!cAdmitted?'等待':id==='C'&&remainingPrompt>0?'预填充':'解码',held:held.includes(id)} as RequestState))
    let decision=`先给 ${decode.join('、')||'无'} 保留 ${decode.length} 个 Decode 位置，预算还剩 ${remainingBudget}；`
    if(prefillTokens)decision+=`给 C 分配 min(块长 ${chunk}，剩余提示 ${remainingPrompt+prefillTokens}，剩余预算 ${remainingBudget})=${prefillTokens} 个提示位置。`
    else if(!cAdmitted&&clock<1)decision+='本轮开始时 C 尚未到达；它在 1 ms 到达后，等待下一个调度边界。'
    else if(queue.length&&policy==='continuous')decision+='本轮开始时两个槽都在运行 A、B；只有到轮末 B 完成，下一轮才可以接替空位。'
    else if(queue.length)decision+='C 虽在等待，但静态批的原成员尚未全部结束，不能接替 B 的槽位。'
    else decision+='本轮没有已接纳的提示需要处理。'
    if(emitted.includes('C')&&counts.C===1)decision+=' C 的完整提示就绪，直接产生首 Token；它从下一轮才需要普通 Decode。'
    frames.push({start:clock,end:finish,decode:[...decode],prefillTokens,admitted:[...held],newlyAdmitted,queue,states,decision,emitted,decodeBudget:decode.length,remainingBudget})
    clock=finish
  }
  return {frames,first,end,outputTimes:times,makespan:clock,maxGapA:Math.max(...times.A.slice(1).map((t,i)=>t-times.A[i]))}
}
