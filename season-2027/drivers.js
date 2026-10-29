(function () {
  'use strict';
  const $=id=>document.getElementById(id), drivers=window.BTCCSelectionExample?.demo.drivers;
  if(!drivers){$('drivers-status').textContent='The example driver list is unavailable. Reload to try again.';return;}
  const money=pence=>`£${(pence/100).toFixed(2)}`;
  const ordinal=n=>`${n}${n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th')}`;
  const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  let lastFocus=null, activeDriver=null, eventReference=null, historyFailed=false;
  function eventHistory(driver) {
    const rows=(eventReference?.events||[]).filter(event=>event.season===2026).map(event=>({event, score:event.drivers.find(row=>row.driverId===driver.id)?.pointsTotal}));
    const stage=window.BTCCResultsExample?.events.filter(event=>event.status==='scored').reduce((latest,event)=>Math.max(latest,event.number),0)||0;
    const earlier=rows.filter(row=>row.event.eventNumber<=stage);
    const complete=stage>0&&earlier.length===stage&&new Set(earlier.map(row=>row.event.eventNumber)).size===stage&&earlier.every(row=>Number.isFinite(row.score));
    return {rows,stage,points:complete?earlier.reduce((sum,row)=>sum+row.score,0):null};
  }
  function renderHistorical(driver) {
    $('profile-history').replaceChildren();
    const historical=window.BTCC_DRIVER_SEASONS?.[2026];
    const old=historical?.status==='final'?historical.drivers.find(item=>item.id===driver.id):null;
    if(!old){$('profile-history').textContent='No matching final 2026 driver record is available. No historical figures have been assumed.';return;}
    line('profile-history','2026 fantasy points',String(old.points));
    line('profile-history','2026 championship finish',ordinal(old.rank));
    line('profile-history','Best event',`${old.bestRound} · ${old.bestRoundPoints} pts`);
    const stats=eventHistory(driver);
    const recorded=stats.rows.filter(row=>Number.isFinite(row.score));
    const fullHistory=recorded.length>0&&recorded.length===old.rounds;
    const minimum=fullHistory?Math.min(...recorded.map(row=>row.score)):null;
    const lowest=minimum===null?null:recorded.filter(row=>row.score===minimum).map(row=>row.event.eventName).join(' / ');
    line('profile-history','Lowest-scoring event',!eventReference?historyFailed?'Unavailable':'Loading…':minimum===null?'Unavailable (incomplete history)':`${lowest} · ${minimum} pts`);

    line('profile-history',stats.stage?`2026 points after ${stats.stage} events`:'2026 points at this stage',!eventReference?historyFailed?'Unavailable':'Loading…':stats.points===null?'Unavailable (incomplete history)':`${stats.points} pts`);
    line('profile-history','2026 opening → closing price',`£${old.openingValue.toFixed(2)} → £${old.closingValue.toFixed(2)}`);
  }
  if(typeof window.fetch==='function')window.fetch('../data/season-stats/2026-event-reference.json').then(response=>{if(!response.ok)throw new Error('History unavailable');return response.json();}).then(data=>{if(!Array.isArray(data.events))throw new Error('Invalid history');eventReference=data;}).catch(()=>{historyFailed=true;}).finally(()=>{if(activeDriver&&$('driver-profile').open)renderHistorical(activeDriver);});
  else historyFailed=true;
  function line(target,label,value){const row=make('div',null,'profile-line');row.append(make('span',label),make('strong',value));$(target).append(row);}
  function profile(driver){
    lastFocus=document.activeElement;
    $('profile-name').textContent=driver.name;$('profile-tier').textContent=`Example ${driver.tier} tier`;
    $('profile-price').textContent=money(driver.pricePence);$('profile-ep').textContent=driver.expectedPoints;$('profile-position').textContent=ordinal(driver.currentPosition);
    $('profile-championship-points').textContent=Number.isFinite(driver.championshipPoints)?String(driver.championshipPoints):'Unavailable';
    $('profile-availability').textContent=driver.consecutiveSelections>=2?'Unavailable in this example event: selected in the previous two events.':'Selection depends on your budget, tier limits and recent picks.';
    for(const id of ['profile-results','profile-prices','profile-history'])$(id).replaceChildren();
    const events=window.BTCCResultsExample?.events.filter(event=>event.status==='scored').sort((a,b)=>b.number-a.number)||[];
    for(const event of events){const result=event.drivers.find(result=>result.id===driver.id);line('profile-results',event.name,result?`${result.scores.reduce((a,b)=>a+b,0)} pts`:'Unavailable');}
    if(!events.length)$('profile-results').textContent='Example recent results unavailable.';
    for(const [label,factor] of [['Opening example',0.95],['Previous event example',0.98],['Current base price',1]])line('profile-prices',label,money(Math.round(driver.basePricePence*factor)));
    if(driver.premiumPercent)line('profile-prices',`Current provisional Elite premium +${driver.premiumPercent}%`,money(driver.pricePence));
    activeDriver=driver;renderHistorical(driver);
    $('profile-selection').href=`selection.html?driver=${encodeURIComponent(driver.id)}`;
    $('driver-profile').showModal();document.body.classList.add('profile-open');
  }
  function render(){
    const term=$('drivers-search').value.trim().toLowerCase(),tier=$('drivers-tier').value,sort=$('drivers-sort').value;
    const list=drivers.filter(driver=>driver.name.toLowerCase().includes(term)&&(tier==='all'||driver.tier===tier)).slice();
    list.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='ep'?b.expectedPoints-a.expectedPoints:sort==='price-asc'?a.pricePence-b.pricePence:sort==='price-desc'?b.pricePence-a.pricePence:a.currentPosition-b.currentPosition);
    $('drivers-grid').replaceChildren();$('drivers-empty').hidden=list.length>0;$('drivers-status').textContent=`${list.length} of ${drivers.length} example drivers`;
    for(const driver of list){
      const card=make('article',null,'browse-driver'),header=document.createElement('header');header.append(make('h2',driver.name),make('span',driver.tier,'pill'));card.append(header);
      const price=make('div',null,'browse-price');if(driver.premiumPercent)price.append(make('s',money(driver.basePricePence)),make('span',`+${driver.premiumPercent}%`,'premium'));price.append(make('strong',money(driver.pricePence)));card.append(price);
      const stats=make('dl',null,'browse-stats');for(const [title,value] of [['EP',driver.expectedPoints],['Trend',`${driver.trend>0?'↑ +':driver.trend<0?'↓ ':'→ '}${driver.trend}`],['Current pos',ordinal(driver.currentPosition)]]){const item=document.createElement('div');item.append(make('dt',title),make('dd',String(value)));stats.append(item);}card.append(stats);
      if(driver.consecutiveSelections>=2)card.append(make('p','Unavailable: two consecutive picks','browse-availability'));
      const button=make('button','View driver profile');button.type='button';button.dataset.driver=driver.id;button.setAttribute('aria-label',`View ${driver.name} profile`);button.addEventListener('click',()=>profile(driver));card.append(button);$('drivers-grid').append(card);
    }
  }
  for(const id of ['drivers-tier','drivers-sort'])$(id).addEventListener('change',render);$('drivers-search').addEventListener('input',render);
  $('profile-close').addEventListener('click',()=>$('driver-profile').close());$('driver-profile').addEventListener('close',()=>{document.body.classList.remove('profile-open');lastFocus?.focus();});
  render();
})();
