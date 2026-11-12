const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('2027 dedicated standings and pot previews',()=>{
 let dom;afterEach(()=>dom?.window.close());
 function load(kind,query=''){
  dom=new JSDOM(fs.readFileSync(`season-2027/${kind}.html`,'utf8'),{url:`http://localhost/season-2027/${kind}.html${query}`,runScripts:'outside-only'});
  for(const file of ['results-data.js',kind==='standings'?'standings.js':'pot.js'])dom.window.eval(fs.readFileSync(`season-2027/${file}`,'utf8'));
  return dom.window;
 }
 it('opens the chosen category with a matching highlighted position and preserves the weekend',()=>{
  const w=load('standings','?event=example-thruxton&category=qualifying'),doc=w.document;
  assert.equal(doc.getElementById('detail-title').textContent,'Race To Pole (R2P)');
  const own=doc.querySelector('.your-row');assert.match(own.textContent,/42 pts/);assert.equal(own.querySelector('.row-rank').textContent,'6');
  assert.match(doc.getElementById('detail-back').href,/event=example-thruxton/);
  const select=doc.getElementById('detail-category');select.value='teams';select.dispatchEvent(new w.Event('change'));
  assert.match(doc.querySelector('.your-row').textContent,/Apex Racing/);
  assert.match(w.location.search,/category=teams/);
 });
 it('shows full example draws and separates pending from zero winnings',()=>{
  let w=load('pot','?event=example-thruxton');assert.equal(w.document.querySelectorAll('.draw-row').length,3);assert.match(w.document.getElementById('detail-status').textContent,/£2.50/);
  dom.window.close();w=load('pot','?event=example-oulton');assert.equal(w.document.querySelectorAll('.draw-row').length,0);assert.match(w.document.getElementById('detail-status').textContent,/Draw pending/);assert.doesNotMatch(w.document.getElementById('detail-status').textContent,/£0.00/);
 });
 it('explains unavailable events and unknown categories',()=>{
  let w=load('standings','?event=missing');assert.match(w.document.getElementById('detail-status').textContent,/unavailable/);
  dom.window.close();w=load('standings','?category=missing');assert.match(w.document.getElementById('detail-status').textContent,/unavailable/);assert.equal(w.document.querySelectorAll('.standing-row').length,0);
 });
});
