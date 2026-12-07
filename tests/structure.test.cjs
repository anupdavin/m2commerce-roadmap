const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
test('script syntax and stage mappings',()=>{
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 new vm.Script(script);
 const data=JSON.parse(script.match(/const data=(\[\[.*?\]\]);/s)[1]);
 const hits=[...html.matchAll(/data-index="(\d+)"/g)].map(m=>Number(m[1]));
 assert.deepEqual(hits,data.map((_,i)=>i));
 assert.equal(data[5][0],'Product selection & HSN classification');
 assert.equal(data[6][0],'GST registration application');
 assert.ok(data.every(d=>d[4].length>0));
 assert.equal((html.match(/id="steps"/g)||[]).length,1);
 assert.equal((html.match(/id="gst-form-flow"/g)||[]).length,1);
 assert.ok(html.includes('class="flow-group"'));
 assert.ok(html.includes('services.gst.gov.in/services/searchhsnsac'));
});

test('stable numbered groups and stage IDs',()=>{const ids=JSON.parse(html.match(/const stageIds=(\[.*?\]);/)[1]);const rendered=[...html.matchAll(/data-step-id="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(rendered,ids);assert.equal(new Set(ids).size,24);assert.equal((html.match(/data-group-id="/g)||[]).length,9);assert.ok(ids.every(id=>/^\d+\.\d+$/.test(id)));assert.ok(html.includes('stageIds[i]+".1."'));assert.ok(html.includes('stageIds[i]+".2."'));});

test('inline expansion contract',()=>{assert.ok(html.includes('<template id="detail-template">'));assert.ok(!html.includes('<dialog'));assert.ok(!html.includes('showModal('));assert.ok(html.includes('aria-expanded'));assert.ok(html.includes('group-toggle'));assert.ok(html.includes('wrap.append(detail)'));});

test('continuous inline graph has global toggles and release marker',()=>{assert.ok(html.includes('revision 6'));assert.ok(html.includes('Expand all stages'));assert.ok(html.includes('Collapse all stages'));assert.ok(!html.includes('showModal('));});

 test('task 1.1.1.2 is retained',()=>{const data=JSON.parse(html.match(/const data=(\[\[.*?\]\]);/s)[1]);assert.ok(data[0][4][1].includes('Verify trademark and business-name availability'));});

 test('all permanent task references are unique and inventory matches data',()=>{const refs=require('./task-refs.json');const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];const data=JSON.parse(script.match(/const data=(\[\[.*?\]\]);/s)[1]);const ids=JSON.parse(script.match(/const stageIds=(\[.*?\]);/)[1]);const forms=JSON.parse(script.match(/const gstForms=(\[\[.*?\]\]);/s)[1]);const generated=ids.flatMap((id,i)=>{const a=[];if(i===6){forms.forEach((f,j)=>{a.push(id+'.1.'+(j+1));f[2].forEach((_,k)=>a.push(id+'.1.'+(j+1)+'.'+(k+1)));});}else data[i][4].forEach((_,j)=>a.push(id+'.1.'+(j+1)));data[i][3].forEach((_,j)=>a.push(id+'.2.'+(j+1)));a.push(id+'.3');if(i===5){for(let j=1;j<=6;j++)a.push(id+'.4.'+j);for(let j=1;j<=19;j++)a.push(id+'.5.'+j);}return a;});assert.equal(new Set(refs).size,refs.length);assert.deepEqual(generated.sort(),[...refs].sort());assert.ok(data.every(x=>x[4].length>=2));});

test('execution order is a complete permutation of stable action IDs',()=>{const data=JSON.parse(html.match(/const data=(\[\[.*?\]\]);/s)[1]);const ids=JSON.parse(html.match(/const stageIds=(\[.*?\]);/)[1]);const order=JSON.parse(html.match(/const executionOrder=(\{.*?\});/)[1]);for(const [id,seq] of Object.entries(order)){const i=ids.indexOf(id);assert.ok(i>=0);assert.deepEqual([...seq].sort((a,b)=>a-b),data[i][4].map((_,j)=>j+1));}const titles=[...html.matchAll(/class="road-title">([^<]*)<\/span>/g)].map(m=>m[1].replaceAll('&amp;','&'));assert.deepEqual(titles,data.map(x=>x[0]));});


test('G-01 goal fields and owner confirmation contract',()=>{const goal=JSON.parse(html.match(/const businessGoal=(\[.*?\]);/)[1]);assert.deepEqual(goal.map(g=>g.key),['outcome','launchDefinition','targetDate','budgetCap','hardGates']);assert.ok(html.indexOf('id="business-goal"')<html.indexOf('class="legend"'));for(const g of goal){assert.ok(['empty','draft','confirmed'].includes(g.state));assert.notEqual(g.state,'confirmed');assert.ok(html.includes('data-goal-field="'+g.key+'" data-goal-state="'+g.state+'"'));if(g.state==='empty')assert.equal(g.value,null);else assert.ok(g.value);if(g.key==='targetDate'||g.key==='budgetCap')assert.equal(g.state,'empty');}assert.equal((html.match(/Not set\. Owner to define\./g)||[]).length,3);assert.equal((html.match(/Draft, awaiting owner confirmation/g)||[]).length,2);assert.ok(html.includes('goal-intro'));assert.ok(goal.find(g=>g.key==='hardGates').label.includes('Hard gates'));});
