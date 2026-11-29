/* ═══════════ v19b: fixes ═══════════ */

/* ── markets: toggle the sectors this campaign looks in, straight from the brands page, plus where ── */
let PK19_REG='';
function mkToggle19(k){const c=curCamp();if(!c)return;const cur=campSecs(c).slice();const on=cur.includes(k);if(on&&cur.length===1){toast('Keep at least one market');return}
  c.sectors=on?cur.filter(x=>x!==k):cur.concat(k);c.reveal=Math.max(c.reveal||24,24);save();go('prospects','brands',true);toast(on?'Stopped looking in '+secLabel(k):'Now looking in '+secLabel(k))}
function mkOnly19(k){const c=curCamp();if(!c)return;c.sectors=[k];save();go('prospects','brands',true)}
function marketsRow19(c){const on=campSecs(c);const n=k=>PROSPECTS.filter(p=>p.sector===k&&!isAgency18(p)).length;
  const regs=[...new Set(pool18(c).seen.map(x=>x.p.region).filter(r=>r&&L_REGIONS[r]))];
  return '<div class="mk19"><div class="mk19-r"><span class="mk19-l">'+ico('layers')+'Markets</span><div class="mk19-c">'+Object.entries(L_SECTORS).map(([k,v])=>'<button class="'+(on.includes(k)?'on':'')+'" onclick="mkToggle19(\''+k+'\')" ondblclick="mkOnly19(\''+k+'\')" title="Click to add or remove. Double-click to look only here.">'+(on.includes(k)?ico('check'):'')+esc(v.label)+'<i>'+n(k)+'</i></button>').join('')+'</div></div>'+
    (regs.length>1?'<div class="mk19-r"><span class="mk19-l">'+ico('target')+'Where</span><div class="mk19-c"><button class="'+(!PK19_REG?'on':'')+'" onclick="PK19_REG=\'\';go(\'prospects\',\'brands\',true)">Anywhere</button>'+regs.map(r=>'<button class="'+(PK19_REG===r?'on':'')+'" onclick="PK19_REG=\''+r+'\';go(\'prospects\',\'brands\',true)">'+esc(L_REGIONS[r])+'</button>').join('')+'</div></div>':'')+'</div>'}
(function(){const f=VIEWS.prospects;VIEWS.prospects=function(tab){let h=String(f.apply(this,arguments));const c=curCamp();if(!c||tab==='people')return h;
  return h.replace(/<div class="cs18">[\s\S]*?<\/button><\/div>/,marketsRow19(c))}})();
(function(){const f=pool18;pool18=function(c){const r=f(c);if(PK19_REG){r.seen=r.seen.filter(x=>x.p.region===PK19_REG||r.chosen.has(norm(x.p.name)))}return r}})();

/* ── the "things left" box: one line you can open, so the step itself is always in view ── */
(function(){const f=agLeftBar18;agLeftBar18=function(){const h=f();if(!h||h.indexOf('al18-l')<0)return h;const L=agLeft18();
  return '<details class="al18 al19"><summary>'+ico('target')+'<b>'+L.length+' thing'+(L.length===1?'':'s')+' left before your first campaign</b><span>Show</span>'+ico('arrow','a')+'</summary>'+h.slice(h.indexOf('<div class="al18-l">')).replace(/<\/div>$/,'')+'</details>'}})();

/* ── the opening screens animate once they are actually on screen ── */
function ob19Go(){const el=$('#onb .ob19');if(!el||el.classList.contains('go'))return;let n=0;
  const tick=()=>{const onb=$('#onb');const ld=document.getElementById('slLoader');const ldOn=ld&&getComputedStyle(ld).display!=='none'&&+getComputedStyle(ld).opacity>0.05&&getComputedStyle(ld).visibility!=='hidden';
    if(onb&&onb.classList.contains('on')&&document.visibilityState==='visible'&&!ldOn){requestAnimationFrame(()=>el.classList.add('go'));return}if(++n<80)setTimeout(tick,120);else el.classList.add('go')};tick()}
(function(){const f=onbDraw;onbDraw=function(){const r=f.apply(this,arguments);ob19Go();return r}})();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')ob19Go()});

/* demo agency: three invented case studies so the tab shows a finished state */
(function(){const f=demoSuper;demoSuper=function(){const s=f.apply(this,arguments);try{const O=s.setup.offer=s.setup.offer||{};O.ctx=O.ctx||{};if(!(O.ctx.cases||[]).length)O.ctx.cases=[
  {client:'Harbour and Vale Building Society',result:'31% more under 35s joined in a year',problem:'Younger members thought they were old fashioned',did:'A new brand platform and a member campaign'},
  {client:'Oakmere Mutual',result:'Spontaneous awareness up 9 points in twelve months',problem:'A challenger nobody outside the North West had heard of',did:'A four week brand sprint, then a national TV and social launch'},
  {client:'Kestrel Lane Insurance',result:'Quote starts up 22% in the first quarter',problem:'Lost in a sea of price comparison lookalikes',did:'One clear idea, rolled out across search, social and the quote journey'}]}catch(e){}return s}})();
