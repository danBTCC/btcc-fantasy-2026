'use strict';
function localProject(env=process.env){const id=env.BTCC_2027_EMULATOR_PROJECT||'demo-btcc-2027';if(id!=='demo-btcc-2027'&&!/^demo-btcc-2027-review-[a-z0-9-]{1,30}$/.test(id))throw Error('Only the main demo project or a separate demo-btcc-2027-review-* project is allowed.');return id;}
function authHost(projectId){return localProject({BTCC_2027_EMULATOR_PROJECT:projectId})==='demo-btcc-2027'?'127.0.0.1:9099':'127.0.0.1:9101';}
function runtimeSource(source,projectId){localProject({BTCC_2027_EMULATOR_PROJECT:projectId});return source.replaceAll('demo-btcc-2027',projectId).replace('http://127.0.0.1:9099','http://'+authHost(projectId));}
function testBanner(projectId){localProject({BTCC_2027_EMULATOR_PROJECT:projectId});return `<aside role="note" style="padding:12px 20px;background:#d7ff3f;color:#111;font:600 14px/1.5 system-ui;text-align:center">ISOLATED ENGINE TEST · Fictional drivers, results and championship points · Separate from your main local site and all live data</aside>`;}
module.exports={localProject,authHost,runtimeSource,testBanner};
