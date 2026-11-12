const assert=require('node:assert/strict');
const admin=require('firebase-admin');
const firebase=require('firebase/compat/app');require('firebase/compat/auth');require('firebase/compat/firestore');
const {createSession}=require('../season-2027/firebase-session');
const enabled=process.env.FIRESTORE_EMULATOR_HOST==='127.0.0.1:8085'&&process.env.FIREBASE_AUTH_EMULATOR_HOST==='127.0.0.1:9099';
(enabled?describe:describe.skip)('2027 real Firebase SDK emulator connection',function(){
 this.timeout(20000);let server,client,auth,db,session;
 const email='returning@example.test',password='Example2027!';
 before(async()=>{
  server=admin.initializeApp({projectId:'demo-btcc-2027'},'server-test');await server.auth().createUser({uid:'returning-uid',email,password,displayName:'Returning Player'});
  await server.firestore().doc('players/returning-uid').set({budget:9999,sldDriverId:'old-2026',points:9999});
  await server.firestore().doc('seasons/2027').set({status:'draft',submissionsOpen:false});
  await server.firestore().doc('seasons/2027/players/returning-uid').set({uid:'returning-uid',displayName:'Returning Player',budgetPence:null,boostPence:null,points:{overall:0},sldDriverId:null});
  await server.firestore().doc('seasons/2027/players/other-uid').set({budgetPence:1000});
  client=firebase.initializeApp({projectId:'demo-btcc-2027',apiKey:'local-only'},'client-test');auth=client.auth();auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db=client.firestore();db.useEmulator('127.0.0.1',8085);session=createSession(auth,db,{persistence:'none'});
 });
 after(async()=>{if(client){await auth.signOut();await db.terminate();await client.delete();}if(server)await server.delete();});
 function waitFor(status){let stop;const promise=new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error(`Timed out waiting for ${status}`)),10000);stop=session.subscribe(state=>{if(state.status===status){clearTimeout(timeout);resolve(state);}});});return {promise,stop:()=>stop()};}
 it('signs into an existing identity and reads fresh 2027 state without transferring 2026 values',async()=>{
  await session.signIn(email,password);const pending=waitFor('ready');const state=await pending.promise;pending.stop();assert.equal(state.user.uid,'returning-uid');assert.equal(state.player.budgetPence,null);assert.equal(state.player.points.overall,0);assert.equal(state.player.sldDriverId,null);assert.equal(state.season.submissionsOpen,false);
  const legacy=(await server.firestore().doc('players/returning-uid').get()).data();assert.equal(legacy.budget,9999);assert.equal(legacy.sldDriverId,'old-2026');
 });
 it('blocks other-player reads, season listing and competitive writes',async()=>{
  await assert.rejects(db.doc('seasons/2027/players/other-uid').get(),error=>error.code==='permission-denied');
  await assert.rejects(db.collection('seasons/2027/players').get(),error=>error.code==='permission-denied');
  await assert.rejects(db.doc('seasons/2027/players/returning-uid').update({budgetPence:100000}),error=>error.code==='permission-denied');
  await assert.rejects(db.doc('seasons/2027/submissions/example/entries/returning-uid').set({uid:'returning-uid'}),error=>error.code==='permission-denied');
 });
 it('persists account entries transactionally and refuses cutoff edits in real Firestore',async()=>{
  const {createEntryService}=require('../tools/lib/2027-entry-service');const {demo}=require('../season-2027/selection-model');
  const eventRef=server.firestore().doc('seasons/2027/events/event_01'),previous=await eventRef.get();
  try{
  await eventRef.set({eventNumber:1,name:'Local test',localEntryTestingEnabled:true,submissionsOpen:true,submissionOpensAt:'2027-04-01T00:00:00Z',submissionCutoffAt:'2027-04-10T13:00:00Z',drivers:demo.drivers});
  await server.firestore().doc('seasons/2027/players/returning-uid').update({budgetPence:1000,boostPence:0});
  let clock=Date.parse('2027-04-10T12:59:59Z');const service=createEntryService({db:server.firestore(),now:()=>clock});
  const entry={ids:['ash-sutton','tom-ingram','dan-cammish'],sldDriverId:'ash-sutton',revision:0};
  const results=await Promise.allSettled([service('returning-uid',entry),service('returning-uid',entry)]);assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
  assert.equal((await service('returning-uid')).entry.spentPence,906);clock=Date.parse('2027-04-10T13:00:00Z');
  await assert.rejects(service('returning-uid',{...entry,revision:1}),/cutoff/);assert.equal((await service('returning-uid')).locked,true);
  }finally{if(previous.exists)await eventRef.set(previous.data());else await eventRef.delete();await server.firestore().doc('seasons/2027/submissions/event_01/entries/returning-uid').delete();}
 });
 it('reports missing enrolment and denies reads after sign-out',async()=>{
  await server.firestore().doc('seasons/2027/players/returning-uid').delete();const pending=waitFor('not-enrolled');await pending.promise;pending.stop();
  await session.signOut();const out=waitFor('signed-out');await out.promise;out.stop();
  await assert.rejects(db.doc('seasons/2027').get({source:'server'}),error=>error.code==='permission-denied');
 });
});
