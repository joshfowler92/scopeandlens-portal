/* ═══════════ v21i: notifications you can trust, cards that open with one tap, honest empty states, brands in the right sector ═══════════ */

/* ── 1. notifications: the last 24 hours only, read the moment you open them, no red counters anywhere ── */
function nRecent21(){const cut=Date.now()-864e5;return (S.notifications||[]).filter(n=>{const t=new Date(n.ts).getTime();return !isNaN(t)&&t>=cut})}
(function(){try{const seen=new Set();S.notifications=(S.notifications||[]).filter(n=>{if(/^Access request:/i.test(n.title||'')){if(Date.now()-new Date(n.ts)>864e5)return false;const k=n.title;if(seen.has(k))return false;seen.add(k)}return true})}catch(e){}})();
renderBell=function(){const b=$('#bellBtn');if(!b)return;const u=nRecent21().filter(n=>!n.read).length;b.innerHTML=ico('bell')+(u?'<span class="badge-dot">'+u+'</span>':'');b.setAttribute('aria-label',u?u+' new notifications':'Notifications');
  const d=$('#dot .bdg');if(d)d.style.display='none';if($('#notifPanel')&&$('#notifPanel').classList.contains('on'))renderNotifs()};
toggleBell=function(){const p=$('#notifPanel');if(!p)return;if(p.classList.contains('on')){p.classList.remove('on');return}renderNotifs();p.classList.add('on');
  /* opening the panel counts as reading it */
  setTimeout(()=>{let ch=0;(S.notifications||[]).forEach(n=>{if(!n.read){n.read=true;ch=1}});if(ch){save();const b=$('#bellBtn');if(b)b.innerHTML=ico('bell')}},600)};
notify=(function(f){return function(o){if(o&&/^Access request:/i.test(o.title||'')&&(S.notifications||[]).some(n=>n.title===o.title&&Date.now()-new Date(n.ts)<864e5))return;return f.apply(this,arguments)}})(notify);
renderNotifs=(function(f){return function(){const all=S.notifications;S.notifications=nRecent21();try{f.apply(this,arguments)}finally{S.notifications=all}
  const p=$('#notifPanel');if(!p)return;const mr=[...p.querySelectorAll('.nf21-h button')].find(b=>/Mark all read/.test(b.textContent));if(mr)mr.remove();
  const h=p.querySelector('.nf21-h b');if(h&&!p.querySelector('.nf21-sub'))h.insertAdjacentHTML('afterend','<small class="nf21-sub">Last 24 hours</small>');
  const e=p.querySelector('.nf21-e p');if(e&&NF21==='all')e.textContent='You are all caught up. Anything new from the last 24 hours shows here.'}})(renderNotifs);
setTimeout(()=>{try{renderBell()}catch(e){}},500);

/* ── 2. Engagement & Intent with nothing in it yet says why, and what to do about it ── */
function eiWhy21(){const live=(S.campaigns||[]).filter(c=>campLive(c));const T=live.flatMap(c=>campTargets(c));const ppl=T.reduce((n,a)=>n+(a.people||[]).length,0);
  const sent=live.reduce((n,c)=>n+Object.keys(c.sent||{}).length,0);const amp=typeof ampOn==='function'&&ampOn();
  const st=[[live.length&&T.length,'A live campaign with brands on it',live.length?T.length+' brand'+(T.length===1?'':'s')+' across '+live.length+' live campaign'+(live.length===1?'':'s'):'No live campaign yet',"go('prospects')",'Choose brands'],
    [ppl>0,'Decision makers at those brands',ppl?ppl+' people added':'Nobody added yet, so there is no one to hear from',"go('prospects','people')",'Find decision makers'],
    [sent>0,'Your first touchpoints approved',sent?sent+' approved so far':'Nothing approved yet',"go('launch')",'Approve messages'],
    [amp,'LinkedIn and email connected','So Plato can see accepts, opens, clicks and replies'+(amp?'':'. Until then, log replies yourself'),"go('settings')",'Connect']];
  const next=st.find(s=>!s[0]);
  return '<div class="eiw21"><div class="eiw21-h"><h3>No engagement yet, and here is why</h3><p>This page fills up as people respond to your touchpoints: accepting a connection, opening an email, clicking a link or replying. '+(next?'One step is still missing.':'Everything is in place, so the first signals tend to follow a few days after your first messages go out.')+'</p></div><ol>'+
    st.map(([ok,t,d,fn,l])=>'<li class="'+(ok?'ok':'')+'"><span class="eiw21-i">'+ico(ok?'check':'arrow')+'</span><div class="grow"><b>'+t+'</b><small>'+esc(d)+'</small></div>'+(ok?'':'<button class="btn btn-sm '+(next&&next[1]===t?'btn-primary':'btn-line')+'" onclick="'+fn+'">'+l+'</button>')+'</li>').join('')+'</ol></div>'}
VIEWS.signals=(function(f){return function(){let rows=[];try{rows=intentRows()}catch(e){}let h=String(f.apply(this,arguments));if(rows.length)return h;
  const box=document.createElement('div');box.innerHTML=h;const m=box.querySelector('.ei20');if(m)m.outerHTML=eiWhy21();else{box.querySelectorAll('.card.empty').forEach(x=>x.remove());const sh=box.querySelector('.sh');if(sh)sh.insertAdjacentHTML('afterend',eiWhy21())}return box.innerHTML}})(VIEWS.signals);

/* ── 3. prospect cards: media agency in words, the freed space shows spend and timing; click anywhere to open ── */
incRow18=function(p){let e=null;try{e=int2Of(p&&p.name)}catch(z){}const iv=p&&p.intel||{};const ag=(e&&e.ag)||iv.agency||iv.ag||'';const since=(e&&e.since)||iv.since||'';
  const sp=e&&e.uk?money20(e.uk):e&&e.usd?'$'+e.usd+'m':'';const tr=e&&e.tr!=null&&Math.abs(e.tr)>=.1?(e.tr>0?'Up ':'Down ')+Math.abs(Math.round(e.tr*100))+'% on last year':'';let t=null;try{t=timing20(p)}catch(z){}
  if(!ag&&!sp&&!t)return '<div class="pb-inc21 none"><div><small>Media agency</small><b>Not in our data yet</b></div></div>';
  return '<div class="pb-inc21"><div><small>Media agency</small><b>'+esc(ag||'Not known')+'</b>'+(since?'<span>Since '+esc(since)+'</span>':'')+'</div>'+(sp?'<div><small>UK media spend</small><b>'+esc(sp)+'</b>'+(tr?'<span class="'+(e.tr>0?'up':'dn')+'">'+tr+'</span>':'')+'</div>':'')+(t?'<div><small>Timing</small><b style="color:'+(t.c||'inherit')+'">'+esc(t.l)+'</b></div>':'')+'</div>'};
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#view .pb[data-n]');if(!c||e.target.closest('button,a,input,label,select,textarea,summary,.ck,.pb-f'))return;e.preventDefault();try{openBrand(c.dataset.n)}catch(z){}});

/* ── 4. sectors: obvious mistakes put right, wherever a brand came from ── */
const SECFIX21=[[/\bwise( payments)?\b|monzo|revolut|starling bank|paypal|klarna|clearpay|\bbank(ing)?\b|building society|\bpayments?\b|\blending\b|\bloans?\b|\bcredit (card|union)\b|mortgage|\bpensions?\b|wealth|hargreaves|vanguard|nationwide|barclays|lloyds|natwest|hsbc|santander|halifax|virgin money|metro bank|tsb\b|aviva invest|fidelity|schroders|nutmeg|zopa|funding circle|chip\b|plum\b|moneybox/i,'finance',['insurance']],
  [/\bdisney\b|netflix|warner bros|paramount|universal (pictures|music)|sony (pictures|music)|spotify|\bitv\b|\bbbc\b|channel 4|\bsky (uk|tv|cinema)?\b|studios?\b|cinemas?\b|odeon|\bvue\b|cineworld|theatre|theatrical|\brecords\b|\bmusic\b|publishing|newspapers?|magazine|media group|entertainment|cameron mackintosh|live nation|ticketmaster|dazn|now tv|amazon prime video|apple tv/i,'media',['gaming','leisure']],
  [/pharma|\bhealth(care)?\b|medical|\bclinic\b|dental|opticians?|vitamins?|supplements?|\bboots\b|\bbupa\b|\bnhs\b|hospital|\bgsk\b|pfizer|astrazeneca|reckitt|haleon|bayer|sanofi|novartis|specsavers|superdrug|holland (&|and) barrett/i,'health',['wellbeing','fmcg','retail','insurance']]];
function sec21(p){if(!p||!p.name)return null;const n=p.name+' '+(p.sub||'');for(const [re,k,ok] of SECFIX21){if(re.test(p.name)){if(p.sector===k||ok.includes(p.sector))return null;return k}}
  /* the name says nothing, but the sector is health and the name has none of the health words: not health */
  if(p.sector==='health'&&!SECFIX21[2][0].test(n)&&/payments?|bank|studio|entertainment|records|games?/i.test(n))return /payments?|bank/i.test(n)?'finance':'media';return null}
function secSweep21(){let n=0;const fix=p=>{const k=sec21(p);if(k&&L_SECTORS[k]){p.sector=k;if(p.sk)p.sk=k;n++}};try{PROSPECTS.forEach(fix);(S.foundPros||[]).forEach(fix);(S.accounts||[]).forEach(a=>{const k=sec21({name:a.name,sector:a.sk,sub:a.sub});if(k&&L_SECTORS[k]){a.sk=k;n++}})}catch(e){}if(n)save();return n}
['find20','prospects','insights','signals'].forEach(k=>{const v=VIEWS[k];if(!v)return;VIEWS[k]=function(){try{secSweep21()}catch(e){}return v.apply(this,arguments)}});
setTimeout(()=>{try{secSweep21()}catch(e){}},2500);
