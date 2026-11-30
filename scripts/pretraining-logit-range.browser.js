async (page) => {
  await page.goto('http://127.0.0.1:5190/topics/pretraining?mode=labs')
  const slider=page.getByRole('slider',{name:'logit · 睡觉',exact:true})
  await slider.focus();await page.keyboard.press('End')
  for(let i=0;i<30;i++)await page.getByRole('button',{name:'更新 logits 一步 ↗'}).click()
  const shown=Number(await slider.locator('..').locator('output').innerText())
  const max=Number(await slider.getAttribute('max')),value=Number(await slider.inputValue())
  if(shown>max+.005||Math.abs(shown-value)>.005)throw new Error(JSON.stringify({shown,max,value}))
  return {shown,max,value}
}
