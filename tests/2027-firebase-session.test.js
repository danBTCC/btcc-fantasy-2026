const assert=require('node:assert/strict');
const {createSession}=require('../season-2027/firebase-session');
describe('2027 connected account session',()=>{
 it('reads the same authenticated UID only from the 2027 season paths without writes',async()=>{
  const calls=[],states=[];let observer;
  const auth={onAuthStateChanged:fn=>{observer=fn;return()=>{};}};
  const db={collection:name=>({doc:id=>{const path=`${name}/${id}`;return {get:async()=>{calls.push(path);return {exists:true,data:()=>({status:'draft'})};},collection:child=>({doc:uid=>({get:async()=>{calls.push(`${path}/${child}/${uid}`);return {exists:true,data:()=>({budgetPence:null,points:{overall:0}})};}})})};}})};
  const stop=createSession(auth,db).subscribe(state=>states.push(state));
  await observer({uid:'same-uid',displayName:'Player',getIdTokenResult:async()=>({claims:{}})});
  assert.deepEqual(calls.sort(),['seasons/2027','seasons/2027/players/same-uid']);assert.equal(states.at(-1).status,'ready');assert.equal(states.at(-1).player.budgetPence,null);assert.equal(states.at(-1).user.admin,false);stop();
 });
 it('drops a stale player read after sign-out rather than showing the prior account',async()=>{
  let observer,resolve;const states=[],pending=new Promise(done=>resolve=done);
  const auth={onAuthStateChanged:fn=>{observer=fn;return()=>{};}};
  const ref={get:()=>pending,collection:()=>({doc:()=>({get:()=>pending})})};
  createSession(auth,{collection:()=>({doc:()=>ref})}).subscribe(state=>states.push(state));
  const loading=observer({uid:'a',getIdTokenResult:async()=>({claims:{}})});await observer(null);resolve({exists:true,data:()=>({})});await loading;
  assert.equal(states.at(-1).status,'signed-out');assert.equal(states.at(-1).player,null);
 });
});
