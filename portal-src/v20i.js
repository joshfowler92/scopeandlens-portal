/* ═══════════ v20i: Plan Your Touchpoints, made simple ═══════════
   Three plain steps at the top (pick a plan, check each touchpoint, move on), one button that always says what to do next,
   and on every touchpoint: what you do, where it happens, when, and who sends it. */
const RC_WHERE20={linkedin:'On LinkedIn, from your own profile',email:'By email, from your work address',phone:'A phone call, only once they have replied',event:'At an event, in person or online',workshop:'A free workshop with your team',mail:'In the post, to their office',social:'A post on your own LinkedIn feed'};
const RC_AUTO20=['linkedin','email'];
function rcState20(c){const L=(c.reach&&c.reach.steps)||[];const done=L.filter(s=>s.ok19).length;const step=!L.length?1:done<L.length?2:3;return {L,done,step}}
function rcGo20(k){const c=curCamp();const st=rcState20(c);k=k||st.step;
  if(k===1){const e=$('.jc18');if(e){e.scrollIntoView({behavior:'smooth',block:'center'});e.classList.remove('rc20-flash');void e.offsetWidth;e.classList.add('rc20-flash')}return}
  if(k===2){if(JB19&&JB19.cur==='done')JB19.cur=null;go('reach',null,true);setTimeout(()=>{const e=$('.jb19-card,.wb22-card,.jb22-sum');if(e){e.scrollIntoView({behavior:'smooth',block:'start'});e.classList.remove('rc20-flash');void e.offsetWidth;e.classList.add('rc20-flash')}},80);return}
  go('launch')}
function rcGuide20(c){const {L,done,step}=rcState20(c);const W=(c.reach&&c.reach.weeks)||12;const own=typeof jMode18==='function'&&jMode18(c)==='own';
  const S3=[
    [1,'Pick a plan','Use Priya’s plan, which suits most agencies, or build your own week by week.',L.length?(own?'Building your own':'Using Priya’s plan')+' · '+L.length+' touchpoints over '+W+' weeks':'Not picked yet'],
    [2,'Check each touchpoint','Open each one, read what Priya wrote, change any words you like, then press Confirm.',L.length?done+' of '+L.length+' confirmed':'After step 1'],
    [3,'Move on','When every touchpoint is confirmed, go to Speak With Prospects to launch.',step===3?'Ready':'After step 2']];
  const btn=step===1?'Pick a plan':step===2?(done?'Confirm the next touchpoint':'Start checking touchpoints'):'Go to Speak With Prospects';
  return '<section class="rc20"><div class="rc20-h">'+agentFace('reach',46,{badge:false})+'<div class="grow"><b>How this page works</b><p>A <em>touchpoint</em> is one time you reach out: a LinkedIn connect, an email, something useful in the post, an invite. Priya spreads them over a few weeks, so people get to know you before you ever ask for a meeting. You only need to do three things.</p></div></div>'+
    '<ol class="rc20-s">'+S3.map(([n,t,d,st])=>'<li class="'+(n<step?'dn':n===step?'on':'')+'"><span class="rc20-n">'+(n<step?ico('check'):n)+'</span><div><b>'+t+'</b><p>'+d+'</p><small>'+esc(st)+'</small></div></li>').join('')+'</ol>'+
    '<div class="rc20-f"><button class="btn btn-primary" onclick="rcGo20()">'+ico('arrow','a')+btn+'</button>'+
    '<details class="rc20-g"><summary>What do these words mean?</summary><dl><dt>Touchpoint</dt><dd>One message, gift, call or invite to one person.</dd><dt>Week 1, week 2…</dt><dd>Weeks after you launch. Week 1 is the week you press launch.</dd><dt>Sequence</dt><dd>All your touchpoints in order, shown on the right.</dd><dt>Confirm</dt><dd>You have read it and you are happy. You can still change it later.</dd><dt>Plato sends it</dt><dd>LinkedIn and email go out for you after you approve them. Everything else, Plato reminds you to do on the day.</dd></dl></details></div></section>'}
function rcWww20(c,s){if(!s)return '';const W=(c.reach&&c.reach.weeks)||12;const auto=RC_AUTO20.includes(s.ch)&&!s.task;
  return '<div class="rc20-w"><div><small>'+ico('target')+'What you do</small><b>'+esc(s.t)+'</b></div><div><small>'+ico('pin')+'Where</small><b>'+esc(RC_WHERE20[s.ch]||'Your choice')+'</b></div>'+
    '<div><small>'+ico('calendar')+'When</small><b>Week '+s.w+' of '+W+(s.w===1?', the week you launch':'')+'</b></div><div><small>'+ico(auto?'send':'user')+'Who does it</small><b>'+(auto?'Plato sends it for you, after you approve it':'You do this one. Plato reminds you on the day')+'</b></div></div>'}
(function(){const f=jbHTML19;jbHTML19=function(c){let h=f.apply(this,arguments);try{const cur=jbCur19(c);if(cur)h=h.replace(/(<input class="jb19-ti"[^>]*>)/,'$1'+rcWww20(c,cur));
  h=h.replace(/(<button class="btn btn-primary" onclick="jbVerify19\([^)]*\)">)([\s\S]*?)(<\/button>)/,'$1'+ico('check')+'Confirm this touchpoint$3')}catch(e){}return h}})();
(function(){const f=VIEWS.reach;VIEWS.reach=function(){let h=String(f.apply(this,arguments));const c=curCamp();if(!c||!c.reach)return h;try{const g=rcGuide20(c);
  const i=h.search(/<section class="jc18/);if(i>-1)return h.slice(0,i)+g+h.slice(i);const j=h.search(/<section class="(jb19|pl18)/);if(j>-1)return h.slice(0,j)+g+h.slice(j);return h+g}catch(e){return h}}})();
