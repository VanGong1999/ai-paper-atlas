import { recipeFields } from '../types.ts'
import type { ModelRecipe } from '../types'
import type { RecipePatch } from './types'

function validate(models:ModelRecipe[],patches:RecipePatch[]) {
  const ids=new Set(models.map(m=>m.id)),fields=new Set<string>(recipeFields.map(([id])=>id)),seen=new Set<string>()
  for(const patch of patches){
    if(!ids.has(patch.modelId))throw new Error(`Unknown model in extraction patch: ${patch.modelId}`)
    for(const [key,fact]of Object.entries(patch.fields)){
      if(!fields.has(key))throw new Error(`Unknown recipe field: ${key}`)
      const id=`${patch.modelId}/${key}`
      if(seen.has(id))throw new Error(`Duplicate extraction patch: ${id}`)
      if(!fact?.value||!fact.evidence)throw new Error(`Missing fact evidence: ${id}`)
      seen.add(id)
    }
  }
}
export function applyRecipePatches(models:ModelRecipe[],patches:RecipePatch[]):ModelRecipe[] {
  validate(models,patches)
  const grouped=new Map<string,RecipePatch[]>()
  for(const patch of patches)grouped.set(patch.modelId,[...(grouped.get(patch.modelId)??[]),patch])
  return models.map(model=>{
    const additions=grouped.get(model.id)
    if(!additions)return model
    const fields={...model.fields},sources=new Set(model.sources)
    for(const patch of additions)for(const [key,fact]of Object.entries(patch.fields)){
      fields[key as keyof typeof fields]=fact
      if(fact.evidence)sources.add(fact.evidence.sourceId)
    }
    return {...model,fields,sources:[...sources]}
  })
}
export function summarizePatches(models:ModelRecipe[],patches:RecipePatch[]) {
  validate(models,patches)
  let filled=0,enriched=0,reviewedFields=0
  for(const patch of patches){
    const model=models.find(m=>m.id===patch.modelId)!
    for(const [key,fact]of Object.entries(patch.fields)){
      const previous=model.fields[key as keyof typeof model.fields];reviewedFields++
      if(!previous)filled++
      else if(JSON.stringify(previous)!==JSON.stringify(fact))enriched++
    }
  }
  return {models:new Set(patches.map(p=>p.modelId)).size,filled,enriched,reviewedFields}
}
