(function () {
  'use strict';
  const $=id=>document.getElementById(id),make=(tag,text)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;return el;};
  const ordinal=n=>Number.isFinite(n)?`${n}${n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th')}`:'Unavailable';
  let stats=null,reference=null,failed=false;
  function current(){const page=location.hash.slice(1).split('/')[0]||'standings';return ['standings','review','drivers','events'].includes(page)?page:'standings';}
  function cells(row,values){for(const value of values)row.append(make('td',value==null?'Unavailable':String(value)));}
  function standings(){
    $('archive-standing-rows').replaceChildren();if(!stats)return;
    const type=$('archive-championship').value,rows=[];
    for(const [slug,player] of Object.entries(stats.players)){
      if(type==='teams'){if(player.fantasyTeam&&!rows.some(row=>row.id===player.fantasyTeam.teamId))rows.push({id:player.fantasyTeam.teamId,name:player.fantasyTeam.name,...player.fantasyTeam});}
      else{const value=type==='overall'?player.championship:type==='pot'?{position:player.pitStopPot.earningsRank,points:player.pitStopPot.totalWon}:player.specialistChampionships[type];if(value)rows.push({slug,name:player.name,position:value.position,points:value.points});}
    }
    rows.sort((a,b)=>(a.position??Infinity)-(b.position??Infinity)||a.name.localeCompare(b.name));
    $('archive-name-heading').textContent=type==='teams'?'Fantasy Team':'Player';$('archive-points-heading').textContent=type==='pot'?'Total won':'Points';
    for(const player of rows){const row=document.createElement('tr');row.append(make('td',ordinal(player.position)));const name=make('td');if(player.slug){const link=make('a',player.name);link.href=`#review/${encodeURIComponent(player.slug)}`;name.append(link);}else name.textContent=player.name;row.append(name,make('td',type==='pot'?`£${player.points.toFixed(2)}`:String(player.points)));$('archive-standing-rows').append(row);}
  }
  function eventScores(){
    $('archive-event-rows').replaceChildren();const event=reference?.events.find(event=>String(event.eventNumber)===$('archive-event').value);if(!event)return;
    const rows=event.drivers.slice().sort((a,b)=>b.pointsTotal-a.pointsTotal||a.driverName.localeCompare(b.driverName));
    rows.forEach(driver=>{const row=document.createElement('tr');cells(row,[rows.findIndex(other=>other.pointsTotal===driver.pointsTotal)+1,driver.driverName,driver.qualifyingPoints,driver.race1Points,driver.race2Points,driver.race3Points,driver.pointsTotal]);$('archive-event-rows').append(row);});
  }
  function show(){const view=current();document.querySelectorAll('.archive-view').forEach(section=>section.hidden=section.id!==`archive-view-${view}`);document.querySelectorAll('[data-archive-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.archiveView===view)));if(view==='review')window.loadArchiveStats?.();$('archive-status').textContent=failed?'Some historical reference data could not load. Reload to try again; available sections remain accessible.':stats?`2026 historical records · ${stats.playerOrder.length} players · Separate from 2027`:'Loading saved 2026 statistics…';}
  $('archive-championship').addEventListener('change',standings);$('archive-event').addEventListener('change',eventScores);document.querySelectorAll('[data-archive-view]').forEach(button=>button.addEventListener('click',()=>{location.hash=button.dataset.archiveView;}));window.addEventListener('hashchange',show);
  const final=window.BTCC_DRIVER_SEASONS?.[2026];
  for(const driver of final?.status==='final'?final.drivers.slice().sort((a,b)=>a.rank-b.rank):[]){const row=document.createElement('tr');cells(row,[driver.rank,driver.name,driver.points,driver.selections,`£${driver.openingValue.toFixed(2)}`,`£${driver.closingValue.toFixed(2)}`]);$('archive-driver-rows').append(row);}
  show();
  const load=async(url)=>{const response=await fetch(url);if(!response.ok)throw new Error('Archive unavailable');return response.json();};
  Promise.allSettled([load('../data/season-stats/2026.json'),load('../data/season-stats/2026-event-reference.json')]).then(results=>{
    if(results[0].status==='fulfilled'&&results[0].value.season===2026&&Array.isArray(results[0].value.playerOrder)&&results[0].value.players){stats=results[0].value;standings();}else failed=true;
    if(results[1].status==='fulfilled'&&Array.isArray(results[1].value.events)){reference=results[1].value;for(const event of reference.events){const option=make('option',`Event ${event.eventNumber} · ${event.eventName}`);option.value=event.eventNumber;$('archive-event').append(option);}eventScores();}else failed=true;
    show();
  });
})();
