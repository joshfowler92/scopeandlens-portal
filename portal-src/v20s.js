/* ═══════════ v20s: Plato Prospect & Pitch Intelligence, and the prospect card rebuilt ═══════════
   One profile per brand, merged on the server from Nielsen Ad Intel (UK), COMvergence Spotlight and GAMA, and the
   COMvergence Pitch Predictor. The licensed data never ships in the page: only the profiles a person opens are fetched.
   One function decides timing, so the card, the fit breakdown and the brand file can never disagree. */

IC.leaf=IC.leaf||'<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l7-7"/>';
/* ── the data ── */
const INT2={idx:null,map:null,prof:{},on:false,meta:null};
function k20(n){let s=String(n||'').toLowerCase().replace(/&/g,' and ').replace(/’/g,"'").replace(/\(.*?\)/g,' ').replace(/[^a-z0-9' ]+/g,' ').replace(/'/g,'');
  s=s.replace(/\b(ltd|limited|plc|llp|llc|inc|corp|corporation|co|company|uk|u k|gb|group|holdings?|international|intl|the|sa|ag|gmbh|nv|bv|se|spa|ab|as|oy)\b/g,' ');return s.replace(/\s+/g,' ').trim()}
async function int2Load(){try{if(DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;const j=await api('intel?v2=index');INT2.why=j&&j.why||'';if(j&&j.enabled){INT2.on=true;INT2.idx=j.index||[];INT2.meta=j.meta;INT2.map=new Map(INT2.idx.map(x=>[x.k,x]));try{fmRestore20()}catch(e){}
  try{if(VIEW==='prospects'||VIEW==='find20')go(VIEW,VIEW_ARG,true)}catch(e){}}}catch(e){}}
setTimeout(int2Load,1800);
function int2Of(name){if(!INT2.map||!name)return null;return INT2.map.get(k20(name))||null}
async function int2Prof(names){if(!INT2.on)return;const ks=[...new Set(names.map(k20))].filter(k=>INT2.map.has(k)&&!(k in INT2.prof));if(!ks.length)return;
  for(let i=0;i<ks.length;i+=25){const part=ks.slice(i,i+25);try{const j=await api('intel?v2=p&k='+encodeURIComponent(part.join('|')));part.forEach(k=>INT2.prof[k]=(j.profiles||{})[k]||null)}catch(e){part.forEach(k=>INT2.prof[k]=null)}}}
function int2P(name){return INT2.prof[k20(name)]||null}
const DSRC20={nielsen:['Nielsen Ad Intel','nielsen.com'],comv:['COMvergence','comvergence.net'],li:['LinkedIn','linkedin.com'],news:['Google News','news.google.com'],plato:['Plato','scopeandlens.com']};
function srcChip20(k){const s=DSRC20[k];return s?'<span class="src20">'+logo({name:s[0],domain:s[1]},18)+esc(s[0])+'</span>':''}
const money20=(v,cur)=>{cur=cur||'£';if(v==null||isNaN(v))return '';const a=Math.abs(v);return cur+(a>=1e9?(v/1e9).toFixed(1)+'bn':a>=1e6?(v/1e6).toFixed(a>=1e7?0:1)+'m':a>=1e3?Math.round(v/1e3)+'k':Math.round(v))};

/* ── pitch likelihood for every brand: COMvergence where it has a call, otherwise Plato's estimate from the same kinds of signal ── */
pitch18=(function(f){return function(p){const r=f.apply(this,arguments);if(!p||r.src==='data')return r;const e=int2Of(p.name);if(!e||!e.est)return r;
  const lvl={High:'high',Moderate:'med',Unlikely:'low'}[e.est];const pr=int2P(p.name);const why=(pr&&pr.why)||[];
  return Object.assign({},r,{lvl,l:{high:'High',med:'Medium',low:'Low'}[lvl],src:'plato',short:'Plato estimate from media data',b:why.length?why.map(w=>w[1]):r.b,ticks:why})}})(pitch18);

/* ── timing: one answer, everywhere ── */
function timing20(p){if(!p)return {k:'seed',l:'Plant the seed',s:'A good time to start a conversation for later',pts:3};let pl={lvl:'low'};try{pl=pitch18(p)}catch(e){}
  let nn=null;try{nn=notNow18(p)}catch(e){}let bn=null;try{bn=bestNews18(p)[0]}catch(e){}const ago=bn?monthsAgo(String(bn.date||'').slice(0,7)):99;
  if(nn)return {k:'seed',l:'Plant the seed',s:'Just chose an agency. Be useful now, be first in line next time',pts:2,c:'#e8590c'};
  if(pl.lvl==='high')return {k:'now',l:'Good moment',s:'Likely to review its agencies soon',pts:10,c:'#2f9e44'};
  if(bn&&ago<=3)return {k:'now',l:'Good moment',s:'Fresh news to mention',pts:10,c:'#2f9e44'};
  if(pl.lvl==='med'||bn)return {k:'warm',l:'Worth a nudge',s:bn?'News in the last six months to build on':'Could review in the next 18 months',pts:6,c:'#f08c00'};
  return {k:'seed',l:'Plant the seed',s:'Nothing pressing, a good time to start a conversation for later',pts:3,c:'#7950f2'}}
fitP=(function(f){return function(p){const x0=f.apply(this,arguments);if(!x0||!x0.parts)return x0;const x=Object.assign({},x0,{parts:x0.parts.slice(),why:(x0.why||[]).slice()});const t=timing20(p);const i=x.parts.findIndex(q=>q.k==='time');
  if(i>-1){const old=x.parts[i].pts;x.parts[i]=Object.assign({},x.parts[i],{pts:t.pts,t:t.l+': '+t.s.charAt(0).toLowerCase()+t.s.slice(1)});x.s=Math.max(0,Math.min(100,Math.round((+x.s||0)-(+old||0)+(+t.pts||0))))}
  const e=int2Of(p.name);if(e&&!x.parts.some(q=>q.k==='media')){const big=(e.uk||0)>=1e6||(e.usd||0)>=5;x.parts.push({k:'media',l:'Media budget',pts:0,max:0,t:e.uk?'Spends about '+money20(e.uk)+' a year on UK offline media':'Global media budget about $'+e.usd+'m',info:1});if(big)x.why=[['pound','Real media budget']].concat(x.why||[]).slice(0,3)}
  return x}})(fitP);

/* ── why now: always a genuine, useful reason, never "a quiet account is easier" ── */
function whyNow20(p){const t=timing20(p);let bn=null;try{bn=bestNews18(p)[0]}catch(e){}const pl=pitch18(p);const e=int2Of(p.name);
  if(bn)return {h:t.l,b:'They are in the news: '+String(bn.text||'').replace(/\.$/,'')+'. Lead with something useful that speaks to it.'};
  if(pl.lvl==='high')return {h:t.l,b:'The signs point to a review in the next 18 months. Get known as useful before the brief goes out, not during it.'};
  if(e&&e.tr!=null&&Math.abs(e.tr)>=0.2)return {h:'Worth a nudge',b:'UK media spend '+(e.tr>0?'rose':'fell')+' '+Math.abs(Math.round(e.tr*100))+'% last year. A budget shift like that changes what a marketing team needs, so offer a point of view on it.'};
  return {h:'Plant the seed',b:'Nothing pressing right now, which makes it a good time to start a relationship. Share something useful with no ask attached, so you are front of mind when they next look for help.'}}
news18=(function(f){return function(p){const h=String(f.apply(this,arguments));if(!/pb-now quiet/.test(h))return h;const w=whyNow20(p);return '<div class="pb-now quiet"><b>Why now</b><p>'+esc(w.b)+'</p></div>'}})(news18);

/* ── covers and logos: always look them up, by website when we have it and by name when we do not ── */
function live20(){return !DEMO_MODE&&typeof isLive==='function'&&isLive()}
cover18=function(p){const d=DOMAINS[p.name]||p.domain||'';const h=hue(p.name);const s=encodeURIComponent(p.sector||'');
  const img=live20()?'<img src="/api/cover?n='+encodeURIComponent(p.name)+'&d='+encodeURIComponent(d)+'&s='+s+'" data-d="'+esc(d)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="covErr20(this)">':'';
  return '<div class="pb-cov" style="--h:'+h+'">'+(typeof art19==='function'?art19(p):'')+img+'<span class="pb-lg">'+logo(p.name,46)+'</span></div>'};
function covErr20(i){if(i.dataset.d&&!i.dataset.shot){i.dataset.shot=1;i.src=shotSrc18(i.dataset.d);return}i.remove()}
logo=(function(f){return function(n,sz){try{const nm=typeof n==='string'?n:(n&&n.name)||'';const d=typeof n==='object'&&n&&n.domain||(typeof DOMAINS!=='undefined'&&DOMAINS[nm])||((S.domains||{})[norm(nm)])||'';
  if(!d&&nm.length>1&&live20()&&typeof agLogo20==='function'&&!(n&&n.img)&&((n&&n.__ag)||(typeof AG_LIST20!=='undefined'&&AG_LIST20.has(norm(nm)))))return agLogo20(nm,sz)}catch(e){}return f.apply(this,arguments)}})(logo);

/* ── the card ── */
card18=(function(f){return function(x,on){let h=String(f.apply(this,arguments));const q="'"+jsq(x.p.name)+"'";
  h=h.replace(/<p class="pb-plw">[\s\S]*?<\/p>/,'');
  h=h.replace(/<button class="btn (btn-line on|btn-primary) btn-sm" onclick="toggleTarget\([^)]*\)">[\s\S]*?<\/button>/,'<button class="btn '+(on?'btn-line on':'btn-primary')+' btn-sm" onclick="event.stopPropagation();addToCamp20('+q+')">'+ico(on?'check':'plus')+(on?'In a campaign':'Add to campaign')+'</button>');
  return h}})(card18);

/* ── add to one or more campaigns, with the people, so the outreach queues itself ── */
function addToCamp20(name){const C=S.campaigns||[];if(!C.length){toast('Start a campaign first');newCampaignFlow();return}const cur=curCamp();const a=findAccountByName(name);
  modal('<div class="ac20"><h2>Add '+esc(name)+' to a campaign</h2><p class="sub">Plato adds the brand and its decision makers, then queues the outreach for you to approve in Speak To Prospects.</p>'+
    '<div class="ac20-l">'+C.map(c=>{const inn=a&&c.targets.includes(a.id);return '<label class="ac20-c'+(inn?' in':'')+'"><input type="checkbox" value="'+c.id+'"'+(inn||(!a&&c.id===(cur&&cur.id))?' checked':'')+(inn?' disabled':'')+'><span class="grow"><b>'+esc(c.name)+'</b><small>'+(campLive(c)?'Live':'Not launched yet')+' · '+campTargets(c).length+' brands'+(inn?' · already in it':'')+'</small></span></label>'}).join('')+'</div>'+
    '<label class="ac20-dm"><input type="checkbox" id="ac20dm" checked> Find their decision makers too</label>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Cancel</button><button class="btn btn-primary" onclick="addToCampGo20(\''+jsq(name)+'\')">'+ico('plus')+'Add</button></div></div>')}
function addToCampGo20(name){const ids=[...document.querySelectorAll('.ac20-l input:checked:not(:disabled)')].map(i=>i.value);const dm=($('#ac20dm')||{}).checked;if(!ids.length){toast('Pick a campaign');return}
  const p=PROSPECTS.find(x=>x.name===name)||{};const a=ensureAccount(name,{});if(p.sector){a.sk=p.sector;a.sector=(L_SECTORS[p.sector]||{}).label||a.sector;a.sub=p.sub;a.city=p.city;a.size=(L_SIZES[p.size]||{}).label||a.size;a.domain=DOMAINS[name]||p.domain||a.domain||''}
  ids.forEach(id=>{const c=(S.campaigns||[]).find(x=>x.id===id);if(c&&!c.targets.includes(a.id))c.targets.push(a.id)});save();closeOverlays();refreshNav();
  toast('Added '+name+' to '+ids.length+' campaign'+(ids.length===1?'':'s')+(dm&&!(a.people||[]).length?'. Finding their decision makers…':''));
  if(dm&&!(a.people||[]).length&&typeof findDM==='function')findDM(a.id);go(VIEW,VIEW_ARG,true)}

/* ── the brand file: centred, visual, and built from everything we know ── */
let PK20={tab:'pitch'};
openBrand=function(name){PK20.tab='pitch';brandFile20(name);if(INT2.on&&int2Of(name)&&!(k20(name) in INT2.prof))int2Prof([name]).then(()=>{if($('.pk20'))brandFile20(name)})};
brandFile18=function(name){brandFile20(name)};
function ringSvg20(v,c,sz){sz=sz||64;const r=sz/2-6,C=2*Math.PI*r;return '<svg class="rg20" width="'+sz+'" height="'+sz+'" viewBox="0 0 '+sz+' '+sz+'"><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" class="bg"/><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" class="fg" style="--c:'+c+';stroke-dasharray:'+C+';--off:'+(C*(1-v/100))+'"/></svg>'}
function meter20(lvl){const n={high:3,med:2,low:1}[lvl]||0;return '<span class="mt20 l'+n+'"><i></i><i></i><i></i></span>'}
function spark20(ys){const Y=['2021','2022','2023','2024','2025','2026'].filter(y=>ys&&ys[y]!=null);if(Y.length<2)return '';const m=Math.max(...Y.map(y=>ys[y]))||1;
  return '<svg class="sk20" viewBox="0 0 120 36" preserveAspectRatio="none"><polyline points="'+Y.map((y,i)=>(i*120/(Y.length-1)).toFixed(1)+','+(34-ys[y]/m*30).toFixed(1)).join(' ')+'"/></svg>'}
function brandFile20(name){const p=PROSPECTS.find(x=>x.name===name)||(()=>{const a=findAccountByName(name)||{};return {name,sector:a.sk||'',sub:a.sub||'',city:a.city||'',size:'',domain:a.domain||''}})();
  const x=(typeof fitF20==='function'?fitF20(p):fitP(p));const pl=pitch18(p);const t=timing20(p);const w=whyNow20(p);const e=int2Of(name);const pr=int2P(name);const r=p.intel&&intelOn()?p.intel:null;const q="'"+jsq(name)+"'";
  const a=findAccountByName(name);const inAny=a&&(S.campaigns||[]).some(c=>c.targets.includes(a.id));const d=DOMAINS[name]||p.domain||'';
  const inc=r&&!/in.?house/i.test(r.agency||'')?r.agency:(e&&e.ag)||'';const lc={high:'#e03131',med:'#f08c00',low:'#868e96'}[pl.lvl];
  const ys=(pr&&pr.ys)||null;const last=ys?(ys['2025']||ys['2026']||0):(e&&e.uk)||0;
  const tile=(k,c,lab,big,sub,vis)=>'<button class="pk20-t'+(PK20.tab===k?' on':'')+'" style="--c:'+c+'" onclick="PK20.tab=\''+k+'\';brandFile20('+q+')"><small>'+lab+'</small>'+(vis||'')+'<b>'+big+'</b><em>'+sub+'</em></button>';
  const tiles='<div class="pk20-ts">'+
    tile('fit','#2f9e44','Fit',x?x.s+'<i>/100</i>':'Not scored',x?fitWord(x.s):'Outside your sectors',x?ringSvg20(x.s,'#2f9e44',54):'')+
    tile('pitch',lc,'Pitch likelihood',pl.l,pl.src==='data'?'COMvergence Pitch Predictor':pl.src==='plato'?'Plato estimate':'From news',meter20(pl.lvl))+
    tile('agency','#1971c2','Agency relationships',esc(inc||(pr&&pr.ukag)||'Not known'),inc?(e&&e.since?'Since '+e.since:'Incumbent media agency'):'Tap for what we know','<span class="pk20-ag">'+(inc?logo({name:inc,__ag:1},26):ico('people'))+'</span>')+
    tile('spend','#7950f2','Media spend',last?money20(last):(e&&e.usd?'$'+e.usd+'m':'Not in our data'),last?'UK offline, '+((e&&e.uy)||'2025')+(e&&e.tr!=null?' · '+(e.tr>=0?'up ':'down ')+Math.abs(Math.round(e.tr*100))+'%':''):(e&&e.usd?'Global budget':'Tap for what we know'),ys?spark20(ys):'')+
    tile('why',t.c||'#7950f2','Why now',t.l,esc(t.s),'<span class="pk20-wd">'+ico(t.k==='now'?'bolt':t.k==='warm'?'pulse':'leaf')+'</span>')+'</div>';
  drawer('<div class="pk20">'+
    '<div class="pk20-hero"><div class="pk20-cov">'+(typeof art19==='function'?art19(p):'')+(live20()?'<img src="/api/cover?n='+encodeURIComponent(name)+'&d='+encodeURIComponent(d)+'&s='+encodeURIComponent(p.sector||'')+'" data-d="'+esc(d)+'" alt="" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="covErr20(this)">':'')+'</div>'+
      '<button class="icon-btn pk20-x" onclick="closeOverlays()" aria-label="Close">'+ico('x')+'</button></div>'+
    '<div class="pk20-id"><span class="pk20-lg">'+logo(p.domain||d?{name,domain:d}:name,64)+'</span><div class="grow"><h2>'+esc(name)+'</h2><span>'+esc([p.sub||(pr&&pr.cat)||'',pr&&pr.par&&pr.par!==name?'part of '+pr.par:'',String(p.city||'').split(',')[0],(L_SIZES[p.size]||{}).label].filter(Boolean).join(' · '))+'</span></div>'+
      '<button class="btn btn-line" onclick="prospectPack20('+q+')">'+ico('download')+'Prospect Pack</button><button class="btn '+(inAny?'btn-line':'btn-primary')+'" onclick="addToCamp20('+q+')">'+ico(inAny?'check':'plus')+(inAny?'In a campaign':'Add to campaign')+'</button></div>'+
    '<div class="pk20-b">'+tiles+'<div class="pk20-d" style="--c:'+({fit:'#2f9e44',pitch:lc,agency:'#1971c2',spend:'#7950f2',why:t.c||'#7950f2'}[PK20.tab])+'">'+pkDetail20(PK20.tab,p,{x,pl,t,w,e,pr,r,inc})+'</div>'+
      pkNews20(p)+pkFollow20(name)+
      '<div class="pk20-src"><small>Built from</small>'+[e&&e.uk?'nielsen':'',r||(pr&&(pr.gm||pr.sp))?'comv':'',e&&!r?'plato':'','news','li'].filter(Boolean).map(srcChip20).join('')+'</div></div></div>')}
function pkDetail20(k,p,o){const name=p.name;
  if(k==='fit'){const x=o.x;if(!x)return '<p class="muted">Not one of your sectors, so Plato has not scored it. Change your sectors in Find More Prospects.</p>';
    return '<h3>Why '+x.s+' out of 100</h3><div class="fb20">'+x.parts.filter(q=>!q.info).map((q,i)=>'<div class="fb20-r" style="--i:'+i+'"><span>'+esc(q.l)+'</span><div class="fb20-b"><i style="--w:'+(q.max?Math.round(q.pts/q.max*100):0)+'%"></i></div><b>'+q.pts+'<small>/'+q.max+'</small></b><small class="fb20-t">'+esc(q.t||'')+'</small></div>').join('')+'</div>'+
      (x.parts.find(q=>q.info)?'<p class="small muted">'+esc(x.parts.find(q=>q.info).t)+'.</p>':'')}
  if(k==='pitch'){const pl=o.pl;const T=pl.ticks&&pl.ticks.length?pl.ticks:(pl.b||[]).map(b=>[1,b]);
    const mean={high:'They are likely to review their agencies in the next 18 months. Be useful and visible now, so you are on the list when the brief goes out.',med:'A review is possible in the next 18 months. Build familiarity now with useful ideas, without pushing for a pitch.',low:'A review is unlikely soon. Play the long game: stay helpful and in touch, and be first in line when things change.'}[pl.lvl];
    return '<div class="pp20"><div class="pp20-g">'+gauge20(pl.lvl)+'<b>'+pl.l+'</b><small>'+(pl.src==='data'?'COMvergence Pitch Predictor':pl.src==='plato'?'Plato estimate':'Estimate from the news')+'</small></div><div class="grow"><h3>What this means for you</h3><p>'+esc(mean)+'</p>'+
      '<ul class="pp20-l">'+T.slice(0,7).map((r,i)=>'<li class="'+(r[0]?'y':'n')+'" style="--i:'+i+'">'+ico(r[0]?'check':'x')+'<span>'+esc(r[1])+'</span></li>').join('')+'</ul></div></div>'+
      '<details class="pp20-m"><summary>'+ico('info')+'How this is worked out</summary><p>'+(pl.src==='data'?'The COMvergence Pitch Predictor flags the media accounts most likely to be reviewed or renewed in the next 18 months. It is built on the full history of account moves in the COMvergence CARD database, with each account assessed on more than 50 parameters: its profile, its usual rhythm of change and its market. Levels are recalculated every week. A level is a signal to anticipate, not a certainty.':'Plato estimates the same thing for brands the Pitch Predictor does not cover, from the same kinds of signal: how long a brand has stayed with its agency, recent moves, big swings in media spend, buying split across agencies, and how busy its category is with reviews. It is a signal to anticipate, not a certainty.')+'</p></details>'}
  if(k==='agency'){const pr=o.pr,e=o.e,r=o.r;const nodes=[];const seen=new Set();const add=(n,role,cls,yr)=>{n=String(n||'').trim();if(!n||seen.has(n.toLowerCase()))return;seen.add(n.toLowerCase());nodes.push({n,role,cls,yr})};
    if(r&&r.agency)add(r.agency,'Media agency'+(r.group?', '+r.group:''),'cur');if(e&&e.ag)add(e.ag,'UK media buying'+(e.since?' since '+e.since:''),'cur');
    ((pr&&pr.gm)||[]).filter(g=>g.a&&g.a!=='In-house').slice(0,5).forEach(g=>add(g.a,(g.c||'')+' '+(g.as||'').split(',')[0].toLowerCase(),'gl'));
    ((pr&&pr.mv)||[]).slice(-3).forEach(m=>add(m.f,'Before '+m.y,'old',m.y));
    ((pr&&pr.sp)||[]).slice(-1).forEach(s=>{if(s.cons)add(s.cons,'Pitch consultant, '+s.q,'cons')});
    const news=(newsOf18(p)||[]).filter(n=>n.type==='agency').slice(0,2);
    if(!nodes.length)return '<p class="muted">We do not hold agency data for '+esc(name)+' yet. '+(news.length?'':'Plato checks the news for agency moves.')+'</p>'+news.map(n=>'<p class="small">'+esc(n.text)+'</p>').join('');
    const W=640,H=Math.max(230,60+nodes.length*34),cx=W/2,cy=H/2;
    return '<h3>Who '+esc(name)+' works with</h3><svg class="am20" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Agency relationship map">'+nodes.map((n,i)=>{const ang=(i/nodes.length)*Math.PI*2-Math.PI/2;const rx=W*0.36,ry=H*0.36;const x=cx+Math.cos(ang)*rx,y=cy+Math.sin(ang)*ry;
      return '<g class="am20-n '+n.cls+'" style="--i:'+i+'"><line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(0)+'" y2="'+y.toFixed(0)+'"/><rect x="'+(x-82).toFixed(0)+'" y="'+(y-19).toFixed(0)+'" width="164" height="38" rx="19"/><text x="'+x.toFixed(0)+'" y="'+(y-2).toFixed(0)+'" class="t1">'+esc(n.n.slice(0,22))+'</text><text x="'+x.toFixed(0)+'" y="'+(y+12).toFixed(0)+'" class="t2">'+esc(n.role.slice(0,30))+'</text></g>'}).join('')+
      '<g class="am20-c"><circle cx="'+cx+'" cy="'+cy+'" r="44"/><text x="'+cx+'" y="'+(cy+5)+'">'+esc(name.slice(0,14))+'</text></g></svg>'+
      '<div class="am20-k"><span class="cur">Current</span><span class="gl">Other markets</span><span class="old">Before</span><span class="cons">Pitch consultant</span></div>'+
      (((pr&&pr.mv)||[]).length?'<h4>Agency moves</h4><div class="mv20">'+pr.mv.map(m=>'<span><b>'+m.y+'</b>'+esc(m.f)+' '+ico('arrow','a')+' '+esc(m.t)+'</span>').join('')+'</div>':'')+
      (((pr&&pr.sp)||[]).length?'<h4>Media reviews in 2026</h4>'+pr.sp.map(s=>'<div class="rv20"><b>'+esc(s.q||'')+' · '+esc(s.geo||'')+(s.usd?' · $'+esc(s.usd)+'m':'')+'</b><p>'+esc(s.win||'')+' won'+(s.inc?', from '+esc(s.inc):'')+(s.cons?'. Run by '+esc(s.cons):'')+(s.dur?', '+esc(s.dur):'')+'.</p></div>').join(''):'')+
      news.map(n=>'<p class="small">'+ico('bolt')+esc(n.text)+'</p>').join('')}
  if(k==='spend'){const pr=o.pr,e=o.e;const ys=pr&&pr.ys;if(!ys&&!(pr&&pr.gm))return '<p class="muted">'+(INT2.on?'Not in our media data yet.':'Media spend comes with pitch intelligence.')+'</p>';
    let h='';if(ys){const Y=Object.keys(ys).sort();const m=Math.max(...Y.map(y=>ys[y]));
      h+='<h3>UK offline media spend</h3><div class="ch20">'+Y.map((y,i)=>'<div class="ch20-c" style="--i:'+i+'"><b>'+money20(ys[y])+'</b><i style="--h:'+Math.max(3,Math.round(ys[y]/m*100))+'%"></i><small>'+y+(y==='2026'?' so far':y==='2021'?' (Sep to Dec)':'')+'</small></div>').join('')+'</div>';
      const mix=pr.mix||{};const MC={Tv:'#7950f2',Outdoor:'#1971c2',Radio:'#f08c00',Press:'#2f9e44','Direct Mail':'#e64980','Door Drops':'#868e96'};
      h+='<h4>Where it goes, 2025 to 2026</h4><div class="mx20">'+Object.entries(mix).map(([k,v],i)=>'<i style="--w:'+(v*100).toFixed(1)+'%;--c:'+(MC[k]||'#adb5bd')+';--i:'+i+'" title="'+esc(k)+' '+Math.round(v*100)+'%"></i>').join('')+'</div><div class="mx20-k">'+Object.entries(mix).map(([k,v])=>'<span style="--c:'+(MC[k]||'#adb5bd')+'">'+esc(k==='Tv'?'TV':k)+' '+Math.round(v*100)+'%</span>').join('')+'</div>'}
    if(pr&&pr.gm){const tot=pr.usd,dg=pr.dg;h+='<h4>Global media budget</h4><div class="gb20"><div><b>$'+tot+'m</b><small>across '+new Set(pr.gm.map(g=>g.c)).size+' markets in our data</small></div>'+(dg!=null?'<div>'+ringSvg20(Math.round(dg*100),'#1971c2',58)+'<b>'+Math.round(dg*100)+'%</b><small>digital</small></div>':'')+'</div>'}
    return h+'<p class="tiny muted">Nielsen covers UK offline media (TV, outdoor, radio, press, direct mail). Digital share comes from COMvergence.</p>'}
  const w=o.w;return '<div class="wn20"><span class="wn20-i">'+ico(o.t.k==='now'?'bolt':o.t.k==='warm'?'pulse':'leaf')+'</span><div><h3>'+esc(w.h)+'</h3><p>'+esc(w.b)+'</p></div></div>'}
function gauge20(lvl){const n={high:3,med:2,low:1}[lvl]||1;const ang=-90+(n-0.5)*60;return '<svg class="gg20" viewBox="0 0 120 70"><path d="M10 64 A50 50 0 0 1 43 17" class="s1"/><path d="M46 15 A50 50 0 0 1 74 15" class="s2"/><path d="M77 17 A50 50 0 0 1 110 64" class="s3"/><line x1="60" y1="64" x2="60" y2="24" class="nd" style="--a:'+ang+'deg"/><circle cx="60" cy="64" r="5"/></svg>'}
function pkNews20(p){let N=[];try{N=newsOf18(p).sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,6)}catch(e){}const q="'"+jsq(p.name)+"'";
  return '<div class="pk20-s"><h3>'+ico('bolt')+'What’s happening</h3>'+(N.length?'<div class="pk20-n">'+N.map((n,i)=>{const c=NCAT18.find(k=>k[3].includes(n.type||'company'))||NCAT18[3];return '<a class="pk20-ni" style="--i:'+i+'" '+(n.src?'href="'+esc(n.src)+'" target="_blank" rel="noopener"':'')+'><span class="bf-ni c-'+c[0]+'">'+ico(c[2])+'</span><span class="grow"><b>'+esc(n.text)+'</b><small>'+esc(L_TRIGGER_LABELS[n.type]||c[1])+' · '+esc(fmtYM(String(n.date).slice(0,7)))+(n.pub?' · '+esc(n.pub):'')+'</small></span></a>'}).join('')+'</div>':'<p class="muted small">Nothing in the news lately.</p>')+
    (API_INFO&&API_INFO.news?'<button class="btn btn-ghost btn-sm" onclick="liveOne20('+q+')">'+ico('loop')+'Check for the latest</button>':'')+'</div>'}
async function liveOne20(name){const b=event&&event.target&&event.target.closest('button');if(b){b.disabled=true;b.innerHTML='<span class="sp18"></span>Checking…'}try{await liveOne(name)}catch(e){}if($('.pk20'))brandFile20(name)}
function pkFollow20(name){return '<div class="pk20-s"><h3>'+ico('eye')+'Keep an eye on them</h3><div class="bf-follow">'+[['linkedin','#0a66c2','Their LinkedIn','Posts, hires and people',liCoURL(name)],['megaphone','#7950f2','Ads they run','Meta Ad Library','https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=GB&q='+encodeURIComponent(name)],['search','#f08c00','All their news','Google News',gNewsURL(name)]]
  .map((f,i)=>'<a href="'+esc(f[4])+'" target="_blank" rel="noopener" style="--c:'+f[1]+';--i:'+i+'"><span>'+ico(f[0])+'</span><b>'+f[2]+'</b><small>'+f[3]+'</small></a>').join('')+'</div></div>'}

/* ── the Prospect Pack: a PDF in the same style as the other downloads ── */
async function prospectPack20(name){toast('📄 Building the Prospect Pack…');try{if(INT2.on)await int2Prof([name]);const p=PROSPECTS.find(x=>x.name===name)||{name,sector:'',sub:''};
  try{await Promise.all(['800 20px "DM Sans"','700 20px "DM Sans"','500 20px "DM Sans"'].map(f=>document.fonts.load(f)))}catch(e){}
  const C=pdfCol();const need=['target','radar','people','pound','bolt','check','x','pulse','leaf','grid'];const IM={};await Promise.all(need.flatMap(k=>[C.brand,'#ffffff',C.ink,C.mute].map(async col=>{IM[k+col]=await iconImg(k,col)})));
  const x=(typeof fitF20==='function'?fitF20(p):fitP(p)),pl=pitch18(p),t=timing20(p),w=whyNow20(p),e=int2Of(name),pr=int2P(name);const ag=(p.intel&&p.intel.agency)||(e&&e.ag)||'';
  const lg=await imgFrom(S.brand&&S.brand.logo);const pages=[];const mk=fn=>{const cv=document.createElement('canvas');cv.width=Math.round(PW*PS);cv.height=Math.round(PH*PS);const c2=cv.getContext('2d');c2.scale(PS,PS);const D=pdfDraw(c2,C,IM);D.R(0,0,PW,PH,C.bg);fn(D);pages.push(cv.toDataURL('image/jpeg',.92))};
  const foot=(D,n)=>{D.line(44,PH-40,PW-44,PH-40,C.rule,1);D.T('Prospect Pack · '+name,44,PH-20,{s:12,w:600,c:C.mute,max:700});D.T((S.setup.agency||'')+' · made with Plato · '+n,PW-44,PH-20,{s:12,w:600,c:C.mute,al:'right'})};
  mk(D=>{D.R(0,0,520,PH,C.brand);if(lg){const r=lg.width/lg.height,h=50,ww=Math.min(200,h*r);D.R(52,52,ww+24,h+24,'#ffffff');D.x.drawImage(lg,64,64,ww,h)}
    D.T('Prospect Pack',56,300,{s:18,w:700,c:C.on});const y=D.wrap(name,56,360,420,58,{s:56,w:800,c:C.on},3);D.wrap([p.sub,(pr&&pr.cat)].filter(Boolean).join(' · '),56,y+16,420,24,{s:18,c:C.on},2);
    D.T('At a glance',580,96,{s:15,w:700,c:C.brand});
    const K=[['target','Fit',x?x.s+'/100':'-',x?fitWord(x.s):''],['radar','Pitch likelihood',pl.l,pl.src==='data'?'COMvergence':pl.src==='plato'?'Plato estimate':'From news'],['people','Media agency',ag||'Not known',e&&e.since?'Since '+e.since:''],['pound','UK media spend 2025',e&&e.uk?money20(e.uk):'-',e&&e.tr!=null?(e.tr>=0?'Up ':'Down ')+Math.abs(Math.round(e.tr*100))+'%':'']];
    K.forEach((k,i)=>{const bx=580+(i%2)*280,by=116+Math.floor(i/2)*150;D.card(bx,by,264,134);D.iconDot(k[0],bx+30,by+32,17,C.soft,C.brand);D.T(k[1],bx+56,by+38,{s:13,w:700,c:C.mute});D.T(String(k[2]),bx+20,by+88,{s:30,w:800,max:228});D.T(k[3],bx+20,by+114,{s:13,c:C.mute,max:228})});
    D.T('Why now: '+t.l,580,450,{s:17,w:800});D.wrap(w.b,580,478,550,22,{s:15,c:C.ink2},5)});
  mk(D=>{D.T('Pitch likelihood',44,70,{s:15,w:700,c:C.brand});D.T(pl.l,44,124,{s:44,w:800});D.T(pl.src==='data'?'From the COMvergence Pitch Predictor':'Plato estimate from media data',44,152,{s:15,c:C.mute});
    let y=200;const T=pl.ticks&&pl.ticks.length?pl.ticks:(pl.b||[]).map(b=>[1,b]);T.slice(0,7).forEach(r=>{D.iconDot(r[0]?'check':'x',58,y-5,11,r[0]?'#d3f9d8':'#ffe3e3',r[0]?'#2f9e44':'#e03131');y=D.wrap(r[1],78,y,480,20,{s:15,c:C.ink2},2)+14});
    D.T('Agency relationships',640,70,{s:15,w:700,c:C.brand});let ay=110;const rows=[];if(ag)rows.push(['Media agency (UK)',ag+(e&&e.since?' since '+e.since:'')]);((pr&&pr.gm)||[]).filter(g=>g.a).slice(0,5).forEach(g=>rows.push([g.c+' · '+(g.as||''),g.a+' ('+(g.g||'')+')']));((pr&&pr.mv)||[]).slice(-3).forEach(m=>rows.push(['Move in '+m.y,m.f+' to '+m.t]));((pr&&pr.sp)||[]).forEach(s=>rows.push(['Review '+s.q,(s.win||'')+' won'+(s.cons?', run by '+s.cons:'')]));
    if(!rows.length)rows.push(['Agencies','Not in our data yet']);rows.slice(0,10).forEach(r=>{D.card(640,ay,500,52,null,false);D.T(r[0],656,ay+22,{s:12,w:700,c:C.mute,max:470});D.T(r[1],656,ay+42,{s:15,w:700,max:470});ay+=60});foot(D,'2 of 3')});
  mk(D=>{D.T('Media spend and trends',44,70,{s:15,w:700,c:C.brand});const ys=pr&&pr.ys;
    if(ys){const Y=Object.keys(ys).sort();const m=Math.max(...Y.map(y=>ys[y]));const bw=Math.min(110,560/Y.length-20);Y.forEach((y,i)=>{const h=Math.max(4,ys[y]/m*300);const bx=60+i*(bw+24);D.R(bx,440-h,bw,h,C.brand);D.T(money20(ys[y]),bx+bw/2,430-h,{s:14,w:800,al:'center'});D.T(y,bx+bw/2,466,{s:13,c:C.mute,al:'center'})});
      D.T('UK offline media, Nielsen Ad Intel',60,500,{s:13,c:C.mute});const mix=pr.mix||{};let mx=60;Object.entries(mix).forEach(([k,v])=>{const ww=v*560;D.R(mx,520,ww,22,['#7950f2','#1971c2','#f08c00','#2f9e44','#e64980','#868e96'][Object.keys(mix).indexOf(k)%6]);mx+=ww});
      D.T(Object.entries(mix).map(([k,v])=>(k==='Tv'?'TV':k)+' '+Math.round(v*100)+'%').join('  ·  '),60,566,{s:13,c:C.ink2,max:600})}else D.T('No UK media spend in our data yet.',60,120,{s:16,c:C.mute});
    if(pr&&pr.gm){D.T('Global media budget',720,110,{s:15,w:700});D.T('$'+pr.usd+'m',720,160,{s:40,w:800});if(pr.dg!=null)D.T(Math.round(pr.dg*100)+'% digital',720,196,{s:17,c:C.mute})}
    D.T('What is happening',720,260,{s:15,w:700});let ny=290;let N=[];try{N=newsOf18(p).slice(0,5)}catch(e){}if(!N.length)D.T('Nothing in the news lately.',720,ny,{s:14,c:C.mute});N.forEach(n=>{ny=D.wrap(n.text,720,ny,420,18,{s:14,c:C.ink2},2)+6;D.T(fmtYM(String(n.date).slice(0,7))+(n.pub?' · '+n.pub:''),720,ny,{s:12,c:C.mute});ny+=22});
    foot(D,'3 of 3')});
  const blob=makePDF(pages);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name.replace(/\W+/g,'-').toLowerCase()+'-prospect-pack.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('📄 The Prospect Pack is downloading')}catch(e){toast('Could not build the pack. Try again.')}}

/* ── Manage access: load the intelligence file ── */
intelAdminLoad=(function(f){return async function(){await f.apply(this,arguments);const el=$('#intelAdmB');if(!el)return;let m=null;try{const j=await api('intel?v2=index');m=j.meta||null}catch(e){}
  el.insertAdjacentHTML('beforeend','<div class="i2a"><b>Plato Prospect &amp; Pitch Intelligence</b><small>'+(m?m.count+' brands · loaded '+esc(String(m.at).slice(0,10)):'Not loaded yet')+'. Upload plato-intel-v1.json.gz, the merged Nielsen, Spotlight and GAMA file.</small><label class="btn btn-primary btn-sm">'+ico('upload')+'Upload the intelligence file<input type="file" accept=".gz,.json" hidden onchange="int2Upload(this.files[0])"></label><div id="i2p"></div></div>')}})(intelAdminLoad);
async function int2Upload(f){if(!f)return;const pg=$('#i2p');const say=t=>{if(pg)pg.textContent=t};try{say('Reading the file…');let txt;if(/\.gz$/i.test(f.name)){const ds=f.stream().pipeThrough(new DecompressionStream('gzip'));txt=await new Response(ds).text()}else txt=await f.text();
  const d=JSON.parse(txt);if(!d.index||!d.profiles)throw new Error('That is not the intelligence file');say('Uploading the index…');await api('intel?v2=1',{method:'POST',body:{step:'index',index:d.index,src:d.src,at:d.at}});
  const sh={};Object.entries(d.profiles).forEach(([k,v])=>{const c=/[a-z0-9]/.test(k[0])?k[0]:'_';(sh[c]=sh[c]||{})[k]=v});const ids=Object.keys(sh);
  for(let i=0;i<ids.length;i++){say('Uploading profiles '+(i+1)+' of '+ids.length+'…');await api('intel?v2=1',{method:'POST',body:{step:'shard',id:ids[i],profiles:sh[ids[i]]}})}
  await api('intel?v2=1',{method:'POST',body:{step:'classify'}});say('Done. '+d.index.length+' brands loaded. Plato is now sorting the rest into sectors in the background.');toast('✓ Intelligence loaded');int2Load()}catch(e){say('Could not load it: '+(e.message||e));toast('Could not load that file')}}
