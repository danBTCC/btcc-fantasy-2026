const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('2027 connected account UI',()=>{
 let dom;afterEach(()=>dom?.window.close());
 it('uses emulator identity and real 2027 values, clears credentials and signs out',async()=>{
  dom=new JSDOM(fs.readFileSync('season-2027/account.html','utf8'),{url:'http://localhost/season-2027/account.html?backend=emulator',runScripts:'outside-only'});
  const w=dom.window,d=w.document;let listener,credentials;
  const session={subscribe(fn){listener=fn;fn({status:'signed-out',user:null});},async signIn(email,password){credentials=[email,password];listener({status:'ready',user:{uid:'test',name:'Local',email,admin:false},season:{status:'draft'},player:{displayName:'Actual test player',budgetPence:null,boostPence:null,points:{overall:0},sldDriverId:null}});},async signOut(){listener({status:'signed-out',user:null});}};
  w.BTCC2027Connection=Promise.resolve({session});w.eval(fs.readFileSync('season-2027/account.js','utf8'));w.eval(fs.readFileSync('season-2027/connected-account.js','utf8'));await Promise.resolve();
  assert.equal(d.querySelector('.account-sign-in').textContent,'Sign in');assert.equal(d.querySelector('input[type=password]').disabled,false);
  d.querySelector('input[type=email]').value='local@example.test';d.querySelector('input[type=password]').value='test-password';d.getElementById('connected-signin').dispatchEvent(new w.Event('submit',{cancelable:true}));await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(credentials,['local@example.test','test-password']);assert.equal(d.querySelector('input[type=password]').value,'');assert.equal(d.getElementById('account-profile-name').textContent,'Actual test player');assert.match(d.querySelector('.account-season').textContent,/Not configured/);assert.equal(d.querySelector('[data-admin-preview-link]').hidden,true);
  d.getElementById('account-page-signout').click();await Promise.resolve();assert.equal(d.getElementById('account-signin-view').hidden,false);
 });
});
