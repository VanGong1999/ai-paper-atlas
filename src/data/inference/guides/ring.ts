export type RingCell={value:number;contributors:number[]}
export type RingTransfer={from:number;to:number;chunk:number;value:number;contributors:number[];previous:number;result:number}
export type RingFrame={phase:'initial'|'reduce'|'gather';round:number;buffers:RingCell[][];transfers:RingTransfer[];owned:number[];perRankSendMiB:number;globalSendMiB:number;elapsedMs:number}
export function ringJourney({ranks,sizeMiB,bandwidthGB,alphaUs}:{ranks:number;sizeMiB:number;bandwidthGB:number;alphaUs:number}):RingFrame[] {
  if(!Number.isInteger(ranks)||ranks<2||ranks>4)throw new RangeError('ranks must be 2–4')
  for(const [name,value]of Object.entries({sizeMiB,bandwidthGB}))if(!Number.isFinite(value)||value<=0)throw new RangeError(`${name} must be positive`)
  if(!Number.isFinite(alphaUs)||alphaUs<0)throw new RangeError('alphaUs must be nonnegative')
  let buffers:RingCell[][]=Array.from({length:ranks},(_,r)=>Array.from({length:ranks},(_,c)=>({value:10**r*(c+1),contributors:[r]})))
  const frames:RingFrame[]=[],clone=()=>buffers.map(row=>row.map(c=>({value:c.value,contributors:[...c.contributors]})))
  const chunkMiB=sizeMiB/ranks,roundMs=alphaUs/1000+chunkMiB*2**20/(bandwidthGB*1e6)
  frames.push({phase:'initial',round:0,buffers:clone(),transfers:[],owned:Array(ranks).fill(-1),perRankSendMiB:0,globalSendMiB:0,elapsedMs:0})
  for(const phase of ['reduce','gather'] as const)for(let round=0;round<ranks-1;round++){
    const transfers:RingTransfer[]=Array.from({length:ranks},(_,r)=>{
      const chunk=(r-(phase==='reduce'?1:0)-round+2*ranks)%ranks,to=(r+1)%ranks,cell=buffers[r][chunk]
      const previous=buffers[to][chunk].value
      return {from:r,to,chunk,value:cell.value,contributors:[...cell.contributors],previous,result:phase==='reduce'?previous+cell.value:cell.value}
    })
    const next=clone()
    for(const transfer of transfers){
      const old=buffers[transfer.to][transfer.chunk]
      if(phase==='reduce'&&transfer.contributors.some(c=>old.contributors.includes(c)))throw new Error('duplicate reduction contribution')
      next[transfer.to][transfer.chunk]={value:transfer.result,contributors:phase==='reduce'?[...old.contributors,...transfer.contributors].sort((a,b)=>a-b):[...transfer.contributors]}
    }
    buffers=next
    const count=frames.length
    frames.push({phase,round:round+1,buffers:clone(),transfers,owned:phase==='gather'||round===ranks-2?Array.from({length:ranks},(_,r)=>r):Array(ranks).fill(-1),perRankSendMiB:count*chunkMiB,globalSendMiB:count*chunkMiB*ranks,elapsedMs:count*roundMs})
  }
  return frames
}
