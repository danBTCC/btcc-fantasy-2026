function create(snapshot){
 const config=require('../../data/seasons/2027.json'),draft=require('../../season-2027/results-draft-fixture').create(require('../../season-2027/results-data'));
 return {schemaVersion:1,fictional:true,eventId:snapshot.eventId,snapshotFingerprint:snapshot.sourceFingerprint,revision:1,calculationVersion:'frozen-rehearsal-v1',rules:{driverValue:structuredClone(config.rules.driverValueEngine),budget:{driverLossCapPence:config.rules.playerBudgetDriverLossCapPence,totalLossCapPence:config.rules.playerBudgetTotalNegativeCapPence,minimumAvailablePence:config.rules.minimumBudgetProtectionPence,boostPositionValuesPence:structuredClone(config.rules.budgetBoostPositionValuesPence),boostStrengthPercentByEvent:structuredClone(config.rules.budgetBoostStrengthPercentByEvent)}},results:draft.drivers.map((d,i)=>({id:d.id,r2p:structuredClone(d.r2p),races:d.races.map(r=>({...structuredClone(r),start:i+1}))}))};
}
module.exports={create};
