
/* ═══════════ v19d: where brands really are, markets the admin allows, a fuller word from Nora, image-search covers, tooltips that stay on screen ═══════════ */

/* ── 1. geography: keep the country the data gives us, never assume the UK ── */
(function(){const f=intelNorm;intelNorm=function(r){const o=f.apply(this,arguments);o.country=String(r.country||'').trim();o.cover=String(r.cover||'').trim();return o}})();
try{if(INTEL&&INTEL.rows&&INTEL.rows.length){/* rows already read: nothing to redo, the next load uses the new reader */}}catch(e){}
(function(){const f=intelAttach;intelAttach=function(){const r=f.apply(this,arguments);try{PROSPECTS.forEach(p=>{if(!p.intelOnly)return;const c=p.intel&&p.intel.country;if(c){p.country=c;p.city=c}else if(p.city==='UK')p.city=''})}catch(e){}return r}})();
function extSrc19(p){return !!(p&&(p.intelOnly||p.amp||p.source==='amplify'||p.found))}
const GEOQ19=new Set();let GEOT19=0,GEOB19=0,GEOBUSY19=false;
geo19=function(p){if(!p)return 'uk';if(p.geo)return p.geo;
  const c=(p.intel&&p.intel.country)||p.country;if(c){const g=geoOfCountry19(c);if(g)return g}
  if(/\(sample\)\s*$/i.test(p.name||''))return 'uk';
  if(!extSrc19(p))return 'uk';
  if(p.found&&S&&S.foundPros){const f=S.foundPros.find(x=>x.geo&&norm(x.name)===norm(p.name));if(f){if(f.country)p.country=f.country;return f.geo}}
  const k=norm(p.name);const G=(S&&S.geo19)||{};if(G[k])return G[k].g;
  geoQueue19(p);return 'unk'};
function geoQueue19(p){if(DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;if(GEOB19>=12)return;GEOQ19.add(p.name);clearTimeout(GEOT19);GEOT19=setTimeout(geoRun19,900)}
async function geoRun19(){if(GEOBUSY19||!GEOQ19.size)return;GEOBUSY19=true;GEOB19++;
  const names=[...GEOQ19].slice(0,25);names.forEach(n=>GEOQ19.delete(n));
  try{const j=await api('discover',{method:'POST',body:{classify:names.map(n=>{const p=PROSPECTS.find(x=>x.name===n)||{};return{name:n,domain:DOMAINS[n]||p.domain||'',sub:p.sub||''}})}});
    S.geo19=S.geo19||{};let ch=0;(j.classified||[]).forEach(r=>{if(!r||!r.name)return;const g=geoOfCountry19(r.country)||'';if(!g)return;S.geo19[norm(r.name)]={g,c:r.country};const p=PROSPECTS.find(x=>norm(x.name)===norm(r.name));if(p){p.country=r.country;if(!p.city||p.city==='UK')p.city=r.country}ch++});
    if(ch){save();if(VIEW==='prospects'&&VIEW_ARG!=='people'){const el=$('#pk19L');const c=curCamp();if(el&&c&&!document.activeElement.closest('#pk19L'))go('prospects','brands',true)}}}
  catch(e){}GEOBUSY19=false;if(GEOQ19.size)GEOT19=setTimeout(geoRun19,1200)}
/* the place line on a card: the town for UK brands, the country for everyone else */
function place19(p){const g=geo19(p);const city=String(p.city||'').split(',')[0].trim();
  if(g==='uk')return city&&city!=='UK'?city:'UK';
  const G=(S&&S.geo19||{})[norm(p.name)];const c=p.country||(p.intel&&p.intel.country)||(G&&G.c)||'';
  if(g==='unk')return (typeof isLive==='function'&&isLive()&&!DEMO_MODE)?'Checking where they are':'Location not known';
  return c?(city&&norm(city)!==norm(c)?city+', '+c:c):(GEO19_L[g]||'Outside the UK')}

/* ── 2. the markets this login may look in, set by Scope & Lens in the admin page ── */
function mkAllowed19(){if(DEMO_MODE||!SESSION)return null;const m=SESSION.markets;return Array.isArray(m)&&m.length?m:null}
function mkOK19(k){const A=mkAllowed19();return !A||A.includes(k)}
okGeo19=function(p){const g=geo19(p);const A=mkAllowed19();if(A&&!A.includes(g))return false;return !PK19.geo||g===PK19.geo};
(function(){const f=geoCounts19;geoCounts19=function(c){const n=f(c);const A=mkAllowed19();if(A)Object.keys(n).forEach(k=>{if(!A.includes(k))delete n[k]});return n}})();
(function(){const f=marketsRow19;marketsRow19=function(c){if(PK19.geo&&!mkOK19(PK19.geo))PK19.geo='';let h=f(c);const A=mkAllowed19();
  if(A){h=h.replace(/<button class="[^"]*" (?:aria-pressed="[^"]*" )?onclick="geoSet19\('([a-z]+)'\)">[\s\S]*?<\/button>/g,(m,k)=>A.includes(k)?m:'')}
  const P=S.setup.profile;const pir=(P.piRegions||['uk']).filter(mkOK19);
  h=h.replace(/Pitch intelligence covers [^<]*/,'Pitch intelligence covers '+esc((pir.length?pir:['uk']).map(k=>GEO19_L[k]||k).join(', ')));
  return h}})();
async function meRefresh19(){if(DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;try{const j=await api('me');if(j&&j.user&&SESSION){const was=JSON.stringify(SESSION.markets||null);SESSION.markets=j.user.markets||null;SESSION.marketsOwn=!!j.user.marketsOwn;
  try{const ls=JSON.parse(localStorage.getItem('sl-session')||'null');if(ls){ls.markets=SESSION.markets;localStorage.setItem('sl-session',JSON.stringify(ls))}}catch(e){}
  if(was!==JSON.stringify(SESSION.markets||null)&&(VIEW==='prospects'||VIEW==='agency'))go(VIEW,VIEW_ARG,true)}}catch(e){}}
setTimeout(meRefresh19,2500);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')meRefresh19()});

/* admin: switch markets on and off for an agency, and for one person in it */
const MK19=[['uk','UK'],['eu','Europe'],['na','North America'],['apac','Asia Pacific'],['mea','Middle East and Africa'],['latam','Latin America']];
function mkChips19(cur,on,attr){const set=cur||MK19.map(x=>x[0]);return '<div class="mk19a">'+MK19.map(([k,l])=>'<button class="'+(set.includes(k)?'on':'')+'" '+attr+'="'+k+'" onclick="'+on+'">'+(set.includes(k)?'✓ ':'')+esc(l)+'</button>').join('')+'</div>'}
async function mkSet19(body,label){try{await api('users',{method:'POST',body:Object.assign({action:'markets'},body)});toast(label);VIEWS.admin_after()}catch(e){toast('Could not save that: '+esc(e.message||''))}}
function mkOrg19(btn,orgId){const box=btn.closest('.mk19a');const on=[...box.querySelectorAll('button')].filter(b=>b===btn?!b.classList.contains('on'):b.classList.contains('on')).map(b=>b.dataset.mk);
  if(!on.length){toast('Leave at least one market on');return}mkSet19({orgId,markets:on.length===MK19.length?null:on},'Markets saved for the whole agency')}
function mkUser19(btn,email){const box=btn.closest('.mk19a');const on=[...box.querySelectorAll('button')].filter(b=>b===btn?!b.classList.contains('on'):b.classList.contains('on')).map(b=>b.dataset.mk);
  if(!on.length){toast('Leave at least one market on');return}mkSet19({email,markets:on},'Markets saved for '+email)}
function mkUserReset19(email){mkSet19({email,markets:null},'They follow their agency again')}
(function(){const f=VIEWS.admin_after;VIEWS.admin_after=async function(){const r=await f.apply(this,arguments);try{if(!isLive())return r;const U=await api('users');const el=$('#adminBody');if(!el)return r;
  (U.orgs||[]).forEach(o=>{const og=[...el.querySelectorAll('.og')].find(x=>{const b=x.querySelector('.og-h b');return b&&b.textContent===o.name});if(!og)return;
    const h=og.querySelector('.og-h');h.insertAdjacentHTML('afterend','<div class="mk19-adm"><small>'+ico('target')+'Markets this agency can look in</small>'+mkChips19(o.markets,"mkOrg19(this,'"+esc(o.id)+"')",'data-mk')+'</div>');
    U.users.filter(u=>u.orgId===o.id&&u.status!=='removed').forEach(u=>{const row=[...og.querySelectorAll('.li')].find(x=>x.querySelector('.li-s')&&x.querySelector('.li-s').textContent.startsWith(u.email));if(!row)return;
      const own=Array.isArray(u.markets);row.insertAdjacentHTML('afterend','<details class="mk19-u"'+(own?' open':'')+'><summary>'+ico('target')+(own?'Own markets: '+esc(u.markets.map(k=>(MK19.find(x=>x[0]===k)||[,k])[1]).join(', ')):'Markets: same as the agency')+'</summary>'+mkChips19(own?u.markets:(o.markets||null),"mkUser19(this,'"+esc(u.email)+"')",'data-mk')+(own?'<button class="link small" onclick="mkUserReset19(\''+esc(u.email)+'\')">Follow the agency again</button>':'')+'</details>')})})}catch(e){}return r}})();

/* ── 3. what Nora actually found, in words ── */
(function(){const f=scan18Done;scan18Done=function(){try{const F=SC18;if(F&&!F.done&&F.fresh)PK19.found=F.fresh.map(x=>x.p.name)}catch(e){}return f.apply(this,arguments)}})();
function freshMsg19(c){const n=PK18.fresh;const names=PK19.found||[];const X=names.map(nm=>{const p=PROSPECTS.find(q=>q.name===nm);return p?fitP(p):null}).filter(Boolean);
  const secs=campSecs(c);const checked=PROSPECTS.filter(p=>secs.includes(p.sector)&&!isAgency18(p)).length;
  if(!X.length)return '<b>Nora found '+n+' brand'+(n===1?'':'s')+' that fit.</b> Sorted by fit. Add the best in one go, or go through them.';
  const strong=X.filter(x=>x.s>=80).length;const news=X.filter(x=>x.p.nt&&x.p.nt!=='none'&&monthsAgo(x.p.nd)<=3).length;const hot=X.filter(x=>{try{return pitch18(x.p).lvl==='high'}catch(e){return false}}).length;
  const bySec={};X.forEach(x=>bySec[x.p.sector]=(bySec[x.p.sector]||0)+1);const secTxt=Object.entries(bySec).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>v+' in '+secLabel(k).split(/ [&,]/)[0].toLowerCase()).join(', ');
  const bySz={};X.forEach(x=>bySz[x.p.size]=(bySz[x.p.size]||0)+1);const szTxt=Object.entries(bySz).sort((a,b)=>b[1]-a[1]).map(([k,v])=>v+' '+((L_SIZES[k]||{}).short||'')+(v===1?'':'s')).join(', ').replace(/household names?s/,'household names').replace(/challengers?s/,'challengers').replace(/mid-sizes?/,'mid-size');
  const top=X.slice().sort((a,b)=>b.s-a.s).slice(0,3).map(x=>'<b>'+esc(x.p.name)+'</b>');const t=typesOn19();
  const bits=[];if(strong)bits.push(strong+' '+(strong===1?'is a':'are a')+' strong fit');if(news)bits.push(news+' '+(news===1?'has':'have')+' news from the last three months that gives you a reason to get in touch');if(hot)bits.push(hot+' '+(hot===1?'looks':'look')+' likely to review their agencies soon');
  return '<b>Nora checked '+checked+' brands against your profile and found '+X.length+' that fit.</b> '+(bits.length?bits.join(', ').replace(/, ([^,]*)$/,' and $1')+'. ':'')+
    'By sector: '+esc(secTxt)+'. By size: '+esc(szTxt)+(t?', as your profile asks':'')+'. Start with '+top.join(', ').replace(/, ([^,]*)$/,' and $1')+'. They are sorted by fit: add the best in one go, or go through them.'}
(function(){const f=brands18;brands18=function(c){let h=f.apply(this,arguments);if(PK18.fresh){h=h.replace(/(<div class="pk-fresh">[\s\S]*?<span class="grow">)[\s\S]*?(<\/span><button class="icon-btn" onclick="PK18\.fresh=0)/,(m,a,b)=>a+freshMsg19(c)+b)}return h}})();

/* ── 4. covers from image search, stylish; sector artwork that moves when there is none ── */
function covSrc19(p){const d=DOMAINS[p.name]||p.domain||'';return '/api/cover?'+new URLSearchParams({v:'3',n:String(p.name||'').replace(/\s*\(sample\)\s*$/i,''),d,s:p.sector||'',sub:p.sub||''}).toString()}
covLoad18=function(i){if(!i.naturalWidth||i.naturalWidth<300){i.remove();return}const w=i.closest('.pb-cov,.bf-cov');if(w)w.classList.add('ph')};
covFail19=function(i){i.remove()};covErr18=covFail19;
cover18=function(p){const sample=/\(sample\)\s*$/i.test(p.name||'');
  const img=sample?'':'<img src="'+esc(covSrc19(p))+'" alt="" loading="lazy" decoding="async" fetchpriority="low" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="covFail19(this)">';
  return '<div class="pb-cov pb-cov20" style="--h:'+hue(p.name)+'">'+art19(p)+img+'<span class="pb-lg">'+logo(p.name,46)+'</span></div>'};
(function(){const f=coverSrc18;coverSrc18=function(d){const p=PROSPECTS.find(x=>(DOMAINS[x.name]||x.domain)===d);return p?covSrc19(p):'/api/cover?d='+encodeURIComponent(d)}})();

/* ── 5. one tooltip that always stays on screen (the sequence dots were cut off at the left) ── */
(function(){if(matchMedia('(hover: none)').matches)return;document.documentElement.classList.add('tipjs');let tip=null,cur=null;
  const hide=()=>{cur=null;if(tip)tip.classList.remove('on')};
  const show=el=>{const t=el.getAttribute('data-tip');if(!t){hide();return}if(!tip){tip=document.createElement('div');tip.id='tip19';tip.setAttribute('role','tooltip');document.body.appendChild(tip)}
    cur=el;tip.textContent=t;tip.classList.add('on');const r=el.getBoundingClientRect();const W=innerWidth,H=innerHeight;tip.style.left='0px';tip.style.top='0px';const tw=tip.offsetWidth,th=tip.offsetHeight;
    let x=r.left+r.width/2-tw/2;x=Math.max(8,Math.min(W-tw-8,x));let y=r.top-th-8;let below=false;if(y<8){y=r.bottom+8;below=true}if(y+th>H-8)y=H-th-8;
    tip.style.left=Math.round(x)+'px';tip.style.top=Math.round(y)+'px';tip.style.setProperty('--ax',Math.round(r.left+r.width/2-x)+'px');tip.classList.toggle('below',below)};
  document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');if(!el||el.closest('.side')){if(cur)hide();return}if(el!==cur)show(el)});
  document.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');if(el&&!el.closest('.side'))show(el)});
  document.addEventListener('focusout',hide);document.addEventListener('scroll',hide,true);document.addEventListener('mousedown',hide)})();
