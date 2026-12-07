/* ═══════════ v20t: Find More Prospects, sectors people recognise, dropdown filters, and Plato working in the background ═══════════ */

/* ── 1. Sectors: the way people actually think about clients, with no overlap ── */
(function(){const sig=a=>({signals:a});const R={finance:'Banking & financial services',travel:'Travel & airlines',health:'Health & pharma',charity:'Charity & not-for-profit',fmcg:'Food, drink & FMCG',tech:'Tech & software'};
  Object.entries(R).forEach(([k,l])=>{if(L_SECTORS[k])L_SECTORS[k].label=l});
  Object.assign(L_SECTORS,{
    fashion:Object.assign({label:'Fashion, beauty & luxury'},sig(['new collections and collaborations','store openings and flagship moves','a new brand or creative director'])),
    alcohol:Object.assign({label:'Alcohol & drinks'},sig(['new launches and limited editions','listings won or lost with grocers and bars','sponsorship deals'])),
    restaurants:Object.assign({label:'Restaurants & food to go'},sig(['site openings and closures','menu and price changes','delivery platform deals'])),
    insurance:Object.assign({label:'Insurance'},sig(['new products and price comparison rankings','FCA and Consumer Duty changes','a new marketing lead appointed'])),
    leisure:Object.assign({label:'Leisure, attractions & hospitality'},sig(['new attractions, rides and venues','seasonal visitor numbers','a refurbishment or reopening'])),
    wellbeing:Object.assign({label:'Fitness & wellbeing'},sig(['new sites and memberships','product launches','partnerships with creators or athletes'])),
    telecom:Object.assign({label:'Telecoms & broadband'},sig(['price rises and new tariffs','network and coverage news','switching and churn figures'])),
    energy:Object.assign({label:'Energy & utilities'},sig(['tariff and price cap changes','net zero and green launches','customer service rankings'])),
    property:Object.assign({label:'Property & home'},sig(['new developments and showrooms','housing market trading updates','a new marketing director'])),
    public:Object.assign({label:'Public sector & education'},sig(['tender notices and frameworks','new campaigns and consultations','admissions and enrolment cycles'])),
    prof:Object.assign({label:'Professional services'},sig(['mergers and new offices','senior hires and partner moves','rebrands and new services'])),
    gaming:Object.assign({label:'Gaming & betting'},sig(['new titles and launches','regulation and gambling reform','sports sponsorship deals']))})})();
const SEC_ORDER20=['retail','fashion','fmcg','alcohol','restaurants','finance','insurance','travel','leisure','health','wellbeing','tech','telecom','auto','energy','property','charity','public','b2b','prof','media','gaming'];
/* one-off: keep the breadth people had when their old sector covered more than one of the new ones */
function secMig20(){if(!S||!S.setup||S.secMig20)return;const M={finance:['insurance'],travel:['leisure','restaurants'],health:['wellbeing'],charity:['public'],retail:['fashion'],fmcg:['alcohol'],media:['gaming','telecom'],b2b:['prof']};
  const grow=a=>{if(!Array.isArray(a))return a;const o=a.slice();a.forEach(k=>(M[k]||[]).forEach(n=>{if(!o.includes(n))o.push(n)}));return o};
  try{S.setup.profile.sectors=grow(S.setup.profile.sectors||[]);(S.campaigns||[]).forEach(c=>{if(c.sectors&&c.sectors.length)c.sectors=grow(c.sectors)});S.secMig20=1;save()}catch(e){}}
setTimeout(secMig20,600);

/* ── 2. Filter rows become compact dropdowns ── */
const DD20_OPEN=new Set();
function dd20(root){(root||document).querySelectorAll('.mk19-r:not(.dd20-done)').forEach(r=>{const c=r.querySelector('.mk19-c');const l=r.querySelector('.mk19-l');if(!c||!l)return;r.classList.add('dd20-done');
  const key=l.textContent.trim();const on=[...c.querySelectorAll('button.on')].map(b=>{const x=b.cloneNode(true);x.querySelectorAll('i,svg,small').forEach(e=>e.remove());return x.textContent.trim()}).filter(Boolean);
  const sum=on.length?(on.length>2?on.slice(0,2).join(', ')+' +'+(on.length-2):on.join(', ')):'Any';
  const d=document.createElement('details');d.className='dd20';if(DD20_OPEN.has(key))d.open=true;d.innerHTML='<summary><span>'+esc(sum)+'</span>'+ico('chev')+'</summary>';
  d.addEventListener('toggle',()=>{if(d.open){DD20_OPEN.clear();DD20_OPEN.add(key);document.querySelectorAll('details.dd20[open]').forEach(o=>{if(o!==d)o.open=false})}else DD20_OPEN.delete(key)});
  c.parentNode.insertBefore(d,c);d.appendChild(c)})}
new MutationObserver(()=>{if(document.querySelector('.mk19-r:not(.dd20-done)'))requestAnimationFrame(()=>dd20())}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('click',e=>{if(!e.target.closest('details.dd20')){document.querySelectorAll('details.dd20[open]').forEach(d=>d.open=false);DD20_OPEN.clear()}});

/* ── 3. Find More Prospects ── */
PAGES.push('find20');
function fm20(){S.fm20=S.fm20||{seen:[],batches:[],sort:'fit',pending:[]};const F=S.fm20;const P=S.setup.profile||{};
  if(!F.prefs)F.prefs={secs:(P.sectors||[]).slice(),geo:'uk',types:types19().slice()};return F}
const FM_SORT20=[['fit','Best fit'],['pitch','Likely to pitch'],['review','In review'],['moves','Recent agency moves'],['az','All brands A to Z']];
function fmP20(n){return PROSPECTS.find(p=>p.name===n)}
function fitF20(p){let x=null;try{x=fitP(p)}catch(e){}if(x)return x;return fitFB20(p)}
/* a brand outside the campaign's own sectors still gets an honest score, from what was asked for in Find More Prospects */
const FB20=new Map();
function fitFB20(p){if(!p)return null;const k=p.name+'|'+p.sector+'|'+p.size;if(FB20.has(k))return FB20.get(k);const pr=(S.fm20&&S.fm20.prefs)||{secs:[],types:[]};
  let pl={lvl:'low'};try{pl=pitch18(p)}catch(e){}const t=timing20(p);const ty=pr.types&&pr.types.length&&pr.types.length<3?pr.types:null;
  const parts=[{k:'need',l:'Likely to need help',pts:{high:30,med:21,low:12}[pl.lvl]||12,max:35,t:{high:'Likely to review its agencies soon',med:'Could review in the next 18 months',low:'No sign of a review yet'}[pl.lvl]},
    {k:'size',l:'Size',pts:!ty||ty.includes(p.size)?20:8,max:25,t:(L_SIZES[p.size]||{label:'Size unknown'}).label+(!ty||ty.includes(p.size)?', the size you asked for':', outside the size you asked for')},
    {k:'sector',l:'Sector and speciality',pts:pr.secs.includes(p.sector)?20:10,max:25,t:(secLabel(p.sector)||'Sector unknown')+(pr.secs.includes(p.sector)?', one you asked for':'')},
    {k:'time',l:'Timing',pts:t.pts,max:10,t:t.l+': '+t.s.charAt(0).toLowerCase()+t.s.slice(1)},
    {k:'place',l:'Location',pts:4,max:5,t:p.city?String(p.city).split(',')[0]:'In the UK'}];
  const s=Math.min(99,parts.reduce((a,q)=>a+q.pts,0));const why=[];if(pl.lvl==='high')why.push(['bolt','Likely to pitch']);if(t.k==='now')why.push(['bolt','Good moment']);why.push(['layers','Your sector']);
  const x={p,s,why:why.slice(0,3),parts,intel:false};FB20.set(k,x);return x}
function fmSec20(){const F=fm20();const n=F.prefs.secs.length;return n?(n>2?F.prefs.secs.slice(0,2).map(secLabel).join(', ')+' +'+(n-2):F.prefs.secs.map(secLabel).join(', ')):'Any sector'}
function fmDD20(k,label,icon,sum,opts){return '<div class="fm20-f"><small>'+ico(icon)+label+'</small><details class="dd20 fm20-dd" id="fmdd-'+k+'"><summary><span>'+esc(sum)+'</span>'+ico('chev')+'</summary><div class="dd20-p">'+opts+'</div></details></div>'}
VIEWS.find20=function(){const F=fm20();try{fmRestore20()}catch(e){}const pr=F.prefs;const live=live20();
  const secO=SEC_ORDER20.filter(k=>L_SECTORS[k]).map(k=>'<label class="dd20-o"><input type="checkbox" '+(pr.secs.includes(k)?'checked':'')+' onchange="fmPref20(\'secs\',\''+k+'\',this.checked)"><span>'+esc(L_SECTORS[k].label)+'</span></label>').join('');
  const geoO=GEO19.map(([k,l])=>'<label class="dd20-o"><input type="radio" name="fmgeo" '+(pr.geo===k?'checked':'')+' onchange="fmPref20(\'geo\',\''+k+'\',1)"><span>'+esc(l)+'</span></label>').join('');
  const typO=TYPE19.map(([k,l])=>'<label class="dd20-o"><input type="checkbox" '+(pr.types.includes(k)?'checked':'')+' onchange="fmPref20(\'types\',\''+k+'\',this.checked)"><span>'+esc(l)+'</span></label>').join('');
  const all=fmAll20();const n=all.length;
  const head='<div class="ph fm20-ph"><div style="flex:1;min-width:0"><h1 class="h-xl">Find More <span class="serif">Prospects.</span></h1><p class="lede">Brands that fit what you do, found across pitch intelligence, the web and LinkedIn. Every one is new to you, and nothing is ever shown twice.</p></div></div>';
  const bar='<div class="fm20-bar">'+fmDD20('secs','Sectors','layers',fmSec20(),secO)+fmDD20('geo','Where','pin',GEO19_L[pr.geo]||'UK',geoO)+fmDD20('types','Type','grid',pr.types.length&&pr.types.length<3?pr.types.map(t=>TYPE19.find(x=>x[0]===t)[1]).join(', '):'Any size',typO)+
    '<button class="btn fm20-go" onclick="fmGo20()">'+ico('radar')+'Find more prospects</button></div>';
  const msg=F.last?'<div class="fm20-msg '+(F.last.n?'ok':'none')+'"><span class="fm20-mi">'+ico(F.last.n?'sparkle':'bell')+'</span><div class="grow"><b>'+esc(F.last.t)+'</b><small>'+esc(F.last.s||'')+'</small></div>'+(F.last.n?'<button class="btn btn-primary btn-sm" onclick="addManyToCamp20(fm20().batches[0].names)">'+ico('plus')+'Add them to a campaign</button><button class="btn btn-line btn-sm" onclick="fm20().sort=\'pitch\';go(\'find20\',null,true)">'+ico('radar')+'See who is likely to pitch</button>':'')+'<button class="icon-btn" onclick="fm20().last=null;save();go(\'find20\',null,true)" aria-label="Dismiss">'+ico('x')+'</button></div>':'';
  if(!n)return head+bar+msg+'<div class="fm20-empty"><div class="fm20-orb">'+ico('radar')+'</div><h3>Ready when you are</h3><p>Set your sectors, where and type, then press <b>Find more prospects</b>. Plato looks across '+(INT2.on&&(INT2.idx||[]).length>=1000?'more than '+(Math.floor(INT2.idx.length/1000)*1000).toLocaleString('en-GB')+' advertisers in pitch intelligence, ':INT2.on?'pitch intelligence, ':'')+'the web'+(typeof ampLiveSearch==='function'&&ampLiveSearch()?' and LinkedIn':'')+'.</p></div>';
  const tabs='<div class="fm20-sort">'+FM_SORT20.map(([k,l])=>'<button class="'+(F.sort===k?'on':'')+'" onclick="fm20().sort=\''+k+'\';save();go(\'find20\',null,true)">'+l+'</button>').join('')+'</div>';
  return head+bar+msg+'<div class="fm20-tb">'+tabs+'<span class="muted small" id="fm20n">'+fmCount20()+'</span></div><div id="fm20res">'+fmList20()+'</div>'}
function fmCount20(){const a=fmAll20(true).length,v=fmAll20().length;return v===a?a+' brand'+(a===1?'':'s')+' found so far':v+' of '+a+' brands match your choices'}
function fmAll20(every){const F=fm20();const seen=new Set();const out=[];F.batches.forEach(b=>b.names.forEach(nm=>{const p=fmP20(nm);if(p&&!seen.has(nm)&&(every||fmMatch20(p))){seen.add(nm);out.push(p)}}));return out}
/* what is shown follows the dropdowns straight away */
function fmMatch20(p){const pr=fm20().prefs;const t=pr.types&&pr.types.length&&pr.types.length<3?pr.types:null;return (!pr.secs.length||pr.secs.includes(p.sector))&&(!t||!p.size||t.includes(p.size))&&(pr.geo==='uk'?(!p.geo||p.geo==='uk'):(p.geo===pr.geo))}
function fmCard20(p){const x=fitF20(p);if(!x)return '';const a=findAccountByName(p.name);const on=!!(a&&(S.campaigns||[]).some(c=>c.targets.includes(a.id)));try{return card18(x,on)}catch(e){console.error('card',p.name,e);try{return card18(fitFB20(p),on)}catch(e2){return fmMini20(p,on)}}}
function fmMini20(p,on){const q="'"+jsq(p.name)+"'";return '<article class="pb fm20-mini" onclick="openBrand('+q+')">'+cover18(p)+'<div class="pb-b"><h3>'+esc(p.name)+'</h3><p class="small muted">'+esc([p.sub,secLabel(p.sector)].filter(Boolean).join(' · '))+'</p><button class="btn '+(on?'btn-line':'btn-primary')+' btn-sm" onclick="event.stopPropagation();addToCamp20('+q+')">'+ico(on?'check':'plus')+(on?'In a campaign':'Add to campaign')+'</button></div></article>'}
function fmList20(){const F=fm20();const lv={high:0,med:1,low:2};const pl=p=>{try{return pitch18(p)}catch(e){return {lvl:'low'}}};
  const grid=L=>'<div class="pb-g fm20-grid">'+L.map(fmCard20).join('')+'</div>';
  if(!fmAll20().length)return '<div class="fm20-empty sm"><p>None of the brands found so far are in '+esc(fmSec20())+'. Press <b>Find more prospects</b> and Plato will look there now.</p><button class="btn fm20-go" style="margin:14px auto 0" onclick="fmGo20()">'+ico('radar')+'Find more prospects</button></div>';
  if(F.sort==='fit')return F.batches.map((b,i)=>{const L=b.names.map(fmP20).filter(p=>p&&fmMatch20(p)).sort((a,c)=>((fitF20(c)||{}).s||0)-((fitF20(a)||{}).s||0));if(!L.length)return '';
    return '<div class="fm20-batch" style="--i:'+i+'"><div class="fm20-bh"><b>'+(b.away?'Found while you were away':i===0?'Latest':'Earlier')+'</b><span>'+esc(fmtAgo20(b.at))+' · '+L.length+' brand'+(L.length===1?'':'s')+(b.secs&&b.secs.length?' · '+esc(b.secs.slice(0,3).map(secLabel).join(', ')):'')+'</span></div>'+grid(L)+'</div>'}).join('');
  let L=fmAll20();
  if(F.sort==='pitch')L=L.sort((a,b)=>lv[pl(a).lvl]-lv[pl(b).lvl]||((fitF20(b)||{}).s||0)-((fitF20(a)||{}).s||0));
  if(F.sort==='review')L=L.filter(p=>{const e=int2Of(p.name);if(e&&e.rv)return true;try{return newsOf18(p).some(n=>/pitch|review|tender/i.test(n.type+' '+n.text)&&monthsAgo(String(n.date).slice(0,7))<=12)}catch(e){return false}});
  if(F.sort==='moves')L=L.filter(p=>{const e=int2Of(p.name);if(e&&e.mv&&(e.mv>=new Date().getFullYear()-1||e.mv===1))return true;try{return newsOf18(p).some(n=>n.type==='agency'&&monthsAgo(String(n.date).slice(0,7))<=12)}catch(e){return false}});
  if(F.sort==='az')L=L.sort((a,b)=>a.name.localeCompare(b.name));
  if(!L.length)return '<div class="fm20-empty sm"><p>'+(F.sort==='review'?'None of your new prospects is in a media review right now. Plato will tell you when one starts.':'No recent agency moves among your new prospects yet.')+'</p></div>';
  return grid(L)}
function fmtAgo20(t){const m=Math.round((Date.now()-new Date(t))/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' hours ago':new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
function fmPref20(k,v,on){const pr=fm20().prefs;if(k==='geo')pr.geo=v;else{const a=pr[k];const i=a.indexOf(v);if(on&&i<0)a.push(v);if(!on&&i>-1)a.splice(i,1)}save();
  try{FB20.clear();const r=$('#fm20res');if(r)r.innerHTML=fmList20();const c=$('#fm20n');if(c)c.textContent=fmCount20()}catch(e){}
  const d=$('#fmdd-'+k);if(d){const s=d.querySelector('summary span');if(s)s.textContent=k==='secs'?fmSec20():k==='geo'?(GEO19_L[pr.geo]||'UK'):(pr.types.length&&pr.types.length<3?pr.types.map(t=>TYPE19.find(x=>x[0]===t)[1]).join(', '):'Any size')}}
/* where new prospects come from. Nothing is ever invented, and nothing already seen comes back as new */
function fmKnown20(){const F=fm20();return new Set([...F.seen,...(S.accounts||[]).map(a=>norm(a.name))])}
function fmIntel20(pr,known,max){if(!INT2.on||!INT2.idx||pr.geo!=='uk')return [];const t=pr.types.length&&pr.types.length<3?pr.types:null;
  const sz=e=>(e.uk||0)>=5e6||(e.usd||0)>=50?'L':(e.uk||0)>=1e6||(e.usd||0)>=8?'M':'S';const lv={High:0,Moderate:1,Unlikely:2};
  return INT2.idx.filter(e=>e.sec&&(!pr.secs.length||pr.secs.includes(e.sec))&&!known.has(norm(e.n))&&!PROSPECTS.some(p=>norm(p.name)===norm(e.n))&&(!t||t.includes(sz(e)))&&!(typeof AGENCY_NAMES18!=='undefined'&&AGENCY_NAMES18.test(e.n)))
    .sort((a,b)=>(lv[a.est]??3)-(lv[b.est]??3)||(b.uk||0)-(a.uk||0)).slice(0,max).map(e=>({name:e.n,sector:e.sec,sub:e.cat||'',city:'',region:'any',size:sz(e),nt:'none',nd:'',news:'',src:'',pub:'',all:[],domain:'',found:today(),geo:'uk',country:'United Kingdom',via20:'intel'}))}
async function fmGo20(){if(document.querySelector('.fm20-scan'))return;try{await fmGoIn20()}catch(e){console.error(e);toast('Something went wrong searching. Try again.')}finally{document.querySelectorAll('.fm20-scan').forEach(x=>x.remove())}}
async function fmGoIn20(){const F=fm20();const pr=F.prefs;if(!pr.secs.length){toast('Pick at least one sector');return}const live=live20();const known=fmKnown20();const got=[];const add=list=>list.forEach(p=>{if(!p||!p.name)return;const k=norm(p.name);if(known.has(k)||got.some(g=>norm(g.name)===k))return;got.push(p)});
  const amp=live&&typeof ampLiveSearch==='function'&&ampLiveSearch()&&typeof ampCompanies==='function';
  const SRC=[['intel','Plato Prospect & Pitch Intelligence',[['Nielsen','nielsen.com'],['COMvergence','comvergence.net']]],['web','The web',[['Google','google.com']]]].concat(amp?[['li','LinkedIn',[['LinkedIn','linkedin.com']]]]:[]).concat([['news','The news',[['Google News','news.google.com']]]]);
  const o=document.createElement('div');o.className='fm20-scan';o.innerHTML='<div class="fm20-sc"><button class="icon-btn fm20-x" onclick="this.closest(\'.fm20-scan\').remove()" aria-label="Close">'+ico('x')+'</button><div class="fm20-rad"><i></i><i></i><i></i>'+ico('radar')+'</div><h3>Looking for brands in '+esc(fmSec20())+'</h3><div class="fm20-srcs">'+SRC.map(([k,l,lg])=>'<div class="fm20-s run" id="fms-'+k+'"><span class="fm20-sl">'+lg.map(g=>logo({name:g[0],domain:g[1]},28)).join('')+'</span><b>'+l+'</b><em><span class="spin"></span>Scanning</em></div>').join('')+'</div><div class="fm20-found" id="fmFound"></div></div>';
  document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
  const done=(k,ok,t)=>{const r=$('#fms-'+k);if(r){r.className='fm20-s '+(ok?'ok':'no');r.querySelector('em').innerHTML=(ok?ico('check'):'')+esc(t)}};
  const pop=list=>{const el=$('#fmFound');if(!el)return;list.slice(0,24).forEach((p,i)=>setTimeout(()=>{if(el.children.length<24)el.insertAdjacentHTML('beforeend','<span class="fm20-pl" title="'+esc(p.name)+'">'+logo(p.domain?{name:p.name,domain:p.domain}:p.name,40)+'</span>')},i*90))};
  const T=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r('timeout'),ms))]);const jobs=[];
  /* 1. pitch intelligence, already on hand */
  jobs.push(new Promise(r=>setTimeout(()=>{if(DEMO_MODE||!live){const d=PROSPECTS.filter(p=>pr.secs.includes(p.sector)&&!known.has(norm(p.name))&&!(findAccountByName(p.name))).slice(0,8);add(d);pop(d);done('intel',1,d.length?'+'+d.length+' brands':'Nothing new')}
    else if(!INT2.on)done('intel',0,'Ask Scope & Lens to switch it on');else{const d=fmIntel20(pr,known,10);add(d);pop(d);done('intel',1,d.length?'+'+d.length+' advertisers':pr.geo!=='uk'?'Covers the UK':'Nothing new in your sectors')}r()},700)));
  /* 2. the web */
  if(live)jobs.push(T(api('discover',{method:'POST',body:{sectors:pr.secs,size:pr.types,geo:pr.geo!=='uk'?pr.geo:'',region:(S.setup.profile||{}).region||'any',problems:((S.setup.profile||{}).problems||[]).map(k=>(L_PROBLEMS[k]||{label:k}).label),exclude:[...known].concat(PROSPECTS.map(p=>p.name)).slice(-400)}}).then(j=>{
      const L=(j.companies||[]).filter(c=>!PROSPECTS.some(p=>norm(p.name)===norm(c.name))).map(c=>({name:c.name,sector:c.sector,sub:c.sub,city:c.city?c.city+(c.country&&!/kingdom/i.test(c.country)?', '+c.country:''):c.country,region:c.region||'any',size:c.size,nt:'none',nd:'',news:'',src:'',pub:'',all:[],domain:c.domain,found:today(),geo:c.geo||'uk',country:c.country,via20:'web'}));
      add(L);pop(L);done('web',1,L.length?'+'+L.length+' brands':'Nothing new')}).catch(()=>done('web',0,'Could not search just now')),20000).then(v=>{if(v==='timeout')done('web',0,'Took too long this time')}));
  else setTimeout(()=>done('web',1,DEMO_MODE?'Sample brands':'Works once Plato is live'),1100);
  /* 3. LinkedIn */
  if(amp){const n0=PROSPECTS.length;jobs.push(T(ampCompanies(Object.assign({},S.setup.profile,{sectors:pr.secs}),[]).then(()=>{const L=PROSPECTS.slice(n0).filter(p=>!known.has(norm(p.name)));add(L);pop(L);done('li',1,L.length?'+'+L.length+' companies':'Nothing new')}).catch(()=>done('li',0,'Could not reach LinkedIn')),20000).then(v=>{if(v==='timeout')done('li',0,'Still searching. Try again shortly')}))}
  setTimeout(()=>done('news','1','Read for the best of them next'),1500);
  try{await Promise.all(jobs)}catch(e){}await new Promise(r=>setTimeout(r,600));
  got.forEach(p=>{if(!PROSPECTS.some(x=>norm(x.name)===norm(p.name))){PROSPECTS.push(p);if(p.domain)DOMAINS[p.name]=p.domain}});
  const names=got.map(p=>p.name);F.seen=[...new Set(F.seen.concat(names.map(norm)))].slice(-3000);
  const secs=[...new Set(got.map(p=>p.sector))].filter(Boolean);
  if(names.length){F.batches.unshift({at:new Date().toISOString(),names,secs});F.batches=F.batches.slice(0,30);S.foundPros=(S.foundPros||[]).concat(got.map(p=>Object.assign({},p))).slice(-600);
    F.last={n:names.length,t:'Found '+names.length+' new prospect'+(names.length===1?'':'s')+' in '+listJoin20(secs.slice(0,4).map(secLabel))+'.',s:'They are at the top. Open any brand for its pitch intel, or add them to a campaign and Plato finds the decision makers.'};F.sort='fit'}
  else{F.watch={at:new Date().toISOString(),prefs:JSON.parse(JSON.stringify(pr))};F.last={n:0,t:'Nothing new right now.',s:'You have seen every brand that fits these choices. Plato keeps looking and will tell you as soon as it finds more. Try another sector or type in the meantime.'}}
  save();o.remove();go('find20',null,true);
  if(live&&API_INFO&&API_INFO.news&&names.length){S.live.news=S.live.news||{};(async()=>{for(let i=0;i<Math.min(12,names.length);i+=4){await Promise.all(names.slice(i,i+4).map(async n=>{try{const j=await api('news?company='+encodeURIComponent(n)+'&domain='+encodeURIComponent(DOMAINS[n]||''));S.live.news[n]={ts:new Date().toISOString(),items:j.items||[]}}catch(e){}}))}save();if(VIEW==='find20')go('find20',null,true)})()}}
function listJoin20(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
/* keep found brands across reloads (they live in S.foundPros or the intel index) */
function fmRestore20(){const F=S&&S.fm20;if(!F)return;F.batches.forEach(b=>b.names.forEach(n=>{if(fmP20(n))return;const fp=(S.foundPros||[]).find(x=>norm(x.name)===norm(n));if(fp){PROSPECTS.push(Object.assign({nt:'none',nd:'',news:'',src:'',pub:'',all:[]},fp));if(fp.domain)DOMAINS[fp.name]=fp.domain;return}
  const e=int2Of(n);if(e&&e.sec)PROSPECTS.push({name:e.n,sector:e.sec,sub:e.cat||'',city:'',region:'any',size:(e.uk||0)>=5e6?'L':(e.uk||0)>=1e6?'M':'S',nt:'none',nd:'',news:'',src:'',pub:'',all:[],domain:'',geo:'uk',via20:'intel'})}))}
setTimeout(()=>{try{fmRestore20()}catch(e){}},2600);
/* add several brands to campaigns in one go */
function addManyToCamp20(names){names=(names||[]).filter(Boolean);const C=S.campaigns||[];if(!C.length){toast('Start a campaign first');newCampaignFlow();return}const cur=curCamp();
  modal('<div class="ac20"><h2>Add '+names.length+' brand'+(names.length===1?'':'s')+' to a campaign</h2><p class="sub">Plato adds each brand and its decision makers, then queues the outreach for you to approve in Speak To Prospects.</p><div class="ac20-l">'+C.map(c=>'<label class="ac20-c"><input type="checkbox" value="'+c.id+'"'+(c.id===(cur&&cur.id)?' checked':'')+'><span class="grow"><b>'+esc(c.name)+'</b><small>'+(campLive(c)?'Live':'Not launched yet')+' · '+campTargets(c).length+' brands</small></span></label>').join('')+'</div>'+
    '<label class="ac20-dm"><input type="checkbox" id="ac20dm" checked> Find their decision makers too</label><div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Cancel</button><button class="btn btn-primary" onclick="addManyGo20()">'+ico('plus')+'Add '+names.length+'</button></div></div>');window._am20=names}
function addManyGo20(){const names=window._am20||[];const ids=[...document.querySelectorAll('.ac20-l input:checked')].map(i=>i.value);const dm=($('#ac20dm')||{}).checked;if(!ids.length){toast('Pick a campaign');return}
  const todo=[];names.forEach(n=>{const p=fmP20(n)||{};const a=ensureAccount(n,{});if(p.sector){a.sk=p.sector;a.sector=(L_SECTORS[p.sector]||{}).label||a.sector;a.sub=p.sub;a.domain=DOMAINS[n]||p.domain||a.domain||''}ids.forEach(id=>{const c=C20(id);if(c&&!c.targets.includes(a.id))c.targets.push(a.id)});if(dm&&!(a.people||[]).length)todo.push(a.id)});
  save();closeOverlays();refreshNav();toast('Added '+names.length+' brands'+(todo.length?'. Finding their decision makers…':''));if(typeof findDM==='function')(async()=>{for(const id of todo.slice(0,15)){try{await findDM(id)}catch(e){}}})();go(VIEW,VIEW_ARG,true)}
function C20(id){return (S.campaigns||[]).find(x=>x.id===id)}

/* ── 4. The sidebar button, next to Speak To Prospects ── */
function fmBadge20(){const F=S.fm20;return F&&F.pending&&F.pending.length||0}
renderShell=(function(f){return function(){const r=f.apply(this,arguments);try{const sp=$('#sdSpeak');if(sp&&!$('#sdFind')){const n=fmBadge20();sp.insertAdjacentHTML('afterend','<button class="sd-find" id="sdFind" onclick="fmOpen20()">'+ico('radar')+'<span>Find More Prospects</span><em id="sdFindN"'+(n?'':' hidden')+'>'+n+'</em></button>')}}catch(e){}return r}})(renderShell);
refreshNav=(function(f){return function(){const r=f.apply(this,arguments);try{const b=$('#sdFind');if(b)b.classList.toggle('on',VIEW==='find20');const e=$('#sdFindN');if(e){const n=fmBadge20();e.hidden=!n;e.textContent=n}}catch(e){}return r}})(refreshNav);
function fmOpen20(){const F=fm20();if(F.pending&&F.pending.length){F.batches.unshift({at:new Date().toISOString(),names:F.pending.slice(),secs:[...new Set(F.pending.map(n=>(fmP20(n)||{}).sector).filter(Boolean))],away:1});F.pending=[];save()}try{sideToggle&&sideToggle(false)}catch(e){}go('find20')}

/* ── 5. Plato works in the background: new brands found, and outreach queued ── */
function bg20(){try{if(!S||!S.setup||!S.setup.agency)return;const F=fm20();const day=today();if(F.bgDay===day)return;F.bgDay=day;
  if(INT2.on){const known=fmKnown20();(F.pending||[]).forEach(n=>known.add(norm(n)));const L=fmIntel20(F.prefs,known,8);
    if(L.length){L.forEach(p=>{if(!fmP20(p.name))PROSPECTS.push(p)});S.foundPros=(S.foundPros||[]).concat(L.map(p=>Object.assign({},p))).slice(-600);F.pending=(F.pending||[]).concat(L.map(p=>p.name));F.seen=[...new Set(F.seen.concat(L.map(p=>norm(p.name))))];
      notify({title:'Plato found '+L.length+' prospect'+(L.length===1?'':'s')+' that might be a good fit',body:'In '+listJoin20([...new Set(L.map(p=>secLabel(p.sector)))].slice(0,3))+'. Open Find More Prospects to see them.',ic:'🔭',go:'find20'})}}
  const q=typeof spDue20==='function'?spDue20():0;if(q&&S.spBg20!==day){S.spBg20=day;notify({title:'Plato queued '+q+' message'+(q===1?'':'s')+' for you',body:'They are ready to approve in Speak To Prospects.',ic:'💬',go:'launch'})}
  save();refreshNav()}catch(e){}}
setTimeout(()=>{if(INT2.on)bg20();else setTimeout(bg20,6000)},5000);
IC.chev=IC.chev||'<path d="M6 9l6 6 6-6"/>';IC.sparkle=IC.sparkle||'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>';
renderNotifs=(function(f){return function(){const r=f.apply(this,arguments);try{$$('#notifPanel .ni').forEach(el=>{const n=S.notifications.find(x=>x.id===el.dataset.n);if(n&&n.go){const k=n.go;el.onclick=()=>{n.read=true;save();renderBell();closeOverlays();if(k==='find20')fmOpen20();else if(k==='launch')spGo20();else go(k)}}})}catch(e){}return r}})(renderNotifs);
