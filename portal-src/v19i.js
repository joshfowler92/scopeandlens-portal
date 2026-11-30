
/* ═══════════ v19i: right categories for every brand, every source in every search, a fuller Insights page, a plain empty state ═══════════ */

/* ── 1. categories: brands from pitch intelligence, Amplify or Nora's searches are checked against what the real company does ── */
function clsApply19(p){const C=(S&&S.cls19||{})[norm(p.name)];if(!C)return false;
  if(C.s&&L_SECTORS[C.s])p.sector=C.s;if(C.sub){const par=p.intel&&p.intel.parent&&norm(p.intel.parent)!==norm(p.name)?' · part of '+p.intel.parent:'';p.sub=C.sub+par}
  if(C.c&&!p.country)p.country=C.c;if(C.a)p.isAgency=true;p.cls18=1;return true}
let CLSN19=-1;function clsAll19(){const n=Object.keys((S&&S.cls19)||{}).length;if(n===CLSN19)return;CLSN19=n;try{PROSPECTS.forEach(p=>{if(extSrc19(p))clsApply19(p)})}catch(e){}}
(function(){const f=intelAttach;intelAttach=function(){const r=f.apply(this,arguments);CLSN19=-1;clsAll19();return r}})();
const CLSQ19=new Set();let CLST19=0,CLSB19=0,CLSBUSY19=false,CLSR19=0;
function clsNeed19(p){if(!p||!extSrc19(p)||DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;const k=norm(p.name);if((S.cls19||{})[k]||CLSB19>=60)return;CLSQ19.add(p.name);clearTimeout(CLST19);CLST19=setTimeout(clsRun19,700)}
geoQueue19=clsNeed19;
async function clsRun19(){if(CLSBUSY19||!CLSQ19.size)return;CLSBUSY19=true;CLSB19++;const names=[...CLSQ19].slice(0,25);names.forEach(n=>CLSQ19.delete(n));
  try{const j=await api('discover',{method:'POST',body:{context:(()=>{try{const c=curCamp();return 'brands in '+campSecs(c).map(secLabel).join(', ')+(PK19.geo?', in '+(GEO19_L[PK19.geo]||''):'')}catch(e){return ''}})(),classify:names.map(n=>{const p=PROSPECTS.find(x=>x.name===n)||{};return{name:n,domain:DOMAINS[n]||p.domain||'',sub:(p.intel&&p.intel.cat)||p.sub||''}})}});
    S.cls19=S.cls19||{};S.geo19=S.geo19||{};let ch=0;
    (j.classified||[]).forEach(r=>{if(!r||!r.name)return;const k=norm(r.name);const g=geoOfCountry19(r.country)||'';S.cls19[k]={s:L_SECTORS[r.sector]?r.sector:'',sub:String(r.sub||'').slice(0,60),c:r.country||'',g,a:r.agency===true?1:0};if(g)S.geo19[k]={g,c:r.country};
      const p=PROSPECTS.find(x=>norm(x.name)===k);if(p){clsApply19(p);ch++}});
    names.forEach(n=>{const k=norm(n);if(!S.cls19[k])S.cls19[k]={s:'',sub:'',c:'',g:'',x:1}});
    CLSN19=-1;save();if(ch){clearTimeout(CLSR19);CLSR19=setTimeout(()=>{if(VIEW==='prospects'&&VIEW_ARG!=='people'&&!(document.activeElement&&document.activeElement.closest('#view input,#view textarea')))go('prospects','brands',true)},1500)}}
  catch(e){}CLSBUSY19=false;if(CLSQ19.size)CLST19=setTimeout(clsRun19,900)}
/* every card that is drawn gets its check, best first */
(function(){const f=card18;card18=function(x){try{clsAll19();if(x&&x.p&&!x.p.cls18)clsNeed19(x.p)}catch(e){}return f.apply(this,arguments)}})();
(function(){const f=pool18;pool18=function(c){clsAll19();return f.apply(this,arguments)}})();

/* ── 2. every search uses every source: LinkedIn (Amplify), the web (Nora), pitch intelligence and the news ── */
const SRC20=[['li','LinkedIn','via Amplify','in'],['web','The web','Nora searches for brands that fit','globe'],['pi','Pitch intelligence','who holds each account, and who is due a review','radar'],['news','The news','fresh reasons to get in touch','bulb']];
function srcRow20(k,st,txt){const el=$('#src20-'+k);if(!el)return;el.className='src20-r '+st;const s=el.querySelector('.src20-s');if(s)s.innerHTML=txt}
(function(){const f=findNow;findNow=async function(){if(!profDone()&&!DEMO_MODE)return f.apply(this,arguments);const c=curCamp();if(!c)return f.apply(this,arguments);
  closeOverlays();const P=S.setup.profile||{};const live=!DEMO_MODE&&typeof isLive==='function'&&isLive();const secs=campSecs(c);
  const o=document.createElement('div');o.className='scan18 fx20 src20';o.innerHTML='<div class="fx20-in"><div class="fx20-top">'+agentFace('prospects',44,{badge:false})+'<div class="grow"><b>Nora is searching for your prospects</b><small>Every source at once, then ranked by fit</small></div></div>'+
    '<div class="src20-l">'+SRC20.map(([k,l,sub,ic])=>'<div class="src20-r run" id="src20-'+k+'"><span class="src20-i">'+ico(ic==='in'?'people':ic)+'</span><div class="grow"><b>'+l+'</b><small>'+sub+'</small></div><span class="src20-s"><span class="spin"></span>Searching</span></div>').join('')+'</div></div>';
  document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
  const piN=(INTEL.rows||[]).filter(r=>secs.includes(r.sk)).length;const before=new Set(PROSPECTS.map(p=>norm(p.name)));
  const T=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r('timeout'),ms))]);
  const jobs=[];const t0=Date.now();const tick=setInterval(()=>{const sec=Math.round((Date.now()-t0)/1000);if(!document.body.contains(o)){clearInterval(tick);return}o.querySelectorAll('.src20-r.run .src20-s').forEach(el=>{el.innerHTML='<span class="spin"></span>Searching · '+sec+'s'+(sec>=10?'<small>LinkedIn can take 20 to 30 seconds</small>':'')})},1000);
  /* LinkedIn through Amplify */
  if(live&&typeof ampLiveSearch==='function'&&ampLiveSearch()){const n0=PROSPECTS.length;jobs.push(T(ampCompanies(P,campTargets(c).map(a=>a.name)).then(()=>srcRow20('li','ok','+'+Math.max(0,PROSPECTS.length-n0)+' companies')).catch(()=>srcRow20('li','no','Could not reach Amplify')),32000).then(v=>{if(v==='timeout')srcRow20('li','no','Still searching. New companies will be added when LinkedIn answers')}))}
  else setTimeout(()=>srcRow20('li',DEMO_MODE?'ok':'off',DEMO_MODE?'Sample companies':'Connect Amplify to search LinkedIn'),DEMO_MODE?900:300);
  /* the web, through Nora */
  if(live){jobs.push(T(api('discover',{method:'POST',body:{sectors:secs,size:types19(),geo:PK19.geo&&PK19.geo!=='uk'?PK19.geo:'',region:P.region||'any',problems:(P.problems||[]).map(k=>(L_PROBLEMS[k]||{label:k}).label),exclude:PROSPECTS.map(p=>p.name).concat(S.accounts.map(a=>a.name)).slice(-600)}}).then(j=>{
      const add=(j.companies||[]).filter(co=>co&&co.name&&!PROSPECTS.some(p=>norm(p.name)===norm(co.name)));
      add.forEach(co=>{const country=co.country||'';PROSPECTS.push({name:co.name,sector:co.sector,sub:co.sub,city:co.city?co.city+(country&&!/kingdom/i.test(country)?', '+country:''):country,region:co.region||'any',size:co.size,nt:'none',nd:'',news:'',src:'',pub:'',all:[],domain:co.domain,found:today(),geo:co.geo||'uk',country});if(co.domain)DOMAINS[co.name]=co.domain});
      S.foundPros=(S.foundPros||[]).concat(add.map(co=>Object.assign({},co,{found:today()}))).slice(-400);srcRow20('web','ok','+'+add.length+' brand'+(add.length===1?'':'s'))}).catch(()=>srcRow20('web','no','Could not search just now')),32000).then(v=>{if(v==='timeout')srcRow20('web','no','Still searching. New brands will be added when it finishes')}))}
  else setTimeout(()=>srcRow20('web','ok',DEMO_MODE?'Sample brands':'Works once Plato is live'),DEMO_MODE?1300:300);
  /* pitch intelligence is already here */
  setTimeout(()=>srcRow20('pi',piN?'ok':'off',piN?piN.toLocaleString('en-GB')+' advertisers in your sectors':(typeof intelOn==='function'&&intelOn()?'None in your sectors yet':'Ask Scope & Lens to switch it on')),700);
  /* the news is read for the best of them straight after */
  setTimeout(()=>srcRow20('news','ok','Read for your top prospects next'),1600);
  await Promise.all(jobs);clearInterval(tick);await new Promise(r=>setTimeout(r,DEMO_MODE?1200:700));
  const newN=PROSPECTS.filter(p=>!before.has(norm(p.name))).length;if(newN)save();
  o.classList.remove('on');setTimeout(()=>o.remove(),250);
  const keep=typeof ampLiveSearch==='function'?ampLiveSearch:null;try{ampLiveSearch=()=>false;await f.apply(this,arguments)}finally{if(keep)ampLiveSearch=keep}
  try{const s=$('.fx20 .fx20-top small');if(s&&!s.dataset.src){s.dataset.src=1}const top=$('.fx20 .fx20-top b');if(top)top.insertAdjacentHTML('afterend','<em class="src20-tag">LinkedIn · the web · pitch intelligence · the news</em>')}catch(e){}
  /* read the news for the best new prospects, quietly */
  if(live&&API_INFO&&API_INFO.news){const F=(PK19.found||[]).slice(0,12);S.live.news=S.live.news||{};(async()=>{for(let i=0;i<F.length;i+=4){await Promise.all(F.slice(i,i+4).map(async n=>{try{const p=PROSPECTS.find(x=>x.name===n);const j=await api('news?company='+encodeURIComponent(n)+'&domain='+encodeURIComponent(DOMAINS[n]||(p&&p.domain)||''));S.live.news[n]={ts:new Date().toISOString(),items:j.items||[]}}catch(e){}}))}save()})()}}})();

/* ── 3. Insights & Signals: clear sections, and a list of brands likely to pitch, picked for this agency ── */
const LP20={lvl:'',lim:12};
function lpPool20(){const P=S.setup.profile||{};const secs=new Set([...(P.sectors||[]),...S.campaigns.flatMap(c=>campSecs(c))]);const t=typesOn19();
  return PROSPECTS.filter(p=>secs.has(p.sector)&&!isAgency18(p)&&(!t||t.includes(p.size))&&(()=>{const g=geo19(p);const A=mkAllowed19();return !A||A.includes(g)})()).map(p=>{let pt=null;try{pt=pitch18(p)}catch(e){}return {p,pt,f:fitP(p)}}).filter(x=>x.pt&&x.f)
    .sort((a,b)=>b.pt.s-a.pt.s||b.f.s-a.f.s)}
function winLine20(p,pt){const D=(typeof myDiscs==='function'?myDiscs():(S.setup.profile.discs||[])).filter(k=>DISC[k]);const cs=(typeof cx18==='function'?cx18().cases:[])||[];
  const word=secLabel(p.sector).split(/[ ,&]/)[0];const caseHit=cs.find(k=>k&&new RegExp('\\b'+word,'i').test([k.client,k.problem,k.did,k.result].join(' ')));
  const asset=D.length?DISC[D[hsh(p.name)%Math.min(D.length,3)]].asset:'something made for them';const ag=p.intel&&p.intel.agency;const yrs=p.intel&&p.intel.last?Math.max(1,Math.floor(daysAgo(p.intel.last)/365)):0;
  const NT={agency:'agency change',pitch:'pitch',leadership:'new leadership',results:'latest results',expansion:'expansion',launch:'launch',rebrand:'rebrand',campaign:'new campaign',funding:'funding',partnership:'new partnership'};
  let a;if(pt&&pt.lvl==='high'&&ag)a=yrs>=3?yrs+' years with '+ag+' is a long time. Get in before the review with '+asset:'Get in before the review with '+asset;
  else if(p.nt&&p.nt!=='none'&&monthsAgo(p.nd)<=6)a='Use their '+(NT[p.nt]||'news')+' as the reason to write, with '+asset;
  else if(pt&&pt.lvl==='med')a='Build familiarity now, so you are on the list when they look: '+asset;
  else a='Lead with '+asset+', not a credentials deck';
  return a+(caseHit&&caseHit.client?', and show your '+caseHit.client+' story'+(caseHit.result?' ('+String(caseHit.result).replace(/\.$/,'')+')':''):'')}
function lpRow20(x,i,chosen){const p=x.p,pt=x.pt;const on=chosen.has(norm(p.name));const q=esc(p.name).replace(/'/g,"\\'");const ag=p.intel&&p.intel.agency;const since=p.intel&&p.intel.last?String(p.intel.last).slice(0,4):'';
  return '<div class="lp20-r" style="--i:'+(i%12)+'"><span class="lp20-n">'+(i+1)+'</span>'+logo(p.name,44)+
    '<div class="lp20-b"><div class="lp20-t"><b role="button" tabindex="0" onclick="openBrand(\''+q+'\')">'+esc(p.name)+'</b><small>'+esc([secLabel(p.sector),(L_SIZES[p.size]||{}).short,place19(p)].filter(Boolean).join(' · '))+'</small></div>'+
    '<p class="lp20-w">'+(()=>{const w=String(pt.short||pt.b&&pt.b[0]||'');return ag&&w.toLowerCase().includes(String(ag).toLowerCase())?'With <b>'+esc(ag)+'</b>'+(since?' since '+esc(since):'')+(()=>{const o=(pt.b||[]).find(t=>!String(t).toLowerCase().includes(String(ag).toLowerCase()));return o?' · '+esc(o):''})():esc(w)+(ag?' · With <b>'+esc(ag)+'</b>'+(since?' since '+esc(since):''):'')})()+'</p>'+
    '<p class="lp20-h">'+ico('sparkle')+'<span><b>Help them choose you:</b> '+esc(winLine20(p,pt))+'.</span></p></div>'+
    '<div class="lp20-m"><div class="lp20-bar pl18-'+pt.lvl+'"><i style="width:'+Math.max(6,pt.s)+'%"></i></div><span class="pl18-'+pt.lvl+'">'+pt.s+' · '+esc(pt.l)+'</span>'+
    '<button class="btn '+(on?'btn-line':'btn-primary')+' btn-sm" onclick="toggleTarget(\''+q+'\');go(\'insights\',null,true)">'+(on?ico('check')+'On your list':ico('plus')+'Add to campaign')+'</button></div></div>'}
function lpSection20(){const all=lpPool20();const chosen=new Set(S.campaigns.flatMap(c=>campTargets(c).map(a=>norm(a.name))));
  const L=all.filter(x=>!LP20.lvl||x.pt.lvl===LP20.lvl);const n={high:all.filter(x=>x.pt.lvl==='high').length,med:all.filter(x=>x.pt.lvl==='med').length};
  return '<section class="lp20" id="in-likely"><div class="lp20-hd"><div><h2>Likely to pitch, <span class="serif">picked for you.</span></h2><p>Brands in your sectors, the kind of brand you go after and the markets you cover, ranked by how likely they are to review their agency. Pitch intelligence where we have it, Plato’s estimate from the news where we don’t.</p></div>'+
    '<div class="seg18 lp20-f">'+[['','All',all.length],['high','High',n.high],['med','Medium',n.med]].map(([k,l,c])=>'<button class="'+(LP20.lvl===k?'on':'')+'" onclick="LP20.lvl=\''+k+'\';LP20.lim=12;go(\'insights\',null,true)">'+l+' <i>'+c+'</i></button>').join('')+'</div></div>'+
    (L.length?'<div class="lp20-l">'+L.slice(0,LP20.lim).map((x,i)=>lpRow20(x,i,chosen)).join('')+'</div>'+(L.length>LP20.lim?'<div class="pk19-more"><button class="btn btn-line" onclick="LP20.lim+=12;go(\'insights\',null,true)">Show 12 more<span class="muted"> · '+(L.length-LP20.lim)+' left</span></button></div>':'')
      :'<div class="pk19-empty">'+ico('radar')+'<b>Nothing at that level yet.</b><span>Add sectors in your agency profile, or look at every level.</span></div>')+'</section>'}
function inNav20(){return '<nav class="in20-nav" aria-label="On this page">'+[['in-pros','Your prospects'],['in-likely','Likely to pitch'],['ad20','Agencies and their clients'],['in-sig','Signals'],['in-choose','Help them choose you'],['in-guides','Our guides']].map(([id,l])=>'<button onclick="const e=document.getElementById(\''+id+'\');e&&e.scrollIntoView({behavior:\'smooth\',block:\'start\'})">'+l+'</button>').join('')+'</nav>'}
(function(){const f=VIEWS.insights;VIEWS.insights=function(a){let h=String(f.apply(this,arguments));
  h=h.replace('<section class="ipr19"','<section class="ipr19" id="in-pros"').replace('<div class="cv2-sh in18-sh">','<div class="cv2-sh in18-sh" id="in-sig">').replace('<section class="ch18s"','<section class="ch18s" id="in-choose"').replace('<section class="gd18"','<section class="gd18" id="in-guides"');
  const m=h.match(/^[\s\S]*?<div class="sh[^"]*"[\s\S]*?<\/div><\/div>/);if(m)h=m[0]+inNav20()+h.slice(m[0].length);
  const k=h.indexOf('<section class="ad20"');const lp=lpSection20();h=k>-1?h.slice(0,k)+lp+h.slice(k):h+lp;return h}})();

/* ── 4. Engagement & Intent with nothing to show: a plain message, not a big panel ── */
(function(){const f=VIEWS.signals;VIEWS.signals=function(){const all=S.accounts.flatMap(a=>a.signals||[]);
  const hasData=all.some(s=>INBOUND(s.type));
  const anyLive=S.campaigns.some(c=>typeof campLive==='function'&&campLive(c));
  if(!hasData)return secHead('signals','Engagement &amp; <span class="serif">Intent.</span>')+
    '<div class="ei20">'+ico('radar')+'<div><h3>No engagement or intent yet.</h3><p>'+(anyLive?'Your campaign is live, but nobody has opened, accepted, clicked or replied yet. As soon as they do, they appear here, warmest first.':'You haven’t launched a campaign or started speaking with prospects yet, so there is nothing to show. Once your messages go out, every accept, open, click and reply appears here, ranked by how warm each organisation is.')+'</p>'+
    '<div class="ei20-a"><button class="btn btn-primary" onclick="go(\'launch\')">'+ico('send')+'Go to Speak With Prospects</button><button class="link" onclick="openImport(null,\'outreach\')">Already sending from another tool? Bring that data in</button></div></div></div>';
  return f.apply(this,arguments)}})();

/* the clean sweep: every brand from another source gets checked in the background, your sectors first */
let SWEPT19='';
function clsSweep19(){if(DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;const key=PROSPECTS.length+'|'+Object.keys(S.cls19||{}).length;if(key===SWEPT19)return;SWEPT19=key;
  const P=S.setup.profile||{};const mine=new Set([...(P.sectors||[]),...S.campaigns.flatMap(c=>campSecs(c))]);const C=S.cls19||{};
  const todo=PROSPECTS.filter(p=>extSrc19(p)&&!C[norm(p.name)]).sort((a,b)=>(mine.has(b.sector)?1:0)-(mine.has(a.sector)?1:0)).slice(0,1500);
  todo.forEach(p=>CLSQ19.add(p.name));if(todo.length){clearTimeout(CLST19);CLST19=setTimeout(clsRun19,1200)}}
(function(){const f=intelAttach;intelAttach=function(){const r=f.apply(this,arguments);setTimeout(clsSweep19,2000);return r}})();
setTimeout(clsSweep19,4000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(clsSweep19,1500)});
