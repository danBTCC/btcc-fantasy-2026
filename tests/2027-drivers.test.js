const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('2027 Drivers experience',()=>{
 let dom;afterEach(()=>dom?.window.close());
 function load(reference=require('../data/season-stats/2026-event-reference.json')){dom=new JSDOM(fs.readFileSync('season-2027/drivers.html','utf8'),{url:'http://localhost/season-2027/drivers.html',runScripts:'outside-only'});const w=dom.window;w.fetch=async()=>({ok:true,json:async()=>JSON.parse(JSON.stringify(reference))});w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'));};for(const path of ['season-2027/selection-model.js','season-2027/results-data.js','js/data/driver-season-snapshots.js','season-2027/drivers.js'])w.eval(fs.readFileSync(path,'utf8'));return w;}
 it('filters tiers and names, sorts by price and retains adjusted Elite pricing',()=>{const w=load(),d=w.document;assert.equal(d.querySelectorAll('.browse-driver').length,15);const tier=d.getElementById('drivers-tier');tier.value='elite';tier.dispatchEvent(new w.Event('change'));assert.equal(d.querySelectorAll('.browse-driver').length,3);assert.match(d.querySelector('.browse-price').textContent,/£3.10\+6%£3.29/);const sort=d.getElementById('drivers-sort');sort.value='price-asc';sort.dispatchEvent(new w.Event('change'));assert.match(d.querySelector('.browse-driver').textContent,/Dan Cammish/);const search=d.getElementById('drivers-search');search.value='no match';search.dispatchEvent(new w.Event('input'));assert.equal(d.getElementById('drivers-empty').hidden,false);});
 it('shows distinct saved 2026 history and restores focus after closing a profile',()=>{const w=load(),d=w.document,button=d.querySelector('[data-driver="ash-sutton"]');button.focus();button.click();assert.equal(d.getElementById('driver-profile').open,true);assert.equal(d.getElementById('profile-price').textContent,'£3.29');assert.equal(d.getElementById('profile-championship-points').textContent,'350');assert.match(d.getElementById('profile-history').textContent,/602/);assert.match(d.getElementById('profile-history').textContent,/2026 fantasy points/);assert.match(d.getElementById('profile-results').textContent,/Thruxton/);assert.match(d.getElementById('profile-selection').href,/selection.html\?driver=ash-sutton/);d.getElementById('profile-close').click();assert.equal(d.activeElement,button);});
 it('shows cumulative historical points through the equivalent completed event only',async()=>{
  const reference=require('../data/season-stats/2026-event-reference.json');const w=load(),d=w.document;
  d.querySelector('[data-driver="ash-sutton"]').click();await new Promise(resolve=>setImmediate(resolve));
  const expected=reference.events.filter(e=>e.eventNumber<=5).reduce((sum,e)=>sum+e.drivers.find(driver=>driver.driverId==='ash-sutton').pointsTotal,0);
  const row=[...d.querySelectorAll('#profile-history .profile-line')].find(row=>row.textContent.includes('2026 points after 5 events'));
  assert.match(row.textContent,new RegExp(`${expected} pts`));
 });
 it('shows the lowest-scoring fantasy event and includes tied zero-point weekends',async()=>{
  const reference=JSON.parse(JSON.stringify(require('../data/season-stats/2026-event-reference.json')));
  for(const event of reference.events.slice(0,2))event.drivers.find(driver=>driver.driverId==='ash-sutton').pointsTotal=0;
  const w=load(reference),d=w.document;d.querySelector('[data-driver="ash-sutton"]').click();await new Promise(resolve=>setImmediate(resolve));
  const row=[...d.querySelectorAll('#profile-history .profile-line')].find(row=>row.textContent.includes('Lowest-scoring event'));
  assert.match(row.textContent,/Donington Park \(National\)/);assert.match(row.textContent,/Brands Hatch \(Indy\)/);assert.match(row.textContent,/0 pts/);
 });
 it('does not turn incomplete historical event records into a zero-point total',async()=>{
  const reference=JSON.parse(JSON.stringify(require('../data/season-stats/2026-event-reference.json')));reference.events[0].drivers=reference.events[0].drivers.filter(driver=>driver.driverId!=='ash-sutton');
  const w=load(reference),d=w.document;d.querySelector('[data-driver="ash-sutton"]').click();await new Promise(resolve=>setImmediate(resolve));
  assert.match(d.getElementById('profile-history').textContent,/Unavailable \(incomplete history\)/);
  const lowest=[...d.querySelectorAll('#profile-history .profile-line')].find(row=>row.textContent.includes('Lowest-scoring event'));assert.match(lowest.textContent,/Unavailable/);
 });
 it('explains missing historical and recent result records instead of inventing values',()=>{const w=load(),d=w.document;d.querySelector('[data-driver="mikey-pearson"]').click();assert.match(d.getElementById('profile-history').textContent,/No matching final 2026/);assert.match(d.getElementById('profile-results').textContent,/Unavailable/);});
});
