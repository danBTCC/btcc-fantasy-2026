function createEngineRunsService({db}){return async(identity,id,scope)=>{
 const fail=(status,message)=>{const e=new Error(message);e.status=status;throw e;};
 if(!identity?.uid||identity.admin!==true)fail(403,'Administrator access is required.');
 if(scope!=null&&scope!=='frozen-rehearsal')fail(400,'Unknown engine review scope.');const collection=scope==='frozen-rehearsal'?'example_frozen_engine_runs':'example_engine_runs';

 if(id==='active-state'){const doc=await db.doc(scope==='frozen-rehearsal'?'seasons/2027/example_frozen_engine_state/rehearsal':'seasons/2027/example_engine_state/example-thruxton').get();const state=doc.exists?doc.data():null;return {state,stateFingerprint:require('./2027-checking-pack').hash(state)};}
 if(id!==null&&id!==undefined){if(!/^run_[a-f0-9]{64}$/.test(id))fail(400,'Invalid engine run ID.');const doc=await db.doc('seasons/2027/'+collection+'/'+id).get();if(!doc.exists)fail(404,'Saved engine review not found.');return {run:doc.data()};}
 const docs=await db.collection('seasons/2027/'+collection).orderBy('savedAt','desc').limit(20).get();return {runs:docs.docs.map(doc=>{const run=doc.data();return {id:run.id,savedAt:run.savedAt,status:run.status,publishedRevision:run.review.publishedRevision??null,resultsRevision:run.review.resultsRevision??null,sourceFingerprint:run.review.sourceFingerprint||run.review.calculationFingerprint};})};
};}
module.exports={createEngineRunsService};
