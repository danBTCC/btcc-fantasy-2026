const {createHash}=require('node:crypto'),fs=require('node:fs'),path=require('node:path');
const config=require('../../data/seasons/2027.json'),gameplay=require('../../season-2027/gameplay-model');
function canonical(value){if(Array.isArray(value))return value.map(canonical);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])]));return value;}
const hash=value=>createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');
function buildPack(record,{now=()=>Date.now()}={}){
 const draft=record.draft;
 const calculationFingerprint=hash(['overall-scoring.js','standalone-scoring.js','gameplay-model.js'].map(file=>fs.readFileSync(path.join(__dirname,'../../season-2027',file),'utf8')));
 const content={schemaVersion:1,kind:'btcc-results-checking-pack',event:{season:2027,id:draft.id,name:'Thruxton',fictional:true,officialRoundNumbers:null,officialEventDates:null},
  savedDraft:{revision:record.revision,savedAt:record.savedAt,status:record.status},
  calculation:{rulesVersion:config.rulesVersion,rulesFingerprint:hash(config.rules),calculationFingerprint},
  frozenField:{activeDriverCount:draft.frozenGridSize,categoryCounts:draft.frozenCategoryFieldSizes,categoryDriverIds:draft.frozenCategoryDriverIds},
  sessions:['r2p','race1','race2','race3'].map((id,index)=>({id,officialRoundNumber:null,enteredSourceUrl:draft.sources[index]||null})),
  drivers:draft.drivers.map(driver=>({id:driver.id,name:driver.name,carNumber:null,confirmedAliases:[],categories:driver.categories,
   sessions:Object.fromEntries([driver.r2p,...driver.races].map((result,index)=>{let positionsGained=null;if(index>0){try{positionsGained=gameplay.forward(result);}catch{}}
    return [['r2p','race1','race2','race3'][index],{status:result.status,startingPosition:index>0?result.start:null,finishingPosition:result.finish,fastestLapCategories:result.fastestLapCategories,derivedForeverForward:positionsGained}];}))})),
  checkingInstructions:{purpose:'Independently compare these entered values with matching official PDFs. Derived values are calculations from these entries, not independent evidence.',outcomes:['matched','difference','not_evidenced'],expectedEvidence:['Matching year/event/round and latest document version','Official classification per session','Official starting grid per race','Confirmed driver identity and category eligibility','Official best laps for the fantasy JS Fastest Lap check'],doNotInfer:['Missing numbered NC finishes','JS eligibility from M/I labels','DNS from zero laps','Fantasy cutoff grid size from race starters'],changesInvalidateCheck:true},
  limitations:['This is a fictional 2027 Thruxton test draft and cannot validate actual 2026 Round 28 PDFs.','Real event/round/date identifiers, car numbers and reviewed aliases are not configured for this fixture. Do not silently match them.','Exporting is not an AI check, publication, approval or an engine run.','A separate matching report must name this revision and content fingerprint; owner review is required.'],
  verification:{status:'not_checked',ownerApprovalRequired:true}};
 const fingerprint=hash(content);
 return {filename:`2027-example-thruxton-check-r${record.revision}-${fingerprint.slice(0,12)}.json`,pack:{...content,exportedAt:new Date(now()).toISOString(),contentFingerprint:fingerprint}};
}
function createCheckingPackService({db,now}){
 return async(identity,revision)=>{
  const fail=(status,message)=>{const error=new Error(message);error.status=status;throw error;};
  if(!identity?.uid||identity.admin!==true)fail(403,'Administrator access is required.');
  if(!Number.isInteger(revision)||revision<1)fail(400,'A saved draft revision is required.');
  const snapshot=await db.doc('seasons/2027/result_drafts/example-thruxton').get();
  if(!snapshot.exists)fail(409,'Save a results draft before downloading a checking pack.');
  const record=snapshot.data();if(record.revision!==revision)fail(409,'The saved draft changed. Reload it before downloading the checking pack.');
  return buildPack(record,{now});
 };
}
module.exports={buildPack,createCheckingPackService,hash};
