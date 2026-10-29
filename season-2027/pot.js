(function () {
  'use strict';
  const $=id=>document.getElementById(id), data=window.BTCCResultsExample, params=new URLSearchParams(location.search);
  const money=value=>Number.isSafeInteger(value)?`£${(value/100).toFixed(2)}`:'Unavailable';
  const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  const latest=data?.events.filter(item=>item.status==='scored').sort((a,b)=>b.number-a.number)[0];
  let event=params.has('event')?data?.events.find(item=>item.id===params.get('event')):latest;
  for(const item of data?.events||[]){const option=make('option',`Event ${item.number} · ${item.name}`);option.value=item.id;$('pot-event').append(option);}
  $('pot-event').value=event?.id||'';
  function render(){
    $('detail-rows').replaceChildren();$('pot-empty').hidden=false;
    const pot=event?.pot, complete=pot?.status==='complete', pending=pot?.status==='pending';
    $('pot-overview').hidden=!event;
    $('pot-venue').textContent=event?.name||'Event unavailable';
    $('detail-event').textContent=event?`EXAMPLE EVENT ${event.number} · 2027`:'';
    $('pot-state').textContent=complete?'Draws complete':pending?'Draw pending':'Draw information unavailable';
    $('detail-back').href=event?`results.html?event=${encodeURIComponent(event.id)}`:'results.html';
    $('pot-winnings').textContent=complete?money(pot.winningsPence):'—';
    $('pot-personal-note').textContent=complete?pot.winningsPence>0?'Your example prizes this weekend':pot.winningsPence===0?'No prize this weekend — check out the winners below.':'Personal winnings unavailable':pending?'Your result appears after the draw.':'No published draw information yet.';
    const draws=complete&&Array.isArray(pot.draws)?pot.draws:[];
    const total=draws.length&&draws.every(draw=>Number.isSafeInteger(draw.prizePence))?draws.reduce((sum,draw)=>sum+draw.prizePence,0):null;
    $('pot-awarded').textContent=complete?money(total):'—';
    $('pot-count').textContent=complete?String(draws.length):'—';
    $('pot-count-note').textContent=complete?'Each draw is shown below.':'Waiting for draw publication.';
    $('detail-status').textContent=complete?`Example draws complete · Your winnings: ${money(pot.winningsPence)}`:pending?'Draw pending. Winners and prizes will appear once published.':'Draw information unavailable for this example event.';
    $('pot-empty-title').textContent=pending?'The suspense isn’t over yet.':'Nothing published here yet.';
    $('pot-empty-description').textContent=pending?'Race results can be ready before the draw. Your winnings will appear here once it is complete.':'Choose another weekend to explore the example winners.';
    $('pot-empty').hidden=draws.length>0;
    for(const draw of draws){
      const own=draw.winnerId===data.playerId;
      const card=make('article',null,`draw-row draw-card${own?' own-prize':''}`);
      card.append(make('p',draw.label,'eyebrow'),make('span',own?'Your prize':'Winner','draw-label'),make('h3',draw.winner),make('strong',money(draw.prizePence),'draw-prize'));
      if(own)card.append(make('small','You · Example player','own-badge'));
      $('detail-rows').append(card);
    }
  }
  $('pot-event').addEventListener('change',()=>{event=data.events.find(item=>item.id===$('pot-event').value);const url=new URL(location.href);url.searchParams.set('event',event.id);history.replaceState(null,'',url);render();});
  render();
})();
