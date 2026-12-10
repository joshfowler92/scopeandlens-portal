/* v21m: Plan Your Touchpoints template. "Another version" gives a genuinely different message,
   and the user picks which campaign assets the message mentions. */
function tpAssets22(c){const out=[];const seen=new Set();const add=(k,n,kind)=>{n=String(n||'').trim();if(!n||seen.has(n.toLowerCase()))return;seen.add(n.toLowerCase());out.push({k,n,kind})};
  try{const t=toolById(c.assets&&c.assets[0]);if(t)add('tool:'+t.id,t.n,'hero')}catch(e){}
  try{bankItems(c).filter(i=>i.ok18!==false&&i.t&&!/^\[|^How we fixed .*\[a client\]/.test(i.t)).forEach(i=>add('b:'+i.id,i.t,i.slot==='hero'?'hero':i.slot==='case'?'case':i.slot==='video'?'video':'piece'))}catch(e){}
  try{const W=wz20(c);[].concat(W.host||[],W.web||[]).filter(e=>e&&e.n).forEach((e,i)=>add('ev:'+i+':'+e.n,e.n,'event'))}catch(e){}
  return out.slice(0,10)}
function tpKind22(s){const t=String(s.t||'');if(s.ch==='mail')return 'note';if(/connect/i.test(t)&&!/thank/i.test(t))return 'connect';if(/thank/i.test(t))return 'thanks';if(/invite|event/i.test(t))return 'invite';if(/check in|check-in/i.test(t))return 'checkin';return 'value'}
const TPV22=['Short and direct','Lead with their world','Lead with proof','The invite','A question first','Value, then a P.S.'];
function tpCompose22(s,c,v,sel){const A=tpAssets22(c).filter(a=>sel.includes(a.k));const x=(()=>{try{CVSEC22=(cvSecs22(c)||[])[0]||null;const r=cvCtx(c);CVSEC22=null;return r}catch(e){CVSEC22=null;return {short:'standing out',L:{n:'marketing'}}}})();
  const sec=(x.L&&x.L.n)||'marketing',prob=x.short||'standing out';const me=(S.setup.you||'').split(' ')[0]||'{Your name}';
  const md=n=>String(n).replace(/^(The|A|An) /,m=>m.toLowerCase());const hero=A.find(a=>a.kind==='hero')||A.find(a=>a.kind==='piece'||a.kind==='video');const cas=A.find(a=>a.kind==='case');const ev=A.find(a=>a.kind==='event');
  const heroL=hero?(hero.kind==='video'?'I recorded a short video for {Brand}: '+hero.n+'.':'We made '+md(hero.n)+' for {Brand}. One page, yours to keep.'):'';
  const caseL=cas?'We worked on the same thing with '+cas.n+'.':'';
  const evL=ev?'We are hosting '+ev.n.replace(/^A /,'a ').replace(/^The /,'the ')+', a small room of '+sec+' marketers, no pitches.':'';
  const kind=tpKind22(s);const V=v%TPV22.length;const L=[];let sj='';const sign='\n\n'+['Cheers','Best','Thanks','All the best','Speak soon','Cheers'][V]+',\n'+me;
  if(kind==='connect'){const o=['Hi {First name}, I work with '+sec+' brands on '+prob+'. Would be good to connect.',
      'Hi {First name}, I have been following what {Brand} is doing. I spend my days on '+prob+' in '+sec+'. Happy to connect?',
      'Hi {First name}, '+(cas?'we have just finished work with '+cas.n+' on '+prob+'. ':'')+'Thought it worth connecting.',
      'Hi {First name}, '+(ev?'we are hosting '+ev.n.replace(/^A /,'a ')+' for '+sec+' marketers. Thought you might like to hear about it. ':'')+'Good to connect.',
      'Hi {First name}, quick one: how much of your week goes on '+prob+'? Would be good to connect.',
      'Hi {First name}, '+(hero?'we made '+md(hero.n)+' for '+sec+' brands. ':'')+'Would be good to connect.'];return {subject:'',body:o[V].replace(/\s+/g,' ').trim()}}
  if(kind==='thanks'){const o=[['Thanks for connecting, {First name}.',heroL||evL,hero?'Want me to send it over?':ev?'Fancy a seat?':'Good to be in touch.'],
      ['Thanks for connecting, {First name}.','Most '+sec+' teams I speak to are wrestling with '+prob+' right now. Curious if {Brand} is too.',heroL?heroL+' Happy to share it.':''],
      ['Good to connect, {First name}.',caseL||'We spend our days on '+prob+' for '+sec+' brands.',hero?'There is something we made for {Brand} off the back of it. Shall I send it?':'Happy to share what we learned.'],
      ['Thanks for connecting, {First name}.',evL||'We run small sessions for '+sec+' marketers on '+prob+'.','Would you like an invite?'],
      ['Thanks for connecting, {First name}. One question:','What is the one thing about '+prob+' that would make the biggest difference at {Brand} this year?',heroL?'Ask because '+heroL.charAt(0).toLowerCase()+heroL.slice(1):''],
      ['Thanks for connecting, {First name}.','No pitch, just glad to be in touch.',(hero?'P.S. '+heroL+' Yours if useful.':ev?'P.S. '+evL:'')]][V];
    return {subject:'',body:o.filter(Boolean).join('\n\n')+sign}}
  if(kind==='note'){const o=['{First name}, '+(hero?'this is '+md(hero.n)+', made for {Brand}.':'a little something for the desk.')+' Hope it is useful.',
      '{First name}, everyone in '+sec+' is talking about '+prob+'. '+(hero?'This is our take, made for {Brand}.':'This is our take.'),
      '{First name}, '+(cas?'this is how we helped '+cas.n+'.':'a small thank you for your time.')+' Thought of {Brand}.',
      '{First name}, '+(ev?'your seat at '+ev.n.replace(/^A /,'a ')+' is waiting.':'we would love to host you sometime.')+' Details inside.',
      '{First name}, what would you change first about '+prob+' at {Brand}? '+(hero?'This might help.':''),
      '{First name}, no pitch, just this. '+(hero?hero.n+'.':'')+(ev?' P.S. '+evL:'')];return {subject:'',body:o[V].replace(/\s+/g,' ').trim()+'\n\n'+me}}
  /* email and LinkedIn messages: value, invite, check in */
  const cta=kind==='invite'||(!hero&&ev)?'Would you like a seat?':kind==='checkin'?'Worth a quick chat?':hero?'Want me to send it over?':'Worth a quick chat?';
  if(V===0){L.push('Hi {First name},',[kind==='invite'?evL:heroL||evL||'Quick one on '+prob+' at {Brand}.'].join(' '),cta);sj=hero&&kind!=='invite'?hero.n+' for {Brand}':ev?'An invite for {First name}':'Quick one, {First name}'}
  else if(V===1){L.push('Hi {First name},','Most '+sec+' brands I speak to are stuck on the same thing right now: '+prob+'. It shows up in the work long before it shows up in the numbers.',
      (kind==='invite'?evL:heroL||evL)||'I have a few thoughts on where {Brand} could get ahead of it.',cta);sj='A thought on '+prob}
  else if(V===2){L.push('Hi {First name},',cas?cas.n+' had the same problem a lot of '+sec+' brands have: '+prob+'. We worked through it together.':'We spend our days fixing '+prob+' for '+sec+' brands.',
      (kind==='invite'?evL:heroL||evL)?(kind==='invite'?evL:heroL||evL)+' It is built on what we learned.':'',cta);sj=cas?'What we learned with '+cas.n:'What we learned on '+prob}
  else if(V===3){L.push('Hi {First name},',evL||'We run small, private sessions for '+sec+' marketing leaders on '+prob+'.','A handful of people in your seat, one good conversation, nothing to buy.',
      heroL&&kind!=='invite'?'And if a date does not suit, '+heroL.charAt(0).toLowerCase()+heroL.slice(1)+' Happy to send it either way.':'','Would you like a seat?');sj=ev?'A seat for you, {First name}':'A small room of '+sec+' marketers'}
  else if(V===4){L.push('Hi {First name},','Honest question: if you could fix one thing about '+prob+' at {Brand} this year, what would it be?',
      'I ask because '+((kind==='invite'?evL:heroL||evL)||'it is the thing we work on every day.').replace(/^We /,'we ').replace(/^I /,'I '),kind==='checkin'?'No rush, and no pitch.':'Happy to share it, no strings.');sj='One question, {First name}'}
  else{L.push('Hi {First name},',(kind==='invite'?evL:heroL)||'A short one, as promised: '+prob+' is where most '+sec+' brands are losing ground right now.',cta);
    const ps=[cas&&'P.S. We did the same for '+cas.n+'.',ev&&kind!=='invite'&&'P.S. '+evL,hero&&kind==='invite'&&'P.S. '+heroL].filter(Boolean)[0];if(ps)L.push(ps);sj=hero?hero.n:'For {Brand}'}
  let body=L.filter(Boolean).join('\n\n');const un=A.filter(a=>!body.includes(md(a.n))&&!body.includes(a.n));
  if(un.length){const ps=un.map(a=>a.kind==='case'?'we did the same for '+a.n:a.kind==='event'?'we are hosting '+md(a.n):a.kind==='video'?'there is a short video for you too, '+md(a.n):'there is also '+md(a.n)+' if useful');body+='\n\nP.S. '+ps.join(', and ').replace(/^./,m=>m.toUpperCase())+'.'}
  return {subject:s.ch==='email'?sj:'',body:body+sign}}

(function(){const f=tpEdit21;tpEdit21=function(id){f.apply(this,arguments);const c=curCamp();const s=c&&(c.reach.steps||[]).find(x=>x.id===id);const box=document.querySelector('.tq21-t');if(!s||!box)return;
  const A=tpAssets22(c);TP21.v=0;TP21.as=(s.as22&&s.as22.length?s.as22:[A.find(a=>a.kind==='hero'),A.find(a=>a.kind==='event')].filter(Boolean).map(a=>a.k)).filter(k=>A.some(a=>a.k===k));
  const th=box.querySelector('.tq21-th');if(th&&!th.querySelector('.tqv22'))th.insertAdjacentHTML('beforeend','<em class="tqv22" id="tqVer">Plato’s version</em>');
  if(A.length)box.insertAdjacentHTML('beforebegin','<div class="tqa22"><b>Mention in this message</b><small>Pick the campaign assets this touchpoint should bring up.</small><div class="tqa22-c">'+A.map(a=>'<button type="button" class="tqa22-x'+(TP21.as.includes(a.k)?' on':'')+'" data-k="'+esc(a.k)+'" onclick="tqAs22(this)">'+ico({hero:'gift',case:'trophy',event:'people',video:'play',piece:'doc'}[a.kind]||'doc')+esc(a.n)+'</button>').join('')+'</div></div>');
  const b=[...document.querySelectorAll('.tq21 .modal-foot button')].find(x=>/Another version/.test(x.textContent));if(b)b.innerHTML=ico('loop')+'Another version'}})();
function tqShow22(m,label){const v=$('#tqV');if(v){v.innerHTML=tpMark21(m.body);v.classList.remove('fx22');void v.offsetWidth;v.classList.add('fx22')}const sv=$('#tqSjV');if(sv)sv.innerHTML=tpMark21(m.subject);const t=$('#tpMsg');if(t)t.value=m.body;const j=$('#tpSj');if(j)j.value=m.subject;const e=$('#tqVer');if(e)e.textContent=label}
tqRe21=function(){const c=curCamp();const s=c&&(c.reach.steps||[]).find(x=>x.id===TP21.id);if(!s)return;TP21.v=(TP21.v||0)+1;const V=(TP21.v-1)%TPV22.length;
  tqShow22(tpCompose22(s,c,V,TP21.as||[]),'Version '+(TP21.v+1)+': '+TPV22[V]);$('#tqSave')&&($('#tqSave').style.display='')};
function tqAs22(b){const k=b.dataset.k;const L=TP21.as||(TP21.as=[]);const i=L.indexOf(k);if(i>=0)L.splice(i,1);else L.push(k);b.classList.toggle('on',i<0);
  const c=curCamp();const s=c&&(c.reach.steps||[]).find(x=>x.id===TP21.id);if(!s)return;if(!TP21.v)TP21.v=1;const V=(TP21.v-1)%TPV22.length;tqShow22(tpCompose22(s,c,V,L),'Version '+(TP21.v+1)+': '+TPV22[V]);$('#tqSave')&&($('#tqSave').style.display='')}
(function(){const f=tqSave21;tqSave21=function(){const c=curCamp();const s=c&&(c.reach.steps||[]).find(x=>x.id===TP21.id);if(s)s.as22=(TP21.as||[]).slice();return f.apply(this,arguments)}})();
