// Local demo service only. No service key or production fallback.
const {createSelection}=require('../../season-2027/selection-model');
const {availableBudget}=require('../../season-2027/gameplay-model');
function fail(status,message){const error=new Error(message);error.status=status;throw error;}
function createEntryService({db,now=()=>Date.now()}){
 return async function entry(uid,payload){
  if(!uid||uid.includes('/'))fail(401,'Sign in required.');
  return db.runTransaction(async tx=>{
   const eventRef=db.doc('seasons/2027/events/event_01'),playerRef=db.doc(`seasons/2027/players/${uid}`),entryRef=db.doc(`seasons/2027/submissions/event_01/entries/${uid}`);
   const [eventSnap,playerSnap,entrySnap]=await Promise.all([tx.get(eventRef),tx.get(playerRef),tx.get(entryRef)]);
   if(!eventSnap.exists||!playerSnap.exists)fail(403,'Event or 2027 enrolment is unavailable.');
   const event=eventSnap.data(),player=playerSnap.data(),stored=entrySnap.exists?entrySnap.data():null;
   if(event.localEntryTestingEnabled!==true||event.eventNumber!==1)fail(403,'Local Event 1 entry testing is not enabled.');
   const cutoff=Date.parse(event.submissionCutoffAt),opens=Date.parse(event.submissionOpensAt),clock=now();
   if(!Number.isFinite(cutoff)||!Number.isFinite(opens)||!Array.isArray(event.drivers))fail(503,'Event setup is incomplete.');
   const locked=clock>=cutoff,open=clock>=opens&&!locked&&event.submissionsOpen===true;
   const budgetPence=availableBudget({basePence:player.budgetPence,boostPence:player.boostPence,teamBonus:player.teamBonus,eventId:'event_01'});
   const context={eventOne:true,eventId:'event_01',budgetPence,minimumDrivers:3,maximumDrivers:6,tierLimits:{},drivers:event.drivers.map(driver=>({...driver,tier:null,premiumPercent:0,pricePence:driver.basePricePence,consecutiveSelections:0}))};
   for(const driver of context.drivers)if(!Number.isFinite(driver.basePricePence)||driver.basePricePence<10)fail(503,'Driver price setup is invalid.');
   let saved=stored;
   if(payload!==undefined){
    if(!open)fail(409,locked?'The submission cutoff has passed. Your entry is locked.':'Submissions are not open.');
    if(!payload||Object.keys(payload).some(key=>!['ids','sldDriverId','revision'].includes(key)))fail(400,'Unexpected entry fields.');
    if(payload.revision!==(stored?.revision||0))fail(409,'Your entry changed in another session. Reload before editing.');
    const model=createSelection(context);
    try{model.setSld(payload.sldDriverId??null);const state=model.evaluate(payload.ids);if(!state.valid)fail(400,state.errors.join(' '));
     saved={uid,eventId:'event_01',ids:payload.ids,sldDriverId:payload.sldDriverId??null,spentPence:state.spentPence,predictedPoints:state.predictedPoints,budgetPence,revision:(stored?.revision||0)+1,submittedAt:new Date(clock).toISOString()};
    }catch(error){if(error.status)throw error;fail(400,error.message);}
    tx.set(entryRef,saved);
   }
   return {context,event:{id:'event_01',name:event.name,startDate:event.startDate,submissionCutoffAt:event.submissionCutoffAt},entry:saved,open,locked,serverNow:new Date(clock).toISOString()};
  });
 };
}
function createLocalHandler(){
 if(process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8085'||process.env.FIREBASE_AUTH_EMULATOR_HOST!=='127.0.0.1:9099')throw Error('Entry service requires the isolated 2027 emulators.');
 const admin=require('firebase-admin'),app=admin.initializeApp({projectId:'demo-btcc-2027'},'local-entry-server'),service=createEntryService({db:app.firestore()}),resultsService=require('./2027-results-service').createResultsService({db:app.firestore()}),publicationService=require('./2027-publication-service').createPublicationService({db:app.firestore()}),publishedResults=require('./2027-published-results-service').createPublishedResultsService({db:app.firestore()});
 return async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json');
  try{
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/clock'&&req.method==='GET'){
    const config=require('../../data/seasons/2027.json');
    const events=await Promise.all(config.events.map(async event=>{const snapshot=await app.firestore().doc(`seasons/2027/events/${event.id}`).get();const stored=snapshot.exists?snapshot.data():null;return {id:event.id,name:stored?.name||event.name,submissionCutoffAt:stored?.submissionCutoffAt||event.submissionCutoffAt};}));
    res.end(JSON.stringify({serverNow:new Date().toISOString(),events}));return;
   }
   if(!['GET','POST'].includes(req.method))fail(405,'Method not allowed.');
   if(req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`)fail(403,'Origin rejected.');
   const token=(req.headers.authorization||'').match(/^Bearer (.+)$/)?.[1];if(!token)fail(401,'Sign in required.');
   let identity;try{identity=await app.auth().verifyIdToken(token);const user=await app.auth().getUser(identity.uid);if(user.disabled)fail(401,'Account disabled.');identity.admin=identity.admin===true&&user.customClaims?.admin===true;}catch{fail(401,'Sign in required.');}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/published-results'){if(req.method!=='GET')fail(405,'Published results are read-only.');res.end(JSON.stringify(await publishedResults()));return;}
   let payload;if(req.method==='POST'){let body='';for await(const chunk of req){body+=chunk;if(body.length>(req.url.startsWith('/api/2027/admin/')?131072:8192))fail(413,'Entry is too large.');}try{payload=JSON.parse(body);}catch{fail(400,'Invalid JSON entry.');}}
   const result=req.url.startsWith('/api/2027/admin/publication')?await publicationService(identity,payload):req.url.startsWith('/api/2027/admin/results-draft')?await resultsService(identity,payload):await service(identity.uid,payload);
   res.end(JSON.stringify(result));
  }catch(error){res.statusCode=error.status||503;res.end(JSON.stringify({error:error.status?error.message:'Local entry service unavailable. Check the emulators and season setup.'}));}
 };
}
module.exports={createEntryService,createLocalHandler};
