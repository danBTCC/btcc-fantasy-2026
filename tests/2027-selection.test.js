const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const { demo, evaluate, restore, unavailableReason, elitePricing } = require('../season-2027/selection-model');
const affordable = ['ash-sutton', 'mikey-doble', 'gordon-shedden', 'chris-smiley'];
const storageKey = 'btcc:2027:selection-example:v2';
describe('2027 example selection model', () => {
  it('uses integer pence and rejects over-budget or incomplete examples', () => {
    assert.equal(evaluate(affordable).spentPence, 829);
    assert.equal(evaluate(affordable).remainingPence, 171);
    assert.equal(evaluate(affordable).valid, true);
    assert.equal(evaluate(demo.drivers.slice(0, 4).map(d => d.id)).valid, false);
    assert.equal(evaluate([]).valid, false);
  });
  it('shows and charges rounded Elite premiums only for the relevant top-three tier positions', () => {
    assert.deepEqual(elitePricing(310, 'elite', 1), { basePricePence: 310, premiumPercent: 6, pricePence: 329 });
    assert.equal(elitePricing(300, 'elite', 2).pricePence, 312);
    assert.equal(elitePricing(280, 'elite', 3).pricePence, 286);
    assert.equal(elitePricing(310, 'high', 1).pricePence, 310);
    assert.equal(elitePricing(310, 'elite', 4).premiumPercent, 0);
  });
  it('requires High separately from Elite and accepts a normal three-driver team', () => {
    assert.equal(evaluate(['mikey-doble', 'gordon-shedden', 'chris-smiley']).valid, true);
    assert.equal(evaluate(['ash-sutton', 'gordon-shedden', 'chris-smiley']).valid, false);
    assert.match(evaluate(['ash-sutton', 'gordon-shedden', 'chris-smiley']).errors.join(' '), /High/);
    assert.match(evaluate(['ash-sutton', 'tom-ingram', 'mikey-doble', 'gordon-shedden', 'chris-smiley']).errors.join(' '), /no more than 1 Elite/);
  });
  it('allows three Low drivers, enforces the overall cap and blocks a third consecutive normal pick', () => {
    const six = ['mikey-doble', 'dan-rowbottom', 'gordon-shedden', 'dexter-patterson', 'dan-lloyd', 'chris-smiley'];
    assert.equal(evaluate(six).valid, true);
    assert.equal(evaluate(six).counts.low, 3);
    assert.match(evaluate([...six, 'mikey-pearson']).errors.join(' '), /3–6 drivers/);
    assert.match(evaluate([...six, 'mikey-pearson']).errors.join(' '), /no more than 3 Low/);
    assert.match(evaluate(['adam-morgan', 'gordon-shedden', 'chris-smiley']).errors.join(' '), /previous two events/);
    assert.match(unavailableReason('adam-morgan', []), /previous two/);
  });
  it('rejects unknown, duplicate and unrelated saved data', () => {
    assert.throws(() => evaluate(['unknown']));
    assert.throws(() => evaluate(['ash-sutton', 'ash-sutton']));
    assert.throws(() => restore(JSON.stringify({ version: 2, eventId: '2026-event', ids: affordable })));
    assert.deepEqual(restore(JSON.stringify({ version: 2, eventId: demo.eventId, ids: affordable })), affordable);
  });
});
describe('2027 example selection UI', () => {
  let dom;
  afterEach(() => dom?.window.close());
  function load(saved, mobile = false, query = '') {
    dom = new JSDOM(fs.readFileSync('season-2027/selection.html', 'utf8'), { url: `http://localhost/season-2027/selection.html${query}`, runScripts: 'outside-only' });
    const w = dom.window;
    w.confirm = () => true;
    w.matchMedia = () => ({ matches: mobile, addEventListener() {} });
    w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    w.HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new w.Event('close')); };
    if (saved) w.localStorage.setItem(storageKey, saved);
    for (const script of ['selection-model.js', 'selection.js']) w.eval(fs.readFileSync(`season-2027/${script}`, 'utf8'));
    return w;
  }
  const pick = (w, id) => w.document.querySelector(`#pick-drivers button[data-id="${id}"]`).click();
  it('updates budget, caps picks, reviews and saves a draft that reloads', () => {
    let w = load(), doc = w.document;
    for (const id of affordable) pick(w, id);
    assert.equal(doc.getElementById('pick-remaining').textContent, '£1.71');
    assert.equal(doc.querySelector('#pick-drivers button[data-id="tom-ingram"]').disabled, true);
    assert.equal(doc.getElementById('pick-review').disabled, false);
    doc.getElementById('pick-review').click();
    assert.equal(doc.getElementById('pick-dialog').open, true);
    assert.equal(doc.querySelectorAll('#review-drivers li').length, 4);
    doc.getElementById('pick-save').click();
    assert.match(doc.getElementById('pick-feedback').textContent, /No live entry/);
    const saved = w.localStorage.getItem(storageKey);
    dom.window.close(); w = load(saved); doc = w.document;
    assert.equal(doc.getElementById('pick-remaining').textContent, '£1.71');
    assert.equal(doc.querySelectorAll('#pick-selected li').length, 4);
    doc.getElementById('pick-clear').click();
    assert.equal(w.localStorage.getItem(storageKey), null);
    assert.equal(doc.getElementById('pick-remaining').textContent, '£10.00');
  });
  it('explains excess spending and keeps review unavailable until corrected', () => {
    const w = load(), doc = w.document;
    ['ash-sutton', 'josh-cook', 'daryl-deleon', 'mikey-doble', 'chris-smiley'].forEach(id => pick(w, id));
    assert.match(doc.getElementById('pick-validation').textContent, /over budget/);
    assert.equal(doc.getElementById('pick-review').disabled, true);
    pick(w, 'ash-sutton');
    assert.equal(doc.getElementById('pick-review').disabled, false);
    assert.equal(doc.querySelector('#pick-drivers button[data-id="charles-rainford"]').disabled, false);
  });
  it('opens and closes the mobile drawer while keeping selection and budget in sync', () => {
    const w = load(null, true), doc = w.document;
    pick(w, 'ash-sutton');
    const tab = doc.getElementById('pick-drawer-tab');
    assert.equal(doc.getElementById('pick-tab-count').textContent, '1/6');
    assert.equal(doc.getElementById('pick-tab-spent').textContent, '£3.29');
    assert.equal(doc.getElementById('pick-tab-tiers').textContent, '1 / 0 / 0 / 0');
    assert.equal(doc.body.classList.contains('summary-bottom'), true);
    assert.equal(doc.getElementById('pick-tab-budget').textContent, '£6.71 left');
    assert.equal(doc.getElementById('pick-summary').inert, true);
    tab.focus(); tab.click();
    assert.equal(tab.getAttribute('aria-expanded'), 'true');
    assert.equal(doc.getElementById('pick-summary').getAttribute('aria-modal'), 'true');
    assert.equal(doc.getElementById('pick-summary').inert, false);
    assert.equal(doc.activeElement.id, 'pick-drawer-close');
    doc.querySelector('#pick-selected button').click();
    assert.equal(doc.getElementById('pick-tab-count').textContent, '0/6');
    assert.equal(doc.getElementById('pick-tab-tiers').textContent, '0 / 0 / 0 / 0');
    assert.equal(doc.getElementById('pick-tab-spent').textContent, '£0.00');
    doc.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(tab.getAttribute('aria-expanded'), 'false');
    assert.equal(doc.activeElement, tab);
    tab.click(); doc.getElementById('pick-drawer-backdrop').click();
    assert.equal(tab.getAttribute('aria-expanded'), 'false');
  });
  it('renders struck-through base prices and uses adjusted prices in summary and review', () => {
    const w = load(), doc = w.document;
    const card = doc.querySelector('[data-id="ash-sutton"]').closest('article');
    assert.equal(card.querySelector('s').textContent, '£3.10');
    assert.equal(card.querySelector('.elite-premium').textContent, '+6%');
    assert.match(card.querySelector('.driver-price').textContent, /£3.29/);
    assert.equal(doc.querySelector('[data-id="josh-cook"]').closest('article').querySelector('s'), null);
    affordable.forEach(id => pick(w, id));
    assert.match(doc.getElementById('pick-selected').textContent, /Ash Sutton · £3.29/);
    doc.getElementById('pick-review').click();
    assert.match(doc.getElementById('review-drivers').textContent, /Ash Sutton · £3.29/);
    assert.match(doc.getElementById('review-budget').textContent, /£8.29/);
  });
  it('updates Predicted Points in the summary and mobile banner on add, remove and clear', () => {
    const w = load(null, true), doc = w.document;
    assert.equal(doc.getElementById('pick-predicted').textContent, '0');
    pick(w, 'ash-sutton'); pick(w, 'mikey-doble');
    const expected = demo.drivers.find(d => d.id === 'ash-sutton').expectedPoints + demo.drivers.find(d => d.id === 'mikey-doble').expectedPoints;
    assert.equal(doc.getElementById('pick-predicted').textContent, String(expected));
    assert.equal(doc.getElementById('pick-tab-predicted').textContent, String(expected));
    pick(w, 'ash-sutton');
    assert.equal(doc.getElementById('pick-tab-predicted').textContent, '54');
    doc.getElementById('pick-clear').click();
    assert.equal(doc.getElementById('pick-tab-predicted').textContent, '0');
  });
  it('disables exhausted tiers and repeated drivers with visible reasons', () => {
    const w = load(), doc = w.document;
    assert.equal(doc.querySelector('#pick-drivers button[data-id="adam-morgan"]').disabled, true);
    assert.match(doc.getElementById('reason-adam-morgan').textContent, /previous two events/);
    pick(w, 'ash-sutton');
    assert.equal(doc.querySelector('#pick-drivers button[data-id="tom-ingram"]').disabled, true);
    assert.match(doc.getElementById('reason-tom-ingram').textContent, /Elite maximum/);
    assert.match(doc.getElementById('pick-tier-rules').textContent, /High: 0 selected/);
  });
  it('shows clearly defined example trend, EP and current position on each driver', () => {
    const w = load(), doc = w.document;
    assert.equal(doc.querySelectorAll('.driver-stats').length, 15);
    const card = doc.querySelector('.driver-stats');
    assert.match(card.textContent, /Trend.*↑ \+3 EP/);
    assert.match(card.textContent, /EP62/);
    assert.match(card.textContent, /Current pos1st/);
    assert.match(doc.querySelector('.example-banner').textContent, /prices and driver metrics are examples/);
  });
  it('finds a driver linked from their profile without adding them automatically', () => {
    const w=load(null,false,'?driver=ash-sutton'),doc=w.document;
    assert.equal(doc.getElementById('pick-search').value,'Ash Sutton');
    assert.equal(doc.querySelectorAll('.driver-card').length,1);
    assert.equal(doc.querySelectorAll('#pick-selected li').length,0);
    assert.match(doc.getElementById('pick-feedback').textContent,/Showing Ash Sutton/);
  });
  it('searches without losing picks and handles malformed browser drafts', () => {
    const w = load('{invalid'), doc = w.document;
    assert.match(doc.getElementById('pick-feedback').textContent, /could not be loaded/);
    pick(w, 'ash-sutton');
    const search = doc.getElementById('pick-search'); search.value = 'no match'; search.dispatchEvent(new w.Event('input'));
    assert.equal(doc.getElementById('pick-empty').hidden, false);
    assert.equal(doc.querySelectorAll('#pick-selected li').length, 1);
    search.value = 'SUTTON'; search.dispatchEvent(new w.Event('input'));
    assert.equal(doc.querySelectorAll('.driver-card').length, 1);
    assert.equal(doc.querySelector('.driver-card button').getAttribute('aria-pressed'), 'true');
  });
});
