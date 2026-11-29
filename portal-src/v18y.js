/* ═══════════ v18y: Create Permissionless Assets, as a campaign kit ═══════════
   The minimum that works, and nothing that blocks you: one hero piece and three case studies (up to five).
   Each tile just needs a link or a PDF, or a few words if neither exists yet. Case studies come straight from the
   agency profile. Gus's ideas are the backup, with a Claude prompt to make each one. */

/* the rule that blocked people: now just a hero piece and three case studies */
(function(){const B=k=>BANK_SLOTS.find(s=>s.k===k);B('hero').need=1;B('hero').core=1;B('case').need=3;B('case').core=1;['lipost','blog','video','screen'].forEach(k=>{B(k).core=0})})();
(function(){const f=bankItems;bankItems=function(c){const out=f(c);const have=new Set(out.filter(x=>x.slot==='case').map(x=>norm(x.t||'')));
  try{cx18().cases.forEach((k,i)=>{if(!k.client||have.has(norm(k.client))||(bankOf(c).hide19||[]).includes('prof:'+i))return;have.add(norm(k.client));out.push({id:'prof:'+i,slot:'case',t:k.client,url:k.url||'',val:k.result||'',status:'ready',src:'profile',note:'From your agency profile'})})}catch(e){}
  if(bankOf(c).hide19)return out.filter(x=>!bankOf(c).hide19.includes(x.id));return out}})();
(function(){const f=preflight;preflight=function(c){const L=f(c);const g=L.find(x=>x.k==='give');const hero=bankItems(c).find(x=>x.slot==='hero'&&x.status==='ready');
  if(g&&!g.ok&&hero)Object.assign(g,{ok:true,t:'Giving '+hero.t});const b=L.find(x=>x.k==='bank');if(b)b.t=bankReady(c)?'Campaign kit ready':'Campaign kit: '+kitDone19(c)+' of 4 essentials';return L}})();

const KIT_OPT19=[['lipost','LinkedIn post','linkedin','Something useful to post while you reach out'],['blog','Blog or article','doc','Somewhere to send people'],['video','Personal video','play','Two minutes, for your warmest brands'],['screen','Screen recording','monitor','A walk-through of your tool or teardown']];
function kitDone19(c){const I=bankItems(c);return Math.min(1,I.filter(x=>x.slot==='hero'&&x.status==='ready').length)+Math.min(3,I.filter(x=>x.slot==='case'&&x.status==='ready').length)}
function kitTile19(c,slot,it,i,opt){const col=CV_SLOT_C[slot]||'#868e96';const ic=slot==='hero'?'gift':slot==='case'?'trophy':(KIT_OPT19.find(k=>k[0]===slot)||[])[2]||'doc';const lab=slot==='hero'?'Hero piece':slot==='case'?'Case study '+(i+1):(KIT_OPT19.find(k=>k[0]===slot)||[])[1];const hint=slot==='hero'?'A report, tool or guide built around their problem':slot==='case'?(opt?'Optional, but it helps':'Proof you have fixed this before'):(KIT_OPT19.find(k=>k[0]===slot)||[])[3];
  if(!it||(it.src==='gift'&&it.status!=='ready')){const gift=it&&it.src==='gift';
    return '<button class="kt19 empty'+(opt?' opt':'')+'" style="--c:'+col+';--i:'+i+'" onclick="kitAdd19(\''+slot+'\')"><span class="kt19-i">'+ico(ic)+'</span><b>'+esc(lab)+'</b><small>'+esc(gift?'Gus’s idea: '+it.t+'. Add the link once it is made.':hint)+'</small><span class="kt19-a">'+ico('plus')+(gift?'Add the link':'Add a link or PDF')+'</span></button>'}
  const src=it.src==='profile'?'From your profile':it.url?'Link':it.file19?'PDF':it.src==='gift'?'Made':'Described';
  return '<div class="kt19 full" style="--c:'+col+';--i:'+i+'"><span class="kt19-i">'+ico(ic)+'</span><span class="kt19-ok">'+ico('check')+'</span><small class="kt19-k">'+esc(lab)+'</small><b>'+esc(it.t||'Untitled')+'</b>'+(it.val||it.blurb19?'<p>'+esc(String(it.val||it.blurb19).slice(0,110))+'</p>':'')+
    '<div class="kt19-f"><span>'+ico(it.url?'link':it.src==='profile'?'user':'file')+src+'</span>'+(it.url?'<a href="'+esc(it.url)+'" target="_blank" rel="noopener" aria-label="Open">'+ico('ext')+'</a>':'')+'<button aria-label="Remove '+esc(it.t||'')+'" onclick="kitRm19(\''+esc(it.id)+'\')">'+ico('x')+'</button></div></div>'}
function kitRm19(id){const c=curCamp();const B=bankOf(c);if(id==='hero'){B.hero=0;c.assets=c.assets.slice(1)}else if(/^(prof|lib):/.test(id)){B.hide19=(B.hide19||[]).concat(id)}else B.items=B.items.filter(x=>x.id!==id);save();go('give',null,true)}

/* adding something: a link, a PDF, or a few words */
let KIT19_SLOT='hero';
function kitAdd19(slot){KIT19_SLOT=slot;const c=curCamp();const lab=slot==='hero'?'your hero piece':slot==='case'?'a case study':((KIT_OPT19.find(k=>k[0]===slot)||[])[1]||'it').toLowerCase();
  const used=new Set(bankItems(c).filter(x=>x.slot==='case').map(x=>norm(x.t||'')));
  const prof=slot==='case'?cx18().cases.map((k,i)=>[k,i]).filter(([k])=>k.client&&!used.has(norm(k.client))):[];
  modal('<div class="ka19"><h2>Add '+esc(lab)+'</h2><p class="sub">A link or a PDF is all Plato needs. It reads it, and Otis uses it in messages. Nothing to tidy up or fill in.</p>'+
    (prof.length?'<div class="ka19-prof"><small>From your agency profile</small>'+prof.map(([k,i])=>'<button onclick="kitProf19('+i+')">'+ico('trophy')+'<span><b>'+esc(k.client)+'</b><em>'+esc(k.result||k.url||'')+'</em></span>'+ico('plus')+'</button>').join('')+'</div><div class="ag18-or"><span>or add another</span></div>':'')+
    '<div class="field"><label for="kaU">Link</label><input class="inp" id="kaU" placeholder="https://… (a page, a PDF link, a Drive or Dropbox link)"></div>'+
    '<label class="ka19-dz" ondragover="event.preventDefault();this.classList.add(\'over\')" ondragleave="this.classList.remove(\'over\')" ondrop="event.preventDefault();this.classList.remove(\'over\');kitFile19(event.dataTransfer.files[0])"><input type="file" hidden accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" onchange="kitFile19(this.files[0])">'+ico('upload')+'<span><b>Or drop a PDF</b><small id="kaF">Credentials, a report, a case study deck</small></span></label>'+
    '<details class="ka19-d"><summary>Neither yet? Describe it instead</summary><div class="field"><label for="kaT">What it is called</label><input class="inp" id="kaT" placeholder="e.g. The category sameness test"></div><div class="field"><label for="kaD">What it says, in a line or two</label><textarea class="inp" id="kaD" rows="2" placeholder="e.g. We put 40 bank ads side by side with the logos covered"></textarea></div></details>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Cancel</button><button class="btn btn-primary" id="kaGo" onclick="kitSave19()">'+ico('check')+'Add it</button></div></div>');setTimeout(()=>{const u=$('#kaU');u&&u.focus()},80)}
let KIT19_FILE=null;
async function kitFile19(f){if(!f)return;try{const t=await fileText(f);KIT19_FILE={name:f.name,text:(t||'').slice(0,16000)};const e=$('#kaF');if(e)e.innerHTML=ico('check')+' '+esc(f.name)+' read';const tt=$('#kaT');if(tt&&!tt.value)tt.value=f.name.replace(/\.[a-z0-9]+$/i,'').replace(/[_-]+/g,' ')}catch(e){toast('Could not read that file. Try a PDF.')}}
function kitProf19(i){const c=curCamp();const B=bankOf(c);B.hide19=(B.hide19||[]).filter(x=>x!=='prof:'+i);save();closeOverlays();kitFx19();go('give',null,true);toast('Added from your profile.')}
async function kitSave19(){const c=curCamp();const url=(($('#kaU')||{}).value||'').trim();const t=(($('#kaT')||{}).value||'').trim();const d=(($('#kaD')||{}).value||'').trim();const f=KIT19_FILE;
  if(!url&&!f&&!t){toast('Add a link, a PDF, or describe it');return}
  const it={id:uid(),slot:KIT19_SLOT,t:t||(f&&f.name.replace(/\.[a-z0-9]+$/i,''))||url.replace(/^https?:\/\/(www\.)?/,'').split(/[/?#]/)[0],url:url?(/^https?:/.test(url)?url:'https://'+url):'',text:f?f.text:'',file19:f?f.name:'',val:d,status:'ready',src:'own',ok18:true};
  bankOf(c).items.push(it);KIT19_FILE=null;save();closeOverlays();kitFx19();go('give',null,true);
  if((it.url||it.text)&&!DEMO_MODE&&typeof isLive==='function'&&isLive()){try{const j=await api('piece',{method:'POST',body:{title:it.t,url:it.url,text:it.text,kind:KIT19_SLOT==='case'?'case study':KIT19_SLOT==='hero'?'hero piece':KIT19_SLOT,agency:S.setup.agency,sectors:campSecs(c).map(k=>(L_SECTORS[k]||{}).label||k),problem:(L_PROBLEMS[c.problem||(S.setup.profile.problems||[])[0]]||{}).label||''}});
    if(j){if(j.client&&KIT19_SLOT==='case'&&!t)it.t=j.client;it.blurb19=j.blurb||j.why||'';if(!it.val)it.val=j.result||j.what||'';it.why=j.why;it.hooks=j.hooks;save();if(VIEW==='give')go('give',null,true)}}catch(e){}}}
function kitFx19(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;KIT19_FX=Date.now()}
let KIT19_FX=0;

/* the page */
VIEWS.give=function(){const c=curCamp();if(!c)return '';const I=bankItems(c);const hero=I.filter(x=>x.slot==='hero');const cases=I.filter(x=>x.slot==='case');const done=kitDone19(c);const ready=done>=4;const pct=Math.round(done/4*100);const r=26,cc=2*Math.PI*r;
  const heroIt=hero.find(x=>x.status==='ready')||hero[0];
  const essentials=kitTile19(c,'hero',heroIt,0)+[0,1,2,3,4].map(i=>kitTile19(c,'case',cases[i],i,i>=3)).join('');
  const opts=KIT_OPT19.map(([k],j)=>{const L=I.filter(x=>x.slot===k&&x.ok18!==false);return L.length?L.map((it,m)=>kitTile19(c,k,it,j+m)).join(''):kitTile19(c,k,null,j,true)}).join('');
  const pend=I.filter(x=>x.ok18===false);
  return secHead('give','Create Permissionless <span class="serif">Assets.</span>')+
    '<div class="kit19'+(Date.now()-KIT19_FX<1500?' fx':'')+'">'+
      '<div class="kit19-top">'+agentFace('give',52,{badge:false})+'<div class="grow"><b>Your campaign kit</b><p>The minimum that works: <strong>one hero piece and three case studies</strong>. Add a link or a PDF to each and Plato does the rest. Everything else is a bonus.</p></div>'+
        '<div class="kit19-ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="'+r+'" class="t"/><circle cx="32" cy="32" r="'+r+'" class="v" stroke-dasharray="'+(cc*pct/100).toFixed(1)+' '+cc.toFixed(1)+'" transform="rotate(-90 32 32)"/></svg><b>'+done+'/4</b><small>essentials</small></div></div>'+
      '<div class="kit19-h"><h3>Essentials</h3><span>'+(ready?ico('check')+'All in. You are ready to Plan Your Touchpoints.':(4-done)+' to go')+'</span></div><div class="kit19-g">'+essentials+'</div>'+
      (cx18().cases.filter(k=>k.client).length<3?'<p class="kit19-tip">'+ico('trophy')+' Case studies in your <button class="link" onclick="go(\'agency\',\'cases\')">agency profile</button> show up here automatically.</p>':'')+
      '<div class="kit19-h"><h3>Nice to have</h3><span>Not needed to launch</span></div><div class="kit19-g opt">'+opts+'</div>'+
      (pend.length?'<div class="kit19-h"><h3>Suggested by Gus</h3><span>Tick the ones you want</span><button class="btn btn-ghost btn-sm" onclick="bankOkAll18()">'+ico('check')+'Use them all</button></div><div class="kit19-g opt">'+pend.map((it,j)=>'<label class="kt19 pend" style="--c:'+(CV_SLOT_C[it.slot]||'#868e96')+';--i:'+j+'"><span class="kt19-i">'+ico('sparkle')+'</span><small class="kt19-k">Gus’s idea</small><b>'+esc(it.t)+'</b><span class="kt19-a"><input type="checkbox" onchange="bankOk18(\''+esc(it.id)+'\',this.checked)"> Use this</span></label>').join('')+'</div>':'')+
      '<section class="gus19'+(c.gus19?' open':'')+'"><button class="gus19-h" onclick="curCamp().gus19=!curCamp().gus19;save();go(\'give\',null,true)">'+agentFace('give',40,{badge:false})+'<span class="grow"><b>No hero piece yet? Ask Gus.</b><small>Ideas built around '+esc(campSecs(c).map(k=>((L_SECTORS[k]||{}).label||k)).slice(0,2).join(' and ')||'your sector')+' and the problem you solve, each with a Claude prompt to make it in your branding.</small></span>'+ico('arrow','a')+'</button>'+
        (c.gus19?'<div class="gus19-b">'+cvStudio(c)+'</div>':'')+'</section>'+
      '<div class="kit19-cta">'+(ready?'<button class="btn btn-primary btn-lg" onclick="go(\'reach\')">Plan Your Touchpoints'+ico('arrow','a')+'</button>':'<span class="muted small">'+(4-done)+' essential'+(4-done===1?'':'s')+' to go. You can carry on and come back.</span><button class="btn btn-line" onclick="go(\'reach\')">Plan Your Touchpoints'+ico('arrow','a')+'</button>')+'</div>'+
    '</div>'};
VIEWS.give_after=function(){try{cvAfter&&cvAfter()}catch(e){}};
(function(){const G=PT_DEMO.filter(s=>s.view==='give');if(!G.length)return;const keep=G[0];Object.assign(keep,{sel:'.kit19',t:'Create Permissionless Assets: your campaign kit',b:'The minimum that works: one hero piece and three case studies. A link or a PDF on each tile is all Plato needs. Gus has ideas if you have nothing yet.'});
  for(let i=PT_DEMO.length-1;i>=0;i--)if(PT_DEMO[i].view==='give'&&PT_DEMO[i]!==keep)PT_DEMO.splice(i,1)})();
