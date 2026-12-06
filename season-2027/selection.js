(async function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const connected = new URLSearchParams(location.search).get('backend')==='emulator';
  let eventOne = connected || new URLSearchParams(location.search).get('event') === '1';
  let preparedEvent=new URLSearchParams(location.search).get('preparedEvent');
  let entryUrl=preparedEvent?'/api/2027/prepared-entry?eventId='+encodeURIComponent(preparedEvent):'/api/2027/current-entry';
  let connection=null,remote=null,session=null,owner=null,blocked=connected,receivedAt=performance.now();
  const serverNow=()=>{const t=Date.parse(remote?.serverNow);return Number.isFinite(t)?t+performance.now()-receivedAt:Date.now();};
  const api=async(payload)=>{const token=await session.getIdToken();const response=await fetch(entryUrl,{method:payload?'POST':'GET',headers:{Authorization:`Bearer ${token}`,...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});const data=await response.json();if(!response.ok)throw Error(data.error||'Entry request failed.');return data;};
  if(connected){
    document.querySelector('.example-banner').textContent='Loading your local account entry…';
    $('pick-review').disabled=true;$('pick-clear').disabled=true;$('sld-save').disabled=true;
    try{
      connection=await window.BTCC2027Connection;session=connection.session;
      const account=await new Promise((resolve,reject)=>{let stop;stop=session.subscribe(state=>{if(state.status==='ready'){stop?.();resolve(state);}else if(!['loading-player'].includes(state.status)){stop?.();reject(Error(state.status==='signed-out'?'Sign in with the local test account to open your Garage.':'Your 2027 account is not ready for entries.'));}});});
      owner=account.user.uid;remote=await api();if(!remote.context){document.querySelector('.example-banner').textContent=remote.message||'Your calendar event is not open yet.';document.querySelector('.page-heading h1').textContent='Your next event is being prepared.';document.querySelector('.page-heading .eyebrow').textContent='2027 · EVENT PREPARATION';document.querySelector('.pick-layout').hidden=true;document.querySelector('.sld-panel').hidden=true;$('pick-drawer-tab').hidden=true;const back=document.createElement('a');back.href='index.html?backend=emulator#home';back.className='text-link';back.textContent='Return to The Paddock →';document.querySelector('.example-banner').append(document.createElement('br'),back);let waitingClosed=false;const refreshWaiting=async()=>{if(waitingClosed)return;try{const next=await api();if(waitingClosed)return;if(next.context&&next.garageUrl){location.replace(next.garageUrl);return;}document.querySelector('.example-banner').firstChild.textContent=next.message||'Your calendar event is not open yet.';}catch{}};const waitingTimer=setInterval(()=>{if(!document.hidden)refreshWaiting();},60000);window.addEventListener('focus',refreshWaiting);window.addEventListener('pageshow',refreshWaiting);session.subscribe(state=>{if(state.user?.uid!==owner){waitingClosed=true;clearInterval(waitingTimer);document.querySelector('.example-banner').textContent='Account session changed. Sign in again to load your event.';}});return;}if(!preparedEvent){preparedEvent=remote.scope==='prepared-calendar-event'?remote.event.id:null;entryUrl=remote.entryApi||'/api/2027/event1-entry';}receivedAt=performance.now();eventOne=remote.context.eventOne===true;blocked=!remote.open;
    }catch(error){$('pick-feedback').textContent=error.message;const link=document.createElement('a');link.className='text-link';link.href='account.html?backend=emulator';link.textContent='Open local account →';$('pick-feedback').append(document.createElement('br'),link);return;}
  }
  const budget = window.BTCC2027Gameplay ? window.BTCC2027Gameplay.availableBudget({basePence:1000,boostPence:0,eventId:'example-event1'}) : 1000;
  const selection = connected ? window.BTCCSelectionExample.createSelection(remote.context) : eventOne ? window.BTCCSelectionExample.eventOne(budget) : window.BTCCSelectionExample;
  const { demo, evaluate, restore, unavailableReason } = selection;
  window.BTCCSelectionState=selection;
  if(eventOne){
    document.body.classList.add('event-one');
    document.querySelector('.example-banner').replaceChildren(Object.assign(document.createElement('strong'),{textContent:'Event 1 · Choose 3–6 drivers within your £10.00 available budget.'}),Object.assign(document.createElement('p'),{textContent:'No tiers, Elite premiums or carried-over repetition restrictions. Drivers, prices and predictions remain illustrative. An SLD uses one normal driver slot, counts towards spend and carries a +5% base-value premium.'}));
    const heading=document.querySelector('.page-heading h1');if(heading)heading.textContent='Your season starts here.';
    document.querySelector('.mobile-tiers').hidden=true;
    document.querySelector('.page-heading .eyebrow').textContent='EVENT 1 · DONINGTON PARK · 10–11 APRIL 2027 · CUTOFF SATURDAY 14:00 UK';
    const breakdown=document.createElement('p');breakdown.className='fine';breakdown.textContent='Base £10.00 + Boost £0.00 + team bonus £0.00 = £10.00 available. Minimum protection £9.70 is applied after those additions.';document.querySelector('.budget-line').after(breakdown);
  }
  document.body.classList.toggle('summary-bottom', new URLSearchParams(window.location.search).get('summary') !== 'tab');
  const key = eventOne ? 'btcc:2027:selection-event1:v2' : 'btcc:2027:selection-example:v2';
  let ids = [], saved = [], savedSld=null, reviewFocus = null;
  if(connected){ids=[...(remote.entry?.ids||[])];saved=[...ids];savedSld=remote.entry?.sldDriverId??remote.sldDriverId??null;selection.setSld(savedSld);}
  const money = value => `${value < 0 ? '−' : ''}£${(Math.abs(value) / 100).toFixed(2)}`;
  const points=value=>Number.isFinite(value)?new Intl.NumberFormat('en-GB',{maximumFractionDigits:1}).format(value):'Unavailable';
  const note = text => { $('pick-feedback').textContent = text; };
  try {
    const stored = connected ? null : localStorage.getItem(key);
    if (stored) { ids = restore(stored); selection.setSld(JSON.parse(stored).sldDriverId||null); savedSld=demo.sldDriverId; saved = [...ids]; note('Your saved example draft has been loaded.'); }
  } catch { note('A saved example could not be loaded. Start fresh or try saving a new draft.'); }
  if(!blocked&&demo.sldDriverId&&!ids.includes(demo.sldDriverId)&&ids.length<demo.maximumDrivers){ids.push(demo.sldDriverId);note('Your SLD has been included in the team. Review and save the updated entry.');}
  const mobile = window.matchMedia ? window.matchMedia('(max-width: 850px)') : { matches: false };
  let drawerOpen = false, drawerFocus = null;
  function setDrawer(open) {
    drawerOpen = open && mobile.matches;
    $('pick-summary').classList.toggle('drawer-open', drawerOpen);
    $('pick-drawer-tab').setAttribute('aria-expanded', String(drawerOpen));
    $('pick-drawer-backdrop').hidden = !drawerOpen;
    document.body.classList.toggle('pick-drawer-open', drawerOpen);
    if (drawerOpen) {
      $('pick-summary').inert = false;
      drawerFocus = document.activeElement;
      $('pick-summary').setAttribute('role', 'dialog'); $('pick-summary').setAttribute('aria-modal', 'true');
      $('pick-drawer-close').focus();
    } else {
      $('pick-summary').removeAttribute('role'); $('pick-summary').removeAttribute('aria-modal');
      if (mobile.matches) $('pick-summary').inert = true;
      if (drawerFocus) { if (mobile.matches) drawerFocus.focus(); else $('pick-summary').focus(); drawerFocus = null; }
    }
    $('pick-summary').inert = mobile.matches && !drawerOpen;
  }
  function resizeDrawer() { setDrawer(false); }
  mobile.addEventListener?.('change', resizeDrawer);
  $('pick-drawer-tab').addEventListener('click', () => setDrawer(!drawerOpen));
  $('pick-drawer-close').addEventListener('click', () => setDrawer(false));
  $('pick-drawer-backdrop').addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', event => {
    if (!drawerOpen || $('pick-dialog').open) return;
    if (event.key === 'Escape') { event.preventDefault(); setDrawer(false); }
    if (event.key === 'Tab') {
      const controls = [...$('pick-summary').querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled)')];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  setDrawer(false);
  function change(id) {
    if(blocked)return;
    if((demo.eventOne||remote?.sldLocked)&&id===demo.sldDriverId){note(remote?.sldLocked?'Your Event 1 SLD is permanent and remains in this team.':'Change or clear your Event 1 SLD choice above to remove this driver.');return;}
    if (ids.includes(id)) ids = ids.filter(value => value !== id);
    else {
      const reason = unavailableReason(id, ids);
      if (reason) { note(reason); return; }
      ids.push(id);
    }
    render();
    const driver = demo.drivers.find(value => value.id === id);
    note(`${driver.name} ${ids.includes(id) ? 'added' : 'removed'}.`);
    if (!drawerOpen) document.querySelector(`#pick-drivers button[data-id="${id}"]`)?.focus();
  }
  function render() {
    const state = evaluate(ids), search = $('pick-search').value.trim().toLowerCase(), sort = $('pick-sort').value;
    const list = demo.drivers.filter(driver => driver.name.toLowerCase().includes(search)).slice().sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (sort === 'price-asc' ? a.pricePence - b.pricePence : b.pricePence - a.pricePence) || a.name.localeCompare(b.name));
    $('pick-drivers').replaceChildren();
    for (const driver of list) {
      const selected = ids.includes(driver.id), card = document.createElement('article');
      card.className = `driver-card${selected ? ' selected' : ''}`;
      const name = document.createElement('h3'); name.textContent = driver.name;
      const label = document.createElement('p'); label.textContent = eventOne ? 'Event 1 · No tiers' : `${preparedEvent?'':'Example '}${driver.tier} tier${preparedEvent?'':' · Illustrative price'}`;
      if(driver.isSld)label.textContent+=' · SLD +5%';
      const price = document.createElement('div'); price.className = 'driver-price';
      if (driver.premiumPercent !== 0) {
        const original = document.createElement('s'); original.textContent = money(driver.basePricePence);
        const premium = document.createElement('span'); premium.className = 'elite-premium'; premium.textContent = `${driver.premiumPercent>0?'+':''}${driver.premiumPercent}%`;
        const adjusted = document.createElement('strong'); adjusted.textContent = money(driver.pricePence);
        price.setAttribute('aria-label', `Base price ${money(driver.basePricePence)}, combined premium ${driver.premiumPercent} percent, selection price ${money(driver.pricePence)}`);
        price.append(original, premium, adjusted);
      } else {
        const normal = document.createElement('strong'); normal.textContent = money(driver.pricePence); price.append(normal);
      }
      const button = document.createElement('button'); button.type = 'button'; button.dataset.id = driver.id;
      button.textContent = selected && driver.isSld && (demo.eventOne||remote?.sldLocked) ? 'SLD selected' : selected ? 'Remove driver' : 'Add driver'; button.setAttribute('aria-label', `${selected ? 'Remove' : 'Add'} ${driver.name}`); button.setAttribute('aria-pressed', String(selected));
      const reason = unavailableReason(driver.id, ids);
      button.disabled = blocked || Boolean(reason) || (selected && driver.isSld && (demo.eventOne||remote?.sldLocked));
      if (reason) {
        const explanation = document.createElement('p'); explanation.className = 'driver-unavailable'; explanation.textContent = reason;
        explanation.id = `reason-${driver.id}`; card.append(explanation); button.setAttribute('aria-describedby', explanation.id);
      }
      button.addEventListener('click', () => change(driver.id));
      const stats = document.createElement('dl'); stats.className = 'driver-stats';
      for (const [title, value] of [['Trend', `${driver.trend > 0 ? '↑ +' : driver.trend < 0 ? '↓ ' : '→ '}${driver.trend} EP`], ['EP', String(driver.expectedPoints)], ['Current pos', `${driver.currentPosition}${driver.currentPosition === 1 ? 'st' : driver.currentPosition === 2 ? 'nd' : driver.currentPosition === 3 ? 'rd' : 'th'}`]]) {
        const item = document.createElement('div'), term = document.createElement('dt'), detail = document.createElement('dd');
        term.textContent = title; detail.textContent = value; item.append(term, detail); stats.append(item);
      }
      card.append(name, label, price, stats, button); $('pick-drivers').append(card);
    }
    $('pick-empty').hidden = list.length > 0;
    $('pick-remaining').textContent = money(state.remainingPence);
    $('pick-remaining').classList.toggle('over-budget', state.remainingPence < 0);
    $('pick-progress').value = Math.min(state.spentPence, demo.budgetPence);
    $('pick-spent').textContent = `${money(state.spentPence)} of ${money(demo.budgetPence)} example budget spent`;
    const prediction = points(state.predictedPoints);
    $('pick-predicted').textContent = prediction;
    $('pick-tab-predicted').textContent = prediction;
    $('pick-tab-spent').textContent = money(state.spentPence);
    $('pick-tab-tiers').textContent = ['elite', 'high', 'middle', 'low'].map(tier => state.counts[tier]).join(' / ');
    $('pick-tab-budget').classList.toggle('over-budget', state.remainingPence < 0);
    $('pick-tab-count').textContent = `${ids.length}/${demo.maximumDrivers}`;
    $('pick-tab-budget').textContent = `${money(state.remainingPence)} left`;
    $('pick-tier-rules').replaceChildren();
    $('pick-tier-rules').hidden=eventOne;
    $('pick-progress').max=demo.budgetPence;
    for (const [tier, limits] of Object.entries(demo.tierLimits)) {
      const item = document.createElement('li'); item.textContent = `${tier[0].toUpperCase() + tier.slice(1)}: ${state.counts[tier]} selected · ${limits.minimum}–${limits.maximum} allowed`;
      item.className = state.counts[tier] < limits.minimum || state.counts[tier] > limits.maximum ? 'tier-incomplete' : 'tier-valid';
      $('pick-tier-rules').append(item);
    }
    $('pick-count').textContent = `${ids.length} of ${demo.maximumDrivers} drivers chosen · minimum 3`;
    $('pick-selected').replaceChildren();
    for (const driver of state.drivers) {
      const item = document.createElement('li'), name = document.createElement('span'), button = document.createElement('button');
      name.textContent = `${driver.name}${driver.isSld?' · SLD':''} · ${money(driver.pricePence)}`;
      button.textContent = 'Remove'; button.type = 'button'; button.className = 'secondary'; button.setAttribute('aria-label', `Remove ${driver.name} from selection`);
      button.disabled=blocked || (driver.isSld && (demo.eventOne||remote?.sldLocked));
      button.addEventListener('click', () => { change(driver.id); if (drawerOpen) $('pick-drawer-close').focus(); else if (!$('pick-review').disabled) $('pick-review').focus(); else if (!$('pick-clear').disabled) $('pick-clear').focus(); });
      item.append(name, button); $('pick-selected').append(item);
    }
    $('pick-validation').textContent = state.errors.join(' ') || 'Your example selection fits the demonstration budget.';
    $('pick-review').disabled = blocked || !state.valid; $('pick-clear').disabled = blocked || ids.length === 0;
    $('pick-save-state').textContent = JSON.stringify(ids) === JSON.stringify(saved) && demo.sldDriverId===savedSld && saved.length ? (connected?'Account entry saved in local Firebase.':'Example draft saved in this browser.') : ids.length ? 'Changes not saved yet.' : 'Choose drivers to create an entry.';
  }
  window.addEventListener('btcc:sld-saved',event=>{
    if(blocked||remote?.sldLocked){event.preventDefault();return;}
    const id=event.detail.driverId;
    if(id&&!ids.includes(id)&&ids.length>=demo.maximumDrivers){event.preventDefault();note('Remove a driver before adding an SLD: your team already has six drivers.');return;}
    selection.setSld(id);if(id&&!ids.includes(id))ids.push(id);
    render();if($('pick-dialog').open)$('pick-dialog').close();
  });
  $('pick-search').addEventListener('input', render); $('pick-sort').addEventListener('change', render);
  $('pick-clear').addEventListener('click', () => {
    if(blocked)return;
    if (!window.confirm('Clear your example picks and any saved example draft?')) return;
    ids = demo.sldDriverId?[demo.sldDriverId]:[]; if(!connected)saved = [];
    try { if(!connected)localStorage.removeItem(key); note(connected?'Picks cleared on this page. The saved account entry stays unchanged until you save a valid replacement.':'Example picks cleared.'); } catch { note('Picks cleared from this page, but the saved browser copy could not be removed.'); }
    render();
  });
  $('pick-review').addEventListener('click', () => {
    const state = evaluate(ids); if (!state.valid) { note(state.errors.join(' ')); return; }
    $('review-drivers').replaceChildren();
    for (const driver of state.drivers) { const li = document.createElement('li'); li.textContent = `${driver.name}${driver.isSld?' · SLD':''} · ${money(driver.pricePence)}`; $('review-drivers').append(li); }
    $('review-budget').textContent = `Total ${money(state.spentPence)} · ${money(state.remainingPence)} remaining · Predicted Points: ${points(state.predictedPoints)}`;
    reviewFocus = document.activeElement; $('pick-dialog').showModal();
  });
  $('pick-edit').addEventListener('click', () => $('pick-dialog').close());
  $('pick-dialog').addEventListener('close', () => reviewFocus?.focus());
  $('pick-save').addEventListener('click', async () => {
    if (blocked || !evaluate(ids).valid) return;
    try {
      if(connected){$('pick-save').disabled=true;remote=await api({ids:[...ids],sldDriverId:demo.sldDriverId,revision:remote.entry?.revision||0});receivedAt=performance.now();}
      else localStorage.setItem(key, JSON.stringify({ version: 2, eventId: demo.eventId, ids, sldDriverId:demo.sldDriverId })); saved = connected?[...remote.entry.ids]:[...ids]; savedSld=connected?remote.entry.sldDriverId:demo.sldDriverId;
      $('pick-dialog').close(); render(); note(connected?'Entry saved to your local 2027 account. You can edit it until the cutoff.':'Example draft saved in this browser. No live entry was submitted.');
    } catch(error) { if(connected){$('review-budget').textContent=error.message;return;} $('review-budget').textContent = 'Browser storage is unavailable. Your example has not been saved. You can go back and keep trying the page.'; }finally{$('pick-save').disabled=false;}
  });
  window.addEventListener('beforeunload', event => { if (JSON.stringify(ids) !== JSON.stringify(saved)||demo.sldDriverId!==savedSld) { event.preventDefault(); event.returnValue = ''; } });
  const requestedDriver = new URLSearchParams(location.search).get('driver');
  if (requestedDriver) {
    const driver = demo.drivers.find(item => item.id === requestedDriver);
    if (driver) { $('pick-search').value = driver.name; note(`Showing ${driver.name}. Add this driver if they fit your selection.`); }
    else note('That driver is not available in this example roster.');
  }
  render();
  if(connected){
    const title=document.querySelector('.page-heading .eyebrow');title.textContent=`EVENT ${remote.event.eventNumber||1} · ${remote.event.name.toUpperCase()} · ${preparedEvent?'PREPARED CALENDAR EVENT':'LOCAL ACCOUNT TEST'}`;
    document.querySelector('.example-banner').textContent=preparedEvent?'Prepared calendar entry · roster, prices, budget and eligibility supplied by the opened event. Local emulator only.':'Local account entry · saved in the isolated Firebase emulators. Driver roster/prices are fictional test data. 2026 is separate.';
    let breakdown=document.querySelector('.budget-line').nextElementSibling;if(!eventOne){breakdown=document.createElement('p');breakdown.className='fine';document.querySelector('.budget-line').after(breakdown);}breakdown.textContent=`Account available budget £${(demo.budgetPence/100).toFixed(2)} · includes applicable Boost and target-event team bonus, then £9.70 protection.`;
    $('pick-save').textContent='Save account entry';$('pick-review').textContent='Review account entry';
    const status=()=>{if(remote.locked||serverNow()>=Date.parse(remote.event.submissionCutoffAt)){blocked=true;window.BTCCConnectedEntryLocked=true;render();$('pick-feedback').textContent='Weekend locked. Your saved entry is shown below.';document.querySelectorAll('#sld-choice-fields input,#sld-choice-fields select,#sld-choice-fields button').forEach(el=>el.disabled=true);}else if(!remote.open){$('pick-feedback').textContent='Submissions are not open for this event.';}else $('pick-feedback').textContent=remote.entry?'Your saved account entry has been loaded.':'Choose your first account entry. Cutoff: '+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',dateStyle:'medium',timeStyle:'short'}).format(new Date(remote.event.submissionCutoffAt))+' UK time.';};
    window.BTCCConnectedSldLocked=remote.sldLocked===true;window.BTCCConnectedEntryLocked=blocked;status();
    window.dispatchEvent(new Event('btcc:selection-ready'));
    const timer=setInterval(()=>{if(serverNow()>=Date.parse(remote.event.submissionCutoffAt)){status();clearInterval(timer);}},1000);
    let previous=owner;session.subscribe(state=>{if(state.user?.uid!==previous){blocked=true;window.BTCCConnectedEntryLocked=true;ids=[];saved=[];selection.setSld(null);render();$('pick-feedback').textContent='Account session changed. Reload to load the current player’s entry.';}});
  }
})();
