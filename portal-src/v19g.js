
/* ═══════════ v19g: edit every touchpoint's words yourself ═══════════
   "How it reads" becomes an editor. What you write becomes the message for that step for every prospect:
   the sample person's first name, their brand, your name and your agency are kept as placeholders, so each
   person still gets their own name. Reset brings back Plato's draft at any time. */

function tokVals19(a,p,c){const it=(s=>s)(null);return {first:String(p&&p.name||'').split(' ')[0]||'there',brand:a&&a.name||'',me:S.setup.you||(SESSION&&SESSION.name)||'',agency:S.setup.agency||''}}
function fill19(t,V){return String(t||'').replace(/\{(first|brand|me|agency)\}/g,(m,k)=>V[k]||'')}
function untok19(t,V){let x=String(t||'');const re=s=>new RegExp('(^|[^A-Za-z0-9])('+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^A-Za-z0-9])','g');
  [['brand',V.brand],['agency',V.agency],['me',V.me],['first',V.first]].forEach(([k,v])=>{if(v&&v.length>1&&v!=='there')x=x.replace(re(v),(m,pre)=>pre+'{'+k+'}')});return x}
/* the step's own words win everywhere: the builder, Speak With Prospects, every send */
(function(){const f=composeMsg;composeMsg=function(s,a,p,c,o){const m=f.apply(this,arguments);try{if(!s||!s.my19||!m||s.nonote)return m;const V=tokVals19(a,p,c);
  const out=Object.assign({},m,{body:fill19(s.my19.body,V),custom19:true});if(s.my19.subject!=null&&s.my19.subject!=='')out.subject=fill19(s.my19.subject,V);return out}catch(e){return m}}})();

let ED19T=0;
function edSave19(id){clearTimeout(ED19T);ED19T=setTimeout(()=>{const c=curCamp();const s=c&&c.reach.steps.find(x=>x.id===id);if(!s)return;const {a,p}=jbSample19(c);const V=tokVals19(a,p,c);
  const b=$('#ed19b-'+id),sj=$('#ed19s-'+id);if(!b)return;
  s.my19={body:untok19(b.value,V),subject:sj?untok19(sj.value,V):''};s.ok19=s.ok19||0;save();
  const st=$('#ed19st-'+id);if(st){st.textContent='Edited · saved';st.className='ed19-st on'}const r=$('#ed19r-'+id);if(r)r.hidden=false},350)}
function edReset19(id){const c=curCamp();const s=c&&c.reach.steps.find(x=>x.id===id);if(!s)return;delete s.my19;save();go('reach',null,true);toast('Back to Plato’s draft')}
function edTok19(id,k){const b=$('#ed19b-'+id);if(!b)return;const t='{'+k+'}';const c=curCamp();const {a,p}=jbSample19(c);const v=tokVals19(a,p,c)[k]||'';const ins=v||t;
  const i=b.selectionStart??b.value.length,j=b.selectionEnd??i;b.value=b.value.slice(0,i)+ins+b.value.slice(j);b.focus();b.selectionStart=b.selectionEnd=i+ins.length;edGrow19(b);edSave19(id)}
function edGrow19(t){t.style.height='auto';t.style.height=Math.min(560,t.scrollHeight+4)+'px'}
function edBox19(c,s){const {a,p}=jbSample19(c);let m={};try{m=composeMsg(s,a,p,c,{seed:0})}catch(e){}
  const body=m&&m.body?m.body:'';const isMail=s.ch==='email'||!!(m&&m.subject);const own=!!s.my19;const id=s.id;
  return '<div class="jb19-msg ed19'+(own?' own':'')+'"><div class="ed19-h"><small>'+ico('chat')+'How it reads, for '+esc(String(p.name).split(' ')[0])+' at '+esc(a.name)+'</small><span id="ed19st-'+id+'" class="ed19-st'+(own?' on':'')+'">'+(own?'Edited':'Plato’s draft · tap to edit')+'</span></div>'+
    (isMail?'<label class="ed19-l" for="ed19s-'+id+'">Subject</label><input id="ed19s-'+id+'" class="inp ed19-s" value="'+esc(m.subject||'')+'" oninput="edSave19(\''+id+'\')" placeholder="Subject line">':'')+
    '<label class="ed19-l" for="ed19b-'+id+'">'+(s.ch==='phone'?'What you’ll say':s.ch==='linkedin'?'Your message':isMail?'Your email':'Your message')+'</label>'+
    '<textarea id="ed19b-'+id+'" class="inp ed19-b" rows="6" oninput="edGrow19(this);edSave19(\''+id+'\')" placeholder="Write it the way you would say it">'+esc(body)+'</textarea>'+
    '<div class="ed19-f"><span class="ed19-tk">Add their details:'+[['first','First name'],['brand','Brand'],['me','Your name'],['agency','Your agency']].map(([k,l])=>'<button type="button" onclick="edTok19(\''+id+'\',\''+k+'\')">'+l+'</button>').join('')+'</span>'+
    '<button type="button" id="ed19r-'+id+'" class="link small" onclick="edReset19(\''+id+'\')"'+(own?'':' hidden')+'>'+ico('undo')+'Back to Plato’s draft</button></div>'+
    '<small class="ed19-n">'+ico('people')+'This is the message for every prospect on this step. Names and brands fill in for each person.</small></div>'}
/* swap the read-only preview for the editor; a LinkedIn "no note" step stays a choice until a note is wanted; tasks get their own words too */
(function(){const f=jbBody19;jbBody19=function(c,s){let h=String(f.apply(this,arguments));
  if(h.indexOf('<div class="jb19-msg">')>-1)h=h.replace(/<div class="jb19-msg">[\s\S]*?<\/p><\/div>/,()=>edBox19(c,s));
  else if(s.ch==='linkedin'&&('nonote' in s)&&!s.nonote&&h.indexOf('ed19')<0)h+=edBox19(c,s);
  if(s.ch==='linkedin'&&('nonote' in s)&&!s.nonote&&h.indexOf('jb19-opts')<0)h='<div class="jb19-opts sm">'+[['1','No note'],['0','Add a short note']].map(o=>'<button class="'+(String(s.nonote?1:0)===o[0]?'on':'')+'" onclick="jbSet19(\''+s.id+'\',\'nonote\','+(o[0]==='1'?1:0)+');go(\'reach\',null,true)"><b>'+o[1]+'</b></button>').join('')+'</div>'+h;
  if(s.task&&h.indexOf('jb19-task')>-1){const cur=s.task19!=null?s.task19:(h.match(/<div class="jb19-task">[\s\S]*?<span>([\s\S]*?)<\/span><\/div>/)||[])[1]||'';
    const txt=String(cur).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
    h=h.replace(/<div class="jb19-task">[\s\S]*?<\/span><\/div>/,'<div class="jb19-f"><label for="ed19t-'+s.id+'">What to do</label><textarea id="ed19t-'+s.id+'" class="inp ed19-b" rows="3" oninput="edGrow19(this)" onchange="jbSet19(\''+s.id+'\',\'task19\',this.value.trim())">'+esc(txt)+'</textarea><small>Plato reminds you when it is due.</small></div>')}
  return h}})();
/* make the textareas fit their words once drawn */
(function(){const f=VIEWS.reach_after;VIEWS.reach_after=function(){const r=f?f.apply(this,arguments):undefined;setTimeout(()=>document.querySelectorAll('.ed19-b').forEach(edGrow19),30);return r}})();
