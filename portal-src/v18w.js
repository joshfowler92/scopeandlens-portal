/* ═══════════ v18w: Pick your prospects, sharper ═══════════
   Brands only, never agencies, in the right sector. Pitch likelihood says exactly what the pitch intelligence data
   says, and why. The incumbent is their media agency, from that data. A brand that has just appointed an agency for
   what you do is flagged "not now". News is recent and relevant, pitch news first. Every card has a cover.
   Adding a brand doesn't move the page. "More info" is a visual brand file. */

/* ── brands, not agencies ── */
const AGENCY_RE18=/\b(agency|agencies|consultancy|consultants|marketing services|media (buying|planning|agency)|ad agency|advertising agency|market research|research (and|&) insight|insight (agency|consultancy)|pr (firm|agency)|public relations|creative studio|design studio|branding studio|digital studio|production company|recruitment|staffing)\b/i;
const AGENCY_NAMES18=/^(join the dots|wood for trees|wpp|omnicom|publicis|dentsu|havas|ipg|interpublic|s4 capital|accenture song|mediacom|wavemaker|mindshare|essencemediacom|zenith|starcom|carat|ogilvy|vccp|adam ?& ?eve|mother|saatchi|mccann|bbh|amv bbdo|edit|salocin)$/i;
function isAgency18(p){const nm=String(p.name||'').trim();const txt=[p.sub,p.industry,p.sector18].join(' ');if(AGENCY_NAMES18.test(nm))return true;if(S&&S.setup&&S.setup.agency&&norm(nm)===norm(S.setup.agency))return true;return AGENCY_RE18.test(txt)||p.isAgency===true}
(function(){const f=fitP;fitP=function(p){if(!p||isAgency18(p))return null;const x=f.apply(this,arguments);if(!x)return x;const r=notNow18(p);if(r){x.notNow=r;x.s=Math.max(5,x.s-20)}return x}})();

/* sectors for brands Nora found herself get checked, and agencies dropped */
let CLS18_BUSY=false;
async function classify18(){if(CLS18_BUSY||DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;const todo=PROSPECTS.filter(p=>(p.found||p.source==='amplify')&&!p.cls18).slice(0,20);if(!todo.length)return;CLS18_BUSY=true;
  try{const j=await api('discover',{method:'POST',body:{classify:todo.map(p=>({name:p.name,domain:DOMAINS[p.name]||p.domain||'',sub:p.sub||''}))}});const R=j.classified||[];let ch=0;
    todo.forEach(p=>{const r=R.find(x=>norm(x.name)===norm(p.name));p.cls18=1;if(!r)return;if(r.agency){p.isAgency=true;ch++}if(r.sector&&L_SECTORS[r.sector]&&r.sector!==p.sector){p.sector=r.sector;ch++}if(r.sub){p.sub=r.sub}
      const f=(S.foundPros||[]).find(x=>norm(x.name)===norm(p.name));if(f)Object.assign(f,{sector:p.sector,sub:p.sub,isAgency:p.isAgency,cls18:1})});save();if(ch&&VIEW==='prospects')go('prospects',VIEW_ARG,true)}catch(e){}CLS18_BUSY=false}
setTimeout(()=>{try{(S.foundPros||[]).forEach(f=>{const p=PROSPECTS.find(x=>norm(x.name)===norm(f.name));if(p)Object.assign(p,{sector:f.sector||p.sector,sub:f.sub||p.sub,isAgency:f.isAgency,cls18:f.cls18})})}catch(e){}},50);

/* ── "not now": they have just appointed an agency for what you do ── */
const SVC_WORDS18={brand:'brand|branding|strategy|positioning',creative:'creative|advertising|campaign|ad\\b|adverts?',design:'design|identity|rebrand|brand refresh|packaging',media:'media|planning|buying',performance:'performance|paid search|ppc|paid social',seo:'seo|search',social:'social|community|tiktok|influencer',influencer:'influencer|creator',content:'content|production|video',video:'video|film|animation',pr:'pr\\b|public relations|communications|comms|press',experiential:'experiential|events|activation',sponsor:'sponsorship|partnership',web:'website|ecommerce|digital|web',ux:'ux|product|app|digital',crm:'crm|loyalty|lifecycle|email',data:'data|analytics|insight|research',research:'research|insight',effect:'effectiveness|econometric',martech:'martech|automation',ai:'\\bai\\b|innovation',b2b:'b2b',employer:'employer brand|internal comms',health:'healthcare|pharma',purpose:'purpose|sustainability',full:'integrated|full.service|lead agency|agency of record|creative|media'};
let SVC18_C=null;function svcRe18(){const ks=myDiscs();const key=ks.join(',');if(SVC18_C&&SVC18_C[0]===key)return SVC18_C[1];const parts=ks.map(k=>SVC_WORDS18[k]||String((DISC[k]||{}).l||k).toLowerCase().split(/\s+and\s+|,\s*|\s+/).filter(w=>w.length>2).join('|'));const re=new RegExp('('+(parts.join('|')||'creative|brand')+')','i');SVC18_C=[key,re];return re}
function newsOf18(p){const L=((S.live.news||{})[p.name]||{items:[]}).items||[];const st=(p.all&&p.all.length?p.all:p.nt&&p.nt!=='none'?[{type:p.nt,date:p.nd,text:p.news,src:p.src,pub:p.pub}]:[]);
  const live=L.map(n=>({type:n.type||'company',date:String(n.date||'').slice(0,10),text:n.title||n.text,src:n.link||n.src,pub:n.source||n.pub,trade:n.trade}));const out=[];const seen=new Set();
  live.concat(st).forEach(n=>{const k=String(n.text||'').toLowerCase().slice(0,60);if(!n.text||seen.has(k))return;seen.add(k);out.push(n)});return out}
function notNow18(p){const re=svcRe18();const n=newsOf18(p).find(n=>n.type==='agency'&&monthsAgo(String(n.date).slice(0,7))<=12&&re.test(n.text)&&/appoint|names?|named|hires?|picks?|chose|selects?|awards?|wins?|retain|rehire|hands/i.test(n.text));
  return n?{text:n.text,date:String(n.date).slice(0,7),src:n.src,pub:n.pub}:null}

/* ── news: recent and relevant first, pitch news on top ── */
const TW18={pitch:5,agency:4,leadership:4,brand:3,deal:2,launch:2,results:2,expansion:1,restructure:1,company:0};
function bestNews18(p){const re=svcRe18();const N=newsOf18(p).filter(n=>{const m=monthsAgo(String(n.date).slice(0,7));return n.type==='pitch'?m<=12:m<=6});
  return N.map(n=>({n,sc:(TW18[n.type]||0)+(re.test(n.text)?2:0)+(n.trade?1:0)-monthsAgo(String(n.date).slice(0,7))*.6})).sort((a,b)=>b.sc-a.sc).map(x=>x.n)}
news18=function(p){const nn=notNow18(p);if(nn)return '<div class="pb-now nn">'+'<b>'+ico('clock')+'Not now <span>Agency appointed · '+esc(fmtYM(nn.date))+'</span></b><p>'+esc(nn.text)+'</p><small>They have just chosen an agency for what you do, so they are unlikely to look again soon. Stay known, don’t pitch.</small></div>';
  const n=bestNews18(p)[0];if(!n)return '<div class="pb-now quiet"><b>Why now</b><p>No headline in the last six months. A quiet account is easier to get noticed in.</p></div>';
  return '<div class="pb-now"><b>Why now <span>'+esc(L_TRIGGER_LABELS[n.type]||'News')+' · '+esc(fmtYM(String(n.date).slice(0,7)))+'</span></b><p>'+esc(n.text)+'</p>'+(n.src?'<a href="'+esc(n.src)+'" target="_blank" rel="noopener">'+esc(n.pub||'Source')+ico('ext')+'</a>':'')+'</div>'};

/* ── pitch likelihood: exactly what the data says ── */
const PL_MAP18={review:['high','In review'],high:['high','High'],moderate:['med','Medium'],other:['low','Low'],'':['low','Low']};
(function(){const f=pitch18;pitch18=function(p){const r=p.intel&&intelOn()?p.intel:null;const nn=notNow18(p);
  if(r){const m=PL_MAP18[r.prob]||PL_MAP18.other;const b=[];const word={review:'In review now',high:'High',moderate:'Moderate',other:'Low'}[r.prob]||'Not rated';b.push('Pitch intelligence rates the chance of a review as '+word);
    const inh=/in.?house/i.test((r.move||'')+(r.agency||''));const yrs=r.last?Math.max(0,Math.floor(daysAgo(r.last)/365)):null;
    if(inh)b.push('Media is handled in-house');else if(r.agency)b.push('Media agency: '+r.agency+(yrs!=null?', for '+(yrs<1?'under a year':yrs+' year'+(yrs===1?'':'s')):'')+(r.group?' ('+r.group+')':''));
    if(r.move)b.push('Last move: '+r.move+(r.last?' in '+r.last.slice(0,4):''));
    if(r.change!=null)b.push('Media spend '+(r.change>=0?'up ':'down ')+Math.abs(r.change)+'% year on year');if(r.dshare!=null)b.push(r.dshare+'% of media spend is digital');
    if(nn)b.push('Note: news says they appointed an agency for what you do in '+fmtYM(nn.date));
    return{s:{high:80,med:50,low:20}[m[0]],lvl:m[0],l:m[1],b,src:'data',short:word+(r.agency&&!inh&&yrs!=null?' · '+r.agency+', '+yrs+'y':'')}}
  const x=f(p);if(nn){x.lvl='low';x.l='Low';x.s=10;x.b.unshift('Appointed an agency for what you do in '+fmtYM(nn.date))}x.src='estimate';x.l=x.l;x.b.push('Not in the pitch intelligence data yet, so this is Plato’s estimate from their news.');x.short=x.b[0].split('.')[0];return x}})();
(function(){const f=pitchWhy;pitchWhy=function(e,name){f(e,name);const p=PROSPECTS.find(q=>q.name===name);const x=p&&pitch18(p);const k=$('.fitpop .fp-k');if(k&&x)k.textContent=x.src==='data'?'Straight from the pitch intelligence data for '+name+'. Updated whenever Scope & Lens loads a new file.':'An estimate from their recent news: leadership changes, agency and pitch news, and results.'}})();

/* ── incumbent: their media agency, from the data ── */
incRow18=function(p){const r=p.intel&&intelOn()?p.intel:null;
  if(!r)return '<div class="pb-inc none">'+ico('people')+'<span><small>Media agency</small><b>'+(intelOn()?'Not in our data yet':'Pitch intelligence')+'</b></span>'+(intelOn()?'':'<em>'+ico('lock')+'Premium</em>')+'</div>';
  const inh=/in.?house/i.test((r.move||'')+(r.agency||''));const yrs=r.last?Math.max(0,Math.floor(daysAgo(r.last)/365)):null;const long=yrs!=null&&yrs>=5;
  return '<div class="pb-inc'+(long?' long':'')+'" data-tip="'+esc('Pitch intelligence'+(r.group?' · '+r.group:''))+'">'+ico('people')+'<span><small>Media agency'+(r.group?' · '+esc(r.group):'')+'</small><b>'+esc(inh?'In-house':r.agency||'Not known')+'</b></span>'+(yrs!=null&&!inh?'<em class="yrs">'+(yrs<1?'New':yrs+' yr'+(yrs===1?'':'s'))+'</em>':'')+'</div>'};

/* ── the card: a cover on every one, the reason for the pitch score in a line, and it stays put when you add it ── */
function coverSrc18(d){return '/api/cover?d='+encodeURIComponent(d)}
function shotSrc18(d,w,h){return 'https://s.wordpress.com/mshots/v1/'+encodeURIComponent('https://'+d)+'?w='+(w||800)+'&h='+(h||500)}
function covLoad18(i){const W=i.naturalWidth,H=i.naturalHeight;const n=+(i.dataset.n||0);
  if((W===400&&H===300)||W<200){if(n<4){i.dataset.n=n+1;setTimeout(()=>{i.src=shotSrc18(i.dataset.d)+'&r='+Date.now()},n?3000:300)}else i.remove();return}i.parentNode&&i.parentNode.classList.add('ph')}
function covErr18(i){if(!i.dataset.shot){i.dataset.shot=1;i.src=shotSrc18(i.dataset.d);return}i.remove()}
cover18=function(p){const d=DOMAINS[p.name]||p.domain||'';const h=hue(p.name);
  const img=d?'<img src="'+coverSrc18(d)+'" data-d="'+esc(d)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="covErr18(this)">':'';
  return '<div class="pb-cov" style="--h:'+h+'"><svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="'+(40+hsh(p.name)%240)+'" cy="'+(20+hsh(p.name+'y')%80)+'" r="90" class="c1"/><circle cx="'+(260-hsh(p.name+'z')%120)+'" cy="110" r="70" class="c2"/></svg>'+img+'<span class="pb-lg">'+logo(p.name,46)+'</span></div>'};
(function(){const f=card18;card18=function(x,on){let h=f(x,on);const pl=pitch18(x.p);
  h=h.replace('<article class="pb','<article data-n="'+esc(x.p.name)+'" class="pb'+(x.notNow?' notnow':''));
  h=h.replace(/(<button class="pb-pl[\s\S]*?<\/button><\/div>)/,'$1<p class="pb-plw">'+ico(pl.src==='data'?'radar':'pulse')+'<span>'+esc(pl.short||'')+'</span></p>');return h}})();
(function(){const f=toggleTarget;toggleTarget=function(name,fromSwipe){if(VIEW!=='prospects'||VIEW_ARG==='people')return f(name,fromSwipe);const g=go;let patched=false;
  go=function(v,a,k){if(v==='prospects'&&!patched){patched=true;const c=curCamp();const ex=findAccountByName(name);const on=!!(ex&&c.targets.includes(ex.id));const el=[...document.querySelectorAll('article.pb')].find(n=>n.dataset.n===name);
      if(el){el.classList.toggle('on',on);const b=el.querySelector('.pb-f .btn');if(b){b.className='btn '+(on?'btn-line on':'btn-primary')+' btn-sm';b.innerHTML=ico(on?'check':'plus')+(on?'On your list':'Add to list')}el.classList.remove('bump19');void el.offsetWidth;el.classList.add('bump19')}
      const ft=$('.pk-foot');const nb=bar18(c);if(ft){if(nb)ft.outerHTML=nb;else ft.remove()}else if(nb){const v2=$('#view');if(v2)v2.insertAdjacentHTML('beforeend',nb)}
      const st=$('.pk-steps');if(st)st.outerHTML=steps18('brands',c);return}return g.apply(this,arguments)};
  try{return f(name,fromSwipe)}finally{go=g}}})();

/* ── More info: a visual brand file ── */
const TECH_D18={Shopify:'shopify.com','Salesforce Commerce Cloud':'salesforce.com',Magento:'magento.com',WooCommerce:'woocommerce.com',BigCommerce:'bigcommerce.com','SAP Commerce':'sap.com',commercetools:'commercetools.com',WordPress:'wordpress.org','Adobe Experience Manager':'adobe.com',Sitecore:'sitecore.com',Contentful:'contentful.com',Drupal:'drupal.org',Webflow:'webflow.com',Wix:'wix.com',Squarespace:'squarespace.com','Next.js':'vercel.com',Nuxt:'nuxt.com',Gatsby:'gatsbyjs.com',
  'Google Tag Manager':'tagmanager.google.com','Google Analytics 4':'analytics.google.com','Adobe Analytics':'adobe.com',Hotjar:'hotjar.com',Contentsquare:'contentsquare.com','Meta Pixel':'meta.com','TikTok Pixel':'tiktok.com','LinkedIn Insight':'linkedin.com',Criteo:'criteo.com',Klaviyo:'klaviyo.com','Salesforce Marketing Cloud':'salesforce.com',Braze:'braze.com',HubSpot:'hubspot.com',Marketo:'marketo.com',Optimizely:'optimizely.com',Yotpo:'yotpo.com',Trustpilot:'trustpilot.com',Klarna:'klarna.com',Intercom:'intercom.com',Zendesk:'zendesk.com',OneTrust:'onetrust.com',Cloudflare:'cloudflare.com'};
const NCAT18=[['moves','Agency and pitch','flag',['pitch','agency']],['people','People','user',['leadership']],['brand','Campaigns and brand','sparkle',['brand','launch']],['biz','Business','chart',['results','deal','expansion','restructure','company']]];
let BF18_CAT='all';
function brandFile18(name){const p=PROSPECTS.find(x=>x.name===name);if(!p)return;const x=fitP(p);const pl=pitch18(p);const on=campTargets(curCamp()).some(a=>norm(a.name)===norm(name));const d=DOMAINS[name]||p.domain||'';const q="'"+esc(name).replace(/'/g,"\\'")+"'";
  const N=newsOf18(p).sort((a,b)=>String(b.date).localeCompare(String(a.date)));const nn=notNow18(p);const T=techOf(name);const r=p.intel&&intelOn()?p.intel:null;
  const tile=(c,ic,k,v,s,cls)=>'<div class="bf-t '+(cls||'')+'" style="--c:'+c+'"><span class="bf-ti">'+ico(ic)+'</span><small>'+k+'</small><b>'+v+'</b>'+(s?'<em>'+s+'</em>':'')+'</div>';
  const inh=r&&/in.?house/i.test((r.move||'')+(r.agency||''));const yrs=r&&r.last?Math.max(0,Math.floor(daysAgo(r.last)/365)):null;
  const tiles='<div class="bf-tiles">'+tile('#2f9e44','target','Fit',x?x.s+' out of 100':'Not scored',x?fitWord(x.s):'','')+
    tile({high:'#e03131',med:'#f08c00',low:'#868e96'}[pl.lvl],'radar','Pitch likelihood',pl.l,pl.src==='data'?'From pitch intelligence':'Estimate from news')+
    tile('#1971c2','people','Media agency',r?esc(inh?'In-house':r.agency||'Not known'):'Not in our data',r&&yrs!=null&&!inh?yrs+' year'+(yrs===1?'':'s')+(r.group?' · '+esc(r.group):''):'')+
    tile(nn?'#e8590c':'#7950f2','clock','Timing',nn?'Not now':bestNews18(p).length?'Good moment':'Quiet',nn?'Just appointed an agency':bestNews18(p).length?'Fresh news to mention':'Easier to get noticed')+'</div>';
  const cats=NCAT18.map(c=>[c,N.filter(n=>c[3].includes(n.type||'company'))]).filter(([c,L])=>L.length);
  const feed=N.filter(n=>BF18_CAT==='all'||(NCAT18.find(c=>c[0]===BF18_CAT)||[0,0,0,[]])[3].includes(n.type||'company')).slice(0,10);
  const news='<div class="bf-sec"><div class="bf-sh"><h3>'+ico('bolt')+'What’s happening</h3><div class="bf-cats"><button class="'+(BF18_CAT==='all'?'on':'')+'" onclick="BF18_CAT=\'all\';brandFile18('+q+')">All <i>'+N.length+'</i></button>'+cats.map(([c,L])=>'<button class="'+(BF18_CAT===c[0]?'on':'')+'" onclick="BF18_CAT=\''+c[0]+'\';brandFile18('+q+')">'+ico(c[2])+c[1]+' <i>'+L.length+'</i></button>').join('')+'</div></div>'+
    (feed.length?'<div class="bf-news">'+feed.map((n,i)=>{const c=NCAT18.find(k=>k[3].includes(n.type||'company'))||NCAT18[3];return '<a class="bf-n" style="--i:'+i+'" '+(n.src?'href="'+esc(n.src)+'" target="_blank" rel="noopener"':'')+'><span class="bf-ni c-'+c[0]+'">'+ico(c[2])+'</span><span class="grow"><b>'+esc(n.text)+'</b><small>'+esc(L_TRIGGER_LABELS[n.type]||c[1])+' · '+esc(fmtYM(String(n.date).slice(0,7)))+(n.pub?' · '+esc(n.pub):'')+'</small></span>'+(n.src?ico('ext'):'')+'</a>'}).join('')+'</div>':'<p class="muted small">Nothing in the news lately.</p>')+
    (API_INFO.news?'<button class="btn btn-ghost btn-sm" onclick="liveOne('+q+')">'+ico('loop')+'Check for the latest</button>':'')+'</div>';
  const techs=T&&T.items&&T.items.length?T.items:null;
  const tech='<div class="bf-sec"><div class="bf-sh"><h3>'+ico('layers')+'What their website runs on</h3><small class="muted">'+(T&&T.src==='builtwith'?'From BuiltWith':'Read from their website')+'</small></div>'+
    (techs?'<div class="bf-tech">'+techs.slice(0,12).map((t,i)=>'<div style="--i:'+i+'">'+logo({name:t.name,domain:TECH_D18[t.name]||''},34)+'<b>'+esc(t.name)+'</b><small>'+esc(t.cat)+'</small></div>').join('')+'</div>':'<p class="muted small">'+(!d?'No website on file.':(DEMO_MODE||!(typeof isLive==='function'&&isLive()))?'In your own workspace, Plato reads their site and shows the platforms and tools it runs on.':'Reading their site…')+'</p>')+'</div>';
  const follow='<div class="bf-sec"><div class="bf-sh"><h3>'+ico('eye')+'Keep an eye on them</h3></div><div class="bf-follow">'+
    [['linkedin','#0a66c2','Their LinkedIn','Posts, hires and people',liCoURL(name)],['pulse','#e64980','What they post','Newest posts mentioning them',liPostsURL(name)],['megaphone','#7950f2','Ads they run','Meta Ad Library','https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=GB&q='+encodeURIComponent(name)],['search','#f08c00','All their news','Google News',gNewsURL(name)]]
      .map((f,i)=>'<a href="'+esc(f[4])+'" target="_blank" rel="noopener" style="--c:'+f[1]+';--i:'+i+'"><span>'+ico(f[0])+'</span><b>'+f[2]+'</b><small>'+f[3]+'</small></a>').join('')+'</div></div>';
  const why='<div class="bf-sec"><div class="bf-sh"><h3>'+ico('radar')+'Why that pitch likelihood</h3></div><ul class="pw18">'+pl.b.map(t=>'<li>'+ico('check')+esc(t)+'</li>').join('')+'</ul>'+(x?'<details class="bf-fit"><summary>Why '+x.s+' out of 100 for fit</summary>'+fitBars(x)+'</details>':'')+'</div>';
  drawer('<div class="bf">'+'<div class="bf-hero"><div class="bf-cov">'+(typeof art19==='function'?art19(p||{name:name,sector:(a&&a.sk)||'',sub:(a&&a.sub)||''}):'')+(d?'<img src="'+coverSrc18(d)+'" data-d="'+esc(d)+'" alt="" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="covErr18(this)">':'')+'<i style="--h:'+hue(name)+'"></i></div><button class="icon-btn bf-x" onclick="closeOverlays()" aria-label="Close">'+ico('x')+'</button>'+
      '<div class="bf-id">'+logo(name,72)+'<div><h2>'+esc(name)+'</h2><span>'+esc([p.sub,String(p.city||'').split(',')[0],(L_SIZES[p.size]||{}).label].filter(Boolean).join(' · '))+'</span></div>'+
      '<button class="btn '+(on?'btn-line':'btn-primary')+'" onclick="toggleTarget('+q+');brandFile18('+q+')">'+ico(on?'check':'plus')+(on?'On your list':'Add to my list')+'</button></div></div>'+
    '<div class="bf-b">'+tiles+(nn?'<div class="bf-nn">'+ico('clock')+'<span><b>Not now.</b> '+esc(nn.text)+' They have just chosen an agency for what you do. Stay on their radar with something useful, and be first in line when it comes round again.</span></div>':'')+news+why+tech+follow+'</div></div>');
  if(!techs&&d)loadTech([name]).then(()=>{if($('#drawer.on .bf')&&techOf(name))brandFile18(name)})}
openBrand=function(name){BF18_CAT='all';brandFile18(name)};
(function(){const f=VIEWS.prospects;VIEWS.prospects=function(){const h=f.apply(this,arguments);setTimeout(classify18,400);return h}})();
/* the news reader is told what the agency sells, so relevant stories rank higher */
(function(){const f=api;api=function(path,o){try{if(typeof path==='string'&&/^news\?company=/.test(path)&&!/[&?]rel=/.test(path)){const w=myDiscs().map(k=>(SVC_WORDS18[k]||'')).join('|').split('|').map(x=>x.replace(/\\b|\\\\b/g,'')).filter(x=>/^[a-z ]{3,}$/.test(x)).slice(0,16);path+='&rel='+encodeURIComponent(w.join(','))}}catch(e){}return f.apply(this,arguments)}})();
