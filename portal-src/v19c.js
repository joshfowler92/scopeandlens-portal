
/* ═══════════ v19c: pick your prospects rebuilt (sectors, where, type, A to Z, search, paging, a cover on every card), and lighter on phones ═══════════ */

const IS_PH19=()=>matchMedia('(max-width:900px)').matches;

/* ── where: the geographies pitch intelligence covers ── */
const GEO19=[['uk','UK'],['eu','Europe'],['na','North America'],['apac','Asia Pacific'],['mea','Middle East and Africa'],['latam','Latin America'],['row','Rest of the world']];
const GEO19_L=Object.fromEntries(GEO19);
[['apac','Asia Pacific'],['mea','Middle East and Africa'],['latam','Latin America']].forEach(g=>{if(!PI_REG18.some(x=>x[0]===g[0]))PI_REG18.push(g)});
function geoOfCountry19(c){c=String(c||'').toLowerCase().trim();if(!c)return '';
  if(/united kingdom|^u\.?k\.?$|^gb$|great britain|britain|england|scotland|wales|northern ireland/.test(c))return 'uk';
  if(/latin|south america|brazil|argentina|chile|colombia|peru|mexico|venezuela|uruguay|ecuador|costa rica|panama|paraguay|bolivia|guatemala/.test(c))return 'latam';
  if(/united states|^u\.?s\.?a?\.?$|america|canada|north america/.test(c))return 'na';
  if(/apac|asia|australia|new zealand|china|japan|india|singapore|hong kong|korea|indonesia|malaysia|thailand|philippines|vietnam|taiwan|pakistan|bangladesh/.test(c))return 'apac';
  if(/middle east|africa|uae|emirates|dubai|saudi|qatar|egypt|nigeria|kenya|israel|morocco|kuwait|bahrain|oman|jordan|lebanon|ghana/.test(c))return 'mea';
  if(/europe|emea|ireland|france|germany|spain|italy|portugal|netherlands|holland|belgium|luxembourg|switzerland|austria|denmark|sweden|norway|finland|iceland|poland|czech|slovakia|hungary|romania|bulgaria|greece|croatia|slovenia|serbia|estonia|latvia|lithuania|ukraine|turkey|cyprus|malta|nordic|benelux|dach/.test(c))return 'eu';
  return 'row'}
function geo19(p){if(!p)return 'uk';if(p.geo)return p.geo;if(p.found&&S&&S.foundPros){const f=S.foundPros.find(x=>x.geo&&norm(x.name)===norm(p.name));if(f){p.geo=f.geo;if(f.country)p.country=f.country;return f.geo}}const c=(p.intel&&p.intel.country)||p.country||'';return geoOfCountry19(c)||'uk'}
(function(){const f=intelAttach;intelAttach=function(){const r=f.apply(this,arguments);try{PROSPECTS.forEach(p=>{if(p.intelOnly&&p.intel&&p.intel.country){p.city=String(p.intel.country);p.geo=geo19(Object.assign({},p,{geo:''}))}})}catch(e){}return r}})();
try{PROSPECTS.forEach(p=>{if(p.intelOnly&&p.intel&&p.intel.country){p.city=String(p.intel.country)}})}catch(e){}

/* ── the kind of brand: several at once, set in the agency profile, honoured by best fit ── */
const TYPE19=[['S','Challengers and scale ups'],['M','Established mid-size'],['L','Household names']];
function types19(){const P=S.setup.profile;if(!Array.isArray(P.csizes))P.csizes=P.csize&&P.csize!=='auto'?[P.csize]:[];return P.csizes.filter(k=>['S','M','L'].includes(k))}
function typesOn19(){const t=types19();return t.length&&t.length<3?t:null}
function syncSize19(){const P=S.setup.profile;const t=types19();P.csize=t.length===1?t[0]:'auto'}
function typeToggle19(k,back){const P=S.setup.profile;let t=types19();if(k==='any')t=[];else t=t.includes(k)?t.filter(x=>x!==k):t.concat(k);
  P.csizes=['S','M','L'].filter(x=>t.includes(x));syncSize19();PK19.lim=0;save();
  if(back==='brands')go('prospects','brands',true);else go('agency','want',true)}
function typeWords19(t){return t.map(k=>(TYPE19.find(x=>x[0]===k)||[,''])[1].toLowerCase()).join(' and ')}
(function(){const f=fitP;fitP=function(p){const t=typesOn19();if(!t||!p)return f.apply(this,arguments);const P=S.setup.profile;const keep=P.csize;
  const o=['S','M','L'];let use=t.includes(p.size)?p.size:t.slice().sort((a,b)=>Math.abs(o.indexOf(a)-o.indexOf(p.size))-Math.abs(o.indexOf(b)-o.indexOf(p.size)))[0];
  P.csize=use;try{const x=f.apply(this,arguments);if(x)x.typeOk=t.includes(p.size);return x}finally{P.csize=keep}}})();
/* the question in the agency profile becomes a multi-pick */
(function(){const f=VIEWS.agency;VIEWS.agency=function(tab){let h=String(f.apply(this,arguments));if(h.indexOf('data-step="want"')<0)return h;
  const i=h.indexOf("wantPick('csize'");if(i<0)return h;const a=h.lastIndexOf('<div class="chips">',i);const b=h.indexOf('</div>',i);if(a<0||b<0)return h;const t=types19();
  const chips='<div class="chips ty19">'+TYPE19.map(([k,l])=>{const on=t.includes(k);return '<button class="chip'+(on?' on':'')+'" aria-pressed="'+on+'" onclick="typeToggle19(\''+k+'\')"><span class="ck">'+(on?'✓':'')+'</span>'+esc(l)+'</button>'}).join('')+
    '<button class="chip'+(!t.length?' on':'')+'" aria-pressed="'+!t.length+'" onclick="typeToggle19(\'any\')"><span class="ck">'+(!t.length?'✓':'')+'</span>Any size</button></div>'+
    '<p class="small muted ty19-n">'+(typesOn19()?'Best fit only shows '+esc(typeWords19(t))+'.':'Pick as many as you like. Best fit will only show these.')+'</p>';
  h=h.slice(0,a)+chips+h.slice(b+6);
  return h.replace(/What size of client\?/,'What kind of brands? <span class="muted">Pick as many as you like</span>')}})();

/* ── the list, filtered: where, type, and the UK region underneath ── */
const PK19={geo:'',q:'',lim:0};
function okGeo19(p){return !PK19.geo||geo19(p)===PK19.geo}
(function(){const f=pool18;pool18=function(c){const r=f(c);const t=typesOn19();const keep=x=>r.chosen.has(norm(x.p.name));
  const ok=x=>keep(x)||((!t||t.includes(x.p.size))&&okGeo19(x.p)&&(!PK19_REG||x.p.region===PK19_REG));
  const rev=Math.max(c.reveal||24,0);r.seen=r.seen.filter(ok);r.all=r.all.filter(ok);
  for(const x of r.all){if(r.seen.length>=rev)break;if(!r.seen.includes(x))r.seen.push(x)}return r}})();

/* the filter panel: sectors, where (pitch intelligence coverage) and type */
function geoCounts19(c){const secs=campSecs(c);const n={};PROSPECTS.forEach(p=>{if(!secs.includes(p.sector)||isAgency18(p))return;const g=geo19(p);n[g]=(n[g]||0)+1});return n}
function geoSet19(g){PK19.geo=PK19.geo===g?'':g;if(PK19.geo!=='uk')PK19_REG='';PK19.lim=0;go('prospects','brands',true)}
function regSet19(r){PK19_REG=PK19_REG===r?'':r;PK19.lim=0;go('prospects','brands',true)}
marketsRow19=function(c){const on=campSecs(c);const n=k=>PROSPECTS.filter(p=>p.sector===k&&!isAgency18(p)).length;const gc=geoCounts19(c);
  const pir=(S.setup.profile.piRegions||['uk']);const geos=GEO19.filter(([k])=>k!=='row'||gc[k]);const t=types19();
  const regs=Object.keys(L_REGIONS).filter(r=>PROSPECTS.some(p=>on.includes(p.sector)&&p.region===r));
  return '<div class="mk19 mk20">'+
    '<div class="mk19-r"><span class="mk19-l">'+ico('layers')+'Sectors</span><div class="mk19-c">'+Object.entries(L_SECTORS).map(([k,v])=>'<button class="'+(on.includes(k)?'on':'')+'" aria-pressed="'+on.includes(k)+'" onclick="mkToggle19(\''+k+'\')" ondblclick="mkOnly19(\''+k+'\')" title="Tap to add or remove. Double-tap to look only here.">'+(on.includes(k)?ico('check'):'')+esc(v.label)+'<i>'+n(k)+'</i></button>').join('')+'</div></div>'+
    '<div class="mk19-r"><span class="mk19-l">'+ico('target')+'Where</span><div class="mk19-c"><button class="'+(!PK19.geo?'on':'')+'" onclick="geoSet19(\'\')">Anywhere</button>'+geos.map(([k,l])=>'<button class="'+(PK19.geo===k?'on':'')+'" aria-pressed="'+(PK19.geo===k)+'" onclick="geoSet19(\''+k+'\')">'+esc(l)+'<i>'+(gc[k]||0)+'</i></button>').join('')+
      '<button class="mk20-pi" onclick="go(\'agency\',\'want\')" title="Choose which markets pitch intelligence covers">'+ico('radar')+'Pitch intelligence covers '+esc(pir.map(k=>GEO19_L[k]||k).join(', '))+'</button></div></div>'+
    (PK19.geo==='uk'&&regs.length>1?'<div class="mk19-r sub"><span class="mk19-l">In the UK</span><div class="mk19-c">'+regs.map(r=>'<button class="'+(PK19_REG===r?'on':'')+'" onclick="regSet19(\''+r+'\')">'+esc(L_REGIONS[r])+'</button>').join('')+'</div></div>':'')+
    '<div class="mk19-r"><span class="mk19-l">'+ico('grid')+'Type</span><div class="mk19-c">'+TYPE19.map(([k,l])=>'<button class="'+(t.includes(k)?'on':'')+'" aria-pressed="'+t.includes(k)+'" onclick="typeToggle19(\''+k+'\',\'brands\')">'+(t.includes(k)?ico('check'):'')+esc(l)+'</button>').join('')+
      '<button class="'+(!t.length?'on':'')+'" onclick="typeToggle19(\'any\',\'brands\')">Any size</button></div></div></div>'};

/* ── the brand list: best fit, likely to pitch, latest news, or every brand A to Z, plus search and paging ── */
function azPool19(c){const secs=campSecs(c);const chosen=new Set(campTargets(c).map(a=>norm(a.name)));
  return PROSPECTS.filter(p=>secs.includes(p.sector)&&!isAgency18(p)&&okGeo19(p)&&(!PK19_REG||p.region===PK19_REG)).map(p=>fitP(p)).filter(Boolean)
    .sort((a,b)=>a.p.name.localeCompare(b.p.name,'en',{sensitivity:'base'})).map(x=>(x.on=chosen.has(norm(x.p.name)),x))}
function qMatch19(p,q){if(!q)return true;const h=(p.name+' '+(p.sub||'')+' '+(p.city||'')).toLowerCase();return q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>h.includes(w))}
function list19(c){const {seen,chosen}=pool18(c);let R;
  if(PK18.sort==='az'||PK19.q)R=azPool19(c);else{R=seen.slice();if(PK18.sort==='pitch')R.sort((a,b)=>pitch18(b.p).s-pitch18(a.p).s||b.s-a.s);else if(PK18.sort==='news')R.sort((a,b)=>String(b.p.nd||'').localeCompare(String(a.p.nd||''))||b.s-a.s)}
  if(PK19.q)R=R.filter(x=>qMatch19(x.p,PK19.q));return {R,chosen}}
function lim19(){return PK19.lim||(IS_PH19()?10:30)}
function letter19(n){const ch=String(n||'').trim().charAt(0).toUpperCase();return /[A-Z]/.test(ch)?ch:'#'}
function grid19(c){const {R,chosen}=list19(c);const L=lim19();const show=R.slice(0,L);const az=PK18.sort==='az'&&!PK19.q;let last='';
  const cards=show.map(x=>{let h='';if(az){const l=letter19(x.p.name);if(l!==last){last=l;h+='<h4 class="az19-h" id="az19-'+l+'">'+l+'</h4>'}}return h+card18(x,chosen.has(norm(x.p.name)))}).join('');
  let empty='';if(!R.length){if(PK19.q){const other=PROSPECTS.filter(p=>qMatch19(p,PK19.q)&&!isAgency18(p)&&!campSecs(c).includes(p.sector));const secs=[...new Set(other.map(p=>p.sector))];
      empty='<div class="pk19-empty">'+ico('search')+'<b>No brand called “'+esc(PK19.q)+'” in the sectors you are looking in.</b>'+(secs.length?'<span>'+other.length+' match'+(other.length===1?'es':'es')+' in '+secs.map(k=>'<button class="link" onclick="mkToggle19(\''+k+'\')">'+esc(secLabel(k))+'</button>').join(', ')+'. Tap to look there too.</span>':'<span>Try another spelling, or add it yourself.</span><button class="btn btn-line btn-sm" onclick="openAccountForm()">'+ico('plus')+'Add a brand you know</button>')+'</div>'}
    else if(PK19.geo&&PK19.geo!=='uk')empty='<div class="pk19-empty geo">'+ico('target')+'<b>No brands in '+esc(GEO19_L[PK19.geo])+' on your list yet.</b><span>Nora can look for brands headquartered there that fit your sectors and the kind of brand you want.</span><button class="btn btn-primary" id="geoFind" onclick="findGeo19(\''+PK19.geo+'\')">'+ico('radar')+'Find brands in '+esc(GEO19_L[PK19.geo])+'</button></div>';
    else empty='<div class="pk19-empty">'+ico('layers')+'<b>Nothing matches those filters.</b><span>Widen where you look, or the kind of brand.</span></div>'}
  return '<div class="pb-g'+(az?' az19':'')+'">'+cards+'</div>'+empty+(R.length>L?'<div class="pk19-more" id="pk19More"><button class="btn btn-line" onclick="more19()">Show '+Math.min(R.length-L,IS_PH19()?10:30)+' more<span class="muted"> · '+(R.length-L)+' left</span></button></div>':'')}
function more19(){PK19.lim=lim19()+(IS_PH19()?10:30);const el=$('#pk19L');if(el){el.innerHTML=grid19(curCamp());watch19()}}
let IO19=null;function watch19(){try{IO19&&IO19.disconnect();const m=$('#pk19More');if(!m||!('IntersectionObserver' in window))return;IO19=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){IO19.disconnect();setTimeout(more19,60)}},{rootMargin:'600px 0px'});IO19.observe(m)}catch(e){}}
let QT19=0;function q19(v){clearTimeout(QT19);QT19=setTimeout(()=>{PK19.q=String(v||'').trim();PK19.lim=0;const el=$('#pk19L');const c=curCamp();if(el&&c){el.innerHTML=grid19(c);watch19();const n=$('#pk19N');if(n){const k=list19(c).R.length;n.textContent=k+' brand'+(k===1?'':'s')}const x=$('#pk19X');if(x)x.hidden=!PK19.q}},180)}
function qClear19(){const i=$('#pkQ');if(i){i.value='';i.focus()}q19('')}
function azJump19(l){const c=curCamp();const {R}=list19(c);const i=R.findIndex(x=>letter19(x.p.name)===l);if(i<0)return;if(i>=lim19()){PK19.lim=i+(IS_PH19()?10:30);const el=$('#pk19L');if(el){el.innerHTML=grid19(c);watch19()}}
  setTimeout(()=>{const h=$('#az19-'+l);h&&h.scrollIntoView({behavior:'smooth',block:'start'})},40)}
function sort19(k){PK18.sort=k;PK19.lim=0;go('prospects','brands',true)}
brands18=function(c){const {all,seen,chosen}=pool18(c);const {R}=list19(c);const left=all.length-seen.length;const unadded=seen.filter(x=>!chosen.has(norm(x.p.name))).length;const t=typesOn19();
  const az=PK18.sort==='az';const letters=az?[...new Set(R.map(x=>letter19(x.p.name)))]:[];
  setTimeout(()=>{watch19();document.querySelectorAll('.mk19-c').forEach(r=>{const on=r.querySelector('button.on:not(:first-child)')||r.querySelector('button.on');if(on&&on.offsetLeft+on.offsetWidth>r.scrollLeft+r.clientWidth-20)r.scrollLeft=on.offsetLeft-16})},50);
  return (PK18.fresh?'<div class="pk-fresh">'+agentFace('prospects',30,{badge:false})+'<span class="grow"><b>Nora found '+PK18.fresh+' brand'+(PK18.fresh===1?'':'s')+' that fit.</b> Sorted by fit. Add the best in one go, or go through them.</span><button class="icon-btn" onclick="PK18.fresh=0;this.parentNode.remove()" aria-label="Dismiss">'+ico('x')+'</button></div>':'')+
    '<div class="pk-bar pk20-bar"><div class="seg18 seg20" role="tablist">'+[['fit','Best fit'],['pitch','Likely to pitch'],['news','Latest news'],['az','All brands A to Z']].map(o=>'<button role="tab" aria-selected="'+(PK18.sort===o[0])+'" class="'+(PK18.sort===o[0]?'on':'')+'" onclick="sort19(\''+o[0]+'\')">'+o[1]+'</button>').join('')+'</div>'+
    '<label class="pk19-q">'+ico('search')+'<input id="pkQ" type="search" placeholder="Search brands" autocomplete="off" value="'+esc(PK19.q)+'" oninput="q19(this.value)" aria-label="Search brands"><button id="pk19X" class="icon-btn" aria-label="Clear search" onclick="qClear19()"'+(PK19.q?'':' hidden')+'>'+ico('x')+'</button></label>'+
    '<span class="grow muted small" id="pk19N">'+R.length+' brand'+(R.length===1?'':'s')+'</span>'+
    (unadded&&!az?'<div class="pk-addn"><label for="pkN">Add the top</label><select id="pkN" class="inp sm" onchange="PK18.n=+this.value">'+[5,10,15,20,25,30,50].map(n=>'<option'+(PK18.n===n?' selected':'')+'>'+n+'</option>').join('')+'</select><button class="btn btn-line btn-sm" onclick="addTop18()">'+ico('plus')+'Add</button></div>':'')+
    '<button class="btn btn-primary btn-sm pk20-find" onclick="findNow()">'+ico('radar')+'Find more prospects</button></div>'+
    (t&&!az?'<p class="pk20-ty">'+ico('grid')+'<span>Best fit shows <b>'+esc(typeWords19(t))+'</b>, from your agency profile.</span><button class="link" onclick="sort19(\'az\')">See every brand</button></p>':'')+
    (az&&letters.length>3?'<div class="az19-bar" aria-label="Jump to a letter">'+letters.map(l=>'<button onclick="azJump19(\''+l+'\')">'+l+'</button>').join('')+'</div>':'')+
    '<div id="pk19L">'+grid19(c)+'</div>'+
    (left>0&&!az?'<div class="pk-more"><span class="muted small">'+left+' more brand'+(left===1?'':'s')+' fit your profile.</span><button class="btn btn-line btn-sm" onclick="findNow()">'+ico('radar')+'Find more prospects</button></div>':'')};
/* add the top N honours the filters too (pool18 does the filtering) */

/* ── a cover on every card: the brand's own picture when it has one, a picture of its world when it does not ── */
const ART19={
  retail:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><circle cx="262" cy="34" r="22" fill="'+c+'" opacity=".9"/><rect x="40" y="58" width="150" height="82" rx="4" fill="#fff" opacity=".92"/><path d="M34 58h162l-10-24H44z" fill="'+b+'"/><path d="M34 58h27l-6-24H44zm54 0h27l-3-24H91zm54 0h27l1-24h-24z" fill="#fff" opacity=".55"/><rect x="58" y="80" width="46" height="60" rx="3" fill="'+b+'" opacity=".25"/><rect x="116" y="80" width="56" height="34" rx="3" fill="'+c+'" opacity=".5"/><rect x="212" y="88" width="30" height="40" rx="5" fill="'+b+'"/><path d="M218 88a9 9 0 0 1 18 0" stroke="'+b+'" stroke-width="3" fill="none"/><rect x="252" y="98" width="26" height="30" rx="5" fill="#fff" opacity=".85"/>',
  fmcg:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><path d="M0 112h320v28H0z" fill="'+b+'" opacity=".25"/><rect x="60" y="44" width="30" height="70" rx="10" fill="'+b+'"/><rect x="68" y="30" width="14" height="18" rx="3" fill="'+b+'"/><rect x="60" y="70" width="30" height="20" fill="#fff" opacity=".75"/><rect x="104" y="66" width="40" height="48" rx="6" fill="'+c+'"/><rect x="104" y="58" width="40" height="10" rx="3" fill="#fff" opacity=".8"/><circle cx="182" cy="96" r="18" fill="#fff" opacity=".9"/><circle cx="182" cy="96" r="10" fill="'+c+'"/><rect x="214" y="52" width="46" height="62" rx="4" fill="#fff" opacity=".92"/><rect x="222" y="62" width="30" height="18" rx="3" fill="'+b+'" opacity=".7"/><circle cx="276" cy="40" r="16" fill="'+c+'" opacity=".6"/>',
  finance:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><path d="M20 118l52-30 40 14 54-46 44 22 50-40 40 12" stroke="'+b+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 118l52-30 40 14 54-46 44 22 50-40 40 12V140H20z" fill="'+b+'" opacity=".14"/><g fill="'+c+'"><ellipse cx="236" cy="112" rx="26" ry="8"/><rect x="210" y="96" width="52" height="16"/><ellipse cx="236" cy="96" rx="26" ry="8" fill="#fff" opacity=".9"/><ellipse cx="236" cy="96" rx="14" ry="4" fill="'+c+'" opacity=".6"/></g><rect x="36" y="22" width="78" height="46" rx="8" fill="#fff" opacity=".92"/><rect x="46" y="32" width="18" height="12" rx="2" fill="'+c+'"/><rect x="46" y="52" width="56" height="5" rx="2" fill="'+b+'" opacity=".5"/>',
  travel:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><circle cx="238" cy="52" r="26" fill="'+c+'"/><path d="M0 112c50-26 96-30 150-12s104 10 170-14v54H0z" fill="'+b+'" opacity=".55"/><path d="M0 126c60-14 120-12 180 0s96 6 140-4v18H0z" fill="'+b+'"/><path d="M58 52l58-8 26-18 8 3-14 17 30-2 10-8h6l-4 12 4 12h-6l-10-8-30-2 14 17-8 3-26-18-58-8z" fill="#fff" opacity=".95" transform="rotate(-8 120 52)"/><path d="M30 66h40M44 76h30" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>',
  health:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><circle cx="160" cy="76" r="50" fill="#fff" opacity=".9"/><path d="M148 46h24v18h18v24h-18v18h-24V88h-18V64h18z" fill="'+b+'"/><path d="M40 112c18-40 50-52 72-44-8 30-36 48-72 44z" fill="'+c+'"/><path d="M40 112c22-18 42-30 64-40" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7"/><path d="M216 62c16-30 46-36 64-28-6 26-32 40-64 28z" fill="'+c+'" opacity=".7"/><circle cx="268" cy="108" r="12" fill="'+b+'" opacity=".35"/><circle cx="58" cy="34" r="8" fill="'+b+'" opacity=".3"/>',
  tech:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><g stroke="'+b+'" stroke-width="1" opacity=".18">'+[0,1,2,3,4,5,6,7,8,9,10].map(i=>'<path d="M'+(i*32)+' 0v140"/>').join('')+[0,1,2,3,4].map(i=>'<path d="M0 '+(i*32+6)+'h320"/>').join('')+'</g><rect x="70" y="30" width="140" height="88" rx="10" fill="#fff" opacity=".95"/><rect x="70" y="30" width="140" height="16" rx="8" fill="'+b+'"/><circle cx="82" cy="38" r="3" fill="#fff"/><circle cx="92" cy="38" r="3" fill="#fff" opacity=".7"/><rect x="84" y="58" width="52" height="8" rx="3" fill="'+c+'"/><rect x="84" y="74" width="100" height="6" rx="3" fill="'+b+'" opacity=".3"/><rect x="84" y="88" width="80" height="6" rx="3" fill="'+b+'" opacity=".3"/><rect x="226" y="52" width="40" height="72" rx="8" fill="'+b+'"/><rect x="231" y="60" width="30" height="50" rx="3" fill="'+c+'" opacity=".85"/>',
  auto:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><rect y="112" width="320" height="28" fill="'+b+'" opacity=".55"/><path d="M0 125h320" stroke="#fff" stroke-width="3" stroke-dasharray="22 16" opacity=".8"/><path d="M72 102l18-30c4-7 10-10 18-10h76c8 0 14 3 19 9l24 31h20c8 0 13 5 13 12v4H52v-6c0-6 4-10 10-10z" fill="'+c+'"/><path d="M98 76h36v24H88zm46 0h38l20 24h-58z" fill="#fff" opacity=".85"/><circle cx="104" cy="114" r="14" fill="'+b+'"/><circle cx="104" cy="114" r="6" fill="#fff"/><circle cx="222" cy="114" r="14" fill="'+b+'"/><circle cx="222" cy="114" r="6" fill="#fff"/><circle cx="276" cy="36" r="16" fill="#fff" opacity=".7"/>',
  charity:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><path d="M160 112s-46-26-46-56c0-16 12-26 25-26 9 0 16 5 21 12 5-7 12-12 21-12 13 0 25 10 25 26 0 30-46 56-46 56z" fill="'+c+'"/><path d="M60 128c10-22 26-34 44-34 12 0 22 6 28 14H60z" fill="'+b+'" opacity=".55"/><path d="M260 128c-10-22-26-34-44-34-12 0-22 6-28 14h72z" fill="'+b+'" opacity=".55"/><circle cx="92" cy="70" r="12" fill="'+b+'" opacity=".55"/><circle cx="228" cy="70" r="12" fill="'+b+'" opacity=".55"/><circle cx="40" cy="30" r="6" fill="#fff" opacity=".8"/><circle cx="288" cy="40" r="9" fill="#fff" opacity=".7"/>',
  b2b:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><rect x="40" y="50" width="56" height="90" fill="'+b+'"/><rect x="104" y="24" width="64" height="116" fill="'+b+'" opacity=".8"/><rect x="176" y="62" width="48" height="78" fill="'+c+'"/><path d="M232 140V86l22-14v14l22-14v14l22-14v68z" fill="'+b+'" opacity=".55"/><g fill="#fff" opacity=".75">'+[0,1,2,3].map(r=>[0,1,2].map(k=>'<rect x="'+(112+k*18)+'" y="'+(36+r*22)+'" width="10" height="12"/>').join('')).join('')+[0,1,2].map(r=>'<rect x="50" y="'+(62+r*22)+'" width="36" height="8"/>').join('')+'</g><rect x="268" y="40" width="8" height="40" fill="'+b+'" opacity=".55"/>',
  media:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><path d="M60 0l40 140H20zM260 0l40 140h-80z" fill="#fff" opacity=".16"/><rect x="90" y="30" width="140" height="80" rx="10" fill="'+b+'"/><path d="M148 52v36l30-18z" fill="#fff"/><rect x="90" y="116" width="140" height="6" rx="3" fill="'+b+'" opacity=".3"/><rect x="90" y="116" width="60" height="6" rx="3" fill="'+c+'"/><circle cx="44" cy="40" r="16" fill="'+c+'" opacity=".8"/><path d="M38 40h12M44 34v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="276" cy="96" r="14" fill="'+c+'" opacity=".6"/>'
};
Object.assign(ART19,{
  dining:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><circle cx="160" cy="80" r="46" fill="#fff" opacity=".95"/><circle cx="160" cy="80" r="32" fill="'+c+'" opacity=".35"/><path d="M142 78c4-12 32-12 36 0" stroke="'+b+'" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="150" cy="86" r="5" fill="'+c+'"/><circle cx="166" cy="90" r="4" fill="'+b+'" opacity=".6"/><path d="M90 42v76M82 42v22c0 8 16 8 16 0V42" stroke="'+b+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M230 118V42c12 6 14 22 10 36h-10" stroke="'+b+'" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="276" cy="30" r="12" fill="'+c+'" opacity=".6"/>',
  hotel:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><circle cx="262" cy="36" r="18" fill="'+c+'"/><rect x="70" y="24" width="120" height="116" fill="'+b+'"/><g fill="#fff" opacity=".8">'+[0,1,2,3].map(r=>[0,1,2,3].map(k=>'<rect x="'+(82+k*26)+'" y="'+(36+r*22)+'" width="14" height="12" rx="2"/>').join('')).join('')+'</g><rect x="114" y="116" width="32" height="24" fill="'+c+'"/><path d="M200 140v-30h70a20 20 0 0 1 20 20v10" fill="#fff" opacity=".9"/><rect x="206" y="98" width="26" height="14" rx="6" fill="'+c+'" opacity=".7"/><path d="M0 140h320" stroke="'+b+'" stroke-width="6"/>',
  fashion:(a,b,c)=>'<rect width="320" height="140" fill="'+a+'"/><path d="M40 30h240" stroke="'+b+'" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke="'+b+'" stroke-width="3"><path d="M96 30v10l-26 16h52L96 40"/><path d="M176 30v10l-26 16h52l-26-16"/><path d="M252 30v10l-24 16h48l-24-16"/></g><path d="M74 56h44l8 70H66z" fill="'+c+'"/><path d="M154 56h44l-4 34 10 36h-56l10-36z" fill="#fff" opacity=".92"/><path d="M232 56h40v70h-40z" fill="'+b+'" opacity=".75"/><path d="M232 56l20 14 20-14" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>'
});
function artKey19(p){const s=String(p.sub||'').toLowerCase();
  if(/restaurant|dining|pub|bar\b|brewery|cafe|café|coffee|food to go|bakery|pizza|burger|chicken|takeaway/.test(s))return 'dining';
  if(/hotel|resort|holiday park|accommodation|hostel/.test(s))return 'hotel';
  if(/fashion|clothing|footwear|apparel|lingerie|jewell|beauty|cosmetic/.test(s))return /beauty|cosmetic/.test(s)?'health':'fashion';
  if(/bank|building society|insurance|pension|wealth|investment|lend|credit|mortgage/.test(s))return 'finance';
  return ART19[p.sector]?p.sector:'b2b'}
function art19(p){const h=hue(p.name);const k=artKey19(p);const flip=hsh(p.name)%2===1;const a='hsl('+h+' 70% 93%)',b='hsl('+((h+200)%360)+' 45% 34%)',c='hsl('+((h+30)%360)+' 78% 60%)';
  return '<svg class="pb-art" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g'+(flip?' transform="translate(320 0) scale(-1 1)"':'')+'>'+ART19[k](a,b,c)+'</g></svg>'}
function covFail19(i){if(!i.dataset.shot&&i.dataset.d){i.dataset.shot=1;i.src=shotSrc18(i.dataset.d,720,420);return}i.remove()}
covErr18=covFail19;
cover18=function(p){const d=DOMAINS[p.name]||p.domain||'';
  const img=d?'<img src="'+coverSrc18(d)+'" data-d="'+esc(d)+'" alt="" loading="lazy" decoding="async" fetchpriority="low" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="covFail19(this)">':'';
  return '<div class="pb-cov pb-cov20" style="--h:'+hue(p.name)+'">'+art19(p)+img+'<span class="pb-lg">'+logo(p.name,46)+'</span></div>'};

/* ── phones: no drifting blurred background, which is heavy for iPhone Safari ── */
(function(){const f=bgfx18;bgfx18=function(){if(IS_PH19()){const d=$('#bgfx18');if(d)d.remove();return}return f.apply(this,arguments)}})();
try{if(IS_PH19()){const d=document.getElementById('bgfx18');d&&d.remove()}}catch(e){}

/* ── finding brands outside the UK ── */
async function findGeo19(g){const L=GEO19_L[g]||'there';const c=curCamp();if(!c)return;
  if(DEMO_MODE||!(typeof isLive==='function'&&isLive())){toast('In your own workspace Nora searches '+L+' for brands that fit.');return}
  const b=$('#geoFind');if(b){b.disabled=true;b.innerHTML='<span class="spin"></span>Nora is looking in '+esc(L)}
  const P=S.setup.profile||{};
  try{const j=await api('discover',{method:'POST',body:{sectors:campSecs(c),size:types19(),geo:g,problems:(P.problems||[]).map(k=>(L_PROBLEMS[k]||{label:k}).label),exclude:PROSPECTS.map(p=>p.name).concat(S.accounts.map(a=>a.name))}});
    const add=(j.companies||[]).filter(co=>!PROSPECTS.some(p=>norm(p.name)===norm(co.name)));
    add.forEach(co=>{const country=co.country||'';PROSPECTS.push({name:co.name,sector:co.sector,sub:co.sub,city:co.city?co.city+(country?', '+country:''):country,region:'any',size:co.size,nt:'none',nd:'',news:'',src:'',pub:'',all:[],domain:co.domain,found:today(),geo:g,country});DOMAINS[co.name]=co.domain});
    S.foundPros=(S.foundPros||[]).concat(add.map(co=>Object.assign({},co,{geo:g,found:today()}))).slice(-400);c.reveal=(c.reveal||24)+add.length;save();
    toast(add.length?'Nora found '+add.length+' brand'+(add.length===1?'':'s')+' in '+L:'Nothing new fits in '+L+' right now.');PK19.lim=0;go('prospects','brands',true)}
  catch(e){toast(e.message||'Nora could not search just now');if(b){b.disabled=false;b.innerHTML=ico('radar')+'Find brands in '+esc(L)}}}
/* brands found abroad keep their geography on every visit */
setTimeout(()=>{try{(S.foundPros||[]).forEach(co=>{if(!co.geo||co.geo==='uk')return;const p=PROSPECTS.find(x=>norm(x.name)===norm(co.name));if(p){p.geo=co.geo;p.country=co.country||'';if(co.country&&!/,/.test(p.city||''))p.city=(co.city?co.city+', ':'')+co.country}})}catch(e){}},0);
