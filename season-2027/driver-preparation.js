(function(){
 'use strict';
 function requireValue(condition,message){if(!condition)throw Error(message);}
 function tiers(roster,rules){
  const allocation=rules.tierPopulationByActiveDriverCount[String(roster.length)];requireValue(allocation,'No tier allocation configured for this active grid size.');
  requireValue(new Set(roster.map(d=>d.id)).size===roster.length,'Duplicate active driver.');
  const forced=roster.filter(d=>d.previousEventPoints===null),ranked=roster.filter(d=>d.previousEventPoints!==null);
  requireValue(forced.length<=allocation.low,'Forced-Low drivers exceed Low capacity. Manual exception required.');
  for(const d of roster)requireValue(Number.isFinite(d.actualBtccPoints)&&Number.isFinite(d.basePricePence)&&d.basePricePence>=10&&typeof d.surname==='string'&&typeof d.firstName==='string'&&(d.previousEventPoints===null||Number.isFinite(d.previousEventPoints)),'Tier ranking inputs are incomplete.');
  const groups=new Map();for(const driver of ranked){const group=groups.get(driver.previousEventPoints)||[];group.push(driver);groups.set(driver.previousEventPoints,group);}
  const ordered=[];for(const points of [...groups.keys()].sort((a,b)=>b-a)){
   const group=groups.get(points),common=Object.keys(group[0].weekendPositions||{}).filter(event=>group.every(d=>Number.isInteger(d.weekendPositions?.[event])&&d.weekendPositions[event]>0));
   const sum=driver=>common.reduce((value,event)=>value+driver.weekendPositions[event],0);
   group.sort((a,b)=>(common.length?sum(a)-sum(b):0)||b.actualBtccPoints-a.actualBtccPoints||b.basePricePence-a.basePricePence||a.surname.localeCompare(b.surname,'en')||a.firstName.localeCompare(b.firstName,'en')||a.id.localeCompare(b.id,'en'));
   ordered.push(...group.map(driver=>({...driver,commonHistoryEvents:[...common],commonHistoryTotal:common.length?sum(driver):null})));
  }
  const result=[],quotas={...allocation,low:allocation.low-forced.length};let offset=0;
  for(const tier of ['elite','high','middle','low'])for(let i=0;i<quotas[tier];i++){const driver=ordered[offset++];requireValue(driver,'Insufficient ranked drivers for the agreed tier allocation.');result.push({...driver,nextTier:tier,elitePosition:tier==='elite'?i+1:null,forcedLow:false});}
  requireValue(offset===ordered.length,'Tier allocation does not cover the ranked field.');
  result.push(...forced.map(driver=>({...driver,nextTier:'low',elitePosition:null,forcedLow:true,commonHistoryEvents:[],commonHistoryTotal:null})));
  return {allocation,drivers:result};
 }
 function prepare({startingSnapshot,publishedScores,nextRoster,valuesOnly=false}){
  const input=startingSnapshot;requireValue(input.calculationVersion==='driver-preparation-v1','Unsupported checkpoint calculation version.');
  const rules=input.rules;requireValue(Number.isFinite(rules.transferRatePercent)&&rules.transferRatePercent>=0&&Number.isSafeInteger(rules.minimumBaseValuePence)&&rules.minimumBaseValuePence>0,'Invalid frozen value-engine rules.');
  const byId=new Map(publishedScores.map(row=>[row.id,row]));
  requireValue(input.drivers.length===input.frozenGridSize&&byId.size===input.drivers.length&&publishedScores.length===byId.size,'Frozen value roster and published results do not match.');
  requireValue(new Set(input.drivers.map(d=>d.id)).size===input.drivers.length,'Duplicate checkpoint driver.');
  const ppv=rules.ppvByFrozenActiveGridSize[String(input.frozenGridSize)];requireValue(Number.isFinite(ppv)&&ppv>0,'Missing frozen-grid PPV.');
  const tdvPence=input.drivers.reduce((sum,d)=>{requireValue(Number.isSafeInteger(d.basePricePence)&&d.basePricePence>=0,'Invalid starting base price.');return sum+Math.max(rules.minimumBaseValuePence,d.basePricePence);},0);requireValue(tdvPence>0,'TDV must be positive.');
  const values=input.drivers.map(driver=>{const score=byId.get(driver.id);requireValue(score&&Number.isFinite(score.total)&&score.total>=0,'Published driver points are missing or invalid.');const basePence=Math.max(rules.minimumBaseValuePence,driver.basePricePence),dv=basePence/100,vv=ppv/(tdvPence/100),ep=vv*dv,d=(score.total-ep)/ep,newBasePence=Math.max(rules.minimumBaseValuePence,Math.round((dv+dv*d*rules.transferRatePercent/100+Number.EPSILON)*100));return {...driver,basePricePence:basePence,points:score.total,expectedPoints:ep,performanceDifference:d,nextBasePricePence:newBasePence,changePence:newBasePence-basePence};});
  if(valuesOnly)return {ppv,tdvPence,vv:ppv/(tdvPence/100),drivers:values};
  const scoreOrder=[...publishedScores].sort((a,b)=>b.total-a.total),positions=new Map(scoreOrder.map(row=>[row.id,scoreOrder.findIndex(d=>d.total===row.total)+1]));
  const current=new Map(input.drivers.map(d=>[d.id,d]));
  const roster=(nextRoster||input.drivers).map(driver=>{const previous=byId.get(driver.id),start=current.get(driver.id);return {...driver,previousEventPoints:previous?previous.total:null,weekendPositions:{...(driver.weekendPositions||{}),...(previous?{[input.eventId]:positions.get(driver.id)}:{})},basePricePence:start?start.basePricePence:driver.basePricePence};});
  const allocation=tiers(roster,rules),proposals=new Map(allocation.drivers.map(d=>[d.id,d]));
  return {ppv,tdvPence,vv:ppv/(tdvPence/100),allocation:allocation.allocation,drivers:values.map(d=>({...d,...(proposals.has(d.id)?{nextTier:proposals.get(d.id).nextTier,elitePosition:proposals.get(d.id).elitePosition,commonHistoryEvents:proposals.get(d.id).commonHistoryEvents,commonHistoryTotal:proposals.get(d.id).commonHistoryTotal}:{nextTier:null,elitePosition:null})})),nextRoster:allocation.drivers};
 }
 function beforeNextCutoff(cutoff,now){const time=Date.parse(cutoff);return Number.isFinite(time)&&Number.isFinite(now)&&now<time;}
 const api={prepare,tiers,beforeNextCutoff};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.BTCC2027DriverPreparation=api;
})();
