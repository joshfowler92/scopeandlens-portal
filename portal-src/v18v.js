/* ═══════════ v18v: the agency profile, streamlined ═══════════
   Start here is three best-practice ticks: your website, at least one deck or PDF, and LinkedIn and email connected.
   One button scans everything, and you watch it happen. Files live in one place and can be deleted. Case studies get
   their own step. Up to ten roles, grouped by seniority, or typed. The character's traits are the way round the profile,
   each one filling in with your colour. */

/* ── the steps ── */
AG18.splice(AG18.findIndex(t=>t[0]==='value')+1,0,['cases','Case studies','trophy']);
(function(){const v=AG18.find(t=>t[0]==='voice');if(v)v[1]='Your voice'})();
(function(){const f=ag18Done;ag18Done=function(k){if(k==='cases')return cx18().cases.some(c=>c.client&&(c.result||c.url));return f(k)}})();

/* ── roles: more of them, by seniority, and your own ── */
Object.assign(L_ROLES,{
  md:{label:'Managing Director',cares:'growth they can explain to the board',sen:'c'},
  cco:{label:'Chief Customer or Commercial Officer',cares:'revenue and loyalty that compound',sen:'c'},
  cdo:{label:'Chief Digital Officer',cares:'digital that pays its way',sen:'c'},
  branddir:{label:'Brand Director',cares:'a brand that holds its price and its people',sen:'d'},
  cx:{label:'Head of CX or Customer',cares:'customers who stay and say so',sen:'d'},
  content:{label:'Head of Content or Social',cares:'content people choose to watch',sen:'d'},
  crm:{label:'Head of CRM or Loyalty',cares:'the second and third purchase',sen:'d'},
  media:{label:'Head of Media',cares:'every pound of media working harder',sen:'d'},
  product:{label:'Head of Product',cares:'products people actually adopt',sen:'d'},
  partner:{label:'Head of Partnerships or Sponsorship',cares:'partnerships that earn their fee',sen:'d'},
  fundraising:{label:'Director of Fundraising',cares:'supporters who give again',sen:'d'},
  social:{label:'Social Media Manager',cares:'content that lands without a fight',sen:'m'},
  events:{label:'Events or Experiential Manager',cares:'events people remember and talk about',sen:'m'},
  campaign:{label:'Campaign Manager',cares:'campaigns that ship on time and work',sen:'m'}});
Object.assign(L_ROLES.founder,{sen:'c'});Object.assign(L_ROLES.cmo,{sen:'c'});['growth','ecom','comms','insight'].forEach(k=>L_ROLES[k].sen='d');['brand','procure'].forEach(k=>L_ROLES[k].sen='m');
Object.assign(ROLE_N,{md:['managing director','managing directors'],cco:['chief customer officer','chief customer officers'],cdo:['chief digital officer','chief digital officers'],branddir:['brand director','brand directors'],cx:['head of CX','heads of CX'],content:['head of content','heads of content'],crm:['head of CRM','heads of CRM'],media:['head of media','heads of media'],product:['head of product','heads of product'],partner:['head of partnerships','heads of partnerships'],fundraising:['director of fundraising','directors of fundraising'],social:['social media manager','social media managers'],events:['events manager','events managers'],campaign:['campaign manager','campaign managers']});
const ROLE_SEN18=[['c','C-suite and founders'],['d','Directors and heads of'],['m','Managers and leads'],['x','Your own']];
function regRoles18(){try{(S.setup.profile.customRoles||[]).forEach(r=>{if(!L_ROLES[r.k])L_ROLES[r.k]={label:r.label,cares:'what moves the needle in their role',sen:'x'};if(!ROLE_N[r.k])ROLE_N[r.k]=[r.label.toLowerCase(),r.label.toLowerCase()+'s']})}catch(e){}}
(function(){const g=go;go=function(){regRoles18();return g.apply(this,arguments)}})();
function roleAdd18(){const i=$('#roleT');const v=(i&&i.value||'').trim().replace(/\s+/g,' ');if(!v)return;const P=wantProf();if((P.roles||[]).length>=10){toast('That is ten. Remove one to add another.');return}
  const k='x_'+v.toLowerCase().replace(/[^a-z0-9]+/g,'_').slice(0,30);P.customRoles=(P.customRoles||[]).filter(r=>r.k!==k).concat({k,label:v});regRoles18();if(!P.roles.includes(k))P.roles.push(k);save();syncSoon&&syncSoon();go('agency','want',true);setTimeout(()=>{const n=$('#roleT');n&&n.focus()},50)}
function roleRm18(k){const P=wantProf();P.roles=P.roles.filter(x=>x!==k);P.customRoles=(P.customRoles||[]).filter(r=>r.k!==k);save();go('agency','want',true)}
const PI_REG18=[['uk','UK'],['na','North America'],['eu','Europe']];
function piReg18(k){const P=wantProf();P.piRegions=P.piRegions||['uk'];P.piRegions=P.piRegions.includes(k)?P.piRegions.filter(x=>x!==k):P.piRegions.concat(k);if(!P.piRegions.length)P.piRegions=['uk'];save();go('agency','want',true)}
wantForm=function(){const P=wantProf();regRoles18();
  const q=(n,ic,t,inner,wide)=>'<div class="qcard'+(wide?' wide':'')+'"><div class="qh"><span class="gi">'+ico(ic)+'<i>'+n+'</i></span><b>'+t+'</b></div>'+inner+'</div>';
  const ch=(key,opts,max)=>'<div class="chips">'+opts.map(([k,l])=>{const on=max?(P[key]||[]).includes(k):P[key]===k;return '<button class="chip'+(on?' on':'')+'" onclick="wantPick(\''+key+'\',\''+k+'\','+(max||0)+')">'+(max?'<span class="ck">'+(on?'✓':'')+'</span>':'')+esc(l)+'</button>'}).join('')+'</div>';
  const probs='<div class="pgroups">'+Object.entries(L_PROB_GROUPS).map(([g,gl])=>'<div class="pgrp"><small>'+esc(gl)+'</small><div class="chips">'+Object.entries(L_PROBLEMS).filter(([k,v])=>v.g===g).map(([k,v])=>{const o=P.problems.includes(k);return '<button class="chip'+(o?' on':'')+'" onclick="wantPick(\'problems\',\''+k+'\',5)"><span class="ck">'+(o?(P.problems.indexOf(k)+1):'')+'</span>'+esc(v.label)+'</button>'}).join('')+'</div></div>').join('')+'</div>';
  const roles='<div class="pgroups">'+ROLE_SEN18.map(([s,sl])=>{const R=Object.entries(L_ROLES).filter(([k,v])=>(v.sen||'m')===s);if(!R.length&&s!=='x')return '';
      return '<div class="pgrp"><small>'+sl+'</small><div class="chips">'+R.map(([k,v])=>{const o=P.roles.includes(k);return '<button class="chip'+(o?' on':'')+'" onclick="wantPick(\'roles\',\''+k+'\',10)"><span class="ck">'+(o?'✓':'')+'</span>'+esc(v.label)+'</button>'+(s==='x'?'<button class="chip-x" aria-label="Remove '+esc(v.label)+'" onclick="roleRm18(\''+k+'\')">'+ico('x')+'</button>':'')}).join('')+
        (s==='x'?'<span class="role18-add"><input class="inp" id="roleT" placeholder="Type a role, e.g. Head of Membership" onkeydown="if(event.key===\'Enter\')roleAdd18()"><button class="btn btn-line btn-sm" onclick="roleAdd18()">'+ico('plus')+'Add</button></span>':'')+'</div></div>'}).join('')+'</div>';
  const pir=P.piRegions||['uk'];
  return '<div class="qgrid">'+
    q(1,'star','What do you do best? Up to three',ch('discs',Object.entries(DISC).map(([k,v])=>[k,v.l]),3),true)+
    q(2,'layers','Which sectors? Up to three, favourite first',ch('sectors',Object.entries(L_SECTORS).map(([k,v])=>[k,v.label]),3),true)+
    q(3,'grid','What size of client?',ch('csize',[['S','Challengers and scale ups'],['M','Established mid-size'],['L','Household names'],['auto','You decide']]))+
    q(4,'pin','Where?',ch('region',Object.entries(L_REGIONS).concat([['any','Anywhere in the UK']])))+
    q(5,'user','Who do you want to talk to? Up to ten <span class="muted">· '+P.roles.length+' chosen</span>',roles,true)+
    q(6,'bulb','Which problems do your prospects have that you solve? Up to five, biggest first',probs,true)+
    q(7,'eye','Which markets do you sell into?','<div class="chips">'+PI_REG18.filter(([k])=>typeof mkOK19!=='function'||mkOK19(k)).map(([k,l])=>'<button class="chip'+(pir.includes(k)?' on':'')+'" onclick="piReg18(\''+k+'\')"><span class="ck">'+(pir.includes(k)?'✓':'')+'</span>'+l+'</button>').join('')+'</div><p class="small muted" style="margin:8px 0 0">Plato only shows and counts brands in these markets. Pitch intelligence covers them too, where Scope &amp; Lens has the data.</p>',true)+'</div>'};

/* ── connected: LinkedIn and email, checked for real ── */
let CONN18_BUSY=false;
async function agConnect18(){const I=agInfo();if(!I.senderLi||!I.senderEmail){toast('Add the sender’s LinkedIn and email first');go('agency','who');setTimeout(()=>{const e=$(!I.senderLi?'#agSl':'#agSe');if(e){e.scrollIntoView({block:'center'});e.focus()}},150);return}
  CONN18_BUSY=true;go('agency','read',true);const st={at:today(),li:'',email:'ok',msg:''};
  try{if(DEMO_MODE||!(typeof isLive==='function'&&isLive())){await new Promise(r=>setTimeout(r,1600));st.li='ok';st.name=I.sender||''}
    else{AMP.checked=false;await ampCheck();if(!AMP.connected){st.li='off';st.msg='Amplify is not switched on for your workspace yet. It is part of Premium.'}
      else{try{const j=await ampCall('profile',{linkedin:I.senderLi});st.li='ok';st.name=(j&&j.profile&&j.profile.name)||''}catch(e){st.li='fail';st.msg=String(e.message||e).slice(0,220)}}}}
  finally{CONN18_BUSY=false}
  S.conn18=st;save();go('agency','read',true);toast(st.li==='ok'?'Connected. LinkedIn and email are ready to go.':'Not connected yet. See what Plato found.')}
const conn18Ok=()=>!!(S.conn18&&S.conn18.li==='ok'&&agInfo().senderEmail);

/* ── start here ── */
function agStart18(){const I=agInfo();const L=libState();const files=L.items.filter(x=>x.cat!=='site');const site=!!(I.website);const read=!!(I.siteRead||I.read18);const C=S.conn18||{};
  const step=(n,done,t,sub,inner)=>'<li class="sh19-i'+(done?' dn':'')+'"><span class="sh19-n">'+(done?ico('check'):n)+'</span><div class="grow"><b>'+t+'</b><small>'+sub+'</small>'+inner+'</div></li>';
  const fileList=files.length?'<ul class="sh19-f">'+files.map(x=>'<li>'+ico('file')+'<span class="grow">'+esc(x.name)+'</span><small>'+(x.words?x.words+' words':'')+'</small><button class="icon-btn" aria-label="Delete '+esc(x.name)+'" onclick="rmLib(\''+x.id+'\')">'+ico('trash')+'</button></li>').join('')+'</ul>':'';
  const conn=CONN18_BUSY?'<div class="sh19-c busy"><span class="sp18"></span>Checking with Amplify…</div>':
    '<div class="sh19-c"><div class="'+(C.li==='ok'?'ok':C.li?'bad':'')+'">'+ico('linkedin')+'<span><b>LinkedIn</b><small>'+(C.li==='ok'?'Connected'+(C.name?' as '+esc(C.name):''):C.li==='off'?'Not switched on':C.li==='fail'?'Not connected':(I.senderLi?esc(I.senderLi.replace(/^https?:\/\/(www\.)?/,'')):'Add the sender’s profile'))+'</small></span></div>'+
      '<div class="'+(C.li==='ok'&&I.senderEmail?'ok':'')+'">'+ico('mail')+'<span><b>Email</b><small>'+(I.senderEmail?esc(I.senderEmail):'Add the email outreach comes from')+'</small></span></div>'+
      '<button class="btn '+(C.li==='ok'?'btn-ghost':'btn-primary')+' btn-sm" onclick="agConnect18()">'+ico('link')+(C.li==='ok'?'Check again':'Connect and check')+'</button></div>'+(C.msg?'<p class="sh19-msg">'+esc(C.msg)+'</p>':'');
  return '<div class="ag18-hd"><h2>Start <span class="serif">here.</span></h2><p>Three things every agency does first. Five minutes, and everything after it gets sharper.</p></div>'+
    '<ol class="sh19">'+
      step(1,read||site,'Your website','Plato reads it for what you do, who for and how you sound.','<div class="ag18-row"><input class="inp" id="ag18U" value="'+esc(I.website||'')+'" placeholder="e.g. brightside.studio" onchange="setAg(\'website\',this.value.trim().replace(/^https?:\\/\\//,\'\').replace(/\\/$/,\'\'));agRefresh()"></div>')+
      step(2,files.length>0,'At least one deck or PDF about you','Your credentials, a recent pitch deck or a capabilities PDF.',dropZone('ag18Dz',true)+fileList)+
      step(3,conn18Ok(),'Connect LinkedIn and email','So Plato can find decision makers and send for you, with your say-so.',conn)+
    '</ol>'+
    '<div class="sh19-go"><button class="btn btn-primary btn-lg" onclick="agScan18()"'+(site||files.length?'':' disabled')+'>'+ico('sparkle')+'Scan everything and fill in my answers</button><small>'+(site&&files.length?'Reads your website and '+files.length+' file'+(files.length===1?'':'s')+'.':site?'Add a deck or PDF too for the best answers.':files.length?'Add your website too for the best answers.':'Add your website or a file to start.')+'</small></div>'}

/* ── the scan, done where you can see it ── */
function shotUrl18(site){return 'https://s.wordpress.com/mshots/v1/'+encodeURIComponent('https://'+site.replace(/^https?:\/\//,''))+'?w=1280&h=1600'}
function shotRetry18(img){const n=+(img.dataset.n||0);if(img.naturalHeight&&img.naturalHeight>400)return img.classList.add('ok');if(n>5){img.src='/api/cover?d='+encodeURIComponent(img.dataset.site);img.classList.add('ok');return}img.dataset.n=n+1;setTimeout(()=>{img.src=shotUrl18(img.dataset.site)+'&r='+Date.now()},2500)}
function agSnap18(){const I=agInfo(),O=S.setup.offer,P=wantProf();return{services:I.services,uvp:O.uvp,different:O.different,proof:O.proof,solution:O.solution,clients:I.clients,sectors:(P.sectors||[]).join(','),voice:I.voiceNote,team:I.team,method:I.method}}
const SNAP_L18={services:['The work you do','who'],uvp:['What you do best','value'],different:['Why you','value'],proof:['Proof that it works','value'],solution:['The first piece you offer','value'],clients:['Clients','value'],sectors:['Sectors','want'],voice:['How you sound','voice'],team:['Your team','who'],method:['How you work','value']};
async function agScan18(){const I=agInfo();const site=(($('#ag18U')||{}).value||I.website||'').trim().replace(/^https?:\/\//,'').replace(/\/$/,'');if(site)setAg('website',site);
  const files=libState().items.filter(x=>x.cat!=='site');if(!site&&!files.length){toast('Add your website or a file first');return}
  const before=agSnap18();const ov=document.createElement('div');ov.className='scn19';ov.id='scn19';
  const lines=f=>String(f.text||'').replace(/\s+/g,' ').split(/(?<=[.!?])\s+/).filter(s=>s.length>30).slice(0,9);
  ov.innerHTML='<div class="scn19-in"><div class="scn19-h"><span class="sp18"></span><b id="scanSay">Opening your website</b><button class="icon-btn" aria-label="Close" onclick="document.getElementById(\'scn19\').remove()">'+ico('x')+'</button></div>'+
    '<div class="scn19-g"><div class="scn19-src">'+
      (site?'<div class="scn19-web"><div class="bar"><i></i><i></i><i></i><span>'+esc(site)+'</span></div><div class="shot"><img data-site="'+esc(site)+'" src="'+shotUrl18(site)+'" alt="" onload="shotRetry18(this)" onerror="this.src=\'/api/cover?d='+encodeURIComponent(site)+'\'"><div class="beam"></div>'+
        ['Services','Clients','Results','About','Work'].map((t,i)=>'<em style="--i:'+i+';left:'+[8,52,14,58,30][i]+'%;top:'+[14,30,48,62,80][i]+'%">'+t+'</em>').join('')+'</div></div>':'')+
      files.slice(0,3).map((f,fi)=>'<div class="scn19-doc" style="--f:'+fi+'"><div class="dh">'+ico('file')+esc(f.name)+'</div><div class="dl">'+(lines(f).length?lines(f):['Reading your file','Pulling out your clients, results and what you do best']).map((s,i)=>'<p style="--i:'+i+'"><mark>'+esc(s.slice(0,150))+'</mark></p>').join('')+'</div></div>').join('')+
    '</div><div class="scn19-out"><small>What Plato found</small><ul id="scanFound"><li class="wait">Reading…</li></ul></div></div>'+
    '<div class="scn19-f"><button class="btn btn-primary" id="scanDone" disabled onclick="document.getElementById(\'scn19\').remove();go(\'agency\',\'who\')">Check my answers'+ico('arrow','a')+'</button></div></div>';
  document.body.appendChild(ov);requestAnimationFrame(()=>ov.classList.add('on'));
  const say=['Opening your website','Reading about you','Looking at your work','Reading your files','Finding your clients and results','Listening to how you write','Filling in your answers'];let si=0;const tk=setInterval(()=>{si=Math.min(say.length-1,si+1);const e=$('#scanSay');if(e)e.textContent=say[si]},1100);
  const t0=Date.now();
  try{if(!DEMO_MODE&&typeof isLive==='function'&&isLive()){if(site){try{await readWebsite(site,true)}catch(e){}}if(files.length){try{await digestLibrary(true)}catch(e){}}ag18Fill()}else agInfo().read18=today()}catch(e){}
  const wait=Math.max(0,7000-(Date.now()-t0));await new Promise(r=>setTimeout(r,wait));clearInterval(tk);
  const after=agSnap18();let found=Object.keys(SNAP_L18).filter(k=>after[k]&&after[k]!==before[k]).map(k=>[k,after[k]]);const fresh=found.length;
  if(!found.length)found=Object.keys(SNAP_L18).filter(k=>after[k]).map(k=>[k,after[k]]);
  const ul=$('#scanFound');if(ul){ul.innerHTML='';found.slice(0,9).forEach(([k,v],i)=>setTimeout(()=>{const li=document.createElement('li');const L=SNAP_L18[k];const val=k==='sectors'?String(v).split(',').map(x=>(L_SECTORS[x]||{}).label||x).join(', '):String(v);
    li.innerHTML='<span class="k">'+ico('check')+esc(L[0])+'</span><span class="v">'+esc(val.slice(0,140))+'</span>';ul.appendChild(li)},i*420))}
  setTimeout(()=>{const e=$('#scanSay');if(e)e.textContent=fresh?'Plato filled in '+fresh+' answer'+(fresh===1?'':'s')+'. Check them next.':'Done. Your answers are ready to check.';const sp=$('#scn19 .sp18');if(sp)sp.replaceWith(Object.assign(document.createElement('span'),{className:'ok18i',innerHTML:ico('check')}));const b=$('#scanDone');if(b)b.disabled=false},Math.min(9,found.length)*420+300);
  AG_SAVED=Date.now();save()}

/* ── case studies, on their own ── */
async function caseRead18(i){const X=cx18();const c=X.cases[i];if(!c||!c.url){toast('Add the link first');return}c.busy=1;go('agency','cases',true);
  try{if(DEMO_MODE||!(typeof isLive==='function'&&isLive())){await new Promise(r=>setTimeout(r,1400));toast('In your own workspace Plato reads the page and fills these in.')}
    else{const j=await api('piece',{method:'POST',body:{url:c.url,kind:'case study',title:c.client||'',agency:S.setup.agency}});
      ['client','problem','did','result'].forEach(k=>{if(j[k]&&!c[k])c[k]=j[k]});if(!c.did&&j.what)c.did=j.what;if(j.note)toast(j.note);else toast('Read. Check what Plato found.')}}
  catch(e){toast('Could not read that page: '+esc(e.message||''))}delete c.busy;save();go('agency','cases',true)}
function caseLinks18(){const t=($('#caseL')||{}).value||'';const urls=t.split(/[\s,]+/).map(x=>x.trim()).filter(x=>/^https?:\/\/|\.[a-z]{2,}\//i.test(x));if(!urls.length){toast('Paste at least one link');return}
  const X=cx18();const start=X.cases.length;urls.slice(0,10).forEach(u=>X.cases.push({url:/^https?:/.test(u)?u:'https://'+u}));save();go('agency','cases',true);
  X.cases.slice(start).forEach((c,j)=>setTimeout(()=>caseRead18(start+j),j*600))}
function caseAdd18(){cx18().cases.push({});save();go('agency','cases',true);setTimeout(()=>{const n=$$('.cs19-c');const l=n[n.length-1];if(l){l.scrollIntoView({block:'center'});const i=l.querySelector('input');i&&i.focus()}},80)}
function caseDel18(i){act('Removed a case study',()=>{cx18().cases.splice(i,1)},{refresh:false});go('agency','cases',true)}
function agCases18(){const X=cx18();const n=X.cases.filter(c=>c.client).length;
  return '<div class="ag18-hd"><h2>Your case <span class="serif">studies.</span></h2><p>Three to five is ideal. Paste the links and Plato reads them, or fill one in by hand. Gus and Otis only ever quote these.</p></div>'+
    '<div class="cs19-m"><div class="cs19-bar">'+[0,1,2,3,4].map(i=>'<i class="'+(i<n?'on':'')+'"></i>').join('')+'</div><span>'+n+' of 3 to 5</span></div>'+
    '<div class="cs19-paste"><textarea class="inp" id="caseL" rows="2" placeholder="Paste links to your case studies, one per line"></textarea><button class="btn btn-primary" onclick="caseLinks18()">'+ico('sparkle')+'Add and read</button></div>'+
    X.cases.map((c,i)=>'<div class="cs19-c'+(c.busy?' busy':'')+'" style="--i:'+i+'"><div class="cs19-h"><span class="cs19-n">'+(c.client?ico('check'):i+1)+'</span><b>'+esc(c.client||'Case study '+(i+1))+'</b>'+(c.busy?'<span class="sp18"></span><small>Reading…</small>':'')+'<button class="icon-btn" aria-label="Remove" onclick="caseDel18('+i+')">'+ico('trash')+'</button></div>'+
      '<div class="cs19-u"><input class="inp" id="csU'+i+'" value="'+esc(c.url||'')+'" placeholder="Link to the case study" onchange="cxRow(\'cases\','+i+',\'url\',this.value.trim())"><button class="btn btn-line btn-sm" onclick="caseRead18('+i+')">'+ico('eye')+'Read it</button></div>'+
      '<div class="ag18-g">'+[['client','Client','e.g. Harbour and Vale Building Society'],['result','What changed, with a number','e.g. 31% more under 35s joined in a year'],['problem','The problem they had','e.g. Members thought they were old fashioned'],['did','What you did','e.g. A new brand platform and a member campaign']]
        .map(([k,l,ph])=>'<div class="field"><label for="cs'+k+i+'">'+l+'</label><input class="inp" id="'+(k==='client'?'cxC'+i:'cs'+k+i)+'" value="'+esc(c[k]||'')+'" placeholder="'+esc(ph)+'" onchange="cxRow(\'cases\','+i+',\''+k+'\',this.value.trim())"></div>').join('')+'</div></div>').join('')+
    '<button class="btn btn-line" onclick="caseAdd18()">'+ico('plus')+'Add one by hand</button>'}

/* ── how you sell: no meter, no case studies (they have their own step), plus who is not a fit ── */
cxBody=function(){const X=cx18();const ta=(id,k,l,ph,rows,hint)=>'<div class="field"><label for="'+id+'">'+l+'</label>'+(hint?'<small class="cx18-hint">'+hint+'</small>':'')+'<textarea class="inp" id="'+id+'" rows="'+(rows||2)+'" placeholder="'+esc(ph)+'" onchange="cxSet(\''+k+'\',this.value)">'+esc(X[k]||'')+'</textarea></div>';
  const inp=(id,k,l,ph)=>'<div class="field"><label for="'+id+'">'+l+'</label><input class="inp" id="'+id+'" value="'+esc(X[k]||'')+'" placeholder="'+esc(ph)+'" onchange="cxSet(\''+k+'\',this.value.trim())"></div>';
  const sec=(ic,t,s,inner)=>'<section class="cx18-s"><header><span class="cx18-i">'+ico(ic)+'</span><div><b>'+t+'</b><small>'+s+'</small></div></header>'+inner+'</section>';
  const objs=(X.objs.length?X.objs:[{}]).map((o,i)=>'<div class="cx18-obj"><div class="field"><label for="cxQ'+i+'">They say</label><input class="inp" id="cxQ'+i+'" value="'+esc(o.q||'')+'" placeholder="e.g. We already have an agency" onchange="'+(X.objs.length?'':'cx18().objs.push({});')+'cxRow(\'objs\','+i+',\'q\',this.value.trim())"></div><div class="field"><label for="cxQa'+i+'">You say</label><input class="inp" id="cxQa'+i+'" value="'+esc(o.a||'')+'" placeholder="e.g. Good. We are not asking you to switch, just to see one idea" onchange="'+(X.objs.length?'':'cx18().objs.push({});')+'cxRow(\'objs\','+i+',\'a\',this.value.trim())"></div>'+(X.objs.length>1?'<button class="icon-btn" aria-label="Remove" onclick="cxDel(\'objs\','+i+')">'+ico('x')+'</button>':'')+'</div>').join('')+
    (X.objs.length<4?'<button class="btn btn-line btn-sm" onclick="cxAdd(\'objs\',4)">'+ico('plus')+'Add another</button>':'');
  return '<div class="ag18-hd"><h2>How you <span class="serif">sell.</span></h2><p>What a good new business director carries in their head. It is what makes a message sound like it came from someone who knows the brand, and knows you.</p></div>'+
    sec('target','The problem you remove','What life looks like for a brand before they find you.',ta('cxP','pains','What is going wrong for a brand before they call you','e.g. They are spending more on media every year and getting less back.',3)+ta('cxT','triggers','Moments that make them need you now','e.g. A new CMO, a rebrand, a merger, a drop in market share',2,'Plato watches for these in the news and signals.')+ta('cxNF','notfit','Who is not a fit','e.g. Brands under £5m turnover, anyone wanting a one-off social post',2,'So Nora never puts them on a list.'))+
    sec('trophy','Numbers you can quote','Otis only uses what you put here and in your case studies.',ta('cxN','numbers','Numbers you can quote','e.g. 12 years, 40 brands launched, average client stays 4 years',2))+
    sec('chat','Pushback, and your answer','What prospects say when they are not sure, and how you reply.',objs)+
    sec('flag','Who you come up against','So messages never sound like everyone else.',inp('cxR','rivals','Agencies or options you usually compete with','e.g. Big network agencies, in house teams, freelancers')+ta('cxW','winBy','How you win against them','e.g. Senior people do the work, and we move in weeks, not quarters',2))+
    sec('send','The ask','What you want a warm prospect to do next.',
      '<div class="field"><label id="cxA">What you ask for</label><div class="chips">'+CX_CTA.map(c=>'<button class="chip'+(X.cta===c[0]?' on':'')+'" onclick="cxSet(\'cta\',\''+c[0]+'\');go(\'agency\',\'sell\',true)">'+c[1]+'</button>').join('')+'</div></div>'+
      '<div class="ag18-g">'+inp('cxK','booking','Booking link','e.g. calendly.com/sam-brightside/20min')+
      '<div class="field"><label for="cxB">A typical first project</label><select class="inp" id="cxB" onchange="cxSet(\'budget\',this.value)"><option value="">Choose</option>'+CX_BUDGET.map(o=>'<option'+(X.budget===o?' selected':'')+'>'+o+'</option>').join('')+'</select></div>'+
      '<div class="field span2"><label for="cxL">How long it usually runs</label><select class="inp" id="cxL" onchange="cxSet(\'length\',this.value)"><option value="">Choose</option>'+CX_LEN.map(o=>'<option'+(X.length===o?' selected':'')+'>'+o+'</option>').join('')+'</select></div></div>')};

/* ── the character: tap a trait to fill it in; each one colours in with your colour ── */
const TRAIT_GO18={home:['who','agL'],craft:['who','agS'],power:['value','agU'],edge:['value','agD'],proof:['value','agP'],case:['cases','cxC0'],move:['value','agO'],allies:['value','agC'],quest:['want'],voice:['voice'],msg:['who','agSn'],ask:['sell','cxA']};
function traitGo18(k){const g=TRAIT_GO18[k];if(!g)return;go('agency',g[0]);if(g[1])setTimeout(()=>{const e=$('#'+g[1]);if(e){e.scrollIntoView({behavior:'smooth',block:'center'});e.focus&&e.focus();e.classList.add('pulse18');setTimeout(()=>e.classList.remove('pulse18'),1500)}},140)}
ag18Char=function(){const T=ag18Traits();const got=T.filter(t=>t[3]).length;const name=S.setup.agency&&S.setup.agency!=='Your agency'?S.setup.agency:'Your agency';
  const col=(S.brand&&S.brand.primary)||'#2c56ed';if(!AG18_SEEN)AG18_SEEN=new Set(T.filter(t=>t[3]).map(t=>t[0]));const fresh=T.filter(t=>t[3]&&!AG18_SEEN.has(t[0])).map(t=>t[0]);fresh.forEach(k=>AG18_SEEN.add(k));
  const pct=Math.round(got/T.length*100),r=54,c=2*Math.PI*r;
  const orbit=T.map((t,i)=>{const a=-Math.PI/2+i/T.length*Math.PI*2;return '<button class="ch18-o'+(t[3]?' on':'')+(fresh.includes(t[0])?' new':'')+'" style="--i:'+i+';left:'+(50+Math.cos(a)*44).toFixed(1)+'%;top:'+(50+Math.sin(a)*44).toFixed(1)+'%" data-tip="'+esc(t[2])+'" onclick="traitGo18(\''+t[0]+'\')" aria-label="'+esc(t[2])+'">'+ico(t[1])+'</button>'}).join('');
  return '<aside class="ch18 ch19" style="--ac:'+col+'" aria-label="Your agency, as Plato sees it"><div class="ch18-k">Your agency, as Plato sees it<label class="ch18-col" data-tip="Your brand colour"><input type="color" value="'+esc(col)+'" onchange="agColour18(this.value)" aria-label="Your brand colour"><i style="background:'+esc(col)+'"></i></label></div>'+
    '<div class="ch18-av"><svg viewBox="0 0 120 120" class="ch18-ring"><circle cx="60" cy="60" r="'+r+'" class="t"/><circle cx="60" cy="60" r="'+r+'" class="v" stroke-dasharray="'+(c*pct/100).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 60 60)"/></svg>'+
      '<span class="ch18-em">'+esc(initials(name))+'</span>'+orbit+'</div>'+
    '<div class="ch18-n"><b>'+esc(name)+'</b><span>'+(got===T.length?'Fully formed':got+' of '+T.length+' traits coloured in')+'</span><small>Tap any trait to fill it in</small></div>'+
    '<ul class="ch18-t">'+T.map((t,i)=>'<li class="'+(t[3]?'on':'')+(fresh.includes(t[0])?' new':'')+'" style="--i:'+i+'"><button onclick="traitGo18(\''+t[0]+'\')"><span class="ch18-i">'+ico(t[1])+'</span><span class="grow"><small>'+esc(t[2])+'</small><b>'+(t[3]?esc(t[3]):'Tap to add')+'</b></span>'+ico('arrow','a')+'</button></li>').join('')+'</ul></aside>'};

/* ── the page: new start, case studies step, and no files in Your voice ── */
(function(){const f=VIEWS.agency;VIEWS.agency=function(tab){let h=String(f.apply(this,arguments));const t=(h.match(/data-step="([a-z]+)"/)||[])[1];
  if(t==='read'){const a=h.indexOf('<div class="ag18-hd">'),b=h.indexOf('<div class="ag18-foot">');if(a>-1&&b>a)h=h.slice(0,a)+agStart18()+h.slice(b)}
  if(t==='cases'){const b=h.indexOf('<div class="ag18-foot">');const a=h.indexOf('data-step="cases">')+'data-step="cases">'.length;if(b>=a)h=h.slice(0,a)+h.slice(a,b).replace(/^<div class="al18[\s\S]*?<\/div><\/div>/,m=>m)+agCases18()+h.slice(b)}
  if(t==='voice'){const a=h.indexOf('<div class="ag18-files">'),b=h.indexOf('<div class="ag18-foot">');if(a>-1&&b>a)h=h.slice(0,a)+'<p class="small muted" style="margin-top:14px">'+ico('file')+' Your files live in <button class="link" onclick="go(\'agency\',\'read\')">Start here</button>.</p>'+h.slice(b);h=h.replace('Your voice and <span class="serif">files.</span>','Your <span class="serif">voice.</span>').replace('How you like to sound, and everything Plato has read about you.','How you like to sound, the words you use, and the ones you never would.')}
  if(t==='read')h=h.replace(/<button class="btn btn-primary" onclick="saveAgency\(\);go\('agency','who'\)">Check my answers/,'<button class="btn btn-ghost" onclick="saveAgency();go(\'agency\',\'who\')">Skip to my answers');
  return h}})();
(function(){const f=rmLib;rmLib=function(id){const r=f(id);setTimeout(()=>{if(VIEW==='agency')go('agency',VIEW_ARG,true)},300);return r}})();
/* the "everything is in" bar only shows when something is actually missing */
(function(){const f=agLeftBar18;agLeftBar18=function(){return agLeft18().length?f():''}})();
