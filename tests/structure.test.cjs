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
 assert.equal(data[0][0],'Legal business structure');
 assert.equal(data[0][5],'1.2 · Business name selection');
 assert.equal(data[1][0],'Business name selection');
 assert.equal(data[1][5],'2.1 · Proprietor identity documents');
 assert.equal(data[5][0],'Product selection & HSN classification');
 assert.equal(data[6][0],'GST registration application');
 assert.ok(data.every(d=>d[4].length>0));
 assert.equal((html.match(/id="steps"/g)||[]).length,1);
 assert.equal((html.match(/id="gst-form-flow"/g)||[]).length,1);
 assert.ok(html.includes('class="flow-group"'));
 assert.ok(html.includes('services.gst.gov.in/services/searchhsnsac'));
 const drawio=fs.readFileSync('roadmap.drawio','utf8');
 assert.ok(drawio.includes('source="structure" target="name"'));
 assert.ok(drawio.includes('source="name" target="docs"'));
});

test('stable numbered groups and stage IDs',()=>{const ids=JSON.parse(html.match(/const stageIds=(\[.*?\]);/)[1]);const rendered=[...html.matchAll(/data-step-id="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(rendered,ids);assert.equal(new Set(ids).size,24);assert.equal((html.match(/data-group-id="/g)||[]).length,9);assert.ok(ids.every(id=>/^\d+\.\d+$/.test(id)));assert.ok(html.includes('stageIds[i]+".1."'));assert.ok(html.includes('stageIds[i]+".2."'));});

test('inline expansion contract',()=>{assert.ok(html.includes('<template id="detail-template">'));assert.ok(!html.includes('<dialog'));assert.ok(!html.includes('showModal('));assert.ok(html.includes('aria-expanded'));assert.ok(html.includes('group-toggle'));assert.ok(html.includes('wrap.append(detail)'));});

test('continuous inline graph has global toggles and release marker',()=>{assert.ok(html.includes('revision 5'));assert.ok(html.includes('Expand all stages'));assert.ok(html.includes('Collapse all stages'));assert.ok(!html.includes('showModal('));});

test('Group 1 legal structure and trademark check steps are consecutive',()=>{const data=JSON.parse(html.match(/const data=(\[\[.*?\]\]);/s)[1]);assert.ok(data[0][4][0].includes('Confirm proprietor is the legal applicant'));assert.ok(data[0][4][1].includes('legal PAN name'));assert.ok(data[1][4][0].includes('Verify trademark and business-name availability'));assert.ok(data[1][4][1].includes('Use consistent trade name'));});

 test('all permanent task references are unique and inventory matches data',()=>{const refs=require('./task-refs.json');const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];const data=JSON.parse(script.match(/const data=(\[\[.*?\]\]);/s)[1]);const ids=JSON.parse(script.match(/const stageIds=(\[.*?\]);/)[1]);const forms=JSON.parse(script.match(/const gstForms=(\[\[.*?\]\]);/s)[1]);const generated=ids.flatMap((id,i)=>{const a=[];if(i===6){forms.forEach((f,j)=>{a.push(id+'.1.'+(j+1));f[2].forEach((_,k)=>a.push(id+'.1.'+(j+1)+'.'+(k+1)));});}else data[i][4].forEach((_,j)=>a.push(id+'.1.'+(j+1)));data[i][3].forEach((_,j)=>a.push(id+'.2.'+(j+1)));a.push(id+'.3');if(i===5){for(let j=1;j<=6;j++)a.push(id+'.4.'+j);for(let j=1;j<=19;j++)a.push(id+'.5.'+j);}return a;});assert.equal(new Set(refs).size,refs.length);assert.deepEqual(generated.sort(),[...refs].sort());assert.ok(data.every(x=>x[4].length>=2));});

test('execution order is a complete permutation of stable action IDs',()=>{const data=JSON.parse(html.match(/const data=(\[\[.*?\]\]);/s)[1]);const ids=JSON.parse(html.match(/const stageIds=(\[.*?\]);/)[1]);const order=JSON.parse(html.match(/const executionOrder=(\{.*?\});/)[1]);for(const [id,seq] of Object.entries(order)){const i=ids.indexOf(id);assert.ok(i>=0);assert.deepEqual([...seq].sort((a,b)=>a-b),data[i][4].map((_,j)=>j+1));}const titles=[...html.matchAll(/class="road-title">([^<]*)<\/span>/g)].map(m=>m[1].replaceAll('&amp;','&'));assert.deepEqual(titles,data.map(x=>x[0]));assert.equal(order['1.1'],undefined);assert.equal(order['1.2'],undefined);assert.deepEqual(order['3.1'],[1,2,3,4,5]);assert.deepEqual(order['6.2'],[2,1,3]);assert.deepEqual(order['6.6'],[4,1,2,3]);assert.deepEqual(order['6.8'],[1,3,4,2]);assert.deepEqual(order['7.1'],[1,3,5,4,2]);assert.deepEqual(order['8.1'],[2,1,3]);assert.deepEqual(order['8.2'],[2,1,3]);assert.deepEqual(order['8.3'],[2,1,3]);assert.deepEqual(order['9.1'],[2,3,1]);const refs=require('./task-refs.json');for(const m of html.matchAll(/Ref (4\.1\.[0-9.]+)/g)){assert.ok(refs.includes(m[1]),'Unknown GST prerequisite ref: '+m[1]);}});
test('separate B2B arrangements section is isolated from 24 business stages',()=>{const b2b=JSON.parse(html.match(/const b2bStages=(\[[\s\S]*?\]);/)[1]);assert.equal(b2b.length,4);assert.deepEqual(b2b.map(x=>x[0]),['B2B.1','B2B.2','B2B.3','B2B.4']);assert.ok(b2b.every(x=>x[3].length>=3&&x[4].length>=4));assert.ok(html.includes('id="b2b-flow"'));assert.ok(html.includes('class="b2b-toggle"'));});
