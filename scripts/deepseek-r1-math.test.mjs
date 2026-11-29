import test from 'node:test'
import assert from 'node:assert/strict'
import { grpoGroup, clippedTerm, passAtOne, majorityVote, grpoObjective } from '../src/data/papers/deepseek-r1/math.ts'

test('group relative advantage is centered and stable for equal rewards', () => {
  const group = grpoGroup([1, 0, 1, 0])
  assert.equal(group.mean, 0.5)
  assert.deepEqual(group.advantages, [1, -1, 1, -1])
  assert.ok(Math.abs(group.advantages.reduce((a,b)=>a+b,0)) < 1e-12)
  assert.deepEqual(grpoGroup([1,1,1]).advantages,[0,0,0])
})

test('clipped objective changes with the sign of advantage', () => {
  assert.equal(clippedTerm(1.4,1,.2),1.2)
  assert.equal(clippedTerm(.6,-1,.2),-.8)
  assert.equal(clippedTerm(1.1,1,.2),1.1)
})

test('pass@1 and consensus are different evaluation procedures', () => {
  assert.equal(passAtOne([1,0,1,0]),.5)
  assert.equal(majorityVote(['A','A','B','C']), 'A')
  assert.equal(majorityVote(['A','B']), null)
})
test('GRPO objective couples each ratio and KL through the same current response probability',()=>{
 const first=grpoObjective([1,0,1,0],[1,.9,1.1,.9],.2,.04,.1,.1)
 assert.equal(first.kl[0],0)
 assert.equal(first.current[0],.1)
 const second=grpoObjective([1,0,1,0],[1.4,.9,1.1,.9],.2,.04,.1,.1)
 assert.ok(second.kl[0]!==first.kl[0])
 assert.ok(second.objective!==first.objective)
})
