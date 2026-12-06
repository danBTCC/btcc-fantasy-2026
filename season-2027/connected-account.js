(function () {
  'use strict';
  if(new URLSearchParams(location.search).get('backend')!=='emulator')return;
  const $=id=>document.getElementById(id),make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  let session=null,latestState=null,seasonSummary={status:'loading',summary:null};
  const accountPage=Boolean($('account-page'));
  const note=document.querySelector('.preview-note');if(note){note.replaceChildren(make('strong','LOCAL FIREBASE TEST'),make('span',/\/(index|selection|results)\.html$/.test(location.pathname)?'Account entry connected · Other destinations retain labelled examples':'Auth + 2027 record connection · Other page content remains fictional'));}
  const message=text=>{if($('account-message'))$('account-message').textContent=text;};
  function path(file){const url=new URL(file,location.href);url.searchParams.set('backend','emulator');return url.pathname.split('/').pop()+url.search+url.hash;}
  document.addEventListener('click',event=>{const link=event.target.closest('a[href]');if(!link)return;const url=new URL(link.href,location.href);if(url.origin===location.origin&&url.pathname.startsWith('/season-2027/')&&url.pathname.endsWith('.html')&&!url.pathname.endsWith('/setup.html')){url.searchParams.set('backend','emulator');link.href=url.href;}});
  function render(state){
    latestState=state;
    for(const mount of document.querySelectorAll('.site-header .account')){
      mount.replaceChildren();mount.classList.add('preview-account');
      if(!state.user){const link=make('a',state.status==='auth-error'?'Sign in unavailable':'Sign in','account-sign-in');link.href=path('account.html');mount.append(link);}
      else{const details=make('details',null,'account-menu'),summary=make('summary');summary.append(make('span',Array.from(state.user.name)[0].toUpperCase(),'avatar'),make('span',state.player?.displayName||state.user.name));const popup=make('div',null,'account-popup');popup.append(make('p','Connected local emulator account'));const profile=make('a','My profile');profile.href=path('account.html');const out=make('button','Sign out');out.type='button';out.addEventListener('click',async()=>{try{await session.signOut();}catch{message('Sign out failed. Please try again.');}});popup.append(profile,out);details.append(summary,popup);mount.append(details);}
    }
    for(const link of document.querySelectorAll('[data-admin-preview-link]'))link.hidden=state.user?.admin!==true;
    if(state.status==='ready'){const local=['example-returning-player','example-results-admin'].includes(state.user.uid)||state.player?.localTestAccount===true||state.player?.fictional===true||state.player?.customClaims?.localTestAccount===true;for(const link of document.querySelectorAll('nav a[href]')){const url=new URL(link.href,location.href);if(url.pathname.endsWith('/standings.html')&&!url.searchParams.has('event')){url.searchParams.set('backend','emulator');if(local)url.searchParams.delete('view');else url.searchParams.set('view','season');link.href=url.href;}}}
    if(!accountPage)return;
    const signed=Boolean(state.user);$('account-signin-view').hidden=signed;$('account-profile-view').hidden=!signed;$('account-page-title').textContent=signed?'Your 2027 account.':'Sign in to your existing account.';
    if(!signed){document.querySelector('.account-profile-grid>section:last-child').replaceChildren();$('account-profile-name').textContent='';$('account-display-name').value='';document.querySelector('.profile-identity p:last-child').textContent='';return;}
    $('account-profile-name').textContent=state.player?.displayName||state.user.name;
    const identity=document.querySelector('.profile-identity p:last-child');identity.textContent=state.user.email||'Local test account';
    document.querySelector('#account-name-form button').disabled=true;$('account-display-name').disabled=true;$('account-display-name').value=state.player?.displayName||state.user.name;
    renderSeason(state);
  }
  function renderSeason(state){
    const section=document.querySelector('.account-profile-grid>section:last-child');section.replaceChildren(make('p','2027 · YOUR SEASON','eyebrow'),make('h2','Your season'));
    const messages={'loading-player':'Loading your 2027 account…','season-unavailable':'2027 is not configured yet.','not-enrolled':'Your account is recognised. Your 2027 participation is not confirmed yet.','load-error':'Your 2027 account could not be loaded.'};
    if(state.status!=='ready'){section.append(make('p',messages[state.status]||'Account data unavailable.'));return;}
    const money=value=>Number.isSafeInteger(value)?`£${(value/100).toFixed(2)}`:'Not configured',dl=make('dl',null,'account-season'),add=(label,value)=>{const row=make('div');row.append(make('dt',label),make('dd',value));dl.append(row);};
    if(window.BTCCSeasonFeed&&seasonSummary.status!=='local-entry-example'){
      const s=seasonSummary.summary;if(seasonSummary.status!=='ready'||!s){section.append(make('p',seasonSummary.status==='loading'?'Loading your applied season totals…':seasonSummary.message||'Your first applied season score will appear here.'));return;}
      add('Season points',String(s.championship.points));add('Championship position',String(s.championship.position));
      if(s.nextBudget){const b=s.nextBudget;add(`Next budget · ${b.eventName}`,s.needsRecalculation?'Being recalculated':money(b.availablePence));if(!s.needsRecalculation){add('Base budget',money(b.basePence));add('Boost',money(b.boostPence));if(b.teamBonusPence)add('Team bonus',money(b.teamBonusPence));if(b.protectionPence)add('Budget protection',money(b.protectionPence));}}else add('Next budget','Season complete');
      if(s.seasonLongDriver){const d=s.seasonLongDriver;add('Season Long Driver',d.selected?`${d.name||'Selected driver'}${d.locked?' · locked':''}`:d.locked?'No SLD · locked':'No SLD selected');}
      add('Team',state.player.teamName||state.player.teamId||'Not assigned');section.append(dl,make('p',s.needsRecalculation?'Revised results are published. These are your last applied season totals while recalculation is pending.':`After Event ${s.event.eventNumber} · ${s.event.name}. The next-event budget does not change your locked entry.`,'fine'));const garage=make('a','View your saved selection →','text-link');garage.href=path('selection.html');const standings=make('a','View full season standings →','text-link');standings.href=path('standings.html?view=season');section.append(garage,make('br'),standings);return;
    }
    for(const [label,value]of [['Budget',money(state.player.budgetPence)],['Boost',money(state.player.boostPence)],['Points',Number.isFinite(state.player.points?.overall)?String(state.player.points.overall):'Not configured'],['Team',state.player.teamId||'Not assigned'],['SLD',state.player.sldDriverId||'Not chosen'],['Season status',state.season.status||'Not configured']])add(label,value);section.append(dl,make('p','Local account example · separate from calendar championship totals.','fine'));
  }
  if(accountPage){
    document.querySelector('footer p').textContent='Local Firebase account · separate 2027 season';
    document.querySelector('.account-hint').textContent='Local Firebase emulator only. Use the supplied test account; do not enter your real password here.';
    const existing=$('account-demo-signin'),form=document.createElement('form');form.id='connected-signin';const email=document.querySelector('input[type=email]'),password=document.querySelector('input[type=password]');
    for(const field of [email,password]){field.disabled=false;field.required=true;field.autocomplete=field.type==='password'?'current-password':'username';}
    existing.before(form);form.append(email.closest('label'),password.closest('label'));const button=make('button','Sign in to local emulator');button.type='submit';form.append(button);existing.remove();
    form.addEventListener('submit',async event=>{event.preventDefault();if(!session)return;button.disabled=true;message('Signing in…');try{await session.signIn(email.value,password.value);message('Signed in to the local Firebase emulator.');}catch{message('Sign in failed. Check your local test email and password, or that the emulator is running.');}finally{password.value='';button.disabled=false;}});
    $('account-name-form').addEventListener('submit',event=>event.preventDefault());
    $('account-password-help').addEventListener('click',()=>message('Password reset is not enabled in this wiring slice. No email has been sent.'));
    $('account-new-player').addEventListener('click',()=>message('New registration is not enabled yet. Existing accounts are reused; 2027 enrolment is separate.'));
    $('account-page-signout').textContent='Sign out';$('account-page-signout').addEventListener('click',async()=>{try{await session.signOut();message('Signed out of the local test account.');}catch{message('Sign out failed. Please try again.');}});
    $('account-continue').href=path('index.html#home');
    document.querySelector('.profile-identity .eyebrow').textContent='LOCAL TEST ACCOUNT';
    document.querySelector('#account-name-form').closest('section').querySelector('.fine').textContent='Profile editing is read-only during this first connection slice.';
  }
  document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const menu of document.querySelectorAll('.account-menu[open]')){menu.open=false;menu.querySelector('summary').focus();}});
  document.addEventListener('click',event=>{for(const menu of document.querySelectorAll('.account-menu[open]'))if(!menu.contains(event.target))menu.open=false;});
  render({status:'signed-out',user:null});
  if(accountPage&&window.BTCCSeasonFeed)window.BTCCSeasonFeed.start(value=>{seasonSummary=value;if(latestState?.status==='ready')renderSeason(latestState);});
  window.BTCC2027Connection.then(connection=>{session=connection.session;session.subscribe(render);}).catch(error=>{render({status:'auth-error',user:null});message(error.message);const button=document.querySelector('#connected-signin button');if(button)button.disabled=true;});
})();
