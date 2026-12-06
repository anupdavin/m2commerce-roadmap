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
 assert.equal(data[5][0],'HSN & product selection');
 assert.equal(data[6][0],'GST registration');
 assert.ok(data.every(d=>d[4].length>0));
 assert.equal((html.match(/id="steps"/g)||[]).length,1);
 assert.equal((html.match(/id="gst-form-flow"/g)||[]).length,1);
 assert.ok(html.includes('class="flow-group"'));
 assert.ok(html.includes('services.gst.gov.in/services/searchhsnsac'));
});
