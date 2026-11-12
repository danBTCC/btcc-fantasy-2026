(function () {
  'use strict';
  const palettes={lime:{name:'Lime / charcoal',color:'#c9f552'},amber:{name:'Amber / charcoal',color:'#ffbe55'},red:{name:'Red / graphite',color:'#ff777e'}};
  const key='btcc:2027:theme-preview:v1';
  let current='lime';
  try{const stored=localStorage.getItem(key);if(palettes[stored])current=stored;}catch{/* Default theme remains usable. */}
  const requested=new URLSearchParams(location.search).get('theme');if(palettes[requested]){current=requested;try{localStorage.setItem(key,current);}catch{/* In-memory preview only. */}}
  function apply(name,persist){
    if(!palettes[name])return;
    current=name;document.documentElement.dataset.theme=name;
    if(persist){
      try{localStorage.setItem(key,name);}catch{/* Theme still applies to the current page. */}
      const url=new URL(location.href);if(url.searchParams.has('theme')){url.searchParams.set('theme',name);history.replaceState(null,'',url);}
    }
    document.querySelectorAll('[data-theme-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeChoice===name)));
    const status=document.getElementById('theme-preview-status');if(status)status.textContent=`${palettes[name].name} theme preview selected.`;
  }
  apply(current,false);
  function mount(){
    if(document.getElementById('theme-preview-bar'))return;
    const bar=document.createElement('div');bar.id='theme-preview-bar';bar.className='theme-preview-bar';
    const controls=document.createElement('div');controls.className='theme-preview-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label','Compare preview colour themes');
    const label=document.createElement('span');label.className='theme-preview-label';label.textContent='COLOUR EXPLORATION';controls.append(label);
    for(const [id,palette] of Object.entries(palettes)){
      const button=document.createElement('button');button.type='button';button.dataset.themeChoice=id;
      const dot=document.createElement('span');dot.className='theme-dot';dot.style.background=palette.color;dot.setAttribute('aria-hidden','true');button.append(dot,document.createTextNode(palette.name));button.addEventListener('click',()=>apply(id,true));controls.append(button);
    }
    const link=document.createElement('a');link.href='themes.html';link.textContent='Compare side by side ↗';
    const status=document.createElement('span');status.id='theme-preview-status';status.className='theme-preview-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    bar.append(controls,link,status);const note=document.querySelector('.preview-note');if(note)note.after(bar);else document.body.prepend(bar);apply(current,false);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
  window.addEventListener('storage',event=>{if(event.key===key)apply(palettes[event.newValue]?event.newValue:'lime',false);});
})();
