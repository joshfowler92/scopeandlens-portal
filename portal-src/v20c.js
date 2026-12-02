/* ═══════════ v20c: confirm the company before Nora looks for its people ═══════════
   When a brand or agency goes on a list, Plato shows the LinkedIn company page and what Nora knows about the company,
   and asks the person to confirm it or paste the right page. Nora then searches that exact company,
   so she stops bringing back people from a different company with a similar name. */
const CO_Q20=[];let CO_OPEN20=null;
function liCo20(u){const m=String(u||'').trim().match(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/(company|school|showcase)\/([^/?#\s]+)/i);return m?'https://www.linkedin.com/'+m[1].toLowerCase()+'/'+decodeURIComponent(m[2]).toLowerCase()+'/':''}
function coHost20(d){return String(d||'').trim().replace(/^https?:\/\//i,'').replace(/^www\./i,'').replace(/[/?#].*$/,'').toLowerCase()}
function coGuess20(a){const n=String(a.name||'').replace(/\s*\(sample\)\s*$/i,'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');return n?'https://www.linkedin.com/company/'+n+'/':''}
function coOk20(a){return !!(a&&a.co20&&a.co20.ok)}
function coShort20(u){return String(u||'').replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')}
/* the card: what Nora has on the company */
function coCard20(a,d){const src={linkedin:'From the company’s public LinkedIn page',web:'Found by Nora with a web search',given:'The page you gave. LinkedIn did not show its details, so open it to check',guess:'Nora’s guess from the name. Open it to check',none:'Nora could not find a LinkedIn page. Paste the right one below'}[d.source]||'';
  const dom=d.domain||domainOf(a);const rows=[['Name on LinkedIn',d.name],['What they do',d.about],['Industry',d.industry],['Size',d.size],['Head office',d.hq],['Followers',d.followers],['Website on LinkedIn',d.website]].filter(r=>r[1]);
  const clash=d.website&&dom&&coHost20(d.website)!==coHost20(dom)&&!coHost20(d.website).includes(coHost20(dom).split('.')[0]);
  return '<div class="co20-card"><div class="co20-top">'+logo(a,44)+'<div class="grow"><b>'+esc(d.name||a.name)+'</b>'+
    (d.linkedin?'<a href="'+esc(d.linkedin)+'" target="_blank" rel="noopener">'+ico('linkedin')+esc(coShort20(d.linkedin))+'</a>':'<span class="muted">No LinkedIn page yet</span>')+
    (dom?'<a href="https://'+esc(coHost20(dom))+'" target="_blank" rel="noopener">'+ico('link')+esc(coHost20(dom))+'</a>':'')+'</div></div>'+
    (src?'<p class="co20-src'+(d.source==='guess'||d.source==='none'||d.source==='given'?' warn':'')+'">'+esc(src)+'</p>':'')+
    (clash?'<p class="co20-src warn">The website on this LinkedIn page ('+esc(coHost20(d.website))+') is not the one Nora has ('+esc(coHost20(dom))+'). One of them is probably the wrong company.</p>':'')+
    (rows.length?'<dl class="co20-dl">'+rows.map(r=>'<dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd>').join('')+'</dl>':'')+'</div>'}
function coModal20(a,d,busy){const dom=coHost20(d.domain||domainOf(a));
  return '<div class="co20" data-aid="'+esc(a.id)+'"><h2>Is this the right company?</h2><p class="sub">Nora finds decision makers through the company’s LinkedIn page. Check this is <b>'+esc(a.name)+'</b> before she searches. If it is not, paste the right page.</p>'+
    '<div id="co20Card">'+(busy?'<div class="co20-card co20-busy">'+agentFace('prospects',36,{badge:false})+'<span>Nora is finding '+esc(a.name)+' on LinkedIn…</span></div>':coCard20(a,d))+'</div>'+
    '<div class="field"><label for="co20Li">LinkedIn company page</label><div class="row" style="gap:8px"><input class="inp" id="co20Li" placeholder="https://www.linkedin.com/company/…" value="'+esc(d.linkedin||'')+'" onkeydown="if(event.key===\'Enter\'){event.preventDefault();coRecheck20()}"><button class="btn btn-line btn-sm" onclick="coRecheck20()">'+ico('search')+'Check</button></div>'+
    '<small class="hint">Wrong one? <a href="https://www.linkedin.com/search/results/companies/?keywords='+encodeURIComponent(String(a.name).replace(/\s*\(sample\)\s*$/i,''))+'" target="_blank" rel="noopener">Search LinkedIn for '+esc(a.name)+'</a>, open the right company and paste its address here.</small></div>'+
    '<div class="field"><label for="co20Web">Website</label><input class="inp" id="co20Web" placeholder="brand.co.uk" value="'+esc(dom)+'"></div>'+
    '<div class="modal-foot"><button class="btn btn-ghost" onclick="coSkip20()">Not now</button><button class="btn btn-primary" id="co20Ok" onclick="coSave20()"'+(busy?' disabled':'')+'>'+ico('check')+'Yes, this is right</button></div></div>'}
let CO_D20={};
async function coLook20(a,li){if(!li){const p=PROSPECTS.find(x=>norm(x.name)===norm(a.name));if(p&&p.li20)li=p.li20}if(!isLive()){const g=li||coGuess20(a);return {linkedin:g,source:li?'given':'guess'}}
  try{return await api('cocheck',{method:'POST',body:{name:String(a.name).replace(/\s*\(sample\)\s*$/i,''),domain:domainOf(a),linkedin:li||undefined}})}catch(e){toast(esc(e.message||'Could not check that page'));return {linkedin:li||'',source:li?'given':'none'}}}
async function coConfirm20(aid,then){const a=accountById(aid);if(!a)return then&&then();if(CO_OPEN20&&!document.querySelector('#modal .co20'))CO_OPEN20=null;
  if(CO_OPEN20&&CO_OPEN20.aid!==aid){if(!CO_Q20.some(q=>q.aid===aid))CO_Q20.push({aid,then});return}
  CO_OPEN20={aid,then};const have=a.co20&&a.co20.linkedin?a.co20:null;CO_D20=have?Object.assign({},have):{};
  modal(coModal20(a,CO_D20,!have));if(have)return;
  const d=await coLook20(a,'');if(!CO_OPEN20||CO_OPEN20.aid!==aid)return;CO_D20=Object.assign({domain:domainOf(a)},d);if(d.website&&!domainOf(a))CO_D20.domain=d.website;
  const c=$('#co20Card');if(c)c.innerHTML=coCard20(a,CO_D20);const i=$('#co20Li');if(i&&!i.value)i.value=CO_D20.linkedin||'';const w=$('#co20Web');if(w&&!w.value&&CO_D20.domain)w.value=coHost20(CO_D20.domain);const b=$('#co20Ok');if(b)b.disabled=false}
async function coRecheck20(){if(!CO_OPEN20)return;const a=accountById(CO_OPEN20.aid);const raw=($('#co20Li')||{}).value||'';const li=liCo20(raw);
  if(!li){toast('Paste a LinkedIn company page, like linkedin.com/company/name');return}
  const c=$('#co20Card');if(c)c.innerHTML='<div class="co20-card co20-busy">'+agentFace('prospects',36,{badge:false})+'<span>Reading that page…</span></div>';
  const d=await coLook20(a,li);if(!CO_OPEN20)return;CO_D20=Object.assign({domain:($('#co20Web')||{}).value||domainOf(a)},d,{linkedin:li});
  if(c)c.innerHTML=coCard20(a,CO_D20);const w=$('#co20Web');if(w&&d.website&&!w.value)w.value=coHost20(d.website)}
function coNext20(){const n=CO_Q20.shift();if(n)setTimeout(()=>coConfirm20(n.aid,n.then),250)}
function coSkip20(){CO_OPEN20=null;closeOverlays();coNext20()}
function coSave20(){if(!CO_OPEN20)return;const {aid,then}=CO_OPEN20;const a=accountById(aid);const raw=($('#co20Li')||{}).value||'';const li=liCo20(raw);
  if(raw.trim()&&!li){toast('That is not a LinkedIn company page. It should look like linkedin.com/company/name');return}
  if(!li){toast('Paste the company’s LinkedIn page so Nora searches the right company');return}
  const dom=coHost20(($('#co20Web')||{}).value||'');const prev=a.co20&&a.co20.linkedin;
  if(li!==CO_D20.linkedin)CO_D20={linkedin:li,source:'given'};
  a.co20=Object.assign({},CO_D20,{ok:1,linkedin:li,domain:dom,at:new Date().toISOString()});
  if(dom){a.domain=dom;DOMAINS[a.name]=dom;const p=PROSPECTS.find(x=>norm(x.name)===norm(a.name));if(p)p.domain=dom}
  save();CO_OPEN20=null;closeOverlays();
  toast(prev&&prev!==li&&a.people.length?'Saved. Search again and Nora will look at the right company. Remove anyone who is not at '+esc(a.name)+'.':'Saved. Nora will search '+esc(a.co20.name||a.name)+' on LinkedIn.');
  try{if(VIEW==='prospects'||VIEW==='people'||VIEW==='accounts')go(VIEW,VIEW_ARG,true)}catch(e){}
  if(then)setTimeout(then,150);else coNext20()}
/* whenever a company goes on a list, by any route (a card, a search, the brand page, adding a brand you know, adding the best in one go), confirm it */
const CO_SEEN20=new Set(),CO_INIT20=new Set();
function coWatch20(){try{if(!S||!S.campaigns)return;S.campaigns.forEach(c=>{const ids=c.targets||[];
    if(!CO_INIT20.has(c.id)){CO_INIT20.add(c.id);ids.forEach(id=>CO_SEEN20.add(c.id+':'+id));return}
    if(c.id!==S.cur){ids.forEach(id=>CO_SEEN20.add(c.id+':'+id));return}
    ids.forEach(id=>{const k=c.id+':'+id;if(CO_SEEN20.has(k))return;CO_SEEN20.add(k);const a=accountById(id);if(a&&!coOk20(a))setTimeout(()=>coConfirm20(id),500)})})}catch(e){}}
(function(){const f=save;save=function(){const r=f.apply(this,arguments);setTimeout(coWatch20,0);return r}})();
setTimeout(coWatch20,1500);
/* and before Nora searches for its people */
(function(){const f=findDM;findDM=function(aid){const a=accountById(aid);if(a&&!coOk20(a)){coConfirm20(aid,()=>findDM(aid));return}return f.apply(this,arguments)}})();
/* the search itself uses the confirmed page, name and website */
function coFor20(name){const n=norm(String(name||''));return (S.accounts||[]).find(a=>a.co20&&a.co20.ok&&(norm(a.name)===n||norm(a.co20.name||'')===n))||null}
(function(){const f=ampCall;ampCall=function(action,payload){if(action==='find-people'&&payload){const a=coFor20(payload.company);
    if(a){const li=a.co20.linkedin;const slug=(li.match(/\/(?:company|school|showcase)\/([^/]+)/)||[])[1]||'';
      payload=Object.assign({},payload,{company:a.co20.name||payload.company,companyName:a.co20.name||payload.company,companyLinkedin:li,companyLinkedinUrl:li,linkedinCompanyUrl:li,companySlug:slug,domain:a.co20.domain||payload.domain});
      const args=[...arguments];args[1]=payload;return f.apply(this,args)}}
  return f.apply(this,arguments)}})();
(function(){const f=coMatch18;coMatch18=function(co,a){if(f.apply(this,arguments))return true;if(a&&a.co20&&a.co20.name)return f(co,{name:a.co20.name,domain:a.co20.domain});return false}})();
/* on each company in Find decision makers: the page Nora will use, with a way to change it */
(function(){const f=dmCard;dmCard=function(a){const h=f.apply(this,arguments);try{const ok=coOk20(a);
  const line='<div class="co20-line'+(ok?' ok':'')+'">'+ico(ok?'check':'linkedin')+(ok?'<span>Searching <a href="'+esc(a.co20.linkedin)+'" target="_blank" rel="noopener">'+esc(coShort20(a.co20.linkedin))+'</a></span>':'<span>Company page not confirmed yet</span>')+
    '<button class="btn btn-ghost btn-xs" onclick="coConfirm20(\''+a.id+'\')">'+(ok?'Change':'Confirm it')+'</button></div>';
  const i=h.indexOf('</header>');return i>0?h.slice(0,i+9)+line+h.slice(i+9):h+line}catch(e){return h}}})();
