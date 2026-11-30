async (page) => {
  const base='http://127.0.0.1:5190/topics/pretraining'
  const assert=(v,m)=>{if(!v)throw new Error(m)}
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  const result={chapters:0,integratedRecords:0,charts:0,metrics:0,responsiveCases:0,stageBoundaries:false,budgetDenominator:false,sourcePage:false,caseNavigation:false,errors}
  const ids=['overview','foundations','training-step','data','objectives','architecture','scaling','optimization','systems','evaluation','vision','bridges','native','audio','speech','video','omni','multimodal-recipes','recipes','practice']
  const recordIds=new Set()
  await page.setViewportSize({width:1440,height:1000})
  for(const id of ids){
    await page.goto(`${base}?mode=learn&chapter=${id}&level=engineering`);await page.locator('.pt-lesson').waitFor()
    assert(await page.locator('.pt-content-section').count()>=7,'missing enriched lesson '+id)
    assert(await page.locator('.pt-chapter-bridge').count()===1,'chapter reasoning bridge '+id)
    assert(await page.locator('.katex-error').count()===0,'formula '+id)
    for(const rid of await page.locator('[data-integrated-record]').evaluateAll(rows=>rows.map(r=>r.getAttribute('data-integrated-record'))))recordIds.add(rid)
    result.chapters++
  }
  result.integratedRecords=recordIds.size;assert(recordIds.size>=360,'lost records in original course '+recordIds.size)
  await page.goto(base+'?mode=engineering');await page.locator('.pt-integrated-charts').waitFor()
  for(const id of ['capacity','batch','m2-attention-pt','m2-design-pt','m2-attention-sft','bagel-mixture']){
    await page.getByLabel('横向比较问题',{exact:true}).selectOption(id)
    await page.locator(`[data-chart="${id}"]`).waitFor()
    const metrics=await page.getByLabel('横向比较指标',{exact:true}).locator('option').evaluateAll(os=>os.map(o=>o.value))
    for(const m of metrics){await page.getByLabel('横向比较指标',{exact:true}).selectOption(m);assert(await page.locator('.pt-chart-bar-row').count()>=2,'no chart data '+id+'/'+m);result.metrics++}
    result.charts++
  }
  await page.getByLabel('横向比较问题',{exact:true}).selectOption('batch')
  await page.locator('.pt-chart-original>summary').click()
  assert((await page.locator('.pt-chart-original thead').innerText()).includes('假设 100B token'),'default raw-table budget denominator')
  await page.getByLabel('横向比较指标',{exact:true}).selectOption('updates')
  const before=await page.locator('[data-chart="batch"] .pt-chart-bar-row').first().innerText()
  await page.getByLabel('恒定批量教学预算 B token',{exact:true}).fill('200')
  assert(before!==await page.locator('[data-chart="batch"] .pt-chart-bar-row').first().innerText(),'budget changes computation')
  await page.getByLabel('横向比较指标',{exact:true}).selectOption('batch')
  assert((await page.locator('.pt-chart-original thead').innerText()).includes('假设 200B token'),'retained budget denominator after metric switch');result.budgetDenominator=true
  await page.getByLabel('横向比较问题',{exact:true}).selectOption('capacity')
  await page.getByLabel('横向比较指标',{exact:true}).selectOption('total')
  const widthBefore=await page.locator('.pt-chart-track i').first().getAttribute('style')
  await page.getByRole('checkbox',{name:'对数刻度 log(1+x)',exact:true}).check()
  assert(widthBefore!==await page.locator('.pt-chart-track i').first().getAttribute('style'),'log scale changes geometry')
  await page.locator('.pt-chart-bar-row').first().click();await page.getByRole('dialog').waitFor()
  assert((await page.getByRole('dialog').locator('a').filter({hasText:'本地 PDF'}).first().getAttribute('href')).includes('#page='),'source PDF exact page');await page.keyboard.press('Escape');result.sourcePage=true
  assert(await page.locator('.pt-context-steps .evaluation').count()>=2,'evaluation windows separate')
  assert(await page.locator('.pt-context-steps .inference').count()>=1,'inference window separate')
  assert(await page.locator('.pt-module-matrix tbody tr').count()===4,'freeze matrix in default panorama');result.stageBoundaries=true
  await page.getByRole('button',{name:'按问题跨团队读',exact:true}).click()
  assert(await page.locator('[data-integrated-record]').count()===recordIds.size,'panorama preserves all cases')
  await page.getByLabel('章内工程案例团队',{exact:true}).selectOption('google');assert(await page.locator('[data-integrated-record]').count()>20,'team cases')
  await page.getByLabel('搜索章内工程案例',{exact:true}).fill('cosine');assert(await page.locator('[data-integrated-record]').count()>0,'case semantic query')
  await page.getByLabel('搜索章内工程案例',{exact:true}).fill('');await page.getByLabel('章内工程案例团队',{exact:true}).selectOption('all')
  await page.getByRole('checkbox',{name:'只看推导',exact:true}).check();assert(await page.locator('[data-integrated-record]').count()>=5,'derived examples')
  await page.getByRole('checkbox',{name:'只看推导',exact:true}).uncheck()
  await page.locator('.pt-domain-tabs button').filter({hasText:'精度与内核'}).click()
  const example=page.locator('[data-integrated-record]').first();assert(await example.count()===1,'domain cases')
  await example.locator('a').click();await page.locator('.pt-lesson').waitFor();assert(page.url().includes('chapter='),'case to principle route');await page.waitForFunction(()=>document.activeElement===document.querySelector('.pt-lesson-heading h2'));result.caseNavigation=true
  for(const width of [1440,1024,390]){
    await page.setViewportSize({width,height:900})
    for(const path of ['?mode=engineering','?mode=learn&chapter=architecture&level=engineering','?mode=learn&chapter=bridges&level=engineering','?mode=learn&chapter=systems&level=beginner']){
      await page.goto(base+path);await page.locator('.pt-page').waitFor()
      for(const theme of ['light','dark']){
        if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click()
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'root overflow '+width+'/'+path+'/'+theme)
        result.responsiveCases++
      }
    }
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'?mode=learn&chapter=architecture&level=engineering');await page.locator('.pt-integrated-charts').scrollIntoViewIfNeeded()
  await page.screenshot({path:'output/playwright/pretraining-integrated-course.png',animations:'disabled'})
  await page.goto(base+'?mode=engineering');await page.locator('.pt-integrated-charts').scrollIntoViewIfNeeded();await page.screenshot({path:'output/playwright/pretraining-integrated-engineering.png',animations:'disabled'})
  await page.setViewportSize({width:390,height:844});await page.goto(base+'?mode=learn&chapter=bridges&level=beginner');await page.locator('.pt-integrated-charts').scrollIntoViewIfNeeded();await page.screenshot({path:'output/playwright/pretraining-integrated-mobile.png',animations:'disabled'})
  assert(errors.length===0,errors.join('\n'));return result
}
