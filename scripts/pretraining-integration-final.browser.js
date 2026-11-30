async(page)=>{
  const assert=(x,m)=>{if(!x)throw new Error(m)},errors=[];page.on('pageerror',e=>errors.push(e.message))
  const result={responsiveCases:0,gaps:false,smallType:false,originalPageCases:0,errors}
  const base='http://127.0.0.1:5190/topics/pretraining'
  for(const width of [1440,1024,390]){
    await page.setViewportSize({width,height:width===390?844:1000})
    await page.goto(base+'?mode=learn&chapter=architecture&level=engineering');await page.locator('.pt-integrated-charts').waitFor()
    for(const theme of ['light','dark']){
      if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click()
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+width+'/'+theme)
      const label=await page.locator('.pt-chart-controls label').first().evaluate(el=>({whiteSpace:getComputedStyle(el).whiteSpace,width:el.clientWidth,scroll:el.scrollWidth}))
      assert(label.whiteSpace==='nowrap'&&label.scroll<=label.width+1,'chart labels wrap/overflow '+JSON.stringify(label))
      await page.locator('.pt-integrated-charts').scrollIntoViewIfNeeded();await page.screenshot({path:`output/playwright/pretraining-integration-final-${width}-${theme}.png`,animations:'disabled'});result.responsiveCases++
    }
  }
  await page.setViewportSize({width:1440,height:1000})
  const size=await page.locator('.pt-chart-explanation p').first().evaluate(el=>getComputedStyle(el).fontSize);assert(size==='12px','dense type');result.smallType=true
  await page.getByRole('button',{name:'标准',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.pt-page')?.classList.contains('pt-density-standard')&&getComputedStyle(document.querySelector('.pt-chart-explanation p')).fontSize==='14px');assert(await page.locator('.pt-chart-explanation p').first().evaluate(el=>getComputedStyle(el).fontSize)==='14px','standard typography')
  await page.getByRole('button',{name:'紧凑',exact:true}).click()
  await page.goto(base+'?mode=learn&chapter=vision&level=engineering');await page.locator('.pt-integrated-gaps').waitFor()
  await page.locator('.pt-integrated-gaps>summary').click();assert(await page.locator('.pt-integrated-gaps article').count()>0,'remaining source gaps')
  await page.locator('.pt-integrated-gaps .pt-source-button').first().click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');result.gaps=true
  await page.goto(base+'?mode=extraction');await page.locator('[data-extraction]').first().waitFor();assert(await page.locator('[data-extraction]').count()>=364,'ledger remains available')
  for(const path of ['?mode=engineering','?mode=learn&chapter=overview','?mode=compare','?mode=labs']){await page.goto(base+path);await page.locator('.pt-page').waitFor();result.originalPageCases++}
  assert(errors.length===0,errors.join('\n'));return result
}
