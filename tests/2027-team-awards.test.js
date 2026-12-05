const assert=require('node:assert/strict'),{awardTeams}=require('../season-2027/team-awards');
describe('Team awards',()=>{
 const input=()=>({eventId:'e5',nextEventId:'e6',teams:[{id:'a',memberIds:['sam','alex']},{id:'b',memberIds:['jamie']}],winnerIds:['a']});
 it('gives every member of every tied winner the full target-event bonus and every team five points',()=>{const data=input();data.winnerIds.push('b');const before=JSON.stringify(data),result=awardTeams(data);assert.deepEqual(result.teams.map(t=>t.bonusPoints),[5,5]);assert.equal(result.playerBonuses.length,3);assert.ok(result.playerBonuses.every(p=>p.amountPence===5&&p.targetEventId==='e6'));assert.deepEqual(awardTeams(data),result);assert.equal(JSON.stringify(data),before);});
 it('does not award losing team members',()=>{const result=awardTeams(input());assert.equal(result.teams[1].bonusPoints,0);assert.deepEqual(result.playerBonuses.map(p=>p.id),['sam','alex']);});
 it('rejects duplicated membership and unknown winners instead of duplicating awards',()=>{const data=input();data.teams[1].memberIds=['sam'];assert.throws(()=>awardTeams(data),/only one/);data.teams[1].memberIds=['jamie'];data.winnerIds=['missing'];assert.throws(()=>awardTeams(data),/missing/);});
});
describe('Team of the Weekend calculation',()=>{
 const {prepareTeamAwards}=require('../season-2027/team-awards');
 const input=()=>({eventId:'e5',nextEventId:'e6',snapshot:{version:1,eventId:'e5',nextEventId:'e6',membershipBasis:'submission-cutoff',teams:[{id:'a',name:'A',memberIds:['sam','alex']},{id:'b',name:'B',memberIds:['jamie']}]},publishedPlayers:[{id:'sam',total:60},{id:'alex',total:40},{id:'jamie',total:100},{id:'unassigned',total:500}]});
 it('sums frozen members, awards every tied team in full and excludes unassigned players',()=>{const data=input(),before=JSON.stringify(data),result=prepareTeamAwards(data);assert.deepEqual(result.teams.map(t=>t.weekendPoints),[100,100]);assert.deepEqual(result.teams.map(t=>t.bonusPoints),[5,5]);assert.equal(result.playerBonuses.length,3);assert.equal(JSON.stringify(data),before);assert.deepEqual(prepareTeamAwards(data),result);});
 it('recalculates winners from corrected points without retaining the old winner',()=>{const data=input();data.publishedPlayers[0].total=61;const result=prepareTeamAwards(data);assert.deepEqual(result.playerBonuses.map(p=>p.id),['sam','alex']);assert.equal(result.teams[1].bonusPoints,0);});
 it('blocks mismatched membership scope, duplicate memberships and missing published members',()=>{for(const change of [d=>d.snapshot.membershipBasis='live',d=>d.snapshot.nextEventId='other',d=>d.snapshot.teams[1].memberIds=['sam'],d=>d.publishedPlayers.splice(0,1)]){const d=input();change(d);assert.throws(()=>prepareTeamAwards(d));}});
});
