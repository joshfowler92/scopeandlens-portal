/* ═══════════ v21b: Nora keeps looking while you work.
   A light sweep every 20 minutes spots organisations that fit, shows the user it is happening,
   and tells them through a cleaner notifications panel and the digest. They choose what they hear about. ═══════════ */
function ap21(k){const A=(S.setup&&S.setup.alerts)||{};return A['n_'+k]!==false}
function apSet21(k,v){S.setup.alerts=S.setup.alerts||{};S.setup.alerts['n_'+k]=!!v;save();toast(v?'On':'Off');if(VIEW==='alerts20')go('alerts20',null,true)}
function ago21(ts){if(!ts||isNaN(new Date(ts)))return '';const m=Math.round((Date.now()-new Date(ts))/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' hr ago':rel(String(ts).slice(0,10))}

/* ── 1. the sweep ── */
function spot21(){const F=fm20();F.spot=F.spot||[];return F.spot}
function bg21(){try{if(!S||!S.setup||!S.setup.agency)return;const F=fm20();if(!F.prefs||!F.prefs.secs||!F.prefs.secs.length)return;const L0=spot21();const day=today();
  const todayN=L0.filter(x=>String(x.at).slice(0,10)===day).reduce((t,x)=>t+x.names.length,0);if(todayN>=18)return;
  const known=fmKnown20();(F.pending||[]).forEach(n=>known.add(norm(n)));const want=1+Math.floor(Math.random()*3);let L=[];
  if(INT2&&INT2.on)L=fmIntel20(F.prefs,known,want);
  else if(DEMO_MODE||!live20()){const sn=new Set(F.seen.concat(F.pending||[]).map(norm));L=PROSPECTS.filter(p=>F.prefs.secs.includes(p.sector)&&!sn.has(norm(p.name))).slice(0,want)}
  if(!L.length)return;
  L.forEach(p=>{if(!fmP20(p.name))PROSPECTS.push(p)});S.foundPros=(S.foundPros||[]).concat(L.map(p=>Object.assign({secL:secLabel(p.sector)},p))).slice(-600);
  F.pending=(F.pending||[]).concat(L.map(p=>p.name));F.seen=[...new Set(F.seen.concat(L.map(p=>norm(p.name))))].slice(-3000);
  L0.unshift({at:new Date().toISOString(),names:L.map(p=>p.name),secs:[...new Set(L.map(p=>p.sector))]});F.spot=L0.slice(0,200);
  if(ap21('fm')){const ex=S.notifications.find(n=>n.cat==='fm'&&!n.read&&String(n.ts).slice(0,10)===day);const names=[...new Set((ex&&ex.names||[]).concat(L.map(p=>p.name)))];const secs=[...new Set(names.map(n=>(fmP20(n)||{}).sector).filter(Boolean))].map(secLabel);
    const o={cat:'fm',title:'Nora spotted '+names.length+' organisation'+(names.length===1?'':'s')+' that could be a good fit',body:'In '+listJoin20(secs.slice(0,3))+'. Have a look before your competitors do.',names,go:'fmnew',ic:'🔭'};
    if(ex){Object.assign(ex,o,{ts:new Date().toISOString()})}else notify(Object.assign({noToast:true},o))}
  save();try{refreshNav();renderBell()}catch(e){}const s=$('#nora21');if(s)s.outerHTML=nora21();if(VIEW==='home'){const h=$('#nora21h');if(h)h.outerHTML=nora21('h')}}catch(e){console.error(e)}}
setTimeout(()=>{bg21();setInterval(bg21,20*6e4)},9000);

/* ── 2. showing it: Nora at work ── */
function fmOpenNew21(){closeOverlays();fmOpen20();setTimeout(()=>{try{fmShowNew21()}catch(e){}},60)}
function nora21(where){const F=S.fm20;if(!F||!F.prefs)return '';const L=spot21();const wk=L.filter(x=>Date.now()-new Date(x.at)<7*864e5);const n7=wk.reduce((t,x)=>t+x.names.length,0);
  const hr=L.filter(x=>Date.now()-new Date(x.at)<36e5).reduce((t,x)=>t+x.names.length,0);const waiting=(F.pending||[]).length;
  const secs=(F.prefs.secs||[]).map(secLabel);const last=L[0];const next=last?Math.max(1,20-Math.round((Date.now()-new Date(last.at))/6e4)%20):12;
  const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5).toISOString().slice(0,10);return L.filter(x=>String(x.at).slice(0,10)===d).reduce((t,x)=>t+x.names.length,0)});const mx=Math.max(1,...days);
  const logos=[...new Set(L.flatMap(x=>x.names))].slice(0,7);
  return '<div class="nr21'+(where==='h'?' h':'')+'" id="nora21'+(where==='h'?'h':'')+'"><div class="nr21-a">'+agentFace('prospects',where==='p'?36:44,{badge:false})+'<i></i><i></i></div>'+
    '<div class="nr21-t"><b>Nora is watching '+esc(listJoin20(secs.slice(0,2))+(secs.length>2?' and '+(secs.length-2)+' more':''))+' for you</b>'+
    '<small>'+(n7?'Spotted <b>'+n7+'</b> organisation'+(n7===1?'':'s')+' this week'+(hr?', '+hr+' in the last hour':'')+'. ':'Looking now. ')+'Next sweep in '+next+' min.</small></div>'+
    (where==='p'?'':'<div class="nr21-sp" title="Organisations spotted each day this week">'+days.map((v,i)=>'<i style="--v:'+(v/mx)+';--i:'+i+'"></i>').join('')+'</div>')+
    (logos.length?'<div class="nr21-lg">'+logos.map((n,i)=>'<span style="--i:'+i+'">'+logo(DOMAINS[n]?{name:n,domain:DOMAINS[n]}:n,where==='p'?26:30)+'</span>').join('')+'</div>':'')+
    (waiting||where!=='f'?'<button class="btn '+(waiting?'btn-primary':'btn-line')+' btn-sm" onclick="fmOpenNew21()">'+ico('eye')+(waiting?'See The '+waiting+' New':'See Them')+'</button>':'')+'</div>'}
VIEWS.find20=(function(f){return function(){let h=String(f.apply(this,arguments));const i=h.indexOf('<div class="fm20-bar">');if(i>-1)h=h.slice(0,i)+nora21('f')+h.slice(i);return h}})(VIEWS.find20);
VIEWS.home=(function(f){return function(){let h=String(f.apply(this,arguments));const i=h.indexOf('<section class="hn21');if(i>-1){const j=h.indexOf('</section>',i);if(j>-1)h=h.slice(0,j+10)+nora21('h')+h.slice(j+10)}return h}})(VIEWS.home);

/* ── 3. notifications: grouped, filtered, each with one clear next step ── */
const NC21={fm:['New prospects','radar','#0ca678','See them'],msg:['Messages','chat','#4c6ef5','Review'],eng:['Engagement','bolt','#e03131','Open'],rev:['Reviews & moves','flag','#e8590c','Open'],other:['Other','bell','#868e96','']};
function ncat21(n){return n.cat||(n.go==='find20'||n.go==='fmnew'?'fm':n.go==='launch'?'msg':n.accountId?'eng':/review|pitch|agency|appoint/i.test(n.title||'')?'rev':'other')}
notify=(function(f){return function(o){o=o||{};const c=ncat21(o);if(c==='fm'&&!ap21('fm'))return;if(c==='msg'&&!ap21('msg'))return;if(c==='eng'&&!ap21('eng'))return;if(c==='rev'&&!ap21('rev'))return;if(!o.cat)o.cat=c;return f.call(this,o)}})(notify);
let NF21='all';
renderNotifs=function(){const p=$('#notifPanel');if(!p)return;const ns=S.notifications||[];const unread=k=>ns.filter(n=>!n.read&&(k==='all'||ncat21(n)===k)).length;
  const L=ns.filter(n=>NF21==='all'||ncat21(n)===NF21).slice(0,50);const day=today();const grp=n=>{const d=String(n.ts).slice(0,10);return d===day?'Today':Date.now()-new Date(n.ts)<7*864e5?'This week':'Earlier'};
  let lastG='';const rows=L.map(n=>{const c=ncat21(n);const C=NC21[c];const g=grp(n);const gh=g!==lastG?'<div class="nf21-g">'+g+'</div>':'';lastG=g;
    return gh+'<div class="nf21-i'+(n.read?'':' un')+'" data-n="'+n.id+'" style="--c:'+C[2]+'"><span class="nf21-ic">'+ico(C[1])+'</span><div class="grow"><b>'+esc(n.title)+'</b>'+(n.body?'<p>'+esc(n.body)+'</p>':'')+
      (n.names&&n.names.length?'<div class="nf21-lg">'+n.names.slice(0,6).map(x=>logo(DOMAINS[x]?{name:x,domain:DOMAINS[x]}:x,24)).join('')+(n.names.length>6?'<em>+'+(n.names.length-6)+'</em>':'')+'</div>':'')+
      '<div class="nf21-m"><span>'+esc(ago21(n.ts))+'</span>'+(C[3]&&(n.go||n.accountId||n.insightId)?'<span class="nf21-go">'+C[3]+ico('arrow')+'</span>':'')+'</div></div></div>'}).join('');
  p.innerHTML='<div class="nf21-h"><b>Notifications</b><div class="row"><button class="btn btn-xs btn-line" onclick="markAllRead()">Mark all read</button><button class="icon-btn" onclick="closeOverlays();go(\'alerts20\')" aria-label="Choose what you hear about" title="Choose what you hear about">'+ico('settings')+'</button></div></div>'+
    (S.fm20&&S.fm20.prefs&&S.fm20.prefs.secs&&S.fm20.prefs.secs.length?nora21('p'):'')+
    '<div class="nf21-f">'+[['all','All']].concat(Object.keys(NC21).filter(k=>k!=='other').map(k=>[k,NC21[k][0]])).map(([k,l])=>{const u=unread(k);return '<button class="'+(NF21===k?'on':'')+'" onclick="event.stopPropagation();NF21=\''+k+'\';renderNotifs()">'+esc(l)+(u?'<em>'+u+'</em>':'')+'</button>'}).join('')+'</div>'+
    '<div class="nf21-b">'+(rows||'<div class="nf21-e">'+agentFace('prospects',44,{badge:false})+'<b>Nothing here yet</b><p>'+(NF21==='fm'?'Nora tells you here the moment she spots an organisation that fits.':'Quiet for now. You will hear the moment something moves.')+'</p></div>')+'</div>';
  $$('.nf21-i',p).forEach(el=>el.onclick=()=>{const n=S.notifications.find(x=>x.id===el.dataset.n);if(!n)return;n.read=true;save();renderBell();
    if(n.go==='fmnew'||ncat21(n)==='fm'){fmOpenNew21();return}if(n.accountId){openAccount(n.accountId);return}if(n.insightId){closeOverlays();openInsight(n.insightId);return}if(n.go){closeOverlays();go(n.go)}else renderNotifs()})};

/* ── 4. choose what you hear about ── */
VIEWS.alerts20=(function(f){return function(){let h=String(f.apply(this,arguments));const T=[['fm','radar','#0ca678','New prospects that fit','Nora spots organisations in your sectors every 20 minutes and tells you when she finds one.'],['msg','chat','#4c6ef5','Messages ready to approve','When Plato has drafted the next messages for you in Speak To Prospects.'],['eng','bolt','#e03131','Prospects engaging','Accepts, clicks, replies and visits, as they happen.'],['rev','flag','#e8590c','Agency reviews and moves','When a brand on your list puts its account up for review or appoints someone new.']];
  const box='<div class="ap21"><h3>What Plato tells you about</h3><div class="ap21-g">'+T.map(([k,ic,c,t,d])=>{const on=ap21(k);return '<div class="ap21-t'+(on?' on':'')+'" style="--c:'+c+'"><span class="ap21-i">'+ico(ic)+'</span><div class="grow"><b>'+t+'</b><p>'+d+'</p></div><button class="toggle'+(on?' on':'')+'" role="switch" aria-checked="'+on+'" aria-label="'+esc(t)+'" onclick="apSet21(\''+k+'\','+(!on)+')"></button></div>'}).join('')+'</div></div>';
  const i=h.indexOf('<div class="al20-top">');return i>-1?h.slice(0,i)+box+h.slice(i):h+box}})(VIEWS.alerts20);
