async (page) => {
 const base='http://127.0.0.1:5190/topics/inference',fail=[]
 await page.setViewportSize({width:1440,height:1000})
 await page.goto(base+'?chapter=infra&level=engineering')
 await page.locator('.if-lesson-heading h2').waitFor()
 for(const selector of ['.if-example li','.if-review li','.if-explanation p','.if-quiz-options button','.if-question p']){
  const values=await page.locator(selector).evaluateAll(els=>els.map(el=>parseFloat(getComputedStyle(el).fontSize)))
  if(!values.length||values.some(n=>n<16))fail.push(selector+' body below16px: '+JSON.stringify(values))
 }
 await page.locator('.if-exposition .if-evidence-button').first().click()
 const paper=page.getByRole('dialog').getByRole('link',{name:'阅读已归档 PDF'}).first()
 if(!(await paper.getAttribute('href')).includes('#page='))fail.push('Course citation lacks verified physical page')
 await page.keyboard.press('Escape')
 await page.goto(base+'?mode=labs&lab=lifecycle')
 const accessible=await page.locator('.if-timeline').ariaSnapshot()
 const label=await page.locator('.if-timeline-row>span').first().innerText()
 if(!accessible.includes(label))fail.push('Timeline stage unavailable in accessibility tree: '+label)
 await page.goto(base+'?mode=reference')
 const defs=await page.locator('.if-glossary dd').evaluateAll(els=>els.map(el=>parseFloat(getComputedStyle(el).fontSize)))
 if(defs.some(n=>n<16))fail.push('Glossary reading body below16px')
 await page.goto(base+'?mode=sources')
 await page.getByRole('searchbox',{name:'搜索论文和原文'}).fill('attention')
 await page.getByRole('button',{name:'检索原文',exact:true}).click()
 await page.waitForFunction(()=>document.querySelectorAll('.if-text-hit').length>0,{},{timeout:60000})
 const card=page.locator('.if-source-card').filter({has:page.getByRole('heading',{name:'Efficient Memory Management for Large Language Model Serving with PagedAttention',exact:true})})
 const expected=(await (await page.request.get('http://127.0.0.1:5190/article/inference/text-index/vllm.json')).json()).pages.filter(p=>p.text.toLowerCase().includes('attention')).length
 if(await card.locator('.if-text-hit').count()<expected){
  const expand=card.getByRole('button',{name:/显示其余/})
  if(await expand.count()){await expand.click();if(await card.locator('.if-text-hit').count()!==expected)fail.push('Cannot reveal all '+expected+' matching pages')}
  else fail.push('Search hides pages after first4, expected '+expected)
 }
 if(fail.length)throw new Error(fail.join('\n'))
 return {readingFont:16,timelineAccessible:true,allMatchingPages:expected}
}
