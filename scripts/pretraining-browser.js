async (page) => {
  const base='http://127.0.0.1:5190'
  const assert=(value,message)=>{if(!value)throw new Error(message)}
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  const result={responsiveCases:0,chapters:0,labs:0,errors}
  const theme=async value=>{if(await page.locator('html').getAttribute('data-theme')!==value)await page.locator('.theme-toggle').click()}
  const fit=async label=>{const d=await page.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth}));assert(d.width<=d.viewport+1,`${label}: overflow ${JSON.stringify(d)}`)}
  for(const width of [1440,1024,390]){
    await page.setViewportSize({width,height:900})
    for(const mode of ['engineering','learn','compare','extraction','labs','checklist','sources']){
      await page.goto(`${base}/topics/pretraining?mode=${mode}`)
      await page.locator('.pt-page').waitFor()
      for(const color of ['dark','light']){
        await theme(color);await fit(`${width}/${mode}/${color}`)
        assert(await page.locator('.katex-error').count()===0,`formula error ${mode}`)
        if(width!==1024&&(mode==='learn'||mode==='labs'||mode==='compare'))await page.screenshot({path:`output/playwright/pretraining-${mode}-${width}-${color}.png`,animations:'disabled'})
        result.responsiveCases++
      }
    }
  }
  await page.setViewportSize({width:1440,height:1000})
  const chapters=['overview','foundations','training-step','data','objectives','architecture','scaling','optimization','systems','evaluation','vision','bridges','native','audio','speech','video','omni','multimodal-recipes','recipes','practice']
  for(const chapter of chapters){
    await page.goto(`${base}/topics/pretraining?chapter=${chapter}&level=engineering`)
    await page.locator('.pt-lesson').waitFor()
    assert(await page.locator('.pt-content-section').count()>=5,`chapter sections ${chapter}`)
    assert(await page.locator('.katex-error').count()===0,`chapter formula ${chapter}`)
    await fit(chapter);result.chapters++
  }
  await page.goto(`${base}/topics/pretraining?chapter=overview`)
  await page.locator('.pt-quiz button').first().click()
  assert(await page.locator('.pt-quiz-feedback').count()===1,'quiz feedback')
  const wasDone=await page.locator('.pt-completion').getAttribute('aria-pressed')==='true'
  await page.locator('.pt-completion').click()
  await page.waitForFunction(expected=>document.querySelector('.pt-completion')?.getAttribute('aria-pressed')===String(expected),!wasDone)
  await page.reload();await page.locator('.pt-completion').waitFor()
  assert(await page.locator('.pt-completion').getAttribute('aria-pressed')===String(!wasDone),'progress persists')
  await page.locator('.pt-reader-toolbar .pt-source-button').click()
  await page.getByRole('dialog').waitFor()
  assert(await page.getByRole('dialog').getAttribute('aria-modal')==='true','source modal')
  const pdf=page.getByRole('dialog').locator('a').filter({hasText:'本地 PDF'}).first()
  const pdfHref=await pdf.getAttribute('href');assert(pdfHref?.includes('/article/'),'local PDF link')
  await page.keyboard.press('Tab')
  assert(await page.getByRole('dialog').evaluate(el=>el.contains(document.activeElement)),'modal focus trap')
  await page.keyboard.press('Escape');assert(await page.getByRole('dialog').count()===0,'escape close')
  await page.goto(`${base}/topics/pretraining?mode=compare`)
  const checks=page.locator('.pt-model-card input')
  for(let i=0;i<4;i++){
    await checks.nth(i).click()
    await page.waitForFunction(index=>document.querySelectorAll('.pt-model-card input')[index]?.checked,i)
  }
  assert(await checks.nth(4).isDisabled(),'max four models')
  assert(await page.locator('.pt-comparison-table thead th').count()===5,'four model columns')
  const download=page.waitForEvent('download');await page.getByRole('button',{name:'导出已选数据 ↓'}).click()
  const exported=await download;assert(exported.suggestedFilename().endsWith('.csv'),'CSV download')
  await exported.saveAs('output/playwright/pretraining-recipes.csv')
  await page.getByRole('button',{name:'工程与成本',exact:true}).click()
  assert(await page.locator('.pt-comparison-table tbody tr').count()===7,'engineering fields')
  await page.goto(`${base}/topics/pretraining?mode=labs`)
  await page.locator('.pt-lab').waitFor()
  const before=await page.locator('.pt-lab-canvas').innerText()
  await page.getByRole('button',{name:'更新 logits 一步 ↗'}).click()
  assert(before!==await page.locator('.pt-lab-canvas').innerText(),'logit update changes real loss')
  for(let i=0;i<8;i++){
    await page.locator('.pt-lab-tabs button').nth(i).click()
    const slider=page.locator('.pt-lab-controls input[type=range]').first()
    if(await slider.count()){
      const old=await page.locator('.pt-lab-canvas').innerText()
      await slider.focus();await page.keyboard.press('ArrowRight')
      const after=await page.locator('.pt-lab-canvas').innerText()
      assert(old!==after||i===7,`lab computation ${i}`)
    }else{
      await page.getByLabel('选择教学训练阶段').selectOption('joint')
      assert(await page.locator('.pt-module-flow .training').count()===3,'joint update modules')
    }
    await fit(`lab ${i}`);result.labs++
  }
  await page.goto(`${base}/topics/pretraining?mode=sources`)
  await page.getByLabel('论文分类').selectOption('vision')
  assert(await page.locator('.pt-source-list article').count()>=10,'source classification')
  await page.getByLabel('搜索原始论文').fill('SigLIP')
  assert(await page.locator('.pt-source-list article').count()===2,'source search')
  await page.setViewportSize({width:390,height:844})
  await page.goto(`${base}/topics/pretraining?chapter=video&level=engineering`)
  await page.getByRole('button',{name:/学习目录/}).click()
  assert(await page.locator('.pt-course-nav').isVisible(),'touch chapter menu')
  await page.emulateMedia({reducedMotion:'reduce'});await fit('reduced motion')
  for(const route of ['/','/library','/papers/attention','/papers/pagedattention','/papers/distillation','/papers/react','/papers/deepseek-moe','/papers/deepseek-v2','/papers/deepseek-r1']){
    await page.goto(base+route);await page.locator('.topbar').waitFor();await fit(`regression ${route}`)
  }
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}}))
  await page.goto(`${base}/topics/pretraining?mode=invalid&chapter=invalid&level=invalid`)
  await page.locator('.pt-storage-notice').waitFor()
  assert(await page.locator('.pt-lesson-heading h2').innerText()==='预训练在训练什么','invalid URL fallback')
  assert(errors.length===0,errors.join('\n'))
  return result
}
