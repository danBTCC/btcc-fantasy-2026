const {createHash}=require('node:crypto');
const {validate}=require('./2027-results-service');
const overall=require('../../season-2027/overall-scoring'),standalone=require('../../season-2027/standalone-scoring'),gameplay=require('../../season-2027/gameplay-model');
function fail(status,message){const error=new Error(message);error.status=status;throw error;}
function prepare(record,expectedFixture){
 const errors=[],warnings=[];let results=null;
 try{validate(record.draft,expectedFixture);}catch(error){return {errors:[error.message],warnings,results};}
 const draft=record.draft;
 for(const [i,source]of draft.sources.entries()){try{const url=new URL(source);if(!['http:','https:'].includes(url.protocol)||!url.hostname)throw Error();}catch{errors.push(`Add a valid result source link for ${i===0?'R2P':`Race ${i}`}.`);}}
 for(let i=0;i<3;i++){
  const starts=new Set();for(const driver of draft.drivers){const result=driver.races[i];if(['FINISHED','NC'].includes(result.status)&&result.start===null)errors.push(`${driver.name}: Race ${i+1} starting grid is missing.`);
   if(result.status!=='DNS'&&result.start!==null){if(starts.has(result.start))errors.push(`Duplicate starting grid position in Race ${i+1}.`);starts.add(result.start);}}
 }
 try{const main=overall.scoreWeekend(draft),tables=standalone.scoreWeekend(draft);if(!main.completeRoster)errors.push('A complete frozen result roster is required.');if(!errors.length)results={overall:main,standalone:tables,foreverForward:gameplay.standings([draft])};}catch(error){errors.push(error.message);}
 for(let i=0;i<4;i++){const awards=draft.drivers.flatMap(driver=>{const result=[driver.r2p,...driver.races][i];return ['DNS','DSQ'].includes(result.status)?[]:result.fastestLapCategories;});if(awards.length<3)warnings.push(`${i===0?'R2P':`Race ${i}`}: ${awards.length} of 3 possible category Fastest Lap awards recorded. Unawarded bonuses are not invented.`);}
 return {errors:[...new Set(errors)],warnings,results};
}
function summarize(results){return {overallPlayers:results.overall.players,driverCount:results.overall.drivers.length,standalonePlayerTotals:Object.fromEntries(Object.entries(results.standalone).map(([key,value])=>[key,value.players])),foreverForwardPlayers:results.foreverForward};}
function createPublicationService({db,now=()=>Date.now()}){
 return async(identity,payload)=>{
  if(!identity?.uid||identity.admin!==true)fail(403,'Administrator access is required.');
  return db.runTransaction(async tx=>{
   const draftRef=db.doc('seasons/2027/result_drafts/example-thruxton'),publishedRef=db.doc('seasons/2027/example_publications/example-thruxton');
   const [draftSnap,publishedSnap]=await Promise.all([tx.get(draftRef),tx.get(publishedRef)]),published=publishedSnap.exists?publishedSnap.data():null;
   if(payload===undefined)return {publication:published?{revision:published.revision,publishedAt:published.publishedAt,publishedBy:published.publishedBy,summary:published.summary}:null};
   if(!payload||!['review','publish'].includes(payload.action)||Object.keys(payload).some(key=>!['action','revision','reviewToken'].includes(key)))fail(400,'Invalid publication request.');
   if(!draftSnap.exists)fail(409,'Save a results draft before reviewing publication.');
   const record=draftSnap.data();if(payload.revision!==record.revision)fail(409,'The saved draft changed. Reload it and review again.');
   const reviewToken=createHash('sha256').update(JSON.stringify(record)).digest('hex'),checked=prepare(record),summary=checked.results?summarize(checked.results):null,alreadyPublished=published?.reviewToken===reviewToken;
   if(payload.action==='review')return {revision:record.revision,reviewToken,errors:checked.errors,warnings:checked.warnings,summary,alreadyPublished};
   if(payload.reviewToken!==reviewToken)fail(409,'The review no longer matches this saved draft. Review again.');
   if(checked.errors.length)fail(400,`Publication blocked: ${checked.errors.join(' ')}`);
   if(alreadyPublished)return {publication:{revision:published.revision,publishedAt:published.publishedAt,publishedBy:published.publishedBy,summary:published.summary},alreadyPublished:true};
   const historyRef=db.doc(`seasons/2027/example_publications/example-thruxton/revisions/revision_${record.revision}`);
   if((await tx.get(historyRef)).exists)fail(409,'An immutable publication already exists for this revision. Save a new draft revision.');
   const snapshot={schemaVersion:1,eventId:'example-thruxton',status:'published-example',revision:record.revision,reviewToken,publishedAt:new Date(now()).toISOString(),publishedBy:identity.uid,draft:record.draft,results:checked.results,summary,warnings:checked.warnings};
   tx.set(publishedRef,snapshot);tx.set(historyRef,snapshot);
   return {publication:{revision:snapshot.revision,publishedAt:snapshot.publishedAt,publishedBy:snapshot.publishedBy,summary},alreadyPublished:false};
  });
 };
}
module.exports={prepare,createPublicationService};
