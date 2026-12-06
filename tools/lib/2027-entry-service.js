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
 if(process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8085'||process.env.FIREBASE_AUTH_EMULATOR_HOST!==require('./2027-local-project').authHost(require('./2027-local-project').localProject()))throw Error('Entry service requires the isolated 2027 emulators.');
 const admin=require('firebase-admin'),app=admin.initializeApp({projectId:require('./2027-local-project').localProject()},'local-entry-server'),service=createEntryService({db:app.firestore()}),resultsService=require('./2027-results-service').createResultsService({db:app.firestore()}),publicationService=require('./2027-publication-service').createPublicationService({db:app.firestore()}),publishedResults=require('./2027-published-results-service').createPublishedResultsService({db:app.firestore()}),checkingPack=require('./2027-checking-pack').createCheckingPackService({db:app.firestore()}),preparation=require('./2027-preparation-service').createPreparationService({db:app.firestore()}),engineRuns=require('./2027-engine-runs-service').createEngineRunsService({db:app.firestore()}),recovery=require('./2027-recovery-service').createRecoveryService({db:app.firestore()}),cutoffSnapshot=require('./2027-cutoff-service').createCutoffService({db:app.firestore()}),frozenCalculation=require('./2027-frozen-calculation-service').createFrozenCalculationService({db:app.firestore()}),frozenRecovery=require('./2027-recovery-service').createRecoveryService({db:app.firestore(),scope:'frozen-rehearsal'}),frozenResults=require('./2027-frozen-results-service').createFrozenResultsService({db:app.firestore()}),eventPreparation=require('./2027-event-preparation-service').createEventPreparationService({db:app.firestore()}),eventParticipants=require('./2027-event-participants-service').createEventParticipantsService({db:app.firestore()}),seasonDrivers=require('./2027-season-drivers-service').createSeasonDriversService({db:app.firestore()}),seasonPlayers=require('./2027-season-players-service').createSeasonPlayersService({db:app.firestore(),auth:app.auth()}),preparedEntry=require('./2027-prepared-entry-service').createPreparedEntryService({db:app.firestore()}),calendarCutoff=require('./2027-calendar-cutoff-service').createCalendarCutoffService({db:app.firestore()}),cutoffWorker=require('./2027-calendar-cutoff-service').createCalendarCutoffWorker({db:app.firestore(),onError:(eventId,error)=>console.warn('Calendar cutoff check:',eventId||'worker',error.message)});
 const calendarEngine=require('./2027-calendar-engine-service').createCalendarEngineService({db:app.firestore()});
 const seasonStatus=require('./2027-season-status-service').createSeasonStatusService({db:app.firestore()});
 const seasonStandings=require('./2027-season-status-service').createSeasonStatusService({db:app.firestore(),fullStandings:true});
 const calendarNextEvent=require('./2027-calendar-next-event-service').createCalendarNextEventService({db:app.firestore()});
 const currentEntry=require('./2027-current-entry-service').createCurrentEntryService({db:app.firestore(),legacyEntry:service,preparedEntry});
 const handler=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json');
  try{
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/clock'&&req.method==='GET'){
    const config=require('../../data/seasons/2027.json');
    const events=await Promise.all(config.events.map(async event=>{const snapshot=await app.firestore().doc(`seasons/2027/events/${event.id}`).get();const stored=snapshot.exists?snapshot.data():null;return {id:event.id,name:stored?.name||event.name,submissionCutoffAt:stored?.submissionCutoffAt||event.submissionCutoffAt,submissionCutoffStatus:stored?.submissionCutoffStatus||event.submissionCutoffStatus};}));
    res.end(JSON.stringify({serverNow:new Date().toISOString(),events}));return;
   }
   if(!['GET','POST'].includes(req.method))fail(405,'Method not allowed.');
   if(req.headers.origin&&req.headers.origin!==`http://${req.headers.host}`)fail(403,'Origin rejected.');
   const token=(req.headers.authorization||'').match(/^Bearer (.+)$/)?.[1];if(!token)fail(401,'Sign in required.');
   let identity;try{identity=await app.auth().verifyIdToken(token);const user=await app.auth().getUser(identity.uid);if(user.disabled)fail(401,'Account disabled.');identity.admin=identity.admin===true&&user.customClaims?.admin===true;}catch{fail(401,'Sign in required.');}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/published-results'){if(req.method!=='GET')fail(405,'Published results are read-only.');res.end(JSON.stringify(await publishedResults(identity,new URL(req.url,'http://localhost').searchParams.get('event'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/checking-pack'){if(req.method!=='GET')fail(405,'Checking-pack download is read-only.');const revision=Number(new URL(req.url,'http://localhost').searchParams.get('revision'));res.end(JSON.stringify(await checkingPack(identity,revision)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/next-event'&&req.method==='GET'){res.end(JSON.stringify(await preparation(identity)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/engine-runs'){if(req.method!=='GET')fail(405,'Saved engine review history is read-only.');res.end(JSON.stringify(await engineRuns(identity,new URL(req.url,'http://localhost').searchParams.get('id'),new URL(req.url,'http://localhost').searchParams.get('scope'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/cutoff-snapshot'&&req.method==='GET'){res.end(JSON.stringify(await cutoffSnapshot(identity)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/frozen-calculation'&&req.method==='GET'){res.end(JSON.stringify(await frozenCalculation(identity)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/recovery'&&![null,'frozen-rehearsal'].includes(new URL(req.url,'http://localhost').searchParams.get('scope')))fail(400,'Unknown recovery scope.');
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/frozen-results'&&req.method==='GET'){res.end(JSON.stringify(await frozenResults(identity)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/event-preparation'&&req.method==='GET'){res.end(JSON.stringify(await eventPreparation(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/event-participants'&&req.method==='GET'){res.end(JSON.stringify(await eventParticipants(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/season-drivers'&&req.method==='GET'){res.end(JSON.stringify(await seasonDrivers(identity)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/season-players'&&req.method==='GET'){res.end(JSON.stringify(await seasonPlayers(identity)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/prepared-entry'&&req.method==='GET'){res.end(JSON.stringify(await preparedEntry(identity.uid,new URL(req.url,'http://localhost').searchParams.get('eventId'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/calendar-cutoff'&&req.method==='GET'){res.end(JSON.stringify(await calendarCutoff(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/season-standings'){if(req.method!=='GET')fail(405,'Season standings are read-only.');res.end(JSON.stringify(await seasonStandings(identity.uid)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/season-status'){if(req.method!=='GET')fail(405,'Season status is read-only.');res.end(JSON.stringify(await seasonStatus(identity.uid)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/current-entry'){if(req.method!=='GET')fail(405,'Current event discovery is read-only.');res.end(JSON.stringify(await currentEntry(identity.uid)));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/calendar-next-event'&&req.method==='GET'){res.end(JSON.stringify(await calendarNextEvent(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/calendar-engine'&&req.method==='GET'){const url=new URL(req.url,'http://localhost');res.end(JSON.stringify(await calendarEngine(identity,url.searchParams.get('eventId'),undefined,url.searchParams.get('runId'))));return;}
   if(new URL(req.url,'http://localhost').pathname==='/api/2027/admin/calendar-results'&&req.method==='GET'){const eventId=new URL(req.url,'http://localhost').searchParams.get('eventId');if(!eventId)fail(400,'Select a calendar event.');res.end(JSON.stringify(await require('./2027-frozen-results-service').createFrozenResultsService({db:app.firestore(),calendarEventId:eventId})(identity)));return;}
   let payload;if(req.method==='POST'){let body='';for await(const chunk of req){body+=chunk;if(body.length>(req.url.startsWith('/api/2027/admin/')?131072:8192))fail(413,'Entry is too large.');}try{payload=JSON.parse(body);}catch{fail(400,'Invalid JSON entry.');}}
   const result=req.url.startsWith('/api/2027/admin/calendar-next-event')?await calendarNextEvent(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'),payload):req.url.startsWith('/api/2027/admin/calendar-engine')?await calendarEngine(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'),payload):req.url.startsWith('/api/2027/admin/calendar-results')?await require('./2027-frozen-results-service').createFrozenResultsService({db:app.firestore(),calendarEventId:new URL(req.url,'http://localhost').searchParams.get('eventId')||'invalid'})(identity,payload):req.url.startsWith('/api/2027/admin/calendar-cutoff')?await calendarCutoff(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'),payload):req.url.startsWith('/api/2027/prepared-entry')?await preparedEntry(identity.uid,new URL(req.url,'http://localhost').searchParams.get('eventId'),payload):req.url.startsWith('/api/2027/admin/season-players')?await seasonPlayers(identity,payload):req.url.startsWith('/api/2027/admin/season-drivers')?await seasonDrivers(identity,payload):req.url.startsWith('/api/2027/admin/event-participants')?await eventParticipants(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'),payload):req.url.startsWith('/api/2027/admin/event-preparation')?await eventPreparation(identity,new URL(req.url,'http://localhost').searchParams.get('eventId'),payload):req.url.startsWith('/api/2027/admin/frozen-results')?await frozenResults(identity,payload):req.url.startsWith('/api/2027/admin/frozen-calculation')?await frozenCalculation(identity,payload):req.url.startsWith('/api/2027/admin/cutoff-snapshot')?await cutoffSnapshot(identity,payload):req.url.startsWith('/api/2027/admin/recovery')?await (new URL(req.url,'http://localhost').searchParams.get('scope')==='frozen-rehearsal'?frozenRecovery:recovery)(identity,payload):req.url.startsWith('/api/2027/admin/next-event')?await preparation(identity,payload):req.url.startsWith('/api/2027/admin/publication')?await publicationService(identity,payload):req.url.startsWith('/api/2027/admin/results-draft')?await resultsService(identity,payload):await service(identity.uid,payload);
   res.end(JSON.stringify(result));
  }catch(error){res.statusCode=error.status||503;res.end(JSON.stringify({error:error.status?error.message:'Local entry service unavailable. Check the emulators and season setup.'}));}
 };
 cutoffWorker.start();cutoffWorker.tick().catch(error=>console.warn('Calendar cutoff startup:',error.message));handler.stopCutoffWorker=()=>cutoffWorker.stop();return handler;
}
module.exports={createEntryService,createLocalHandler};
