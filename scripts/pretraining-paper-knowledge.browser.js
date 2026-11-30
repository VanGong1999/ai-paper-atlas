async(page)=>{
  const base='http://127.0.0.1:5190/topics/pretraining'
  const assert=(v,m)=>{if(!v)throw new Error(m)},errors=[];page.on('pageerror',e=>errors.push(e.message))
  const result={sourceCards:0,expandedSources:0,chapterSources:0,teams:0,responsiveCases:0,folding:false,search:false,sourcePage:false,officialReference:false,chapterNavigation:false,errors}
  await page.setViewportSize({width:1440,height:1000})
  await page.goto(base+'?mode=sources');await page.locator('.pt-source-list').waitFor()
  const cards=page.locator('.pt-source-list [data-paper-source]');assert(await cards.count()===131,'all sourceknowledge cards');result.sourceCards=await cards.count()
  for(let i=0;i<131;i++){
    const card=cards.nth(i),id=await card.getAttribute('data-paper-source')
    await card.locator(':scope>summary').click();await card.locator('.pt-paper-card-body').waitFor()
    assert(await card.locator('.pt-paper-detail').count()>=3,'source details '+id)
    assert(await card.locator('.pt-paper-takeaway').count()>=2,'source takeaways '+id)
    assert((await card.locator('.pt-paper-review-scope').innerText()).includes('复核范围'),'reviewscope '+id)
    await card.locator(':scope>summary').click();await page.waitForFunction(source=>!document.querySelector(`[data-paper-source="${source}"] .pt-paper-card-body`),id)
    result.expandedSources++
  }
  await page.getByLabel('搜索原始论文',{exact:true}).fill('Sigmoid Loss')
  const siglip=page.locator('[data-paper-source="siglip"]');await siglip.locator(':scope>summary').click();await siglip.locator('.pt-paper-card-body').waitFor()
  assert((await siglip.innerText()).includes('−10')||(await siglip.innerText()).includes('-10'),'actual SigLIPbias')
  await siglip.locator('.pt-source-button').first().click();await page.getByRole('dialog').waitFor()
  assert((await page.getByRole('dialog').locator('a').filter({hasText:'本地 PDF'}).first().getAttribute('href')).includes('#page='),'exactPDFpage');await page.keyboard.press('Escape');result.sourcePage=true
  await siglip.locator('.pt-paper-chapter-links a').first().click();await page.locator('.pt-lesson').waitFor();await page.waitForFunction(()=>document.activeElement===document.querySelector('.pt-lesson-heading h2'));result.chapterNavigation=true
  const ids=['overview','foundations','training-step','data','objectives','architecture','scaling','optimization','systems','evaluation','vision','bridges','native','audio','speech','video','omni','multimodal-recipes','recipes','practice'],reached=new Set()
  for(const chapter of ids){await page.goto(`${base}?mode=learn&chapter=${chapter}&level=engineering`);await page.locator('.pt-lesson').waitFor();for(const id of await page.locator('[data-paper-source]').evaluateAll(rows=>rows.map(r=>r.getAttribute('data-paper-source'))))reached.add(id)}
  result.chapterSources=reached.size;assert(reached.size===131,'originalcoursecoversallpapers '+reached.size)
  await page.goto(base+'?mode=learn&chapter=data&level=engineering');await page.locator('.pt-paper-knowledge').waitFor()
  const n=await page.locator('[data-paper-source]').count();assert(n>8,'chapterpapercollection')
  await page.getByRole('button',{name:'展开本组',exact:true}).click();await page.waitForFunction(count=>document.querySelectorAll('.pt-paper-knowledge [data-paper-source][open]').length===count,n)
  await page.getByRole('button',{name:'折叠本组',exact:true}).click();await page.waitForFunction(()=>document.querySelectorAll('.pt-paper-knowledge [data-paper-source][open]').length===0);result.folding=true
  await page.getByLabel('搜索论文细节与收获',{exact:true}).fill('DoReMi');assert(await page.locator('[data-paper-source="doremi"]').count()===1,'namesearch')
  await page.getByLabel('搜索论文细节与收获',{exact:true}).fill('__no_known_method__');assert(await page.locator('.pt-paper-knowledge .pt-empty').count()===1,'emptysearch')
  await page.getByLabel('搜索论文细节与收获',{exact:true}).fill('');await page.getByRole('checkbox',{name:'此前无独立提取记录',exact:true}).check();assert(await page.locator('[data-paper-source="fineweb"]').count()===1,'formercoveragefilter');result.search=true
  await page.goto(base+'?mode=engineering');await page.locator('.pt-paper-knowledge').waitFor()
  for(const team of ['deepseek','glm','minimax','kimi','qwen','bytedance','openai','google']){await page.getByLabel('工程阅读团队',{exact:true}).selectOption(team);await page.locator('.pt-dossier-heading').waitFor();assert(await page.locator('.pt-paper-knowledge [data-paper-source]').count()>0,'teamknowledge '+team);result.teams++}
  await page.getByRole('button',{name:'按问题跨团队读',exact:true}).click();assert(await page.locator('.pt-paper-knowledge [data-paper-source]').count()===131,'cross-teamknowledge')
  await page.goto(base+'?mode=sources');await page.getByLabel('下载状态',{exact:true}).selectOption('reference');assert(await page.locator('[data-paper-source]').count()===17,'officialcards')
  const ref=page.locator('[data-paper-source="deepseek-flashmla"]');await ref.locator(':scope>summary').click();await ref.locator('.pt-paper-card-body').waitFor();await ref.locator('.pt-source-button').first().click();await page.getByRole('dialog').waitFor()
  assert((await page.getByRole('dialog').innerText()).includes('官方'),'officialsourcepreserved');await page.keyboard.press('Escape');result.officialReference=true
  for(const width of [1440,1024,390]){
    await page.setViewportSize({width,height:width===390?844:1000})
    for(const path of ['?mode=learn&chapter=vision&level=engineering','?mode=engineering','?mode=sources']){
      await page.goto(base+path);await page.locator('[data-paper-source]').first().waitFor()
      const first=page.locator('[data-paper-source]').first();if(await first.getAttribute('open')===null){await first.locator(':scope>summary').click();await first.locator('.pt-paper-card-body').waitFor()}
      for(const theme of ['light','dark']){if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-toggle').click();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'root overflow '+width+'/'+path+'/'+theme);result.responsiveCases++}
    }
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'?mode=learn&chapter=data&level=engineering');await page.locator('[data-paper-source="doremi"]>summary').click();await page.locator('[data-paper-source="doremi"] .pt-paper-card-body').waitFor();await page.locator('[data-paper-source="doremi"]').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:'output/playwright/pretraining-paper-knowledge-desktop.png',animations:'disabled'})
  await page.setViewportSize({width:390,height:844});await page.locator('[data-paper-source="doremi"]').evaluate(el=>el.scrollIntoView({block:'start'}));await page.screenshot({path:'output/playwright/pretraining-paper-knowledge-mobile.png',animations:'disabled'})
  assert(errors.length===0,errors.join('\n'));return result
}
