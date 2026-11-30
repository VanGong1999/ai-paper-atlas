async(page)=>{
  const expected=__REMAINING_EXPECTATIONS__
  const base='http://127.0.0.1:5190/topics/pretraining',errors=[]
  const assert=(v,m)=>{if(!v)throw Error(m)}
  page.on('pageerror',e=>errors.push(e.message))
  const result={papers:0,newDetails:0,unitDecisions:0,charts:0,metrics:0,currentOnly:false,oldRoundRetained:false,sourcePage:false,responsiveCases:0,lessonSections:0,errors}
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'?mode=sources');await page.locator('.pt-source-list').waitFor()
  const ids=new Set()
  for(const paper of expected.papers){
    const card=page.locator(`[data-paper-source="${paper.id}"]`)
    await card.locator(':scope>summary').click();await card.locator('.pt-paper-card-body').waitFor()
    const added=await card.locator('[data-current-appendix]').evaluateAll(rows=>rows.map(r=>r.getAttribute('data-current-appendix')))
    assert(added.length===paper.details,'new detail count '+paper.id);added.forEach(id=>{assert(!ids.has(id),'duplicate detail '+id);ids.add(id)})
    await card.locator('.pt-appendix-review>summary').click()
    const units=await card.locator('[data-appendix-unit]').count();assert(units===paper.units,'unit count '+paper.id);result.unitDecisions+=units
    await card.locator(':scope>summary').click();result.papers++
  }
  result.newDetails=ids.size;assert(ids.size===expected.details,'all new details rendered')
  const old=page.locator('[data-paper-source="deepseek-moe"]');await old.locator(':scope>summary').click();await old.locator('.pt-paper-card-body').waitFor();assert(await old.locator('[data-appendix-detail]').count()>0,'old delta retained');assert(await old.locator('[data-current-appendix]').count()===0,'old not relabelled current');assert((await old.locator('.pt-appendix-detail-label').first().textContent()).includes('首轮'),'old label');result.oldRoundRetained=true
  await page.goto(base+'?mode=engineering');await page.locator('.pt-paper-knowledge').waitFor();await page.getByRole('button',{name:'按问题跨团队读',exact:true}).click()
  await page.getByRole('checkbox',{name:'只看本轮附录补充',exact:true}).check()
  assert(await page.locator('.pt-paper-knowledge [data-paper-source]').count()===expected.papers.filter(p=>p.details>0).length,'current source filter')
  await page.getByRole('button',{name:'展开本组',exact:true}).click()
  await page.waitForFunction(count=>document.querySelectorAll('.pt-paper-knowledge [data-current-appendix]').length===count,expected.details)
  assert(await page.locator('.pt-paper-knowledge .pt-paper-detail').count()===expected.details,'old details excluded from current filter');result.currentOnly=true
  await page.locator('.pt-appendix-review>summary').first().click();await page.locator('.pt-appendix-review .pt-source-button').first().click();await page.getByRole('dialog').waitFor()
  assert((await page.getByRole('dialog').locator('a').filter({hasText:'本地 PDF'}).first().getAttribute('href')).includes('#page='),'page evidence link');await page.keyboard.press('Escape');result.sourcePage=true
  await page.getByRole('button',{name:'折叠本组',exact:true}).click()
  const charts=await page.getByLabel('横向比较问题',{exact:true}).locator('option').evaluateAll(os=>os.map(o=>o.value).filter(v=>v.startsWith('appendix-remaining-')))
  assert(charts.length===expected.charts,'new chart count')
  for(const id of charts){await page.getByLabel('横向比较问题',{exact:true}).selectOption(id);await page.locator(`[data-chart="${id}"]`).waitFor();assert(await page.locator('.pt-experiment-conditions>div').count()===4,'experiment conditions '+id);const metrics=await page.getByLabel('横向比较指标',{exact:true}).locator('option').evaluateAll(os=>os.map(o=>o.value));for(const metric of metrics){await page.getByLabel('横向比较指标',{exact:true}).selectOption(metric);const labels=await page.locator('.pt-chart-bar-row>strong').allTextContents();assert(labels.length>=2&&labels.every(s=>s&&!/NaN|Infinity/.test(s)),'metric '+id+'/'+metric);result.metrics++}result.charts++}
  assert(result.metrics===expected.metrics,'all metrics visited')
  for(const width of [1440,1024,390]){await page.setViewportSize({width,height:width===390?844:1000});for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'root overflow '+width+'/'+theme);result.responsiveCases++}}
  await page.setViewportSize({width:1440,height:1000})
  for(const [chapter,titles] of Object.entries(expected.lessons)){await page.goto(base+'?mode=learn&chapter='+chapter+'&level=engineering');await page.locator('.pt-lesson').waitFor();const rendered=await page.locator('[data-current-appendix-lesson]').evaluateAll(ss=>ss.map(s=>s.getAttribute('data-current-appendix-lesson')));assert(titles.every(t=>rendered.includes(t)),'new lesson sections '+chapter);result.lessonSections+=titles.length}
  await page.goto(base+'?mode=learn&chapter='+expected.screenshotChapter+'&level=engineering');await page.locator('[data-current-appendix-lesson]').first().scrollIntoViewIfNeeded()
  const font=await page.locator('[data-current-appendix-lesson] p').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));assert(font<=13,'compact paragraph font')
  await page.screenshot({path:'output/playwright/pretraining-remaining-course.png',animations:'disabled'})
  await page.setViewportSize({width:390,height:844});await page.locator('[data-current-appendix-lesson]').first().scrollIntoViewIfNeeded();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile lesson overflow');await page.screenshot({path:'output/playwright/pretraining-remaining-mobile.png',animations:'disabled'})
  assert(errors.length===0,errors.join('\n'));return result
}
