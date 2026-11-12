(function(){
 'use strict';
 const R2P=[10,9,8,7,6,5,5,4,4,3,3,2,2,1,1],categories=['manufacturer','independent','jacksears'];
 function sessionScore(result,{gridSize,isR2P=false,eligibleCategories=[]}){
  if(!Number.isInteger(gridSize)||gridSize<1)throw Error('A frozen event grid size is required.');
  if(!result||!['FINISHED','NC','DNS','DNF','DSQ'].includes(result.status))throw Error('A valid result status is required.');
  const awards=result.fastestLapCategories||[];
  if(!Array.isArray(awards)||new Set(awards).size!==awards.length||awards.length>2||awards.some(category=>!categories.includes(category)||!eligibleCategories.includes(category)))throw Error('Fastest Lap awards must match driver eligibility, maximum two per session.');
  if(['DNS','DSQ'].includes(result.status))return {positionPoints:0,fastestLapPoints:0,total:0};
  let positionPoints=0;
  if(result.status!=='DNF'){
   if(!Number.isInteger(result.finish)||result.finish<1||result.finish>gridSize)throw Error('A valid finishing position within the frozen grid is required.');
   positionPoints=isR2P?(R2P[result.finish-1]||0):gridSize-result.finish+1;
  }
  return {positionPoints,fastestLapPoints:awards.length,total:positionPoints+awards.length};
 }
 function scoreWeekend({frozenGridSize,drivers,players}){
  if(!Number.isInteger(frozenGridSize)||frozenGridSize<1)throw Error('A frozen event grid size is required.');
  if(new Set(drivers.map(d=>d.id)).size!==drivers.length)throw Error('Duplicate driver result.');
  if(drivers.length>frozenGridSize)throw Error('Result roster exceeds the frozen event grid.');
  const rows=drivers.map(driver=>{
   if(driver.races.length!==3)throw Error('Three race results are required.');
   const sessions=[driver.r2p,...driver.races].map((result,i)=>sessionScore(result,{gridSize:frozenGridSize,isR2P:i===0,eligibleCategories:driver.categories}));
   return {id:driver.id,name:driver.name,sessions,total:sessions.reduce((sum,row)=>sum+row.total,0)};
  });
  for(let i=0;i<4;i++){
   const finishes=new Set(),awards=new Set();
   for(const driver of drivers){const result=[driver.r2p,...driver.races][i];if(['FINISHED','NC'].includes(result.status)){if(finishes.has(result.finish))throw Error(`Duplicate finishing position in ${i===0?'R2P':`Race ${i}`}.`);finishes.add(result.finish);}
    if(!['DNS','DSQ'].includes(result.status))for(const category of result.fastestLapCategories||[]){if(awards.has(category))throw Error(`Multiple ${category} Fastest Lap winners in ${i===0?'R2P':`Race ${i}`}.`);awards.add(category);}
   }
  }
  const byId=new Map(rows.map(row=>[row.id,row]));
  const seen=new Set();const playerRows=players.map(player=>{if(seen.has(player.id)||new Set(player.picks).size!==player.picks.length)throw Error('Duplicate player or selected driver.');seen.add(player.id);const sessions=[0,0,0,0];for(const id of player.picks){const driver=byId.get(id);if(!driver)throw Error('A selected driver is missing from results.');driver.sessions.forEach((score,i)=>sessions[i]+=score.total);}return {id:player.id,name:player.name,sessions,total:sessions.reduce((a,b)=>a+b,0)};});
  playerRows.sort((a,b)=>b.total-a.total||a.id.localeCompare(b.id));playerRows.forEach((row,i)=>row.position=i&&row.total===playerRows[i-1].total?playerRows[i-1].position:i+1);
  return {drivers:rows,players:playerRows,completeRoster:drivers.length===frozenGridSize};
 }
 const api={sessionScore,scoreWeekend};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.BTCC2027Overall=api;
})();
