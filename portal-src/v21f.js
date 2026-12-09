/* ═══════════ v21f: the phone app, rebuilt around the two jobs people open it for.
   Tab bar: Home, Find, Plato, Speak, Menu, with live counts. Menu is one sheet with you, your campaign and every page, grouped.
   Speak To Prospects is one card at a time with the buttons under your thumb; Conversations open full screen like a messaging app. ═══════════ */
function mBadge21(k){try{if(k==='find')return fmBadge20()||0;if(k==='speak'){let n=0;try{n+=spDue20()||0}catch(e){}try{n+=convs21().filter(t=>t.needs).length}catch(e){}return n}if(k==='menu'){const st=sysStats();return (st.signals&&st.signals.badge)||0}}catch(e){}return 0}
const TABS21=[['home','Home','home'],['find','Find','radar'],['plato','Plato',''],['speak','Speak','chat'],['menu','Menu','grid']];
const TAB_OF21={home:'home',find20:'find',prospects:'find',launch:'speak',dot:'plato'};
tabbarHTML=function(){const cur=TAB_OF21[VIEW]||'menu';
  return TABS21.map(([k,l,ic])=>{if(k==='plato')return '<button class="tb-pl'+((typeof platoOpen!=='undefined'&&platoOpen)?' on':'')+'" onclick="tabGo(\'plato\')" aria-label="Ask Plato"><span class="tb-plr">'+platoFace(46)+'</span></button>';
    const b=mBadge21(k);const on=cur===k&&!(typeof platoOpen!=='undefined'&&platoOpen)&&!($('#msheet.on'));return '<button class="tb-i'+(on?' on':'')+'" onclick="tabGo(\''+k+'\')" aria-label="'+l+(b?', '+b+' waiting':'')+'"'+(on?' aria-current="page"':'')+'>'+ico(ic)+(b?'<i class="tb-b">'+(b>99?'99+':b)+'</i>':'')+'<small>'+l+'</small></button>'}).join('')};
tabGo=function(k){buzz();if(k!=='menu')closeSheet();if(k==='plato'){if(platoOpen)closeDot();else openDot();mountTabbar();return}if(platoOpen)closeDot();
  if(k==='home')go('home');else if(k==='find')go('find20');else if(k==='speak')go('launch');else if(k==='menu'){if($('#msheet.on'))closeSheet();else moreSheet()}window.scrollTo({top:0});const v=$('#view');if(v)v.scrollTop=0;mountTabbar()};
/* the menu: you, your campaign, then every page, grouped the way you think about the work */
moreSheet=function(){const adm=SESSION&&SESSION.role==='admin';const c=curCamp();const real=c&&!(isBlankCamp(c)&&!c.touched);const L=real?campStateLabel(c):null;
  const me=(S.setup&&S.setup.you)||(SESSION&&SESSION.name)||'You';const ag=(S.setup&&S.setup.agency)||'';
  const row=(k,ic,l,sub,b,fn)=>'<button class="mn21-r'+(VIEW===k?' on':'')+'" onclick="'+(fn||"closeSheet();go('"+k+"')")+'"><span class="mn21-i">'+ico(ic)+'</span><span class="grow"><b>'+l+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span>'+(b?'<em>'+b+'</em>':'')+ico('arrow','a')+'</button>';
  const grp=(t,rows)=>'<div class="ms-lab">'+t+'</div><div class="mn21-g">'+rows.join('')+'</div>';
  const fN=mBadge21('find'),sN=mBadge21('speak'),hN=mBadge21('menu');
  const steps=real?'<div class="mn21-steps">'+OUT_K.map((k,i)=>{const s=campStepState(c,k);return '<button class="'+(s===2?'dn':'')+(VIEW===k?' on':'')+'" onclick="closeSheet();go(\''+k+'\')">'+agentFace(k,30,{badge:false})+'<small>'+esc(MODULES.find(x=>x.k===k).l.replace('Find Your ','').replace('Build Campaign ','').replace('Plan Your ','').replace(' Campaign',''))+'</small>'+(s===2?'<i>'+ico('check')+'</i>':'')+'</button>'}).join('')+'</div>':'';
  sheet('<div class="mn21-me"><span class="mn21-av">'+esc(initials(me))+'</span><span class="grow"><b>'+esc(me)+'</b><small>'+esc(ag||'Your agency')+'</small></span><button class="icon-btn" onclick="closeSheet();go(\'settings\')" aria-label="Settings">'+ico('settings')+'</button></div>'+
    '<div class="mn21-c"><div class="mn21-ch"><span class="grow"><small>'+(real?esc(L[0]):'Campaign')+'</small><b>'+(real?esc(c.name):'No campaign yet')+'</b></span>'+(real?'<span class="ms-st '+L[2]+'">'+(L[2]==='live'?'<i class="sd-live"></i>':'')+esc(L[1])+'</span>':'')+'</div>'+steps+
      '<div class="mn21-cb"><button class="btn btn-line btn-sm" onclick="closeSheet();go(\'camps\')">'+ico('layers')+'All campaigns</button><button class="btn btn-primary btn-sm" onclick="closeSheet();newCampaignFlow()">'+ico('plus')+'New campaign</button></div></div>'+
    grp('Prospecting',[row('find20','radar','Find More Prospects','Brands that fit, found by Nora',fN),row('launch','chat','Speak To Prospects','Approve messages and reply',sN),row('signals','bolt','Engagement & Intent','Who is leaning in right now',hN),row('insights','bulb','Your Insights','Pitch intelligence, agencies and news')])+
    grp('Results',[row('perf','chart','Campaign Performance','What each campaign is doing'),row('pipeline','pound','Pipeline','Deals, from conversation to won'),row('reports','doc','Reports','A report in two taps')])+
    grp('Your agency',[row('agency','star','Agency Profile','What Plato knows about you'),row('team','people','Team','Who is doing what'),row('alerts20','bell','Alerts & Notifications','Choose what you hear about')].concat(adm?[row('admin','lock','Manage Access','Who can sign in, data and features')]:[]).concat([row('settings','settings','Settings','Workspace, brand and data')]))+
    grp('Help',[row('guides','guide','Guides','Short reads on every step'),row('','play','Replay The Walkthrough','','',"closeSheet();startWalk(true)"),row('','moon','Light Or Dark','','',"toggleMode();moreSheet()")]),'mn21');mountTabbar()};
campSheet=moreSheet;
closeSheet=(function(f){return function(){const r=f.apply(this,arguments);try{if(isApp()&&$('#tabbar'))mountTabbar()}catch(e){}return r}})(closeSheet);
/* the results switcher also lists Insights, so the results pages feel like one place */
resSwitch=function(){if(!isApp())return '';const R=[['signals','Intent'],['perf','Performance'],['pipeline','Pipeline'],['insights','Insights']];return '<div class="rsw" role="tablist">'+R.map(([k,l])=>'<button role="tab" aria-selected="'+(VIEW===k)+'" class="'+(VIEW===k?'on':'')+'" onclick="buzz();go(\''+k+'\')">'+l+'</button>').join('')+'</div>'};
(function(){const v=VIEWS.insights;VIEWS.insights=function(){return resSwitch()+v.apply(this,arguments)}})();

/* ── Conversations on a phone: the list, then the thread full screen with a back button ── */
document.addEventListener('click',e=>{if(!isApp())return;const i=e.target.closest&&e.target.closest('.cv21-i');if(i)CV21.open=1},true);
chat21=(function(f){return function(L){const h=f.apply(this,arguments);if(!isApp()||!L.length)return h;
  return h.replace('<div class="cv21">','<div class="cv21 '+(CV21.open?'m-thread':'m-list')+'">').replace('<div class="cv21-c"><header>','<div class="cv21-c"><header><button class="icon-btn cv21-back" onclick="CV21.open=0;go(\'launch\',null,true)" aria-label="Back to conversations">'+ico('arrow')+'</button>')}})(chat21);
go=(function(f){return function(k){if(k!=='launch'&&typeof CV21!=='undefined')CV21.open=0;return f.apply(this,arguments)}})(go);

/* ── Speak To Prospects on a phone: the queue scrolls sideways above the card ── */
VIEWS.launch=(function(f){return function(){let h=String(f.apply(this,arguments));if(!isApp())return h;return h.replace('<div class="sp20-lh">','<div class="sp20-lh m21">')}})(VIEWS.launch);

/* keep the counts on the tab bar fresh */
setInterval(()=>{try{if(isApp()&&$('#tabbar')&&!document.hidden)mountTabbar()}catch(e){}},30000);
/* ── every page hands you on to the next useful thing, so nothing is a dead end ── */
const NEXT21={find20:['launch','chat','Speak to the brands you added','Otis has drafted the first messages. Approve them in Speak To Prospects.'],
  launch:['signals','bolt','See who is leaning in','The brands opening, clicking and replying, hottest first.'],
  signals:['pipeline','pound','Turn conversations into deals','Every live conversation can become a deal in your pipeline.'],
  pipeline:['perf','chart','See how each campaign is doing','What is working, so the next campaign is better.'],
  perf:['find20','radar','Find more brands that fit','Nora is still looking. See what she has found since.'],
  insights:['find20','radar','Find more brands like these','Brands that fit, with the pitch intelligence behind them.'],
  alerts20:['home','home','Back to today','Your pipeline and the four things to do today.'],
  team:['signals','bolt','See who is leaning in','The brands your team is talking to, hottest first.'],
  agency:['find20','radar','Find brands that fit your profile','Nora uses your profile to find brands that fit.']};
Object.keys(NEXT21).forEach(k=>{const v=VIEWS[k];if(!v)return;VIEWS[k]=function(){const h=v.apply(this,arguments);if(!isApp())return h;const [to,ic,t,d]=NEXT21[k];
  return h+'<button class="nx21" onclick="buzz();go(\''+to+'\')"><span class="nx21-i">'+ico(ic)+'</span><span class="grow"><small>Next</small><b>'+t+'</b><em>'+d+'</em></span>'+ico('arrow')+'</button>'}});
/* pages without a module entry still get a title in the top bar */
crumb=(function(f){return function(){const r=f.apply(this,arguments);try{const el=$('#crumb');const T={find20:'Find More Prospects',reports:'Reports',library:'Library',golive20:'Go Live'};if(el&&T[VIEW]&&!el.textContent.trim())el.innerHTML='<b>'+T[VIEW]+'</b>'}catch(e){}return r}})(crumb);
/* arriving on Find by any route shows what Nora found in the background */
VIEWS.find20=(function(f){return function(){try{const F=fm20();if(F.pending&&F.pending.length){F.batches.unshift({at:new Date().toISOString(),names:F.pending.slice(),secs:[...new Set(F.pending.map(n=>(fmP20(n)||{}).sector).filter(Boolean))],away:1});F.last={n:F.pending.length,t:'Nora found '+F.pending.length+' new prospect'+(F.pending.length===1?'':'s')+' while you were away.',s:'They are at the top, marked New. Open any brand for its pitch intel, or add them to a campaign.'};F.pending=[];save();setTimeout(()=>{try{refreshNav()}catch(e){}},50)}}catch(e){}return f.apply(this,arguments)}})(VIEWS.find20);
