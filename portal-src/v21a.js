/* ═══════════ v21a: one way of finding prospects.
   Find More Prospects and the campaign's Find Your Prospects share the same search, the same drill-downs and the same New labels.
   Fixes: cards vanishing (a toggle hid every card because the card markup never carried its class), the search panel sitting off to one side. ═══════════ */

/* ── 1. the drill-downs a new business director actually uses ── */
function fmNewSet21(){try{const F=fm20();const b=F.batches[0];return b&&Date.now()-new Date(b.at)<14*864e5?new Set(b.names):new Set()}catch(e){return new Set()}}
function newsL21(p){try{return newsOf18(p)||[]}catch(e){return []}}
function dAgo21(d){const t=new Date(String(d||'').length<=7?String(d)+'-15':d);return isNaN(t)?999:(Date.now()-t)/864e5}
function lead21(p){return newsL21(p).some(n=>(n.type==='leadership'||/appoint|joins as|named (new )?(cmo|chief marketing|marketing director)|new (cmo|chief marketing officer|marketing director)/i.test(n.text||''))&&dAgo21(n.date)<=365)}
function inNews21(p){return newsL21(p).some(n=>dAgo21(n.date)<=45)}
function know21(p){const X=S.liX20;if(!X||!X.hits)return 0;const k=norm(p.name);return X.hits.filter(h=>norm(h.org||'')===k).length}
function md21(p){try{return int2Of(p.name)||{}}catch(e){return {}}}
function isNew21(p){return fmNewSet21().has(p.name)||(typeof pfNew20==='function'&&pfNew20(p))}
const FMF21=[
  ['fit','Best Fit','Ranked by how well each brand fits what you do.',null],
  ['new','Just Found','The newest brands Plato found for you, none you have seen before.',isNew21],
  ['review','In Review Now','Their agency account is up for grabs. Get in before the shortlist closes.',p=>{const m=move21(p);return !!(m&&m.k==='review')}],
  ['pitch','Likely To Pitch','The signals point to an agency review in the next 12 months.',p=>{try{return pitch18(p).lvl==='high'}catch(e){return false}}],
  ['leader','New Marketing Leader','A new CMO or marketing director in the last year. New leaders often review their agencies.',lead21],
  ['rising','Spend Rising','UK media spend up 10% or more on last year. More budget, more need.',p=>(md21(p).tr||0)>=.1],
  ['big','£1m+ Media Spend','Spending over £1m a year on UK media, from Nielsen.',p=>(md21(p).uk||0)>=1e6],
  ['moves','Just Moved Agency','Appointed a new agency recently. Too soon to pitch, the right time to plant a seed.',p=>{const m=move21(p);return !!(m&&m.k==='moved')}],
  ['news','In The News','Something happened in the last six weeks. A natural reason to get in touch.',inNews21],
  ['know','You Know Someone','Someone in your LinkedIn network works there. Start warm.',p=>know21(p)>0],
  ['az','A To Z','Every brand, alphabetically.',null]];
function fmF21(k){return FMF21.find(f=>f[0]===k)||FMF21[0]}
function fmChips21(list,cur,fn){const cnt=f=>f[3]?list.filter(p=>{try{return f[3](p)}catch(e){return false}}).length:list.length;
  return '<div class="fmc21" role="tablist">'+FMF21.map(f=>{const n=cnt(f);return '<button class="'+(cur===f[0]?'on':'')+(f[3]&&!n?' zero':'')+'" onclick="'+fn.replace('$',"'"+f[0]+"'")+'" title="'+esc(f[2])+'">'+(f[0]==='new'?ico('sparkle'):'')+'<span>'+esc(f[1])+'</span>'+(f[0]!=='fit'&&f[0]!=='az'?'<em>'+n+'</em>':'')+'</button>'}).join('')+'</div>'}
function fmSortL21(k,L){const fs=p=>((fitF20(p)||{}).s||0);if(k==='az')return L.sort((a,b)=>a.name.localeCompare(b.name));if(k==='big'||k==='rising')return L.sort((a,b)=>(md21(b).uk||0)-(md21(a).uk||0));const nw=fmNewSet21();return L.sort((a,b)=>(nw.has(b.name)?1:0)-(nw.has(a.name)?1:0)||fs(b)-fs(a))}

/* ── 2. Find More Prospects: the new chips, a clear way to the new ones, New on every new tile ── */
FM_SORT20.length=0;FMF21.forEach(f=>FM_SORT20.push([f[0],f[1]]));
VIEWS.find20=(function(f){return function(){const F=fm20();if(!fmF21(F.sort)||!FMF21.some(x=>x[0]===F.sort))F.sort='fit';let h=String(f.apply(this,arguments));
  try{h=h.replace(/<div class="fm20-sort">[\s\S]*?<\/div>/,fmChips21(fmAll20(),F.sort,"fm20().sort=$;save();go('find20',null,true)"));
    if(F.last&&F.last.n)h=h.replace('<button class="btn btn-primary btn-sm" onclick="addManyToCamp20(','<button class="btn btn-primary btn-sm" onclick="fmShowNew21()">'+ico('eye')+'Show Me The New Ones</button><button class="btn btn-line btn-sm" onclick="addManyToCamp20(').replace('Add them to a campaign</button>','Add Them To A Campaign</button>').replace(/<button class="btn btn-line btn-sm" onclick="fm20\(\).sort=\\?'pitch\\?'[^"]*">[\s\S]*?<\/button>/,'');
    h=h.replace('<div class="fm20-msg ','<div id="fm21msg" class="fm20-msg ')}catch(e){console.error(e)}return h}})(VIEWS.find20);
function fmShowNew21(){const F=fm20();F.sort='new';save();go('find20',null,true);setTimeout(()=>{const r=$('#fm20res');if(r)r.scrollIntoView({behavior:'smooth',block:'start'})},80)}
fmList20=(function(f){return function(){const F=fm20();const k=F.sort||'fit';if(k==='fit')return f.apply(this,arguments);const fl=fmF21(k);
  let L=k==='new'?fmAll20(true).filter(isNew21):fmAll20();if(fl[3]&&k!=='new')L=L.filter(p=>{try{return fl[3](p)}catch(e){return false}});L=fmSortL21(k,L);
  const head='<div class="fmh21"><b>'+esc(fl[1])+'</b><span>'+esc(fl[2])+'</span>'+(k!=='fit'?'<button class="btn btn-ghost btn-sm" onclick="fm20().sort=\'fit\';save();go(\'find20\',null,true)">'+ico('x')+'Clear</button>':'')+'</div>';
  if(!L.length)return head+'<div class="fm20-empty sm"><p>'+(k==='know'&&!S.liX20?'Upload your LinkedIn connections in Engagement &amp; Intent and Plato shows you who you already know at each brand.':'None of the brands found so far fit this yet. Press <b>Find more prospects</b> and Plato will look again.')+'</p></div>';
  return head+'<div class="pb-g fm20-grid">'+L.map(fmCard20).join('')+'</div>'}})(fmList20);
fmCount20=(function(f){return function(){const F=fm20();const k=F.sort||'fit';if(k==='fit'||k==='az')return f.apply(this,arguments);return ''}})(fmCount20);
/* a card with no fit score used to come back empty, so a batch could show its heading and nothing under it */
fmCard20=(function(f){return function(p){let h='';try{h=f.apply(this,arguments)}catch(e){}if(!h)try{h=fmMini20(p,false)}catch(e){}return h}})(fmCard20);
/* New on the tile itself, and the classes the toggles rely on (the old pattern never matched, which hid every card) */
card18=(function(f){return function(x,on){let h=String(f.apply(this,arguments));try{const p=x.p;const n=isNew21(p),m=pfMedia20(p);
  h=h.replace(/^(\s*<\w+[^>]*?class=")pb(["\s])/,'$1pb'+(m?' m20':'')+(n?' n20 nw21':'')+'$2').replace(/<span class="nw20">[\s\S]*?<\/span>/g,'');
  if(n)h=h.replace(/(<div class="pb-cov[^"]*"[^>]*>)/,'$1<span class="nw21-b">'+ico('sparkle')+'New</span>')}catch(e){}return h}})(card18);

/* ── 3. Find Your Prospects inside a campaign works the same way ── */
let CF21='fit',CF21_SHOW=0,FM_STAY21=0;
go=(function(f){return function(k){if(FM_STAY21&&k==='find20')arguments[0]='prospects';const r=f.apply(this,arguments);try{const v=$('#view');if(v&&VIEW!=='prospects')v.classList.remove('pft21-media','pft21-new')}catch(e){}return r}})(go);
function campPool21(){return [...document.querySelectorAll('#view .pb-g .pb[data-n]')].map(el=>fmP20(el.dataset.n)||PROSPECTS.find(p=>p.name===el.dataset.n)).filter(Boolean)}
pfBar20=function(){return '<div id="cf21">'+fmChips21([],CF21,'cfSet21($)')+'</div>'};
function cfSet21(k){CF21=k;pfApply20()}
pfApply20=function(){const v=$('#view');if(v)v.classList.remove('pft21-media','pft21-new');const g=$('#view .pb-g');if(!g)return;const els=[...g.querySelectorAll('.pb[data-n]')];
  const P=els.map(el=>fmP20(el.dataset.n)||PROSPECTS.find(p=>p.name===el.dataset.n)||{name:el.dataset.n});const box=$('#cf21');if(box)box.innerHTML=fmChips21(P.filter(p=>p.sector),CF21,'cfSet21($)');
  const fl=fmF21(CF21);let vis=0;els.forEach((el,i)=>{let ok=true;try{ok=!fl[3]||!!fl[3](P[i])}catch(e){ok=false}el.style.display=ok?'':'none';if(ok)vis++});
  if(CF21==='az')els.slice().sort((a,b)=>a.dataset.n.localeCompare(b.dataset.n)).forEach(el=>g.appendChild(el));else if(CF21==='new')els.filter((el,i)=>isNew21(P[i])).reverse().forEach(el=>g.prepend(el));
  let hd=$('#cf21h');if(CF21!=='fit'&&CF21!=='az'){if(!hd){g.insertAdjacentHTML('beforebegin','<div class="fmh21" id="cf21h"></div>');hd=$('#cf21h')}hd.innerHTML='<b>'+esc(fl[1])+'</b><span>'+esc(fl[2])+'</span><button class="btn btn-ghost btn-sm" onclick="cfSet21(\'fit\')">'+ico('x')+'Clear</button>'}else if(hd)hd.remove();
  const e=$('#pf20e');if(e){e.hidden=vis>0;e.textContent=CF21==='know'&&!S.liX20?'Upload your LinkedIn connections in Engagement & Intent and Plato shows you who you already know at each brand.':'None of the brands on this list fit this yet. Press Find more prospects and Plato will look for more.'}};
VIEWS.prospects=(function(f){return function(){let h=String(f.apply(this,arguments));h=h.replace(/onclick="findNow\(\)"/g,'onclick="campFind21()"');
  const F=S.fm20;if(CF21_SHOW&&F&&F.last){const i=h.indexOf('<div id="cf21">');const m='<div class="fm20-msg '+(F.last.n?'ok':'none')+' cf21-msg"><span class="fm20-mi">'+ico(F.last.n?'sparkle':'bell')+'</span><div class="grow"><b>'+esc(F.last.t)+'</b><small>'+esc(F.last.n?'They are on your list now, marked New. Tick the ones you want in this campaign.':F.last.s||'')+'</small></div>'+(F.last.n?'<button class="btn btn-primary btn-sm" onclick="cfSet21(\'new\')">'+ico('eye')+'Show Me The New Ones</button>':'')+'<button class="icon-btn" onclick="CF21_SHOW=0;this.closest(\'.cf21-msg\').remove()" aria-label="Dismiss">'+ico('x')+'</button></div>';if(i>-1)h=h.slice(0,i)+m+h.slice(i)}
  return h}})(VIEWS.prospects);
async function campFind21(){const c=curCamp();const F=fm20();const secs=campSecs(c);if(secs.length)F.prefs.secs=secs.slice();F.prefs.geo=(typeof PK19!=='undefined'&&PK19.geo)||'uk';try{const t=types19();if(t.length)F.prefs.types=t.slice()}catch(e){}save();
  FM_STAY21=1;try{await fmGo20()}finally{FM_STAY21=0}CF21_SHOW=1;CF21=F.last&&F.last.n?'new':'fit';go('prospects',null,true)}
