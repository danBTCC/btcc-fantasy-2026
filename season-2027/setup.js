(async function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const storageKey = 'btcc:2027:setup-draft:v1';
  const { buildFoundation } = window.BTCCSeasonFoundation;
  let draft, dirty = false;
  function message(text, error = false) { $('status').textContent = text; $('status').classList.toggle('error', error); }
  function amount(value, label, isMoney = false) {
    const text = String(value).trim();
    if (!text) return null;
    if (isMoney && !/^\d+(\.\d{1,2})?$/.test(text)) throw new Error(`${label}: use pounds with up to two decimal places.`);
    const result = Number(text) * (isMoney ? 100 : 1);
    if (!Number.isFinite(result) || result < 0) throw new Error(`${label}: enter a non-negative number.`);
    return isMoney ? Math.round(result) : result;
  }
  const pounds = value => value === null ? '' : (value / 100).toFixed(2);
  function showSettings() {
    $('budget').value = pounds(draft.startingValues.playerBudgetPence);
    $('boost').value = pounds(draft.startingValues.playerBoostPence);
    $('minimum').value = draft.rules.minimumDrivers ?? '';
    $('maximum').value = draft.rules.maximumDrivers ?? '';
    $('sld').value = draft.rules.seasonLongDriverEnabled === null ? '' : String(draft.rules.seasonLongDriverEnabled);
    $('premium').value = draft.rules.seasonLongDriverPremiumPercent ?? '';
    $('version').value = draft.rulesVersion ?? '';
    dirty = false;
  }
  function cell(row, text) { const td = document.createElement('td'); td.textContent = text; row.append(td); }
  function render() {
    const records = buildFoundation(draft);
    for (const kind of ['players', 'drivers']) {
      const body = $(kind); body.replaceChildren();
      draft[kind].forEach((entry, index) => {
        const tr = document.createElement('tr');
        if (kind === 'players') { cell(tr, entry.name); cell(tr, entry.id); }
        else {
          cell(tr, `${entry.name} / ${entry.id}`);
          cell(tr, entry.openingPricePence === null ? 'Undecided' : `£${pounds(entry.openingPricePence)}`);
          cell(tr, entry.tier ?? 'Undecided'); cell(tr, entry.categories === null ? 'Undecided' : entry.categories.join(', ') || 'None');
        }
        const td = document.createElement('td'), button = document.createElement('button');
        button.type = 'button'; button.className = 'secondary'; button.textContent = 'Remove';
        button.setAttribute('aria-label', `Remove ${entry.name}`);
        button.addEventListener('click', () => {
          if (!window.confirm(`Remove ${entry.name} from this draft?`)) return;
          const next = structuredClone(draft); next[kind].splice(index, 1); commit(next);
        });
        td.append(button); tr.append(td); body.append(tr);
      });
    }
    $('player-empty').hidden = draft.players.length > 0;
    $('driver-empty').hidden = draft.drivers.length > 0;
    $('summary').textContent = `${draft.players.length} players · ${draft.drivers.length} drivers · ${records.length} draft records. Season remains closed.`;
    $('preview').textContent = JSON.stringify(records, null, 2);
  }
  function commit(next) {
    buildFoundation(next);
    draft = next;
    render();
    try { localStorage.setItem(storageKey, JSON.stringify(draft)); message('Draft saved in this browser. Download a copy to keep it.'); }
    catch { message('Browser storage unavailable. Draft is only in memory — download it before leaving.', true); }
  }
  try {
    const response = await fetch('../data/seasons/2027.json');
    if (!response.ok) throw new Error('Could not load the 2027 starting configuration.');
    draft = await response.json(); buildFoundation(draft);
    let saved;
    try { saved = localStorage.getItem(storageKey); } catch { /* Editing and download remain available. */ }
    if (saved) {
      try { const candidate = JSON.parse(saved); buildFoundation(candidate); draft = candidate; }
      catch { message('Saved browser draft could not be read. Starting with the default; the saved copy has not been overwritten.', true); }
    }
    showSettings(); render();
    if ($('status').textContent === 'Loading draft…') message(saved ? 'Browser draft loaded.' : 'New draft ready. Starting values are undecided.');
  } catch (error) { message(`${error.message} Open this page through a local web server.`, true); document.querySelectorAll('input,button,select').forEach(el => el.disabled = true); return; }
  $('settings').addEventListener('input', () => { dirty = true; message('Starting values have unsaved changes.'); });
  $('settings').addEventListener('submit', event => {
    event.preventDefault();
    try {
      const next = structuredClone(draft);
      next.startingValues.playerBudgetPence = amount($('budget').value, 'Budget', true);
      next.startingValues.playerBoostPence = amount($('boost').value, 'Boost', true);
      next.rules.minimumDrivers = amount($('minimum').value, 'Minimum drivers');
      next.rules.maximumDrivers = amount($('maximum').value, 'Maximum drivers');
      next.rules.seasonLongDriverEnabled = $('sld').value === '' ? null : $('sld').value === 'true';
      next.rules.seasonLongDriverPremiumPercent = amount($('premium').value, 'SLD premium');
      next.rulesVersion = $('version').value.trim() || null;
      commit(next); dirty = false;
    } catch (error) { message(error.message, true); }
  });
  for (const kind of ['player', 'driver']) {
    const form = $(`${kind}-form`);
    form.addEventListener('submit', event => {
      event.preventDefault();
      try {
        const fields = new FormData(form), entry = { id: fields.get('id').trim(), name: fields.get('name').trim() };
        if (kind === 'driver') {
          entry.openingPricePence = amount(fields.get('price'), 'Opening price', true);
          entry.tier = fields.get('tier').trim() || null;
          const categories = fields.get('categories');
          entry.categories = categories === '' ? null : categories === 'none' ? [] : categories.split(',');
        }
        const next = structuredClone(draft); next[`${kind}s`].push(entry); commit(next); form.reset();
      } catch (error) { message(error.message, true); }
    });
  }
  $('download').addEventListener('click', () => {
    if (dirty) { message('Save your starting-value changes before downloading.', true); return; }
    const url = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = 'btcc-2027-draft.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    message('Draft downloaded. Keep player details in private storage.');
  });
  $('import').addEventListener('change', async event => {
    const file = event.target.files[0];
    try {
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) throw new Error('Draft file is too large (maximum 2 MB).');
      const next = JSON.parse(await file.text()); buildFoundation(next);
      if (!window.confirm('Replace this browser draft, including unsaved starting values, with the imported draft?')) return;
      commit(next); showSettings();
    } catch (error) { message(`Import failed: ${error.message}`, true); }
    finally { event.target.value = ''; }
  });
  window.addEventListener('beforeunload', event => { if (dirty) { event.preventDefault(); event.returnValue = ''; } });
})();
