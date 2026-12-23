const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');const fs=require('node:fs');
const goalLabels = [
  'Outcome statement', 'Launch definition', 'Target date', 'Budget cap',
  'Hard gates before spending on stock'
];
const unsetGoal = 'Not set. Owner to define.';

async function verifyGoal(page, width) {
  const goal = page.getByRole('region', {name: 'Business goal'});
  assert.ok(await goal.isVisible());
  assert.ok(await goal.evaluate(node =>
    Boolean(node.compareDocumentPosition(document.querySelector('.grouped-roadmap')) &
      Node.DOCUMENT_POSITION_FOLLOWING)));
  assert.deepEqual(await goal.locator('dt').allTextContents(), goalLabels);
  const values = goal.locator('dd');
  assert.deepEqual((await values.allTextContents()).slice(1), [
    'Reach the revenue target (amount to be defined).',
    'ASAP',
    '₹1,00,000 (INR 1 lakh)',
    'Use real data to produce realistic statistics and assess the likelihood of success before spending on stock.',
  ]);
  assert.equal(await goal.locator('.goal-status').textContent(), 'Draft, awaiting owner confirmation');
  assert.match(await values.first().textContent(), /sole proprietorship in India.*domestic trading and imports from China/);
  assert.doesNotMatch((await values.first().textContent()).replaceAll('M2Commerce', ''), /\p{N}/u);
  assert.ok(await goal.evaluate(node => node.scrollWidth <= node.clientWidth));
  await goal.screenshot({path: `test-results/${width}-goal.png`});

  if (width !== 390) return;
  const example = ['Sell 10 units', 'Complete 10 paid orders', '2030-03-15', 'INR 50,000', 'Approve a 25-unit pilot'];
  for (const ownerConfirmed of [false, 'true', true]) {
    await page.evaluate(({example, ownerConfirmed}) => {
      const goal = Object.fromEntries(Object.keys(roadmapGoal).map((key, i) =>
        [key, {value: example[i], ownerConfirmed}]));
      renderRoadmapGoal(goal);
    }, {example, ownerConfirmed});
    assert.deepEqual(await values.allTextContents(),
      ownerConfirmed === true ? example : Array(5).fill(unsetGoal));
    assert.equal(await goal.locator('.goal-status').count(), 0);
  }
  await page.evaluate(() => {
    renderRoadmapGoal({
      outcome: {value: '   ', ownerConfirmed: true},
      targetDate: {value: null, ownerConfirmed: true}
    });
  });
  assert.deepEqual(await values.allTextContents(), Array(5).fill(unsetGoal));
  await page.evaluate(() => renderRoadmapGoal(roadmapGoal));
}

(async()=>{const browser=await chromium.launch({headless:true});try{
fs.mkdirSync('test-results',{recursive:true});
for(const width of [320,390,1280]){
const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(pathToFileURL(path.resolve('index.html')).href);
await verifyGoal(page, width);
const hits=page.locator('.hit');assert.equal(await hits.count(),24);assert.equal(await page.locator('dialog').count(),0);
const expectedStatuses = [
 ["1.1", "✓ Completed"],
 ["1.2", "◷ Complete, verification open"],
 ["2.1", "◷ Complete, verification open"],
 ["2.2", "◷ Complete, verification open"],
 ["2.3", "◷ Current · confirmation needed"],
 ["4.1", "◷ In progress · verification pending"]
];
for (const [id, label] of expectedStatuses) {
 const node = page.locator(`[data-step-id="${id}"]`);
 assert.equal(await node.locator(".road-status").textContent(), label);
 assert.ok((await node.getAttribute("aria-label")).includes(label.slice(2)));
}
assert.deepEqual(await page.evaluate(() => [
 stageStatus("1.2", ["Ready", "Not verified"]),
 stageStatus("1.2", ["Ready", "Ready"]),
 stageStatus("1.2", ["Ready", "Not verified", "Pending"]),
 stageStatus("4.2", ["Ready", "Conditional"]),
 stageStatus("4.2", ["Conditional"]),
 stageStatus("2.3", ["Ready", "Ready"]),
 stageStatus("4.1", ["Ready", "Pending", "In progress"])
]), ["verification-open", "done", "pending", "done", "pending", "done", "in-progress"]);
assert.deepEqual(await page.locator('[data-group-id="1"] [data-step-id]').evaluateAll(ns=>ns.map(n=>n.dataset.stepId)),['1.1','1.2']);
assert.equal(await page.locator('[data-group-id="1"] > .group-body > .flow-caption.reordered').count(),0);
for(let pos=0;pos<24;pos++){
const hit=hits.nth(pos), i=Number(await hit.getAttribute('data-index')), id=await hit.getAttribute('aria-controls'), detail=page.locator('[id="'+id+'"]');
assert.equal(await detail.isVisible(),false);await hit.click();assert.ok(await detail.isVisible());assert.equal(await hit.getAttribute('aria-expanded'),'true');
assert.ok(await detail.evaluate(n=>n.previousElementSibling===n.parentElement.querySelector('.hit')));
assert.equal(await detail.evaluate(n=>getComputedStyle(n).borderLeftWidth),'0px');
const expected=await page.evaluate(index=>stageIds[index]+" · "+data[index][0],i);
assert.equal(await detail.locator('[data-part="detail-title"]').textContent(),expected);assert.equal(await detail.locator('.panel-head').isVisible(),false);assert.equal(await detail.evaluate(n=>getComputedStyle(n).position),'static');
const refs=await detail.locator('.item-ref').allTextContents();const prefix=await page.evaluate(index=>stageIds[index]+".",i);assert.equal(new Set(refs).size,refs.length);assert.ok(refs.every(r=>r.startsWith(prefix)));
const criteria = detail.locator(".stage-exit li");
assert.ok(await criteria.count() > 0);
const criterionRefs = (await criteria.locator(".criterion-state").allTextContents())
 .flatMap(label => label.split(" · ")[1].split(", "));
assert.deepEqual(criterionRefs.sort(), refs.filter(ref => ref.startsWith(prefix + "2.")).sort());
if (["1.2.", "2.1.", "2.2."].includes(prefix)) {
 assert.equal(await criteria.locator(".not-verified").count(), 1);
}
if (prefix === "4.1.") {
 assert.equal(await criteria.locator(".in-progress").count(), 1);
}
const inventory=require('./task-refs.json');assert.deepEqual([...refs].sort(),inventory.filter(r=>r.startsWith(prefix)).sort(),'Missing or extra references: '+prefix);
assert.ok((await detail.locator('[data-part="flow-heading"]').textContent()).startsWith(prefix+'1 ·'));assert.ok((await detail.locator('[data-part="requirements"] summary').textContent()).startsWith(prefix+'2 ·'));if(i!==6){const actual=await detail.locator('[data-part="steps"] .flow-node:not(.flow-outcome) .item-ref').allTextContents();const ordered=await page.evaluate(index=>(executionOrder[stageIds[index]]||data[index][4].map((_,j)=>j+1)).map(n=>stageIds[index]+'.1.'+n),i);assert.deepEqual(actual,ordered);const stepOrders=await detail.locator('[data-part="steps"] .step-order').allTextContents();assert.deepEqual(stepOrders,ordered.map((_,stepPos)=>'Step '+(stepPos+1)));const isReordered=await page.evaluate(index=>(executionOrder[stageIds[index]]||data[index][4].map((_,j)=>j+1)).some((n,stepPos)=>n!==stepPos+1),i);assert.equal(await detail.locator('[data-part="stage-flow"] > .flow-caption').textContent(),isReordered?'Step-by-step execution order · permanent IDs kept for traceability':'Step-by-step flowchart');assert.equal(await detail.locator('[data-part="stage-flow"] > .flow-caption').isVisible(),isReordered);}
const nodes=detail.locator('[data-part="stage-flow"] .flow-node:visible');const expectedNodes=await page.evaluate(index=>index===gstIndex?gstForms.length+2:data[index][4].length+1,i);assert.equal(await nodes.count(),expectedNodes);
assert.ok(await nodes.evaluateAll(ns=>ns.every(n=>getComputedStyle(n).textAlign==='center'&&n.scrollWidth<=n.clientWidth+1)));
assert.ok(await detail.locator('.flow-arrow:visible').count()>0);assert.ok(await detail.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await detail.scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/'+width+'-stage-'+i+'.png'});
if(i===5){assert.equal(await detail.locator('[data-part="steps"] a').getAttribute('href'),'https://services.gst.gov.in/services/searchhsnsac');const scout=detail.locator('[data-part="scout-findings"]');assert.ok(await scout.isVisible());assert.ok((await scout.textContent()).includes("3.1.6 · Independent research"));assert.ok((await scout.textContent()).includes("3.1.6 · Rambo"));const memory=scout.locator(".ir-memory");assert.equal(await memory.count(),1);await memory.locator("summary").click();assert.ok(await memory.locator(".scout-body").isVisible());await memory.locator("summary").click();assert.ok(!(await memory.locator(".scout-body").isVisible()));assert.equal(await scout.locator('.scout-kpi div').count(),4);assert.ok(await scout.evaluate(n=>n.scrollWidth<=n.clientWidth+1));assert.ok(await hit.locator('.scout-meta').isVisible());}
if(i===6){const forms=detail.locator('[data-part="gst-form-flow"] details');assert.equal(await forms.count(),12);const panNode=detail.locator('[data-part="gst-form-flow"] .in-progress-node');assert.equal(await panNode.count(),1);assert.ok((await panNode.textContent()).includes('₹1,800'));assert.ok((await panNode.textContent()).includes('Pending verification'));assert.equal(await panNode.locator('a').count(),2);await detail.locator('[data-part="requirements"] summary').click();assert.ok(await detail.locator('[data-part="docs"] .inprogress-item').count()===1);assert.equal(await detail.locator('[data-part="progress-label"]').textContent(),'2 / 8 core items ready');await detail.locator('[data-part="requirements"] summary').click();await forms.first().locator('summary').click();assert.ok(await forms.first().getAttribute('open')!==null);}
await hit.click();assert.equal(await detail.isVisible(),false);assert.equal(await hit.getAttribute('aria-expanded'),'false');
}
await hits.nth(0).focus();await page.keyboard.press('Enter');await hits.nth(1).click();assert.equal(await page.locator('.inline-detail:visible').count(),2);
const group=page.locator('.group-toggle').first();await group.click();assert.equal(await page.locator('.inline-detail:visible').count(),0);await group.click();assert.equal(await page.locator('.inline-detail:visible').count(),2);
assert.equal(await page.locator('.group-toggle').count(),9);await page.getByRole('button',{name:'＋ Expand all stages',exact:true}).click();assert.equal(await page.locator('.inline-detail:visible').count(),24);await page.getByRole('button',{name:'− Collapse all stages',exact:true}).click();assert.equal(await page.locator('.inline-detail:visible').count(),0);
const b2bNodes=page.locator('.b2b-node');assert.equal(await b2bNodes.count(),4);
for(let j=0;j<4;j++){const bn=b2bNodes.nth(j),bid=await bn.getAttribute('aria-controls'),bdet=page.locator('[id="'+bid+'"]');assert.equal(await bdet.isVisible(),false);await bn.click();assert.ok(await bdet.isVisible());assert.equal(await bn.getAttribute('aria-expanded'),'true');assert.ok(await bdet.locator('.flow-node:visible').evaluateAll(ns=>ns.every(n=>getComputedStyle(n).textAlign==='center'&&n.scrollWidth<=n.clientWidth+1)));assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(j===0){await bdet.scrollIntoViewIfNeeded();await page.screenshot({path:`test-results/${width}-b2b-0.png`});}await bn.click();assert.equal(await bdet.isVisible(),false);}
const b2bToggle=page.locator('.b2b-toggle');await b2bToggle.click();assert.equal(await page.locator('#b2b-body').isVisible(),false);await b2bToggle.click();assert.equal(await page.locator('#b2b-body').isVisible(),true);
assert.ok(await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(n=>n.id);return ids.length===new Set(ids).size;}));assert.deepEqual(errors,[]);await page.close();
}
console.log('G-01 business goal passed at 320, 390 and 1280px, including owner confirmation and empty states.');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});