/* ═══════════ v20a: agency campaigns, only for Josh ═══════════
   Josh switches them on in Manage access. A new campaign can then target agencies instead of brands:
   Nora searches agencies (our own list, every agency in pitch intelligence, and the web), finds their decision makers,
   and the rest of the campaign works exactly as it does for brands.
   Nothing here runs for anyone else: the agency list only comes from /api/agencies, which answers Josh alone. */
const JOSH20='josh@scopeandlens.com';
function isJosh20(){try{return !!(SESSION&&String(SESSION.email||'').trim().toLowerCase()===JOSH20)}catch(e){return false}}
function agOn20(){return isJosh20()&&!!(S&&S.setup&&S.setup.agencyCamps20)}
function isAgCamp20(c){return !!(c&&c.audience==='agencies')}
function agMode20(){try{return agOn20()&&isAgCamp20(curCamp())}catch(e){return false}}
const AG_SEC20={
  ag_creative:{label:'Creative & advertising',signals:['account wins and losses in the trade press','a new managing director or head of new business','award shortlists and new work going live']},
  ag_media:{label:'Media planning & buying',signals:['media account moves and pitch outcomes','senior hires in strategy or new business','a holding group change or merger']},
  ag_digital:{label:'Digital, search & performance',signals:['new client wins on LinkedIn and in case studies','hiring for growth or business development roles','a new service line or rebrand']},
  ag_pr:{label:'PR & communications',signals:['retained client wins and losses','a founder stepping back or a new MD','awards entries and industry rankings']},
  ag_social:{label:'Social, content & influencer',signals:['creator campaigns going viral for a client','a new office or a new service','funding, acquisition or a change of owner']},
  ag_brand:{label:'Branding, design & packaging',signals:['rebrands they have launched for clients','design awards and shortlists','a new partner or creative director']},
  ag_b2b:{label:'B2B & technology marketing',signals:['new technology clients announced','hiring in demand generation or new business','a new proposition or rebrand']},
  ag_exp:{label:'Experiential & events',signals:['big activations for a client','a new events season or venue partnership','senior hires in client services']},
  ag_health:{label:'Healthcare communications',signals:['new pharma or health clients','launch work going live','senior hires and promotions']}};
const AG_PROB20={
  ag_feast:{g:'agency',label:'Their new business swings from feast to famine',short:'a feast and famine pipeline'},
  ag_referral:{g:'agency',label:'They rely on referrals and their network',short:'relying on referrals'},
  ag_pitch:{g:'agency',label:'They pitch a lot and win too little',short:'pitching hard for too few wins'},
  ag_time:{g:'agency',label:'Nobody has time for new business',short:'no time for new business'},
  ag_generic:{g:'agency',label:'Their outreach sounds like everyone else',short:'outreach that blends in'},
  ag_proof:{g:'agency',label:'They cannot see what new business returns',short:'new business nobody can measure'}};
const AG_TITLES20=['Founder','Co-Founder','CEO','Managing Director','New Business Director','Head of New Business','Growth Director','Chief Growth Officer','Business Development Director','Commercial Director'];
const AG_SIZE20={S:{label:'Independent, under 50 people',short:'small independent'},M:{label:'Independent, 50 to 250 people',short:'mid-size independent'},L:{label:'Over 250 people or part of a network',short:'large or network'}};
const AG20={on:false,brands:null,list:null,loading:false,sizes:null};
let NCAUD20=null;
/* the agency keys sit in the shared lookups for Josh, hidden from every list until an agency campaign is open */
function agReg20(){if(!isJosh20()||AG20.reg)return;AG20.reg=1;
  const put=(o,k,v)=>{if(!(k in o))Object.defineProperty(o,k,{value:v,enumerable:false,configurable:true,writable:true})};
  Object.entries(AG_SEC20).forEach(([k,v])=>put(L_SECTORS,k,v));Object.entries(AG_PROB20).forEach(([k,v])=>put(L_PROBLEMS,k,v));
  if(typeof L_PROB_GROUPS==='object')put(L_PROB_GROUPS,'agency','Agency growth')}
function agEnum20(on){const flip=(o,isAg)=>Object.getOwnPropertyNames(o).forEach(k=>{const ag=isAg(k);const d=Object.getOwnPropertyDescriptor(o,k);if(d&&d.configurable)Object.defineProperty(o,k,Object.assign({},d,{enumerable:on?ag:!ag}))});
  flip(L_SECTORS,k=>k in AG_SEC20);flip(L_PROBLEMS,k=>k in AG_PROB20);if(typeof L_PROB_GROUPS==='object')flip(L_PROB_GROUPS,k=>k==='agency');
  if(on){if(!AG20.sizes){AG20.sizes={};Object.keys(L_SIZES).forEach(k=>{AG20.sizes[k]=Object.assign({},L_SIZES[k]);Object.assign(L_SIZES[k],AG_SIZE20[k]||{})})}}
  else if(AG20.sizes){Object.keys(AG20.sizes).forEach(k=>Object.assign(L_SIZES[k],AG20.sizes[k]));AG20.sizes=null}}
/* the agencies: our own list, every agency in pitch intelligence, and any Nora has found on the web */
function agRec20(o){const r={name:o.name,sector:AG_SEC20[o.sector]?o.sector:'ag_creative',sub:o.sub||'Agency',city:o.city||'UK',region:o.region||'any',size:['S','M','L'].includes(o.size)?o.size:'M',nt:'none',nd:'',news:'',src:'',pub:'',all:[],domain:o.domain||'',geo:'uk',agency20:1};
  if(o.clients&&o.clients.length)r.clients=o.clients.slice(0,12);if(o.intelAg)r.intelAg=1;if(o.li20)r.li20=o.li20;if(o.indie20)r.indie20=1;if(o.checked20)r.checked20=o.checked20;if(o.found)r.found=o.found;if(r.domain&&!DOMAINS[r.name])DOMAINS[r.name]=r.domain;return r}
function agFromIntel20(){const rows=(typeof INTEL==='object'&&INTEL.rows)||[];const by=new Map();
  rows.forEach(r=>{[r.agency,r.media].forEach(a=>{const n=String(a||'').replace(/\s*\(sample\)\s*$/i,m=>m).trim();if(!n||/in.?house|^none$|^n\/?a$|unknown|^-+$|direct/i.test(n))return;const k=norm(n);
    let x=by.get(k);if(!x){const net=r.network||r.group||r.holding||'';x={name:n,sector:'ag_media',sub:'Media agency'+(net&&!/independent/i.test(net)?', part of '+net:''),city:'UK',region:'any',size:net&&!/independent/i.test(net)?'L':'M',clients:[],intelAg:1};by.set(k,x)}
    if(r.adv&&!x.clients.includes(r.adv))x.clients.push(r.adv)})});
  return [...by.values()].sort((a,b)=>b.clients.length-a.clients.length)}
const AG_JUNK20=/^(wpp|publicis( groupe)?|omnicom( group| media group)?|interpublic( group)?|ipg( mediabrands)?|dentsu( international)?|havas( group)?|stagwell|s4 capital|various|multiple|tbc|n\/?a|none|unknown|in.?house.*|direct|client direct|no agency|self|internal)$/i;
function agKey20(n){return String(n||'').toLowerCase().replace(/\(sample\)/g,'').replace(/[^a-z0-9]/g,'')}
function agCheck20(n){return (AG20.checks||{})[agKey20(n)]||null}
function agApply20(o){if(!o||!o.name||AG_JUNK20.test(String(o.name).trim()))return null;const c=agCheck20(o.name);if(!c)return o;if(!c.ok)return null;
  const x=Object.assign({},o);if(c.website)x.domain=c.website;if(c.linkedin)x.li20=c.linkedin;if(c.size)x.size=c.size;if(c.city)x.city=c.city;x.checked20=c.at;
  if(c.independent===false&&c.owner){x.size='L';x.sub=String(x.sub||'Agency').replace(/, part of .*$/,'')+', part of '+c.owner}else if(c.independent)x.indie20=1;return x}
function agUniverse20(){const out=[];const seen=new Set();const add=o0=>{const o=agApply20(o0);if(!o||!o.name)return;const k=norm(o.name);if(seen.has(k))return;seen.add(k);out.push(agRec20(o))};
  (AG20.list||[]).forEach(add);(S.agFound20||[]).forEach(add);
  agFromIntel20().forEach(o=>{if(!agApply20(o))return;const k=norm(o.name);const have=out.find(p=>norm(p.name)===k);if(have){have.clients=o.clients.slice(0,12);have.intelAg=1}else add(o)});return out}
async function agLoad20(){if(AG20.list||AG20.loading||!isJosh20())return;AG20.loading=true;
  try{if(typeof isLive==='function'&&isLive()&&!DEMO_MODE){const j=await api('agencies');AG20.list=j.agencies||[];AG20.checks=j.checks||{};AG20.mine=j.mine||null}else AG20.list=AG_SAMPLE20}catch(e){AG20.list=[];toast('Could not load the agency list: '+esc(e.message||''))}
  AG20.loading=false;agRefresh20()}
const AG_SAMPLE20=[{name:'Harbour & Pine (sample)',sector:'ag_creative',sub:'Creative and advertising agency',city:'Bristol',region:'swales',size:'S',news:'Lost the Westcombe Cider account after a three-way pitch',nd:'2026-11',people:[['Sam Hale','founder']]},
  {name:'Northlight Media (sample)',sector:'ag_media',sub:'Independent media agency',city:'Manchester',region:'north',size:'M',news:'Appoints a new head of new business from a network agency',nd:'2026-10'},
  {name:'Signal Fox (sample)',sector:'ag_digital',sub:'Search and performance agency',city:'Leeds',region:'north',size:'S',news:'Won Brightwell Homes for paid search and SEO',nd:'2026-11',people:[['Priya Shah','managing director']]},
  {name:'Greenhouse PR (sample)',sector:'ag_pr',sub:'Consumer PR agency',city:'London',region:'lse',size:'S',news:'Named on a list of independent agencies to watch',nd:'2026-09'},
  {name:'Studio Kite (sample)',sector:'ag_brand',sub:'Brand and packaging design studio',city:'London',region:'lse',size:'S'},
  {name:'Lattice B2B (sample)',sector:'ag_b2b',sub:'B2B tech marketing agency',city:'Reading',region:'lse',size:'M',news:'Rebrands and opens a second office in Manchester',nd:'2026-08'},
  {name:'Tallow & Co (sample)',sector:'ag_integrated',sub:'Integrated marketing agency',city:'Bath',region:'swales',size:'',news:'Three new retained clients this quarter',nd:'2026-10',status:'Contacted'}];
function agRefresh20(){if(!AG20.on)return;PROSPECTS.splice(0,PROSPECTS.length,...agUniverse20());if(VIEW==='prospects')go('prospects',VIEW_ARG,true)}
/* switch the prospect engine between brands and agencies as the open campaign changes */
function agSync20(){agReg20();const want=agMode20();
  if(want&&!AG20.on){AG20.brands=PROSPECTS.splice(0,PROSPECTS.length);AG20.on=true;PROSPECTS.push(...agUniverse20());agEnum20(true);document.body.classList.add('ag20');agWords20(true);agLoad20()}
  else if(!want&&AG20.on){PROSPECTS.splice(0,PROSPECTS.length,...(AG20.brands||[]));AG20.brands=null;AG20.on=false;agEnum20(false);document.body.classList.remove('ag20');agWords20(false)}
  else if(want)agPurge20()}
function agPurge20(){if(!AG20.on)return;for(let i=PROSPECTS.length-1;i>=0;i--){const p=PROSPECTS[i];if(p.agency20)continue;if(AG_SEC20[p.sector]){p.agency20=1;p.geo=p.geo||'uk';continue}(AG20.brands=AG20.brands||[]).push(PROSPECTS.splice(i,1)[0])}
  if(S.foundPros&&S.foundPros.some(f=>AG_SEC20[f.sector])){S.agFound20=(S.agFound20||[]).concat(S.foundPros.filter(f=>AG_SEC20[f.sector])).slice(-400);S.foundPros=S.foundPros.filter(f=>!AG_SEC20[f.sector]);save()}}
(function(){const f=go;go=function(){try{agSync20()}catch(e){}return f.apply(this,arguments)}})();
(function(){const f=renderShell;renderShell=function(){try{agSync20()}catch(e){}return f.apply(this,arguments)}})();
/* in an agency campaign, agencies are the prospects: nothing filters them out, and anything else stays out */
(function(){const f=isAgency18;isAgency18=function(p){if(AG20.on)return !(p&&(p.agency20||AG_SEC20[p.sector]));return f.apply(this,arguments)}})();
(function(){const f=fitP;fitP=function(p){if(!AG20.on)return f.apply(this,arguments);return agFit20(p)}})();
function agFit20(p){if(!p||!(p.agency20||AG_SEC20[p.sector]))return null;const c=curCamp();const secs=campSecs(c);const si=secs.indexOf(p.sector);if(secs.length&&si<0)return null;const P=S.setup.profile||{};
  const parts=[];parts.push({k:'sector',l:'Type',pts:si<=0?40:32,max:40,t:(si<=0?'Your first type: ':'One of your types: ')+secLabel(p.sector)});
  const sz={S:25,M:22,L:8}[p.size]||12;parts.push({k:'size',l:'Size',pts:sz,max:25,t:(AG_SIZE20[p.size]||{label:'Size unknown'}).label+(sz>=20?', the size Plato suits best':', a longer sale and more people to convince')});
  const cl=(p.clients||[]).length;parts.push({k:'problem',l:'Pitch activity',pts:cl?Math.min(15,6+cl):5,max:15,t:cl?'Holds '+cl+' advertiser'+(cl===1?'':'s')+' in pitch intelligence':'Not in pitch intelligence yet'});
  const loc=!P.region||P.region==='any'?8:P.region===p.region?10:3;parts.push({k:'place',l:'Location',pts:loc,max:10,t:!P.region||P.region==='any'?'You work anywhere in the UK':P.region===p.region?'In your patch':'Outside your patch'});
  let tm=0,tt='No news in the last six months';if(p.nt&&p.nt!=='none'){const ago=monthsAgo(p.nd);if(ago<=3){tm=10;tt='Fresh news, '+fmtYM(p.nd)}else if(ago<=6){tm=5;tt='News in the last six months'}}parts.push({k:'time',l:'Timing',pts:tm,max:10,t:tt});
  const why=[];if(tm>=10)why.push(['bolt','Fresh news']);if(cl)why.push(['target','In pitch intelligence']);if(sz>=20)why.push(['grid','The right size for Plato']);why.push(['layers',secLabel(p.sector)]);
  return {p,s:Math.min(100,parts.reduce((a,q)=>a+q.pts,0)),why:why.slice(0,3),parts}}
/* pitch intelligence keeps attaching to the brand list, never the agency one */
(function(){if(typeof intelAttach!=='function')return;const f=intelAttach;intelAttach=function(){if(!AG20.on)return f.apply(this,arguments);PROSPECTS.splice(0,PROSPECTS.length,...(AG20.brands||[]));try{return f.apply(this,arguments)}finally{AG20.brands=PROSPECTS.splice(0,PROSPECTS.length);PROSPECTS.push(...agUniverse20())}}})();
/* agencies need no sector check, and LinkedIn company search is for brands */
(function(){['clsNeed19','geoQueue19'].forEach(n=>{try{const f=window[n]||eval(n);if(typeof f!=='function')return;const g=function(){if(AG20.on)return;return f.apply(this,arguments)};if(n==='clsNeed19')clsNeed19=g;else geoQueue19=g}catch(e){}})})();
(function(){if(typeof ampLiveSearch!=='function')return;const f=ampLiveSearch;ampLiveSearch=function(){if(AG20.on)return false;return f.apply(this,arguments)}})();
/* Nora's web search looks for agencies, through the endpoint only Josh can use */
(function(){const f=api;api=async function(path,opts){if(AG20.on&&/^discover\b/.test(String(path||''))){const b=(opts&&opts.body)||{};if(b.classify)return {classified:[]};
    return f('agencies',{method:'POST',body:{types:campSecs(curCamp()),size:b.size,region:b.region,exclude:b.exclude}})}
  return f.apply(this,arguments)}})();
/* the words follow the campaign: brands become agencies while an agency campaign is open */
const AGW20=[[/\bNews to open with\b/g,'Showing signs they want help'],[/\bLikely to review their agency( soon)?\b/g,'Recent pitch news'],[/\blikely to review soon\b/g,'likely to want help soon'],[/\ba brand\b/g,'an agency'],[/\bA brand\b/g,'An agency'],[/\bBrands\b/g,'Agencies'],[/\bbrands\b/g,'agencies'],[/\bBRANDS\b/g,'AGENCIES'],[/\bBrand\b(?!-)/g,'Agency'],[/\bbrand\b(?!-)/g,'agency'],[/\bHousehold names\b/g,'Large agencies'],[/\badvertisers\b/g,'agencies'],[/\bAdvertisers\b/g,'Agencies']];
function agText20(root){if(!AG20.on||!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('script,style,textarea,input,.no-ag20,[contenteditable]'))return NodeFilter.FILTER_REJECT;return /brand|Brand|BRAND|advertiser|Advertiser|Household/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
  const L=[];while(w.nextNode())L.push(w.currentNode);if(root.querySelectorAll)root.querySelectorAll('input[placeholder]').forEach(i=>{let v=i.placeholder;AGW20.forEach(([a,b])=>{v=v.replace(a,b)});if(v!==i.placeholder)i.placeholder=v});L.forEach(n=>{if(n.parentElement&&n.parentElement.closest('.ag20-keep'))return;let v=n.nodeValue;AGW20.forEach(([a,b])=>{v=v.replace(a,b)});if(v!==n.nodeValue)n.nodeValue=v})}
let AGOB20=null;
function agWords20(on){if(AGOB20){AGOB20.disconnect();AGOB20=null}if(!on)return;const targets=['#view','#modal','#drawer','#toasts','.sd','#cmdk'].map(s=>$(s)).filter(Boolean);
  const run=()=>targets.forEach(agText20);run();AGOB20=new MutationObserver(ms=>{if(!AG20.on)return;ms.forEach(m=>{if(m.type==='characterData')agText20(m.target.parentElement);else m.addedNodes.forEach(n=>agText20(n.nodeType===3?n.parentElement:n))})});
  targets.concat([document.body]).forEach(t=>AGOB20.observe(t,{childList:true,subtree:true,characterData:true}))}
/* a new campaign: brands or agencies (the choice only shows for Josh, once switched on) */
function audSwitch20(cur){return '<div class="aud20 ag20-keep" role="group" aria-label="Who is this campaign for"><span>Who is it for?</span><button type="button" class="'+(cur==='brands'?'on':'')+'" onclick="newCampaignFlow(\'brands\')">'+ico('layers')+'Brands</button><button type="button" class="'+(cur==='agencies'?'on':'')+'" onclick="newCampaignFlow(\'agencies\')">'+ico('people')+'Agencies<em>Only you</em></button></div>'}
(function(){const f=ncSecChips;ncSecChips=function(){const ag=NCAUD20?NCAUD20==='agencies':AG20.on;if(!ag&&!AG20.on)return f.apply(this,arguments);
  const keys=ag?Object.keys(AG_SEC20):Object.getOwnPropertyNames(L_SECTORS).filter(k=>!(k in AG_SEC20));
  return keys.map(k=>'<button type="button" class="chip'+(NC18.secs.includes(k)?' on':'')+'" onclick="ncSec(\''+k+'\')">'+esc(L_SECTORS[k].label)+'</button>').join('')}})();
(function(){const f=campSecEdit;campSecEdit=function(){NCAUD20=null;return f.apply(this,arguments)}})();
(function(){const f=newCampaignFlow;newCampaignFlow=function(aud){if(!agOn20())return f.apply(this,arguments);if(aud==='agencies')return agNewCamp20();
  NCAUD20='brands';const was=AG20.on;if(was)agEnum20(false);let r;try{r=f.apply(this,arguments)}finally{if(was)agEnum20(true)}
  const sub=$('#modal .nc .sub');if(sub)sub.insertAdjacentHTML('afterend',audSwitch20('brands'));return r}})();
newCampaign=newCampaignFlow;
const AG_SHORT20={ag_creative:'creative',ag_media:'media',ag_digital:'digital',ag_pr:'PR',ag_social:'social',ag_brand:'branding',ag_b2b:'B2B',ag_exp:'experiential',ag_health:'health'};
function agName20(){const t=(NC18.secs||[]).map(k=>AG_SHORT20[k]).filter(Boolean);const p=AG_PROB20[NC18.prob];return (p?p.short.charAt(0).toUpperCase()+p.short.slice(1):'Plato')+': '+(t.length?t.slice(0,2).join(' and ')+' agencies':'agencies')}
function agNewCamp20(){closeOverlays();NCAUD20='agencies';agReg20();NC18={secs:['ag_creative','ag_digital'],prob:'ag_feast'};agLoad20();
  modal('<div class="nc"><div class="nc-faces">'+OUT_K.map((k,i)=>agentFace(k,i?40:52,{badge:false,cls:i?'':'big'})).join('<i></i>')+'</div><h2>A new agency campaign</h2><p class="sub">Win agencies as Plato clients. Three quick choices, then Nora finds the agencies and the people who run them. Nothing is sent until you launch.</p>'+audSwitch20('agencies')+
    '<div class="field"><label>1. Which kinds of agency?</label><div class="chips" id="ncS">'+ncSecChips()+'</div><small class="hint">Pick one or two for a sharper campaign. Nora searches our agency list, every agency in pitch intelligence and the web.</small></div>'+
    '<div class="field"><label for="ncPr">2. Which problem does Plato solve for them?</label><select class="inp" id="ncPr" onchange="NC18.prob=this.value;$(\'#ncN\').placeholder=agName20()">'+Object.entries(AG_PROB20).map(([k,v])=>'<option value="'+k+'"'+(k===NC18.prob?' selected':'')+'>'+esc(v.label)+'</option>').join('')+'</select></div>'+
    '<div class="field"><label for="ncN">3. Give it a name</label><input class="inp" id="ncN" placeholder="'+esc(agName20())+'" onkeydown="if(event.key===\'Enter\')agGo20()"></div>'+
    '<p class="small muted ag20-keep" style="margin:4px 0 0">Decision makers are founders, managing directors and new business leads. Only you can see agency campaigns.</p>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Cancel</button><button class="btn btn-primary" onclick="agGo20()">'+agentFace('prospects',22,{badge:false})+'Start with Nora'+ico('arrow','a')+'</button></div></div>')}
(function(){const f=ncSec;ncSec=function(){const r=f.apply(this,arguments);try{if(NCAUD20==='agencies'){const n=$('#ncN');if(n)n.placeholder=agName20()}}catch(e){}return r}})();
function agGo20(){if(!agOn20())return;if(!NC18.secs.length){toast('Pick at least one kind of agency');return}const pr=($('#ncPr')||{}).value||NC18.prob;const nm=($('#ncN').value||'').trim()||agName20();
  act('Started '+nm,()=>{const c=newCamp(nm);c.touched=1;c.audience='agencies';c.sectors=NC18.secs.slice();c.problem=pr;c.dmTitles21=AG_TITLES20.slice();const blank=S.campaigns.find(x=>isBlankCamp(x)&&!x.touched);if(blank)S.campaigns=S.campaigns.filter(x=>x!==blank);S.campaigns.unshift(c);S.cur=c.id},{refresh:false,ic:'🚀'});
  NCAUD20=null;closeOverlays();renderShell();go('prospects');if(typeof coachTick==='function')coachTick()}
/* Manage access: the switch, for Josh alone */
function agAdminCard20(){const on=agOn20();const n=(AG20.list||[]).length,ni=agFromIntel20().length,nf=(S.agFound20||[]).length;const C=S.campaigns.filter(isAgCamp20);
  return '<div class="card ag20-card ag20-keep" id="ag20Adm"><div class="card-h"><h3>Agency campaigns</h3><span class="pill'+(on?' ok':'')+'">'+(on?'On':'Off')+'</span></div>'+
    '<p class="small" style="margin:6px 0 12px">Use Plato to win agencies as Plato clients. A new campaign can target agencies instead of brands, and Nora finds the agencies, their founders, managing directors and new business leads. Only you can see or use this, whoever else has access.</p>'+
    '<label class="og-p" style="font-size:15px"><input type="checkbox" id="ag20Sw"'+(on?' checked':'')+' onchange="agSwitch20(this.checked)"> Switch on agency campaigns</label>'+
    '<div class="ag20-stats"><span><b>'+(AG20.list?n:'…')+'</b> agencies on our list</span><span><b>'+ni+'</b> from pitch intelligence</span><span><b>'+nf+'</b> found by Nora</span><span><b>'+C.length+'</b> agency campaign'+(C.length===1?'':'s')+'</span></div>'+
    (on?'<div class="row" style="gap:8px;margin-top:12px"><button class="btn btn-primary btn-sm" onclick="newCampaignFlow(\'agencies\')">'+ico('plus')+'Start an agency campaign</button>'+(C.length?C.slice(0,3).map(c=>'<button class="btn btn-line btn-sm" onclick="S.cur=\''+c.id+'\';save();renderShell();go(\'prospects\')">'+esc(c.name)+'</button>').join(''):'')+'</div>':'')+'</div>'}
function agSwitch20(on){if(!isJosh20())return;S.setup.agencyCamps20=!!on;save();agSync20();if(on)agLoad20();toast(on?'Agency campaigns are on. Start one from New campaign.':'Agency campaigns are off. Your agency campaigns are kept.');renderShell();const el=$('#ag20Adm');if(el)el.outerHTML=agAdminCard20()}
(function(){const f=VIEWS.admin_after;VIEWS.admin_after=async function(){const r=await f.apply(this,arguments);try{if(!isJosh20())return r;if(!AG20.list)agLoad20().then(()=>{const el=$('#ag20Adm');if(el)el.outerHTML=agAdminCard20()});const el=$('#adminBody');if(el&&!$('#ag20Adm'))el.insertAdjacentHTML('afterbegin',agAdminCard20())}catch(e){}return r}})();
setTimeout(()=>{try{agReg20();if(agOn20()){agLoad20();agSync20()}}catch(e){}},400);
/* the clean sweep: every agency on our list, every one in pitch intelligence and every one Nora found, checked against the web and its LinkedIn page.
   Anything that is not a real, trading UK agency is taken out; owners, websites, sizes and LinkedIn pages are filled in */
const AGV20={busy:false,done:0,total:0,stop:false};
function agAllNames20(){const seen=new Set();const L=[];const push=o=>{if(!o||!o.name||AG_JUNK20.test(String(o.name).trim()))return;const k=agKey20(o.name);if(!k||seen.has(k))return;seen.add(k);L.push({name:String(o.name).replace(/\s*\(sample\)\s*$/i,''),domain:o.domain||'',city:o.city||''})};
  (AG20.list||[]).forEach(push);agFromIntel20().forEach(push);(S.agFound20||[]).forEach(push);return L}
function agVerHtml20(){const C=AG20.checks||{};const vals=Object.values(C);const bad=vals.filter(c=>!c.ok),ok=vals.filter(c=>c.ok);const all=agAllNames20();const left=all.filter(a=>!C[agKey20(a.name)]).length;
  return '<div class="ag20-ver" id="ag20Ver"><b>Clean sweep</b><p class="small" style="margin:4px 0 8px">Nora checks each agency with a web search and its LinkedIn page, keeps real, trading UK agencies, notes who owns them and takes the rest out.</p>'+
    (AGV20.busy?'<div class="ag20-bar"><i style="width:'+Math.round(100*AGV20.done/Math.max(1,AGV20.total))+'%"></i></div><p class="small">Checked '+AGV20.done+' of '+AGV20.total+'. You can leave this page open and carry on. <button class="link" onclick="AGV20.stop=true">Stop</button></p>':
     '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn btn-line btn-sm" onclick="agVerify20(false)"'+(left?'':' disabled')+'>'+ico('search')+(left?'Check '+left+' agenc'+(left===1?'y':'ies')+' not checked yet':'Every agency is checked')+'</button>'+(vals.length?'<button class="btn btn-ghost btn-sm" onclick="agVerify20(true)">Check them all again</button>':'')+'</div>')+
    (vals.length?'<p class="small" style="margin:10px 0 4px"><b>'+ok.length+'</b> confirmed, <b>'+ok.filter(c=>c.independent).length+'</b> of them independent. <b>'+bad.length+'</b> taken out.</p>'+
      (bad.length?'<details><summary class="small">See what was taken out and why</summary><ul class="small ag20-out">'+bad.slice(0,200).map(c=>'<li><b>'+esc(c.name)+'</b>: '+esc(c.reason||(!c.found?'Could not find it':!c.agency?'Not an agency':!c.uk?'Not in the UK':'No longer trading'))+'</li>').join('')+'</ul></details>':''):'')+'</div>'}
async function agVerify20(force){if(!isJosh20()||AGV20.busy)return;if(!(typeof isLive==='function'&&isLive()&&!DEMO_MODE)){toast('The clean sweep runs once Plato is live');return}
  if(!AG20.list){await agLoad20()}const C=AG20.checks=AG20.checks||{};const todo=agAllNames20().filter(a=>force||!C[agKey20(a.name)]);if(!todo.length){toast('Every agency is already checked');return}
  Object.assign(AGV20,{busy:true,done:0,total:todo.length,stop:false});const paint=()=>{const el=$('#ag20Ver');if(el)el.outerHTML=agVerHtml20()};paint();let fails=0;
  for(let i=0;i<todo.length&&!AGV20.stop;i+=4){const batch=todo.slice(i,i+4);
    try{const j=await api('agencies',{method:'POST',body:{action:'verify',names:batch}});Object.assign(C,j.checks||{});fails+=(j.failed||[]).length}
    catch(e){if(/429|lot of checking/i.test(e.message||'')){toast(esc(e.message));break}fails+=batch.length;await new Promise(r=>setTimeout(r,3000))}
    AGV20.done=Math.min(todo.length,i+4);paint()}
  AGV20.busy=false;paint();const bad=Object.values(C).filter(c=>!c.ok).length;
  toast('Clean sweep done. '+bad+' taken out'+(fails?', '+fails+' could not be checked just now (run it again to retry them)':'')+'.');
  if(AG20.on){PROSPECTS.splice(0,PROSPECTS.length,...agUniverse20())}}
(function(){const f=agAdminCard20;agAdminCard20=function(){const h=f.apply(this,arguments);if(!agOn20())return h;const i=h.lastIndexOf('</div>');return h.slice(0,i)+agVerHtml20()+h.slice(i)}})();
