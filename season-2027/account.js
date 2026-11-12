(function () {
  'use strict';
  if(new URLSearchParams(location.search).get('backend')==='emulator')return;
  const key='btcc:2027:account-preview:v1';
  const pages=['index.html','selection.html','drivers.html','results.html','standings.html','pot.html','news.html','admin.html','my-season.html','archive.html'];
  const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  let state={signedIn:true,name:'Alex'};
  try {const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&typeof saved.signedIn==='boolean')state={signedIn:saved.signedIn,name:typeof saved.name==='string'&&saved.name.trim()?saved.name.trim().slice(0,40):'Alex'};}catch{/* Preview stays available without storage. */}
  function save(){try{localStorage.setItem(key,JSON.stringify(state));return true;}catch{return false;}}
  function destination(value){
    try {const url=new URL(value||'index.html#home',location.href);const file=url.pathname.split('/').pop();if(url.origin!==location.origin||url.pathname!==`/season-2027/${file}`||!pages.includes(file))return 'index.html#home';return `${file}${url.search}${url.hash}`;}catch{return 'index.html#home';}
  }
  const current=location.pathname.split('/').pop()+location.search+location.hash;
  const signInHref=`account.html?return=${encodeURIComponent(destination(current))}`;
  function render(){
    for(const mount of document.querySelectorAll('.site-header .account')){
      mount.replaceChildren();mount.classList.add('preview-account');
      if(!state.signedIn){const link=make('a','Sign in','account-sign-in');link.href=signInHref;mount.append(link);}
      else {
        const details=make('details',null,'account-menu'),summary=document.createElement('summary');summary.setAttribute('aria-label',`${state.name}, example account options`);
        const avatar=make('span',Array.from(state.name)[0].toUpperCase(),'avatar');avatar.setAttribute('aria-hidden','true');
        const name=make('span',state.name);name.append(make('small','Example account'));summary.append(avatar,name,make('span','⌄','account-chevron'));
        const popup=make('div',null,'account-popup');popup.append(make('p','Preview account · No live sign-in'));
        const profile=make('a','My profile');profile.href='account.html#profile';
        const out=make('button','Sign out of preview');out.type='button';out.addEventListener('click',()=>{state.signedIn=false;save();render();document.querySelector('.account-sign-in')?.focus();});const season=make('a','My season history');season.href='my-season.html';const archive=make('a','2026 season archive');archive.href='archive.html';popup.append(profile,season,archive,out);details.append(summary,popup);mount.append(details);
      }
    }
    const accountPage=document.getElementById('account-page');if(!accountPage)return;
    document.getElementById('account-signin-view').hidden=state.signedIn;
    document.getElementById('account-profile-view').hidden=!state.signedIn;
    document.getElementById('account-page-title').textContent=state.signedIn?'Your place in the paddock.':'Back in the driver’s seat.';
    document.getElementById('account-display-name').value=state.name;
    document.getElementById('account-profile-name').textContent=state.name;
    document.getElementById('account-continue').href=destination(new URLSearchParams(location.search).get('return'));
    document.title=`${state.signedIn?'My profile':'Sign in'} · 2027 Preview`;
  }
  document.addEventListener('click',event=>{for(const details of document.querySelectorAll('.account-menu[open]'))if(!details.contains(event.target))details.open=false;});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const details of document.querySelectorAll('.account-menu[open]')){details.open=false;details.querySelector('summary').focus();}});
  document.getElementById('account-demo-signin')?.addEventListener('click',()=>{state.signedIn=true;const persisted=save();render();document.getElementById('account-message').textContent=persisted?'Example account opened. No real credentials were used.':'Example account opened for this page only; browser storage is unavailable.';document.getElementById('account-profile-name').focus();});
  document.getElementById('account-name-form')?.addEventListener('submit',event=>{event.preventDefault();const value=document.getElementById('account-display-name').value.trim();if(!value){document.getElementById('account-message').textContent='Enter an example display name.';return;}state.name=value.slice(0,40);const persisted=save();render();document.getElementById('account-message').textContent=persisted?'Example display name saved in this browser. Other pages still use fictional Alex results.':'Name changed for this page only; browser storage is unavailable.';});
  document.getElementById('account-page-signout')?.addEventListener('click',()=>{state.signedIn=false;save();render();document.getElementById('account-message').textContent='Signed out of the example account. No Firebase session was changed.';document.getElementById('account-demo-signin').focus();});
  document.getElementById('account-password-help')?.addEventListener('click',()=>{document.getElementById('account-message').textContent='Password reset will use your existing Firebase account when connected. This preview sends no email.';});
  document.getElementById('account-new-player')?.addEventListener('click',()=>{document.getElementById('account-message').textContent='New-player registration will be connected later. Returning players will use their existing account.';});
  render();
})();
