/* ═══════════ v20n: demo polish ═══════════
   No more page flashes when you tap an option. Team Details by hand, with photos. What you do best as tiles.
   Size and revenue as one question. Who you talk to as a stakeholder map. A simpler ideal client and Why you.
   Plan Your Touchpoints as four short steps with spotted events. Speak With Prospects as one approvals queue,
   with a button that stands out in the menu. */

/* ── 1. no flash: the profile sheet keeps its place and does not animate in again ── */
pfHost20=(function(f){return function(html){const h=document.getElementById('pf20Host');const had=!!(h&&h.innerHTML.trim()&&html);const sb=h&&h.querySelector('.pf20-sb,#pf20Sb');const y=sb?sb.scrollTop:0;
  if(h)h.classList.toggle('still',had);const r=f.apply(this,arguments);if(had){const n=document.getElementById('pf20Host');const s2=n&&n.querySelector('.pf20-sb,#pf20Sb');if(s2)s2.scrollTop=y}return r}})(pfHost20);

/* ── titles match the menu ── */
const TITLE20={prospects:'Find Your <span class="serif">Prospects.</span>',give:'Build Campaign <span class="serif">Assets.</span>',reach:'Plan Your <span class="serif">Touchpoints.</span>',launch:'Speak With <span class="serif">Prospects.</span>'};
secHead=(function(f){return function(k,title){const a=[].slice.call(arguments);if(TITLE20[k])a[1]=TITLE20[k];return f.apply(this,a)}})(secHead);

/* ── 2. the logo sits inside the ring, whatever its shape ── */
pfHero20=(function(f){return function(){return String(f.apply(this,arguments)).replace(/(<div class="pf20-hav">[\s\S]*?<\/svg>)<img src="([^"]*)" alt="">/,'$1<span class="pf20-lgc"><img src="$2" alt="Your logo"></span>')}})(pfHero20);

/* ── the tiles, slimmed down ── */
PF20.splice(0,PF20.length,
  {k:'read',t:'Let Plato Read You',ic:'bulb',g:'basics',d:'Your website and credentials, read and filled in for you',col:'#2c56ed'},
  {k:'who',t:'About You',ic:'user',g:'basics',d:'Name, logo, website, where you are and when you started',col:'#2c56ed'},
  {k:'team20',t:'Team Details',ic:'people',g:'basics',d:'The people brands will meet: name, role and photo',col:'#2c56ed'},
  {k:'voice',t:'Your Voice',ic:'chat',g:'basics',d:'How you sound, the words you use and the ones you never would',col:'#2c56ed'},
  {k:'value',t:'Why You',ic:'star',g:'proof',d:'What you are best at, the numbers you shout about, who you beat',col:'#e8590c'},
  {k:'clients20',t:'Clients And Sectors',ic:'grid',g:'proof',d:'Who you work with, with logos, and the sectors you know best',col:'#e8590c'},
  {k:'cases',t:'Case Studies',ic:'trophy',g:'proof',d:'Three to five stories with results and the client logo',col:'#e8590c'},
  {k:'awards20',t:'Awards And Partners',ic:'crown',g:'proof',d:'Your biggest awards, partnerships and accreditations',col:'#e8590c'},
  {k:'services20',t:'Services And Pricing',ic:'pound',g:'win',d:'What you do best for brands, and how you charge',col:'#0f8a5f'},
  {k:'want',t:'Who You Want',ic:'target',g:'win',d:'Sectors, the kind of brand, markets and the people you talk to',col:'#0f8a5f'},
  {k:'ideal20',t:'Your Ideal Client',ic:'heart',g:'win',d:'The problems you solve and the moments they need you',col:'#0f8a5f'});
PFG20.splice(0,PFG20.length,['basics','The Basics','Who you are and how you sound'],['proof','Why Brands Choose You','Your proof, in their language'],['win','Who You Want To Win','What Nora, Gus and Otis work from']);

/* ── 6. size and revenue are one question ── */
const SZREV20={S:['r1','r2'],M:['r3'],L:['r4','r5']};
TYPE19.splice(0,TYPE19.length,['S','Challengers and scale ups · under £50m revenue'],['M','Established mid-size · £50m to £250m'],['L','Household names · over £250m']);
typeToggle19=(function(f){return function(k,back){const P=S.setup.profile;let t=types19();if(k==='any')t=[];else t=t.includes(k)?t.filter(x=>x!==k):t.concat(k);
  P.csizes=['S','M','L'].filter(x=>t.includes(x));syncSize19();P.rev20=P.csizes.length&&P.csizes.length<3?[...new Set(P.csizes.flatMap(x=>SZREV20[x]))]:[];
  const c=curCamp();if(c)delete c.rev20;try{PK19.lim=0}catch(e){}save();if(back==='brands')go('prospects','brands',true);else go('agency','want',true)}})(typeToggle19);
marketsRow19=(function(f){return function(){const h=f.apply(this,arguments);if(!h)return h;try{const t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('.mk19-r').forEach(r=>{const l=r.querySelector('.mk19-l');if(l&&/revenue/i.test(l.textContent))r.remove()});return t.innerHTML}catch(e){return h}}})(marketsRow19);
try{pfRevBlock20=function(){return ''}}catch(e){}

/* ── 8. who you talk to, as the stakeholder map ── */
const RTIER20={c:['cmo','founder'],d:['growth','ecom','comms','insight'],m:['brand','procure']};
function rolesC20(){const P=wantProf();P.rolesC20=P.rolesC20||{c:[],d:[],m:[]};return P.rolesC20}
function roleAdd20(t,v){v=String(v||'').trim();if(!v)return;const R=rolesC20();if(!R[t].some(x=>norm(x)===norm(v)))R[t].push(v);save();LS_FOC20='';go('agency','want',true);setTimeout(()=>{const e=document.getElementById('rl20_'+t);e&&e.focus()},40)}
function roleDel20(t,i){rolesC20()[t].splice(i,1);save();go('agency','want',true)}
roleTitles21=(function(f){return function(){const a=f.apply(this,arguments)||[];try{const R=rolesC20();return [...new Set(a.concat(R.c,R.d,R.m))]}catch(e){return a}}})(roleTitles21);
function rolesMap20(){const P=wantProf();const R=rolesC20();return '<div class="rm20">'+TIER18.map(([t,l,d,col])=>{const ks=RTIER20[t];
  return '<div class="rm20-t" style="--tc:'+col+'"><div class="rm20-h"><b>'+esc(l)+'</b><small>'+esc(d)+'</small></div><div class="pf20-opt">'+ks.map(x=>{const o=P.roles.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'roles\',\''+x+'\')">'+(o?'✓ ':'')+esc(L_ROLES[x].label)+'</button>'}).join('')+
    R[t].map((v,i)=>'<span class="ls20-ch">'+esc(v)+'<button type="button" aria-label="Remove '+esc(v)+'" onclick="roleDel20(\''+t+'\','+i+')">'+ico('x')+'</button></span>').join('')+'</div>'+
    '<div class="ls20-add"><input class="inp" id="rl20_'+t+'" placeholder="Add a job title, e.g. '+(t==='c'?'Chief Customer Officer':t==='d'?'Head of Brand':'Social Media Manager')+'" onkeydown="if(event.key===\'Enter\'){event.preventDefault();roleAdd20(\''+t+'\',this.value)}"><button type="button" class="btn btn-line btn-sm" onclick="roleAdd20(\''+t+'\',document.getElementById(\'rl20_'+t+'\').value)">'+ico('plus')+'Add</button></div></div>'}).join('')+'</div>'}

/* ── problems you solve, grouped ── */
function probsBlock20(){const P=wantProf();return '<div class="pf20-dd">'+Object.entries(L_PROB_GROUPS).map(([g,gl])=>{const K=Object.keys(L_PROBLEMS).filter(x=>L_PROBLEMS[x].g===g);const n=K.filter(x=>P.problems.includes(x)).length;
  return '<details'+(n?' open':'')+'><summary><span>'+esc(gl)+'</span>'+(n?'<em>'+n+'</em>':'')+'</summary><div class="pf20-opt">'+K.map(x=>{const o=P.problems.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'problems\',\''+x+'\')">'+(o?'✓ ':'')+esc(L_PROBLEMS[x].label)+'</button>'}).join('')+'</div></details>'}).join('')+'</div>'}

/* ── 5. what you do best, as tiles ── */
function discAll20(gi){const P=wantProf();const K=DISC_G19[gi][1].filter(x=>DISC[x]);const all=K.every(x=>P.discs.includes(x));P.discs=all?P.discs.filter(x=>!K.includes(x)):[...new Set(P.discs.concat(K))];P.discipline=P.discs[0]||'';discSync20();save();go('agency','services20',true)}
function discSync20(){const I=pfI20();const P=wantProf();I.services=(P.discs||[]).map(k=>(DISC[k]||{}).l).filter(Boolean).join(', ')}
function discTiles20(){const P=wantProf();const D=P.discs||[];return '<div class="dt20">'+DISC_G19.map(([gl,ks],gi)=>{const K=ks.filter(x=>DISC[x]);const n=K.filter(x=>D.includes(x)).length;const st=n===0?'':n===K.length?' full':' part';
  return '<div class="dt20-t'+st+'"><button type="button" class="dt20-h" aria-pressed="'+(n===K.length)+'" onclick="discAll20('+gi+')"><span class="dt20-ck">'+(n===K.length?ico('check'):n?n:'')+'</span><b>'+esc(gl)+'</b><small>'+(n===K.length?'All chosen':n?n+' of '+K.length+' chosen':'Tap to choose all')+'</small></button>'+
    '<div class="dt20-o">'+K.map(x=>{const o=D.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'discs\',\''+x+'\')">'+(o?'✓ ':'')+esc(DISC[x].l)+'</button>'}).join('')+'</div></div>'}).join('')+'</div>'}
pfTog20=(function(f){return function(k){if(k==='discs'){const P=wantProf();const v=arguments[1];P.discs=P.discs.includes(v)?P.discs.filter(x=>x!==v):P.discs.concat(v);P.discipline=P.discs[0]||'';discSync20();save();go('agency',VIEW_ARG,true);return}return f.apply(this,arguments)}})(pfTog20);

/* ── 3. team details, by hand ── */
function pfImgSq20(file,cb){if(!file)return;if(file.size>6e6){toast('Use an image under 6MB');return}const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(im.width,im.height);const cv=document.createElement('canvas');cv.width=cv.height=200;cv.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,200,200);cb(cv.toDataURL('image/jpeg',.86))};im.src=rd.result};rd.readAsDataURL(file)}
function tmImg20(i,file){pfImgSq20(file,d=>{const I=pfI20();if(I.team20[i]){I.team20[i].img=d;save();go('agency','team20',true)}})}
function tmAdd20(){const I=pfI20();I.team20.push({name:'',role:''});save();go('agency','team20',true);setTimeout(()=>{const L=$$('.tm20-c .pf20-pn');const e=L[L.length-1];e&&e.focus()},60)}

/* ── the editors that changed ── */
pfEditor20=(function(f){return function(k){const I=pfI20(),P=wantProf(),X=cx18();
  if(k==='who'){const h=String(f.apply(this,arguments));const j=h.lastIndexOf('<section class="pf20-bx">');return (j>0?h.slice(0,j):h)+
    pfBox20('send','Who the outreach comes from','Messages are signed by this person.','<div class="ag18-g">'+pfF20('pfSn','sender','Name','e.g. Sam Patel')+pfF20('pfSr','senderRole','Role','e.g. Founder')+pfF20('pfSe','senderEmail','Email','e.g. sam@brightside.co.uk')+'</div>')}
  if(k==='team20'){const T=I.team20;
    return pfHd20('Team <span class="serif">Details.</span>','The people a brand would meet. Add a name, role and photo for each.')+
      '<div class="pf20-ppl tm20-c">'+T.map((m,i)=>'<div class="pf20-p"><button class="icon-btn pf20-px" aria-label="Remove '+esc(m.name||'this person')+'" onclick="pfTeamDel20('+i+')">'+ico('x')+'</button>'+
        '<label class="tm20-ph" aria-label="Add a photo of '+esc(m.name||'this person')+'">'+(m.img?'<img src="'+esc(m.img)+'" alt="">':'<span class="pf20-pi">'+(m.name?esc(initials(m.name)):ico('user'))+'</span>')+'<em>'+ico('upload')+'</em><input type="file" accept="image/*" hidden onchange="tmImg20('+i+',this.files[0])"></label>'+
        '<input class="inp pf20-pn" aria-label="Name" placeholder="Name" value="'+esc(m.name||'')+'" onchange="pfTeam20('+i+',\'name\',this.value)"><input class="inp pf20-pr" aria-label="Role" placeholder="Role, e.g. Strategy Director" value="'+esc(m.role||'')+'" onchange="pfTeam20('+i+',\'role\',this.value)"></div>').join('')+
      '<button class="pf20-addt" onclick="tmAdd20()">'+ico('plus')+'<b>Add a person</b></button></div>'+
      pfBox20('clock','Experience','','<div class="field"><label for="pfYr">Total years of experience across the team</label><input class="inp" id="pfYr" type="number" min="0" max="2000" inputmode="numeric" style="max-width:180px" value="'+esc(I.teamYears20||'')+'" placeholder="e.g. 120" onchange="pfSet20(\'teamYears20\',this.value)"></div>')}
  if(k==='value')return pfHd20('Why <span class="serif">You.</span>','Short, separate answers. Plato picks the right one for each brand.')+
      ls20('uvp','What you are best at',{max:3,ph:'e.g. We make challenger brands impossible to ignore'})+
      ls20('different','What makes you different',{max:3,ph:'e.g. Senior people do the work, start to finish'})+
      ls20('numbers','Numbers you would shout about',{max:5,ph:'e.g. Average client stays four years',hint:'Real numbers only. Otis quotes these word for word.'})+
      ls20('rivals','Who you come up against',{ph:'e.g. Big network agencies',sugg:['Big network agencies','In-house teams','Freelancers','Specialist boutiques','Consultancies']})+
      ls20('winBy','How you win against them',{max:3,ph:'e.g. We move in weeks, not quarters'});
  if(k==='services20')return pfHd20('Services And <span class="serif">Pricing.</span>','Tap a tile to choose everything in it, or pick the parts you do.')+
      '<div class="field"><label>What you do best for brands <span class="ls20-n">'+P.discs.length+' chosen</span></label></div>'+discTiles20()+
      pfBox20('pound','How you charge','',pfSel20('pfMd','model20','How you usually work',['Retainers','Projects','Both','Performance-based'])+pfSel20('pfBg','budget20','Typical budget per client per year',['Under £25k','£25k to £100k','£100k to £250k','£250k to £1m','Over £1m'])+pfF20('pfMn','min20','Minimum engagement','e.g. Three months, or a £20k project'));
  if(k==='want'){const t=types19();const A=mkAllowed19();const multi=!A||A.length>1;const pir=P.piRegions||['uk'];const R=rolesC20();const nr=P.roles.length+R.c.length+R.d.length+R.m.length;
    const steps=[P.sectors.length,t.length,nr];const dn=steps.filter(Boolean).length;
    const grp=(id,title,sub,body,n)=>'<details class="pf20-q20"'+(PF_OPEN20[id]!==false?' open':'')+' ontoggle="PF_OPEN20[\''+id+'\']=this.open"><summary><span class="pf20-qn'+(n?' on':'')+'">'+(n?ico('check'):'')+'</span><span class="grow"><b>'+title+'</b><small>'+sub+'</small></span><em>'+(n?n+' chosen':'Not set')+'</em></summary><div class="pf20-qb">'+body+'</div></details>';
    return pfHd20('Who You <span class="serif">Want.</span>','The brands Nora finds for you. The more you set, the sharper your list.')+
      '<div class="pf20-prog"><div class="pf20-progb"><i style="width:'+Math.round(dn/3*100)+'%"></i></div><span>'+dn+' of 3 set'+(dn<3?'. Finish these for a sharper list.':'. Nice and sharp.')+'</span></div>'+
      grp('sec','Sectors','Pick as many as you like.','<div class="pf20-opt">'+Object.keys(L_SECTORS).map(s=>{const o=P.sectors.includes(s);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'sectors\',\''+s+'\')">'+(o?'✓ ':'')+esc(secLabel(s))+'</button>'}).join('')+'</div>',P.sectors.length)+
      grp('kind','What kind of brands','Their size. Each comes with a revenue range, so Nora matches both.','<div class="sz20">'+TYPE19.map(([x,l])=>{const o=t.includes(x);const p=l.split(' · ');return '<button type="button" class="sz20-b'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="typeToggle19(\''+x+'\')"><span class="dt20-ck">'+(o?ico('check'):'')+'</span><b>'+esc(p[0])+'</b><small>'+esc(p[1]||'')+'</small></button>'}).join('')+'</div>',t.length)+
      (multi?grp('where','Where','The markets you work in.','<div class="pf20-opt">'+GEO19.filter(([x])=>x!=='row'&&(!A||A.includes(x))).map(([x,l])=>{const o=pir.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="piReg18(\''+x+'\')">'+(o?'✓ ':'')+esc(l)+'</button>'}).join('')+'</div>',pir.length):'')+
      grp('roles','Who you talk to','The same three groups as your stakeholder map. Pick roles or add your own job titles.',rolesMap20(),nr)}
  if(k==='ideal20')return pfHd20('Your Ideal <span class="serif">Client.</span>','What is going wrong for them, and the moments that send them looking for an agency like you.')+
      '<div class="field"><label>Problems you solve <span class="ls20-n">'+P.problems.length+' chosen</span></label><small class="cx18-hint">Open a group and pick the ones you fix best.</small></div>'+probsBlock20()+'<div style="height:18px"></div>'+
      ls20('triggers','Moments that make them look for an agency',{ph:'e.g. A new marketing director',hint:'Plato watches the news and signals for these.',sugg:['A new marketing director','A rebrand','A merger or acquisition','Falling market share','A pitch coming up','New funding','A product launch','Moving into a new market']});
  return f.apply(this,arguments)}})(pfEditor20);
pfPct20=(function(f){return function(k){const I=pfI20(),P=wantProf();const g=L=>L.filter(Boolean).length/L.length;
  if(k==='team20')return Math.min(1,I.team20.filter(m=>m.name&&m.role).length/2*.8+(I.teamYears20?.2:0));
  if(k==='value')return g([ls20Get('uvp').length,ls20Get('different').length,ls20Get('numbers').length]);
  if(k==='services20')return g([P.discs.length,I.model20,I.budget20]);
  if(k==='want'){const R=rolesC20();return g([P.sectors.length,types19().length,P.roles.length+R.c.length+R.d.length+R.m.length])}
  if(k==='ideal20')return g([P.problems.length,ls20Get('triggers').length]);
  return f.apply(this,arguments)}})(pfPct20);
pfPeek20=(function(f){return function(k){if(k==='services20'){const D=wantProf().discs.map(x=>(DISC[x]||{}).l).filter(Boolean);return D.length?'<div class="pf20-ch">'+D.slice(0,3).map(s=>'<span>'+esc(pfCut20(s,26))+'</span>').join('')+(D.length>3?'<span>+'+(D.length-3)+'</span>':'')+'</div>':''}
  if(k==='team20'){const T=pfI20().team20.filter(m=>m.name);return T.length?'<div class="pf20-av">'+T.slice(0,6).map(m=>m.img?'<span title="'+esc(m.name)+'" style="background:url('+esc(m.img)+') center/cover"></span>':'<span title="'+esc(m.name)+'">'+esc(initials(m.name))+'</span>').join('')+'</div>':''}
  if(k==='ideal20'){const L=wantProf().problems.map(x=>(L_PROBLEMS[x]||{}).label).filter(Boolean);return L.length?'<q class="pf20-q">'+esc(pfCut20(L[0],90))+'</q>':''}
  return f.apply(this,arguments)}})(pfPeek20);
/* PDF team cards use photos when there are any */


/* ── Plan Your Touchpoints: four short steps ── */
WZ_STEPS20.splice(0,WZ_STEPS20.length,['ch','How You Reach People'],['mode','Your Plan'],['det','Events'],['rev','Confirm']);
function evHost20(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}}
function evSpot20(c){const secs=[...new Set(campSecs(c).concat(S.setup.profile.sectors||[]))];
  return UK_EVENTS.filter(e=>(e.e||e.d)>=today()).map(e=>Object.assign({fit:(e.s||[]).filter(x=>secs.includes(x)).length},e)).sort((a,b)=>b.fit-a.fit||a.d.localeCompare(b.d)).slice(0,9)}
function evGo20(i){const c=curCamp();const W=wz20(c);const e=evSpot20(c)[i];if(!e)return;W.att=W.att||[];const j=W.att.findIndex(x=>x.n===e.n);if(j>-1)W.att.splice(j,1);else W.att.push({n:e.n,d:e.d});if(!W.ch.includes('event'))W.ch.push('event');save();go('reach',null,true)}
function wzLaunch20(){const c=curCamp();if(campLive(c)){go('launch');return}launchNow()}
wzBody20=(function(f){return function(c){const W=wz20(c);const R=c.reach;if(W.step==='build')W.step=WZ_BUSY20?'build':'det';
  if(W.step==='det'){const ev=evSpot20(c);const att=W.att||[];
    return wzRail20('det')+'<div class="wz20-card"><h2>Events Your Prospects Go To</h2><p>Coming up and picked for '+esc(campSecs(c).map(secLabel).join(', ')||'your sectors')+'. Tap the ones you are going to and Priya plans a hello around them.</p>'+
      '<div class="ev20">'+ev.map((e,i)=>{const on=att.some(x=>x.n===e.n);const d=evDate(e);const h=evHost20(e.u);return '<div class="ev20-c'+(on?' on':'')+'"><div class="ev20-t">'+logo({name:e.n,domain:h},44)+'<span class="ev20-d"><b>'+d.day+'</b><small>'+d.mon+'</small></span></div><b class="ev20-n">'+esc(e.n)+'</b><small class="ev20-v">'+ico('pin')+esc(e.v||'')+'</small>'+(e.fit?'<em class="ev20-f">Fits your sectors</em>':'')+
        '<div class="ev20-a"><button class="btn btn-sm '+(on?'btn-primary':'btn-line')+'" onclick="evGo20('+i+')">'+(on?ico('check')+'Going':'I am going')+'</button>'+(e.u?'<a class="btn btn-ghost btn-sm" href="'+esc(e.u)+'" target="_blank" rel="noopener">Details</a>':'')+'</div></div>'}).join('')+'</div>'+
      '<details class="ev20-own"'+(att.some(x=>!ev.find(e=>e.n===x.n))||(W.host||[]).length?' open':'')+'><summary>'+ico('plus')+'Add another event, or one you are hosting</summary>'+wzEvList20('att','Events you are going to','','e.g. A local marketing breakfast')+wzEvList20('host','Events or webinars you are hosting','Priya invites your prospects a couple of weeks before.','e.g. Our spring briefing')+'</details>'+
      wzFoot20('mode','wzBuild20()','Build my plan')+'</div>'}
  if(W.step==='rev'){const L=R.steps||[];const by={};L.forEach(s=>by[s.ch]=(by[s.ch]||0)+1);const wk=R.weeks||12;
    return wzRail20('rev')+'<div class="wz20-card"><h2>Your Plan</h2><p>'+L.length+' touchpoints over '+wk+' weeks. Nothing is written yet: Otis drafts each message in the week it is due and you approve it then, in Speak To Prospects.</p>'+
      '<div class="pl20-ch">'+Object.entries(by).map(([k,n])=>{const ch=REACH_CH.find(x=>x.k===k)||{l:k,ic:'send'};return '<span style="--c:'+((typeof CH_COL19!=='undefined'&&CH_COL19[k])||'#868e96')+'">'+ico(ch.ic)+'<b>'+n+'</b>'+esc(ch.l)+'</span>'}).join('')+'</div>'+
      plStrip20(c)+wzFoot20('det','wzConfirm20()','Confirm the plan')+'</div>'}
  return f.apply(this,arguments)}})(wzBody20);
function plStrip20(c){const R=c.reach;const wk=R.weeks||12;const L=R.steps||[];let h='<div class="pl20-st">';for(let w=1;w<=wk;w++){const s=L.filter(x=>x.w===w);
  h+='<div class="pl20-w"><small>W'+w+'</small><div>'+s.map(x=>{const ch=REACH_CH.find(y=>y.k===x.ch)||{ic:'send',l:x.ch};return '<i title="'+esc(ch.l+': '+x.t)+'" style="--c:'+((typeof CH_COL19!=='undefined'&&CH_COL19[x.ch])||'#868e96')+'">'+ico(ch.ic)+'</i>'}).join('')+'</div></div>'}return h+'</div>'}
wzGo20=(function(f){return function(step){const c=curCamp();const W=wz20(c);if(step==='det'&&W.mode==='rec')W.ch=REC_CH.slice();return f.apply(this,arguments)}})(wzGo20);
VIEWS.reach=(function(f){return function(){const c=curCamp();if(!c||!c.reach)return f.apply(this,arguments);
  if(!wzDone20(c))return f.apply(this,arguments);
  const h=String(f.apply(this,arguments));const t=document.createElement('template');t.innerHTML=h;const head=[...t.content.children].filter(e=>e.matches('.prail,.sh,.cb18')).map(e=>e.outerHTML).join('');const L=c.reach.steps||[];const live=campLive(c);
  return head+'<section class="wz20 ok"><div class="wz20-card"><div class="wz20-okh"><span class="wz20-okb">'+ico('check')+'</span><div class="grow"><h2>Your Plan Is Ready</h2><p>'+L.length+' touchpoints over '+(c.reach.weeks||12)+' weeks. Otis drafts each message in the week it is due.</p></div>'+
    '<button class="btn btn-line btn-sm" onclick="wzReopen20()">'+ico('edit')+'Change the plan</button></div>'+plStrip20(c)+
    '<div class="lc20"><div class="grow"><b>'+(live?esc(c.name)+' is live':'Next: launch '+esc(c.name))+'</b><small>'+(live?'Your approvals for this week are waiting in Speak To Prospects.':'Launching starts week one. Each message comes to you to approve in Speak To Prospects.')+'</small></div><button class="btn btn-primary btn-lg" onclick="wzLaunch20()">'+(live?'Speak To Prospects':'Launch campaign')+ico('arrow','a')+'</button></div></div>'+wzLi20(c)+'</section>'}})(VIEWS.reach);

/* ── Speak With Prospects: one approvals queue ── */
let SPQ20={all:false,pick:''};
lnDue18=(function(f){return function(c){const D=f.apply(this,arguments);try{if(SPQ20.all){const steps=D.steps;const L=D.ppl.map(x=>({x,s:nextFor(c,x.p.id,steps)})).filter(q=>q.s&&!LN18.skip[q.x.p.id+':'+q.s.id]).sort((a,b)=>a.s.w-b.s.w);D.due=L;D.ahead=false}
  const pr=q=>{try{return -(pitch18(q.x.a).s||0)}catch(e){return 0}};D.due.sort((a,b)=>a.s.w-b.s.w||pr(a)-pr(b));
  if(SPQ20.pick){const i=D.due.findIndex(q=>q.x.p.id+':'+q.s.id===SPQ20.pick);if(i>0)D.due.unshift(D.due.splice(i,1)[0])}}catch(e){}return D}})(lnDue18);
function spPick20(k){SPQ20.pick=k;go('launch',null,true)}
function spCamp20(id){S.cur=id;SPQ20.pick='';save();go('launch',null,true)}
function spList20(c){const D=lnDue18(c);const L=D.due;if(!L.length)return '';const top=L[0];
  return '<div class="sp20-l" id="sp20L"><div class="sp20-lh"><b>'+L.length+' to approve</b><small>'+(SPQ20.all?'Everything planned':'This week')+', most likely to reply first</small></div>'+L.slice(0,40).map(q=>{const k=q.x.p.id+':'+q.s.id;const ch=REACH_CH.find(x=>x.k===q.s.ch)||REACH_CH[0];
    return '<button class="sp20-i'+(q===top?' on':'')+'" onclick="spPick20(\''+k+'\')">'+logo(q.x.a,34)+'<span class="grow"><b>'+esc(q.x.p.name)+'</b><small>'+esc(q.x.a.name)+'</small></span><span class="sp20-ch" style="--c:'+((typeof CH_COL19!=='undefined'&&CH_COL19[q.s.ch])||'#868e96')+'" title="'+esc(ch.l)+'">'+ico(ch.ic)+'</span></button>'}).join('')+'</div>'}
lnSent18=(function(f){return function(){SPQ20.pick='';const r=f.apply(this,arguments);try{const c=curCamp();const e=$('#sp20L');if(e){const n=spList20(c);if(n)e.outerHTML=n;else e.remove()}spSideBadge20()}catch(e){}return r}})(lnSent18);
VIEWS.launch=(function(f){return function(){const C=S.campaigns||[];const c=curCamp();
  if(!c)return secHead('launch','')+'<div class="card empty"><b>No campaigns yet</b>Start one and your approvals land here.<div style="margin-top:14px"><button class="btn btn-primary" onclick="newCampaignFlow()">'+ico('plus')+'New campaign</button></div></div>';
  const pick='<div class="sp20-cp"><span>Campaign</span>'+C.map(x=>'<button class="chip'+(x.id===c.id?' on':'')+'" onclick="spCamp20(\''+x.id+'\')">'+(campLive(x)?'<i class="sp20-live"></i>':'')+esc(x.name)+'</button>').join('')+'</div>';
  const head=secHead('launch','').replace(/<div class="prail"[\s\S]*?<\/div><div class="sh">/,'<div class="sh">');
  if(!campLive(c)){let pf=[];try{pf=preflight(c)}catch(e){}const miss=pf.filter(x=>!x.ok);
    return head+pick+'<div class="sp20-nl">'+agentFace('launch',56,{badge:false})+'<div class="grow"><h2>Not Live Yet</h2><p><b>'+esc(c.name)+'.</b> '+(miss.length?'A couple of things to sort first, then launch and your approvals appear here.':'Everything is ready. Launch it and this week’s approvals appear here.')+'</p>'+
      (pf.length?'<div class="sp20-pf">'+pf.map(x=>'<button class="'+(x.ok?'ok':'')+'" onclick="'+(x.ok?'':x.f)+'">'+(x.ok?ico('check'):'<i></i>')+esc(x.t)+'</button>').join('')+'</div>':'')+
      '<button class="btn btn-primary btn-lg" onclick="launchNow()">Launch campaign'+ico('arrow','a')+'</button></div></div>'}
  if(!c.reach.steps)c.reach.steps=genSteps(c);LN18.mode='deck';
  const tg=campTargets(c);const sent=Object.keys(c.sent||{}).length;const replies=sum(tg,a=>a.signals.filter(g=>['reply','li_reply','meeting'].includes(g.type)).length);const D=lnDue18(c);
  return head+pick+'<div class="sp20-bar"><div class="sp20-n"><span><b>'+D.due.length+'</b>to approve</span><span><b id="lnSent">'+sent+'</b>sent</span><span><b>'+replies+'</b>replies</span></div>'+
    seg([['wk','This week'],['all','Everything planned']],SPQ20.all?'all':'wk',"SPQ20.all=($==='all');SPQ20.pick='';go('launch',null,true)")+'</div>'+
    '<div class="sp20">'+spList20(c)+'<div class="sp20-d">'+lnDeck18(c)+'</div></div>'}})(VIEWS.launch);
VIEWS.launch_after=(function(f){return function(){const r=f&&f.apply(this,arguments);try{lnSwipe18()}catch(e){}return r}})(VIEWS.launch_after);

/* ── the button that stands out: Speak To Prospects, under New campaign ── */
function spDue20(){try{let n=0;(S.campaigns||[]).filter(c=>campLive(c)&&c.reach&&c.reach.steps).forEach(c=>{const s=SPQ20.all;SPQ20.all=false;n+=lnDue18(c).due.length;SPQ20.all=s});return n}catch(e){return 0}}
function spSideBadge20(){const b=$('#sdSpeakN');if(b){const n=spDue20();b.textContent=n;b.hidden=!n}}
function spGo20(){const live=(S.campaigns||[]).filter(campLive);const c=curCamp();if(live.length&&!(c&&campLive(c)))S.cur=live[0].id;sideToggle&&sideToggle(false);go('launch')}
renderShell=(function(f){return function(){const r=f.apply(this,arguments);try{const nb=$('.sd-new');if(nb&&!$('#sdSpeak')){const n=spDue20();nb.insertAdjacentHTML('afterend','<button class="sd-speak" id="sdSpeak" onclick="spGo20()" data-tour="speak">'+ico('chat')+'<span>Speak To Prospects</span><em id="sdSpeakN"'+(n?'':' hidden')+'>'+n+'</em></button>')}}catch(e){}return r}})(renderShell);

/* ── no whole-app redraw when only the page changed ── */
let RSIG20='';
function rsig20(){try{return JSON.stringify([S.setup.agency,S.brand&&S.brand.logo&&String(S.brand.logo).length,S.brand&&S.brand.primary,S.notifications.filter(n=>!n.read).length,(S.campaigns||[]).map(c=>c.id+c.name+c.status).join(),S.setup.you,document.body.className.includes('dark')])}catch(e){return Math.random()+''}}
refresh=(function(f){return function(){const sig=rsig20();const v=$('#view');if(sig===RSIG20&&v&&$('#nav')){const y=v.scrollTop;try{refreshNav()}catch(e){}go(VIEW,VIEW_ARG,true);v.scrollTop=y;try{spSideBadge20()}catch(e){}save();return}RSIG20=sig;return f.apply(this,arguments)}})(refresh);
/* less clutter: overdue reminders live in Speak To Prospects, not in a pop-up on every page; no levels on the team page */
reminders=(function(f){return function(){return (f.apply(this,arguments)||[]).filter(r=>!/^over:/.test(r.id))}})(reminders);
VIEWS.team=(function(f){return function(){return String(f.apply(this,arguments)).replace(/<span class="pill">Lv \d+<\/span>/g,'')}})(VIEWS.team);

/* ── Speak To Prospects is its own place now: not a fourth campaign step ── */
try{const m=MODULES.find(x=>x.k==='launch');if(m){delete m.n;m.l='Speak To Prospects';m.ls='Speak';m.t='Speak To Prospects';m.d='Speak To Prospects'}}catch(e){}
try{const i=M20_STEPS.findIndex(x=>x[0]==='launch');if(i>-1)M20_STEPS.splice(i,1)}catch(e){}
TITLE20.launch='Speak To <span class="serif">Prospects.</span>';
handoff=(function(f){return function(k){if(k==='reach'||k==='launch'){const c=curCamp();const live=c&&campLive(c);return '<div class="handoff"><div class="grow"><b>'+(live?'Your approvals are waiting':'Next: launch the campaign')+'</b><small>'+(live?'Approve each message in Speak To Prospects and it goes out on LinkedIn or email.':'Then approve each message in Speak To Prospects.')+'</small></div><button class="btn btn-primary" onclick="'+(live?'spGo20()':'launchNow()')+'">'+(live?'Speak To Prospects':'Launch campaign')+ico('arrow','a')+'</button></div>'}try{return f.apply(this,arguments)}catch(e){return ''}}})(handoff);
/* approving sends it: LinkedIn and email go out through the Easier Sales connection, nothing to copy */
try{S.launch=S.launch||{};S.launch.mode='amplify'}catch(e){}
lnSent18=(function(f){return function(c,pid,sid){const s=c&&c.reach&&c.reach.steps.find(x=>x.id===sid);const t0=toast;S.launch.mode='amplify';
  toast=function(m){if(/^Approved|Amplify/.test(String(m))){const ch=s&&s.ch;m=ch==='linkedin'?(s.nonote?'Approved. Your connection request goes out on LinkedIn.':'Approved. Your message goes out on LinkedIn.'):ch==='email'?'Approved. Your email is on its way.':'Approved. Plato reminds you when it is time.'}return t0.apply(this,[m].concat([].slice.call(arguments,1)))};
  try{return f.apply(this,arguments)}finally{toast=t0}}})(lnSent18);
try{const i=OUT_K.indexOf('launch');if(i>-1)OUT_K.splice(i,1)}catch(e){}
lnAct18=(function(f){return function(){try{S.launch=S.launch||{};S.launch.mode='amplify'}catch(e){}return f.apply(this,arguments)}})(lnAct18);
try{const m=MODULES.find(x=>x.k==='launch');if(m)m.why='Approve each message and it goes straight out on LinkedIn or email through your connected LinkedIn and inbox.'}catch(e){}
