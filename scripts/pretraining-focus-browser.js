async (page) => {
  const base='http://127.0.0.1:5190/topics/pretraining'
  const assert=(v,m)=>{if(!v)throw new Error(m)}
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  const result={densityCases:0,teams:0,fullTextSearch:false,officialEvidence:false,errors}
  for(const width of [1440,1024,390]){
    await page.setViewportSize({width,height:width===390?844:1000})
    await page.goto(base)
    await page.locator('.pt-engineering').waitFor()
    for(const color of ['dark','light']){
      if(await page.locator('html').getAttribute('data-theme')!==color)await page.locator('.theme-toggle').click()
      const box=await page.locator('.pt-compact-hero').boundingBox()
      assert(box.height<(width===390?250:160),'compact header too tall '+JSON.stringify(box))
      const fit=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)
      assert(fit,'root overflow '+width+'/'+color)
      assert(await page.locator('.pt-overview-table tbody tr').count()===8,'eight-team overview')
      assert(await page.locator('.pt-organization-tabs>button').count()===8,'eight team tabs')
      await page.screenshot({path:`output/playwright/pretraining-focus-${width}-${color}.png`,animations:'disabled'})
      result.densityCases++
    }
  }
  await page.setViewportSize({width:1440,height:1000})
  for(let i=0;i<8;i++){
    const button=page.locator('.pt-organization-tabs>button').nth(i)
    await button.click()
    await page.waitForFunction(index=>document.querySelectorAll('.pt-organization-tabs>button')[index]?.getAttribute('aria-pressed')==='true',i)
    assert(await page.locator('.pt-engineering-card').count()>=8,'missing full team dossier '+i)
    assert(await page.locator('.pt-stage-table tbody tr').count()>=3,'missing training stages '+i)
    assert(await page.locator('.pt-disclosures tbody tr').count()>=6,'missing disclosure scope '+i)
    result.teams++
  }
  await page.getByLabel('工程阅读团队').selectOption('deepseek')
  await page.locator('.pt-dossier-heading h2').waitFor()
  await page.getByRole('button',{name:'按问题跨团队读',exact:true}).click()
  await page.locator('.pt-domain-tabs button').filter({hasText:'精度与内核'}).click()
  assert(await page.locator('.pt-engineering-card').count()>3,'cross-team precision comparison')
  await page.getByLabel('搜索工程细节').fill('FP8')
  assert(await page.locator('.pt-engineering-card').count()>0,'engineering fulltext filter')
  await page.getByLabel('搜索工程细节').fill('')
  await page.getByLabel('工程阅读团队').selectOption('deepseek')
  await page.locator('.pt-domain-tabs button').filter({hasText:'全部问题'}).click()
  await page.locator('.pt-original-search>summary').click()
  await page.waitForFunction(()=>document.querySelector('[aria-label="原文检索范围"]')?.options.length>20)
  await page.getByLabel('原文检索范围').selectOption('deepseek-v3')
  await page.getByLabel('检索原文工程细节').fill('FP8')
  await page.locator('.pt-original-hits article').first().waitFor()
  assert((await page.locator('.pt-original-hits article').first().innerText()).toLowerCase().includes('fp8'),'original evidence snippet')
  await page.locator('.pt-original-hits .pt-source-button').first().click()
  await page.getByRole('dialog').waitFor()
  const href=await page.getByRole('dialog').locator('a').filter({hasText:'本地 PDF'}).first().getAttribute('href')
  assert(href.includes('#page='),'original PDF page anchor')
  await page.keyboard.press('Escape');result.fullTextSearch=true
  await page.locator('.pt-engineering-budget>summary').click()
  const before=await page.locator('.pt-budget-grid strong').first().innerText()
  await page.getByRole('slider',{name:'GPU 数',exact:true}).fill('1024')
  assert(await page.locator('.pt-budget-grid strong').first().innerText()!==before,'engineering compute formula')
  await page.goto(base+'?mode=compare')
  await page.getByLabel('筛选团队').selectOption('glm')
  assert(await page.locator('.pt-model-card').count()>=5,'GLM variants in comparator')
  assert(await page.locator('.pt-model-grid').evaluate(el=>el.getBoundingClientRect().height<=332),'compact bounded model list')
  await page.goto(base+'?mode=sources')
  await page.getByLabel('下载状态').selectOption('reference')
  assert(await page.locator('.pt-source-list article').count()>5,'official references distinguished')
  await page.locator('.pt-source-list .pt-text-button').first().click()
  await page.getByRole('dialog').waitFor()
  assert(!(await page.getByRole('dialog').innerText()).includes('资料状态：reference'),'reference label readable')
  await page.keyboard.press('Escape');result.officialEvidence=true
  await page.goto(base+'?mode=learn&chapter=systems&level=engineering')
  const typography=await page.locator('.pt-content-section>p').first().evaluate(el=>({size:getComputedStyle(el).fontSize,columns:getComputedStyle(el.closest('.pt-lesson-sections')).gridTemplateColumns}))
  assert(typography.size==='12px','compact paragraph size '+JSON.stringify(typography))
  assert(typography.columns.split(' ').length===2,'compact two-column deep reader')
  await page.getByRole('button',{name:'标准',exact:true}).click()
  assert(await page.locator('.pt-page.pt-density-standard').count()===1,'standard density switch')
  assert(errors.length===0,errors.join('\n'))
  return result
}
