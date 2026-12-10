/* v21o: Engagement & Intent splits in two. "Who is leaning in" and "Who do you already know",
   as a drop-down in the sidebar and a switch at the top of the page. The LinkedIn upload gets its own page. */
function eiMode22(){return VIEW==='signals'&&VIEW_ARG==='know'?'know':'lean'}
function eiCounts22(){let lean=0,know=0;try{const R=intentRows();lean=R.length}catch(e){}try{const X=S.liX20;if(X){const O=liGroups20();know=O.reduce((s,o)=>s+o.P.length,0)}}catch(e){}return {lean,know}}
function eiSubs22(){const on=VIEW==='signals';const m=eiMode22();const n=eiCounts22();
  return '<div class="sd-ei22'+(on?' open':'')+'"><button class="sd-ei22-s'+(on&&m==='lean'?' on':'')+'" onclick="go(\'signals\',\'lean\')">'+ico('radar')+'<span>Who is leaning in</span>'+(n.lean?'<i>'+n.lean+'</i>':'')+'</button>'+
    '<button class="sd-ei22-s'+(on&&m==='know'?' on':'')+'" onclick="go(\'signals\',\'know\')">'+ico('people')+'<span>Who do you already know</span>'+(S.liX20?(n.know?'<i>'+n.know+'</i>':''):'<em>Upload</em>')+'</button></div>'}
(function(){const f=navHTML;navHTML=function(){let h=String(f.apply(this,arguments));if(h.includes('sd-ei22'))return h;
  const m=h.match(/<button class="sd-i[^"]*"[^>]*data-nav="signals"[\s\S]*?<\/button>/);if(m){let b=m[0].replace('</button>','<span class="sd-ei22-c">'+ico('chev')+'</span></button>');h=h.replace(m[0],b+eiSubs22())}return h}})();
function eiSwitch22(){const m=eiMode22();const n=eiCounts22();
  return '<div class="ei22-sw" role="tablist"><button role="tab" aria-selected="'+(m==='lean')+'" class="'+(m==='lean'?'on':'')+'" onclick="go(\'signals\',\'lean\')">'+ico('radar')+'<span><b>Who is leaning in</b><small>'+(n.lean?n.lean+' brands showing intent':'Engagement and buying signals')+'</small></span></button>'+
    '<button role="tab" aria-selected="'+(m==='know')+'" class="'+(m==='know'?'on':'')+'" onclick="go(\'signals\',\'know\')">'+ico('people')+'<span><b>Who do you already know</b><small>'+(S.liX20?(n.know?n.know+' people at your prospects':'Your LinkedIn network'):'Upload your LinkedIn export')+'</small></span></button></div>'}
VIEWS.signals=(function(f){return function(){let h=String(f.apply(this,arguments));const m=eiMode22();
  try{const T=document.createElement('template');T.innerHTML=h;const root=T.content.querySelector('.view-inner')||T.content;const head=root.querySelector('.sh');
    const sw=document.createElement('div');sw.innerHTML=eiSwitch22();if(head)head.after(sw.firstChild);else root.prepend(sw.firstChild);
    if(m==='know'){[...root.children].forEach(c=>{if(c.classList&&(c.classList.contains('sh')||c.classList.contains('ei22-sw')))return;c.remove()});
      const k=document.createElement('div');k.className='ei22-know';let p='';try{p=liPanel20()}catch(e){p=''}
      k.innerHTML=(S.liX20?'':'<p class="ei22-lede">Warm beats cold. Before anyone engages, find the people you already know at the brands you want to win.</p>')+p;root.append(k)}
    else{root.querySelectorAll('aside.ls21').forEach(a=>a.remove());const two=root.querySelector('.ei21-2');if(two)two.classList.add('one22');
      const nudge=document.createElement('button');nudge.className='ei22-nudge';nudge.setAttribute('onclick',"go('signals','know')");
      nudge.innerHTML=ico('people')+'<span><b>'+(S.liX20?'See who you already know at these brands':'Start warm: who do you already know?')+'</b><small>'+(S.liX20?'Your LinkedIn network, matched to your prospects':'Upload your LinkedIn export and Plato finds your connections at every prospect')+'</small></span>'+ico('arrow');
      root.append(nudge)}
    h=T.innerHTML}catch(e){}
  setTimeout(()=>{const e=document.querySelector('.sd-ei22');const n=e&&e.closest('.sd-nav');if(n){const er=e.getBoundingClientRect(),nr=n.getBoundingClientRect();if(er.bottom>nr.bottom)n.scrollTop+=er.bottom-nr.bottom+10}},60);
  return h}})(VIEWS.signals);
