const {hash}=require('./2027-checking-pack'),{validate}=require('./2027-results-service'),{prepare}=require('./2027-publication-service');
function draftFrom(snapshot,results,sources){
 const fail=m=>{const e=new Error(m);e.status=400;throw e;};if(!Array.isArray(results)||results.length!==snapshot.activeDriverCount)fail('Results must cover the frozen roster.');const map=new Map();for(const row of results){if(!row||Object.keys(row).sort().join(',')!=='id,r2p,races'||map.has(row.id))fail('Unexpected or duplicate driver result fields.');map.set(row.id,row);}
 if(snapshot.drivers.some(d=>!map.has(d.id)))fail('Results do not match the frozen driver identities.');
 return {id:snapshot.eventId,frozenGridSize:snapshot.activeDriverCount,frozenCategoryDriverIds:snapshot.categoryDriverIds,frozenCategoryFieldSizes:snapshot.categoryFieldSizes,players:snapshot.players.map(p=>({id:p.id,name:p.name,picks:snapshot.entries.find(e=>e.playerId===p.id)?.ids||[]})),sources,drivers:snapshot.drivers.map(d=>({id:d.id,name:d.name,categories:d.categories,r2p:map.get(d.id).r2p,races:map.get(d.id).races}))};
}
function createFrozenResultsService({db,now=()=>Date.now()}){return async(identity,payload)=>{
 const fail=(status,message)=>{const e=new Error(message);e.status=status;throw e;};if(!identity?.uid||identity.admin!==true)fail(403,'Administrator access is required.');
 if(payload!==undefined){const keys=payload?.action==='save-draft'?['action','revision','results','sources']:['review','publish'].includes(payload?.action)?['action','revision','reviewToken']:[];if(!keys.length||Object.keys(payload).some(k=>!keys.includes(k))||!Number.isInteger(payload.revision)||payload.revision<0)fail(400,'Invalid frozen result request.');}
 return db.runTransaction(async tx=>{
 const [snapshotDoc,packDoc,rankingDoc,draftDoc,pubDoc]=await Promise.all(['example_cutoff_snapshots','example_frozen_calculation_inputs','example_frozen_ranking_inputs','example_frozen_result_drafts','example_frozen_result_publications'].map(c=>tx.get(db.doc('seasons/2027/'+c+'/rehearsal'))));
 if(!snapshotDoc.exists||!packDoc.exists||!rankingDoc.exists)fail(409,'Frozen rehearsal inputs are required.');const snapshot=snapshotDoc.data(),pack=packDoc.data(),ranking=rankingDoc.data();if(snapshot.fictional!==true||snapshot.eventId!=='example-cutoff-rehearsal'||pack.snapshotFingerprint!==snapshot.sourceFingerprint||ranking.snapshotFingerprint!==snapshot.sourceFingerprint)fail(409,'Frozen result inputs do not match.');
 const record=draftDoc.exists?draftDoc.data():{revision:0,results:pack.results,sources:['','','',''],snapshotFingerprint:snapshot.sourceFingerprint},publication=pubDoc.exists?pubDoc.data():null;
 if(record.snapshotFingerprint!==snapshot.sourceFingerprint)fail(409,'Saved draft is bound to another cutoff snapshot.');
 if(payload===undefined)return {record,draft:draftFrom(snapshot,record.results,record.sources),publication:publication?{revision:publication.revision,publishedAt:publication.publishedAt}:null};
 if(payload.revision!==record.revision)fail(409,'The saved frozen draft changed. Reload before editing or publishing.');
 if(payload.action==='save-draft'){
  const draft=draftFrom(snapshot,payload.results,payload.sources);validate(draft,draftFrom(snapshot,pack.results,record.sources));
  const saved={revision:record.revision+1,results:payload.results,sources:payload.sources,snapshotFingerprint:snapshot.sourceFingerprint,savedAt:new Date(now()).toISOString(),savedBy:identity.uid};
  tx.create(db.doc('seasons/2027/example_frozen_result_drafts/rehearsal/revisions/revision_'+saved.revision),saved);tx.set(db.doc('seasons/2027/example_frozen_result_drafts/rehearsal'),saved);return {record:saved,draft};
 }
 if(!draftDoc.exists)fail(409,'Save the frozen results draft before review.');const draft=draftFrom(snapshot,record.results,record.sources),checked=prepare({draft},draftFrom(snapshot,pack.results,record.sources)),reviewToken=hash({record,snapshotFingerprint:snapshot.sourceFingerprint}),alreadyPublished=publication?.reviewToken===reviewToken;
 if(payload.action==='review')return {revision:record.revision,reviewToken,errors:checked.errors,warnings:checked.warnings,players:checked.results?.overall.players||[],alreadyPublished};
 if(payload.reviewToken!==reviewToken)fail(409,'Frozen publication review changed. Review again.');if(checked.errors.length)fail(400,checked.errors.join(' '));
 const deadline=Date.parse(ranking.nextCutoffAt);if(!Number.isFinite(deadline)||now()>=deadline)fail(409,'The next-event cutoff has passed. This rehearsal publication is locked.');
 if(alreadyPublished)return {publication:{revision:publication.revision,publishedAt:publication.publishedAt},alreadyPublished:true};
 const historyRef=db.doc('seasons/2027/example_frozen_result_publications/rehearsal/revisions/revision_'+record.revision);if((await tx.get(historyRef)).exists)fail(409,'That frozen publication version already exists. Save a new draft revision.');
 const published={schemaVersion:1,fictional:true,eventId:snapshot.eventId,snapshotFingerprint:snapshot.sourceFingerprint,revision:record.revision,reviewToken,results:record.results,sources:record.sources,scores:checked.results,publishedAt:new Date(now()).toISOString(),publishedBy:identity.uid};tx.create(historyRef,published);tx.set(db.doc('seasons/2027/example_frozen_result_publications/rehearsal'),published);return {publication:{revision:published.revision,publishedAt:published.publishedAt},alreadyPublished:false};
 });
};}
module.exports={draftFrom,createFrozenResultsService};
