const exampleIds=new Set(['example-returning-player','example-results-admin']);
function isLocalExample(id,data={}){return exampleIds.has(id)||data.localTestAccount===true||data.fictional===true||data.customClaims?.localTestAccount===true;}
module.exports={isLocalExample};
