const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const base = require('../data/seasons/2027.json');
async function page(saved) {
  const dom = new JSDOM(fs.readFileSync('season-2027/setup.html', 'utf8'), { url: 'http://localhost/season-2027/setup.html', runScripts: 'outside-only' });
  const w = dom.window;
  w.structuredClone = structuredClone;
  w.fetch = async () => ({ ok: true, json: async () => structuredClone(base) });
  w.confirm = () => true;
  if (saved) w.localStorage.setItem('btcc:2027:setup-draft:v1', JSON.stringify(saved));
  w.eval(fs.readFileSync('tools/lib/season-foundation.js', 'utf8'));
  await w.eval(fs.readFileSync('season-2027/setup.js', 'utf8'));
  return dom;
}
function submit(w, id) { w.document.getElementById(id).dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); }
describe('2027 setup workshop', () => {
  let dom;
  afterEach(() => dom?.window.close());
  it('saves pounds as pence, keeps undecided values null and reloads them', async () => {
    dom = await page(); const w = dom.window;
    w.document.getElementById('budget').value = '10.50'; w.document.getElementById('boost').value = ''; submit(w, 'settings');
    const saved = JSON.parse(w.localStorage.getItem('btcc:2027:setup-draft:v1'));
    assert.equal(saved.startingValues.playerBudgetPence, 1050);
    assert.equal(saved.startingValues.playerBoostPence, null);
    dom.window.close(); dom = await page(saved);
    assert.equal(dom.window.document.getElementById('budget').value, '10.50');
  });
  it('rejects inconsistent rules without changing the saved draft', async () => {
    dom = await page(); const w = dom.window;
    w.document.getElementById('minimum').value = '5'; w.document.getElementById('maximum').value = '3'; submit(w, 'settings');
    assert.match(w.document.getElementById('status').textContent, /cannot exceed/);
    assert.equal(w.localStorage.getItem('btcc:2027:setup-draft:v1'), null);
  });
  it('adds identities safely, rejects duplicates and generates zero playing state', async () => {
    dom = await page(); const w = dom.window, form = w.document.getElementById('player-form');
    form.elements.id.value = 'uid-a'; form.elements.name.value = '<img src=x onerror=alert(1)>'; submit(w, 'player-form');
    assert.equal(w.document.querySelector('#players img'), null);
    assert.match(w.document.getElementById('players').textContent, /<img/);
    form.elements.id.value = 'uid-a'; form.elements.name.value = 'Duplicate'; submit(w, 'player-form');
    assert.match(w.document.getElementById('status').textContent, /Duplicate/);
    const records = JSON.parse(w.document.getElementById('preview').textContent);
    assert.equal(records.length, 2); assert.equal(records[1].data.points.overall, 0); assert.equal(records[1].data.sldDriverId, null);
    w.document.querySelector('#players button').click();
    assert.equal(w.document.querySelectorAll('#players tr').length, 0);
  });
  it('imports a valid draft and rejects an invalid import without losing it', async () => {
    dom = await page(); const w = dom.window;
    const input = w.document.getElementById('import');
    const candidate = structuredClone(base); candidate.startingValues.playerBudgetPence = 1200;
    let text = JSON.stringify(candidate);
    Object.defineProperty(input, 'files', { get: () => [{ size: text.length, text: async () => text }] });
    input.dispatchEvent(new w.Event('change')); await new Promise(resolve => setImmediate(resolve));
    assert.equal(w.document.getElementById('budget').value, '12.00');
    text = '{broken'; input.dispatchEvent(new w.Event('change')); await new Promise(resolve => setImmediate(resolve));
    assert.match(w.document.getElementById('status').textContent, /Import failed/);
    assert.equal(JSON.parse(w.localStorage.getItem('btcc:2027:setup-draft:v1')).startingValues.playerBudgetPence, 1200);
  });
  it('blocks download while starting values have unsaved edits', async () => {
    dom = await page(); const w = dom.window;
    w.document.getElementById('budget').dispatchEvent(new w.Event('input', { bubbles: true }));
    w.document.getElementById('download').click();
    assert.match(w.document.getElementById('status').textContent, /Save your starting-value/);
  });
  it('adds driver starting price and independent eligibility without carrying history', async () => {
    dom = await page(); const w = dom.window, form = w.document.getElementById('driver-form');
    form.elements.id.value = 'driver-a'; form.elements.name.value = 'Driver A'; form.elements.price.value = '2.35'; form.elements.categories.value = 'I,JS'; submit(w, 'driver-form');
    const records = JSON.parse(w.document.getElementById('preview').textContent);
    assert.equal(records[1].data.basePricePence, 235); assert.deepEqual(records[1].data.categories, ['I', 'JS']); assert.equal(records[1].data.selectionCount, 0);
  });
});
