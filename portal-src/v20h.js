/* ═══════════ v20h: clearer lists, a memory for company pages, room in the browser, notifications that stay, a remove on every company ═══════════ */

/* ── 1. browser storage: restore points move out of the small browser store into a much larger one (IndexedDB),
      and if the small store still fills up, Plato clears its caches instead of warning ── */
const IDB20={db:null,pts:null};
function idb20(){return new Promise(res=>{if(IDB20.db)return res(IDB20.db);try{const r=indexedDB.open('plato-points',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{IDB20.db=r.result;res(r.result)};r.onerror=()=>res(null)}catch(e){res(null)}})}
async function idbGet20(k){const db=await idb20();if(!db)return null;return new Promise(res=>{try{const q=db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})}
async function idbSet20(k,v){const db=await idb20();if(!db)return false;return new Promise(res=>{try{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res(true);t.onerror=()=>res(false)}catch(e){res(false)}})}
getPoints=function(){if(IDB20.pts)return IDB20.pts;try{return JSON.parse(localStorage.getItem(BK_KEY)||'[]')}catch(e){return[]}};
autoRestorePoint=function(force,label){const pts=getPoints().slice();const d=today();if(!force&&pts.length&&pts[0].day===d)return;
  pts.unshift({id:uid(),day:d,ts:new Date().toISOString(),label:label||'Automatic daily point',counts:counts(),data:JSON.stringify(S)});IDB20.pts=pts.slice(0,10);idbSet20(BK_KEY,IDB20.pts)};
async function pointsMove20(){try{const have=await idbGet20(BK_KEY);let local=[];try{local=JSON.parse(localStorage.getItem(BK_KEY)||'[]')}catch(e){}
  const all=(have||[]).concat(local.filter(p=>!(have||[]).some(h=>h.id===p.id))).sort((a,b)=>String(b.ts).localeCompare(String(a.ts))).slice(0,10);IDB20.pts=all;
  if(local.length&&await idbSet20(BK_KEY,all))localStorage.removeItem(BK_KEY);
  for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('sl-growth-points-v6')&&k!==BK_KEY){try{const v=JSON.parse(localStorage.getItem(k)||'[]');if(await idbSet20(k,v))localStorage.removeItem(k)}catch(e){}}}}catch(e){}}
setTimeout(pointsMove20,800);
/* a lighter copy of the workspace for the browser when space is tight: caches Plato can fetch again are left out */
function slim20(json){try{const o=JSON.parse(json);if(o.live){o.live={news:{},people:{}}}if(o.library&&Array.isArray(o.library.items))o.library.items=o.library.items.map(it=>Object.assign({},it,{text:undefined,raw:undefined,data:undefined}));o.log=(o.log||[]).slice(0,40);o.platoHist=(o.platoHist||[]).slice(0,3);o._slim20=1;return JSON.stringify(o)}catch(e){return null}}
(function(){const P=Storage.prototype;const f=P.setItem;let busy=false;P.setItem=function(k,v){try{return f.call(this,k,v)}catch(e){if(busy||!/quota/i.test(String(e&&(e.name||e.message))))throw e;busy=true;
  try{try{localStorage.removeItem(BK_KEY)}catch(x){}pointsMove20();for(let i=localStorage.length-1;i>=0;i--){const key=localStorage.key(i);if(key&&/^(sl-growth-v6-none|sl-cache|plato-cache)/.test(key))localStorage.removeItem(key)}
    try{return f.call(this,k,v)}catch(e2){if(String(k).startsWith('sl-growth-v6')){const s=slim20(v);if(s)return f.call(this,k,s)}throw e2}}finally{busy=false}}}})();
/* ── 2. notifications: bigger, in Plato's colours, on screen for longer, kept in the bell, with Ask Plato ── */
let NOTIFYING20=false,TOASTLOG20=null;
(function(){const f=notify;notify=function(){NOTIFYING20=true;try{return f.apply(this,arguments)}finally{NOTIFYING20=false}}})();
function toastKind20(t){if(/could not|did not|failed|error|full|short of space|limit|used|try again|not set|first|missing|wrong|cannot|too many|no longer|before you|blocked|expired|paus/i.test(t))return 'warn';
  if(/added|saved|started|now looking|copied|done|imported|confirmed|ready|sent|switched on|removed|updated|found/i.test(t))return 'ok';return 'info'}
toast=function(msg,action,ms){if(typeof msg==='string')msg=msg.replace(/^\s*(?:[\u2190-\u21ff\u2300-\u23ff]\uFE0E?|[☀-➿]|[\uD83C-\uDBFF][\uDC00-\uDFFF])[️‍]*(?:[\uD83C-\uDBFF][\uDC00-\uDFFF][️]?)*\s*/,'');const plain=String(msg||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();if(!plain)return;const kind=toastKind20(plain);
  const box=$('#toasts');if(!box)return;const live=[...box.querySelectorAll('.t20:not(.out)')];if(live.length>=2)live.slice(0,live.length-1).forEach(x=>{x.classList.add('out');setTimeout(()=>x.remove(),300)});
  if(live.some(x=>x.dataset.m===plain))return;
  const t=document.createElement('div');t.className='t20 '+kind;t.dataset.m=plain;t.setAttribute('role',kind==='warn'?'alert':'status');
  t.innerHTML='<span class="t20-i">'+ico(kind==='warn'?'alert':kind==='ok'?'check':'bell')+'</span><div class="t20-b"><p>'+msg+'</p><div class="t20-a">'+(action?'<button class="t20-act">'+esc(action.l)+'</button>':'')+
    (kind==='warn'?'<button class="t20-ask">'+ico('chat')+'Ask Plato what to do</button>':'')+'</div></div><button class="t20-x" aria-label="Dismiss">'+ico('x')+'</button><i class="t20-p"></i>';
  if(action)t.querySelector('.t20-act').onclick=()=>{t.remove();action.f()};
  const ask=t.querySelector('.t20-ask');if(ask)ask.onclick=()=>{t.remove();askPlato20(plain)};
  t.querySelector('.t20-x').onclick=()=>{t.classList.add('out');setTimeout(()=>t.remove(),300)};
  box.appendChild(t);const dur=ms?Math.max(ms,6000):(kind==='warn'?14000:action?10000:6000);const bar=t.querySelector('.t20-p');bar.style.animationDuration=dur+'ms';
  let left=dur,t0=Date.now(),tm=null;const go2=()=>{t0=Date.now();tm=setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),320)},left)};
  t.onmouseenter=()=>{clearTimeout(tm);left-=Date.now()-t0;t.classList.add('hold')};t.onmouseleave=()=>{t.classList.remove('hold');go2()};go2();
  /* and keep it in the bell, so nothing is missed */
  if(!NOTIFYING20&&S&&Array.isArray(S.notifications)){const now=Date.now();const last=S.notifications[0];
    if(!(last&&last.kind==='toast'&&last.title===plain&&now-new Date(last.ts).getTime()<60000)){S.notifications.unshift({id:uid(),ts:new Date().toISOString(),read:kind!=='warn',ic:kind==='warn'?'⚠️':kind==='ok'?'✅':'💬',title:plain,kind:'toast',ask20:kind==='warn'?1:0});
      S.notifications=S.notifications.slice(0,80);clearTimeout(TOASTLOG20);TOASTLOG20=setTimeout(()=>{try{save();renderBell()}catch(e){}},400)}}};
/* the old warning, in words that say what is actually happening */
(function(){const f=toast;toast=function(m){if(typeof m==='string'&&/Browser storage is full/.test(m)){m=(typeof isLive==='function'&&isLive())?'This browser is short of space, so Plato is keeping a lighter copy here. Everything is still saved to your account.':'This browser is short of space. Download a backup from Settings, Data, so nothing is lost.'}return f.apply(this,[m].concat([].slice.call(arguments,1)))}})();

function askPlato20(t){try{askPlato('Plato just told me: “'+t+'”. What does that mean, and what should I do now? Keep it short and give me the next step.')}catch(e){}}
/* in the bell: each message can be asked about */
(function(){const f=renderNotifs;renderNotifs=function(){const r=f.apply(this,arguments);try{const p=$('#notifPanel');if(!p)return r;
  S.notifications.filter(n=>n.kind==='toast').forEach(n=>{const el=[...p.querySelectorAll('*')].find(x=>x.childElementCount===0&&x.textContent.trim()===n.title);const row=el&&(el.closest('li,.ni,.notif,button,div[onclick]')||el.parentElement);
    if(row&&!row.querySelector('.t20-ask2'))row.insertAdjacentHTML('beforeend','<button class="link t20-ask2" onclick="event.stopPropagation();askPlato20(\''+jsq(n.title)+'\')">Ask Plato</button>')})}catch(e){}return r}})();

/* ── 3. add and remove: the card always shows the truth, and taking one off feels like taking it off ── */
function tgtSync20(name){try{const c=curCamp();const ex=findAccountByName(name);const on=!!(ex&&c&&c.targets.includes(ex.id));const want="toggleTarget('"+String(name).replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"')";
  document.querySelectorAll('[onclick]').forEach(b=>{if(b.getAttribute('onclick')!==want||!b.closest('#view'))return;const card=b.closest('article');
    if(b.closest('.pb-f,.bc-f')||b.classList.contains('btn')){b.className='btn '+(on?'btn-line on':'btn-primary')+' btn-sm t20-tg';b.innerHTML=on?'<span class="t20-on">'+ico('check')+'On your list</span><span class="t20-rm">'+ico('x')+'Remove</span>':ico('plus')+'Add to list';b.setAttribute('aria-pressed',on?'true':'false');b.title=on?'Take it off your list':''}
    if(card){card.classList.toggle('on',on);card.classList.remove('t20-in','t20-out');void card.offsetWidth;card.classList.add(on?'t20-in':'t20-out')}})}catch(e){}}
(function(){const f=toggleTarget;toggleTarget=function(name){const r=f.apply(this,arguments);setTimeout(()=>tgtSync20(name),30);setTimeout(()=>tgtSync20(name),400);return r}})();
/* cards drawn with "On your list" get the Remove hover too */
(function(){const f=card18;card18=function(x,on){let h=f.apply(this,arguments);if(on)h=h.replace(/(<button class="btn btn-line on btn-sm"[^>]*>)[\s\S]*?On your list(<\/button>)/,'$1<span class="t20-on">'+ico('check')+'On your list</span><span class="t20-rm">'+ico('x')+'Remove</span>$2').replace('class="btn btn-line on btn-sm"','class="btn btn-line on btn-sm t20-tg" title="Take it off your list"');return h}})();

/* ── 4. a memory for company pages: once you confirm a company's LinkedIn page, Plato never asks again,
      on any list, in any campaign, and every search for it uses that page ── */
function coMem20(){S.coMem20=S.coMem20||{};return S.coMem20}
function coKey20(n){return norm(String(n||'').replace(/\s*\(sample\)\s*$/i,''))}
function coRemember20(a){if(!a||!a.co20||!a.co20.ok)return;const M=coMem20();const v={linkedin:a.co20.linkedin,name:a.co20.name||'',domain:a.co20.domain||a.domain||'',at:a.co20.at||new Date().toISOString()};
  M[coKey20(a.name)]=v;if(a.co20.name&&coKey20(a.co20.name)!==coKey20(a.name))M[coKey20(a.co20.name)]=v}
function coRecall20(a){if(!a)return null;const M=coMem20();let v=M[coKey20(a.name)];if(!v){const d=coHost20(a.domain||domainOf(a));if(d)v=Object.values(M).find(x=>x.domain&&coHost20(x.domain)===d)}return v||null}
(function(){const f=coOk20;coOk20=function(a){if(f(a))return true;const v=coRecall20(a);if(v&&v.linkedin){a.co20=Object.assign({},v,{ok:1,source:'remembered'});if(v.domain&&!a.domain)a.domain=v.domain;return true}return false}})();
(function(){const f=coSave20;coSave20=function(){const aid=CO_OPEN20&&CO_OPEN20.aid;const r=f.apply(this,arguments);try{const a=accountById(aid);if(a&&a.co20&&a.co20.ok){coRemember20(a);save()}}catch(e){}return r}})();
(function(){const f=coFor20;coFor20=function(name){const a=f.apply(this,arguments);if(a)return a;const v=coMem20()[coKey20(name)];return v&&v.linkedin?{name,co20:Object.assign({ok:1},v)}:null}})();
setTimeout(()=>{try{(S.accounts||[]).forEach(a=>{if(a.co20&&a.co20.ok)coRemember20(a)})}catch(e){}},1200);

/* ── 5. Find decision makers: take a company off the list from its card ── */
function dmRemove20(aid){const c=curCamp();const a=accountById(aid);if(!c||!a)return;
  act('Removed '+a.name+' from '+(c.name||'this list'),()=>{c.targets=c.targets.filter(t=>t!==aid)},{refresh:false,ms:9000});refreshNav();go('prospects','people',true)}
(function(){const f=dmCard;dmCard=function(a){let h=f.apply(this,arguments);try{const btn='<button class="btn btn-ghost btn-xs dm20-rm" onclick="dmRemove20(\''+a.id+'\')" title="Take '+esc(a.name)+' off this list">'+ico('x')+'Remove from list</button>';
  const i=h.indexOf('<div class="co20-line');if(i>-1){const j=h.indexOf('</div>',i);return h.slice(0,j)+btn+h.slice(j)}const k=h.indexOf('</header>');return k>0?h.slice(0,k+9)+'<div class="co20-line ok">'+btn+'</div>'+h.slice(k+9):h}catch(e){return h}}})();
