/* ════════════════════════════════════
   SCROLL HELPER. Clears fixed nav + progress strip
════════════════════════════════════ */
function scrollToAssessment(){
  const nav = document.querySelector('.nav');
  const strip = document.querySelector('.progress-strip');
  const navH = nav ? nav.offsetHeight : 64;
  const stripH = strip ? strip.offsetHeight : 56;
  const offset = navH + stripH + 24; // 24px breathing room
  const body = document.querySelector('.assessment-body');
  if(!body) return;
  const top = body.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({top: Math.max(0, top), behavior:'smooth'});
}

/* ════════════════════════════════════
   STATE
════════════════════════════════════ */
const scores = {}; // q1..q15 → 1-4
const answerLog = {}; // q1..q15 → {question, answer, score, pillar}
let lastResult = null; // snapshot of the scored result, for the PDF
const TOTAL_Q = 15;
const P1_QS = [1,2,3,4,5];
const P2_QS = [6,7,8,9,10];
const P3_QS = [11,12,13,14,15];

/* ════════════════════════════════════
   ENTRY CURTAIN
════════════════════════════════════ */
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('entryCurtain').classList.add('retract'),100);
  // Animate first set of cards
  animateCards('stage-p1');
});

/* ════════════════════════════════════
   CARD REVEAL
════════════════════════════════════ */
function animateCards(stageId){
  const cards = document.querySelectorAll('#'+stageId+' .q-card');
  cards.forEach((c,i)=>{
    setTimeout(()=>c.classList.add('visible'),120*i+200);
  });
}

/* ════════════════════════════════════
   OPTION SELECTION
════════════════════════════════════ */
function selectOption(btn){
  const q = btn.dataset.q;
  const score = parseInt(btn.dataset.score);
  // Deselect siblings
  btn.closest('.q-options').querySelectorAll('.q-option').forEach(b=>b.classList.remove('selected'));
  btn.classList.add('selected');
  btn.closest('.q-card').classList.add('answered');
  scores[q] = score;
  // Record the question and the exact answer chosen, so it can go in the
  // notification email and on the downloadable PDF.
  const card = btn.closest('.q-card');
  const qTextEl = card ? card.querySelector('.q-text') : null;
  answerLog[q] = {
    q: Number(q),
    question: qTextEl ? qTextEl.textContent.trim() : ('Question ' + q),
    answer: (btn.textContent || '').trim(),
    score: score,
    pillar: P1_QS.indexOf(Number(q))>-1 ? 'Permissionless Prospecting'
          : P2_QS.indexOf(Number(q))>-1 ? 'Strategic Storytelling'
          : 'Visualised Value'
  };
  updateProgress();
  checkNextBtn();
}

/* All fifteen answers in question order, for the email and the PDF. */
function orderedAnswers(){
  const out = [];
  for (let i=1;i<=TOTAL_Q;i++){ if(answerLog[i]) out.push(answerLog[i]); }
  return out;
}
function answersAsText(){
  return orderedAnswers().map(a =>
    'Q' + a.q + ' (' + a.pillar + '). ' + a.question + '\n    Answer: ' + a.answer + '  [' + a.score + '/4]'
  ).join('\n\n');
}

/* ════════════════════════════════════
   PROGRESS
════════════════════════════════════ */
function updateProgress(){
  const answered = Object.keys(scores).length;
  const pct = (answered / TOTAL_Q) * 100;
  document.getElementById('progressFill').style.width = pct+'%';
  document.getElementById('progressCount').textContent = answered+' / '+TOTAL_Q;
}

function checkNextBtn(){
  // P1
  const p1done = P1_QS.every(q=>scores[q]);
  document.getElementById('next-p1').classList.toggle('enabled', p1done);
  // P2
  const p2done = P2_QS.every(q=>scores[q]);
  document.getElementById('next-p2').classList.toggle('enabled', p2done);
  // P3. Need all 5 P3 questions answered
  const p3done = P3_QS.every(q=>scores[q]);
  document.getElementById('next-p3').classList.toggle('enabled', p3done);
}

/* ════════════════════════════════════
   STAGE NAVIGATION
════════════════════════════════════ */
function goToStage(stage){
  document.querySelectorAll('.pillar-stage').forEach(s=>s.classList.remove('active'));
  document.getElementById('results').classList.remove('visible');
  document.getElementById('results').style.display='none';

  const el = document.getElementById('stage-'+stage);
  el.classList.add('active');

  // Progress strip dots
  document.querySelectorAll('.ps-pillar').forEach(p=>p.classList.remove('active','done'));
  if(stage==='p1'){
    document.getElementById('pp1').classList.add('active');
  } else if(stage==='p2'){
    document.getElementById('pp1').classList.add('done');
    document.getElementById('pp2').classList.add('active');
    animateCards('stage-p2');
  } else if(stage==='p3'){
    document.getElementById('pp1').classList.add('done');
    document.getElementById('pp2').classList.add('done');
    document.getElementById('pp3').classList.add('active');
    animateCards('stage-p3');
  }

  // Scroll to top of assessment
  scrollToAssessment();
}

/* ════════════════════════════════════
   RESULTS
════════════════════════════════════ */


function pillarScore(qs){
  const total = qs.reduce((a,q)=>a+(scores[q]||0),0);
  return Math.round((total/(qs.length*4))*100);
}

function showResults(){
  // Gate: if not yet unlocked, show email modal first
  if(!window._gateUnlocked){
    window._pendingReveal = 'quiz';
    showEmailGate();
    return;
  }
  _doShowResults();
}

function _doShowResults(){
  // Hide all stages
  document.querySelectorAll('.pillar-stage').forEach(s=>s.classList.remove('active'));

  // Mark all pillar dots done
  ['pp1','pp2','pp3'].forEach(id=>document.getElementById(id).classList.add('done'));
  document.getElementById('progressFill').style.width='100%';
  document.getElementById('progressCount').textContent='15 / 15';

  const s1 = pillarScore(P1_QS);
  const s2 = pillarScore(P2_QS);
  const s3 = pillarScore(P3_QS);
  const overall = Math.round((s1+s2+s3)/3);

  // Show results
  const resultsEl = document.getElementById('results');
  resultsEl.style.display='block';
  setTimeout(()=>resultsEl.classList.add('visible'),50);

  // Scroll up
  scrollToAssessment();

  // Verdict
  let verdict, sub, verdictText, descText, ringColor;
  if(overall>=80){
    verdict='You\'re winning for the right reasons.';
    sub='Your agency scores strongly across all three pillars.';
    verdictText='Elite level.';
    descText='Your prospecting, storytelling and visual design are all working together. The challenge now is consistency and compounding. Keep the system tight.';
    ringColor='#5eead4';
  } else if(overall>=60){
    verdict='You\'re competitive, but there are gaps to close.';
    sub='Solid foundations. With clear opportunities to sharpen your edge.';
    verdictText='Competitive.';
    descText='You have the fundamentals but the gaps you have are costing you pitches. The good news: they\'re all fixable with the right frameworks in place.';
    ringColor='#2c56ed';
  } else if(overall>=40){
    verdict='You\'re leaving wins on the table.';
    sub='Your score reveals the areas where pitches are slipping away.';
    verdictText='Room to grow.';
    descText='There are significant gaps across your prospecting, storytelling or design. Likely a combination. These are the exact issues that cause agencies to lose pitches they should be winning.';
    ringColor='#f59e0b';
  } else {
    verdict='Your pitch process needs a reset.';
    sub='The score shows structural gaps that are likely costing you regularly.';
    verdictText='Needs attention.';
    descText='The gaps identified are fundamental, and each one compounds the others. The fastest way to improve your win rate is to address the prospecting and storytelling foundations first.';
    ringColor='#e03333';
  }

  document.getElementById('resultsTitle').textContent=verdict;
  document.getElementById('resultsSub').textContent=sub;
  document.getElementById('scoreVerdict').textContent=verdictText;
  document.getElementById('scoreDesc').textContent=descText;

  // Snapshot everything the PDF needs
  lastResult = {
    overall:overall, s1:s1, s2:s2, s3:s3,
    verdict:verdict, sub:sub, verdictText:verdictText, descText:descText,
    email: window._gateEmail || '',
    date: new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})
  };

  // Animate ring
  const ring = document.getElementById('ringFill');
  ring.style.stroke = ringColor;
  setTimeout(()=>{
    ring.style.strokeDashoffset = 339 - (339 * overall/100);
    animateCounter('ringNum', 0, overall, 1800);
  }, 300);

  // Pillar score cards
  const pillarData = [
    {label:'Pillar One',name:'Permissionless Prospecting',score:s1,cls:'p1'},
    {label:'Pillar Two',name:'Strategic Storytelling',score:s2,cls:'p2'},
    {label:'Pillar Three',name:'Visualised Value',score:s3,cls:'p3'},
  ];

  document.getElementById('pillarScores').innerHTML = pillarData.map(p=>{
    const grade = p.score>=75?'Strong':'Solid'??p.score>=50?'Needs Work':'Weak';
    const gradeClass = p.score>=75?'grade-strong':p.score>=50?'grade-ok':'grade-weak';
    const gradeLabel = p.score>=75?'Strong':p.score>=50?'Developing':'Weak';
    return `
      <div class="ps-card ${p.cls}">
        <div class="ps-card-label">${p.label}</div>
        <div class="ps-card-pillar">${p.name}</div>
        <div class="ps-bar-wrap"><div class="ps-bar-fill" style="width:0%" data-width="${p.score}%"></div></div>
        <div>
          <span class="ps-score-num">${p.score}</span><span class="ps-score-denom">/100</span>
          <span class="ps-grade ${gradeClass}">${gradeLabel}</span>
        </div>
      </div>
    `;
  }).join('');

  // Animate pillar bars
  setTimeout(()=>{
    document.querySelectorAll('.ps-bar-fill').forEach(el=>{
      el.style.width = el.dataset.width;
    });
  }, 600);

  // Recommendations
  buildRecs(s1,s2,s3);
}

function buildRecs(s1,s2,s3){
  const recs = [];

  // Prospecting recs
  if(s1<50){
    recs.push({priority:1,pillar:'p1',tag:'Prospecting',title:'Lead with value, not a pitch',text:'Your first message should never mention what you do. Lead with a specific, researched insight about their business. Something they\'d find useful regardless of whether they hire you.'});
  }
  if(scores[2]<=2){
    recs.push({priority:1,pillar:'p1',tag:'Prospecting',title:'Stay present for the long run',text:'Most buyers are not ready yet, so do not stop after a few emails. Plan relevant, value-led touchpoints over months, each one useful in its own right, so you are the obvious choice when the need arrives.'});
  }
  if(scores[3]<=2){
    recs.push({priority:2,pillar:'p1',tag:'Prospecting',title:'Build your dream client list',text:'Stop going broad. Identify 20-30 companies you most want to work with. Build a dossier on each. Their market shifts, blind spots and what you uniquely bring to them.'});
  }

  // Storytelling recs
  if(s2<50){
    recs.push({priority:1,pillar:'p2',tag:'Storytelling',title:'Delete your "About Us" slide',text:'Replace it with one sharp insight about the client that proves you\'ve done your homework. This single move will change the energy in the room from the first slide.'});
  }
  if(scores[7]<=2){
    recs.push({priority:1,pillar:'p2',tag:'Storytelling',title:'Restructure around a narrative arc',text:'Every winning pitch has a tension point. Define the complication clearly. The thing that means the status quo can\'t hold. Then build your resolution to feel inevitable.'});
  }
  if(scores[10]<=2){
    recs.push({priority:1,pillar:'p2',tag:'Storytelling',title:'Define your win theme before you open a slide',text:'A win theme is the single strategic idea that answers \'why us, why now?\', and it should be decided before a single slide is built. Without it, your pitch is a collection of content rather than an argument. Start every pitch by writing your win theme in one sentence, then test every section against it.'});
  }

  // Visual recs
  if(s3<50){
    recs.push({priority:1,pillar:'p3',tag:'Visual Design',title:'Apply the glance test to every slide',text:'Look at each slide for 3 seconds. Is the most important thing instantly obvious? If you have to read it to understand it, the visual isn\'t working. Redesign until the answer is yes.'});
  }
  if(scores[11]<=2){
    recs.push({priority:1,pillar:'p3',tag:'Visual Design',title:'One idea per slide. No exceptions',text:'Your slides are not a document. Remove 80% of the text from your three most cluttered slides and replace with one clear visual or data point. Then do the same for the rest.'});
  }
  if(scores[14]<=2){
    recs.push({priority:2,pillar:'p3',tag:'Visual Design',title:'Redesign your deck template',text:'If your deck is more than 12 months old, it\'s working against you. Treat it as a piece of creative work. The same standard you\'d apply to anything you\'d make for a client.'});
  }

  // Always add a positive if scoring well overall
  const avg = (s1+s2+s3)/3;
  if(avg>=70){
    recs.push({priority:3,pillar:'p1',tag:'Next Level',title:'Focus on compounding, not fixing',text:'At your score, the gains come from making your strong areas stronger. Not plugging gaps. Systematise what\'s working so it runs consistently, without relying on individual effort.'});
  }

  // Sort by priority
  recs.sort((a,b)=>a.priority-b.priority);
  window._lastRecs = recs.slice(0,5);

  const tagClasses = {p1:'tag-p1',p2:'tag-p2',p3:'tag-p3'};
  const priLabels = {1:'HIGH',2:'MED',3:'LOW'};
  const priClasses = {1:'pri-1',2:'pri-2',3:'pri-3'};

  document.getElementById('recCards').innerHTML = recs.slice(0,5).map(r=>`
    <div class="rec-card">
      <div class="rec-priority ${priClasses[r.priority]}">${priLabels[r.priority]}</div>
      <div>
        <div class="rec-pillar-tag ${tagClasses[r.pillar]}">${r.tag}</div>
        <div class="rec-body-title">${r.title}</div>
        <div class="rec-body-text">${r.text}</div>
      </div>
    </div>
  `).join('');
}


/* ════════════════════════════════════════════════════════════════
   SLPdf, a very small, self-contained PDF writer.
   No library, no CDN, no network. Produces a real, text-based,
   searchable PDF using the standard Helvetica fonts, which every
   PDF reader has built in. Everything the results PDF needs and
   nothing it doesn't.
════════════════════════════════════════════════════════════════ */
function SLPdf(){
  this.W = 595.28; this.H = 841.89;   // A4 points
  this.pages = [];                     // each: {ops:[], links:[]}
  this.cur = null;
  this.newPage();
}
SLPdf.WIDTHS = null;
SLPdf.prototype.newPage = function(){
  this.cur = {ops:[], links:[]};
  this.pages.push(this.cur);
  return this.cur;
};
SLPdf.prototype._esc = function(t){
  return String(t).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
};
/* WinAnsi-ish: map the few non-ASCII characters we actually use. */
SLPdf.prototype._enc = function(t){
  var map = {'\u2019':"'",'\u2018':"'",'\u201c':'"','\u201d':'"','\u2014':'-','\u2013':'-',
             '\u00a3':'\\243','\u00b7':'\\267','\u2192':'->','\u2193':'v','\u2714':'*',
             '\u2026':'...','\u00e9':'\\351','\u00a0':' '};
  var out = '';
  for (var i=0;i<t.length;i++){
    var c = t[i], code = t.charCodeAt(i);
    if (map[c] !== undefined) { out += map[c]; }
    else if (code < 32) { out += ' '; }
    else if (code < 127) { out += c; }
    else if (code < 256) { out += '\\' + ('000'+code.toString(8)).slice(-3); }
    else { out += '?'; }
  }
  return out;
};
SLPdf.prototype._y = function(y){ return this.H - y; };   // top-left origin
SLPdf.prototype.rect = function(x,y,w,h,rgb){
  this.cur.ops.push(rgb[0]+' '+rgb[1]+' '+rgb[2]+' rg '+
    x.toFixed(2)+' '+this._y(y+h).toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2)+' re f');
};
SLPdf.prototype.roundRect = function(x,y,w,h,r,rgb){
  r = Math.min(r, w/2, h/2);
  var k = 0.5523*r, b = this._y(y+h), t = this._y(y);
  var o = [];
  o.push(rgb[0]+' '+rgb[1]+' '+rgb[2]+' rg');
  o.push((x+r).toFixed(2)+' '+b.toFixed(2)+' m');
  o.push((x+w-r).toFixed(2)+' '+b.toFixed(2)+' l');
  o.push((x+w-r+k).toFixed(2)+' '+b.toFixed(2)+' '+(x+w).toFixed(2)+' '+(b+r-k).toFixed(2)+' '+(x+w).toFixed(2)+' '+(b+r).toFixed(2)+' c');
  o.push((x+w).toFixed(2)+' '+(t-r).toFixed(2)+' l');
  o.push((x+w).toFixed(2)+' '+(t-r+k).toFixed(2)+' '+(x+w-r+k).toFixed(2)+' '+t.toFixed(2)+' '+(x+w-r).toFixed(2)+' '+t.toFixed(2)+' c');
  o.push((x+r).toFixed(2)+' '+t.toFixed(2)+' l');
  o.push((x+r-k).toFixed(2)+' '+t.toFixed(2)+' '+x.toFixed(2)+' '+(t-r+k).toFixed(2)+' '+x.toFixed(2)+' '+(t-r).toFixed(2)+' c');
  o.push(x.toFixed(2)+' '+(b+r).toFixed(2)+' l');
  o.push(x.toFixed(2)+' '+(b+r-k).toFixed(2)+' '+(x+r-k).toFixed(2)+' '+b.toFixed(2)+' '+(x+r).toFixed(2)+' '+b.toFixed(2)+' c');
  o.push('f');
  this.cur.ops.push(o.join('\n'));
};
SLPdf.prototype.circle = function(cx,cy,r,rgb){
  var k = 0.5523*r, y = this._y(cy);
  this.cur.ops.push(
    rgb[0]+' '+rgb[1]+' '+rgb[2]+' rg\n'+
    (cx-r).toFixed(2)+' '+y.toFixed(2)+' m\n'+
    (cx-r).toFixed(2)+' '+(y+k).toFixed(2)+' '+(cx-k).toFixed(2)+' '+(y+r).toFixed(2)+' '+cx.toFixed(2)+' '+(y+r).toFixed(2)+' c\n'+
    (cx+k).toFixed(2)+' '+(y+r).toFixed(2)+' '+(cx+r).toFixed(2)+' '+(y+k).toFixed(2)+' '+(cx+r).toFixed(2)+' '+y.toFixed(2)+' c\n'+
    (cx+r).toFixed(2)+' '+(y-k).toFixed(2)+' '+(cx+k).toFixed(2)+' '+(y-r).toFixed(2)+' '+cx.toFixed(2)+' '+(y-r).toFixed(2)+' c\n'+
    (cx-k).toFixed(2)+' '+(y-r).toFixed(2)+' '+(cx-r).toFixed(2)+' '+(y-k).toFixed(2)+' '+(cx-r).toFixed(2)+' '+y.toFixed(2)+' c\nf');
};
SLPdf.prototype.line = function(x1,y1,x2,y2,rgb,w){
  this.cur.ops.push(rgb[0]+' '+rgb[1]+' '+rgb[2]+' RG '+(w||1)+' w '+
    x1.toFixed(2)+' '+this._y(y1).toFixed(2)+' m '+x2.toFixed(2)+' '+this._y(y2).toFixed(2)+' l S');
};
SLPdf.prototype.text = function(t,x,y,opts){
  opts = opts || {};
  var size = opts.size || 10, bold = !!opts.bold, rgb = opts.color || [0,0,0];
  var font = bold ? '/F2' : (opts.italic ? '/F3' : '/F1');
  if (opts.align === 'right') x -= this.textWidth(t,size,bold,opts.italic);
  else if (opts.align === 'center') x -= this.textWidth(t,size,bold,opts.italic)/2;
  this.cur.ops.push('BT '+rgb[0]+' '+rgb[1]+' '+rgb[2]+' rg '+font+' '+size+' Tf '+
    x.toFixed(2)+' '+this._y(y).toFixed(2)+' Td ('+this._enc(this._esc(t))+') Tj ET');
};
/* Helvetica advance widths (per 1000 units) for the printable ASCII range. */
SLPdf.W_REG = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
SLPdf.W_BOLD= [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
SLPdf.prototype.textWidth = function(t,size,bold,italic){
  var tbl = bold ? SLPdf.W_BOLD : SLPdf.W_REG, total = 0;
  t = String(t);
  for (var i=0;i<t.length;i++){
    var c = t.charCodeAt(i);
    if (c === 0x2014 || c === 0x2013) c = 45;
    if (c === 0x2019 || c === 0x2018) c = 39;
    if (c === 0x201c || c === 0x201d) c = 34;
    if (c === 0x00a3) { total += (bold?556:556); continue; }
    if (c === 0x00b7) { total += 278; continue; }
    total += (c >= 32 && c <= 126) ? tbl[c-32] : 556;
  }
  return total * size / 1000;
};
SLPdf.prototype.wrap = function(t,maxW,size,bold,italic){
  var words = String(t).split(/\s+/), lines = [], cur = '';
  for (var i=0;i<words.length;i++){
    var trial = cur ? cur+' '+words[i] : words[i];
    if (this.textWidth(trial,size,bold,italic) <= maxW || !cur) cur = trial;
    else { lines.push(cur); cur = words[i]; }
  }
  if (cur) lines.push(cur);
  return lines;
};
SLPdf.prototype.link = function(x,y,w,h,url){
  this.cur.links.push({x:x, y:this._y(y+h), w:w, h:h, url:url});
};
SLPdf.prototype.build = function(){
  var objs = [], self = this;
  function add(s){ objs.push(s); return objs.length; }       // 1-based object number
  var catalogN = 1, pagesN = 2;
  objs.push(null); objs.push(null);                           // reserve 1,2
  var f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  var f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  var f3 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>');
  var kids = [];
  this.pages.forEach(function(pg){
    var stream = pg.ops.join('\n');
    var sN = add('<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream');
    var annots = '';
    if (pg.links.length){
      var ids = pg.links.map(function(l){
        return add('<< /Type /Annot /Subtype /Link /Rect ['+l.x.toFixed(2)+' '+l.y.toFixed(2)+' '+
          (l.x+l.w).toFixed(2)+' '+(l.y+l.h).toFixed(2)+'] /Border [0 0 0] /A << /S /URI /URI ('+
          self._esc(l.url)+') >> >>');
      });
      annots = ' /Annots ['+ids.map(function(i){return i+' 0 R';}).join(' ')+']';
    }
    var pN = add('<< /Type /Page /Parent '+pagesN+' 0 R /MediaBox [0 0 '+self.W.toFixed(2)+' '+self.H.toFixed(2)+
      '] /Resources << /Font << /F1 '+f1+' 0 R /F2 '+f2+' 0 R /F3 '+f3+' 0 R >> >> /Contents '+sN+' 0 R'+annots+' >>');
    kids.push(pN);
  });
  objs[0] = '<< /Type /Catalog /Pages '+pagesN+' 0 R >>';
  objs[1] = '<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.map(function(i){return i+' 0 R';}).join(' ')+'] >>';

  var out = '%PDF-1.4\n', offsets = [];
  for (var i=0;i<objs.length;i++){
    offsets.push(out.length);
    out += (i+1)+' 0 obj\n'+objs[i]+'\nendobj\n';
  }
  var xref = out.length;
  out += 'xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
  for (var j=0;j<offsets.length;j++){
    out += ('0000000000'+offsets[j]).slice(-10)+' 00000 n \n';
  }
  out += 'trailer\n<< /Size '+(objs.length+1)+' /Root '+catalogN+' 0 R >>\nstartxref\n'+xref+'\n%%EOF';
  return out;
};
SLPdf.prototype.save = function(filename){
  var str = this.build();
  var bytes = new Uint8Array(str.length);
  for (var i=0;i<str.length;i++) bytes[i] = str.charCodeAt(i) & 0xff;
  var blob = new Blob([bytes], {type:'application/pdf'});
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
};

/* ════════════════════════════════════
   PDF DOWNLOAD OF RESULTS
   Built on the small SLPdf writer above: a real, text-based,
   searchable PDF, generated entirely in the browser with no
   library and no network call.
════════════════════════════════════ */
function downloadResultsPDF(){
  var btn  = document.getElementById('pdfBtn');
  var note = document.getElementById('pdfNote');
  var label = btn ? btn.textContent : '';

  if(!lastResult){
    if(note) note.textContent = 'Finish the assessment first and your results will be ready to download.';
    return;
  }
  if(btn){ btn.textContent = 'Building your PDF…'; btn.disabled = true; }

  try{
    var r = lastResult;
    var d = new SLPdf();
    var PW = d.W, PH = d.H, M = 52, CW = PW - M*2;
    var BLUE=[0.173,0.337,0.929], BLUED=[0.063,0.212,0.753], TEAL=[0.369,0.918,0.831], TEALD=[0.047,0.478,0.4];
    var DARK=[0.031,0.031,0.031], INK=[0.275,0.275,0.298], GREY=[0.47,0.47,0.49],
        LGREY=[0.66,0.66,0.68], LINE=[0.894,0.886,0.871], WHITE=[1,1,1], TRACK=[0.918,0.91,0.894];
    var y = 0, pageNo = 1;

    function grade(v){ return v>=75 ? 'Strong' : v>=50 ? 'Developing' : 'Needs attention'; }

    function footer(){
      d.line(M, PH-54, PW-M, PH-54, LINE, 0.7);
      d.text('Scope & Lens  ·  Permissionless agency growth  ·  scopeandlens.com', M, PH-38, {size:7.5, color:LGREY});
      d.text(String(pageNo), PW-M, PH-38, {size:7.5, color:LGREY, align:'right'});
    }
    function header(){
      d.line(M, 44, PW-M, 44, LINE, 0.6);
      d.text('SCOPE & LENS', M, 40, {size:7, bold:true, color:BLUE});
      d.text('Permissionless Healthcheck  ·  ' + r.overall + '/100', PW-M, 40, {size:7, color:LGREY, align:'right'});
    }
    function newPage(){ footer(); d.newPage(); pageNo++; header(); y = 78; }
    function room(h){ if(y + h > PH - 78) newPage(); }

    function heading(t){
      room(48);
      d.text(t, M, y, {size:13.5, bold:true, color:DARK});
      y += 9;
      d.line(M, y, M+34, y, BLUE, 2.2);
      y += 22;
    }
    function eyebrow(t){
      room(26);
      d.text(t.toUpperCase(), M, y, {size:7.5, bold:true, color:BLUE});
      y += 16;
    }
    function body(t, size, color, lead, indent){
      size = size || 9.5; lead = lead || 14; color = color || INK; indent = indent || 0;
      d.wrap(t, CW - indent, size, false).forEach(function(l){
        room(lead); d.text(l, M + indent, y, {size:size, color:color}); y += lead;
      });
    }
    function bold(t, size, color, lead, indent){
      size = size || 10; lead = lead || 14; color = color || DARK; indent = indent || 0;
      d.wrap(t, CW - indent, size, true).forEach(function(l){
        room(lead); d.text(l, M + indent, y, {size:size, bold:true, color:color}); y += lead;
      });
    }

    /* ───────── cover band ───────── */
    d.rect(0, 0, PW, 190, DARK);
    d.rect(0, 186, PW, 4, BLUE);
    for (var gy = 14; gy < 182; gy += 22){
      for (var gx = 14; gx < PW-8; gx += 22){
        d.circle(gx, gy, 0.8, [0.14,0.14,0.16]);
      }
    }
    d.text('SCOPE & LENS  ·  GROWTH ASSESSMENT', M, 50, {size:8, bold:true, color:TEAL});

    var tLines = d.wrap(r.verdict, CW - 128, 21, true);
    tLines.slice(0,3).forEach(function(l,i){
      d.text(l, M, 88 + i*25, {size:21, bold:true, color:WHITE});
    });
    var subY = 88 + Math.min(tLines.length,3)*25 + 14;
    d.wrap(r.sub, CW - 128, 9.5, false).slice(0,2).forEach(function(l,i){
      d.text(l, M, subY + i*14, {size:9.5, color:[0.62,0.62,0.66]});
    });

    d.circle(PW - M - 44, 96, 44, BLUE);
    d.text(String(r.overall), PW - M - 44, 103, {size:28, bold:true, color:WHITE, align:'center'});
    d.text('OUT OF 100', PW - M - 44, 119, {size:7.5, bold:true, color:[0.82,0.82,1], align:'center'});

    y = 226;
    d.text((r.email ? r.email + '   ·   ' : '') + r.date, M, y, {size:8, color:GREY});
    y += 32;

    /* ───────── verdict ───────── */
    eyebrow('Your verdict');
    bold(String(r.verdictText).replace(/\.$/,''), 15, DARK, 19);
    y += 6;
    body(r.descText, 10, INK, 15.4);
    y += 18;

    /* ───────── pillars ───────── */
    heading('Your three pillar scores');
    [['Permissionless Prospecting', r.s1, 'Creating opportunities before a brief exists'],
     ['Strategic Storytelling',     r.s2, 'A story the client can repeat without you in the room'],
     ['Visualised Value',           r.s3, 'Thinking that lands visually, not on a dense slide']
    ].forEach(function(p){
      room(62);
      d.text(p[0], M, y, {size:10.5, bold:true, color:DARK});
      d.text(p[1] + '%  ·  ' + grade(p[1]), PW-M, y, {size:10.5, bold:true, color:BLUE, align:'right'});
      y += 10;
      d.roundRect(M, y, CW, 7, 3.5, TRACK);
      d.roundRect(M, y, Math.max(7, CW * p[1] / 100), 7, 3.5, p[1] >= 75 ? TEALD : BLUE);
      y += 18;
      d.text(p[2], M, y, {size:8.5, color:GREY});
      y += 24;
    });
    y += 8;

    /* ───────── recommendations ───────── */
    var recs = window._lastRecs || [];
    if(recs.length){
      heading('What to fix first');
      var priLabel = {1:'HIGH PRIORITY', 2:'MEDIUM PRIORITY', 3:'LOWER PRIORITY'};
      recs.forEach(function(rec, i){
        room(86);
        d.text((priLabel[rec.priority] || '') + '   ·   ' + String(rec.tag).toUpperCase(), M, y, {size:7.5, bold:true, color:BLUE});
        y += 16;
        bold((i+1) + '.  ' + rec.title, 11, DARK, 15);
        y += 4;
        body(rec.text, 9.5, INK, 14);
        y += 18;
      });
    }

    /* ───────── answers ───────── */
    var answers = orderedAnswers();
    if(answers.length){
      newPage();
      heading('Your answers in full');
      body('Fifteen questions, your answer to each, and the score it carried. Useful for comparing where you are now against where you are in six months.', 9.5, GREY, 14);
      y += 14;
      var currentPillar = '';
      answers.forEach(function(a){
        if(a.pillar !== currentPillar){
          currentPillar = a.pillar;
          room(40); y += 8;
          d.text(currentPillar.toUpperCase(), M, y, {size:8, bold:true, color:BLUE});
          y += 17;
        }
        room(50);
        bold('Q' + a.q + '.  ' + a.question, 9, DARK, 12.8);
        d.wrap(a.answer, CW - 48, 9, false).forEach(function(l){
          room(12.8); d.text(l, M + 14, y, {size:9, color:BLUE}); y += 12.8;
        });
        d.text(a.score + ' / 4', M + 14, y + 1, {size:7.5, color:LGREY});
        y += 21;
      });
    }

    /* ───────── closing ───────── */
    newPage();
    d.roundRect(M, y, CW, 234, 14, DARK);
    d.text('THE NEXT STEP', M + 30, y + 44, {size:8, bold:true, color:TEAL});
    d.text('The Permissionless Audit', M + 30, y + 76, {size:19, bold:true, color:WHITE});
    d.wrap('Your score shows where the gaps are. The audit is where we work out why, live on a call with me, '
         + 'and decide what to fix first. It is free, there are a limited number of spots each month, and '
         + 'there is no pitch at the end of it.', CW - 60, 10, false).forEach(function(l,i){
      d.text(l, M + 30, y + 104 + i*15, {size:10, color:[0.69,0.69,0.72]});
    });
    d.roundRect(M + 30, y + 170, 218, 36, 18, BLUE);
    d.text('scopeandlens.com/#healthcheck', M + 139, y + 193, {size:10, bold:true, color:WHITE, align:'center'});
    d.link(M + 30, y + 170, 218, 36, 'https://scopeandlens.com/free-audit.html');
    y += 264;

    heading('How the three pillars work together');
    body('Permissionless Prospecting creates the opportunity. Strategic Storytelling makes it winnable. '
       + 'Visualised Value makes the thinking impossible to ignore. Agencies that only fix one of the three '
       + 'tend to see the problem move rather than disappear.', 9.5, INK, 14);
    footer();

    var stamp = new Date().toISOString().slice(0,10);
    d.save('Scope-and-Lens-Permissionless-Healthcheck-' + r.overall + '-' + stamp + '.pdf');

    if(btn){ btn.textContent = 'Downloaded ✓'; }
    if(note) note.textContent = 'Saved to your downloads. Send it to whoever needs to see it.';
    setTimeout(function(){ if(btn){ btn.textContent = label; btn.disabled = false; } }, 2600);
  }catch(err){
    console.warn('PDF build failed:', err);
    if(btn){ btn.textContent = label; btn.disabled = false; }
    if(note) note.textContent = 'Couldn’t build the PDF here. Opening your browser print dialogue instead, choose "Save as PDF".';
    window.print();
  }
}

function animateCounter(id, from, to, duration){
  const el = document.getElementById(id);
  const start = performance.now();
  function step(now){
    const progress = Math.min((now-start)/duration, 1);
    const eased = 1-(1-progress)**3;
    el.textContent = Math.round(from + (to-from)*eased);
    if(progress<1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ════════════════════════════════════
   RETAKE
════════════════════════════════════ */
function retake(){
  Object.keys(scores).forEach(k=>delete scores[k]);
  document.querySelectorAll('.q-option').forEach(b=>b.classList.remove('selected'));
  document.querySelectorAll('.q-card').forEach(c=>{c.classList.remove('answered','visible');});
  document.getElementById('results').classList.remove('visible');
  document.getElementById('results').style.display='none';
  document.getElementById('progressFill').style.width='0%';
  document.getElementById('progressCount').textContent='0 / 15';
  goToStage('p1');
  updateProgress();
  checkNextBtn();
}
/* ════════════════════════════════════
   EMAIL GATE
════════════════════════════════════ */
window._gateUnlocked = false;
window._pendingReveal = null; // 'quiz' | 'heatmap'

function showEmailGate(){
  const gate = document.getElementById('emailGate');
  gate.classList.add('visible');
  setTimeout(()=>document.getElementById('gateEmailInput').focus(), 350);
  // Allow Enter key to submit
  document.getElementById('gateEmailInput').onkeydown = function(e){
    if(e.key==='Enter') submitGate();
  };
}

function hideEmailGate(){
  const gate = document.getElementById('emailGate');
  gate.classList.remove('visible');
}

async function submitGate(){
  const input = document.getElementById('gateEmailInput');
  const errEl = document.getElementById('gateError');
  const btn   = document.getElementById('gateSubmitBtn');
  const email = input.value.trim();

  if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    errEl.style.display='block';
    input.style.borderColor='#e03333';
    return;
  }
  errEl.style.display='none';
  input.style.borderColor='';
  btn.disabled = true;
  btn.textContent = 'Unlocking…';

  // Compute scores now so we can include them in the email
  const s1 = pillarScore(P1_QS);
  const s2 = pillarScore(P2_QS);
  const s3 = pillarScore(P3_QS);
  const overall = Math.round((s1+s2+s3)/3);

  // Score labels
  const gradeLabel = (s) => s>=75?'Strong':s>=50?'Developing':'Needs attention';
  const verdictText = overall>=80?"You're winning for the right reasons."
    :overall>=60?"You're competitive, but there are gaps to close."
    :overall>=40?"You're leaving wins on the table."
    :"Your pitch process needs a reset.";

  // Priority pillar (lowest score)
  const pillars = [
    {name:'Permissionless Prospecting', score:s1},
    {name:'Strategic Storytelling',     score:s2},
    {name:'Visualised Value',           score:s3}
  ];
  const priority = pillars.reduce((a,b)=>a.score<=b.score?a:b);

  // 1. Notify Josh via Formspree (includes scores)
  try {
    await fetch('https://formspree.io/f/mbdzjdaw', {
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body: JSON.stringify({
        _subject: `Permissionless Healthcheck: ${email} scored ${overall}%`,
        _replyto: email,
        email, tool:'Permissionless Healthcheck',
        overall_score: overall + '%',
        prospecting: s1 + '%',
        storytelling: s2 + '%',
        visual_design: s3 + '%',
        priority_pillar: priority.name + ' (' + priority.score + '%)',
        verdict: verdictText,
        answers: answersAsText(),
        message:
          `New Permissionless Healthcheck\n\n` +
          `From: ${email}\n` +
          `Overall: ${overall}%. ${verdictText}\n` +
          `Prospecting: ${s1}%   Storytelling: ${s2}%   Visualised Value: ${s3}%\n` +
          `Weakest pillar: ${priority.name} (${priority.score}%)\n\n` +
          `──────── THEIR ANSWERS ────────\n\n` +
          answersAsText()
      })
    });
  } catch(e){ console.warn('Formspree failed:',e); }

  // 2. Send personalised results email to the user via EmailJS
  // Template: create at emailjs.com with these variables:
  //   {{to_email}}, {{overall_score}}, {{verdict}},
  //   {{p1_score}}, {{p1_label}}, {{p2_score}}, {{p2_label}}, {{p3_score}}, {{p3_label}},
  //   {{priority_pillar}}, {{playbook_url}}
  try {
    if(typeof emailjs !== 'undefined'){
      await emailjs.send(
        'YOUR_EMAILJS_SERVICE_ID',   // replace: your EmailJS Service ID
        'YOUR_ASSESSMENT_TEMPLATE_ID', // replace: your assessment results template ID
        {
          to_email:        email,
          overall_score:   overall + '%',
          verdict:         verdictText,
          p1_score:        s1 + '%',
          p1_label:        gradeLabel(s1),
          p2_score:        s2 + '%',
          p2_label:        gradeLabel(s2),
          p3_score:        s3 + '%',
          p3_label:        gradeLabel(s3),
          priority_pillar: priority.name,
          priority_score:  priority.score + '%',
          playbook_url:    'https://www.scopeandlens.com/pitch-win-playbook',
          linkedin_url:    'https://www.linkedin.com/company/111906013'
        }
      );
    }
  } catch(e){ console.warn('EmailJS send failed:',e); }

  // Unlock and reveal
  window._gateEmail = email;
  window._gateUnlocked = true;
  hideEmailGate();

  if(window._pendingReveal === 'quiz'){
    window._pendingReveal = null;
    _doShowResults();
  }
}




