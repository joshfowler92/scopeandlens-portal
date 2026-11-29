
/* ═══════════ v19f: the agency directory opens reliably and fast; news refresh no longer drags you away ═══════════ */

/* the background news check on Insights used to toast, fetch every brand one by one, then jump to another page.
   Now it is quiet, runs a few at a time, never navigates, and never runs on the agency directory. */
let NEWSBG19=false;
async function newsBg19(){if(NEWSBG19)return;NEWSBG19=true;try{const c=curCamp();const tg=c?campTargets(c):[];let n=0;S.live.news=S.live.news||{};
  for(let i=0;i<tg.length;i+=4){await Promise.all(tg.slice(i,i+4).map(async a=>{try{const j=await api('news?company='+encodeURIComponent(a.name)+'&domain='+encodeURIComponent(domainOf(a)));S.live.news[a.name]={ts:new Date().toISOString(),items:j.items||[]};n+=(j.items||[]).length}catch(e){}}))}
  save();if(n&&VIEW==='insights'&&VIEW_ARG!=='agencies'&&!document.activeElement.closest('#view input,#view textarea'))go('insights',VIEW_ARG,true)}finally{NEWSBG19=false}}
VIEWS.insights_after=function(){try{if(VIEW_ARG==='agencies')return;if(API_INFO&&API_INFO.news&&myBrandSet().size){const last=S.live.newsTs?Date.parse(S.live.newsTs):0;if(Date.now()-last>6*36e5){S.live.newsTs=new Date().toISOString();save();setTimeout(newsBg19,1500)}}}catch(e){}};

/* the directory: one pass over the data, an index instead of a search per row, and remembered between redraws */
let ADC19={key:'',data:null};
function adKey19(){return (INTEL.rows||[]).length+'|'+JSON.stringify(mkAllowed19())+'|'+Object.keys((S&&S.geo19)||{}).length+'|'+PROSPECTS.length}
adData19=function(){const key=adKey19();if(ADC19.key===key&&ADC19.data)return ADC19.data;
  const byRow=new Map(),byName=new Map();PROSPECTS.forEach(p=>{if(p.intel)byRow.set(p.intel,p);byName.set(norm(p.name),p)});
  const M=new Map();const A=mkAllowed19();
  (INTEL.rows||[]).forEach(r=>{const ag=String(r.agency||'').trim();if(!ag||/^(in.?house|none|n\/a|unknown|-)$/i.test(ag))return;
    const p=byRow.get(r)||byName.get(norm(r.adv));let g=p?geo19(p):'';if(!g)g=geoOfCountry19(r.country)||(/\(sample\)/i.test(r.adv)?'uk':'unk');
    if(A&&!A.includes(g))return;const k=norm(ag);let o=M.get(k);if(!o){o={k,name:ag,holding:'',group:'',network:'',clients:[]};M.set(k,o)}
    o.holding=o.holding||r.holding||'';o.group=o.group||r.group||'';o.network=o.network||r.network||'';o.clients.push({r,g,p})});
  ADC19={key,data:[...M.values()]};return ADC19.data};
/* the client list opens a brand file only when we know the brand */
(function(){const f=adOpen19;adOpen19=function(k){try{return f.apply(this,arguments)}catch(e){toast('Could not open that agency just now')}}})();
/* if the data is still loading when you arrive, show that, then fill in */
(function(){const f=agencyDir19;agencyDir19=function(){if(typeof intelOn==='function'&&!intelOn()&&INTEL&&INTEL.src===''&&typeof isLive==='function'&&isLive()&&!INTEL._tried19){INTEL._tried19=1;
    Promise.resolve(INTEL.load&&INTEL.load()).then(()=>{try{intelAttach()}catch(e){}if(VIEW==='insights'&&VIEW_ARG==='agencies')go('insights','agencies',true)}).catch(()=>{});
    return secHead('insights','Agency <span class="serif">directory.</span>')+insTabs19('agencies')+'<div class="card empty"><span class="typing"><i></i><i></i><i></i></span> Loading the agencies…</div>'}
  return f.apply(this,arguments)}})();
