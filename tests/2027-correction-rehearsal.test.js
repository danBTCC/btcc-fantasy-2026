const {setup}=require('./helpers/2027-frozen-db'),{runCorrectionRehearsal}=require('./helpers/2027-correction-rehearsal');
it('rehearses a published weekend, correction, replacement, reload, recovery and reapplication without changing frozen entries',async()=>{await runCorrectionRehearsal({db:setup().db,identity:{uid:'rehearsal-admin',admin:true}});});
