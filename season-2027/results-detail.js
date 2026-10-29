(function () {
  'use strict';
  const $ = id => document.getElementById(id), source = window.BTCCResultsExample;
  const params = new URLSearchParams(location.search), kind = document.body.dataset.detail;
  const event = params.has('event') ? source?.events.find(event => event.id === params.get('event')) : source?.events.filter(event => event.status === 'scored').sort((a,b) => b.number-a.number)[0];
  $('category-filter').hidden = kind !== 'standings';
  if (!event) { $('detail-status').textContent = 'This example event is unavailable. Return to Results to choose another weekend.'; return; }
  $('detail-event').textContent = `EXAMPLE EVENT ${event.number} · ${event.name} · 2027`;
  $('detail-back').href = `results.html?event=${encodeURIComponent(event.id)}`;
  const make = (tag, text, cls) => { const el = document.createElement(tag); el.textContent = text; if (cls) el.className = cls; return el; };
  if (kind === 'pot') {
    $('detail-description').textContent = 'The weekend’s prize draws, kept separate from race points.';
    $('detail-title').textContent = 'This weekend’s draws';
    const pot = event.pot;
    if (pot?.status !== 'complete') { $('detail-status').textContent = pot?.status === 'pending' ? 'Draw pending. Winners and prizes will appear once the draw is published.' : 'Draw information unavailable for this event.'; return; }
    $('detail-status').textContent = `Example draws complete · Your winnings: £${(pot.winningsPence/100).toFixed(2)}`;
    for (const draw of pot.draws) {
      const row = document.createElement('div'); row.className = 'draw-row';
      const label = make('span',draw.label); label.append(make('small',`Winner: ${draw.winner}`));
      row.append(label, make('strong', `£${(draw.prizePence/100).toFixed(2)}`)); $('detail-rows').append(row);
    }
    return;
  }
  $('detail-description').textContent = 'Cumulative championship points after this weekend. Choose a category to see its full example table.';
  const own = event.championship.slice().sort((a,b)=>b.points-a.points).findIndex(player=>player.id===source.playerId)+1;
  const categories = [{ id:'overall',name:'Overall',points:event.championship.find(player=>player.id===source.playerId)?.points,position:own }, ...(event.categories||[]), ...(event.teamStanding?[event.teamStanding]:[])];
  for (const category of categories) { const option = make('option',category.name); option.value=category.id; $('detail-category').append(option); }
  const requested = params.get('category') || 'overall';
  if (!categories.some(category=>category.id===requested)) { $('detail-status').textContent='That championship is unavailable in this example. Choose another category.'; $('detail-category').selectedIndex=-1; }
  else $('detail-category').value=requested;
  function render() {
    $('detail-rows').replaceChildren();
    const category = categories.find(category=>category.id===$('detail-category').value);
    if (!category || event.status!=='scored') { $('detail-status').textContent='Standings are not available for this example.'; return; }
    $('detail-title').textContent=category.name;
    $('detail-status').textContent='Example cumulative standings · Your player or team is highlighted';
    const rows = category.id==='overall' ? event.championship : window.BTCCResultsCategoryRows(category,category.teamName||'Alex');
    const sorted=rows.slice().sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name));
    for (let index=0;index<sorted.length;index++) {
      const player=sorted[index], row=document.createElement('div'); row.className=`standing-row${player.id===source.playerId?' your-row':''}`;
      const position=sorted.findIndex(other=>other.points===player.points)+1;
      row.append(make('span',String(position),'row-rank'),make('span',`${player.name}${player.id===source.playerId?' · You':''}`,'row-name'),make('strong',`${player.points} pts`,'row-points'));$('detail-rows').append(row);
    }
  }
  $('detail-category').addEventListener('change',()=>{ const url=new URL(location.href);url.searchParams.set('category',$('detail-category').value);history.replaceState(null,'',url);render(); });
  if ($('detail-category').value) render();
})();
