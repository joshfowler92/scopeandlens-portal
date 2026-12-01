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
/* Amplify allows one LinkedIn search every 20 seconds. Plato keeps to that itself, waits out any pause Amplify asks for,
   and tries a dropped search once more, so a pacing note never shows as a connection problem */
let LAST_FP20=0;const FP_GAP20=21000;
(function(){const f=ampCall;ampCall=async function(action){if(action==='find-people'){const wait=LAST_FP20+FP_GAP20-Date.now();if(wait>0)await new Promise(r=>setTimeout(r,wait));LAST_FP20=Date.now()}
  return f.apply(this,arguments)}})();
const AMP_BLIP20=/did not work just then|try again in a minute|taking longer than usual|could not be reached|Request failed \(50[234]\)/i;
const AMP_PACE20=/try again in (\d+) seconds?|between searches|never sees a burst/i;
(function(){const f=ampFindPeople;ampFindPeople=async function(a){let last='',blips=0;
  for(let i=0;i<4;i++){try{return await f.apply(this,arguments)}catch(e){const m=String((e&&e.message)||e||'');last=m;
    if(AMP_PACE20.test(m)&&!AMP_HOUR20.test(m)){const n=+((m.match(/try again in (\d+) seconds?/i)||[])[1]||20);LAST_FP20=Date.now()+n*1000-FP_GAP20+1500;continue}
    if(AMP_HOUR20.test(m))throw e;if(AMP_BLIP20.test(m)&&blips++<1)continue;
    if(AMP_BLIP20.test(m))throw new Error('Nora could not finish the search just now, twice. Nothing was lost. Try this one again in a few minutes.');throw e}}
  throw new Error(AMP_PACE20.test(last)?'Amplify is pacing searches to keep your account safe. Try this one again in a minute.':'Nora could not finish the search just now. Try again in a few minutes.')}})();

/* Amplify also allows 8 searches an hour. When it says the hour is used, Plato says so plainly, remembers when the next one can go,
   and does not spend a search asking again before then */
let AMP_NEXT20=0,AMP_NEXT_TXT20='';
const AMP_HOUR20=/searches in the last hour|most the app makes in an hour|next one can go at/i;
function hourMsg20(){return 'That is this hour’s 8 searches used. Amplify paces them so your account never looks like a rush. The next one can go at '+AMP_NEXT_TXT20+'. Your list is saved.'}
(function(){const f=ampFindPeople;ampFindPeople=async function(a){if(AMP_NEXT20&&Date.now()<AMP_NEXT20)throw new Error(hourMsg20());
  try{return await f.apply(this,arguments)}catch(e){const m=String((e&&e.message)||e||'');if(!AMP_HOUR20.test(m))throw e;
    const t=(m.match(/go at\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i)||[]);let at=Date.now()+30*60000;
    if(t[1]){const d=new Date();let h=+t[1]%12+(/pm/i.test(t[3]||'')?12:0);if(!t[3]&&+t[1]===12)h=12;d.setHours(h,+(t[2]||0),0,0);if(d.getTime()<Date.now()-60000)d.setDate(d.getDate()+1);at=d.getTime()}
    AMP_NEXT20=at;AMP_NEXT_TXT20=new Date(at).toLocaleTimeString('en-GB',{hour:'numeric',minute:'2-digit',hour12:true}).replace(' ','').toLowerCase();throw new Error(hourMsg20())}}})();
