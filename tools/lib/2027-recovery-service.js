const {hash}=require('./2027-checking-pack');
function createRecoveryService({db,now=()=>Date.now(),scope=null}){if(scope!==null&&scope!=='frozen-rehearsal')throw Error('Unknown recovery scope.');const frozen=scope==='frozen-rehearsal',eventId=frozen?'example-cutoff-rehearsal':'example-thruxton',collections=frozen?{state:'example_frozen_engine_state/rehearsal',input:'example_frozen_ranking_inputs/rehearsal',applications:'example_frozen_engine_applications',runs:'example_frozen_engine_runs',recoveries:'example_frozen_engine_recoveries'}:{state:'example_engine_state/example-thruxton',input:'example_engine_inputs/example-thruxton',applications:'example_engine_applications',runs:'example_engine_runs',recoveries:'example_engine_recoveries'};return async(identity,payload)=>{
 const fail=(status,message)=>{const e=new Error(message);e.status=status;throw e;};
 if(!identity?.uid||identity.admin!==true)fail(403,'Administrator access is required.');
 if(!payload||!['review','restore'].includes(payload.action)||Object.keys(payload).some(k=>!['action','reviewToken'].includes(k))||payload.action==='restore'&&!/^[a-f0-9]{64}$/.test(payload.reviewToken))fail(400,'Invalid recovery request.');
 return db.runTransaction(async tx=>{
  const stateRef=db.doc('seasons/2027/'+collections.state),inputRef=db.doc('seasons/2027/'+collections.input);
  const [stateDoc,inputDoc]=await Promise.all([tx.get(stateRef),tx.get(inputRef)]),state=stateDoc.exists?stateDoc.data():null;
  if(!state?.runId)fail(409,'There is no applied example run to recover.');
  if(state.fictional!==true||state.eventId!==eventId)fail(409,'Recovery is limited to the isolated example state.');
  const applicationId=state.applicationId||state.runId;if(!/^run_[a-f0-9]{64}(?:__recovery_[a-f0-9]{64})?$/.test(applicationId))fail(409,'Invalid application history.');
  const [applicationDoc,runDoc]=await Promise.all([tx.get(db.doc('seasons/2027/'+collections.applications+'/'+applicationId)),tx.get(db.doc('seasons/2027/'+collections.runs+'/'+state.runId))]);
  if(!applicationDoc.exists||!runDoc.exists||!inputDoc.exists)fail(409,'Preserved recovery inputs are missing.');
  const application=applicationDoc.data(),run=runDoc.data(),input=inputDoc.data(),target=application.beforeState;
  const original={...state};delete original.recoveryId;delete original.recoveredAt;delete original.recoveredBy;
  if(hash(application.afterState)!==hash(original)||input.fictional!==true||input.eventId!==state.eventId||run.fictional!==true||run.eventId!==state.eventId||target&&(target.fictional!==true||target.eventId!==state.eventId))fail(409,'Applied state no longer matches its preserved history.');
  const deadlines=[input.nextCutoffAt,run.review.nextCutoffAt].map(Date.parse);if(deadlines.some(t=>!Number.isFinite(t))||now()>=Math.min(...deadlines))fail(409,'The next-event cutoff has passed. Recovery is locked.');
  const reviewToken=hash({state,target,deadline:Math.min(...deadlines)}),recoveryId='recovery_'+reviewToken,review={reviewToken,fromRunId:state.runId,toRunId:target?.runId||null,currentState:state,targetState:target||null,nextCutoffAt:new Date(Math.min(...deadlines)).toISOString()};
  if(payload.action==='review')return review;
  if(payload.reviewToken!==reviewToken)fail(409,'The applied state or recovery inputs changed. Review recovery again.');
  const recoveryRef=db.doc('seasons/2027/'+collections.recoveries+'/'+recoveryId);if((await tx.get(recoveryRef)).exists)fail(409,'This recovery has already been recorded. Reload the applied state.');
  const restored=target?{...target}:{schemaVersion:1,fictional:true,eventId:state.eventId,nextEventId:state.nextEventId,runId:null,outputs:null};
  restored.recoveryId=recoveryId;restored.recoveredAt=new Date(now()).toISOString();restored.recoveredBy=identity.uid;
  tx.create(recoveryRef,{schemaVersion:1,id:recoveryId,reviewToken,beforeState:state,afterState:restored,recoveredAt:restored.recoveredAt,recoveredBy:identity.uid});tx.set(stateRef,restored);return {state:restored,recoveryId};
 });
};}
module.exports={createRecoveryService};
