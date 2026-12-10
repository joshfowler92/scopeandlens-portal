/* v21k: one card, one design language. The scores, the media facts and the reason to act now all sit in identical tiles,
   timing travels with "why now", and the card responds when you touch it. */
incRow18=(function(){const old=incRow18;return function(p){let e=null;try{e=int2Of(p&&p.name)}catch(z){}const iv=p&&p.intel||{};const ag=(e&&e.ag)||iv.agency||iv.ag||'';const since=(e&&e.since)||iv.since||'';
  const sp=e&&e.uk?money20(e.uk):'';const tr=e&&e.tr!=null&&Math.abs(e.tr)>=.1?(e.tr>0?'Up ':'Down ')+Math.abs(Math.round(e.tr*100))+'%':'';
  return '<div class="t22"><small>Media agency</small><b>'+esc(ag||'Not known yet')+'</b><span>'+(since?'Since '+esc(since):ag?'Holds the account':'Not in our data')+'</span></div>'+
    '<div class="t22"><small>UK media spend</small><b>'+esc(sp||'Not known yet')+'</b><span class="'+(tr?(e.tr>0?'up':'dn'):'')+'">'+(tr?tr+' on last year':sp?'A year, on UK media':'Not in our data')+'</span></div>'}})();
card18=(function(f){return function(x){let h=String(f.apply(this,arguments));try{const p=x.p;const box=document.createElement('div');box.innerHTML=h;const c=box.firstElementChild;if(!c)return h;
  const b=c.querySelector('.pb-b');const sc=c.querySelector('.pb-sc');const inc=c.querySelector('.pb-inc21,.pb-inc');const now=c.querySelector('.pb-now');
  if(sc){const g=document.createElement('div');g.className='pb-t22';sc.querySelectorAll('.pb-fit,.pb-pl').forEach(n=>{n.classList.add('t22');g.appendChild(n)});
    if(inc){const tmp=document.createElement('div');tmp.innerHTML=incRow18(p);[...tmp.children].forEach(n=>g.appendChild(n));inc.remove()}else if(b){b.querySelectorAll(':scope>.t22:not(.pb-now22)').forEach(n=>g.appendChild(n))}sc.replaceWith(g)}
  let t=null;try{t=timing20(p)}catch(z){}
  if(now){now.classList.add('t22','pb-now22');const hb=now.querySelector('b');if(hb){const sub=hb.querySelector('span');hb.outerHTML='<div class="nw22-h"><small>Why now'+(sub?' · '+sub.textContent:'')+'</small>'+(t?'<em style="--c:'+(t.c||'#7950f2')+'">'+esc(t.l)+'</em>':'')+'</div>'}}
  else if(t&&b){b.insertAdjacentHTML('beforeend','<div class="t22 pb-now22"><div class="nw22-h"><small>Timing</small><em style="--c:'+(t.c||'#7950f2')+'">'+esc(t.l)+'</em></div><p>'+esc(t.b||t.d||'')+'</p></div>')}
  c.classList.add('pb22');h=c.outerHTML}catch(e){}return h}})(card18);
