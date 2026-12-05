const {hash}=require('./2027-checking-pack');
function buildSnapshot(source){
 const check=(condition,message)=>{if(!condition)throw Error(message);};
 check(source?.schemaVersion===1&&source.fictional===true&&source.mode==='cutoff-rehearsal'&&source.eventId==='example-cutoff-rehearsal'&&source.eventNumber===1,'Unsupported cutoff rehearsal setup.');
 const cutoff=Date.parse(source.cutoffAt);check(Number.isFinite(cutoff),'A cutoff timestamp is required.');
 const drivers=source.drivers.filter(d=>d.active===true),driverMap=new Map(),categories=['manufacturer','independent','jacksears'];check(drivers.length>=3,'An active driver roster is required.');
 for(const d of drivers){check(typeof d.id==='string'&&!driverMap.has(d.id)&&Number.isSafeInteger(d.basePricePence)&&d.basePricePence>=10&&Array.isArray(d.categories)&&d.categories.length>0&&new Set(d.categories).size===d.categories.length&&d.categories.every(c=>categories.includes(c)),'Invalid driver price, identity or eligibility.');driverMap.set(d.id,d);}
 const players=new Map();for(const p of source.players){check(typeof p.id==='string'&&!players.has(p.id)&&Number.isSafeInteger(p.baseBudgetPence)&&Number.isSafeInteger(p.boostPence),'Invalid player budget or identity.');players.set(p.id,p);}
 const seen=new Set(),entries=source.entries.map(entry=>{
  check(players.has(entry.playerId)&&!seen.has(entry.playerId),'Invalid or duplicate player entry.');seen.add(entry.playerId);check(Number.isInteger(entry.revision)&&entry.revision>0&&Number.isFinite(Date.parse(entry.submittedAt))&&Date.parse(entry.submittedAt)<cutoff,'Entry revision/time does not precede cutoff.');
  check(Array.isArray(entry.ids)&&entry.ids.length>=3&&entry.ids.length<=6&&new Set(entry.ids).size===entry.ids.length&&entry.ids.every(id=>driverMap.has(id)),'Invalid frozen driver selections.');check(entry.sldDriverId===null||entry.ids.includes(entry.sldDriverId),'SLD must be included in the selected team.');
  const p=players.get(entry.playerId),teamBonusPence=p.teamBonus?.targetEventId===source.eventId?5:0,availablePence=Math.max(p.baseBudgetPence+p.boostPence+teamBonusPence,970),picks=entry.ids.map(id=>{const d=driverMap.get(id),sld=id===entry.sldDriverId;return {driverId:id,basePricePence:d.basePricePence,sldPremiumPercent:sld?5:0,finalPricePence:Math.round(d.basePricePence*(sld?1.05:1))};}),spentPence=picks.reduce((s,p)=>s+p.finalPricePence,0);check(spentPence<=availablePence,'Frozen entry exceeds its available budget.');
  return {...entry,picks,spentPence,budget:{basePence:p.baseBudgetPence,boostPence:p.boostPence,teamBonusPence,availablePence},teamId:p.teamId??null,sldLocked:true};
 });
 return {schemaVersion:1,fictional:true,mode:'cutoff-rehearsal',eventId:source.eventId,eventNumber:source.eventNumber,name:source.name,cutoffAt:source.cutoffAt,activeDriverCount:drivers.length,drivers:structuredClone(drivers),selectionRules:{minimumDrivers:3,maximumDrivers:6,sldPremiumPercent:5,eventOneNoTiers:true,minimumAvailablePence:970},categoryFieldSizes:Object.fromEntries(categories.map(c=>[c,drivers.filter(d=>d.categories.includes(c)).length])),categoryDriverIds:Object.fromEntries(categories.map(c=>[c,drivers.filter(d=>d.categories.includes(c)).map(d=>d.id)])),players:source.players.map(p=>({id:p.id,name:p.name,teamId:p.teamId??null,budget:{basePence:p.baseBudgetPence,boostPence:p.boostPence,teamBonusPence:p.teamBonus?.targetEventId===source.eventId?5:0,availablePence:Math.max(p.baseBudgetPence+p.boostPence+(p.teamBonus?.targetEventId===source.eventId?5:0),970)},sldDriverId:entries.find(e=>e.playerId===p.id)?.sldDriverId??null,sldLocked:true})),entries,missingPlayerIds:source.players.filter(p=>!seen.has(p.id)).map(p=>p.id)};
}
function createCutoffService({db,now=()=>Date.now()}){return async(identity,payload)=>{
 const fail=(status,message)=>{const e=new Error(message);e.status=status;throw e;};if(!identity?.uid||identity.admin!==true)fail(403,'Administrator access is required.');
 if(payload!==undefined&&(!payload||payload.action!=='freeze'||Object.keys(payload).some(k=>!['action','reviewToken'].includes(k))||!/^[a-f0-9]{64}$/.test(payload.reviewToken)))fail(400,'Invalid cutoff snapshot request.');
 return db.runTransaction(async tx=>{const sourceRef=db.doc('seasons/2027/example_cutoff_inputs/rehearsal'),frozenRef=db.doc('seasons/2027/example_cutoff_snapshots/rehearsal'),[sourceDoc,frozenDoc]=await Promise.all([tx.get(sourceRef),tx.get(frozenRef)]);
  if(frozenDoc.exists)return {snapshot:frozenDoc.data(),frozen:true,alreadyFrozen:payload!==undefined};
  if(!sourceDoc.exists)fail(409,'The cutoff rehearsal has not been configured.');let snapshot;try{snapshot=buildSnapshot(sourceDoc.data());}catch(e){fail(400,e.message);}
  const reviewToken=hash(snapshot),canFreeze=now()>=Date.parse(snapshot.cutoffAt);if(payload===undefined)return {snapshot,reviewToken,frozen:false,canFreeze};
  if(!canFreeze)fail(409,'The submission cutoff has not passed.');if(payload.reviewToken!==reviewToken)fail(409,'Cutoff rehearsal inputs changed. Review again.');
  const record={...snapshot,sourceFingerprint:reviewToken,frozenAt:new Date(now()).toISOString(),frozenBy:identity.uid};tx.create(frozenRef,record);return {snapshot:record,frozen:true,alreadyFrozen:false};
 });
};}
module.exports={buildSnapshot,createCutoffService};
