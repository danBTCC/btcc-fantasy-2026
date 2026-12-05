const {isDeepStrictEqual}=require('node:util');
const fixture=require('../../season-2027/results-draft-fixture').create(require('../../season-2027/results-data'));
function fail(status,message){const error=new Error(message);error.status=status;throw error;}
function validate(draft,expectedFixture=fixture){
 if(!draft||typeof draft!=='object')fail(400,'A results draft is required.');
 const expectedKeys=Object.keys(expectedFixture).sort();if(!isDeepStrictEqual(Object.keys(draft).sort(),expectedKeys))fail(400,'Unexpected draft fields.');
 const {drivers,sources,...fixed}=draft,{drivers:original,sources:unused,...fixedOriginal}=expectedFixture;
 if(!isDeepStrictEqual(fixed,fixedOriginal))fail(400,'Frozen fields, roster or player selections cannot be changed in results entry.');
 if(!Array.isArray(sources)||sources.length!==4||sources.some(source=>typeof source!=='string'||source.length>2048||source&&!/^https?:\/\//i.test(source)))fail(400,'Use an HTTP/HTTPS source link or leave it blank.');
 if(!Array.isArray(drivers)||drivers.length!==original.length)fail(400,'Driver roster does not match.');
 for(let i=0;i<drivers.length;i++){
  const {r2p,races,...identity}=drivers[i],{r2p:r,races:rs,...expected}=original[i];if(!isDeepStrictEqual(identity,expected))fail(400,'Driver identity and category eligibility are frozen.');
  if(!Array.isArray(races)||races.length!==3)fail(400,'Three race sessions are required.');
  for(const [index,result] of [r2p,...races].entries()){
   const keys=index===0?['fastestLapCategories','finish','status']:['fastestLapCategories','finish','start','status'];
   if(!result||!isDeepStrictEqual(Object.keys(result).sort(),keys.sort()))fail(400,'Unexpected result fields.');
   if(!['FINISHED','NC','DNS','DNF','DSQ'].includes(result.status))fail(400,'Invalid session status.');
   for(const key of index===0?['finish']:['finish','start'])if(result[key]!==null&&(!Number.isInteger(result[key])||result[key]<1||result[key]>expectedFixture.frozenGridSize))fail(400,'Positions must be blank or valid whole-number grid positions.');
   const awards=result.fastestLapCategories;if(!Array.isArray(awards)||awards.length>2||new Set(awards).size!==awards.length||awards.some(c=>!identity.categories.includes(c)))fail(400,'Invalid Fastest Lap category awards.');
  }
 }
 // Incomplete drafts are allowed, conflicting classifications/awards are not.
 const issues=require('../../season-2027/result-entry-checks').conflicts(draft);if(issues.length)fail(400,issues.join(' '));
 return draft;
}
function createResultsService({db,now=()=>Date.now()}){
 return async(identity,payload)=>{
  if(!identity?.uid||identity.admin!==true)fail(403,'Administrator access is required.');
  return db.runTransaction(async tx=>{
   const ref=db.doc('seasons/2027/result_drafts/example-thruxton'),snapshot=await tx.get(ref),stored=snapshot.exists?snapshot.data():null;
   if(payload===undefined)return {record:stored};
   if(!payload||!isDeepStrictEqual(Object.keys(payload).sort(),['draft','revision'])||!Number.isInteger(payload.revision)||payload.revision<0)fail(400,'Invalid draft request.');
   if(payload.revision!==(stored?.revision||0))fail(409,'This draft was changed in another session. Reload it before saving.');
   const draft=validate(payload.draft),record={draft,revision:(stored?.revision||0)+1,savedBy:identity.uid,savedAt:new Date(now()).toISOString(),status:'draft'};
   tx.set(ref,record);return {record};
  });
 };
}
module.exports={createResultsService,validate,fixture};
