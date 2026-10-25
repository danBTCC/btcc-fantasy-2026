(function () {
  'use strict';
  function matchingEvent(events, current) {
    if (!current?.circuitId || !current.layout) return null;
    const matches = events.filter(event => event.season === 2026 && event.circuitId === current.circuitId && event.layout === current.layout);
    return matches.length === 1 ? matches[0] : null;
  }
  function comparison(event, entry) {
    if (!event) return { state: 'no-match', picks: [], topDrivers: [], spentPence: null, points: null };
    const topDrivers = event.drivers.slice().sort((a, b) => (b.pointsTotal ?? -Infinity) - (a.pointsTotal ?? -Infinity) || a.driverName.localeCompare(b.driverName));
    if (!entry || !Array.isArray(entry.picks) || !entry.picks.length) return { state: 'no-entry', picks: [], topDrivers, spentPence: null, points: null };
    const picks = entry.picks.map(pick => ({ ...pick, driver: event.drivers.find(driver => driver.driverId === pick.driverId) || null }));
    return {
      state: 'entry', picks, topDrivers,
      spentPence: picks.every(pick => Number.isSafeInteger(pick.pricePence)) ? picks.reduce((sum, pick) => sum + pick.pricePence, 0) : null,
      points: picks.every(pick => Number.isFinite(pick.driver?.pointsTotal)) ? picks.reduce((sum, pick) => sum + pick.driver.pointsTotal, 0) : null,
    };
  }
  function standingsContext(history, current, started) {
    function snapshot(value, season) {
      return value?.season === season ? {
        position: Number.isSafeInteger(value.position) && value.position > 0 ? value.position : null,
        points: Number.isFinite(value.points) ? value.points : null,
      } : { position: null, points: null };
    }
    const before = snapshot(history?.before, 2026), after = snapshot(history?.after, 2026);
    return {
      before, after, current: started ? snapshot(current, 2027) : null,
      eventPoints: Number.isFinite(history?.eventPoints) ? history.eventPoints : null,
      placesLost: before.position !== null && after.position !== null ? after.position - before.position : null,
    };
  }
  const api = { matchingEvent, comparison, standingsContext };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.BTCCEventHistory = api;
})();
