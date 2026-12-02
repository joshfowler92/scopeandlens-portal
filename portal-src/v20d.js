/* ═══════════ v20d: only the markets you sell into ═══════════
   The markets a person chooses in their agency profile (UK unless they add more), within what Scope & Lens allows them in the admin page,
   now decide every brand list and every count: best fit, A to Z, search, the sector counts and the "Where" chips.
   A brand whose location is not known yet stays out until Nora has checked it. */
function myMk20(){const P=(S&&S.setup&&S.setup.profile)||{};let m=(Array.isArray(P.piRegions)&&P.piRegions.length?P.piRegions:['uk']).slice();const A=mkAllowed19();if(A)m=m.filter(k=>A.includes(k));return m.length?m:(A||['uk'])}
function inMk20(p){try{if(AG20&&AG20.on)return true}catch(e){}return myMk20().includes(geo19(p))}
okGeo19=function(p){if(!inMk20(p))return false;return !PK19.geo||geo19(p)===PK19.geo};
(function(){const f=geoCounts19;geoCounts19=function(c){const n=f.apply(this,arguments);const M=myMk20();Object.keys(n).forEach(k=>{if(!M.includes(k))delete n[k]});return n}})();
(function(){const f=marketsRow19;marketsRow19=function(c){const M=myMk20();if(PK19.geo&&!M.includes(PK19.geo))PK19.geo='';
  const all=PROSPECTS.slice();let h;PROSPECTS.splice(0,PROSPECTS.length,...all.filter(inMk20));try{h=f.apply(this,arguments)}finally{PROSPECTS.splice(0,PROSPECTS.length,...all)}
  h=h.replace(/<button class="[^"]*" (?:aria-pressed="[^"]*" )?onclick="geoSet19\('([a-z]+)'\)">[\s\S]*?<\/button>/g,(m,k)=>M.includes(k)?m:'');
  if(M.length===1)h=h.replace(/(onclick="geoSet19\(''\)">)Anywhere/,'$1'+esc((typeof GEO19_L==='object'&&GEO19_L[M[0]])||'Your market'));
  return h}})();
