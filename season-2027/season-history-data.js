(function () {
  'use strict';
  const source=window.BTCCResultsExample;
  const examples=[
    {number:1,name:'Donington Park',entered:true,points:80,finish:5,position:8,basePence:1000,boostPence:0,deductionsPence:0,spentPence:790,picks:[{name:'Josh Cook',points:30},{name:'Gordon Shedden',points:25},{name:'Chris Smiley',points:25}]},
    {number:2,name:'Brands Hatch',entered:false,points:0,finish:null,position:10,basePence:1000,boostPence:0,deductionsPence:0,spentPence:null,picks:[]},
    {number:3,name:'Snetterton',entered:true,points:168,finish:2,position:5,basePence:1000,boostPence:50,deductionsPence:0,spentPence:880,picks:[{name:'Ash Sutton',points:62},{name:'Mikey Doble',points:40},{name:'Gordon Shedden',points:35},{name:'Chris Smiley',points:31}]},
  ];
  for(const event of (source?.events||[]).filter(event=>event.status==='scored').sort((a,b)=>a.number-b.number)){
    const player=event.players.find(player=>player.id===source.playerId);if(!player)continue;
    const points=player.scores.reduce((sum,value)=>sum+value,0);
    const rank=event.players.filter(other=>other.scores.reduce((sum,value)=>sum+value,0)>points).length+1;
    const position=event.championship.filter(other=>other.points>event.championship.find(other=>other.id===source.playerId).points).length+1;
    examples.push({number:event.number,name:event.name,entered:true,points,finish:rank,position,resultEventId:event.id,basePence:event.number===5?1060:1040,boostPence:event.number===5?30:20,deductionsPence:event.number===5?0:10,spentPence:829,picks:player.picks.map(id=>{const driver=event.drivers.find(driver=>driver.id===id);return {name:driver.name,points:driver.scores.reduce((sum,value)=>sum+value,0)};})});
  }
  let cumulative=0;for(const event of examples){cumulative+=event.points;event.cumulative=cumulative;event.availablePence=event.basePence+event.boostPence-event.deductionsPence;}
  window.BTCCSeasonHistoryExample={season:2027,playerName:'Alex',events:examples};
})();
