/* v21p: Insights & Signals uses the same prospect cards as the rest of Plato,
   with an extra tile of what has happened in your recent comms with that brand. */
function ago22(d){const n=Math.round((Date.now()-new Date(d))/864e5);return isNaN(n)?'':n<=0?'today':n===1?'yesterday':n<7?n+' days ago':n<14?'last week':Math.round(n/7)+' weeks ago'}
function comms22(a){if(!a)return [];const out=[];
  try{const T=convs21().find(t=>t.a&&t.a.id===a.id);if(T){const last=[...T.T].reverse().find(m=>!m.me);if(last&&last.text)out.push({ic:'chat',b:(T.p.name||'They').split(' ')[0]+' replied',s:'“'+String(last.text).slice(0,90)+(String(last.text).length>90?'…':'')+'”',d:last.at});if(T.meet)out.push({ic:'calendar',b:'Meeting booked with '+T.p.name,s:'',d:(T.gs.find(g=>g.type==='meeting')||{}).date})}}catch(e){}
  try{const S2=(a.signals||[]).filter(g=>!['reply','li_reply','meeting'].includes(g.type)).sort((x,y)=>String(y.date).localeCompare(String(x.date)));
    const g=S2[0];if(g)out.push({ic:'radar',b:(g.person?g.person.split(' ')[0]+' ':'Someone ')+((typeof DG_L!=='undefined'&&DG_L[g.type])||'engaged'),s:'',d:g.date});
    const m30=S2.filter(x=>Date.now()-new Date(x.date)<30*864e5).length;if(m30>1)out.push({ic:'chart',b:m30+' signals in the last 30 days',s:[...new Set(S2.slice(0,6).map(x=>x.person).filter(Boolean))].slice(0,3).join(', '),d:''})}catch(e){}
  return out.slice(0,3)}
function commsTile22(a){const L=comms22(a);if(!L.length)return '<div class="t22 cm22 none"><div class="cm22-h">'+ico('chat')+'<b>Recent comms</b></div><small>Nothing back from them yet. Plato flags the first open, click or reply here.</small></div>';
  return '<div class="t22 cm22"><div class="cm22-h">'+ico('chat')+'<b>Recent comms</b></div>'+L.map(x=>'<div class="cm22-r">'+ico(x.ic)+'<span><b>'+esc(x.b)+'</b>'+(x.d?' <em>'+esc(ago22(x.d))+'</em>':'')+(x.s?'<small>'+esc(x.s)+'</small>':'')+'</span></div>').join('')+'</div>'}
prospectsIns18=function(){const c=curCamp();const tg=campTargets(c||{targets:[]});if(!tg.length)return '';
  const cards=tg.slice(0,12).map(a=>{const P0=PROSPECTS.find(q=>norm(q.name)===norm(a.name));const p=P0||{name:a.name,sector:a.sk||'',sub:a.sub||a.sector||'',city:a.city||'',size:'',domain:a.domain||''};let h='';try{h=P0?fmCard20(p):card18(fitFB20(p),true)}catch(e){h=''}if(!h)return '';
    try{const box=document.createElement('div');box.innerHTML=h;const card=box.firstElementChild;const g=card&&card.querySelector('.pb-t22');const t=document.createElement('div');t.innerHTML=commsTile22(a);
      if(g)g.append(t.firstElementChild);else if(card)card.append(t.firstElementChild);h=box.innerHTML}catch(e){}return h}).join('');
  return '<section class="ipr19 ipr22"><div class="cv2-sh"><h2>Your <span class="serif">prospects.</span></h2><span>The brands on '+esc((c&&c.name)||'your campaign')+', what is true about them right now, and what has happened in your comms</span></div><div class="pb-g">'+cards+'</div></section>'};
