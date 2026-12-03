/* ═══════════ v20p: more decision makers, and Otis back as step four: Launch Campaign ═══════════ */

/* ── 10 to 12 decision makers per brand: if the first search comes back short, widen the titles and look again ── */
const DM_WIDE20=['Chief Marketing Officer','Marketing Director','Head of Marketing','Brand Director','Head of Brand','Head of Digital','Digital Director','Ecommerce Director','Head of Ecommerce','Customer Director','Head of Insight','Communications Director','Head of Growth','Growth Director','Head of Content','Head of Social','Head of CRM','Commercial Director','Managing Director','Chief Executive Officer'];
ampFindPeople=(function(f){return async function(a){const r=await f.apply(this,arguments);if(!r||r.length>=10)return r;
  try{const _c=ampCall;const have=new Set(r.map(p=>norm(p.name)).concat((a.people||[]).map(p=>norm(p.name))));
    ampCall=function(action,payload){if(action==='find-people')payload=Object.assign({},payload,{titles:DM_WIDE20,roleTitles:DM_WIDE20,limit:20,page:1,exclude:[...have].slice(0,80)});return _c(action,payload)};
    let more=[];try{more=await f.apply(this,arguments)}finally{ampCall=_c}
    const add=(more||[]).filter(p=>!have.has(norm(p.name)));const out=r.concat(add).slice(0,12);out.note=r.note;out.raw21=(r.raw21||0)+((more&&more.raw21)||0);return out}catch(e){return r}}})(ampFindPeople);
apolloPeople18=(function(f){return async function(a){const r=await f.apply(this,arguments);if(r.length>=10)return r;
  try{const j=await api('people?company='+encodeURIComponent(a.name)+'&domain='+encodeURIComponent(domainOf(a))+'&titles='+encodeURIComponent(DM_WIDE20.slice(0,10).join('|')));
    const have=new Set(r.map(p=>norm(p.name)));const add=(j.people||[]).map(p=>({name:p.name,role:p.title,li:p.linkedin,photo:photoOf18(p),headline:p.headline||'',location:p.location||''})).filter(p=>!have.has(norm(p.name)));return r.concat(add).slice(0,12)}catch(e){return r}}})(apolloPeople18);

/* ── Otis: Launch Campaign ── */
AGENTS.golive20=Object.assign({},AGENTS.launch,{role:'Launches the campaign for you'});
try{SIDE_IC.golive20='rocket'}catch(e){}
MODULES.push({k:'golive20',n:4,l:'Launch Campaign',ls:'Launch',ic:'rocket',t:'Launch Campaign',lock:true,d:'Launch Campaign',q:'One last look, then launch',why:'Otis checks everything is in place and launches the campaign for you.'});
try{if(!OUT_K.includes('golive20'))OUT_K.push('golive20')}catch(e){}
try{if(!M20_STEPS.find(x=>x[0]==='golive20'))M20_STEPS.push(['golive20','Launch','Otis']);if(!M20_CAMP.includes('golive20'))M20_CAMP.push('golive20')}catch(e){}
TITLE20.golive20='Launch <span class="serif">Campaign.</span>';
campStepState=(function(f){return function(c,k){if(k==='golive20'){if(!c)return 0;return campLive(c)?2:(c.reach&&c.reach.plan20ok)?1:0}return f.apply(this,arguments)}})(campStepState);
campStepSub=(function(f){return function(c,k){if(k==='golive20')return c&&campLive(c)?'Live':'Ready when you are';return f.apply(this,arguments)}})(campStepSub);
function glStart20(v){const c=curCamp();if(v)c.start18=v;save();go('golive20',null,true)}
function glTile20(ic,col,t,big,sub,body,act){return '<div class="gl20-t" style="--c:'+col+'"><div class="gl20-th"><span>'+ico(ic)+'</span><b>'+t+'</b>'+(act?'<button class="lnk" onclick="'+act+'">Change</button>':'')+'</div><div class="gl20-big">'+big+'</div><small>'+sub+'</small>'+(body||'')+'</div>'}
VIEWS.golive20=function(){const c=curCamp();
  if(!c)return secHead('golive20','')+'<div class="card empty"><b>No campaign yet</b>Start one and Otis launches it for you.<div style="margin-top:14px"><button class="btn btn-primary" onclick="newCampaignFlow()">'+ico('plus')+'New campaign</button></div></div>';
  if(!c.reach.steps||!c.reach.steps.length)c.reach.steps=genSteps(c);
  const tg=campTargets(c);const ppl=sum(tg,a=>a.people.length);const R=c.reach;const L=R.steps||[];const chs=[...new Set(L.map(s=>s.ch))];const live=campLive(c);
  let pf=[];try{pf=preflight(c)}catch(e){}const miss=pf.filter(x=>!x.ok);
  const g=toolById(c.assets[0]);let kd=0;try{kd=kitDone19(c)}catch(e){}const I=agInfo();const start=c.start18||nextMonday();
  const conn=(typeof ampOn==='function'&&ampOn());
  return secHead('golive20','')+
    '<div class="gl20-hd">'+agentFace('launch',64,{badge:false})+'<div class="grow"><small>Otis · Launches the campaign for you</small><h2>'+(live?esc(c.name)+' is live':'Here is '+esc(c.name)+', at a glance')+'</h2><p>'+(live?'Your approvals arrive in Speak To Prospects each week.':miss.length?'A couple of things to sort, then I launch it for you.':'Everything is in place. Check it over, then I launch it for you.')+'</p></div></div>'+
    '<div class="gl20">'+
      glTile20('target','#2f9e44','Brands',tg.length,tg.length===1?'brand on the list':'brands on the list','<div class="gl20-lg">'+tg.slice(0,8).map(a=>logo(a,28)).join('')+(tg.length>8?'<em>+'+(tg.length-8)+'</em>':'')+'</div>',"go('prospects')")+
      glTile20('people','#2f9e44','Decision makers',ppl,'people Otis will speak to','<div class="gl20-nm">'+tg.flatMap(a=>a.people.slice(0,1).map(p=>esc(p.name.split(' ')[0])+' at '+esc(a.name))).slice(0,3).join(', ')+'</div>',"go('prospects','people')")+
      glTile20('gift','#e8590c','What you give',kd+'/4',g?esc(g.n):'Your campaign kit','',"go('give')")+
      glTile20('send','#ae3ec9','The plan',L.length,'touchpoints over '+(R.weeks||12)+' weeks','<div class="pl20-ch sm">'+chs.map(k=>{const ch=REACH_CH.find(x=>x.k===k)||{l:k,ic:'send'};return '<span style="--c:'+((typeof CH_COL19!=='undefined'&&CH_COL19[k])||'#868e96')+'">'+ico(ch.ic)+esc(ch.l)+'</span>'}).join('')+'</div>',"go('reach')")+
      glTile20('user','#2c56ed','Sent by',esc((I.sender||S.setup.you||'You').split(' ')[0]),esc([I.senderRole,S.setup.agency].filter(Boolean).join(', ')),'<div class="gl20-cn'+(conn?' on':'')+'">'+ico(conn?'check':'info')+(conn?'LinkedIn and email connected through Easier Sales':'Connect LinkedIn and email in Settings so approved messages send')+'</div>',conn?'':"go('settings','connections')")+
      glTile20('calendar','#0c8599','Starts',(live?'Live':esc(fmtDate(start))),live?'week '+Math.max(1,campWk(c).n||1)+' of '+(R.weeks||12):'week one of '+(R.weeks||12),live?'':'<input class="inp sm" type="date" aria-label="Start date" value="'+esc(start)+'" onchange="glStart20(this.value)" style="margin-top:8px">','')+
    '</div>'+
    (pf.length&&!live?'<div class="gl20-pf"><b>Otis’s checks</b>'+pf.map(x=>'<button class="'+(x.ok?'ok':'')+'" onclick="'+(x.ok?'':x.f)+'">'+(x.ok?ico('check'):'<i></i>')+esc(x.t)+(x.ok?'':'<span>Fix</span>')+'</button>').join('')+'</div>':'')+
    '<div class="lc20 gl20-go"><div class="grow"><b>'+(live?'It is live':'Ready to launch')+'</b><small>'+(live?'Approve each message in Speak To Prospects and it goes out on LinkedIn or email.':'Otis starts week one on '+esc(fmtDate(start))+'. You approve every message before it goes, in Speak To Prospects.')+'</small></div>'+
      '<button class="btn btn-primary btn-lg" onclick="'+(live?'spGo20()':'launchNow()')+'">'+(live?'Speak To Prospects':ico('rocket')+'Launch campaign')+ico('arrow','a')+'</button></div>'};
/* everything that used to launch straight away now goes to Otis first */
wzLaunch20=function(){const c=curCamp();if(campLive(c)){spGo20();return}go('golive20')};
handoff=(function(f){return function(k){if(k==='reach'){const c=curCamp();if(!campLive(c))return '<div class="handoff"><div class="grow"><b>Next: Launch Campaign</b><small>Otis gives it a last look and launches it for you.</small></div><button class="btn btn-primary" onclick="go(\'golive20\')">Launch Campaign'+ico('arrow','a')+'</button></div>'}return f.apply(this,arguments)}})(handoff);
VIEWS.launch=(function(f){return function(){return String(f.apply(this,arguments)).replace('onclick="launchNow()">Launch campaign','onclick="go(\'golive20\')">Go to Launch Campaign')}})(VIEWS.launch);
VIEWS.reach=(function(f){return function(){return String(f.apply(this,arguments)).replace(/Next: launch ([^<]*)<\/b><small>[^<]*<\/small>/,'Next: Launch Campaign</b><small>Otis gives $1 a last look and launches it for you.</small>')}})(VIEWS.reach);
VIEWS.golive20=(function(f){return function(){return String(f.apply(this,arguments)).replace(/Speak With Prospects(\s*<span class="serif">Campaign)/,'Launch$1')}})(VIEWS.golive20);
try{REN18.forEach(r=>{if(String(r[0])==='/^Launch$/')r[1]='Launch Campaign'})}catch(e){}
