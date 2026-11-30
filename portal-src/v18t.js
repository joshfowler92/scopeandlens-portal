/* ═══════════ v18t: look and feel ═══════════
   Same font, highlighted, instead of the italic serif. New names: Speak With Prospects, Who is warming up,
   Insights & Signals, Meet your team. Settings and Help match the rest of the sidebar. */

(function(){const L={launch:{l:'Speak With Prospects',ls:'Speak With Prospects',t:'Speak With Prospects',d:'Speak With Prospects'},signals:{l:'Engagement & Intent',t:'Engagement & Intent'},insights:{l:'Insights & Signals',t:'Insights & Signals'}};
  (typeof MODULES!=='undefined'?MODULES:[]).forEach(m=>{if(L[m.k])Object.assign(m,L[m.k])});
  if(typeof CSTEPS!=='undefined')CSTEPS.forEach(s=>{if(s.k==='launch')s.t='Speak With Prospects'})})();
const REN18=[[/^Signals (&|and) intent$/i,'Engagement & Intent'],[/^Insights$/i,'Insights & Signals'],[/^Launch$/,'Speak With Prospects'],[/^Meet the crew$/,'Meet your team'],[/^Crew$/,'Meet your team'],[/^Mission control$/,'Speak With Prospects']];
function ren18(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);let n;const todo=[];while((n=w.nextNode())){const t=n.nodeValue.trim();if(!t||t.length>24)continue;for(const [re,to] of REN18)if(re.test(t)){todo.push([n,n.nodeValue.replace(t,to)]);break}}
  todo.forEach(([n,v])=>n.nodeValue=v);root.querySelectorAll&&root.querySelectorAll('[data-tip="Launch"],[data-tip="Signals & intent"],[data-tip="Insights"]').forEach(e=>e.dataset.tip={Launch:'Speak With Prospects','Signals & intent':'Engagement & Intent',Insights:'Insights & Signals'}[e.dataset.tip])}
(function(){let q=false;const run=()=>{q=false;ren18(document.body)};new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(run)}}).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',run)})();

/* Settings and Help get their own colour tiles, like everything above them */
(function(){const f=sideFoot;sideFoot=function(){return String(f.apply(this,arguments)).replace('id="nav-settings"','id="nav-settings" style="--sc:#495057"').replace('id="nav-help"','id="nav-help" style="--sc:#1098ad"')}})();
