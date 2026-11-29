import { useState } from 'react'
import { ConceptHelp } from '../ConceptHelp'
import { concepts } from '../../../data/papers/deepseek-r1/content'
import { grpoObjective } from '../../../data/papers/deepseek-r1/math'

const oldProbability=.1
export function R1GrpoLab(){
  const [rewards,setRewards]=useState([1,0,1,0])
  const [ratios,setRatios]=useState([1.12,.84,1.3,.72])
  const [epsilon,setEpsilon]=useState(.2)
  const [beta,setBeta]=useState(.04)
  const [reference,setReference]=useState(.1)
  const result=grpoObjective(rewards,ratios,epsilon,beta,oldProbability,reference)
  const meanKl=result.kl.reduce((sum,value)=>sum+value,0)/result.kl.length
  const reset=()=>{setRewards([1,0,1,0]);setRatios([1.12,.84,1.3,.72]);setEpsilon(.2);setBeta(.04);setReference(.1)}
  return <div className="r1-grpo">
    <div className="r1-scene-meta"><span>一题四答 · GRPO 教学计算器</span><span>教学数值 · 非论文真实 rollout</span></div>
    <div className="r1-grpo-summary">
      <ConceptHelp concept={{...concepts.reward,title:`组内奖励：${rewards.join(', ')}`}}><small>GROUP REWARD</small><strong>[{rewards.join(', ')}]</strong></ConceptHelp>
      <ConceptHelp concept={{...concepts.advantage,title:`均值 ${result.mean.toFixed(3)}，标准差 ${result.std.toFixed(3)}`}}><small>均值 / 标准差</small><strong>{result.mean.toFixed(3)} / {result.std.toFixed(3)}</strong></ConceptHelp>
      <ConceptHelp concept={{...concepts.kl,title:`平均参考 KL：${meanKl.toFixed(4)}`}}><small>平均参考 KL</small><strong>{meanKl.toFixed(4)}</strong></ConceptHelp>
    </div>
    <div className="r1-grpo-list">{rewards.map((reward,i)=><div className="r1-answer-row" key={i}>
      <ConceptHelp concept={{...concepts.reward,title:`回答 ${i+1}，奖励 ${reward}`,example:`当前 r${i+1}=${reward}，组均值=${result.mean.toFixed(3)}。`}}><small>回答 {i+1}</small><b>r={reward}</b></ConceptHelp>
      <label>奖励<input aria-label={`回答 ${i+1} 奖励`} type="range" min="0" max="1" step="0.1" value={reward} onChange={e=>setRewards(values=>values.map((value,j)=>j===i?Number(e.target.value):value))}/></label>
      <ConceptHelp concept={{...concepts.advantage,title:`回答 ${i+1}，优势 ${result.advantages[i].toFixed(3)}`,example:`A${i+1}=(${reward.toFixed(2)}−${result.mean.toFixed(2)})/${result.std.toFixed(2)}=${result.advantages[i].toFixed(3)}。`}}><small>优势 A</small><b className={result.advantages[i]>=0?'positive':'negative'}>{result.advantages[i].toFixed(3)}</b></ConceptHelp>
      <label>策略比值 ρ<input aria-label={`回答 ${i+1} 策略比值`} type="range" min="0.5" max="1.5" step="0.01" value={ratios[i]} onChange={e=>setRatios(values=>values.map((value,j)=>j===i?Number(e.target.value):value))}/><b>{ratios[i].toFixed(2)}</b><small>πθ={result.current[i].toFixed(3)}</small></label>
      <ConceptHelp concept={{...concepts.clip,title:`回答 ${i+1}，裁剪贡献 ${result.clipped[i].toFixed(3)}`,example:`当前 ρ=${ratios[i].toFixed(2)}、A=${result.advantages[i].toFixed(2)}；裁剪项=${result.clipped[i].toFixed(3)}；同一 πθ=${result.current[i].toFixed(3)} 对应 KL=${result.kl[i].toFixed(4)}。`}}><small>裁剪贡献</small><b>{result.clipped[i].toFixed(3)}</b></ConceptHelp>
    </div>)}</div>
    <div className="r1-grpo-controls">
      <label>裁剪 ε<input aria-label="GRPO 裁剪 epsilon" type="range" min="0" max="0.5" step="0.01" value={epsilon} onChange={e=>setEpsilon(Number(e.target.value))}/><b>{epsilon.toFixed(2)}</b></label>
      <label>KL 权重 β<input aria-label="GRPO KL 权重 beta" type="range" min="0" max="0.2" step="0.01" value={beta} onChange={e=>setBeta(Number(e.target.value))}/><b>{beta.toFixed(2)}</b></label>
      <label>旧策略 πold<small>固定教学概率</small><b>{oldProbability.toFixed(2)}</b></label>
      <label>参考策略 πref<input aria-label="GRPO 参考策略概率" type="range" min="0.05" max="0.2" step="0.01" value={reference} onChange={e=>setReference(Number(e.target.value))}/><b>{reference.toFixed(2)}</b></label>
    </div>
    <div className="r1-objective">
      <ConceptHelp concept={{...concepts.clip,title:`当前平均 GRPO 教学目标：${result.objective.toFixed(4)}`,example:`对四条响应分别算裁剪项−β×KL_i，最后取平均=${result.objective.toFixed(4)}。每条 KL_i 都使用同一行比值导出的 πθ。`}}><small>平均 [裁剪项 − β×本行 KL]</small><strong>{result.objective.toFixed(4)}</strong></ConceptHelp>
      <span>{result.std<1e-12?'本组奖励完全相同，无法区分优劣；教学优势记为 0。':'每条当前策略概率 πθ=ρ×πold；裁剪与 KL 使用同一概率。四个输出仅是所有可能回答的一部分。'}</span>
      <button onClick={reset}>重置教学输入</button>
    </div>
  </div>
}
