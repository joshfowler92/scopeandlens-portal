/* ═══════════ v20w: 7 Dec feedback. Real logos and covers, sector fixes, prospect toggles, Who You Already Know,
   a rebuilt Engagement & Intent, and a living home page ═══════════ */

/* ── 1. Logos and covers: find the brand's real website first, then use it. Never guess a brand's logo from its name
      alone, that is how LV= got Louis Vuitton's. (v20s now only does name lookups for agencies.) ── */
const AG_LIST20=new Set();
/* when a website arrives, swap in the cover too */
domFetch=(function(f){return async function(){await f.apply(this,arguments);try{document.querySelectorAll('img[data-cn]').forEach(i=>{const n=i.dataset.cn;const d=DOMAINS[n]||(S.domains||{})[norm(n)];if(d&&!i.dataset.d){i.dataset.d=d;i.dataset.shot='';i.src='/api/cover?n='+encodeURIComponent(n)+'&d='+encodeURIComponent(d)+'&s='+encodeURIComponent(i.dataset.s||'')}})}catch(e){}}})(domFetch);
cover18=function(p){const d=DOMAINS[p.name]||p.domain||((S.domains||{})[norm(p.name)])||'';if(d&&!DOMAINS[p.name])DOMAINS[p.name]=d;const h=hue(p.name);const s=p.sector||'';
  if(!d&&live20()&&!DOM_TRIED.has(norm(p.name))){DOM_Q.add(p.name);clearTimeout(DOM_T);DOM_T=setTimeout(domFetch,300)}
  const img=live20()?'<img src="/api/cover?n='+encodeURIComponent(p.name)+'&d='+encodeURIComponent(d)+'&s='+encodeURIComponent(s)+'" data-cn="'+esc(p.name)+'" data-s="'+esc(s)+'" data-d="'+esc(d)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="covErr20(this)">':'';
  return '<div class="pb-cov" style="--h:'+h+'">'+(typeof art19==='function'?art19(p):'')+img+'<span class="pb-lg">'+logo(d?{name:p.name,domain:d}:p.name,46)+'</span></div>'};
covErr20=function(i){if(i.dataset.d&&!i.dataset.shot){i.dataset.shot=1;i.src=shotSrc18(i.dataset.d);return}i.style.display='none'};
/* look up websites for every brand on screen straight away, in the background, so covers and logos are ready */
function domWarm20(){try{if(!live20())return;const want=[];const add=n=>{if(n&&!DOMAINS[n]&&!((S.domains||{})[norm(n)])&&!DOM_TRIED.has(norm(n)))want.push(n)};
  (S.campaigns||[]).forEach(c=>campTargets(c).forEach(a=>add(a.name)));try{fmAll20(true).forEach(p=>add(p.name))}catch(e){}PROSPECTS.slice(0,400).forEach(p=>add(p.name));
  want.slice(0,240).forEach(n=>DOM_Q.add(n));if(want.length){clearTimeout(DOM_T);DOM_T=setTimeout(domFetch,200)}}catch(e){}}
setTimeout(domWarm20,2500);

/* ── 2. Sectors: gambling, games and toys are not banking ── */
try{INTEL_CAT.unshift([/gambl|betting|lotter|casino|poker|bingo|games|toys|gaming/i,'gaming'],[/insur/i,'insurance'],[/alcohol|beer|spirit|wine|cider/i,'alcohol'],[/fashion|apparel|clothing|luxury|beauty|cosmetic/i,'fashion'],[/restaurant|quick service|qsr/i,'restaurants'],[/hotel|leisure|hospitality|attraction/i,'leisure'],[/telecom|broadband/i,'telecom'],[/energy|utilit/i,'energy'],[/real estate|property|housebuild/i,'property'],[/government|public sector|education|council/i,'public'],[/fitness|gym|wellbeing/i,'wellbeing'])}catch(e){}
function secFix20(){try{PROSPECTS.forEach(p=>{const cat=(p.intel&&p.intel.cat)||p.cat||'';if(!cat)return;if(/gambl|bett|lotter|casino|poker|bingo|games|toys/i.test(cat)&&p.sector!=='gaming')p.sector='gaming';else if(/insur/i.test(cat)&&p.sector==='finance')p.sector='insurance'});
  if(INT2.idx)INT2.idx.forEach(e=>{if(/gambl|bett|lotter|casino|poker|games|toys/i.test(e.cat||''))e.sec='gaming'})}catch(e){}}
setTimeout(secFix20,1500);setTimeout(secFix20,6000);
intelAttach=(function(f){return function(){const r=f.apply(this,arguments);secFix20();return r}})(intelAttach);

/* ── 3. Settings: alerts have their own page now ── */
VIEWS.settings=(function(f){return function(tab){if(tab==='alerts'){setTimeout(()=>go('alerts20'),0);tab='workspace'}return String(f.call(this,tab)).replace(/<button[^>]*'alerts'[^>]*>[\s\S]*?<\/button>/,'')}})(VIEWS.settings);

/* ── 4. Sending: one platform. What you approve is sent ── */
sqPanel20=(function(f){return function(c){let h=String(f.apply(this,arguments));
  h=h.replace(/<span class="(warn)?"><b>(\d+)<\/b>waiting for a second approval<\/span>/,'').replace(/<p class="sq20-note">[\s\S]*?<\/p>/,'');
  try{const O=c.out18||[];const nRev=O.filter(o=>o.status==='review').length;if(nRev)h=h.replace(/<span><b>(\d+)<\/b>sent<\/span>/,(m,n)=>'<span><b>'+(+n+nRev)+'</b>sent</span>')}catch(e){}return h}})(sqPanel20);
try{if(typeof SQ_L20!=='undefined'&&SQ_L20.review)SQ_L20.review=['Sent','#2f9e44']}catch(e){}

/* ── 5. Find Your Prospects: media insights found, and just found ── */
let PFT21='all';
function pfNew20(p){try{const t=p.found?Date.now()-new Date(p.found):1e12;if(t<14*864e5)return true;return !!(S.fm20&&S.fm20.batches.some(b=>Date.now()-new Date(b.at)<14*864e5&&b.names.includes(p.name)))}catch(e){return false}}
function pfMedia20(p){try{const e=int2Of(p.name);return !!(e&&(e.uk||e.usd))||!!(p.intel&&intelOn())}catch(e){return false}}
card18=(function(f){return function(x,on){let h=String(f.apply(this,arguments));try{const p=x.p;const m=pfMedia20(p),n=pfNew20(p);
  h=h.replace(/^(\s*<\w+ class="pb)/,'$1'+(m?' m20':'')+(n?' n20':''));if(n)h=h.replace('<div class="pb-cov"','<div class="pb-cov"><span class="nw20">'+ico('sparkle')+'Just found</span>').replace('<span class="nw20">'+ico('sparkle')+'Just found</span><div class="pb-cov"','<div class="pb-cov"><span class="nw20">'+ico('sparkle')+'Just found</span>');
  }catch(e){}return h}})(card18);
function pfBar20(){const P=PROSPECTS.filter(p=>!p.demo||DEMO_MODE);const nm=P.filter(pfMedia20).length,nn=P.filter(pfNew20).length;
  return '<div class="pft21" role="tablist">'+[['all','All prospects','',''],['media','Media insights found',nm,'pound'],['new','Just found',nn,'sparkle']].map(([k,l,n,ic])=>'<button class="'+(PFT21===k?'on':'')+'" onclick="PFT21=\''+k+'\';pfApply20()">'+(ic?ico(ic):'')+'<span>'+l+'</span>'+(n!==''?'<em>'+n+'</em>':'')+'</button>').join('')+'</div>'}
function pfApply20(){document.querySelectorAll('.pft21 button').forEach((b,i)=>b.classList.toggle('on',['all','media','new'][i]===PFT21));const v=$('#view');if(v){v.classList.toggle('pft21-media',PFT21==='media');v.classList.toggle('pft21-new',PFT21==='new')}
  const g=document.querySelectorAll('.pb-g .pb');const vis=[...g].filter(c=>getComputedStyle(c).display!=='none').length;const e=$('#pf20e');if(e)e.hidden=vis>0}
VIEWS.prospects=(function(f){return function(){let h=String(f.apply(this,arguments));const i=h.indexOf('<div class="pb-g');if(i>-1)h=h.slice(0,i)+pfBar20()+'<p id="pf20e" class="pft21e" hidden>Nothing here with these choices yet. Try Find More Prospects, or switch back to all prospects.</p>'+h.slice(i);setTimeout(pfApply20,0);return h}})(VIEWS.prospects);
try{FM_SORT20.splice(1,0,['media','Media insights found'])}catch(e){}
fmList20=(function(f){return function(){const F=fm20();if(F.sort!=='media')return f.apply(this,arguments);const L=fmAll20().filter(pfMedia20).sort((a,b)=>((int2Of(b.name)||{}).uk||0)-((int2Of(a.name)||{}).uk||0));
  return L.length?'<div class="pb-g fm20-grid">'+L.map(fmCard20).join('')+'</div>':'<div class="fm20-empty sm"><p>None of the brands found so far have media spend in our data yet. Plato keeps matching them in the background.</p></div>'}})(fmList20);

/* ── 6. Who you already know: your LinkedIn network, organised and ranked ── */
VIEWS.launch=(function(f){return function(){const h=String(f.apply(this,arguments));const i=h.indexOf('<section class="lix20">');return (i>-1?h.slice(0,i):h)+(S.liX20?'':'<button class="lix20-nudge" onclick="go(\'signals\');setTimeout(()=>{const e=document.getElementById(\'lix\');if(e)e.scrollIntoView({behavior:\'smooth\'})},300)">'+logo({name:'LinkedIn',domain:'linkedin.com'},26)+'<span><b>Start warm: who do you already know?</b><small>Upload your LinkedIn export and Plato finds your connections at your prospects.</small></span>'+ico('arrow')+'</button>')}})(VIEWS.launch);
let LIX20={g:'all',sec:[],more:0};
function liSec20(h){const a=findAccountByName(h.org);const p=PROSPECTS.find(x=>x.name===h.org);const e=int2Of(h.org);return (a&&a.sk)||(p&&p.sector)||(e&&e.sec)||''}
function liPri20(h){let pl={lvl:'low'};try{const p=PROSPECTS.find(x=>x.name===h.org)||{name:h.org};pl=pitch18(p)}catch(e){}let fit=0;try{const p=PROSPECTS.find(x=>x.name===h.org);const x=p&&fitP(p);fit=x?x.s:0}catch(e){}
  return {camp:h.kind==='camp',high:pl.lvl==='high',fit,score:(h.kind==='camp'?100:0)+(pl.lvl==='high'?50:pl.lvl==='med'?20:0)+fit/5+(h.msgs?10:0)}}
function liGroups20(){const X=S.liX20;const by={};(X.hits||[]).forEach(h=>{(by[h.org]=by[h.org]||{org:h.org,kind:h.kind,P:[],sec:liSec20(h)}).P.push(h)});
  const O=Object.values(by).map(o=>Object.assign(o,liPri20(o.P[0]),{msgs:o.P.reduce((s,h)=>s+(h.msgs||0),0)}));O.forEach(o=>o.score+=Math.min(20,o.P.length*3));return O.sort((a,b)=>b.score-a.score)}
function liPanel20(){const X=S.liX20;const how='<details class="lix20-how"><summary>'+ico('info')+'How to get your LinkedIn export, in two minutes</summary><ol><li>On LinkedIn, open <b>Me</b>, then <b>Settings &amp; Privacy</b>, then <b>Data privacy</b>.</li><li>Choose <b>Get a copy of your data</b>, tick <b>Connections</b> and <b>Messages</b>, then <b>Request archive</b>.</li><li>LinkedIn emails you a link, usually within 10 minutes. Download the zip.</li><li>Drop the zip here. Plato reads it in your browser and keeps only the people at your prospects.</li></ol><a href="https://www.linkedin.com/mypreferences/d/download-my-data" target="_blank" rel="noopener">Open LinkedIn’s download page '+ico('arrow')+'</a></details>';
  const drop=(t,s)=>'<label class="lix20-drop">'+ico('upload')+'<span><b>'+t+'</b><small>'+s+'</small></span><input type="file" accept=".zip,.csv" multiple hidden onchange="liImport20([...this.files])"></label><div id="liX20s" class="small"></div>';
  if(!X)return '<section class="lix21 hero" id="lix"><div class="lix21-l"><span class="lix21-k">'+ico('people')+'Start warm</span><h2>Who do you <span class="serif">already know?</span></h2><p>Before you wait for anyone to engage, check your own network. Upload your LinkedIn export and Plato shows the people you already know at your prospects, organised by industry and ranked by who matters most right now: brands in your campaigns first, then the ones likely to pitch.</p>'+drop('Upload your LinkedIn export','The zip LinkedIn emails you, or Connections.csv and messages.csv')+how+'</div><div class="lix21-art" aria-hidden="true">'+[0,1,2,3,4,5].map(i=>'<i style="--i:'+i+'"></i>').join('')+'<span>'+logo({name:'LinkedIn',domain:'linkedin.com'},54)+'</span></div></section>';
  const O=liGroups20();const G={all:O,camp:O.filter(o=>o.camp),high:O.filter(o=>!o.camp&&o.high),fit:O.filter(o=>!o.camp&&!o.high&&o.fit>=60),other:O.filter(o=>!o.camp&&!o.high&&o.fit<60)};
  const secs={};O.forEach(o=>{const k=o.sec||'other';secs[k]=(secs[k]||0)+1});
  const L=G[LIX20.g].filter(o=>!LIX20.sec.length||LIX20.sec.includes(o.sec||'other'));const ppl=O.reduce((s,o)=>s+o.P.length,0);const lim=24+LIX20.more*24;
  const tile=(o,i)=>{const a=findAccountByName(o.org);const has=h=>a&&(a.people||[]).some(p=>(p.li&&h.li&&p.li.replace(/\/$/,'')===h.li)||norm(p.name)===norm(h.name));
    return '<article class="lx21-o" style="--i:'+(i%12)+'"><header>'+logo(o.org,40)+'<div class="grow"><b>'+esc(o.org)+'</b><small>'+esc(o.sec?secLabel(o.sec):'Sector not known')+'</small></div>'+(o.camp?'<em class="b camp">'+ico('target')+'In a campaign</em>':o.high?'<em class="b high">'+ico('radar')+'Likely to pitch</em>':o.fit>=60?'<em class="b fit">'+o.fit+' fit</em>':'')+'</header>'+
      '<div class="lx21-p">'+o.P.slice(0,5).map(h=>'<div><span class="av">'+esc(initials(h.name))+'</span><div class="grow"><b>'+esc(h.name)+'</b><small>'+esc(h.role||'Role not shared')+'</small>'+(h.msgs?'<small class="m">'+ico('chat')+h.msgs+' message'+(h.msgs===1?'':'s')+(h.lastMsg?', last '+esc(fmtYM(h.lastMsg.slice(0,7))):'')+'</small>':'')+'</div>'+(h.li?'<a class="icon-btn" href="'+esc(h.li)+'" target="_blank" rel="noopener" data-tip="Check they still work there">'+ico('linkedin')+'</a>':'')+(has(h)?'<span class="lix20-ok">'+ico('check')+'Attached</span>':'<button class="btn btn-line btn-xs" onclick="liAttach20(\''+jsq(h.li||h.name)+'\')">'+ico('plus')+'Attach</button>')+'</div>').join('')+(o.P.length>5?'<small class="more">and '+(o.P.length-5)+' more</small>':'')+'</div>'+
      '<footer><button class="btn btn-ghost btn-xs" onclick="openBrand(\''+jsq(o.org)+'\')">'+ico('eye')+'Prospect card</button>'+(o.camp?'':'<button class="btn btn-primary btn-xs" onclick="addToCamp20(\''+jsq(o.org)+'\')">'+ico('plus')+'Add to campaign</button>')+'</footer></article>'};
  return '<section class="lix21" id="lix"><div class="lix21-h"><span class="lix21-k">'+ico('people')+'Your network</span><h2>You already know <span class="serif">'+ppl+' people</span> at '+O.length+' of your prospects</h2><p>'+G.camp.length+' are in your campaigns, '+G.high.length+' more are likely to pitch. Start with them. People move on, so check each profile before you attach them.</p>'+
      '<div class="lix21-a"><label class="btn btn-line btn-sm">'+ico('upload')+'Upload a newer export<input type="file" accept=".zip,.csv" multiple hidden onchange="liImport20([...this.files])"></label><button class="btn btn-ghost btn-sm" onclick="liRemove20()">'+ico('x')+'Remove my LinkedIn data</button><span class="muted small">Read '+esc(fmtAgo20(X.at))+' from '+X.total.toLocaleString('en-GB')+' connections</span></div><div id="liX20s" class="small"></div></div>'+
    '<div class="lix21-g">'+[['all','Everyone',O.length,'people'],['camp','In your campaigns',G.camp.length,'target'],['high','Likely to pitch',G.high.length,'radar'],['fit','Strong fit',G.fit.length,'check'],['other','Other prospects',G.other.length,'grid']].map(([k,l,n,ic])=>'<button class="'+(LIX20.g===k?'on':'')+'" onclick="LIX20.g=\''+k+'\';LIX20.more=0;liRedraw20()">'+ico(ic)+'<span>'+l+'</span><em>'+n+'</em></button>').join('')+'</div>'+
    '<div class="lix21-s"><small>Industry</small>'+Object.entries(secs).sort((a,b)=>b[1]-a[1]).map(([k,n])=>'<button class="'+(LIX20.sec.includes(k)?'on':'')+'" onclick="liSecT20(\''+k+'\')">'+esc(k==='other'?'Not known':secLabel(k))+' <em>'+n+'</em></button>').join('')+(LIX20.sec.length?'<button class="clr" onclick="LIX20.sec=[];liRedraw20()">Clear</button>':'')+'</div>'+
    (L.length?'<div class="lx21-grid">'+L.slice(0,lim).map(tile).join('')+'</div>'+(L.length>lim?'<button class="btn btn-line lx21-more" onclick="LIX20.more++;liRedraw20()">Show '+Math.min(24,L.length-lim)+' more of '+(L.length-lim)+'</button>':''):'<p class="muted">Nobody in this group yet.</p>')+'</section>'}
function liSecT20(k){const i=LIX20.sec.indexOf(k);if(i>-1)LIX20.sec.splice(i,1);else LIX20.sec.push(k);liRedraw20()}
function liRedraw20(){const el=$('#lix');if(el)el.outerHTML=liPanel20()}
function liRemove20(){modal('<h2>Remove your LinkedIn data?</h2><p class="sub">Plato forgets the connections and messages it matched. People you already attached to a brand stay attached. You can upload a new export any time.</p><div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Keep it</button><button class="btn btn-primary" onclick="delete S.liX20;save();closeOverlays();go(VIEW,VIEW_ARG,true);toast(\'LinkedIn data removed\')">Remove it</button></div>')}

/* ── 7. Engagement & Intent, rebuilt: organisations first, real faces, no decoration ── */
let EI21='orgs';
VIEWS.signals=(function(f){return function(){let rows=[];try{rows=intentRows()}catch(e){}const P=(()=>{try{return engagers18(rows)}catch(e){return []}})();
  const head=secHead('signals','Engagement &amp; <span class="serif">Intent.</span>');
  if(!rows.length){let h=String(f.apply(this,arguments));const i=h.indexOf('</h1>');return h.replace(/(<div class="ei20">)/,liPanel20()+'$1')}
  const hot=rows.filter(r=>r.s.heat>=4);const d30=Date.now()-30*864e5;const acts=rows.flatMap(r=>(r.a.signals||[]).map(s=>Object.assign({a:r.a},s)));
  const n=t=>acts.filter(s=>t.includes(s.type)&&new Date(s.date)>=d30).length;
  const K=[['people',rows.length,'Organisations engaging','#4c6ef5'],['user',P.length,'People engaging','#7950f2'],['chat',n(['li_reply','reply']),'Replies, last 30 days','#2f9e44'],['calendar',n(['meeting']),'Meetings, last 30 days','#f08c00'],['bolt',hot.length,'Hot right now','#e03131']];
  const face=(x,sz)=>x.photo?'<img class="fc21" src="'+esc(x.photo)+'" alt="" referrerpolicy="no-referrer" style="--s:'+sz+'px" onerror="this.outerHTML=\'<span class=&quot;fc21&quot; style=&quot;--s:'+sz+'px&quot;>'+esc(initials(x.name))+'</span>\'">':'<span class="fc21" style="--s:'+sz+'px;--h:'+hue(x.name)+'">'+esc(initials(x.name))+'</span>';
  const pplOf=r=>P.filter(x=>x.a&&x.a.id===r.a.id);
  const orgT=(r,i)=>{const pp=pplOf(r);const last=(r.a.signals||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0];const fl=r.s.heat>=5?3:r.s.heat>=4?2:r.s.heat>=3?1:0;const p=PROSPECTS.find(x=>x.name===r.a.name)||{name:r.a.name,sector:r.a.sk};
    return '<article class="eo21" style="--i:'+(i%12)+'" onclick="openAccount(\''+r.a.id+'\')">'+cover18(p).replace('pb-cov','eo21-cov')+'<div class="eo21-b"><div class="eo21-t"><b>'+esc(r.a.name)+'</b><span class="ht21 h'+fl+'">'+(fl?'🔥'.repeat(fl)+' ':'')+esc(r.s.label)+'</span></div>'+
      '<div class="eo21-pp">'+pp.slice(0,5).map(x=>face(x,34)).join('')+(pp.length>5?'<span class="fc21 more" style="--s:34px">+'+(pp.length-5)+'</span>':'')+'<small>'+pp.length+' '+(pp.length===1?'person':'people')+' engaging</small></div>'+
      '<div class="eo21-ch">'+(r.s.fams||[]).slice(0,5).map(k=>'<span data-tip="'+esc(k)+'">'+ico({linkedin:'linkedin',email:'mail',content:'doc',ads:'megaphone',conversation:'chat',web:'eye',events:'calendar'}[k]||'pulse')+'</span>').join('')+(last?'<small>'+esc((ACT18[last.type]||['',last.type])[1])+' · '+esc(rel(String(last.date).slice(0,10)))+'</small>':'')+'</div>'+
      '<div class="eo21-f"><button class="btn btn-primary btn-xs" onclick="event.stopPropagation();spGo20()">'+ico('chat')+'Speak to them</button><button class="btn btn-ghost btn-xs" onclick="event.stopPropagation();openBrand(\''+jsq(r.a.name)+'\')">'+ico('eye')+'Prospect card</button></div></div></article>'};
  const pT=(x,i)=>{const t=x.acts.slice().sort((p,q)=>String(q.date).localeCompare(String(p.date)))[0]||{};return '<article class="ep21" style="--i:'+(i%16)+'">'+face(x,58)+'<b>'+esc(x.name)+'</b><small>'+esc(x.role||'')+'</small><small class="o">'+esc(x.a?x.a.name:'')+'</small><span class="ep21-a">'+ico((ACT18[t.type]||['pulse'])[0])+esc((ACT18[t.type]||['',t.type||''])[1])+' · '+esc(rel(String(t.date||'').slice(0,10)))+'</span>'+(x.dm?'<span class="ep21-dm">'+ico('target')+'Decision maker</span>':'')+(x.li||(x.dm&&x.dm.li)?'<a class="ep21-li" href="'+esc(x.li||x.dm.li)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">'+ico('linkedin')+'</a>':'')+'</article>'};
  const camps=S.campaigns||[];
  return head+'<div class="ei21-k">'+K.map(([ic,v,l,c],i)=>'<div style="--c:'+c+';--i:'+i+'"><span>'+ico(ic)+'</span><b data-count="'+v+'">'+v+'</b><small>'+l+'</small></div>').join('')+'</div>'+
    (S.liX20?'':liPanel20())+
    '<section class="ei21-s"><div class="ei21-sh"><h2>Who is leaning in</h2><div class="ei21-tg">'+[['orgs','By organisation',rows.length],['people','By person',P.length]].map(([k,l,c])=>'<button class="'+(EI21===k?'on':'')+'" onclick="EI21=\''+k+'\';go(\'signals\',null,true)">'+l+'<em>'+c+'</em></button>').join('')+'</div></div>'+
    (EI21==='orgs'?'<div class="eo21-g">'+rows.slice(0,24).map(orgT).join('')+'</div>':'<div class="ep21-g">'+P.slice(0,48).map(pT).join('')+'</div>')+'</section>'+
    (S.liX20?liPanel20():'')}})(VIEWS.signals);

/* ── 8. Home: your ten minutes, alive ── */
VIEWS.home=(function(f){return function(){let h=String(f.apply(this,arguments));try{const i=h.indexOf('</section>');if(i>-1)h=h.slice(0,i+10)+homeNow21()+h.slice(i+10)}catch(e){}return h}})(VIEWS.home);
function homeNow21(){if(homeNow21.busy)return '';homeNow21.busy=1;try{
  let due=0,Q=[];try{(S.campaigns||[]).filter(c=>campLive(c)&&c.reach&&c.reach.steps).forEach(c=>{const s=SPQ20.all;SPQ20.all=false;const D=lnDue18(c).due;SPQ20.all=s;due+=D.length;Q=Q.concat(D.slice(0,6))})}catch(e){}
  let rows=[];try{rows=intentRows()}catch(e){}const hot=rows.filter(r=>r.s.heat>=4);let P=[];try{P=engagers18(hot)}catch(e){}
  const F=S.fm20;const newN=(F&&F.pending&&F.pending.length)||(F&&F.batches&&F.batches[0]&&Date.now()-new Date(F.batches[0].at)<7*864e5?F.batches[0].names.length:0);const newL=F&&F.batches&&F.batches[0]?F.batches[0].names.slice(0,5):[];
  const X=S.liX20;const known=X?X.hits.filter(h=>h.kind==='camp').length:0;
  const av=(n,i)=>'<span class="fc21" style="--s:30px;--h:'+hue(n)+';--i:'+i+'">'+esc(initials(n))+'</span>';
  const T=[{k:'speak',n:due,l:due===1?'message to approve':'messages to approve',s:due?'Each one starts with something useful. Approve, tweak or redraft.':'All caught up. Plato will queue the next ones.',c:'#4c6ef5',ic:'chat',go:'spGo20()',vis:Q.slice(0,4).map((d,i)=>av(((d.x&&d.x.p&&d.x.p.name)||d.x&&d.x.a&&d.x.a.name||'?'),i)).join('')},
    {k:'hot',n:hot.length,l:hot.length===1?'organisation leaning in':'organisations leaning in',s:hot.length?'Reply while it is warm: '+hot.slice(0,2).map(r=>r.a.name).join(' and ')+'.':'Nobody hot yet. Accepts, clicks and replies land here first.',c:'#e03131',ic:'bolt',go:"go('signals')",vis:P.slice(0,4).map((x,i)=>x.photo?'<img class="fc21" src="'+esc(x.photo)+'" style="--s:30px;--i:'+i+'" alt="">':av(x.name,i)).join('')},
    {k:'new',n:newN,l:newN===1?'new prospect found':'new prospects found',s:newN?'Fresh brands that fit, none you have seen before.':'Press Find More Prospects for a fresh set.',c:'#0ca678',ic:'radar',go:'fmOpen20()',vis:newL.map((n,i)=>'<span class="hn21-lg" style="--i:'+i+'">'+logo(n,30)+'</span>').join('')},
    {k:'know',n:X?known||X.hits.length:0,l:X?(known?'people you know in your campaigns':'people you know at prospects'):'Who do you already know?',s:X?'Warm introductions beat cold messages. Start here.':'Upload your LinkedIn export to start warm.',c:'#0a66c2',ic:'people',go:"go('signals');setTimeout(()=>{const e=document.getElementById('lix');if(e)e.scrollIntoView({behavior:'smooth'})},300)",vis:''}];
  const done=T.filter(t=>t.k!=='know'&&!t.n).length;
  const tick=(()=>{const A=[];rows.slice(0,12).forEach(r=>(r.a.signals||[]).filter(s=>s.person).slice(-2).forEach(s=>A.push({a:r.a.name,p:s.person,t:s.type,d:s.date})));return A.sort((a,b)=>String(b.d).localeCompare(String(a.d))).slice(0,12)})();
  return '<section class="hn21"><div class="hn21-h"><div><span class="hn21-k">'+ico('clock')+'Your ten minutes today</span><h2>Four things, then you are done.</h2></div><div class="hn21-ring" style="--p:'+Math.round(done/3*100)+'"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27"/></svg><b>'+done+'/3</b><small>clear</small></div></div>'+
    '<div class="hn21-g">'+T.map((t,i)=>'<button class="hn21-t" style="--c:'+t.c+';--i:'+i+'" onclick="'+t.go+'"><span class="hn21-i">'+ico(t.ic)+'</span><b class="hn21-n">'+(t.k==='know'&&!X?'':t.n)+'</b><span class="hn21-l">'+esc(t.l)+'</span><small>'+esc(t.s)+'</small><span class="hn21-v">'+t.vis+'</span><span class="hn21-go">'+ico('arrow')+'</span></button>').join('')+'</div>'+
    (tick.length?'<div class="hn21-live"><span class="dot"></span><b>Live</b><div class="hn21-tk"><div>'+tick.concat(tick).map(x=>'<span>'+av(x.p,0)+'<b>'+esc(x.p)+'</b> '+esc(((ACT18[x.t]||['',x.t])[1]||'').toLowerCase())+' · '+esc(x.a)+' <i>'+esc(rel(String(x.d).slice(0,10)))+'</i></span>').join('')+'</div></div></div>':'')+'</section>'}
  finally{homeNow21.busy=0}}
