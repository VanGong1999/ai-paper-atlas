"""Snapshot public, revision-pinned official model configs. No weights downloaded."""
import concurrent.futures, hashlib, json, pathlib, urllib.request, time
ROOT=pathlib.Path(__file__).resolve().parents[1]
MODELS={
'gpt2':'openai-community/gpt2','llama3':'meta-llama/Meta-Llama-3-8B','deepseek-moe':'deepseek-ai/deepseek-moe-16b-base','deepseek-v2':'deepseek-ai/DeepSeek-V2','deepseek-v3':'deepseek-ai/DeepSeek-V3','deepseek-r1':'deepseek-ai/DeepSeek-R1','deepseek-v32':'deepseek-ai/DeepSeek-V3.2',
'qwen3-dense':'Qwen/Qwen3-8B','qwen3-moe':'Qwen/Qwen3-235B-A22B','qwen3-next':'Qwen/Qwen3-Next-80B-A3B-Instruct','qwen3-coder-next':'Qwen/Qwen3-Coder-Next','qwen35-dense':'Qwen/Qwen3.5-27B','qwen35-moe':'Qwen/Qwen3.5-397B-A17B',
'llama4-scout':'meta-llama/Llama-4-Scout-17B-16E-Instruct','llama4-maverick':'meta-llama/Llama-4-Maverick-17B-128E-Instruct',
'gemma3':'google/gemma-3-27b-it','gemma3n':'google/gemma-3n-E4B-it','gemma4-dense':'google/gemma-4-31B-it','gemma4-moe':'google/gemma-4-26B-A4B-it',
'gptoss20':'openai/gpt-oss-20b','gptoss120':'openai/gpt-oss-120b',
'kimi-k2':'moonshotai/Kimi-K2-Instruct','kimi-thinking':'moonshotai/Kimi-K2-Thinking','kimi-k25':'moonshotai/Kimi-K2.5','kimi-linear':'moonshotai/Kimi-Linear-48B-A3B-Instruct',
'chatglm':'THUDM/chatglm3-6b','glm45':'zai-org/GLM-4.5','glm47':'zai-org/GLM-4.7','glm5':'zai-org/GLM-5',
'minimax-m1':'MiniMaxAI/MiniMax-M1-80k','minimax-m2':'MiniMaxAI/MiniMax-M2','minimax-m25':'MiniMaxAI/MiniMax-M2.5',
'nemotron-nano':'nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16','nemotron-super':'nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16'}
def get(url):
 for attempt in range(3):
  try:
   with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'ORBIT-Education/1.0'}),timeout=35) as r:return r.read()
  except Exception:
   if attempt==2:raise
   time.sleep(1)
def fetch(item):
 key,repo=item
 try:
  info=json.loads(get('https://huggingface.co/api/models/'+repo));rev=info['sha']
  url=f'https://huggingface.co/{repo}/resolve/{rev}/config.json';raw=get(url);config=json.loads(raw)
  target=ROOT/'public/article/architecture'/f'{key}.config.json';target.write_bytes(raw)
  print(key,'OK',flush=True)
  return {'id':key,'repo':repo,'revision':rev,'url':url.replace('/resolve/','/blob/'),'sha256':hashlib.sha256(raw).hexdigest(),'snapshot':f'article/architecture/{key}.config.json','config':config,'status':'verified','checkedAt':'2026-11-29'}
 except Exception as e:
  print(key,'FAILED',str(e),flush=True)
  return {'id':key,'repo':repo,'url':f'https://huggingface.co/{repo}','status':'unavailable','error':str(e)}
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:results=list(pool.map(fetch,MODELS.items()))
 (ROOT/'src/data/architecture/sources.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
 print('Verified',sum(x['status']=='verified' for x in results),'/',len(results))
