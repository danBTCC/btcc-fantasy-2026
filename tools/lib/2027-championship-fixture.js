const data=require('../../season-2027/results-data');
function create(){return {version:1,fictional:true,eventId:'example-thruxton',previousCheckpointId:'example-end-event4-v1',players:data.events.find(e=>e.id==='example-thruxton').players.map((p,i)=>({id:p.id,points:800-i*25}))};}
module.exports={create};
