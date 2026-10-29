(function () {
const CHAMPIONSHIPS = Object.freeze([
  'overall', 'qualifying', 'foreverforward', 'manufacturer', 'independent', 'jacksears',
  'race1', 'race2', 'race3',
]);
const COLLECTIONS = Object.freeze([
  'players', 'drivers', 'events', 'submissions', 'results', 'event_scores',
  'teams', 'standings', 'engine_runs', 'driver_value_runs', 'driver_tier_runs',
  'player_budget_runs', 'budget_boost_runs', 'pitstop', 'pitstop_rounds',
]);
function seasonPath(collection, id) {
  if (!COLLECTIONS.includes(collection)) throw new Error('Unknown season collection');
  if (typeof id !== 'string' || !id.trim() || id.includes('/') || id === '.' || id === '..') throw new Error('Invalid record ID');
  return `seasons/2027/${collection}/${id}`;
}
function money(value, label) {
  if (value !== null && (!Number.isSafeInteger(value) || value < 0)) throw new Error(`${label} must be null or a non-negative integer in pence`);
}
function rows(value, label) {
  if (!Array.isArray(value)) throw new Error(`${label} must be an array`);
  const seen = new Set();
  for (const row of value) {
    if (!row || typeof row !== 'object') throw new Error(`Invalid ${label} record`);
    seasonPath(label, row.id);
    if (seen.has(row.id)) throw new Error(`Duplicate ${label} ID: ${row.id}`);
    if (typeof row.name !== 'string' || !row.name.trim()) throw new Error(`Missing ${label} name`);
    seen.add(row.id);
  }
}
function buildFoundation(config) {
  if (config.schemaVersion !== 1 || config.season !== 2027 || config.status !== 'draft') throw new Error('Only schema v1, draft 2027 configuration is supported');
  if (config.rulesVersion !== null && (typeof config.rulesVersion !== 'string' || !config.rulesVersion.trim())) throw new Error('Invalid rules version');
  const values = config.startingValues;
  if (!values || !config.rules || typeof config.rules !== 'object' || Array.isArray(config.rules)) throw new Error('Starting values and draft rules are required');
  const rules = config.rules;
  for (const key of ['minimumDrivers', 'maximumDrivers']) {
    if (rules[key] !== null && (!Number.isSafeInteger(rules[key]) || rules[key] < 1)) throw new Error(`${key} must be unset or a positive integer`);
  }
  if (rules.minimumDrivers !== null && rules.maximumDrivers !== null && rules.minimumDrivers > rules.maximumDrivers) throw new Error('Minimum drivers cannot exceed maximum drivers');
  if (rules.seasonLongDriverEnabled !== null && typeof rules.seasonLongDriverEnabled !== 'boolean') throw new Error('SLD must be enabled, disabled or undecided');
  if (rules.seasonLongDriverPremiumPercent !== null && (!Number.isFinite(rules.seasonLongDriverPremiumPercent) || rules.seasonLongDriverPremiumPercent < 0)) throw new Error('SLD premium must be unset or a non-negative percentage');
  money(values.playerBudgetPence, 'Player budget');
  money(values.playerBoostPence, 'Player boost');
  rows(config.players, 'players'); rows(config.drivers, 'drivers');
  const records = [{
    path: 'seasons/2027',
    data: {
      schemaVersion: 1, season: 2027, status: 'draft', submissionsOpen: false,
      rulesVersion: config.rulesVersion,
      startingValues: { playerBudgetPence: values.playerBudgetPence, playerBoostPence: values.playerBoostPence },
      rules: config.rules,
    },
  }];
  const points = () => Object.fromEntries(CHAMPIONSHIPS.map(k => [k, 0]));
  for (const player of config.players) {
    records.push({ path: seasonPath('players', player.id), data: {
      season: 2027, uid: player.id, displayName: player.name,
      budgetPence: values.playerBudgetPence, boostPence: values.playerBoostPence,
      deductiblesPence: 0, sldDriverId: null, teamId: null,
      selections: [], points: points(), selectionCount: 0,
      missedSubmissionCount: 0, lastSubmittedEventId: null,
    } });
  }
  for (const driver of config.drivers) {
    money(driver.openingPricePence, 'Driver opening price');
    if (driver.tier !== null && (typeof driver.tier !== 'string' || !driver.tier.trim())) throw new Error('Driver tier must be null or a nonempty string');
    if (driver.categories !== null && (!Array.isArray(driver.categories) || driver.categories.some(c => !['M', 'I', 'JS'].includes(c)))) throw new Error('Invalid driver categories');
    records.push({ path: seasonPath('drivers', driver.id), data: {
      season: 2027, driverId: driver.id, name: driver.name,
      openingPricePence: driver.openingPricePence, basePricePence: driver.openingPricePence,
      eventPricePence: driver.openingPricePence, tier: driver.tier, categories: driver.categories,
      expectedPoints: null, starDriverType: null, points: points(), selectionCount: 0,
    } });
  }
  // Create-only initialisation is atomic and deliberately bounded to a small roster.
  if (records.length > 400) throw new Error('Foundation exceeds the 400-record initialisation limit');
  return records;
}
async function initialise(db, records) {
  // Firestore create preconditions reject any existing record, including concurrent runs.
  const batch = db.batch();
  for (const record of records) {
    if (record.path !== 'seasons/2027' && !record.path.startsWith('seasons/2027/')) throw new Error('Refusing a path outside 2027');
    batch.create(db.doc(record.path), record.data);
  }
  await batch.commit();
}
const api = { CHAMPIONSHIPS, seasonPath, buildFoundation, initialise };
if (typeof module !== "undefined" && module.exports) module.exports = api;
else window.BTCCSeasonFoundation = api;

})();
