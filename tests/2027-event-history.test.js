const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const { matchingEvent, comparison, standingsContext } = require('../season-2027/event-history');
const reference = require('../data/season-stats/2026-event-reference.json');
describe('2026 event comparison', () => {
  it('matches circuit and layout exactly and refuses ambiguous matches', () => {
    const gp = matchingEvent(reference.events, { circuitId: 'donington-park', layout: 'gp' });
    assert.equal(gp.eventNumber, 7);
    assert.equal(matchingEvent(reference.events, { circuitId: 'donington-park', layout: 'other' }), null);
    assert.equal(matchingEvent([...reference.events, gp], gp), null);
  });
  it('calculates example totals without treating missing prices or scores as zero', () => {
    const event = matchingEvent(reference.events, reference.preview.openEvent);
    const result = comparison(event, reference.preview.entry);
    assert.equal(result.spentPence, 890);
    assert.equal(result.points, result.picks.reduce((sum, pick) => sum + pick.driver.pointsTotal, 0));
    const missing = { picks: [{ driverId: 'unknown-driver', pricePence: null }] };
    assert.equal(comparison(event, missing).spentPence, null);
    assert.equal(comparison(event, missing).points, null);
    assert.equal(comparison(event, null).state, 'no-entry');
    assert.equal(comparison(null, null).state, 'no-match');
  });
  it('keeps seasons separate and handles missing standings, zero points and movement', () => {
    const sample = { before: { season: 2026, position: 5, points: 0 }, after: { season: 2026, position: 10, points: 48 }, eventPoints: 48 };
    assert.equal(standingsContext(sample, { season: 2027, position: 14, points: 310 }, true).placesLost, 5);
    assert.equal(standingsContext(sample, null, false).current, null);
    assert.equal(standingsContext(null, { season: 2026, position: 1, points: 999 }, true).current.points, null);
    assert.equal(standingsContext(sample, null, false).before.points, 0);
    sample.after.position = 3; assert.equal(standingsContext(sample, null, false).placesLost, -2);
    sample.after.position = 5; assert.equal(standingsContext(sample, null, false).placesLost, 0);
    assert.equal(standingsContext(null, null, true).placesLost, null);
  });
  it('contains only allowlisted public event fields and an explicitly illustrative selection', () => {
    for (const event of reference.events) {
      assert.deepEqual(Object.keys(event).sort(), ['season', 'eventNumber', 'eventName', 'circuitId', 'layout', 'drivers'].sort());
      for (const driver of event.drivers) assert.deepEqual(Object.keys(driver).sort(), ['driverId', 'driverName', 'pointsTotal', 'qualifyingPoints', 'race1Points', 'race2Points', 'race3Points'].sort());
    }
    assert.equal(reference.preview.entry.kind, 'illustrative');
    assert.doesNotMatch(JSON.stringify(reference), /playerId|playerName|questionnaire|responses|email/);
  });
});
describe('2027 event comparison UI', () => {
  let dom;
  afterEach(() => dom?.window.close());
  async function load(ok = true) {
    dom = new JSDOM(fs.readFileSync('season-2027/index.html', 'utf8'), { url: 'http://localhost/season-2027/index.html#event-history', runScripts: 'outside-only' });
    const w = dom.window;
    w.fetch = async () => ({ ok, json: async () => structuredClone(reference) });
    for (const script of ['js/data/driver-season-snapshots.js', 'season-2027/event-history.js', 'season-2027/player.js']) w.eval(fs.readFileSync(script, 'utf8'));
    await new Promise(resolve => setImmediate(resolve));
    return w;
  }
  it('shows example picks, SLD, spending and real driver scores with top 6/10/all controls', async () => {
    const w = await load(), doc = w.document;
    assert.equal(doc.getElementById('page-event-history').hidden, false);
    assert.equal(doc.getElementById('event-spent').textContent, '£8.90');
    assert.equal(doc.querySelectorAll('#event-picks tr').length, 4);
    assert.match(doc.getElementById('event-picks').textContent, /SLD/);
    assert.equal(doc.querySelectorAll('#event-top-drivers tr').length, 6);
    const limit = doc.getElementById('event-limit'); limit.value = '10'; limit.dispatchEvent(new w.Event('change'));
    assert.equal(doc.querySelectorAll('#event-top-drivers tr').length, 10);
    limit.value = 'all'; limit.dispatchEvent(new w.Event('change'));
    assert.equal(doc.querySelectorAll('#event-top-drivers tr').length, reference.events.find(e => e.eventNumber === 5).drivers.length);
  });
  it('hides stale picks for no-entry and hides all statistics for no-match', async () => {
    const w = await load(), doc = w.document, scenario = doc.getElementById('event-scenario');
    scenario.value = 'no-entry'; scenario.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('previous-entry').hidden, true);
    assert.equal(doc.getElementById('event-leaders').hidden, false);
    assert.equal(doc.querySelectorAll('#event-picks tr').length, 0);
    scenario.value = 'no-match'; scenario.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('event-leaders').hidden, true);
    assert.equal(doc.querySelectorAll('#event-top-drivers tr').length, 0);
    assert.match(doc.getElementById('event-status').textContent, /no matching 2026 event/);
  });
  it('shows before/after movement and switches current-season examples without mixing years', async () => {
    const w = await load(), doc = w.document;
    assert.equal(doc.getElementById('standing-before-position').textContent, '5th');
    assert.equal(doc.getElementById('standing-after-position').textContent, '10th');
    assert.match(doc.getElementById('standing-movement').textContent, /dropped 5 places/);
    assert.equal(doc.getElementById('standing-current-position').textContent, 'Season not started');
    const state = doc.getElementById('current-season-state'); state.value = 'active'; state.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('standing-current-position').textContent, '14th');
    assert.equal(doc.getElementById('standing-current-points').textContent, '310 points');
    const scenario = doc.getElementById('event-scenario'); scenario.value = 'missing-standings'; scenario.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('standing-before-position').textContent, 'Unavailable');
    assert.equal(doc.getElementById('standing-before-points').textContent, 'Points unavailable');
    assert.equal(doc.getElementById('standing-current-position').textContent, '14th');
    assert.equal(doc.getElementById('previous-entry').hidden, false);
  });
  it('explains a failed load instead of presenting empty zero totals', async () => {
    const w = await load(false), doc = w.document;
    assert.match(doc.getElementById('event-status').textContent, /could not be loaded/);
    assert.equal(doc.getElementById('previous-entry').hidden, true);
  });
});
