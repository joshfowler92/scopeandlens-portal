/* ═══════════ v20x: messages that read like a person wrote them, events at the heart of every campaign,
   templates you can see and edit, a map of events, and a Speak To Prospects that explains itself ═══════════
   How Plato writes, in one breath: lead with them, not you. Say plainly what you are giving and why it is useful now.
   Free, no strings. One easy question. Invite people to things you host: 1-to-1 (a coffee at an event they are at),
   1-to-few (a small breakfast or roundtable with peers), 1-to-many (a short webinar or LinkedIn Live). */

const W21=t=>String(t||'').replace(/\s+/g,' ').replace(/\s+([.,!?])/g,'$1').replace(/\.\./g,'.').trim();
function you21(t){return String(t||'').replace(/\bfrom them\b/g,'from you').replace(/\btheir\b/g,'your').replace(/\bthey\b/g,'you').replace(/\bthem\b/g,'you').replace(/\bThey\b/g,'You').replace(/\bTheir\b/g,'Your')}
function tok21(m,a,p,c,tool){const me=(S.setup.you||'').split(' ')[0];const first=(p&&p.name||'').split(' ')[0]||'there';
  return String(m||'').replace(/\{first\}/g,first).replace(/\{brand\}/g,a&&a.name||'your team').replace(/\{asset\}/g,tool?tool.n.replace(/^The /,'the '):'what we made').replace(/\{me\}/g,me).replace(/\{agency\}/g,S.setup.agency||'').replace(/\{role\}/g,(p&&p.role)||'')}
function hostEv21(c){try{const W=wz20(c);return (W.host||[]).concat(W.web||[]).filter(e=>e.n)}catch(e){return []}}
composeMsg=(function(f){return function(s,a,p,c,o){
  try{c=c||curCamp();o=Object.assign({},S.compose,o||{});const tool=(()=>{try{return (s&&s.w>=6&&c.assets[1]?toolById(c.assets[1]):toolById(c.assets[0]))||toolsFor()[0]}catch(e){return null}})();
    /* a touchpoint with its own words (yours, or an event invitation) */
    if(s&&s.m&&!o.fresh){const body=tok21(s.m,a,p,c,tool);return {subject:s.subj?tok21(s.subj,a,p,c,tool):(s.ev20?'An invitation for '+(a&&a.name||'you'):'For '+(a&&a.name||'you')),body:W21p(body)}}
    const P=purposeOf(s);const ch=s&&s.ch;if(!(ch==='email'||ch==='linkedin')||!['connect','thanks','give','ligive','follow','proof','checkin','idea'].includes(P))return f.apply(this,arguments);
    const li=ch==='linkedin';const first=(p&&p.name||'').split(' ')[0]||'there';const brand=a&&a.name||'your team';const me=(S.setup.you||'').split(' ')[0];
    const seed=(o.seed||0)+hsh((brand)+(p&&p.name||'')+(s&&s.id||''));const pick=arr=>arr[Math.abs(seed)%arr.length];
    const sector=secLabel((a&&a.sk)||S.setup.profile.sectors[0]||'retail').toLowerCase().replace(/ and /g,' and ');
    const prob=W21(PROB().short||'').replace(/\.$/,'');const n=o.inc&&o.inc.includes('news')?esNews20(a&&a.news):'';
    const asset=tool?tool.n.replace(/^The /,'the '):'a short piece';const Asset=tool?tool.n:'A short piece';
    const what=tool&&tool.what?you21(W21(String(tool.what).split(/(?<=[.!?])\s/).slice(0,2).join(' '))).replace(/\.$/,''):'';
    const why=tool&&tool.t?you21(W21(tool.t)).replace(/\?$/,'').replace(/\.$/,''):'';const q=(()=>{const m=tool&&String(tool.t||'').match(/[^.?!]*\?/g);return m?you21(W21(m[m.length-1])):''})();
    const cs=(o.inc||[]).includes('case')?caseFor(a):null;const ev=hostEv21(c)[0];
    const short=o.len==='short';const warm=o.tone==='warm';
    let L=[],subj='';
    if(P==='connect'){/* a LinkedIn note: short, no link, no pitch */
      L.push(n?pick(['Saw the news about '+n.charAt(0).toLowerCase()+n.slice(1)+'. ','Congratulations on '+n.charAt(0).toLowerCase()+n.slice(1)+'. ']):'');
      L.push(pick(['We work with '+sector+' brands on '+prob+', so '+brand+' is one I follow.','I spend most of my time with '+sector+' brands, mainly on '+prob+'.']));L.push(pick(['Would be good to be connected.','Hope you don’t mind me connecting.']));
      return {subject:'',body:W21p('Hi '+first+', '+L.join(' ')+(me?'\n\n'+me:''))}}
    if(P==='thanks'){L.push('Thanks for connecting, '+first+'.');L.push(tool?'We put together '+asset+' for '+brand+(what?': '+what.charAt(0).toLowerCase()+what.slice(1):'')+'.':'');L.push('Happy to send it over if it’s useful. No strings.');
      return {subject:'',body:W21p(L.join(' ')+(me?'\n\n'+me:''))}}
    if(P==='give'||P==='ligive'){
      L.push(n?pick(['Saw the news about '+n.charAt(0).toLowerCase()+n.slice(1)+', so this felt like good timing.','With '+n.charAt(0).toLowerCase()+n.slice(1)+', I thought this might be useful.']):pick(['We made something for '+brand+' that I think you’ll find useful.','I put something together for '+brand+' and wanted you to have it.']));
      L.push(tool?(n?'We made '+asset+' for '+brand+'. ':Asset+'. ')+(what?what.charAt(0).toUpperCase()+what.slice(1)+'.':''):'');
      if(q&&!short)L.push('It answers one question: '+q.charAt(0).toLowerCase()+q.slice(1));
      if(cs&&cs.client&&cs.result&&!short)L.push('We did the same for '+W21(cs.client)+', and it '+W21(cs.result).replace(/^./,x=>x.toLowerCase()).replace(/\.$/,'')+'.');
      L.push(pick(['It’s free, and yours to keep either way.','No pitch attached, it’s yours to keep.']));L.push(pick(['Want me to send it over?','Shall I send it across?','Would it be useful?']));
      subj=pick([Asset.replace(/^The /,'')+' for '+brand,'Made this for '+brand]);}
    if(P==='follow'){L.push(pick(['Did '+asset+' land OK?','Just checking '+asset+' reached you.']));L.push(q?'The quickest way in is the question it answers: '+q.charAt(0).toLowerCase()+q.slice(1):'');
      L.push(ev&&!short?'We’re also hosting '+ev.n+(ev.d?' on '+fmtDate(ev.d):'')+', a small group, no pitches. Happy to save you a seat.':'');L.push(pick(['Happy to talk it through in 15 minutes if useful.','If it would help, I can walk you through it.']));subj='Re: '+Asset.replace(/^The /,'');}
    if(P==='proof'){if(cs&&cs.client&&cs.result){L.push('A quick one I thought you’d find useful.');L.push('We recently worked with '+W21(cs.client)+': '+W21(cs.result).replace(/\.$/,'')+'.');L.push('There might be something similar in it for '+brand+'.');L.push('Worth a conversation?')}
      else{L.push('I’ve been thinking about '+brand+' and '+prob+'.');L.push(ev?'It’s the topic at '+ev.n+(ev.d?' on '+fmtDate(ev.d):'')+', a small group of people in your seat. Would you like to come?':'Would a short conversation help? No pitch, just ideas.')}subj='A result you might like';}
    if(P==='checkin'){L.push(pick(['How are things shaping up at '+brand+'?','Hope the quarter is going well at '+brand+'.']));L.push(ev?'We’re hosting '+ev.n+(ev.d?' on '+fmtDate(ev.d):'')+'. It’s small, a handful of people in your seat, no pitches. I’d love you to come.':'If there’s anything we can help with, even a second opinion, I’m here.');L.push(ev?'Shall I save you a seat?':'');subj=ev?'An invitation':'Quick one';}
    if(P==='idea'){L.push('One idea for '+brand+(why?': '+why.charAt(0).toLowerCase()+why.slice(1):'')+'.');L.push('Worth 15 minutes to talk it through?');subj='An idea for '+brand;}
    const greet=o.tone==='formal'?(li?'Hello ':'Dear ')+first+',':'Hi '+first+',';L=L.filter(Boolean);
    let body=greet+'\n\n'+(li?L.join(' '):L.join('\n\n'));if(!li)body+='\n\n'+(o.sign||(warm?'Speak soon':'Cheers'))+(me?',\n'+me:'');else if(me)body+='\n\n'+me;
    return {subject:subj,body:W21p(body)}}catch(e){return f.apply(this,arguments)}}})(composeMsg);
function W21p(b){return String(b).replace(/[ \t]{2,}/g,' ').replace(/ +\n/g,'\n').replace(/\n{3,}/g,'\n\n').replace(/\.\./g,'.').replace(/ —|— /g,', ').trim()}

/* ── events: every event the person adds is in the plan, with a host-led invitation ── */
const EV_KIND21={att:{w:-1,t:'Ask if they are going to {ev}',m:'Hi {first}, are you going to {ev}? A few of us will be there. Would be good to grab a coffee and say hello if you’re around.\n\n{me}',ch:'linkedin',k:'1-to-1'},
  host:{w:-2,t:'Invite them to {ev}',m:'Hi {first},\n\nWe’re hosting {ev}{when}: a small group of people in your seat from {sector} brands, one good conversation, no pitches.\n\nI’d love you to join us. Shall I save you a seat?\n\nCheers,\n{me}',ch:'email',k:'1-to-few'},
  web:{w:-2,t:'Invite them to {ev}',m:'Hi {first},\n\nWe’re running {ev}{when}, a short session for {sector} marketing leaders. No sales pitch, just what we’re seeing work right now.\n\nThought it might be useful for you and the team at {brand}. Want me to send you the link?\n\nCheers,\n{me}',ch:'email',k:'1-to-many'}};
function evSync21(c){try{c=c||curCamp();const R=c.reach;if(!R||!R.steps||!R.steps.length)return 0;const W=wz20(c);const wk=R.weeks||12;const ch=k=>(R.ch||[]).includes(k);let n=0;const sector=(campSecs(c).map(secLabel)[0]||'your sector').toLowerCase();
  const keep=new Set();['att','host','web'].forEach(kind=>(W[kind]||[]).filter(e=>e.n).forEach(e=>{const key=kind+'|'+e.n;keep.add(key);if(R.steps.some(s=>s.ev21===key||(s.ev20&&s.t&&s.t.includes(e.n))))return;
    const K=EV_KIND21[kind];const w=wzWeek20(c,e.d,wk);const via=K.ch==='email'&&!ch('email')?'linkedin':K.ch;
    R.steps.push({id:uid(),ch:via,w:Math.max(1,w+K.w),ev20:1,ev21:key,kind21:K.k,t:K.t.replace('{ev}',e.n),m:K.m.replace(/\{ev\}/g,e.n).replace('{when}',e.d?' on '+fmtDate(e.d):'').replace('{sector}',sector)});
    R.steps.push({id:uid(),ch:'event',task:1,w:Math.max(1,w),ev20:1,ev21:key+'|day',t:(kind==='att'?'Meet them at ':'Run ')+e.n,m:kind==='att'?'Find {first} at '+e.n+'. Say hello and mention what you sent.':'Your event. Say hello to everyone from your list who comes, and follow up the next day.'});n++}));
  /* events removed from the list leave the plan too */
  R.steps=R.steps.filter(s=>!s.ev21||keep.has(s.ev21.replace(/\|day$/,'')));R.steps.sort((a,b)=>a.w-b.w);if(n)save();return n}catch(e){return 0}}
wzEv20=(function(f){return function(){const r=f.apply(this,arguments);if(evSync21())go(VIEW,VIEW_ARG,true);return r}})(wzEv20);
evGoX20=(function(f){return function(){const r=f.apply(this,arguments);if(evSync21())go(VIEW,VIEW_ARG,true);return r}})(evGoX20);
wzBuild20=(function(f){return function(){const r=f.apply(this,arguments);setTimeout(()=>{evSync21()},3200);return r}})(wzBuild20);
/* nothing hosted yet: offer the three formats, one click each */
function evSuggest21(){return '<div class="evs21"><b>'+ico('sparkle')+'Host something. It is the best reason to get in touch.</b><small>Pick a format and Plato adds the invitations to your plan. Change the name and date any time.</small><div>'+
  [['host','A breakfast roundtable','1-to-few','8 to 10 people in the same seat, one topic, no pitches'],['web','A 30-minute webinar','1-to-many','What you are seeing work right now, open to everyone on your list'],['att','Coffee at an event they attend','1-to-1','Meet in person at an event already in the diary']].map(([k,n,lab,d])=>'<button onclick="evAdd21(\''+k+'\',\''+jsq(n)+'\')"><em>'+lab+'</em><b>'+n+'</b><small>'+d+'</small></button>').join('')+'</div></div>'}
function evAdd21(kind,name){const c=curCamp();const W=wz20(c);W[kind]=W[kind]||[];if(kind==='att'){go('reach',null,true);toast('Pick an event below that you are going to');return}
  const d=new Date(Date.now()+42*864e5);W[kind].push({n:name.replace(/^A /,'Our '),d:d.toISOString().slice(0,10)});if(!W.ch.includes('event'))W.ch.push('event');save();evSync21(c);go('reach',null,true);toast('Added. Plato wrote the invitations into your plan.')}

/* ── touchpoints: open any of them to see, edit or redraft the message ── */
wzTimeline20=(function(f){return function(c,compact){let h=String(f.apply(this,arguments));if(compact)return h;const R=c.reach;const W=R.weeks||12;const L=R.steps||[];const order=[];for(let w=1;w<=W;w++)L.filter(s=>s.w===w).forEach(s=>order.push(s));
  let i=0;h=h.replace(/<div class="wz20-s"/g,m=>{const s=order[i++];return s?'<div class="wz20-s tp21" role="button" tabindex="0" onclick="tpEdit21(\''+s.id+'\')" title="See and edit this message"':m});
  return h.replace(/(<div class="wz20-tl)/,'<p class="tp21-hint">'+ico('edit')+'Click any touchpoint to see the message Plato will draft, and change it if you like.</p>$1')}})(wzTimeline20);
let TP21={seed:0};
function tpSample21(c){const T=campTargets(c);for(const a of T){const p=(a.people||[])[0];if(p)return {a,p}}return {a:T[0]||{name:'Example Brand',sk:(campSecs(c)[0]||'retail')},p:{name:'Sam Example',role:'Head of Marketing'}}}
function tpEdit21(id){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===id);if(!s)return;TP21={seed:0,id};const {a,p}=tpSample21(c);
  if(s.task&&!s.m){modal('<h2>'+esc(s.t)+'</h2><p class="sub">This one is yours to do: Plato reminds you on the day. There is no message to send.</p><div class="modal-foot"><button class="btn btn-primary" onclick="closeOverlays()">OK</button></div>');return}
  const m=composeMsg(s,a,p,c,{seed:0});const ch=REACH_CH.find(x=>x.k===s.ch)||{l:s.ch};
  modal('<div class="tp21"><h2>'+esc(s.t)+'</h2><p class="sub">Week '+s.w+' · '+esc(ch.l)+(s.kind21?' · '+esc(s.kind21):'')+'. Shown for '+esc(p.name)+' at '+esc(a.name)+'. Plato fills in each person’s name and brand.</p>'+
    (s.ch==='email'?'<label class="tp21-l">Subject</label><input class="inp" id="tpSj" value="'+esc(m.subject||'')+'">':'')+'<label class="tp21-l">Message</label><textarea class="inp" id="tpMsg" rows="11">'+esc(m.body)+'</textarea>'+
    '<p class="tp21-n">'+ico('info')+'This is the conversation starter. If they reply, Plato keeps to the plan but the conversation takes over, so you answer them in your own words.</p>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="tpRedraft21()">'+ico('loop')+'Redraft</button>'+(s.m?'<button class="btn btn-ghost" onclick="tpReset21()">Back to Plato’s draft</button>':'')+'<span class="grow"></span><button class="btn btn-ghost" onclick="closeOverlays()">Cancel</button><button class="btn btn-primary" onclick="tpSave21()">'+ico('check')+'Use this for everyone</button></div></div>')}
function tpRedraft21(){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===TP21.id);if(!s)return;const {a,p}=tpSample21(c);TP21.seed++;const m=composeMsg(s,a,p,c,{seed:TP21.seed,fresh:1});const t=$('#tpMsg');if(t)t.value=m.body;const j=$('#tpSj');if(j&&m.subject)j.value=m.subject}
function tpSave21(){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===TP21.id);if(!s)return;const {a,p}=tpSample21(c);const first=(p.name||'').split(' ')[0];const me=(S.setup.you||'').split(' ')[0];
  const T=t=>String(t||'').split(a.name).join('{brand}').replace(new RegExp('\\b'+first.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','g'),'{first}').replace(me?new RegExp('\\n'+me+'$'):/$^/,'\n{me}');
  s.m=T(($('#tpMsg')||{}).value);const j=$('#tpSj');if(j)s.subj=T(j.value);save();closeOverlays();toast('Saved. Every message at this touchpoint now starts from your version.');go(VIEW,VIEW_ARG,true)}
function tpReset21(){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===TP21.id);if(!s)return;if(s.ev21){toast('Event invitations keep their wording. Edit it instead.');return}delete s.m;delete s.subj;save();closeOverlays();tpEdit21(TP21.id)}

/* ── events: covers, and a map of where they are ── */
const UKC21={london:[51.507,-0.128],manchester:[53.48,-2.24],birmingham:[52.486,-1.89],edinburgh:[55.953,-3.19],glasgow:[55.864,-4.25],leeds:[53.8,-1.549],liverpool:[53.408,-2.99],bristol:[51.454,-2.587],newcastle:[54.978,-1.617],cardiff:[51.48,-3.18],belfast:[54.597,-5.93],sheffield:[53.38,-1.47],nottingham:[52.95,-1.15],brighton:[50.82,-0.137],cambridge:[52.205,0.119],oxford:[51.752,-1.258],reading:[51.454,-0.978],southampton:[50.909,-1.404],aberdeen:[57.149,-2.094],dundee:[56.462,-2.97],leicester:[52.637,-1.135],york:[53.96,-1.08],bath:[51.38,-2.36],exeter:[50.718,-3.533],norwich:[52.63,1.297],'milton keynes':[52.04,-0.76],coventry:[52.408,-1.51],harrogate:[53.99,-1.54],cheltenham:[51.9,-2.07],swansea:[51.62,-3.94],plymouth:[50.375,-4.14],bournemouth:[50.72,-1.88],stratford:[51.54,-0.0],excel:[51.508,0.03],olympia:[51.496,-0.21],farnborough:[51.29,-0.76],'north west':[53.6,-2.6]};
const UKO21=[[[51.13,1.31],[51.39,1.38],[51.54,.71],[51.94,1.28],[52.48,1.75],[52.93,1.3],[52.94,.49],[53.14,.34],[53.58,.11],[54.08,-.19],[54.49,-.61],[54.69,-1.21],[54.91,-1.38],[55.77,-2],[56,-2.52],[56.06,-3.2],[56.28,-2.58],[56.46,-2.97],[56.56,-2.58],[57.15,-2.09],[57.5,-1.78],[57.69,-2],[57.6,-3.4],[57.48,-4.22],[57.86,-3.8],[58.44,-3.09],[58.64,-3.07],[58.59,-3.52],[58.62,-5],[57.9,-5.16],[57.28,-5.71],[57,-5.83],[56.41,-5.47],[55.31,-5.8],[55.46,-4.63],[54.9,-5.02],[54.63,-4.86],[54.97,-3.6],[54.64,-3.55],[54.49,-3.6],[54.11,-3.23],[54.07,-2.86],[53.82,-3.05],[53.65,-3],[53.4,-3],[53.34,-3.4],[53.32,-3.83],[53.31,-4.63],[52.79,-4.75],[52.41,-4.08],[52.08,-4.66],[51.88,-5.27],[51.71,-5.04],[51.67,-4.7],[51.6,-3.95],[51.46,-3.17],[51.64,-2.67],[51.35,-2.98],[51.2,-3.47],[51.2,-4.12],[51.02,-4.53],[50.41,-5.08],[50.07,-5.71],[49.96,-5.2],[50.15,-5.07],[50.37,-4.14],[50.22,-3.64],[50.62,-3.41],[50.72,-2.94],[50.52,-2.45],[50.61,-1.96],[50.8,-1.1],[50.73,-.79],[50.82,-.14],[50.74,.25],[50.85,.58],[50.91,.98]],
  [[54.6,-5.93],[54.85,-5.82],[55.22,-6.15],[55.2,-6.65],[55.0,-7.32],[54.83,-7.47],[54.48,-8.09],[54.3,-7.9],[54.18,-6.34],[54.06,-6],[54.37,-5.55]]];
const xy21=(la,lo)=>[((lo+8.6)*0.6*38).toFixed(1),((59.2-la)*38).toFixed(1)];
function evCity21(e){const t=String((e.v||'')+' '+(e.n||'')).toLowerCase();if(/online|virtual|webinar/.test(t))return null;for(const k in UKC21)if(t.includes(k))return UKC21[k];return /uk|united kingdom|england/.test(t)?UKC21.london:null}
function evMap21(E){const pts=E.map(e=>({e,c:evCity21(e)})).filter(x=>x.c);const on=E.filter(e=>/online|virtual|webinar/i.test((e.v||'')+' '+e.n)).length;
  const grp={};pts.forEach(x=>{const k=x.c.join();(grp[k]=grp[k]||{c:x.c,L:[]}).L.push(x.e)});
  return '<div class="ev21-map"><svg viewBox="0 0 230 360" role="img" aria-label="Where the events are">'+UKO21.map(P=>'<path d="M'+P.map(p=>xy21(p[0],p[1]).join(',')).join('L')+'Z"/>').join('')+
    Object.values(grp).map((g,i)=>{const [x,y]=xy21(g.c[0],g.c[1]);return '<g class="ev21-pin" style="--i:'+i+'"><circle cx="'+x+'" cy="'+y+'" r="'+(6+Math.min(6,g.L.length*2))+'" class="h"/><circle cx="'+x+'" cy="'+y+'" r="5"/><title>'+esc(g.L.map(e=>e.n).join(', '))+'</title>'+(g.L.length>1?'<text x="'+x+'" y="'+(+y+3.5)+'">'+g.L.length+'</text>':'')+'</g>'}).join('')+'</svg>'+
    '<div class="ev21-mk"><b>'+pts.length+'</b> in person'+(on?' · <b>'+on+'</b> online':'')+'</div></div>'}
function evCov21(name,host){return live20()?'<div class="ev21-cov"><img src="/api/cover?n='+encodeURIComponent(name)+'&d='+encodeURIComponent(host||'')+'&s=events" alt="" loading="lazy" referrerpolicy="no-referrer" onload="covLoad18(this)" onerror="this.remove()"></div>':'<div class="ev21-cov art" style="--h:'+hue(name)+'"></div>'}
wzBody20=(function(f){return function(c){let h=String(f.apply(this,arguments));const W=wz20(c);
  if(W.step==='det'){let E=[];try{E=evSpot20(c).concat(c.reach.evx20||[])}catch(e){}
    h=h.replace(/<div class="ev20-c([^"]*)"><div class="ev20-t">([\s\S]*?)<b class="ev20-n">([^<]*)<\/b>/g,(m,cl,t,n)=>{const e=E.find(x=>esc(x.n)===n)||{};let hs='';try{hs=new URL(e.u).hostname.replace(/^www\./,'')}catch(x){}return '<div class="ev20-c'+cl+'">'+evCov21(e.n||n,hs)+'<div class="ev20-t">'+t+'<b class="ev20-n">'+n+'</b>'});
    let done=false;h=h.replace(/<div class="ev20">/g,m=>{if(done)return m;done=true;return E.length?evMap21(E)+m:m});
    if(!(W.host||[]).length&&!(W.web||[]).length)h=h.replace('<details class="ev20-own"',evSuggest21()+'<details class="ev20-own"')}
  if(W.step==='rev'){try{evSync21(c)}catch(e){}if(!(W.host||[]).length&&!(W.web||[]).length&&!h.includes('evs21'))h=h.replace(/(<div class="wz20-tl)/,evSuggest21()+'$1')}
  return h}})(wzBody20);

/* ── Speak To Prospects: why this message, what to add, how to make it better ── */
function sp21Cur(){const t=$('#dkTop');if(!t)return null;const c=curCamp();const pid=t.dataset.pid,sid=t.dataset.sid;let a=null,p=null;
  for(const x of campTargets(c)){const q=(x.people||[]).find(y=>y.id===pid);if(q){a=x;p=q;break}}const s=((c.reach&&c.reach.steps)||[]).find(x=>x.id===sid);return a&&s?{a,p,s,c}:null}
function sp21Panel(){const X=sp21Cur();if(!X)return '';const {a,p,s,c}=X;const P=PROSPECTS.find(x=>x.name===a.name)||{name:a.name,sector:a.sk,sub:a.sub||'',domain:a.domain||''};
  let fit=null,pl={lvl:'low',l:'Low'},t=null,w=null,e=null;try{fit=fitF20?fitF20(P):fitP(P)}catch(x){}if(!fit||!(fit.s>=15))fit=null;try{pl=pitch18(P)}catch(x){}try{t=timing20(P);w=whyNow20(P)}catch(x){}try{e=int2Of(a.name)}catch(x){}
  const P1={give:'Lead with something useful and ask for nothing',ligive:'Lead with something useful and ask for nothing',connect:'A short note so they accept: no link, no pitch',thanks:'Thank them and offer the useful thing',follow:'Check it landed, and point to the one bit worth reading',proof:'Show a result like the one they want',checkin:'Keep in touch, and give a reason to reply',idea:'One specific idea, easy to say yes to'}[purposeOf(s)]||(s.ev20?'A host-led invitation: people say yes to things, not pitches':'Keep the conversation moving');
  const news=(()=>{try{return bestNews18(P)[0]}catch(x){return null}})();
  const tools=(c.assets||[]).map(toolById).filter(Boolean);const bank=((bankOf(c)||{}).items||[]).filter(i=>i.url||i.title);
  return '<aside class="sp21x" id="sp21x"><div class="sp21-pc">'+cover18(P)+'<div class="sp21-pb"><b>'+esc(a.name)+'</b><small>'+esc([P.sub,secLabel(a.sk||P.sector)].filter(Boolean).join(' · '))+'</small>'+
      '<div class="sp21-ch">'+(fit?'<span class="f">'+fit.s+' fit</span>':'')+'<span class="p '+pl.lvl+'">'+esc(pl.l)+' pitch likelihood</span>'+(t?'<span class="t" style="--c:'+(t.c||'#7950f2')+'">'+esc(t.l)+'</span>':'')+'</div>'+
      '<button class="btn btn-line btn-xs" onclick="openBrand(\''+jsq(a.name)+'\')">'+ico('eye')+'Open the prospect card</button></div></div>'+
    '<div class="sp21-s"><h4>'+ico('info')+'Why this message</h4><ul><li><b>Week '+s.w+' · '+esc(s.t)+'.</b> '+esc(P1)+'.</li>'+(w?'<li><b>Why now:</b> '+esc(w.b)+'</li>':'')+(news?'<li><b>In the news:</b> '+esc(news.text)+'</li>':'')+(e&&(e.ag||e.uk)?'<li><b>What we know:</b> '+esc([e.ag?'media with '+e.ag:'',e.uk?money20(e.uk)+' UK media spend':''].filter(Boolean).join(', '))+'.</li>':'')+(p&&p.role?'<li><b>Who:</b> '+esc(p.name)+', '+esc(p.role)+'.</li>':'')+'</ul></div>'+
    '<div class="sp21-s"><h4>'+ico('loop')+'Make it better</h4><div class="sp21-q">'+[['short','Shorter'],['warm','Warmer'],news?['news','Lead with their news']:null,hostEv21(c).length?['event','Invite to our event']:null,['angle','Another angle']].filter(Boolean).map(([k,l])=>'<button onclick="sp21Re(\''+k+'\')">'+l+'</button>').join('')+'</div></div>'+
    ((tools.length||bank.length)?'<div class="sp21-s"><h4>'+ico('doc')+'Add a campaign asset</h4><div class="sp21-as">'+bank.slice(0,4).map(i=>'<button onclick="sp21Asset(\'b\',\''+jsq(i.id)+'\')">'+ico('link')+'<span><b>'+esc(i.title||'Asset')+'</b><small>Adds a trackable link</small></span></button>').join('')+tools.slice(0,3).map(T=>'<button onclick="sp21Asset(\'t\',\''+jsq(T.id)+'\')">'+ico('doc')+'<span><b>'+esc(T.n)+'</b><small>'+esc(W21(T.t).slice(0,70))+'</small></span></button>').join('')+'</div></div>':'')+'</aside>'}
function sp21Re(k){const X=sp21Cur();if(!X)return;const {a,p,s,c}=X;const o={seed:(sp21Re.n=(sp21Re.n||0)+1),fresh:1};if(k==='short')o.len='short';if(k==='warm')o.tone='warm';if(k==='news')o.inc=['news'];
  let m;if(k==='event'){const ev=hostEv21(c)[0];const first=(p.name||'').split(' ')[0];const me=(S.setup.you||'').split(' ')[0];m={subject:'An invitation for '+a.name,body:'Hi '+first+',\n\nWe’re hosting '+ev.n+(ev.d?' on '+fmtDate(ev.d):'')+': a small group of people in your seat, one good conversation, no pitches.\n\nI’d love you to join us. Shall I save you a seat?\n\nCheers,\n'+me}}
  else m=composeMsg(s,a,p,c,o);const t=$('#dkMsg');if(t){t.value=m.body;t.dispatchEvent(new Event('input',{bubbles:true}));t.classList.remove('sp21-flash');void t.offsetWidth;t.classList.add('sp21-flash')}const j=$('#dkSj');if(j&&m.subject){j.value=m.subject;j.dispatchEvent(new Event('input',{bubbles:true}))}}
function sp21Asset(kind,id){const X=sp21Cur();if(!X)return;const {a,p,s,c}=X;const t=$('#dkMsg');if(!t)return;let line='';
  if(kind==='b'){const i=((bankOf(c)||{}).items||[]).find(x=>x.id===id);if(!i)return;let u=i.url||'';try{u=trackUrl(c,a,p,s)||u}catch(e){}line='Here it is: '+(i.title||'')+(u?' '+u:'')}
  else{const T=toolById(id);if(!T)return;line='I can send over '+T.n.replace(/^The /,'the ')+' for '+a.name+': '+you21(W21(String(T.what||T.t).split(/(?<=[.!?])\s/)[0])).replace(/^./,x=>x.toLowerCase()).replace(/\.$/,'')+'.'}
  const v=t.value;const at=v.search(/\n\n(Cheers|Speak soon|Thanks|Best)/);t.value=at>-1?v.slice(0,at)+'\n\n'+line+v.slice(at):v+'\n\n'+line;t.dispatchEvent(new Event('input',{bubbles:true}));toast('Added to the message')}
VIEWS.launch=(function(f){return function(){const h=String(f.apply(this,arguments));setTimeout(sp21Mount,0);return h}})(VIEWS.launch);
function sp21Mount(){const d=$('.dk18');if(!d)return;try{const q=$('#sq20'),vi=$('#view .view-inner');if(q&&vi&&!q.dataset.moved){q.dataset.moved=1;vi.appendChild(q)}}catch(e){}const old=$('#sp21x');const html=sp21Panel();if(!html){if(old)old.remove();return}
  if(old)old.outerHTML=html;else{let wrap=d.closest('.sp21w');if(!wrap){wrap=document.createElement('div');wrap.className='sp21w';d.parentNode.insertBefore(wrap,d);wrap.appendChild(d)}wrap.insertAdjacentHTML('beforeend',html)}}
lnAct18=(function(f){return function(){const r=f.apply(this,arguments);setTimeout(sp21Mount,700);return r}})(lnAct18);

/* the week view: every touchpoint opens its message */
plWeek20=(function(f){return function(w){const r=f.apply(this,arguments);try{const c=curCamp();const L=(c.reach.steps||[]).filter(x=>x.w===w);document.querySelectorAll('.pw20 .pw20-s').forEach((el,i)=>{const s=L[i];if(!s)return;el.classList.add('tp21');el.setAttribute('role','button');el.onclick=()=>{closeOverlays();setTimeout(()=>tpEdit21(s.id),60)}})}catch(e){}return r}})(plWeek20);
wzBody20=(function(f){return function(c){return String(f.apply(this,arguments)).replace('Tap a week to see what happens in it.','Tap a week to see, edit or redraft the messages in it.')}})(wzBody20);
