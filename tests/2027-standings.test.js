const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('2027 standings experience',()=>{
 let dom;afterEach(()=>dom?.window.close());
 function load(query='',adjust){
  dom=new JSDOM(fs.readFileSync('season-2027/standings.html','utf8'),{url:`http://localhost/season-2027/standings.html${query}`,runScripts:'outside-only'});
  dom.window.eval(fs.readFileSync('season-2027/results-data.js','utf8'));adjust?.(dom.window.BTCCResultsExample);
  dom.window.eval(fs.readFileSync('season-2027/standings.js','utf8'));return dom.window;
 }
 it('shows personal position, movement and the exact points gap to the next player',()=>{
  const w=load(),doc=w.document;
  assert.equal(doc.getElementById('standing-position').textContent,'4th');
  assert.equal(doc.getElementById('standing-points').textContent,'604');
  assert.match(doc.getElementById('standing-movement').textContent,/↑ 1 place/);
  assert.equal(doc.getElementById('standing-target').textContent,'46 pts');
  assert.match(doc.getElementById('standing-target-note').textContent,/Robin/);
  assert.equal(doc.querySelectorAll('#detail-rows tr').length,5);
 });
 it('searches without changing ranks and finds your row even after filtering it out',()=>{
  const w=load(),doc=w.document,search=doc.getElementById('standings-search');
  search.value='sam';search.dispatchEvent(new w.Event('input'));
  assert.equal(doc.querySelectorAll('#detail-rows tr').length,1);
  assert.equal(doc.querySelector('.row-rank').textContent,'1');
  doc.getElementById('find-me').click();
  assert.equal(search.value,'');assert.equal(doc.activeElement.id,'standings-own-row');
  assert.equal(doc.querySelector('.your-row .row-rank').textContent,'4');
 });
 it('preserves category and weekend links and changes team labels',()=>{
  const w=load('?event=example-oulton&category=qualifying'),doc=w.document;
  assert.equal(doc.getElementById('standing-position').textContent,'6th');
  assert.equal(doc.getElementById('standing-points').textContent,'39');
  const category=doc.getElementById('detail-category');category.value='teams';category.dispatchEvent(new w.Event('change'));
  assert.match(doc.getElementById('standing-owner').textContent,/Apex Racing/);
  assert.equal(doc.getElementById('standing-name-heading').textContent,'Team');
  const event=doc.getElementById('standings-event');event.value='example-thruxton';event.dispatchEvent(new w.Event('change'));
  assert.match(w.location.search,/event=example-thruxton/);assert.match(w.location.search,/category=teams/);
  assert.equal(doc.getElementById('standing-points').textContent,'1240');
 });
 it('includes Race To Pole (R2P) and Forever Forward with no Wingfoot label',()=>{
  const w=load('?category=foreverforward'),doc=w.document;
  assert.equal(doc.getElementById('detail-title').textContent,'Forever Forward');
  assert.equal(doc.getElementById('standing-points').textContent,'125');
  assert.equal(doc.getElementById('standing-position').textContent,'5th');
  assert.match(doc.getElementById('detail-category').textContent,/Race To Pole \(R2P\)/);
  assert.doesNotMatch(doc.getElementById('detail-category').textContent,/Wingfoot/);
 });
 it('clears old standings when an unscored event is selected',()=>{
  const w=load(),doc=w.document,event=doc.getElementById('standings-event');event.value='example-next';event.dispatchEvent(new w.Event('change'));
  assert.equal(doc.getElementById('standings-overview').hidden,true);assert.equal(doc.querySelectorAll('#detail-rows tr').length,0);assert.match(doc.getElementById('detail-status').textContent,/not available yet/);
 });
 it('shows shared ranks for tied totals and avoids inventing missing movement',()=>{
  const w=load('',data=>{data.events[1].championship.find(p=>p.id==='robin').points=604;data.events[1].before=null;}),doc=w.document;
  assert.equal(doc.getElementById('standing-position').textContent,'3rd');
  assert.equal(doc.getElementById('standing-target').textContent,'116 pts');
  assert.match(doc.getElementById('standing-movement').textContent,/unavailable/);
  assert.equal(doc.querySelectorAll('#detail-rows .row-rank')[3].textContent,'3');
 });
});
