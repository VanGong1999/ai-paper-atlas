const terms=[['cosine','余弦'],['warmup','warm-up','预热','热身'],['batch','批量','批大小','微批'],['beta','β'],['epsilon','ε'],['gradient','梯度'],['checkpoint','检查点','快照'],['resume','恢复','续训'],['fp8','低精度']]
const normalized=(text:string)=>text.normalize('NFKC').toLowerCase().trim()
export function matchesPracticeQuery(text:string,query:string):boolean {
  const q=normalized(query)
  if(!q)return true
  const haystack=normalized(text)
  return [q,...terms.filter(group=>group.some(t=>normalized(t)===q)).flat()].some(t=>haystack.includes(normalized(t)))
}
