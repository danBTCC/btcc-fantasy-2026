const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('Admin shared results and Forever Forward',()=>{
 it('uses step 3 results once and calculates in step 4 without fabricating starting grids',()=>{
 const dom=new JSDOM(fs.readFileSync('season-2027/admin.html','utf8'),{url:'http://localhost/season-2027/admin.html#weekend',runScripts:'outside-only'}),w=dom.window,d=w.document;
 try{for(const file of ['gameplay-model','overall-scoring','standalone-scoring','results-data','results-draft-fixture','result-entry-checks','admin-forward'])w.eval(fs.readFileSync(`season-2027/${file}.js`,'utf8'));
 assert.match(d.getElementById('admin-forward').closest('li').textContent,/Enter official results/);assert.match(d.getElementById('admin-forward-preview').closest('li').textContent,/Preview scoring/);
 const race=d.getElementById('admin-results-race');for(let i=0;i<3;i++){race.value=String(i);race.dispatchEvent(new w.Event('change'));for(const input of d.querySelectorAll('[data-field=start]')){assert.equal(input.value,'');input.value='20';input.dispatchEvent(new w.Event('input'));}}
 const output=d.getElementById('admin-forward-preview');assert.match(output.textContent,/Forever Forward · scoring preview/);const before=output.textContent;
 const finish=d.querySelector('[data-field=finish]');finish.value='1';finish.dispatchEvent(new w.Event('input'));assert.notEqual(output.textContent,before);
 const event=d.getElementById('admin-event');event.value='next';event.dispatchEvent(new w.Event('change'));assert.match(output.textContent,/after results are entered/);assert.equal(d.querySelectorAll('[data-field=start]').length,0);
 }finally{w.close();}
 });
});
it('uses R2P Fastest Lap and status changes in the shared Overall preview',()=>{
 const dom=new JSDOM(fs.readFileSync('season-2027/admin.html','utf8'),{url:'http://localhost/season-2027/admin.html#weekend',runScripts:'outside-only'}),w=dom.window,d=w.document;try{for(const file of ['gameplay-model','overall-scoring','standalone-scoring','results-data','results-draft-fixture','result-entry-checks','admin-forward'])w.eval(fs.readFileSync(`season-2027/${file}.js`,'utf8'));const session=d.getElementById('admin-results-race');session.value='r2p';session.dispatchEvent(new w.Event('change'));assert.equal(d.querySelectorAll('[data-field=start]').length,0);const check=d.querySelector('#admin-forward input[type=checkbox]');const prior=d.getElementById('admin-forward-preview').textContent;check.checked=true;check.dispatchEvent(new w.Event('change'));assert.notEqual(d.getElementById('admin-forward-preview').textContent,prior);const status=d.querySelector('#admin-forward table select');status.value='DSQ';status.dispatchEvent(new w.Event('change'));assert.equal(check.disabled,true);assert.match(d.querySelector('#admin-forward tbody tr td:last-child').textContent,/0 pts/);assert.match(d.getElementById('admin-forward-preview').textContent,/Fictional calculation example/);}finally{w.close();}
});
it('switches standalone championship previews without changing shared Overall scores',()=>{
 const dom=new JSDOM(fs.readFileSync('season-2027/admin.html','utf8'),{url:'http://localhost/season-2027/admin.html#weekend',runScripts:'outside-only'}),w=dom.window,d=w.document;try{for(const file of ['gameplay-model','overall-scoring','standalone-scoring','results-data','results-draft-fixture','result-entry-checks','admin-forward'])w.eval(fs.readFileSync(`season-2027/${file}.js`,'utf8'));const previous=d.querySelector('#admin-forward-preview tbody').textContent;
 function choose(value){const select=d.getElementById('admin-scoring-championship');select.value=value;select.dispatchEvent(new w.Event('change'));}
 choose('jacksears');assert.match(d.getElementById('admin-forward-preview').textContent,/frozen category field 6/);choose('qualifying');assert.match(d.getElementById('admin-forward-preview').textContent,/frozen full-grid field 22/);choose('overall');assert.equal(d.querySelector('#admin-forward-preview tbody').textContent,previous);
 }finally{w.close();}
});
