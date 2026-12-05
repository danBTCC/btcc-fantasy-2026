(function(){
 'use strict';
 function conflicts(draft){
  const issues=[];
  for(let i=0;i<4;i++){
   const positions=new Map(),awards=new Map(),name=i===0?'R2P':`Race ${i}`;
   for(const driver of draft.drivers){const result=i===0?driver.r2p:driver.races[i-1];
    if(['FINISHED','NC'].includes(result.status)&&result.finish!==null){const other=positions.get(result.finish);if(other)issues.push(`Duplicate finishing position ${result.finish} in ${name}: ${other} and ${driver.name}.`);else positions.set(result.finish,driver.name);}
    if(!['DNS','DSQ'].includes(result.status))for(const category of result.fastestLapCategories){const other=awards.get(category);if(other)issues.push(`Multiple ${category} Fastest Lap winners in ${name}: ${other} and ${driver.name}.`);else awards.set(category,driver.name);}
   }
  }
  return issues;
 }
 const api={conflicts};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.BTCC2027EntryChecks=api;
})();
