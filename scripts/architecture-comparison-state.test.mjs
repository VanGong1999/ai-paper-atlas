import {test} from 'node:test'
import assert from 'node:assert/strict'
let layout
try {layout=await import('../src/data/architecture/core/architecture-comparison-state.ts')} catch {}
const deltaIds=['input','q','k','v','write-gates','normalized-key','old-state','gates','decayed','prediction','error','write','state','output','affine-A','block-A']
const nodes=ids=>ids.map(id=>({id,active:true}))
const edge=(source,target)=>({source,target,active:true,kind:'data'})
test('Delta layout follows semantic memory updates independent of matrix insertion order',()=>{
 assert.ok(layout,'semantic state layout must exist')
 const a=layout.semanticStateLayout('A14',nodes(deltaIds),[])
 const b=layout.semanticStateLayout('A14',nodes([...deltaIds].reverse()),[])
 assert.deepEqual(a.points,b.points)
 assert.ok(a.points.prediction.y<a.points.error.y)
 assert.ok(a.points.error.y<a.points.write.y)
 assert.ok(a.points.write.y<a.points.state.y)
 assert.ok(a.points.state.y<a.points.output.y)
 assert.ok(a.points['old-state'].x<a.points.decayed.x)
 assert.equal(a.points['affine-A'],undefined)
 assert.equal(a.points['block-A'],undefined)
 assert.deepEqual(a.auxiliary.sort(),['affine-A','block-A'])
})
test('state routes preserve old-state identity, activity and retained bypass without a state feedback cycle',()=>{
 assert.ok(layout,'semantic state layout must exist')
 const r=layout.semanticStateLayout('A15',nodes(deltaIds),[edge('old-state','decayed'),edge('decayed','state'),{...edge('write','state'),active:false},edge('state','output'),edge('block-A','state')])
 assert.deepEqual(r.routes.map(e=>[e.source,e.target]),[['old-state','decayed'],['decayed','state'],['write','state'],['state','output']])
 assert.equal(r.routes[2].active,false)
 assert.ok(r.routes[1].points.length>=2)
 assert.equal(r.routes.some(e=>e.source==='state'&&e.target==='decayed'),false)
})
test('diagonal SSM layouts omit QKV and prediction-error machinery even if supplied as auxiliary matrices',()=>{
 assert.ok(layout,'semantic state layout must exist')
 for(const id of ['F01','F02']){
  const r=layout.semanticStateLayout(id,nodes([...deltaIds,'selective-b','selective-c']),[])
  for(const extra of ['q','k','v','prediction','error','normalized-key','write-gates'])assert.equal(r.points[extra],undefined,id+': '+extra)
  assert.ok(r.points['old-state']&&r.points.write&&r.points.output)
 }
})
test('post-update state snapshots are numbered S1 onward rather than incorrectly claiming a zero initial state',()=>{
 assert.ok(layout,'semantic state layout must exist')
 assert.deepEqual(layout.stateTraceLabels(3),['S1','S2','S3'])
})
test('primary state wires avoid passing through unrelated operator boxes',()=>{
 assert.ok(layout,'semantic state layout must exist')
 const deltaEdges=[['input','q'],['input','k'],['input','v'],['input','write-gates'],['input','gates'],['k','normalized-key'],['old-state','decayed'],['gates','decayed'],['decayed','prediction'],['normalized-key','prediction'],['normalized-key','write'],['prediction','error'],['v','error'],['error','write'],['write-gates','write'],['decayed','state'],['write','state'],['state','output'],['q','output']]
 const diagonalEdges=[['input','gates'],['input','selective-b'],['input','selective-c'],['input','write'],['old-state','decayed'],['gates','decayed'],['selective-b','write'],['decayed','state'],['write','state'],['state','output'],['selective-c','output']]
 for(const [id,connections] of [['A14',deltaEdges],['F02',diagonalEdges]]){
  const scene=layout.semanticStateLayout(id,nodes([...deltaIds,'selective-b','selective-c']),connections.map(([a,b])=>edge(a,b)))
  for(const route of scene.routes)for(let i=1;i<route.points.length;i++){
   const a=route.points[i-1],b=route.points[i]
   for(const [key,p] of Object.entries(scene.points)){
    if(key===route.source||key===route.target)continue
    const crosses=a[0]===b[0]?a[0]>p.x&&a[0]<p.x+p.w&&Math.max(a[1],b[1])>p.y&&Math.min(a[1],b[1])<p.y+p.h:a[1]>p.y&&a[1]<p.y+p.h&&Math.max(a[0],b[0])>p.x&&Math.min(a[0],b[0])<p.x+p.w
    assert.equal(crosses,false,`${id}: ${route.source}→${route.target} passes through ${key}`)
   }
  }
 }
})
test('nonconnecting crossing uses a visible bridge and retains the real edge endpoint',()=>{
 assert.ok(layout,'semantic state layout must exist')
 const scene=layout.semanticStateLayout('A14',nodes(deltaIds),[edge('normalized-key','write')])
 const path=layout.stateRoutePath(scene.routes[0])
 assert.ok(path.includes('Q437,390 450,397'),'Key wire must visibly bridge over the retained-state read wire')
 assert.ok(path.endsWith('L550,640'),'the bridge must not change the write input port')
})
