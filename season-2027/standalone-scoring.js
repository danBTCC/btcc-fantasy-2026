(function(){
 'use strict';
 const overall=typeof module!=='undefined'&&module.exports?require('./overall-scoring'):window.BTCC2027Overall;
 const labels={qualifying:'Race To Pole (R2P)',race1:'Race 1',race2:'Race 2',race3:'Race 3',manufacturer:'Manufacturer',independent:'Independents',jacksears:'Jack Sears'};
 function rank(rows){rows.sort((a,b)=>b.total-a.total||a.id.localeCompare(b.id));rows.forEach((row,i)=>row.position=i&&row.total===rows[i-1].total?rows[i-1].position:i+1);return rows;}
 function scoreWeekend(draft){
  // Common validation is shared; Overall totals are never fed into standalone sums.
  overall.scoreWeekend(draft);
  if(draft.drivers.length!==draft.frozenGridSize)throw Error('Standalone category ranking requires the complete frozen result roster.');
  const championships={},sessions=driver=>[driver.r2p,...driver.races];
  for(const [key,label] of Object.entries(labels)){
   const category=['manufacturer','independent','jacksears'].includes(key),index=['qualifying','race1','race2','race3'].indexOf(key);
   const eligible=category?draft.frozenCategoryDriverIds?.[key]:draft.drivers.map(d=>d.id),size=category?draft.frozenCategoryFieldSizes?.[key]:draft.frozenGridSize;
   if(!Array.isArray(eligible)||!Number.isInteger(size)||size<0||eligible.length!==size||new Set(eligible).size!==eligible.length)throw Error(`Missing or inconsistent frozen ${label} field.`);
   const ids=new Set(eligible),byId=new Map(draft.drivers.map(d=>[d.id,d]));
   if(eligible.some(id=>!byId.has(id)||(category&&!byId.get(id).categories.includes(key)))||(category&&draft.drivers.some(d=>d.categories.includes(key)&&!ids.has(d.id))))throw Error(`Frozen ${label} eligibility does not match event results.`);
   const categoryPositions=Array.from({length:4},(_,i)=>new Map(draft.drivers.filter(d=>ids.has(d.id)&&['FINISHED','NC'].includes(sessions(d)[i].status)).sort((a,b)=>sessions(a)[i].finish-sessions(b)[i].finish).map((d,j)=>[d.id,j+1])));
   const drivers=draft.drivers.map(driver=>{
    const scores=sessions(driver).map((result,i)=>{
     if(!ids.has(driver.id)||(!category&&i!==index))return {positionPoints:0,fastestLapPoints:0,total:0};
     if(!category)return overall.sessionScore(result,{gridSize:draft.frozenGridSize,eligibleCategories:driver.categories});
     const position=categoryPositions[i].get(driver.id),positionPoints=position?size-position+1:0;
     const fastestLapPoints=!['DNS','DSQ'].includes(result.status)&&(result.fastestLapCategories||[]).includes(key)?1:0;
     return {positionPoints,fastestLapPoints,total:positionPoints+fastestLapPoints};
    });return {id:driver.id,name:driver.name,sessions:scores,total:scores.reduce((sum,s)=>sum+s.total,0),eligible:ids.has(driver.id)};
   });
   const scoredById=new Map(drivers.map(row=>[row.id,row]));
   const players=draft.players.map(player=>{const points=[0,0,0,0];for(const id of player.picks)scoredById.get(id).sessions.forEach((score,i)=>points[i]+=score.total);return {id:player.id,name:player.name,sessions:points,total:points.reduce((a,b)=>a+b,0)};});
   championships[key]={label,fieldSize:size,category,sessionIndex:index,drivers:rank(drivers.filter(d=>d.eligible)),players:rank(players)};
  }
  return championships;
 }
 const api={scoreWeekend,labels};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.BTCC2027Standalone=api;
})();
