const aliases:Record<string,string[]>={
  '学习率':['learning rate'],'梯度累积':['gradient accumulation'],'数据配比':['data mixture','sampling ratio','data mixing'],
  '数据质量':['data quality','data filtering','quality filtering'],'去重':['deduplication','dedup','near duplicates'],
  '负载均衡':['load balancing','load balance'],'流水线':['pipeline'],'气泡':['bubble'],
  '通信':['communication','all-to-all'],'低精度':['low precision','FP8','mixed precision'],
  '稳定性':['stability','loss spike'],'检查点':['checkpoint'],'断点恢复':['checkpoint','recovery','resume'],
  '激活重计算':['recomputation','rematerialization','activation checkpointing'],'批大小':['batch size'],
  '优化器':['optimizer','AdamW','Muon'],'长上下文':['long context','context extension'],
}
function normalize(text:string) {
  return text.normalize('NFKC').replace(/-\s*\r?\n\s*/g,'').replace(/[‐‑–—]/g,'-').replace(/(?<=\p{L})-(?=\p{L})/gu,'').replace(/\s+/g,' ')
}
export function searchOriginalText(text:string,query:string):{snippet:string;term:string}|null {
  const raw=query.trim();if(raw.length<2)return null
  const display=normalize(text),normalized=display.toLowerCase()
  const terms=[raw,...(aliases[raw]??[])]
  for(const term of terms){
    const index=normalized.indexOf(normalize(term).toLowerCase())
    if(index>=0){const start=Math.max(0,index-90);return {term,snippet:display.slice(start,start+340)}}
  }
  return null
}
type SearchPage={page:number;text:string;captions:string[]}
export async function searchOriginalPages(pages:SearchPage[],query:string,signal?:AbortSignal,pause:()=>Promise<void>=()=>new Promise(resolve=>setTimeout(resolve,0))):Promise<{page:number;snippet:string;captions:string[]}[]|null> {
  const results:{page:number;snippet:string;captions:string[]}[]=[]
  for(let i=0;i<pages.length;i++){
    if(signal?.aborted)return null
    const p=pages[i],match=searchOriginalText(p.text,query)
    if(match)results.push({page:p.page,snippet:match.snippet,captions:p.captions})
    if((i+1)%24===0){await pause();if(signal?.aborted)return null}
  }
  return signal?.aborted?null:results
}
