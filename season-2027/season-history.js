(function () {
  'use strict';
  const $=id=>document.getElementById(id),source=window.BTCCSeasonHistoryExample;
  const events=source?.events?.slice().sort((a,b)=>a.number-b.number)||[];
  const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  const money=value=>Number.isSafeInteger(value)?`£${(value/100).toFixed(2)}`:'Unavailable';
  const ordinal=n=>`${n}${n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th')}`;
  let view='progress';
  function showView(next){view=next;for(const name of ['progress','picks','budget'])$(`history-view-${name}`).hidden=name!==view;document.querySelectorAll('[data-history-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.historyView===view)));}
  function picks(){
    const event=events.find(item=>String(item.number)===$('history-pick-event').value);$('history-pick-list').replaceChildren();$('history-result-link').hidden=true;
    if(!event)return;
    $('history-entry-caption').textContent=event.entered?`${event.name} · ${event.points} pts · ${ordinal(event.finish)} event finish · ${money(event.spentPence)} spent`:`${event.name} · No entry submitted. No driver selections or spending were recorded.`;
    for(const driver of event.picks){const row=make('div',null,'history-pick-row');row.append(make('span',driver.name),make('strong',`${driver.points} pts`));$('history-pick-list').append(row);}
    if(event.resultEventId){$('history-result-link').hidden=false;$('history-result-link').href=`results.html?event=${encodeURIComponent(event.resultEventId)}`;$('history-result-link').textContent='View this event’s full result →';}
  }
  function chart(){
    $('history-chart').replaceChildren();$('history-journey').replaceChildren();
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 760 205');svg.setAttribute('role','img');
    svg.setAttribute('aria-label',events.map(event=>`Event ${event.number}: ${ordinal(event.position)} championship position`).join('. '));
    const highest=Math.max(10,...events.map(event=>event.position));
    const x=i=>55+i*(650/Math.max(1,events.length-1)),y=rank=>25+(rank-1)*(130/(highest-1));
    for(const rank of [1,5,highest]){const line=document.createElementNS(ns,'line');line.setAttribute('x1','40');line.setAttribute('x2','725');line.setAttribute('y1',y(rank));line.setAttribute('y2',y(rank));line.setAttribute('class','history-gridline');svg.append(line);const text=document.createElementNS(ns,'text');text.setAttribute('x','2');text.setAttribute('y',y(rank)+4);text.textContent=ordinal(rank);svg.append(text);}
    const path=document.createElementNS(ns,'polyline');path.setAttribute('points',events.map((event,index)=>`${x(index)},${y(event.position)}`).join(' '));path.setAttribute('class','history-path');svg.append(path);
    events.forEach((event,index)=>{const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx',x(index));circle.setAttribute('cy',y(event.position));circle.setAttribute('r','5');circle.setAttribute('class',event.entered?'history-point':'history-point missed-point');svg.append(circle);const text=document.createElementNS(ns,'text');text.setAttribute('x',x(index)-10);text.setAttribute('y','188');text.textContent=`E${event.number}`;svg.append(text);
      const button=make('button',null,'journey-event');button.type='button';button.append(make('small',`E${event.number} · ${event.name}`),make('strong',ordinal(event.position)),make('span',`${event.cumulative} cumulative pts`),make('small',event.entered?`${event.points} event pts`:'Missed entry'));button.addEventListener('click',()=>{$('history-pick-event').value=String(event.number);picks();showView('picks');document.querySelector('[data-history-view="picks"]').focus();});$('history-journey').append(button);
    });$('history-chart').append(svg);
  }
  function render(){
    const active=$('season-history-state').value==='active'&&events.length>0;
    $('season-history-content').hidden=!active;$('season-history-empty').hidden=active;$('season-history-status').textContent=active?'Example player season through Event 5. No real player records are loaded.':'No completed personal history in this preview state.';
    if(!active){$('history-pick-list').replaceChildren();$('history-budget-rows').replaceChildren();return;}
    const entered=events.filter(event=>event.entered),last=events.at(-1),total=events.reduce((sum,event)=>sum+event.points,0);
    $('history-position').textContent=ordinal(last.position);$('history-points').textContent=`${total} championship points`;$('history-entered').textContent=`${entered.length} / ${events.length}`;$('history-missed').textContent=`${events.length-entered.length} missed entry`;
    $('history-best').textContent=entered.length?ordinal(Math.min(...entered.map(event=>event.finish))):'—';$('history-podiums').textContent=`${entered.filter(event=>event.finish<=3).length} event podiums · ${entered.filter(event=>event.finish===1).length} wins`;
    $('history-average').textContent=entered.length?String(Math.round(entered.reduce((sum,event)=>sum+event.points,0)/entered.length*10)/10):'—';
    const selected=$('history-pick-event').value;$('history-pick-event').replaceChildren();for(const event of events){const option=make('option',`Event ${event.number} · ${event.name}`);option.value=event.number;$('history-pick-event').append(option);}$('history-pick-event').value=events.some(event=>String(event.number)===selected)?selected:String(last.number);
    $('history-budget-rows').replaceChildren();for(const event of events){const row=document.createElement('tr');for(const value of [`E${event.number} · ${event.name}`,money(event.basePence),`+${money(event.boostPence)}`,`−${money(event.deductionsPence)}`,money(event.availablePence),event.entered?money(event.spentPence):'No entry',event.entered?money(event.availablePence-event.spentPence):'—'])row.append(make('td',value));$('history-budget-rows').append(row);}
    chart();picks();showView(view);
  }
  document.querySelectorAll('[data-history-view]').forEach(button=>button.addEventListener('click',()=>showView(button.dataset.historyView)));$('history-pick-event').addEventListener('change',picks);$('season-history-state').addEventListener('change',render);render();
})();
