export function grpoGroup(rewards: number[]) {
  if (!rewards.length || rewards.some(v => !Number.isFinite(v))) throw new Error('Expected finite group rewards')
  const mean = rewards.reduce((a, b) => a + b, 0) / rewards.length
  const variance = rewards.reduce((a, b) => a + (b - mean) ** 2, 0) / rewards.length
  const std = Math.sqrt(variance)
  return { mean, std, advantages: rewards.map(v => std < 1e-12 ? 0 : (v - mean) / std) }
}

export function clippedTerm(ratio: number, advantage: number, epsilon: number) {
  if (!(ratio > 0) || epsilon < 0 || !Number.isFinite(advantage)) throw new Error('Invalid GRPO input')
  const clipped = Math.max(1 - epsilon, Math.min(1 + epsilon, ratio))
  return Math.min(ratio * advantage, clipped * advantage)
}

export function klEstimator(current: number, reference: number) {
  if (!(current > 0 && reference > 0)) throw new Error('Probabilities must be positive')
  const ratio = reference / current
  return ratio - Math.log(ratio) - 1
}

export function grpoObjective(rewards:number[],ratios:number[],epsilon:number,beta:number,oldProbability:number,referenceProbability:number){
  if(rewards.length!==ratios.length||!(oldProbability>0&&referenceProbability>0)||beta<0)throw new Error('Invalid GRPO group')
  const group=grpoGroup(rewards)
  const current=ratios.map(r=>r*oldProbability)
  const kl=current.map(p=>klEstimator(p,referenceProbability))
  const clipped=ratios.map((r,i)=>clippedTerm(r,group.advantages[i],epsilon))
  const objective=clipped.reduce((sum,value,i)=>sum+value-beta*kl[i],0)/rewards.length
  return {...group,current,kl,clipped,objective}
}

export function passAtOne(correct: number[]) {
  if (!correct.length) throw new Error('No samples')
  return correct.reduce((sum, v) => sum + v, 0) / correct.length
}

export function majorityVote(answers: string[]) {
  if (!answers.length) return null
  const counts = new Map<string, number>()
  answers.forEach(value => counts.set(value, (counts.get(value) ?? 0) + 1))
  const sorted = [...counts].sort((a, b) => b[1] - a[1])
  return sorted.length > 1 && sorted[0][1] === sorted[1][1] ? null : sorted[0][0]
}
