/* ═══════════ v21h: Speak To Prospects, rebuilt from the bottom up.
   One touchpoint at a time: who, why, what was said before, the draft, and the tools to improve it right under it.
   Approve and send, Edit, Later, Skip. Later and Skip never send. Anything approved, skipped or snoozed stays that way after a refresh.
   Connect is hidden for anyone already connected or already asked. Each approved message shows when it goes out. ═══════════ */
function sp22S(){S.sp22=S.sp22||{done:{},later:{},skip:{},v:{}};const X=S.sp22;['done','later','skip','v'].forEach(k=>X[k]=X[k]||{});return X}
let SP22={f:'all',edit:0,hist:0};
function sp22K(q){return q.x.p.id+':'+q.s.id}
/* one filter for every count in Plato: approved, snoozed, skipped and already-connected never come back */
lnDue18=(function(f){return function(c){const D=f.apply(this,arguments);try{const X=sp22S();const now=Date.now();
  D.due=(D.due||[]).filter(q=>{const k=sp22K(q);if(X.done[k]||X.skip[k]||(c.sent&&c.sent[k]))return false;if(X.later[k]&&new Date(X.later[k])>now)return false;
    /* once someone replies or books a meeting, the conversation takes over and the planned touchpoints stop */
    if((q.x.a.signals||[]).some(g=>['reply','li_reply','meeting'].includes(g.type)&&sameName18(g.person,q.x.p.name)))return false;
    if(isConnStep18(q.s)){const a=q.x.a,p=q.x.p;if(isConn18(c,a,p)||(c.reach.steps||[]).filter(isConnStep18).some(s=>s.id!==q.s.id&&c.sent&&c.sent[p.id+':'+s.id])||p.invited)return false}return true})}catch(e){}return D}})(lnDue18);
lnSkip18=function(){sp22Later()};

/* ── the words: Plato's draft, then the improvements you ask for, applied in a fixed order so pressing twice undoes rather than piles up ── */
function sp22Ev(c){try{const W=wz20(c);const L=[].concat(W.host||[],W.web||[],W.att||[]).filter(e=>e&&e.n&&(!e.d||new Date(e.d)>=new Date(today())));return L[0]||null}catch(e){return null}}
function sp22News(a){try{const n=(bestNews18(a)||[])[0];return n&&n.text?n:null}catch(e){return null}}
function sp22Base(c,q){const k=sp22K(q);const V=sp22S().v[k]||{};const keep=c.drafts&&c.drafts[k];if(c.drafts)delete c.drafts[k];const sd=LN18.seed[k];LN18.seed[k]=V.seed||0;let m={};try{m=lnMsg18(c,q)}catch(e){}LN18.seed[k]=sd;if(keep){c.drafts=c.drafts||{};c.drafts[k]=keep}return m}
function sp22Tx(c,q){const k=sp22K(q);const V=sp22S().v[k]||{};const m=sp22Base(c,q);if(m.nonote)return m;let b=String(m.body||'');const a=q.x.a;
  const gm=b.match(/^((?:Hi|Hello|Hey|Dear)[^\n]*\n+)/);const greet=gm?gm[1]:'';let rest=b.slice(greet.length);const sm=rest.match(/(\n+(?:Cheers|Thanks|Best|Speak soon|All the best|Kind regards|Many thanks)[^\n]*(?:\n[^\n]*)?\s*)$/i);const sign=sm?sm[1]:'';if(sign)rest=rest.slice(0,rest.length-sign.length);
  const add=[];if(V.news){const n=sp22News(a);if(n)add.push('Saw the news about '+String(n.text).replace(/\.$/,'').replace(/^./,x=>x.toLowerCase()).slice(0,110)+'. Congrats to the team.')}
  if(V.warm)add.push(['Hope the week has been kind to you so far.','Hope all is well at '+a.name+'.','Hope things are good with you and the team.'][(V.seed||0)%3]);
  if(add.length)rest=add.join(' ')+'\n\n'+rest;
  if(V.event){const e=sp22Ev(c);if(e)rest=rest.replace(/\s*$/,'')+'\n\nWe are also hosting '+e.n+(e.d?' on '+fmtDate(e.d):'')+'. Would you like me to save you a seat?'}
  if(V.short){const paras=rest.split(/\n\n+/).map(p=>p.trim()).filter(Boolean);let out=[],n=0;for(const p of paras){if(n>=3)break;const first=(p.match(/^[^.!?]+[.!?]+/)||[p])[0].trim();out.push(first);n++}const q2=paras.map(p=>(p.match(/[^.!?]*\?/)||[])[0]).filter(Boolean).pop();if(q2&&!out.join(' ').includes(q2.trim()))out[out.length-1]=q2.trim();rest=out.join('\n\n')}
  if(V.warm&&!/no pressure/i.test(rest))rest=rest.replace(/\s*$/,'')+(V.short?'':' No pressure at all.');
  return {subject:m.subject,body:greet+rest.trim()+(sign||''),nonote:false}}
function sp22Msg(c,q){const k=sp22K(q);const dr=c.drafts&&c.drafts[k];const t=sp22Tx(c,q);if(dr&&!t.nonote)return {subject:dr.s||t.subject,body:dr.b||t.body,nonote:false,edited:1};return t}

/* ── the view ── */
function sp22All(){const L=[];(S.campaigns||[]).filter(c=>campLive(c)&&c.reach&&c.reach.steps).forEach(c=>{if(curCamp()&&c.id!==curCamp().id)return;const s=SPQ20.all;SPQ20.all=false;try{lnDue18(c).due.forEach(q=>L.push({c,q}))}catch(e){}SPQ20.all=s});return L}
function sp22Type(q){const s=q.s;if(isConnStep18(s))return s.nonote?'connect':'note';if(s.ch==='email')return 'email';if(s.ch==='linkedin')return 'msg';return 'other'}
const SP22T={all:'All',msg:'LinkedIn messages',email:'Emails',note:'Connect with a note',connect:'Connect',other:'Other touchpoints'};
function sp22View(){const all=sp22All();const by=k=>all.filter(x=>k==='all'||sp22Type(x.q)===k);if(SP22.f!=='all'&&!by(SP22.f).length)SP22.f='all';const L=by(SP22.f);const cur=L[0];
  const mins=Math.max(1,Math.round(all.length*0.3));const amp=typeof ampOn==='function'&&ampOn();
  const chips='<div class="sp22-f">'+Object.keys(SP22T).filter(k=>k==='all'||by(k).length).map(k=>'<button class="'+(SP22.f===k?'on':'')+'" onclick="SP22.f=\''+k+'\';SP22.edit=0;go(\'launch\',null,true)">'+SP22T[k]+' <b>'+by(k).length+'</b></button>').join('')+'</div>';
  const top='<div class="sp22-top"><h2>'+all.length+' to approve <small>· about '+mins+' minute'+(mins===1?'':'s')+'</small></h2><span class="sp22-safe">'+ico('lock')+'Nothing sends until you approve it</span></div>'+chips+
    (amp?'':'<p class="sp22-warn">'+ico('info')+'LinkedIn and email are not connected yet, so approving copies each message for you to paste and send yourself.</p>');
  if(!cur)return '<div class="sp22"><div class="sp22-main">'+top+'<div class="sp22-done">'+agentFace('launch',64,{badge:false})+'<h3>All caught up</h3><p>Nothing is waiting for you. Otis drafts the next touchpoints in the week they are due.</p><div class="row" style="justify-content:center;gap:8px"><button class="btn btn-line" onclick="SPV21=\'chat\';go(\'launch\',null,true)">'+ico('chat')+'See conversations</button><button class="btn btn-primary" onclick="go(\'find20\')">'+ico('radar')+'Find more prospects</button></div></div></div></div>';
  return '<div class="sp22"><div class="sp22-main">'+top+sp22Card(cur.c,cur.q)+sp22Next(L.slice(1,7))+'</div>'+sp22Side(cur.c,cur.q)+'</div>'}
function sp22Hist(c,q){const a=q.x.a,p=q.x.p;const H=[];
  (c.reach.steps||[]).forEach(s=>{const d=c.sent&&c.sent[p.id+':'+s.id];if(d)H.push({at:d+'T09:00:00Z',me:1,t:s.t,ch:s.ch,text:''})});
  (S.campaigns||[]).forEach(cc=>(cc.out18||[]).filter(o=>o.person===p.name&&norm(o.brand||'')===norm(a.name)&&o.text).forEach(o=>{const h=H.find(x=>x.t===o.step&&!x.text);if(h){h.text=o.text;h.when=sqWhen20?sqWhen20(o):''}else H.push({at:o.at,me:1,t:o.step||'',ch:o.ch,text:o.text,when:sqWhen20?sqWhen20(o):''})}));
  try{const T=(S.conv21||{})[a.id+'|'+p.name]||[];T.filter(m=>!m.me&&!m.sys).forEach(m=>H.push({at:m.at,me:0,text:m.text,ch:m.ch}))}catch(e){}
  (a.signals||[]).filter(g=>sameName18(g.person,p.name)&&['li_accept','email_open','email_click','reply','li_reply','meeting'].includes(g.type)).forEach(g=>{if(['reply','li_reply'].includes(g.type)&&H.some(h=>!h.me&&h.text))return;H.push({at:(g.date||today())+'T12:00:00Z',sys:1,text:({li_accept:'Accepted your connection',email_open:'Opened your email',email_click:'Clicked your link',reply:'Replied by email',li_reply:'Replied on LinkedIn',meeting:'Meeting booked'})[g.type]+(g.note&&g.note.length>3&&g.note.length<300?': "'+g.note+'"':'')})});
  return H.sort((x,y)=>String(x.at).localeCompare(String(y.at)))}
function sp22Card(c,q){const a=q.x.a,p=q.x.p,s=q.s;const k=sp22K(q);const ch=REACH_CH.find(x=>x.k===s.ch)||REACH_CH[0];const m=sp22Msg(c,q);const V=sp22S().v[k]||{};const X=tpx21(s);const conn=isConnStep18(s);
  let fit=null;try{fit=fitF20(PROSPECTS.find(x=>norm(x.name)===norm(a.name))||a)}catch(e){}let li='';try{li=liOf18(p,a)}catch(e){}li=li||p.li||'';
  const H=sp22Hist(c,q);const showH=SP22.hist?H:H.slice(-3);
  const hist=H.length?'<div class="sp22-h">'+(H.length>3&&!SP22.hist?'<button class="sp22-more" onclick="SP22.hist=1;go(\'launch\',null,true)">Show '+(H.length-3)+' earlier</button>':'')+showH.map(h=>h.sys?'<div class="sp22-sys">'+esc(h.text)+' · '+esc(ago21(h.at))+'</div>':'<div class="sp22-b '+(h.me?'me':'them')+'"><div>'+(h.text?esc(h.text).replace(/\n/g,'<br>'):'<i>'+esc(h.t||'Sent')+'</i>')+'</div><small>'+(h.me?'You':esc(p.name.split(' ')[0]))+' · '+esc(ago21(h.at))+(h.when&&h.me?' · '+esc(h.when):'')+'</small></div>').join('')+'</div>':'<div class="sp22-first">'+ico('sparkle')+'First touchpoint with '+esc(p.name.split(' ')[0])+'.</div>';
  const why='<div class="sp22-why">'+ico('info')+'<span><b>Why this one:</b> '+esc(X[2])+'</span></div>';
  const nw=sp22News(a),ev=sp22Ev(c);
  const tools=conn&&m.nonote?'':'<div class="sp22-t"><span>'+ico('loop')+'Make it better</span>'+[['short','Shorter',1,''],['warm','Warmer',1,''],['news','Lead with their news',!!nw,'No recent news for '+a.name],['event','Invite to our event',!!ev,'No events planned in this campaign yet. Add one in Plan Your Touchpoints.'],['seed','Another angle',1,'']].map(([f,l,ok,why])=>'<button class="'+(V[f]&&f!=='seed'?'on':'')+'"'+(ok?'':' disabled title="'+esc(why)+'"')+' onclick="sp22Tool(\''+f+'\')">'+(V[f]&&f!=='seed'?ico('check'):'')+l+'</button>').join('')+(m.edited?'<em>Your edit</em>':'')+'</div>';
  const draft=m.nonote?'<div class="sp22-nn">'+ico('linkedin')+'<div><b>A connection request, no note.</b><span>Your profile does the talking. Approve and it goes out as a plain request.</span></div></div>':
    (m.subject!==undefined&&s.ch==='email'?'<input class="sp22-sj" id="spSj" value="'+esc(m.subject||'')+'" aria-label="Subject" oninput="sp22Keep()">':'')+'<textarea class="sp22-d" id="spMsg" rows="'+Math.min(14,Math.max(5,String(m.body).split('\n').length+2))+'" aria-label="Message" oninput="sp22Keep()">'+esc(m.body)+'</textarea>';
  const acts=conn&&m.nonote?'<div class="sp22-a"><button class="btn btn-primary sp22-go" onclick="sp22Approve()">'+ico('check')+'Send request <kbd>A</kbd></button><button class="btn btn-line" onclick="sp22Later()">'+ico('clock')+'Later <kbd>L</kbd></button><button class="btn btn-ghost" onclick="sp22Skip()">Dismiss <kbd>S</kbd></button>'+sp22MoreBtn(a,p)+'</div>':
    '<div class="sp22-a"><button class="btn btn-primary sp22-go" onclick="sp22Approve()">'+ico('check')+'Approve and send <kbd>A</kbd></button><button class="btn btn-line" onclick="sp22Edit()">'+ico('edit')+'Edit <kbd>E</kbd></button><button class="btn btn-ghost" onclick="sp22Later()">'+ico('clock')+'Later <kbd>L</kbd></button><button class="btn btn-ghost" onclick="sp22Skip()">Skip <kbd>S</kbd></button>'+sp22MoreBtn(a,p)+'</div>';
  return '<article class="sp22-c" data-k="'+k+'" data-c="'+c.id+'"><header><span class="sp22-av">'+(p.photo?'<img src="'+esc(p.photo)+'" alt="">':esc(initials(p.name)))+'</span><div class="grow"><div class="sp22-nm"><b>'+esc(p.name)+'</b><span class="sp22-pill" style="--c:'+(ch.c||'#2c56ed')+'">'+ico(ch.ic)+esc(X[0])+'</span>'+(fit&&fit.s>=15?'<span class="sp22-pill fit">Fit '+fit.s+'</span>':'')+'</div><small>'+esc([p.role,a.name].filter(Boolean).join(' · '))+'</small><small class="sp22-meta">Week '+s.w+' · '+esc(ch.l)+' · '+esc(s.t)+(li?' · <a href="'+esc(li)+'" target="_blank" rel="noopener">LinkedIn profile</a>':'')+'</small></div></header>'+
    hist+why+draft+tools+'</article>'+acts}
function sp22MoreBtn(a,p){return '<div class="sp22-m"><button class="btn btn-ghost" onclick="this.parentElement.classList.toggle(\'open\')">'+ico('more')+'More <kbd>M</kbd></button><div class="sp22-mm"><button onclick="openBrand(\''+jsq(a.name)+'\')">'+ico('eye')+'Open the prospect card</button><button onclick="sp22Replied()">'+ico('chat')+'They replied, open the conversation</button><button onclick="sp22Stop()">'+ico('x')+'Stop all touchpoints for '+esc(p.name.split(' ')[0])+'</button></div></div>'}
function sp22Next(L){if(!L.length)return '';return '<div class="sp22-n"><span>Up next</span>'+L.map(x=>'<i title="'+esc(x.q.x.p.name+' · '+x.q.x.a.name)+'">'+(x.q.x.p.photo?'<img src="'+esc(x.q.x.p.photo)+'" alt="">':esc(initials(x.q.x.p.name)))+'</i>').join('')+'</div>'}
function sp22Side(c,q){const a=q.x.a,p=q.x.p;const P=PROSPECTS.find(x=>norm(x.name)===norm(a.name))||Object.assign({sector:a.sk},a);let x=null,pl=null,t=null,w=null,e=null;try{x=fitF20(P)}catch(z){}try{pl=pitch18(P)}catch(z){}try{t=timing20(P)}catch(z){}try{w=whyNow20(P)}catch(z){}try{e=int2Of(P.name)}catch(z){}const n=sp22News(a);
  const eng=(a.signals||[]).filter(g=>['li_accept','email_open','email_click','reply','li_reply','meeting','visit'].includes(g.type)).length;const others=(a.people||[]).filter(o=>o.id!==p.id).slice(0,4);
  return '<aside class="sp22-x"><div class="sp22-xh">'+logo(DOMAINS[a.name]?{name:a.name,domain:DOMAINS[a.name]}:a,44)+'<div class="grow"><b>'+esc(a.name)+'</b><small>'+esc(secLabel(P.sector||a.sk)||'')+'</small></div></div>'+
    '<div class="sp22-k">'+(x&&x.s>=15?'<span><b>'+x.s+'</b>fit</span>':'')+(pl?'<span class="'+pl.lvl+'"><b>'+esc(pl.l)+'</b>pitch likelihood</span>':'')+(t?'<span style="--c:'+(t.c||'#7950f2')+'" class="t"><b>'+esc(t.l)+'</b>timing</span>':'')+'</div>'+
    (w?'<div class="sp22-xs"><small>Why now</small><p>'+esc(w.b)+'</p></div>':'')+
    (e&&(e.ag||e.uk)?'<div class="sp22-xs"><small>Media</small><p>'+(e.ag?'Media agency: <b>'+esc(e.ag)+'</b>'+(e.since?', since '+e.since:'')+'. ':'')+(e.uk?money20(e.uk)+' a year on UK media'+(e.tr!=null&&Math.abs(e.tr)>=.1?', '+(e.tr>0?'up ':'down ')+Math.abs(Math.round(e.tr*100))+'% on last year':'')+'.':'')+'</p></div>':'')+
    (n?'<div class="sp22-xs"><small>In the news</small><p>'+esc(n.text)+'</p></div>':'')+
    '<div class="sp22-xs"><small>Engagement so far</small><p>'+(eng?eng+' signal'+(eng===1?'':'s')+' from '+esc(a.name)+'. <a href="javascript:void 0" onclick="go(\'signals\')">See them</a>':'Nothing yet. This touchpoint is part of warming them up.')+'</p></div>'+
    (others.length?'<div class="sp22-xs"><small>Also at '+esc(a.name)+'</small><p>'+others.map(o=>esc(o.name)+(o.role?' <span class="muted">· '+esc(o.role)+'</span>':'')).join('<br>')+'</p></div>':'')+
    '<button class="btn btn-line btn-sm" style="width:100%" onclick="openBrand(\''+jsq(a.name)+'\')">'+ico('eye')+'Open the prospect card</button></aside>'}

/* ── actions ── */
function sp22Cur(){const L=sp22All().filter(x=>SP22.f==='all'||sp22Type(x.q)===SP22.f);return L[0]||null}
function sp22Keep(){const x=sp22Cur();if(!x)return;const k=sp22K(x.q);const m=$('#spMsg');if(!m)return;x.c.drafts=x.c.drafts||{};const sj=$('#spSj');x.c.drafts[k]={s:sj?sj.value:'',b:m.value};save()}
function sp22Tool(f){const x=sp22Cur();if(!x)return;const k=sp22K(x.q);const X=sp22S();const V=X.v[k]=X.v[k]||{};const had=x.c.drafts&&x.c.drafts[k];
  if(f==='seed'){V.seed=(V.seed||0)+1}else V[f]=!V[f];if(had)delete x.c.drafts[k];save();go('launch',null,true);
  toast(f==='seed'?'Rewritten from another angle':(V[f]?{short:'Made shorter',warm:'Made warmer',news:'Now leads with their news',event:'Event invitation added'}[f]:'Back to how it was')+(had?'. Your edit was replaced.':''))}
function sp22Edit(){const m=$('#spMsg');if(m){m.focus();m.setSelectionRange(m.value.length,m.value.length);m.classList.add('ed')}}
function sp22Fly(cls,then){const el=$('.sp22-c');if(el){el.classList.add(cls);setTimeout(then,260)}else then()}
function sp22Approve(){const x=sp22Cur();if(!x)return;const k=sp22K(x.q);const m=$('#spMsg');const text=m?m.value:'';const X=sp22S();X.done[k]=new Date().toISOString();
  if(x.c.drafts&&m){const sj=$('#spSj');x.c.drafts[k]={s:sj?sj.value:'',b:text}}save();
  sp22Fly('fly-yes',()=>{try{const amp=typeof ampOn==='function'&&ampOn();if(!amp&&text)copyText(text);lnSent18(x.c,x.q.x.p.id,x.q.s.id,text)}catch(e){console.error(e)}
    setTimeout(()=>{const o=(x.c.out18||[]).slice().reverse().find(o=>o.pid===x.q.x.p.id&&o.sid===x.q.s.id);const w=o&&sqWhen20?sqWhen20(o):'';toast('Approved'+(w?'. '+w:'. It goes out at a human pace in working hours.'));go('launch',null,true)},120)})}
function sp22Later(){const x=sp22Cur();if(!x)return;const k=sp22K(x.q);const d=new Date();d.setDate(d.getDate()+1);d.setHours(8,0,0,0);sp22S().later[k]=d.toISOString();save();sp22Fly('fly-down',()=>{toast('Moved to tomorrow. Nothing was sent.');go('launch',null,true);try{refreshNav()}catch(e){}})}
function sp22Skip(){const x=sp22Cur();if(!x)return;const k=sp22K(x.q);sp22S().skip[k]=new Date().toISOString();save();sp22Fly('fly-no',()=>{toast('Skipped for '+x.q.x.p.name.split(' ')[0]+'. Nothing was sent.');go('launch',null,true);try{refreshNav()}catch(e){}})}
function sp22Stop(){const x=sp22Cur();if(!x)return;const p=x.q.x.p;(x.c.reach.steps||[]).forEach(s=>{sp22S().skip[p.id+':'+s.id]=new Date().toISOString()});save();toast('Stopped all touchpoints for '+p.name+'. Nothing was sent.');go('launch',null,true)}
function sp22Replied(){const x=sp22Cur();if(!x)return;addSignal(x.q.x.a,'li_reply',{person:x.q.x.p.name});save();SPV21='chat';CV21.pick=x.q.x.a.id+'|'+x.q.x.p.name;go('launch',null,true)}
document.addEventListener('keydown',e=>{if(VIEW!=='launch'||SPV21==='chat'||!$('.sp22-c')||document.querySelector('#modal.on,.drawer.on')||e.metaKey||e.ctrlKey||e.altKey)return;if(/input|textarea|select/i.test((e.target||{}).tagName||'')){if(e.key==='Escape')e.target.blur();return}
  const k=e.key.toLowerCase();if(k==='a'){e.preventDefault();sp22Approve()}else if(k==='e'){e.preventDefault();sp22Edit()}else if(k==='l'){e.preventDefault();sp22Later()}else if(k==='s'){e.preventDefault();sp22Skip()}else if(k==='m'){e.preventDefault();const m=$('.sp22-m');if(m)m.classList.toggle('open')}});
document.addEventListener('click',e=>{const m=$('.sp22-m.open');if(m&&!m.contains(e.target))m.classList.remove('open')});

/* swap the old card stack for the new flow; keep the campaign chips and the sending list */
VIEWS.launch=(function(f){return function(){const h=String(f.apply(this,arguments));if(SPV21==='chat')return h;const box=document.createElement('div');box.innerHTML=h;
  box.querySelectorAll('.sp20-bar,.sp20,.lix20-nudge,.sp21w').forEach(n=>n.remove());const tabs=box.querySelector('.sp20-cp')||box.querySelector('.spm21');const html=sp22View();
  if(tabs)tabs.insertAdjacentHTML('afterend',html);else box.insertAdjacentHTML('beforeend',html);
  const sq=box.querySelector('#sq20');if(sq)box.appendChild(sq);return box.innerHTML}})(VIEWS.launch);
/* the tab names, and no supplier names anywhere */
VIEWS.launch=(function(f){return function(){return String(f.apply(this,arguments)).replace('<b>Approve Messages</b>','<b>Approve Messages &amp; Touchpoints</b>').replace(/Otis drafts, you approve, Easier Sales sends/g,'Otis drafts, you approve, it goes out at a human pace').replace(/Easier Sales/g,'Plato')}})(VIEWS.launch);
typeof sp21Mount==='function'&&(sp21Mount=function(){});

/* ── conversations: only people you added in Plato, and the reply tools toggle rather than pile up ── */
function tracked21(a,person){if(!a)return false;const inCamp=(S.campaigns||[]).some(c=>(c.targets||[]).includes(a.id));if(!inCamp)return false;if(!person)return true;return (a.people||[]).some(p=>sameName18(p.name,person))}
convs21=(function(f){return function(){return f.apply(this,arguments).filter(t=>tracked21(t.a,t.p.name))}})(convs21);
unanswered=(function(f){return function(){return f.apply(this,arguments).filter(x=>tracked21(x.a,x.s&&x.s.person))}})(unanswered);
function openConv21(id,person){SPV21='chat';CV21.pick=id+'|'+person;CV21.open=1;closeOverlays();go('launch',null,true)}
platoNudge=(function(f){return function(t,btn){try{if(btn&&/^openAccount\('([^']+)'\)$/.test(btn[1]||'')&&/replied/.test(t)){const id=RegExp.$1;const a=accountById(id);const R=a&&(a.signals||[]).filter(s=>['reply','li_reply'].includes(s.type)).sort((x,y)=>String(y.date).localeCompare(String(x.date)))[0];if(R)btn=['Open the conversation',"openConv21('"+id+"','"+jsq(R.person||'')+"')"]}}catch(e){}return f.call(this,t,btn)}})(platoNudge);
ampEvents=(function(f){return async function(){try{if(typeof ampOn==='function'&&ampOn()){const j=await ampCall('events',{since:S.ampSince||isoDaysAgo(30)});let n=0;
  (j.events||[]).forEach(ev=>{const a=findAccountByName(ev.company);if(!a||!tracked21(a,ev.person))return;const t={accept:'li_accept',open:'email_open',click:'email_click',reply:'reply',li_reply:'li_reply',meeting:'meeting',message:'li_reply'}[ev.type];if(!t)return;
    const txt=ev.text||'';const d=(ev.at||today()).slice(0,10);if((a.signals||[]).some(g=>g.type===t&&sameName18(g.person,ev.person)&&g.date===d&&(g.note||'')===txt.slice(0,2000)))return;addSignal(a,t,{person:ev.person||'',date:d,src:'amplify',note:txt.slice(0,2000)});n++;
    if(txt&&(t==='reply'||t==='li_reply')){const C=S.conv21=S.conv21||{};const k=a.id+'|'+(ev.person||'Someone');C[k]=C[k]||[];if(!C[k].some(m=>m.text===txt))C[k].push({me:0,text:txt,at:ev.at||new Date().toISOString(),ch:t==='li_reply'?'linkedin':'email'})}
    if(ev.dir==='out'&&ev.text){const C=S.conv21=S.conv21||{};const k=a.id+'|'+(ev.person||'Someone');C[k]=C[k]||[];if(!C[k].some(m=>m.text===ev.text))C[k].push({me:1,text:ev.text,at:ev.at,ch:'linkedin',st:'Sent'})}});
  S.ampSince=today();save();return n}}catch(e){}return 0}})(ampEvents);
/* replies without their words say so plainly, with no supplier name */
thread21=(function(f){return function(t){const L=f.apply(this,arguments);L.forEach(m=>{if(m.sys)m.text=String(m.text).replace(/ The full text appears here once Easier Sales passes replies through\./,' Open LinkedIn to read it. New replies show here in full.')});return L}})(thread21);
/* reply tools: Shorter and Warmer switch on and off against the reply you started from, never stacking */
cvTone21=function(k){const x=$('#cvTx');if(!x||!x.value.trim())return;CV21.tb=CV21.tb&&CV21.tbKey===CV21.pick&&CV21.tf?CV21.tb:x.value;CV21.tbKey=CV21.pick;CV21.tf=CV21.tf||{};CV21.tf[k]=!CV21.tf[k];
  let v=CV21.tb;if(CV21.tf.warm){const g=v.match(/^((?:Hi|Hello|Hey)[^\n]*\n+)/);v=g?g[1]+'Really appreciate you coming back to me. '+v.slice(g[1].length):'Really appreciate you coming back to me. '+v}
  if(CV21.tf.short){const parts=v.split(/\n\n+/);const sig=parts.length>1&&parts[parts.length-1].length<24?parts.pop():'';v=parts.map(p=>(p.match(/^[^.!?]+[.!?]+/)||[p])[0]).slice(0,3).join('\n\n')+(sig?'\n\n'+sig:'')}
  x.value=v;CV21.draft=v;CV21.draftKey=(cvCur21()||{}).key;document.querySelectorAll('.cv21-ca .btn-ghost').forEach(b=>{const on=(b.textContent.trim()==='Shorter'&&CV21.tf.short)||(b.textContent.trim()==='Warmer'&&CV21.tf.warm);b.classList.toggle('on',!!on)})};
cvUse21=(function(f){return function(){CV21.tf={};CV21.tb='';return f.apply(this,arguments)}})(cvUse21);
