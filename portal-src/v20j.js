/* ═══════════ v20j: Plato on a phone, as an app ═══════════
   Builds on the tab bar and sheets from v13: a campaign title and step switcher pinned under the top bar,
   filters in a sheet behind one button, Plato's reminders as a slim card above the tab bar, notifications from the top,
   and layouts made for thumbs. Only runs on narrow screens (the same breakpoint as the tab bar). */
Object.assign(IC,{filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',chev:'<path d="M6 9l6 6 6-6"/>'});
function m20(){try{return isApp()}catch(e){return innerWidth<=900}}
const M20_CAMP=['prospects','give','reach','launch'];
const M20_STEPS=[['prospects','Find','Nora'],['give','Build','Gus'],['reach','Plan','Priya'],['launch','Speak','Otis']];
function m20Body(){document.body.classList.toggle('m20',m20())}
/* 1. the campaign you are in, under the title, and its four steps one tap apart */
function m20Steps(){const c=curCamp();if(!c)return '';return '<nav class="m20-st" aria-label="Campaign steps">'+M20_STEPS.map(([k,l],i)=>{let st=0;try{st=campStepState(c,k)}catch(e){}
  return '<button class="'+(VIEW===k?'on ':'')+(st===2?'dn':'')+'" onclick="buzz&&buzz();go(\''+k+'\')"'+(VIEW===k?' aria-current="step"':'')+'><i>'+(st===2&&VIEW!==k?ico('check'):(i+1))+'</i>'+l+'</button>'}).join('')+'</nav>'}
(function(){const f=crumb;crumb=function(){const r=f.apply(this,arguments);try{const el=$('#crumb');if(el&&m20()&&M20_CAMP.includes(VIEW)){const c=curCamp();if(c&&!el.querySelector('.m20-cn')){
  const t=(MODULES.find(x=>x.k===VIEW)||{}).l||el.textContent;el.innerHTML='<small class="m20-cn" onclick="tabGo(\'camp\')">'+esc(c.name)+' '+ico('chev','m20-dn')+'</small><b>'+esc(t)+'</b>'}}}catch(e){}return r}})();
/* 2. filters live in a sheet; the page keeps a tidy toolbar */
function m20FiltersCount(){const m=$('#view .mk19');if(!m)return 0;return [...m.querySelectorAll('button.on')].filter(b=>!/^(Anywhere|Any |All |Anywhere in the UK)/.test(b.textContent.trim())).length}
function m20FiltersOpen(){const m=$('#view .mk19');if(!m)return;sheet('<div class="ms-h"><small>Find Your Prospects</small><h2>Filters</h2></div><div class="m20-fs">'+m.outerHTML+'</div><div class="m20-fsf"><button class="btn btn-primary" onclick="closeSheet()">Show '+(($('#pk19N,#ag20N')||{}).textContent||'results')+'</button></div>','m20fs');const s=$('#msheet .mk19');if(s)s.classList.add('m20-in')}
function m20FiltersSync(){const s=$('#msheet.on.m20fs');if(!s)return;const m=$('#view .mk19');const box=s.querySelector('.m20-fs');if(m&&box){box.innerHTML=m.outerHTML;const x=box.querySelector('.mk19');if(x)x.classList.add('m20-in')}
  const b=s.querySelector('.m20-fsf .btn');if(b)b.textContent='Show '+(($('#pk19N,#ag20N')||{}).textContent||'results')}
function m20Toolbar(){const v=$('#view');if(!v||!m20()||VIEW!=='prospects'||VIEW_ARG==='people')return;const m=v.querySelector('.mk19');if(!m||v.querySelector('.m20-tb'))return;
  const n=m20FiltersCount();(v.querySelector('.pk-bar')||m).insertAdjacentHTML('beforebegin','<div class="m20-tb"><button class="m20-fb" onclick="m20FiltersOpen()">'+ico('filter')+'Filters'+(n?'<i>'+n+'</i>':'')+'</button><span class="grow"></span><button class="m20-fb" onclick="tabGo(\'plato\')">'+platoFace(22)+'Ask Plato</button></div>')}
/* 3. after every page: steps strip, toolbar, keep sheets in step */
function m20After(){m20Body();if(!m20())return;const vi=$('#view .view-inner')||$('#view');if(!vi)return;
  if(M20_CAMP.includes(VIEW)&&!vi.querySelector('.m20-st'))vi.insertAdjacentHTML('afterbegin',m20Steps());
  m20Toolbar();m20FiltersSync();m20NudgeWatch();m20Nudge()}
(function(){const f=go;go=function(){const r=f.apply(this,arguments);try{setTimeout(m20After,0)}catch(e){}return r}})();
addEventListener('resize',()=>{const was=document.body.classList.contains('m20');m20Body();if(was!==m20())try{render()}catch(e){}});
/* 4. Plato's reminders: a slim card above the tab bar that opens when tapped */
function m20Nudge(){const n=$('#plNudge');if(!n||!m20())return;if(!n.dataset.m20){n.dataset.m20=1;n.addEventListener('click',e=>{if(!m20())return;if(e.target.closest('button,a'))return;n.classList.toggle('m20x')})}
  if(n.classList.contains('on')&&!n.classList.contains('m20seen')){n.classList.add('m20seen');n.classList.remove('m20x')}}
let M20NO=null;function m20NudgeWatch(){const n=$('#plNudge');if(!n||M20NO)return;M20NO=new MutationObserver(()=>{if(!n.classList.contains('on'))n.classList.remove('m20seen');else m20Nudge()});M20NO.observe(n,{attributes:true,attributeFilter:['class']})}
/* 5. agency profile: the tiles in a neat two-up grid, and the sheet takes the whole screen */
/* (styles only) */
/* 6. pull the page back to the top when the same tab is tapped again */
(function(){const f=tabGo;tabGo=function(k){const v=$('#view');if(k==='home'&&VIEW==='home'&&v&&v.scrollTop>40){v.scrollTo({top:0,behavior:'smooth'});return}return f.apply(this,arguments)}})();
setTimeout(m20After,600);
