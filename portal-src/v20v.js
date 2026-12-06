/* ═══════════ v20v: every Nielsen advertiser, matched to every brand Plato shows ═══════════
   Nielsen lists legal and trading names, so most brands do not match by name alone. The server scores every advertiser,
   accepts only clear-cut matches, and has Claude confirm the rest. Results arrive in the background and fill the cards. */
INT2.m={};INT2.nl=null;let INT2Q=[],INT2BUSY=false;
int2Load=(function(f){return async function(){await f.apply(this,arguments);try{if(INT2.on&&!INT2.nl){const j=await api('intel?v2=index');INT2.nl=j.nl||null}}catch(e){}int2Scan()}})(int2Load);
function nlEntry20(p){if(!p)return null;const Y=['2021','2022','2023','2024','2025','2026'];const y=p.y||[];const at=i=>y[i]||0;
  const uy=at(4)?'2025':at(3)?'2024':at(5)?'2026':'';const uk=uy?at(Y.indexOf(uy)):0;const tr=at(3)>0&&at(4)>0?Math.round((at(4)-at(3))/at(3)*1000)/1000:null;
  const ag=/in.?house|direct.*house/i.test(p.ag||'')?'In-house':(p.ag||'');const rec=(p.mv||[]).some(m=>m.y>=2025);
  let est='',why=[];if((p.t||0)>=50000){let sc=0;
    if(ag&&ag!=='In-house'&&p.since&&+p.since<=2022){sc++;why.push([1,'With '+ag+' since '+p.since+(p.since==='2021'?' or earlier':'')+', and a long tenure often comes up for review'])}else if(ag)why.push([0,ag==='In-house'?'Buys its media in-house':'With '+ag+' since '+p.since]);
    if(tr!=null&&Math.abs(tr)>=0.3){sc++;why.push([1,'UK spend '+(tr>0?'rose':'fell')+' '+Math.abs(Math.round(tr*100))+'% last year, a shift that often prompts a rethink'])}else if(tr!=null)why.push([0,'UK spend steady year on year']);
    if(rec){sc--;why.push([0,'Moved agency recently, so less likely to move again soon'])}
    est=sc>=2?'High':sc>=1?'Moderate':'Unlikely'}
  return {k:p.k,n:p.n,uk,uy,tr,ag,since:p.since,mv:(p.mv||[]).length?p.mv[p.mv.length-1].y:'',est,nl:1,
    prof:{ys:Object.fromEntries(Y.map((k,i)=>[k,at(i)]).filter(([k,v],i)=>v||y.slice(0,i).some(Boolean))),mix:p.mx||{},mv:p.mv||[],why,ag,nl:1}}}
function int2Res20(name){const k=k20(name);const m=INT2.m[k];return m&&m.p?m.p:null}
int2Of=(function(f){return function(name){const r=f.apply(this,arguments);if(r)return r;const p=int2Res20(name);if(!p)return null;if(INT2.map&&INT2.map.has(p.k)){const e=INT2.map.get(p.k);return e}
  return INT2.m[k20(name)].e||(INT2.m[k20(name)].e=nlEntry20(p))}})(int2Of);
int2P=(function(f){return function(name){const r=f.apply(this,arguments);if(r)return r;const p=int2Res20(name);if(!p)return null;if(INT2.map&&INT2.map.has(p.k))return INT2.prof[p.k]||nlEntry20(p).prof;
  const e=int2Of(name);return e&&e.prof||null}})(int2P);
int2Prof=(function(f){return async function(names){await f.apply(this,arguments);const ks=[...new Set(names.map(n=>{const p=int2Res20(n);return p&&INT2.map&&INT2.map.has(p.k)?p.k:null}).filter(Boolean))].filter(k=>!(k in INT2.prof));
  for(let i=0;i<ks.length;i+=25){const part=ks.slice(i,i+25);try{const j=await api('intel?v2=p&k='+encodeURIComponent(part.join('|')));part.forEach(k=>INT2.prof[k]=(j.profiles||{})[k]||null)}catch(e){}}}})(int2Prof);
/* which names still need matching: every brand Plato can show you */
function int2Scan(){if(!INT2.on||!INT2.nl)return;const seen=new Set(INT2Q.map(x=>x.k));const add=(n,dom,sub,city)=>{if(!n)return;const k=k20(n);if(!k||seen.has(k)||k in INT2.m||(INT2.map&&INT2.map.has(k)))return;seen.add(k);INT2Q.push({k,name:n,domain:dom||'',sub:sub||'',city:city||''})};
  (S.campaigns||[]).forEach(c=>campTargets(c).forEach(a=>add(a.name,a.domain,a.sub,a.city)));
  if(S.fm20)fmAll20(true).forEach(p=>add(p.name,DOMAINS[p.name]||p.domain,p.sub,p.city));
  PROSPECTS.forEach(p=>add(p.name,DOMAINS[p.name]||p.domain,p.sub,p.city));(S.accounts||[]).forEach(a=>add(a.name,a.domain,a.sub,a.city));int2Pump()}
async function int2Pump(){if(INT2BUSY||!INT2Q.length)return;INT2BUSY=true;let got=0;
  try{while(INT2Q.length){const B=[INT2Q.splice(0,8),INT2Q.splice(0,8)].filter(b=>b.length);
    await Promise.all(B.map(async b=>{try{const j=await api('intel?v2=match',{method:'POST',body:{items:b.map(x=>({name:x.name,domain:x.domain,sub:x.sub,city:x.city}))}});
      if(j&&j.enabled===false){INT2Q=[];return}b.forEach(x=>{const p=(j.m||{})[x.name];if(p===undefined)return;INT2.m[x.k]={p:p||null};if(p)got++})}catch(e){}}));
    if(got)int2Refresh()}}finally{INT2BUSY=false}}
let INT2RT=0;function int2Refresh(){clearTimeout(INT2RT);INT2RT=setTimeout(()=>{try{if(['prospects','find20','insights','home'].includes(VIEW)&&!document.querySelector('#modal.on')&&!document.querySelector('details.dd20[open]'))go(VIEW,VIEW_ARG,true);const h=document.querySelector('.drawer.on .pk20 h2');if(h)brandFile20(h.textContent)}catch(e){}},700)}
go=(function(f){return function(){const r=f.apply(this,arguments);setTimeout(()=>{try{int2Scan()}catch(e){}},1500);return r}})(go);
/* opening a brand always tries to match it straight away */
brandFile20=(function(f){return function(name){const r=f.apply(this,arguments);try{const k=k20(name);if(INT2.on&&INT2.nl&&!(k in INT2.m)&&!(INT2.map&&INT2.map.has(k))){const p=PROSPECTS.find(x=>x.name===name)||{};INT2Q.unshift({k,name,domain:DOMAINS[name]||p.domain||'',sub:p.sub||'',city:p.city||''});int2Pump()}}catch(e){}return r}})(brandFile20);

/* ── Manage Access: the upload carries every Nielsen advertiser too ── */
int2Upload=async function(f){if(!f)return;const pg=$('#i2p');const say=t=>{if(pg)pg.textContent=t};try{say('Reading the file…');let txt;if(/\.gz$/i.test(f.name)){const ds=f.stream().pipeThrough(new DecompressionStream('gzip'));txt=await new Response(ds).text()}else txt=await f.text();
  const d=JSON.parse(txt);if(!d.index||!d.profiles)throw new Error('That is not the intelligence file');say('Uploading the index…');await api('intel?v2=1',{method:'POST',body:{step:'index',index:d.index,src:d.src,at:d.at}});
  const sh={};Object.entries(d.profiles).forEach(([k,v])=>{const c=/[a-z0-9]/.test(k[0])?k[0]:'_';(sh[c]=sh[c]||{})[k]=v});const ids=Object.keys(sh);
  for(let i=0;i<ids.length;i++){say('Uploading profiles '+(i+1)+' of '+ids.length+'…');await api('intel?v2=1',{method:'POST',body:{step:'shard',id:ids[i],profiles:sh[ids[i]]}})}
  if(d.nl&&d.nl.adv){const A=d.nl.adv;say('Uploading every Nielsen advertiser…');await api('intel?v2=1',{method:'POST',body:{step:'nlkeys',keys:A.map(a=>[a.k,a.t,a.n.includes('(')?1:0])}});
    const B=4000;for(let i=0;i*B<A.length;i++){say('Uploading Nielsen advertisers '+Math.min(A.length,(i+1)*B).toLocaleString('en-GB')+' of '+A.length.toLocaleString('en-GB')+'…');await api('intel?v2=1',{method:'POST',body:{step:'nlblock',id:i,adv:A.slice(i*B,(i+1)*B)}})}
    await api('intel?v2=1',{method:'POST',body:{step:'nlmeta',count:A.length}})}
  await api('intel?v2=1',{method:'POST',body:{step:'classify'}});
  say('Done. '+d.index.length.toLocaleString('en-GB')+' brands with full profiles'+(d.nl?' and '+d.nl.adv.length.toLocaleString('en-GB')+' Nielsen advertisers':'')+' loaded. Plato is sorting brands into sectors and matching your prospects in the background.');toast('✓ Intelligence loaded');INT2.nl=null;INT2.m={};int2Load()}catch(e){say('Could not load it: '+(e.message||e));toast('Could not load that file')}};
intelAdminLoad=(function(f){return async function(){await f.apply(this,arguments);try{const j=await api('intel?v2=index');const el=$('.i2a small');if(el&&j.meta)el.textContent=(j.meta.count||0).toLocaleString('en-GB')+' brands with full profiles'+(j.nl?', '+(j.nl.count||0).toLocaleString('en-GB')+' Nielsen advertisers':', Nielsen advertisers not loaded yet')+' · loaded '+String(j.meta.at).slice(0,10)+'. Upload plato-intel-v2.json.gz to refresh it.'}catch(e){}}})(intelAdminLoad);
