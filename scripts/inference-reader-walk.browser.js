async(page)=>{
 const base='http://127.0.0.1:5190/topics/inference',errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const check=(ok,why)=>{if(!ok)throw Error(why)}
 await page.setViewportSize({width:1440,height:1050})
 await page.goto(base+'?chapter=infra&level=engineering')
 await page.getByRole('button',{name:'从零开始',exact:true}).click()
 await page.waitForURL('**level=beginner**')
 await page.waitForFunction(()=>document.querySelector('.if-reader-depth button')?.getAttribute('aria-pressed')==='true')
 check(await page.locator('.if-reading-bridge').count()===1,'No beginner route')
 const life=page.locator('[data-lab=lifecycle]')
 check(await life.locator('.if-lab-reading details').getAttribute('open')!==null,'Default walkthrough is not visible')
 const times=[]
 do{
  times.push(await life.locator('.if-metrics>div').first().locator('strong').innerText())
  const next=life.getByRole('button',{name:'单步',exact:true});if(await next.isDisabled())break
  const previous=await life.locator('.if-current-step').innerText();await next.click();await page.waitForFunction(t=>document.querySelector('.if-current-step')?.innerText!==t,previous)
 }while(times.length<6)
 check(JSON.stringify(times)===JSON.stringify(['2 ms','20 ms','148 ms','170 ms','350 ms']),'Default lifecycle route and timeline disagree: '+times)
 for(const id of ['request','tokens','tensors','metrics']){
  await page.getByRole('button',{name:/^下一章/}).click()
  await page.locator('[data-chapter='+id+']').waitFor()
  check(await page.getByRole('button',{name:'入门直觉',exact:true}).getAttribute('aria-pressed')==='true','Depth changed while turning pages')
  if(id==='tensors'){
   check(!await page.locator('.if-lab-embedded').count(),'MLA still appears before KV introduction')
   check(await page.locator('.if-lab-preview').count()===1,'No explanation linking the later lab')
  }
 }
 for(const level of ['beginner','principles','engineering'])for(const chapter of ['prefill-decode','kv-cache','batching','chunked-prefill','scheduling','parallelism','communication']){
  await page.goto(base+'?chapter='+chapter+'&level='+level)
  const article=page.locator('[data-chapter='+chapter+']');await article.waitFor()
  check(await article.evaluate(el=>{
   const guide=el.querySelector('[data-guide]'),begin=[...el.querySelectorAll('.if-exposition')].filter(s=>s.querySelector('.if-eyebrow')?.textContent==='入门直觉')
   return begin.length>0&&begin.every(s=>Boolean(s.compareDocumentPosition(guide)&Node.DOCUMENT_POSITION_FOLLOWING))
  }),'Animation precedes its beginner definitions '+chapter+'/'+level)
 }
 await page.goto(base+'?chapter=tensors&level=beginner')
 await page.locator('.if-lab-preview').getByRole('button',{name:/先学/}).click()
 await page.waitForURL('**chapter=attention-layout**')
 await page.goto(base+'?mode=labs&lab=attention-tiles')
 let lab=page.locator('[data-lab=attention-tiles]');await lab.waitFor()
 const counts=[]
 do{
  counts.push(Number((await lab.locator('.if-metrics>div').first().locator('strong').innerText()).split(' ')[0]))
  const next=lab.getByRole('button',{name:'单步',exact:true});if(await next.isDisabled())break
  const previous=await lab.locator('.if-current-step').innerText();await next.click();await page.waitForFunction(t=>document.querySelector('.if-current-step')?.innerText!==t,previous)
 }while(counts.length<10)
 check(JSON.stringify(counts)===JSON.stringify([0,6,12,18,19,19]),'Attention still skips tiles: '+counts)
 check((await lab.locator('.if-metrics').innerText()).includes('绝对误差\n0'),'Dense comparison failed')
 await lab.locator('.if-explanation').scrollIntoViewIfNeeded()
 await page.screenshot({path:'output/playwright/inference-reader-flash-dense.png'})
 await lab.locator('.if-stage-progress>button').nth(1).click()
 await lab.locator('.if-lab-inputs summary').click()
 const inputs=await lab.locator('.if-lab-inputs tbody tr').evaluateAll(rows=>rows.map(row=>[...row.querySelectorAll('td')].map(td=>td.textContent)))
 const merged=inputs.filter(row=>row[4]!=='未合并')
 check(merged.length===6,'First tile input table skipped or hid positions')
 const sum=merged.reduce((n,row)=>n+Number(row[4]),0),weighted=merged.reduce((n,row)=>n+Number(row[5]),0)
 const ledger=await lab.locator('.if-table-wrap').first().locator('tbody tr').last().locator('td').allTextContents()
 check(Math.abs(sum-Number(ledger[4]))<0.0001&&Math.abs(weighted-Number(ledger[5]))<0.0001,'Per-position contributions cannot reconstruct the tile ledger')
 await lab.locator('.if-lab-inputs').scrollIntoViewIfNeeded()
 await page.screenshot({path:'output/playwright/inference-reader-flash-inputs.png',animations:'disabled'})
 await lab.locator('input[id$="-tokens"]').fill('64');await lab.locator('input[id$="-tile"]').fill('2')
 await page.setViewportSize({width:390,height:1000})
 check(await lab.locator('.if-stage-progress>button').count()===34,'Changed block size did not rebuild steps')
 await lab.locator('.if-stage-progress>button').last().click()
 check((await lab.locator('.if-metrics').innerText()).includes('64 token'),'Many-tile walk did not finish')
 check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Many tiles overflow mobile viewport')
 const ids='infra request tokens tensors metrics hardware gemm roofline cuda timing prefill-decode kv-cache attention-layout paging prefix-cache flashattention fusion precision quantization kv-quantization batching chunked-prefill scheduling speculation long-context parallelism communication moe pd-disaggregation routing streaming capacity benchmarking production troubleshooting vision-language realtime edge frameworks capstone'.split(' ')
 for(const id of ids){
  await page.goto(base+'?chapter='+id+'&level=beginner');await page.locator('[data-chapter='+id+']').waitFor()
  check(await page.locator('.if-reading-bridge p').count()>0,'Missing chapter connection '+id)
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Mobile overflow '+id)
  if(['infra','tensors','flashattention','communication'].includes(id)){
   await page.locator('.if-reading-bridge').scrollIntoViewIfNeeded();await page.screenshot({path:'output/playwright/inference-reader-'+id+'-mobile.png'})
  }
 }
 for(const id of ['lifecycle','metrics','roofline','kv-budget','attention-layout','paging','prefix-cache','attention-tiles','quantization','batching','chunked-prefill','fairness','speculation','tensor-parallel','moe-routing','pd-transfer','multimodal','slo-capacity']){
  await page.goto(base+'?mode=labs&lab='+id);lab=page.locator('[data-lab='+id+']');await lab.waitFor()
  check(await lab.locator('.if-lab-reading li').count()===3,'No specific operation route '+id)
  if(id==='quantization'){
   await lab.locator('.if-stage-progress>button').nth(2).click()
   check((await lab.locator('table thead').first().innerText()).includes('整数码 q'),'Quantization route promises absent integer codes')
   const row=await lab.locator('table tbody tr').first().locator('td').allTextContents()
   check(Number(row[2])===7&&Math.abs(Number(row[1])*Number(row[2])-Number(row[3]))<0.000051,'Quantization scale/code/reconstruction disagree')
   check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Quantization table overflows mobile document')
  }
  if(id==='tensor-parallel'){
   check((await lab.locator('.if-lab-reading').innerText()).includes('“通信”章节'),'Standalone ring destination is undefined')
   await page.getByRole('button',{name:'读懂集合通信的成本',exact:true}).click()
   await page.locator('[data-chapter=communication]').waitFor()
  }
  if(id==='batching'){
   const chart=await lab.locator('.if-lab-scene').innerText()
   check(chart.includes('X')&&chart.includes('Y'),'Pure-decode case still reuses A/B names')
   check(await lab.locator('label').filter({hasText:'Z 到达时刻'}).count()===1,'Arrival label disagrees with Z case')
  }
 }
 check(!errors.length,'Browser errors: '+errors.join('\n'))
 return {readNextChapters:5,chaptersConnected:40,definitionsBeforeGuides:21,lifecycleTimeline:times,oneTilePerClick:counts,firstTileInputs:merged.length,allLabRoutes:18,quantizationCodes:true,standaloneRingLink:true,mobileManyTiles:34,errors}
}
