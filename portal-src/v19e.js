
/* ═══════════ v19e: what you do best, grouped and fuller; the agency directory ═══════════ */

/* ── 1. disciplines: more of them, in groups ── */
const DISC_NEW19={
  cx:{l:'Customer experience and service design',cap:'customer experience and service design',asset:'a customer journey friction map',buyers:['cmo','ecom'],titles:['Chief Customer Officer','Head of Customer Experience','Head of CX','Head of Digital'],as:'ux'},
  naming:{l:'Naming and verbal identity',cap:'naming and verbal identity',asset:'a verbal identity read',buyers:['brand','cmo'],titles:['Head of Brand','Brand Director','Marketing Director','Chief Marketing Officer'],as:'brand'},
  copy:{l:'Copywriting and tone of voice',cap:'copywriting and tone of voice',asset:'a tone of voice rewrite',buyers:['brand','comms'],titles:['Head of Brand','Head of Content','Brand Manager','Head of Marketing'],as:'content'},
  photo:{l:'Photography and art direction',cap:'photography and art direction',asset:'a visual style read',buyers:['brand','ecom'],titles:['Head of Brand','Creative Director','Head of Ecommerce','Brand Director'],as:'content'},
  cgi:{l:'CGI, 3D and motion',cap:'CGI, 3D and motion design',asset:'a motion concept',buyers:['brand','ecom'],titles:['Head of Brand','Creative Director','Head of Content','Head of Ecommerce'],as:'video'},
  paidsocial:{l:'Paid social',cap:'paid social',asset:'a paid social creative audit',buyers:['growth','ecom'],titles:['Head of Paid Social','Head of Performance Marketing','Head of Growth','Head of Digital Marketing'],as:'performance'},
  programmatic:{l:'Programmatic and digital media',cap:'programmatic and digital media',asset:'a digital media waste check',buyers:['growth','cmo'],titles:['Head of Media','Head of Digital Marketing','Head of Performance Marketing','Marketing Director'],as:'media'},
  ooh:{l:'Out of home',cap:'out of home advertising',asset:'an out of home site map',buyers:['cmo','brand'],titles:['Head of Media','Marketing Director','Brand Director','Chief Marketing Officer'],as:'media'},
  audio:{l:'Audio, radio and podcasts',cap:'audio, radio and podcast advertising',asset:'an audio idea',buyers:['cmo','brand'],titles:['Head of Media','Brand Director','Marketing Director','Head of Content'],as:'media'},
  retailmedia:{l:'Retail media',cap:'retail media',asset:'a retail media read',buyers:['ecom','growth'],titles:['Head of Ecommerce','Head of Retail Media','Head of Performance Marketing','Category Director'],as:'performance'},
  affiliate:{l:'Affiliates and partnerships marketing',cap:'affiliate and partnership marketing',asset:'an affiliate gap check',buyers:['ecom','growth'],titles:['Head of Affiliates','Head of Partnerships','Head of Ecommerce','Head of Growth'],as:'performance'},
  reputation:{l:'Crisis and reputation',cap:'crisis and reputation management',asset:'a reputation snapshot',buyers:['comms','founder'],titles:['Communications Director','Head of Corporate Affairs','Chief Communications Officer','Head of PR'],as:'pr'},
  publicaffairs:{l:'Public affairs and policy',cap:'public affairs and policy',asset:'a policy landscape note',buyers:['comms','founder'],titles:['Head of Public Affairs','Head of Corporate Affairs','Communications Director','Chief Executive'],as:'pr'},
  marketplaces:{l:'Amazon and marketplaces',cap:'Amazon and marketplace growth',asset:'a marketplace listing audit',buyers:['ecom','growth'],titles:['Head of Ecommerce','Head of Marketplaces','Head of Digital','Head of Growth'],as:'digital'},
  fundraising:{l:'Fundraising and charity marketing',cap:'fundraising and supporter marketing',asset:'a supporter journey check',buyers:['cmo','growth'],titles:['Director of Fundraising','Head of Supporter Engagement','Head of Individual Giving','Marketing Director'],as:'crm'},
  gaming:{l:'Gaming and esports',cap:'gaming and esports marketing',asset:'a gaming audience read',buyers:['brand','cmo'],titles:['Head of Partnerships','Brand Director','Head of Sponsorship','Head of Marketing'],as:'sponsorship'},
  direct:{l:'Direct mail and print',cap:'direct mail and print',asset:'a direct mail idea',buyers:['growth','cmo'],titles:['Head of CRM','Head of Customer Marketing','Marketing Director','Head of Acquisition'],as:'crm'},
  localisation:{l:'Localisation and international',cap:'localisation and international marketing',asset:'a market entry read',buyers:['cmo','growth'],titles:['Head of International Marketing','Chief Marketing Officer','Head of Growth','Marketing Director'],as:'content'}};
Object.entries(DISC_NEW19).forEach(([k,v])=>{if(!DISC[k])DISC[k]=v;
  try{(TOOLS||[]).forEach(t=>{if(t.d&&t.d.includes(v.as)&&!t.d.includes(k))t.d.push(k)})}catch(e){}
  try{(typeof PLAYBOOKS13!=='undefined'?PLAYBOOKS13:[]).forEach(b=>{if(b.d&&b.d.includes(v.as)&&!b.d.includes(k))b.d.push(k)})}catch(e){}});
const DISC_G19=[
  ['Strategy and insight',['brand','naming','research','data','effectiveness','cx']],
  ['Creative, design and content',['creative','design','packaging','copy','content','video','photo','cgi']],
  ['Media and performance',['media','performance','seo','paidsocial','programmatic','ooh','audio','retailmedia','affiliate']],
  ['PR, social and experience',['pr','social','influencer','experiential','sponsorship','reputation','publicaffairs','employer']],
  ['Digital, data and technology',['digital','ux','crm','martech','ai','marketplaces']],
  ['Specialist and integrated',['b2b','health','purpose','fundraising','gaming','direct','localisation','full']]];
(function(){const seen=new Set(DISC_G19.flatMap(g=>g[1]));const rest=Object.keys(DISC).filter(k=>!seen.has(k));if(rest.length)DISC_G19[DISC_G19.length-1][1].push(...rest)})();
(function(){const f=VIEWS.agency;VIEWS.agency=function(tab){let h=String(f.apply(this,arguments));if(h.indexOf('data-step="want"')<0)return h;
  const i=h.indexOf("wantPick('discs'");if(i<0)return h;const a=h.lastIndexOf('<div class="chips">',i);const j=h.lastIndexOf("wantPick('discs'");const b=h.indexOf('</div>',j);if(a<0||b<0)return h;
  const P=S.setup.profile;const D=P.discs||[];
  const grp='<div class="pgroups dg19">'+DISC_G19.map(([gl,ks])=>'<div class="pgrp"><small>'+esc(gl)+'</small><div class="chips">'+ks.filter(k=>DISC[k]).map(k=>{const o=D.includes(k);return '<button class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="wantPick(\'discs\',\''+k+'\',3)"><span class="ck">'+(o?(D.indexOf(k)+1):'')+'</span>'+esc(DISC[k].l)+'</button>'}).join('')+'</div></div>').join('')+'</div>';
  h=h.slice(0,a)+grp+h.slice(b+6);
  return h.replace(/What do you do best\? Up to three/,'What do you do best? <span class="muted">Up to three, strongest first · '+D.length+' chosen</span>')}})();

/* ── 2. the agency directory: every agency in the pitch intelligence data, and who they work for ── */
const AD19={geo:'',q:'',sort:'clients',lim:0};
function adGeo19(r){const p=PROSPECTS.find(x=>x.intel===r)||PROSPECTS.find(x=>norm(x.name)===norm(r.adv));if(p)return geo19(p);const g=geoOfCountry19(r.country);if(g)return g;return /\(sample\)/i.test(r.adv)?'uk':'unk'}
function adData19(){const M=new Map();const A=mkAllowed19();
  (INTEL.rows||[]).forEach(r=>{const ag=String(r.agency||'').trim();if(!ag||/^(in.?house|none|n\/a|unknown)$/i.test(ag))return;const g=adGeo19(r);if(A&&!A.includes(g))return;
    const k=norm(ag);let o=M.get(k);if(!o){o={k,name:ag,holding:'',group:'',network:'',clients:[]};M.set(k,o)}
    o.holding=o.holding||r.holding||'';o.group=o.group||r.group||'';o.network=o.network||r.network||'';o.clients.push({r,g})});
  return [...M.values()]}
function adStats19(o,geo){const C=geo?o.clients.filter(c=>c.g===geo):o.clients;const spend=C.reduce((a,c)=>a+(+c.r.s26||0),0);
  const risk=C.filter(c=>c.r.prob==='high'||c.r.prob==='review').length;const yr=new Date().getFullYear();const wins=C.filter(c=>c.r.last&&+String(c.r.last).slice(0,4)>=yr-1&&!/retain/i.test(c.r.move||''));
  const geos=[...new Set(o.clients.map(c=>c.g))];return {C,spend,risk,wins,geos}}
function money19(m){if(!m)return '';return '$'+(m>=100?Math.round(m):m>=10?Math.round(m):m.toFixed(1))+'m'}
function adList19(){const D=adData19();let L=D.map(o=>Object.assign({o},adStats19(o,AD19.geo))).filter(x=>x.C.length);
  if(AD19.q){const q=norm(AD19.q);L=L.filter(x=>norm(x.o.name).includes(q)||norm(x.o.holding+' '+x.o.group+' '+x.o.network).includes(q)||x.C.some(c=>norm(c.r.adv).includes(q)))}
  const by={clients:(a,b)=>b.C.length-a.C.length||b.spend-a.spend,spend:(a,b)=>b.spend-a.spend,risk:(a,b)=>b.risk-a.risk||b.C.length-a.C.length,az:(a,b)=>a.o.name.localeCompare(b.o.name,'en',{sensitivity:'base'})};
  return L.sort(by[AD19.sort]||by.clients)}
function adTile19(x,i){const o=x.o;const h=hue(o.name);const q="'"+esc(o.k).replace(/'/g,"\\'")+"'";
  const logos=x.C.slice().sort((a,b)=>(+b.r.s26||0)-(+a.r.s26||0)).slice(0,6);
  return '<button class="ad19-c" style="--h:'+h+';--i:'+(i%12)+'" onclick="adOpen19('+q+')">'+
    '<div class="ad19-cov"><span class="ad19-mono">'+esc(initials(o.name.replace(/\(sample\)/i,'')))+'</span>'+(o.holding||o.group?'<em>'+esc(o.holding||o.group)+'</em>':'')+'</div>'+
    '<div class="ad19-b"><b>'+esc(o.name)+'</b><small>'+esc([o.network,o.group&&o.group!==o.holding?o.group:''].filter(Boolean).join(' · ')||'Media agency')+'</small>'+
    '<div class="ad19-st"><span><i>'+x.C.length+'</i>client'+(x.C.length===1?'':'s')+'</span>'+(x.spend?'<span><i>'+money19(x.spend)+'</i>media spend</span>':'')+(x.risk?'<span class="risk"><i>'+x.risk+'</i>likely to pitch</span>':'')+'</div>'+
    '<div class="ad19-lg">'+logos.map(c=>'<span data-tip="'+esc(c.r.adv)+'">'+logo(c.r.adv,30)+'</span>').join('')+(x.C.length>6?'<span class="more">+'+(x.C.length-6)+'</span>':'')+'</div>'+
    '<div class="ad19-cl">'+x.C.slice(0,4).map(c=>esc(c.r.adv)).join(', ')+(x.C.length>4?' and '+(x.C.length-4)+' more':'')+'</div>'+
    (x.wins.length?'<p class="ad19-w">'+ico('trophy')+'Won '+esc(x.wins.slice(0,2).map(c=>c.r.adv).join(' and '))+(x.wins.length>2?' and more':'')+' recently</p>':'')+'</div></button>'}
function adOpen19(k){const o=adData19().find(x=>x.k===k);if(!o)return;const x=adStats19(o,'');const rows=x.C.slice().sort((a,b)=>(+b.r.s26||0)-(+a.r.s26||0));
  const lv=p=>p==='high'?['high','High']:p==='review'?['high','In review']:p==='moderate'?['med','Moderate']:['low',p?'Low':'Not known'];
  const html='<div class="bf ad19-f"><div class="ad19-fh" style="--h:'+hue(o.name)+'"><button class="icon-btn bf-x" onclick="closeOverlays()" aria-label="Close">'+ico('x')+'</button><span class="ad19-mono big">'+esc(initials(o.name.replace(/\(sample\)/i,'')))+'</span><div><small>Agency directory</small><h2>'+esc(o.name)+'</h2><p>'+esc([o.network,o.group,o.holding].filter(Boolean).join(' · ')||'Media agency')+'</p></div></div>'+
    '<div class="ad19-fs"><span><b>'+x.C.length+'</b>client'+(x.C.length===1?'':'s')+'</span>'+(x.spend?'<span><b>'+money19(x.spend)+'</b>media spend they handle</span>':'')+'<span><b>'+x.risk+'</b>likely to pitch</span><span><b>'+x.geos.filter(g=>g!=='unk').map(g=>GEO19_L[g]||g).join(', ')+'</b>markets</span></div>'+
    '<h3 class="ad19-h3">'+ico('people')+'Their clients</h3><div class="ad19-t">'+rows.map(c=>{const r=c.r;const l=lv(r.prob);const p=PROSPECTS.find(q=>q.intel===r);const yrs=r.last?Math.max(0,Math.floor(daysAgo(r.last)/365)):null;
      return '<div class="ad19-r"'+(p?' role="button" tabindex="0" onclick="openBrand(\''+esc(p.name).replace(/'/g,"\\'")+'\')"':'')+'>'+logo(r.adv,34)+'<div class="grow"><b>'+esc(r.adv)+'</b><small>'+esc([r.cat,r.country||(c.g!=='unk'?GEO19_L[c.g]:''),r.last?(yrs<1?'Won this year':'Since '+String(r.last).slice(0,4)):'',r.move].filter(Boolean).join(' · '))+'</small></div>'+(r.s26?'<span class="ad19-sp">'+money19(+r.s26)+'</span>':'')+'<span class="ad19-pl pl18-'+l[0]+'">'+esc(l[1])+'</span></div>'}).join('')+'</div>'+
    '<p class="small muted" style="margin:16px 0 4px">From '+esc(INTEL_NAME.toLowerCase())+'. Pitch likelihood is the chance each client reviews its agency.</p></div>';
  drawer(html)}
function adGrid19(){const L=adList19();const lim=AD19.lim||(IS_PH19()?10:24);
  if(!L.length)return '<div class="pk19-empty">'+ico('people')+'<b>'+(AD19.q?'No agency or client called “'+esc(AD19.q)+'”.':'No agencies in this market yet.')+'</b><span>Try another market or spelling.</span></div>';
  return '<div class="ad19-g">'+L.slice(0,lim).map(adTile19).join('')+'</div>'+(L.length>lim?'<div class="pk19-more"><button class="btn btn-line" onclick="AD19.lim='+(lim+(IS_PH19()?10:24))+';adRedraw19()">Show more<span class="muted"> · '+(L.length-lim)+' left</span></button></div>':'')}
function adRedraw19(){const el=$('#ad19L');if(el)el.innerHTML=adGrid19();const n=$('#ad19N');if(n){const k=adList19().length;n.textContent=k+' agenc'+(k===1?'y':'ies')}}
let ADT19=0;function adQ19(v){clearTimeout(ADT19);ADT19=setTimeout(()=>{AD19.q=String(v||'').trim();AD19.lim=0;adRedraw19()},180)}
function adGeo19Set(g){AD19.geo=AD19.geo===g?'':g;AD19.lim=0;go('insights','agencies',true)}
function insTabs19(on){return '<div class="seg18 ins19-tabs" role="tablist"><button role="tab" aria-selected="'+(on!=='agencies')+'" class="'+(on!=='agencies'?'on':'')+'" onclick="go(\'insights\')">'+ico('bulb')+'Insights &amp; Signals</button><button role="tab" aria-selected="'+(on==='agencies')+'" class="'+(on==='agencies'?'on':'')+'" onclick="go(\'insights\',\'agencies\')">'+ico('people')+'Agency directory</button></div>'}
function agencyDir19(){
  if(!(typeof intelOn==='function'&&intelOn()))return secHead('insights','Agency <span class="serif">directory.</span>')+insTabs19('agencies')+
    '<div class="ad19-lock">'+ico('lock')+'<div><b>The agency directory runs on pitch intelligence.</b><p>Every media agency, the brands they hold, how long they have held them and which clients are likely to pitch. Ask Scope &amp; Lens to switch it on for your agency.</p></div></div>';
  const D=adData19();const gc={};D.forEach(o=>new Set(o.clients.map(c=>c.g)).forEach(g=>gc[g]=(gc[g]||0)+1));if(AD19.geo&&!mkOK19(AD19.geo))AD19.geo='';
  const geos=GEO19.filter(([k])=>mkOK19(k)&&(k!=='row'||gc[k]));const L=adList19();
  return secHead('insights','Agency <span class="serif">directory.</span>')+insTabs19('agencies')+
    '<p class="ad19-intro">Every agency in the pitch intelligence data and the brands they work for. See who holds the brands you want, who has just won business, and whose clients look ready to move.</p>'+
    '<div class="mk19 mk20"><div class="mk19-r"><span class="mk19-l">'+ico('target')+'Market</span><div class="mk19-c"><button class="'+(!AD19.geo?'on':'')+'" onclick="adGeo19Set(\'\')">Everywhere<i>'+D.length+'</i></button>'+geos.map(([k,l])=>'<button class="'+(AD19.geo===k?'on':'')+'" onclick="adGeo19Set(\''+k+'\')">'+esc(l)+'<i>'+(gc[k]||0)+'</i></button>').join('')+'</div></div></div>'+
    '<div class="pk-bar pk20-bar"><div class="seg18 seg20" role="tablist">'+[['clients','Most clients'],['spend','Biggest spend'],['risk','Clients likely to pitch'],['az','A to Z']].map(o=>'<button class="'+(AD19.sort===o[0]?'on':'')+'" onclick="AD19.sort=\''+o[0]+'\';AD19.lim=0;go(\'insights\',\'agencies\',true)">'+o[1]+'</button>').join('')+'</div>'+
    '<label class="pk19-q">'+ico('search')+'<input type="search" placeholder="Search agencies or clients" value="'+esc(AD19.q)+'" oninput="adQ19(this.value)" aria-label="Search agencies or clients"></label><span class="grow muted small" id="ad19N">'+L.length+' agenc'+(L.length===1?'y':'ies')+'</span></div>'+
    '<div id="ad19L">'+adGrid19()+'</div>'}
(function(){const f=VIEWS.insights;VIEWS.insights=function(a){if(a==='agencies')return agencyDir19().replace(/<p class="sh-p">[\s\S]*?<\/p>/,'');let h=String(f.apply(this,arguments));
  const m=h.match(/<div class="sh"[\s\S]*?<\/div><\/div>/);if(m)h=h.replace(m[0],m[0]+insTabs19(''));else h=insTabs19('')+h;return h}})();
/* the sidebar: Agency directory sits under Insights & Signals */
(function(){const f=navHTML;navHTML=function(){let h=String(f.apply(this,arguments));const on=VIEW==='insights'&&VIEW_ARG==='agencies';
  h=h.replace(/(<button class="sd-i[^"]*" style="[^"]*" data-nav="insights"[\s\S]*?<\/button>|<button class="sd-i[^"]*" data-nav="insights"[\s\S]*?<\/button>)/,m=>(on?m.replace('sd-i on','sd-i'):m)+'<button class="sd-i sd-sub19'+(on?' on':'')+'" onclick="go(\'insights\',\'agencies\')" id="nav-agdir" data-tip="Agency directory">'+ico('people')+'<span class="sd-t"><b>Agency directory</b></span></button>');return h}})();
