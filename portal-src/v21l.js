/* v21l: Build Campaign Assets. Be a host, not a salesperson.
   Hosted formats become an essential (at least 1, 2 to 3 recommended).
   Gus's ideas always match the campaign's sectors and lead with events. */
const HOST22=[
  {k:'lunch',l:'Leadership lunch',ic:'people',d:'8 to 20 senior marketers, one good table, one topic',kind:'host'},
  {k:'round',l:'Roundtable',ic:'chat',d:'A closed-door hour where peers swap notes',kind:'host'},
  {k:'work',l:'1-to-1 workshop',ic:'bulb',d:'Ninety minutes on their brand, with your team',kind:'host'},
  {k:'web',l:'Webinar',ic:'play',d:'Thirty minutes, one sharp point of view, open to all',kind:'web'},
  {k:'brk',l:'Breakfast briefing',ic:'calendar',d:'Coffee, data and 45 minutes before the day starts',kind:'host'}];
function host22Of(c){return (c&&Array.isArray(c.host22)?c.host22:[]).filter(k=>HOST22.some(h=>h.k===k))}
function host22Name(c,k){let n='marketing',sh='';try{CVSEC22=(cvSecs22(c)||[])[0]||null;const x=cvCtx(c);CVSEC22=null;n=(x.L&&x.L.n)||n;sh=x.short||''}catch(e){CVSEC22=null}
  return {lunch:'A leadership lunch for '+n+' marketers',round:'A '+n+' marketing roundtable',work:'A 1-to-1 brand workshop',web:'A 30-minute webinar'+(sh?' on '+sh:''),brk:'A breakfast briefing for '+n+' CMOs'}[k]||k}
function host22Sync(c){try{const W=wz20(c);const on=host22Of(c);['host','web'].forEach(L=>{W[L]=(W[L]||[]).filter(e=>!e.k22||on.includes(e.k22));(W[L]||[]).forEach(e=>{if(e.k22&&e.auto22)e.n=host22Name(c,e.k22)})});
  on.forEach(k=>{const H=HOST22.find(h=>h.k===k);const L=H.kind;if(!(W[L]||[]).some(e=>e.k22===k))W[L]=(W[L]||[]).concat([{n:host22Name(c,k),d:'',k22:k,auto22:1}])})}catch(e){}}
function hostT22(k){const c=curCamp();if(!c)return;const L=host22Of(c);const i=L.indexOf(k);if(i>=0)L.splice(i,1);else L.push(k);c.host22=L;host22Sync(c);save();
  if(i<0)toast(L.length>=2&&L.length<=3?'Good mix. Invites go into your touchpoints.':L.length>3?'That is a busy calendar. Two or three is plenty.':'Added. Invites go into your touchpoints.');go('give',null,true)}

/* five essentials: hero, three case studies, one hosted moment */
(function(){const f=kitDone19;kitDone19=function(c){return f.apply(this,arguments)+(host22Of(c).length?1:0)}})();
kitReady22=function(c){return kitDone19(c)>=5};
bankReady=function(c){return kitReady22(c)};
(function(){const f=campStepSub;campStepSub=function(c,k){if(k==='give'){const d=kitDone19(c);return kitReady22(c)?'Kit and hosted moments ready':d+' of 5 essentials'}return f.apply(this,arguments)}})();
(function(){const f=preflight;preflight=function(c){const L=f.apply(this,arguments);const b=L.find(x=>x.k==='bank');if(b&&!bankReady(c))b.t='Campaign kit: '+kitDone19(c)+' of 5 essentials';return L}})();

function host22Block(c){const on=host22Of(c);const n=on.length;
  const st=n===0?'Choose at least 1':n<2?'1 chosen. We recommend 2 to 3':n<=3?ico('check')+n+' chosen. Good mix':n+' chosen. Two or three is plenty';
  return '<div class="kit19-h host22-h"><h3>Host something</h3><span class="'+(n?'ok':'need')+'">'+st+'</span></div>'+
    '<p class="host22-p">Be a host, not a salesperson. An invite to a room of peers gets a yes when a pitch gets ignored. Pick at least one. We recommend two or three.</p>'+
    '<div class="host22-g">'+HOST22.map((h,i)=>{const o=on.includes(h.k);return '<button class="host22'+(o?' on':'')+'" style="--i:'+i+'" aria-pressed="'+o+'" onclick="hostT22(\''+h.k+'\')"><span class="host22-i">'+ico(h.ic)+'</span><b>'+h.l+'</b><small>'+h.d+'</small><em>'+(o?ico('check')+'In your plan':'Add')+'</em></button>'}).join('')+'</div>'}

(function(){const f=VIEWS.give;VIEWS.give=function(){let h=f.apply(this,arguments);const c=curCamp();if(!c||typeof h!=='string'||!h.includes('kit19'))return h;
  try{host22Sync(c);const done=kitDone19(c);const ready=done>=5;const pct=Math.round(done/5*100);const r=26,cc=2*Math.PI*r;
    h=h.replace(/(<circle cx="32" cy="32" r="26" class="v" stroke-dasharray=")[^"]*"/,'$1'+(cc*pct/100).toFixed(1)+' '+cc.toFixed(1)+'"')
     .replace(/<b>\d+\/4<\/b><small>essentials/,'<b>'+done+'/5</b><small>essentials')
     .replace(/The minimum that works: <strong>one hero piece and three case studies<\/strong>\./,'The minimum that works: <strong>one hero piece, three case studies and one thing you host</strong>.')
     .replace(/(<div class="kit19-h"><h3>Essentials<\/h3><span>)[\s\S]*?(<\/span><\/div>)/,'$1'+(ready?ico('check')+'All in. You are ready to Plan Your Touchpoints.':(5-done)+' to go')+'$2');
    const at=h.indexOf('<div class="kit19-h"><h3>Nice to have');const blk=host22Block(c);
    h=at>0?h.slice(0,at)+blk+h.slice(at):h.replace('<section class="gus19',blk+'<section class="gus19')}catch(e){}
  return h}})();

/* Gus: event-first, and only ever the campaign's own sectors */
(function(){const i=CV_CATS.findIndex(k=>k.k==='event');if(i>0){const e=CV_CATS.splice(i,1)[0];CV_CATS.unshift(e)}const E=CV_CATS[0];if(E&&E.k==='event'){E.l='Events you host';E.d='A room of their peers'}})();
CV_CAT='event';
let CVSEC22=null;
(function(){const f=cvCtx;cvCtx=function(c){const r=f.apply(this,arguments);try{if(CVSEC22&&CV_LEX[CVSEC22]){r.sec=CVSEC22;r.secL=secLabel(CVSEC22);r.L=CV_LEX[CVSEC22]}}catch(e){}return r}})();
function cvSecs22(c){let s=[];try{s=campSecs(c).filter(k=>CV_LEX[k])}catch(e){}if(!s.length){try{s=[cvCtx(c).sec]}catch(e){}}return s.slice(0,3)}
(function(){const f=cvIdeas;cvIdeas=function(cat,c){c=c||curCamp();const secs=cvSecs22(c);if(cat==='mine'||!secs.length)return f.apply(this,arguments);
  const per=secs.map((s,j)=>{CVSEC22=s;let L=[];try{L=f.call(this,cat,c)}catch(e){}CVSEC22=null;
    if(cat==='event'){let x=null;CVSEC22=s;try{x=cvCtx(c)}catch(e){}CVSEC22=null;if(x){const n=x.L.n,R=x.roleP||x.role||'marketing leaders';
      L=L.concat([['A '+n+' leadership lunch','Twelve '+n+' marketing leaders, one long table, one question: '+x.short+'. You host, they talk.','Senior people say yes to lunch with peers far more often than to a meeting.','Two hours'],
        ['A 30-minute webinar on '+x.short,'One sharp point of view for '+n+' brands, three examples, ten minutes of questions. Record it and it works for months.','Scales your point of view to everyone on the list at once.','A day to prep'],
        ['A 1-to-1 workshop for one '+n+' brand','Ninety minutes with their team on '+x.short+', using their own work. Free, and worth paying for.','The fastest way from stranger to working together.','Half a day']]
        .map((g,i)=>({id:'g22_ev'+i,n:g[0],t:g[1],why:g[2],e:g[3]})))}
      L=L.slice(j*2%L.length).concat(L.slice(0,j*2%L.length))}
    return L.filter(it=>{if(!it.tool)return true;const t=TOOLS.find(x=>x.id===it.id);return !t||!t.sec||t.sec.includes(s)})
      .map(it=>Object.assign({},it,{sec22:s,id:j&&!it.tool?it.id+'_'+s:it.id}))});
  const out=[],seen=new Set();for(let i=0;i<6;i++)per.forEach(L=>{const it=L[i];if(it&&!seen.has(it.id)&&!seen.has(it.n)){seen.add(it.id);seen.add(it.n);out.push(it)}});
  return out.slice(0,secs.length>1?6:4)}})();
(function(){const f=cvStudio;cvStudio=function(c){if(!c.cat22){CV_CAT='event';c.cat22=1}let h=f.apply(this,arguments);
  try{const secs=cvSecs22(c).map(k=>secLabel(k));if(secs.length)h=h.replace(/For <b>[^<]*<\/b> brands/,'For <b>'+esc(secs.join(', ').replace(/, ([^,]*)$/,' and $1'))+'</b> brands');
    const ids=cvIdeas(CV_CAT,c);ids.forEach((it,i)=>{if(!it.sec22)return;let n=-1;for(let k=0;k<=i;k++){n=h.indexOf('<div class="cv2-top">',n+1);if(n<0)break}
      if(n>=0){const e=h.indexOf('</div>',n);const seg=h.slice(n,e).replace(/<em>[^<]*<\/em>/,'<em class="cv22-sec">'+esc(secLabel(it.sec22))+'</em>');h=h.slice(0,n)+seg+h.slice(e)}})}catch(e){}return h}})();
/* the Gus button text leads with events */
(function(){const f=VIEWS.give;VIEWS.give=function(){let h=f.apply(this,arguments);if(typeof h!=='string')return h;const c=curCamp();h=h.replace('<b>No hero piece yet? Ask Gus.</b>','<b>Ask Gus for ideas, events first.</b>');
  try{const L=cvSecs22(c).map(k=>secLabel(k));if(L.length)h=h.replace(/Ideas built around [^<]*? and the problem you solve/,'Events and assets for '+esc(L.join(', ').replace(/, ([^,]*)$/,' and $1'))+' brands only, built around the problem you solve');
    const d=kitDone19(c);h=h.replace(/<span class="muted small">\d+ essentials? to go\./,'<span class="muted small">'+(5-d)+' essential'+(5-d===1?'':'s')+' to go.');
    if(d>=5&&!h.includes('btn btn-primary btn-lg" onclick="go(\'reach\')'))h=h.replace(/<span class="muted small">[^<]*<\/span><button class="btn btn-line" onclick="go\('reach'\)">/,'<button class="btn btn-primary btn-lg" onclick="go(\'reach\')">')}catch(e){}
  return h}})();
