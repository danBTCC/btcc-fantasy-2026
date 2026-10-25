(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const source = window.BTCC_DRIVER_SEASONS?.[2026];
  function showPage() {
    const requested = window.location.hash.slice(1) || 'home';
    const page = ['home', 'history', 'calendar', 'event-history'].includes(requested) ? requested : 'home';
    for (const name of ['home', 'history', 'calendar', 'event-history']) $(`page-${name}`).hidden = name !== page;
    document.querySelectorAll('nav a').forEach(link => {
      if (link.dataset.page === (page === 'event-history' ? 'history' : page)) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    document.title = `${{ home: 'My 2027 Season', history: '2026 Driver History', calendar: '2027 Calendar', 'event-history': '2026 Event Stats' }[page]} · BTCC Fantasy`;
  }
  function renderHistory() {
    const body = $('history-rows'); body.replaceChildren();
    if (!source || source.status !== 'final' || !Array.isArray(source.drivers)) {
      $('history-count').textContent = 'The final 2026 driver snapshot is unavailable. Please reload to try again.'; return;
    }
    const term = $('driver-search').value.trim().toLowerCase();
    const order = $('driver-sort').value;
    const rows = source.drivers.filter(driver => driver.name.toLowerCase().includes(term)).slice();
    rows.sort((a, b) => order === 'name' ? a.name.localeCompare(b.name) : (order === 'selections' ? b.selections - a.selections : b.points - a.points) || a.rank - b.rank);
    for (const driver of rows) {
      const tr = document.createElement('tr');
      for (const value of [driver.rank, driver.name, driver.points, driver.selections, driver.openingValue == null ? 'Unknown' : `£${driver.openingValue.toFixed(2)}`, driver.closingValue == null ? 'Unknown' : `£${driver.closingValue.toFixed(2)}`]) {
        const td = document.createElement('td'); td.textContent = String(value); tr.append(td);
      }
      body.append(tr);
    }
    $('history-count').textContent = `${rows.length} of ${source.drivers.length} drivers · Final 2026 season`;
    $('history-empty').hidden = rows.length > 0;
  }
  let eventReference = null;
  function eventCell(row, value) {
    const td = document.createElement('td'); td.textContent = value == null ? 'Unavailable' : String(value); row.append(td);
  }
  function renderEventComparison() {
    if (!eventReference) return;
    const scenario = $('event-scenario').value;
    const current = scenario === 'no-match' ? { circuitId: 'new-circuit', layout: 'full' } : eventReference.preview.openEvent;
    const event = window.BTCCEventHistory.matchingEvent(eventReference.events, current);
    const entry = scenario === 'no-entry' ? null : eventReference.preview.entry;
    const result = window.BTCCEventHistory.comparison(event, entry);
    $('event-title').textContent = event ? `Your last visit to ${event.eventName}.` : 'A new circuit. A fresh challenge.';
    $('event-status').textContent = result.state === 'no-match'
      ? 'There is no matching 2026 event for this circuit and layout. No previous picks or event rankings are available.'
      : result.state === 'no-entry'
        ? 'You did not submit a selection for this example event. You can still explore the 2026 driver results below.'
        : `${event.eventName} · 2026 event ${event.eventNumber}. Example player entry shown below.`;
    $('standings-context').hidden = !event;
    const historical = event && !['missing-standings', 'no-entry'].includes(scenario) ? eventReference.preview.standings : null;
    const started = $('current-season-state').value === 'active';
    const context = window.BTCCEventHistory.standingsContext(historical, eventReference.preview.standings?.current, started);
    const ordinal = value => {
      if (value === null) return 'Unavailable';
      const lastTwo = value % 100;
      return `${value}${lastTwo >= 11 && lastTwo <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[value % 10] || 'th')}`;
    };
    for (const name of ['before', 'after', 'current']) {
      const snapshot = context[name];
      $(`standing-${name}-position`).textContent = name === 'current' && !started ? 'Season not started' : ordinal(snapshot.position);
      $(`standing-${name}-points`).textContent = name === 'current' && !started ? 'Your 2027 points start fresh.' : snapshot.points === null ? 'Points unavailable' : `${snapshot.points} points`;
    }
    const movement = context.placesLost === null ? 'Your change in position is unavailable.' : context.placesLost > 0 ? `You dropped ${context.placesLost} ${context.placesLost === 1 ? 'place' : 'places'}.` : context.placesLost < 0 ? `You climbed ${-context.placesLost} ${context.placesLost === -1 ? 'place' : 'places'}.` : 'Your position stayed the same.';
    $('standing-movement').textContent = historical ? `${context.eventPoints === null ? 'Your event points are unavailable.' : `You scored ${context.eventPoints} points at ${event.eventName}.`} ${movement}` : 'Historical standings are unavailable for this example. Available event results are shown below.';
    $('previous-entry').hidden = result.state !== 'entry';
    $('event-leaders').hidden = !event;
    $('event-picks').replaceChildren(); $('event-top-drivers').replaceChildren();
    const money = value => value === null ? 'Unavailable' : `£${(value / 100).toFixed(2)}`;
    $('event-spent').textContent = money(result.spentPence);
    $('event-points').textContent = result.points === null ? 'Unavailable' : `${result.points} pts`;
    for (const pick of result.picks) {
      const row = document.createElement('tr');
      [pick.driver?.driverName || pick.driverId, pick.isSLD ? 'SLD' : 'Event pick', money(pick.pricePence ?? null), pick.driver?.pointsTotal].forEach(value => eventCell(row, value));
      $('event-picks').append(row);
    }
    if (!event) return;
    $('leaders-title').textContent = `Top drivers at ${event.eventName} · 2026`;
    const limit = $('event-limit').value === 'all' ? result.topDrivers.length : Number($('event-limit').value);
    let rank = 0;
    result.topDrivers.slice(0, limit).forEach((driver, index, shown) => {
      if (index === 0 || driver.pointsTotal !== shown[index - 1].pointsTotal) rank = index + 1;
      const row = document.createElement('tr');
      [rank, driver.driverName, driver.pointsTotal, driver.qualifyingPoints, driver.race1Points, driver.race2Points, driver.race3Points].forEach(value => eventCell(row, value));
      $('event-top-drivers').append(row);
    });
  }
  async function loadEventComparison() {
    $('event-status').textContent = 'Loading 2026 event statistics…';
    $('previous-entry').hidden = true; $('event-leaders').hidden = true; $('standings-context').hidden = true;
    try {
      if (!window.BTCCEventHistory) throw new Error('Comparison module unavailable');
      const response = await fetch('../data/season-stats/2026-event-reference.json');
      if (!response.ok) throw new Error('Event statistics unavailable');
      const data = await response.json();
      if (!Array.isArray(data.events) || !data.preview?.openEvent || !data.preview?.entry) throw new Error('Invalid event reference');
      eventReference = data; renderEventComparison();
    } catch {
      $('event-status').textContent = 'The 2026 event statistics could not be loaded. Reload this page to try again.';
    }
  }
  $('event-scenario').addEventListener('change', renderEventComparison);
  $('event-limit').addEventListener('change', renderEventComparison);
  $('current-season-state').addEventListener('change', renderEventComparison);
  loadEventComparison();
  $('driver-search').addEventListener('input', renderHistory);
  $('driver-sort').addEventListener('change', renderHistory);
  window.addEventListener('hashchange', showPage);
  showPage(); renderHistory();
})();
