async (page) => {
  const assert=(v,m)=>{if(!v)throw new Error(m)}
  const base='http://127.0.0.1:5190/topics/pretraining?mode=extraction'
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  const result={responsiveCases:0,teams:0,noveltyKinds:0,sourcePage:false,csv:false,errors}
  await page.goto(base);await page.locator('.pt-extraction-table tbody tr').first().waitFor()
  const total=await page.locator('[data-extraction]').count();assert(total>=200,'all extracted records')
  for(const width of [1440,1024,390]){
    await page.setViewportSize({width,height:900})
    for(const theme of ['light','dark']){
      if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click()
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'root overflow '+width+'/'+theme)
      await page.screenshot({path:`output/playwright/pretraining-extraction-${width}-${theme}.png`,animations:'disabled'});result.responsiveCases++
    }
  }
  await page.setViewportSize({width:1440,height:1000})
  for(const team of ['deepseek','glm','minimax','kimi','qwen','bytedance','openai','google']){
    await page.getByLabel('补提取团队',{exact:true}).selectOption(team)
    assert(await page.locator('[data-extraction]').count()>0,'no records '+team);result.teams++
  }
  await page.getByLabel('补提取团队',{exact:true}).selectOption('all')
  for(const kind of ['new','expanded','structured','corrected']){
    await page.getByLabel('已有覆盖分类',{exact:true}).selectOption(kind)
    assert(await page.locator('[data-extraction]').count()>0,'no novelty '+kind);result.noveltyKinds++
  }
  await page.getByLabel('已有覆盖分类',{exact:true}).selectOption('all')
  await page.getByLabel('搜索补提取细节',{exact:true}).fill('GPT-3')
  const count=await page.locator('[data-extraction]').count();assert(count>0&&count<total,'model query')
  await page.locator('[data-extraction] .pt-source-button').first().click();await page.getByRole('dialog').waitFor()
  const href=await page.getByRole('dialog').locator('a').filter({hasText:'本地 PDF'}).first().getAttribute('href')
  assert(href.includes('#page='),'page link');await page.keyboard.press('Escape');result.sourcePage=true
  const download=page.waitForEvent('download');await page.getByRole('button',{name:'导出当前明细 ↓',exact:true}).click()
  const artifact=await download;assert(artifact.suggestedFilename()==='pretraining-supplemental-extractions.csv','filename')
  await artifact.saveAs('output/playwright/pretraining-extractions-gpt3.csv');result.csv=true
  await page.getByLabel('搜索补提取细节',{exact:true}).fill('')
  await page.getByText('哪些比较字段被补齐或更新？',{exact:false}).click()
  assert(await page.locator('.pt-extraction-diff article').count()>10,'comparison patch evidence')
  await page.locator('.pt-extraction-audit>summary').click()
  assert(await page.locator('.pt-extraction-audit article').count()>20,'actual source coverage')
  await page.getByLabel('搜索补提取细节',{exact:true}).fill('___no_matching_fact___')
  assert(await page.locator('[data-extraction]').count()===0&&await page.locator('.pt-empty').isVisible(),'empty query')
  await page.getByLabel('搜索补提取细节',{exact:true}).fill('')
  assert(errors.length===0,errors.join('\n'));return {...result,total,gpt3ExportRows:count}
}
