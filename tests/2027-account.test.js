const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
describe('2027 account preview',()=>{
 let dom;afterEach(()=>dom?.window.close());
 const key='btcc:2027:account-preview:v1';
 function load(page='account.html',state,query=''){
  dom=new JSDOM(fs.readFileSync(`season-2027/${page}`,'utf8'),{url:`http://localhost/season-2027/${page}${query}`,runScripts:'outside-only'});if(state!==undefined)dom.window.localStorage.setItem(key,JSON.stringify(state));dom.window.eval(fs.readFileSync('season-2027/account.js','utf8'));return dom.window;
 }
 it('provides profile and sign-out access across all player pages',()=>{
  for(const page of ['index','selection','drivers','results','standings','pot','news']){
   const w=load(`${page}.html`),d=w.document;
   assert.match(d.querySelector('.account-menu summary').textContent,/Alex/);
   assert.match(d.querySelector('.account-popup a').href,/account.html#profile/);
   d.querySelector('.account-popup button').click();
   assert.match(d.querySelector('.account-sign-in').href,/account.html\?return=/);
   assert.equal(JSON.parse(w.localStorage.getItem(key)).signedIn,false);dom.window.close();
  }
 });
 it('switches disabled-credential sign-in preview into the example profile and back',()=>{
  const w=load('account.html',{signedIn:false,name:'Alex'},'?return=selection.html%3Fdriver%3Dash-sutton'),d=w.document;
  assert.equal(d.getElementById('account-signin-view').hidden,false);
  assert.equal(d.querySelector('input[type="password"]').disabled,true);
  d.getElementById('account-demo-signin').click();
  assert.equal(d.getElementById('account-profile-view').hidden,false);
  assert.match(d.getElementById('account-continue').href,/selection.html\?driver=ash-sutton/);
  assert.match(d.getElementById('account-message').textContent,/No real credentials/);
  d.getElementById('account-page-signout').click();
  assert.equal(d.getElementById('account-signin-view').hidden,false);
  assert.match(d.getElementById('account-message').textContent,/No Firebase session/);
 });
 it('saves only the example name and renders it as text',()=>{
  const w=load(),d=w.document,input=d.getElementById('account-display-name');input.value='<img src=x onerror=alert(1)>';
  d.getElementById('account-name-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  assert.equal(d.querySelector('#account-profile-name img'),null);
  assert.equal(d.getElementById('account-profile-name').textContent,input.value);
  assert.deepEqual(Object.keys(JSON.parse(w.localStorage.getItem(key))).sort(),['name','signedIn']);
 });
 it('rejects external return destinations and keeps reset/register actions local',()=>{
  const w=load('account.html',{signedIn:false,name:'Alex'},'?return=https%3A%2F%2Fexample.com'),d=w.document;
  assert.match(d.getElementById('account-continue').href,/index.html#home/);
  d.getElementById('account-password-help').click();assert.match(d.getElementById('account-message').textContent,/sends no email/);
  d.getElementById('account-new-player').click();assert.match(d.getElementById('account-message').textContent,/existing account/);
 });
 it('closes the header disclosure with Escape and restores focus',()=>{
  const w=load('results.html'),d=w.document,menu=d.querySelector('.account-menu');menu.open=true;
  d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal(menu.open,false);assert.equal(d.activeElement,menu.querySelector('summary'));
 });
});
