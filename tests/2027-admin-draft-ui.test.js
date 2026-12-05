const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('2027 saved Admin results draft UI',()=>{
 it('saves edits through authenticated service and reloads them in a fresh page',async()=>{
 let record=null;
 async function load(){const dom=new JSDOM(fs.readFileSync('season-2027/admin.html','utf8'),{url:'http://localhost/season-2027/admin.html?backend=emulator#weekend',runScripts:'outside-only'}),w=dom.window;w.confirm=()=>true;
 w.BTCCAdminReady=Promise.resolve({session:{getIdToken:async()=> 'local-admin-token'}});w.fetch=async(url,options)=>{if(url==='/api/2027/admin/publication')return {ok:true,json:async()=>({publication:null})};assert.equal(url,'/api/2027/admin/results-draft');assert.equal(options.headers.Authorization,'Bearer local-admin-token');if(options.method==='POST'){const data=JSON.parse(options.body);record={draft:data.draft,revision:(record?.revision||0)+1,savedBy:'admin'};}return {ok:true,json:async()=>({record:record?structuredClone(record):null})};};
 for(const file of ['gameplay-model','overall-scoring','standalone-scoring','results-data','results-draft-fixture','result-entry-checks'])w.eval(fs.readFileSync(`season-2027/${file}.js`,'utf8'));await w.eval(fs.readFileSync('season-2027/admin-forward.js','utf8'));return dom;}
 let dom=await load();try{const w=dom.window,d=w.document,input=d.querySelector('[data-field=start]');input.value='15';input.dispatchEvent(new w.Event('input'));d.getElementById('admin-draft-save').click();await new Promise(resolve=>setImmediate(resolve));assert.equal(record.draft.drivers[0].races[0].start,15);assert.match(d.getElementById('admin-draft-message').textContent,/revision 1 saved/);assert.equal(w.localStorage.length,0);w.close();dom=await load();assert.equal(dom.window.document.querySelector('[data-field=start]').value,'15');assert.match(dom.window.document.getElementById('admin-draft-message').textContent,/revision 1 loaded/);}finally{dom.window.close();}
 });
});
