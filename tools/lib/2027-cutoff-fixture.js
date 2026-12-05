function create(){
 const draft=require('../../season-2027/results-draft-fixture').create(require('../../season-2027/results-data')),values=require('./2027-engine-fixture').create(),players=draft.players;
 return {schemaVersion:1,fictional:true,mode:'cutoff-rehearsal',eventId:'example-cutoff-rehearsal',eventNumber:1,name:'Fictional Event 1 cutoff rehearsal',cutoffAt:'2026-11-26T14:00:00+00:00',drivers:draft.drivers.map(d=>({id:d.id,name:d.name,active:true,basePricePence:values.drivers.find(v=>v.id===d.id).basePricePence,categories:[...d.categories],tier:null})),players:players.map(p=>({id:p.id,name:p.name,baseBudgetPence:1000,boostPence:0,teamId:['sam','jamie'].includes(p.id)?'lime':['alex','robin'].includes(p.id)?'paddock':null})),entries:players.slice(0,4).map((p,i)=>({playerId:p.id,revision:1,ids:[draft.drivers[0].id,draft.drivers[2].id,draft.drivers[4].id],sldDriverId:i===0?draft.drivers[0].id:null,submittedAt:'2026-11-26T13:00:00+00:00'}))};
}
module.exports={create};
