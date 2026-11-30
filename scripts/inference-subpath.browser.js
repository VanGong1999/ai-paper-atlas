async (page) => {
 const base='http://127.0.0.1:5198/atlas/topics/inference',errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(base+'?chapter=kv-cache&level=engineering')
 await page.locator('[data-chapter="kv-cache"]').waitFor()
 await page.locator('.if-exposition .if-evidence-button').first().click()
 const pdf=await page.getByRole('dialog').getByRole('link',{name:'阅读已归档 PDF'}).first().getAttribute('href')
 if(!pdf.startsWith('/atlas/article/')||!pdf.includes('#page='))throw new Error('Subpath citation URL incorrect: '+pdf)
 const response=await page.request.get('http://127.0.0.1:5198'+pdf.split('#')[0])
 if(!response.ok()||!response.headers()['content-type'].includes('pdf'))throw new Error('Subpath PDF not readable')
 await page.keyboard.press('Escape')
 await page.goto(base+'?mode=sources')
 await page.getByRole('searchbox',{name:'搜索论文和原文'}).fill('RadixAttention')
 await page.getByRole('button',{name:'检索原文',exact:true}).click()
 await page.waitForFunction(()=>document.querySelectorAll('.if-text-hit').length>0,{},{timeout:60000})
 await page.goto(base+'?mode=practice')
 await page.getByRole('button',{name:'载入随附 CPU 实测',exact:true}).click()
 await page.locator('.if-run-config').waitFor()
 const zip=await page.getByRole('link',{name:'下载完整实验、部署与运行说明'}).getAttribute('href')
 if(zip!=='/atlas/experiments/inference.zip')throw new Error('Subpath ZIP incorrect')
 if(!(await page.request.get('http://127.0.0.1:5198'+zip)).ok())throw new Error('ZIP unavailable')
 if(errors.length)throw new Error(errors.join('\n'))
 return {base:'/atlas/',course:true,pdfPage:pdf,fulltext:true,results:true,zip:true,errors}
}
