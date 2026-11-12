const fs = require('node:fs');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
function page(hash = '', snapshot = true) {
  const dom = new JSDOM(fs.readFileSync('season-2027/index.html', 'utf8'), { url: `http://localhost/season-2027/index.html${hash}`, runScripts: 'outside-only' });
  if (snapshot) dom.window.eval(fs.readFileSync('js/data/driver-season-snapshots.js', 'utf8'));
  dom.window.eval(fs.readFileSync('season-2027/player.js', 'utf8'));
  for (const script of ['selection-model.js','results-data.js','news-data.js','dashboard.js']) dom.window.eval(fs.readFileSync(`season-2027/${script}`, 'utf8'));
  return dom;
}
describe('2027 player preview', () => {
  let dom;
  afterEach(() => dom?.window.close());
  it('shows a clearly labelled example with no assumed starting budget or submission', () => {
    dom = page(); const doc = dom.window.document;
    assert.match(doc.querySelector('.preview-note').textContent, /Example player/);
    const moment=doc.getElementById('home-moment');moment.value='preseason';moment.dispatchEvent(new dom.window.Event('change'));
    assert.equal(doc.getElementById('home-points').textContent,'0');
    assert.equal(doc.getElementById('home-entry-status').textContent,'Not open');
    assert.match(doc.getElementById('home-timing').textContent,/still being agreed/);
    assert.equal(doc.querySelectorAll('script[src*="firebasejs"],script[src*="compat"]').length, 0);
  });
  it('navigates among pages and falls back safely for unknown routes', () => {
    dom = page('#history'); const w = dom.window, doc = w.document;
    assert.equal(doc.getElementById('page-history').hidden, false);
    assert.equal(doc.querySelector('a[aria-current="page"]').dataset.page, 'history');
    w.location.hash = '#calendar'; w.dispatchEvent(new w.Event('hashchange'));
    assert.equal(doc.getElementById('page-calendar').hidden, false);
    w.location.hash = '#unknown'; w.dispatchEvent(new w.Event('hashchange'));
    assert.equal(doc.getElementById('page-home').hidden, false);
  });
  it('searches and sorts the real historical snapshot without changing it', () => {
    dom = page('#history'); const w = dom.window, doc = w.document;
    const before = JSON.stringify(w.BTCC_DRIVER_SEASONS[2026]);
    assert.equal(doc.querySelectorAll('#history-rows tr').length, 27);
    const search = doc.getElementById('driver-search');
    search.value = 'SUTTON'; search.dispatchEvent(new w.Event('input'));
    assert.equal(doc.querySelectorAll('#history-rows tr').length, 1);
    assert.match(doc.getElementById('history-rows').textContent, /Ash Sutton/);
    search.value = 'no driver matches'; search.dispatchEvent(new w.Event('input'));
    assert.equal(doc.getElementById('history-empty').hidden, false);
    search.value = ''; search.dispatchEvent(new w.Event('input'));
    const sort = doc.getElementById('driver-sort'); sort.value = 'selections'; sort.dispatchEvent(new w.Event('change'));
    assert.match(doc.querySelector('#history-rows tr').textContent, /Tom Ingram/);
    assert.equal(JSON.stringify(w.BTCC_DRIVER_SEASONS[2026]), before);
  });
  it('explains when the historical data is unavailable', () => {
    dom = page('#history', false);
    assert.match(dom.window.document.getElementById('history-count').textContent, /unavailable/);
  });
});
