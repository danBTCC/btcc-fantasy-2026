(function(){
 'use strict';
 if(new URLSearchParams(location.search).get('backend')==='emulator')return;
 const $=id=>document.getElementById(id),data=window.BTCC2026DriverValues||[],key='btcc:2027:driver-grid-reference:v1';
 const normal=name=>name.trim().toLowerCase().replace(/[’']/g,'').replace(/[-\s]+/g,' '),find=name=>data.find(row=>normal(row.name)===normal(name));
 const money=pence=>`£${(pence/100).toFixed(2)}`,make=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el;};
 let grid=[];try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))grid=saved.filter(row=>row&&typeof row.name==='string'&&row.name.trim()).map(row=>({name:row.name.slice(0,100),openingPricePence:null}));}catch{}
 for(const row of data){const option=document.createElement('option');option.value=row.name;$('driver-reference-names').append(option);}
 function reference(name){const row=find(name);return row?`2026 · Lowest ${money(row.lowestPence)} · Highest ${money(row.highestPence)} · Average ${money(row.averagePence)}`:'No matching 2026 reference. You can still add this driver with their 2027 price unset.';}
 function preview(){$('driver-value-reference').textContent=$('driver-reference-name').value.trim()?reference($('driver-reference-name').value):'Enter a name to see their 2026 value reference.';}
 function draw(){
  $('driver-grid-draft').replaceChildren();
  for(const [index,row] of grid.entries()){const li=make('li',''),name=make('strong',row.name),stats=make('p',reference(row.name)),price=make('p','2027 price: Not set'),remove=make('button',`Remove ${row.name}`);remove.type='button';remove.addEventListener('click',()=>{grid.splice(index,1);save();});li.append(name,stats,price,remove);$('driver-grid-draft').append(li);}
  $('driver-grid-summary').textContent=`${grid.length} drivers · Target base-value pool ${money(grid.length*190)} at approximately £1.90 each. Elite premiums excluded. No individual prices assigned.`;
 }
 function save(){try{localStorage.setItem(key,JSON.stringify(grid));$('driver-grid-message').textContent='Local grid draft saved.';}catch{$('driver-grid-message').textContent='Browser storage unavailable. Draft remains on this page only.';}draw();}
 $('driver-reference-name').addEventListener('input',preview);
 $('driver-reference-form').addEventListener('submit',event=>{event.preventDefault();if($('admin-role').value!=='admin')return;const name=$('driver-reference-name').value.trim();if(!name)return;if(grid.some(row=>normal(row.name)===normal(name))){$('driver-grid-message').textContent='This driver is already in the local grid draft.';return;}grid.push({name:find(name)?.name||name,openingPricePence:null});save();$('driver-reference-name').value='';preview();});
 preview();draw();
})();
