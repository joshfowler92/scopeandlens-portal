/* ═══════════ v20q: honest search counts, roles shown, better news, menu tidy, Easier Sales style ═══════════ */

/* ── LinkedIn searches, counted the way Easier Sales counts them ── */
let AMPU20=null;
async function ampUse20(){try{const j=await api('amplify');if(j&&j.usage)AMPU20=j.usage}catch(e){}return AMPU20}
ampCall=(function(f){return async function(action){try{const r=await f.apply(this,arguments);if(r&&r.usage){AMPU20=r.usage;try{dmUseSync20()}catch(e){}}return r}
  catch(e){const m=String((e&&e.message)||'');if(action==='find-people'&&/searches|starts again|seconds between/i.test(m)){await ampUse20();try{dmUseSync20()}catch(x){}}throw e}}})(ampCall);
function dmUseSync20(){if(!AMPU20)return;S.dmSearch18={date:today(),n:Math.min(DM_DAY18,Math.round((AMPU20.today||0)*DM_DAY18/(AMPU20.dayCap||30)))};save()}
dmUse18=function(){if(AMPU20&&AMPU20.full)return 999;return 0};
function dmLeftTxt20(){const u=AMPU20;if(!u)return 'LinkedIn searches are paced: about 8 an hour and 30 a day, shared with your Easier Sales account';
  if(u.full)return 'Today’s 30 LinkedIn searches are used. Searching starts again at midnight';
  const left=Math.max(0,(u.dayCap||30)-(u.today||0));return left+' of '+(u.dayCap||30)+' LinkedIn searches left today'+(u.hour>=(u.hourCap||8)?', next one in under an hour':'')+'. Searches made in Easier Sales count too'}
dmCard=(function(f){return function(a){return String(f.apply(this,arguments)).replace(/<small class="dm22-left">[\s\S]*?<\/small>/,'<small class="dm22-left">'+ico('linkedin')+esc(dmLeftTxt20())+'</small>')}})(dmCard);
dmMeter18=function(){if(!ampOn())return '';const u=AMPU20||{today:0,dayCap:30};const n=u.full?30:(u.today||0);const pct=Math.min(100,n/(u.dayCap||30)*100);
  return '<div class="dmm18'+(u.full?' out':'')+'"><div class="dmm18-t">'+ico('search')+'<b>LinkedIn searches today</b><span>'+n+' of '+(u.dayCap||30)+'</span></div><div class="dmm18-b"><i style="width:'+pct+'%"></i></div><small>'+esc(dmLeftTxt20())+'.</small></div>'};
noLinkedIn18=(function(f){return function(msg){if(/searches|starts again|seconds between/i.test(String(msg))){const u=AMPU20;
  modal('<h2>'+(u&&u.full||/today'?s \d+ searches|midnight/i.test(msg)?'Today’s LinkedIn searches are used':'A short pause between searches')+'</h2><p class="sub">'+esc(msg)+'</p><p class="sub">Easier Sales paces searches on your LinkedIn account, about 8 an hour and 30 a day, so LinkedIn never sees a rush. Searches made in Easier Sales itself count towards the same 30. Plato only uses a search when you ask it to find people.</p><div class="modal-foot"><button class="btn btn-primary" onclick="closeOverlays()">Got it</button></div>');return}return f.apply(this,arguments)}})(noLinkedIn18);
/* don't spend a search on a brand you searched today, unless you mean to */
findDM=(function(f){return async function(aid){const a=accountById(aid);if(a&&ampOn()&&a.dmLast20&&Date.now()-a.dmLast20<12*36e5&&!FDM_OK20[aid]){const u=AMPU20;
  modal('<h2>Search '+esc(a.name)+' again?</h2><p class="sub">You searched '+esc(a.name)+' '+Math.max(1,Math.round((Date.now()-a.dmLast20)/6e4))+' minutes ago. Another search uses 1 of your '+(u?Math.max(0,(u.dayCap||30)-(u.today||0)):'30')+' LinkedIn searches left today and may find the same people.</p><div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Not now</button><button class="btn btn-primary" onclick="FDM_OK20[\''+aid+'\']=1;closeOverlays();findDM(\''+aid+'\')">Search again</button></div>');return}
  delete FDM_OK20[aid];const r=await f.apply(this,arguments);if(a&&ampOn())a.dmLast20=Date.now();save();return r}})(findDM);
const FDM_OK20={};
setTimeout(()=>{try{if(isLive()&&!DEMO_MODE)ampUse20().then(()=>{dmUseSync20();if(['prospects'].includes(VIEW))go(VIEW,VIEW_ARG,true)})}catch(e){}},2500);
/* the second, wider search costs another LinkedIn search, so only run it on request; people data (Apollo) still tops up for free */
ampFindPeople=(function(){let base=ampFindPeople;return base})();

/* ── roles: take the title from wherever Easier Sales puts it ── */
function roleOf20(p){if(!p)return '';const pos=(Array.isArray(p.positions)&&p.positions[0])||p.currentPosition||p.position||{};
  return p.title||p.jobTitle||p.job_title||p.currentTitle||p.occupation||(typeof pos==='string'?pos:pos.title)||p.headline||''}
ampCall=(function(f){return async function(action){const r=await f.apply(this,arguments);if(action==='find-people'&&r&&Array.isArray(r.people))r.people.forEach(p=>{if(!p.title)p.title=roleOf20(p)});return r}})(ampCall);
/* people already found without a role: show their headline, if we have it */
(function(){try{Object.values(S.live.people||{}).forEach(L=>(L.items||[]).forEach(p=>{if(!p.role&&(p.headline||p.title))p.role=p.title||p.headline}))}catch(e){}})();

/* ── news: ask for agency-relevant stories, and refresh anything cached before dates were checked ── */
api=(function(f){return function(path,opts){if(/^news\?company=/.test(path)){try{const svc=(wantProf().discs||[]).map(k=>(DISC[k]||{}).l).filter(Boolean).slice(0,8).join(', ');path+='&v=21&svc='+encodeURIComponent(svc)+'&ag='+encodeURIComponent(S.setup.agency||'')}catch(e){}}return f.call(this,path,opts)}})(api);
(function(){try{const N=S.live&&S.live.news;if(N&&S.news21v!==1){Object.keys(N).forEach(k=>{const it=N[k]&&N[k].items||[];delete N[k]});S.news21v=1;save()}}catch(e){}})();

/* ── the menu: New campaign sits with Campaigns, and Speak To Prospects in the brand style ── */
navHTML=(function(f){return function(){let h=String(f.apply(this,arguments));const btn='<button class="sd-newc" id="sdNewC" onclick="newCampaignFlow()" data-tour="newcamp">'+ico('plus')+'<span>New campaign</span></button>';
  if(h.indexOf('<div class="sd18-camp">')>-1)h=h.replace('<div class="sd18-camp">','<div class="sd18-camp">'+btn);else h=h.replace(/(<button class="sd-i[^"]*"[^>]*data-nav="camps"[\s\S]*?<\/button>)/,'$1'+btn);return h}})(navHTML);

/* ── messages in the Easier Sales style: short, specific, one idea, one easy question ── */
function esNews20(n){if(!n||!n.title)return '';let t=String(n.title).replace(/\s+[-|–]\s+[^-|–]+$/,'').trim();if(t.length>90)t=t.slice(0,87).replace(/\s+\S*$/,'')+'…';return t}
function esSay20(t){return String(t||'').replace(/\s+/g,' ').replace(/\.\s*$/,'').trim()}
composeMsg=(function(f){return function(s,a,p,c,o){const P=purposeOf(s);const ch=s&&s.ch;
  if(!['give','follow','proof','checkin','idea'].includes(P)||!(ch==='email'||ch==='linkedin'))return esClean20(f.apply(this,arguments));
  o=Object.assign({},S.compose,o||{});const li=ch==='linkedin';const first=(p&&p.name||'').split(' ')[0]||'there';const brand=a.name||'[brand]';
  const seed=(o.seed||0)+hsh((a.name||'')+(p&&p.name||'')+(s&&s.id||''));const pick=arr=>arr[seed%arr.length];
  const tool=(s&&s.w>=6&&c.assets[1]?toolById(c.assets[1]):toolById(c.assets[0]))||toolsFor()[0];const asset=tool.lib?'our '+tool.n:tool.n.replace(/^The /,'the ');
  const prob=esSay20(PROB().short);const sector=secLabel(a.sk||S.setup.profile.sectors[0]||'retail').toLowerCase();const role=(p&&p.role)||'';const me=(S.setup.you||'').split(' ')[0];
  const nt=o.inc.includes('news')?esNews20(a.news):'';const cs=o.inc.includes('case')?caseFor(a):null;const fs=(t,n)=>esSay20(String(t||'').split(/(?<=[.!?])\s/).slice(0,n||1).join(' ').slice(0,200));const what=tool.what?fs(tool.what,2).replace(/\bfrom them\b/g,'from you').replace(/\btheir\b/g,'your').replace(/\bthey\b/g,'you').replace(/\bthem\b/g,'you'):(tool.val&&!/^[\w ]+(,[\w ]+){2,}$/.test(tool.val)?fs(tool.val):'');const opener=tool.opener?fs(tool.opener,2):'';
  const L=[];
  /* 1. why them, why now: a real fact if we have one */
  if(nt)L.push(pick(['Saw the news: '+nt+'.','Read about '+brand+' this week: '+nt+'.']));
  else L.push(pick(['Most '+sector+' teams I speak to are wrestling with '+prob+' right now.','Noticed '+brand+' is in a similar spot to a few '+sector+' brands we work with: '+prob+'.']));
  /* 2. the point of this touch */
  if(P==='give'){if(opener&&!nt)L[0]=opener.replace(/\byour\b/g,'your')+'.';L.push(pick(['We put it together as '+asset+' for '+brand+'.','So we made '+asset+' for '+brand+'.'])+(what?' '+what.charAt(0).toUpperCase()+what.slice(1)+'.':''))}
  if(P==='follow')L.push('Following up on '+asset+'. The part most relevant to '+brand+' is [the one line that matters to them].');
  if(P==='proof')L.push(cs?'Thought this might be useful: '+esSay20(cs.result)+'.':'Thought a recent result might be useful: [a result you are proud of].');
  if(P==='checkin')L.push(pick(['How is the quarter shaping up at '+brand+'?','Curious how things are going at '+brand+' this quarter.']));
  if(P==='idea')L.push('I have one idea for '+brand+' next year that I think is worth a look.');
  /* 3. a little proof, only if it is real */
  if(cs&&P!=='proof'&&o.len!=='short')L.push('We did something similar for '+esSay20(cs.client||'a '+sector+' brand')+': '+esSay20(cs.result).replace(/^./,x=>x.toLowerCase())+'.');
  /* 4. one easy question */
  const ask=o.cta==='none'?'No need to reply, it is yours either way.':o.cta==='call'?'Worth 15 minutes next week?':o.cta==='chat'?'Worth a quick chat?':{give:'Shall I send it over?',follow:'Useful?',proof:'Relevant to what you are working on?',checkin:'Anything I can help with?',idea:'Worth a look?'}[P];
  L.push(ask);
  const greet=o.tone==='formal'?(li?'Hello ':'Dear ')+first+',':'Hi '+first+',';
  let body=greet+'\n\n'+(li?L.join(' '):L.join('\n\n'));if(o.sign!=='none'&&!li)body+='\n\n'+(o.sign||'Cheers')+(me?',\n'+me:'');else if(li&&me)body+='\n\n'+me;
  const subj={give:pick([tool.n.replace(/^The /,'')+' for '+brand,'For '+brand]),follow:'Re: '+tool.n.replace(/^The /,''),proof:'A result you might like',checkin:'Quick one',idea:'An idea for '+brand}[P];
  return {subject:subj,body:body.replace(/ {2,}/g,' ').replace(/\.\./g,'.').trim()}}})(composeMsg);
function esClean20(m){if(!m||!m.body)return m;m.body=String(m.body).replace(/\n*Yours to keep, whatever happens next\.?/g,'').replace(/If it helps, ([A-Z])/g,(x,y)=>y).replace(/ {2,}/g,' ');return m}
(function(){try{if(S.live&&S.live.moves&&S.moves21v!==1){delete S.live.moves;S.moves21v=1;save()}}catch(e){}})();
api=(function(f){return function(path,opts){if(path==='news?feed=moves')path+='&v=21';return f.call(this,path,opts)}})(api);
