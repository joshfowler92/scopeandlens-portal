
/* ═══════════ v19h: agencies live inside Insights, Prospect Intent loses the big orbit, and finding prospects feels like an event ═══════════ */

/* ── 1. Agencies and their clients: a section of Insights & Signals that opens to show every agency ── */
(function(){const f=navHTML;navHTML=function(){return String(f.apply(this,arguments)).replace(/<button class="sd-i sd-sub19[\s\S]*?<\/button>/,'')}})();
function adToggle20(){AD19.open=!AD19.open;AD19.lim=0;go('insights',null,true);if(AD19.open)setTimeout(()=>{const s=$('#ad20');s&&s.scrollIntoView({behavior:'smooth',block:'start'})},60)}
function adSection20(){const on=typeof intelOn==='function'&&intelOn();
  if(!on)return '<section class="ad20" id="ad20"><div class="ad20-h lock">'+ico('people')+'<div class="grow"><h2>Agencies and their <span class="serif">clients.</span></h2><p>Every media agency, the brands they hold, how long for, and which clients look ready to move. Part of pitch intelligence: ask Scope &amp; Lens to switch it on.</p></div>'+ico('lock')+'</div></section>';
  const D=adData19();const clients=D.reduce((a,o)=>a+o.clients.length,0);const risk=D.reduce((a,o)=>a+o.clients.filter(c=>c.r.prob==='high'||c.r.prob==='review').length,0);
  const top=D.slice().sort((a,b)=>b.clients.length-a.clients.length).slice(0,6);
  let body='';if(AD19.open){const h=agencyDir19();const i=h.indexOf('<div class="mk19 mk20">');body='<div class="ad20-b">'+(i>-1?h.slice(i):h.replace(/^[\s\S]*?<\/div><\/div>/,''))+'</div>'}
  return '<section class="ad20'+(AD19.open?' open':'')+'" id="ad20"><button class="ad20-h" onclick="adToggle20()" aria-expanded="'+!!AD19.open+'">'+
    '<span class="ad20-st">'+top.map((o,i)=>'<i style="--h:'+hue(o.name)+';--i:'+i+'">'+esc(initials(o.name.replace(/\(sample\)/i,'')))+'</i>').join('')+'</span>'+
    '<span class="grow"><h2>Agencies and their <span class="serif">clients.</span></h2><small>'+D.length+' agenc'+(D.length===1?'y':'ies')+' · '+clients+' brands they hold'+(risk?' · <b>'+risk+' likely to pitch</b>':'')+'</small></span>'+
    '<span class="ad20-go">'+(AD19.open?'Close':'Open')+ico('arrow','a')+'</span></button>'+body+'</section>'}
(function(){const f=VIEWS.insights;VIEWS.insights=function(a){if(a==='agencies'){AD19.open=true;a=undefined}
  let h=String(f.call(this,a)).replace(/<div class="seg18 ins19-tabs"[\s\S]*?<\/button><\/div>/,'');
  const sec=adSection20();const k=h.indexOf('<div class="cv2-sh in18-sh">');return k>-1?h.slice(0,k)+sec+h.slice(k):h+sec}})();
/* the directory's own buttons keep you on Insights with the section open */
adGeo19Set=function(g){AD19.geo=AD19.geo===g?'':g;AD19.lim=0;AD19.open=true;go('insights',null,true)};
(function(){const f=agencyDir19;agencyDir19=function(){return String(f.apply(this,arguments)).replace(/go\(\\?'insights\\?',\\?'agencies\\?',true\)/g,"AD19.open=true;go('insights',null,true)")}})();

/* ── 2. Prospect Intent: the big orbit and gauge are gone; the lists do the work ── */
(function(){const f=VIEWS.signals;VIEWS.signals=function(){const h=String(f.apply(this,arguments));if(h.indexOf('orbitc')<0)return h;
  const t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('.orbitc').forEach(e=>{const p=e.parentElement;e.remove();if(p&&p.classList.contains('sg18')&&!p.children.length)p.remove()});return t.innerHTML}})();

/* ── 3. Finding prospects: the numbers climb and the logos pile up ── */
function fxStatus20(i){const S=['Reading your agency profile','Checking every brand in your sectors','Matching the size of brand you win','Reading the latest news for a reason to talk','Spotting who is likely to review their agency','Ranking them by fit'];return S[Math.min(S.length-1,i)]}
function fxCount20(el,to,ms){if(!el)return;const t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-GB');if(k<1&&SC18&&!SC18.done)requestAnimationFrame(step);else if(k>=1)el.textContent=to.toLocaleString('en-GB')};requestAnimationFrame(step)}
function fxBurst20(host){const cols=['#2c56ed','#e8590c','#12b886','#f59f00','#e64980','#7950f2'];let h='';for(let i=0;i<46;i++){const a=Math.random()*Math.PI*2,d=120+Math.random()*260;h+='<i style="--x:'+Math.round(Math.cos(a)*d)+'px;--y:'+Math.round(Math.sin(a)*d-60)+'px;--r:'+Math.round(Math.random()*720-360)+'deg;--c:'+cols[i%cols.length]+';--d:'+Math.round(Math.random()*160)+'ms"></i>'}
  const b=document.createElement('div');b.className='fx20-burst';b.innerHTML=h;host.appendChild(b);setTimeout(()=>b.remove(),2200)}
(function(){const f=findNow;findNow=async function(){const r=await f.apply(this,arguments);const F=SC18;if(!F||F.done||F.v20)return r;F.v20=1;F.timers.forEach(clearTimeout);F.timers=[];if(typeof fxFunnel21==='function'){fxFunnel21(F);return r}
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const X=F.fresh;const c=F.c;const secs=campSecs(c);
  const checked=PROSPECTS.filter(p=>secs.includes(p.sector)&&!isAgency18(p)).length;
  const news=X.filter(x=>x.p.nt&&x.p.nt!=='none'&&monthsAgo(x.p.nd)<=6).length;const hot=X.filter(x=>{try{return ['high','med'].includes(pitch18(x.p).lvl)}catch(e){return false}}).length;
  F.o.className='scan18 fx20';
  F.o.innerHTML='<div class="fx20-in"><div class="fx20-top">'+agentFace('prospects',44,{badge:false})+'<div class="grow"><b>Nora is finding your prospects</b><small id="fx20S">'+fxStatus20(0)+'</small></div><button class="btn btn-ghost btn-sm" onclick="scan18Done()">Skip</button></div>'+
    '<div class="fx20-n"><div><b id="fx20a">0</b><small>brands checked</small></div><div class="hi"><b id="fx20b">0</b><small>fit your agency</small></div><div><b id="fx20c">0</b><small>with a reason to talk now</small></div><div><b id="fx20d">0</b><small>could review their agency soon</small></div></div>'+
    '<div class="fx20-pile" id="fx20P" aria-hidden="true"></div>'+
    '<div class="fx20-f" id="fx20F"><div class="grow"><b>'+X.length+' new prospect'+(X.length===1?'':'s')+', ready for you.</b><small>Sorted by fit, each with the reason to talk to them now.</small></div><button class="btn btn-primary" onclick="scan18Done()">See your prospects'+ico('arrow','a')+'</button></div></div>';
  const T=reduce?600:6400;const P=$('#fx20P');
  fxCount20($('#fx20a'),checked,T*.92);F.timers.push(setTimeout(()=>fxCount20($('#fx20b'),X.length,T*.7),T*.12));F.timers.push(setTimeout(()=>fxCount20($('#fx20c'),news,T*.5),T*.4));F.timers.push(setTimeout(()=>fxCount20($('#fx20d'),hot,T*.4),T*.55));
  for(let i=1;i<6;i++)F.timers.push(setTimeout(()=>{const s=$('#fx20S');if(s){s.classList.remove('sw');void s.offsetWidth;s.textContent=fxStatus20(i);s.classList.add('sw')}},i*T/6));
  const gap=X.length?(T*.78)/X.length:0;
  X.forEach((x,i)=>F.timers.push(setTimeout(()=>{if(!P)return;const strong=x.s>=80;const rot=Math.round(Math.random()*30-15);
    P.insertAdjacentHTML('beforeend','<span class="fx20-t'+(strong?' hot':'')+'" style="--r:'+rot+'deg;--fx:'+Math.round(Math.random()*60-30)+'px" title="'+esc(x.p.name)+'">'+logo(x.p.name,52)+'<em>'+x.s+'</em></span>')},reduce?0:T*.12+i*gap)));
  F.timers.push(setTimeout(()=>{const ft=$('#fx20F');if(ft)ft.classList.add('on');const n=$('#fx20b');if(n)n.parentElement.classList.add('pop');if(!reduce)fxBurst20(F.o.querySelector('.fx20-in'))},T+200));
  F.timers.push(setTimeout(scan18Done,T+3600));return r}})();

/* ── one way to find an organisation's website, wherever it is stored, so every logo can load ── */
let DOMX19={k:'',m:null};
function domIndex19(){const k=PROSPECTS.length+'|'+((S&&S.accounts)||[]).length+'|'+Object.keys((S&&S.domains)||{}).length+'|'+Object.keys(DOMAINS).length;if(DOMX19.k===k&&DOMX19.m)return DOMX19.m;
  const m=new Map();const put=(n,d)=>{if(n&&d&&!m.has(norm(n)))m.set(norm(n),String(d).replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/.*$/,''))};
  Object.entries(DOMAINS).forEach(([n,d])=>put(n,d));PROSPECTS.forEach(p=>put(p.name,p.domain));((S&&S.accounts)||[]).forEach(a=>put(a.name,a.domain||a.website));
  Object.entries((S&&S.domains)||{}).forEach(([n,d])=>{if(d&&!m.has(n))m.set(n,d)});((S&&S.foundPros)||[]).forEach(c=>put(c.name,c.domain));
  DOMX19={k,m};return m}
(function(){const f=domainOf;domainOf=function(a){const d=f.apply(this,arguments);if(d)return d;if(!a)return '';const n=typeof a==='string'?a:a.name;return n?(domIndex19().get(norm(String(n).replace(/\s*\(sample\)\s*$/i,'')))||''):''}})();
