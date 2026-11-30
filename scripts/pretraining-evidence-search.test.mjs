import test from 'node:test'
import assert from 'node:assert/strict'
import { searchOriginalText, searchOriginalPages } from '../src/data/pretraining/evidence-search.ts'
import { organizationForModel } from '../src/data/pretraining/focus/selectors.ts'

test('Chinese engineering terms find the original English terminology',()=>{
  assert.equal(searchOriginalText('The learning rate warms up for 2000 steps.','学习率')?.term,'learning rate')
  assert.ok(searchOriginalText('We apply gradient accumulation across micro-batches.','梯度累积'))
})
test('PDF line breaks and Unicode hyphens do not hide engineering terms',()=>{
  assert.ok(searchOriginalText('Micro-\nbatch scheduling uses all‑to‑all communication.','micro-batch'))
  assert.ok(searchOriginalText('Micro-\nbatch scheduling uses all‑to‑all communication.','all-to-all'))
  assert.equal(searchOriginalText('No matching phrase.','FP8'),null)
})
test('search snippets are bounded and include the matched term',()=>{
  const r=searchOriginalText('x'.repeat(900)+' MuonClip '+'y'.repeat(900),'MuonClip')
  assert.ok(r.snippet.length<=340);assert.ok(r.snippet.toLowerCase().includes('muonclip'))
})
test('priority team routing recognizes exact families without labeling Mixtral as MiniMax',()=>{
  for(const [name,expected] of [['DeepSeek-V4','deepseek'],['GLM-5','glm'],['MiniMax-M2','minimax'],['Kimi-K3','kimi'],['Qwen3','qwen'],['Seed-OSS','bytedance'],['GPT-OSS','openai'],['Gemini 2.5','google'],['Mixtral 8x7B','other']])assert.equal(organizationForModel({id:name,name,family:name}),expected)
})
test('cached full-page searches yield to input and discard an aborted scan',async()=>{
  const pages=Array.from({length:72},(_,i)=>({page:i+1,text:'FP8 training',captions:[]}))
  let yields=0
  const result=await searchOriginalPages(pages,'FP8',undefined,async()=>{yields++})
  assert.equal(result.length,72);assert.ok(yields>=3)
  const controller=new AbortController()
  assert.equal(await searchOriginalPages(pages,'FP8',controller.signal,async()=>controller.abort()),null)
})
