import json, re, os
import share
from shell import *
import html as _h
from guides import BY, book, G, ld, crumbs
H = os.path.dirname(os.path.abspath(__file__)); META = json.load(open(os.path.join(H, 'meta.json')))
part = lambda n: open(os.path.join(H, 'parts', n), encoding='utf-8').read()
AR = '<span class="a">→</span>'
def meta(f, path=None, robots=None, extra='', title=None, desc=None):
    m = META[f]; return head(title or _h.unescape(m['title']), desc or _h.unescape(m['desc']), path or f'/{f}.html', ''.join(f'<script type="application/ld+json">{x}</script>\n' for x in m['ld']), extra=extra, **({'robots': robots} if robots else {}))
BTNS = f'<div class="btns"><a class="btn pri" href="/free-audit.html"><img src="/assets/btn-josh-img.jpg?v=20261201" alt="" width="64" height="64">Book my free audit {AR}</a><a class="btn pap" href="#talk">Talk to Josh {AR}</a></div>'
def hero(h, hl, lede, facts='', btns=BTNS, crumb=''):
    return f'''<section class="hero blue in2">
  <div class="wrap">
    {crumb}<h1>{h} <span class="hl">{hl}</span></h1>
    <p class="lede">{lede}</p>
    {btns}
    {'<div class="facts">' + ''.join(f'<div class="card fact"><b>{a}</b><span>{b}</span></div>' for a, b in facts) + '</div>' if facts else ''}
  </div>
</section>
'''
def sec(c, h, hl, body, sub='', id=''):
    return f'''
<section class="{c} band"{f' id="{id}"' if id else ''}>
  <div class="wrap">
    <h2 class="rv">{h} <span class="hl">{hl}</span></h2>
    {f'<p class="sub rv">{sub}</p>' if sub else ''}
    {body}
  </div>
</section>
'''
IC = {'aim': '<circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="7"/><path d="M20 20L34 6"/>', 'story': '<path d="M6 9h12a4 4 0 0 1 2 2 4 4 0 0 1 2-2h12v22H22a3 3 0 0 0-2 2 3 3 0 0 0-2-2H6zM20 11v22"/>', 'eye': '<path d="M4 20s6-11 16-11 16 11 16 11-6 11-16 11S4 20 4 20z"/><circle cx="20" cy="20" r="5"/>',
      'bolt': '<path d="M22 4L8 23h11l-2 13 15-20H21z"/>', 'loop': '<path d="M32 20a12 12 0 1 1-4-9"/><path d="M33 5v8h-8"/>', 'tick': '<path d="M6 22l9 9 19-21"/><path d="M6 12h12M6 6h20"/>', 'chart': '<rect x="5" y="8" width="30" height="20" rx="2"/><path d="M10 22l6-6 5 4 8-8M14 34h12"/>', 'mic': '<rect x="14" y="4" width="12" height="20" rx="6"/><path d="M8 19a12 12 0 0 0 24 0M20 31v5"/>', 'team': '<circle cx="14" cy="14" r="6"/><circle cx="28" cy="16" r="5"/><path d="M4 33c0-7 4-11 10-11s10 4 10 11M26 24c6 0 10 3 10 9"/>', 'page': '<path d="M9 4h22v32H9zM15 13h10M15 20h10M15 27h6"/>'}
def tile(ic, h, p, small='', href='', go='', lv=3):
    t = 'a' if href else 'div'
    return f'<{t} class="card tile rv"{f" href={chr(34)}{href}{chr(34)}" if href else ""}><span class="oi"><svg viewBox="0 0 40 40" aria-hidden="true">{IC[ic]}</svg></span>{f"<small>{small}</small>" if small else ""}<h{lv}>{h}</h{lv}><p>{p}</p>{f"<span class={chr(34)}go2{chr(34)}>{go} →</span>" if go else ""}</{t}>'
def grid(c, *t): return f'<div class="{c}">' + ''.join(t) + '</div>'
def nos(*x, c=''): return f'<ul class="nos{c}">' + ''.join(f'<li class="card rv">{i}</li>' for i in x) + '</ul>'
def table(h, rows): return '<table class="tb rv"><thead><tr>' + ''.join(f'<th scope="col">{x or "<span class=hp>What to compare</span>"}</th>' for x in h) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td' + (f' data-l="{esc(h[i])}"' if i else '') + f'>{c}</td>' for i, c in enumerate(r)) + '</tr>' for r in rows) + '</tbody></table>'
def quotes(*q): return '<div class="quo">' + ''.join(f'<figure class="card rv"><p>“{a}”</p><figcaption><b>{b}</b>{c}</figcaption></figure>' for a, b, c in q) + '</div>'
WORK = [('Discover', 'We talk to your team and look at everything you run today.'), ('Diagnose', 'We find the gaps, and which one’s costing you most.'), ('Design', 'We build the plan, the pitch story and Plato around it.'), ('Deliver', 'We work with your team until they own it.')]
HOWITWORKS = '<ol class="num">' + ''.join(f'<li class="card rv"><b>{i+1}</b><h3>{a}</h3><p>{b}</p></li>' for i, (a, b) in enumerate(WORK)) + '</ol>'
RESULTS = '<div class="facts f2x"><div class="card fact rv"><b>£2.5m</b><span>added to one agency’s pipeline in 9 months.</span></div><div class="card fact rv"><b>300%</b><span>more new business opportunities in 6 months at another agency.</span></div></div>'
Q = {'kir': ('I never felt so prepared for a pitch and it was all thanks to Josh. Great narrative, great constructive feedback and plenty of time to run multiple rehearsals.', 'Kirsten McLellan', 'CRO &amp; UX Partner, Dentsu'), 'will': ('The pitch was one of the best run we have done in recent memory at dentsu. The organisation, hustle and motivation Josh provided to all of the team was excellent.', 'William Smith', 'Digital Partner, Dentsu'),
     'sar': ('Josh is incredibly adept at creating a story and ensuring that narrative flows through the entire presentation. He is not shy to call out when something doesn’t work.', 'Sarah Kelly', 'Search Partner, iProspect'), 'jun': ('I feel like I’ve learnt how to improve my own pitching skills, both presenting and putting together a narrative across the deck rather than a slideshow of ideas.', 'Junaid Sadiq', 'Senior Account Director, Bicycle')}
def faq(f, c='blue'):
    d = json.loads(META[f]['ld'][0]); qs = [x for x in d['@graph'] if x['@type'] == 'FAQPage'][0]['mainEntity']
    return f'''
<section class="{c} band" id="faq" aria-label="Questions">
  <div class="wrap fq">
    <div class="rv"><h2>Got a <span class="hl">question?</span></h2><p class="sub">Or <a class="ul" href="#talk">ask me directly</a>.</p></div>
    <div class="rv d1">{''.join(f'<details><summary>{q["name"].replace(chr(39), "’")}</summary><p>{q["acceptedAnswer"]["text"].replace(chr(39), "’")}</p></details>' for q in qs)}</div>
  </div>
</section>
'''
def guides_sec(c, *s): return f'''
<section class="{c} band lib" aria-label="Free guides">
  <div class="wrap">
    <h2 class="rv">Start with <span class="hl">something useful.</span></h2>
    <p class="sub rv">Short guides from the free library. No email needed.</p>
    <div class="books">{''.join(book(BY[x], i + 1) for i, x in enumerate(s))}</div>
    <div class="btns allg"><a class="btn{' pap' if c == 'blue' else ''}" href="/guides/">See all {len(G)} guides {AR}</a></div>
  </div>
</section>
'''
ROUTES = {
 'cons': lambda: tile('aim', 'New business consultant', 'Who to target, what to send before there’s a brief, and pitches people remember.', 'Consultancy', '/agency-new-business-consultant.html', 'Find out more'),
 'spr': lambda: tile('bolt', '30-Day Growth Sprint', 'The whole system built in 30 days, with unlimited pitch support.', 'Project', '/#work', 'See how it works'),
 'frac': lambda: tile('loop', 'Fractional Growth Lead', 'Senior new business support without the senior hire.', 'Retainer', '/fractional-new-business-director.html', 'Find out more'),
 'pitch': lambda: tile('tick', 'Pitch and Win Together', 'For the pitch you can’t lose. No upfront fee; we share the upside.', 'Revenue share', '/agency-pitch-consultant.html', 'Find out more'),
 'plato': lambda: tile('chart', 'Plato', 'Run it yourselves on our platform. Try it free for a week.', 'Platform only', '/plato#trial', 'Try Plato free'),
 'audit': lambda: tile('page', 'The Permissionless Audit', '45 minutes with me, a written 90-day plan and three fixes for this month.', 'Free', '/free-audit.html', 'Book my free audit')}
def routes(c, *r): return sec(c, 'Ways to', 'work together.', grid('four' if len(r) == 4 else 'three', *[ROUTES[x]() for x in r]))

def consultant():
    return meta('agency-new-business-consultant') + '<main id="main">\n' + hero('Agency new business consultant.', 'No more waiting for referrals.',
      'Lots of agencies win work through referrals and the odd brief, then wonder why it’s gone quiet. I’ll help you build a way of finding clients that your team can run every month.',
      [('£55m+', 'in agency revenue won across my career'), ('100+', 'pitches delivered and supported'), ('11+', 'years in agency new business, from Accenture and Dentsu to ten-person agencies')]) \
    + sec('cr', 'What a new business consultant', 'actually does.', grid('three', tile('aim', 'Permissionless Prospecting', 'We choose the companies worth winning, then find useful things to send them before there’s a brief, over months rather than three emails.'), tile('story', 'Strategic Storytelling', 'We pitch the change you’ll make for the client, so yours is the story they remember when they decide.'), tile('eye', 'Visualised Value', 'We make your pitches and credentials easy to take in and easy to believe.')) + '<p class="nt rv">Only around 5% of B2B buyers are in market at any one time (Ehrenberg-Bass Institute for the LinkedIn B2B Institute). A big part of the job is making sure the other 95% already know you when their brief lands.</p>',
          'An agency new business consultant helps you win clients you don’t have yet. With me it comes down to three things.') \
    + sec('blue', 'Signs you might', 'need one.', nos('Most new work still comes from referrals, and you can’t predict next quarter.', 'The founder is the new business team, in between everything else.', 'You send plenty of messages and hardly anyone writes back.', 'You pitch a lot, don’t win enough, and aren’t sure why.', 'Everyone prospects and pitches their own way.', 'You keep losing to agencies you know you’re better than.'), 'If two or more of these sound familiar, it’s worth a chat.') \
    + sec('cr', 'Consultant, lead generation agency', 'or new hire?', table(['', 'New business consultant', 'Lead generation agency', 'Full-time hire'], [['Who does the work', 'Your team, with a system built alongside them', 'Their team, on your behalf', 'One new person in your team'], ['What you keep', 'The target list, the method, the materials and the habit', 'The meetings they book', 'Their contacts and know-how, for as long as they stay'], ['Best when', 'You have people who could sell, but no system', 'You need meetings soon, and have someone strong to take them', 'New business is a full-time job, and there’s a system to hand over'], ['Watch out for', 'Your team has to make time for it', 'The pipeline can stop when the contract does', 'It’s a slow start if they have to build everything first']]) + '<p class="nt rv">If a lead generation agency or a hire would suit you better, I’ll tell you.</p>', 'All three can work. It depends what you’re missing.') \
    + sec('blue', 'It starts with', 'a conversation.', HOWITWORKS + '<p class="nt rv">I don’t send outreach for you. I build the system with your team and give you the platform to run it, so it keeps going when I step back.</p>', 'A free call, 30 to 60 minutes. If it’s not right for you, I’ll say so.') \
    + sec('cr', 'What it’s done for', 'other agencies.', RESULTS + quotes(Q['will'], Q['jun'])) \
    + routes('blue', 'spr', 'frac', 'pitch', 'plato') + guides_sec('cr', 'agency-new-business', 'lead-generation-for-marketing-agencies', 'permissionless-prospecting') + faq('agency-new-business-consultant') + '\n' + TALK + '\n</main>\n' + foot()

def growth():
    return meta('agency-growth-consultant') + '<main id="main">\n' + hero('Agency growth consultant.', 'Know where the next client’s coming from.',
      'I help marketing agencies grow by winning more of the right clients. We find what’s holding you back, fix that first, and build something your team can keep running without me.',
      [('£55m+', 'in agency revenue won across my career'), ('11+', 'years in agency new business, from Accenture and Dentsu to ten-person agencies'), ('100+', 'pitches delivered and supported')]) \
    + sec('cr', 'What an agency growth consultant', 'does.', grid('three', tile('chart', 'Finds what’s in the way', 'I talk to your team and look at your pipeline, your pitches and your last ten wins. There’s normally one thing costing you more than the rest.'), tile('page', 'Builds the plan', 'Who to go after, what to send them, how to pitch, and who does what each week. Short enough that people will use it.'), tile('team', 'Works with your team', 'I stay close while it becomes a habit, then step back. The list, the materials and the contacts are yours.')),
          'An agency growth consultant helps a marketing agency win better clients, more often, with less left to luck. Some look at the whole business. I look after the part that brings the work in.') \
    + sec('blue', 'What are you', 'trying to fix?', table(['What you’re seeing', 'What’s often behind it', 'Where we’d start'], [['A great quarter, then a quiet one', 'Outreach stops when client work gets busy', 'A weekly habit that’s small enough to keep'], ['The founder brings in all the work', 'Nobody else has a method to follow', 'Writing down what you do, so others can do it too'], ['Lots of pitches, not enough wins', 'Saying yes to the wrong ones, or a story that’s all about you', 'Your last three pitches'], ['Plenty of leads, few of them right', 'No agreed list of who you’d love to win', 'Twenty to thirty names, with a reason for each'], ['Good work that nobody’s heard about', 'Waiting until there’s a brief to say hello', 'One useful thing, sent to one person']]), 'Growth means something different at every agency. See if one of these is yours.') \
    + sec('cr', 'Growth consultant, new business consultant', 'or fractional director?', table(['', 'Growth consultant', 'New business consultant', 'Fractional director'], [['The question', 'What’s stopping us growing?', 'How do we win more new clients?', 'Who’s going to run this?'], ['How it works', 'Find the problem, plan, then fix the biggest thing', 'Build the system with your team', 'Join your team for set days each month'], ['Best when', 'You know it’s stuck and you’re not sure why', 'You have the people but no method', 'You need someone senior, part time'], ['Read more', 'You’re here', '<a class="ul" href="/agency-new-business-consultant.html">New business consultant</a>', '<a class="ul" href="/fractional-new-business-director.html">Fractional director</a>']]) + '<p class="nt rv">With me it’s the same person and the same thinking, whichever one you start with. The free audit will tell us which you need.</p>') \
    + sec('blue', 'What I', 'don’t do.', nos('Send your outreach for you. Your team does that, and keeps the relationships.', 'Finance, hiring or operations. You’ll want an agency finance director or an operations consultant for those.', 'Buying or selling agencies. That’s a specialist job.', 'Growth work for brands. I only work with marketing agencies.', c=' not'), 'If you need one of these, I’m not the right person, and I’d rather tell you now.') \
    + sec('cr', 'What it’s done for', 'other agencies.', RESULTS + quotes(Q['jun'], Q['kir'])) \
    + routes('blue', 'cons', 'frac', 'pitch', 'plato') + guides_sec('cr', 'agency-new-business', 'how-to-stop-relying-on-referrals', 'how-to-get-clients-for-a-marketing-agency') + faq('agency-growth-consultant') + '\n' + TALK + '\n</main>\n' + foot()

def pitch():
    return meta('agency-pitch-consultant') + '<main id="main">\n' + hero('Agency pitch consultant for pitches', 'you can’t afford to lose.',
      'I’m a UK pitch consultant who only works with marketing agencies. I’ll help with the story, the flow, the design and the rehearsal, so the client remembers what you’d do for them. With Pitch and Win Together there’s no upfront fee: we share the upside when you win.',
      [('100+', 'pitches delivered and supported'), ('£55m+', 'in agency revenue won across my career'), ('£0', 'upfront with Pitch and Win Together, on a revenue share')]) \
    + sec('cr', 'What does a pitch consultant', 'do?', '<div class="two" style="margin-top:20px"><div class="rv"><p><b>A pitch consultant helps an agency prepare for a pitch and win it.</b> That covers whether to go for it, what the story is, what’s on the slides, who says what, and how you’ll handle the questions.</p></div><div class="rv d1"><p>The name gets used for two different jobs. Some pitch consultants work for brands and run the search for an agency. I’m the other kind. I’m on your side of the table, and I don’t run pitches for brands.</p></div></div>') \
    + sec('blue', 'Why good agencies', 'lose pitches.', nos('The deck starts with your services and case studies, and gets to the client’s problem later.', 'There’s so much on each slide that they’re reading when they should be listening.', 'The big idea turns up on slide 30, when the room’s already drifted.', 'Rehearsal happens the night before, if it happens at all.'), 'It’s often not the work that loses it. It’s that nobody could retell the story afterwards.') \
    + sec('cr', 'How I’ll', 'help.', grid('four', tile('story', 'The story', 'We find the real problem and build the pitch around it, so the client sees themselves in it.'), tile('eye', 'The deck', 'One idea on each slide, shown where we can show it, and understood in seconds.'), tile('mic', 'The rehearsal', 'Who says what, when, and how you’ll handle the awkward questions.'), tile('page', 'Your credentials', 'Rebuilt around the prospect, so they help you get on the shortlist.')) + '<p class="nt rv">Want to try it yourself first? Here’s <a class="ul" href="/guides/how-to-build-a-pitch-deck.html">how to build a pitch deck, step by step</a>.</p>') \
    + sec('blue', 'What people say after', 'pitching with me.', quotes(Q['kir'], Q['sar'])) \
    + sec('cr', 'Pitch and', 'Win Together.', '<div class="two" style="margin-top:20px"><div class="rv"><p>For the pitches that matter most, you don’t have to find a budget first. There’s no upfront fee. I work on the pitch with you, and we share the upside when you win. We agree the terms for each pitch before we start, so everyone knows where they stand.</p></div><div class="rv d1"><p>Would you rather pay a fixed fee, or have help with more than one pitch? A 30-Day Growth Sprint includes unlimited pitch support, and with a fractional retainer you’ve got a pitch doctor on call every month.</p></div></div>' + BTNS) \
    + sec('blue', 'Other ways to', 'work together.', grid('three', ROUTES['cons'](), ROUTES['frac'](), ROUTES['audit']())) + guides_sec('cr', 'what-wins-a-pitch', 'how-to-build-a-pitch-deck', 'just-lost-a-pitch') + faq('agency-pitch-consultant', 'blue') + '\n' + TALK + '\n</main>\n' + foot()

def fractional():
    return meta('fractional-new-business-director', desc='A fractional new business director for your agency: senior new business leadership for a few days a month, without the senior hire. 100+ pitches supported.') + '<main id="main">\n' + hero('Fractional new business director,', 'without the senior hire.',
      'Someone senior looking after new business, for a set number of days a month. I’ll run the prospecting, coach the team and fix the pitches, so you can get back to running the agency.',
      [('£55m+', 'in agency revenue won across my career'), ('100+', 'pitches delivered and supported, across networks and independents'), ('Part time', 'a set number of days a month, agreed up front')]) \
    + sec('cr', 'What a fractional director', 'does.', grid('four', tile('aim', 'Runs the prospecting', 'Who to go after, what’s changed for them, and what you send before there’s a brief.'), tile('team', 'Coaches the team', 'So outreach, meetings and pitches all work the same way.'), tile('story', 'Fixes the pitches', 'The story, the flow, the design and the rehearsal.'), tile('chart', 'Makes it visible', 'It’s all in Plato, so you can see what’s turning into pipeline.')), 'Some people call it a fractional growth lead, or a part-time head of new business. I work inside your team for the days you need.') \
    + sec('blue', 'Fractional or', 'full-time hire?', table(['', 'Full-time hire', 'Fractional with me'], [['Getting started', 'Months of recruiting, then onboarding', 'Starts after a discovery call'], ['Commitment', 'A senior salary, every month', 'The days you need, agreed up front'], ['Experience', 'One person’s background', '100+ pitches across networks and independents'], ['What you keep', 'It leaves with them if they go', 'A system, playbook and platform your team owns']]) + '<p class="nt rv">Already got a strong new business lead? A 30-Day Growth Sprint to give them a system may suit you better, and I’ll tell you so.</p>', 'It works well when new business needs somebody senior but not five days a week, or while you’re working out who to hire.') \
    + sec('cr', 'It starts with', 'a conversation.', HOWITWORKS, 'A free call, 30 to 60 minutes. If it’s not right for you, I’ll say so.') \
    + sec('blue', 'What it’s done for', 'other agencies.', RESULTS + quotes(Q['will'], Q['kir'])) \
    + sec('cr', 'Other ways to', 'work together.', grid('three', ROUTES['cons'](), ROUTES['pitch'](), ROUTES['audit']())) + guides_sec('blue', 'new-business-first-90-days', 'new-business-when-youre-busy', 'how-to-build-an-agency-target-list') + faq('fractional-new-business-director').replace('class="blue band"', 'class="blue band" style="padding-top:0"') + '\n' + TALK + '\n</main>\n' + foot()

TOOLCSS = '<link rel="stylesheet" href="/assets/tools.css?v=3">\n'
def tool(f, h, hl, lede, body, js, small):
    return meta(f, extra=TOOLCSS) + '<main id="main">\n' + hero(h, hl, lede, btns='', crumb=f'<p class="crumb">{small}</p>') + body + '\n</main>\n' + foot(False, f'<script>\n{js}\n</script>\n')
def healthcheck():
    b = part('healthcheck.html'); i = b.index('<!-- PROGRESS STRIP -->')
    js = part('healthcheck.js').replace("document.getElementById('entryCurtain').classList.add('retract')", 'null')
    return tool('permissionless-healthcheck', 'The Permissionless', 'Healthcheck.', 'Find out how your agency’s prospecting, storytelling and pitch design are really doing. You’ll get a score out of 100 and the fixes that will help most.', '<div class="cr">' + b[i:] + '</div>\n' + b[:i], js, 'Free · 15 questions · about 5 minutes')
def chat(f, h, hl, lede, small, note):
    return tool(f, h, hl, lede, f'''<section class="cr band">
  <div class="twrap">
    <div id="intro" hidden></div>
    <div class="chat" id="chat" aria-live="polite"></div>
    <div class="ask" id="ask" hidden></div>
    <div class="out" id="out"></div>
    <p class="foot">{note}</p>
  </div>
</section>''', part(f + '.js'), small)

def privacy():
    s = part('privacy.html')
    return meta('privacy') + '<main id="main">\n' + hero('Privacy,', 'kept simple.', 'What happens to your details when you use this site, in plain English.', btns='<div class="facts">' + ''.join(f'<div class="card fact" style="display:block"><h2>{a}</h2><span>{b}</span></div>' for a, b in [('No tracking', 'No advertising or analytics cookies.'), ('Only what you send', 'Used to reply to you, and nothing else.'), ('Never sold', 'Your details are never sold or shared for marketing.')]) + '</div>') + f'<section class="cr band"><div class="wrap"><div class="plain">{s}</div></div></section>\n</main>\n' + foot(False)
def success():
    return meta('success', robots='noindex') + '<main id="main">\n' + hero('Got it. I’ll', 'be in touch.', 'Your message has landed. I reply to everyone myself, usually within 48 hours.', btns=f'<div class="btns"><a class="btn pri" href="/permissionless-healthcheck.html">Take the free healthcheck {AR}</a><a class="btn pap" href="/guides/">Read a guide while you wait {AR}</a></div>') + guides_sec('cr', 'winning-new-business-in-the-age-of-slop', 'how-to-build-a-pitch-deck', 'just-lost-a-pitch') + '</main>\n' + foot(False)
def links():
    t = [tile('tick', 'Take the Permissionless Healthcheck', 'Fifteen questions, a score out of 100 and your three fastest fixes.', 'Free · 5 minutes', '/permissionless-healthcheck.html', 'Get your score', 2), tile('page', 'The Permissionless Audit', '45 minutes with me, live. You get a written 90-day plan and three fixes for this month.', 'Free · 45 minutes', '/free-audit.html?src=links', 'Request a slot', 2),
         tile('chart', 'See Plato', 'Who to go after, what to send and when, all in one place. I’ll show you round.', 'Free demo · 30 minutes', '/plato.html?src=links', 'Take a look', 2), tile('story', 'The free library', f'{len(G)} short guides on prospecting, pitching and telling your story.', 'Free · no email needed', '/guides/', 'Have a read', 2),
         tile('mic', 'Book a call with Josh', 'A quiet pipeline, a pitch you lost, a deck that isn’t landing. I reply within 48 hours.', '30 minutes', '/?src=links#enquire', 'Get in touch', 2), tile('team', 'Say hello on LinkedIn', 'New ideas for agency new business most weeks.', 'LinkedIn', 'https://www.linkedin.com/company/111906013', 'Follow along', 2)]
    return meta('links') + '<main id="main">\n' + hero('Help them', 'choose you.', 'I help marketing agencies win more of the right work by being useful first. Everything here is free to start.', btns='') + '<section class="cr band" style="padding-top:clamp(36px,5vw,64px)"><div class="wrap"><div class="three" style="margin-top:0">' + ''.join(t) + '</div></div></section>\n</main>\n' + foot(False)

def stamp(s):
    """Pages that keep their own layout still take the homepage's menu and footer."""
    s = re.sub(r'<header class="nav">.*?</header>|<!--site:header-->.*?<!--/site:header-->', lambda m: f'<!--site:header-->\n{HEADER}\n<!--/site:header-->', s, count=1, flags=re.S)
    return re.sub(r'<!--site:footer-->.*?<!--/site:footer-->|<footer.*?</footer>', lambda m: f'<!--site:footer-->\n{FOOTER}\n<!--/site:footer-->', s, count=1, flags=re.S)

def stamp_all(s):
    s = stamp(s)
    s = re.sub(r'<link rel="stylesheet" href="/assets/site.css[^>]*>\n', '', s).replace('<style>', '<link rel="stylesheet" href="/assets/site.css?v=5">\n<style>', 1)
    s = re.sub(r'<script src="/assets/(site|drift).js[^\n]*\n', '', s)
    return s.replace('</body>', '<script src="/assets/site.js?v=3"></script>\n<script src="/assets/drift.js?v=1" data-on=".hero,.band"></script>\n</body>')

HOMEPICK = ['winning-new-business-in-the-age-of-slop', 'permissionless-prospecting', 'how-to-build-a-pitch-deck', 'just-lost-a-pitch', 'how-to-get-clients-for-a-marketing-agency', 'what-wins-a-pitch']
def home_library(s):
    lib = f'''<!--site:library-->
    <div class="books">{''.join(book(BY[x], k % 3 + 1, False, 4) for k, x in enumerate(HOMEPICK))}</div>
    <div class="btns"><a class="btn pap" href="/guides/">See all {len(G)} guides {AR}</a></div>
    <!--/site:library-->'''
    return re.sub(r'<!--site:library-->.*?<!--/site:library-->', lambda m: lib, s, flags=re.S)

def write(w):
    w('assets/tools.css', open(os.path.join(H, 'tools.css')).read())
    w('agency-new-business-consultant.html', consultant()); w('agency-growth-consultant.html', growth()); w('agency-pitch-consultant.html', pitch()); w('fractional-new-business-director.html', fractional())
    w('permissionless-healthcheck.html', healthcheck())
    w('permissionless.html', chat('permissionless', 'How can I be', 'permissionless?', 'Five quick questions. You’ll get the problem to lead with, one thing to send before anyone asks, and how it could become a proper campaign.', 'Free tool · about 2 minutes', 'Nothing is stored or sent anywhere. It all runs in your browser.'))
    w('who-to-target.html', chat('who-to-target', 'Who should I', 'be targeting?', 'Tell me about your agency and the work you want more of. You’ll get a short list of UK organisations that fit, who to approach at each one, and when.', 'Free tool · about 3 minutes', 'Nothing you type is stored or sent anywhere. The list is put together by Scope &amp; Lens from public information and refreshed every quarter. Sizes are approximate, so always check before you get in touch.'))
    w('privacy.html', privacy()); w('success.html', success()); w('links.html', links())
    p = os.path.join(ROOT, 'free-audit.html'); w('free-audit.html', share.stamp(stamp_all(open(p, encoding='utf-8').read()), 'free-audit', f'{A}/free-audit.html'))
    w('index.html', share.stamp(home_library(open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()), 'home', f'{A}/'))
    # pages with their own layout: only the share tags are ours
    for f, k, u, site in [('plato.html', 'plato', '/plato', 'Plato by Scope & Lens'), ('portal/index.html', 'portal', '/portal/', 'Plato by Scope & Lens'), ('tribe/index.html', 'private', '/tribe/', 'Scope & Lens')]:
        w(f, share.stamp(open(os.path.join(ROOT, f), encoding='utf-8').read(), k, A + u, site=site))
