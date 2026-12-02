/* ═══════════ v20e: Find Your Prospects, rebuilt for agency campaigns (Josh only) ═══════════
   Agencies are not brands, so the page asks agency questions: what kind of agency, how big, where,
   and above all which ones are showing signs they want help with new business right now.
   Sorts: best fit, recent pitch news (lost or won an account, or a client likely to review), showing signs, A to Z. */
Object.assign(AG_SEC20,{ag_integrated:{label:'Integrated and full service',signals:['new retained clients','a new managing director','growth and new offices']},ag_data:{label:'Data, insight and CRM',signals:['new data or CRM clients','new services or tools','senior hires']}});
(function(){const L={ag_creative:'Creative and advertising',ag_integrated:'Integrated and full service',ag_brand:'Branding and design studios',ag_digital:'Digital, search and performance',ag_social:'Social, content and influencer',ag_pr:'PR and comms',ag_media:'Media planning and buying',ag_data:'Data, insight and CRM',ag_b2b:'B2B and tech marketing',ag_exp:'Experiential and events',ag_health:'Health and pharma comms'};
  Object.keys(L).forEach(k=>{AG_SEC20[k].label=L[k];try{if(L_SECTORS[k])L_SECTORS[k].label=L[k]}catch(e){}});
  Object.assign(AG_SHORT20,{ag_integrated:'integrated',ag_data:'data and CRM'});
  Object.assign(AG_SIZE20,{S:{label:'Small independent, under 50 people',short:'small indie'},M:{label:'Growing independent, 50 to 250 people',short:'growing indie'},L:{label:'Large, or part of a network',short:'large or network'}})})();
try{AG20.reg=0;agReg20()}catch(e){}
/* keep the extra fields from Josh's list on each agency */
(function(){const f=agRec20;agRec20=function(o){const r=f.apply(this,arguments);if(!['S','M','L'].includes(o.size))r.sizeKnown20=false;
  ['news','nd','src','status','notes','cat','mine'].forEach(k=>{if(o[k])r[k==='news'?'news20':k==='nd'?'nd20':k==='src'?'src20':k]=o[k]});
  if(o.sub)r.sub=o.sub;if(o.city)r.city=o.city;
  if(Array.isArray(o.people)&&o.people.length){r.people20=o.people;try{if(!PEOPLE_SEED[r.name])PEOPLE_SEED[r.name]=o.people.map(([n,role])=>({n,r:role?role.charAt(0).toUpperCase()+role.slice(1):'Founder'}))}catch(e){}}
  return r}})();
/* pitch intelligence: which clients each agency holds, and what is happening with them */
function agIntelEv20(){if(AG20._ev&&AG20._evN===((typeof INTEL==='object'&&INTEL.rows)||[]).length)return AG20._ev;const rows=(typeof INTEL==='object'&&INTEL.rows)||[];const m=new Map();
  rows.forEach(r=>{[r.agency,r.media].forEach(a=>{const n=String(a||'').trim();if(!n||AG_JUNK20.test(n))return;const k=norm(n);const L=m.get(k)||[];
    if(r.prob==='review')L.push({k:'risk',pitch:1,text:(r.adv||'A client')+' is reviewing its account',date:''});
    else if(r.prob==='high')L.push({k:'risk',pitch:1,text:(r.adv||'A client')+' is likely to review its account',date:''});
    const d=String(r.last||'').slice(0,7);if(d&&/agency|new|moved|won/i.test(String(r.move||''))&&monthsAgo(d)<=18)L.push({k:'won',pitch:1,text:'Took on '+(r.adv||'a new client')+' after a pitch',date:d});
    m.set(k,L)})});AG20._ev=m;AG20._evN=rows.length;return m}
/* the signals that say an agency wants help with new business now */
const AGS20=[['lost','Lost a client or a pitch','alert'],['risk','A client may review','radar'],['won','Won new business','bolt'],['hire','New leader or new business hire','user'],['change','Launch, rebrand, merger or new office','layers'],['award','Awards, rankings and lists','star'],['intel','In pitch intelligence','target']];
const AGS_PITCH20=['lost','risk','won'];
function agKind20(t){const s=String(t||'');
  if(/\b(lost|loses|losing|parted ways|pitch loss|lost out|exits?|drops?|axed|ends? (its )?relationship|moves? (its )?(account|business) (away|to))\b/i.test(s))return 'lost';
  if(/\b(review|in a pitch|pitching for|shortlisted for the|tender)\b/i.test(s))return 'risk';
  if(/\b(won|wins|winning|appointed (by|as)|hired by|picks|selects|new (retained )?clients?|retained|lands?|secures?|bags?|scoops?|added to roster|account win)\b/i.test(s))return 'won';
  if(/\b(hires?|hired|appoints?|joins|promot|new (md|ceo|managing director|head|new business|chief|director)|named (md|ceo|managing director)|steps? up)\b/i.test(s))return 'hire';
  if(/\b(launch|rebrand|opens?|expan|new office|acquir|merger|merges?|spin.?out|invest|management buyout|mbo|b corp)\b/i.test(s))return 'change';
  if(/\b(award|shortlist|to watch|ranking|ranked|top \d+|winner|named in|finalist|list)\b/i.test(s))return 'award';
  return s?'change':''}
function agSig20(p){if(!p)return [];if(p._sig20&&p._sigAt===AG20._evN)return p._sig20;const out=[];
  if(p.news20){const k=agKind20(p.news20);out.push({k,pitch:AGS_PITCH20.includes(k)?1:0,text:p.news20,date:p.nd20||'',src:p.src20||''})}
  (agIntelEv20().get(norm(p.name))||[]).forEach(e=>out.push(e));
  if((p.clients||[]).length&&!out.some(e=>e.k==='won'||e.k==='risk'))out.push({k:'intel',pitch:0,text:'Holds '+p.clients.length+' advertiser'+(p.clients.length===1?'':'s')+' in pitch intelligence',date:''});
  out.sort((a,b)=>(b.pitch-a.pitch)||String(b.date).localeCompare(String(a.date)));p._sig20=out;p._sigAt=AG20._evN;return out}
const sigName20=k=>(AGS20.find(x=>x[0]===k)||[k,k,'bolt']);
/* fit: what kind of agency, size, signals, location */
agFit20=function(p){if(!p||!(p.agency20||AG_SEC20[p.sector]))return null;const c=curCamp();const secs=campSecs(c);const si=secs.indexOf(p.sector);if(secs.length&&si<0)return null;const P=S.setup.profile||{};
  const parts=[];parts.push({k:'sector',l:'Kind of agency',pts:si<=0?35:28,max:35,t:(si<=0?'Your first choice: ':'One of your choices: ')+secLabel(p.sector)});
  const sz=p.sizeKnown20===false?16:({S:25,M:22,L:8}[p.size]||14);parts.push({k:'size',l:'Size',pts:sz,max:25,t:p.sizeKnown20===false?'Size not confirmed yet':(AG_SIZE20[p.size]||{label:'Size unknown'}).label+(sz>=20?', the size Plato suits best':', a longer sale and more people to convince')});
  const sig=agSig20(p);const pitch=sig.filter(e=>e.pitch).length,other=sig.length-pitch;const sp=Math.min(30,pitch*18+other*9);parts.push({k:'problem',l:'Signs they want help',pts:sp,max:30,t:sig.length?sig.slice(0,2).map(e=>sigName20(e.k)[1]).join(', '):'No signals yet'});
  const loc=!P.region||P.region==='any'?7:P.region===p.region?10:3;parts.push({k:'place',l:'Location',pts:loc,max:10,t:!P.region||P.region==='any'?'You work anywhere in the UK':P.region===p.region?'In your patch':'Outside your patch'});
  const why=[];if(pitch)why.push(['radar','Recent pitch news']);else if(other)why.push(['bolt','Showing signs']);if(sz>=20)why.push(['grid','The right size for Plato']);why.push(['layers',secLabel(p.sector)]);
  return {p,s:Math.min(100,parts.reduce((a,q)=>a+q.pts,0)),why:why.slice(0,3),parts}};
/* the page */
const AGF20={sort:'fit',q:'',sizes:[],sig:[],reg:'',hide:true,lim:0};
function agPool20(c){const secs=campSecs(c);const chosen=new Set(campTargets(c).map(a=>norm(a.name)));
  let R=PROSPECTS.filter(p=>(p.agency20||AG_SEC20[p.sector])&&secs.includes(p.sector)).map(p=>fitP(p)).filter(Boolean);
  if(AGF20.sizes.length)R=R.filter(x=>x.p.sizeKnown20===false||AGF20.sizes.includes(x.p.size));
  if(AGF20.reg)R=R.filter(x=>x.p.region===AGF20.reg);
  if(AGF20.sig.length)R=R.filter(x=>agSig20(x.p).some(e=>AGF20.sig.includes(e.k)));
  if(AGF20.hide)R=R.filter(x=>chosen.has(norm(x.p.name))||!/contacted|demo|connection request/i.test(x.p.status||''));
  if(AGF20.q){const w=AGF20.q.toLowerCase().split(/\s+/).filter(Boolean);R=R.filter(x=>{const h=(x.p.name+' '+(x.p.sub||'')+' '+(x.p.city||'')+' '+(x.p.news20||'')).toLowerCase();return w.every(t=>h.includes(t))})}
  const s=AGF20.sort;if(s==='pitch'){R=R.filter(x=>agSig20(x.p).some(e=>e.pitch));R.sort((a,b)=>String((agSig20(b.p).find(e=>e.pitch)||{}).date||'').localeCompare(String((agSig20(a.p).find(e=>e.pitch)||{}).date||''))||b.s-a.s)}
  else if(s==='signs'){R=R.filter(x=>agSig20(x.p).length);R.sort((a,b)=>agSig20(b.p).length-agSig20(a.p).length||String((agSig20(b.p)[0]||{}).date||'').localeCompare(String((agSig20(a.p)[0]||{}).date||''))||b.s-a.s)}
  else if(s==='az')R.sort((a,b)=>a.p.name.localeCompare(b.p.name,'en',{sensitivity:'base'}));else R.sort((a,b)=>b.s-a.s);
  return {R,chosen}}
function agChip20(on,label,click,n){return '<button class="'+(on?'on':'')+'" onclick="'+click+'">'+esc(label)+(n!=null?'<i>'+n+'</i>':'')+'</button>'}
function agFilters20(c){const secs=campSecs(c);const all=PROSPECTS.filter(p=>p.agency20||AG_SEC20[p.sector]);const n=k=>all.filter(p=>p.sector===k).length;
  const inSec=all.filter(p=>secs.includes(p.sector));const sc=k=>inSec.filter(p=>agSig20(p).some(e=>e.k===k)).length;const regs=Object.keys(L_REGIONS).filter(r=>inSec.some(p=>p.region===r));
  return '<div class="mk19 mk20 ag20f">'+
    '<div class="mk19-r"><span class="mk19-l">'+ico('layers')+'Kind of agency</span><div class="mk19-c">'+Object.keys(AG_SEC20).filter(k=>n(k)).map(k=>agChip20(secs.includes(k),AG_SEC20[k].label,"mkToggle19('"+k+"')",n(k))).join('')+'</div></div>'+
    '<div class="mk19-r"><span class="mk19-l">'+ico('bolt')+'Showing signs of</span><div class="mk19-c">'+AGS20.filter(([k])=>sc(k)).map(([k,l])=>agChip20(AGF20.sig.includes(k),l,"agSet20('sig','"+k+"')",sc(k))).join('')+(AGS20.some(([k])=>sc(k))?'':'<span class="muted small">No signals in these kinds of agency yet. Find more agencies to fetch fresh news.</span>')+'</div></div>'+
    '<div class="mk19-r"><span class="mk19-l">'+ico('people')+'Size</span><div class="mk19-c">'+[['S','Small independents'],['M','Growing independents'],['L','Large or network-owned']].map(([k,l])=>agChip20(AGF20.sizes.includes(k),l,"agSet20('sizes','"+k+"')")).join('')+'</div></div>'+
    (regs.length>1?'<div class="mk19-r"><span class="mk19-l">'+ico('pin')+'Where</span><div class="mk19-c">'+agChip20(!AGF20.reg,'Anywhere in the UK',"agSet20('reg','')")+regs.map(r=>agChip20(AGF20.reg===r,L_REGIONS[r]||r,"agSet20('reg','"+r+"')")).join('')+'</div></div>':'')+
    '<label class="ag20-hide"><input type="checkbox"'+(AGF20.hide?' checked':'')+' onchange="AGF20.hide=this.checked;AGF20.lim=0;go(\'prospects\',\'brands\',true)"> Hide agencies you have already contacted</label></div>'}
function agSet20(k,v){if(k==='reg')AGF20.reg=AGF20.reg===v?'':v;else{const L=AGF20[k];const i=L.indexOf(v);if(i>=0)L.splice(i,1);else L.push(v)}AGF20.lim=0;go('prospects','brands',true)}
function agSort20(k){AGF20.sort=k;AGF20.lim=0;go('prospects','brands',true)}
let AGQT20=0;function agQ20(v){clearTimeout(AGQT20);AGQT20=setTimeout(()=>{AGF20.q=String(v||'').trim();AGF20.lim=0;const el=$('#ag20L');const c=curCamp();if(el&&c){el.innerHTML=agGrid20(c);const n=$('#ag20N');if(n){const k=agPool20(c).R.length;n.textContent=k+' agenc'+(k===1?'y':'ies')}}},180)}
function agSigHtml20(e){const [k,l,ic]=sigName20(e.k);return '<div class="ag20-sig s-'+k+'">'+ico(ic)+'<span><b>'+esc(l)+(e.date?' · '+esc(fmtYM(e.date)):'')+'</b>'+esc(e.text)+'</span></div>'}
function agCard20(x,on){const p=x.p;const q="'"+jsq(p.name)+"'";const sig=agSig20(p);const ppl=(p.people20||[]).slice(0,2);
  return '<article class="pb ag20c'+(on?' on':'')+'"><div class="pb-b"><div class="ag20c-h">'+logo(p,40)+'<div><h3>'+esc(p.name)+'</h3><small class="pb-m">'+esc(p.sub||secLabel(p.sector))+' · '+esc(String(p.city||'UK').split(',')[0])+(p.sizeKnown20===false?'':' · '+esc((AG_SIZE20[p.size]||{short:''}).short))+'</small></div></div>'+
    '<div class="pb-sc"><button class="pb-fit" onclick="fitWhy(event,'+q+')" aria-label="Fit '+x.s+' out of 100. See why">'+ring18(x.s)+'<span><small>Fit</small><b>'+fitWord(x.s)+'</b></span></button>'+
    (p.status&&!/to contact|local priority/i.test(p.status)?'<span class="pill ag20-st">'+esc(p.status.trim())+'</span>':(/local priority/i.test(p.status||'')?'<span class="pill ok">Local priority</span>':''))+'</div>'+
    (sig.length?sig.slice(0,2).map(agSigHtml20).join(''):'<div class="ag20-sig s-none">'+ico('search')+'<span><b>No news yet</b>Find more agencies and Nora reads their latest news.</span></div>')+
    (ppl.length?'<div class="ag20-ppl">'+ico('user')+ppl.map(([n,r])=>'<span><b>'+esc(n)+'</b>'+(r?', '+esc(r):'')+'</span>').join(' · ')+'</div>':'')+
    '</div><div class="pb-f"><button class="btn '+(on?'btn-line on':'btn-primary')+' btn-sm" onclick="toggleTarget('+q+')">'+ico(on?'check':'plus')+(on?'On your list':'Add to list')+'</button><button class="btn btn-ghost btn-sm" onclick="agInfo20('+q+')">More info'+ico('arrow','a')+'</button></div></article>'}
function agLim20(){return AGF20.lim||30}
function agGrid20(c){const {R,chosen}=agPool20(c);const L=agLim20();
  if(!R.length)return '<div class="pk19-empty">'+ico(AGF20.sort==='pitch'?'radar':'layers')+'<b>'+(AGF20.sort==='pitch'?'No recent pitch news in these agencies yet.':AGF20.sort==='signs'?'None of these agencies is showing signs yet.':'Nothing matches those filters.')+'</b><span>'+(AGF20.sort==='pitch'||AGF20.sort==='signs'?'Widen the kinds of agency, or find more agencies so Nora fetches fresh news.':'Widen the kinds of agency or the size.')+'</span><button class="btn btn-primary btn-sm" onclick="findNow()">'+ico('radar')+'Find more agencies</button></div>';
  return '<div class="pb-g">'+R.slice(0,L).map(x=>agCard20(x,chosen.has(norm(x.p.name)))).join('')+'</div>'+(R.length>L?'<div class="pk19-more"><button class="btn btn-line" onclick="AGF20.lim=agLim20()+30;const el=$(\'#ag20L\');if(el)el.innerHTML=agGrid20(curCamp())">Show 30 more<span class="muted"> · '+(R.length-L)+' left</span></button></div>':'')}
function agBrands20(c){const {R,chosen}=agPool20(c);const unadded=R.filter(x=>!chosen.has(norm(x.p.name))).length;
  const nPitch=PROSPECTS.filter(p=>p.agency20&&campSecs(c).includes(p.sector)&&agSig20(p).some(e=>e.pitch)).length;
  return (PK18.fresh?'<div class="pk-fresh">'+agentFace('prospects',30,{badge:false})+'<span class="grow"><b>Nora found '+PK18.fresh+' agenc'+(PK18.fresh===1?'y':'ies')+'.</b> Sorted by fit. Add the best in one go, or go through them.</span><button class="icon-btn" onclick="PK18.fresh=0;this.parentNode.remove()" aria-label="Dismiss">'+ico('x')+'</button></div>':'')+
    '<div class="pk-bar pk20-bar"><div class="seg18 seg20" role="tablist">'+[['fit','Best fit'],['pitch','Recent pitch news'+(nPitch?' ('+nPitch+')':'')],['signs','Showing signs'],['az','A to Z']].map(o=>'<button role="tab" aria-selected="'+(AGF20.sort===o[0])+'" class="'+(AGF20.sort===o[0]?'on':'')+'" onclick="agSort20(\''+o[0]+'\')">'+esc(o[1])+'</button>').join('')+'</div>'+
    '<label class="pk19-q">'+ico('search')+'<input type="search" placeholder="Search agencies, towns or news" autocomplete="off" value="'+esc(AGF20.q)+'" oninput="agQ20(this.value)" aria-label="Search agencies"></label>'+
    '<span class="grow muted small" id="ag20N">'+R.length+' agenc'+(R.length===1?'y':'ies')+'</span>'+
    (unadded?'<div class="pk-addn"><label for="pkN">Add the top</label><select id="pkN" class="inp sm" onchange="PK18.n=+this.value">'+[5,10,15,20,25,30,50].map(n=>'<option'+(PK18.n===n?' selected':'')+'>'+n+'</option>').join('')+'</select><button class="btn btn-line btn-sm" onclick="addTop18()">'+ico('plus')+'Add</button></div>':'')+
    '<button class="btn btn-primary btn-sm pk20-find" onclick="findNow()">'+ico('radar')+'Find more agencies</button></div>'+
    '<p class="pk20-ty">'+ico('bolt')+'<span>'+(AGF20.sort==='pitch'?'Agencies that have just lost or won an account, or have a client likely to review. They are the most open to help winning new business.':AGF20.sort==='signs'?'Agencies showing any sign they want to grow: pitch news, new leaders, launches, awards.':'Best fit weighs the kind of agency, its size, the signs it wants help with new business, and where it is.')+'</span></p>'+
    agFilters20(c)+'<div id="ag20L">'+agGrid20(c)+'</div>'}
(function(){const f=brands18;brands18=function(c){if(AG20.on)return agBrands20(c);return f.apply(this,arguments)}})();
(function(){const f=addTop18;addTop18=function(){if(!AG20.on)return f.apply(this,arguments);const c=curCamp();const {R,chosen}=agPool20(c);const add=R.filter(x=>!chosen.has(norm(x.p.name))).slice(0,PK18.n);if(!add.length)return;
  add.forEach(x=>{const p=x.p;const a=ensureAccount(p.name,{});a.sk=p.sector;a.sector=secLabel(p.sector);a.sub=p.sub;a.city=p.city;a.size=(AG_SIZE20[p.size]||{label:''}).label;a.domain=DOMAINS[p.name]||p.domain||a.domain||'';if(!c.targets.includes(a.id))c.targets.push(a.id)});
  save();refreshNav();toast('Added '+add.length+' agenc'+(add.length===1?'y':'ies')+'. Next, the people to talk to.');go('prospects','brands',true)}})();
/* more about one agency */
function agInfo20(name){const p=PROSPECTS.find(x=>x.name===name);if(!p)return;const x=fitP(p)||{s:0,parts:[]};const sig=agSig20(p);const q="'"+jsq(p.name)+"'";const on=campTargets(curCamp()).some(a=>norm(a.name)===norm(name));
  const d=DOMAINS[name]||p.domain||'';const nm=encodeURIComponent(String(name).replace(/\s*\(sample\)\s*$/i,''));
  modal('<div class="ag20i"><div class="ag20c-h">'+logo(p,52)+'<div><h2 style="margin:0">'+esc(p.name)+'</h2><p class="sub" style="margin:2px 0 0">'+esc(p.sub||secLabel(p.sector))+' · '+esc(p.city||'UK')+(p.sizeKnown20===false?'':' · '+esc((AG_SIZE20[p.size]||{label:''}).label))+'</p></div></div>'+
    '<div class="ag20i-links">'+(d?'<a href="https://'+esc(d)+'" target="_blank" rel="noopener">'+ico('link')+esc(d)+'</a>':'<a href="https://www.google.com/search?q='+nm+'+agency" target="_blank" rel="noopener">'+ico('search')+'Find their website</a>')+
      '<a href="'+esc(p.li20||('https://www.linkedin.com/search/results/companies/?keywords='+nm))+'" target="_blank" rel="noopener">'+ico('linkedin')+(p.li20?'LinkedIn page':'Find on LinkedIn')+'</a>'+
      '<a href="https://www.google.com/search?tbm=nws&q='+nm+'+agency" target="_blank" rel="noopener">'+ico('bolt')+'Latest news</a></div>'+
    '<h3 class="ag20i-h">Signs they want help with new business</h3>'+(sig.length?sig.map(agSigHtml20).join(''):'<p class="small muted">Nothing yet. Open their latest news, or add them and Nora will keep watching.</p>')+
    ((p.people20||[]).length?'<h3 class="ag20i-h">People already named</h3><div class="ag20-ppl">'+ico('user')+p.people20.map(([n,r])=>'<span><b>'+esc(n)+'</b>'+(r?', '+esc(r):'')+'</span>').join(' · ')+'</div>':'')+
    ((p.clients||[]).length?'<h3 class="ag20i-h">Clients in pitch intelligence</h3><p class="small">'+esc(p.clients.slice(0,12).join(', '))+'</p>':'')+
    (p.notes||p.status?'<h3 class="ag20i-h">Your notes</h3><p class="small">'+esc([p.status,p.notes].filter(Boolean).join('. '))+'</p>':'')+
    '<h3 class="ag20i-h">Why Nora rates them '+x.s+' out of 100</h3><ul class="ag20i-parts">'+(x.parts||[]).map(t=>'<li><b>'+esc(t.l)+'</b><span>'+t.pts+' of '+t.max+'</span><small>'+esc(t.t)+'</small></li>').join('')+'</ul>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Close</button><button class="btn '+(on?'btn-line':'btn-primary')+'" onclick="closeOverlays();toggleTarget('+q+')">'+ico(on?'check':'plus')+(on?'On your list':'Add to list')+'</button></div></div>')}
/* brand words in the steps and hints follow the campaign too: nothing here mentions pitch likelihood for agencies */
(function(){const f=card18;card18=function(x,on){if(AG20.on&&x&&x.p&&x.p.agency20)return agCard20(x,on);return f.apply(this,arguments)}})();
/* the search funnel counts signals and pitch news for agencies */
(function(){const f=stats21;stats21=function(c,X){const st=f.apply(this,arguments);if(!AG20.on)return st;try{const L=(X||[]).map(x=>x.p||x).filter(Boolean);st.news=L.filter(p=>agSig20(p).length).length;st.hot=L.filter(p=>agSig20(p).some(e=>e.pitch)).length}catch(e){}return st}})();
(function(){const f=marketsRow19;marketsRow19=function(){if(AG20.on)return '';return f.apply(this,arguments)}})();
/* Josh's own agency list: import the spreadsheet (category, agency, location, services, website, decision makers, recent news, source, status, notes).
   It is read here in the browser and kept in Plato's storage for Josh only, never in the code */
const AGREG20=[['scotni',/glasgow|edinburgh|aberdeen|dundee|scotland|belfast|northern ireland|\bni\b|derry|inverness|stirling|perth/i],
  ['swales',/bristol|bath|cardiff|swansea|exeter|plymouth|cornwall|devon|wales|gloucester|cheltenham|bournemouth|poole|taunton|swindon|truro|newport|bideford|dorset|somerset|wiltshire|corsham/i],
  ['mide',/birmingham|nottingham|leicester|derby|coventry|wolverhampton|stoke|northampton|lincoln|worcester|warwick|solihull|leamington|midlands|shrewsbury|hereford|stratford|milton keynes|loughborough|telford/i],
  ['north',/manchester|leeds|liverpool|sheffield|newcastle|york|hull|bradford|preston|lancaster|chester|salford|stockport|durham|sunderland|middlesbrough|harrogate|warrington|wakefield|huddersfield|halifax|bolton|blackburn|altrincham|macclesfield|cheshire|darlington|teesside|stockton|gateshead|wigan|carlisle|burnley|doncaster|barnsley|rotherham|knutsford|wilmslow/i],
  ['lse',/london|brighton|reading|oxford|cambridge|guildford|kent|surrey|sussex|hertford|watford|st albans|southampton|portsmouth|windsor|maidstone|canterbury|tunbridge|chelmsford|norwich|ipswich|basingstoke|winchester|bedford|luton|colchester|essex|slough|high wycombe|henley|chichester|crawley|farnham|marlow|newbury/i]];
function agTypeOf20(cat,svc){const s=String(svc||'').toLowerCase(),c=String(cat||'').toLowerCase();
  if(/b2b|tech marketing/.test(s))return 'ag_b2b';if(/experiential|events|activation/.test(s))return 'ag_exp';if(/health|pharma|medical/.test(s))return 'ag_health';
  if(/media/.test(c))return 'ag_media';if(/\bpr\b|comms|communications/.test(c))return 'ag_pr';if(/data|insight|crm/.test(c))return 'ag_data';if(/traditional|integrated/.test(c))return 'ag_integrated';
  if(/digital|performance|social/.test(c))return /social|influenc|content|creator|tiktok/.test(s)?'ag_social':'ag_digital';
  if(/creative|brand|design/.test(c))return /brand|design|packag|identity|studio/.test(s)&&!/advertis|creative agency/.test(s)?'ag_brand':'ag_creative';
  if(/media/.test(s))return 'ag_media';if(/\bpr\b/.test(s))return 'ag_pr';return 'ag_creative'}
function agRowsToList20(rows){const hi=rows.findIndex(r=>r.some(x=>/^agency$/i.test(String(x||'').trim()))&&r.some(x=>/categor|location|services/i.test(String(x||''))));if(hi<0)throw new Error('I could not find an Agency column');
  const H=rows[hi].map(x=>String(x||'').toLowerCase().trim());const col=re=>H.findIndex(h=>re.test(h));
  const C={cat:col(/^categor/),name:col(/^agency$/),loc:col(/location|city/),svc:col(/services|type/),web:col(/website|site/),dm:col(/decision/),news:col(/news|why a fit/),src:col(/^source/),status:col(/status/),notes:col(/notes/)};
  const g=(r,k)=>C[k]>=0?String(r[C[k]]==null?'':r[C[k]]).trim():'';const MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
  return rows.slice(hi+1).map(r=>{const name=g(r,'name');if(!name)return null;const loc=g(r,'loc');const web=g(r,'web');let news=g(r,'news');if(/^known marketing-services agency/i.test(news))news='';
    const src=g(r,'src');const m=src.toLowerCase().match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/);const dm=g(r,'dm');const people=[];
    if(dm&&!/find on linkedin/i.test(dm))dm.split(/;|\/|, (?=[A-Z][a-z]+ [A-Z])/).forEach(part=>{const x=part.match(/^\s*([^()]+?)\s*(?:\(([^)]*)\))?\s*$/);if(x&&x[1].trim().split(/\s+/).length>=2)people.push([x[1].trim(),(x[2]||'').trim()])});
    return {name,sector:agTypeOf20(g(r,'cat'),g(r,'svc')),cat:g(r,'cat'),sub:g(r,'svc'),city:loc||'UK',region:(AGREG20.find(([,re])=>re.test(loc))||['any'])[0],
      domain:/\./.test(web)&&!/\s|find site|google/i.test(web)?web.replace(/^https?:\/\/(www\.)?/i,'').replace(/\/.*$/,''):'',news,nd:news&&m?'2026-'+String(MON[m[1]]).padStart(2,'0'):'',src,people,status:g(r,'status'),notes:g(r,'notes')}}).filter(Boolean)}
async function agImport20(f){if(!f||!isJosh20())return;try{toast('Reading '+esc(f.name)+'…');const rows=/\.xlsx$/i.test(f.name)?await xlsxRows(await f.arrayBuffer()):csvRows(await f.text());const list=agRowsToList20(rows);
    if(!(typeof isLive==='function'&&isLive()&&!DEMO_MODE)){AG20.list=(AG20.list||[]).concat(list.map(a=>Object.assign({},a,{mine:1})));AG20.mine={count:list.length,at:new Date().toISOString(),file:f.name};toast('Read '+list.length+' agencies (preview only, not saved)')}
    else{const j=await api('agencies',{method:'POST',body:{action:'import',list,file:f.name}});AG20.list=null;await agLoad20();toast('Imported '+j.count+' agencies from '+esc(f.name))}
    if(AG20.on)PROSPECTS.splice(0,PROSPECTS.length,...agUniverse20());const el=$('#ag20Adm');if(el)el.outerHTML=agAdminCard20()}catch(e){toast('Could not read that file: '+esc(e.message||''))}}
(function(){const f=agAdminCard20;agAdminCard20=function(){const h=f.apply(this,arguments);if(!agOn20())return h;const M=AG20.mine;
  const blk='<div class="ag20-ver"><b>Your own agency list</b><p class="small" style="margin:4px 0 8px">Import your prospect spreadsheet: category, agency, location, services, website, decision makers, recent news, source, status and notes. Its news becomes each agency’s signals, its named people become their decision makers, and anyone marked contacted is hidden until you want them. Only you can see it.</p>'+
    (M&&M.count?'<p class="small">'+ico('check')+' <b>'+M.count+'</b> agencies imported'+(M.file?' from '+esc(M.file):'')+(M.at?', '+esc(fmtDate(String(M.at).slice(0,10))):'')+'. Import again to replace them.</p>':'')+
    '<label class="btn btn-line btn-sm" style="cursor:pointer">'+ico('upload')+'Import a spreadsheet<input type="file" accept=".xlsx,.csv" hidden onchange="agImport20(this.files[0])"></label></div>';
  const i=h.lastIndexOf('</div>');return h.slice(0,i)+blk+h.slice(i)}})();
