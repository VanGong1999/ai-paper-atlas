import { test } from 'node:test'
import assert from 'node:assert/strict'
import { comparisonFrame, sharedTokenMatrix, comparisonInputs, networkComparison } from '../src/data/architecture/core/architecture-comparison.ts'

test('normalized comparison clock reaches every mechanism endpoint without indexing past it', () => {
  assert.equal(comparisonFrame(0, 101, 4), 0)
  assert.equal(comparisonFrame(50, 101, 4), 2)
  assert.equal(comparisonFrame(100, 101, 4), 3)
  assert.equal(comparisonFrame(99, 100, 1), 0)
  assert.equal(comparisonFrame(-3, 101, 4), 0)
})
test('edited shared token values reach all panels without aliasing rows', () => {
  const tokens=sharedTokenMatrix(3, 4, .75)
  assert.equal(tokens.length, 3)
  assert.equal(tokens[0].length, 4)
  assert.equal(tokens[0][0], .75)
  tokens[0][0]=999
  assert.notEqual(tokens[1][0], 999)
  assert.equal(sharedTokenMatrix(1, 2, -.5)[0][0], -.5)
})
test('shared inputs override defaults only for declared mechanism parameters', () => {
  const definition={parameters:[{key:'window',initial:2},{key:'beta',initial:.5}]}
  assert.deepEqual(comparisonInputs(definition,{window:4,context:128}),{window:4,beta:.5})
})
test('network depth and width comparisons share token count and count multiply-add as two FLOPs', () => {
  const wide=networkComparison({layers:2,width:8,tokens:4})
  const deep=networkComparison({layers:4,width:4,tokens:4})
  assert.equal(wide.tokenLayers,8)
  assert.equal(deep.tokenLayers,16)
  assert.equal(wide.blockParameters,1536)
  assert.equal(wide.flops,13312)
  assert.equal(deep.flops,7168)
})

test('head maps preserve every query for column, row and explicit indexed-pair layouts', async () => {
  const { headMapGroups }=await import('../src/data/architecture/core/architecture-comparison.ts')
  assert.equal(typeof headMapGroups,'function','the head-map normalizer must exist')
  assert.deepEqual(headMapGroups([[0],[0],[1],[1]]),[0,0,1,1])
  assert.deepEqual(headMapGroups([[0,0,1,1]]),[0,0,1,1])
  assert.deepEqual(headMapGroups([[2,1],[0,0],[3,1],[1,0]]),[0,0,1,1])
})
test('single-query Decode mask labels the newest token and full attention labels every row', async () => {
  const { maskQueryLabels }=await import('../src/data/architecture/core/architecture-comparison.ts')
  assert.equal(typeof maskQueryLabels,'function','query labels must follow the actual mask shape')
  assert.deepEqual(maskQueryLabels(['t0','t1','t2','t3'],1),['t3'])
  assert.deepEqual(maskQueryLabels(['t0','t1','t2','t3'],4),['t0','t1','t2','t3'])
})
test('routing paths wait for semantic selection, execution and aggregation as well as engine flags', async () => {
  const { routingStageState }=await import('../src/data/architecture/core/architecture-comparison.ts')
  assert.equal(typeof routingStageState,'function','semantic routing stages must be available')
  const flags={selection:true,execution:true,aggregation:true}
  assert.deepEqual(routingStageState('A10',1,flags),{selection:false,execution:false,aggregation:false})
  assert.deepEqual(routingStageState('A10',2,flags),{selection:true,execution:false,aggregation:false})
  assert.deepEqual(routingStageState('A10',3,flags),{selection:true,execution:true,aggregation:true})
  assert.deepEqual(routingStageState('B12',2,flags),{selection:false,execution:false,aggregation:false})
  assert.deepEqual(routingStageState('B12',3,flags),flags)
  assert.deepEqual(routingStageState('B02',1,flags),{selection:true,execution:false,aggregation:false})
  assert.deepEqual(routingStageState('B02',2,flags),{selection:true,execution:true,aggregation:false})
  assert.deepEqual(routingStageState('B02',3,{selection:true,execution:false,aggregation:false}),{selection:true,execution:false,aggregation:false})
  assert.deepEqual(routingStageState('B11',2,flags),flags)
})
test('router mixture weights distinguish candidate-indexed vectors from selected-rank vectors', async () => {
  const { routingCandidateWeight }=await import('../src/data/architecture/core/architecture-comparison.ts')
  assert.equal(typeof routingCandidateWeight,'function','candidate weights must have an explicit alignment contract')
  assert.equal(routingCandidateWeight({scores:[4,3,2,1],selected:[3,1],weights:[0,.3,0,.7]},3),.7)
  assert.equal(routingCandidateWeight({scores:[4,3,2,1],selected:[3,1],weights:[.7,.3]},3),.7)
  assert.equal(routingCandidateWeight({scores:[4,3,2,1],selected:[3,1],weights:[.7,.3]},1),.3)
  assert.equal(routingCandidateWeight({scores:[4,3,2,1],selected:[3,1],weights:[.7,.3]},0),0)
})
