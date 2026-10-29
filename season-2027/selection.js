(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const { demo, evaluate, restore, unavailableReason } = window.BTCCSelectionExample;
  document.body.classList.toggle('summary-bottom', new URLSearchParams(window.location.search).get('summary') !== 'tab');
  const key = 'btcc:2027:selection-example:v2';
  let ids = [], saved = [], reviewFocus = null;
  const money = value => `${value < 0 ? '−' : ''}£${(Math.abs(value) / 100).toFixed(2)}`;
  const note = text => { $('pick-feedback').textContent = text; };
  try {
    const stored = localStorage.getItem(key);
    if (stored) { ids = restore(stored); saved = [...ids]; note('Your saved example draft has been loaded.'); }
  } catch { note('A saved example could not be loaded. Start fresh or try saving a new draft.'); }
  const mobile = window.matchMedia ? window.matchMedia('(max-width: 850px)') : { matches: false };
  let drawerOpen = false, drawerFocus = null;
  function setDrawer(open) {
    drawerOpen = open && mobile.matches;
    $('pick-summary').classList.toggle('drawer-open', drawerOpen);
    $('pick-drawer-tab').setAttribute('aria-expanded', String(drawerOpen));
    $('pick-drawer-backdrop').hidden = !drawerOpen;
    document.body.classList.toggle('pick-drawer-open', drawerOpen);
    if (drawerOpen) {
      $('pick-summary').inert = false;
      drawerFocus = document.activeElement;
      $('pick-summary').setAttribute('role', 'dialog'); $('pick-summary').setAttribute('aria-modal', 'true');
      $('pick-drawer-close').focus();
    } else {
      $('pick-summary').removeAttribute('role'); $('pick-summary').removeAttribute('aria-modal');
      if (mobile.matches) $('pick-summary').inert = true;
      if (drawerFocus) { if (mobile.matches) drawerFocus.focus(); else $('pick-summary').focus(); drawerFocus = null; }
    }
    $('pick-summary').inert = mobile.matches && !drawerOpen;
  }
  function resizeDrawer() { setDrawer(false); }
  mobile.addEventListener?.('change', resizeDrawer);
  $('pick-drawer-tab').addEventListener('click', () => setDrawer(!drawerOpen));
  $('pick-drawer-close').addEventListener('click', () => setDrawer(false));
  $('pick-drawer-backdrop').addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', event => {
    if (!drawerOpen || $('pick-dialog').open) return;
    if (event.key === 'Escape') { event.preventDefault(); setDrawer(false); }
    if (event.key === 'Tab') {
      const controls = [...$('pick-summary').querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled)')];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  setDrawer(false);
  function change(id) {
    if (ids.includes(id)) ids = ids.filter(value => value !== id);
    else {
      const reason = unavailableReason(id, ids);
      if (reason) { note(reason); return; }
      ids.push(id);
    }
    render();
    const driver = demo.drivers.find(value => value.id === id);
    note(`${driver.name} ${ids.includes(id) ? 'added' : 'removed'}.`);
    if (!drawerOpen) document.querySelector(`#pick-drivers button[data-id="${id}"]`)?.focus();
  }
  function render() {
    const state = evaluate(ids), search = $('pick-search').value.trim().toLowerCase(), sort = $('pick-sort').value;
    const list = demo.drivers.filter(driver => driver.name.toLowerCase().includes(search)).slice().sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (sort === 'price-asc' ? a.pricePence - b.pricePence : b.pricePence - a.pricePence) || a.name.localeCompare(b.name));
    $('pick-drivers').replaceChildren();
    for (const driver of list) {
      const selected = ids.includes(driver.id), card = document.createElement('article');
      card.className = `driver-card${selected ? ' selected' : ''}`;
      const name = document.createElement('h3'); name.textContent = driver.name;
      const label = document.createElement('p'); label.textContent = `Example ${driver.tier} tier · Illustrative price`;
      const price = document.createElement('div'); price.className = 'driver-price';
      if (driver.premiumPercent > 0) {
        const original = document.createElement('s'); original.textContent = money(driver.basePricePence);
        const premium = document.createElement('span'); premium.className = 'elite-premium'; premium.textContent = `+${driver.premiumPercent}%`;
        const adjusted = document.createElement('strong'); adjusted.textContent = money(driver.pricePence);
        price.setAttribute('aria-label', `Base price ${money(driver.basePricePence)}, Elite premium ${driver.premiumPercent} percent, selection price ${money(driver.pricePence)}`);
        price.append(original, premium, adjusted);
      } else {
        const normal = document.createElement('strong'); normal.textContent = money(driver.pricePence); price.append(normal);
      }
      const button = document.createElement('button'); button.type = 'button'; button.dataset.id = driver.id;
      button.textContent = selected ? 'Remove driver' : 'Add driver'; button.setAttribute('aria-label', `${selected ? 'Remove' : 'Add'} ${driver.name}`); button.setAttribute('aria-pressed', String(selected));
      const reason = unavailableReason(driver.id, ids);
      button.disabled = Boolean(reason);
      if (reason) {
        const explanation = document.createElement('p'); explanation.className = 'driver-unavailable'; explanation.textContent = reason;
        explanation.id = `reason-${driver.id}`; card.append(explanation); button.setAttribute('aria-describedby', explanation.id);
      }
      button.addEventListener('click', () => change(driver.id));
      const stats = document.createElement('dl'); stats.className = 'driver-stats';
      for (const [title, value] of [['Trend', `${driver.trend > 0 ? '↑ +' : driver.trend < 0 ? '↓ ' : '→ '}${driver.trend} EP`], ['EP', String(driver.expectedPoints)], ['Current pos', `${driver.currentPosition}${driver.currentPosition === 1 ? 'st' : driver.currentPosition === 2 ? 'nd' : driver.currentPosition === 3 ? 'rd' : 'th'}`]]) {
        const item = document.createElement('div'), term = document.createElement('dt'), detail = document.createElement('dd');
        term.textContent = title; detail.textContent = value; item.append(term, detail); stats.append(item);
      }
      card.append(name, label, price, stats, button); $('pick-drivers').append(card);
    }
    $('pick-empty').hidden = list.length > 0;
    $('pick-remaining').textContent = money(state.remainingPence);
    $('pick-remaining').classList.toggle('over-budget', state.remainingPence < 0);
    $('pick-progress').value = Math.min(state.spentPence, demo.budgetPence);
    $('pick-spent').textContent = `${money(state.spentPence)} of ${money(demo.budgetPence)} example budget spent`;
    const prediction = state.predictedPoints === null ? 'Unavailable' : String(state.predictedPoints);
    $('pick-predicted').textContent = prediction;
    $('pick-tab-predicted').textContent = prediction;
    $('pick-tab-spent').textContent = money(state.spentPence);
    $('pick-tab-tiers').textContent = ['elite', 'high', 'middle', 'low'].map(tier => state.counts[tier]).join(' / ');
    $('pick-tab-budget').classList.toggle('over-budget', state.remainingPence < 0);
    $('pick-tab-count').textContent = `${ids.length}/${demo.maximumDrivers}`;
    $('pick-tab-budget').textContent = `${money(state.remainingPence)} left`;
    $('pick-tier-rules').replaceChildren();
    for (const [tier, limits] of Object.entries(demo.tierLimits)) {
      const item = document.createElement('li'); item.textContent = `${tier[0].toUpperCase() + tier.slice(1)}: ${state.counts[tier]} selected · ${limits.minimum}–${limits.maximum} allowed`;
      item.className = state.counts[tier] < limits.minimum || state.counts[tier] > limits.maximum ? 'tier-incomplete' : 'tier-valid';
      $('pick-tier-rules').append(item);
    }
    $('pick-count').textContent = `${ids.length} of ${demo.maximumDrivers} drivers chosen · minimum 3`;
    $('pick-selected').replaceChildren();
    for (const driver of state.drivers) {
      const item = document.createElement('li'), name = document.createElement('span'), button = document.createElement('button');
      name.textContent = `${driver.name} · ${money(driver.pricePence)}`;
      button.textContent = 'Remove'; button.type = 'button'; button.className = 'secondary'; button.setAttribute('aria-label', `Remove ${driver.name} from selection`);
      button.addEventListener('click', () => { change(driver.id); if (drawerOpen) $('pick-drawer-close').focus(); else if (!$('pick-review').disabled) $('pick-review').focus(); else if (!$('pick-clear').disabled) $('pick-clear').focus(); });
      item.append(name, button); $('pick-selected').append(item);
    }
    $('pick-validation').textContent = state.errors.join(' ') || 'Your example selection fits the demonstration budget.';
    $('pick-review').disabled = !state.valid; $('pick-clear').disabled = ids.length === 0;
    $('pick-save-state').textContent = JSON.stringify(ids) === JSON.stringify(saved) && saved.length ? 'Example draft saved in this browser.' : ids.length ? 'Example changes not saved yet.' : 'Choose drivers to create an example draft.';
  }
  $('pick-search').addEventListener('input', render); $('pick-sort').addEventListener('change', render);
  $('pick-clear').addEventListener('click', () => {
    if (!window.confirm('Clear your example picks and any saved example draft?')) return;
    ids = []; saved = [];
    try { localStorage.removeItem(key); note('Example picks cleared.'); } catch { note('Picks cleared from this page, but the saved browser copy could not be removed.'); }
    render();
  });
  $('pick-review').addEventListener('click', () => {
    const state = evaluate(ids); if (!state.valid) { note(state.errors.join(' ')); return; }
    $('review-drivers').replaceChildren();
    for (const driver of state.drivers) { const li = document.createElement('li'); li.textContent = `${driver.name} · ${money(driver.pricePence)}`; $('review-drivers').append(li); }
    $('review-budget').textContent = `Total ${money(state.spentPence)} · ${money(state.remainingPence)} remaining · Predicted Points: ${state.predictedPoints === null ? 'Unavailable' : state.predictedPoints}`;
    reviewFocus = document.activeElement; $('pick-dialog').showModal();
  });
  $('pick-edit').addEventListener('click', () => $('pick-dialog').close());
  $('pick-dialog').addEventListener('close', () => reviewFocus?.focus());
  $('pick-save').addEventListener('click', () => {
    if (!evaluate(ids).valid) return;
    try {
      localStorage.setItem(key, JSON.stringify({ version: 2, eventId: demo.eventId, ids })); saved = [...ids];
      $('pick-dialog').close(); render(); note('Example draft saved in this browser. No live entry was submitted.');
    } catch { $('review-budget').textContent = 'Browser storage is unavailable. Your example has not been saved. You can go back and keep trying the page.'; }
  });
  window.addEventListener('beforeunload', event => { if (JSON.stringify(ids) !== JSON.stringify(saved)) { event.preventDefault(); event.returnValue = ''; } });
  const requestedDriver = new URLSearchParams(location.search).get('driver');
  if (requestedDriver) {
    const driver = demo.drivers.find(item => item.id === requestedDriver);
    if (driver) { $('pick-search').value = driver.name; note(`Showing ${driver.name}. Add this driver if they fit your selection.`); }
    else note('That driver is not available in this example roster.');
  }
  render();
})();
