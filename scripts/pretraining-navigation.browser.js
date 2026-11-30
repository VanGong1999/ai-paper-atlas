async (page) => {
  const base='http://127.0.0.1:5190/topics/pretraining'
  await page.setViewportSize({width:390,height:844})
  await page.goto(base+'?chapter=overview&level=engineering')
  await page.locator('.pt-lesson-footer').scrollIntoViewIfNeeded()
  await page.getByRole('button',{name:'下一章 →',exact:true}).click()
  await page.waitForURL('**chapter=foundations**')
  const heading=page.locator('.pt-lesson-heading h2')
  await heading.waitFor()
  await page.waitForFunction(()=>document.activeElement===document.querySelector('.pt-lesson-heading h2'),{timeout:2000})
  const box=await heading.boundingBox()
  if(!box||box.y<110||box.y>700)throw new Error('Chapter heading is outside reader viewport: '+JSON.stringify(box))
  return {chapter:await heading.innerText(),headingY:box.y,focused:true}
}
