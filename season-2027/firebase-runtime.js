(function () {
  'use strict';
  if(new URLSearchParams(location.search).get('backend')!=='emulator')return;
  const ready=new Promise((resolve,reject)=>{
    if(!['127.0.0.1','localhost'].includes(location.hostname)){reject(new Error('The emulator connection is only available on localhost.'));return;}
    async function load(src){await new Promise((done,fail)=>{const script=document.createElement('script');script.src=src;script.onload=done;script.onerror=()=>fail(new Error('Firebase client files could not load.'));document.head.append(script);});}
    (async()=>{
      for(const file of ['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js'])await load(`vendor/${file}`);
      const app=window.firebase.initializeApp({projectId:'demo-btcc-2027',apiKey:'local-emulator-only',authDomain:'demo-btcc-2027.firebaseapp.com'},'btcc-2027-emulator');
      const auth=app.auth(),db=app.firestore();
      auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:false});db.useEmulator('127.0.0.1',8085);
      resolve({session:window.BTCCFirebaseSession.createSession(auth,db),mode:'emulator'});
    })().catch(reject);
  });
  window.BTCC2027Connection=ready;
})();
