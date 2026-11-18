const {randomUUID}=require('node:crypto'),assert=require('node:assert/strict'),admin=require('firebase-admin'),{fixture,createResultsService}=require('../tools/lib/2027-results-service'),{createPublicationService}=require('../tools/lib/2027-publication-service');
const enabled=process.env.FIRESTORE_EMULATOR_HOST==='127.0.0.1:8085';
(enabled?describe:describe.skip)('Firestore example publication transactions',function(){
 this.timeout(20000);let app,db,drafts,publish;const identity={uid:'test-admin',admin:true};
 before(()=>{app=admin.initializeApp({projectId:'demo-btcc-pub-'+randomUUID().slice(0,8)},'publication-integration');db=app.firestore();drafts=createResultsService({db});publish=createPublicationService({db});});
 // Closes only the SDK connection; no stored records are deleted or cleaned up.
 after(async()=>{if(app)await app.delete();});
 it('publishes atomically, is idempotent on concurrent confirmation and rejects stale review',async()=>{
 const draft=structuredClone(fixture);draft.sources=['r2p','r1','r2','r3'].map(name=>'https://example.test/'+name);draft.drivers.forEach((driver,i)=>driver.races.forEach(r=>r.start=i+1));
 const player=db.doc('seasons/2027/players/publication-test-player');await player.create({points:777});await drafts(identity,{draft,revision:0});const reviewed=await publish(identity,{action:'review',revision:1});assert.deepEqual(reviewed.errors,[]);
 const results=await Promise.all([publish(identity,{action:'publish',revision:1,reviewToken:reviewed.reviewToken}),publish(identity,{action:'publish',revision:1,reviewToken:reviewed.reviewToken})]);assert.equal(results.filter(r=>!r.alreadyPublished).length,1);assert.equal(results.filter(r=>r.alreadyPublished).length,1);
 assert.equal((await db.doc('seasons/2027/example_publications/example-thruxton/revisions/revision_1').get()).data().revision,1);assert.equal((await player.get()).data().points,777);
 draft.drivers[0].races[2].status='DSQ';await drafts(identity,{draft,revision:1});await assert.rejects(publish(identity,{action:'publish',revision:1,reviewToken:reviewed.reviewToken}),/changed/);assert.equal((await db.doc('seasons/2027/example_publications/example-thruxton').get()).data().revision,1);
 });
});
