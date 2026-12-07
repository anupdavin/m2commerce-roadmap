const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');const fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true});try{
fs.mkdirSync('test-results',{recursive:true});
for(const width of [320,390,1280]){
const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(pathToFileURL(path.resolve('index.html')).href);
const goal=page.locator('#business-goal');assert.ok(await goal.isVisible());const fields=goal.locator('[data-goal-field]');assert.equal(await fields.count(),5);const goalData=await page.evaluate(()=>businessGoal);for(let j=0;j<goalData.length;j++){const field=fields.nth(j),g=goalData[j];assert.equal(await field.getAttribute('data-goal-state'),g.state);assert.equal(await field.getAttribute('data-goal-field'),g.key);assert.equal(await field.locator('dt').textContent(),g.label);if(g.state==='empty')assert.equal(await field.locator('dd').textContent(),'Not set. Owner to define.');else {for(const value of (Array.isArray(g.value)?g.value:[g.value]))assert.ok((await field.locator('dd').textContent()).includes(value));assert.equal(await field.locator('.goal-draft').textContent(),'Draft, awaiting owner confirmation');}}assert.ok(await goal.evaluate(n=>n.scrollWidth<=n.clientWidth+1));await page.screenshot({path:'test-results/'+width+'-goal.png'});
const hits=page.locator('.hit');assert.equal(await hits.count(),24);assert.equal(await page.locator('dialog').count(),0);
for(let i=0;i<24;i++){
const hit=hits.nth(i), id=await hit.getAttribute('aria-controls'), detail=page.locator('[id="'+id+'"]');
assert.equal(await detail.isVisible(),false);await hit.click();assert.ok(await detail.isVisible());assert.equal(await hit.getAttribute('aria-expanded'),'true');
assert.ok(await detail.evaluate(n=>n.previousElementSibling===n.parentElement.querySelector('.hit')));
const expected=await page.evaluate(index=>stageIds[index]+" · "+data[index][0],i);
assert.equal(await detail.locator('[data-part="detail-title"]').textContent(),expected);assert.equal(await detail.locator('.panel-head').isVisible(),false);assert.equal(await detail.evaluate(n=>getComputedStyle(n).position),'static');
const refs=await detail.locator('.item-ref').allTextContents();const prefix=await page.evaluate(index=>stageIds[index]+".",i);assert.equal(new Set(refs).size,refs.length);assert.ok(refs.every(r=>r.startsWith(prefix)));
const inventory=require('./task-refs.json');assert.deepEqual([...refs].sort(),inventory.filter(r=>r.startsWith(prefix)).sort(),'Missing or extra references: '+prefix);
assert.ok((await detail.locator('[data-part="flow-heading"]').textContent()).startsWith(prefix+'1 ·'));assert.ok((await detail.locator('[data-part="requirements"] summary').textContent()).startsWith(prefix+'2 ·'));if(i!==6){const actual=await detail.locator('[data-part="steps"] .flow-node:not(.flow-outcome) .item-ref').allTextContents();const ordered=await page.evaluate(index=>(executionOrder[stageIds[index]]||data[index][4].map((_,j)=>j+1)).map(n=>stageIds[index]+'.1.'+n),i);assert.deepEqual(actual,ordered);}
const nodes=detail.locator('[data-part="stage-flow"] .flow-node:visible');const expectedNodes=await page.evaluate(index=>index===gstIndex?gstForms.length+1:data[index][4].length+1,i);assert.equal(await nodes.count(),expectedNodes);
assert.ok(await nodes.evaluateAll(ns=>ns.every(n=>getComputedStyle(n).textAlign==='center'&&n.scrollWidth<=n.clientWidth+1)));
assert.ok(await detail.locator('.flow-arrow:visible').count()>0);assert.ok(await detail.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await detail.scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/'+width+'-stage-'+i+'.png'});
if(i===5){assert.equal(await detail.locator('[data-part="steps"] a').getAttribute('href'),'https://services.gst.gov.in/services/searchhsnsac');const scout=detail.locator('[data-part="scout-findings"]');assert.ok(await scout.isVisible());assert.ok((await scout.textContent()).includes("3.1.6 · Independent research"));assert.ok((await scout.textContent()).includes("3.1.6 · Rambo"));const memory=scout.locator(".ir-memory");assert.equal(await memory.count(),1);await memory.locator("summary").click();assert.ok(await memory.locator(".scout-body").isVisible());await memory.locator("summary").click();assert.ok(!(await memory.locator(".scout-body").isVisible()));assert.equal(await scout.locator('.scout-kpi div').count(),4);assert.ok(await scout.evaluate(n=>n.scrollWidth<=n.clientWidth+1));assert.ok(await hit.locator('.scout-meta').isVisible());}
if(i===6){const forms=detail.locator('[data-part="gst-form-flow"] details');assert.equal(await forms.count(),12);await forms.first().locator('summary').click();assert.ok(await forms.first().getAttribute('open')!==null);}
await hit.click();assert.equal(await detail.isVisible(),false);assert.equal(await hit.getAttribute('aria-expanded'),'false');
}
await hits.nth(0).focus();await page.keyboard.press('Enter');await hits.nth(1).click();assert.equal(await page.locator('.inline-detail:visible').count(),2);
const group=page.locator('.group-toggle').first();await group.click();assert.equal(await page.locator('.inline-detail:visible').count(),0);await group.click();assert.equal(await page.locator('.inline-detail:visible').count(),2);
assert.equal(await page.locator('.group-toggle').count(),9);await page.getByRole('button',{name:'＋ Expand all stages',exact:true}).click();assert.equal(await page.locator('.inline-detail:visible').count(),24);await page.getByRole('button',{name:'− Collapse all stages',exact:true}).click();assert.equal(await page.locator('.inline-detail:visible').count(),0);assert.ok(await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(n=>n.id);return ids.length===new Set(ids).size;}));assert.deepEqual(errors,[]);await page.close();
}
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});