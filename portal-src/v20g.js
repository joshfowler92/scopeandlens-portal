/* ═══════════ v20g: the agency profile, redesigned ═══════════
   Every part of the profile is a tile on one page. Click a tile and it opens beside the page to fill in,
   with the same detail as before and more: your team, clients and logos, awards, your ideal client, services and pricing.
   The sections follow what Easier Sales asks for (who you target, why you, proof, offer and call to action, voice, sender),
   and the whole profile exports as a PDF: your Plato permissionless profile. */
const PF20=[
  {k:'read',t:'Let Plato read you',ic:'sparkle',g:'basics',d:'Your website and credentials, read and filled in for you',col:'#2c56ed'},
  {k:'who',t:'About you',ic:'user',g:'basics',d:'Name, website, where you are, size, and who sends the outreach',col:'#2c56ed'},
  {k:'team20',t:'Your team',ic:'people',g:'basics',d:'The people brands will meet',col:'#2c56ed'},
  {k:'voice',t:'Your voice',ic:'chat',g:'basics',d:'How you like to sound',col:'#2c56ed'},
  {k:'value',t:'Why you',ic:'star',g:'proof',d:'What you do best, what makes you different, your proof and first move',col:'#e8590c'},
  {k:'clients20',t:'Clients and logos',ic:'grid',g:'proof',d:'Who you work with, with their logos',col:'#e8590c'},
  {k:'cases',t:'Case studies',ic:'trophy',g:'proof',d:'Three to five stories with results',col:'#e8590c'},
  {k:'awards20',t:'Awards and credentials',ic:'crown',g:'proof',d:'Awards, partnerships, accreditations and press',col:'#e8590c'},
  {k:'want',t:'Who you want',ic:'target',g:'win',d:'Sectors, size, revenue, markets, roles and problems',col:'#0f8a5f'},
  {k:'ideal20',t:'Your ideal client',ic:'heart',g:'win',d:'The client you want ten more of, and who is not a fit',col:'#0f8a5f'},
  {k:'sell',t:'How you sell',ic:'megaphone',g:'win',d:'The problem you remove, the moments that matter, how you win',col:'#0f8a5f'},
  {k:'services20',t:'Services, pricing and next step',ic:'pound',g:'win',d:'What you sell, how you charge, and what you ask brands to do',col:'#0f8a5f'}];
const PFG20=[['basics','The basics','Who you are and how you sound'],['proof','Why brands choose you','Your proof, in their language'],['win','Who you want to win, and how','What Nora and Easier Sales target']];
const OLD_PF20=['read','who','value','cases','want','sell','voice'];
const pfTxt20=v=>String(v||'').trim();
function pfI20(){const I=agInfo();I.clients20=I.clients20||[];I.team20=I.team20||[];return I}
/* how complete each tile is, 0 to 1 */
function pfPct20(k){const I=pfI20(),O=S.setup.offer||{},P=wantProf(),X=cx18();const f=L=>L.filter(Boolean).length/L.length;
  switch(k){
    case 'read':return (libState().items.length||I.siteRead||I.read18)?1:0;
    case 'who':return f([S.setup.agency&&S.setup.agency!=='Your agency',I.website,I.location,I.size,I.services,I.sender,I.founded]);
    case 'team20':return Math.min(1,I.team20.filter(m=>m.name).length/3);
    case 'voice':return (I.voice||S.compose.tone)?1:0;
    case 'value':return f([pfTxt20(O.uvp),pfTxt20(O.different),pfTxt20(O.proof)||libProofs().length,pfTxt20(O.solution)]);
    case 'clients20':return Math.min(1,(I.clients20.length||(I.clients?String(I.clients).split(/,|\n/).filter(Boolean).length:0))/6);
    case 'cases':return Math.min(1,X.cases.filter(c=>c.client).length/3);
    case 'awards20':return f([pfTxt20(I.awards),pfTxt20(I.accred20),pfTxt20(I.press20)]);
    case 'want':return f([P.discs.length,P.sectors.length,P.csize||(P.csizes||[]).length,P.roles.length,P.problems.length,(P.rev20||[]).length]);
    case 'ideal20':return f([pfTxt20(I.ideal20),pfTxt20(I.redflags20),pfTxt20(I.dealsize20),pfTxt20(I.cycle20)]);
    case 'sell':return f([pfTxt20(X.pains),pfTxt20(X.triggers),pfTxt20(X.numbers),pfTxt20(X.winBy)]);
    case 'services20':return f([pfTxt20(I.servicesDetail20)||pfTxt20(I.services),pfTxt20(I.model20),pfTxt20(I.budget20),pfTxt20(I.cta20)||pfTxt20(X.cta)])}return 0}
function pfAll20(){const v=PF20.map(s=>pfPct20(s.k));return Math.round(100*v.reduce((a,b)=>a+b,0)/v.length)}
const pfCut20=(t,n)=>{t=pfTxt20(t);return t.length>n?t.slice(0,n-1).replace(/\s+\S*$/,'')+'…':t};
function pfClients20(){const I=pfI20();if(I.clients20.length)return I.clients20;return String(I.clients||'').split(/,|\n/).map(s=>s.trim()).filter(Boolean).map(n=>({name:n,domain:''}))}
function pfLogo20(c,sz){if(c.img)return '<span class="lg img" style="width:'+sz+'px;height:'+sz+'px"><img src="'+esc(c.img)+'" alt=""></span>';return logo({name:c.name,domain:c.domain},sz)}
/* what each tile shows before you open it */
function pfPeek20(k){const I=pfI20(),O=S.setup.offer||{},P=wantProf(),X=cx18();
  switch(k){
    case 'read':return I.website?'<span class="pf20-pk">'+ico('link')+esc(I.website)+'</span>':'';
    case 'who':return (I.location||I.size)?'<span class="pf20-pk">'+esc([I.location,I.size].filter(Boolean).join(' · '))+'</span>':'';
    case 'team20':{const T=I.team20.filter(m=>m.name);return T.length?'<div class="pf20-av">'+T.slice(0,6).map(m=>'<span title="'+esc(m.name)+'">'+esc(initials(m.name))+'</span>').join('')+'</div>':''}
    case 'voice':{const tone=(CMP.tone.find(t=>t[0]===(I.voice||S.compose.tone))||[])[2];return tone?'<span class="pf20-pk">'+esc(tone)+'</span>':''}
    case 'value':return pfTxt20(O.uvp)?'<q class="pf20-q">'+esc(pfCut20(O.uvp,110))+'</q>':'';
    case 'clients20':{const C=pfClients20();return C.length?'<div class="pf20-lg">'+C.slice(0,7).map(c=>pfLogo20(c,30)).join('')+(C.length>7?'<em>+'+(C.length-7)+'</em>':'')+'</div>':''}
    case 'cases':{const C=X.cases.filter(c=>c.client);return C.length?'<span class="pf20-pk">'+esc(C.slice(0,3).map(c=>c.client).join(', '))+'</span>':''}
    case 'awards20':return pfTxt20(I.awards)?'<span class="pf20-pk">'+ico('trophy')+esc(pfCut20(I.awards,70))+'</span>':'';
    case 'want':return P.sectors.length?'<div class="pf20-ch">'+P.sectors.slice(0,3).map(s=>'<span>'+esc(secLabel(s))+'</span>').join('')+((P.rev20||[]).length?'<span>'+esc(revLabel20(P.rev20[0]))+(P.rev20.length>1?' +':'')+'</span>':'')+'</div>':'';
    case 'ideal20':return pfTxt20(I.ideal20)?'<q class="pf20-q">'+esc(pfCut20(I.ideal20,100))+'</q>':'';
    case 'sell':return pfTxt20(X.pains)?'<q class="pf20-q">'+esc(pfCut20(X.pains,100))+'</q>':'';
    case 'services20':return pfTxt20(I.model20||I.budget20)?'<span class="pf20-pk">'+esc([I.model20,I.budget20].filter(Boolean).join(' · '))+'</span>':''}return ''}
function pfTile20(s,i){const p=pfPct20(s.k);const done=p>=1;const peek=pfPeek20(s.k);
  return '<button class="pf20-t'+(done?' done':p>0?' part':'')+'" style="--c:'+s.col+'" onclick="go(\'agency\',\''+s.k+'\')"><span class="pf20-ti">'+ico(s.ic)+'</span>'+
    '<span class="pf20-tn">'+(done?ico('check')+'Done':p>0?Math.round(p*100)+'% there':'Not started')+'</span><b>'+esc(s.t)+'</b><small>'+esc(s.d)+'</small>'+(peek?'<span class="pf20-peek">'+peek+'</span>':'')+
    '<span class="pf20-bar"><i style="width:'+Math.round(p*100)+'%"></i></span><span class="pf20-go">'+(done?'Edit':p>0?'Carry on':'Fill in')+ico('arrow','a')+'</span></button>'}
function pfHero20(){const I=pfI20(),O=S.setup.offer||{};const name=S.setup.agency&&S.setup.agency!=='Your agency'?S.setup.agency:'Your agency';const pct=pfAll20();const r=46,c=2*Math.PI*r;
  const col=(S.brand&&S.brand.primary)||'#2c56ed';const lg=S.brand&&S.brand.logo;
  return '<header class="pf20-h" style="--ac:'+col+'"><div class="pf20-hav"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="'+r+'" class="t"/><circle cx="52" cy="52" r="'+r+'" class="v" stroke-dasharray="'+(c*pct/100).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 52 52)"/></svg>'+
    (lg?'<img src="'+esc(lg)+'" alt="">':'<span>'+esc(initials(name))+'</span>')+'</div>'+
    '<div class="pf20-hm"><div class="sh-k">Your Plato permissionless profile</div><h1>'+esc(name)+'</h1><p>'+(pfTxt20(O.uvp)?esc(pfCut20(O.uvp,160)):'Everything Plato and Nora need to find the right brands and talk to them like you would. Click any tile to fill it in.')+'</p>'+
    '<div class="pf20-hs"><span><b>'+pct+'%</b> complete</span><span><b>'+PF20.filter(s=>pfPct20(s.k)>=1).length+'</b> of '+PF20.length+' tiles done</span>'+(I.website?'<span>'+ico('link')+esc(I.website)+'</span>':'')+'</div></div>'+
    '<div class="pf20-ha"><button class="btn btn-primary" onclick="pfExport20()">'+ico('download')+'Export PDF</button><button class="btn btn-line" onclick="pfPreview20()">'+ico('eye')+'Preview</button>'+
    (pct<100?'<button class="btn btn-ghost" onclick="go(\'agency\',\''+(PF20.find(s=>pfPct20(s.k)<1)||PF20[0]).k+'\')">Next to fill in'+ico('arrow','a')+'</button>':'')+'</div></header>'}
let PF_PREV20=null;
(function(){const f=VIEWS.agency;VIEWS.agency=function(tab){tab=ag18Tab(tab||'');const sec=PF20.find(s=>s.k===tab);
  const grid=PFG20.map(([g,t,sub])=>'<section class="pf20-g"><div class="pf20-gh"><h2>'+esc(t)+'</h2><span>'+esc(sub)+'</span></div><div class="pf20-gr">'+PF20.filter(s=>s.g===g).map(pfTile20).join('')+'</div></section>').join('');
  let sheet='';if(sec){const i=PF20.indexOf(sec);const prev=PF20[i-1],next=PF20[i+1];
    const body=OLD_PF20.includes(sec.k)?String(f.call(this,sec.k)):pfEditor20(sec.k);
    sheet='<div class="pf20-scrim" onclick="go(\'agency\')"></div><aside class="pf20-s" style="--c:'+sec.col+'" role="dialog" aria-label="'+esc(sec.t)+'"><div class="pf20-sh"><span class="pf20-ti">'+ico(sec.ic)+'</span><div class="grow"><small>Tile '+(i+1)+' of '+PF20.length+'</small><b>'+esc(sec.t)+'</b></div>'+
      (prev?'<button class="icon-btn" aria-label="Previous: '+esc(prev.t)+'" onclick="go(\'agency\',\''+prev.k+'\')">'+ico('arrow','a pf20-back')+'</button>':'')+(next?'<button class="icon-btn" aria-label="Next: '+esc(next.t)+'" onclick="go(\'agency\',\''+next.k+'\')">'+ico('arrow','a')+'</button>':'')+
      '<button class="icon-btn" aria-label="Close" onclick="go(\'agency\')">'+ico('x')+'</button></div><div class="pf20-sb" id="pf20Sb" onscroll="PF_PREV20=this.scrollTop">'+body+(sec.k==='want'?pfRevBlock20():'')+
      '<div class="pf20-sf"><span class="muted small">'+ico('check')+'Saved as you type</span>'+(next?'<button class="btn btn-primary" onclick="go(\'agency\',\''+next.k+'\')">Next: '+esc(next.t)+ico('arrow','a')+'</button>':'<button class="btn btn-primary" onclick="go(\'agency\')">Back to your profile</button>')+'</div></div></aside>'}
  const keep=PF_PREV20,same=sec&&PF_LAST20===tab;PF_LAST20=sec?tab:'';
  setTimeout(()=>{pfHost20(sheet);const sb=$('#pf20Sb');if(sb&&same&&keep)sb.scrollTop=keep;else if(sb)PF_PREV20=0},0);
  return '<div class="pf20">'+pfHero20()+grid+'</div>'}})();
let PF_LAST20='';
function pfHost20(html){let h=document.getElementById('pf20Host');if(!h){h=document.createElement('div');h.id='pf20Host';document.body.appendChild(h)}h.innerHTML=html||'';document.body.classList.toggle('pf20-open',!!html)}
(function(){const f=go;go=function(v){const r=f.apply(this,arguments);if(v!=='agency'){pfHost20('');PF_LAST20=''}return r}})();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&VIEW==='agency'&&$('.pf20-s'))go('agency')});

/* ── the new tiles ── */
function pfSet20(k,v){const I=pfI20();I[k]=String(v||'').replace(/—/g,',');save();pfSoft20()}
function pfSoft20(){const t=$('.pf20-t[onclick*="\''+VIEW_ARG+'\'"]');if(t){const s=PF20.find(x=>x.k===VIEW_ARG);if(s)t.outerHTML=pfTile20(s)}}
function pfF20(id,k,l,ph,rows,hint,val){const I=pfI20();const v=val!=null?val:I[k];return '<div class="field"><label for="'+id+'">'+l+'</label>'+(hint?'<small class="cx18-hint">'+hint+'</small>':'')+
  (rows?'<textarea class="inp" id="'+id+'" rows="'+rows+'" placeholder="'+esc(ph)+'" onchange="pfSet20(\''+k+'\',this.value)">'+esc(v||'')+'</textarea>':'<input class="inp" id="'+id+'" value="'+esc(v||'')+'" placeholder="'+esc(ph)+'" onchange="pfSet20(\''+k+'\',this.value)">')+'</div>'}
function pfSel20(id,k,l,opts){const I=pfI20();return '<div class="field"><label for="'+id+'">'+l+'</label><div class="pf20-opt">'+opts.map(o=>'<button type="button" class="chip'+(I[k]===o?' on':'')+'" onclick="pfPick20(\''+k+'\',\''+jsq(o)+'\')">'+esc(o)+'</button>').join('')+'</div></div>'}
function pfPick20(k,v){const I=pfI20();I[k]=I[k]===v?'':v;save();go('agency',VIEW_ARG,true)}
function pfHd20(t,p){return '<div class="ag18-hd"><h2>'+t+'</h2><p>'+p+'</p></div>'}
function pfEditor20(k){const I=pfI20(),X=cx18();
  if(k==='team20')return pfHd20('Your <span class="serif">team.</span>','The people brands will meet. Gus and Otis mention them by name when it helps, and they all go in your profile PDF.')+
    '<div class="pf20-rows">'+I.team20.map((m,i)=>'<div class="pf20-row"><span class="pf20-ini">'+esc(initials(m.name||'?'))+'</span><input class="inp" placeholder="Name" value="'+esc(m.name||'')+'" onchange="pfTeam20('+i+',\'name\',this.value)"><input class="inp" placeholder="Role, e.g. Strategy director" value="'+esc(m.role||'')+'" onchange="pfTeam20('+i+',\'role\',this.value)"><input class="inp" placeholder="LinkedIn profile link" value="'+esc(m.li||'')+'" onchange="pfTeam20('+i+',\'li\',this.value)"><button class="icon-btn" aria-label="Remove" onclick="pfTeamDel20('+i+')">'+ico('trash')+'</button></div>').join('')+'</div>'+
    '<button class="btn btn-line btn-sm" onclick="pfTeamAdd20()">'+ico('plus')+'Add a person</button>'+pfF20('pfTm','team','Your team in a sentence','e.g. 24 people across strategy, creative and media, led by two founders from AMV',2);
  if(k==='clients20'){const C=pfClients20();return pfHd20('Clients and <span class="serif">logos.</span>','Who you work with now and have worked with. Plato finds each logo from the website. Star the ones you are proudest of, they lead your profile.')+
    '<div class="pf20-paste"><textarea class="inp" id="pfCl" rows="3" placeholder="Paste client names, one per line or separated by commas. Add a website in brackets if you like: Greggs (greggs.co.uk)"></textarea><button class="btn btn-primary" onclick="pfClAdd20()">'+ico('plus')+'Add clients</button></div>'+
    (C.length?'<div class="pf20-cg">'+C.map((c,i)=>'<div class="pf20-cl'+(c.star?' star':'')+'">'+pfLogo20(c,44)+'<div class="grow"><b>'+esc(c.name)+'</b><input class="inp sm" placeholder="website, for the logo" value="'+esc(c.domain||'')+'" onchange="pfCl20('+i+',\'domain\',this.value)"></div>'+
      '<div class="pf20-cla"><button class="icon-btn'+(c.star?' on':'')+'" aria-label="Feature this client" onclick="pfCl20('+i+',\'star\','+(c.star?'false':'true')+')">'+ico('star')+'</button><label class="icon-btn" aria-label="Upload a logo">'+ico('upload')+'<input type="file" accept="image/*" hidden onchange="pfClImg20('+i+',this.files[0])"></label><button class="icon-btn" aria-label="Remove" onclick="pfClDel20('+i+')">'+ico('trash')+'</button></div></div>').join('')+'</div>':'<p class="small muted">No clients yet.</p>')+
    pfF20('pfSec','clientSectors20','The sectors you have done your best work in','e.g. Retail, financial services, drinks',1)}
  if(k==='awards20')return pfHd20('Awards and <span class="serif">credentials.</span>','The things that make a marketing director feel safe saying yes.')+
    pfF20('pfAw','awards','Awards and shortlists','e.g. Campaign Independent Agency of the Year 2025, DMA Gold',3)+
    pfF20('pfAc','accred20','Partnerships and accreditations','e.g. Google Premier Partner, Meta Business Partner, B Corp, ISO 27001',2)+
    pfF20('pfPr','press20','Press, rankings and speaking','e.g. The Drum Indie 100, talk at Festival of Marketing',2)+
    pfF20('pfFd','founded','Founded','e.g. 2014');
  if(k==='ideal20')return pfHd20('Your ideal <span class="serif">client.</span>','The client you would take ten more of. Nora uses this to rank brands, and Easier Sales uses it to target.')+
    pfF20('pfId','ideal20','Describe them','e.g. A UK challenger brand with £20m to £200m revenue, a new marketing director and a board asking for growth',3)+
    pfF20('pfDm','dms20','Who you usually deal with','e.g. Marketing director, head of brand, sometimes the CEO',2)+
    pfF20('pfDs','dealsize20','A typical first project or retainer','e.g. £40k project, then £15k a month')+
    pfF20('pfCy','cycle20','How long they usually take to decide','e.g. 6 to 10 weeks from first meeting')+
    pfF20('pfRf','redflags20','Red flags and who is not a fit','e.g. Anyone wanting a one-off social post, procurement-led tenders with no chemistry meeting',2);
  if(k==='services20')return pfHd20('Services, pricing and <span class="serif">next step.</span>','What you sell, how you charge, and the one thing you ask a brand to do. This is the call to action in every message.')+
    pfF20('pfSv','servicesDetail20','Your services, one per line','e.g. Brand strategy: positioning, architecture, naming',5,'',I.servicesDetail20||(I.services?String(I.services).split(/,\s*/).join('\n'):''))+
    pfSel20('pfMd','model20','How you usually work',['Retainers','Projects','Both','Performance-based'])+
    pfSel20('pfBg','budget20','Typical budget per client per year',['Under £25k','£25k to £100k','£100k to £250k','£250k to £1m','Over £1m'])+
    pfF20('pfMn','min20','Minimum engagement','e.g. Three months, or a £20k project')+
    pfF20('pfCt','cta20','What you ask a brand to do first','e.g. A 30 minute call to walk through a free audit of their last campaign',2,'This becomes the call to action in your outreach.',I.cta20||X.cta);
  return ''}
function pfTeam20(i,k,v){const I=pfI20();I.team20[i]=I.team20[i]||{};I.team20[i][k]=String(v||'').trim();if(k==='name'||k==='role')I.team=I.team||'';save();go('agency','team20',true)}
function pfTeamAdd20(){pfI20().team20.push({name:'',role:'',li:''});save();go('agency','team20',true);setTimeout(()=>{const L=document.querySelectorAll('.pf20-row input');const i=L[L.length-3];i&&i.focus()},60)}
function pfTeamDel20(i){pfI20().team20.splice(i,1);save();go('agency','team20',true)}
function pfClSync20(){const I=pfI20();const C=I.clients20;const st=C.filter(c=>c.star);I.clients=(st.length?st:C).slice(0,10).map(c=>c.name).join(', ')}
function pfClAdd20(){const I=pfI20();if(!I.clients20.length&&I.clients)I.clients20=pfClients20();const raw=($('#pfCl')||{}).value||'';
  const L=raw.split(/\n|,(?![^(]*\))/).map(s=>s.trim()).filter(Boolean).map(s=>{const m=s.match(/^(.*?)\s*\(([^)]+)\)\s*$/);return m?{name:m[1].trim(),domain:m[2].trim().replace(/^https?:\/\/(www\.)?/,'').replace(/\/.*$/,'')}:{name:s,domain:''}});
  let n=0;L.forEach(c=>{if(!c.name||I.clients20.some(x=>norm(x.name)===norm(c.name)))return;if(!c.domain)c.domain=DOMAINS[c.name]||'';I.clients20.push(c);n++});
  pfClSync20();save();toast(n?'Added '+n+' client'+(n===1?'':'s'):'Those are already on your list');go('agency','clients20',true);pfClDomains20()}
function pfCl20(i,k,v){const I=pfI20();if(!I.clients20.length&&I.clients)I.clients20=pfClients20();const c=I.clients20[i];if(!c)return;c[k]=k==='domain'?String(v||'').trim().replace(/^https?:\/\/(www\.)?/,'').replace(/\/.*$/,''):v;pfClSync20();save();go('agency','clients20',true)}
function pfClDel20(i){const I=pfI20();if(!I.clients20.length&&I.clients)I.clients20=pfClients20();I.clients20.splice(i,1);pfClSync20();save();go('agency','clients20',true)}
function pfClImg20(i,file){if(!file)return;if(file.size>3e6){toast('Use an image under 3MB');return}const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,200/im.width,100/im.height);const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.width*s));cv.height=Math.max(1,Math.round(im.height*s));
  cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);const I=pfI20();if(!I.clients20.length&&I.clients)I.clients20=pfClients20();if(I.clients20[i]){I.clients20[i].img=cv.toDataURL('image/png');save();go('agency','clients20',true)}};im.src=rd.result};rd.readAsDataURL(file)}
/* a website for each client without one, so the logo shows */
async function pfClDomains20(){if(DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;const I=pfI20();const need=I.clients20.filter(c=>!c.domain&&!c.img).slice(0,30);if(!need.length)return;
  try{const j=await api('domain',{method:'POST',body:{names:need.map(c=>c.name)}});const D=j.domains||{};let ch=0;need.forEach(c=>{const d=D[c.name];if(d){c.domain=d;ch++}});
    if(ch){save();if(VIEW==='agency')go('agency',VIEW_ARG,true)}}catch(e){}}
/* revenue, inside Who you want */
function pfRevBlock20(){const P=wantProf();const on=P.rev20||[];return '<div class="pf20-rev card"><div class="ag18-hd" style="margin:0 0 8px"><h3 style="margin:0">'+ico('chart')+' Brand revenue you go after</h3><p class="small" style="margin:4px 0 0">Pick as many bands as you like, or none for any revenue. Find Your Prospects starts with these, and you can change them for each campaign.</p></div>'+
  '<div class="pf20-opt">'+REV20.map(([k,l])=>'<button type="button" class="chip'+(on.includes(k)?' on':'')+'" onclick="pfRev20(\''+k+'\')">'+(on.includes(k)?'✓ ':'')+esc(l)+'</button>').join('')+'</div></div>'}
function pfRev20(k){const P=wantProf();const L=(P.rev20||[]).slice();P.rev20=L.includes(k)?L.filter(x=>x!==k):L.concat(k);save();go('agency','want',true)}

/* ── the PDF: your Plato permissionless profile ── */
function pfDoc20(){const I=pfI20(),O=S.setup.offer||{},P=wantProf(),X=cx18();const name=S.setup.agency&&S.setup.agency!=='Your agency'?S.setup.agency:'Your agency';const col=(S.brand&&S.brand.primary)||'#2c56ed';
  const para=t=>pfTxt20(t)?'<p>'+esc(pfTxt20(t)).replace(/\n/g,'<br>')+'</p>':'';const sec=(t,body)=>body&&body.replace(/<[^>]+>/g,'').trim()?'<section><h2>'+t+'</h2>'+body+'</section>':'';
  const kv=L=>{L=L.filter(x=>pfTxt20(x[1]));return L.length?'<dl>'+L.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(pfTxt20(v)).replace(/\n/g,'<br>')+'</dd>').join('')+'</dl>':''};
  const C=pfClients20();const origin=location.origin;
  const lgImg=c=>c.img?'<img src="'+esc(c.img)+'" alt="">':(c.domain?'<img src="'+origin+'/api/logo?v=7&n='+encodeURIComponent(c.name)+'&d='+encodeURIComponent(c.domain)+'" alt="" onerror="this.replaceWith(Object.assign(document.createElement(\'b\'),{textContent:\''+esc(initials(c.name)).replace(/'/g,'')+'\'}))">':'<b>'+esc(initials(c.name))+'</b>');
  const cases=X.cases.filter(c=>c.client);const tone=(CMP.tone.find(t=>t[0]===(I.voice||S.compose.tone))||[])[2];
  const css='@page{size:A4;margin:16mm}@media screen{body{padding:22px}}*{box-sizing:border-box}body{font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#15151c;margin:0;font-size:11.5pt;line-height:1.5}'+
    '.cv{border-radius:18px;padding:28px 30px;background:'+col+';color:#fff;margin-bottom:22px}.cv small{opacity:.85;font-size:9pt;letter-spacing:.02em}.cv h1{font-size:28pt;margin:6px 0 6px;line-height:1.1}.cv p{margin:0;font-size:12.5pt;opacity:.95}.cv .m{margin-top:12px;font-size:10pt;opacity:.9}'+
    'section{break-inside:avoid;margin:0 0 18px;padding:0 0 14px;border-bottom:1px solid #e6e3dc}h2{font-size:14pt;margin:0 0 8px;color:'+col+'}h3{font-size:11.5pt;margin:10px 0 4px}p{margin:0 0 6px}'+
    'dl{display:grid;grid-template-columns:170px 1fr;gap:6px 14px;margin:0}dt{color:#666;font-size:10pt}dd{margin:0}.lg{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}.lg div{border:1px solid #e6e3dc;border-radius:10px;padding:10px;text-align:center;font-size:8.5pt;break-inside:avoid}.lg img{max-width:100%;height:36px;object-fit:contain;display:block;margin:0 auto 6px}.lg b{display:flex;width:36px;height:36px;border-radius:50%;background:#eee;align-items:center;justify-content:center;margin:0 auto 6px}'+
    '.cs{border-left:3px solid '+col+';padding:2px 0 2px 12px;margin:0 0 10px}.tm{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tm div{border:1px solid #e6e3dc;border-radius:10px;padding:8px 10px;font-size:10pt}.ch span{display:inline-block;border:1px solid #ddd;border-radius:99px;padding:2px 9px;margin:0 4px 4px 0;font-size:9.5pt}.ft{color:#888;font-size:8.5pt;margin-top:20px}';
  const want=kv([['What you do best',P.discs.map(k=>(DISC[k]||{}).l||k).join(', ')],['Sectors',P.sectors.map(secLabel).join(', ')],['Brand size',(P.csizes||[]).map(k=>({S:'Challengers and scale ups',M:'Established mid-size',L:'Household names'}[k]||k)).join(', ')],['Brand revenue',(P.rev20||[]).map(revLabel20).join(', ')],['Markets',(P.piRegions||['uk']).map(k=>(GEO19_L||{})[k]||k).join(', ')],['Where',(L_REGIONS[P.region]||'Anywhere in the UK')],['Roles you talk to',P.roles.map(k=>(L_ROLES[k]||{}).label||k).join(', ')],['Problems you solve',P.problems.map(k=>(L_PROBLEMS[k]||{}).label||k).join('; ')]]);
  return '<!doctype html><html><head><meta charset="utf-8"><title>'+esc(name)+' · Plato permissionless profile</title><style>'+css+'</style></head><body>'+
    '<div class="cv"><small>Plato permissionless profile</small><h1>'+esc(name)+'</h1><p>'+esc(pfTxt20(O.uvp)||'')+'</p><div class="m">'+esc([I.website,I.location,I.size,I.founded?'Founded '+I.founded:''].filter(Boolean).join('  ·  '))+'</div></div>'+
    sec('About us',kv([['What we do',I.services],['Where we are',I.location],['Size',I.size],['Founded',I.founded],['Team',I.team],['Outreach from',[I.sender,I.senderEmail].filter(Boolean).join(', ')]]))+
    sec('Why brands choose us',kv([['What we do best',O.uvp],['What makes us different',O.different],['Proof',O.proof||(libProofs()[0]||{}).text],['Numbers we can quote',X.numbers],['How we win',X.winBy],['Our first move',O.solution]]))+
    (C.length?sec('Clients',(C.some(c=>c.star)?'<h3>Featured</h3><div class="lg">'+C.filter(c=>c.star).map(c=>'<div>'+lgImg(c)+esc(c.name)+'</div>').join('')+'</div><h3>Also</h3>':'')+'<div class="lg">'+C.filter(c=>!C.some(x=>x.star)||!c.star).map(c=>'<div>'+lgImg(c)+esc(c.name)+'</div>').join('')+'</div>'+para(I.clientSectors20?'Best work in: '+I.clientSectors20:'')):'')+
    (cases.length?sec('Case studies',cases.map(c=>'<div class="cs"><b>'+esc(c.client)+'</b>'+para(c.did)+(pfTxt20(c.result)?'<p><b>Result:</b> '+esc(c.result)+'</p>':'')+(c.url?'<p style="font-size:9pt;color:#666">'+esc(c.url)+'</p>':'')+'</div>').join('')):'')+
    sec('Awards and credentials',kv([['Awards',I.awards],['Partnerships',I.accred20],['Press and speaking',I.press20]]))+
    (I.team20.filter(m=>m.name).length?sec('Our team','<div class="tm">'+I.team20.filter(m=>m.name).map(m=>'<div><b>'+esc(m.name)+'</b><br>'+esc(m.role||'')+'</div>').join('')+'</div>'):'')+
    sec('Who we want to work with',want+kv([['Our ideal client',I.ideal20],['Who we usually deal with',I.dms20],['Typical first engagement',I.dealsize20],['Decision time',I.cycle20],['Not a fit',I.redflags20]]))+
    sec('The problems we remove',kv([['Before they call us',X.pains],['Moments that make them need us',X.triggers]]))+
    sec('Services and how we work',kv([['Services',I.servicesDetail20||I.services],['How we work',I.model20],['Typical budget',I.budget20],['Minimum engagement',I.min20],['Next step we ask for',I.cta20||X.cta]]))+
    sec('Our voice',kv([['Tone',tone],['Notes',I.voiceNote]]))+
    '<div class="ft">Made with Plato by Scope & Lens · '+esc(fmtDate(today()))+'</div></body></html>'}
function pfExport20(){const html=pfDoc20();const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
  const d=f.contentWindow.document;d.open();d.write(html);d.close();toast('Choose “Save as PDF” to keep your profile');
  setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('Could not open the print window')}setTimeout(()=>f.remove(),60000)},900)}
function pfPreview20(){modal('<div class="pf20-pv"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px"><h2 style="margin:0">Your profile, as a PDF</h2><button class="btn btn-primary btn-sm" onclick="pfExport20()">'+ico('download')+'Export PDF</button></div><iframe id="pf20Pv" title="Profile preview"></iframe></div>');
  setTimeout(()=>{const f=$('#pf20Pv');if(f){const d=f.contentWindow.document;d.open();d.write(pfDoc20());d.close()}},30)}
