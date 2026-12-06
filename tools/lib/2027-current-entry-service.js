const config=require('../../data/seasons/2027.json'),{isLocalExample}=require('./2027-account-policy');
function createCurrentEntryService({db,now=()=>Date.now(),legacyEntry,preparedEntry}){return async uid=>{
 const fail=(status,message)=>{const e=new Error(message);e.status=status;throw e;};if(typeof uid!=='string'||!uid||uid.includes('/'))fail(401,'Sign in required.');
 const [playerDoc,pointerDoc]=await Promise.all([db.doc('seasons/2027/players/'+uid).get(),db.doc('seasons/2027/runtime/current_event').get()]),player=playerDoc.exists?playerDoc.data():null,pointer=pointerDoc.exists?pointerDoc.data():null;
 if(!player||player.season!==2027||player.uid!==uid)fail(403,'Your 2027 account is not enrolled.');
 if(isLocalExample(uid,player)){const entry=await legacyEntry(uid);return {...entry,scope:'local-entry-example',entryApi:'/api/2027/event1-entry',garageUrl:'selection.html?backend=emulator&event=1'};}
 const waiting=(scope,message)=>({scope,message,context:null,entry:null,event:null,open:false,locked:false,garageUrl:'selection.html?backend=emulator',serverNow:new Date(now()).toISOString()});
 if(player.enrolmentStatus!=='confirmed'||player.active===false)return waiting('waiting-enrolment','Your 2027 participation is awaiting confirmation. No calendar entry is open for you yet.');
 if(!pointer)return waiting('waiting-calendar','No prepared calendar event is open yet. The organiser is confirming the timetable, drivers and players.');
 if(!config.events.some(e=>e.id===pointer.eventId))fail(409,'Current event reference is invalid. Administrator review is required.');
 try{const entry=await preparedEntry(uid,pointer.eventId);return {...entry,entryApi:'/api/2027/prepared-entry?eventId='+encodeURIComponent(pointer.eventId),garageUrl:'selection.html?backend=emulator&preparedEvent='+encodeURIComponent(pointer.eventId)};}catch(e){if(e.status===403)return waiting('waiting-event-enrolment','You are not enrolled for the current event. Contact the organiser to check your participation.');throw e;}
};}
module.exports={createCurrentEntryService};
