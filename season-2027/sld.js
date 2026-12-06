(function () {
  function initialise(){
  'use strict';
  const $=id=>document.getElementById(id),model=window.BTCCSldExample,drivers=(window.BTCCSelectionState||window.BTCCSelectionExample)?.demo.drivers||[];
  let state=model.create(new URLSearchParams(location.search).get('sld')==='event1'||new URLSearchParams(location.search).get('event')==='1'||new URLSearchParams(location.search).get('backend')==='emulator');
  const restored=window.BTCCSelectionState?.demo.sldDriverId;if(restored)state={...state,draftId:restored,savedId:restored};
  if(new URLSearchParams(location.search).get('backend')==='emulator'){document.querySelector('.sld-preview-controls').hidden=true;if(window.BTCCConnectedEntryLocked||window.BTCCConnectedSldLocked)state={...state,phase:'cutoff',locked:true};}
  for(const driver of drivers){const option=document.createElement('option');option.value=driver.id;option.textContent=driver.name;$('sld-choice').append(option);}
  function render(){
    const selectedId=state.locked?state.savedId:state.draftId,driver=drivers.find(driver=>driver.id===selectedId),dirty=state.draftId!==state.savedId;
    $('sld-stage').value=state.phase;$('sld-choice').value=selectedId||'';$('sld-choice').disabled=state.locked;$('sld-choice-fields').hidden=state.locked;$('sld-save').disabled=state.locked;
    $('sld-state-badge').textContent=state.locked?(new URLSearchParams(location.search).get('preparedEvent')?'Permanent SLD choice':'Permanent example choice'):'Event 1 · Optional';
    $('sld-driver-name').textContent=driver?driver.name:state.locked?'No SLD this season':'Choose one driver, or none.';
    $('sld-state-description').textContent=state.locked?driver?'Your saved Event 1 driver remains visible for the season. It cannot be changed or removed.':'No SLD was saved before Event 1 locked. You cannot add one at a later event.':'You can choose, change or remove your SLD until Event 1 locks. This is optional.';
    $('sld-summary-status').textContent=driver?`SLD: ${driver.name}${state.locked?' · Permanent':' · Event 1 example'}. Counts as one selected driver; its price is included in team totals.`:state.locked?'No SLD selected · Permanent after Event 1.':'SLD is optional until Event 1 locks.';
    $('sld-price-note').textContent=driver?`Confirmed SLD premium: +5%. Example base £${(driver.basePricePence/100).toFixed(2)}; modifiers are additive from base and rounded once at the final price. When selected, it counts once towards the team size, spend and current tier limits.`:'The SLD premium is +5%. Price modifiers are additive from base; SLD counts normally towards team size, spend and tier limits; only repetition is exempt.';
    $('sld-saved-note').textContent=state.locked?(new URLSearchParams(location.search).get('preparedEvent')?'Your saved Event 1 choice is locked for the season.':'Cutoff simulated using the last saved example choice.'):dirty?'Unsaved SLD change. The last saved choice is what this cutoff example will use.':state.savedId?'Example choice saved. It remains editable until cutoff.':'No SLD is currently saved. Saving no SLD is also allowed.';
  }
  $('sld-choice').addEventListener('change',()=>{try{state=model.choose(state,$('sld-choice').value||null,drivers);$('sld-message').textContent='';render();}catch(error){$('sld-message').textContent=error.message;}});
  $('sld-save').addEventListener('click',()=>{try{const next=model.save(state);const accepted=window.dispatchEvent(new CustomEvent('btcc:sld-saved',{cancelable:true,detail:{driverId:next.savedId}}));if(!accepted){$('sld-message').textContent='Your team already has six drivers or editing is locked. Remove a driver before adding this SLD.';return;}state=next;render();$('sld-message').textContent='SLD added to your selection. Review and save the full team to retain this entry.';}catch(error){$('sld-message').textContent=error.message;}});
  $('sld-stage').addEventListener('change',()=>{try{state=model.move(state,$('sld-stage').value);$('sld-message').textContent='';}catch(error){$('sld-message').textContent=error.message;}render();});
  $('sld-reset-example').addEventListener('click',()=>{if(!window.confirm('Start a fresh Event 1 SLD example? This only resets this page’s SLD simulation.'))return;state=model.create(true);window.dispatchEvent(new CustomEvent('btcc:sld-saved',{detail:{driverId:null}}));$('sld-message').textContent='Fresh example. No actual saved selection or account record changed.';render();});
  render();
  }
  if(new URLSearchParams(location.search).get('backend')==='emulator')window.addEventListener('btcc:selection-ready',initialise,{once:true});else initialise();
})();
