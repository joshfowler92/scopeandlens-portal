/* ═══════════ v19l: decision makers as live intel, a guided touchpoint builder, stages that tick, a smarter best fit ═══════════ */

/* ── 1. the LinkedIn mark, first, and one name for the deeper view: Get intel ── */
const LI22='<svg class="li22-i" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#0a66c2"/><path fill="#fff" d="M7.1 9.6h2.3V17H7.1zM8.25 6a1.33 1.33 0 1 1 0 2.66 1.33 1.33 0 0 1 0-2.66zM10.8 9.6H13v1h.03c.31-.58 1.06-1.2 2.18-1.2 2.33 0 2.76 1.53 2.76 3.53V17h-2.3v-3.6c0-.86-.02-1.97-1.2-1.97-1.2 0-1.38.94-1.38 1.9V17h-2.3z"/></svg>';
function liBtn22(p,a,cls){const li=p.li||p.linkedin;return '<a class="li22'+(cls?' '+cls:'')+(li?'':' find')+'" href="'+esc(li||liOf18(p,a))+'" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="'+(li?'Open their LinkedIn':'Find them on LinkedIn')+'">'+LI22+'<span>'+(li?'LinkedIn':'Find on LinkedIn')+'</span></a>'}
function intelBtn22(aid,name,cls){return '<button class="gi22'+(cls?' '+cls:'')+'" onclick="event.stopPropagation();ppl21(\''+aid+'\',\''+esc(name).replace(/'/g,"\\'")+'\')">'+ico('sparkle')+'<span>Get intel</span></button>'}
function av22(p,a,sz){const ph=p.photo||photoByName18(p.name,a);return '<span class="av22" style="--h:'+hue(p.name)+';width:'+sz+'px;height:'+sz+'px">'+(ph?'<img src="'+esc(ph)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'<b>'+esc(initials(p.name))+'</b></span>'}

/* ── 2. the stakeholder map: three lanes you drag people between, everyone clickable for intel, removable ── */
let DRAG22=null;
function dragStart22(ev,aid,kind,id){DRAG22={aid,kind,id};ev.dataTransfer.effectAllowed='move';try{ev.dataTransfer.setData('text/plain',id)}catch(e){}setTimeout(()=>{const c=document.getElementById('dm18-'+aid);c&&c.classList.add('dragging22')},0)}
function dragEnd22(aid){const c=document.getElementById('dm18-'+aid);c&&c.classList.remove('dragging22');document.querySelectorAll('.ln22.over').forEach(x=>x.classList.remove('over'))}
function dragOver22(ev,el,aid){if(!DRAG22||DRAG22.aid!==aid)return;ev.preventDefault();el.classList.add('over')}
function drop22(ev,aid,tier){ev.preventDefault();const D=DRAG22;DRAG22=null;dragEnd22(aid);if(!D||D.aid!==aid)return;const a=accountById(aid);if(!a)return;
  if(D.kind==='p'){const p=a.people.find(x=>x.id===D.id);if(!p||tierOf18(p)===tier)return;p.tier18=tier;save();redraw22(aid);toast(p.name.split(' ')[0]+' moved to '+TIER18.find(t=>t[0]===tier)[1])}
  else{const K=vk21(aid,D.id);const V=VER21[K]||{};if(!V.li&&!V.em){toast('Confirm their LinkedIn or email first, then drag them in');return}vAdd21(aid,D.id);const p=a.people.find(x=>norm(x.name)===norm(D.id));if(p){p.tier18=tier;save()}redraw22(aid)}}
function tierSet22(aid,pid,tier){const a=accountById(aid);const p=a&&a.people.find(x=>x.id===pid);if(!p)return;p.tier18=tier;save();redraw22(aid);const m=document.querySelector('.pp22-tier');if(m)m.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===tier))}
function rmPerson22(aid,pid){const a=accountById(aid);const p=a&&a.people.find(x=>x.id===pid);if(!p)return;
  act('Removed '+p.name+' from '+a.name,()=>{a.people=a.people.filter(x=>x.id!==pid)},{refresh:false,quiet:true});closeOverlays();redraw22(aid);refreshNav()}
function redraw22(aid){const el=document.getElementById('dm18-'+aid);const a=accountById(aid);if(el&&a){el.outerHTML=dmCard(a)}else go('prospects','people',true)}
function chip22(a,p){const t=tierOf18(p);const hit=roleHit21(p.role||p.title);const nq=esc(p.name).replace(/'/g,"\\'");
  return '<div class="ch22" draggable="true" ondragstart="dragStart22(event,\''+a.id+'\',\'p\',\''+p.id+'\')" ondragend="dragEnd22(\''+a.id+'\')" onclick="ppl21(\''+a.id+'\',\''+nq+'\')" role="button" tabindex="0" onkeydown="if(event.key===\'Enter\')this.click()" title="Drag to another lane, or click for intel">'+
    '<span class="ch22-g" aria-hidden="true">⋮⋮</span>'+av22(p,a,38)+'<span class="ch22-m"><b>'+esc(p.name)+'</b><small>'+esc(p.role||'Role not set')+'</small><span class="ch22-ok">'+(p.liOk21?'<i class="li" title="LinkedIn confirmed">'+LI22+'</i>':'')+(p.emOk21?'<i class="em" title="Email confirmed">'+ico('mail')+'</i>':'')+(hit?'<i class="hit" title="Matches '+esc(hit)+'">'+ico('target')+'</i>':'')+'</span></span>'+
    '<button class="ch22-x" aria-label="Remove '+esc(p.name)+'" onclick="event.stopPropagation();rmPerson22(\''+a.id+'\',\''+p.id+'\')">'+ico('x')+'</button></div>'}
function dossier22(a,p,isNew){const K=vk21(a.id,p.name);const V=VER21[K]||{};const hit=roleHit21(p.role||p.title);const nq=esc(p.name).replace(/'/g,"\\'");const E=email21(p,a);const ok=V.li||V.em;
  return '<div class="v21 ds22'+(ok?' ok':'')+'" draggable="'+(ok?'true':'false')+'" ondragstart="dragStart22(event,\''+a.id+'\',\'s\',\''+nq+'\')" ondragend="dragEnd22(\''+a.id+'\')">'+
    '<div class="ds22-top">'+av22(p,a,44)+'<div class="ds22-n"><b>'+esc(p.name)+'</b>'+(isNew?'<span class="pb-new21">New</span>':'')+'<small>'+esc(p.role||p.title||'Role not shown')+(p.location?' · '+esc(p.location):'')+'</small></div></div>'+
    (hit?'<span class="v21-hit">'+ico('target')+'Matches '+esc(hit)+'</span>':'')+emLine21(p,a)+
    '<div class="ds22-cf"><small>Confirm before you add</small><label><input type="checkbox"'+(V.li?' checked':'')+' onchange="vTick21(\''+a.id+'\',\''+nq+'\',\'li\',this);ds22Sync(this)"><span>Right person on LinkedIn</span></label>'+(E?'<label><input type="checkbox"'+(V.em?' checked':'')+' onchange="vTick21(\''+a.id+'\',\''+nq+'\',\'em\',this);ds22Sync(this)"><span>Email confirmed</span></label>':'')+'</div>'+
    '<div class="ds22-a">'+liBtn22(p,a)+intelBtn22(a.id,p.name)+'<button class="btn btn-primary btn-xs v21-add" onclick="vAdd21(\''+a.id+'\',\''+nq+'\')"'+(ok?'':' disabled title="Confirm LinkedIn or email first"')+'>'+ico('plus')+'Add</button></div></div>'}
function ds22Sync(el){const d=el.closest('.ds22');if(d)d.setAttribute('draggable',d.classList.contains('ok')?'true':'false')}
vRow21=function(a,p,isNew){return dossier22(a,p,isNew)};
dmCard=function(a){const n=a.people.length;const amp=ampOn();const left=Math.max(0,DM_DAY18-dmUse18());const busy=DM_BUSY18[a.id];const L=S.live.people[a.name];const q="'"+a.id+"'";const T=roleTitles21();
  const pr=PROSPECTS.find(x=>norm(x.name)===norm(a.name))||{};let pl=null;try{pl=pr.name?pitch18(pr):null}catch(e){}
  const cov=Math.min(5,n);const ring='<span class="cv22" style="--p:'+(cov/5)+'"><b>'+n+'</b><small>of 3 to 5</small></span>';
  const lanes=TIER18.map(([k,l,s,c])=>{const P=a.people.filter(p=>tierOf18(p)===k);const want=T.filter(r=>senOf18(r)===k).slice(0,2);
    return '<div class="ln22" style="--c:'+c+'" ondragover="dragOver22(event,this,\''+a.id+'\')" ondragleave="this.classList.remove(\'over\')" ondrop="drop22(event,\''+a.id+'\',\''+k+'\')"><div class="ln22-h"><i></i><b>'+l+'</b><span>'+P.length+'</span></div><small class="ln22-s">'+s+'</small>'+
      P.map(p=>chip22(a,p)).join('')+'<div class="ln22-drop">'+(P.length?'Drop here':(want.length?'Looking for '+esc(want.join(' or ')):'Drag someone here'))+'</div></div>'}).join('');
  const btn=amp?'<button class="btn btn-primary btn-sm dm18-go" onclick="findDM('+q+')" id="dmb-'+a.id+'"'+(busy||!left?' disabled':'')+'>'+agentFace('prospects',22,{badge:false})+'<span>'+(L?'Find more people':'Find decision makers')+'</span></button><small class="dm22-left">'+LI22+left+' of '+DM_DAY18+' LinkedIn searches left today</small>':
    '<button class="btn btn-line btn-sm" onclick="findDM('+q+')" id="dmb-'+a.id+'">'+ico('search')+(L?'Find more people':'Find decision makers')+'</button>';
  const search=busy?'<div class="dm18-busy dm22-busy"><div class="dm18-rad">'+agentFace('prospects',40,{badge:false})+'<i></i><i></i></div><div class="grow"><b>Nora is searching LinkedIn</b><small>Looking for '+esc(T.slice(0,3).join(', ')||'marketing leaders')+' at '+esc(a.name)+'</small><div class="dm18-sk"><span></span><span></span><span></span></div></div></div>':'';
  const sig=[pl&&pl.lvl==='high'?['radar','Likely to review their agency']:null,pr.nt&&pr.nt!=='none'&&monthsAgo(pr.nd)<=3?['bolt','Fresh news to open with']:null,pr.intel&&pr.intel.agency?['people','With '+pr.intel.agency]:null].filter(Boolean);
  return '<div class="dm dm18 dm22" id="dm18-'+a.id+'"><header class="dm22-h" style="--h:'+hue(a.name)+'"><div class="dm22-id">'+logo(a,48)+'<div><small>Stakeholder intel</small><h3>'+esc(a.name)+'</h3><p>'+esc(a.sub||secLabel(a.sector)||'')+'</p></div></div>'+ring+
      (sig.length?'<div class="dm22-sig">'+sig.map(([i,t])=>'<span>'+ico(i)+esc(t)+'</span>').join('')+'</div>':'')+'</header>'+
    '<div class="dm22-map">'+lanes+'</div>'+
    '<p class="dm22-tip">'+ico('grid')+'Drag people between lanes. Click anyone for their intel.</p>'+search+
    (!busy?suggHtml21(a):'')+
    '<div class="dm-f dm22-f"><div class="dm22-fl">'+btn+'</div><button class="btn btn-ghost btn-sm" onclick="openPersonForm('+q+')">'+ico('plus')+'Add someone you know</button></div></div>'};
/* the found list: confirm, then add or drag onto the map */
(function(){const f=suggHtml21;suggHtml21=function(a){const h=f.apply(this,arguments);if(!h)return h;
  return h.replace('<div class="dm-s v21-s">','<div class="dm-s v21-s ds22-s">').replace(/<small>(Matched to the roles[\s\S]*?|Set who you want[\s\S]*?)<\/small>/,(m,t)=>'<small>'+t.replace('. Tick LinkedIn or email to confirm before you add.','')+'. Confirm each one, then add them or drag them onto the map.</small>')}})();

/* ── 3. the intel card: a dossier, no tick boxes, the tier you can change, and remove ── */
ppl21=function(aid,name){const a=accountById(aid);if(!a)return;const k=norm(name);const mine=a.people.find(p=>norm(p.name)===k);const p=mine||sugg21(a).find(x=>norm(x.name)===k);if(!p)return;
  const pr=PROSPECTS.find(x=>norm(x.name)===norm(a.name))||{};const role=p.role||p.title||'';const rk=roleKey21(role);const R=L_ROLES[rk];const tierK=p.tier18||senOf18(role);const tier=TIER18.find(t=>t[0]===tierK)||TIER18[2];
  const sec=L_SECTORS[pr.sector||a.sector]||null;const D=(typeof myDiscs==='function'?myDiscs():[]).filter(x=>DISC[x]);const probs=(S.setup.profile.problems||[]).map(x=>L_PROBLEMS[x]).filter(Boolean);
  let pl=null;try{pl=pr.name?pitch18(pr):null}catch(e){}const cs=(typeof cx18==='function'?cx18().cases:[])||[];const word=sec?secLabel(pr.sector||a.sector).split(/[ ,&]/)[0]:'';const cse=word?cs.find(x=>x&&new RegExp('\\b'+word,'i').test([x.client,x.problem,x.did,x.result].join(' '))):null;
  const E=email21(p,a);const first=String(p.name).split(' ')[0];const hit=roleHit21(role);const nq=esc(p.name).replace(/'/g,"\\'");
  const cares=[R?R.cares:'',tierK==='c'?'the board’s view of marketing, and whether it pays back':tierK==='d'?'owning a brief that lands, and agencies that make them look good':'getting good work out of the door without endless rounds',sec?'what is moving in '+secLabel(pr.sector||a.sector).toLowerCase()+': '+sec.signals[0]:''].filter(Boolean);
  const interest=D.slice(0,3).map(x=>DISC[x].asset+(probs[0]?', built around '+probs[0].short:'')+' for '+a.name);
  const angles=[];if(pr.news&&pr.nt&&pr.nt!=='none')angles.push(['bolt','Their news','“'+clip21(pr.news,170)+'” Open with what it means for '+(R?String(R.label).split(/\s+or\s+/)[0].toLowerCase()+'s':'their team')+', not congratulations.']);
  if(pl&&pl.lvl!=='low')angles.push(['radar','Timing',(pl.short||pl.b&&pl.b[0]||'They may be looking at agencies soon')+'. Get on their radar before a review starts.']);
  if(probs[0])angles.push(['target','A problem they own',first+' is likely judged on '+(R?R.cares:'results')+'. Show how '+probs[0].short+' is costing them, with one example from their own brand.']);
  if(cse)angles.push(['trophy','Proof from their world','Your work for '+cse.client+(cse.result?' ('+String(cse.result).replace(/\.$/,'')+')':'')+' is the closest story to theirs.']);
  angles.push(['gift','Give before you ask','Send '+(D[0]?DISC[D[0]].asset:'one useful idea')+' made for '+a.name+', then ask for 20 minutes.']);
  const fromLI=[p.headline&&p.headline!==role?['Headline',p.headline]:null,p.location?['Based in',p.location]:null,p.since?['In the role since',p.since]:null,p.about?['In their words',p.about]:null].filter(Boolean);
  const V=VER21[vk21(aid,p.name)]||{};const conf=mine?[p.liOk21?'LinkedIn confirmed':'',p.emOk21?'Email confirmed':''].filter(Boolean):[V.li?'LinkedIn confirmed':'',V.em?'Email confirmed':''].filter(Boolean);
  const sigs=[pl?['radar','Pitch likelihood',pl.l||pl.lvl]:null,pr.intel&&pr.intel.agency?['people','Agency',pr.intel.agency]:null,pr.nd&&pr.nt&&pr.nt!=='none'?['bolt','Latest news',(L_TRIGGER_LABELS&&L_TRIGGER_LABELS[pr.nt])||'News']:null,['grid','Seniority',tier[1]]].filter(Boolean);
  modal('<div class="pp22"><div class="pp22-h" style="--h:'+hue(p.name)+';--c:'+tier[3]+'"><div class="pp22-glow" aria-hidden="true"></div>'+av22(p,a,84)+'<div class="pp22-t"><small>Prospect intel · '+esc(a.name)+'</small><h2>'+esc(p.name)+'</h2><p>'+esc(role||'Role not shown')+'</p>'+
      '<div class="pp22-b">'+liBtn22(p,a,'on-dark')+(E?'<span class="pp22-em">'+ico('mail')+esc(E.e)+'<em>'+(E.k==='guess'?'likely format':'from LinkedIn data')+'</em></span>':'')+'</div></div></div>'+
    '<div class="pp22-sg">'+sigs.map(([i,l,v])=>'<div>'+ico(i)+'<small>'+esc(l)+'</small><b>'+esc(v)+'</b></div>').join('')+(hit?'<div class="hit">'+ico('target')+'<small>Matches your roles</small><b>'+esc(hit)+'</b></div>':'')+'</div>'+
    (mine?'<div class="pp22-tier"><small>Where they sit</small>'+TIER18.map(([k2,l2,s2,c2])=>'<button data-t="'+k2+'" style="--c:'+c2+'" class="'+(k2===tierK?'on':'')+'" onclick="tierSet22(\''+a.id+'\',\''+p.id+'\',\''+k2+'\')">'+esc(l2)+'</button>').join('')+'</div>':'')+
    '<div class="pp22-g"><section><h4>'+ico('heart')+'What they care about</h4><ul>'+cares.map(t=>'<li>'+esc(t.charAt(0).toUpperCase()+t.slice(1))+'</li>').join('')+'</ul></section>'+
      '<section><h4>'+ico('sparkle')+'What would interest them</h4><ul>'+(interest.length?interest.map(t=>'<li>'+esc(t.charAt(0).toUpperCase()+t.slice(1))+'</li>').join(''):'<li>Add what you do best to your agency profile for ideas here</li>')+'</ul></section></div>'+
    '<section class="pp22-an"><h4>'+ico('bulb')+'Angles to open with</h4><ol>'+angles.slice(0,4).map(([ic,t,b])=>'<li><span class="pp22-ai">'+ico(ic)+'</span><span><b>'+esc(t)+'</b>'+esc(b)+'</span></li>').join('')+'</ol></section>'+
    '<section class="pp22-li"><h4>'+LI22+'From LinkedIn</h4>'+(fromLI.length?'<dl>'+fromLI.map(([k2,v])=>'<dt>'+esc(k2)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>':'<p class="muted small">LinkedIn shared their name and title only. Open their profile to read more before you reach out.</p>')+'</section>'+
    '<div class="modal-foot pp22-f">'+(mine?'<button class="btn btn-ghost btn-sm pp22-rm" onclick="rmPerson22(\''+a.id+'\',\''+p.id+'\')">'+ico('x')+'Remove from the map</button><span class="grow"></span>'+(conf.length?'<span class="pp22-cf">'+ico('check')+esc(conf.join(' · '))+'</span>':'')+'<button class="btn btn-primary" onclick="closeOverlays();personTimeline18(\''+a.id+'\',\''+mine.id+'\')">'+ico('pulse')+'Their timeline</button>':
      '<span class="grow small muted">'+(conf.length?ico('check')+' '+esc(conf.join(' · ')):'Confirm their LinkedIn or email on their card to add them')+'</span><button class="btn btn-primary"'+(conf.length?'':' disabled')+' onclick="closeOverlays();vAdd21(\''+a.id+'\',\''+nq+'\')">'+ico('plus')+'Add '+esc(first)+'</button>')+'</div></div>','wide')};
/* people already picked: the old tier toggle and list are gone, the map does it all */
(function(){const f=pRow;pRow=function(a,p,mine){let h=f.apply(this,arguments);return h.replace(/<button class="v21-b pr"[^>]*>[\s\S]*?<\/button>/,intelBtn22(a.id,p.name,'sm')).replace(/<a class="btn btn-line btn-xs dmp-li"[^>]*>[\s\S]*?<\/a>/,liBtn22(p,a,'sm'))}})();
/* CMO and Chief Marketing Officer are the same job */
(function(){const AB={'chief marketing officer':'cmo','chief executive officer':'ceo','chief digital officer':'cdo','chief growth officer':'cgo','chief brand officer':'cbo','vice president':'vp'};const f=roleHit21;
  roleHit21=function(role){const r=String(role||'');const h=f(r);if(h)return h;let x=r.toLowerCase(),y=x;Object.entries(AB).forEach(([k,v])=>{x=x.split(k).join(v);y=y.split(v).join(k)});return f(x)||f(y)}})();

/* ── 4. Plan Your Touchpoints: Priya's recommended route, or build your own week by week. Nothing is lost when you move on ── */
jMode18=function(c){return (c.reach&&c.reach.mode18)||'rec'};
function wbPhases22(){return [['Connect','#0a66c2','Get on their radar without asking for anything. A connection request with no note, and something genuinely useful in their inbox.',[0,1]],
  ['Give value','#e8590c','Show you understand their world. Thank them for connecting, follow up with one sharp insight, and engage with what they post.',[2,3,4,5]],
  ['Build familiarity','#7950f2','Be seen around, not just in their inbox. Share your thinking publicly, find a room to meet them, send something memorable in the post.',[6,7,8]],
  ['Show proof','#12b886','Let them see what you have done for brands like theirs. Proof on LinkedIn, a warm call if they have engaged, an invite to a room of their peers.',[9,10,11]],
  ['Make the ask','#e64980','Turn familiarity into a meeting. A second piece of value, a free workshop, then a friendly check-in.',[12,13,14,15]]]}
function wbPhase22(w,W){const P=wbPhases22();return P[Math.min(P.length-1,Math.floor((w-1)/Math.max(1,W)*P.length))]}
setJMode18=function(m){const c=curCamp();const R=c.reach;
  if(m==='rec'){R.mode18='rec';R.ch=REC_CH.slice();R.weeks=Math.max(8,R.weeks||12);R.steps=genSteps(c);priyaMatch(c);JB19.cur=null;save();toast('Using Priya’s recommended route. You can still change any touchpoint.');go('reach',null,true);return}
  if((R.steps||[]).length&&R.mode18!=='own'){modal('<h2>Build your own, week by week</h2><p class="sub">Start from a blank plan and add each touchpoint yourself, or start from Priya’s route and change it week by week.</p><div class="wb22-pick"><button onclick="wbStart22(0)">'+ico('plus')+'<b>Start blank</b><small>An empty plan. Priya suggests what each week should do.</small></button><button onclick="wbStart22(1)">'+agentFace('reach',30,{badge:false})+'<b>Start from Priya’s route</b><small>Her touchpoints, ready for you to change.</small></button></div>');return}
  wbStart22(1)};
function wbStart22(keep){const c=curCamp();const R=c.reach;closeOverlays();R.mode18='own';R.weeks=R.weeks||12;if(!keep)R.steps=[];R.wk22={};WB22.w=1;(R.steps||[]).forEach(s=>s.ok19=0);save();go('reach',null,true);toast('Build it week by week. Priya shows what each week should do.')}
jChoice18=function(c){const m=jMode18(c);const R=c.reach;const n=(R.steps||[]).length;
  return '<section class="jc18 jc22"><button class="jc18-o'+(m==='rec'?' on':'')+'" onclick="'+(m==='rec'?'':'setJMode18(\'rec\')')+'"><span class="jc18-i">'+agentFace('reach',34,{badge:false})+'</span><span class="grow"><b>Priya’s recommended route</b><small>The route that works for most agencies: LinkedIn, email, events, a workshop, a call and something in the post over twelve weeks. Check each touchpoint, change anything.</small></span><i>'+(m==='rec'?ico('check'):'')+'</i></button>'+
    '<button class="jc18-o'+(m==='own'?' on':'')+'" onclick="'+(m==='own'?'':'setJMode18(\'own\')')+'"><span class="jc18-i jc22-b">'+ico('layers')+'</span><span class="grow"><b>Build your own, week by week</b><small>Go week by week. Priya shows what each week should do and suggests touchpoints; you pick, write and confirm each week.</small></span><i>'+(m==='own'?ico('check'):'')+'</i></button></section>'+
    (m==='rec'?'<div class="jc18-sum">'+ico('check')+'<span><b>'+R.ch.map(k=>(REACH_CH.find(x=>x.k===k)||{l:k}).l).join(', ')+'</b> · '+n+' touchpoints over '+R.weeks+' weeks.</span></div>':'')};

/* the recommended route: step through every touchpoint, back and forward, nothing removed by moving on */
jbCur19=function(c){const L=jbSteps19(c);if(JB19.cur==='done')return null;return L.find(s=>s.id===JB19.cur)||L.find(s=>!s.ok19)||(JB19.review?L[0]:null)};
function jbGo22(d){const c=curCamp();const L=jbSteps19(c);const cur=jbCur19(c);if(!cur&&d>0)return;const i=cur?L.indexOf(cur):L.length;const j=i+d;if(j<0)return;JB19.cur=j>=L.length?'done':L[j].id;go('reach',null,true);setTimeout(()=>{const e=$('.jb19-card,.jb22-sum');if(e)e.scrollIntoView({behavior:'smooth',block:'nearest'})},60)}
jbVerify19=function(id){const c=curCamp();const s=c.reach.steps.find(x=>x.id===id);if(!s)return;const ti=$('.jb19-card .jb19-ti');if(ti&&ti.value.trim())s.t=ti.value.trim();s.ok19=1;save();JB19.fly=id;
  const L=jbSteps19(c);const i=L.findIndex(x=>x.id===id);const nextOpen=L.slice(i+1).find(x=>!x.ok19)||L.find(x=>!x.ok19);JB19.cur=nextOpen?nextOpen.id:'done';
  go('reach',null,true);setTimeout(()=>{JB19.fly=null},900);if(!L.some(x=>!x.ok19)){award&&award('journey','Journey approved');toast('Every touchpoint confirmed. Your sequence is ready.')}};
jbVerifyAll19=function(){const c=curCamp();c.reach.steps.forEach(s=>s.ok19=1);JB19.cur='done';save();go('reach',null,true);toast('All confirmed. You can still open and change any of them.')};
(function(){const f=jbHTML19;jbHTML19=function(c){if(jMode18(c)==='own')return wbHTML22(c);const L=jbSteps19(c);if(!L.length)return '';const cur=jbCur19(c);let h=f.apply(this,arguments);
  if(cur){const i=L.indexOf(cur);const nav='<div class="jb22-nav"><button class="btn btn-ghost btn-sm" '+(i>0?'onclick="jbGo22(-1)"':'disabled')+'>‹ Previous</button><span>'+(i+1)+' of '+L.length+'</span><button class="btn btn-ghost btn-sm" onclick="jbGo22(1)">'+(i<L.length-1?'Next ›':'Summary ›')+'</button></div>';
    h=h.replace(/<div class="jb19-ft">[\s\S]*?<\/div><\/div>/,'<div class="jb19-ft"><button class="btn btn-ghost btn-sm" onclick="jbRemove19(\''+cur.id+'\')">'+ico('trash')+'Remove</button><span class="grow"></span><button class="btn btn-primary" onclick="jbVerify19(\''+cur.id+'\')">'+ico('check')+(cur.ok19?'Save and continue':'Confirm and continue')+'</button></div>'+nav+'</div>')}
  else{const open=L.filter(s=>!s.ok19).length;const sum='<div class="jb22-sum">'+agentFace('reach',56,{badge:false})+'<h3>'+(open?open+' touchpoint'+(open===1?'':'s')+' still to <span class="serif">confirm.</span>':'Sequence <span class="serif">confirmed.</span>')+'</h3><p>'+L.length+' touchpoints over '+(c.reach.weeks||12)+' weeks. Tap any of them in the sequence to open it again.</p>'+
      '<div class="row wrap" style="gap:8px;justify-content:center">'+(open?'<button class="btn btn-primary" onclick="JB19.cur=null;go(\'reach\',null,true)">Go to the next one to confirm'+ico('arrow','a')+'</button>':'<button class="btn btn-primary" onclick="go(\'launch\')">Speak With Prospects'+ico('arrow','a')+'</button>')+'<button class="btn btn-line" onclick="JB19.cur=\''+L[0].id+'\';go(\'reach\',null,true)">Review from the start</button></div></div>';
    h=h.replace(/<div class="jb19-done">[\s\S]*?See the timeline<\/button><\/div><\/div>/,sum)}
  return h.replace('<h2>Check each <span class="serif">touchpoint.</span></h2><p>Priya has filled in what she can. Go through them in order, add what only you know, and tick each one. You can change anything later.</p>','<h2>Priya’s recommended <span class="serif">route.</span></h2><p>Priya has filled in what she can. Step through each touchpoint, add what only you know, and confirm it. Move back and forward freely: nothing is lost.</p>')}})();

/* build your own: one week at a time, with what that week should do */
const WB22={w:1,open:''};
function wbSteps22(c,w){return (c.reach.steps||[]).filter(s=>s.w===w).sort((a,b)=>STEP_ORDER(a)-STEP_ORDER(b))}
function wbGo22(w){const c=curCamp();const W=c.reach.weeks||12;WB22.w=Math.max(1,Math.min(W+1,w));WB22.open='';go('reach',null,true);setTimeout(()=>{const e=$('.wb22-card');e&&e.scrollIntoView({behavior:'smooth',block:'nearest'})},60)}
function wbAdd22(i){const c=curCamp();const s=STEP_LIB[i];if(!s)return;const st={id:uid(),w:WB22.w,ch:s.ch,t:s.t,task:s.task||0,warm:s.warm||0,nonote:s.nonote||0,accept:s.accept||0,lib:i};c.reach.steps=(c.reach.steps||[]).concat(st);
  if(!(c.reach.ch||[]).includes(s.ch))c.reach.ch=(c.reach.ch||[]).concat(s.ch);(c.reach.wk22=c.reach.wk22||{})[WB22.w]=0;WB22.open=st.id;save();go('reach',null,true)}
function wbOwn22(){const c=curCamp();const t=($('#wb22T')||{}).value;const ch=($('#wb22C')||{}).value||'email';if(!t||!t.trim()){toast('Name the touchpoint first');return}
  const st={id:uid(),w:WB22.w,ch,t:t.trim(),task:0};c.reach.steps=(c.reach.steps||[]).concat(st);if(!(c.reach.ch||[]).includes(ch))c.reach.ch=(c.reach.ch||[]).concat(ch);(c.reach.wk22=c.reach.wk22||{})[WB22.w]=0;WB22.open=st.id;save();go('reach',null,true)}
function wbDel22(id){const c=curCamp();const s=c.reach.steps.find(x=>x.id===id);if(!s)return;act('Removed “'+s.t+'”',()=>{c.reach.steps=c.reach.steps.filter(x=>x.id!==id);(c.reach.wk22||{})[s.w]=0},{refresh:false});go('reach',null,true)}
function wbOpen22(id){WB22.open=WB22.open===id?'':id;go('reach',null,true)}
function wbConfirm22(){const c=curCamp();const W=c.reach.weeks||12;const w=WB22.w;const R=c.reach;R.wk22=R.wk22||{};R.wk22[w]=1;wbSteps22(c,w).forEach(s=>{const ti=document.querySelector('.wb22-s[data-id="'+s.id+'"] .jb19-ti');if(ti&&ti.value.trim())s.t=ti.value.trim();s.ok19=1});save();
  const next=[...Array(W).keys()].map(i=>i+1).find(k=>k>w&&!R.wk22[k])||[...Array(W).keys()].map(i=>i+1).find(k=>!R.wk22[k]);WB22.w=next||W+1;WB22.open='';go('reach',null,true);
  if(!next){award&&award('journey','Journey built');toast('Every week confirmed. Your sequence is ready.')}}
function wbHTML22(c){const R=c.reach;const W=R.weeks||12;R.wk22=R.wk22||{};const w=WB22.w;const n=(R.steps||[]).length;const done=Object.keys(R.wk22).filter(k=>R.wk22[k]&&+k<=W).length;
  const strip='<div class="wb22-strip" role="tablist">'+[...Array(W).keys()].map(i=>{const k=i+1;const L=wbSteps22(c,k);const ph=wbPhase22(k,W);return '<button role="tab" class="'+(k===w?'cur ':'')+(R.wk22[k]?'ok ':'')+(L.length?'has':'')+'" style="--c:'+ph[1]+'" onclick="wbGo22('+k+')" aria-selected="'+(k===w)+'"><small>Week</small><b>'+k+'</b><span class="wb22-dots">'+L.slice(0,4).map(s=>'<i style="--d:'+(CH_COL19[s.ch]||'#868e96')+'"></i>').join('')+'</span>'+(R.wk22[k]?'<em>'+ico('check')+'</em>':'')+'</button>'}).join('')+
    '<button class="'+(w>W?'cur ':'')+'end" onclick="wbGo22('+(W+1)+')"><small>Review</small><b>'+ico('flag')+'</b></button></div>';
  let main;
  if(w>W){const open=[...Array(W).keys()].map(i=>i+1).filter(k=>!R.wk22[k]);
    main='<div class="wb22-card wb22-end">'+agentFace('reach',56,{badge:false})+'<h3>'+(open.length?open.length+' week'+(open.length===1?'':'s')+' still to <span class="serif">confirm.</span>':'Your sequence is <span class="serif">built.</span>')+'</h3><p>'+n+' touchpoint'+(n===1?'':'s')+' over '+W+' weeks.'+(open.length?' Next up: week '+open[0]+'.':' Open any week to change it.')+'</p>'+
      '<div class="wb22-tl">'+[...Array(W).keys()].map(i=>{const k=i+1;const L=wbSteps22(c,k);return '<button onclick="wbGo22('+k+')"><b>Week '+k+'</b>'+(L.length?L.map(s=>'<span style="--d:'+(CH_COL19[s.ch]||'#868e96')+'">'+esc(s.t)+'</span>').join(''):'<span class="q">A quiet week</span>')+'</button>'}).join('')+'</div>'+
      '<div class="row wrap" style="gap:8px;justify-content:center">'+(open.length?'<button class="btn btn-primary" onclick="wbGo22('+open[0]+')">Go to week '+open[0]+ico('arrow','a')+'</button>':'<button class="btn btn-primary" onclick="go(\'launch\')">Speak With Prospects'+ico('arrow','a')+'</button>')+'</div></div>'}
  else{const ph=wbPhase22(w,W);const L=wbSteps22(c,w);const have=new Set((c.reach.steps||[]).map(s=>s.t));const P5=wbPhases22();let sug=ph[3].filter(i=>STEP_LIB[i]&&!have.has(STEP_LIB[i].t));if(!sug.length){const nx=P5[Math.min(P5.length-1,P5.indexOf(ph)+1)];sug=nx[3].filter(i=>STEP_LIB[i]&&!have.has(STEP_LIB[i].t))}
    const stepHtml=s=>{const ch=REACH_CH.find(x=>x.k===s.ch)||REACH_CH[0];const open=WB22.open===s.id;const lib=STEP_LIB.find(x=>x.t===s.t)||{};
      return '<div class="wb22-s'+(open?' open':'')+'" data-id="'+s.id+'" style="--d:'+(CH_COL19[s.ch]||'#868e96')+'"><div class="wb22-sh" onclick="wbOpen22(\''+s.id+'\')"><span class="wb22-ci">'+ico(ch.ic)+'</span><span class="grow"><b>'+esc(s.t)+'</b><small>'+esc(ch.l)+(s.task?' · a light touch':'')+'</small></span><button class="link small">'+(open?'Close':'Write it')+'</button><button class="icon-btn" aria-label="Remove" onclick="event.stopPropagation();wbDel22(\''+s.id+'\')">'+ico('trash')+'</button></div>'+
        (open?'<div class="wb22-sb"><input class="inp jb19-ti" value="'+esc(s.t)+'" aria-label="Touchpoint name" onchange="jbSet19(\''+s.id+'\',\'t\',this.value.trim())">'+(lib.why?'<p class="jb19-why">'+agentFace('reach',22,{badge:false})+esc(lib.why)+'</p>':'')+jbBody19(c,s)+'</div>':'')+'</div>'};
    main='<div class="wb22-card" style="--c:'+ph[1]+'"><div class="wb22-h"><span class="wb22-ph">'+esc(ph[0])+'</span><h3>Week '+w+' <small>of '+W+'</small></h3>'+(R.wk22[w]?'<em>'+ico('check')+'Confirmed</em>':'')+'</div>'+
      '<div class="wb22-g">'+agentFace('reach',30,{badge:false})+'<div><b>What this week should do</b><p>'+esc(ph[2])+'</p></div></div>'+
      (sug.length?'<div class="wb22-sg"><small>Good touchpoints for this week</small><div>'+sug.map(i=>{const s=STEP_LIB[i];const ch=REACH_CH.find(x=>x.k===s.ch)||REACH_CH[0];return '<button style="--d:'+(CH_COL19[s.ch]||'#868e96')+'" onclick="wbAdd22('+i+')"><span class="wb22-ci">'+ico(ch.ic)+'</span><span class="grow"><b>'+esc(s.t)+'</b><small>'+esc(String(s.why||'').split('. ')[0])+'.</small></span>'+ico('plus')+'</button>'}).join('')+'</div></div>':'')+
      '<div class="wb22-ls"><small>Your touchpoints in week '+w+'</small>'+(L.length?L.map(stepHtml).join(''):'<p class="wb22-e">Nothing yet. Add one of Priya’s suggestions, write your own, or leave this week quiet.</p>')+
      '<div class="wb22-own"><select class="inp sm" id="wb22C">'+REACH_CH.map(x=>'<option value="'+x.k+'">'+esc(x.l)+'</option>').join('')+'</select><input class="inp sm" id="wb22T" placeholder="Or write your own, e.g. Send our category report" onkeydown="if(event.key===\'Enter\')wbOwn22()"><button class="btn btn-line btn-sm" onclick="wbOwn22()">'+ico('plus')+'Add</button></div></div>'+
      '<div class="wb22-f"><button class="btn btn-ghost btn-sm" '+(w>1?'onclick="wbGo22('+(w-1)+')"':'disabled')+'>‹ Week '+(w-1||1)+'</button><span class="grow"></span><button class="btn btn-ghost btn-sm" onclick="wbGo22('+(w+1)+')">'+(w<W?'Skip to week '+(w+1)+' ›':'Review ›')+'</button><button class="btn btn-primary" onclick="wbConfirm22()">'+ico('check')+(L.length?'Confirm week '+w:'Keep week '+w+' quiet')+'</button></div></div>'}
  return '<section class="jb19 wb22"><div class="jb19-hd"><h2>Build it, week by <span class="serif">week.</span></h2><p>'+done+' of '+W+' weeks confirmed · '+n+' touchpoint'+(n===1?'':'s')+'. Move between weeks freely: nothing is lost until you remove it.</p></div>'+strip+main+'</section>'}

/* ── 5. every stage ticks when it is done ── */
function kitReady22(c){return typeof kitDone19==='function'?kitDone19(c)>=4:bankReady(c)}
function reachReady22(c){const L=c.reach&&c.reach.steps||[];if(!L.length)return false;if(c.status&&c.status!=='draft')return true;if(jMode18(c)==='own'){const W=c.reach.weeks||12;const k=c.reach.wk22||{};return [...Array(W).keys()].every(i=>k[i+1])}return L.every(s=>s.ok19)}
bankReady=function(c){return kitReady22(c)};
campStepState=function(c,k){if(!c)return 0;const tg=campTargets(c);
  if(k==='prospects')return tg.length&&sum(tg,a=>a.people.length)?2:tg.length?1:0;
  if(k==='give'){const I=bankItems(c);return kitReady22(c)?2:I.length||c.assets.length?1:0}
  if(k==='reach')return reachReady22(c)?2:(c.reach.steps||[]).length?1:0;
  return campLive(c)?2:0};
(function(){const f=campStepSub;campStepSub=function(c,k){if(k==='give'){const d=typeof kitDone19==='function'?kitDone19(c):0;return kitReady22(c)?'Hero piece and case studies ready':d+' of 4 essentials'}
  if(k==='reach'){const L=c.reach.steps||[];if(!L.length)return 'Not planned yet';return reachReady22(c)?L.length+' touchpoints confirmed':L.filter(s=>s.ok19).length+' of '+L.length+' confirmed'}return f.apply(this,arguments)}})();
cstepDone=function(c,k){if(k==='value')return kitReady22(c);if(k==='journey')return reachReady22(c);return S.launch.done.length>0||Object.keys(c.sent||{}).length>0};

/* ── 6. best fit counts who is likely to pitch, as one factor among several. Latest news is folded in, not a tab ── */
const PFX22=new Map();let PFXT22=0;
(function(){const f=fitP;fitP=function(p){const x=f.apply(this,arguments);if(!x||!p)return x;if(Date.now()-PFXT22>3000){PFX22.clear();PFXT22=Date.now()}
  let b=PFX22.get(p);if(b===undefined){b=0;try{const l=pitch18(p).lvl;b=l==='high'?6:l==='med'?2:0}catch(e){}if(p.nt&&p.nt!=='none'&&monthsAgo(p.nd)<=3)b+=2;PFX22.set(p,b)}
  if(b){x.s=Math.min(99,x.s+b);if(b>=6&&x.why&&!x.why.some(w=>/review/i.test(w)))x.why=x.why.slice(0,2).concat('Likely to review their agency soon')}return x}})();
(function(){const f=brands18;brands18=function(c){if(PK18.sort==='news')PK18.sort='fit';let h=f.apply(this,arguments);
  h=h.replace(/<button role="tab" aria-selected="(true|false)" class="(on)?" onclick="sort19\('news'\)">Latest news<\/button>/,'');
  return h.replace('onclick="sort19(\'fit\')">Best fit</button>','onclick="sort19(\'fit\')" title="Ranked on fit with your profile first, then whether they look likely to review their agency and have news to open with">Best fit</button>')}})();
/* a blank plan still shows the week-by-week builder */
(function(){const f=VIEWS.reach;VIEWS.reach=function(){let h=String(f.apply(this,arguments));const c=curCamp();if(!c||!c.reach||(c.reach.steps||[]).length||jMode18(c)!=='own'||h.indexOf('wb22')>-1)return h;
  const b=wbHTML22(c);const i=h.indexOf('<section class="pl18"');return i>-1?h.slice(0,i)+b+h.slice(i):h+b}})();
