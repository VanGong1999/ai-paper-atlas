async (page) => {
  await page.goto('http://127.0.0.1:5190/topics/inference?mode=labs&lab=lifecycle')
  const lab=page.locator('[data-lab="lifecycle"]')
  await lab.getByRole('combobox',{name:'播放速度'}).selectOption('500')
  await lab.getByRole('button',{name:'播放推演',exact:true}).click()
  await page.waitForFunction(()=>document.querySelector('.if-current-step>span')?.textContent==='阶段 5 / 5')
  const pause=lab.getByRole('button',{name:'暂停',exact:true})
  if(await pause.count())await pause.click()
  const state=await lab.locator('.if-current-step>span').innerText()
  if(state!=='阶段 5 / 5')throw new Error('Pausing at final frame reset the experiment: '+state)
  return {pausedAt:state}
}
