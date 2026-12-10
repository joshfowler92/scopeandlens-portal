/* ═══════════ v21d: Speak To Prospects. You always know you are in it, and when someone replies the conversation lives here:
   threads on the left, the chat in the middle with Otis suggesting replies, the prospect's intel on the right. ═══════════ */
let SPV21='approve',CV21={pick:'',f:'all'};
/* ── 1. you are here ── */
refreshNav=(function(f){return function(){const r=f.apply(this,arguments);try{const on=VIEW==='launch';const b=$('#sdSpeak');if(b)b.classList.toggle('on',on);document.body.classList.toggle('in-speak21',on)}catch(e){}return r}})(refreshNav);

/* ── 2. conversations, built from replies and what you sent ── */
function convs21(){const out=[];(S.accounts||[]).forEach(a=>{const by={};(a.signals||[]).filter(g=>['reply','li_reply','meeting'].includes(g.type)).forEach(g=>{const k=g.person||'Someone';(by[k]=by[k]||[]).push(g)});
  Object.entries(by).forEach(([pn,gs])=>{const p=(a.people||[]).find(x=>x.name===pn)||{name:pn,role:''};const key=a.id+'|'+pn;const T=thread21({key,a,p,gs});const last=T[T.length-1];out.push({key,a,p,gs,T,last,needs:!!(last&&!last.me),meet:gs.some(g=>g.type==='meeting')})})});
  return out.sort((x,y)=>String((y.last||{}).at||'').localeCompare(String((x.last||{}).at||'')))}
const DEMO_RE21={reply:['Thanks for this. Really useful timing, we are looking at exactly this for Q1. Could you send the full version over?','Appreciate you sending this. Interesting read. What did you do differently for the other brand?'],li_reply:['Hi, thanks for the note. Happy to have a look, send it over.','Thanks for connecting. Yes, keen to see it.'],meeting:['Thursday at 2pm works for me. Speak then.']};
function thread21(t){const C=S.conv21=S.conv21||{};if(C[t.key])return C[t.key];const L=[];
  (S.campaigns||[]).forEach(c=>(c.out18||[]).filter(o=>o.person===t.p.name&&norm(o.brand||'')===norm(t.a.name)&&o.text).forEach(o=>L.push({me:1,text:o.text,at:o.at,ch:o.ch,st:o.status==='sent'||o.status==='queued'?'Sent':o.status==='copied'?'Copied':'Sent'})));
  t.gs.slice().sort((x,y)=>String(x.date).localeCompare(String(y.date))).forEach((g,i)=>{const txt=g.text||g.note&&g.note.length>20&&g.note||(!live20()?(DEMO_RE21[g.type]||DEMO_RE21.reply)[i%2]||'':'');
    L.push(txt?{me:0,text:txt,at:(g.date||today())+'T10:00:00Z',ch:g.type==='li_reply'?'linkedin':'email'}:{sys:1,text:(g.type==='meeting'?'Meeting booked':'Replied on '+(g.type==='li_reply'?'LinkedIn':'email'))+'. Open LinkedIn to read it. New replies show here in full.',at:(g.date||today())+'T10:00:00Z'})});
  if(!live20()&&!L.some(m=>m.me)){try{const c=(S.campaigns||[]).find(c=>campTargets(c).some(a=>a.id===t.a.id))||curCamp();const st=(c.reach&&c.reach.steps||[]).find(s=>s.ch==='linkedin'&&!s.task&&purposeOf(s)!=='connect')||(c.reach.steps||[])[0];const m=composeMsg(st,t.a,t.p,c,{});const d0=t.gs.map(g=>g.date).sort()[0]||today();L.push({me:1,text:m.body,at:new Date(new Date(d0+'T09:00:00Z')-2*864e5).toISOString(),ch:st.ch,st:'Sent'})}catch(e){}}
  L.sort((x,y)=>String(x.at).localeCompare(String(y.at)));if(L.length){C[t.key]=L}return L}
/* replies that arrive with their words are kept, so the chat shows them */
ampEvents=(function(f){return async function(){try{if(ampOn()){const j=await ampCall('events',{since:S.ampSince||isoDaysAgo(30)});let n=0;(j.events||[]).forEach(ev=>{const a=ensureAccount(ev.company,{});const t={accept:'li_accept',open:'email_open',click:'email_click',reply:'reply',li_reply:'li_reply',meeting:'meeting'}[ev.type];if(!t)return;
  const txt=ev.text||ev.message||ev.body||'';addSignal(a,t,{person:ev.person||'',date:(ev.at||today()).slice(0,10),src:'amplify',note:txt.slice(0,2000)});n++;
  if(txt&&(t==='reply'||t==='li_reply')){const C=S.conv21=S.conv21||{};const k=a.id+'|'+(ev.person||'Someone');if(C[k])C[k].push({me:0,text:txt,at:ev.at||new Date().toISOString(),ch:t==='li_reply'?'linkedin':'email'})}});S.ampSince=today();save();return n}}catch(e){}return f.apply(this,arguments)}})(ampEvents);

/* ── 3. Otis suggests the reply ── */
function cvSugg21(t){const last=[...t.T].reverse().find(m=>!m.me&&!m.sys);const q=String(last&&last.text||'').toLowerCase();const c=curCamp();const first=(t.p.name||'').split(' ')[0]||'there';const me=(S.setup.you||'').split(' ')[0];
  let tool=null;try{tool=toolById(c.assets[0])||toolsFor()[0]}catch(e){}const asset=tool?tool.n.replace(/^The /,'the '):'it';const two=(()=>{try{return twoTimes21()}catch(e){return 'Are you free Tuesday at 10am or Thursday at 2pm?'}})();const sig=me?'\n\n'+me:'';
  const S2=[];
  if(/send|share|over|see it|keen|have a look/.test(q))S2.push(['Send it over','Great, here it is: '+asset+' for '+t.a.name+'. The first page is the one to look at.\n\nHappy to walk you through what it shows in 20 minutes. '+two+sig]);
  if(/thursday|tuesday|monday|wednesday|friday|works|speak then|call/.test(q))S2.push(['Confirm the call','Perfect, I will send an invite now. I will come with a quick read on '+t.a.name+' so it is useful from the first minute.'+sig]);
  if(/differently|how did|what did|other brand|case/.test(q))S2.push(['Share the proof','Good question. In short: we started with the problem, not the channel, and measured one thing. I can show you the numbers in 20 minutes. '+two+sig]);
  if(/not now|not the right time|no budget|next year|not interested|busy/.test(q))S2.push(['Keep the door open','Totally understand, '+first+'. I will leave it with you. Mind if I check back in the new quarter with anything useful I see for '+t.a.name+'?'+sig]);
  S2.push(['Suggest a call','Thanks '+first+'. Easier to show than write: '+two+sig]);
  S2.push(['Ask a question','Thanks '+first+'. Before I send anything else, what is the one thing you would most like to fix at '+t.a.name+' this year?'+sig]);
  return S2.slice(0,4)}

/* ── 4. the view ── */
VIEWS.launch=(function(f){return function(){let h=String(f.apply(this,arguments));const L=(()=>{try{return convs21()}catch(e){return []}})();const nr=L.filter(t=>t.needs).length;let due=0;try{due=spDue20()}catch(e){}
  const tabs='<div class="spm21" role="tablist"><button class="'+(SPV21==='approve'?'on':'')+'" onclick="SPV21=\'approve\';go(\'launch\',null,true)">'+ico('check')+'<span><b>Approve Messages &amp; Touchpoints</b><small>Otis drafts, you approve, it goes out at a human pace</small></span><em>'+due+'</em></button><button class="'+(SPV21==='chat'?'on':'')+'" onclick="SPV21=\'chat\';go(\'launch\',null,true)">'+ico('chat')+'<span><b>Conversations</b><small>Replies, with Otis suggesting what to say</small></span><em class="'+(nr?'hot':'')+'">'+(nr||L.length)+'</em></button></div>';
  h=h.replace(/(<div class="sh plain"><div class="sh-l">)/,'$1<div class="spy21"><span class="dot"></span>You are in Speak To Prospects</div>');
  const i=h.indexOf('<div class="sp20-cp');const j=h.indexOf('<div class="sp20-bar');const at=i>-1?i:j;if(at<0)return h;
  if(SPV21!=='chat')return h.slice(0,at)+tabs+h.slice(at);
  return h.slice(0,at)+tabs+chat21(L)}})(VIEWS.launch);
function chat21(L){const F=CV21.f;const V=L.filter(t=>F==='all'||(F==='needs'&&t.needs)||(F==='meet'&&t.meet));let cur=V.find(t=>t.key===CV21.pick)||V[0];
  if(!L.length)return '<div class="cv21-empty">'+agentFace('launch',64,{badge:false})+'<h3>No conversations yet</h3><p>When someone replies to a message you approved, the conversation opens here, with Otis suggesting what to say next and their intel alongside.</p><button class="btn btn-primary" onclick="SPV21=\'approve\';go(\'launch\',null,true)">'+ico('check')+'Approve today’s messages</button></div>';
  const list='<div class="cv21-l"><div class="cv21-f">'+[['all','All',L.length],['needs','Needs a reply',L.filter(t=>t.needs).length],['meet','Meetings',L.filter(t=>t.meet).length]].map(([k,l,n])=>'<button class="'+(F===k?'on':'')+'" onclick="CV21.f=\''+k+'\';CV21.pick=\'\';go(\'launch\',null,true)">'+l+'<em>'+n+'</em></button>').join('')+'</div>'+
    V.map(t=>{const m=t.last||{};return '<button class="cv21-i'+(cur&&t.key===cur.key?' on':'')+(t.needs?' un':'')+'" onclick="CV21.pick=\''+jsq(t.key)+'\';go(\'launch\',null,true)"><span class="cv21-av">'+(t.p.photo?'<img src="'+esc(t.p.photo)+'" alt="">':esc(initials(t.p.name)))+'<i>'+logo(DOMAINS[t.a.name]?{name:t.a.name,domain:DOMAINS[t.a.name]}:t.a.name,18)+'</i></span><span class="grow"><b>'+esc(t.p.name)+'</b><small>'+esc(t.a.name)+'</small><p>'+(m.me?'You: ':'')+esc(String(m.text||'').slice(0,70))+'</p></span><span class="cv21-t">'+esc(ago21(m.at))+(t.meet?'<em class="mt">Meeting</em>':t.needs?'<em>Reply</em>':'')+'</span></button>'}).join('')+'</div>';
  if(!cur)return '<div class="cv21">'+list+'<div class="cv21-c"><div class="cv21-empty sm"><p>Nothing in this view.</p></div></div></div>';
  const ch=(cur.T.slice().reverse().find(m=>m.ch)||{}).ch||'linkedin';const li=(cur.p.li||'');
  const msgs=cur.T.map(m=>m.sys?'<div class="cv21-sys">'+esc(m.text)+'</div>':'<div class="cv21-m '+(m.me?'me':'them')+'"><div class="cv21-bb">'+esc(m.text).replace(/\n/g,'<br>')+'</div><small>'+(m.me?(m.st||'Sent')+' · ':'')+(m.ch==='email'?'Email':'LinkedIn')+' · '+esc(ago21(m.at))+'</small></div>').join('');
  const sg=cvSugg21(cur);
  const chat='<div class="cv21-c"><header><span class="cv21-av lg">'+(cur.p.photo?'<img src="'+esc(cur.p.photo)+'" alt="">':esc(initials(cur.p.name)))+'</span><div class="grow"><b>'+esc(cur.p.name)+'</b><small>'+esc([cur.p.role,cur.a.name].filter(Boolean).join(' · '))+'</small></div>'+
      (li?'<a class="btn btn-ghost btn-sm" href="'+esc(li)+'" target="_blank" rel="noopener">'+ico('linkedin')+'LinkedIn</a>':'')+'<button class="btn btn-line btn-sm" onclick="cvMeet21()">'+ico('calendar')+'Meeting booked</button></header>'+
    '<div class="cv21-ms" id="cvMs">'+msgs+'</div>'+
    '<div class="cv21-sg"><span class="cv21-ot">'+agentFace('launch',22,{badge:false})+'Otis suggests</span>'+sg.map((s,i)=>'<button onclick="cvUse21('+i+')">'+esc(s[0])+'</button>').join('')+'</div>'+
    '<div class="cv21-cp"><textarea class="inp" id="cvTx" rows="4" placeholder="Write a reply, or pick one of Otis’s suggestions">'+esc(CV21.draft&&CV21.draftKey===cur.key?CV21.draft:'')+'</textarea><div class="cv21-ca"><span class="cv21-chn">'+ico(ch==='email'?'mail':'linkedin')+'Replying on '+(ch==='email'?'email':'LinkedIn')+'</span><button class="btn btn-ghost btn-sm" onclick="cvTone21(\'short\')">Shorter</button><button class="btn btn-ghost btn-sm" onclick="cvTone21(\'warm\')">Warmer</button><span class="grow"></span><button class="btn btn-primary" onclick="cvSend21()">'+ico('send')+'Approve and send</button></div></div></div>';
  return '<div class="cv21">'+list+chat+cvIntel21(cur)+'</div>'}
function cvIntel21(t){const p=PROSPECTS.find(x=>norm(x.name)===norm(t.a.name))||{name:t.a.name,sector:t.a.sk};let x=null,pl=null,w=null,e=null,n=null;try{x=fitF20(p)}catch(z){}try{pl=pitch18(p)}catch(z){}try{w=whyNow20(p)}catch(z){}try{e=int2Of(p.name)}catch(z){}try{n=bestNews18(p)[0]}catch(z){}
  return '<aside class="cv21-x"><div class="cv21-xh">'+logo(DOMAINS[p.name]?{name:p.name,domain:DOMAINS[p.name]}:p.name,40)+'<div class="grow"><b>'+esc(p.name)+'</b><small>'+esc(secLabel(p.sector)||'')+'</small></div></div>'+
    '<div class="cv21-k">'+(x&&x.s>=15?'<span><b>'+x.s+'</b>fit</span>':'')+(pl?'<span class="'+pl.lvl+'"><b>'+esc(pl.l)+'</b>pitch likelihood</span>':'')+'</div>'+
    (w?'<div class="cv21-xs"><small>Why now</small><p>'+esc(w.b)+'</p></div>':'')+((e&&(e.ag||e.uk))?'<div class="cv21-xs"><small>Media</small><p>'+(e.ag?'With <b>'+esc(e.ag)+'</b>. ':'')+(e.uk?money20(e.uk)+' a year on UK media.':'')+'</p></div>':'')+
    (n?'<div class="cv21-xs"><small>In the news</small><p>'+esc(n.text)+'</p></div>':'')+
    '<button class="btn btn-line btn-sm" style="width:100%" onclick="openBrand(\''+jsq(p.name)+'\')">'+ico('eye')+'Open the prospect card</button></aside>'}
function cvCur21(){const L=convs21();const V=L.filter(t=>CV21.f==='all'||(CV21.f==='needs'&&t.needs)||(CV21.f==='meet'&&t.meet));return V.find(t=>t.key===CV21.pick)||V[0]}
function cvUse21(i){const t=cvCur21();if(!t)return;const s=cvSugg21(t)[i];const x=$('#cvTx');if(x&&s){x.value=s[1];x.focus();CV21.draft=s[1];CV21.draftKey=t.key}}
function cvTone21(k){const x=$('#cvTx');if(!x||!x.value.trim())return;let v=x.value;if(k==='short'){const parts=v.split(/\n\n/);const sig=parts.length>1&&parts[parts.length-1].length<20?parts.pop():'';v=parts.map(p=>p.split(/(?<=[.!?])\s/)[0]).join('\n\n')+(sig?'\n\n'+sig:'')}else{v=v.replace(/^(Thanks|Great|Perfect|Good question)/,'$1, really appreciate it').replace(/^Hi /,'Hi again, ')}x.value=v}
function cvSend21(){const t=cvCur21();const x=$('#cvTx');if(!t||!x||!x.value.trim())return;const ch=(t.T.slice().reverse().find(m=>m.ch)||{}).ch||'linkedin';const text=x.value.trim();
  const m={me:1,text,at:new Date().toISOString(),ch,st:'Sending'};S.conv21[t.key]=S.conv21[t.key]||t.T;S.conv21[t.key].push(m);CV21.draft='';save();
  const amp=typeof ampOn==='function'&&ampOn()&&S.launch&&S.launch.mode==='amplify';
  if(amp)ampSend({id:uid(),type:'message',acc:t.a.id,pid:t.p.id,person:t.p.name,ch,text}).then(r=>{m.st=r?'Sent':'Not sent';save();if(VIEW==='launch'&&SPV21==='chat')go('launch',null,true)});else{m.st='Copied';try{navigator.clipboard.writeText(text)}catch(e){}toast('Copied. Paste it into '+(ch==='email'?'your email':'LinkedIn')+' to send')}
  go('launch',null,true);setTimeout(()=>{const b=$('#cvMs');if(b)b.scrollTop=b.scrollHeight},40)}
function cvMeet21(){const t=cvCur21();if(!t)return;addSignal(t.a,'meeting',{person:t.p.name});try{autoStage(t.a)}catch(e){}save();toast('Meeting booked with '+t.p.name+'. It is in your pipeline.');go('launch',null,true)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.spm21'))setTimeout(()=>{const b=$('#cvMs');if(b)b.scrollTop=b.scrollHeight},60)});
