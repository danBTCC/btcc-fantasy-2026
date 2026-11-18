// Read only the explicitly published fictional snapshot, never draft/account data.
function createPublishedResultsService({db}){
 return async()=>{
  const snapshot=await db.doc('seasons/2027/example_publications/example-thruxton').get();
  if(!snapshot.exists)return {publication:null};
  const data=snapshot.data();
  if(data.status!=='published-example')return {publication:null};
  return {publication:{id:'example-thruxton',name:'Thruxton',example:true,revision:data.revision,publishedAt:data.publishedAt,
   overall:data.results.overall,standalone:data.results.standalone,foreverForward:data.results.foreverForward,
   drivers:data.draft.drivers.map(driver=>({id:driver.id,name:driver.name,categories:driver.categories,sessions:[driver.r2p,...driver.races].map(result=>({finish:result.finish,status:result.status}))})),
   foreverForwardDrivers:data.draft.drivers.map(driver=>{const points=driver.races.map(require('../../season-2027/gameplay-model').forward);return {id:driver.id,name:driver.name,sessions:points,total:points.reduce((a,b)=>a+b,0)};}),
   players:data.draft.players.map(player=>({id:player.id,name:player.name,picks:player.picks,predictedPoints:player.predictedPoints??null}))}};
 };
}
module.exports={createPublishedResultsService};
