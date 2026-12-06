(function () {
  'use strict';
  // Selection limits follow D09. Prices, allocations, history and metrics are examples.
  function elitePricing(basePricePence, tier, position) {
    const premiumPercent = tier === 'elite' ? ({ 1: 6, 2: 4, 3: 2 }[position] || 0) : 0;
    return { basePricePence, premiumPercent, pricePence: Math.round(basePricePence * (100 + premiumPercent) / 100) };
  }
  function driverPricing(basePricePence,{elitePercent=0,sld=false,underdog=false}={}) {
    const premiumPercent=elitePercent+(sld?5:0)-(underdog?20:0);
    return {basePricePence,premiumPercent,pricePence:Math.round((basePricePence*(100+premiumPercent)/100)+Number.EPSILON)};
  }
  const tierLimits = { elite: { minimum: 0, maximum: 1 }, high: { minimum: 1, maximum: 2 }, middle: { minimum: 1, maximum: 2 }, low: { minimum: 1, maximum: 3 } };
  const demo = { budgetPence: 1000, minimumDrivers: 3, maximumDrivers: 6, eventId: 'example-thruxton', tierLimits, drivers: [
    ['ash-sutton', 'Ash Sutton', 310, 'elite'], ['tom-ingram', 'Tom Ingram', 300, 'elite'], ['dan-cammish', 'Dan Cammish', 280, 'elite'],
    ['josh-cook', 'Josh Cook', 260, 'high'], ['mikey-doble', 'Mikey Doble', 230, 'high'], ['dan-rowbottom', 'Dan Rowbottom', 220, 'high'], ['adam-morgan', 'Adam Morgan', 210, 'high'],
    ['daryl-deleon', 'Daryl DeLeon', 200, 'middle'], ['charles-rainford', 'Charles Rainford', 190, 'middle'], ['aiden-moffatt', 'Aiden Moffatt', 180, 'middle'], ['gordon-shedden', 'Gordon Shedden', 170, 'middle'],
    ['mikey-pearson', 'Mikey Pearson', 130, 'low'], ['dexter-patterson', 'Dexter Patterson', 120, 'low'], ['dan-lloyd', 'Dan Lloyd', 110, 'low'], ['chris-smiley', 'Chris Smiley', 100, 'low'],
  ].map(([id, name, pricePence, tier], index) => ({ id, name, ...elitePricing(pricePence, tier, index + 1), tier, expectedPoints: 62 - index * 2, trend: [3, -2, 0, 4][index % 4], currentPosition: index + 1, championshipPoints: 350 - index * 12, consecutiveSelections: id === 'adam-morgan' ? 2 : 0 })) };
  function createSelection(context) {
    const demo = {...context,drivers:context.drivers.map(driver=>({...driver})),sldDriverId:null};
    function setSld(id){
      if(id!==null&&!demo.drivers.some(driver=>driver.id===id))throw new Error('Unknown SLD driver');
      demo.sldDriverId=id;
      for(const driver of demo.drivers){const elitePercent=demo.eventOne?0:(driver.elitePremiumPercent??(driver.tier==='elite'?({1:6,2:4,3:2}[driver.currentPosition]||0):0));Object.assign(driver,driverPricing(driver.basePricePence,{elitePercent,sld:driver.id===id,underdog:driver.underdog===true}));driver.isSld=driver.id===id;}
    }
  function evaluate(ids) {
    if (!Array.isArray(ids) || ids.some(id => typeof id !== 'string') || new Set(ids).size !== ids.length) throw new Error('Invalid example selection');
    const drivers = ids.map(id => demo.drivers.find(driver => driver.id === id));
    if (drivers.some(driver => !driver)) throw new Error('Unknown example driver');
    const spentPence = drivers.reduce((sum, driver) => sum + driver.pricePence, 0);
    const predictedPoints = drivers.every(driver => Number.isFinite(driver.expectedPoints)) ? drivers.reduce((sum, driver) => sum + driver.expectedPoints, 0) : null;
    const remainingPence = demo.budgetPence - spentPence;
    const counts = Object.fromEntries(Object.keys(tierLimits).map(tier => [tier, drivers.filter(driver => driver.tier === tier).length]));
    const errors = [];
    if (demo.sldRequired && demo.sldDriverId && !ids.includes(demo.sldDriverId)) errors.push('Include your permanent SLD in the team.');
    if (demo.eventOne && demo.sldDriverId && !ids.includes(demo.sldDriverId)) errors.push('Include your chosen Event 1 SLD in your team, or clear the SLD choice.');
    if (drivers.length < demo.minimumDrivers || drivers.length > demo.maximumDrivers) errors.push('Choose 3–6 drivers.');
    for (const [tier, limit] of Object.entries(demo.tierLimits)) {
      const name = tier[0].toUpperCase() + tier.slice(1);
      if (counts[tier] < limit.minimum) errors.push(`Choose at least ${limit.minimum} ${name} driver.`);
      if (counts[tier] > limit.maximum) errors.push(`Choose no more than ${limit.maximum} ${name} ${limit.maximum === 1 ? 'driver' : 'drivers'}.`);
    }
    for (const driver of drivers) if (!demo.eventOne && driver.id !== demo.sldDriverId && driver.consecutiveSelections >= 2) errors.push(`${driver.name} is unavailable: selected in the previous two events.`);
    if (remainingPence < 0) errors.push(`Your example selection is £${(-remainingPence / 100).toFixed(2)} over budget.`);
    return { drivers, spentPence, remainingPence, predictedPoints, counts, errors, valid: errors.length === 0 };
  }
  function unavailableReason(id, ids) {
    const driver = demo.drivers.find(value => value.id === id);
    if (!driver) return 'Unknown driver';
    if (ids.includes(id)) return null; // Always permit removal.
    if (!demo.eventOne && driver.id !== demo.sldDriverId && driver.consecutiveSelections >= 2) return 'Selected in the previous two events — sit this event out.';
    if (ids.length >= demo.maximumDrivers) return 'Six-driver maximum reached.';
    if (!demo.eventOne && evaluate(ids).counts[driver.tier] >= demo.tierLimits[driver.tier].maximum) return `${driver.tier[0].toUpperCase() + driver.tier.slice(1)} maximum reached.`;
    return null;
  }
  function restore(text) {
    const data = JSON.parse(text);
    if (data.version !== 2 || data.eventId !== demo.eventId) throw new Error('Saved example is from another preview');
    evaluate(data.ids);
    if (data.ids.length > demo.maximumDrivers) throw new Error('Too many example drivers');
    return data.ids;
  }
    return {demo,evaluate,restore,unavailableReason,setSld};
  }
  function eventOne(budgetPence=1000) {
    if(!Number.isSafeInteger(budgetPence)||budgetPence<0)throw new Error('Invalid available budget');
    return createSelection({...demo,eventOne:true,eventId:'example-event1',budgetPence,tierLimits:{},drivers:demo.drivers.map(driver=>({...driver,tier:null,premiumPercent:0,pricePence:driver.basePricePence,consecutiveSelections:0}))});
  }
  const api = { ...createSelection(demo), elitePricing, driverPricing, createSelection, eventOne };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else window.BTCCSelectionExample = api;
})();
