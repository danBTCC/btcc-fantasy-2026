(function(){
 'use strict';
 function forward(result){
  if(!result||['DNS','DNF','DSQ'].includes(result.status))return 0;
  if(!['FINISHED','NC'].includes(result.status))throw Error('Unknown result status');
  if(!Number.isInteger(result.start)||result.start<1||!Number.isInteger(result.finish)||result.finish<1)throw Error('A valid start and finish position are required');
  return Math.max(0,result.start-result.finish);
 }
 function standings(events){
  const totals=new Map();
  for(const event of events){
   const scores=new Map();for(const driver of event.drivers){if(scores.has(driver.id))throw Error('Duplicate driver');if(driver.races.length!==3)throw Error('Three race results required');scores.set(driver.id,driver.races.map(forward));}
   const seen=new Set();for(const player of event.players){if(seen.has(player.id))throw Error('Duplicate player');seen.add(player.id);if(new Set(player.picks).size!==player.picks.length)throw Error('Duplicate selection');const races=[0,0,0];for(const id of player.picks){if(!scores.has(id))throw Error('Selected driver result missing');scores.get(id).forEach((points,i)=>races[i]+=points);}const row=totals.get(player.id)||{id:player.id,name:player.name,points:0,events:[]};const points=races.reduce((a,b)=>a+b,0);row.points+=points;row.events.push({eventId:event.id,races,points});totals.set(player.id,row);}
  }
  const rows=[...totals.values()].sort((a,b)=>b.points-a.points||a.id.localeCompare(b.id));let rank=0;rows.forEach((row,i)=>{if(i===0||row.points!==rows[i-1].points)rank=i+1;row.position=rank;});return rows;
 }
 function availableBudget({basePence,boostPence,teamBonus,eventId}){
  if(!Number.isSafeInteger(basePence)||!Number.isSafeInteger(boostPence))throw Error('Budgets must be integer pence');
  const bonus=teamBonus&&teamBonus.targetEventId===eventId?5:0;
  return Math.max(basePence+boostPence+bonus,970);
 }
 const api={forward,standings,availableBudget};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.BTCC2027Gameplay=api;
})();
