/* ═══════════ v20k: the agency profile, cleaned up ═══════════
   Lists instead of paragraphs: every answer is added one at a time, as a chip or a line, with suggestions.
   No question is asked twice. Clients, sectors and partners are tiles. Your team comes from LinkedIn links.
   A new tile for the offer. A Save button beside Next. Gamification is switched off for now.
   The profile exports as a PDF drawn with the same kit as the other downloads, in your brand. */

/* ── gamification off, for now ── */
(function(){const no=function(){};try{award=function(){};refreshXP=no;confetti=no;celebrate=no;levelUp=no;nextCele=no;xpChip=()=>'';missionsHTML=()=>'';badgesHTML=()=>'';openGame=no}catch(e){}
  try{if(typeof floatXP==='function')floatXP=no}catch(e){}
  try{if(typeof TOUR!=='undefined'&&Array.isArray(TOUR)){for(let i=TOUR.length-1;i>=0;i--)if(/tour=game/.test(TOUR[i].sel||''))TOUR.splice(i,1)}}catch(e){}})();

/* ── the menu: Your Agency Profile, and Alerts and notifications under Team ── */
try{const m=MODULES.find(x=>x.k==='agency');if(m){m.l='Your Agency Profile';m.t='Your Agency Profile';m.d='Your Agency Profile'}}catch(e){}
try{if(!MODULES.find(x=>x.k==='alerts20')){const i=MODULES.findIndex(x=>x.k==='team');MODULES.splice(i<0?MODULES.length:i+1,0,{k:'alerts20',l:'Alerts and notifications',ls:'Alerts',ic:'bell',t:'Alerts and notifications',lock:true,d:'Alerts and notifications',why:'What Plato tells you about, how, and when your digest arrives.'})}}catch(e){}
try{SIDE_IC.alerts20='bell'}catch(e){}
(function(){const f=sideFoot;sideFoot=function(){let h=String(f.apply(this,arguments)).replace(/<b>Agency profile<\/b>/,'<b>Your Agency Profile</b>').replace('data-tip="Agency profile"','data-tip="Your Agency Profile"');
  if(h.indexOf('data-nav="alerts20"')<0){const it=sideItem('alerts20','Alerts and notifications').replace('data-nav="alerts20"','style="--sc:#c92a2a" data-nav="alerts20"');const j=h.indexOf('data-nav="team"');if(j>0){const e=h.indexOf('</button>',j);h=h.slice(0,e+9)+it+h.slice(e+9)}else h=h.replace('</div>',it+'</div>')}return h}})();

/* ── a list of answers, one at a time ── */
const LS20={
  uvp:{o:'O',k:'uvp'},different:{o:'O',k:'different'},solution:{o:'O',k:'solution'},
  love:{o:'X',k:'love',chip:1},avoid:{o:'X',k:'avoid',chip:1},
  pains:{o:'X',k:'pains'},triggers:{o:'X',k:'triggers',chip:1},numbers:{o:'X',k:'numbers'},rivals:{o:'X',k:'rivals',chip:1},winBy:{o:'X',k:'winBy'},
  awards:{o:'I',k:'awards'},redflags20:{o:'I',k:'redflags20'},
  services:{o:'I',k:'servicesDetail20',after:I=>{I.services=ls20Get('services').map(s=>s.split(/:\s/)[0]).join(', ')}},
  offers20:{o:'I',k:'offers20'},doors20:{o:'I',k:'doors20'},ways20:{o:'I',k:'ways20',chip:1}};
function ls20Obj(d){return d.o==='I'?pfI20():d.o==='O'?(S.setup.offer=S.setup.offer||{}):d.o==='X'?cx18():wantProf()}
function ls20Get(id){const d=LS20[id];const o=ls20Obj(d);const a=o[d.k+'_l20'];if(Array.isArray(a))return a;
  let raw=String(o[d.k]||'').trim();if(!raw&&id==='services')raw=String(pfI20().services||'').split(/,\s*/).join('\n');
  return raw.split(d.chip?/\n|;|,(?![^(]*\))/:/\n+/).map(s=>s.trim().replace(/^[-•*]\s*/,'')).filter(Boolean)}
function ls20Put(id,L){const d=LS20[id];const o=ls20Obj(d);L=L.map(s=>String(s||'').replace(/—/g,',').trim()).filter(Boolean);o[d.k+'_l20']=L;o[d.k]=L.join(d.chip?', ':'\n');if(d.after)d.after(o);save();try{syncSoon&&syncSoon()}catch(e){}}
let LS_FOC20='';
function ls20Add(id,v){v=String(v||'').trim();if(!v){toast('Type something first');return}const L=ls20Get(id).slice();const d=LS20[id];
  const parts=d.chip?v.split(/\n|;|,(?![^(]*\))/).map(s=>s.trim()).filter(Boolean):[v];let n=0;
  parts.forEach(p=>{if(L.some(x=>norm(x)===norm(p)))return;if(d.max&&L.length>=d.max)return;L.push(p);n++});
  if(!n){toast(d.max&&L.length>=d.max?'That is the most for this one. Remove one to add another.':'Already there');return}
  ls20Put(id,L);LS_FOC20=id;pfRe20()}
function ls20Del(id,i){const L=ls20Get(id).slice();L.splice(i,1);ls20Put(id,L);pfRe20()}
function ls20Ed(id,i,v){const L=ls20Get(id).slice();L[i]=v;ls20Put(id,L);pfSoft20()}
function ls20Up(id,i){if(!i)return;const L=ls20Get(id).slice();[L[i-1],L[i]]=[L[i],L[i-1]];ls20Put(id,L);pfRe20()}
function pfRe20(){go('agency',VIEW_ARG,true);if(LS_FOC20){const id=LS_FOC20;LS_FOC20='';setTimeout(()=>{const e=document.getElementById('ls20_'+id);e&&e.focus()},40)}}
/* kind: 'chip' for words and names, 'item' for answers you might write a sentence for */
function ls20(id,label,o){o=o||{};const d=LS20[id];if(o.max)d.max=o.max;const L=ls20Get(id);const full=d.max&&L.length>=d.max;const kind=d.chip?'chip':'item';
  const sg=(o.sugg||[]).filter(s=>!L.some(x=>norm(x)===norm(s)));
  return '<div class="field ls20 '+kind+'"><label for="ls20_'+id+'">'+label+(d.max?' <span class="ls20-n">'+L.length+' of '+d.max+'</span>':L.length?' <span class="ls20-n">'+L.length+'</span>':'')+'</label>'+(o.hint?'<small class="cx18-hint">'+o.hint+'</small>':'')+
    (kind==='chip'?(L.length?'<div class="ls20-c">'+L.map((v,i)=>'<span class="ls20-ch">'+esc(v)+'<button type="button" aria-label="Remove '+esc(v)+'" onclick="ls20Del(\''+id+'\','+i+')">'+ico('x')+'</button></span>').join('')+'</div>':'')
      :(L.length?'<ol class="ls20-l">'+L.map((v,i)=>'<li><span class="ls20-i">'+(i+1)+'</span><input class="inp" aria-label="'+esc(label.replace(/<[^>]+>/g,''))+' '+(i+1)+'" value="'+esc(v)+'" onchange="ls20Ed(\''+id+'\','+i+',this.value)">'+
        (i?'<button type="button" class="icon-btn" aria-label="Move up" onclick="ls20Up(\''+id+'\','+i+')">'+ico('arrow','a ls20-upi')+'</button>':'<span class="ls20-sp"></span>')+'<button type="button" class="icon-btn" aria-label="Remove" onclick="ls20Del(\''+id+'\','+i+')">'+ico('trash')+'</button></li>').join('')+'</ol>':''))+
    (full?'':'<div class="ls20-add"><input class="inp" id="ls20_'+id+'" placeholder="'+esc(o.ph||'Add one')+'" onkeydown="if(event.key===\'Enter\'){event.preventDefault();ls20Add(\''+id+'\',this.value)}"><button type="button" class="btn btn-line btn-sm" onclick="ls20Add(\''+id+'\',document.getElementById(\'ls20_'+id+'\').value)">'+ico('plus')+'Add</button></div>')+
    (sg.length&&!full?'<div class="ls20-s"><small>'+ico('bulb')+'Ideas</small>'+sg.slice(0,8).map(s=>'<button type="button" class="chip" onclick="ls20Add(\''+id+'\',\''+jsq(s)+'\')">'+ico('plus')+esc(s)+'</button>').join('')+'</div>':'')+'</div>'}
function pfBox20(ic,t,sub,body){return '<section class="pf20-bx"><div class="pf20-bxh"><span>'+ico(ic)+'</span><div><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div></div>'+body+'</section>'}
function pfSelect20(id,k,l,opts,ph){const I=pfI20();return '<div class="field"><label for="'+id+'">'+l+'</label><select class="inp" id="'+id+'" onchange="pfSet20(\''+k+'\',this.value)"><option value="">'+esc(ph||'Choose')+'</option>'+opts.map(o=>'<option'+(I[k]===o?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select></div>'}

/* ── the tiles ── */
PF20.splice(0,PF20.length,
  {k:'read',t:'Let Plato read you',ic:'sparkle',g:'basics',d:'Your website and credentials, read and filled in for you',col:'#2c56ed'},
  {k:'who',t:'About you',ic:'user',g:'basics',d:'Name, logo, website, where you are, when you started and who sends the outreach',col:'#2c56ed'},
  {k:'team20',t:'Your team',ic:'people',g:'basics',d:'The people brands will meet, from their LinkedIn',col:'#2c56ed'},
  {k:'voice',t:'Your voice',ic:'chat',g:'basics',d:'How you sound, the words you use and the ones you never would',col:'#2c56ed'},
  {k:'value',t:'Why you',ic:'star',g:'proof',d:'What you are best at, what makes you different, and your first move',col:'#e8590c'},
  {k:'clients20',t:'Clients and sectors',ic:'grid',g:'proof',d:'Who you work with, with logos, and the sectors you know best',col:'#e8590c'},
  {k:'cases',t:'Case studies',ic:'trophy',g:'proof',d:'Three to five stories with results and the client logo',col:'#e8590c'},
  {k:'awards20',t:'Awards and partners',ic:'crown',g:'proof',d:'Your biggest awards, partnerships and accreditations',col:'#e8590c'},
  {k:'services20',t:'Services and pricing',ic:'pound',g:'win',d:'What you sell, what you do best and how you charge',col:'#0f8a5f'},
  {k:'want',t:'Who you want',ic:'target',g:'win',d:'Sectors, the kind of brand, markets, roles and problems',col:'#0f8a5f'},
  {k:'ideal20',t:'Your ideal client',ic:'heart',g:'win',d:'The client you want ten more of, and who is not a fit',col:'#0f8a5f'},
  {k:'sell',t:'How you sell',ic:'megaphone',g:'win',d:'The problems you remove, the numbers you shout about, who you beat',col:'#0f8a5f'},
  {k:'offer20',t:'The offer',ic:'gift',g:'win',d:'What you put on the table to open the door, and the next step',col:'#0f8a5f'});
OLD_PF20.splice(0,OLD_PF20.length,'read');
PFG20.splice(0,PFG20.length,['basics','The basics','Who you are and how you sound'],['proof','Why brands choose you','Your proof, in their language'],['win','Who you want to win, and how','What Nora, Gus and Easier Sales work from']);

const pfN20=a=>Array.isArray(a)?a.length:0;
pfPct20=function(k){const I=pfI20(),O=S.setup.offer||{},P=wantProf(),X=cx18();const f=L=>L.filter(Boolean).length/L.length;
  switch(k){
    case 'read':return (libState().items.length||I.siteRead||I.read18)?1:0;
    case 'who':return f([S.setup.agency&&S.setup.agency!=='Your agency',I.website,I.location,I.size,I.founded,I.sender,S.brand&&S.brand.logo]);
    case 'team20':return Math.min(1,I.team20.filter(m=>m.name).length/2*.8+(I.teamYears20?.2:0));
    case 'voice':return f([I.voice||S.compose.tone,ls20Get('love').length,ls20Get('avoid').length]);
    case 'value':return f([ls20Get('uvp').length,ls20Get('different').length,ls20Get('solution').length]);
    case 'clients20':return Math.min(1,pfClients20().filter(c=>c.name).length/6*.8+((I.secT20||[]).length?.2:0));
    case 'cases':return Math.min(1,X.cases.filter(c=>c.client).length/3);
    case 'awards20':return f([ls20Get('awards').length,pfN20(I.partners20)||pfTxt20(I.accred20)]);
    case 'services20':return f([ls20Get('services').length,P.discs.length,I.model20,I.budget20]);
    case 'want':return f([P.sectors.length,types19().length||(P.rev20||[]).length,P.roles.length,P.problems.length]);
    case 'ideal20':return f([pfTxt20(I.ideal20),pfTxt20(I.dealsize20),pfTxt20(I.cycle20),ls20Get('redflags20').length]);
    case 'sell':return f([ls20Get('pains').length,ls20Get('numbers').length,ls20Get('rivals').length,ls20Get('winBy').length]);
    case 'offer20':return f([ls20Get('offers20').length,ls20Get('doors20').length||ls20Get('ways20').length,X.cta])}return 0};
(function(){const f=pfPeek20;pfPeek20=function(k){const I=pfI20();
  if(k==='offer20'){const L=ls20Get('offers20');return L.length?'<q class="pf20-q">'+esc(pfCut20(L[0],100))+'</q>':''}
  if(k==='services20'){const L=ls20Get('services');return L.length?'<div class="pf20-ch">'+L.slice(0,3).map(s=>'<span>'+esc(pfCut20(s.split(/:\s/)[0],28))+'</span>').join('')+(L.length>3?'<span>+'+(L.length-3)+'</span>':'')+'</div>':''}
  if(k==='value'){const L=ls20Get('uvp');return L.length?'<q class="pf20-q">'+esc(pfCut20(L[0],110))+'</q>':''}
  if(k==='sell'){const L=ls20Get('pains');return L.length?'<q class="pf20-q">'+esc(pfCut20(L[0],100))+'</q>':''}
  if(k==='awards20'){const L=ls20Get('awards');return L.length?'<span class="pf20-pk">'+ico('trophy')+esc(pfCut20(L[0],60))+(L.length>1?' +'+(L.length-1):'')+'</span>':''}
  if(k==='team20'){const T=I.team20.filter(m=>m.name);return T.length?'<div class="pf20-av">'+T.slice(0,6).map(m=>'<span title="'+esc(m.name)+'">'+esc(initials(m.name))+'</span>').join('')+'</div>'+(I.teamYears20?'<span class="pf20-pk">'+esc(I.teamYears20)+' years between you</span>':''):''}
  return f.apply(this,arguments)}})();

/* the Save button, beside Next */
(function(){const f=pfHost20;pfHost20=function(h){h=String(h||'').replace('<span class="muted small">'+ico('check')+'Saved as you type</span>','<span class="pf20-sv"><button class="btn btn-line" onclick="pfSave20()">'+ico('check')+'Save</button><small class="muted">Also saves as you go</small></span>');return f.call(this,h)}})();
function pfSave20(){const a=document.activeElement;if(a&&a.matches&&a.matches('.pf20-s input,.pf20-s textarea,.pf20-s select'))a.blur();
  const pend=[...document.querySelectorAll('.pf20-s .ls20-add input')].filter(i=>i.value.trim());pend.forEach(i=>{const id=i.id.replace('ls20_','');if(LS20[id]){const v=i.value;i.value='';const L=ls20Get(id).slice();if(!L.some(x=>norm(x)===norm(v)))ls20Put(id,L.concat(v.trim()))}});
  save();try{syncSoon&&syncSoon()}catch(e){}AG_SAVED=Date.now();toast('Saved. Your profile is up to date.');if(pend.length)pfRe20();else pfSoft20()}

/* ── the editors ── */
(function(){const f=pfEditor20;pfEditor20=function(k){const I=pfI20(),O=S.setup.offer||{},P=wantProf(),X=cx18();
  if(k==='who'){const lg=S.brand&&S.brand.logo;const nm=S.setup.agency&&S.setup.agency!=='Your agency'?S.setup.agency:'';
    return pfHd20('About <span class="serif">you.</span>','The basics brands look for first. Your logo sits on your profile, your PDF and the things Gus makes for you.')+
      pfBox20('user','Your agency','',
        '<div class="field"><label for="pfNm">Agency name</label><input class="inp" id="pfNm" value="'+esc(nm)+'" placeholder="e.g. Brightside" onchange="setAgency(this.value)"></div>'+
        '<div class="pf20-lgu"><span class="pf20-lgb">'+(lg?'<img src="'+esc(lg)+'" alt="Your logo">':'<em>'+esc(initials(nm||'Your agency'))+'</em>')+'</span><div><b>Your logo</b><small class="muted">PNG or SVG works best. Plato takes your brand colours from it.</small><div class="row" style="gap:8px;margin-top:8px">'+
        '<label class="btn btn-line btn-sm">'+ico('upload')+(lg?'Change logo':'Add your logo')+'<input type="file" accept="image/*" hidden onchange="this.files[0]&&loadLogo(this.files[0],()=>go(\'agency\',\'who\',true))"></label>'+(lg?'<button class="btn btn-ghost btn-sm" onclick="removeLogo();go(\'agency\',\'who\',true)">Remove</button>':'')+'</div></div></div>'+
        '<div class="ag18-g">'+pfF20('pfWs','website','Website','e.g. brightside.co.uk')+pfF20('pfLc','location','Where you are','e.g. Bristol')+
        pfSelect20('pfSz','size','How many people',['1 to 10','11 to 25','26 to 50','51 to 100','101 to 250','Over 250'],'Choose a size')+pfF20('pfFd','founded','Founded','e.g. 2014')+'</div>')+
      pfBox20('send','Who the outreach comes from','Messages are signed by this person.',
        '<div class="ag18-g">'+pfF20('pfSn','sender','Name','e.g. Sam Patel')+pfF20('pfSr','senderRole','Role','e.g. Founder')+pfF20('pfSe','senderEmail','Email','e.g. sam@brightside.co.uk')+pfF20('pfSl','senderLi','LinkedIn profile','e.g. linkedin.com/in/sampatel')+'</div>')}
  if(k==='team20'){const T=I.team20;
    return pfHd20('Your <span class="serif">team.</span>','Paste a LinkedIn profile link and Plato fills in the name and role at '+esc(S.setup.agency||'your agency')+'. Gus and Otis mention people by name when it helps a message land.')+
      '<div class="pf20-tmadd"><input class="inp" id="pfTmLi" placeholder="Paste a LinkedIn profile link, e.g. linkedin.com/in/jane-smith" onkeydown="if(event.key===\'Enter\'){event.preventDefault();pfTeamLi20(this.value)}"><button class="btn btn-primary" onclick="pfTeamLi20(document.getElementById(\'pfTmLi\').value)">'+ico('linkedin')+'Add from LinkedIn</button><button class="btn btn-ghost btn-sm" onclick="pfTeamAdd20()">Add by hand</button></div>'+
      (T.length?'<div class="pf20-ppl">'+T.map((m,i)=>'<div class="pf20-p'+(m.busy?' busy':'')+'"><button class="icon-btn pf20-px" aria-label="Remove '+esc(m.name||'this person')+'" onclick="pfTeamDel20('+i+')">'+ico('x')+'</button><span class="pf20-pi">'+(m.busy?'<span class="sp18"></span>':esc(initials(m.name||'?')))+'</span>'+
        (m.busy?'<b>Reading LinkedIn…</b>':'<input class="inp pf20-pn" aria-label="Name" placeholder="Name" value="'+esc(m.name||'')+'" onchange="pfTeam20('+i+',\'name\',this.value)"><input class="inp pf20-pr" aria-label="Role" placeholder="Role at the agency" value="'+esc(m.role||'')+'" onchange="pfTeam20('+i+',\'role\',this.value)">')+
        (m.li?'<a class="pf20-pl" href="'+esc(m.li)+'" target="_blank" rel="noopener">'+ico('linkedin')+'Profile</a>':'')+'</div>').join('')+'</div>':'<p class="small muted pf20-empty">'+ico('people')+'No one yet. Start with the people a brand would meet in a first meeting.</p>')+
      pfBox20('clock','Experience','',
        '<div class="field"><label for="pfYr">Total years of experience across the team</label><input class="inp" id="pfYr" type="number" min="0" max="2000" inputmode="numeric" style="max-width:180px" value="'+esc(I.teamYears20||'')+'" placeholder="e.g. 120" onchange="pfSet20(\'teamYears20\',this.value)"><small class="cx18-hint">Add up everyone’s years in the industry. A number like this makes a brand feel safe.</small></div>')}
  if(k==='voice'){const tone=I.voice||S.compose.tone;const vn=pfTxt20(I.voiceNote);
    return pfHd20('Your <span class="serif">voice.</span>','How every message should sound. Add words one at a time, or tap an idea to add it.')+
      (vn?'<div class="pf20-vn'+(I.voiceOk20===1?' ok':'')+'"><small>'+ico('bulb')+'From your website</small><q>'+esc(vn)+'</q>'+
        (I.voiceEd20?'<textarea class="inp" id="pfVn" rows="3">'+esc(vn)+'</textarea><div class="row" style="gap:8px;margin-top:8px"><button class="btn btn-primary btn-sm" onclick="pfVoice20(\'save\')">Save</button><button class="btn btn-ghost btn-sm" onclick="pfVoice20(\'cancel\')">Cancel</button></div>':
        I.voiceOk20===1?'<p class="small">'+ico('check')+'You confirmed this. <button class="lnk" onclick="pfVoice20(\'edit\')">Change it</button></p>':
        '<p class="small"><b>Is this right?</b> Plato read it from your website, so check it sounds like you.</p><div class="row" style="gap:8px"><button class="btn btn-primary btn-sm" onclick="pfVoice20(\'yes\')">'+ico('check')+'Yes, that is us</button><button class="btn btn-line btn-sm" onclick="pfVoice20(\'edit\')">Not quite, let me change it</button></div>')+'</div>':'')+
      '<div class="field"><label>The tone you like</label><div class="pf20-opt">'+CMP.tone.map(t=>'<button type="button" class="chip'+(tone===t[0]?' on':'')+'" aria-pressed="'+(tone===t[0])+'" onclick="pfTone20(\''+t[0]+'\')">'+esc(t[2])+'</button>').join('')+'</div></div>'+
      ls20('love','Words and phrases you use',{ph:'Type a word or phrase and press Enter',sugg:['Brave','Useful','Honest','Properly','Straight-talking','Curious','Practical','Proven','Simple','Ambitious']})+
      ls20('avoid','Words and claims to avoid',{ph:'Type a word or claim and press Enter',sugg:['Synergy','Best in class','Guaranteed results','Disruptive','Cutting-edge','Leverage','Solutions','World-class','Game-changing','Holistic']})+
      '<div class="field"><label for="pfSo">How you sign off</label><input class="inp" id="pfSo" value="'+esc(X.signoff||'')+'" placeholder="e.g. Speak soon, Sam" onchange="cxSet(\'signoff\',this.value.trim())"></div>'}
  if(k==='value')return pfHd20('Why <span class="serif">you.</span>','Short, separate answers work best. Plato picks the right one for each brand. Your proof lives in <button class="lnk" onclick="go(\'agency\',\'cases\')">Case studies</button>, and your clients in <button class="lnk" onclick="go(\'agency\',\'clients20\')">Clients and sectors</button>.')+
      ls20('uvp','What you are best at',{max:3,ph:'e.g. We make challenger brands impossible to ignore',hint:'Up to three. Put the strongest first.'})+
      ls20('different','What makes you different',{max:3,ph:'e.g. Senior people do the work, start to finish'})+
      ls20('solution','Your first move with a new client',{max:3,ph:'e.g. A two week sprint to find the one idea worth backing'});
  if(k==='clients20'){const C=pfClients20();const SC=I.secT20||[];
    return pfHd20('Clients and <span class="serif">sectors.</span>','One tile for each client. Add the name and website and Plato finds the logo, or upload one. Star the clients you are proudest of and they lead your profile.')+
      '<div class="pf20-cg pf20-ct">'+C.map((c,i)=>'<div class="pf20-cl'+(c.star?' star':'')+'"><div class="pf20-clt">'+pfLogo20(c,48)+'<div class="pf20-cla"><button class="icon-btn'+(c.star?' on':'')+'" aria-label="'+(c.star?'Unstar':'Star')+' '+esc(c.name||'this client')+'" onclick="pfCl20('+i+',\'star\','+(c.star?'false':'true')+')">'+ico('star')+'</button><label class="icon-btn" aria-label="Upload a logo">'+ico('upload')+'<input type="file" accept="image/*" hidden onchange="pfClImg20('+i+',this.files[0])"></label><button class="icon-btn" aria-label="Remove" onclick="pfClDel20('+i+')">'+ico('trash')+'</button></div></div>'+
        '<input class="inp sm" aria-label="Client name" placeholder="Client name" value="'+esc(c.name||'')+'" onchange="pfClName20('+i+',this.value)"><input class="inp sm" aria-label="Client website" placeholder="Website, e.g. greggs.co.uk" value="'+esc(c.domain||'')+'" onchange="pfCl20('+i+',\'domain\',this.value)"></div>').join('')+
        '<button class="pf20-addt" onclick="pfClTile20()">'+ico('plus')+'<b>Add a client</b></button></div>'+
      '<div class="ag18-hd" style="margin-top:26px"><h3>Sectors you have done your best work in</h3><p>One tile for each sector, with how many years you have worked in it.</p></div>'+
      '<div class="pf20-cg pf20-st">'+SC.map((s,i)=>'<div class="pf20-sct"><button class="icon-btn pf20-px" aria-label="Remove" onclick="pfSec20('+i+',null)">'+ico('x')+'</button><input class="inp sm" list="pfSecL" aria-label="Sector" placeholder="Sector, e.g. Retail" value="'+esc(s.name||'')+'" onchange="pfSec20('+i+',\'name\',this.value)"><label class="pf20-yr"><input class="inp sm" type="number" min="0" max="80" inputmode="numeric" aria-label="Years in '+esc(s.name||'this sector')+'" value="'+esc(s.years||'')+'" placeholder="0" onchange="pfSec20('+i+',\'years\',this.value)"><span>years</span></label></div>').join('')+
        '<button class="pf20-addt" onclick="pfSec20(-1,\'add\')">'+ico('plus')+'<b>Add a sector</b></button></div><datalist id="pfSecL">'+Object.values(L_SECTORS).map(s=>'<option value="'+esc(s.label.replace(' & ',' and '))+'">').join('')+'</datalist>'}
  if(k==='cases'){let h=String(agCases18());const L=X.cases.map((c,i)=>[c,i]).filter(([c])=>c.client);
    if(L.length)h+=pfBox20('grid','Client logos','Each case study shows the client’s logo. If Plato could not find it from your link, add the client’s website or upload the logo.',
      '<div class="pf20-cgl">'+L.map(([c,i])=>{const d=c.domain||pfCaseDom20(c);return '<div class="pf20-cl'+(c.img||d?'':' need')+'">'+pfLogo20({name:c.client,domain:d,img:c.img},44)+'<div class="grow"><b>'+esc(c.client)+'</b>'+(c.img||d?'':'<small class="pf20-need">'+ico('info')+'Logo needed</small>')+
        '<input class="inp sm" aria-label="Website for '+esc(c.client)+'" placeholder="Their website, for the logo" value="'+esc(c.domain||'')+'" onchange="pfCase20('+i+',this.value)"></div><label class="icon-btn" aria-label="Upload '+esc(c.client)+' logo">'+ico('upload')+'<input type="file" accept="image/*" hidden onchange="pfCaseImg20('+i+',this.files[0])"></label></div>'}).join('')+'</div>');
    return h}
  if(k==='awards20'){const PT=I.partners20||pfPartFrom20();
    return pfHd20('Awards and <span class="serif">partners.</span>','The things that make a marketing director feel safe saying yes.')+
      ls20('awards','Your biggest awards',{max:5,ph:'e.g. Campaign Independent Agency of the Year 2025',hint:'Three to five. The ones a marketing director would recognise.'})+
      '<div class="ag18-hd" style="margin-top:22px"><h3>Partnerships and accreditations</h3><p>One at a time, with a logo. For example Google Partner, Meta Business Partner, B Corp, ISO 27001.</p></div>'+
      '<div class="pf20-cg pf20-ct">'+PT.map((c,i)=>'<div class="pf20-cl"><div class="pf20-clt">'+pfLogo20(c,44)+'<div class="pf20-cla"><label class="icon-btn" aria-label="Upload a logo">'+ico('upload')+'<input type="file" accept="image/*" hidden onchange="pfPtImg20('+i+',this.files[0])"></label><button class="icon-btn" aria-label="Remove" onclick="pfPt20('+i+',null)">'+ico('trash')+'</button></div></div>'+
        '<input class="inp sm" aria-label="Partnership or accreditation" placeholder="e.g. Google Premier Partner" value="'+esc(c.name||'')+'" onchange="pfPt20('+i+',\'name\',this.value)"><input class="inp sm" aria-label="Website" placeholder="Website, for the logo" value="'+esc(c.domain||'')+'" onchange="pfPt20('+i+',\'domain\',this.value)"></div>').join('')+
      '<button class="pf20-addt" onclick="pfPt20(-1,\'add\')">'+ico('plus')+'<b>Add one</b></button></div>'}
  if(k==='services20'){const D=P.discs||[];
    return pfHd20('Services and <span class="serif">pricing.</span>','What you sell and how you charge. Add each service on its own.')+
      ls20('services','Your services',{ph:'e.g. Brand strategy: positioning, architecture, naming',hint:'One at a time. Add a colon to describe it, if you like.',sugg:pfSvcSugg20()})+
      '<div class="field"><label>What you do best <span class="ls20-n">'+D.length+' chosen</span></label><small class="cx18-hint">Pick as many as you like, strongest first. Nora finds brands that need these, and Gus makes ideas around them.</small>'+
      '<div class="pf20-dd">'+DISC_G19.map(([gl,ks])=>{const K=ks.filter(x=>DISC[x]);const n=K.filter(x=>D.includes(x)).length;return '<details'+(n?' open':'')+'><summary><span>'+esc(gl)+'</span>'+(n?'<em>'+n+'</em>':'')+'</summary><div class="pf20-opt">'+K.map(x=>{const o=D.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'discs\',\''+x+'\')">'+(o?'<span class="ck">'+(D.indexOf(x)+1)+'</span>':'')+esc(DISC[x].l)+'</button>'}).join('')+'</div></details>'}).join('')+'</div></div>'+
      pfBox20('pound','How you charge','',
        pfSel20('pfMd','model20','How you usually work',['Retainers','Projects','Both','Performance-based'])+
        pfSel20('pfBg','budget20','Typical budget per client per year',['Under £25k','£25k to £100k','£100k to £250k','£250k to £1m','Over £1m'])+
        pfF20('pfMn','min20','Minimum engagement','e.g. Three months, or a £20k project'))}
  if(k==='want'){const t=types19();const rv=P.rev20||[];const A=mkAllowed19();const multi=!A||A.length>1;const pir=P.piRegions||['uk'];
    const steps=[['Sectors',P.sectors.length],['Kind of brand',t.length||rv.length],['Where',1],['Who you talk to',P.roles.length],['Problems you solve',P.problems.length]];const dn=steps.filter(s=>s[1]).length;
    const grp=(id,title,sub,body,n)=>'<details class="pf20-q20"'+(PF_OPEN20[id]!==false?' open':'')+' ontoggle="PF_OPEN20[\''+id+'\']=this.open"><summary><span class="pf20-qn'+(n?' on':'')+'">'+(n?ico('check'):'')+'</span><span class="grow"><b>'+title+'</b><small>'+sub+'</small></span><em>'+(n?n+' chosen':'Not set')+'</em></summary><div class="pf20-qb">'+body+'</div></details>';
    return pfHd20('Who you <span class="serif">want.</span>','The brands Nora finds for you. The more you set, the sharper your list.')+
      '<div class="pf20-prog"><div class="pf20-progb"><i style="width:'+Math.round(dn/steps.length*100)+'%"></i></div><span>'+dn+' of '+steps.length+' set'+(dn<steps.length?'. Finish these for a sharper list.':'. Nice and sharp.')+'</span></div>'+
      grp('sec','Sectors','Pick as many as you like.','<div class="pf20-opt">'+Object.keys(L_SECTORS).map(s=>{const o=P.sectors.includes(s);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'sectors\',\''+s+'\')">'+(o?'✓ ':'')+esc(secLabel(s))+'</button>'}).join('')+'</div>',P.sectors.length)+
      grp('kind','What kind of brands','Their size, and the revenue they turn over.',
        '<small class="pf20-sub">Size</small><div class="pf20-opt">'+TYPE19.map(([x,l])=>{const o=t.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="typeToggle19(\''+x+'\')">'+(o?'✓ ':'')+esc(l)+'</button>'}).join('')+'<button type="button" class="chip'+(!t.length?' on':'')+'" onclick="typeToggle19(\'any\')">Any size</button></div>'+
        '<small class="pf20-sub">Brand revenue</small><div class="pf20-opt">'+REV20.map(([x,l])=>{const o=rv.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfRev20(\''+x+'\')">'+(o?'✓ ':'')+esc(l)+'</button>'}).join('')+'</div>',t.length+rv.length)+
      grp('where','Where','The markets you work in'+(multi?'':' and the part of the UK you focus on')+'.',
        (multi?'<small class="pf20-sub">Markets</small><div class="pf20-opt">'+GEO19.filter(([x])=>x!=='row'&&(!A||A.includes(x))).map(([x,l])=>{const o=pir.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="piReg18(\''+x+'\')">'+(o?'✓ ':'')+esc(l)+'</button>'}).join('')+'</div>':'')+
        (!multi||pir.includes('uk')?'<div class="field" style="margin-top:10px"><label for="pfRg">'+(multi?'In the UK':'Where in the UK')+'</label><select class="inp" id="pfRg" style="max-width:320px" onchange="pfRegion20(this.value)">'+Object.entries(L_REGIONS).map(([x,l])=>'<option value="'+x+'"'+(P.region===x?' selected':'')+'>'+esc(x==='any'?'Anywhere in the UK':l)+'</option>').join('')+'</select></div>':''),multi?pir.length:1)+
      grp('roles','Who you talk to','The roles that buy what you sell.','<div class="pf20-opt">'+Object.entries(L_ROLES).map(([x,r])=>{const o=P.roles.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'roles\',\''+x+'\')">'+(o?'✓ ':'')+esc(r.label)+'</button>'}).join('')+'</div>',P.roles.length)+
      grp('probs','Problems you solve','Open a group and pick the ones you fix best.','<div class="pf20-dd">'+Object.entries(L_PROB_GROUPS).map(([g,gl])=>{const K=Object.keys(L_PROBLEMS).filter(x=>L_PROBLEMS[x].g===g);const n=K.filter(x=>P.problems.includes(x)).length;
        return '<details'+(n?' open':'')+'><summary><span>'+esc(gl)+'</span>'+(n?'<em>'+n+'</em>':'')+'</summary><div class="pf20-opt">'+K.map(x=>{const o=P.problems.includes(x);return '<button type="button" class="chip'+(o?' on':'')+'" aria-pressed="'+o+'" onclick="pfTog20(\'problems\',\''+x+'\')">'+(o?'✓ ':'')+esc(L_PROBLEMS[x].label)+'</button>'}).join('')+'</div></details>'}).join('')+'</div>',P.problems.length)}
  if(k==='ideal20')return pfHd20('Your ideal <span class="serif">client.</span>','The client you would take ten more of. Nora uses this to rank brands. Who you talk to is set in <button class="lnk" onclick="go(\'agency\',\'want\')">Who you want</button>.')+
      pfF20('pfId','ideal20','Describe them','e.g. A UK challenger brand with a new marketing director and a board asking for growth',3)+
      '<div class="ag18-g">'+pfF20('pfDs','dealsize20','A typical first project or retainer','e.g. £40k project, then £15k a month')+pfF20('pfCy','cycle20','How long they usually take to decide','e.g. 6 to 10 weeks from first meeting')+'</div>'+
      ls20('redflags20','Red flags, and who is not a fit',{max:6,ph:'e.g. Procurement-led tenders with no chemistry meeting',sugg:['One-off social posts','Tenders with no chemistry meeting','No marketing lead in place','Budget under our minimum','Wants free pitch work']});
  if(k==='sell')return pfHd20('How you <span class="serif">sell.</span>','The detail a good new business director carries in their head. Short, separate answers.')+
      ls20('pains','The problems you remove',{max:3,ph:'e.g. They spend more on media every year and get less back',hint:'What is going wrong for a brand before they call you. Three is ideal.'})+
      ls20('triggers','Moments that make them need you now',{ph:'e.g. A new marketing director',hint:'Plato watches for these in the news and signals.',sugg:['A new marketing director','A rebrand','A merger or acquisition','Falling market share','A pitch coming up','New funding','A product launch','Moving into a new market']})+
      ls20('numbers','Numbers you would shout about',{max:5,ph:'e.g. Average client stays four years',hint:'Real numbers only. Otis quotes these word for word.'})+
      ls20('rivals','Who you come up against',{ph:'e.g. Big network agencies',sugg:['Big network agencies','In-house teams','Freelancers','Specialist boutiques','Consultancies','Doing nothing']})+
      ls20('winBy','How you win against them',{max:3,ph:'e.g. We move in weeks, not quarters'});
  if(k==='offer20')return pfHd20('The <span class="serif">offer.</span>','What you put on the table so a brand has a reason to talk now. Easier Sales and Otis build your openers from these.')+
      ls20('offers20','What you can offer a brand',{max:5,ph:'e.g. A free audit of their last campaign',sugg:['A free audit of their last campaign','A 90 minute workshop','A point of view on their category','A benchmark against their rivals','A quick win in 30 days']})+
      ls20('doors20','Door openers',{max:5,ph:'e.g. Research we ran on their audience',hint:'Something useful you can send before anyone asks for a meeting.',sugg:['An idea for their next launch','Research we ran on their audience','A short video teardown of their site','A one page plan for their next quarter','An invite to our next event']})+
      ls20('ways20','Ways in',{ph:'e.g. A warm intro',sugg:['A warm intro','An event we are both at','A webinar','A LinkedIn conversation','A shared client','A podcast invite','A round table']})+
      pfBox20('send','The next step','What you ask a warm brand to do.',
        '<div class="pf20-opt">'+CX_CTA.map(c=>'<button type="button" class="chip'+(X.cta===c[0]?' on':'')+'" aria-pressed="'+(X.cta===c[0])+'" onclick="cxSet(\'cta\',\''+c[0]+'\');go(\'agency\',\'offer20\',true)">'+esc(c[1])+'</button>').join('')+'</div>'+
        '<div class="ag18-g" style="margin-top:12px"><div class="field"><label for="pfBk">Booking link</label><input class="inp" id="pfBk" value="'+esc(X.booking||'')+'" placeholder="e.g. calendly.com/sam-brightside/20min" onchange="cxSet(\'booking\',this.value.trim())"></div>'+
        pfF20('pfCt','cta20','In your words','e.g. A 30 minute call to walk through what we found',0)+'</div>');
  return f.apply(this,arguments)}})();
const PF_OPEN20={};
function pfTog20(k,v){const P=wantProf();const a=(P[k]||[]).slice();P[k]=a.includes(v)?a.filter(x=>x!==v):a.concat(v);if(k==='problems')P.problem=P.problems[0]||'';if(k==='discs')P.discipline=P.discs[0]||'';save();try{syncSoon&&syncSoon()}catch(e){}go('agency',VIEW_ARG,true)}
function pfRegion20(v){const P=wantProf();P.region=v||'any';save();go('agency','want',true)}
pfRev20=function(k){const P=wantProf();const L=(P.rev20||[]).slice();P.rev20=L.includes(k)?L.filter(x=>x!==k):L.concat(k);save();go('agency',VIEW_ARG,true)};
function pfTone20(t){const I=pfI20();I.voice=t;S.compose.tone=t;save();go('agency','voice',true)}
function pfVoice20(a){const I=pfI20();if(a==='yes'){I.voiceOk20=1;I.voiceEd20=0}else if(a==='edit'){I.voiceEd20=1}else if(a==='cancel'){I.voiceEd20=0}else if(a==='save'){const v=($('#pfVn')||{}).value;if(v!=null)I.voiceNote=String(v).trim();I.voiceOk20=1;I.voiceEd20=0}save();go('agency','voice',true)}
function pfSvcSugg20(){const P=wantProf();return (P.discs||[]).map(k=>DISC[k]&&DISC[k].l).filter(Boolean).slice(0,6)}
/* team from LinkedIn */
async function pfTeamLi20(u){u=String(u||'').trim();if(!/linkedin\.com\/in\//i.test(u)){toast('Paste a LinkedIn profile link, like linkedin.com/in/jane-smith');return}
  const I=pfI20();const li=u.replace(/^(?!https?:)/,'https://').replace(/[?#].*$/,'');if(I.team20.some(m=>m.li&&m.li.replace(/\/$/,'').toLowerCase()===li.replace(/\/$/,'').toLowerCase())){toast('They are already on your team');return}
  const m={name:'',role:'',li,busy:1};I.team20.push(m);save();go('agency','team20',true);
  try{if(DEMO_MODE||!(typeof isLive==='function'&&isLive())){await new Promise(r=>setTimeout(r,900));const s=li.replace(/\/$/,'').split('/').pop().replace(/-[0-9a-f]{5,}$/i,'').split('-').filter(w=>!/\d/.test(w));m.name=s.map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');toast('In your own workspace Plato reads their role from LinkedIn. Add it here for now.')}
    else{const j=await api('cocheck',{method:'POST',body:{person:li,agency:S.setup.agency||''}});if(j.name){m.name=j.name;m.role=j.role||'';if(j.linkedin)m.li=j.linkedin;toast('Added '+j.name+(j.role?', '+j.role:''))}else toast('LinkedIn did not show their details. Add their name and role by hand.')}}
  catch(e){toast('Could not read that profile. Add their name and role by hand.')}
  delete m.busy;I.team=I.team20.filter(x=>x.name).map(x=>x.name+(x.role?' ('+x.role+')':'')).join(', ');save();if(VIEW==='agency')go('agency','team20',true)}
(function(){const f=pfTeam20;pfTeam20=function(){f.apply(this,arguments);const I=pfI20();I.team=I.team20.filter(x=>x.name).map(x=>x.name+(x.role?' ('+x.role+')':'')).join(', ');save()}})();
/* client tiles */
function pfClTile20(){const I=pfI20();if(!I.clients20.length&&I.clients)I.clients20=pfClients20();I.clients20.push({name:'',domain:''});save();go('agency','clients20',true);setTimeout(()=>{const L=$$('.pf20-ct .pf20-cl input');const e=L[L.length-2];e&&e.focus()},60)}
function pfClName20(i,v){const I=pfI20();if(!I.clients20.length&&I.clients)I.clients20=pfClients20();const c=I.clients20[i];if(!c)return;c.name=String(v||'').trim();if(c.name&&!c.domain&&typeof DOMAINS!=='undefined'&&DOMAINS[c.name])c.domain=DOMAINS[c.name];pfClSync20();save();go('agency','clients20',true);pfClDomains20()}
(function(){const f=pfClSync20;pfClSync20=function(){const I=pfI20();const C=I.clients20.filter(c=>c.name);const st=C.filter(c=>c.star);I.clients=(st.length?st:C).slice(0,10).map(c=>c.name).join(', ')}})();
function pfSec20(i,k,v){const I=pfI20();I.secT20=I.secT20||String(I.clientSectors20||'').split(/,\s*/).filter(Boolean).map(n=>({name:n,years:''}));
  if(i<0){I.secT20.push({name:'',years:''})}else if(k===null){I.secT20.splice(i,1)}else if(I.secT20[i]){I.secT20[i][k]=String(v||'').trim()}
  I.clientSectors20=I.secT20.filter(s=>s.name).map(s=>s.name+(s.years?' ('+s.years+' years)':'')).join(', ');save();go('agency','clients20',true);
  if(i<0)setTimeout(()=>{const L=$$('.pf20-st input[list]');const e=L[L.length-1];e&&e.focus()},60)}
/* case study logos */
function pfCaseDom20(c){const n=norm(c.client||'');if(!n)return '';const m=pfClients20().find(x=>x.domain&&norm(x.name)===n);if(m)return m.domain;if(typeof DOMAINS!=='undefined'&&DOMAINS[c.client])return DOMAINS[c.client];return ''}
function pfCase20(i,v){const c=cx18().cases[i];if(!c)return;c.domain=String(v||'').trim().replace(/^https?:\/\/(www\.)?/,'').replace(/\/.*$/,'');save();go('agency','cases',true)}
function pfImg20(file,cb){if(!file)return;if(file.size>3e6){toast('Use an image under 3MB');return}const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,240/im.width,120/im.height);const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.width*s));cv.height=Math.max(1,Math.round(im.height*s));cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);cb(cv.toDataURL('image/png'))};im.src=rd.result};rd.readAsDataURL(file)}
function pfCaseImg20(i,file){pfImg20(file,d=>{const c=cx18().cases[i];if(c){c.img=d;save();go('agency','cases',true)}})}
/* partnerships and accreditations */
function pfPartFrom20(){const I=pfI20();return String(I.accred20||'').split(/,|\n/).map(s=>s.trim()).filter(Boolean).map(n=>({name:n,domain:''}))}
function pfPt20(i,k,v){const I=pfI20();if(!I.partners20)I.partners20=pfPartFrom20();if(i<0)I.partners20.push({name:'',domain:''});else if(k===null)I.partners20.splice(i,1);else if(I.partners20[i])I.partners20[i][k]=k==='domain'?String(v||'').trim().replace(/^https?:\/\/(www\.)?/,'').replace(/\/.*$/,''):String(v||'').trim();
  I.accred20=I.partners20.filter(p=>p.name).map(p=>p.name).join(', ');save();go('agency','awards20',true);if(i<0)setTimeout(()=>{const L=$$('.pf20-ct .pf20-cl input');const e=L[L.length-2];e&&e.focus()},60)}
function pfPtImg20(i,file){pfImg20(file,d=>{const I=pfI20();if(!I.partners20)I.partners20=pfPartFrom20();if(I.partners20[i]){I.partners20[i].img=d;save();go('agency','awards20',true)}})}
/* the hero: one tidy logo inside the ring */
(function(){const f=pfHero20;pfHero20=function(){return String(f.apply(this,arguments)).replace('Your Plato permissionless profile','Your Agency Profile')}})();

/* ── the PDF, drawn like the other downloads ── */
function pfLogoSrc20(c){if(c.img)return c.img;if(!c.domain&&!c.name)return '';return '/api/logo?v=7&n='+encodeURIComponent(c.name||'')+'&d='+encodeURIComponent(c.domain||'')}
function pfImgT20(src,ms){return Promise.race([imgFrom(src),new Promise(r=>setTimeout(()=>r(null),ms||4000))])}
async function pfPages20(){try{await Promise.all(['800 20px "DM Sans"','700 20px "DM Sans"','500 20px "DM Sans"','italic 400 20px "DM Serif Display"'].map(f=>document.fonts.load(f)))}catch(e){}
  const C=pdfCol();const need=['chart','star','grid','trophy','crown','people','target','megaphone','gift','pound','check','user','link','pin','calendar','chat','send','bulb','flag','heart','clock','layers','bolt'];const IM={};
  await Promise.all(need.flatMap(k=>[C.brand,'#ffffff',C.ink,C.mute].map(async col=>{IM[k+col]=await iconImg(k,col)})));
  const I=pfI20(),X=cx18();const live=!DEMO_MODE&&typeof isLive==='function'&&isLive();
  const cl=pfClients20().filter(c=>c.name);const st=cl.filter(c=>c.star);const CL=(st.length?st.concat(cl.filter(c=>!c.star)):cl).slice(0,18);
  const cases=X.cases.filter(c=>c.client).slice(0,4);const parts=(I.partners20||pfPartFrom20()).filter(p=>p.name).slice(0,8);
  const lg=async c=>{const s=c.img||(live?pfLogoSrc20(c):'');return s?await pfImgT20(s):null};
  const o={logo:await imgFrom(S.brand&&S.brand.logo),cl:await Promise.all(CL.map(lg)),cs:await Promise.all(cases.map(c=>lg({name:c.client,domain:c.domain||pfCaseDom20(c),img:c.img}))),pt:await Promise.all(parts.map(lg)),CL,cases,parts};
  const pages=[pfpCover20,pfpWhy20,pfpProof20,pfpPeople20,pfpWant20];const out=[];
  for(let i=0;i<pages.length;i++){const cv=document.createElement('canvas');cv.width=Math.round(PW*PS);cv.height=Math.round(PH*PS);const x=cv.getContext('2d');x.scale(PS,PS);
    const D=pdfDraw(x,C,IM);D.R(0,0,PW,PH,C.bg);pages[i](D,o);if(i)pfpFoot20(D,i+1,pages.length);out.push(cv.toDataURL('image/jpeg',.92))}return out}
function pfName20(){return S.setup.agency&&S.setup.agency!=='Your agency'?S.setup.agency:'Your agency'}
function pfpFoot20(D,n,N){const C=D.C;D.line(44,PH-40,PW-44,PH-40,C.rule,1);D.T(pfName20()+'  ·  Agency profile',44,PH-20,{s:12,w:600,c:C.mute,max:700});D.T('Made with Plato by Scope & Lens  ·  '+n+' of '+N,PW-44,PH-20,{s:12,w:600,c:C.mute,al:'right'})}
function pfpHead20(D,k,title,sub){const C=D.C;D.T(k,44,70,{s:15,w:700,c:C.brand});D.T(title,44,122,{s:44,w:800});if(sub)D.wrap(sub,44,152,760,20,{s:15,c:C.mute},2)}
function pfpLogo20(D,im,name,a,b,w,h){const C=D.C,x=D.x;D.R(a,b,w,h,'#ffffff',C.rule,1);if(im){const r=im.width/im.height;let iw=w-24,ih=iw/r;if(ih>h-36){ih=h-36;iw=ih*r}x.drawImage(im,a+(w-iw)/2,b+(h-22-ih)/2+2,iw,ih)}
  else{D.circ(a+w/2,b+(h-22)/2+2,Math.min(20,(h-30)/2),C.soft);D.T(initials(name),a+w/2,b+(h-22)/2+7,{s:13,w:800,al:'center',c:C.brand})}D.T(name,a+w/2,b+h-9,{s:10.5,w:600,al:'center',c:C.mute,max:w-12})}
function pfpList20(D,ic,label,L,a,b,w,maxN,lines){const C=D.C;if(!L.length)return b;D.iconDot(ic,a+12,b-5,12,C.soft,C.brand);D.T(label,a+32,b,{s:15,w:800});let y=b+26;
  L.slice(0,maxN||3).forEach((t,i)=>{D.R(a,y-13,3,lines>1?34:18,C.brand);y=D.wrap(t,a+14,y,w-14,18,{s:13.5,c:C.ink2},lines||2)+8});return y+6}
function pfpChips20(D,L,a,b,w){const C=D.C;let cx=a,cy=b;L.forEach(t=>{const tw=D.W(t,{s:12.5,w:600})+22;if(cx+tw>a+w){cx=a;cy+=32}if(cy>b+32*4)return;D.R(cx,cy,tw,26,C.paper,C.rule,1);D.T(t,cx+11,cy+17.5,{s:12.5,w:600});cx+=tw+8});return cy+36}
function pfpCover20(D,o){const C=D.C,x=D.x;const I=pfI20(),X=cx18();const name=pfName20();
  D.R(0,0,540,PH,C.brand);x.save();x.globalAlpha=.16;D.circ(470,120,190,'#ffffff');D.circ(80,760,140,'#ffffff');x.restore();x.save();x.globalAlpha=.25;D.circ(420,640,90,null,'#ffffff',2);x.restore();
  if(o.logo){const r=o.logo.width/o.logo.height,h=56,w=Math.min(220,h*r);D.R(52,52,w+24,h+24,'#ffffff');x.drawImage(o.logo,64,64,w,h)}
  else{D.circ(84,84,32,C.on);D.T(initials(name),84,91,{s:20,w:800,al:'center',c:C.brand})}
  D.T('Agency profile',56,290,{s:18,w:700,c:C.on});const y=D.wrap(name,56,350,430,56,{s:54,w:800,c:C.on},3);
  const u=ls20Get('uvp')[0];if(u)D.wrap(u,56,y+14,420,26,{s:20,w:500,c:C.on},4);
  D.T([I.website,I.location,I.founded?'Founded '+I.founded:''].filter(Boolean).join('  ·  '),56,PH-60,{s:14,w:600,c:C.on,max:440});
  D.T('At a glance',600,96,{s:15,w:700,c:C.brand});
  const team=I.team20.filter(m=>m.name).length;const k=[['grid',pfClients20().filter(c=>c.name).length,'clients'],['trophy',X.cases.filter(c=>c.client).length,'case studies'],['crown',ls20Get('awards').length,'awards'],I.teamYears20?['clock',I.teamYears20,'years of experience']:['people',team||I.size||'',team?'people you will meet':'people']];
  k.forEach((v,i)=>{const bx=600+i*137;D.card(bx,116,122,112);D.iconDot(v[0],bx+30,148,17,C.soft,C.brand);D.T(String(v[1]||'-'),bx+16,200,{s:String(v[1]).length>4?24:36,w:800,max:100});D.T(v[2],bx+16,218,{s:12,c:C.mute,max:100})});
  let yy=pfpList20(D,'star','What we are best at',ls20Get('uvp'),600,300,530,3,2);
  const sv=ls20Get('services').map(s=>s.split(/:\s/)[0]);if(sv.length){D.iconDot('layers',612,yy+4,12,C.soft,C.brand);D.T('Services',632,yy+9,{s:15,w:800});pfpChips20(D,sv.slice(0,14),600,yy+26,530)}}
function pfpWhy20(D){const C=D.C;const I=pfI20(),P=wantProf();
  pfpHead20(D,'Why brands choose us','Why us, in short',ls20Get('different')[0]||'');
  let y=pfpList20(D,'bolt','What makes us different',ls20Get('different'),44,220,520,3,2);
  y=pfpList20(D,'flag','Our first move with a new client',ls20Get('solution'),44,Math.max(y,240)+6,520,3,2);
  pfpList20(D,'target','How we win',ls20Get('winBy'),44,Math.max(y,240)+6,520,3,2);
  const N=ls20Get('numbers');let ry=220;if(N.length){D.iconDot('chart',626,ry-5,12,C.soft,C.brand);D.T('Numbers we shout about',646,ry,{s:15,w:800});ry+=18;
    N.slice(0,4).forEach((t,i)=>{const bx=614+(i%2)*262,by=ry+Math.floor(i/2)*102;D.card(bx,by,248,88);D.wrap(t,bx+14,by+30,220,19,{s:15,w:700},3)});ry+=Math.ceil(Math.min(4,N.length)/2)*102+20}
  const D2=(P.discs||[]).map(k=>(DISC[k]||{}).l).filter(Boolean);if(D2.length){D.iconDot('star',626,ry-5,12,C.soft,C.brand);D.T('What we do best',646,ry,{s:15,w:800});ry=pfpChips20(D,D2.slice(0,12),614,ry+16,520)+6}
  const kv=[['How we work',I.model20],['Typical budget',I.budget20],['Minimum',I.min20]].filter(v=>pfTxt20(v[1]));
  if(kv.length&&ry<PH-140){kv.forEach((v,i)=>{const bx=614+i*176;D.card(bx,ry,164,70,null,false);D.T(v[0],bx+12,ry+24,{s:11.5,w:700,c:C.mute});D.wrap(v[1],bx+12,ry+46,140,16,{s:14,w:700},2)})}}
function pfpProof20(D,o){const C=D.C;const I=pfI20();
  pfpHead20(D,'Clients and proof','Who we work with',I.clientSectors20?'Our best work is in '+I.clientSectors20+'.':'');
  const n=o.CL.length;const cols=6,w=(PW-88-(cols-1)*12)/cols,h=74;o.CL.forEach((c,i)=>{if(i>=12)return;pfpLogo20(D,o.cl[i],c.name,44+(i%cols)*(w+12),196+Math.floor(i/cols)*(h+12),w,h)});
  const top=196+Math.ceil(Math.min(12,n)/cols)*(h+12)+(n?22:0);
  if(o.cases.length){D.iconDot('trophy',56,top-5,12,C.soft,C.brand);D.T('Case studies',76,top,{s:15,w:800});const cw=(PW-88-(o.cases.length-1)*16)/o.cases.length;const ch=Math.min(300,PH-60-(top+18));
    o.cases.forEach((c,i)=>{const bx=44+i*(cw+16),by=top+18;D.card(bx,by,cw,ch-10);pfpLogo20(D,o.cs[i],c.client,bx+14,by+14,96,62);D.T(c.client,bx+124,by+40,{s:16,w:800,max:cw-136});
      let yy=by+100;if(pfTxt20(c.problem))yy=D.wrap(c.problem,bx+14,yy,cw-28,17,{s:12.5,c:C.mute},2)+4;if(pfTxt20(c.did))yy=D.wrap(c.did,bx+14,yy,cw-28,17,{s:13,c:C.ink2},3)+6;
      if(pfTxt20(c.result)){D.R(bx+14,yy-4,3,40,C.accent);D.wrap(c.result,bx+26,yy+10,cw-40,17,{s:13.5,w:700},2)}})}}
function pfpPeople20(D,o){const C=D.C;const I=pfI20();const T=I.team20.filter(m=>m.name);
  pfpHead20(D,'The people and the credentials','Who brands will meet',I.teamYears20?I.teamYears20+' years of experience between us.':'');
  let y=200;if(T.length){const cols=4,w=(PW-88-(cols-1)*14)/cols;T.slice(0,8).forEach((m,i)=>{const bx=44+(i%cols)*(w+14),by=y+Math.floor(i/cols)*92;D.card(bx,by,w,78,null,false);D.circ(bx+36,by+39,22,C.brand);D.T(initials(m.name),bx+36,by+45,{s:15,w:800,al:'center',c:C.on});D.T(m.name,bx+70,by+34,{s:15,w:800,max:w-80});D.T(m.role||'',bx+70,by+54,{s:12.5,c:C.mute,max:w-80})});y+=Math.ceil(Math.min(8,T.length)/cols)*92+24}
  const A=ls20Get('awards');let ly=y;if(A.length){ly=pfpList20(D,'crown','Awards',A,44,y+6,520,5,1)}
  if(o.parts.length){D.iconDot('check',626,y+1,12,C.soft,C.brand);D.T('Partnerships and accreditations',646,y+6,{s:15,w:800});const w=124,h=70;o.parts.forEach((p,i)=>{if(i>=8)return;pfpLogo20(D,o.pt[i],p.name,614+(i%4)*(w+8),y+24+Math.floor(i/4)*(h+10),w,h)})}}
function pfpWant20(D){const C=D.C;const I=pfI20(),P=wantProf(),X=cx18();
  pfpHead20(D,'Who we want to work with','The brands we are built for',pfTxt20(I.ideal20));
  const ch=[].concat(P.sectors.map(secLabel),types19().map(k=>(TYPE19.find(x=>x[0]===k)||[,''])[1]),(P.rev20||[]).map(revLabel20),(P.roles||[]).map(k=>((L_ROLES[k]||{}).label||'').split(' or ')[0])).filter(Boolean);
  let y=pfpChips20(D,ch.slice(0,16),44,184,PW-88)+12;
  const pr=(P.problems||[]).map(k=>(L_PROBLEMS[k]||{}).label).filter(Boolean);const pains=ls20Get('pains');
  let ly=pfpList20(D,'bulb','The problems we remove',pains.length?pains:pr,44,y+12,520,3,2);
  const trg=ls20Get('triggers');if(trg.length&&ly<PH-140){D.iconDot('bolt',56,ly+1,12,C.soft,C.brand);D.T('When brands need us',76,ly+6,{s:15,w:800});pfpChips20(D,trg.slice(0,8),44,ly+22,520)}
  let ry=pfpList20(D,'gift','What we offer',ls20Get('offers20'),614,y+12,530,3,1);
  ry=pfpList20(D,'send','Door openers',ls20Get('doors20'),614,ry+4,530,3,1);
  const cta=pfTxt20(I.cta20)||((CX_CTA.find(c=>c[0]===X.cta)||[])[1]||'');if(cta&&ry<PH-120){D.R(614,ry+4,530,74,C.brand);D.T('The next step',632,ry+30,{s:12.5,w:700,c:C.on});D.wrap(cta,632,ry+54,494,18,{s:16,w:800,c:C.on},2)}}
async function pfExport20(){toast('📄 Drawing your profile…');try{const jpgs=await pfPages20();const blob=makePDF(jpgs);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=pfName20().replace(/\W+/g,'-').toLowerCase()+'-agency-profile.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('📄 Your profile is downloading')}catch(e){toast('Could not draw the PDF. Try again.')}}
async function pfPreview20(){modal('<div class="pf20-pv"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px"><h2 style="margin:0">Your agency profile, as a PDF</h2><button class="btn btn-primary btn-sm" onclick="pfExport20()">'+ico('download')+'Download PDF</button></div><div id="pf20Pv" class="pf20-pvp"><p class="muted small"><span class="sp18"></span> Drawing your pages…</p></div></div>');
  try{const jpgs=await pfPages20();const e=$('#pf20Pv');if(e)e.innerHTML=jpgs.map((j,i)=>'<img src="'+j+'" alt="Page '+(i+1)+'">').join('')}catch(e){const el=$('#pf20Pv');if(el)el.innerHTML='<p class="small">Could not draw the preview.</p>'}}
