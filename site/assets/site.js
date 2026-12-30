/* The behaviour every page shares with the homepage: menu, reveal, the changing footer word, phone bar, enquiry form. */
{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,live=/scopeandlens\.com$/.test(location.hostname);

  /* the word in the footer: the box is always as wide as the word inside it */
  const box=$('.fb .sw'),word=box&&box.querySelector('span'),W=['choose','trust','remember','call'];let wi=0;
  if(box){const w={};
    const fit=()=>{const c=word.textContent;W.forEach(x=>{word.textContent=x;w[x]=Math.ceil(word.getBoundingClientRect().width)});word.textContent=c;box.style.width=w[c]+'px';box.style.height=Math.ceil(word.getBoundingClientRect().height)+'px'};
    fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
    if(!reduce)setInterval(()=>{word.classList.add('out');setTimeout(()=>{wi=(wi+1)%W.length;box.style.width=w[W[wi]]+'px';word.textContent=W[wi];word.classList.remove('out')},320)},2600)}

  /* reveal */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in','go');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('.rv,.hl,.bars2').forEach(el=>io.observe(el));

  /* menu, opened by Plato */
  const orb=$('#orb'),menu=$('#menu');
  if(orb&&menu){const close=()=>{menu.classList.remove('open');orb.setAttribute('aria-expanded',false);document.body.style.overflow=''};
    orb.addEventListener('click',()=>{const o=menu.classList.toggle('open');orb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)$('#mx').focus()});
    $('#mx').addEventListener('click',()=>{close();orb.focus()});menu.addEventListener('click',e=>{if(e.target.closest('a'))close()});addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){close();orb.focus()}})}

  /* phone bar */
  const mb=$('#mbar'),hero=$('.hero'),talk=$('#talk');
  if(mb&&hero)addEventListener('scroll',()=>{const t=talk&&talk.getBoundingClientRect();mb.classList.toggle('on',hero.getBoundingClientRect().bottom<0&&!(t&&t.top<innerHeight&&t.bottom>0))},{passive:true});

  /* guides: show where you are in the contents list, and copy a message */
  const tl=$$('.toc a');if(tl.length){const hs=tl.map(a=>document.getElementById(a.hash.slice(1)));
    const mark=()=>{let k=0;hs.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<160)k=i});tl.forEach((a,i)=>a.classList.toggle('on',i===k))};addEventListener('scroll',mark,{passive:true});mark()}
  $$('.cp').forEach(b=>b.addEventListener('click',()=>{const t=b.closest('.msg').querySelector('.mb2').innerText.replace(/\n{3,}/g,'\n\n');navigator.clipboard.writeText(t).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1800)}).catch(()=>{})}));

  /* anything that says what you want fills in the form for you */
  $$('[data-msg]').forEach(b=>b.addEventListener('click',()=>{const m=$('#eMsg');if(m&&!m.value)m.value=b.dataset.msg+' '}));

  /* send */
  const f=$('#enquiry-form');
  if(f)f.addEventListener('submit',e=>{e.preventDefault();if(!live){$('#eOk').textContent='Preview only: on the live site this goes straight to Josh.';$('#eOk').style.display='block';return}
    const b=$('#eBtn');b.disabled=true;b.textContent='Sending…';
    fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()}).then(r=>{if(!r.ok)throw 0;f.style.display='none';$('#eOk').style.display='block'}).catch(()=>{$('#eBad').style.display='block';b.disabled=false;b.textContent='Send it to Josh →'})});
}
