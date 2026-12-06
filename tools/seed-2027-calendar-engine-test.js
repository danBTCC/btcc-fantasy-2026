#!/usr/bin/env node
'use strict';
// A separate, create-only emulator project for owner testing. Never targets the main demo.
async function main(){
 const projectId=require('./lib/2027-local-project').localProject();if(projectId==='demo-btcc-2027'||process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8085'||process.env.FIREBASE_AUTH_EMULATOR_HOST!=='127.0.0.1:9101')throw Error('Use a new demo-btcc-2027-review-* project and both explicit loopback emulators.');
 const admin=require('firebase-admin'),app=admin.initializeApp({projectId},'isolated-calendar-review-seed');
 try{const db=app.firestore(),auth=app.auth();if((await db.doc('seasons/2027').get()).exists)throw Error('This test project already exists. No records have been replaced.');
  const fixture=await require('../tests/helpers/2027-calendar-engine-db').setupEngine();await fixture.service(fixture.admin,fixture.eventId,fixture.ranking);
  const batch=db.batch();for(const [path,data]of fixture.records){if(path==='seasons/2027'||path==='seasons/2027/players/p'||path.startsWith('seasons/2027/events/')||path.startsWith('seasons/2027/event_cutoff_snapshots/')||path.startsWith('seasons/2027/calendar_result_')||path.startsWith('seasons/2027/calendar_engine_rankings/'))batch.create(db.doc(path),data);}
  batch.create(db.doc('seasons/2027/runtime/current_event'),{eventId:'event_01',status:'locked'});batch.create(db.doc('seasons/2027/local_test/scenario'),{kind:'isolated-calendar-engine-review',fictional:true,createdAt:new Date().toISOString()});await batch.commit();
  await auth.createUser({uid:'p',email:'admin@example.test',password:'Example2027!',displayName:'Calendar Engine Test'});await auth.setCustomUserClaims('p',{admin:true});
  const environment=await require('@firebase/rules-unit-testing').initializeTestEnvironment({projectId,firestore:{host:'127.0.0.1',port:8085,rules:require('node:fs').readFileSync('firestore.rules','utf8')}});await environment.cleanup();
  console.log(JSON.stringify({projectId,eventId:'event_01',expectedWeekendPoints:153,credentials:'admin@example.test / Example2027!',note:'New separate emulator project only. Main demo, Alex selections and production unchanged.'},null,2));
 }finally{await app.delete();}
}
if(require.main===module)main().catch(error=>{console.error(error.message);process.exitCode=1;});module.exports={main};
