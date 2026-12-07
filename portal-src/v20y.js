/* ═══════════ v20y: invitations, not pitches (Matt Lakajev's host model, inside Plato's campaigns), pitch logic that
   agrees with itself, your network as a side panel, and the "Built with" insight back on every brand ═══════════ */

/* ── 1. Is a brand reviewing its agencies now, or did it just appoint one? One answer, used everywhere ── */
const MONTHS21=864e5*30.4;
function evDate21(s){const d=new Date(String(s||'').length===7?s+'-01':s);return isNaN(d)?null:d}
function move21(p){if(!p||!p.name)return null;const now=Date.now();let best=null;const take=(o)=>{if(!best||o.t>best.t)best=o};
  try{(newsOf18(p)||[]).forEach(n=>{const d=evDate21(String(n.date).slice(0,10));if(!d||now-d>12*MONTHS21)return;const t=(n.text||'')+' '+(n.title||'');
    const ag=/agenc|media|creative|account|pitch|tender|review/i.test(t)||n.type==='agency';if(!ag)return;
    if(/\b(appoint|appoints|appointed|hires|hired|names|named|picks|picked|chooses|chose|selects|selected|wins|won|awarded|moves .{0,30} to|consolidat|hands .{0,20} to|retain)/i.test(t))take({k:'moved',t:+d,why:t.replace(/\s+/g,' ').trim().slice(0,140),d});
    else if(/\b(review|pitch|tender|search(es|ing)? for|seeks|looking for|calls? for)\b/i.test(t))take({k:'review',t:+d,why:t.replace(/\s+/g,' ').trim().slice(0,140),d})})}catch(e){}
  try{const pr=int2P(p.name);((pr&&pr.sp)||[]).forEach(s=>{const d=evDate21(s.date)||evDate21((String(s.q||'').match(/(20\d\d)/)||[])[1]+'-06');if(!d)return;const open=!s.win||/review|ongoing|tbc|tbd|pending|open/i.test(s.win);
    take({k:open?'review':'moved',t:+d,why:open?'Media review under way'+(s.cons?', run by '+s.cons:''):'Appointed '+s.win+' after a review ('+(s.q||'2026')+')',d})})}catch(e){}
  try{const e=int2Of(p.name);const y=+(e&&e.mv)||0;if(y>=new Date().getFullYear()-1){const pr=int2P(p.name);const m=pr&&pr.mv&&pr.mv[pr.mv.length-1];take({k:'moved',t:+new Date(y+'-06-01'),why:'Moved its UK media to '+((m&&m.t)||e.ag||'a new agency')+' in '+y,d:new Date(y+'-06-01')})}}catch(e){}
  try{const r=p.intel;if(r&&r.last){const d=evDate21(r.last);if(d&&now-d<12*MONTHS21&&/retain|move|consolid|new/i.test(r.move||''))take({k:'moved',t:+d,why:(r.move||'Agency change')+(r.agency?' to '+r.agency:''),d})}}catch(e){}
  return best}
pitch18=(function(f){return function(p){const r=f.apply(this,arguments);const m=move21(p);if(!m)return r;const ticks=(r.ticks&&r.ticks.length?r.ticks:(r.b||[]).map(b=>[1,b]));
  if(m.k==='review')return Object.assign({},r,{lvl:'high',l:'In review now',short:'Reviewing its agencies now',b:[m.why].concat(r.b||[]),ticks:[[1,'Reviewing its agencies now: '+m.why]].concat(ticks),m21:m});
  return Object.assign({},r,{lvl:'low',l:'Low',short:'Just appointed an agency',b:['Just appointed an agency, so another review is unlikely for two to three years'].concat(r.b||[]),ticks:[[0,m.why+'. A brand that has just appointed an agency rarely reviews again for two to three years']].concat(ticks.map(t=>[0,t[1]])),m21:m})}})(pitch18);
timing20=(function(f){return function(p){const m=move21(p);if(m&&m.k==='moved')return {k:'seed',l:'Plant the seed',s:'Just appointed an agency. Be useful now, so you are first in line next time',pts:2,c:'#e8590c'};
  if(m&&m.k==='review')return {k:'now',l:'Good moment',s:'Reviewing its agencies now. Get in touch before the shortlist is set',pts:10,c:'#2f9e44'};return f.apply(this,arguments)}})(timing20);
fmList20=(function(f){return function(){const F=fm20();if(F.sort!=='review'&&F.sort!=='moves')return f.apply(this,arguments);const want=F.sort==='review'?'review':'moved';
  const L=fmAll20().filter(p=>{const m=move21(p);return m&&m.k===want}).sort((a,b)=>move21(b).t-move21(a).t);
  if(!L.length)return '<div class="fm20-empty sm"><p>'+(want==='review'?'None of your new prospects is reviewing its agencies right now. Plato tells you as soon as one starts.':'No recent agency moves among your new prospects. Brands that just moved are listed here so you can plant the seed for next time.')+'</p></div>';
  return '<div class="pb-g fm20-grid">'+L.map(fmCard20).join('')+'</div>'}})(fmList20);

/* ── 2. The brand file: where the data comes from, tucked away, and what their website is built with ── */
brandFile20=(function(f){return function(name){const r=f.apply(this,arguments);try{const el=$('.pk20');if(!el)return r;
  el.querySelectorAll('.pk20-d .tiny.muted').forEach(x=>{if(/Nielsen covers/.test(x.textContent)&&!x.closest('details')){const d=document.createElement('details');d.className='ds21';d.innerHTML='<summary>'+ico('info')+'Where does this data come from?</summary><p>'+x.innerHTML+' Pitch likelihood comes from the COMvergence Pitch Predictor where it covers a brand, and from Plato’s own estimate where it does not.</p>';x.replaceWith(d)}});
  if(!el.querySelector('.bw21')){const s=el.querySelector('.pk20-s');const html=builtWith21(name);if(s&&html)s.insertAdjacentHTML('beforebegin',html)}}catch(e){}return r}})(brandFile20);
function builtWith21(name){const T=techOf(name);const d=DOMAINS[name]||(findAccountByName(name)||{}).domain||((S.domains||{})[norm(name)])||'';
  if(!T){if(d&&typeof loadTech==='function'&&!builtWith21.asked[d]){builtWith21.asked[d]=1;loadTech([name]).then(()=>{const h=$('.pk20 h2');if(h&&h.textContent===name&&techOf(name))brandFile20(name)})}return d&&typeof API_INFO!=='undefined'&&API_INFO&&API_INFO.tech&&live20()?'<div class="pk20-s bw21"><h3>'+ico('grid')+'Website built with</h3><p class="muted small">Reading '+esc(d)+'…</p></div>':''}
  if(!T.items.length)return '';const G={};T.items.forEach(x=>{(G[x.cat||'Other']=G[x.cat||'Other']||[]).push(x)});const order=['Ecommerce','CMS','Analytics','Advertising','Marketing automation','Email','Personalisation','Payments','CDN','Other'];
  const cats=Object.keys(G).sort((a,b)=>(order.indexOf(a)<0?99:order.indexOf(a))-(order.indexOf(b)<0?99:order.indexOf(b)));
  return '<div class="pk20-s bw21"><h3>'+ico('grid')+'Website built with</h3><div class="bw21-g">'+cats.slice(0,6).map((c,i)=>'<div class="bw21-c" style="--i:'+i+'"><small>'+esc(c)+'</small>'+G[c].slice(0,4).map(x=>'<span><i style="--h:'+hue(x.name)+'">'+esc(initials(x.name))+'</i>'+esc(x.name)+'</span>').join('')+'</div>').join('')+'</div><small class="muted">'+(T.src==='builtwith'?'From BuiltWith':'Read from their home page')+(T.ts?', '+esc(rel(String(T.ts).slice(0,10))):'')+'. Useful for spotting what they invest in, and what they might need next.</small></div>'}
builtWith21.asked={};

/* ── 3. Your network: a side panel in Engagement & Intent, never in the way of who is engaging ── */
VIEWS.launch=(function(f){return function(){let h=String(f.apply(this,arguments));h=h.replace(/<section class="lix2[01][^"]*"[^>]*>[\s\S]*?<\/section>/g,'');return h}})(VIEWS.launch);
let LIS21={g:'all',sec:''};
function liSide21(){const X=S.liX20;
  if(!X)return '<aside class="ls21 empty" id="lix"><span class="ls21-lg">'+logo({name:'LinkedIn',domain:'linkedin.com'},40)+'</span><h3>Who do you already know?</h3><p>Upload your LinkedIn export and Plato shows the people you know at your prospects, campaigns first.</p><label class="btn btn-primary btn-sm">'+ico('upload')+'Upload your export<input type="file" accept=".zip,.csv" multiple hidden onchange="liImport20([...this.files])"></label><div id="liX20s" class="small"></div><details class="lix20-how"><summary>'+ico('info')+'How to get it</summary><ol><li>LinkedIn: <b>Me</b>, <b>Settings &amp; Privacy</b>, <b>Data privacy</b>.</li><li><b>Get a copy of your data</b>, tick Connections and Messages.</li><li>Download the zip they email you, then drop it here.</li></ol></details></aside>';
  const O=liGroups20();const G={all:O,camp:O.filter(o=>o.camp),high:O.filter(o=>!o.camp&&o.high),fit:O.filter(o=>!o.camp&&!o.high&&o.fit>=60)};const ppl=O.reduce((s,o)=>s+o.P.length,0);
  const secs={};O.forEach(o=>{const k=o.sec||'other';secs[k]=(secs[k]||0)+1});const L=(G[LIS21.g]||O).filter(o=>!LIS21.sec||(o.sec||'other')===LIS21.sec);
  return '<aside class="ls21" id="lix"><header><span class="ls21-lg">'+logo({name:'LinkedIn',domain:'linkedin.com'},34)+'</span><div class="grow"><small>Your network</small><b>'+ppl+' people at '+O.length+' prospects</b></div><button class="icon-btn" onclick="liMenu21(event)" aria-label="Your LinkedIn data">'+ico('more')+'</button></header>'+
    '<div class="ls21-g">'+[['all','All',O.length],['camp','In campaigns',G.camp.length],['high','Likely to pitch',G.high.length],['fit','Strong fit',G.fit.length]].map(([k,l,n])=>'<button class="'+(LIS21.g===k?'on':'')+'" onclick="LIS21.g=\''+k+'\';liSideRedraw21()">'+l+' <em>'+n+'</em></button>').join('')+'</div>'+
    '<select class="inp ls21-s" onchange="LIS21.sec=this.value;liSideRedraw21()"><option value="">Every industry</option>'+Object.entries(secs).sort((a,b)=>b[1]-a[1]).map(([k,n])=>'<option value="'+k+'"'+(LIS21.sec===k?' selected':'')+'>'+esc(k==='other'?'Not known':secLabel(k))+' ('+n+')</option>').join('')+'</select>'+
    '<div class="ls21-l">'+(L.length?L.slice(0,14).map((o,i)=>'<button class="ls21-o" style="--i:'+i+'" onclick="liOrg21(\''+jsq(o.org)+'\')">'+logo(o.org,34)+'<span class="grow"><b>'+esc(o.org)+'</b><small>'+esc(o.P.slice(0,2).map(h=>h.name).join(', '))+(o.P.length>2?' +'+(o.P.length-2):'')+'</small></span>'+(o.camp?'<em class="b camp">Campaign</em>':o.high?'<em class="b high">Pitch</em>':'')+'<span class="n">'+o.P.length+'</span></button>').join(''):'<p class="muted small">Nobody in this group.</p>')+'</div>'+
    (L.length>14?'<button class="btn btn-line btn-sm ls21-all" onclick="liAll21()">See all '+L.length+' organisations</button>':'')+'</aside>'}
function liSideRedraw21(){const el=$('#lix');if(el)el.outerHTML=liSide21()}
function liMenu21(e){e.stopPropagation();modal('<h2>Your LinkedIn data</h2><p class="sub">Read '+esc(fmtAgo20(S.liX20.at))+' from '+S.liX20.total.toLocaleString('en-GB')+' connections. Only the people at your prospects are kept.</p><div class="modal-foot" style="justify-content:flex-start;gap:8px"><label class="btn btn-primary">'+ico('upload')+'Upload a newer export<input type="file" accept=".zip,.csv" multiple hidden onchange="closeOverlays();liImport20([...this.files])"></label><button class="btn btn-ghost" onclick="closeOverlays();liRemove20()">'+ico('x')+'Remove it</button></div>')}
function liOrg21(org){const O=liGroups20().find(o=>o.org===org);if(!O)return;const a=findAccountByName(org);const has=h=>a&&(a.people||[]).some(p=>(p.li&&h.li&&p.li.replace(/\/$/,'')===h.li)||norm(p.name)===norm(h.name));
  modal('<div class="lo21"><header>'+logo(org,48)+'<div class="grow"><h2>'+esc(org)+'</h2><small>'+esc(O.sec?secLabel(O.sec):'')+(O.camp?' · in a campaign':O.high?' · likely to pitch':'')+'</small></div></header><p class="sub">People you know here. Check each profile first: people move on.</p>'+
    '<div class="lx21-p">'+O.P.map(h=>'<div><span class="av">'+esc(initials(h.name))+'</span><div class="grow"><b>'+esc(h.name)+'</b><small>'+esc(h.role||'Role not shared')+'</small>'+(h.msgs?'<small class="m">'+ico('chat')+h.msgs+' message'+(h.msgs===1?'':'s')+(h.lastMsg?', last '+esc(fmtYM(h.lastMsg.slice(0,7))):'')+'</small>':'<small>Connected '+esc(h.on||'')+'</small>')+'</div>'+(h.li?'<a class="icon-btn" href="'+esc(h.li)+'" target="_blank" rel="noopener" data-tip="Check their profile">'+ico('linkedin')+'</a>':'')+(has(h)?'<span class="lix20-ok">'+ico('check')+'Attached</span>':'<button class="btn btn-line btn-xs" onclick="liAttach20(\''+jsq(h.li||h.name)+'\')">'+ico('plus')+'Attach</button>')+'</div>').join('')+'</div>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays();openBrand(\''+jsq(org)+'\')">'+ico('eye')+'Prospect card</button>'+(O.camp?'':'<button class="btn btn-primary" onclick="addToCamp20(\''+jsq(org)+'\')">'+ico('plus')+'Add to campaign</button>')+'</div></div>')}
function liAll21(){modal('<div class="lo21-all">'+liPanel20().replace('id="lix"','id="lixAll"')+'</div>',true)}
liRedraw20=function(){const el=$('#lixAll');if(el){el.outerHTML=liPanel20().replace('id="lix"','id="lixAll"');return}const e2=$('#lix');if(e2)e2.outerHTML=liSide21()};
VIEWS.signals=(function(f){return function(){let h=String(f.apply(this,arguments));h=h.replace(/<section class="lix21[^"]*"[^>]*>[\s\S]*?<\/section>/g,'');
  const i=h.indexOf('<section class="ei21-s">');if(i>-1){const j=h.indexOf('</section>',i)+10;h=h.slice(0,i)+'<div class="ei21-2"><div class="ei21-m">'+h.slice(i,j)+'</div>'+liSide21()+'</div>'+h.slice(j)}
  else{const k=h.indexOf('<div class="ei20">');if(k>-1)h=h.slice(0,k)+'<div class="ei21-2"><div class="ei21-m">'+h.slice(k)+'</div>'+liSide21()+'</div>'}
  return h}})(VIEWS.signals);

/* ── 4. Messages: invite, don't pitch. Host experiences built from a real client result ──
   1-to-1 (the Michelin star): do something valuable for them on a call.  1-to-few (the wine tour): a small private session
   for 6 to 20 people like them.  1-to-many (the New Year's Eve party): a workshop named after the outcome.
   Three messages per invitation: day 1 invite, day 3 a friendly nudge with a bonus, day 5 "no biggie", which gives them an out.
   The year-round rhythm: hello, client twin, case study, last message. Any reply pauses the plan and the conversation takes over. */
function twoTimes21(){const d=new Date();const nx=(dow,h)=>{const x=new Date(d);x.setDate(x.getDate()+((dow-x.getDay()+7)%7||7));if(x-d<2*864e5)x.setDate(x.getDate()+7);x.setHours(h,0,0,0);return x};
  const a=nx(2,10),b=nx(4,14);const f=x=>x.toLocaleDateString('en-GB',{weekday:'long'})+' at '+(x.getHours()>12?x.getHours()-12+'pm':x.getHours()+'am');return 'Are you free '+f(a)+' or '+f(b)+'?'}
function twin21(a){const cs=(()=>{try{return caseFor(a)}catch(e){return null}})();if(!cs||!cs.result)return null;const sector=secLabel((a&&a.sk)||cs.sector||'').toLowerCase();
  return {who:cs.client?W21(cs.client):'another '+sector+' brand',sector,result:W21(cs.result).replace(/\.$/,'').replace(/^./,x=>x.toLowerCase())}}
tok21=function(m,a,p,c,tool){const me=(S.setup.you||'').split(' ')[0];const first=(p&&p.name||'').split(' ')[0]||'there';const tw=twin21(a);const sector=secLabel((a&&a.sk)||(c&&campSecs(c)[0])||'').toLowerCase()||'your sector';
  return String(m||'').replace(/\{first\}/g,first).replace(/\{brand\}/g,a&&a.name||'your team').replace(/\{asset\}/g,tool?tool.n.replace(/^The /,'the '):'what we made').replace(/\{me\}/g,me).replace(/\{agency\}/g,S.setup.agency||'').replace(/\{role\}/g,(p&&p.role)||'')
    .replace(/\{sector\}/g,sector).replace(/\{problem\}/g,W21(PROB().short||'').replace(/\.$/,'')).replace(/\{times\}/g,twoTimes21())
    .replace(/\{twin_line\}/g,tw?'We just worked with '+tw.who+': '+tw.result+'. ':'').replace(/\{how\}/g,tw?'exactly how '+tw.who+' '+tw.result.replace(/^(we |they )/,''):'what we are seeing work for '+sector+' brands right now')}
composeMsg=(function(f){return function(s,a,p,c,o){try{o=Object.assign({},S.compose,o||{});if(s&&s.m&&!o.fresh)return f.apply(this,arguments);c=c||curCamp();
  const P=purposeOf(s);const ch=s&&s.ch;if(!(ch==='email'||ch==='linkedin'))return f.apply(this,arguments);
  const li=ch==='linkedin';const first=(p&&p.name||'').split(' ')[0]||'there';const brand=a&&a.name||'your team';const me=(S.setup.you||'').split(' ')[0];
  const tool=(()=>{try{return (s&&s.w>=6&&c.assets[1]?toolById(c.assets[1]):toolById(c.assets[0]))||toolsFor()[0]}catch(e){return null}})();
  const asset=tool?tool.n.replace(/^The /,'the '):'';const what=tool&&tool.what?you21(W21(String(tool.what).split(/(?<=[.!?])\s/).slice(0,2).join(' '))).replace(/\.$/,''):'';
  const sector=secLabel((a&&a.sk)||S.setup.profile.sectors[0]||'retail').toLowerCase();const prob=W21(PROB().short||'').replace(/\.$/,'');const tw=twin21(a);const ev=hostEv21(c)[0];
  const seed=(o.seed||0)+hsh(brand+(p&&p.name||'')+(s&&s.id||''));const pick=arr=>arr[Math.abs(seed)%arr.length];let L=[],subj='';
  if(P==='connect')return {subject:'',body:W21p('Hi '+first+', I work with '+sector+' brands across the UK on '+prob+'. Would be good to connect. No pitch.'+(me?'\n\n'+me:''))};
  if(P==='thanks'){L.push('Thanks for connecting, '+first+'.');if(tw)L.push('We just worked with '+tw.who+': '+tw.result+'. I’ve got the details on how we did it. Want me to send them through?');else if(tool)L.push('We made '+asset+' for '+brand+': '+what.charAt(0).toLowerCase()+what.slice(1)+'. Want me to send it through?');else L.push('If it’s ever useful, I’m happy to share what we’re seeing work for '+sector+' brands.');
    return {subject:'',body:W21p(L.join(' ')+(me?'\n\n'+me:''))}}
  if(P==='give'||P==='ligive'){if(tw)L.push('We just worked with '+tw.who+': '+tw.result+'.');L.push(tool?(tw?'We’ve made '+asset+' for '+brand+' the same way. ':'We’ve made '+asset+' for '+brand+'. ')+(what?what.charAt(0).toUpperCase()+what.slice(1)+'.':''):'');
    L.push(pick(['It’s yours, no strings. Want me to send it through?','Free, and yours to keep. Shall I send it over?']));subj=pick(['Made this for '+brand,(tool?tool.n.replace(/^The /,''):'Something')+' for '+brand])}
  if(P==='follow'){L.push(ev?'Alongside '+asset+', we’re running '+ev.n+(ev.d?' on '+fmtDate(ev.d):'')+', a small private session for '+sector+' marketing leaders. Everyone who comes also gets '+asset+' run on their own brand. Would you be keen to come?':(tool?'Did '+asset+' reach you? Happy to walk you through what it shows for '+brand+' on a short call. '+twoTimes21():'Happy to talk it through on a short call. '+twoTimes21()));subj=ev?'An invitation':'Re: '+(tool?tool.n.replace(/^The /,''):brand)}
  if(P==='proof'){if(tw){L.push('I’ve just put together a short case study on '+tw.who+': how we did it, the numbers and how long it took.');L.push('Want me to shoot it through?');subj='The numbers on '+tw.who}
    else{L.push('I’ll do something useful for '+brand+' on a 30-minute call: '+(tool?'run '+asset+' on your brand, live, and talk you through what it shows':'a quick read on '+prob+', with three things you could try')+'.');L.push('No pitch. '+twoTimes21());subj='30 minutes, for '+brand}}
  if(P==='idea'){L.push((tw?'I just worked with '+tw.who+', and '+tw.result+'. ':'')+'Would you like to get on a call? I’ll '+(tool?'run '+asset+' on '+brand+' with you':'share three ideas for '+brand)+' in 30 minutes.');L.push(twoTimes21());subj='30 minutes, for '+brand}
  if(P==='checkin'){L.push('This will be my last message about this.');L.push('I can give you a quick read on where '+brand+' stands on '+prob+'. Even if now isn’t the time, it might be useful to know.');L.push('If you’re not interested at all, just let me know. No biggie.');subj='Last one from me'}
  if(!L.length)return f.apply(this,arguments);L=L.filter(Boolean);
  let body='Hi '+first+',\n\n'+(li?L.join(' '):L.join('\n\n'));if(!li)body+='\n\nCheers'+(me?',\n'+me:'');else if(me)body+='\n\n'+me;return {subject:subj,body:W21p(body)}}catch(e){return f.apply(this,arguments)}}})(composeMsg);
/* invitations: three messages each, built from your client results */
const EV_KIND22={
  host:[{w:-2,t:'Invite them to {ev}',m:'Hi {first},\n\n{twin_line}I’m running {ev}{when}, a small private session for {sector} marketing leaders to walk through {how}.\n\nWould you like to come?\n\n{me}'},
        {w:-2,t:'Day 3: a friendly nudge about {ev}',m:'Hi {first}, quick one. Everyone who comes to {ev} also gets {asset} run on their own brand, so you leave with something you can use straight away. Would you be keen to come?\n\n{me}'},
        {w:-1,t:'Day 5: no biggie',m:'Hi {first}, {ev} is coming up soon. Let me know if you’re keen. If not, no biggie at all, and I’ll invite you to the next one.\n\n{me}'}],
  web:[{w:-2,t:'Invite them to {ev}',m:'Hi {first},\n\nI’m running {ev}{when}. I’ll walk you through, step by step, {how}.\n\nWould you like to come?\n\n{me}'},
       {w:-2,t:'Day 3: a friendly nudge about {ev}',m:'Hi {first}, thought I’d flick you this before {ev}. Everyone who comes also gets a copy of {asset}, so you can try it on {brand} the same week. Would you be keen to come?\n\n{me}'},
       {w:-1,t:'Day 5: no biggie',m:'Hi {first}, {ev} is only a few days away. Let me know if you’re keen. If not, no biggie at all, happy to send you the recording.\n\n{me}'}],
  att:[{w:-1,t:'Ask if they are going to {ev}',m:'Hi {first}, are you going to {ev}? A few of us will be there. Would be good to grab a coffee if you’re around.\n\n{me}'}]};
evSync21=function(c){try{c=c||curCamp();const R=c.reach;if(!R||!R.steps||!R.steps.length)return 0;const W=wz20(c);const wk=R.weeks||12;const ch=k=>(R.ch||[]).includes(k);let n=0;const keep=new Set();
  ['att','host','web'].forEach(kind=>(W[kind]||[]).filter(e=>e.n).forEach(e=>{const key=kind+'|'+e.n;keep.add(key);const w=wzWeek20(c,e.d,wk);const via=ch('linkedin')?'linkedin':'email';
    EV_KIND22[kind].forEach((K,i)=>{const id=key+'|'+i;if(R.steps.some(s=>s.ev22===id))return;
      /* replace the older single invitation, unless the person edited it */
      if(i===0){const old=R.steps.find(s=>s.ev21===key&&!s.ev22);if(old&&!old.mine21){R.steps=R.steps.filter(s=>s!==old)}}
      R.steps.push({id:uid(),ch:via,w:Math.max(1,w+K.w),ev20:1,ev21:key,ev22:id,kind21:{att:'1-to-1',host:'1-to-few',web:'1-to-many'}[kind],t:K.t.replace(/\{ev\}/g,e.n),m:K.m.replace(/\{ev\}/g,e.n.replace(/^Our /,'our ')).replace('{when}',e.d?' on '+fmtDate(e.d):'')});n++});
    if(!R.steps.some(s=>s.ev21===key+'|day')){R.steps.push({id:uid(),ch:'event',task:1,w:Math.max(1,w),ev20:1,ev21:key+'|day',t:(kind==='att'?'Meet them at ':'Run ')+e.n,m:kind==='att'?'Find {first} at '+e.n+'. Say hello and mention what you sent.':'Your event. Say hello to everyone from your list who comes, and follow up the next day.'});n++}}));
  R.steps=R.steps.filter(s=>!s.ev21||keep.has(s.ev21.replace(/\|day$/,'')));R.steps.sort((a,b)=>a.w-b.w);if(n)save();return n}catch(e){return 0}};
evSuggest21=function(){return '<div class="evs21"><b>'+ico('sparkle')+'Be the host. People say yes to invitations, not pitches.</b><small>Turn a client result into an experience. Pick a format and Plato writes the invitation, a friendly nudge and a no-pressure last message into your plan.</small><div>'+
  [['host','A private session','1-to-few · 6 to 20 people','A small group of people in the same seat, walking through one client result'],['web','A workshop','1-to-many · 20 to 300','Named after the outcome, step by step, open to everyone on your list'],['att','A coffee at an event','1-to-1','Meet in person at an event already in their diary']].map(([k,n,lab,d])=>'<button onclick="evAdd21(\''+k+'\',\''+jsq(n)+'\')"><em>'+lab+'</em><b>'+n+'</b><small>'+d+'</small></button>').join('')+'</div></div>'};
tpSave21=(function(f){return function(){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===TP21.id);if(s)s.mine21=1;return f.apply(this,arguments)}})(tpSave21);
setTimeout(()=>{try{(S.campaigns||[]).forEach(c=>evSync21(c))}catch(e){}},3000);
IC.more=IC.more||'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>';
