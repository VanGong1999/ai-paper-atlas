import type { LabId, LabResult } from '../../data/inference/types'

/** Visuals are projections of calculator state; they do not invent a second simulator. */
export function MechanismScene({id,result,params,step}:{id:LabId;result:LabResult;params:Record<string,number>;step:number}) {
  if(id==='paging') {
    const pages=result.rows?.filter(r=>/^页 \d+$/.test(r.label))??[]
    return <div className="if-mechanism"><div className="if-mechanism-heading"><b>逻辑块表 ⇄ 物理页池</b><span>颜色表示使用者，不表示连续地址</span></div><div className="if-block-tables">{result.rows?.filter(r=>r.label==='请求 A'||r.label==='请求 B').map(r=><div key={r.label}><b>{r.label}</b><span>{r.cells[0]}</span></div>)}</div><div className="if-page-pool">{pages.map(page=>{const [used,total]=page.cells[1].split('/').map(Number),refs=Number(page.cells[2]);return <div className={`if-physical-page ${refs>1?'shared':refs===1?'owned':'free'}`} key={page.label}><header><b>{page.label}</b><span>ref {refs}</span></header><div>{Array.from({length:total},(_,i)=><i key={i} className={i<used?'filled':''}/>)}</div><small>{page.cells[0]} · {used}/{total} 槽</small></div>})}</div><div className="if-visual-legend"><span>绿色：独占</span><span>蓝色：共享</span><span>灰色：空闲</span><span>释放只归还 ref=0 的页</span></div></div>
  }
  if(id==='attention-tiles') {
    const merged=result.metrics.find(m=>m.label==='已合并合法 K/V')?.value??0
    const count=params.tokens,visible=Math.min(64,count)
    return <div className="if-mechanism"><div className="if-mechanism-heading"><b>一个 Query，分块读取历史 K / V</b><span>不需要同时展开完整注意力矩阵</span></div><div className="if-attention-query"><b>Q</b><span>逐块更新运行最大值 m、归一化分母 ℓ 和带权和 u</span></div><div className="if-kv-tiles">{Array.from({length:Math.ceil(visible/params.tile)},(_,tile)=><div key={tile}><span>Tile {tile+1}</span><div>{Array.from({length:Math.min(params.tile,visible-tile*params.tile)},(_,j)=>{const index=tile*params.tile+j;return <i key={index} className={index<merged?'merged':step===0&&tile===0?'read':''}>K{index}</i>})}</div></div>)}</div><div className="if-visual-legend"><span>绿色：已合并 {merged}/{count}</span><span>黄色：已读入、尚未合并</span><span>灰色：后续输入</span>{count>visible&&<span>图仅显示前 {visible} 个位置，计算使用全部 {count} 个</span>}</div></div>
  }
  if(id==='prefix-cache') {
    const edges=result.rows?.filter(r=>r.label.includes('→'))??[]
    return <div className="if-mechanism"><div className="if-mechanism-heading"><b>从 ROOT 开始，复用连续相同前缀</b><span>后缀相似不等于前缀命中</span></div><div className="if-radix-tree"><div className="if-tree-root">ROOT</div><div className="if-tree-branches">{edges.map(r=><div key={r.label}><b>{r.label}</b><strong>{r.cells[0]} Token</strong><span>{r.cells[1]}</span></div>)}</div></div><p className="if-secondary">图中每条压缩边代表一段连续 Token；实际命中、驻留和淘汰结果见当前阶段表。</p></div>
  }
  if(id==='speculation')return <div className="if-mechanism"><div className="if-mechanism-heading"><b>提出 → 验证 → 接受前缀 → 校正或额外输出</b><span>拒绝之后的草稿条件已改变</span></div><div className="if-spec-tokens">{result.rows?.map(r=><div key={r.label} className={r.cells[0].includes('丢弃')?'rejected':r.cells[0].includes('接受')||r.cells[0].includes('提交')?'accepted':'pending'}><b>{r.label}</b><span>{r.cells[0]}</span><small>{r.cells[1]}</small></div>)}</div></div>
  if(id==='moe-routing')return <div className="if-mechanism"><div className="if-mechanism-heading"><b>Token → Dispatch → 各专家 → Combine</b><span>专家接收量来自当前模拟结果</span></div><div className="if-expert-nodes">{result.bars?.map((b,i)=><div key={i} className={b.value===Math.max(...(result.bars??[]).map(x=>x.value))?'hot':''}><span>{b.label}</span><strong>{b.value.toLocaleString('zh-CN',{maximumFractionDigits:2})}</strong><i style={{height:`${Math.max(5,b.value/Math.max(1,...(result.bars??[]).map(x=>x.value))*65)}px`}}/></div>)}</div><p className="if-secondary">同一轮的完成受最忙专家与通信路径影响。改变路由偏斜，观察负载分布和字节量。</p></div>
  return null
}
