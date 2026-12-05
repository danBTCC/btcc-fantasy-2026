(function(){
 'use strict';
 function nextCutoff(events,now){return events.filter(event=>Number.isFinite(Date.parse(event.submissionCutoffAt))&&Date.parse(event.submissionCutoffAt)>now).sort((a,b)=>Date.parse(a.submissionCutoffAt)-Date.parse(b.submissionCutoffAt))[0]||null;}
 function duration(milliseconds){const seconds=Math.max(0,Math.ceil(milliseconds/1000)),days=Math.floor(seconds/86400),hours=Math.floor(seconds%86400/3600),minutes=Math.floor(seconds%3600/60),rest=seconds%60;return `${days?`${days}d `:''}${String(hours).padStart(2,'0')}h ${String(minutes).padStart(2,'0')}m ${String(rest).padStart(2,'0')}s`;}
 if(typeof module!=='undefined'&&module.exports){module.exports={nextCutoff,duration};return;}
 const header=document.querySelector('.site-header'),account=header?.querySelector('.account');if(!header||!account)return;
 const link=document.createElement('a');link.className='header-cutoff';link.href='index.html'+(new URLSearchParams(location.search).get('backend')==='emulator'?'?backend=emulator':'')+'#calendar';
 const label=document.createElement('small'),time=document.createElement('strong'),venue=document.createElement('span');label.textContent='NEXT SELECTION CUTOFF';time.textContent='Loading…';link.append(label,time,venue);link.setAttribute('aria-live','off');account.before(link);
 let events=[],serverTime=null,receivedAt=0,revision=0;
 function tick(){
  if(serverTime===null)return;
  const now=serverTime+performance.now()-receivedAt,event=nextCutoff(events,now);
  if(!event){time.textContent='No cutoff scheduled';venue.textContent='';link.removeAttribute('title');return;}
  label.textContent=event.submissionCutoffStatus==='provisional'?'PROVISIONAL SELECTION CUTOFF':'NEXT SELECTION CUTOFF';time.textContent=duration(Date.parse(event.submissionCutoffAt)-now);venue.textContent=event.name;
  const deadline=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(event.submissionCutoffAt));
  link.title=`${event.submissionCutoffStatus==='provisional'?'Provisional · ':''}${event.name}: ${deadline} UK time`;link.setAttribute('aria-label',`${event.submissionCutoffStatus==='provisional'?'Provisional':'Next'} selection cutoff, ${event.name}, ${deadline} UK time. ${time.textContent} remaining. View calendar.`);
 }
 async function sync(){const current=++revision;try{
  const [configResponse,clockResponse]=await Promise.all([fetch('../data/seasons/2027.json',{cache:'no-store'}),fetch('/api/2027/clock',{cache:'no-store'})]);
  if(!configResponse.ok||!clockResponse.ok)throw Error('Unavailable');
  const [config,clock]=await Promise.all([configResponse.json(),clockResponse.json()]);if(current!==revision)return;
  const parsed=Date.parse(clock.serverNow);if(!Number.isFinite(parsed))throw Error('Invalid server time');
  events=Array.isArray(clock.events)?clock.events:Array.isArray(config.events)?config.events:[];serverTime=parsed;receivedAt=performance.now();tick();
 }catch{if(current!==revision)return;serverTime=null;time.textContent='Cutoff unavailable';venue.textContent='View calendar';link.setAttribute('aria-label','Selection cutoff unavailable. View calendar.');}}
 setInterval(tick,1000);setInterval(sync,60000);window.addEventListener('focus',sync);window.addEventListener('pageshow',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});sync();
})();
