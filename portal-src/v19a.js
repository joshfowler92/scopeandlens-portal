/* ═══════════ v19a: Speak with prospects, Who is warming up, Insights & Signals, Reports and Team ═══════════ */

/* ── Amplify saying "already waiting to go" means it is queued, not a failure ── */
(function(){const f=ampCall;ampCall=async function(action,payload){try{return await f(action,payload)}catch(e){const m=String((e&&e.message)||e||'');if(action==='send'&&/already waiting to go|already queued|already in the queue|already (been )?sent/i.test(m)){const id=(m.match(/id ([0-9a-f-]{8,})/i)||[])[1]||'';return{ok:true,dup:true,ref:id}}throw e}}})();

/* ── heat for one person comes only from what they actually did ── */
const PH18={li_accept:2,email_open:1,email_click:2,ad_click:2,visit:2,web:2,li_reply:3,reply:3,call:3,meeting:4};
function personHeat18(a,name){let h=0,n=0;(a&&a.signals||[]).forEach(s=>{if(!s.person||!sameName18(s.person,name))return;const v=PH18[s.type];if(v){h=Math.max(h,v);n++}});return Math.min(5,h+(n>=4?1:0))}
const ACT18={li_accept:['linkedin','Accepted'],li_reply:['chat','Replied on LinkedIn'],reply:['mail','Replied by email'],email_open:['eye','Opened'],email_click:['link','Clicked'],meeting:['calendar','Meeting'],call:['phone','Call'],ad_click:['megaphone','Clicked an ad'],visit:['eye','Visited your site'],web:['eye','Visited your site']};

/* ── Who is warming up ── */
function engagers18(rows){const out=[];rows.forEach(r=>{const a=r.a;const m={};(a.signals||[]).forEach(s=>{if(!s.person||!PH18[s.type]||s.type==='reply_no')return;const k=norm(s.person);(m[k]=m[k]||{name:s.person,acts:[],last:''}).acts.push(s);if(String(s.date)>m[k].last)m[k].last=String(s.date)});
  Object.values(m).forEach(x=>{const dm=(a.people||[]).find(p=>sameName18(p.name,x.name));out.push({a,name:x.name,role:(dm&&dm.role)||'',dm,heat:personHeat18(a,x.name),acts:x.acts,last:x.last,photo:(dm&&dm.photo)||photoByName18(x.name,a)})})});
  return out.sort((x,y)=>y.heat-x.heat||String(y.last).localeCompare(String(x.last)))}
function pTile18(x,i){const H=HEAT.find(h=>h.n===x.heat)||HEAT[5];const types=[...new Set(x.acts.map(s=>s.type))].filter(t=>ACT18[t]).slice(0,4);
  const on=x.dm?"personTimeline18('"+x.a.id+"','"+x.dm.id+"')":"openAccount('"+x.a.id+"')";
  return '<button class="ptl19" style="--c:'+H.c+';--i:'+i+'" onclick="'+on+'"><span class="ptl19-av">'+(x.photo?'<img src="'+esc(x.photo)+'" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.textContent=\''+esc(initials(x.name))+'\'">':esc(initials(x.name)))+'<i>'+logo(x.a,20)+'</i></span>'+
    '<b>'+esc(x.name)+'</b><small>'+esc([x.role,x.a.name].filter(Boolean).join(' · '))+'</small>'+(x.dm?'<em class="ptl19-dm">'+ico('target')+'Decision maker</em>':'')+
    '<span class="ptl19-h"><i style="width:'+(x.heat*20)+'%"></i></span><span class="ptl19-l">'+esc(H.l)+' · '+esc(rel(String(x.last).slice(0,10)))+'</span>'+
    '<span class="ptl19-a">'+types.map(t=>'<span data-tip="'+esc(ACT18[t][1])+'">'+ico(ACT18[t][0])+'</span>').join('')+'</span></button>'}
let SG19_TAB='people';
(function(){const f=VIEWS.signals;VIEWS.signals=function(){let h=String(f.apply(this,arguments));h=h.replace('Signals and <span class="serif">intent.</span>','Who is <span class="serif">warming up.</span>');
  if(h.indexOf('sg18-all')<0)return h;const rows=intentRows();const P=engagers18(rows);
  h=h.replace(/<div class="sg18-ca">[\s\S]*?<\/div><\/div>/g,m=>'</div>').replace(/<section class="sg18-all">[\s\S]*?<\/section>/,
    '<section class="sg18-all"><div class="row between wrap" style="gap:10px;margin-bottom:12px"><h2 class="sg18-t">Everyone engaging</h2>'+seg([['people','People · '+P.length],['brands','Organisations · '+rows.length]],SG19_TAB,"SG19_TAB=$;go('signals',null,true)")+'</div>'+
    (SG19_TAB==='people'?(P.length?'<div class="ptl19-g">'+P.slice(0,60).map(pTile18).join('')+'</div>':'<div class="card empty">'+ico('pulse')+'<b>Nobody yet</b><p>As people at your campaign brands accept, reply or click, they show up here.</p></div>'):
      '<div class="sg18-tw"><table class="sg18-tb"><thead><tr><th>Organisation</th><th>Intent</th><th>People engaging</th><th>Last</th><th></th></tr></thead><tbody>'+rows.map(sgRow18).join('')+'</tbody></table></div>')+'</section>');
  return h}})();
(function(){const f=sgRow18;sgRow18=function(r){return f(r).replace(/<td onclick="event\.stopPropagation\(\)">[\s\S]*?<\/td><\/tr>$/,'<td><span class="link small">View company intent</span></td></tr>')}})();
/* the dial: the people engaging, not channel bars, and one clear button */
(function(){const f=dialHTML;dialHTML=function(id){let h=f(id);const a=accountById(id);if(!a)return h;try{h=h.replace(chBars(a),'')}catch(e){}
  const P=engagers18([{a}]).slice(0,5);
  const ppl='<div class="dl-pp"><small>Who is engaging</small>'+(P.length?P.map(x=>{const t=x.acts.slice().sort((p,q)=>String(q.date).localeCompare(String(p.date)))[0];return '<div>'+(x.photo?'<img src="'+esc(x.photo)+'" alt="" referrerpolicy="no-referrer">':'<span>'+esc(initials(x.name))+'</span>')+'<span class="grow"><b>'+esc(x.name)+'</b><em>'+esc((ACT18[t.type]||['',t.type])[1])+' · '+esc(rel(String(t.date).slice(0,10)))+'</em></span>'+(x.dm?'<i data-tip="Decision maker">'+ico('target')+'</i>':'')+'</div>'}).join(''):'<p>Nobody named yet. Accepts and replies show the person here.</p>')+'</div>';
  return h.replace(/<div class="dl-f">[\s\S]*<\/div>$/,ppl+'<div class="dl-f"><button class="btn btn-primary btn-sm grow" onclick="openAccount(\''+a.id+'\')">'+ico('eye')+'View company intent</button></div>')}})();

/* ── Insights & Signals ── */
const GUIDES18=[['winning-new-business-in-the-age-of-slop','Winning new business in the age of slop','Our guide','#3333ff'],['the-permissionless-prospecting-playbook','The Permissionless Prospecting Playbook','Prospecting','#e8590c'],['why-your-credentials-deck-is-losing-you-pitches','Why your credentials deck is losing you pitches','Storytelling','#2f9e44']];
const CHOOSE18={leadership:['user','A new leader is setting their agenda','Send a short “first 90 days” view on {prob} at {brand}. New leaders want ideas before they want agencies.'],
  agency:['flag','The agency roster is moving','Share one useful point of view on {prob} before the brief lands. Be the agency they already know.'],
  pitch:['flag','They are reviewing agencies','Send something genuinely useful now, so your name is on the list before it is written.'],
  results:['chart','Fresh results, fresh budgets','Point to where {prob} shows up in their own numbers. One chart, one line, no pitch.'],
  launch:['sparkle','Something new just launched','A quick, honest teardown of how it lands against rivals. Useful, and hard to ignore.'],
  brand:['sparkle','New brand work under way','Share what you have seen work for brands facing {prob}. Generous, specific, short.'],
  deal:['layers','New owners, new plans','Offer a fresh-eyes audit. New owners look hard at every supplier in year one.'],
  expansion:['target','They are growing','Show how {prob} gets harder at scale, with one example from your work.'],
  restructure:['loop','Things are changing inside','Lead with empathy and something that saves them time. Don’t pitch into a restructure.'],
  likely:['radar','A review looks likely','They have been with their agency a long time. Be known, useful and liked before it starts.']};
function chooseCards18(){const c=curCamp();const prob=((L_PROBLEMS[(c&&c.problem)||(S.setup.profile.problems||[])[0]]||{}).short)||'the problem you solve';const out=[];const seen=new Set();
  insNews18().filter(x=>x.on).concat(insNews18().filter(x=>!x.on)).forEach(x=>{if(out.length>=6||seen.has(x.p.name))return;const T=CHOOSE18[x.n.type];if(!T)return;if(x.n.type==='agency'&&notNow18(x.p))return;seen.add(x.p.name);out.push({p:x.p,T,n:x.n})});
  campTargets(c||{targets:[]}).forEach(a=>{const p=PROSPECTS.find(q=>norm(q.name)===norm(a.name));if(!p||out.length>=6||seen.has(p.name))return;if(pitch18(p).lvl==='high'){seen.add(p.name);out.push({p,T:CHOOSE18.likely,n:null})}});
  return out.map((x,i)=>{const q="'"+esc(x.p.name).replace(/'/g,"\\'")+"'";const line=x.T[2].replace('{prob}',prob).replace('{brand}',x.p.name);
    return '<div class="ch18c" style="--i:'+i+'"><div class="ch18c-h">'+logo(x.p.name,34)+'<span class="grow"><b>'+esc(x.p.name)+'</b><small>'+ico(x.T[0])+esc(x.T[1])+'</small></span></div>'+(x.n?'<p class="ch18c-n">'+esc(x.n.text)+'</p>':'')+'<div class="ch18c-l">'+ico('chat')+'<span>'+esc(line)+'</span></div><div class="ch18c-f">'+plBtn('Write me a short, useful first message to '+x.p.name+'. Context: '+(x.n?x.n.text:'a review looks likely')+'. Angle: '+line,'Draft the message')+'<button class="link small" onclick="openBrand('+q+')">See the brand</button></div></div>'}).join('')}
function prospectsIns18(){const c=curCamp();const tg=campTargets(c||{targets:[]});if(!tg.length)return '';
  return '<section class="ipr19"><div class="cv2-sh"><h2>Your <span class="serif">prospects.</span></h2><span>The brands on '+esc((c&&c.name)||'your campaign')+', and what is true about them right now</span></div><div class="ipr19-g">'+
    tg.slice(0,12).map((a,i)=>{const p=PROSPECTS.find(q=>norm(q.name)===norm(a.name))||{name:a.name,sub:a.sub};const pl=p.sector?pitch18(p):null;const nn=p.sector?notNow18(p):null;const n=p.sector?bestNews18(p)[0]:null;const r=p.intel&&intelOn()?p.intel:null;const q="'"+esc(a.name).replace(/'/g,"\\'")+"'";
      return '<button class="ipr19-c" style="--i:'+i+'" onclick="'+(p.sector?'openBrand('+q+')':'openAccount(\''+a.id+'\')')+'">'+(p.sector?cover18(p):'<div class="pb-cov" style="--h:'+hue(a.name)+'"><span class="pb-lg">'+logo(a,46)+'</span></div>')+'<div class="ipr19-b"><b>'+esc(a.name)+'</b>'+
        '<span class="ipr19-ch">'+(pl?'<em class="pl18-'+pl.lvl+'">'+ico('radar')+'Pitch: '+esc(pl.l)+'</em>':'')+(r&&r.agency?'<em>'+ico('people')+esc(r.agency)+'</em>':'')+(nn?'<em class="nn">'+ico('clock')+'Not now</em>':'')+'</span>'+
        (n?'<small>'+esc(L_TRIGGER_LABELS[n.type]||'News')+' · '+esc(fmtYM(String(n.date).slice(0,7)))+': '+esc(String(n.text).slice(0,90))+'</small>':a.news&&a.news.text?'<small>'+esc(L_TRIGGER_LABELS[a.news.type]||'News')+': '+esc(String(a.news.text).slice(0,90))+'</small>':'<small>No headline lately</small>')+'</div></button>'}).join('')+'</div></section>'}
(function(){const f=VIEWS.insights;VIEWS.insights=function(){let h=String(f.apply(this,arguments));
  h=h.replace('What is <span class="serif">moving.</span>','Insights &amp; <span class="serif">Signals.</span>').replace(/<section class="in18-win">[\s\S]*?<\/section>/,'').replace(/<section class="in18-sl">[\s\S]*?<\/section>/,'');
  const sig='<div class="cv2-sh in18-sh"><h2>The <span class="serif">signals.</span></h2><span>News, new leaders, agency moves and pitches, newest first</span></div>';
  const i=h.indexOf('<div class="ib18">');if(i>-1)h=h.slice(0,i)+prospectsIns18()+sig+h.slice(i);
  const cc=chooseCards18();
  h+=(cc?'<section class="ch18s"><div class="cv2-sh"><h2>Use it to help them <span class="serif">choose you.</span></h2><span>Each signal is a reason to start a conversation. Here is how.</span></div><div class="ch18g">'+cc+'</div></section>':'')+
    '<section class="gd18"><div class="cv2-sh"><h2>Guides from Scope &amp; <span class="serif">Lens.</span></h2><span>Free to download, and to share with your team</span></div><div class="gd18-g">'+GUIDES18.map((g,i)=>'<a class="gd18-c" style="--c:'+g[3]+';--i:'+i+'" href="/guides/'+g[0]+'.pdf" target="_blank" rel="noopener" download><span class="gd18-pg"><img src="/guides/previews/'+g[0]+'-2.jpg" alt="" loading="lazy"><img src="/guides/previews/'+g[0]+'-1.jpg" alt="" loading="lazy"></span><small>'+g[2]+' · PDF</small><b>'+g[1]+'</b><span class="gd18-d">'+ico('download')+'Download</span></a>').join('')+'</div></section>';
  return h}})();

/* ── Reports: the performance, visual, and one snapshot ── */
VIEWS.reports=function(){const C=realCamps().length?realCamps():S.campaigns;if(!C.length)return secHead('reports','Your <span class="serif">performance.</span>')+'<div class="card empty">No campaigns yet.</div>';
  if(!REP18.camp||REP18.camp==='all'||!C.some(c=>c.id===REP18.camp))REP18.camp=(C.find(campLive)||C[0]).id;const c=C.find(x=>x.id===REP18.camp);const x=campPerf(c);
  const T=[['send','People reached',x.people],['pulse','Engaging',x.eng],['chat','Conversations',x.talks+x.meet],['layers','Deals',x.opps.length],['pound','Pipeline',money(x.oppVal,true)],['trophy','Won',money(x.wonVal,true)]];
  return secHead('reports','Your <span class="serif">performance.</span>','<button class="btn btn-primary btn-sm" onclick="downloadSnapshotPDF()">'+ico('download')+'Performance snapshot PDF</button><button class="btn btn-ghost btn-sm" onclick="copyText(repText(),this)">'+ico('copy')+'Copy a summary</button>')+
    '<div class="rp19-c">'+C.map(k=>{const y=campPerf(k);return '<button class="'+(k.id===c.id?'on':'')+'" onclick="REP18.camp=\''+k.id+'\';go(\'reports\',null,true)"><span class="cr18-st '+(campLive(k)?'live':'')+'">'+(campLive(k)?'<i></i>Live':'Building')+'</span><b>'+esc(k.name)+'</b><small>'+y.eng+' engaging · '+money(y.oppVal,true)+' pipeline</small></button>'}).join('')+'</div>'+
    '<div class="rp19-perf">'+perfBody18(c)+'</div>'};
VIEWS.reports_after=function(){try{initSegs&&initSegs();count18&&count18()}catch(e){}};
/* Campaigns: manage them there; performance lives in Reports */
(function(){const f=campRow18;campRow18=function(c){return f(c).replace(/onclick="CAMP18_OPEN=CAMP18_OPEN===[^"]*"\s*aria-expanded="(true|false)">([\s\S]*?)(Hide|Performance)<\/button>/,'onclick="REP18.camp=\''+c.id+'\';go(\'reports\')">$2Performance</button>').replace(/<div class="cr18-perf">[\s\S]*<\/div><\/article>$/,'</article>')}})();
(function(){const f=VIEWS.camps;VIEWS.camps=function(){return String(f.apply(this,arguments)).replace('Tap Performance on any campaign to see what it is producing.','Performance for every campaign lives in Reports.').replace(/<button class="btn btn-line btn-sm" onclick="go\('reports'\)">[\s\S]*?Make a report<\/button>/,'<button class="btn btn-line btn-sm" onclick="go(\'reports\')">'+ico('chart')+'See performance</button>')}})();

/* ── Team: the companies being spoken to, tap one for the people ── */
let TM19_OPEN=null;
function teamCos18(){const by=new Map();realCamps().forEach(c=>campTargets(c).forEach(a=>{const o=by.get(a.id)||{a,ppl:new Map(),owners:new Set()};const own=(c.assign||{})[a.name]||c.owner||ME();o.owners.add(own);(a.people||[]).forEach(p=>o.ppl.set(p.id,{p,heat:personHeat18(a,p.name),own}));by.set(a.id,o)}));
  const L=[...by.values()].map(o=>Object.assign(o,{heat:Math.max(0,...[...o.ppl.values()].map(x=>x.heat))})).sort((x,y)=>y.heat-x.heat||y.ppl.size-x.ppl.size);
  if(!L.length)return '';const open=L.find(o=>o.a.id===TM19_OPEN);
  return '<div class="card tm19"><div class="card-h"><h3>Who we are talking to</h3><span class="muted small">'+L.length+' organisations · tap one to see the people</span></div><div class="tm19-g">'+
    L.slice(0,40).map((o,i)=>{const H=HEAT.find(h=>h.n===o.heat)||HEAT[5];return '<button class="tm19-c'+(o.a.id===TM19_OPEN?' on':'')+'" style="--c:'+H.c+';--i:'+i+'" onclick="TM19_OPEN=TM19_OPEN===\''+o.a.id+'\'?null:\''+o.a.id+'\';const el=document.getElementById(\'teamBody\');if(el)el.innerHTML=teamHTML()">'+logo(o.a,40)+'<b>'+esc(o.a.name)+'</b><small>'+o.ppl.size+' '+(o.ppl.size===1?'person':'people')+'</small><span class="tm19-h">'+(o.heat?esc(H.l):'Not engaged yet')+'</span></button>'}).join('')+'</div>'+
    (open?'<div class="tm19-p"><div class="row between"><b>'+esc(open.a.name)+'</b><button class="link small" onclick="openAccount(\''+open.a.id+'\')">View company intent</button></div>'+[...open.ppl.values()].map(x=>'<div class="tm19-r">'+(x.p.photo?'<img src="'+esc(x.p.photo)+'" alt="">':'<span>'+esc(initials(x.p.name))+'</span>')+'<span class="grow"><b>'+esc(x.p.name)+'</b><small>'+esc(x.p.role||'')+'</small></span><small class="muted">'+esc(nameOf(x.own))+'</small>'+(x.heat?heatDots(x.heat):'<span class="muted small">Not engaged yet</span>')+'</div>').join('')+'</div>':'')+'</div>'}
(function(){const f=teamHTML;teamHTML=function(){let h=String(f.apply(this,arguments));const a=h.indexOf('<div class="card jmap-card">');const b=h.indexOf('<div class="two"',a);
  if(a>-1&&b>a)h=h.slice(0,a)+teamCos18()+h.slice(b);else if(a<0){const b2=h.indexOf('<div class="two"');if(b2>-1)h=h.slice(0,b2)+teamCos18()+h.slice(b2)}
  return h.replace(/<span class="heat-e h0" title="Cold"><em>⚪<\/em>Cold<\/span>/g,'<span class="muted small">Not engaged yet</span>')}})();
