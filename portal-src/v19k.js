/* ═══════════ v19k: numbers that add up, the markets we work in, right categories, a new search visual ═══════════ */

/* ── 1. markets: the UK, Europe, North America, the Middle East and Africa. Asia Pacific, Latin America and the rest of the world are off for now ── */
const OFF21=['apac','latam','row'];
[GEO19,MK19,(typeof PI_REG18!=='undefined'?PI_REG18:[])].forEach(A=>{for(let i=A.length-1;i>=0;i--)if(OFF21.includes(A[i][0]))A.splice(i,1)});
OFF21.forEach(k=>{delete GEO19_L[k]});
function geoOn21(p){return !OFF21.includes(geo19(p))}
okGeo19=function(p){const g=geo19(p);if(OFF21.includes(g))return false;return !PK19.geo||g===PK19.geo};
(function(){try{const P=S.setup.profile;if(P&&Array.isArray(P.piRegions)){P.piRegions=P.piRegions.filter(k=>!OFF21.includes(k));if(!P.piRegions.length)P.piRegions=['uk']}if(OFF21.includes(PK19.geo))PK19.geo='';if(typeof LP20!=='undefined'&&OFF21.includes(LP20.geo))LP20.geo='mine'}catch(e){}})();
(function(){const f=lpPool20;lpPool20=function(){return f.apply(this,arguments).filter(x=>geoOn21(x.p))}})();

/* ── 2. categories: brands we know get fixed for good; everything else is checked again with the new rules ── */
const FIX21={'abel and cole':{s:'fmcg',sub:'Food & drink · food box delivery',c:'United Kingdom',d:'abelandcole.co.uk'},
  'lv':{s:'finance',sub:'Insurance, pensions and investments',c:'United Kingdom',d:'lv.com'},
  'liverpool victoria':{s:'finance',sub:'Insurance, pensions and investments',c:'United Kingdom',d:'lv.com'}};
function fix21(p){const F=FIX21[norm(p.name)];if(!F)return;p.sector=F.s;p.sub=F.sub;if(!p.country)p.country=F.c;p.geo='uk';p.cls18=1;if(F.d&&!DOMAINS[p.name])DOMAINS[p.name]=F.d;if(p.intel){p.intel.sk=F.s;p.intel.cat=F.sub}}
(function(){const f=clsApply19;clsApply19=function(p){const r=f.apply(this,arguments);fix21(p);return r}})();
(function(){const f=intelAttach;intelAttach=function(){const r=f.apply(this,arguments);try{PROSPECTS.forEach(fix21)}catch(e){}return r}})();
try{PROSPECTS.forEach(fix21)}catch(e){}
/* one fresh pass with the stricter check, and names like LV= lose any look-alike website */
(function(){try{if(S&&S.cls21!==1){S.cls19={};S.cls21=1;CLSN19=-1;
  const D=S.domains||{};Object.keys(D).forEach(n=>{const k=norm(n).replace(/ /g,'');if(k.length<=4&&D[n]&&D[n].split('.')[0]!==k){delete D[n];if(DOMAINS[n]&&DOMAINS[n].split('.')[0]!==k)delete DOMAINS[n]}});
  PROSPECTS.forEach(p=>{if(extSrc19(p)&&!FIX21[norm(p.name)])p.cls18=0});save()}}catch(e){}})();

/* ── 3. what Nora found: one set of numbers, worked out once, used by the animation, the message and the list ── */
function hot21(p){try{return pitch18(p).lvl==='high'}catch(e){return false}}
function news21(p){return !!(p.nt&&p.nt!=='none'&&monthsAgo(p.nd)<=3)}
function where21(){return PK19.geo?(GEO19_L[PK19.geo]||'your market'):'your markets'}
function secWords21(c){const L=campSecs(c).map(k=>secLabel(k).toLowerCase());return L.length>2?'your '+L.length+' sectors':L.join(' and ')}
function stats21(c,X){const secs=campSecs(c);const t=typesOn19();
  const inMk=PROSPECTS.filter(p=>secs.includes(p.sector)&&!isAgency18(p)&&okGeo19(p)&&(!PK19_REG||p.region===PK19_REG));
  const sized=inMk.filter(p=>!t||t.includes(p.size));const fit=sized.filter(p=>{const x=fitP(p);return x&&x.s>=60});
  return {checked:inMk.length,sized:sized.length,fit:fit.length,found:X.length,news:X.filter(x=>news21(x.p)).length,hot:X.filter(x=>hot21(x.p)).length}}
function names21(L,max){max=max||3;const n=L.map(x=>'<b>'+esc(x.p.name)+'</b>');return n.length<=max+1?n.join(', ').replace(/, ([^,]*)$/,' and $1'):n.slice(0,max).join(', ')+' and '+(n.length-max)+' more'}
function foundX21(c){const shown=new Set(list19(c).R.map(x=>x.p.name));return (PK19.found||[]).map(nm=>PROSPECTS.find(q=>q.name===nm)).filter(Boolean).map(fitP).filter(x=>x&&shown.has(x.p.name)).sort((a,b)=>b.s-a.s)}
freshMsg19=function(c){const X=foundX21(c);const st=stats21(c,X);
  if(!X.length)return '<b>No new brands fit in '+esc(where21())+' right now.</b> Widen the sectors, the kind of brand or where you look, and Nora will search again.';
  const hot=X.filter(x=>hot21(x.p)),nw=X.filter(x=>news21(x.p));
  return '<b>Nora checked '+st.checked.toLocaleString('en-GB')+' brands in '+esc(secWords21(c))+', in '+esc(where21())+', and found '+X.length+' new one'+(X.length===1?'':'s')+' that fit'+(st.sized<st.checked?' the size you win':'')+'.</b> They are at the top of the list, marked New. '+
    (hot.length?(hot.length===1?'One looks':hot.length+' look')+' likely to review their agency soon: '+names21(hot)+'. ':'None show signs of an agency review yet. ')+
    (nw.length?nw.length+' '+(nw.length===1?'has':'have')+' news from the last three months to open with. ':'')+
    'Best fit: '+names21(X.slice(0,3),3)+'.'};
/* the new ones first, marked New */
(function(){const f=list19;list19=function(c){const r=f.apply(this,arguments);if(PK18.fresh&&PK18.sort==='fit'&&!PK19.q&&PK19.found&&PK19.found.length){const F=new Set(PK19.found);const a=r.R.filter(x=>F.has(x.p.name)),b=r.R.filter(x=>!F.has(x.p.name));r.R=a.concat(b)}return r}})();
(function(){const f=card18;card18=function(x,on){let h=f.apply(this,arguments);if(PK18.fresh&&PK19.found&&x&&x.p&&PK19.found.includes(x.p.name))h=h.replace('<div class="pb-b"><h3>','<div class="pb-b"><span class="pb-new21">New</span><h3>');return h}})();

/* ── 4. the search, as a funnel: every brand checked narrows to the few worth your time. No logos to wait for ── */
function fxFunnel21(F){const c=F.c;const X=F.fresh.slice().sort((a,b)=>b.s-a.s);const st=stats21(c,X);const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rows=[['layers','Brands in '+secWords21(c)+', in '+where21(),st.checked],['grid','The size of brand you win',st.sized],['target','A strong fit for your agency',st.fit],['sparkle','New to you',st.found],['bolt','News to open with',st.news],['radar','Likely to review their agency',st.hot]];
  const max=Math.max(1,st.checked);
  F.o.className='scan18 fx20 fn21';
  F.o.innerHTML='<div class="fx20-in"><div class="fx20-top">'+agentFace('prospects',44,{badge:false})+'<div class="grow"><b>Nora is narrowing it down</b><small id="fn21S">Every brand in your sectors, checked against your profile</small></div><button class="btn btn-ghost btn-sm" onclick="scan18Done()">Skip</button></div>'+
    '<ol class="fn21-l">'+rows.map((r,i)=>'<li style="--i:'+i+';--w:'+Math.max(4,Math.round(100*Math.sqrt(r[2]/max)))+'%" data-n="'+r[2]+'"><span class="fn21-i">'+ico(r[0])+'</span><span class="fn21-t">'+esc(r[1])+'</span><span class="fn21-b"><i></i></span><b class="fn21-n">0</b></li>').join('')+'</ol>'+
    '<div class="fn21-x" id="fn21X" aria-live="polite"></div>'+
    '<div class="fx20-f" id="fx20F"><div class="grow"><b>'+(X.length?X.length+' new prospect'+(X.length===1?'':'s')+', ready for you.':'Nothing new fits right now.')+'</b><small>'+(X.length?'Marked New at the top of your list, best fit first.':'Widen where you look or the kind of brand.')+'</small></div><button class="btn btn-primary" onclick="scan18Done()">'+(X.length?'See your prospects':'Back to the list')+ico('arrow','a')+'</button></div></div>';
  const T=reduce?500:5200;const L=[...F.o.querySelectorAll('.fn21-l li')];
  L.forEach((li,i)=>F.timers.push(setTimeout(()=>{li.classList.add('go');fxCount20(li.querySelector('.fn21-n'),+li.dataset.n,reduce?1:900)},i*T/7)));
  const box=$('#fn21X');X.slice(0,12).forEach((x,i)=>F.timers.push(setTimeout(()=>{if(!box)return;box.insertAdjacentHTML('beforeend','<span class="fn21-c'+(hot21(x.p)?' hot':'')+'" style="--h:'+hue(x.p.name)+'"><i>'+esc(initials(x.p.name))+'</i><b>'+esc(x.p.name)+'</b><em>'+x.s+'</em></span>')},T*.45+i*(T*.5/Math.max(1,Math.min(12,X.length))))));
  if(X.length>12)F.timers.push(setTimeout(()=>{box&&box.insertAdjacentHTML('beforeend','<span class="fn21-c more">+'+(X.length-12)+' more</span>')},T*.97));
  F.timers.push(setTimeout(()=>{const f=$('#fx20F');f&&f.classList.add('on');const s=$('#fn21S');if(s)s.textContent='Done. '+X.length+' new, '+st.hot+' likely to review soon'},T))}

/* ── 5. decision makers: the roles you chose, 10 to 15 at a time, new people every search ── */
function roleTitles21(){const P=S.setup.profile||{};const t=(P.roles||[]).flatMap(k=>{const parts=String((L_ROLES[k]||{}).label||k).split(/\s+or\s+|,\s*|\s*\/\s*/).map(x=>x.trim()).filter(Boolean);
    const pre=(parts[0].match(/^(head of|director of|vp of|chief)\s+/i)||[''])[0];return parts.map((x,i)=>i&&pre&&!LVL21.test(x.toLowerCase())&&!/^(cmo|ceo|cfo|cto)$/i.test(x)?pre+x:x)}).filter(s=>s.length>1);return [...new Set(t)].slice(0,12)}
const LVL21=/\b(chief|cmo|cdo|cco|ceo|founder|director|head|manager|lead|vp|vice president)\b/;
function roleHit21(role){const r=String(role||'').toLowerCase();if(!r)return '';
  for(const t of roleTitles21()){const w=t.toLowerCase();if(r.includes(w))return t;const lv=w.match(LVL21);const words=w.replace(LVL21,'').split(/\s+/).filter(x=>x.length>2&&!['and','the','for'].includes(x));
    if(words.length&&words.every(x=>r.includes(x))&&(!lv||r.includes(lv[0])||(lv[0]==='head'&&/director|chief|vp/.test(r))))return t}return ''}
(function(){const f=roleScore18;roleScore18=function(t){return f(t)+(roleHit21(t)?4:0)}})();
(function(){const f=ampFindPeople;ampFindPeople=async function(a){const _c=ampCall;const T=roleTitles21();const pg=(a.dmRuns21||0)+1;
  ampCall=function(action,payload){if(action==='find-people')payload=Object.assign({},payload,T.length?{titles:T,roleTitles:T}:{},{limit:15,page:pg});return _c(action,payload)};
  try{return await f(a)}finally{ampCall=_c}}})();
apolloPeople18=async function(a){const T=roleTitles21();const titles=(T.length?T:myDiscs().flatMap(k=>DISC[k].titles)).slice(0,10);const pg=(a.dmRuns21||0)+1;
  const j=await api('people?company='+encodeURIComponent(a.name)+'&domain='+encodeURIComponent(domainOf(a))+'&titles='+encodeURIComponent(titles.join('|'))+'&page='+pg);
  return (j.people||[]).map(p=>({name:p.name,role:p.title,li:p.linkedin,photo:photoOf18(p),headline:p.headline||'',location:p.location||''}))};
(function(){const f=findDM;findDM=async function(aid){const a=accountById(aid);if(!a)return f.apply(this,arguments);
  const before=new Set((livePeople(a.name)||[]).map(p=>norm(p.name)).concat(a.people.map(p=>norm(p.name))).concat(seedPeople(a.name).map(p=>norm(p.name))));const had=before.size;
  await f.apply(this,arguments);a.dmRuns21=(a.dmRuns21||0)+1;
  let L=(S.live.people[a.name]||{}).items||[];let fresh=L.filter(p=>!before.has(norm(p.name)));
  if(!fresh.length&&!DEMO_MODE&&(await apiCheck())&&API_INFO.people){try{const more=await apolloPeople18(a);const add=more.filter(p=>!before.has(norm(p.name))&&!L.some(x=>norm(x.name)===norm(p.name)));if(add.length){L=L.concat(add);fresh=add;S.live.people[a.name]=Object.assign({},S.live.people[a.name]||{},{ts:new Date().toISOString(),items:L})}}catch(e){}}
  const ts=Date.now();fresh.forEach(p=>p.new21=ts);a.dmNew21=fresh.length?ts:0;save();
  if(!fresh.length&&had)toast('Nora searched again and found nobody new at '+a.name+' in the roles you sell to. Add more roles to your agency profile to widen it.');
  else if(fresh.length&&had)toast(fresh.length+' new '+(fresh.length===1?'person':'people')+' at '+a.name+', marked New at the top.');
  go('prospects','people',true)}})();

/* confirm before adding: their LinkedIn and/or their work email */
const VER21={};function vk21(aid,n){return aid+'|'+norm(n)}
const MX21={};async function mx21(d){if(!d)return null;if(d in MX21)return MX21[d];MX21[d]=null;if(DEMO_MODE||!(typeof isLive==='function'&&isLive())){MX21[d]={mx:true,via:'',demo:1};return MX21[d]}
  try{MX21[d]=await api('mx?d='+encodeURIComponent(d))}catch(e){MX21[d]={mx:false,via:'',err:1}}document.querySelectorAll('[data-mx="'+d+'"]').forEach(el=>el.innerHTML=mxTxt21(d));return MX21[d]}
function mxTxt21(d){const m=MX21[d];if(!m)return '<span class="spin"></span>Checking the domain';if(m.err)return 'Could not check the domain';return m.mx?ico('check')+(m.demo?'Sample: domain takes email':'Domain takes email'+(m.via?' ('+esc(m.via)+')':'')):ico('x')+'This domain does not take email'}
function emailGuess21(p,a){const d=domainOf(a);if(!d)return '';const parts=norm(p.name).split(' ').filter(Boolean);if(parts.length<2)return '';return parts[0]+'.'+parts[parts.length-1]+'@'+d}
function email21(p,a){if(p.email&&!/@(gmail|hotmail|outlook|yahoo|icloud|me|live|aol|proton)\./i.test(p.email))return {e:p.email,k:p.verified?'verified':'data'};const g=emailGuess21(p,a);return g?{e:g,k:'guess'}:null}
function emLine21(p,a){const E=email21(p,a);if(!E)return '<span class="v21-em none">'+ico('mail')+'No company email found yet</span>';const d=E.e.split('@')[1];setTimeout(()=>mx21(d),30);
  return '<span class="v21-em '+E.k+'">'+ico('mail')+'<b>'+esc(E.e)+'</b><em>'+(E.k==='verified'?'Verified by LinkedIn data':E.k==='data'?'From their LinkedIn data':'Likely format, not confirmed')+'</em><i data-mx="'+esc(d)+'">'+mxTxt21(d)+'</i></span>'}
function vTick21(aid,n,k,el){const K=vk21(aid,n);VER21[K]=VER21[K]||{};VER21[K][k]=el.checked;const row=el.closest('.v21');if(row){const b=row.querySelector('.v21-add');const ok=VER21[K].li||VER21[K].em;if(b){b.disabled=!ok;b.title=ok?'':'Tick LinkedIn or email first'}row.classList.toggle('ok',!!ok)}}
function vAdd21(aid,n){const a=accountById(aid);if(!a)return;const K=vk21(aid,n);const V=VER21[K]||{};if(!V.li&&!V.em){toast('Confirm their LinkedIn or their email first');return}
  const src=sugg21(a).find(p=>norm(p.name)===norm(n))||{};const E=email21(src,a);
  act('Added '+n+' at '+a.name,()=>{const p=addPerson(a,{name:src.name||n,role:src.role||src.title||''});const li=src.li||src.linkedin;if(li)p.li=li;if(src.photo)p.photo=src.photo;
    ['headline','about','location','since'].forEach(k=>{if(src[k])p[k]=src[k]});if(V.em&&E){p.email=E.e;p.emOk21=today();p.emKind21=E.k}if(V.li)p.liOk21=today()},{refresh:false,ic:'👤',ms:2600,quiet:true});
  award('person',n+' added');refreshNav();go('prospects','people',true)}
function vMine21(aid,pid,k){const a=accountById(aid);const p=a&&a.people.find(x=>x.id===pid);if(!p)return;if(k==='em'){const E=email21(p,a);if(E&&!p.email)p.email=E.e;p.emOk21=p.emOk21?'':today()}else p.liOk21=p.liOk21?'':today();save();go(VIEW,VIEW_ARG,true)}
function sugg21(a){const have=new Set(a.people.map(p=>norm(p.name)));return seedPeople(a.name).concat(livePeople(a.name)).filter((p,i,arr)=>!have.has(norm(p.name))&&arr.findIndex(x=>norm(x.name)===norm(p.name))===i)}
function liUrl21(p,a){return p.li||p.linkedin||liOf18(p,a)}
function vRow21(a,p,isNew){const K=vk21(a.id,p.name);const V=VER21[K]||{};const li=p.li||p.linkedin;const ph=p.photo||photoByName18(p.name,a);const hit=roleHit21(p.role||p.title);const nq=esc(p.name).replace(/'/g,"\\'");
  const av=ph?'<span class="dmp-av"><img src="'+esc(ph)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.textContent=\''+esc(initials(p.name))+'\'"></span>':'<span class="dmp-av">'+esc(initials(p.name))+'</span>';
  return '<div class="v21'+(V.li||V.em?' ok':'')+'">'+av+'<div class="v21-m"><div class="v21-t"><button class="v21-n" onclick="ppl21(\''+a.id+'\',\''+nq+'\')">'+esc(p.name)+'</button>'+(isNew?'<span class="pb-new21">New</span>':'')+(hit?'<span class="v21-hit">'+ico('target')+'Matches '+esc(hit)+'</span>':'')+'</div><span class="v21-r">'+esc(p.role||p.title||'Role not shown')+(p.location?' · '+esc(p.location):'')+'</span>'+emLine21(p,a)+
    '<div class="v21-ck"><label><input type="checkbox"'+(V.li?' checked':'')+' onchange="vTick21(\''+a.id+'\',\''+nq+'\',\'li\',this)"><span>'+ico('linkedin')+'LinkedIn is the right person</span></label><a href="'+esc(liUrl21(p,a))+'" target="_blank" rel="noopener" class="link small">'+(li?'Open profile':'Find on LinkedIn')+'</a>'+
    (email21(p,a)?'<label><input type="checkbox"'+(V.em?' checked':'')+' onchange="vTick21(\''+a.id+'\',\''+nq+'\',\'em\',this)"><span>'+ico('mail')+'Email confirmed</span></label>':'')+'</div></div>'+
    '<div class="v21-a"><button class="btn btn-ghost btn-xs" onclick="ppl21(\''+a.id+'\',\''+nq+'\')">'+ico('user')+'Profile</button><button class="btn btn-primary btn-xs v21-add" onclick="vAdd21(\''+a.id+'\',\''+nq+'\')"'+(V.li||V.em?'':' disabled title="Tick LinkedIn or email first"')+'>'+ico('plus')+'Add</button></div></div>'}
function suggHtml21(a){const S2=sugg21(a);if(!S2.length)return '';const ts=a.dmNew21||0;const isNew=p=>ts&&p.new21===ts;
  const sc=p=>(isNew(p)?100:0)+(roleHit21(p.role||p.title)?20:0)+roleScore18(p.role||p.title);const L=S2.slice().sort((x,y)=>sc(y)-sc(x));
  const main=L.filter(p=>isNew(p)||roleHit21(p.role||p.title)||roleScore18(p.role||p.title)>=4).slice(0,15);const rest=L.filter(p=>!main.includes(p));const T=roleTitles21();
  return '<div class="dm-s v21-s"><div class="v21-h"><b>Found for you <span class="muted">· '+S2.length+'</span></b><small>'+(T.length?'Matched to the roles in your profile: '+esc(T.slice(0,5).join(', '))+(T.length>5?' and more':''):'Set who you want to talk to in your agency profile for a tighter match')+'. Tick LinkedIn or email to confirm before you add.</small></div>'+
    (main.length?main.map(p=>vRow21(a,p,isNew(p))).join(''):'<p class="muted small">Nobody here matches your roles exactly. Others are below.</p>')+
    (rest.length?'<details class="v21-more"><summary>'+rest.length+' other'+(rest.length===1?'':'s')+' at '+esc(a.name)+'</summary>'+rest.map(p=>vRow21(a,p,false)).join('')+'</details>':'')+'</div>'}
(function(){const f=dmCard;dmCard=function(a){let h=f.apply(this,arguments);const i=h.indexOf('<div class="dm-s">');if(i<0){if(DM_BUSY18[a.id])return h;const s=suggHtml21(a);if(!s)return h;const j=h.indexOf('<details class="dm18-l">')>-1?h.indexOf('<details class="dm18-l">'):h.indexOf('<div class="dm-f">');return j>-1?h.slice(0,j)+s+h.slice(j):h}
  let j=h.indexOf('<details class="dm18-l">',i);if(j<0)j=h.indexOf('<div class="dm-f">',i);return h.slice(0,i)+suggHtml21(a)+h.slice(j)}})();
/* the people you picked: confirmed or not, at a glance */
(function(){const f=pRow;pRow=function(a,p,mine){let h=f.apply(this,arguments);if(!mine)return h;
  const badge=(k,on,l)=>'<button class="v21-b'+(on?' on':'')+'" onclick="vMine21(\''+a.id+'\',\''+p.id+'\',\''+k+'\')" title="'+(on?'Confirmed. Tap to undo':'Not confirmed yet. Tap once you have checked')+'">'+ico(on?'check':k==='li'?'linkedin':'mail')+l+'</button>';
  const E=email21(p,a);
  return h.replace('<div class="dmp-a">','<div class="v21-bs">'+badge('li',p.liOk21,'LinkedIn')+(E?badge('em',p.emOk21,esc(p.email||E.e)):'')+'<button class="v21-b pr" onclick="ppl21(\''+a.id+'\',\''+esc(p.name).replace(/'/g,"\\'")+'\')">'+ico('user')+'Profile</button></div><div class="dmp-a">')}})();

/* ── 6. a fuller picture of each person ── */
function roleKey21(role){const r=String(role||'').toLowerCase();let best='',bs=0;Object.entries(L_ROLES).forEach(([k,v])=>{const parts=String(v.label).toLowerCase().split(/\s+or\s+|,\s*/);let s=0;parts.forEach(w=>{const ws=w.split(/\s+/).filter(x=>x.length>2);const m=ws.filter(x=>r.includes(x)).length;if(m)s=Math.max(s,m/ws.length)});if(s>bs){bs=s;best=k}});return bs>=.5?best:''}
function ppl21(aid,name){const a=accountById(aid);if(!a)return;const k=norm(name);const mine=a.people.find(p=>norm(p.name)===k);const p=mine||sugg21(a).find(x=>norm(x.name)===k);if(!p)return;
  const pr=PROSPECTS.find(x=>norm(x.name)===norm(a.name))||{};const role=p.role||p.title||'';const rk=roleKey21(role);const R=L_ROLES[rk];const tier=TIER18.find(t=>t[0]===(p.tier18||senOf18(role)))||TIER18[2];
  const sec=L_SECTORS[pr.sector||a.sector]||null;const D=(typeof myDiscs==='function'?myDiscs():[]).filter(x=>DISC[x]);const probs=(S.setup.profile.problems||[]).map(x=>L_PROBLEMS[x]).filter(Boolean);
  let pl=null;try{pl=pr.name?pitch18(pr):null}catch(e){}const cs=(typeof cx18==='function'?cx18().cases:[])||[];const word=sec?secLabel(pr.sector||a.sector).split(/[ ,&]/)[0]:'';const cse=word?cs.find(x=>x&&new RegExp('\\b'+word,'i').test([x.client,x.problem,x.did,x.result].join(' '))):null;
  const E=email21(p,a);const li=p.li||p.linkedin;const ph=p.photo||photoByName18(p.name,a);const first=String(p.name).split(' ')[0];const hit=roleHit21(role);
  const cares=[R?R.cares:'', tier[0]==='c'?'the board’s view of marketing, and whether it pays back':tier[0]==='d'?'owning a brief that lands, and agencies that make them look good':'getting good work out of the door without endless rounds',sec?'what is moving in '+secLabel(pr.sector||a.sector).toLowerCase()+': '+sec.signals[0]:''].filter(Boolean);
  const interest=D.slice(0,3).map(x=>DISC[x].asset+(probs[0]?', built around '+probs[0].short:'')+' for '+a.name);
  const angles=[];if(pr.news&&pr.nt&&pr.nt!=='none')angles.push(['bolt','Their news','“'+clip21(pr.news,170)+'” Open with what it means for '+(R?String(R.label).split(/\s+or\s+/)[0].toLowerCase()+'s':'their team')+', not congratulations.']);
  if(pl&&pl.lvl!=='low')angles.push(['radar','Timing',(pl.short||pl.b&&pl.b[0]||'They may be looking at agencies soon')+'. Get on their radar before a review starts.']);
  if(probs[0])angles.push(['target','A problem they own',first+' is likely judged on '+(R?R.cares:'results')+'. Show how '+probs[0].short+' is costing them, with one example from their own brand.']);
  if(cse)angles.push(['trophy','Proof from their world','Your work for '+cse.client+(cse.result?' ('+String(cse.result).replace(/\.$/,'')+')':'')+' is the closest story to theirs.']);
  angles.push(['gift','Give before you ask','Send '+(D[0]?DISC[D[0]].asset:'one useful idea')+' made for '+a.name+', then ask for 20 minutes.']);
  const fromLI=[p.headline&&p.headline!==role?['Headline',p.headline]:null,p.location?['Based in',p.location]:null,p.since?['In the role since',p.since]:null,p.about?['In their words',p.about]:null].filter(Boolean);
  const V=VER21[vk21(aid,p.name)]||{};const nq=esc(p.name).replace(/'/g,"\\'");
  modal('<div class="pp21"><div class="pp21-h">'+(ph?'<img class="pp21-av" src="'+esc(ph)+'" alt="" referrerpolicy="no-referrer" onerror="this.outerHTML=\'<span class=pp21-av>'+esc(initials(p.name))+'</span>\'">':'<span class="pp21-av">'+esc(initials(p.name))+'</span>')+
      '<div class="grow"><h2>'+esc(p.name)+'</h2><p>'+esc(role||'Role not shown')+' at <b>'+esc(a.name)+'</b></p><div class="pp21-tags"><span style="--c:'+tier[3]+'">'+esc(tier[1])+'</span>'+(hit?'<span class="hit">'+ico('target')+'Matches '+esc(hit)+'</span>':'')+(mine?'<span class="on">'+ico('check')+'On your list</span>':'')+'</div></div></div>'+
    '<div class="pp21-c">'+(li?'<a class="btn btn-line btn-sm" href="'+esc(li)+'" target="_blank" rel="noopener">'+ico('linkedin')+'LinkedIn profile</a>':'<a class="btn btn-ghost btn-sm" href="'+esc(liOf18(p,a))+'" target="_blank" rel="noopener">'+ico('search')+'Find on LinkedIn</a>')+(E?emLine21(p,a):'')+'</div>'+
    '<div class="pp21-g"><section><h4>'+ico('heart')+'What they care about</h4><ul>'+cares.map(t=>'<li>'+esc(t.charAt(0).toUpperCase()+t.slice(1))+'</li>').join('')+'</ul></section>'+
      '<section><h4>'+ico('sparkle')+'What would interest them</h4><ul>'+(interest.length?interest.map(t=>'<li>'+esc(t.charAt(0).toUpperCase()+t.slice(1))+'</li>').join(''):'<li>Add what you do best to your agency profile for ideas here</li>')+'</ul></section></div>'+
    '<section class="pp21-an"><h4>'+ico('bulb')+'Angles to open with</h4>'+angles.slice(0,4).map(([ic,t,b])=>'<div>'+ico(ic)+'<span><b>'+esc(t)+'</b>'+esc(b)+'</span></div>').join('')+'</section>'+
    '<section class="pp21-li"><h4>'+ico('linkedin')+'From LinkedIn</h4>'+(fromLI.length?'<dl>'+fromLI.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>':'<p class="muted small">LinkedIn shared their name and title only. Open their profile to read more before you reach out.</p>')+'</section>'+
    '<div class="modal-foot">'+(mine?'<button class="btn btn-ghost" onclick="closeOverlays()">Close</button><button class="btn btn-primary" onclick="closeOverlays();personTimeline18(\''+a.id+'\',\''+mine.id+'\')">'+ico('pulse')+'Their timeline</button>':
      '<label class="pp21-ck"><input type="checkbox"'+(V.li?' checked':'')+' onchange="vTick21(\''+a.id+'\',\''+nq+'\',\'li\',this);ppl21Btn()">LinkedIn checked</label>'+(E?'<label class="pp21-ck"><input type="checkbox"'+(V.em?' checked':'')+' onchange="vTick21(\''+a.id+'\',\''+nq+'\',\'em\',this);ppl21Btn()">Email confirmed</label>':'')+
      '<button class="btn btn-primary" id="pp21Add" onclick="closeOverlays();vAdd21(\''+a.id+'\',\''+nq+'\')"'+(V.li||V.em?'':' disabled')+'>'+ico('plus')+'Add '+esc(first)+'</button>')+'</div></div>','wide')}
function clip21(t,n){t=String(t||'').trim();if(t.length<=n)return t.replace(/\.?$/,'.');return t.slice(0,n).replace(/\s+\S*$/,'')+'…'}
function ppl21Btn(){const b=$('#pp21Add');if(!b)return;b.disabled=![...document.querySelectorAll('.pp21-ck input')].some(i=>i.checked)}

/* ── 7. Ask Plato: which brands to add, and why, from what you do and what this campaign is for. He can add them for you ── */
function recs21(c,n){n=n||8;const {all,chosen}=pool18(c);const D=(typeof myDiscs==='function'?myDiscs():[]).filter(k=>DISC[k]);const cs=(typeof cx18==='function'?cx18().cases:[])||[];const prob=c.problem&&L_PROBLEMS[c.problem];
  return all.filter(x=>!chosen.has(norm(x.p.name))).map(x=>{const p=x.p;let s=x.s;const why=[];const hot=hot21(p),nw=news21(p);
    if(hot){s+=15;why.push('likely to review their agency soon')}if(nw){s+=8;why.push('fresh news to open with')}
    const w=secLabel(p.sector).split(/[ ,&]/)[0];const cse=cs.find(k=>k&&new RegExp('\\b'+w,'i').test([k.client,k.problem,k.did,k.result].join(' ')));if(cse){s+=6;why.push('close to your '+cse.client+' work')}
    if(x.s>=80)why.unshift('a strong fit for '+(D[0]?DISC[D[0]].l.toLowerCase():'what you do'));else if(x.s>=60)why.unshift('a good fit for your profile');
    return {p,s,fit:x.s,why}}).sort((a,b)=>b.s-a.s).slice(0,n)}
function recsHtml21(c){const R=recs21(c);const D=(typeof myDiscs==='function'?myDiscs():[]).filter(k=>DISC[k]).map(k=>DISC[k].l.toLowerCase());
  if(!R.length)return 'Every brand that fits is already on <b>'+esc(c.name)+'</b>. Widen the sectors or the kind of brand in Find Your Prospects and I will look again.';
  const id=c.id;return '<b>For '+esc(c.name)+', I would add these '+R.length+'.</b> I weighed what you do best'+(D.length?' ('+esc(D.slice(0,2).join(' and '))+')':'')+', the sectors and kind of brand this campaign is after, who looks ready to review their agency, and who has news to open with.'+
    '<ol class="pl21-r">'+R.map(r=>'<li><span class="grow"><b>'+esc(r.p.name)+'</b><small>'+esc([secLabel(r.p.sector),(L_SIZES[r.p.size]||{}).short,'fit '+r.fit].filter(Boolean).join(' · '))+'</small><em>'+esc((r.why.join(', ')||'fits your profile').replace(/^./,m=>m.toUpperCase()))+'.</em></span><button class="btn btn-line btn-xs" data-n="'+esc(r.p.name)+'" onclick="plAdd21(\''+id+'\',[this.dataset.n],this)">'+ico('plus')+'Add</button></li>').join('')+'</ol>'+
    '<div class="pl21-f"><button class="btn btn-primary btn-sm" data-n="'+esc(JSON.stringify(R.map(r=>r.p.name)))+'" onclick="plAdd21(\''+id+'\',JSON.parse(this.dataset.n),this)">'+ico('plus')+'Add all '+R.length+' to this campaign</button><button class="btn btn-ghost btn-sm" onclick="closeDot();go(\'prospects\',\'brands\')">See them in the list</button></div>'}
function plAdd21(cid,names,btn){const c=S.campaigns.find(x=>x.id===cid)||curCamp();if(!c)return;let n=0;names.forEach(nm=>{const a=findAccountByName(nm);if(a&&c.targets.includes(a.id))return;addBrandTo(c,nm);n++});save();
  if(btn){btn.disabled=true;btn.innerHTML=ico('check')+(names.length>1?'Added':'On your list');if(names.length>1)btn.closest('.pmsg')&&btn.closest('.pmsg').querySelectorAll('.pl21-r button').forEach(b=>{b.disabled=true;b.innerHTML=ico('check')+'Added'})}
  if(names.length>1||n)platoSay(n?'Done. <b>'+n+' brand'+(n===1?'':'s')+'</b> added to '+esc(c.name)+'. Next, the people: I can find decision makers at each one. <button class="btn btn-line btn-xs" onclick="closeDot();go(\'prospects\',\'people\')">Find decision makers</button>':'They are already on '+esc(c.name)+'.');
  if(VIEW==='prospects')go('prospects',VIEW_ARG,true);refreshNav()}
const ASK21=/(which|what) brands? should i (add|target|go after)|who should i add|recommend(ed)? brands|brands? (to|for) (add|this campaign)/i;
function askPlato21(){const c=curCamp();if(!c)return;if(!platoOpen)openDot();setTimeout(()=>platoAsk('Which brands should I add to '+c.name+'?'),platoOpen?60:320)}
(function(){const f=platoAsk;platoAsk=async function(q){if(!ASK21.test(String(q||''))||platoBusy)return f.apply(this,arguments);const c=findCamp((String(q).match(/add to (.+?)\??$/i)||[])[1])||curCamp();
  platoBusy=true;platoSay(esc(q),true);const t=platoSay('<span class="typing"><i></i><i></i><i></i></span>',false,false);await new Promise(r=>setTimeout(r,DEMO_MODE?500:350));t.remove();platoSay(c?recsHtml21(c):'Pick a campaign first and I will suggest brands for it.');platoBusy=false;
  platoSugg(['Find decision makers at my new brands','What should I do today?','Who is warming up?'])}})();
(function(){const f=platoStarters;platoStarters=function(){const L=f.apply(this,arguments);const c=curCamp();if(c)L.unshift('Which brands should I add to '+c.name+'?');return [...new Set(L)].slice(0,5)}})();
(function(){const f=brands18;brands18=function(c){let h=f.apply(this,arguments);const btn='<button class="btn btn-line btn-sm pl21-ask" onclick="askPlato21()"><img src="'+IMG12.plato_face+'" alt="">Ask Plato</button>';
  h=h.replace(/(<div class="pk-fresh">[\s\S]*?<\/span>)(<button class="icon-btn" onclick="PK18\.fresh=0)/,'$1'+btn+'$2');
  if(!PK18.fresh)h=h.replace('<button class="btn btn-primary btn-sm pk20-find"',btn+'<button class="btn btn-primary btn-sm pk20-find"');return h}})();

/* ── 8. Get your LinkedIn ready lives in Speak With Prospects, where you get everything ready before you start ── */
(function(){const f=VIEWS.reach;VIEWS.reach=function(){let h=String(f.apply(this,arguments));const a=h.indexOf('<!--lr18s-->'),b=h.indexOf('<!--lr18e-->');if(a>-1&&b>a)h=h.slice(0,a)+h.slice(b+12);return h}})();
(function(){const f=VIEWS.launch;VIEWS.launch=function(){let h=String(f.apply(this,arguments));const c=curCamp();if(!c||h.indexOf('data-tour="liscan"')>-1)return h;let li='';try{li=liScanCard(c)}catch(e){return h}
  const blk='<div class="lr21"><div class="lr21-h">'+ico('linkedin')+'<span><b>Step one: your own LinkedIn</b><small>Prospects look you up before they accept or reply. Get it right before anything goes out.</small></span></div>'+li+'</div>';
  for(const m of ['<div class="ln18-ck','<div class="card','<section']){const i=h.indexOf(m);if(i>-1)return h.slice(0,i)+blk+h.slice(i)}return h+blk}})();

/* ── 9. events: only the ones your campaign's brands go to, with the reason, and a real picture of each ── */
(function(){const f=eventsCard;eventsCard=function(c){const P=S.setup.profile;const o=P.sectors;const cs=c?campSecs(c):[];const secs=[...new Set(cs.concat(o||[]))];const tg=c?campTargets(c):[];const ea=evAll;
  P.sectors=secs;
  if(EVMODE!=='all')evAll=function(){const L=ea.apply(this,arguments);const rel=e=>e.s.filter(x=>cs.includes(x)).length*3+e.s.filter(x=>secs.includes(x)).length;
    const spec=L.filter(e=>e.own||(e.s.length<8&&rel(e)>0)).sort((a,b)=>(b.own?99:rel(b))-(a.own?99:rel(a)));const broad=L.filter(e=>!e.own&&e.s.length>=8);
    return spec.concat(spec.length<6?broad.slice(0,6-spec.length):[]).map(e=>{if(e.own)return e;const hit=e.s.filter(x=>cs.includes(x));const n=tg.filter(a=>e.s.includes(a.sector)).length;
      const why=e.s.length>=8?'Every sector, so useful but broad':n?n+' of your prospects are in '+hit.map(x=>secLabel(x).split(/,| &/)[0].toLowerCase()).join(' and '):hit.length?'For the '+hit.map(x=>secLabel(x).split(/,| &/)[0].toLowerCase()).join(' and ')+' brands this campaign is after':'For your sectors';
      return Object.assign({},e,{w:why+(e.w?'. '+e.w:'')})})};
  try{return f.apply(this,arguments)}finally{P.sectors=o;evAll=ea;setTimeout(evImages,60)}}})();
evImages=async function(){if(!(typeof isLive==='function'&&isLive()))return;const need=evAll().filter(e=>e.u&&!(e.u in EV_IMG));if(!need.length)return;need.forEach(e=>EV_IMG[e.u]=EV_IMG[e.u]||'');
  for(let i=0;i<need.length;i+=12){const ch=need.slice(i,i+12);try{const j=await api('og?urls='+encodeURIComponent(ch.map(e=>e.u).join('|'))+'&names='+encodeURIComponent(ch.map(e=>String(e.n).replace(/\|/g,' ')).join('|')));Object.assign(EV_IMG,j.images||{})}catch(e){}
    $$('.evt.pic').forEach(a=>{const im=EV_IMG[a.dataset.ev];if(im){const s=a.querySelector('.evt-img');if(!s)return;s.style.backgroundImage="url('"+im+"')";const em=s.querySelector('em');if(em)em.remove()}})}};

/* ── 10. an agency's clients, sorted into who might pitch, what sectors and which markets, with filters you can tap ── */
(function(){const f=adData19;adData19=function(){return f.apply(this,arguments).map(o=>Object.assign(o,{clients:o.clients.filter(c=>!OFF21.includes(c.g))})).filter(o=>o.clients.length)}})();
const AD21={k:'',lv:'',sec:'',geo:''};
function adLv21(p){return p==='high'||p==='review'?'hot':p==='moderate'?'warm':p?'cool':'unk'}
const ADLV21=[['hot','Likely to pitch','Reviewing or likely to review soon','#e8590c'],['warm','Worth watching','Could move in the next year or two','#f59f00'],['cool','Settled','Happy where they are for now','#1971c2'],['unk','Not known','No read on these yet','#adb5bd']];
function adSec21(c){const p=PROSPECTS.find(q=>q.intel===c.r)||PROSPECTS.find(q=>norm(q.name)===norm(c.r.adv));return (p&&p.sector)||c.r.sk||'b2b'}
function adSet21(k,v){AD21[k]=AD21[k]===v?'':v;adOpen19(AD21.k,true)}
adOpen19=function(k,keep){const o=adData19().find(x=>x.k===k);if(!o)return;if(!keep||AD21.k!==k)Object.assign(AD21,{k,lv:'',sec:'',geo:''});const x=adStats19(o,'');
  const all=x.C.map(c=>Object.assign({},c,{lv:adLv21(c.r.prob),sec:adSec21(c)}));const q="'"+esc(o.k).replace(/'/g,"\\'")+"'";
  const pass=(c,skip)=>(skip==='lv'||!AD21.lv||c.lv===AD21.lv)&&(skip==='sec'||!AD21.sec||c.sec===AD21.sec)&&(skip==='geo'||!AD21.geo||c.g===AD21.geo);
  const C=all.filter(c=>pass(c));const sp=c=>+c.r.s26||0;
  /* likelihood: one stacked bar, then the counts */
  const L1=all.filter(c=>pass(c,'lv'));const lvN=ADLV21.map(([k])=>L1.filter(c=>c.lv===k).length);const tot=Math.max(1,L1.length);
  const lvBar='<div class="ad21-stack">'+ADLV21.map(([k,l,s,col],i)=>lvN[i]?'<button style="--c:'+col+';flex:'+lvN[i]+'" class="'+(AD21.lv===k?'on':'')+'" onclick="adSet21(\'lv\',\''+k+'\')" title="'+esc(l)+': '+lvN[i]+'"></button>':'').join('')+'</div>'+
    '<div class="ad21-lv">'+ADLV21.map(([k,l,s,col],i)=>'<button class="'+(AD21.lv===k?'on':'')+(lvN[i]?'':' zero')+'" style="--c:'+col+'" onclick="adSet21(\'lv\',\''+k+'\')"><i></i><b>'+lvN[i]+'</b><span>'+esc(l)+'<small>'+Math.round(100*lvN[i]/tot)+'%</small></span></button>').join('')+'</div>';
  /* sectors: bars by number of clients, with the spend */
  const L2=all.filter(c=>pass(c,'sec'));const bySec={};L2.forEach(c=>{const s=bySec[c.sec]=bySec[c.sec]||{n:0,sp:0,hot:0};s.n++;s.sp+=sp(c);if(c.lv==='hot')s.hot++});const secs=Object.entries(bySec).sort((a,b)=>b[1].n-a[1].n);const mx=Math.max(1,...secs.map(s=>s[1].n));
  const secHtml='<div class="ad21-sec">'+secs.map(([k,v],i)=>'<button class="'+(AD21.sec===k?'on':'')+'" style="--w:'+Math.round(100*v.n/mx)+'%;--i:'+i+'" onclick="adSet21(\'sec\',\''+k+'\')"><span class="t">'+esc(secLabel(k))+'</span><span class="b"><i></i></span><b>'+v.n+'</b>'+(v.hot?'<em>'+v.hot+' likely to pitch</em>':'<em class="m">'+(v.sp?money19(v.sp):'')+'</em>')+'</button>').join('')+'</div>';
  /* markets */
  const L3=all.filter(c=>pass(c,'geo'));const byG={};L3.forEach(c=>{byG[c.g]=(byG[c.g]||0)+1});const gs=Object.entries(byG).filter(([g])=>g!=='unk').sort((a,b)=>b[1]-a[1]);
  const geoHtml='<div class="ad21-geo">'+gs.map(([g,n])=>'<button class="'+(AD21.geo===g?'on':'')+'" onclick="adSet21(\'geo\',\''+g+'\')"><b>'+n+'</b><span>'+esc(GEO19_L[g]||g)+'</span></button>').join('')+(byG.unk?'<span class="ad21-gu">'+byG.unk+' market not known</span>':'')+'</div>';
  /* the clients themselves, in lanes */
  const card=c=>{const r=c.r;const p=PROSPECTS.find(z=>z.intel===r);const yrs=r.last?Math.max(0,Math.floor(daysAgo(r.last)/365)):null;const nm=p?p.name:r.adv;
    return '<div class="ad21-c"'+(p?' role="button" tabindex="0" onclick="openBrand(\''+esc(p.name).replace(/'/g,"\\'")+'\')"':'')+'>'+logo(nm,32)+'<span class="grow"><b>'+esc(nm)+'</b><small>'+esc([secLabel(c.sec).split(/,| &/)[0],c.g!=='unk'?GEO19_L[c.g]:'',r.last?(yrs<1?'Won this year':yrs+' yr'+(yrs===1?'':'s')):''].filter(Boolean).join(' · '))+'</small></span>'+(sp(c)?'<em>'+money19(sp(c))+'</em>':'')+'</div>'};
  const lanes='<div class="ad21-lanes">'+ADLV21.filter(([k])=>C.some(c=>c.lv===k)).map(([k,l,s,col])=>{const R=C.filter(c=>c.lv===k).sort((a,b)=>sp(b)-sp(a));return '<section style="--c:'+col+'"><header><i></i><b>'+esc(l)+'</b><span>'+R.length+'</span></header><small>'+esc(s)+'</small>'+R.slice(0,40).map(card).join('')+(R.length>40?'<p class="muted small">and '+(R.length-40)+' more</p>':'')+'</section>'}).join('')+'</div>';
  const on=[AD21.lv&&(ADLV21.find(z=>z[0]===AD21.lv)||[])[1],AD21.sec&&secLabel(AD21.sec),AD21.geo&&GEO19_L[AD21.geo]].filter(Boolean);
  const html='<div class="bf ad19-f ad21"><div class="ad19-fh" style="--h:'+hue(o.name)+'"><button class="icon-btn bf-x" onclick="closeOverlays()" aria-label="Close">'+ico('x')+'</button><span class="ad19-mono big">'+esc(initials(o.name.replace(/\(sample\)/i,'')))+'</span><div><small>Agencies and their clients</small><h2>'+esc(o.name)+'</h2><p>'+esc([o.network,o.group,o.holding].filter(Boolean).join(' · ')||'Media agency')+'</p></div></div>'+
    '<div class="ad19-fs"><span><b>'+all.length+'</b>client'+(all.length===1?'':'s')+'</span>'+(x.spend?'<span><b>'+money19(x.spend)+'</b>media spend they handle</span>':'')+'<span class="hot"><b>'+lvN[0]+'</b>likely to pitch</span><span><b>'+gs.length+'</b>market'+(gs.length===1?'':'s')+'</span></div>'+
    '<div class="ad21-b"><section class="ad21-p"><h4>'+ico('radar')+'How likely their clients are to pitch</h4>'+lvBar+'</section>'+
    '<div class="ad21-2"><section class="ad21-p"><h4>'+ico('layers')+'Sectors</h4>'+secHtml+'</section><section class="ad21-p"><h4>'+ico('target')+'Markets</h4>'+geoHtml+'</section></div>'+
    '<div class="ad21-on">'+(on.length?'<span>Showing '+C.length+' client'+(C.length===1?'':'s')+': '+esc(on.join(', '))+'</span><button class="link small" onclick="Object.assign(AD21,{lv:\'\',sec:\'\',geo:\'\'});adOpen19('+q+',true)">Show all</button>':'<span>Tap a bar, sector or market to narrow the clients below</span>')+'</div>'+lanes+
    '<p class="small muted" style="margin:12px 0 0">From '+esc(INTEL_NAME.toLowerCase())+'. Pitch likelihood is the chance each client reviews its agency.</p></div></div>';
  const d=$('#drawer');if(keep&&d&&d.classList.contains('on')&&d.querySelector('.ad21')){const top=d.scrollTop;d.innerHTML=html;d.scrollTop=top}else drawer(html)};

/* ── 11. Home: Plato's read on your week. Things you only see here, worked out from everything else ── */
const CH21={email:'Emails',li_connect:'LinkedIn invites',li_msg:'LinkedIn messages',call:'Calls',mail:'Direct mail',social:'Social',ad:'Ads',event:'Events'};
function inWin21(d,from,to){const t=Date.parse(d);return t>=from&&t<to}
function sigs21(){return S.accounts.flatMap(a=>(a.signals||[]).map(s=>Object.assign({a},s)))}
function week21(off){const now=Date.now();return [now-(off+1)*7*864e5,now-off*7*864e5]}
function weekStats21(off){const [f,t]=week21(off);const G=sigs21().filter(s=>s.date&&inWin21(s.date,f,t));const IN=G.filter(s=>INBOUND(s.type));
  return {eng:new Set(IN.map(s=>s.a.id)).size,talk:IN.filter(s=>TALK.includes(s.type)).length,meet:IN.filter(s=>s.type==='meeting').length,sent:S.activity.filter(x=>x.date&&inWin21(x.date,f,t)).length,leaders:IN.reduce((m,s)=>(m[s.a.name]=(m[s.a.name]||0)+1,m),{})}}
function delta21(a,b){if(!b&&!a)return '<em class="fl">no change</em>';if(!b)return '<em class="up">new</em>';const d=Math.round(100*(a-b)/b);return d===0?'<em class="fl">level</em>':'<em class="'+(d>0?'up':'dn')+'">'+(d>0?'▲ ':'▼ ')+Math.abs(d)+'%</em>'}
function spark21(vals){const mx=Math.max(1,...vals);const w=220,h=46;const pts=vals.map((v,i)=>[Math.round(i*w/(vals.length-1)),Math.round(h-4-(h-10)*v/mx)]);
  return '<svg class="hm21-sp" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true"><path d="M'+pts.map(p=>p.join(' ')).join(' L')+' L'+w+' '+h+' L0 '+h+'Z" class="a"/><path d="M'+pts.map(p=>p.join(' ')).join(' L')+'" class="l"/>'+pts.map((p,i)=>i===pts.length-1?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5"/>':'').join('')+'</svg>'}
function hmWeek21(){const A=weekStats21(0),B=weekStats21(1);const hist=[7,6,5,4,3,2,1,0].map(o=>weekStats21(o).eng);const top=Object.entries(A.leaders).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]);
  const verdict=!A.eng&&!B.eng?'Quiet so far. Engagement shows up here as soon as anyone opens, accepts or replies.':A.eng>B.eng?'More organisations engaged this week than last'+(top.length?', led by <b>'+top.map(esc).join('</b> and <b>')+'</b>':'')+'.':A.eng<B.eng?'Fewer organisations engaged than last week. '+(A.sent<B.sent?'You also sent less: '+A.sent+' touchpoints against '+B.sent+'.':'Worth changing the message, not the volume.'):'Steady on last week'+(top.length?', with <b>'+top.map(esc).join('</b> and <b>')+'</b> the most active':'')+'.';
  const m=(l,a,b)=>'<div class="hm21-m"><small>'+l+'</small><b>'+a+'</b>'+delta21(a,b)+'</div>';
  return '<article class="hm21-c wide"><header><span class="hm21-k">'+ico('pulse')+'This week against last</span></header><p class="hm21-v">'+verdict+'</p><div class="hm21-ms">'+m('Organisations engaging',A.eng,B.eng)+m('Replies and calls',A.talk,B.talk)+m('Meetings',A.meet,B.meet)+m('Touchpoints sent',A.sent,B.sent)+'</div><div class="hm21-spw">'+spark21(hist)+'<small>Organisations engaging, last 8 weeks</small></div></article>'}
function hmTarget21(){const P=pipe();const lost=S.opps.filter(o=>o.lane==='lost').length;const won=P.won.length;const rate=lost&&won+lost>=3?Math.min(.6,Math.max(.1,won/(won+lost))):.25;const avg=won?P.wonVal/Math.max(1,won):(P.active.length?P.val/P.active.length:0);
  const fy=fyStart();const end=new Date(fy.getFullYear()+1,fy.getMonth(),1);const mLeft=Math.max(1,Math.round((end-Date.now())/(30.4*864e5)));const gap=Math.max(0,P.target-P.wonVal);
  if(!P.target)return '<article class="hm21-c"><header><span class="hm21-k">'+ico('target')+'Path to target</span></header><p class="hm21-v">Set a new business target and Plato works out how many conversations it takes to hit it.</p><button class="btn btn-line btn-sm" onclick="go(\'settings\')">Set your target</button></article>';
  if(!gap)return '<article class="hm21-c good"><header><span class="hm21-k">'+ico('trophy')+'Path to target</span></header><p class="hm21-v"><b>You have hit this year’s target.</b> '+money(P.wonVal,1)+' won against '+money(P.target,1)+'. Everything from here is upside.</p></article>';
  const cover=Math.min(999,Math.round(100*P.weighted/gap));const need=avg?Math.ceil(Math.max(0,gap-P.weighted)/avg/rate):0;const perM=Math.ceil(need/mLeft);
  return '<article class="hm21-c"><header><span class="hm21-k">'+ico('target')+'Path to target</span></header><div class="hm21-g"><svg viewBox="0 0 120 64" aria-hidden="true"><path d="M10 58 A50 50 0 0 1 110 58" class="t"/><path d="M10 58 A50 50 0 0 1 110 58" class="v" style="stroke-dasharray:'+Math.round(157*Math.min(1,cover/100))+' 200"/></svg><b>'+cover+'%</b><small>of the gap covered by weighted pipeline</small></div>'+
    '<p class="hm21-v">'+money(gap,1)+' to go in '+mLeft+' month'+(mLeft===1?'':'s')+'. '+(need?'At '+(lost?'your ':'a typical ')+Math.round(rate*100)+'% win rate and '+money(avg,1)+' average deal, that is about <b>'+need+' more pitch'+(need===1?'':'es')+'</b>, or '+perM+' a month.':'Your weighted pipeline covers it. Keep it moving.')+'</p></article>'}
function hmMarket21(){const P=S.setup.profile||{};const secs=new Set([...(P.sectors||[]),...S.campaigns.flatMap(c=>campSecs(c))]);const pool=PROSPECTS.filter(p=>secs.has(p.sector)&&!isAgency18(p)&&geoOn21(p));
  const hot=pool.filter(hot21);const nw=pool.filter(p=>p.nt&&p.nt!=='none'&&monthsAgo(p.nd)<=1);const mine=new Set(S.campaigns.flatMap(c=>campTargets(c).map(a=>norm(a.name))));const hotFree=hot.filter(p=>!mine.has(norm(p.name)));
  const bySec={};hot.forEach(p=>bySec[p.sector]=(bySec[p.sector]||0)+1);const ts=Object.entries(bySec).sort((a,b)=>b[1]-a[1])[0];
  let ag='';if(typeof intelOn==='function'&&intelOn()){const M={};pool.filter(p=>p.intel&&p.intel.agency&&hot21(p)).forEach(p=>{const k=p.intel.agency;M[k]=(M[k]||0)+1});const T=Object.entries(M).sort((a,b)=>b[1]-a[1]).slice(0,3);
    if(T.length)ag='<div class="hm21-ag"><small>Agencies with the most clients likely to move</small>'+T.map(([n,k])=>'<span><i style="--h:'+hue(n)+'">'+esc(initials(n))+'</i>'+esc(n)+'<b>'+k+'</b></span>').join('')+'</div>'}
  return '<article class="hm21-c"><header><span class="hm21-k">'+ico('radar')+'Your market right now</span></header><div class="hm21-big"><b>'+hot.length+'</b><span>brands in your sectors look likely to review their agency'+(ts?', most in <b>'+esc(secLabel(ts[0]).toLowerCase())+'</b>':'')+'</span></div>'+
    '<p class="hm21-v">'+(hotFree.length?'<b>'+hotFree.length+'</b> of them are on none of your campaigns. ':'You already target every one of them. ')+(nw.length?nw.length+' brand'+(nw.length===1?'':'s')+' in your sectors made news in the last month.':'')+'</p>'+ag+
    (hotFree.length?'<button class="btn btn-line btn-sm" onclick="go(\'insights\');setTimeout(()=>{const e=document.getElementById(\'in-likely\');e&&e.scrollIntoView({behavior:\'smooth\'})},300)">See who is likely to pitch'+ico('arrow','a')+'</button>':'')+'</article>'}
function hmCold21(){const R=ranked().filter(x=>x.s.heat>=2&&S.campaigns.some(c=>c.targets.includes(x.a.id))).map(x=>({a:x.a,h:x.s.heat,d:daysAgo(lastTouch(x.a))})).filter(x=>x.d>=10).sort((a,b)=>b.h-a.h||b.d-a.d).slice(0,4);
  return '<article class="hm21-c full'+(R.length?'':' slim')+'"><header><span class="hm21-k">'+ico('clock')+'Going cold</span></header>'+(R.length?'<p class="hm21-v">Warm organisations nobody has touched in 10 days or more. One message now saves the work it took to warm them up.</p><div class="hm21-l">'+R.map(x=>'<button onclick="openBrand(\''+esc(x.a.name).replace(/'/g,"\\'")+'\')">'+logo(x.a,28)+'<span class="grow"><b>'+esc(x.a.name)+'</b><small>Heat '+x.h+'/5</small></span><em>'+x.d+' days</em></button>').join('')+'</div>':'<p class="hm21-v">Nobody warm has gone quiet on you. Every engaged organisation has had a touch in the last 10 days.</p>')+'</article>'}
function hmHidden21(){const c=curCamp();const mine=new Set(S.campaigns.flatMap(x=>campTargets(x).map(a=>norm(a.name))));const P=S.setup.profile||{};const secs=new Set([...(P.sectors||[]),...S.campaigns.flatMap(x=>campSecs(x))]);
  const L=PROSPECTS.filter(p=>secs.has(p.sector)&&!isAgency18(p)&&geoOn21(p)&&!mine.has(norm(p.name))).map(p=>({p,f:fitP(p)})).filter(x=>x.f&&x.f.s>=70&&(hot21(x.p)||news21(x.p))).sort((a,b)=>(hot21(b.p)-hot21(a.p))||b.f.s-a.f.s).slice(0,4);
  if(!L.length||!c)return '';return '<article class="hm21-c"><header><span class="hm21-k">'+ico('eye')+'Hiding in plain sight</span></header><p class="hm21-v">Strong fits with a reason to talk now, on none of your campaigns.</p><div class="hm21-l">'+L.map(x=>'<div>'+logo(x.p.name,28)+'<span class="grow"><b>'+esc(x.p.name)+'</b><small>'+esc(hot21(x.p)?'Likely to review their agency':'News in the last 3 months')+' · fit '+x.f.s+'</small></span><button class="btn btn-ghost btn-xs" data-n="'+esc(x.p.name)+'" onclick="plAdd21(\''+c.id+'\',[this.dataset.n],this)">'+ico('plus')+'Add</button></div>').join('')+'</div><small class="hm21-s">Adds to '+esc(c.name)+'</small></article>'}
function hmWorks21(){const A=S.activity.filter(x=>x.accountId&&CH21[x.type]);if(A.length<5)return '<article class="hm21-c"><header><span class="hm21-k">'+ico('bulb')+'What is working</span></header><p class="hm21-v">Once you have sent a few touchpoints, Plato compares channels here: which one gets brands to respond, and which day replies come in.</p></article>';
  const by={};A.forEach(x=>{const k=x.type;const b=by[k]=by[k]||{acc:new Set(),hit:new Set()};b.acc.add(x.accountId);const a=accountById(x.accountId);const t=Date.parse(x.date);if(a&&(a.signals||[]).some(s=>INBOUND(s.type)&&Date.parse(s.date)>=t&&Date.parse(s.date)-t<=14*864e5))b.hit.add(x.accountId)});
  const R=Object.entries(by).filter(([,b])=>b.acc.size>=2).map(([k,b])=>({k,n:b.acc.size,r:b.hit.size/b.acc.size})).sort((a,b)=>b.r-a.r);
  const days=[0,0,0,0,0,0,0];sigs21().filter(s=>TALK.includes(s.type)&&s.date).forEach(s=>days[new Date(s.date).getDay()]++);const bd=days.indexOf(Math.max(...days));const DN=['Sundays','Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays'];
  const one=r=>r>=.5?'1 in 2':r>0?'1 in '+Math.max(2,Math.round(1/r)):'none';
  return '<article class="hm21-c"><header><span class="hm21-k">'+ico('bulb')+'What is working</span></header>'+(R.length?'<p class="hm21-v"><b>'+esc(CH21[R[0].k])+'</b> get a response from '+Math.round(100*R[0].r)+'% of the brands they reach'+(R[1]&&R[R.length-1].r<R[0].r?', against '+Math.round(100*R[R.length-1].r)+'% for '+esc(CH21[R[R.length-1].k].replace(/^(?!LinkedIn)\w/,m=>m.toLowerCase())):'')+'.'+(Math.max(...days)>=3?' Replies come in most on <b>'+DN[bd]+'</b>.':'')+'</p>':'')+
    '<div class="hm21-ch">'+R.slice(0,5).map(r=>'<div><span>'+esc(CH21[r.k])+'</span><i><u style="width:'+Math.max(3,Math.round(100*r.r))+'%"></u></i><b>'+Math.round(100*r.r)+'%</b></div>').join('')+'</div><small class="hm21-s">Share of brands that responded within 14 days of each channel</small></article>'}
function homeRead21(){if(!S.campaigns.length)return '';let parts=[];try{parts=[hmWeek21(),hmTarget21(),hmMarket21(),hmHidden21(),hmWorks21(),hmCold21()]}catch(e){console.error(e);return ''}
  return '<section class="hm21" data-tour="read"><div class="sec-h"><h2 class="h-m">Plato’s read on <span class="serif">your week.</span></h2><p class="muted small">Only here: what changed, where your next win comes from, and what you would miss if you did not look.</p></div><div class="hm21-grid">'+parts.filter(Boolean).join('')+'</div></section>'}
(function(){const f=VIEWS.home;VIEWS.home=function(){let h=String(f.apply(this,arguments));const m='<section class="k13" data-tour="numbers">';const i=h.indexOf(m);const r=homeRead21();if(!r)return h;return i>-1?h.slice(0,i)+r+h.slice(i):h+r}})();

/* ── 12. decision makers, dependable: confirm the roles first, a search that always finishes, and nobody dropped for a near-miss title ── */
function profTitles21(){const P=S.setup.profile||{};const out=[];(P.roles||[]).forEach(k=>{const parts=String((L_ROLES[k]||{}).label||k).split(/\s+or\s+|,\s*|\s*\/\s*/).map(x=>x.trim()).filter(Boolean);if(!parts.length)return;
    const pre=(parts[0].match(/^(head of|director of|vp of)\s+/i)||[''])[0];const suf=(parts[parts.length-1].match(/\s(manager|director|lead|officer|executive)$/i)||[''])[0];
    parts.forEach((x,i)=>{const lv=LVL21.test(x.toLowerCase())||/^(cmo|ceo|cfo|cto|cdo|coo)$/i.test(x);out.push(lv?x:pre&&i>0?pre+x:suf&&i<parts.length-1?x+suf:x)})});
  return [...new Set(out)].filter(s=>s.length>1).slice(0,12)}
roleTitles21=function(){const c=typeof curCamp==='function'?curCamp():null;if(c&&Array.isArray(c.dmTitles21)&&c.dmTitles21.length)return c.dmTitles21.slice(0,12);return profTitles21()};
/* one search, start to finish: the titles you confirmed, a time limit, and everyone at the company kept */
ampFindPeople=async function(a){const have=(livePeople(a.name)||[]).map(p=>p.name).concat((a.people||[]).map(p=>p.name));let T=roleTitles21();if(T.length<4)T=[...new Set(T.concat(myDiscs().flatMap(k=>DISC[k].titles)))].slice(0,8);
  const call=ampCall('find-people',{company:a.name,domain:domainOf(a),currentCompanyOnly:true,titles:T,roles:S.setup.profile.roles,limit:15,withPhotos:true,exclude:have.slice(0,60)});
  const j=await Promise.race([call,new Promise((_,rej)=>setTimeout(()=>rej(new Error('The search is taking longer than usual. Try again in a minute.')),75000))]);dmCount18();
  const raw=(j.people||[]).map(p=>({headline:p.headline||'',about:String(p.summary||p.about||'').slice(0,600),location:p.location||'',since:p.startDate||p.since||'',name:p.name,role:p.title||p.headline||'',company:p.company||p.currentCompany||p.organization||'',li:p.linkedin||p.linkedinUrl||'',email:p.email,verified:!!p.verified,photo:photoOf18(p)})).filter(p=>p.name);
  const atCo=raw.filter(p=>coMatch18(p.company,a)&&!DM_BAD18.test(p.role));const keep=atCo.map(p=>Object.assign(p,{fit:roleScore18(p.role)})).sort((x,y)=>y.fit-x.fit).slice(0,15);
  keep.note=(j.note||'')+(raw.length>atCo.length?(j.note?' ':'')+(raw.length-atCo.length)+' left out: they no longer work at '+a.name+'.':'');keep.raw21=raw.length;return keep};
/* a clock on the search, so it never looks stuck */
let DMT21=0;function dmTick21(){clearInterval(DMT21);DMT21=setInterval(()=>{const ids=Object.keys(DM_BUSY18);if(!ids.length){clearInterval(DMT21);return}ids.forEach(id=>{const el=document.querySelector('#dm18-'+id+' .dm18-busy small');if(!el)return;const s=Math.round((Date.now()-DM_BUSY18[id])/1000);
  el.textContent='Looking for '+roleTitles21().slice(0,3).join(', ')+' · '+s+'s'+(s>=8?'. LinkedIn searches take 15 to 30 seconds':'')})},1000)}
/* confirm the roles before the first search in each campaign */
function dmTitlesHtml21(c){const T=roleTitles21();return '<div class="rt21-c" id="rt21C">'+T.map((t,i)=>'<span class="rt21-t">'+esc(t)+'<button aria-label="Remove '+esc(t)+'" onclick="rtDel21('+i+')">'+ico('x')+'</button></span>').join('')+'<span class="rt21-add"><input class="inp sm" id="rt21I" placeholder="Add a role, e.g. Head of Brand" onkeydown="if(event.key===\'Enter\'){event.preventDefault();rtAdd21()}"><button class="btn btn-line btn-xs" onclick="rtAdd21()">'+ico('plus')+'Add</button></span></div>'}
function rtSave21(L){const c=curCamp();if(!c)return;c.dmTitles21=[...new Set(L.map(x=>String(x).trim()).filter(Boolean))].slice(0,12);save();const el=$('#rt21C');if(el)el.outerHTML=dmTitlesHtml21(c);const n=$('#rt21N');if(n)n.textContent=c.dmTitles21.length}
function rtDel21(i){const L=roleTitles21().slice();L.splice(i,1);rtSave21(L)}
function rtAdd21(){const i=$('#rt21I');const v=i&&i.value.trim();if(!v)return;rtSave21(roleTitles21().concat(v.split(/,\s*/)));setTimeout(()=>{const j=$('#rt21I');j&&j.focus()},30)}
function rtReset21(){const c=curCamp();if(c){delete c.dmTitles21;save()}const el=$('#rt21C');if(el)el.outerHTML=dmTitlesHtml21(c)}
function dmConfirm21(aid){const c=curCamp();const a=aid?accountById(aid):null;
  modal('<h2>Who should Nora look for?</h2><p class="sub">These are the job titles Nora searches LinkedIn for'+(a?' at <b>'+esc(a.name)+'</b>':'')+'. They come from your agency profile. Remove any that are wrong, add the ones you sell to, then search.</p>'+dmTitlesHtml21(c)+
    '<p class="small muted" style="margin-top:10px">Saved for '+esc(c.name)+'. You can change them any time at the top of Find decision makers.</p>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="rtReset21()">Reset to my profile</button><button class="btn btn-primary" onclick="dmGo21(\''+(aid||'')+'\')">'+ico('search')+'Search for these roles</button></div>')}
function dmGo21(aid){const c=curCamp();if(!roleTitles21().length){toast('Add at least one role');return}c.dmTitles21=roleTitles21();c.dmOk21=1;save();closeOverlays();if(aid)findDM(aid);else go('prospects','people',true)}
(function(){const f=findDM;findDM=async function(aid){const c=curCamp();if(c&&!c.dmOk21){dmConfirm21(aid);return}setTimeout(dmTick21,50);return f.apply(this,arguments)}})();
/* the roles, always visible at the top of the step */
(function(){const f=peopleView;peopleView=function(c){const h=f.apply(this,arguments);if(!campTargets(c).length)return h;const T=roleTitles21();
  const bar='<div class="rt21">'+ico('target')+'<div class="grow"><b>Nora looks for <span id="rt21N">'+T.length+'</span> role'+(T.length===1?'':'s')+(c.dmOk21?'':' <em>Confirm before you search</em>')+'</b>'+dmTitlesHtml21(c)+'</div>'+(c.dmOk21?'':'<button class="btn btn-primary btn-sm" onclick="dmGo21()">'+ico('check')+'These are right</button>')+'</div>';
  const i=h.indexOf('<div class="sm18-intro">');if(i<0)return bar+h;const j=h.indexOf('</div></div>',i);return j>-1?h.slice(0,j+12)+bar+h.slice(j+12):bar+h}})();
