(function () {
  'use strict';
  const $=id=>document.getElementById(id), articles=window.BTCCNewsExample||[], storageKey='btcc:2027:news-example-reactions:v1';
  const reactions=[['like','👍','Like'],['love','❤️','Love'],['funny','😂','Funny'],['wow','😮','Wow']];
  const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el;};
  let selected={},active=null,lastFocus=null;
  try{const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))for(const article of articles)if(reactions.some(([key])=>key===saved[article.id]))selected[article.id]=saved[article.id];}catch{/* Reactions remain usable for this session. */}
  function renderReactions(){
    $('reaction-buttons').replaceChildren();
    for(const [key,emoji,label] of reactions){const on=selected[active.id]===key,button=make('button',`${emoji} ${on?1:0}`);button.type='button';button.dataset.reaction=key;button.setAttribute('aria-pressed',String(on));button.setAttribute('aria-label',`${label} this example update`);button.addEventListener('click',()=>{if(selected[active.id]===key)delete selected[active.id];else selected[active.id]=key;try{localStorage.setItem(storageKey,JSON.stringify(selected));$('reaction-status').textContent='Example reaction saved in this browser.';}catch{$('reaction-status').textContent='Browser storage unavailable. Reaction is only kept for this session.';}renderReactions();$('reaction-buttons').querySelector(`[data-reaction="${key}"]`).focus();});$('reaction-buttons').append(button);}
  }
  function open(article){active=article;lastFocus=document.activeElement;$('article-meta').textContent=`${article.category} · ${article.label}`;$('article-title').textContent=article.title;$('article-body').replaceChildren(...article.paragraphs.map(text=>make('p',text)));$('article-link').href=article.link.href;$('article-link').textContent=`${article.link.label} →`;$('reaction-status').textContent='';renderReactions();$('news-article').showModal();document.body.classList.add('article-open');}
  function render(){
    const term=$('news-search').value.trim().toLowerCase(),category=$('news-category').value;
    const shown=articles.filter(article=>(category==='all'||article.category===category)&&[article.title,article.excerpt,...article.paragraphs].join(' ').toLowerCase().includes(term));
    $('news-featured').replaceChildren();$('news-list').replaceChildren();$('news-empty').hidden=shown.length>0;$('news-status').textContent=`${shown.length} of ${articles.length} example updates`;
    for(const article of shown){const card=make('article',null,`news-card${article.pinned?' featured':''}`);card.append(make('p',`${article.pinned?'PINNED · ':''}${article.category} · ${article.label}`,'eyebrow'),make('h2',article.title),make('p',article.excerpt));const button=make('button','Read update →');button.type='button';button.dataset.article=article.id;button.setAttribute('aria-label',`Read ${article.title}`);button.addEventListener('click',()=>open(article));card.append(button);$(article.pinned?'news-featured':'news-list').append(card);}
  }
  $('news-search').addEventListener('input',render);$('news-category').addEventListener('change',render);$('article-close').addEventListener('click',()=>$('news-article').close());$('news-article').addEventListener('close',()=>{document.body.classList.remove('article-open');lastFocus?.focus();});render();
  const requested=new URLSearchParams(location.search).get('article');
  const article=articles.find(item=>item.id===requested);if(article)open(article);
})();
