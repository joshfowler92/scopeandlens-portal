/* ═══════════ v21c: covers that always look designed, and a plan that reads like a B2B sales sequence.
   Plan Your Touchpoints shows each touchpoint as a template with why it is sent and how it helps.
   The real messages are drafted for each person in Speak To Prospects. ═══════════ */

/* ── 1. covers: when there is no photo, a clean cover in the sector's colour, never clip art ── */
const SC21={retail:'#e8590c',fashion:'#c2255c',fmcg:'#2f9e44',alcohol:'#a61e4d',restaurants:'#f76707',finance:'#1c7ed6',insurance:'#1864ab',travel:'#0ca678',leisure:'#f59f00',health:'#d6336c',wellbeing:'#12b886',tech:'#7048e8',telecom:'#3b5bdb',auto:'#495057',energy:'#e67700',property:'#5c940d',charity:'#f08c00',public:'#364fc7',b2b:'#1098ad',prof:'#5f3dc4',media:'#ae3ec9',gaming:'#9c36b5'};
art19=function(p){p=p||{};const sk=p.sector||p.sk||'';const c=SC21[sk]||'hsl('+hue(p.name||'')+' 52% 42%)';const id='cv'+(hsh(String(p.name||'x'))%1e7);const ini=esc((initials(p.name||'')||'').slice(0,2));const lab=sk?esc(String(secLabel(sk)||'').toUpperCase()):'';
  return '<svg class="pb-art cv21" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity=".78"/></linearGradient><pattern id="'+id+'p" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="14" fill="#fff" opacity=".07"/></pattern></defs>'+
    '<rect width="320" height="140" fill="#111"/><rect width="320" height="140" fill="url(#'+id+')"/><rect width="320" height="140" fill="url(#'+id+'p)"/><circle cx="262" cy="18" r="78" fill="#fff" opacity=".09"/><circle cx="300" cy="120" r="44" fill="#000" opacity=".07"/>'+
    '<text x="306" y="128" text-anchor="end" font-family="inherit" font-size="92" font-weight="800" fill="#fff" opacity=".16" letter-spacing="-4">'+ini+'</text>'+(lab?'<text x="306" y="24" text-anchor="end" font-family="inherit" font-size="10" font-weight="800" fill="#fff" opacity=".8" letter-spacing="1.6">'+lab+'</text>':'')+'</svg>'};

/* ── 2. client twins only when the case study is real and the result is a result ── */
twin21=function(a){const cs=(()=>{try{return caseFor(a)}catch(e){return null}})();if(!cs||!cs.result)return null;const r=String(cs.result);
  if(!/\d|%|grew|grow|doubl|tripl|cut|rais|lift|won|increas|reduc|sav|boost|drove|deliver/i.test(r))return null;
  const csec=secLabel(cs.sector||'').toLowerCase();return {who:cs.client?W21(cs.client):'a '+(csec||'similar')+' brand',sector:csec,result:W21(r).replace(/\.$/,'').replace(/^./,x=>x.toLowerCase())}};

/* ── 3. why each touchpoint is there ── */
const TPX21={
  connect:['Open the door','A plain hello. No pitch, no link, no ask.','People accept requests that look like a peer, not a seller. Once connected, everything after lands warmer.','Connect first. Sell never in the first message.'],
  thanks:['Say thanks, offer one thing','Thank them for connecting and offer one useful thing: a result for a brand like theirs, or the asset you made.','Turns an accept into a reason to talk, without asking for anything in return.','Give before you ask.'],
  give:['Give something useful','Something made for their brand: a teardown, an audit or an idea, free and theirs to keep.','Earns attention. They owe you nothing, but now they remember who helped.','Give before you ask. Make it about them.'],
  ligive:['Give something useful','The same useful thing, sent on LinkedIn in a few lines.','Reaches people who live in LinkedIn and ignore cold email.','Give before you ask.'],
  follow:['Make it easy to say yes','A short follow-up with two specific times for a call, or an invitation to your event.','Two named times get far more replies than “any time this week”.','Make the next step small and specific.'],
  proof:['Show you have done it before','A short case study from a brand like theirs: what you did, the numbers, how long it took.','Proof from their world beats any claim about your agency.','Proof, not promises.'],
  idea:['Bring an idea','One specific idea for their brand, and an offer to talk it through in 30 minutes.','Starts a conversation about their plans, not your services.','Lead with their problem, not your pitch.'],
  checkin:['The last message','Short and friendly: this is the last one, no pressure, no biggie if now is not the time.','Often gets the most replies. It is easy to answer and leaves the door open for later.','Close the loop politely. Never chase three times.'],
  invite:['Invite them in','An invitation to something you are hosting or going to: a private session, a webinar, a breakfast.','A room of peers builds trust faster than any email. One to few, then one to one.','Be the host.'],
  call:['Pick up the phone','A warm call, once they have engaged.','They know your name by now, so the call is a conversation, not a cold call.','Call when it is warm.'],
  print:['Land on their desk','Something physical: a printed report or a small, relevant gift.','Stands out because almost nobody sends post any more.','Be remembered.'],
  post:['Show up in their feed','A post or piece of content they will see.','Keeps you visible between messages, without another ask.','Stay visible.'],
  workshop:['Run a session for their team','A private workshop on their brand, for their team.','The fastest way to show how you think. Often the step before a brief.','Do the work in the room.'],
  task:['Yours to do','A step only you can do. Plato reminds you on the day.','Keeps the plan human where it matters.','']};
TPX21.engage=['Warm them up','Like or comment on something they have posted, with a real point of view.','They see your name before your message, so your message is not from a stranger.','Be useful in public first.'];
function tpx21(s){let k=s&&(s.ev21?'invite':purposeOf(s));if(k==='task'||s.ch==='social'||s.ch==='content'){const t=String(s.t||'');k=/engage|comment|react|like/i.test(t)?'engage':/post|content|share|write/i.test(t)?'post':/call|phone/i.test(t)?'call':/event|invite/i.test(t)?'invite':k}return TPX21[k]||TPX21.follow}

/* ── 4. the plan as a sequence, in stages that make sense ── */
plStrip20=function(c){const R=c.reach;const wk=R.weeks||12;const L=(R.steps||[]).slice().sort((a,b)=>a.w-b.w);const ph=[[1,Math.max(1,Math.round(wk*.17)),'Open the door','Connect and say hello. No pitch.'],[0,Math.round(wk*.5),'Give before you ask','Useful things made for them, and proof from their world.'],[0,Math.round(wk*.84),'Bring them closer','Invitations, ideas and a short call.'],[0,wk,'Ask, then close the loop','A clear ask, then a polite last message.']];
  for(let i=1;i<ph.length;i++)ph[i][0]=ph[i-1][1]+1;
  return '<div class="sq21">'+ph.map(([a,b,t,d],i)=>{const S2=L.filter(s=>s.w>=a&&s.w<=b);if(!S2.length)return '';return '<div class="sq21-p" style="--i:'+i+'"><div class="sq21-ph"><span class="sq21-n">'+(i+1)+'</span><div class="grow"><b>'+t+'</b><small>Weeks '+a+(b>a?' to '+b:'')+' · '+d+'</small></div></div>'+
    S2.map(s=>{const ch=REACH_CH.find(y=>y.k===s.ch)||{ic:'send',l:s.ch};const X=tpx21(s);const auto=RC_AUTO20.includes(s.ch)&&!s.task;
      return '<button type="button" class="sq21-r" style="--c:'+((typeof CH_COL19!=='undefined'&&CH_COL19[s.ch])||'#868e96')+'" onclick="tpEdit21(\''+s.id+'\')"><span class="sq21-w">W'+s.w+'</span><span class="sq21-i">'+ico(ch.ic)+'</span><span class="grow"><b>'+esc(s.t)+'</b><small>'+esc(X[2])+'</small></span><span class="sq21-c">'+esc(ch.l)+(auto?'':' · you do it')+'</span><span class="sq21-v">'+(s.task&&!s.m?'':(s.m?'Your template':'View template'))+ico('arrow')+'</span></button>'}).join('')+'</div>'}).join('')+'</div><p class="tiny muted" style="margin:8px 0 0">Click any touchpoint to see its template, why it is sent and how it helps. Otis writes the real message for each person in the week it is due, in Speak To Prospects.</p>'};

/* ── 5. a touchpoint, as a template ── */
function tpTpl21(s,c,seed){const sec=campSecs(c)[0]||(S.setup.profile.sectors||[])[0]||'retail';const a={name:'BRANDX',sk:sec,sector:sec,people:[]};const p={name:'FIRSTX LASTX',role:'Head of Marketing'};
  let m={subject:'',body:''};try{m=composeMsg(s,a,p,c,{seed:seed||0,fresh:seed?1:0})}catch(e){}
  const T=t=>String(t||'').replace(/BRANDX/g,'{Brand}').replace(/FIRSTX LASTX/g,'{First name}').replace(/FIRSTX/g,'{First name}').replace(/LASTX/g,'');return {subject:T(m.subject),body:T(m.body)}}
function tpMark21(t){return esc(t).replace(/\{([^}]+)\}/g,'<mark>$1</mark>').replace(/\n/g,'<br>')}
tpEdit21=function(id){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===id);if(!s)return;TP21={seed:0,id};const ch=REACH_CH.find(x=>x.k===s.ch)||{l:s.ch,ic:'send'};const X=tpx21(s);const col=(typeof CH_COL19!=='undefined'&&CH_COL19[s.ch])||'#868e96';
  const why='<div class="tq21-why" style="--c:'+col+'"><div><small>What it is</small><p>'+esc(X[1])+'</p></div><div><small>Why we send it</small><p>'+esc(X[2])+'</p></div>'+(X[3]?'<div><small>The principle</small><p>'+esc(X[3])+'</p></div>':'')+'</div>';
  const head='<div class="tq21-h"><span class="tq21-i" style="--c:'+col+'">'+ico(ch.ic)+'</span><div class="grow"><small>Week '+s.w+' · '+esc(ch.l)+' · '+esc(X[0])+'</small><h2>'+esc(s.t)+'</h2></div></div>';
  if(s.task&&!s.m){modal('<div class="tq21">'+head+why+'<p class="tq21-n">'+ico('info')+'There is no message to send. Plato reminds you on the day.</p><div class="modal-foot"><span class="grow"></span><button class="btn btn-primary" onclick="closeOverlays()">OK</button></div></div>');return}
  const m=tpTpl21(s,c,0);
  modal('<div class="tq21">'+head+why+'<div class="tq21-t"><div class="tq21-th"><b>The template</b><span>Words in <mark>colour</mark> are filled in for each person</span></div>'+
    (s.ch==='email'?'<div class="tq21-sj"><small>Subject</small><div id="tqSjV">'+tpMark21(m.subject)+'</div></div>':'')+'<div class="tq21-b" id="tqV">'+tpMark21(m.body)+'</div>'+
    '<div id="tqE" hidden>'+(s.ch==='email'?'<label class="tp21-l">Subject</label><input class="inp" id="tpSj" value="'+esc(m.subject)+'">':'')+'<label class="tp21-l">Message</label><textarea class="inp" id="tpMsg" rows="10">'+esc(m.body)+'</textarea><p class="tiny muted">Keep {First name} and {Brand} where you want Plato to put each person’s name and brand.</p></div></div>'+
    '<p class="tq21-n">'+ico('chat')+'This is the starting point. Otis writes the real message for each person, with their name, brand and news, and you approve it in Speak To Prospects. If they reply, the conversation takes over.</p>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="tqRe21()">'+ico('loop')+'Another version</button><button class="btn btn-ghost" id="tqEB" onclick="tqEdit21()">'+ico('edit')+'Edit</button>'+(s.m?'<button class="btn btn-ghost" onclick="tpReset21()">Back to Plato’s version</button>':'')+'<span class="grow"></span><button class="btn btn-ghost" onclick="closeOverlays()">Close</button><button class="btn btn-primary" id="tqSave" style="display:none" onclick="tqSave21()">'+ico('check')+'Use this for everyone</button></div></div>')};
function tqEdit21(){const e=$('#tqE');if(!e)return;e.hidden=false;$('#tqV').hidden=true;const sj=$('#tqSjV');if(sj)sj.parentElement.hidden=true;$('#tqSave').style.display='';$('#tqEB').style.display='none';$('#tpMsg').focus()}
function tqRe21(){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===TP21.id);if(!s)return;TP21.seed++;const m=tpTpl21(s,c,TP21.seed);const v=$('#tqV');if(v)v.innerHTML=tpMark21(m.body);const sv=$('#tqSjV');if(sv)sv.innerHTML=tpMark21(m.subject);const t=$('#tpMsg');if(t)t.value=m.body;const j=$('#tpSj');if(j)j.value=m.subject}
function tqSave21(){const c=curCamp();const s=(c.reach.steps||[]).find(x=>x.id===TP21.id);if(!s)return;const me=(S.setup.you||'').split(' ')[0];
  const T=t=>String(t||'').replace(/\{First name\}/gi,'{first}').replace(/\{Brand\}/gi,'{brand}').replace(me?new RegExp('\\n'+me+'$'):/$^/,'\n{me}');
  s.m=T(($('#tpMsg')||{}).value);const j=$('#tpSj');if(j)s.subj=T(j.value);s.mine21=1;save();closeOverlays();toast('Saved. Otis starts every message at this touchpoint from your version.');go(VIEW,VIEW_ARG,true)}
