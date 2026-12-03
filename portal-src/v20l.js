/* ═══════════ v20l: alerts get their own page, Insights & Signals as tiles, a cleaner agency directory, and Gus pinpointed ═══════════ */

/* ── Alerts and notifications, under Team ── */
VIEWS.alerts20=function(){let body='';try{body=String(SET_alerts())}catch(e){body='<div class="card empty">Could not load your alert settings.</div>'}
  const D=digestPrefs();const on=!!D.on;const fq={daily:'Every day',weekly:'Every week',fortnightly:'Every two weeks',monthly:'Every month'}[D.freq]||'Every week';
  const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  return secHead('alerts20','Alerts and <span class="serif">notifications.</span>')+
    '<div class="al20-top"><div class="al20-t'+(on?' on':'')+'"><span class="al20-i">'+ico('mail')+'</span><div class="grow"><b>Your digest</b><p>'+(on?esc(fq)+(D.freq==='daily'?'':', on '+days[D.day||1])+' at '+String(D.hour==null?8:D.hour).padStart(2,'0')+':00, to '+esc(D.email||'you'):'Off. A short summary of what moved for new business, on your schedule.')+'</p></div><button class="toggle'+(on?' on':'')+'" role="switch" aria-checked="'+on+'" aria-label="Email digest" onclick="setDg(\'on\','+(!on)+')"></button></div>'+
    '<div class="al20-t"><span class="al20-i">'+ico('bell')+'</span><div class="grow"><b>In Plato</b><p>The bell, pop-ups and Plato’s nudges, as things happen.</p></div></div>'+
    '<div class="al20-t"><span class="al20-i">'+ico('bolt')+'</span><div class="grow"><b>Instant alerts</b><p>Email or WhatsApp the moment a prospect warms up.</p></div></div></div>'+
    '<div class="al20-b">'+body+'</div>'};
(function(){const f=go;go=function(k,arg,quiet){if(k==='settings'&&arg==='alerts')return f.call(this,'alerts20',null,quiet);return f.apply(this,arguments)}})();

/* ── Insights & Signals, as tiles ── */
const IN_T20=[
  {k:'pros',t:'Your prospects',ic:'target',d:'What is happening at the brands on your list',sel:['#in-pros'],col:'#2c56ed'},
  {k:'likely',t:'Likely to pitch',ic:'bolt',d:'Brands that look ready to review their agencies',sel:['#in-likely'],col:'#e8590c'},
  {k:'agencies',t:'Agencies and their clients',ic:'people',d:'Who holds the brands you want, and whose clients may move',sel:['#ad20'],col:'#7950f2'},
  {k:'sig',t:'Signals',ic:'pulse',d:'Who is warming up, from your outreach and the news',sel:['#in-sig','.ib18','.ih18','.ig18'],col:'#e03131'},
  {k:'choose',t:'Help them choose you',ic:'star',d:'Ways to use what you know so they pick you',sel:['#in-choose'],col:'#0f8a5f'},
  {k:'guides',t:'Guides from Scope & Lens',ic:'doc',d:'Short reads on winning new business',sel:['#in-guides'],col:'#0c8599'}];
let IN_TAB20='pros';
function inTab20(k){IN_TAB20=k;if(k==='agencies'){AD19.open=true}go('insights',null,true);setTimeout(()=>{const e=$('.in20-pane');e&&e.scrollIntoView({behavior:'smooth',block:'start'})},40)}
function inPeek20(k){const c=curCamp();try{
  if(k==='pros'){const n=c?campTargets(c).length:0;return n?n+' brand'+(n===1?'':'s')+' on your list':'No brands picked yet'}
  if(k==='likely'){const n=PROSPECTS.filter(p=>!isAgency18(p)&&pitch18(p).s>=60).length;return n?n+' look ready to move':''}
  if(k==='agencies'){if(!(typeof intelOn==='function'&&intelOn()))return 'Part of pitch intelligence';const n=adData19().length;return n+' agenc'+(n===1?'y':'ies')}
  if(k==='sig'){const n=(S.signals||[]).length;return n?n+' signal'+(n===1?'':'s'):''}}catch(e){}return ''}
function inPick20(c){const tg=c?campTargets(c):[];
  if(!c)return '<div class="in20-pick">'+agentFace('prospects',40,{badge:false})+'<div class="grow"><b>Start a campaign to get pinpointed insights</b><p>Plato tailors everything here to the brands you pick.</p></div><button class="btn btn-primary" onclick="newCampaignFlow()">'+ico('plus')+'New campaign</button></div>';
  if(tg.length<3)return '<div class="in20-pick">'+agentFace('prospects',40,{badge:false})+'<div class="grow"><b>Pick your prospects for pinpointed insights</b><p>'+(tg.length?'You have '+tg.length+' brand'+(tg.length===1?'':'s')+' on your list. Add a few more and':'Choose the brands you want to win and')+' Plato watches their news, hires and agency moves for you.</p></div><button class="btn btn-primary" onclick="go(\'prospects\',\'brands\')">'+ico('target')+'Pick prospects</button></div>';
  return '<div class="in20-pick on">'+ico('check')+'<div class="grow"><b>Pinpointed to '+tg.length+' brands in '+esc(c.name)+'</b><p>'+tg.slice(0,6).map(a=>esc(a.name)).join(', ')+(tg.length>6?' and '+(tg.length-6)+' more':'')+'.</p></div><button class="btn btn-line btn-sm" onclick="go(\'prospects\',\'brands\')">Change</button></div>'}
(function(){const f=VIEWS.insights;VIEWS.insights=function(a){const h=String(f.apply(this,arguments));if(a==='agencies')return h;
  try{const t=document.createElement('template');t.innerHTML=h;const R=t.content;const sh=R.querySelector('.sh');const nav=R.querySelector('.in20-nav');if(nav)nav.remove();R.querySelectorAll('.ins19-tabs').forEach(e=>e.remove());
    const cur=IN_T20.find(x=>x.k===IN_TAB20)||IN_T20[0];if(cur.k==='agencies')AD19.open=true;
    const pane=document.createElement('div');pane.className='in20-pane';pane.style.setProperty('--c',cur.col);
    pane.innerHTML='<div class="in20-ph"><span class="in20-pi">'+ico(cur.ic)+'</span><div><b>'+esc(cur.t)+'</b><small>'+esc(cur.d)+'</small></div></div>';
    cur.sel.forEach(s=>R.querySelectorAll(s).forEach(e=>pane.appendChild(e)));
    IN_T20.filter(x=>x!==cur).forEach(x=>x.sel.forEach(s=>R.querySelectorAll(s).forEach(e=>e.remove())));
    const grid=document.createElement('div');grid.className='in20-tg';
    grid.innerHTML=IN_T20.map(x=>{const pk=inPeek20(x.k);return '<button class="in20-tile'+(x===cur?' on':'')+'" style="--c:'+x.col+'" aria-pressed="'+(x===cur)+'" onclick="inTab20(\''+x.k+'\')"><span class="in20-ti">'+ico(x.ic)+'</span><b>'+esc(x.t)+'</b><small>'+esc(x.d)+'</small>'+(pk?'<em>'+esc(pk)+'</em>':'')+'</button>'}).join('');
    const pick=document.createElement('div');pick.innerHTML=inPick20(curCamp());
    const after=sh?sh:null;const frag=document.createDocumentFragment();frag.appendChild(pick.firstChild);frag.appendChild(grid);frag.appendChild(pane);
    if(after&&after.parentNode)after.parentNode.insertBefore(frag,after.nextSibling);else R.insertBefore(frag,R.firstChild);
    return t.innerHTML}catch(e){return h}}})();
/* the old toggle on the agencies section opens it in place */
(function(){const f=adToggle20;adToggle20=function(){if(IN_TAB20==='agencies'){AD19.open=true;go('insights',null,true);return}return f.apply(this,arguments)}})();

/* ── the agency directory: clean names, no blanks, no duplicates, real logos ── */
const AG_NULL20=/^(null|undefined|none|n\/?a|tbc|tba|unknown|not known|in.?house|-+|—|0|\.)$/i;
function agKey20b(v){return String(v||'').toLowerCase().replace(/&/g,' and ').replace(/\b(ltd|limited|plc|llc|inc|uk|group)\b\.?/g,' ').replace(/[^a-z0-9]+/g,' ').trim()}
function agNice20(a,b){const s=v=>v?(/[a-z]/.test(v)&&/[A-Z]/.test(v)?2:0)-(/\b(ltd|limited|plc)\b/i.test(v)?1:0):-9;return s(a)>=s(b)?a:b}
let AGC20={};
(function(){const f=adData19;adData19=function(){const D=f.apply(this,arguments);if(D._clean20)return D;if(AGC20.a===D[0]&&AGC20.n===D.length&&AGC20.out)return AGC20.out;const M=new Map();
  D.forEach(o=>{const nm=String(o.name||'').replace(/\s+/g,' ').trim();if(!nm||AG_NULL20.test(nm))return;const k=agKey20b(nm);if(!k)return;let m=M.get(k);
    if(!m){m=Object.assign({},o,{name:nm,clients:[]});M.set(k,m)}else{m.name=agNice20(nm,m.name);m.holding=m.holding||o.holding;m.group=m.group||o.group;m.network=m.network||o.network}
    o.clients.forEach(c=>{const adv=String((c.r&&c.r.adv)||'').replace(/\s+/g,' ').trim();if(!adv||AG_NULL20.test(adv))return;const ck=agKey20b(adv);const was=m.clients.find(x=>agKey20b(x.r.adv)===ck);
      if(!was)m.clients.push(c);else if((+c.r.s26||0)>(+was.r.s26||0)||(!was.r.last&&c.r.last)){const i=m.clients.indexOf(was);m.clients[i]=c}})});
  const out=[...M.values()].filter(o=>o.clients.length);out._clean20=1;AGC20={a:D[0],n:D.length,out};try{if(typeof ADC19!=='undefined'&&ADC19&&ADC19.data===D)ADC19.data=out}catch(e){}return out}})();
function agLogo20(name,sz){const n=String(name||'').replace(/\s*\(sample\)\s*$/i,'');const live=!DEMO_MODE&&typeof isLive==='function'&&isLive();const d=(typeof DOMAINS!=='undefined'&&DOMAINS[n])||((S&&S.domains)||{})[norm(n)]||'';
  if(d)return logo({name:n,domain:d},sz);if(!live)return '<span class="lg" style="width:'+sz+'px;height:'+sz+'px;--h:'+hue(n)+'"><b>'+esc(initials(n))+'</b></span>';
  return '<span class="lg" style="width:'+sz+'px;height:'+sz+'px;--h:'+hue(n)+'"><img src="/api/logo?v=7&n='+encodeURIComponent(n)+'" alt="" loading="lazy" decoding="async" data-n="'+esc(n)+'" onload="lgCheck(this)" onerror="lgFail(this)"></span>'}
(function(){const f=adTile19;adTile19=function(x,i){let h=String(f.apply(this,arguments));const o=x.o;
  return h.replace(/<span class="ad19-mono">[\s\S]*?<\/span>/,'<span class="ad20-lgw">'+agLogo20(o.name,64)+'</span>').replace('class="ad19-c"','class="ad19-c ad20-card"')}})();

/* ── Gus, pinpointed to the campaign: its sectors, its problem, its people ── */
function gusCtx20(c){const I=agInfo(),X=cx18(),P=S.setup.profile;const tg=campTargets(c);
  const titles=(c&&Array.isArray(c.dmTitles21)&&c.dmTitles21.length?c.dmTitles21:(typeof roleTitles21==='function'?roleTitles21():[])).slice(0,8);
  const ls=id=>{try{return ls20Get(id)}catch(e){return []}};
  return {campaign:c&&c.name||'',campSectors:campSecs(c).map(secLabel),titles,brands:tg.slice(0,10).map(a=>a.name),triggers:ls('triggers').slice(0,6),best:(P.discs||[]).map(k=>(DISC[k]||{}).l).filter(Boolean).slice(0,6),
    offers:ls('offers20').concat(ls('doors20')).slice(0,6),channels:[...new Set(((c&&c.reach&&c.reach.ch)||[]).map(k=>(REACH_CH.find(x=>x.k===k)||{l:k}).l))],numbers:ls('numbers').slice(0,5),
    roles:titles.length?titles:undefined,sectors:campSecs(c).map(secLabel)}}
(function(){const f=api;api=function(path,opts){try{if(path==='assets'&&opts&&opts.body&&typeof opts.body==='object'){const c=curCamp();if(c){const g=gusCtx20(c);Object.keys(g).forEach(k=>{if(g[k]!==undefined)opts.body[k]=g[k]})}}}catch(e){}return f.apply(this,arguments)}})();
(function(){const f=cvCtx;cvCtx=function(c){const r=f.apply(this,arguments);try{const T=c&&Array.isArray(c.dmTitles21)&&c.dmTitles21.length?c.dmTitles21:null;if(T){r.role=T[0];r.roleP=T.length>1?T.slice(0,2).join(' and '):T[0]}
  const cs=c&&c.sectors&&c.sectors.filter(k=>typeof CV_LEX!=='undefined'&&CV_LEX[k]);if(cs&&cs.length&&!cs.includes(r.sec)){r.sec=cs[0];r.secL=secLabel(cs[0]);r.L=CV_LEX[cs[0]]}}catch(e){}return r}})();
