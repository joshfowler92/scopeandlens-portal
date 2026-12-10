/* v21q: every brand in the sector it really belongs to.
   1. Plato's own brand list moves to the 22 sectors (fashion, alcohol, restaurants, leisure and so on had been folded into broader ones).
   2. Every brand Find More prospects turns up is checked against what the company really sells before it is shown.
      Anything that belongs elsewhere is dropped from this search and filed under its true sector instead.
   3. Brands already found, and brands already in campaigns, are re-checked quietly in the background. */
const SEC22={
  'JD Sports':'fashion','Gymshark':'fashion','Boden':'fashion','Mountain Warehouse':'fashion','FatFace':'fashion','Seasalt Cornwall':'fashion','Lush':'fashion','Superdry':'fashion','Schuh':'fashion','ASOS':'fashion','Joe Browns':'fashion','Freemans':'fashion','The White Company':'fashion','Frasers Group':'fashion','Superdrug':'fashion',
  'Greggs':'restaurants','Leon':'restaurants',"McDonald's UK":'restaurants','Five Guys UK':'restaurants','Wingstop UK':'restaurants','ASK Italian':'restaurants','Mitchells & Butlers':'restaurants',
  'Thatchers Cider':'alcohol','BrewDog':'alcohol','St Austell Brewery':'alcohol','Hall & Woodhouse':'alcohol',
  'Gousto':'fmcg',
  'Hollywood Bowl Group':'leisure','Merlin Entertainments':'leisure','Everyman Cinemas':'leisure','Ambassador Theatre Group':'leisure','Whitbread (Premier Inn)':'leisure','Travelodge':'leisure',
  'National Express':'travel','FirstGroup':'travel','Stagecoach':'travel',
  'Aviva':'insurance','LV=':'insurance','Admiral':'insurance','Staysure':'insurance',
  'The Gym Group':'wellbeing','PureGym':'wellbeing','Nuffield Health':'wellbeing','Bulk':'wellbeing','Myprotein':'wellbeing',
  'Rightmove':'property','Kingfisher':'property','Dunelm':'property','Wates':'property',
  'Auto Trader':'auto','Cleo':'finance','MONY Group':'finance','Frontier Developments':'gaming','Team17':'gaming','Royal Kennel Club':'charity'};
function secStatic22(){try{PROSPECTS.forEach(p=>{const k=SEC22[p.name];if(k&&L_SECTORS[k])p.sector=k});(S.accounts||[]).forEach(a=>{const k=SEC22[a.name];if(k&&L_SECTORS[k])a.sk=k})}catch(e){}}
secStatic22();setTimeout(secStatic22,1500);

/* what each brand really sells, checked once and remembered */
function cls22(){return S.cls22||(S.cls22={})}
function cls22Apply(p){const v=cls22()[norm(p.name)];if(!v||v.x)return false;let ch=false;if(v.s&&L_SECTORS[v.s]&&p.sector!==v.s){p.sector=v.s;ch=true}if(v.sub&&(!p.sub||p.via20==='intel'||/^advertiser$/i.test(p.sub))&&p.sub!==v.sub){p.sub=v.sub;ch=true}return ch}
async function cls22Run(list,cap){if(DEMO_MODE||!(typeof isLive==='function'&&isLive()))return 0;const C=cls22();const seen=new Set();
  const todo=list.filter(p=>p&&p.name&&!C[norm(p.name)]&&!seen.has(norm(p.name))&&seen.add(norm(p.name))).slice(0,cap||75);if(!todo.length)return 0;let n=0;const B=[];for(let i=0;i<todo.length;i+=25)B.push(todo.slice(i,i+25));
  for(let i=0;i<B.length;i+=3){await Promise.all(B.slice(i,i+3).map(async b=>{try{const j=await api('discover',{method:'POST',body:{classify:b.map(p=>({name:p.name,domain:p.domain||DOMAINS[p.name]||'',sub:p.via20==='intel'?'':(p.sub||'')}))}});
    (j.classified||[]).forEach(r=>{if(!r||!r.name)return;const k=norm(r.name);if(!b.some(p=>norm(p.name)===k))return;C[k]={s:L_SECTORS[r.sector]?r.sector:'',sub:String(r.sub||'').slice(0,60),a:r.agency?1:0,t:Date.now()};n++;
      const e=typeof int2Of==='function'&&int2Of(r.name);if(e&&C[k].s)e.sec=C[k].s})}catch(e){}}))}
  if(n)save();return n}

/* Find More: check before showing, and never offer a brand the check has already placed elsewhere */
(function(){const f=fmIntel20;fmIntel20=function(pr,known,max){const C=cls22();const L=f.call(this,pr,known,(max||10)*4);
  return L.filter(p=>{const v=C[norm(p.name)];if(!v||v.x)return true;return !v.a&&v.s&&pr.secs.includes(v.s)}).map(p=>{const e=int2Of(p.name);if(e&&e.sub)p.sub=e.sub;cls22Apply(p);return p}).slice(0,max||10)}})();
async function vfy22(got,pr){if(!got||!got.length||!live20())return;const h=document.querySelector('.fm20-scan h3');if(h)h.textContent='Checking each brand really is in '+fmSec20();
  await cls22Run(got,75);const C=cls22();
  for(let i=got.length-1;i>=0;i--){const p=got[i];const v=C[norm(p.name)];if(!v||v.x)continue;if(v.a||!v.s||!pr.secs.includes(v.s)){got.splice(i,1);continue}cls22Apply(p)}}
(function(){try{const src=fmGoIn20.toString();const hook='try{await Promise.all(jobs)}catch(e){}';if(!src.includes(hook))return;
  fmGoIn20=(0,eval)('('+src.replace(hook,hook+'try{await vfy22(got,pr)}catch(e){}')+')')}catch(e){}})();

/* everything already found or in a campaign gets the same check, quietly */
let SW22=0;
async function sweep22(){if(SW22>2||DEMO_MODE||!(typeof isLive==='function'&&isLive()))return;SW22++;
  const L=[].concat(PROSPECTS.filter(p=>p.via20),(S.foundPros||[]),(S.accounts||[]).map(a=>({name:a.name,domain:a.domain||DOMAINS[a.name]||'',sub:a.sub||''})));
  const n=await cls22Run(L,100);let ch=0;
  PROSPECTS.forEach(p=>{if(cls22Apply(p))ch++});(S.foundPros||[]).forEach(p=>{if(cls22Apply(p))ch++});
  (S.accounts||[]).forEach(a=>{const v=cls22()[norm(a.name)];if(v&&!v.x&&v.s&&L_SECTORS[v.s]&&a.sk!==v.s){a.sk=v.s;ch++}});
  if(ch){save();if(['find20','prospects','insights','signals'].includes(VIEW)&&!(document.activeElement&&document.activeElement.closest('#view input,#view textarea')))go(VIEW,VIEW_ARG,true)}
  if(n>=100)setTimeout(sweep22,4000)}
(function(){const f=fmRestore20;fmRestore20=function(){const r=f.apply(this,arguments);try{PROSPECTS.forEach(p=>{if(p.via20){const e=int2Of(p.name);if(e&&e.sub&&p.via20==='intel'&&!p.sub)p.sub=e.sub}cls22Apply(p)});(S.foundPros||[]).forEach(cls22Apply)}catch(e){}return r}})();
setTimeout(()=>{try{PROSPECTS.forEach(cls22Apply)}catch(e){}sweep22()},7000);
/* the hand-checked list always wins over the broad name rules */
(function(){const f=sec21;sec21=function(p){if(p&&SEC22[p.name]){const k=SEC22[p.name];return p.sector===k?null:k}return f.apply(this,arguments)}})();
