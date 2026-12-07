/* ═══════════ v20u: a livelier, tidier sidebar ═══════════ */
let SDF20=(()=>{try{return localStorage.getItem('plato-sdf20')==='1'}catch(e){return false}})();
function sdf20Toggle(){SDF20=!SDF20;try{localStorage.setItem('plato-sdf20',SDF20?'1':'0')}catch(e){}sdf20Apply()}
function sdf20Apply(){const f=$('.sd18-foot');if(!f)return;f.classList.toggle('min',SDF20);const b=$('#sdf20');if(b){b.setAttribute('aria-expanded',String(!SDF20));b.querySelector('b').textContent=SDF20?'Show menu':'Hide menu'}}
function sdf20Ensure(){const ft=$('.sd18-foot');if(ft&&!$('#sdf20'))ft.insertAdjacentHTML('afterbegin','<button class="sdf20" id="sdf20" onclick="sdf20Toggle()" aria-expanded="true">'+ico('chev')+'<b>Hide menu</b></button>');sdf20Apply()}
renderShell=(function(f){return function(){const r=f.apply(this,arguments);try{sdf20Ensure()}catch(e){}return r}})(renderShell);
refreshNav=(function(f){return function(){const r=f.apply(this,arguments);try{sdf20Ensure()}catch(e){}return r}})(refreshNav);

/* ═══════════ LinkedIn data export: who you already know at the brands you want ═══════════
   Read in the browser. Only the people who work at your prospects are kept; nothing else leaves the page. */
async function unzip20(buf){const d=new DataView(buf);let e=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-70000);i--){if(d.getUint32(i,true)===0x06054b50){e=i;break}}if(e<0)throw new Error('That does not look like a zip file');
  const n=d.getUint16(e+10,true);let p=d.getUint32(e+16,true);const out={};const td=new TextDecoder();
  for(let k=0;k<n;k++){const meth=d.getUint16(p+10,true),csz=d.getUint32(p+20,true),nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),off=d.getUint32(p+42,true);
    const name=td.decode(new Uint8Array(buf,p+46,nl));p+=46+nl+xl+cl;const base=name.split('/').pop();if(!/^(connections|messages)\.csv$/i.test(base))continue;
    const lnl=d.getUint16(off+26,true),lxl=d.getUint16(off+28,true);const raw=new Uint8Array(buf,off+30+lnl+lxl,csz);
    out[base.toLowerCase()]=meth===0?td.decode(raw):await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()}return out}
function csv20(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(f);rows.push(r);r=[];f=''}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
function liTable20(t,want){const R=csv20(t);const h=R.findIndex(r=>r.some(c=>want.test(c)));if(h<0)return [];const H=R[h].map(x=>x.trim().toLowerCase());return R.slice(h+1).filter(r=>r.length>2).map(r=>Object.fromEntries(H.map((k,i)=>[k,(r[i]||'').trim()])))}
async function liImport20(files){const st=$('#liX20s');const say=t=>{if(st)st.innerHTML=t};try{say('<span class="spin"></span> Reading your export…');let C='',M='';
  for(const f of files){if(/\.zip$/i.test(f.name)){const z=await unzip20(await f.arrayBuffer());C=C||z['connections.csv']||'';M=M||z['messages.csv']||''}else if(/connections/i.test(f.name))C=await f.text();else if(/messages/i.test(f.name))M=await f.text()}
  if(!C&&!M)throw new Error('Could not find Connections.csv or messages.csv in that file');
  const conns=liTable20(C,/^first name$/i);const msgs=liTable20(M,/^conversation id$/i);
  const orgs=new Map();const addOrg=(n,kind,id)=>{const k=k20(n);if(k&&k.length>1&&!orgs.has(k))orgs.set(k,{n,kind,id})};
  (S.campaigns||[]).forEach(c=>campTargets(c).forEach(a=>addOrg(a.name,'camp',a.id)));(S.accounts||[]).forEach(a=>addOrg(a.name,'acct',a.id));PROSPECTS.forEach(p=>addOrg(p.name,'pros'));
  const last={};msgs.forEach(m=>{const d=m.date||'';[m['sender profile url'],...(m['recipient profile urls']||'').split(/[,;]\s*/)].forEach(u=>{u=(u||'').replace(/\/$/,'').toLowerCase();if(!u)return;const x=last[u]=last[u]||{n:0,d:''};x.n++;if(d>x.d)x.d=d})});
  const hits=[];conns.forEach(c=>{const co=c.company||'';const k=k20(co);if(!k)return;let o=orgs.get(k);if(!o){for(const [kk,v] of orgs){if(kk.length>3&&(k===kk||k.startsWith(kk+' ')||kk.startsWith(k+' '))){o=v;break}}}if(!o)return;
    const u=(c.url||'').replace(/\/$/,'');const m=last[u.toLowerCase()]||null;hits.push({name:((c['first name']||'')+' '+(c['last name']||'')).trim(),role:c.position||'',li:u,email:c['email address']||'',on:c['connected on']||'',org:o.n,kind:o.kind,aid:o.id||'',msgs:m?m.n:0,lastMsg:m?m.d.slice(0,10):''})});
  S.liX20={at:new Date().toISOString(),total:conns.length,convs:Object.keys(last).length,hits:hits.slice(0,800)};save();say('');toast('✓ Matched '+hits.length+' of your '+conns.length.toLocaleString('en-GB')+' connections');go(VIEW,VIEW_ARG,true)}
  catch(e){say('<span class="warn">'+esc(e.message||String(e))+'</span>')}}
function liPanel20(){const X=S.liX20;const how='<details class="lix20-how"><summary>'+ico('info')+'How to get your LinkedIn export</summary><ol><li>On LinkedIn, open <b>Me</b>, then <b>Settings &amp; Privacy</b>, then <b>Data privacy</b>.</li><li>Choose <b>Get a copy of your data</b>, tick <b>Connections</b> and <b>Messages</b>, and press <b>Request archive</b>.</li><li>LinkedIn emails you a link, usually within 10 minutes. Download the zip.</li><li>Drop the zip here. Plato reads it in your browser and keeps only the people who work at your prospects.</li></ol><a href="https://www.linkedin.com/mypreferences/d/download-my-data" target="_blank" rel="noopener">Open LinkedIn’s download page '+ico('arrow')+'</a></details>';
  const drop='<label class="lix20-drop">'+ico('upload')+'<span><b>'+(X?'Upload a newer export':'Upload your LinkedIn export')+'</b><small>The zip LinkedIn sends you, or Connections.csv and messages.csv</small></span><input type="file" accept=".zip,.csv" multiple hidden onchange="liImport20([...this.files])"></label><div id="liX20s" class="small"></div>';
  if(!X)return '<section class="lix20"><div class="lix20-h"><span class="lix20-i">'+logo({name:'LinkedIn',domain:'linkedin.com'},34)+'</span><div class="grow"><h3>Who do you already know?</h3><p>Upload your LinkedIn export and Plato finds your connections at the brands you are targeting, and who you have already messaged, so you start warm.</p></div></div>'+drop+how+'</section>';
  const H=X.hits;const grp={};H.forEach(h=>{(grp[h.org]=grp[h.org]||[]).push(h)});const order=Object.keys(grp).sort((a,b)=>{const r=g=>g[0].kind==='camp'?0:g[0].kind==='acct'?1:2;return r(grp[a])-r(grp[b])||grp[b].length-grp[a].length});
  const inCamp=H.filter(h=>h.kind==='camp').length;
  return '<section class="lix20"><div class="lix20-h"><span class="lix20-i">'+logo({name:'LinkedIn',domain:'linkedin.com'},34)+'</span><div class="grow"><h3>'+H.length+' people you know at your prospects</h3><p>'+(inCamp?inCamp+' work at brands in your campaigns. ':'')+'From '+X.total.toLocaleString('en-GB')+' connections and '+X.convs.toLocaleString('en-GB')+' conversations, read '+esc(fmtAgo20(X.at))+'.</p></div></div>'+
    '<div class="lix20-g">'+order.slice(0,40).map((o,i)=>{const L=grp[o];const k=L[0].kind;return '<div class="lix20-o" style="--i:'+i+'"><div class="lix20-oh">'+logo(o,30)+'<b>'+esc(o)+'</b><em class="'+k+'">'+(k==='camp'?'In a campaign':k==='acct'?'On your list':'A prospect')+'</em></div>'+
      L.slice(0,6).map(h=>{const a=findAccountByName(h.org);const has=a&&(a.people||[]).some(p=>(p.li&&h.li&&p.li.replace(/\/$/,'')===h.li)||norm(p.name)===norm(h.name));
        return '<div class="lix20-p"><div class="grow"><b>'+esc(h.name)+'</b><small>'+esc(h.role||'Role not shared')+(h.msgs?' · '+h.msgs+' message'+(h.msgs===1?'':'s')+(h.lastMsg?', last '+esc(fmtYM(h.lastMsg.slice(0,7))):''):' · Connected '+esc(h.on))+'</small></div>'+(h.li?'<a class="icon-btn" href="'+esc(h.li)+'" target="_blank" rel="noopener" title="Check their profile">'+ico('linkedin')+'</a>':'')+
          (has?'<span class="lix20-ok">'+ico('check')+'Attached</span>':'<button class="btn btn-line btn-xs" onclick="liAttach20(\''+jsq(h.li||h.name)+'\')">'+ico('plus')+'Attach</button>')+'</div>'}).join('')+(L.length>6?'<small class="muted">and '+(L.length-6)+' more</small>':'')+'</div>'}).join('')+'</div>'+drop+'</section>'}
function liAttach20(key){const h=(S.liX20&&S.liX20.hits||[]).find(x=>x.li===key||x.name===key);if(!h)return;
  modal('<div class="ac20"><h2>Attach '+esc(h.name)+' to '+esc(h.org)+'</h2><p class="sub">Check it is the right person, then confirm their details. Plato adds them to the brand, so outreach goes to someone you already know.</p>'+
    '<div class="field"><label>Name</label><input class="inp" id="la20n" value="'+esc(h.name)+'"></div><div class="field"><label>Role</label><input class="inp" id="la20r" value="'+esc(h.role)+'"></div>'+
    '<div class="field"><label>LinkedIn profile</label><div class="row" style="gap:8px"><input class="inp grow" id="la20l" value="'+esc(h.li)+'">'+(h.li?'<a class="btn btn-line btn-sm" href="'+esc(h.li)+'" target="_blank" rel="noopener">'+ico('linkedin')+'Check</a>':'')+'</div></div>'+
    '<div class="field"><label>Email</label><input class="inp" id="la20e" type="email" value="'+esc(h.email)+'" placeholder="Only if they shared it with you"></div>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Cancel</button><button class="btn btn-primary" onclick="liAttachGo20(\''+jsq(key)+'\')">'+ico('check')+'Confirm and attach</button></div></div>')}
function liAttachGo20(key){const h=(S.liX20.hits||[]).find(x=>x.li===key||x.name===key);if(!h)return;const a=ensureAccount(h.org,{});a.people=a.people||[];
  const p={id:uid(),name:$('#la20n').value.trim()||h.name,role:$('#la20r').value.trim(),li:$('#la20l').value.trim(),email:$('#la20e').value.trim(),known20:1,src:'LinkedIn connection'};
  const ex=a.people.find(x=>norm(x.name)===norm(p.name));if(ex)Object.assign(ex,{role:p.role||ex.role,li:p.li||ex.li,email:p.email||ex.email,known20:1});else a.people.unshift(p);save();closeOverlays();toast('✓ '+p.name+' attached to '+h.org);go(VIEW,VIEW_ARG,true)}
VIEWS.launch=(function(f){return function(){const h=String(f.apply(this,arguments));return h+liPanel20()}})(VIEWS.launch);

/* ═══════════ Insights & Signals: two feeds, brands you target and brands you do not yet ═══════════ */
INS18F.scope=INS18F.scope==='all'?'new':INS18F.scope;
insNews18=(function(f){return function(){const L=f.apply(this,arguments);return INS_NEW20?L.filter(x=>!x.on):L}})(insNews18);
let INS_NEW20=false;
VIEWS.insights=(function(f){return function(a){if(a==='agencies')return f.apply(this,arguments);const sc=INS18F.scope;let all=[];INS_NEW20=false;try{const k=INS18F.scope;INS18F.scope='all';all=insNews18();INS18F.scope=k}catch(e){}
  const nOn=all.filter(x=>x.on).length,nNew=all.length-nOn;if(sc==='new')INS18F.scope='all';INS_NEW20=sc==='new';let h;try{h=String(f.apply(this,arguments))}finally{INS18F.scope=sc;INS_NEW20=false}
  const tabs='<div class="in20-tabs">'+[['mine','On your campaigns',nOn,'target'],['new','Not targeted yet',nNew,'radar']].map(([k,l,n,ic])=>'<button class="'+(sc===k?'on':'')+'" onclick="INS18F.scope=\''+k+'\';go(\'insights\',null,true)">'+ico(ic)+'<span>'+l+'</span><em>'+n+'</em></button>').join('')+'</div>';
  h=h.replace(/<label><small>Brands<\/small><select name="scope"[\s\S]*?<\/select><\/label>/,'');
  return h.replace('<div class="ib18">',tabs+'<div class="ib18">')}})(VIEWS.insights);
insItem18=(function(f){return function(x){let h=String(f.apply(this,arguments));if(!x.on){const q="'"+jsq(x.p.name)+"'";h=h.replace('<h3>','<button class="btn btn-primary btn-xs ip20-add" onclick="addToCamp20('+q+')">'+ico('plus')+'Add to campaign</button><h3>')}return h}})(insItem18);

/* ═══════════ Reports: hover and colour ═══════════ */

/* ═══════════ Cards show the media agency and spend from Plato Prospect & Pitch Intelligence ═══════════ */
incRow18=(function(f){return function(p){if(p&&p.intel&&intelOn())return f.apply(this,arguments);const e=typeof int2Of==='function'?int2Of(p&&p.name):null;
  if(!e||!(e.ag||e.uk||e.usd))return f.apply(this,arguments);
  const sp=e.uk?money20(e.uk)+' UK media'+(e.tr!=null&&Math.abs(e.tr)>=0.1?' · '+(e.tr>0?'up ':'down ')+Math.abs(Math.round(e.tr*100))+'%':''):e.usd?'$'+e.usd+'m global media':'';
  return '<div class="pb-inc" data-tip="Nielsen Ad Intel and COMvergence">'+(e.ag?logo({name:e.ag,__ag:1},22):ico('people'))+'<span><small>Media agency'+(e.since?' · since '+e.since:'')+'</small><b>'+esc(e.ag||'Not known')+'</b></span>'+(sp?'<em class="yrs sp20">'+esc(sp)+'</em>':'')+'</div>'}})(incRow18);
