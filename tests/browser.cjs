const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 fs.mkdirSync('test-results',{recursive:true});
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.resolve('index.html')).href);
  const hits=page.locator('.hit');const count=await hits.count();assert.ok(count>=24);
  const dialog=page.locator('#detail');
  for(let i=0;i<count;i++){
   await hits.nth(i).click();assert.ok(await dialog.isVisible());
   assert.ok(await dialog.locator('.flow-group').isVisible());
   const expected=await page.evaluate(index=>stageIds[index]+" · "+data[index][0],i);
   const title=await page.locator('#detail-title').innerText();
   assert.equal(title,expected);
   const aria=await hits.nth(i).getAttribute('aria-label');
   const normalize=s=>s.replace(/&/g,'and').replace(/\s+/g,' ').trim();
   assert.equal(normalize(aria.split(' — ')[0]),normalize(title.replace(/^\d+\.\d+ · /,"")));
   assert.equal(await dialog.locator('.flow-heading').innerText(),title);
   assert.ok(await dialog.locator('#stage-flow').evaluate(n=>Boolean(n.compareDocumentPosition(document.querySelector('#requirements'))&Node.DOCUMENT_POSITION_FOLLOWING)));
   assert.equal(await dialog.locator('#steps .step, #steps .mini-arrow').count(),0);
   const expectedNodes=await page.evaluate(index=>index===gstIndex?gstForms.length+1:data[index][4].length+1,i);
   assert.equal(await dialog.locator('.flow-node:visible').count(),expectedNodes);
   assert.equal(await page.locator('#requirements').getAttribute('open'),null);
   const nodes=dialog.locator('.flow-node:visible');
   assert.ok(await nodes.count()>0); const awaitPrefix=await page.evaluate(index=>stageIds[index]+".",i); const refs=await dialog.locator(".item-ref").allTextContents(); assert.equal(new Set(refs).size,refs.length); assert.ok(refs.every(r=>r.startsWith(awaitPrefix)));
   const centered=await nodes.evaluateAll(ns=>ns.every(n=>getComputedStyle(n).textAlign==='center'&&n.scrollWidth<=n.clientWidth+1));
   assert.ok(centered,'unaligned or overflowing nodes at '+width+' stage '+i);
   assert.ok(await dialog.locator('.flow-arrow:visible').count()>0);
   assert.ok(await dialog.evaluate(n=>n.scrollWidth<=n.clientWidth+1),'dialog overflow');
   await dialog.evaluate(n=>n.scrollTop=0);
   await page.screenshot({path:'test-results/'+width+'-stage-'+String(i).padStart(2,'0')+'.png'});
   if(i===5){assert.equal(await page.locator('#steps a').getAttribute('href'),'https://services.gst.gov.in/services/searchhsnsac');await page.locator('#hsn-extra > summary').click();assert.ok(await page.locator('#hsn-extra').getAttribute('open')!==null);}
   if(i===6){assert.equal(await page.locator('#gst-form-flow details').count(),12);await page.locator('#gst-form-flow details summary').first().click();assert.ok(await page.locator('#gst-form-flow details').first().getAttribute('open')!==null);}

   await page.locator('.close').click();assert.equal(await dialog.isVisible(),false);
  }
  await hits.nth(5).focus();await page.keyboard.press('Enter');assert.ok(await dialog.isVisible());
  await page.locator('#next').click();assert.equal(await page.locator('#detail-title').innerText(),'4.1 · GST registration');
  await page.locator('#prev').click();assert.equal(await page.locator('#detail-title').innerText(),'3.1 · HSN & product selection');
  await page.keyboard.press('Escape');assert.equal(await dialog.isVisible(),false);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
