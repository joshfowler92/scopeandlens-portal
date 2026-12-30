/* Soft circles that rise behind each section. Decoration only: hidden from screen readers,
   paused when a section is off screen, and switched off for anyone who prefers less motion. */
(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const sel=document.currentScript.dataset.on;
  const css=document.createElement('style');
  css.textContent=`
.dr-on{position:relative}
.dr-on>:not(.dr){position:relative;z-index:1}
.dr-on>.anc{position:relative;z-index:0}
.dr{position:absolute;inset:0;z-index:0;overflow:clip;pointer-events:none}
.dr div{position:sticky;top:0;height:min(100%,100vh)}
.dr i{position:absolute;left:var(--x);top:100%;width:var(--s);height:var(--s);border-radius:50%;background:var(--c);animation:dr-rise var(--t) linear var(--d) infinite;animation-play-state:paused;will-change:transform}
.dr.go i{animation-play-state:running}
@keyframes dr-rise{50%{transform:translate(40px,calc(-50vh - var(--s)*.5))}to{transform:translate(0,calc(-100vh - var(--s)))}}
@media (max-width:700px){.dr{opacity:.7}.dr i{width:calc(var(--s)*.7);height:calc(var(--s)*.7)}}`;
  document.head.append(css);
  /* left %, size, seconds, head start, is it teal */
  const SETS=[
    [[3,90,26,-4],[22,44,32,-19,1],[46,150,38,-24],[71,60,28,-9,1],[89,120,31,-17]],
    [[8,130,36,-21],[30,56,28,-6,1],[55,84,33,-27],[77,150,39,-12],[93,48,27,-16,1]],
    [[5,52,29,-15,1],[26,140,38,-8],[50,64,31,-22,1],[68,100,34,-3],[87,76,27,-19]]];
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)));
  document.querySelectorAll(sel).forEach((s,n)=>{
    const [r,g,b]=getComputedStyle(s).backgroundColor.match(/[\d.]+/g).map(Number),blue=b>200&&r<100;
    const d=document.createElement('div');d.className='dr';d.setAttribute('aria-hidden','true');
    d.innerHTML='<div>'+SETS[n%3].map(([x,z,t,h,teal])=>{const k=teal&&s.id!=='what'; /* teal already means something beside the 95% dots */return `<i style="--x:${x}%;--s:${z}px;--t:${t}s;--d:${h}s;--c:${blue?(k?'#5eead42e':'#ffffff16'):(k?'#5eead44d':'#2c56ed12')}"></i>`}).join('')+'</div>';
    s.classList.add('dr-on');s.prepend(d);io.observe(d);
  });
})();
