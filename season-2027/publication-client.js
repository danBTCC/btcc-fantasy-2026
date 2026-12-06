(function(){
 'use strict';
 window.BTCCPublishedFeed={start(onState){
  let session=null,generation=0,ready=false,inFlight=-1,closed=false;
  async function refresh(){if(!ready||closed||inFlight===generation)return;const current=generation;inFlight=current;
   try{const token=await session.getIdToken(),response=await fetch('/api/2027/published-results'+(new URLSearchParams(location.search).get('event')?'?event='+encodeURIComponent(new URLSearchParams(location.search).get('event')):''),{headers:{Authorization:`Bearer ${token}`}}),value=await response.json();if(closed||current!==generation)return;if(!response.ok)throw Error(value.error||'Published results could not load.');onState({status:value.publication?'ready':'empty',publication:value.publication});}
   catch(error){if(!closed&&current===generation)onState({status:'error',message:error.message,publication:null});}
   finally{if(inFlight===current)inFlight=-1;}
  }
  let stop=()=>{};const timer=setInterval(()=>{if(!document.hidden)refresh();},15000),visible=()=>{if(!document.hidden)refresh();};window.addEventListener('focus',refresh);window.addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',visible);
  onState({status:'loading',publication:null});
  window.BTCC2027Connection.then(connection=>{if(closed)return;session=connection.session;stop=session.subscribe(state=>{generation++;ready=state.status==='ready';onState({status:ready||state.status==='loading-player'?'loading':state.status==='signed-out'?'signed-out':'error',message:ready?undefined:'Your 2027 account is not ready for published results.',publication:null});if(ready)refresh();});}).catch(error=>{if(!closed)onState({status:'error',message:error.message,publication:null});});
  return ()=>{closed=true;generation++;stop();clearInterval(timer);window.removeEventListener('focus',refresh);window.removeEventListener('pageshow',refresh);document.removeEventListener('visibilitychange',visible);};
 }};
})();
