
/* ══════════════════════════════════════════════════════════════
   The library the suggestions are built from.
   Discipline decides the SHAPE of the asset.
   Sector decides the SIGNAL you watch for.
   Role decides WHO it is written for and what they are judged on.
   Problem decides the ANGLE you take.
   ══════════════════════════════════════════════════════════════ */
var DISCIPLINES = {
  creative: { label: 'Creative &amp; advertising', assets: [
    { name: 'The Unasked-For Route',
      what: 'Take one live {SECTOR} campaign {TARGET} is running and build a second route for it. Not a critique, a genuine alternative with a different insight behind it.',
      why: 'It skips the credentials conversation entirely. A {ROLE} cannot judge your showreel against their problem, but they can judge work made for their problem.',
      steps: ['Pick one campaign of theirs currently in market, ideally one that has been running a while.',
              'Write the insight you think they missed in a single sentence, then build three to five frames around it.',
              'Keep it rough on purpose. Finished work looks like a pitch, a route looks like thinking.'],
      line: 'Saw your {SECTOR} work running again this month. We had a different thought about the insight underneath it, so we built it. No agenda, thought you might find it interesting.' },
    { name: 'The Brief They Should Have Written',
      what: 'Write the one-page brief you believe {TARGET} is actually facing, based on {PROBLEM_SHORT}, and send it to them before anyone briefs you.',
      why: 'Most agencies answer briefs. Writing the brief puts you upstream of the decision, where the {ROLE} is still forming their view.',
      steps: ['Pull their last two campaigns, their category context and any public commentary on {PROBLEM_SHORT}.',
              'Write it as they would: the business problem, the audience, the barrier, the measure of success.',
              'End with the one question you would want answered before anyone started work.'],
      line: 'We wrote the brief we think you are wrestling with. We might have it completely wrong, which is half the reason for sending it.' },
    { name: 'The Category Sameness Teardown',
      what: 'Put the last twelve months of {SECTOR} advertising side by side and show how indistinguishable it has become, with {TARGET} in the mix.',
      why: 'Distinctiveness is the one thing a {ROLE} is quietly worried about and nobody will say out loud. Evidence is kinder than opinion.',
      steps: ['Gather eight to ten executions from the category, including theirs and their closest rivals.',
              'Strip the logos. Ask five people to match ad to brand and record how badly they do.',
              'Show the result, then one page on what distinctiveness would look like for them specifically.'],
      line: 'We stripped the logos off a year of {SECTOR} advertising and asked people to match them up. The results were uncomfortable for everyone, including us.' }
  ]},
  media: { label: 'Media &amp; performance', assets: [
    { name: 'The Visible Spend Map',
      what: 'Map what {TARGET} is visibly spending against, where their share of voice sits versus the {SECTOR} field, and where the obvious gaps are.',
      why: 'A {ROLE} is measured on efficiency they cannot always see. Showing them their own shape of spend from the outside is genuinely new information.',
      steps: ['Use public ad libraries, press and whatever category data you already licence.',
              'Build one chart: their spend shape versus the three competitors they care about.',
              'Mark the two channels where the field is crowded and the one where it is not.'],
      line: 'We mapped where {SECTOR} money is going this quarter. There is one channel nobody in your set is using, which felt worth flagging.' },
    { name: 'The Wastage Estimate',
      what: 'Model roughly what {TARGET} is likely losing to frequency, overlap or poor timing, using what you can see from outside.',
      why: 'It converts {PROBLEM_SHORT} into a number. Numbers get forwarded internally. Opinions do not.',
      steps: ['Be transparent about your assumptions and show them on the page.',
              'Give a range, never a single figure, and explain what would narrow it.',
              'Offer to swap your assumptions for their real numbers.'],
      line: 'We built a rough model of where the leakage might be. The assumptions are ours and probably wrong, which is exactly why it is worth twenty minutes.' },
    { name: 'The Moment They Are Missing',
      what: 'Find the seasonal, cultural or category moment in {SECTOR} that {TARGET} is not planning for, and show what showing up there would take.',
      why: 'It proves you understand their calendar, not just their media. That is the difference between a supplier and a partner to a {ROLE}.',
      steps: ['Pull search, social and retail data around the moment to prove it is real.',
              'Show who currently owns it and how thinly.',
              'Sketch the plan on one page with a realistic budget range.'],
      line: 'There is a moment in {SECTOR} that your category keeps underplaying. We pulled the data and sketched what owning it would look like.' }
  ]},
  brand: { label: 'Brand &amp; design', assets: [
    { name: 'The Touchpoint Audit',
      what: 'Walk every public touchpoint {TARGET} owns, from the website to packaging to the recruitment ads, and show where the brand falls apart.',
      why: 'Nobody inside a business sees their brand the way a customer does. For a {ROLE} this is a mirror they cannot get internally.',
      steps: ['Screenshot everything. Fifteen to twenty touchpoints is plenty.',
              'Mark each one consistent, drifting or off-brand, and be fair about it.',
              'End on the three fixes with the highest visibility and the lowest effort.'],
      line: 'We walked your brand the way a customer would, across about twenty touchpoints. Most of it holds up. Three things really do not.' },
    { name: 'The Distinctive Asset Test',
      what: 'Test whether {TARGET} actually owns any distinctive assets in {SECTOR}, or whether the category looks identical without logos.',
      why: 'It gives a {ROLE} ammunition for the internal argument they are already having about consistency and investment.',
      steps: ['Pick five of their assets: colour, shape, character, sound, type.',
              'Run a quick unbranded recognition test with thirty people. It costs very little.',
              'Report what they own, what they are renting and what they have lost.'],
      line: 'We ran a quick unbranded recognition test on {SECTOR}. You own one asset outright. The others are up for grabs.' },
    { name: 'The Five Year Drift',
      what: 'Show how {TARGET} has looked and sounded over five years, side by side, and where the drift has cost them coherence.',
      why: 'It makes {PROBLEM_SHORT} visible in a way a list of principles never could, and it is impossible to argue with.',
      steps: ['Use the Wayback Machine, old campaigns, packaging shots and annual reports.',
              'Lay it out as one horizontal timeline.',
              'Name the moment the drift started and what changed around it.'],
      line: 'We laid out five years of your brand on one page. The drift is clearer than you would expect, and there is a specific moment it starts.' }
  ]},
  data: { label: 'Data &amp; insight', assets: [
    { name: 'The Signal Report',
      what: 'Pull what public data says about {SECTOR} demand right now and show {TARGET} the shift nobody in their category has acted on.',
      why: 'A {ROLE} is paid to see things early. Handing them something they can take into a board meeting is worth more than any credentials deck.',
      steps: ['Use search trends, open category data, reviews and job postings. All free.',
              'Find one shift that is real and under-discussed, not the obvious one.',
              'Write it as a short two-page memo. Memos get read.'],
      line: 'We pulled the {SECTOR} demand data for the last eighteen months. One shift stood out and nobody in your category seems to have moved on it yet.' },
    { name: 'The Customer Gap',
      what: 'Mine public reviews, forums and app store feedback for {TARGET} and surface the thing their customers keep saying that nobody is fixing.',
      why: 'It is their own customers talking. That makes it uncomfortable and unarguable, which is exactly why a {ROLE} will act on it.',
      steps: ['Pull three hundred or more reviews across every platform they appear on.',
              'Code them for theme, not sentiment. Sentiment tells you nothing useful.',
              'Lead with the one theme that is both frequent and fixable.'],
      line: 'We read about four hundred of your reviews and coded them by theme. One thing comes up far more than anything else, and it looks fixable.' },
    { name: 'The Measurement Honesty Check',
      what: 'Show {TARGET} what their current reporting probably cannot tell them about {PROBLEM_SHORT}, and what it would take to answer it properly.',
      why: 'Every {ROLE} suspects their measurement is flattering them. Naming it kindly, with a route out, builds more trust than any case study.',
      steps: ['Map the questions a board would ask against what their likely stack can answer.',
              'Mark each one answerable, partly answerable or guesswork.',
              'Show the smallest change that moves the most questions into the first column.'],
      line: 'We mapped the questions your board probably asks against what most stacks in {SECTOR} can actually answer. The gap is usually bigger than people expect.' }
  ]},
  digital: { label: 'Digital, ecommerce &amp; performance', assets: [
    { name: 'The Journey Teardown',
      what: 'Record yourself going through {TARGET}\\u2019s real buying journey end to end and narrate every point where you nearly gave up.',
      why: 'Nobody internally has done this in months. For a {ROLE} a five minute video of a real person struggling is worth more than a hundred-page audit.',
      steps: ['Do it on a phone, on data, like a customer would. Not on your office wifi on a desktop.',
              'Keep the recording under six minutes and talk through what you are thinking.',
              'Send a one-page list of fixes ranked by effort against impact.'],
      line: 'I recorded myself buying from you on my phone. It took longer than it should have, and I think three of the reasons are quick fixes.' },
    { name: 'The Speed Tax',
      what: 'Measure {TARGET}\\u2019s load times against the {SECTOR} field and convert the difference into an estimate of lost revenue.',
      why: 'It turns a technical problem into a commercial one, which is the only language a {ROLE} can take to finance.',
      steps: ['Run their key pages and three competitors through public testing tools.',
              'Apply a published conversion-per-second figure and show your working.',
              'Name the two heaviest things on the page and what removing them would save.'],
      line: 'We ran your key pages against three competitors. There is a gap, and at your traffic levels it is probably worth a meaningful number.' },
    { name: 'The Search Gap',
      what: 'Show what people in {SECTOR} are searching for that {TARGET} does not currently answer anywhere on their site.',
      why: 'It is demand they are already paying to generate and then losing. For a {ROLE} that is the easiest internal argument there is.',
      steps: ['Pull the question-shaped queries in the category, not just the head terms.',
              'Check which ones they rank for, which a competitor owns and which nobody owns.',
              'Give them the ten pages worth writing, in priority order.'],
      line: 'We pulled the questions people actually ask in {SECTOR}. There are about ten you do not answer anywhere, and a competitor owns four of them.' }
  ]},
  pr: { label: 'PR &amp; communications', assets: [
    { name: 'The Share of Voice Snapshot',
      what: 'Show where {TARGET} sits against the {SECTOR} field on coverage, tone and the specific topics they get quoted on.',
      why: 'A {ROLE} usually only sees their own clippings. Seeing their position in the field is a different and more useful picture.',
      steps: ['Pull twelve months of coverage for them and four competitors.',
              'Split it by volume, quality of title and topic, not just mentions.',
              'Name the one topic they should own and currently do not.'],
      line: 'We mapped twelve months of {SECTOR} coverage. There is one topic the category keeps getting asked about and nobody has claimed it.' },
    { name: 'The Story Nobody Told',
      what: 'Find the genuinely interesting thing inside {TARGET}\\u2019s business that has never been written about, and draft the story.',
      why: 'Every business has one. Finding it proves you looked properly, which is rarer than it should be and lands with any {ROLE}.',
      steps: ['Read their annual report, their job ads and their supplier pages, not their press releases.',
              'Find the detail that would make a journalist lean forward.',
              'Draft the pitch and name the three journalists who would run it.'],
      line: 'We went looking through your reports and job ads and found something nobody seems to have written about. Drafted the story and the three people who would run it.' },
    { name: 'The Risk Radar',
      what: 'Map the three reputational pressures building in {SECTOR} that {TARGET} will probably have to answer for within a year.',
      why: 'It makes you useful before the crisis rather than after it, which is the only time a {ROLE} really remembers who helped.',
      steps: ['Track regulation, campaign groups, journalist beats and competitor incidents.',
              'For each, say what the question will be and who will ask it.',
              'Offer a one-page holding position for each, written and ready.'],
      line: 'Three things are building in {SECTOR} that you will likely get asked about this year. We wrote a holding position for each, just in case.' }
  ]},
  content: { label: 'Content, social &amp; production', assets: [
    { name: 'The Output Audit',
      what: 'Review ninety days of {TARGET}\\u2019s content, show what actually performed and what was made out of habit.',
      why: 'A {ROLE} is usually drowning in output and short on evidence. Separating the two is immediately useful.',
      steps: ['Pull every public post across their channels for the period.',
              'Sort by engagement per post against effort to produce.',
              'Name the format to kill and the format to triple.'],
      line: 'We looked at ninety days of your content and sorted it by what it probably cost to make against what it returned. One format is carrying everything.' },
    { name: 'The Reuse Map',
      what: 'Take one asset {TARGET} already owns and show the twelve things they could have made from it without shooting anything new.',
      why: 'It addresses {PROBLEM_SHORT} with their existing budget, which makes a {ROLE} look good without asking for more money.',
      steps: ['Pick their most expensive recent production.',
              'Storyboard twelve cutdowns, formats and edits from the same material.',
              'Put a realistic cost against the whole set so the saving is obvious.'],
      line: 'We took your last big shoot and mapped twelve more things you could have made from the same footage. Rough costs attached.' },
    { name: 'The Format Test',
      what: 'Make one piece of content for {TARGET} in a format their category does not use, and send it finished.',
      why: 'Nothing explains a new format in a deck. Making it is the whole argument, and it is the most permissionless thing you can do.',
      steps: ['Pick a format that is working elsewhere but absent in {SECTOR}.',
              'Make one real example with their brand on it, properly finished.',
              'Attach what it cost you to make, honestly.'],
      line: 'Nobody in {SECTOR} is using this format yet, so we made you one to see what it would look like. It took half a day.' }
  ]},
  full: { label: 'Full service or integrated', assets: [
    { name: 'The Growth Leak',
      what: 'Build a one-page read on where growth is most likely leaking for {TARGET}, from awareness through to repeat purchase.',
      why: 'It positions you across the whole problem rather than one discipline, which is the conversation a {ROLE} actually wants to have.',
      steps: ['Use public data at every stage: search volume, reviews, pricing, retention signals.',
              'Mark each stage healthy, unclear or leaking, and be honest where you cannot tell.',
              'Lead with the stage where a small fix moves the most revenue.'],
      line: 'We built a one-page read on where growth might be leaking for you. Two stages look fine. One looks like it is costing you real money.' },
    { name: 'The Competitor Move You Missed',
      what: 'Document the quiet thing a {SECTOR} competitor has started doing that {TARGET} has probably not noticed yet.',
      why: 'Competitive intelligence is the easiest thing in the world for a {ROLE} to forward internally, and your name is on it.',
      steps: ['Watch job ads, tech stacks, packaging changes and pricing, not press releases.',
              'Explain what the move tells you about where they are heading.',
              'Say what you would do about it if it were your call.'],
      line: 'One of your competitors has quietly started doing something that showed up in their job ads before anywhere else. Thought you would want to see it.' },
    { name: 'The First Ninety Days',
      what: 'Write the plan you would run in your first ninety days with {TARGET}, as if you already had the business.',
      why: 'It removes every reason to wait for a pitch process. The {ROLE} can see exactly what working with you feels like.',
      steps: ['Be specific about weeks one to four, five to eight and nine to twelve.',
              'Name what you would need from them and what you would deliver.',
              'Include the thing you would stop doing, not just what you would start.'],
      line: 'We wrote the first ninety days as if we already had the business. It is presumptuous, but it beats another credentials deck.' }
  ]}
};

var SECTORS = {
  retail:   { label: 'Retail &amp; ecommerce',      signals: ['new store openings and closures', 'trading statements and like-for-like sales', 'a new head of ecommerce appearing on LinkedIn'] },
  fmcg:     { label: 'FMCG, food &amp; drink',      signals: ['new product launches and delistings', 'a listing won or lost with a major grocer', 'packaging changes appearing in store'] },
  finance:  { label: 'Finance &amp; insurance',     signals: ['regulatory changes and FCA consultations', 'app store review spikes after a release', 'a new brand or marketing lead appointed'] },
  travel:   { label: 'Travel &amp; hospitality',    signals: ['route, site or property announcements', 'seasonal booking data and pricing moves', 'a shift in review scores after a refurbishment'] },
  health:   { label: 'Health, pharma &amp; wellbeing', signals: ['approvals, guidance changes and NHS tenders', 'recruitment for commercial or brand roles', 'competitor entry into their category'] },
  tech:     { label: 'Tech &amp; SaaS',             signals: ['funding rounds and headcount changes', 'product releases and changelogs', 'review sentiment on G2 or Capterra'] },
  auto:     { label: 'Automotive &amp; mobility',   signals: ['model launches and registration data', 'dealer network changes', 'shifts in the electric range or pricing ladder'] },
  charity:  { label: 'Charity &amp; public sector', signals: ['annual report income lines', 'tender notices and framework renewals', 'a new director of fundraising or comms'] },
  b2b:      { label: 'B2B &amp; industrial',        signals: ['contract wins announced in trade press', 'hiring in sales or marketing', 'a new site, plant or acquisition'] },
  media:    { label: 'Entertainment &amp; media',   signals: ['commissioning and slate announcements', 'subscriber or audience numbers', 'a platform or distribution change'] }
};

var ROLES = {
  cmo:      { label: 'CMO or Marketing Director', cares: 'proving marketing built the business, not just the brand' },
  brand:    { label: 'Brand or Marketing Manager', cares: 'getting something approved internally without a fight' },
  growth:   { label: 'Head of Growth or Performance', cares: 'the number moving this quarter, not next year' },
  ecom:     { label: 'Head of Ecommerce or Digital', cares: 'conversion, basket size and anything that slows the site down' },
  insight:  { label: 'Insight or Data lead',      cares: 'evidence that holds up when the board pushes back' },
  comms:    { label: 'Comms or PR Director',      cares: 'owning the narrative before someone else sets it' },
  founder:  { label: 'Founder or CEO',            cares: 'growth that does not depend on them being in the room' },
  procure:  { label: 'Procurement or marketing ops', cares: 'defensible value and a reason to shortlist you at all' }
};

var PROBLEMS = {
  standout: { label: 'They look and sound like everyone else', short: 'sameness in the category' },
  working:  { label: 'Their marketing is not working hard enough', short: 'marketing that underperforms its budget' },
  customer: { label: 'They do not really understand their customer', short: 'a thin view of the customer' },
  roi:      { label: 'They cannot prove what marketing returns', short: 'measurement that does not convince the board' },
  slow:     { label: 'They are too slow to move', short: 'speed to market' },
  relevant: { label: 'They have lost relevance', short: 'fading cultural relevance' },
  dated:    { label: 'Their brand feels dated', short: 'a brand that has aged badly' },
  retain:   { label: 'They win customers but do not keep them', short: 'retention leaking faster than acquisition' }
};


/* which play fits which problem, per discipline */
var PICK = {
  creative:{working:0,slow:0,relevant:0,customer:1,roi:1,retain:1,standout:2,dated:2},
  media:{standout:0,slow:0,dated:0,working:1,roi:1,retain:1,relevant:2,customer:2},
  brand:{working:0,customer:0,retain:0,standout:1,roi:1,dated:2,relevant:2,slow:2},
  data:{relevant:0,slow:0,standout:0,dated:0,customer:1,retain:1,roi:2,working:2},
  digital:{customer:0,retain:0,dated:0,working:1,slow:1,standout:2,relevant:2,roi:2},
  pr:{standout:0,roi:0,working:0,relevant:1,dated:1,customer:1,slow:2,retain:2},
  content:{working:0,roi:0,slow:0,retain:1,customer:1,standout:2,relevant:2,dated:2},
  full:{working:0,retain:0,roi:0,customer:0,slow:1,standout:1,relevant:2,dated:2}
};
var SOURCING = {
  referral: 'Referrals and intermediaries are doing the work right now, which means your pipeline moves when other people decide it does.',
  inbound:  'Inbound is carrying you, which is lovely until the quarter it goes quiet and you have no way to make it louder.',
  outbound: 'You are already doing outbound, so this is not a new habit to build. It is the same habit with something worth opening.',
  events:   'Events are working, which means you are good in a room. This gives you a reason to be in front of someone before the room exists.',
  none:     'Almost nothing is happening on purpose at the moment, which is the most common answer and the easiest one to change.'
};


/* ══════════════════════════════════════════════════════════════
   The conversation
   ══════════════════════════════════════════════════════════════ */
var A = {};
var chat = document.getElementById('chat');
var ask  = document.getElementById('ask');
var out  = document.getElementById('out');

function mapOpts(obj){ return Object.keys(obj).map(function(k){ return {v:k, l:obj[k].label}; }); }

var STEPS = [
  { id:'agency', type:'text', ph:'Your agency name',
    say:'Hello. Let us work out what permissionless value you could be creating. First, what is your agency called?' },
  { id:'discipline', type:'one', opts:mapOpts(DISCIPLINES),
    say:'Good to meet you, {agency}. What do you actually do?' },
  { id:'sector', type:'one', opts:mapOpts(SECTORS),
    say:'Which sector do you most want to win more work in?' },
  { id:'role', type:'one', opts:mapOpts(ROLES),
    say:'Who are you usually trying to reach inside those businesses?' },
  { id:'problem', type:'one', opts:mapOpts(PROBLEMS),
    say:'Last one. What problem do you fix for them better than most?' }
];

var at = -1;

/* arriving from the targeting tool: skip what we already know */
var PRE = {};
(function(){
  try {
    var q = new URLSearchParams(location.search);
    var ok = {agency:function(v){return v.length<80;}, discipline:function(v){return DISCIPLINES[v];}, sector:function(v){return SECTORS[v];},
              role:function(v){return ROLES[v];}, problem:function(v){return PROBLEMS[v];}};
    Object.keys(ok).forEach(function(k){ var v = q.get(k); if (v && ok[k](v)) { PRE[k] = v; A[k] = v; } });
  } catch(e){}
})();
var greeted = false;

function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function deEnt(t){ var d=document.createElement('textarea'); d.innerHTML=t; return d.value; }

function bubble(html, who){
  var d = document.createElement('div');
  d.className = 'msg msg-' + who;
  d.innerHTML = html;
  chat.appendChild(d);
  d.scrollIntoView({block:'nearest'});
}

function typing(on){
  var t = document.getElementById('typing');
  if (on && !t){
    t = document.createElement('div');
    t.className = 'typing'; t.id = 'typing';
    t.innerHTML = '<span></span><span></span><span></span>';
    chat.appendChild(t); t.scrollIntoView({block:'nearest'});
  } else if (!on && t){ t.remove(); }
}

function fill(t){
  return t.replace('{agency}', esc(A.agency || 'you'))
          .replace('{disciplineLower}', A.discipline ? deEnt(DISCIPLINES[A.discipline].label).toLowerCase() : '');
}

function progress(){
  var p = '<div class="prog">';
  for (var i = 0; i < STEPS.length; i++) p += '<i class="' + (i <= at ? 'on' : '') + '"></i>';
  return p + '</div>';
}

function next(){
  at++;
  while (at < STEPS.length && PRE[STEPS[at].id]) at++;
  if (at >= STEPS.length) { ask.hidden = true; setTimeout(render, 500); return; }
  if (!greeted && Object.keys(PRE).length) {
    greeted = true;
    bubble('Picking up from your target list' + (A.agency ? ', ' + esc(A.agency) : '') + '. I already know who you are going after, so just a couple more questions.', 'j');
  }
  var s = STEPS[at];
  ask.hidden = true;
  typing(true);
  setTimeout(function(){
    typing(false);
    bubble(fill(s.say), 'j');
    draw(s);
  }, at === 0 ? 450 : 780);
}

function draw(s){
  ask.hidden = false;
  if (s.type === 'text'){
    ask.innerHTML = '<div class="ask-hint">Type your answer</div>' +
      '<div class="ask-row"><input class="ask-input" id="fld" placeholder="' + s.ph + '" autocomplete="off"/>' +
      '<button class="ask-go" id="go">Next &rarr;</button></div>' +
      '<div class="ask-foot"><span class="ask-note">Nothing is stored or sent.</span>' + progress() + '</div>';
    var f = document.getElementById('fld'), g = document.getElementById('go');
    function send(){
      var v = f.value.trim();
      if (!v) { f.focus(); return; }
      A[s.id] = v;
      bubble(esc(v), 'u');
      next();
    }
    g.addEventListener('click', send);
    f.addEventListener('keydown', function(e){ if (e.key === 'Enter') send(); });
    setTimeout(function(){ f.focus(); }, 60);
  } else {
    var html = '<div class="ask-hint">Pick one</div><div class="chips">';
    s.opts.forEach(function(o){ html += '<button class="chip" data-v="' + o.v + '">' + o.l + '</button>'; });
    html += '</div><div class="ask-foot"><span class="ask-note">Nothing is stored or sent.</span>' + progress() + '</div>';
    ask.innerHTML = html;
    Array.prototype.forEach.call(ask.querySelectorAll('.chip'), function(b){
      b.addEventListener('click', function(){
        A[s.id] = b.dataset.v;
        bubble(b.innerHTML, 'u');
        next();
      });
    });
  }
  ask.scrollIntoView({block:'nearest', behavior:'smooth'});
}

/* ══════════════════════════════════════════════════════════════
   The suggestions
   ══════════════════════════════════════════════════════════════ */
function tidy(t){
  var sec = deEnt(SECTORS[A.sector].label).replace(' & ', ' and ').toLowerCase();
  var role = deEnt(ROLES[A.role].label);
  return t.replace(/\{SECTOR\}/g, sec)
          .replace(/\{ROLE\}/g, role)
          .replace(/\{TARGET\}/g, 'the brand you are going after')
          .replace(/\{PROBLEM_SHORT\}/g, PROBLEMS[A.problem].short);
}

function render(){
  var d = DISCIPLINES[A.discipline];
  var sec = SECTORS[A.sector], role = ROLES[A.role], prob = PROBLEMS[A.problem];
  var pi = (PICK[A.discipline] || {})[A.problem]; if (pi == null) pi = 0;
  var a = d.assets[pi], others = d.assets.filter(function(x, k){ return k !== pi; });
  var secL = deEnt(sec.label).replace(' & ', ' and ');
  var roleL = deEnt(role.label);
  var shortCap = prob.short.charAt(0).toUpperCase() + prob.short.slice(1);
  var h = '';

  h += '<div class="out-head">' +
       '<span class="out-k">Your permissionless campaign</span>' +
       '<h2 class="out-h">One problem. One play. <em>One campaign.</em></h2>' +
       '<p class="out-p">For ' + esc(A.agency) + ', aimed at a ' + roleL + ' in ' + secL.toLowerCase() + '.</p></div>';

  h += '<div class="pp pp1"><span class="pp-n">1</span><div class="pp-b">' +
       '<div class="card-lab">The problem you solve</div>' +
       '<h3 class="card-h">“' + prob.label + '.”</h3>' +
       '<p class="card-what">A ' + roleL + ' is judged on ' + role.cares + '. ' + shortCap + ' gets in the way of that, and it is what you fix best. That is your way in.</p>' +
       '<div class="card-lab">Send it when you spot</div><ul class="pp-sig">' + sec.signals.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul>' +
       '</div></div>';

  h += '<div class="card pp2"><span class="pp-n">2</span>' +
       '<div class="card-n">The value to send first</div>' +
       '<h3 class="card-h">' + a.name + '</h3>' +
       '<p class="card-what">' + tidy(a.what) + '</p>' +
       '<div class="card-sec"><div class="card-lab">How to make it</div><ol class="card-steps">' +
       a.steps.map(function(x){ return '<li>' + tidy(x) + '</li>'; }).join('') + '</ol></div>' +
       '<div class="card-sec"><div class="card-lab">What to say when you send it</div>' +
       '<div class="card-line"><button class="card-copy" data-i="0">Copy</button><span id="line0">' + tidy(a.line) + '</span></div></div>' +
       '<p class="pp-alt">Other angles that fit: <b>' + others.map(function(o){ return o.name; }).join('</b> and <b>') + '</b>.</p>' +
       '</div>';

  h += '<div class="band pp3"><span class="pp-n">3</span><div class="band-k">How we turn it into a sales campaign</div>' +
       '<h3 class="band-h">This is where Scope &amp; Lens comes in.</h3>' +
       '<ol class="pp-steps">' +
       '<li><b>Target.</b> A shortlist of ' + secL.toLowerCase() + ' brands where ' + prob.short + ' is showing, and the ' + roleL + ' to reach inside each.</li>' +
       '<li><b>Build.</b> We make ' + a.name.replace(/^The /, 'the ') + ' with you, so the story is sharp and it lands at a glance.</li>' +
       '<li><b>Stay in touch.</b> Relevant, value-led touchpoints over months, timed to the signals above. Persistent, never pushy.</li>' +
       '<li><b>Track.</b> Every touch and reply in Plato, so you can see what turns into pipeline.</li>' +
       '</ol></div>';

  h += '<div class="next">' +
       '<a class="next-p" href="/#enquire">Build this campaign with me &rarr;</a>' +
       '<a class="next-s" href="who-to-target.html">Who should I send it to? &rarr;</a>' +
       '<a class="next-s" href="permissionless-healthcheck.html">Take the free healthcheck &rarr;</a>' +
       '</div>' +
       '<button class="restart" onclick="location.reload()">Start again with a different answer</button>';

  out.innerHTML = h;
  out.classList.add('show');
  document.getElementById('intro').style.display = 'none';
  Array.prototype.forEach.call(out.querySelectorAll('.card-copy'), function(b){
    b.addEventListener('click', function(){
      var txt = document.getElementById('line' + b.dataset.i).textContent;
      try { navigator.clipboard.writeText(txt).then(function(){ b.textContent = 'Copied'; setTimeout(function(){ b.textContent = 'Copy'; }, 1600); }, function(){ b.textContent = 'Select it'; }); }
      catch(e){ b.textContent = 'Select it'; }
    });
  });
  out.scrollIntoView({behavior:'smooth', block:'start'});
}

next();
