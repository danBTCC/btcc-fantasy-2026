(function () {
  'use strict';
  function create(open=false){return {phase:open?'event1':'later',locked:!open,draftId:null,savedId:null};}
  function choose(state,id,drivers){if(state.locked||state.phase!=='event1')throw new Error('The Event 1 SLD choice is locked.');if(id!==null&&!drivers.some(driver=>driver.id===id))throw new Error('Unknown SLD driver');return {...state,draftId:id};}
  function save(state){if(state.locked||state.phase!=='event1')throw new Error('The Event 1 SLD choice is locked.');return {...state,savedId:state.draftId};}
  function move(state,phase){if(!['event1','cutoff','later'].includes(phase))throw new Error('Unknown preview stage');if(state.locked&&phase==='event1')throw new Error('A cutoff cannot be undone. Start a fresh example to review Event 1 again.');if(phase!=='event1')return {...state,phase,locked:true,draftId:state.savedId};return {...state,phase};}
  const api={create,choose,save,move};if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.BTCCSldExample=api;
})();
