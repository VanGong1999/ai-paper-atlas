async (page) => {
  const base='http://127.0.0.1:5190/topics/pretraining'
  const assert=(v,m)=>{if(!v)throw new Error(m)}
  for(const [org,label,title] of [['openai','gpt-oss §2','gpt-oss'],['kimi','Kimi K2 §2','Kimi K2'],['google','Gemma 2','Gemma']]){
    await page.goto(base+'?mode=engineering&org='+org)
    await page.locator('.pt-dossier-reading button').filter({hasText:label}).click()
    await page.getByRole('dialog').waitFor()
    const headings=await page.getByRole('dialog').locator('.pt-evidence-item h3').allTextContents()
    assert(headings.length>0&&headings.every(h=>h.toLowerCase().includes(title.toLowerCase())),`wrong reading source ${org}: ${headings}`)
    if(org==='google')assert(headings.length===2,'Gemma pair references')
    await page.keyboard.press('Escape')
  }
  await page.goto(base)
  const expected=[]
  for(const team of ['Google','OpenAI']){
    const select=page.getByLabel(team+' 代表版本')
    await select.selectOption({index:1});expected.push(await select.inputValue())
    await page.getByRole('checkbox',{name:'选择对比团队 '+team,exact:true}).check()
  }
  await page.getByRole('button',{name:/对比已勾选的 2 个团队/}).click()
  await page.locator('.pt-comparison-table').waitFor()
  const selected=new URL(page.url()).searchParams.get('models').split(',')
  assert(expected.every(id=>selected.includes(id))&&selected.length===2,'matrix ignores explicit team selection')
  await page.goto(base+'?mode=compare&models=focus-minimax-m1-40k,focus-minimax-m1-80k')
  await page.locator('.pt-param-scale').waitFor()
  assert(await page.locator('.pt-param-row').count()===2,'disclosed M1 scales missing')
  assert((await page.locator('.pt-param-scale').innerText()).includes('456'),'reported scale absent')
  await page.goto(base+'?mode=engineering&org=deepseek')
  await page.locator('.pt-original-search>summary').click()
  await page.waitForFunction(()=>document.querySelector('[aria-label="原文检索范围"]')?.options.length>30)
  await page.getByLabel('原文检索范围').selectOption('deepseek-v3')
  const search=page.getByLabel('检索原文工程细节')
  await search.fill('FP8');await page.locator('.pt-original-hits article').first().waitFor()
  await search.fill('zzzz-unmatched-phrase')
  assert(await page.locator('.pt-original-hits article').count()===0,'stale hits remain clickable after query change')
  return {readingPaths:3,explicitMatrixSelection:true,parameterScales:2,staleSearchResults:false}
}
