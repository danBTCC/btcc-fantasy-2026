#!/usr/bin/env node
const admin=require('firebase-admin');
const {buildFoundation}=require('./lib/season-foundation');
async function main(){
 if(process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8085'||process.env.FIREBASE_AUTH_EMULATOR_HOST!=='127.0.0.1:9099')throw new Error('This fixture tool only runs against the configured local 2027 emulators.');
 const app=admin.initializeApp({projectId:'demo-btcc-2027'});
 try{
  const auth=app.auth(),db=app.firestore(),uid='example-returning-player';
  try{await auth.getUser(uid);}catch(error){if(error.code!=='auth/user-not-found')throw error;await auth.createUser({uid,email:'alex@example.test',password:'Example2027!',displayName:'Alex Local Test'});}
  const config=JSON.parse(JSON.stringify(require('../data/seasons/2027.json')));config.players=[{id:uid,name:'Alex Local Test'}];
  for(const row of buildFoundation(config))try{await db.doc(row.path).create(row.data);}catch(error){if(error.code!==6)throw error;}
  const {demo}=require('../season-2027/selection-model');
  const event={...config.events[0],eventNumber:1,submissionOpensAt:'2026-11-01T00:00:00+00:00',submissionsOpen:true,localEntryTestingEnabled:true,drivers:demo.drivers.map(driver=>({...driver,tier:null,pricePence:driver.basePricePence,premiumPercent:0,consecutiveSelections:0}))};
  if(process.argv.includes('--refresh-entry-fixture'))await db.doc('seasons/2027/events/event_01').set(event);
  else try{await db.doc('seasons/2027/events/event_01').create(event);}catch(error){if(error.code!==6)throw error;}
  const localPlayer=db.doc('seasons/2027/players/'+uid),existing=(await localPlayer.get()).data();
  if(existing.budgetPence===null||existing.boostPence===null)await localPlayer.update({budgetPence:config.startingValues.playerBudgetPence,boostPence:config.startingValues.playerBoostPence});
  if(process.argv.includes('--with-admin')){
   const adminUid='example-results-admin';try{await auth.getUser(adminUid);}catch(error){if(error.code!=='auth/user-not-found')throw error;await auth.createUser({uid:adminUid,email:'admin@example.test',password:'Example2027!',displayName:'Local Results Admin'});}
   await auth.setCustomUserClaims(adminUid,{admin:true});
   const adminConfig=JSON.parse(JSON.stringify(config));adminConfig.players=[{id:adminUid,name:'Local Results Admin'}];const row=buildFoundation(adminConfig).find(row=>row.path.endsWith('/players/'+adminUid));
   try{await db.doc(row.path).create(row.data);}catch(error){if(error.code!==6)throw error;}
   console.log('Local administrator: admin@example.test / Example2027!');
  }
  console.log('Local test account: alex@example.test / Example2027!');
  console.log('Demo Firebase only. No production project was contacted.');
  if(process.argv.includes('--refresh-entry-fixture'))console.log('Named Event 1 fixture refreshed. Existing entries retained.');
 }finally{await app.delete();}
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
