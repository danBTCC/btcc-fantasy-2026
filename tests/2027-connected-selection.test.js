const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');const {eventOne}=require('../season-2027/selection-model');
describe('Account-linked My Garage UI',()=>{
 it('loads account picks rather than browser drafts and saves through the authenticated API',async()=>{
 const dom=new JSDOM(fs.readFileSync('season-2027/selection.html','utf8'),{url:'http://localhost/season-2027/selection.html?backend=emulator&event=1',runScripts:'outside-only'}),w=dom.window,d=w.document;try{w.matchMedia=()=>({matches:false,addEventListener(){}});w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};w.HTMLDialogElement.prototype.close=function(){this.open=false;};let saved=null;
 const account={status:'ready',user:{uid:'local-user'}};w.BTCC2027Connection=Promise.resolve({session:{subscribe(fn){queueMicrotask(()=>fn(account));return()=>{};},async getIdToken(){return 'local-test-token';}}});
 const remote={context:{...eventOne().demo,eventId:'event_01'},entry:null,event:{name:'Donington Park',submissionCutoffAt:'2099-04-10T13:00:00Z'},open:true,locked:false};
 w.fetch=async(url,options)=>{assert.equal(options.headers.Authorization,'Bearer local-test-token');if(options.method==='POST'){saved=JSON.parse(options.body);remote.entry={...saved,revision:1};}return {ok:true,json:async()=>structuredClone(remote)};};
 for(const file of ['gameplay-model','selection-model'])w.eval(fs.readFileSync(`season-2027/${file}.js`,'utf8'));const ready=w.eval(fs.readFileSync('season-2027/selection.js','utf8'));for(const file of ['sld-model','sld'])w.eval(fs.readFileSync(`season-2027/${file}.js`,'utf8'));await ready;
 for(const id of ['ash-sutton','tom-ingram','dan-cammish'])d.querySelector(`[data-id="${id}"]`).click();d.getElementById('sld-choice').value='ash-sutton';d.getElementById('sld-choice').dispatchEvent(new w.Event('change'));d.getElementById('sld-save').click();d.getElementById('pick-review').click();d.getElementById('pick-save').click();await new Promise(resolve=>setImmediate(resolve));assert.equal(saved.sldDriverId,'ash-sutton');assert.equal(saved.revision,0);assert.equal(d.getElementById('pick-remaining').textContent,'£0.94');assert.equal(w.localStorage.length,0);assert.match(d.getElementById('pick-feedback').textContent,/saved to your local 2027 account/);
 }finally{w.close();}
 });
});
