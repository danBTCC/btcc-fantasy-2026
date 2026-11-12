(function () {
  'use strict';
  if(new URLSearchParams(location.search).get('backend')==='emulator')return;
  const $=id=>document.getElementById(id), source=window.BTCCResultsExample, selection=window.BTCCSelectionExample;
  const scored=source?.events.filter(event=>event.status==='scored').sort((a,b)=>b.number-a.number)[0];
  if(!scored||!selection){$('home-lead').textContent='This dashboard example could not be loaded. Reload to try again.';return;}
  const own=scored.players.find(player=>player.id===source.playerId), actual=own.scores.reduce((a,b)=>a+b,0);
  const standings=scored.championship.slice().sort((a,b)=>b.points-a.points), me=standings.find(player=>player.id===source.playerId), position=standings.findIndex(player=>player.id===source.playerId)+1;
  const exampleIds=['ash-sutton','mikey-doble','gordon-shedden','chris-smiley'];
  const sample=selection.evaluate(exampleIds);
  const money=pence=>`£${(pence/100).toFixed(2)}`;
  const ordinal=n=>`${n}${n%100>=11&&n%100<=13?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th')}`;
  const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  const setLink=(id,text,href)=>{$(id).textContent=text;$(id).href=href;};
  const moments={
    open:{kicker:'EXAMPLE EVENT 05 · SELECTIONS OPEN',title:'Thruxton is calling.',lead:'Your next points start with your next picks. Build a grid, check the form and make this weekend count.',primary:['Choose your drivers →','selection.html'],secondary:['Explore driver form ↗','drivers.html'],timing:'Your picks are needed · Example open round. A confirmed submission deadline will live here.'},
    submitted:{kicker:'EXAMPLE EVENT 05 · ENTRY CONFIRMED',title:'Your grid is ready.',lead:'Your example entry is in. Review your choices, look at the opposition and get ready for lights out.',primary:['Review your drivers →','selection.html'],secondary:['See the 2026 Thruxton story ↗','#event-history'],timing:'Illustrative saved entry · Not linked to your browser draft or a real submission.'},
    locked:{kicker:'EXAMPLE EVENT 05 · SELECTIONS LOCKED',title:'The picks are in.\nNow for the racing.',lead:'Your example grid is locked for the weekend. Catch up with league news while results are prepared.',primary:['Catch up with the news →','news.html'],secondary:['Explore the championship ↗','standings.html'],timing:'Results pending in this scenario · No selections can be changed in a live locked event.'},
    results:{kicker:'EXAMPLE EVENT 05 · RESULTS PUBLISHED',title:'Your weekend,\nworth a closer look.',lead:`You scored ${actual} points at Thruxton. See who delivered, where you finished and what changed in the championship.`,primary:['See your weekend result →',`results.html?event=${scored.id}`],secondary:['Your championship picture ↗',`standings.html?event=${scored.id}`],timing:'Example scores and draws are ready · Explore your full weekend story.'},
    preseason:{kicker:'2027 · A NEW START',title:'A fresh grid.\nA whole season ahead.',lead:'Welcome back, Alex. There is nothing to submit yet. Explore the new league while we prepare the season.',primary:['Explore the drivers →','drivers.html'],secondary:['Look ahead to the calendar ↗','#calendar'],timing:'Season not started · Opening budgets, driver entries and remaining rules are still being agreed.'},
  };
  function render(){
    const mode=$('home-moment').value, moment=moments[mode], preseason=mode==='preseason', results=mode==='results', saved=mode==='submitted'||mode==='locked', locked=mode==='locked';
    $('home-kicker').textContent=moment.kicker;$('welcome').textContent=moment.title;$('home-lead').textContent=moment.lead;$('home-timing').textContent=moment.timing;
    setLink('home-primary',...moment.primary);setLink('home-secondary',...moment.secondary);
    $('home-art-label').textContent=preseason?'SEASON':'EVENT';$('home-art-number').textContent=preseason?'27':'05';$('home-art-venue').textContent=preseason?'A FRESH START':'THRUXTON';
    const completed=preseason?0:results?5:4;$('home-progress').value=completed;$('home-progress-label').textContent=`${completed} of 10 events scored · Example season`;
    $('home-position').textContent=preseason?'—':ordinal(results?position:scored.before.position);$('home-position-note').textContent=preseason?'Season not started':results?'↑ Up 1 place after Thruxton':'Your place before the weekend';
    $('home-points').textContent=preseason?'0':String(results?me.points:scored.before.points);$('home-points-note').textContent=preseason?'A fresh start for 2027':results?`+${actual} at Thruxton`:'Season total before Thruxton';
    $('home-entry-status').textContent=preseason?'Not open':results?'Scored':locked?'Locked':saved?'Confirmed':'Picks needed';
    $('home-entry-note').textContent=preseason?'No action needed':results?'See your full breakdown':saved?'Example entry shown below':'Choose 3–6 drivers';
    $('home-pot-status').textContent=results?money(scored.pot.winningsPence):preseason?'Coming soon':'Draw pending';$('home-pot-note').textContent=results?'Your example weekend winnings':preseason?'Rules to be finalised':'Published separately from race scores';
    $('home-pot-feature-state').textContent=results?'Draws complete':preseason?'Coming soon':'Draw pending';
    $('home-pot-feature-title').textContent=results?`You won ${money(scored.pot.winningsPence)} this weekend.`:preseason?'A little extra to look forward to.':'The draw is still to come.';
    $('home-pot-feature-description').textContent=results?'Find out who won, see the prizes and catch up with all three example draws.':preseason?'The Pit Stop Pot has its own home for draw updates, winners and your prizes. We’ll share the 2027 details as they are agreed.':'Keep an eye on the Pit Stop Pot for the weekend’s winners and prizes. Draw results are published separately from race points.';
    setLink('home-pot-feature-link',results?'See the winners and your prizes →':preseason?'Explore the Pit Stop Pot →':'View the draw update →',results?`pot.html?event=${scored.id}`:preseason?'pot.html':'pot.html?event=example-oulton');
    $('home-entry-metric').href=results?`results.html?event=${scored.id}`:'selection.html';$('home-pot-metric').href=results?`pot.html?event=${scored.id}`:'pot.html?event=example-oulton';
    $('home-entry-title').textContent=results?'Your weekend in numbers':saved?'Your Thruxton grid':preseason?'Your first selection':'Make your next move';
    $('home-entry-badge').textContent=results?'Example result':saved?locked?'Locked example':'Saved example':preseason?'Not open yet':'Action needed';
    $('home-entry-body').replaceChildren();
    if(saved){
      for(const driver of sample.drivers){const row=node('div',null,'home-pick-row');row.append(node('span',driver.name),node('small',driver.tier),node('strong',money(driver.pricePence)));$('home-entry-body').append(row);}
      $('home-entry-body').append(node('p',`${money(sample.spentPence)} spent · ${sample.predictedPoints} Predicted Points`,'home-pick-total'));
      setLink('home-entry-link',locked?'Explore driver profiles →':'Review in selection preview →',locked?'drivers.html':'selection.html');
    }else if(results){
      const block=node('div',null,'home-result-snapshot');block.append(node('strong',`${actual} pts`),node('span',`${ordinal(scored.players.slice().sort((a,b)=>b.scores.reduce((s,n)=>s+n,0)-a.scores.reduce((s,n)=>s+n,0)).findIndex(p=>p.id===source.playerId)+1)} in the event`),node('small',`+${actual-own.predictedPoints} vs Predicted Points`));$('home-entry-body').append(block);
      setLink('home-entry-link','See driver contributions and race scores →',`results.html?event=${scored.id}`);
    }else{
      $('home-entry-body').append(node('h3',preseason?'Get to know your options.':'The grid is yours to build.'),node('p',preseason?'Explore driver profiles and the agreed tier structure. Your 2026 playing state will stay in history.':'Elite or no Elite? Study the form, look at last year’s event and put your budget to work.'));
      const tips=node('div',null,'home-checklist');for(const text of preseason?['No picks required yet','Your season starts from zero','Starting values still to be confirmed']:['High, Middle and Low required','Elite is optional and separate','Check recent picks before choosing'])tips.append(node('span',text));$('home-entry-body').append(tips);
      setLink('home-entry-link',preseason?'Read the latest league updates →':'Build your example selection →',preseason?'news.html':'selection.html');
    }
    $('home-entry-disclaimer').textContent=saved?'This confirmed entry is a scenario fixture, not your saved local selection. SLD choice and lock behaviour will be connected later.':results?'Fictional results consistent with the Results preview.':'No live selection or account is connected.';
    $('home-battle-rows').replaceChildren();
    if(preseason){$('home-battle-title').textContent='Every point is still to come.';$('home-battle-description').textContent='Your place, closest rivals and points gap will appear once the championship begins.';}
    else{
      const neighbors=results?standings.slice(Math.max(0,position-2),position+1):[{name:'Robin',points:432,id:'robin',position:4},{name:'Alex',points:420,id:'alex',position:5},{name:'Taylor',points:408,id:'taylor',position:6}];
      const gap=results?standings[position-2].points-me.points:12;
      $('home-battle-title').textContent=`${gap} points to your next target.`;$('home-battle-description').textContent=`To match ${results?standings[position-2].name:'Robin'} — a tie does not automatically mean a place gained.`;
      for(const player of neighbors){const pos=player.position||standings.findIndex(p=>p.id===player.id)+1;const row=node('div',null,`home-battle-row${player.id===source.playerId?' is-you':''}`);row.append(node('small',ordinal(pos)),node('span',`${player.name}${player.id===source.playerId?' · You':''}`),node('strong',`${player.points} pts`));$('home-battle-rows').append(row);}
    }
    $('home-sld-status').textContent=preseason?'Optional at Event 1':'No SLD in this example season';
    $('home-sld-note').textContent=preseason?'Choose one or none before Event 1 locks. Your choice then stays for the season.':'The Event 1 choice stays permanent. Selected SLDs will remain visible here when live accounts are connected.';
    $('home-history-card').hidden=preseason;
  }
  for(const article of (window.BTCCNewsExample||[]).slice(0,2)){const link=node('a',null,'home-news-card');link.href=`news.html?article=${encodeURIComponent(article.id)}`;link.append(node('small',article.pinned?'FEATURED LEAGUE UPDATE':article.category),node('h3',article.title),node('p',article.excerpt),node('span','Read update ↗'));$('home-news-list').append(link);}
  $('home-moment').addEventListener('change',render);render();
})();
