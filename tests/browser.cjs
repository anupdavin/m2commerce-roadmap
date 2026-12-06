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
   const expected=await hits.nth(i).getAttribute('aria-label');
   const title=await page.locator('#detail-title').innerText();
   assert.ok(expected.includes(title)||title.includes(expected.split(' — ')[0]),expected+' / '+title);
   assert.equal(await page.locator('#requirements').getAttribute('open'),null);
   const nodes=dialog.locator('.flow-node:visible');
   assert.ok(await nodes.count()>0);
   const centered=await nodes.evaluateAll(ns=>ns.every(n=>getComputedStyle(n).textAlign==='center'&&n.scrollWidth<=n.clientWidth+1));
   assert.ok(centered,'unaligned or overflowing nodes at '+width+' stage '+i);
   assert.ok(await dialog.locator('.flow-arrow:visible').count()>0);
   assert.ok(await dialog.evaluate(n=>n.scrollWidth<=n.clientWidth+1),'dialog overflow');
   if(i===5){assert.equal(await page.locator('#steps a').getAttribute('href'),'https://services.gst.gov.in/services/searchhsnsac');await page.locator('#hsn-extra > summary').click();assert.ok(await page.locator('#hsn-extra').getAttribute('open')!==null);}
   if(i===6){assert.equal(await page.locator('#gst-form-flow details').count(),12);await page.locator('#gst-form-flow details summary').first().click();assert.ok(await page.locator('#gst-form-flow details').first().getAttribute('open')!==null);}
   if([4,5,6].includes(i))await page.screenshot({path:'test-results/'+width+'-stage-'+i+'.png'});
   await page.locator('.close').click();assert.equal(await dialog.isVisible(),false);
  }
  await hits.nth(5).focus();await page.keyboard.press('Enter');assert.ok(await dialog.isVisible());
  await page.locator('#next').click();assert.equal(await page.locator('#detail-title').innerText(),'GST registration');
  await page.locator('#prev').click();assert.equal(await page.locator('#detail-title').innerText(),'HSN & product selection');
  await page.keyboard.press('Escape');assert.equal(await dialog.isVisible(),false);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
