const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('2027 admin driver reference',()=>{
 let dom;afterEach(()=>dom?.window.close());
 it('matches 2026 values, leaves prices unset and retains unmatched drivers in a local draft',()=>{
  dom=new JSDOM(fs.readFileSync('season-2027/admin.html','utf8'),{url:'http://localhost/season-2027/admin.html#drivers',runScripts:'outside-only'});const w=dom.window,d=w.document;
  for(const file of ['driver-value-reference','admin-driver-reference'])w.eval(fs.readFileSync(`season-2027/${file}.js`,'utf8'));
  const input=d.getElementById('driver-reference-name'),form=d.getElementById('driver-reference-form');
  input.value=' ash sutton ';input.dispatchEvent(new w.Event('input'));assert.match(d.getElementById('driver-value-reference').textContent,/Lowest £2.95.*Highest £3.13.*Average £3.06/);
  form.dispatchEvent(new w.Event('submit',{cancelable:true}));assert.match(d.getElementById('driver-grid-draft').textContent,/2027 price: Not set/);
  input.value='New Driver';input.dispatchEvent(new w.Event('input'));assert.match(d.getElementById('driver-value-reference').textContent,/No matching/);form.dispatchEvent(new w.Event('submit',{cancelable:true}));assert.match(d.getElementById('driver-grid-summary').textContent,/£3.80/);
  const saved=JSON.parse(w.localStorage.getItem('btcc:2027:driver-grid-reference:v1'));assert.equal(saved.length,2);assert.equal(saved[0].openingPricePence,null);assert.equal(saved[1].openingPricePence,null);
  input.value='Ash Sutton';form.dispatchEvent(new w.Event('submit',{cancelable:true}));assert.equal(d.querySelectorAll('#driver-grid-draft li').length,2);
  d.querySelector('#driver-grid-draft button').click();assert.equal(d.querySelectorAll('#driver-grid-draft li').length,1);
 });
});
