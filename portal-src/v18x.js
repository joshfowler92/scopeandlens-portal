/* ═══════════ v18x: decision makers as a stakeholder map ═══════════
   Nora's search is obvious about what it costs (1 of about 15 LinkedIn searches today) and shows itself working.
   Searching again adds people, it never takes anyone away. Each brand gets a stakeholder map with three tiers,
   and a nudge to name 3 to 5 people. */

const DM_BUSY18={};
const senOf18=r=>{r=String(r||'').toLowerCase();if(/\b(chief|cmo|ceo|cco|cdo|cfo|coo|founder|co-founder|managing director|president|owner|partner|general manager)\b/.test(r))return 'c';if(/\b(director|head|vp|vice president|lead)\b/.test(r))return 'd';return 'm'};
const TIER18=[['c','Decides','The person who signs it off','#e03131'],['d','Leads it','The one who owns the brief','#7950f2'],['m','Runs it','Day to day, often your champion','#1971c2']];
function tierOf18(p){return p.tier18||senOf18(p.role||p.title)}
function tierSet18(aid,pid){const a=accountById(aid);const p=a&&a.people.find(x=>x.id===pid);if(!p)return;const o=['c','d','m'];p.tier18=o[(o.indexOf(tierOf18(p))+1)%3];save();go('prospects','people',true)}

/* searching: more people each time, nobody removed */
ampFindPeople=(function(f){return async function(a){const have=(livePeople(a.name)||[]).map(p=>p.name).concat((a.people||[]).map(p=>p.name));const _c=ampCall;let r;
  ampCall=function(action,payload){if(action==='find-people')payload=Object.assign({},payload,{exclude:have.slice(0,60),offset:have.length});return _c(action,payload)};
  try{r=await f(a)}finally{ampCall=_c}return r}})(ampFindPeople);
(function(){const f=findDM;findDM=async function(aid){const a=accountById(aid);if(!a)return;const before=(livePeople(a.name)||[]).slice();
  DM_BUSY18[aid]=Date.now();go('prospects','people',true);
  try{await f(aid)}finally{delete DM_BUSY18[aid]}
  const now=(S.live.people[a.name]||{}).items||[];const seen=new Set(now.map(p=>norm(p.name)));const kept=before.filter(p=>!seen.has(norm(p.name)));
  if(kept.length){S.live.people[a.name]=Object.assign({},S.live.people[a.name]||{ts:new Date().toISOString()},{items:now.concat(kept)});save()}
  const added=now.filter(p=>!before.some(b=>norm(b.name)===norm(p.name))).length;go('prospects','people',true);
  setTimeout(()=>{const el=document.getElementById('dm18-'+aid);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('pulse18')}},120);
  if(added)toast('Nora added '+added+' new '+(added===1?'person':'people')+' at '+esc(a.name)+'. Pick 3 to 5 for your stakeholder map.')}})();

/* the card for one brand: the map, who you've picked, who Nora found */
dmCard=function(a){const have=new Set(a.people.map(p=>norm(p.name)));const sugg=seedPeople(a.name).concat(livePeople(a.name)).filter((p,i,arr)=>!have.has(norm(p.name))&&arr.findIndex(x=>norm(x.name)===norm(p.name))===i);const q="'"+a.id+"'";const L=S.live.people[a.name];
  const n=a.people.length;const amp=ampOn();const left=Math.max(0,DM_DAY18-dmUse18());const busy=DM_BUSY18[a.id];
  const roles=(S.setup.profile.roles||[]).map(r=>(L_ROLES[r]||{}).label).filter(Boolean);
  const map='<div class="sm18">'+TIER18.map(([k,l,s,c])=>{const P=a.people.filter(p=>tierOf18(p)===k);const want=roles.filter(r=>senOf18(r)===k).slice(0,2);
    return '<div class="sm18-t" style="--c:'+c+'"><div class="sm18-h"><b>'+l+'</b><small>'+s+'</small></div><div class="sm18-p">'+
      P.map(p=>{const ph=p.photo||photoByName18(p.name,a);return '<div class="sm18-n"><button class="sm18-av" onclick="personTimeline18(\''+a.id+'\',\''+p.id+'\')" aria-label="'+esc(p.name)+'">'+(ph?'<img src="'+esc(ph)+'" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.textContent=\''+esc(initials(p.name))+'\'">':esc(initials(p.name)))+'</button><b>'+esc(p.name.split(' ')[0])+'</b><small>'+esc(p.role||'')+'</small><button class="sm18-tier" onclick="tierSet18(\''+a.id+'\',\''+p.id+'\')" data-tip="Move to another tier">'+ico('loop')+'</button></div>'}).join('')+
      (P.length?'':'<div class="sm18-e">'+(want.length?esc(want.join(' or ')):'Nobody yet')+'</div>')+'</div></div>'}).join('')+'</div>';
  const prog='<div class="sm18-pg"><span class="sm18-dots">'+[0,1,2,3,4].map(i=>'<i class="'+(i<n?'on':'')+(i>=3?' opt':'')+'"></i>').join('')+'</span><span>'+(n>=3?ico('check')+n+' people mapped. Nice.':'Aim for 3 to 5 people: '+(3-n)+' more to go')+'</span></div>';
  const btn=amp?'<button class="btn btn-primary btn-sm dm18-go" onclick="findDM('+q+')" id="dmb-'+a.id+'"'+(busy||!left?' disabled':'')+'>'+agentFace('prospects',22,{badge:false})+'<span>'+(L?'Ask Nora to find more':'Ask Nora to find them')+'</span><em>'+ico('linkedin')+'Uses 1 of '+left+' searches left today</em></button>':
    '<button class="btn btn-line btn-sm" onclick="findDM('+q+')" id="dmb-'+a.id+'">'+ico('search')+(L?'Ask Nora to find more':'Ask Nora to find them')+'</button>';
  const search=busy?'<div class="dm18-busy">'+'<div class="dm18-rad">'+agentFace('prospects',40,{badge:false})+'<i></i><i></i></div><div class="grow"><b>Nora is searching LinkedIn</b><small>Looking for '+esc(roles.slice(0,3).join(', ')||'marketing leaders')+' at '+esc(a.name)+'</small><div class="dm18-sk"><span></span><span></span><span></span></div></div></div>':'';
  return '<div class="dm dm18" id="dm18-'+a.id+'"><div class="dm-h">'+logo(a,44)+'<div class="grow"><b>'+esc(a.name)+'</b><small>'+esc(a.sub||a.sector||'')+'</small></div><span class="pill'+(n>=3?' good':'')+'">'+n+' mapped</span></div>'+
    map+prog+search+
    (sugg.length&&!busy?'<div class="dm-s"><div class="lab">'+(L?'Found for you':'Named in public sources')+' <span class="muted">· '+sugg.length+'</span></div>'+sugg.map(p=>pRow(a,p,false)).join('')+'</div>':'')+
    (a.people.length?'<details class="dm18-l"><summary>Your '+n+' '+(n===1?'person':'people')+' at '+esc(a.name)+'</summary><div class="dm-l">'+a.people.map(p=>pRow(a,p,true)).join('')+'</div></details>':'')+
    '<div class="dm-f">'+btn+'<button class="btn btn-ghost btn-sm" onclick="openPersonForm('+q+')">'+ico('plus')+'Add someone you know</button></div></div>'};

/* no "Amplify" next to names */
(function(){const f=pRow;pRow=function(a,p,mine){return f(a,p,mine).replace(' · Amplify','')}})();

/* the page: a clear brief for the step */
(function(){const f=peopleView;peopleView=function(c){let h=f(c);const tg=campTargets(c);if(!tg.length)return h;const done=tg.filter(a=>a.people.length>=3).length;
  const intro='<div class="sm18-intro">'+agentFace('prospects',44,{badge:false})+'<div class="grow"><b>Build a stakeholder map for each brand.</b><p>3 to 5 people at each one: who decides, who leads it, and who runs it day to day. Messages land better when more than one person knows your name.</p></div><div class="sm18-ct"><b>'+done+'/'+tg.length+'</b><small>brands mapped</small></div></div>';
  return h.replace(/<div class="dm-intro[^]*?<\/p><\/div>/,intro).replace(/<p class="tiny muted" style="margin-top:14px">[^]*?<\/p>$/,'')}})();
