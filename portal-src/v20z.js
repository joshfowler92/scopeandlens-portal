/* ═══════════ v20z: Find More Prospects works exactly like Speak To Prospects.
   A queue on the left, one prospect at a time in the middle, the reasons on the right.
   Not for me, Later, Add to campaign. New finds always sit at the top, marked New, wherever you arrive from. ═══════════ */
function fmDec21(){const F=fm20();F.dec=F.dec||{};return F.dec}
function fmNewSet21(){const F=fm20();const b=F.batches[0];if(!b||Date.now()-new Date(b.at)>14*864e5)return new Set();return new Set(b.names)}
function fmQueue21(all){const F=fm20();const D=fmDec21();const nw=fmNewSet21();let L=fmAll20(true).filter(p=>nw.has(p.name)||fmMatch20(p));
  if(!all)L=L.filter(p=>D[p.name]!=='added'&&D[p.name]!=='skip');
  const lv={high:0,med:1,low:2};const pl=p=>{try{return pitch18(p)}catch(e){return {lvl:'low'}}};const fs=p=>((fitF20(p)||{}).s||0);
  const srt=F.sort||'fit';L.sort((a,b)=>{const la=D[a.name]==='later'?1:0,lb=D[b.name]==='later'?1:0;if(la!==lb)return la-lb;const na=nw.has(a.name)?0:1,nb=nw.has(b.name)?0:1;if(na!==nb)return na-nb;
    if(srt==='pitch')return lv[pl(a).lvl]-lv[pl(b).lvl]||fs(b)-fs(a);if(srt==='media')return ((int2Of(b.name)||{}).uk||0)-((int2Of(a.name)||{}).uk||0);if(srt==='az')return a.name.localeCompare(b.name);return fs(b)-fs(a)});
  if(srt==='review'||srt==='moves'){const want=srt==='review'?'review':'moved';L=L.filter(p=>{const m=move21(p);return m&&m.k===want})}
  if(srt==='media')L=L.filter(pfMedia20);return L}
function fmToReview21(){try{return fmQueue21(false).filter(p=>fmDec21()[p.name]!=='later').length}catch(e){return 0}}
let FMV21='queue';
VIEWS.find20=function(){const F=fm20();try{fmTake21();fmRestore20()}catch(e){}const pr=F.prefs;const D=fmDec21();const nw=fmNewSet21();
  const secO=SEC_ORDER20.filter(k=>L_SECTORS[k]).map(k=>'<label class="dd20-o"><input type="checkbox" '+(pr.secs.includes(k)?'checked':'')+' onchange="fmPref20(\'secs\',\''+k+'\',this.checked)"><span>'+esc(L_SECTORS[k].label)+'</span></label>').join('');
  const geoO=GEO19.map(([k,l])=>'<label class="dd20-o"><input type="radio" name="fmgeo" '+(pr.geo===k?'checked':'')+' onchange="fmPref20(\'geo\',\''+k+'\',1)"><span>'+esc(l)+'</span></label>').join('');
  const typO=TYPE19.map(([k,l])=>'<label class="dd20-o"><input type="checkbox" '+(pr.types.includes(k)?'checked':'')+' onchange="fmPref20(\'types\',\''+k+'\',this.checked)"><span>'+esc(l)+'</span></label>').join('');
  const dd=(k,sum,opts)=>'<details class="dd20 fm20-dd" id="fmdd-'+k+'"><summary><span>'+esc(sum)+'</span>'+ico('chev')+'</summary><div class="dd20-p">'+opts+'</div></details>';
  const Q=fmQueue21(FMV21==='all');const all=fmAll20(true);const added=all.filter(p=>D[p.name]==='added').length;const toRev=fmQueue21(false).length;
  if(F.pick21&&!Q.some(p=>p.name===F.pick21))F.pick21='';const cur=Q.find(p=>p.name===F.pick21)||Q[0];
  const head='<div class="sh plain"><div class="sh-l"><h1 class="sh-t">Find More <span class="serif">Prospects.</span></h1><p class="sh-p">Plato finds brands that fit what you do, across pitch intelligence, media spend, the web and LinkedIn. Review each one: add it to a campaign and Plato finds the people and drafts the first message.</p></div></div>';
  const cp='<div class="sp20-cp fm21-cp"><span>Looking for</span>'+dd('secs',fmSec20(),secO)+dd('geo',GEO19_L[pr.geo]||'UK',geoO)+dd('types',pr.types.length&&pr.types.length<3?pr.types.map(t=>TYPE19.find(x=>x[0]===t)[1]).join(', '):'Any size',typO)+'<button class="btn fm20-go" onclick="fmGo20()">'+ico('radar')+'Find more prospects</button></div>';
  const bar='<div class="sp20-bar"><div class="sp20-n"><span><b>'+toRev+'</b>to review</span><span><b>'+all.length+'</b>found</span><span><b>'+added+'</b>added to campaigns</span></div>'+seg([['queue','To review'],['all','Everything found']],FMV21,"FMV21=$;fm20().pick21='';go('find20',null,true)")+'</div>';
  const sortSel='<select class="fm21-sort" onchange="fm20().sort=this.value;save();go(\'find20\',null,true)">'+[['fit','Best fit'],['pitch','Likely to pitch'],['review','In review now'],['moves','Recent agency moves'],['media','Media insights found'],['az','A to Z']].map(([k,l])=>'<option value="'+k+'"'+((F.sort||'fit')===k?' selected':'')+'>'+l+'</option>').join('')+'</select>';
  const newN=Q.filter(p=>nw.has(p.name)&&D[p.name]!=='later').length;
  const list='<div class="sp20-l" id="fm21L"><div class="sp20-lh"><b>'+(FMV21==='all'?all.length+' found':toRev+' to review')+'</b><small>'+(newN?'<span class="fm21-nw">'+newN+' new</span> at the top · ':'')+'Sorted by '+sortSel+'</small></div>'+
    (Q.length?Q.slice(0,80).map(p=>{const x=fitF20(p);const d=D[p.name];return '<button class="sp20-i'+(cur&&p.name===cur.name?' on':'')+'" onclick="fm20().pick21=\''+jsq(p.name)+'\';go(\'find20\',null,true)">'+logo(DOMAINS[p.name]?{name:p.name,domain:DOMAINS[p.name]}:p.name,34)+'<span class="grow"><b>'+esc(p.name)+'</b><small>'+esc(secLabel(p.sector)||p.sub||'')+'</small></span>'+(nw.has(p.name)&&!d?'<em class="fm21-new">New</em>':d?'<em class="fm21-d '+d+'">'+({added:'Added',skip:'Not for me',later:'Later'}[d])+'</em>':x?'<span class="fm21-fit">'+x.s+'</span>':'')+'</button>'}).join(''):'<div class="fm21-none">'+(all.length?'All reviewed. Press Find more prospects for a fresh set.':'Nothing yet. Pick what you are looking for, then press Find more prospects.')+'</div>')+'</div>';
  const deck='<div class="sp20-d"><div class="sp21w"><div class="dk18 fm21"><div class="dk18-top"><span><b>'+toRev+'</b> to review</span><span class="dk18-keys"><kbd>←</kbd> not for me <kbd>→</kbd> add to campaign</span></div><div class="dk18-stack">'+
      (cur?'<article class="dk18-c back b2" aria-hidden="true"></article><article class="dk18-c back b1" aria-hidden="true"></article>'+fmCard21(cur,nw.has(cur.name)):'<article class="dk18-c top fm21-empty"><div class="fm20-orb">'+ico('radar')+'</div><h3>'+(all.length?'You are all caught up':'Ready when you are')+'</h3><p>'+(all.length?'Every prospect Plato found has been reviewed. Find more for a fresh set, none you have seen before.':'Choose your sectors, where and the type of brand above, then press Find more prospects.')+'</p><button class="btn fm20-go" onclick="fmGo20()">'+ico('radar')+'Find more prospects</button></article>')+'</div>'+
      (cur&&FMV21==='queue'||cur&&!D[cur.name]?'<div class="dk18-act"><button class="dk18-b no" onclick="fmAct21(\'skip\')" aria-label="Not for me">'+ico('x')+'<small>Not for me</small></button><button class="dk18-b sk" onclick="fmAct21(\'later\')" aria-label="Later">'+ico('clock')+'<small>Later</small></button><button class="dk18-b yes" onclick="fmAct21(\'add\')" aria-label="Add to campaign">'+ico('plus')+'<small>Add to campaign</small></button></div>':'')+
    '</div>'+(cur?fmPanel21(cur):'')+'</div></div>';
  const b0=F.batches[0];const ban=newN&&FMV21==='queue'?'<div class="fm21-ban"><span class="fm21-bi">'+ico('sparkle')+'</span><div class="grow"><b>Plato found '+newN+' new prospect'+(newN===1?'':'s')+' for you'+(b0&&b0.away?' while you were away':'')+'.</b><small>They are at the top of your list, marked New. Add the ones you like to a campaign and Plato will find the people to speak to.</small></div></div>':'';
  return head+cp+bar+ban+'<div class="sp20 fm21-w">'+list+deck+'</div>'};
function fmCard21(p,isNew){const x=fitF20(p);let pl={lvl:'low',l:'Low'},t=null,w=null,e=null,news=null;try{pl=pitch18(p)}catch(z){}try{t=timing20(p);w=whyNow20(p)}catch(z){}try{e=int2Of(p.name)}catch(z){}try{news=bestNews18(p)[0]}catch(z){}
  const q="'"+jsq(p.name)+"'";
  return '<article class="dk18-c top fm21-c" id="fm21Top">'+cover18(p).replace('pb-cov','pb-cov fm21-cov')+(isNew?'<span class="nw20 fm21-nb">'+ico('sparkle')+'Just found</span>':'')+
    '<header><div class="grow"><a class="dk18-nm" href="javascript:void 0" onclick="openBrand('+q+')">'+esc(p.name)+'</a><small>'+esc([p.sub,String(p.city||'').split(',')[0],(L_SIZES[p.size]||{}).label].filter(Boolean).join(' · '))+'</small></div><span class="dk18-ch" style="--cc:#0ca678">'+esc(secLabel(p.sector)||'Prospect')+'</span></header>'+
    '<div class="fm21-k">'+(x?'<span class="f"><b>'+x.s+'</b>fit</span>':'')+'<span class="p '+pl.lvl+'"><b>'+esc(pl.l)+'</b>pitch likelihood</span>'+(t?'<span class="t" style="--c:'+(t.c||'#7950f2')+'"><b>'+esc(t.l)+'</b>timing</span>':'')+'</div>'+
    (w?'<div class="fm21-why"><small>Why now</small><p>'+esc(w.b)+'</p></div>':'')+
    ((e&&(e.ag||e.uk))||news?'<div class="fm21-facts">'+(e&&e.ag?'<span>'+logo({name:e.ag,__ag:1},22)+'Media with <b>'+esc(e.ag)+'</b>'+(e.since?' since '+e.since:'')+'</span>':'')+(e&&e.uk?'<span>'+ico('pound')+'<b>'+money20(e.uk)+'</b> UK media'+(e.tr!=null&&Math.abs(e.tr)>=.1?', '+(e.tr>0?'up ':'down ')+Math.abs(Math.round(e.tr*100))+'%':'')+'</span>':'')+(news?'<span>'+ico('bolt')+esc(news.text)+'</span>':'')+'</div>':'')+
    '<button class="btn btn-line btn-sm fm21-open" onclick="openBrand('+q+')">'+ico('eye')+'Open the full prospect card</button></article>'}
function fmPanel21(p){const x=fitF20(p);let pl={lvl:'low',l:'Low'};try{pl=pitch18(p)}catch(e){}const T=(pl.ticks&&pl.ticks.length?pl.ticks:(pl.b||[]).map(b=>[1,b])).slice(0,4);
  return '<aside class="sp21x fm21x">'+(x?'<div class="sp21-s"><h4>'+ico('target')+'Why Plato picked it</h4><div class="fm21-fb">'+x.parts.filter(q=>q.max).map(q=>'<div><span>'+esc(q.l)+'</span><i><b style="width:'+Math.round(q.pts/q.max*100)+'%"></b></i><small>'+esc(q.t||'')+'</small></div>').join('')+'</div></div>':'')+
    '<div class="sp21-s"><h4>'+ico('radar')+'Pitch likelihood: '+esc(pl.l)+'</h4><ul class="fm21-tk">'+T.map(r=>'<li class="'+(r[0]?'y':'n')+'">'+ico(r[0]?'check':'x')+'<span>'+esc(r[1])+'</span></li>').join('')+'</ul></div>'+
    '<div class="sp21-s"><h4>'+ico('chat')+'What happens next</h4><p class="small">Add it to a campaign and Plato finds 10 to 12 decision makers, then drafts the first message for you to approve in <a href="javascript:void 0" onclick="spGo20()">Speak To Prospects</a>.</p></div></aside>'}
function fmAct21(k){const F=fm20();const Q=fmQueue21(FMV21==='all');const cur=Q.find(p=>p.name===F.pick21)||Q[0];if(!cur)return;
  if(k==='add'){FM_ADD21=cur.name;addToCamp20(cur.name);return}
  const el=$('#fm21Top');fmDec21()[cur.name]=k;F.pick21='';save();if(el){el.classList.add('fly-down');setTimeout(()=>go('find20',null,true),300)}else go('find20',null,true);
  toast(k==='skip'?'Hidden. Plato will not show '+cur.name+' again':'Moved to the end of your list')}
let FM_ADD21='';
addToCampGo20=(function(f){return function(name){const r=f.apply(this,arguments);if(FM_ADD21&&name===FM_ADD21){fmDec21()[name]='added';fm20().pick21='';FM_ADD21='';save();if(VIEW==='find20')setTimeout(()=>go('find20',null,true),50)}return r}})(addToCampGo20);
document.addEventListener('keydown',e=>{if(VIEW!=='find20'||document.querySelector('#modal.on,.drawer.on,details.dd20[open]')||/input|textarea|select/i.test((e.target||{}).tagName||''))return;if(e.key==='ArrowLeft'){e.preventDefault();fmAct21('skip')}else if(e.key==='ArrowRight'){e.preventDefault();fmAct21('add')}else if(e.key==='ArrowDown'){e.preventDefault();fmAct21('later')}});
/* the dropdowns re-draw the whole view, so the queue follows them */
fmPref20=(function(f){return function(){const r=f.apply(this,arguments);const open=document.querySelector('details.dd20[open]');const id=open&&open.id;go('find20',null,true);if(id){const d=document.getElementById(id);if(d)d.open=true}return r}})(fmPref20);

/* ── one count everywhere: the sidebar badge, the home tile and the notification all mean "to review" ── */
function fmNewCount21(){try{const F=fm20();const D=fmDec21();return (F.pending||[]).length+[...fmNewSet21()].filter(n=>!D[n]).length}catch(e){return 0}}
fmBadge20=fmNewCount21;
function fmTake21(){const F=fm20();if(F.pending&&F.pending.length){F.batches.unshift({at:new Date().toISOString(),names:F.pending.slice(),secs:[...new Set(F.pending.map(n=>(fmP20(n)||{}).sector).filter(Boolean))],away:1});F.pending=[];save()}}
fmOpen20=function(){const F=fm20();fmTake21();
  FMV21='queue';F.sort=F.sort||'fit';F.pick21='';try{sideToggle&&sideToggle(false)}catch(e){}go('find20')};
fmGo20=(function(f){return async function(){const r=await f.apply(this,arguments);FMV21='queue';fm20().pick21='';if(VIEW==='find20')go('find20',null,true);try{refreshNav()}catch(e){}return r}})(fmGo20);
homeNow21=(function(f){return function(){let h=String(f.apply(this,arguments));const n=fmNewCount21();
  return h.replace(/<b class="hn21-n">\d*<\/b><span class="hn21-l">new prospects? found<\/span>/,'<b class="hn21-n">'+n+'</b><span class="hn21-l">'+(n===1?'new prospect to review':'new prospects to review')+'</span>').replace('Fresh brands that fit, none you have seen before.','Waiting for you in Find More Prospects, newest first.')}})(homeNow21);
