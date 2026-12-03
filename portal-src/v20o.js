/* ═══════════ v20o: demo fixes ═══════════
   Asset tiles open for editing once filled. The plan steps can be revisited at any time, weeks open for detail,
   Priya can find more events. LinkedIn readiness stays open while you use it and never blocks a launch. */

/* ── Build Campaign Assets: every filled tile opens for editing ── */
kitTile19=(function(f){return function(c,slot,it){const h=String(f.apply(this,arguments));if(!it||h.indexOf('kt19 full')<0)return h;
  return h.replace('<div class="kt19 full"','<div class="kt19 full kt20-ed" role="button" tabindex="0" title="Edit" onkeydown="if(event.key===\'Enter\')kitEd20(\''+jsq(it.id||'')+'\',\''+slot+'\')" onclick="if(!event.target.closest(\'a,button\'))kitEd20(\''+jsq(it.id||'')+'\',\''+slot+'\')"').replace('<span class="kt19-ok">','<span class="kt20-pen">'+ico('edit')+'Edit</span><span class="kt19-ok">')}})(kitTile19);
function kitEd20(id,slot){const c=curCamp();const B=bankOf(c);const it=(B.items||[]).find(x=>x.id===id);
  if(!it){modal('<div class="ke20"><h2>Change this piece</h2><p class="muted">This one comes from '+(/^prof:|^lib:/.test(id)?'your agency profile':'Gus')+'. Swap it for a different link or PDF, or edit it in '+(/^prof:|^lib:/.test(id)?'Your Agency Profile':'the hero piece')+'.</p><div class="row" style="gap:8px;margin-top:14px"><button class="btn btn-primary" onclick="closeOverlays();kitAdd19(\''+slot+'\')">'+ico('loop')+'Swap it</button>'+(/^prof:|^lib:/.test(id)?'<button class="btn btn-line" onclick="closeOverlays();go(\'agency\',\'cases\')">Open Your Agency Profile</button>':'')+'</div></div>');return}
  modal('<div class="ke20"><h2>Edit this piece</h2><div class="field"><label for="ke20t">Title</label><input class="inp" id="ke20t" value="'+esc(it.t||'')+'"></div>'+
    '<div class="field"><label for="ke20v">What it gives them</label><textarea class="inp" id="ke20v" rows="3">'+esc(it.val||it.blurb19||'')+'</textarea></div>'+
    '<div class="field"><label for="ke20u">Link</label><input class="inp" id="ke20u" value="'+esc(it.url||'')+'" placeholder="https://"></div>'+
    '<div class="row" style="gap:8px;margin-top:14px"><button class="btn btn-primary" onclick="kitSave20(\''+jsq(id)+'\')">'+ico('check')+'Save</button><button class="btn btn-ghost" onclick="closeOverlays();kitAdd19(\''+slot+'\')">Swap for another</button></div></div>')}
function kitSave20(id){const c=curCamp();const it=(bankOf(c).items||[]).find(x=>x.id===id);if(!it)return;it.t=$('#ke20t').value.trim()||it.t;const v=$('#ke20v').value.trim();if('blurb19' in it&&!it.val)it.blurb19=v;else it.val=v;const u=$('#ke20u').value.trim();if(u)it.url=/^https?:/.test(u)?u:'https://'+u;else delete it.url;save();closeOverlays();toast('Saved');go('give',null,true)}

/* ── Plan Your Touchpoints: the steps are always clickable ── */
function wzJump20(k){const c=curCamp();const R=c.reach;const W=wz20(c);if(k==='rev'&&!(R.steps&&R.steps.length)){toast('Build the plan first');return}
  if(R.plan20ok&&k!=='rev'){delete R.plan20ok}else if(R.plan20ok&&k==='rev'){go('reach',null,true);return}
  if(k==='det'&&W.mode==='rec')W.ch=[...new Set(REC_CH.concat(W.ch))];W.step=k;save();go('reach',null,true);const v=$('#view');if(v)v.scrollTop=0}
wzRail20=function(cur){const i=cur==='done'?WZ_STEPS20.length:WZ_STEPS20.findIndex(s=>s[0]===cur);return '<ol class="wz20-rail">'+WZ_STEPS20.map(([k,l],j)=>'<li class="'+(j<i?'dn':j===i?'on':'')+'"><button type="button" onclick="wzJump20(\''+k+'\')" aria-current="'+(j===i?'step':'false')+'"><span>'+(j<i?ico('check'):j+1)+'</span><b>'+esc(l)+'</b></button></li>').join('')+'</ol>'};
VIEWS.reach=(function(f){return function(){const h=String(f.apply(this,arguments));const c=curCamp();if(!c||!c.reach||!wzDone20(c))return h;
  return h.replace('<section class="wz20 ok">','<section class="wz20 ok">'+wzRail20('done'))}})(VIEWS.reach);

/* weeks open for detail */
plStrip20=function(c){const R=c.reach;const wk=R.weeks||12;const L=R.steps||[];let h='<div class="pl20-st">';for(let w=1;w<=wk;w++){const s=L.filter(x=>x.w===w);
  h+='<button type="button" class="pl20-w" onclick="plWeek20('+w+')" aria-label="Week '+w+', '+s.length+' touchpoint'+(s.length===1?'':'s')+'"><small>W'+w+'</small><div>'+s.map(x=>{const ch=REACH_CH.find(y=>y.k===x.ch)||{ic:'send',l:x.ch};return '<i style="--c:'+((typeof CH_COL19!=='undefined'&&CH_COL19[x.ch])||'#868e96')+'">'+ico(ch.ic)+'</i>'}).join('')+'</div></button>'}return h+'</div><p class="tiny muted" style="margin:6px 0 0">Tap a week to see what happens in it.</p>'};
function plWeek20(w){const c=curCamp();const L=(c.reach.steps||[]).filter(x=>x.w===w);const st=c.start18?new Date(c.start18+'T00:00:00'):null;const wd=st?new Date(st.getTime()+(w-1)*7*864e5):null;
  modal('<div class="pw20"><h2>Week '+w+'</h2><p class="muted">'+(wd?'From '+wd.toLocaleDateString('en-GB',{day:'numeric',month:'long'})+'. ':'')+(L.length?L.length+' touchpoint'+(L.length===1?'':'s')+' for each person on your list.':'A quiet week. Nothing goes out.')+'</p>'+
    L.map(s=>{const ch=REACH_CH.find(y=>y.k===s.ch)||{ic:'send',l:s.ch};const auto=RC_AUTO20.includes(s.ch)&&!s.task;return '<div class="pw20-s" style="--c:'+((typeof CH_COL19!=='undefined'&&CH_COL19[s.ch])||'#868e96')+'"><span class="wz20-si">'+ico(ch.ic)+'</span><div class="grow"><b>'+esc(s.t)+'</b><small>'+esc(ch.l)+' · '+(auto?'Otis drafts it that week, you approve it in Speak To Prospects':'You do this one, Plato reminds you')+'</small>'+(s.m?'<p>'+esc(String(s.m).replace(/\{first\}/g,'[first name]').replace(/\{brand\}/g,'[brand]').slice(0,220))+(String(s.m).length>220?'…':'')+'</p>':'')+'</div></div>'}).join('')+'</div>')}

/* ── more events, found for this campaign ── */
let EVX20={busy:false};
async function evMore20(){const c=curCamp();if(EVX20.busy)return;EVX20.busy=true;go('reach',null,true);
  const known=evSpot20(c).map(e=>e.n).concat((c.reach.evx20||[]).map(e=>e.n));let L=[];
  try{if(DEMO_MODE||!(typeof isLive==='function'&&isLive())){await new Promise(r=>setTimeout(r,1400));L=UK_EVENTS.filter(e=>(e.e||e.d)>=today()&&!known.includes(e.n)).slice(0,6).map(e=>({n:e.n,d:e.d,v:e.v,u:e.u,why:'Popular with marketing leaders'}))}
    else{const j=await api('events',{method:'POST',body:{sectors:campSecs(c).map(secLabel),brands:campTargets(c).slice(0,8).map(a=>a.name),roles:(typeof roleTitles21==='function'?roleTitles21():[]).slice(0,3),known}});L=j.events||[]}}catch(e){toast('Could not search just now. Try again in a minute.')}
  EVX20.busy=false;c.reach.evx20=(c.reach.evx20||[]).concat(L.filter(e=>!known.includes(e.n)));save();toast(L.length?'Priya found '+L.length+' more event'+(L.length===1?'':'s'):'No more events found right now');go('reach',null,true)}
function evGoX20(i){const c=curCamp();const W=wz20(c);const e=(c.reach.evx20||[])[i];if(!e)return;W.att=W.att||[];const j=W.att.findIndex(x=>x.n===e.n);if(j>-1)W.att.splice(j,1);else W.att.push({n:e.n,d:e.d||''});if(!W.ch.includes('event'))W.ch.push('event');save();go('reach',null,true)}
wzBody20=(function(f){return function(c){const h=String(f.apply(this,arguments));const W=wz20(c);if(W.step!=='det')return h;const X=c.reach.evx20||[];const att=W.att||[];
  const more=(X.length?'<h3 class="ev20-h">More events Priya found</h3><div class="ev20">'+X.map((e,i)=>{const on=att.some(x=>x.n===e.n);const d=e.d?evDate(e):null;let hs='';try{hs=new URL(e.u).hostname.replace(/^www\./,'')}catch(x){}
      return '<div class="ev20-c'+(on?' on':'')+'"><div class="ev20-t">'+logo({name:e.n,domain:hs},44)+(d?'<span class="ev20-d"><b>'+d.day+'</b><small>'+d.mon+'</small></span>':'<span class="ev20-d"><small>Date</small><b style="font-size:12px">TBC</b></span>')+'</div><b class="ev20-n">'+esc(e.n)+'</b>'+(e.v?'<small class="ev20-v">'+ico('pin')+esc(e.v)+'</small>':'')+(e.why?'<small class="ev20-w">'+esc(e.why)+'</small>':'')+
        '<div class="ev20-a"><button class="btn btn-sm '+(on?'btn-primary':'btn-line')+'" onclick="evGoX20('+i+')">'+(on?ico('check')+'Going':'I am going')+'</button>'+(e.u?'<a class="btn btn-ghost btn-sm" href="'+esc(e.u)+'" target="_blank" rel="noopener">Details</a>':'')+'</div></div>'}).join('')+'</div>':'')+
    '<div class="ev20-mo"><button class="btn btn-line" onclick="evMore20()"'+(EVX20.busy?' disabled':'')+'>'+(EVX20.busy?'<span class="sp18"></span>Priya is looking…':ico('search')+'Find more events')+'</button><small>Priya searches for upcoming events for '+esc(campSecs(c).map(secLabel).join(', ')||'your sectors')+' and the brands on your list.</small></div>';
  return h.replace('<details class="ev20-own"',more+'<details class="ev20-own"')}})(wzBody20);

/* ── LinkedIn readiness: stays open while you use it, and never blocks a launch ── */
let LI_OPEN20=false;
wzLi20=function(c){let li='';try{li=liScanCard(c)}catch(e){return ''}const sc=S.liScan||{};
  return '<details class="wz20-li"'+(LI_OPEN20?' open':'')+' ontoggle="LI_OPEN20=this.open"><summary>'+ico('linkedin')+'<span class="grow"><b>Get your LinkedIn ready</b><small>Prospects look you up before they reply, so it is worth doing before you talk to them. You can launch without it.</small></span><em>'+(sc.score?sc.score+'% ready':'Optional but recommended')+'</em></summary><div class="wz20-lib">'+li+'</div></details>'};
liScan=(function(f){return function(){LI_OPEN20=true;return f.apply(this,arguments)}})(liScan);
liDone=(function(f){return function(){LI_OPEN20=true;const v=$('#view');const y=v?v.scrollTop:0;const r=f.apply(this,arguments);if(v)v.scrollTop=y;return r}})(liDone);
preflight=(function(f){return function(c){return f.apply(this,arguments).filter(x=>x.k!=='li')}})(preflight);

/* ── menu labels ── */
try{const m=MODULES.find(x=>x.k==='alerts20');if(m){m.l='Alerts And Notifications';m.t='Alerts And Notifications'}}catch(e){}
sideFoot=(function(f){return function(){return String(f.apply(this,arguments)).replace(/>Alerts and notifications</g,'>Alerts And Notifications<').replace(/>Manage access</g,'>Manage Access<').replace(/"Alerts and notifications"/g,'"Alerts And Notifications"').replace(/"Manage access"/g,'"Manage Access"')}})(sideFoot);
