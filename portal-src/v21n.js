/* v21n: prospect cards lift, float and flip open like a real card */
let FLIP22=null;
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#view .pb[data-n]');FLIP22=c?{el:c,t:Date.now()}:null},true);
(function(){const f=openBrand;openBrand=function(name){const F=FLIP22;FLIP22=null;const args=arguments,self=this;
  const ok=F&&Date.now()-F.t<800&&F.el.isConnected&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&typeof Element.prototype.animate==='function';
  if(!ok)return f.apply(self,args);try{flip22(F.el,()=>f.apply(self,args))}catch(e){f.apply(self,args)}}})();
function flip22(el,open){const r=el.getBoundingClientRect();open();const d=$('#drawer');if(!d){return}
  const tr=d.style.transition;d.style.transition='none';d.style.opacity='0';d.classList.add('on');void d.offsetWidth;const t=d.getBoundingClientRect();
  const bg=getComputedStyle(el).backgroundColor;const name=el.dataset.n||'';
  const w=document.createElement('div');w.className='flip22';w.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';
  const fr=el.cloneNode(true);fr.classList.add('flip22-f');fr.style.width=r.width+'px';fr.style.height=r.height+'px';fr.removeAttribute('data-n');
  const bk=document.createElement('div');bk.className='flip22-b';bk.innerHTML='<b>'+esc(name)+'</b><i></i><i></i><i style="width:60%"></i><i style="width:80%"></i>';
  const inner=document.createElement('div');inner.className='flip22-i';inner.style.background=bg&&bg!=='rgba(0, 0, 0, 0)'?bg:'';inner.append(fr,bk);w.append(inner);document.body.append(w);
  el.style.visibility='hidden';
  const T=Math.min(window.innerHeight,Math.max(t.height,200));const tgt=innerWidth<=700?{l:0,t:Math.max(0,innerHeight-d.offsetHeight),w:innerWidth,h:Math.min(innerHeight,d.offsetHeight)}:{l:t.left,t:t.top,w:t.width,h:T};
  const mid={l:r.left+(tgt.l-r.left)*.25,t:r.top+(tgt.t-r.top)*.25-24,w:r.width*1.06,h:r.height*1.06};
  const A=w.animate([{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'},{left:mid.l+'px',top:mid.t+'px',width:mid.w+'px',height:mid.h+'px',offset:.3},{left:tgt.l+'px',top:tgt.t+'px',width:tgt.w+'px',height:tgt.h+'px'}],{duration:720,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'});
  inner.animate([{transform:'rotateY(0deg) rotateX(0deg) translateZ(0)',boxShadow:'0 4px 14px rgba(20,20,40,.12)'},{transform:'rotateY(-14deg) rotateX(6deg) translateZ(60px)',boxShadow:'0 30px 60px rgba(20,20,40,.28)',offset:.3},{transform:'rotateY(-180deg) rotateX(0deg) translateZ(0)',boxShadow:'0 20px 50px rgba(20,20,40,.2)'}],{duration:720,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'});
  const end=()=>{d.style.transition='opacity .22s';d.style.opacity='';w.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).onfinish=()=>{w.remove();el.style.visibility='';setTimeout(()=>{d.style.transition=tr},240)}};
  A.onfinish=end;setTimeout(()=>{if(w.isConnected&&w.style.opacity!=='0'&&d.style.opacity==='0')end()},1400)}
/* closing the drawer: the card returns in place */
(function(){const f=closeOverlays;closeOverlays=function(){$$('.flip22').forEach(x=>x.remove());$$('#view .pb[data-n]').forEach(x=>{if(x.style.visibility==='hidden')x.style.visibility=''});const d=$('#drawer');if(d&&d.style.opacity==='0')d.style.opacity='';return f.apply(this,arguments)}})();
