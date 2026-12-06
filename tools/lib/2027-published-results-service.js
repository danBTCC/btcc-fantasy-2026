// Read only the explicitly published fictional snapshot, never draft/account data.
function createPublishedResultsService({db}){
 return async(identity,eventId=null)=>{
  const fail=(status,message)=>{const e=new Error(message);e.status=status;throw e;};
  if(identity){
   const playerDoc=await db.doc('seasons/2027/players/'+identity.uid).get(),player=playerDoc.exists?playerDoc.data():null;
   if(!player||player.uid!==identity.uid||player.season!==2027)fail(403,'Your 2027 account is not enrolled.');
   if(!eventId&&!require('./2027-account-policy').isLocalExample(identity.uid,player)){
    if(player.enrolmentStatus!=='confirmed'||player.active===false)return {publication:null};
    const pointer=await db.doc('seasons/2027/runtime/current_event').get();eventId=pointer.exists?pointer.data().eventId:null;
    if(!eventId)return {publication:null};
   }
  }
  if(eventId&&eventId!=='example-thruxton'){
   const event=require('../../data/seasons/2027.json').events.find(e=>e.id===eventId);if(!event)fail(400,'Unknown calendar event.');
   const [published,cutoff]=await Promise.all([db.doc('seasons/2027/calendar_result_publications/'+eventId).get(),db.doc('seasons/2027/event_cutoff_snapshots/'+eventId).get()]);
   if(!published.exists)return {publication:null};
   const data=published.data(),snapshot=cutoff.exists?cutoff.data():null;
   if(data.scope!=='calendar-event'||data.eventId!==eventId||!require('./2027-prepared-event-context').validCutoffSnapshot(snapshot,eventId)||data.snapshotFingerprint!==snapshot.sourceFingerprint)fail(409,'Published event inputs require administrator review.');
   const draft=require('./2027-frozen-results-service').draftFrom(snapshot,data.results,[]);
   return {publication:{id:eventId,name:event.name,eventNumber:event.eventNumber,example:false,viewerId:identity?.uid||null,revision:data.revision,publishedAt:data.publishedAt,
    overall:data.scores.overall,standalone:data.scores.standalone,foreverForward:data.scores.foreverForward,
    drivers:draft.drivers.map(d=>({id:d.id,name:d.name,categories:d.categories,sessions:[d.r2p,...d.races].map(r=>({finish:r.finish,status:r.status}))})),
    foreverForwardDrivers:draft.drivers.map(d=>{const points=d.races.map(require('../../season-2027/gameplay-model').forward);return {id:d.id,name:d.name,sessions:points,total:points.reduce((a,b)=>a+b,0)};}),
    players:draft.players.map(p=>({id:p.id,name:p.name,picks:p.picks,predictedPoints:snapshot.entries.find(e=>e.playerId===p.id)?.predictedPoints??null}))}};
  }
  const snapshot=await db.doc('seasons/2027/example_publications/example-thruxton').get();
  if(!snapshot.exists)return {publication:null};
  const data=snapshot.data();
  if(data.status!=='published-example')return {publication:null};
  return {publication:{id:'example-thruxton',name:'Thruxton',example:true,revision:data.revision,publishedAt:data.publishedAt,
   overall:data.results.overall,standalone:data.results.standalone,foreverForward:data.results.foreverForward,
   drivers:data.draft.drivers.map(driver=>({id:driver.id,name:driver.name,categories:driver.categories,sessions:[driver.r2p,...driver.races].map(result=>({finish:result.finish,status:result.status}))})),
   foreverForwardDrivers:data.draft.drivers.map(driver=>{const points=driver.races.map(require('../../season-2027/gameplay-model').forward);return {id:driver.id,name:driver.name,sessions:points,total:points.reduce((a,b)=>a+b,0)};}),
   players:data.draft.players.map(player=>({id:player.id,name:player.name,picks:player.picks,predictedPoints:player.predictedPoints??null}))}};
 };
}
module.exports={createPublishedResultsService};
