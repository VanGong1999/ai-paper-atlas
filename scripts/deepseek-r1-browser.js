async (page) => {
  const assert=(value,message)=>{if(!value)throw new Error(message)}
  const base='http://127.0.0.1:5184/papers/deepseek-r1'
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  await page.setViewportSize({width:1440,height:900})
  await page.goto(base)
  await page.locator('.r1-reader').waitFor()
  const chapters=['overview','zero','grpo','rewards','evolution','pipeline','cold','sampling','all-rl','distill','eval','small-eval','failed','limits','archive']
  for(const chapter of chapters){
    await page.goto(`${base}?chapter=${chapter}`)
    await page.locator('.r1-main-scroll').waitFor()
    assert(await page.locator('.r1-nav>button.active').count()===1,'Active chapter '+chapter)
    assert(await page.locator('.r1-main-scroll').innerText(),'Nonempty chapter '+chapter)
  }
  await page.goto(`${base}?chapter=distill`)
  assert(await page.getByLabel('R1 原始表格').inputValue()==='5','Distillation lesson starts at Table 5')
  await page.locator('.r1-nav>button').filter({hasText:'蒸馏模型与小模型 RL 对照'}).click()
  await page.locator('.r1-compact-heading b').filter({hasText:'蒸馏模型与小模型 RL 对照'}).waitFor()
  assert(await page.getByLabel('R1 原始表格').inputValue()==='6','Navigating lessons resets to Table 6')
  await page.goto(`${base}?chapter=grpo`)
  const before=await page.locator('.r1-objective strong').innerText()
  await page.getByLabel('回答 1 奖励',{exact:true}).fill('0')
  assert(before!==await page.locator('.r1-objective strong').innerText(),'Rewards recompute objective')
  await page.getByLabel('GRPO 裁剪 epsilon',{exact:true}).fill('0.05')
  assert((await page.locator('.r1-grpo-controls').innerText()).includes('0.05'),'Epsilon interaction')
  await page.locator('.r1-grpo-summary>button').first().hover()
  const help=page.locator('.concept-help-card');await help.waitFor()
  assert((await help.innerText()).includes('一步步怎样计算'),'Layered hover help')
  await page.locator('.r1-grpo-summary>button').first().click()
  assert(await help.getAttribute('role')==='dialog','Click pins help')
  await page.keyboard.press('Escape')
  assert(await help.count()===0,'Esc closes help')
  await page.getByRole('button',{name:'重置教学输入'}).click()
  assert(await page.getByLabel('回答 1 奖励',{exact:true}).inputValue()==='1','Reset restores reward')
  await page.getByRole('button',{name:'公式索引'}).click()
  await page.locator('.r1-formulas>section').first().waitFor()
  assert(await page.locator('.r1-formulas>section').count()===3,'Three original numbered formulas')
  assert(await page.locator('.katex-error').count()===0,'Formulas render')
  await page.getByRole('button',{name:'原始表格'}).click()
  await page.locator('.r1-evidence').waitFor()
  for(let number=1;number<=6;number++){
    await page.getByLabel('R1 原始表格').selectOption(String(number))
    assert(await page.locator('.r1-table-scroll tbody tr').count()>0,'Original table '+number)
    if(number===1||number===3){
      const original=page.locator('.r1-original-table img')
      await original.scrollIntoViewIfNeeded()
      await original.waitFor()
      assert(await original.evaluate(el=>el.complete&&el.naturalWidth>0),'Complete original Table '+number+' page image')
    }
  }
  await page.getByLabel('R1 原始表格').selectOption('4')
  assert(await page.locator('.r1-table-scroll tbody tr').count()===24,'Complete Table4 configuration and benchmark rows')
  await page.getByLabel('搜索 R1 表格').fill('DeepSeek-R1')
  assert(await page.locator('.r1-data-bars>div').count()===1,'Chart follows model filter')
  await page.getByLabel('搜索 R1 表格').fill('')
  await page.getByRole('button',{name:'论文原文'}).click()
  await page.locator('.source-archive').waitFor()
  assert(await page.getByLabel('DeepSeek-R1 v1 原文页码').locator('option').count()===22,'22 original pages')
  await page.getByLabel('DeepSeek-R1 v1 原文页码').selectOption('22')
  const image=page.locator('.source-archive img');await image.waitFor()
  assert(await image.evaluate(el=>el.complete&&el.naturalWidth>0),'Last page image available')
  const pdf=await page.request.get('http://127.0.0.1:5184/article/deepseek/2501.12948v1.pdf')
  assert(pdf.ok()&&pdf.headers()['content-type'].includes('application/pdf'),'v1 PDF available')
  for(const width of [1440,715,390]){
    await page.setViewportSize({width,height:width===715?716:width===390?844:900})
    await page.goto(`${base}?chapter=grpo`)
    for(const color of ['light','dark']){
      if(await page.locator('html').getAttribute('data-theme')!==color)await page.locator('.theme-toggle').click()
      const dims=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}))
      assert(dims.scroll<=dims.viewport+1,`No root overflow ${width}/${color}: ${JSON.stringify(dims)}`)
      await page.screenshot({path:`output/playwright/deepseek-r1-${width}-${color}.png`,animations:'disabled'})
    }
  }
  await page.setViewportSize({width:390,height:844})
  assert(await page.locator('.r1-inline-notes').isVisible(),'Detailed explanation visible on mobile')
  await page.locator('.r1-inline-notes .r1-mark').click()
  assert((await page.locator('.r1-inline-notes .r1-mark').innerText()).includes('已掌握'),'Mobile mark-as-read works')
  await page.getByRole('button',{name:'目录',exact:true}).click()
  assert(await page.locator('.r1-nav').isVisible(),'Mobile menu opens')
  assert(errors.length===0,'Page errors: '+errors.join(';'))
  return {chapters:chapters.length,formulas:3,tables:6,sourcePages:22,themeViewportCases:6,errors}
}
