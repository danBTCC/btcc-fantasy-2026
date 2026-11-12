(function () {
  // Entirely fictional fixtures for layout review, not real 2027 results or scoring rules.
  function weekend(id, name, number, factor) {
    const drivers = [
      ['ash-sutton', 'Ash Sutton', [5, 20, 18, 19], [2, 1, 3, 2]],
      ['tom-ingram', 'Tom Ingram', [4, 19, 20, 16], [3, 2, 1, 5]],
      ['mikey-doble', 'Mikey Doble', [2, 14, 15, 18], [5, 7, 6, 3]],
      ['gordon-shedden', 'Gordon Shedden', [1, 12, 13, 14], [6, 9, 8, 7]],
      ['chris-smiley', 'Chris Smiley', [0, 10, 11, 12], [12, 11, 10, 9]],
      ['dan-cammish', 'Dan Cammish', [3, 18, 16, 15], [4, 3, 5, 6]],
    ].map(([id, name, scores, positions]) => ({ id, name, scores: scores.map((score, i) => i ? score + factor : score), positions }));
    const pickSets = [['sam', 'Sam', [0, 1, 2, 5]], ['jamie', 'Jamie', [0, 2, 3, 5]], ['alex', 'Alex', [0, 2, 3, 4]], ['robin', 'Robin', [1, 3, 4]], ['taylor', 'Taylor', [2, 3, 4]]];
    const players = pickSets.map(([id, name, indexes]) => ({ id, name, picks: indexes.map(i => drivers[i].id), predictedPoints: id === 'alex' ? (factor === 0 ? 161 : 195) : null, scores: [0, 1, 2, 3].map(session => indexes.reduce((sum, i) => sum + drivers[i].scores[session], 0)) }));
    return { id, name, number, status: 'scored', drivers, players,
      before: { position: 5, points: factor === 0 ? 420 : 248 },
      categories: [
        ['qualifying', 'Race To Pole (R2P)', 42, 6, 4], ['foreverforward', 'Forever Forward', 125, 5, 7], ['manufacturer', 'Manufacturer', 210, 3, 5],
        ['independent', 'Independent', 185, 3, 3], ['jacksears', 'Jack Sears', 96, 7, 8],
        ['race1', 'Race 1', 160, 5, 8], ['race2', 'Race 2', 148, 6, 5], ['race3', 'Race 3', 170, 4, 4],
      ].map(([id, name, points, position, previousPosition]) => ({ id, name, points: points + factor * 3, position, previousPosition })),
      teamStanding: { id: 'teams', name: 'Fantasy Teams', teamName: 'Apex Racing', points: 1240 + factor * 20, position: 2, previousPosition: 3 },
      pot: factor === 0 ? { status: 'complete', winningsPence: 250, draws: [{ label: 'Race 1 draw', winner: 'Alex', winnerId: 'alex', prizePence: 150 }, { label: 'Race 2 draw', winner: 'Sam', winnerId: 'sam', prizePence: 200 }, { label: 'Race 3 draw', winner: 'Alex', winnerId: 'alex', prizePence: 100 }] } : { status: 'pending', winningsPence: null, draws: [] },
      championship: [{ id: 'sam', name: 'Sam', points: 760 }, { id: 'jamie', name: 'Jamie', points: 720 }, { id: 'robin', name: 'Robin', points: 650 }, { id: 'alex', name: 'Alex', points: (factor === 0 ? 420 : 248) + players.find(p => p.id === 'alex').scores.reduce((a,b) => a+b,0) }, { id: 'taylor', name: 'Taylor', points: 530 }],
    };
  }
  function categoryRows(category, currentName = 'Alex') {
    const size = Math.max(category.position + 2, 10);
    return Array.from({ length: size }, (_, index) => ({
      id: index + 1 === category.position ? 'alex' : `example-${index + 1}`,
      name: index + 1 === category.position ? currentName : `Example ${category.id === 'teams' ? 'team' : 'player'} ${index + 1}`,
      points: category.points + (category.position - index - 1) * 8,
    }));
  }
  const target=typeof window==='undefined'?{}:window;
  target.BTCCResultsCategoryRows = categoryRows;
  target.BTCCResultsExample = { playerId: 'alex', priorEventFinishes: [{ eventNumber: 1, position: 5 }, { eventNumber: 2, position: 4 }, { eventNumber: 3, position: 4 }], events: [weekend('example-oulton', 'Oulton Park', 4, -1), weekend('example-thruxton', 'Thruxton', 5, 0), { id: 'example-next', name: 'Next event', number: 6, status: 'upcoming', drivers: [], players: [], championship: [] }] };
  if(typeof module!=='undefined'&&module.exports)module.exports=target.BTCCResultsExample;
})();
