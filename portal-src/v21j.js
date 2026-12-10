/* v21j: no website-screenshot covers (they show "Generating Preview"), no stray giant icons, and brands kept out of sectors they don't belong to */
covErr20=function(i){i.remove()};covErr18=function(i){i.remove()};
cover18=(function(f){return function(){return String(f.apply(this,arguments)).replace(/<img[^>]*mshots[^>]*>/g,'')}})(cover18);
/* travel and charity join the name checks, and the brand's own description counts too */
SECFIX21.push([/holidays?\b|airways|airlines?\b|\bflights?\b|cruises?\b|\bhotels?\b|travel\b|tui\b|jet2|easyjet|ryanair|virgin atlantic|british airways|eurostar|trainline|package holiday/i,'travel',['leisure']],
  [/dogs (&|and) cats|cats protection|\bcharity\b|\bhospice\b|\brspca\b|\brnli\b|\bnspcc\b|\boxfam\b|cancer research|macmillan|barnardo|\bshelter\b|red cross|save the children|\bwwf\b|british heart foundation|marie curie|samaritans|\btrust\b.*\b(fund|charity)|foundation\b|dogs trust|blue cross/i,'charity',['public']]);
sec21=(function(f){return function(p){const r=f.apply(this,arguments);if(r)return r;if(!p||!p.name)return null;const n=p.name+' '+(p.sub||'');
  for(const [re,k,ok] of SECFIX21.slice(3)){if(re.test(n)&&p.sector!==k&&!ok.includes(p.sector))return k}return null}})(sec21);
/* Just Found follows the sectors you have picked, like everything else */
isNew21=(function(f){return function(p){return f.apply(this,arguments)&&(typeof fmMatch20!=='function'||VIEW!=='find20'||fmMatch20(p))}})(isNew21);
fmList20=(function(f){return function(){try{secSweep21()}catch(e){}return f.apply(this,arguments)}})(fmList20);
/* "Couldn't find X on LinkedIn" is about the brand's LinkedIn page, not your account: ask for the right page and search again */
let DM_LAST21='';
findDM=(function(f){return function(aid){DM_LAST21=aid;return f.apply(this,arguments)}})(findDM);
noLinkedIn18=(function(f){return function(msg){const m=String(msg||'');if(/couldn.?t find .+ on linkedin|linkedin page to the company|company (page )?not found/i.test(m)&&DM_LAST21){const a=accountById(DM_LAST21);
  if(a){if(a.co20)a.co20.ok=false;save();modal('<h2>LinkedIn did not recognise '+esc(a.name)+'</h2><p class="sub">To find people, Nora searches the brand’s LinkedIn company page. The page Plato used for '+esc(a.name)+' did not match one on LinkedIn. That is common for sub-brands, which often sit under the parent company’s page.</p><p class="sub">Your LinkedIn connection is fine. Check the company page, then Nora will search again.</p><div class="modal-foot"><button class="btn btn-ghost" onclick="closeOverlays()">Not now</button><button class="btn btn-primary" onclick="closeOverlays();coConfirm20(\''+a.id+'\',()=>findDM(\''+a.id+'\'))">Check the LinkedIn page</button></div>');return}}
  return f.apply(this,arguments)}})(noLinkedIn18);
