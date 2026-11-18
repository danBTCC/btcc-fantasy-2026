(function () {
  'use strict';
  if(new URLSearchParams(location.search).get('backend')==='emulator')return;
  const $ = id => document.getElementById(id), data = window.BTCCResultsExample;
  if (!data?.events?.length) { $('result-notice').textContent = 'Results are unavailable. Please reload to try again.'; document.querySelectorAll('.results-view').forEach(el => el.hidden = true); return; }
  const sum = values => values.reduce((a, b) => a + b, 0);
  const ordinal = n => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({1:'st',2:'nd',3:'rd'}[n % 10] || 'th')}`;
  const rank = rows => {
    const sorted = rows.slice().sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
    return sorted.map((row, index) => ({ ...row, rank: index === 0 || row.total !== sorted[index - 1].total ? index + 1 : sorted.findIndex(other => other.total === row.total) + 1 }));
  };
  let view = 'personal';
  for (const event of data.events) { const option = document.createElement('option'); option.value = event.id; option.textContent = `Event ${event.number} · ${event.name}`; $('result-event').append(option); }
  $('result-event').value = data.events.filter(event => event.status === 'scored').sort((a,b) => b.number - a.number)[0]?.id || data.events[0].id;
  const requestedEvent = new URLSearchParams(location.search).get('event');
  if (data.events.some(event => event.id === requestedEvent)) $('result-event').value = requestedEvent;
  const node = (tag, text, cls) => { const el = document.createElement(tag); if (text != null) el.textContent = text; if (cls) el.className = cls; return el; };
  function rowDetails(row, isPlayer) {
    const details = document.createElement('details'), summary = document.createElement('summary');
    if (row.id === data.playerId && isPlayer) details.className = 'your-row';
    const name = node('span', row.name, 'row-name');
    if (row.id === data.playerId && isPlayer) name.append(node('small', 'You · Example player'));
    const points = node('strong', String(row.total), 'row-points'); points.append(node('small', 'PTS'));
    summary.append(node('span', String(row.rank), 'row-rank'), name, points); details.append(summary);
    const sessions = node('div', null, 'session-breakdown');
    ['Qualifying', 'Race 1', 'Race 2', 'Race 3'].forEach((label, index) => {
      const cell = document.createElement('div'); cell.append(node('span', label), node('strong', `${row.scores[index]} pts`));
      cell.append(node('small', row.positions?.[index] ? `${isPlayer ? 'Fantasy finish' : 'Finished'} ${ordinal(row.positions[index])}` : 'Position unavailable'));
      sessions.append(cell);
    });
    details.append(sessions);
    return details;
  }
  function render() {
    const event = data.events.find(event => event.id === $('result-event').value), scored = event.status === 'scored';
    $('result-venue').textContent = event.name; $('result-round').textContent = `EXAMPLE EVENT ${event.number} · 2027`;
    $('result-state').textContent = scored ? 'Example scores published' : 'Results pending';
    document.querySelectorAll('.results-view').forEach(el => el.hidden = !scored || el.id !== `result-${view}`);
    document.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    $('result-notice').textContent = scored ? 'Illustrative results. Select a view or expand a row for details.' : 'No scores have been published for this example event. Your previous results remain available in the race-weekend selector.';
    for (const id of ['result-picks', 'result-player-list', 'result-driver-list', 'result-champ-list']) $(id).replaceChildren();
    if (!scored) return;
    const drivers = rank(event.drivers.map(driver => ({ ...driver, total: sum(driver.scores) })));
    const sessionRanks = [0, 1, 2, 3].map(index => rank(event.players.map(player => ({ id: player.id, name: player.name, total: player.scores[index] }))));
    const players = rank(event.players.map(player => ({ ...player, total: sum(player.scores), positions: sessionRanks.map(rows => rows.find(row => row.id === player.id)?.rank ?? null) })));
    const championship = rank(event.championship.map(player => ({ ...player, total: player.points })));
    const me = players.find(player => player.id === data.playerId), championMe = championship.find(player => player.id === data.playerId);
    const predicted = me?.predictedPoints;
    const hasPrediction = Boolean(me) && Number.isFinite(predicted);
    const delta = hasPrediction ? me.total - predicted : null;
    $('result-prediction-message').textContent = delta === null ? 'Predicted Points unavailable' : delta > 0 ? `You scored ${delta} points above your prediction.` : delta < 0 ? `You scored ${-delta} points below your prediction.` : 'You matched your Predicted Points.';
    $('result-prediction-detail').textContent = hasPrediction ? `Predicted: ${predicted} pts` : 'No saved pre-event prediction is available for this example entry.';
    $('result-prediction-delta').textContent = delta === null ? '—' : `${delta > 0 ? '+' : delta < 0 ? '−' : ''}${Math.abs(delta)} pts`;
    $('result-prediction-delta').classList.toggle('below-prediction', delta !== null && delta < 0);
    $('result-total').textContent = me ? me.total : '—'; $('result-finish').textContent = me ? ordinal(me.rank) : 'No entry';
    const earlierFinishes = (data.priorEventFinishes || []).filter(result => result.eventNumber < event.number).map(result => result.position).filter(position => Number.isInteger(position) && position > 0);
    for (const previous of data.events.filter(item => item.status === 'scored' && item.number < event.number)) {
      const finish = rank(previous.players.map(player => ({ ...player, total: sum(player.scores) }))).find(player => player.id === data.playerId)?.rank;
      if (finish) earlierFinishes.push(finish);
    }
    const best = earlierFinishes.length ? Math.min(...earlierFinishes) : null;
    $('result-finish-note').textContent = !me ? 'No event entry' : best === null ? 'First recorded result this season' : me.rank < best ? 'Your best result this season!' : me.rank === best ? 'Matched your best result this season' : `Season best: ${ordinal(best)}`;
    $('result-champ-card-points').textContent = Number.isFinite(championMe?.points) ? String(championMe.points) : 'Unavailable';
    $('result-champ-position').textContent = championMe ? ordinal(championMe.rank) : '—';
    const movement = championMe && event.before ? event.before.position - championMe.rank : null;
    $('result-movement').textContent = movement === null ? 'Previous position unavailable' : movement > 0 ? `↑ Up ${movement} ${movement === 1 ? 'place' : 'places'}` : movement < 0 ? `↓ Down ${-movement} ${movement === -1 ? 'place' : 'places'}` : 'Position unchanged';
    $('result-champ-total').textContent = championMe ? `${championMe.points} championship points` : 'Championship points unavailable';
    $('result-champ-before').textContent = event.before ? `Before this event: ${ordinal(event.before.position)} with ${event.before.points} points.` : 'Previous standings unavailable.';
    $('category-changes').replaceChildren(); $('team-change').replaceChildren();
    const overall = { id: 'overall', name: 'Overall', points: championMe?.points, position: championMe?.rank, previousPosition: event.before?.position };
    for (const category of [overall, ...(event.categories || []), ...(event.teamStanding ? [event.teamStanding] : [])]) {
      const link = node('a', null, 'category-peek');
      link.href = `standings.html?event=${encodeURIComponent(event.id)}&category=${encodeURIComponent(category.id)}`;
      link.setAttribute('aria-label', `View ${category.name} standings`);
      const change = Number.isFinite(category.previousPosition) && Number.isFinite(category.position) ? category.previousPosition - category.position : null;
      const text = change === null ? 'Change unavailable' : change > 0 ? `↑ ${change}` : change < 0 ? `↓ ${-change}` : '—';
      const name = node('span', category.name, 'category-name');
      if (category.teamName) name.append(node('small', category.teamName));
      const movement = node('span', text, 'category-move'); movement.setAttribute('aria-label', change === null ? 'Previous position unavailable' : change === 0 ? 'Position unchanged' : `${Math.abs(change)} ${change > 0 ? 'places gained' : 'places lost'}`);
      link.append(name, node('span', Number.isFinite(category.points) ? `${category.points} pts` : 'Points unavailable'), node('strong', Number.isFinite(category.position) ? ordinal(category.position) : 'Unranked'), movement);
      $(category.id === 'teams' ? 'team-change' : 'category-changes').append(link);
    }
    const pot = event.pot;
    $('pot-peek-title').textContent = pot?.status === 'complete' ? pot.winningsPence > 0 ? `You won £${(pot.winningsPence / 100).toFixed(2)} this weekend` : 'This weekend’s draw is complete' : pot?.status === 'pending' ? 'This weekend’s draw is pending' : 'Draw information unavailable';
    $('pot-peek-description').textContent = pot?.status === 'complete' ? 'See the winners and prizes on the Pit Stop Pot page.' : 'Race points and prize draws are published separately.';
    $('pot-peek-link').textContent = pot?.status === 'complete' ? 'View draw results →' : 'View Pit Stop Pot →';
    $('pot-peek-link').href = `pot.html?event=${encodeURIComponent(event.id)}`;
    if (me) {
      for (const driver of drivers.filter(driver => me.picks.includes(driver.id))) $('result-picks').append(rowDetails(driver, false));
    } else $('result-picks').textContent = 'You did not submit an entry for this example event.';
    for (const player of players) $('result-player-list').append(rowDetails(player, true));
    for (const driver of drivers) $('result-driver-list').append(rowDetails(driver, false));
    for (const player of championship) {
      const row = node('div', null, `standing-row${player.id === data.playerId ? ' your-row' : ''}`);
      row.append(node('span', String(player.rank), 'row-rank'), node('span', `${player.name}${player.id === data.playerId ? ' · You' : ''}`, 'row-name'), node('strong', `${player.points} pts`, 'row-points'));
      $('result-champ-list').append(row);
    }
  }
  document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => { view = button.dataset.view; render(); }));
  $('result-event').addEventListener('change', render);
  $('show-championship').addEventListener('click', () => { view = 'championship'; render(); $('result-championship').setAttribute('tabindex', '-1'); $('result-championship').focus(); });
  $('back-to-result').addEventListener('click', () => { view = 'personal'; render(); document.querySelector('[data-view="personal"]').focus(); });
  render();
})();
