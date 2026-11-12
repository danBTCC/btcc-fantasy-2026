const assert = require('node:assert/strict');
const { buildFoundation, initialise, seasonPath, CHAMPIONSHIPS } = require('../tools/lib/season-foundation');
const draft = require('../data/seasons/2027.json');
function fixture() {
  return { ...structuredClone(draft), players: [{ id: 'player-a', name: 'Player A', budget: 999, sldDriverId: 'old', teamId: 'old', points: 900 }], drivers: [{ id: 'driver-a', name: 'Driver A', openingPricePence: 250, tier: null, categories: null, seasonFantasyPoints: 999, selectionCount: 999 }] };
}
describe('2027 foundation', () => {
  it('uses confirmed starting values and keeps submissions closed', () => {
    const records = buildFoundation(fixture());
    assert.equal(records[0].data.submissionsOpen, false);
    assert.equal(records[1].data.budgetPence, 1000);
    assert.equal(records[1].data.boostPence, 0);
  });
  it('ignores previous playing state and resets every points category', () => {
    const records = buildFoundation(fixture());
    const player = records[1].data, driver = records[2].data;
    assert.equal(player.sldDriverId, null); assert.equal(player.teamId, null);
    assert.deepEqual(player.selections, []);
    for (const key of CHAMPIONSHIPS) { assert.equal(player.points[key], 0); assert.equal(driver.points[key], 0); }
    assert.equal(driver.selectionCount, 0); assert.equal(driver.basePricePence, 250);
  });
  it('requires explicit valid starting values and unique safe IDs', () => {
    const config = fixture();
    config.startingValues.playerBudgetPence = 1000;
    assert.equal(buildFoundation(config)[1].data.budgetPence, 1000);
    config.players.push(config.players[0]);
    assert.throws(() => buildFoundation(config), /Duplicate/);
    assert.throws(() => seasonPath('players', '../old'), /Invalid/);
    assert.throws(() => seasonPath('unknown', 'a'), /Unknown/);
    config.players.pop(); config.drivers[0].openingPricePence = 2.5;
    assert.throws(() => buildFoundation(config), /integer/);
    config.season = 2026;
    assert.throws(() => buildFoundation(config), /2027/);
  });
  it('rejects writes outside 2027 before committing', async () => {
    let committed = false;
    const db = { doc: p => p, batch: () => ({ create() {}, commit() { committed = true; } }) };
    await assert.rejects(initialise(db, [{ path: 'players/old', data: {} }]), /outside 2027/);
    assert.equal(committed, false);
  });
});

const enabled = /^(localhost|127\.0\.0\.1):\d+$/.test(process.env.FIRESTORE_EMULATOR_HOST || '');
(enabled ? describe : describe.skip)('2027 emulator isolation', () => {
  let app, db;
  before(() => {
    const admin = require('firebase-admin');
    app = admin.initializeApp({ projectId: 'demo-btcc-foundation-test' }, 'foundation-test');
    db = app.firestore();
  });
  after(async () => { if (app) await app.delete(); });
  it('creates fresh records atomically, preserves 2026 and refuses repeated initialisation', async () => {
    const old = { budget: 1375, championshipPoints: 500, sldDriverId: '2026-driver' };
    await db.doc('players/player-a').set(old);
    const records = buildFoundation(fixture());
    await initialise(db, records);
    await db.doc('seasons/2027/players/player-a').update({ budgetPence: 1200, selections: ['new-pick'] });
    await assert.rejects(initialise(db, records));
    assert.deepEqual((await db.doc('players/player-a').get()).data(), old);
    assert.deepEqual((await db.doc('seasons/2027/players/player-a').get()).data().selections, ['new-pick']);
    const partial = fixture(); partial.players.push({ id: 'player-b', name: 'Player B' });
    await assert.rejects(initialise(db, buildFoundation(partial)));
    assert.equal((await db.doc('seasons/2027/players/player-b').get()).exists, false);
  });
});
