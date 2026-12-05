const config=require('../../data/seasons/2027.json'),data=require('../../season-2027/results-data'),draft=require('../../season-2027/results-draft-fixture').create(data),selection=require('../../season-2027/selection-model').demo;
function create(){
 const names={'ash-sutton':['Ash','Sutton'],'tom-ingram':['Tom','Ingram'],'mikey-doble':['Mikey','Doble'],'gordon-shedden':['Gordon','Shedden'],'chris-smiley':['Chris','Smiley'],'dan-cammish':['Dan','Cammish']};
 const counts={elite:0,high:0,middle:0,low:0},limits=config.rules.tierPopulationByActiveDriverCount['22'];
 const drivers=draft.drivers.map((driver,index)=>{const demo=selection.drivers.find(d=>d.id===driver.id);const currentTier=demo?.tier||Object.keys(counts).find(tier=>counts[tier]<limits[tier]);counts[currentTier]++;return {id:driver.id,name:driver.name,firstName:names[driver.id]?.[0]||'Example',surname:names[driver.id]?.[1]||`Driver${String(index+1).padStart(2,'0')}`,basePricePence:demo?.basePricePence||190,currentTier,actualBtccPoints:0,weekendPositions:{}};});
 return {version:1,calculationVersion:'driver-preparation-v1',eventId:'example-thruxton',previousCheckpointId:'example-end-event4-v1',nextEventId:'example-next',nextCutoffAt:'2027-08-07T14:00:00+01:00',fictional:true,frozenGridSize:22,drivers,rules:{...structuredClone(config.rules.driverValueEngine),tierPopulationByActiveDriverCount:structuredClone(config.rules.tierPopulationByActiveDriverCount)}};
}
module.exports={create};
