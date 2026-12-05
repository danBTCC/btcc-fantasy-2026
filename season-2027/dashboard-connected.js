(function(){
 'use strict';
 if(new URLSearchParams(location.search).get('backend')!=='emulator')return;
 const $=id=>document.getElementById(id),node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
 const garage='selection.html?event=1&backend=emulator',signIn='account.html?backend=emulator',money=value=>Number.isFinite(value)?`£${(value/100).toFixed(2)}`:'Unavailable';
 let session=null,account=null,data=null,generation=0,loading=false,timer=null,receivedAt=0,publishedSnapshot=null;
 const setLink=(id,text,href)=>{$(id).textContent=text;$(id).href=href;};
 document.querySelector('.dashboard-preview').hidden=true;
 $('home-history-card').hidden=true;
 document.querySelector('.home-example-note').textContent='Local account-connected Event 1 dashboard. Other destinations retain their labelled previews; results and draws are not published here yet.';
 document.querySelector('footer p').textContent='2027 local account test · isolated Firebase emulators';
 document.querySelector('.home-news h2').textContent='League news · examples';
 for(const article of (window.BTCCNewsExample||[]).slice(0,2)){const link=node('a',null,'home-news-card');link.href=`news.html?backend=emulator&article=${encodeURIComponent(article.id)}`;link.append(node('small','EXAMPLE LEAGUE UPDATE'),node('h3',article.title),node('p',article.excerpt),node('span','Read update ↗'));$('home-news-list').append(link);}
 $('home-pot-status').textContent='Not published';$('home-pot-note').textContent='No account draw information yet';$('home-pot-feature-state').textContent='Not published';$('home-pot-feature-title').textContent='Your weekend extras.';$('home-pot-feature-description').textContent='Pot results will appear when published. The dedicated page currently shows labelled examples.';setLink('home-pot-feature-link','Explore Pit Stop Pot preview →','pot.html?backend=emulator');$('home-pot-feature-link').nextElementSibling.textContent='2027 Pot rules recorded · payout publication not connected';
 $('home-progress').value=0;$('home-progress-label').textContent='Event 1 · no published results connected';$('home-position').textContent='—';$('home-position-note').textContent='Championship position not published';
 $('home-battle-title').textContent='Every point is still to come.';$('home-battle-description').textContent='Rivals and gaps will appear when account championship results are connected.';$('home-battle-rows').replaceChildren();
 function render(status='ready',message=''){
  $('home-entry-body').replaceChildren();
  document.querySelector('.dashboard-top h1').textContent=account?.user?`Welcome back, ${account.player?.displayName||account.user.name}.`:'Welcome to The Paddock.';
  $('home-points').textContent=account?.player?String(account.player.points?.overall??0):'—';$('home-points-note').textContent='Your separate 2027 account';
  $('home-sld-status').textContent='Optional at Event 1';$('home-sld-note').textContent='Choose one driver or none before Event 1 locks.';
  if(status!=='ready'||!data){
   const signedout=status==='signed-out';$('home-kicker').textContent='2027 · LOCAL ACCOUNT';$('welcome').textContent=signedout?'Your season starts here.':status==='loading'?'Loading your Paddock…':'Your entry status is unavailable.';$('home-lead').textContent=message||'Loading the current event and your saved entry.';$('home-timing').textContent='Entry status comes from your account and the server event clock.';
   $('home-art-label').textContent='SEASON';$('home-art-number').textContent='27';$('home-art-venue').textContent='A FRESH START';$('home-entry-status').textContent=signedout?'Sign in':status==='loading'?'Loading':'Unavailable';$('home-entry-note').textContent='';$('home-entry-title').textContent='Your selection';$('home-entry-badge').textContent=signedout?'Account required':'Not loaded';$('home-entry-disclaimer').textContent='No example entry is used as an account fallback.';
   setLink('home-primary',signedout?'Sign in →':'Open My Garage →',signedout?signIn:garage);setLink('home-secondary','Season calendar →','#calendar');setLink('home-entry-link',signedout?'Sign in to view your entry →':'Open My Garage →',signedout?signIn:garage);$('home-entry-metric').href=signedout?signIn:garage;return;
  }
  // Advance from the latest server time using elapsed monotonic time, not the browser wall clock.
  const clock=Date.parse(data.serverNow)+(performance.now()-receivedAt),locked=data.locked||clock>=Date.parse(data.event.submissionCutoffAt),entry=data.entry,open=data.open&&!locked;
  const state=locked?'locked':!open?'closed':entry?'submitted':'needed';
  $('home-entry-status').textContent={locked:'Locked',closed:'Not open',submitted:'Submitted',needed:'Picks needed'}[state];$('home-entry-badge').textContent=$('home-entry-status').textContent;
  $('home-kicker').textContent=`EVENT 01 · ${state==='locked'?'SELECTIONS LOCKED':open?'SELECTIONS OPEN':'SELECTIONS NOT OPEN'}`;
  $('welcome').textContent=state==='needed'?`${data.event.name} is calling.`:state==='submitted'?'Your grid is ready.':state==='locked'?'Weekend locked.\nNow for the racing.':'Your first weekend is ahead.';
  $('home-lead').textContent=state==='needed'?'Choose your 3–6 drivers and save your entry before Saturday’s cutoff.':state==='submitted'?'Your entry is saved to your account. You can review and edit it until the cutoff.':state==='locked'?entry?'Your saved entry is locked while results are prepared.':'No entry was submitted before the cutoff. Entries are now locked.':'Entries are not open yet. Your account is ready for the season.';
  const deadline=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(new Date(data.event.submissionCutoffAt));
  $('home-timing').textContent=`Cutoff: ${deadline} UK time · Local test event`;
  $('home-art-label').textContent='EVENT';$('home-art-number').textContent='01';$('home-art-venue').textContent=data.event.name.toUpperCase();
  setLink('home-primary',entry?locked?'View locked entry →':'Review your entry →':locked?'View My Garage →':open?'Choose your drivers →':'Explore My Garage →',garage);setLink('home-secondary','Season calendar →','#calendar');$('home-entry-metric').href=garage;
  $('home-entry-note').textContent=entry?`${entry.ids.length} drivers · ${money(entry.spentPence)} spent`:locked?'No entry submitted':open?'Choose 3–6 drivers':'Waiting for entries to open';
  $('home-entry-title').textContent=`Your ${data.event.name} grid`;
  if(entry){for(const id of entry.ids){const driver=data.context.drivers.find(row=>row.id===id),row=node('div',null,'home-pick-row');row.append(node('span',driver?.name||'Saved driver'),node('small',id===entry.sldDriverId?'SLD':'Driver'));$('home-entry-body').append(row);}const predicted=entry.predictedPoints===null?'Unavailable':entry.predictedPoints;$('home-entry-body').append(node('p',`${money(entry.spentPence)} spent · ${predicted} Predicted Points`,'home-pick-total'));}
  else $('home-entry-body').append(node('h3',locked?'No saved entry.':'The grid is yours to build.'),node('p',locked?'The submission deadline has passed.':'Event 1 has no tiers. Choose 3–6 drivers within your available budget.'));
  setLink('home-entry-link',entry?'Open your account entry →':'Open My Garage →',garage);$('home-entry-disclaimer').textContent='Loaded from your local Firebase account. Fixture drivers/prices are illustrative; this is not production.';
  if(publishedSnapshot)setLink('home-secondary','Published example results →','results.html?backend=emulator&event='+encodeURIComponent(publishedSnapshot.id));
  const sld=entry?.sldDriverId;$('home-sld-status').textContent=sld?(data.context.drivers.find(driver=>driver.id===sld)?.name||'Saved SLD'):locked?'No SLD selected':'Optional at Event 1';$('home-sld-note').textContent=locked?'The Event 1 saved choice is locked, including no SLD.':sld?'Included in your saved team, budget and driver count.':'Choose one or none when saving your Event 1 entry.';
 }
 async function refresh(){
  if(!session||account?.status!=='ready'||loading)return;
  loading=true;const revision=generation;
  try{const token=await session.getIdToken(),response=await fetch('/api/2027/event1-entry',{headers:{Authorization:`Bearer ${token}`}}),result=await response.json();if(revision!==generation)return;if(!response.ok)throw Error(result.error||'Entry could not be loaded.');data=result;receivedAt=performance.now();render();}
  catch(error){if(revision===generation){data=null;render('error',error.message);}}
  finally{loading=false;}
 }
 const publishedCard=node('section',null,'home-published-results');publishedCard.hidden=true;publishedCard.setAttribute('aria-live','polite');document.querySelector('.home-metrics').after(publishedCard);
 if(window.BTCCPublishedFeed)window.BTCCPublishedFeed.start(state=>{
  if(state.status==='ready'&&publishedSnapshot?.id===state.publication.id&&publishedSnapshot?.revision===state.publication.revision&&!publishedCard.hidden)return;
  publishedSnapshot=state.publication||null;
  publishedCard.replaceChildren();publishedCard.hidden=state.status==='signed-out'||state.status==='loading';
  if(state.status==='ready'){
   const published=state.publication,copy=node('div');copy.append(node('p','PUBLISHED LOCAL EXAMPLE','eyebrow'),node('h2',`${published.name} results are ready.`),node('p',`Published revision ${published.revision}. View the saved driver/player totals and every championship. Fictional Thruxton results are separate from your Donington account entry.`));const link=node('a','View published example results →','button secondary');link.href='results.html?backend=emulator&event='+encodeURIComponent(published.id);const actions=node('div',null,'home-published-actions'),tables=node('a','Explore published event tables →','text-link');tables.href='standings.html?backend=emulator&event='+encodeURIComponent(published.id);actions.append(link,tables);publishedCard.append(copy,actions);$('home-secondary').href=link.href;$('home-secondary').textContent='Published example results →';
  }else if(state.status==='empty')publishedCard.append(node('p','No example results published yet. Saved drafts stay in Admin.'));
  else if(state.status==='error')publishedCard.append(node('p','Published results are temporarily unavailable. Your entry status is shown separately.'));
 });
 render('loading');
 window.BTCC2027Connection.then(connection=>{session=connection.session;session.subscribe(state=>{generation++;account=state;data=null;render(state.status==='ready'?'loading':state.status,state.status==='signed-out'?'Sign in to see whether your entry is needed, submitted or locked.':state.status==='ready'?'Loading your event and saved entry.':'Your 2027 account is not ready.');if(state.status==='ready')refresh();});
  timer=setInterval(()=>{if(data)render();},1000);const poll=setInterval(refresh,15000);window.addEventListener('pageshow',refresh);window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
 }).catch(error=>render('error',error.message));
})();
