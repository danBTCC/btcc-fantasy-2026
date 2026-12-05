(function () {
  'use strict';
  if(new URLSearchParams(location.search).get('backend')==='emulator')return;
  const $=id=>document.getElementById(id), source=window.BTCCResultsExample, params=new URLSearchParams(location.search);
  const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  const ordinal=n=>`${n}${n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th')}`;
  const ranked=rows=>rows.slice().sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name)).map((row,index,all)=>({...row,position:all.findIndex(other=>other.points===row.points)+1}));
  const latest=source?.events.filter(event=>event.status==='scored').sort((a,b)=>b.number-a.number)[0];
  let event= params.has('event')?source?.events.find(event=>event.id===params.get('event')):latest;
  let categoryId=params.get('category')||'overall';
  function categories(){
    if(!event)return [];
    const own=ranked(event.championship).find(player=>player.id===source.playerId);
    return [{id:'overall',name:'Overall',points:own?.points,position:own?.position,previousPosition:event.before?.position},...(event.categories||[]),...(event.teamStanding?[event.teamStanding]:[])];
  }
  function resetCategories(){
    $('detail-category').replaceChildren();
    for(const category of categories()){const option=make('option',category.name);option.value=category.id;$('detail-category').append(option);}
    $('detail-category').value=categoryId;
  }
  for(const item of source?.events||[]){const option=make('option',`Event ${item.number} · ${item.name}`);option.value=item.id;$('standings-event').append(option);}
  $('standings-event').value=event?.id||'';resetCategories();
  function saveUrl(){const url=new URL(location.href);if(event)url.searchParams.set('event',event.id);url.searchParams.set('category',categoryId);history.replaceState(null,'',url);}
  function render(){
    $('detail-rows').replaceChildren();
    $('standings-overview').hidden=true;$('find-me').disabled=true;
    const category=categories().find(item=>item.id===categoryId);
    $('detail-title').textContent=category?.name||'Championship standings';
    $('detail-event').textContent=event?`EXAMPLE EVENT ${event.number} · ${event.name} · 2027`:'';
    $('detail-back').href=event?`results.html?event=${encodeURIComponent(event.id)}`:'results.html';
    if(!event||!category){$('detail-status').textContent='This example event or championship is unavailable. Choose another option.';return;}
    if(event.status!=='scored'){$('detail-status').textContent='Standings are not available yet for this example event.';return;}
    const rows=ranked(category.id==='overall'?event.championship:window.BTCCResultsCategoryRows(category,category.teamName||'Alex'));
    const own=rows.find(row=>row.id===source.playerId), leader=rows[0];
    // Create a coherent fictional previous order from the example previous own position.
    // This is presentation fixture data, not a reconstruction of real historical ranks.
    const previousOrder=rows.filter(row=>row.id!==source.playerId);
    if(own&&Number.isInteger(category.previousPosition))previousOrder.splice(Math.min(category.previousPosition-1,previousOrder.length),0,own);
    const previous=new Map(previousOrder.map((row,index)=>[row.id,index+1]));
    const movement=row=>Number.isInteger(category.previousPosition)?(previous.get(row.id)??row.position)-row.position:null;
    const moveText=change=>change===null?'—':change>0?`↑ ${change}`:change<0?`↓ ${-change}`:'—';
    const ahead=own?rows.filter(row=>row.points>own.points).at(-1):null;
    $('standings-overview').hidden=false;
    $('standing-owner').textContent=category.id==='teams'?`Your team · ${category.teamName}`:'Your position';
    $('standing-position').textContent=own?ordinal(own.position):'Unranked';
    $('standing-points').textContent=own?String(own.points):'—';
    const change=own?movement(own):null;
    $('standing-movement').textContent=change===null?'Previous position unavailable':change===0?'Position unchanged':`${moveText(change)} ${Math.abs(change)===1?'place':'places'}`;
    $('standing-target-label').textContent=ahead?'Next position':own?'At the front':'Next position';
    $('standing-target').textContent=ahead?`${ahead.points-own.points} pts`:own?'Leading':'—';
    $('standing-target-note').textContent=ahead?`To match ${ahead.name} in ${ordinal(ahead.position)}`:own?own.position===1?'You are at the top of this example table.':'No higher points total available.':'No standing available yet.';
    $('find-me').disabled=!own;
    $('standing-name-heading').textContent=category.id==='teams'?'Team':'Player';
    $('standings-caption').textContent=`${category.name} cumulative standings after ${event.name}, example 2027`;
    const term=$('standings-search').value.trim().toLowerCase(), shown=rows.filter(row=>row.name.toLowerCase().includes(term));
    $('detail-status').textContent=`${shown.length} of ${rows.length} ${category.id==='teams'?'teams':'players'} · Your ${category.id==='teams'?'team':'row'} highlighted`;
    for(const row of shown){
      const tr=make('tr',null,`standing-row${row.id===source.playerId?' your-row':''}`);
      if(row.id===source.playerId){tr.id='standings-own-row';tr.tabIndex=-1;}
      const name=make('td',null,'row-name');name.append(make('span',row.name));
      if(row.id===source.playerId)name.append(make('small',category.id==='teams'?'Your team':'You'));
      const gap=row.points===leader.points?'Leader':`−${leader.points-row.points}`;
      name.append(make('small',row.points===leader.points?'Leader':`${leader.points-row.points} pts behind leader`,'gap-mobile'));
      const move=movement(row), moveCell=make('td',moveText(move),'standing-move');
      moveCell.setAttribute('aria-label',move===null?'Previous position unavailable':move===0?'Position unchanged':`${Math.abs(move)} places ${move>0?'gained':'lost'}`);
      tr.append(make('td',String(row.position),'row-rank'),name,make('td',`${row.points} pts`,'row-points'),make('td',gap,'gap-column'),moveCell);$('detail-rows').append(tr);
    }
  }
  $('detail-category').addEventListener('change',()=>{categoryId=$('detail-category').value;$('standings-search').value='';saveUrl();render();});
  $('standings-event').addEventListener('change',()=>{event=source.events.find(item=>item.id===$('standings-event').value);$('standings-search').value='';resetCategories();saveUrl();render();});
  $('standings-search').addEventListener('input',render);
  $('find-me').addEventListener('click',()=>{$('standings-search').value='';render();const row=$('standings-own-row');row?.scrollIntoView?.({block:'center',behavior:'smooth'});row?.focus({preventScroll:true});});
  render();
})();
