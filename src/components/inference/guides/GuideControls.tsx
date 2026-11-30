import { useEffect, useState } from 'react'

export function useGuidePlayer(count:number) {
  const [step,setStep]=useState(0),[playing,setPlaying]=useState(false),[delay,setDelay]=useState(1800)
  useEffect(()=>{
    if(!playing)return
    const timer=setTimeout(()=>{const next=Math.min(step+1,count-1);setStep(next);if(next===count-1)setPlaying(false)},delay)
    return()=>clearTimeout(timer)
  },[step,playing,count,delay])
  return {step,playing,delay,setDelay,seek:(value:number)=>{setPlaying(false);setStep(Math.max(0,Math.min(count-1,value)))},reset:()=>{setPlaying(false);setStep(0)},toggle:()=>{if(!playing&&step===count-1)setStep(0);setPlaying(p=>!p)}}
}
export function GuideControls({player,titles}:{player:ReturnType<typeof useGuidePlayer>;titles:string[]}) {
  return <div className="if-guide-controls"><div><button onClick={player.toggle} aria-pressed={player.playing}>{player.playing?'暂停过程':'播放过程'}</button><button disabled={player.step===0} onClick={()=>player.seek(player.step-1)}>上一步</button><button disabled={player.step===titles.length-1} onClick={()=>player.seek(player.step+1)}>下一步</button><button onClick={player.reset}>回到起点</button><label>节奏<select aria-label="推演节奏" value={player.delay} onChange={e=>player.setDelay(Number(e.target.value))}><option value={2800}>慢慢看</option><option value={1800}>正常</option><option value={650}>快速回放</option></select></label></div><label className="if-guide-scrub"><span>步骤 {player.step+1} / {titles.length}</span><input type="range" aria-label="推演步骤" min={0} max={titles.length-1} value={player.step} onChange={e=>player.seek(Number(e.target.value))}/></label></div>
}
export function Prediction({question,children}:{question:string;children:React.ReactNode}) {
  return <details className="if-guide-prediction"><summary>先预测，再展开核对：{question}</summary><div>{children}</div></details>
}
