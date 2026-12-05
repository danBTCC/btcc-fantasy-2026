'use strict';
// Pure calculation: all amounts are integer pence; no account writes.
function prepareBudgets({snapshot,driverChanges,eventId}){
 const valid=(condition,message)=>{if(!condition)throw Error(message);};
 valid(snapshot?.version===1&&snapshot.eventId===eventId,'Budget checkpoint does not match this event.');
 valid(Number.isInteger(snapshot.nextEventNumber)&&snapshot.nextEventNumber>=1&&snapshot.nextEventNumber<=10,'Invalid target event.');
 const rules=snapshot.rules;
 valid(rules&&Number.isSafeInteger(rules.driverLossCapPence)&&rules.driverLossCapPence>=0&&Number.isSafeInteger(rules.totalLossCapPence)&&rules.totalLossCapPence>=0&&Number.isSafeInteger(rules.minimumAvailablePence),'Invalid budget rules.');
 const changes=new Map();for(const row of driverChanges){valid(!changes.has(row.id)&&Number.isSafeInteger(row.changePence),'Invalid or duplicate driver movement.');changes.set(row.id,row.changePence);}
 const seen=new Set(),strength=rules.boostStrengthPercentByEvent[String(snapshot.nextEventNumber)];valid(Number.isInteger(strength)&&strength>=0&&strength<=100,'Missing Boost strength.');
 return snapshot.players.map(player=>{
  valid(typeof player.id==='string'&&!seen.has(player.id),'Duplicate or invalid budget player.');seen.add(player.id);
  valid(Number.isSafeInteger(player.baseBudgetPence)&&Array.isArray(player.picks)&&((player.entryStatus==='missing'&&player.picks.length===0)||(player.entryStatus!=='missing'&&player.picks.length>=3&&player.picks.length<=6))&&new Set(player.picks).size===player.picks.length,'Invalid player starting budget or selections.');
  valid(Number.isInteger(player.boostPosition)&&player.boostPosition>0,'A reviewed championship-position input is required.');
  const contributions=player.picks.map(id=>{valid(changes.has(id),'Selected driver movement is missing.');const rawPence=changes.get(id);return {driverId:id,rawPence,appliedPence:Math.max(rawPence,-rules.driverLossCapPence)};});
  const positivePence=contributions.reduce((sum,row)=>sum+Math.max(0,row.appliedPence),0),negativePence=contributions.reduce((sum,row)=>sum+Math.min(0,row.appliedPence),0),appliedNegativePence=Math.max(negativePence,-rules.totalLossCapPence),changePence=positivePence+appliedNegativePence,nextBaseBudgetPence=player.baseBudgetPence+changePence;
  const fullBoost=rules.boostPositionValuesPence[String(Math.min(player.boostPosition,18))];valid(Number.isSafeInteger(fullBoost)&&fullBoost>=0,'Missing Boost ladder value.');
  const boostPence=Math.floor(fullBoost*strength/100),teamBonusPence=player.teamBonus?.targetEventId===snapshot.nextEventId?5:0,effectivePence=nextBaseBudgetPence+boostPence+teamBonusPence,availablePence=Math.max(effectivePence,rules.minimumAvailablePence);
  return {...(player.entryStatus==='missing'?{missingEntry:true}:{}),id:player.id,name:player.name,startingBasePence:player.baseBudgetPence,contributions,positivePence,negativePence,appliedNegativePence,changePence,nextBaseBudgetPence,boostPosition:player.boostPosition,boostPence,teamBonusPence,protectionPence:availablePence-effectivePence,availablePence};
 });
}
module.exports={prepareBudgets};
