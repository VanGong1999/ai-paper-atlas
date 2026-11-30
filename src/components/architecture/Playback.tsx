import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { playbackFrame } from '../../data/architecture/playback-state'
export function usePlayback(length:number,key:string){
 const [frame,setFrame]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(1),animation=useRef<gsap.core.Tween|null>(null),keyRef=useRef(key),visibleFrame=playbackFrame(frame,length,keyRef.current,key)
 useEffect(()=>{keyRef.current=key;setFrame(0);setPlaying(false)},[key])
 useEffect(()=>{if(!playing||frame>=length-1){if(frame>=length-1)setPlaying(false);return}const clock={value:0};const tween=gsap.to(clock,{value:1,duration:1.8/speed,ease:'none',onComplete:()=>setFrame(f=>Math.min(length-1,f+1))});animation.current=tween;return()=>{tween.kill()}},[frame,playing,speed,length,key])
 const seek=(n:number)=>{setPlaying(false);setFrame(Math.max(0,Math.min(length-1,n)))}
 return {frame:visibleFrame,playing,speed,seek,setSpeed,toggle:()=>{if(frame>=length-1)setFrame(0);setPlaying(p=>!p)},reset:()=>seek(0)}
}
export type PlaybackState=ReturnType<typeof usePlayback>
export function Playback({state:s,steps}:{state:PlaybackState;steps:string[]}){
 return <div className="ar-playback"><div className="ar-play-buttons"><button onClick={s.toggle} className="ar-button ar-primary" aria-label={s.playing?'暂停动画':'播放动画'}>{s.playing?'Ⅱ 暂停':'▷ 播放'}</button><button className="ar-button" onClick={()=>s.seek(s.frame-1)} disabled={s.frame===0} aria-label="上一步">上一步</button><button className="ar-button" onClick={()=>s.seek(s.frame+1)} disabled={s.frame===steps.length-1} aria-label="单步前进">单步</button><button className="ar-button" onClick={s.reset}>重置</button><label>速度 <select aria-label="动画速度" value={s.speed} onChange={e=>s.setSpeed(Number(e.target.value))}>{[.5,1,2].map(x=><option key={x} value={x}>{x}×</option>)}</select></label></div><label className="ar-scrub"><span>{String(s.frame+1).padStart(2,'0')} / {String(steps.length).padStart(2,'0')} · {steps[s.frame]}</span><input type="range" min={0} max={steps.length-1} step={1} value={s.frame} onChange={e=>s.seek(Number(e.target.value))} aria-label="计算步骤"/></label></div>
}
