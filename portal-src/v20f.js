/* ═══════════ v20f: revenue, a nudge when the profile changes, and seniority for decision makers ═══════════ */

/* ── 1. brand revenue: chosen in the agency profile, carried into Find Your Prospects, changeable per campaign ── */
const REV20=[['r1','Under £10m'],['r2','£10m to £50m'],['r3','£50m to £250m'],['r4','£250m to £1bn'],['r5','Over £1bn']];
const REV_EST20={S:['r1','r2'],M:['r2','r3'],L:['r3','r4','r5']};
function revProf20(){const P=(S&&S.setup&&S.setup.profile)||{};return Array.isArray(P.rev20)?P.rev20.filter(k=>/^r[1-5]$/.test(k)):[]}
function revOn20(c){c=c||curCamp();const L=c&&Array.isArray(c.rev20)?c.rev20:revProf20();return L.length&&L.length<5?L:null}
function revOf20(p){if(!p)return '';if(p.rev20)return p.rev20;const k=norm(p.name);const R=(S&&S.rev20)||{};if(R[k])return R[k];
  const f=(S.foundPros||[]).find(x=>x.rev&&norm(x.name)===k);return f?f.rev:''}
function revOk20(p){const on=revOn20();if(!on)return true;try{if(AG20&&AG20.on)return true}catch(e){}const r=revOf20(p);if(r)return on.includes(r);return (REV_EST20[p.size]||[]).some(k=>on.includes(k))}
function revLabel20(k){return (REV20.find(x=>x[0]===k)||[k,''])[1]}
(function(){const f=okGeo19;okGeo19=function(p){if(!revOk20(p))return false;return f.apply(this,arguments)}})();
function revSet20(k){const c=curCamp();if(!c)return;let L=(Array.isArray(c.rev20)?c.rev20:revProf20()).slice();if(k==='')L=[];else L=L.includes(k)?L.filter(x=>x!==k):L.concat(k);c.rev20=L;PK19.lim=0;save();revFetch20();go('prospects','brands',true)}
function revReset20(){const c=curCamp();if(c){delete c.rev20;save()}go('prospects','brands',true)}
(function(){const f=marketsRow19;marketsRow19=function(c){let h=f.apply(this,arguments);if(!h)return h;try{if(AG20&&AG20.on)return h}catch(e){}
  const on=revOn20(c)||[];const own=c&&Array.isArray(c.rev20);const prof=revProf20();
  const row='<div class="mk19-r"><span class="mk19-l">'+ico('chart')+'Revenue</span><div class="mk19-c"><button class="'+(!on.length?'on':'')+'" onclick="revSet20(\'\')">Any revenue</button>'+REV20.map(([k,l])=>'<button class="'+(on.includes(k)?'on':'')+'" onclick="revSet20(\''+k+'\')">'+(on.includes(k)?'✓ ':'')+esc(l)+'</button>').join('')+
    (own&&JSON.stringify(c.rev20)!==JSON.stringify(prof)?'<button class="mk20-pi" onclick="revReset20()">Use my agency profile</button>':(prof.length?'<span class="muted small" style="align-self:center">From your agency profile</span>':''))+'</div></div>';
  const i=h.lastIndexOf('</div>');return h.slice(0,i)+row+h.slice(i)}})();
/* Nora fills in revenue for brands that do not have it yet, from what is publicly reported */
let REVQ20=false;
async function revFetch20(){if(REVQ20||!revOn20()||!(typeof isLive==='function'&&isLive())||DEMO_MODE)return;REVQ20=true;S.rev20=S.rev20||{};
  try{const c=curCamp();const secs=campSecs(c);let L=PROSPECTS.filter(p=>secs.includes(p.sector)&&!isAgency18(p)&&!revOf20(p)&&!(S.rev20[norm(p.name)]===''));
    for(let i=0;i<L.length&&i<240;i+=30){const B=L.slice(i,i+30);const j=await api('discover',{method:'POST',body:{revenue:B.map(p=>({name:p.name,domain:domainOf(p)}))}});
      const got=new Map((j.revenue||[]).map(r=>[norm(r.name),r.rev]));B.forEach(p=>{S.rev20[norm(p.name)]=got.get(norm(p.name))||''});save();
      if(VIEW==='prospects'&&VIEW_ARG!=='people'&&!document.activeElement.closest('#pk19L'))go('prospects','brands',true)}}catch(e){}REVQ20=false}
setTimeout(()=>{try{revFetch20()}catch(e){}},4000);
/* new brands Nora finds come with their revenue, and the search keeps to the bands chosen */
(function(){const f=api;api=async function(path,opts){const b=opts&&opts.body;
  if(path==='discover'&&b&&Array.isArray(b.sectors)&&!b.classify&&!b.revenue){const on=revOn20();if(on)opts=Object.assign({},opts,{body:Object.assign({},b,{rev:on})})}
  const j=await f.call(this,path,opts);
  try{if(path==='discover'&&j){S.rev20=S.rev20||{};(j.companies||[]).forEach(co=>{if(co.rev)S.rev20[norm(co.name)]=co.rev});(j.classified||[]).forEach(r=>{if(r.rev)S.rev20[norm(r.name)]=r.rev})}}catch(e){}
  return j}})();

/* ── 2. the profile changed since Nora last looked: suggest finding more ── */
function profSig20(){const P=(S&&S.setup&&S.setup.profile)||{};return String(hsh(JSON.stringify([P.sectors,P.csizes,P.csize,P.region,P.roles,P.problems,P.piRegions,P.rev20,P.sizes,P.types,P.ideal20,S.setup.agencyInfo&&S.setup.agencyInfo.services])))}
(function(){const f=findNow;findNow=async function(){const c=curCamp();if(c){c.profSig20=profSig20();try{save()}catch(e){}}return f.apply(this,arguments)}})();
function profNudge20(c){if(!c)return '';const sig=profSig20();if(!c.profSig20){c.profSig20=sig;return ''}if(c.profSig20===sig||campStepState(c,'prospects')===2||c.profNudgeOff20===sig)return '';
  return '<div class="pf20-n">'+agentFace('prospects',34,{badge:false})+'<span class="grow"><b>Your agency profile has changed since Nora last looked.</b> Find more prospects so the list matches what you want now.</span><button class="btn btn-primary btn-sm" onclick="findNow()">'+ico('radar')+'Find more prospects</button><button class="icon-btn" aria-label="Dismiss" onclick="const c=curCamp();if(c){c.profNudgeOff20=profSig20();save()}this.parentNode.remove()">'+ico('x')+'</button></div>'}
(function(){const f=brands18;brands18=function(c){return profNudge20(c)+f.apply(this,arguments)}})();

/* ── 3. seniority: Nora looks for the roles you name, plus the same jobs at the levels you choose ── */
const SEN20=[['c','C-suite and founders'],['vp','VP'],['dir','Director'],['head','Head of'],['mgr','Manager'],['snr','Senior specialist']];
const SEN_DEF20=['dir','head'];
function senOf20(c){c=c||curCamp();return c&&Array.isArray(c.dmSen20)?c.dmSen20:SEN_DEF20}
function broadOf20(c){c=c||curCamp();return !(c&&c.dmBroad20===false)}
const ACR20={CMO:'Marketing',CBO:'Brand',CCO:'Communications',CDO:'Digital',CGO:'Growth',CRO:'Revenue',CXO:'Customer Experience',CEO:'',COO:'Operations',CFO:'Finance',CTO:'Technology',MD:''};
function fnOf20(t){let s=String(t||'').trim();if(ACR20[s.toUpperCase()]!=null)return ACR20[s.toUpperCase()];
  s=s.replace(/\b(chief|officer|head of|head|director of|director|vice president of|vice president|vp of|vp|svp|evp|manager|senior|lead|global|group|uk|emea|interim|deputy|assistant|associate|executive|of|and)\b/gi,' ').replace(/[,&/]+/g,' ').replace(/\s+/g,' ').trim();
  return s.length>=3?s.replace(/\b\w/g,m=>m.toUpperCase()):''}
function expandTitles20(T,sen,broad){const out=[];const add=t=>{t=String(t||'').trim();if(t&&!out.some(x=>x.toLowerCase()===t.toLowerCase()))out.push(t)};T.forEach(add);if(!broad)return out.slice(0,24);
  const F=[...new Set(T.map(fnOf20).filter(Boolean))].slice(0,5);
  F.forEach(f=>{if(sen.includes('c')){if(f==='Marketing')add('CMO');add('Chief '+f+' Officer')}if(sen.includes('vp'))add('VP '+f);if(sen.includes('dir')){add(f+' Director');add('Director of '+f)}if(sen.includes('head'))add('Head of '+f);if(sen.includes('mgr'))add(f+' Manager');if(sen.includes('snr')){add('Senior '+f+' Manager');add(f+' Lead')}});
  if(sen.includes('c')){add('Founder');add('CEO');add('Managing Director')}
  return out.slice(0,24)}
function senPreview20(c){const T=roleTitles21();const all=expandTitles20(T,senOf20(c),broadOf20(c));return all.filter(t=>!T.some(x=>x.toLowerCase()===t.toLowerCase()))}
function senHtml20(c){const on=senOf20(c);const broad=broadOf20(c);const extra=senPreview20(c);
  return '<div class="sen20" id="sen20"><div class="sen20-h"><b>Give Nora some leeway</b><label><input type="checkbox"'+(broad?' checked':'')+' onchange="senBroad20(this.checked)"> Also look for the same jobs at these levels</label></div>'+
    '<div class="sen20-c">'+SEN20.map(([k,l])=>'<button type="button" class="chip'+(on.includes(k)?' on':'')+'"'+(broad?'':' disabled')+' onclick="senToggle20(\''+k+'\')">'+(on.includes(k)?'✓ ':'')+esc(l)+'</button>').join('')+'</div>'+
    (broad&&extra.length?'<p class="small muted sen20-p">Nora will also search for '+esc(extra.slice(0,8).join(', '))+(extra.length>8?' and '+(extra.length-8)+' more':'')+'.</p>':'')+'</div>'}
function senRepaint20(){const el=$('#rt21C');if(el)el.outerHTML=dmTitlesHtml21(curCamp())}
function senToggle20(k){const c=curCamp();if(!c)return;const L=senOf20(c).slice();c.dmSen20=L.includes(k)?L.filter(x=>x!==k):L.concat(k);save();senRepaint20()}
function senBroad20(v){const c=curCamp();if(!c)return;c.dmBroad20=!!v;save();senRepaint20()}
(function(){const f=dmTitlesHtml21;dmTitlesHtml21=function(c){const h=f.apply(this,arguments);try{const i=h.lastIndexOf('</div>');return h.slice(0,i)+senHtml20(c||curCamp())+h.slice(i)}catch(e){return h}}})();
(function(){const f=ampCall;ampCall=function(action,payload){if(action==='find-people'&&payload&&Array.isArray(payload.titles)){const c=curCamp();
    const T=expandTitles20(payload.titles,senOf20(c),broadOf20(c));const args=[...arguments];args[1]=Object.assign({},payload,{titles:T,seniority:broadOf20(c)?senOf20(c):[],exactTitles:payload.titles});return f.apply(this,args)}
  return f.apply(this,arguments)}})();
/* results: someone at a chosen level in a matching job counts as a match too */
(function(){if(typeof roleHit21!=='function')return;const f=roleHit21;roleHit21=function(role){const r=f.apply(this,arguments);if(r)return r;try{const c=curCamp();if(!broadOf20(c))return r;const T=expandTitles20(roleTitles21(),senOf20(c),true);
  const s=String(role||'').toLowerCase();const hit=T.find(t=>s.includes(t.toLowerCase()));return hit||r}catch(e){return r}}})();
