'use strict';
// Award an explicitly reviewed set of winners; winner-selection policy is separate.
function awardTeams({eventId,nextEventId,teams,winnerIds}){
 const check=(condition,message)=>{if(!condition)throw Error(message);};
 check(typeof eventId==='string'&&typeof nextEventId==='string'&&eventId!==nextEventId,'Source and target events must be distinct.');
 check(Array.isArray(teams)&&teams.length>0&&Array.isArray(winnerIds)&&winnerIds.length>0&&new Set(winnerIds).size===winnerIds.length,'Reviewed winning teams are required.');
 const ids=new Set(),members=new Set();for(const team of teams){check(typeof team.id==='string'&&!ids.has(team.id)&&Array.isArray(team.memberIds)&&team.memberIds.length>0,'Invalid team snapshot.');ids.add(team.id);for(const id of team.memberIds){check(typeof id==='string'&&!members.has(id),'A player may belong to only one team in this event snapshot.');members.add(id);}}
 check(winnerIds.every(id=>ids.has(id)),'Winning team is missing from the membership snapshot.');
 const winners=new Set(winnerIds);return {eventId,nextEventId,teams:teams.map(team=>({...team,memberIds:[...team.memberIds],winner:winners.has(team.id),bonusPoints:winners.has(team.id)?5:0})),playerBonuses:teams.filter(t=>winners.has(t.id)).flatMap(team=>team.memberIds.map(id=>({id,teamId:team.id,targetEventId:nextEventId,amountPence:5})))};
}
function prepareTeamAwards({snapshot,publishedPlayers,eventId,nextEventId}){
 const check=(condition,message)=>{if(!condition)throw Error(message);};
 check(snapshot?.version===1&&snapshot.eventId===eventId&&snapshot.nextEventId===nextEventId&&snapshot.membershipBasis==='submission-cutoff','Team membership snapshot does not match this event/cutoff.');
 const scores=new Map();for(const player of publishedPlayers){check(typeof player.id==='string'&&!scores.has(player.id)&&Number.isSafeInteger(player.total)&&player.total>=0,'Invalid published team-member score.');scores.set(player.id,player);}
 // Validate membership before aggregating, so duplicated players cannot affect winners.
 awardTeams({eventId,nextEventId,teams:snapshot.teams,winnerIds:[snapshot.teams?.[0]?.id]});
 const teams=snapshot.teams.map(team=>{const members=team.memberIds.map(id=>{check(scores.has(id),'A frozen team member is missing from published results.');return {id,name:scores.get(id).name,points:scores.get(id).total};});return {...team,members,weekendPoints:members.reduce((sum,p)=>sum+p.points,0)};});
 const best=Math.max(...teams.map(t=>t.weekendPoints)),result=awardTeams({eventId,nextEventId,teams,winnerIds:teams.filter(t=>t.weekendPoints===best).map(t=>t.id)});
 result.teams.sort((a,b)=>b.weekendPoints-a.weekendPoints||a.id.localeCompare(b.id));return result;
}
module.exports={awardTeams,prepareTeamAwards};
