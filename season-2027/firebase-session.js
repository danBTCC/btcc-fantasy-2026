(function () {
  'use strict';
  function createSession(auth,db,{persistence='session'}={}){
    return {
      signIn:async(email,password)=>{await auth.setPersistence(persistence);return auth.signInWithEmailAndPassword(email.trim(),password);},
      signOut:()=>auth.signOut(),
      getIdToken:()=>auth.currentUser?auth.currentUser.getIdToken():Promise.reject(new Error('Sign in required.')),
      subscribe(callback){
        let revision=0,closed=false;
        const stop=auth.onAuthStateChanged(async user=>{
          const current=++revision;
          if(!user){callback({status:'signed-out',user:null,player:null,season:null});return;}
          callback({status:'loading-player',user:{uid:user.uid,name:user.displayName||'League player'},player:null,season:null});
          try{
            const [season,player,token]=await Promise.all([
              db.collection('seasons').doc('2027').get(),
              db.collection('seasons').doc('2027').collection('players').doc(user.uid).get(),
              user.getIdTokenResult(),
            ]);
            if(closed||current!==revision)return;
            callback({status:!season.exists?'season-unavailable':!player.exists?'not-enrolled':'ready',user:{uid:user.uid,name:user.displayName||'League player',email:user.email||'',admin:token.claims.admin===true},season:season.exists?season.data():null,player:player.exists?player.data():null});
          }catch(error){if(!closed&&current===revision)callback({status:'load-error',user:{uid:user.uid,name:user.displayName||'League player'},player:null,season:null,errorCode:error.code||'unknown'});}
        },()=>{if(!closed)callback({status:'auth-error',user:null,player:null,season:null});});
        return ()=>{closed=true;revision++;stop();};
      },
    };
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={createSession};else window.BTCCFirebaseSession={createSession};
})();
