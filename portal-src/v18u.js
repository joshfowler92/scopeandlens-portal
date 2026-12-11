/* ═══════════ v18u: the opening eight screens, visual first ═══════════
   The 95-5 rule, giving before you ask, the principles, then the loop through Plato. Fewer words, more movement. */

ONB_CH.splice(0,ONB_CH.length,
 {k:'rule',t:'95% of brands aren’t <span class="serif">looking.</span>'},
 {k:'give',t:'So give before you <span class="serif">ask.</span>'},
 {k:'princ',t:'How we <span class="serif">play.</span>'},
 {k:'setup',t:'Set up your agency <span class="serif">once.</span>'},
 {k:'build',t:'Build a campaign with your <span class="serif">team.</span>'},
 {k:'intent',t:'Watch who <span class="serif">warms up.</span>'},
 {k:'pipe',t:'Turn them into <span class="serif">pipeline.</span>'},
 {k:'demo',t:'See it done <span class="serif">properly.</span>'});

function ob19Dots(){let h='';for(let i=0;i<100;i++){const live=i>=95;const pref=live&&i<99;h+='<i class="'+(live?(pref?'l p':'l'):'')+'" style="--i:'+i+'"></i>'}return '<div class="ob19-dots" aria-hidden="true">'+h+'</div>'}
onbDraw=function(){const el=$('#onb');if(!el)return;const C=ONB_CH[ONB];let body='';
  if(C.k==='rule')body='<div class="ob19-rule">'+ob19Dots()+'<div class="ob19-stats"><div class="s1"><b data-n="95">95%</b><span>of brands aren’t in market for an agency right now</span></div><div class="s2"><b>81%</b><span>of the ones that are already have one in mind</span></div></div></div>'+
    '<p class="ob19-line">So the real job is being <b>remembered</b> before they need anyone.</p>';
  if(C.k==='give')body='<div class="ob19-vs"><div class="old"><small>'+ico('x')+'Cold</small><div class="msg">We’re an award-winning agency. Got 15 minutes next week?</div><ul><li>'+ico('x')+'About you</li><li>'+ico('x')+'One shot</li><li>'+ico('x')+'Easy to ignore</li></ul></div>'+
    '<div class="ob19-arrow">'+ico('arrow')+'</div><div class="new"><small>'+ico('gift')+'Permissionless</small><div class="msg">Spotted something in your last campaign. Wrote it up in case it’s useful.</div><ul><li>'+ico('check')+'About them</li><li>'+ico('check')+'Useful first</li><li>'+ico('check')+'Hard to forget</li></ul></div></div>'+
    '<p class="ob19-line">Permissionless value: something genuinely useful, <b>before</b> anyone asks for it.</p>';
  if(C.k==='princ')body='<div class="ob19-pr">'+[['gift','#e67700','Value first','Give before you ask'],['target','#e8590c','A reason to talk','The right brand at the right time'],['loop','#7950f2','Persistent, not pushy','Weeks of touchpoints, never one blast'],
      ['user','#2f9e44','Human','Your voice, your say-so on every word'],['dice','#1971c2','Four rolls a year','One focused campaign a quarter'],['star','#e64980','Help them choose you','Be the obvious pick when they’re ready']]
    .map((p,i)=>'<div style="--i:'+i+';--c:'+p[1]+'"><span>'+ico(p[0])+'</span><b>'+p[2]+'</b><small>'+p[3]+'</small></div>').join('')+'</div>';
  if(C.k==='setup')body='<div class="ob19-setup"><div class="ob19-scan">'+walkVis('loop')+'</div><div class="ob19-chips">'+[['link','Your website'],['file','A deck or PDF'],['trophy','Case studies'],['target','Who you want']].map((x,i)=>'<span style="--i:'+i+'">'+ico(x[0])+x[1]+'</span>').join('')+'</div></div>'+
    '<p class="ob19-line">Share your site and a deck. Plato reads them and fills in your profile, so every message sounds like <b>you</b>.</p>';
  if(C.k==='build')body='<div class="ob19-crew">'+OUT_K.map((k,i)=>{const A=AGENTS[k];const d={prospects:'Finds the brands that need you',give:'Creates something worth sending',reach:'Plans weeks of touchpoints',launch:'Helps you speak with prospects'}[k];
      return '<div style="--i:'+i+'">'+godBust(k,84)+'<b>'+esc(A.n)+'</b><small>'+d+'</small></div>'}).join('')+'<i class="ob19-wire"></i></div>'+
    '<p class="ob19-line">Four steps. They find, suggest, plan and draft. <b>You</b> choose and send.</p>';
  if(C.k==='intent')body='<div class="ob19-int"><div class="ob18-orb"><i class="r r1"></i><i class="r r2"></i><i class="r r3"></i><b>YOU</b>'+['HV','KO','LT','CI','WT','SC'].map((x,i)=>'<em style="--i:'+i+'">'+x+'</em>').join('')+'</div>'+
    '<div class="ob19-sig">'+[['linkedin','Accepted'],['chat','Replied'],['eye','Viewed your ad'],['link','Clicked your piece']].map((x,i)=>'<span style="--i:'+i+'">'+ico(x[0])+x[1]+'</span>').join('')+'</div></div>'+
    '<p class="ob19-line">The warmer a brand gets, the closer it moves to the centre.</p>';
  if(C.k==='pipe')body='<div class="onb-ladder">'+[['pulse','Warming up'],['chat','Conversations'],['layers','Pipeline'],['trophy','Won']].map((x,i)=>'<div style="--d:'+(i*.12)+'s"><span>'+ico(x[0])+'</span><b>'+x[1]+'</b></div>').join('<i>'+ico('arrow')+'</i>')+'</div>'+
    '<div class="ob19-again">'+ico('loop')+'<span>Then go again. Every campaign starts warmer than the last.</span></div>'+
    '<div class="onb-proof"><div><b>10X</b><span>pipeline value at Easier, plus six new clients in six months</span></div><div><b>£2.5m</b><span>pipeline from £0 in nine months for a media and comms agency</span></div><div><b>300%</b><span>more new business at Upbeat</span></div></div>';
  if(C.k==='demo')body='<div class="ob19-demo"><div class="ob19-play">'+ico('play')+'</div><p class="ob19-line">Watch a made-up agency, Northgate, run the whole thing. About three minutes.</p></div>'+
    (ONB_REPLAY?'':'<div class="grid2 ob19-you"><div class="field"><label for="obY">Your first name</label><input class="inp" id="obY" value="'+esc(S.setup.you||(SESSION&&SESSION.name)||'')+'" autocomplete="given-name"></div><div class="field"><label for="obA">Your agency</label><input class="inp" id="obA" value="'+esc(S.setup.agency==='Your agency'?'':S.setup.agency||SESSION&&SESSION.orgName||'')+'" placeholder="e.g. Brightside Studio" autocomplete="organization"></div></div>');
  const dots='<div class="ob19-prog">'+ONB_CH.map((x,i)=>'<i class="'+(i<ONB?'d':i===ONB?'on':'')+'"></i>').join('')+'</div>';
  el.innerHTML='<div class="onb-in ob19" data-k="'+C.k+'"><div class="onb-top">'+dots+(ONB_REPLAY||ONB>0?'<button class="btn btn-ghost btn-sm" onclick="onbSkip()">Skip</button>':'')+'</div>'+
    '<h1 class="onb-t">'+C.t+'</h1><div class="onb-b">'+body+'</div>'+
    '<div class="onb-nav">'+(ONB?'<button class="btn btn-ghost" onclick="ONB--;onbDraw()">Back</button>':'<span></span>')+
      (C.k==='demo'?'<div class="row wrap" style="gap:8px">'+(ONB_REPLAY?'':'<button class="btn btn-line" onclick="onbFinish(false)">Set up my agency</button>')+'<button class="btn btn-primary btn-lg" onclick="onbFinish(true)">'+ico('play')+'Show me the demo</button></div>':'<button class="btn btn-primary btn-lg" onclick="onbNext()">'+(ONB?'Next':'Show me how')+ico('arrow','a')+'</button>')+'</div></div>'};
/* the name and agency are asked at the end now */
onbNext=function(){ONB=Math.min(ONB_CH.length-1,ONB+1);onbDraw();const b=$('#onb .onb-in');if(b)b.scrollTop=0};
(function(){const f=onbFinish;onbFinish=function(demo){if(!ONB_REPLAY){const a=$('#obA'),y=$('#obY');if(a){const v=(a.value||'').trim();if(!v&&!demo){a.focus();a.classList.add('bad');toast('What is your agency called?');return}if(v)S.setup.agency=v}if(y&&y.value.trim())S.setup.you=y.value.trim();save()}return f(demo)}})();
