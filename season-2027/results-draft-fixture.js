(function(){
 'use strict';
 function create(source){
 const example=source.events.find(event=>event.id==='example-thruxton');
 // One fictional event draft supplies every scoring view; publication remains disabled.
 const draft={id:example.id,frozenGridSize:22,players:example.players,sources:['','','',''],drivers:example.drivers.map((driver,index)=>({id:driver.id,name:driver.name,categories:index%2?['independent','jacksears']:['manufacturer'],r2p:{finish:driver.positions[0],status:'FINISHED',fastestLapCategories:[]},races:[0,1,2].map(i=>({start:null,finish:driver.positions[i+1],status:'FINISHED',fastestLapCategories:[]}))}))};
 // Complete the fictional grid so category positions are computed from all 22 results.
 for(let i=0;i<16;i++){
  const number=i+7,category=i<11?['manufacturer']:i<14?['independent','jacksears']:['independent'];
  const results=[0,1,2,3].map(session=>{const used=new Set(draft.drivers.map(driver=>(session===0?driver.r2p:driver.races[session-1]).finish));const finish=Array.from({length:22},(_,j)=>j+1).find(position=>!used.has(position));return {...(session===0?{}:{start:null}),finish,status:'FINISHED',fastestLapCategories:[]};});
  draft.drivers.push({id:`fictional-${number}`,name:`Example driver ${number}`,categories:category,r2p:results[0],races:results.slice(1)});
 }
 draft.frozenCategoryDriverIds=Object.fromEntries(['manufacturer','independent','jacksears'].map(category=>[category,draft.drivers.filter(driver=>driver.categories.includes(category)).map(driver=>driver.id)]));
 draft.frozenCategoryFieldSizes=Object.fromEntries(Object.entries(draft.frozenCategoryDriverIds).map(([key,ids])=>[key,ids.length]));
 return draft;
 }
 const api={create};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.BTCC2027ResultsFixture=api;
})();
