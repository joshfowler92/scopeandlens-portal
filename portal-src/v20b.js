/* ═══════════ v20b: decision-maker searches that finish ═══════════
   The workspace was being saved to the server again and again while the previous saves were still uploading.
   A big workspace took minutes to upload, the saves piled up, and the LinkedIn search queued behind them until it timed out.
   Now: one save at a time, squeezed small first, skipped when nothing changed, and held while a search is running.
   A search that the LinkedIn side drops for a moment is tried again once, quietly. */
let AMP_BUSY20=0;
(function(){const f=ampCall;ampCall=async function(){AMP_BUSY20++;try{return await f.apply(this,arguments)}finally{AMP_BUSY20=Math.max(0,AMP_BUSY20-1)}}})();
function searchBusy20(){try{return AMP_BUSY20>0||(typeof DM_BUSY18==='object'&&Object.keys(DM_BUSY18).length>0)}catch(e){return false}}
async function holdForSearch20(){const t0=Date.now();while(searchBusy20()&&Date.now()-t0<150000)await new Promise(r=>setTimeout(r,700))}
/* the save itself: gzip it (a workspace shrinks to a fraction of its size), and skip it if nothing has changed */
let SAVED_SIG20='';
async function gz20(text){const s=new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));return await new Response(s).arrayBuffer()}
async function putState20(body){const sig=hsh(JSON.stringify(Object.assign({},body,{state:Object.assign({},body.state,{savedAt:''})})));if(sig===SAVED_SIG20)return {ok:true,same:true};
  const raw=JSON.stringify(body);const h={};if(SESSION&&SESSION.token)h.Authorization='Bearer '+SESSION.token;let payload=raw;
  if(typeof CompressionStream==='function'){try{payload=await gz20(raw);h['Content-Type']='application/octet-stream';h['X-Body-Encoding']='gzip'}catch(e){payload=raw}}
  if(typeof payload==='string')h['Content-Type']='application/json';
  const r=await fetch('/api/state',{method:'PUT',headers:h,body:payload,credentials:'same-origin'});const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||('Request failed ('+r.status+')'));SAVED_SIG20=sig;return j}
(function(){const f=api;api=function(path,opts){if(path==='state'&&opts&&opts.method==='PUT'&&opts.body)return putState20(opts.body);return f.apply(this,arguments)}})();
/* one save at a time; a change made while one is uploading goes up straight after it */
let SP20=null,SP20_AGAIN=false;
(function(){const f=syncPush;syncPush=function(){const args=arguments;if(SP20){SP20_AGAIN=true;return SP20}
  SP20=(async()=>{try{await holdForSearch20();await f.apply(this,args)}finally{SP20=null;if(SP20_AGAIN){SP20_AGAIN=false;setTimeout(()=>syncPush(),2000)}}})();return SP20};
  try{window.syncPush=syncPush}catch(e){}})();
/* a search the LinkedIn side drops for a moment: wait a few seconds and try once more before telling anyone */
const AMP_BLIP20=/did not work just then|try again in a minute|taking longer than usual|could not be reached|Request failed \(50[234]\)/i;
(function(){const f=ampFindPeople;ampFindPeople=async function(a){try{return await f.apply(this,arguments)}catch(e){const m=String((e&&e.message)||e||'');if(!AMP_BLIP20.test(m))throw e;
    await new Promise(r=>setTimeout(r,6000));try{return await f.apply(this,arguments)}catch(e2){const m2=String((e2&&e2.message)||e2||'');
      if(AMP_BLIP20.test(m2))throw new Error('Nora could not finish the search just now, twice. Nothing was lost. Try this agency or brand again in a few minutes.');throw e2}}}})();
