"""What people see when a link is pasted into a message or a post: one title, one line and one picture per page.
The search titles stay as they are in the page itself; these are written for a person reading a chat.
Pictures are drawn by share_cards.py. Each address ends in a code made from the picture, so apps fetch a new one when it changes."""
import os, re, hashlib, html
A = 'https://scopeandlens.com'
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')
# name: (title, one line, what the picture shows)
S = {
 'home': ('New business help for marketing agencies', 'Win more of the right clients with permissionless value, better pitches and Plato, our prospecting platform.', 'We help them choose you. A shortlist of agencies with yours picked.'),
 'plato': ('Plato: all your agency prospecting in 10 minutes a day', 'See which brands are likely to pitch next, with your outreach ready to approve. Built only for marketing agencies.', 'All your agency prospecting in 10 minutes a day. Plato, with who to go after, why now and what to send ticked off.'),
 'free-audit': ('A free new business audit for your agency', '45 minutes with Josh, three fixes you can use this month and a written 90-day plan.', 'Find out what’s costing you new business. A free audit with Josh Fowler.'),
 'permissionless-healthcheck': ('How healthy is your agency’s new business?', '15 questions, about 5 minutes. Get a score out of 100 and your three fastest fixes. Free.', 'The Permissionless Healthcheck. A score out of 100, waiting to be filled in.'),
 'who-to-target': ('Who should your agency be targeting?', 'Answer eight questions. Get a short list of UK brands that fit, and who to approach at each one. Free.', 'Who should I be targeting? A target beside a ranked list.'),
 'permissionless': ('What could your agency send before anyone asks?', 'Five quick questions. Get the problem to lead with and one useful thing to send. Free.', 'How can I be permissionless? A gift for a prospect.'),
 'agency-new-business-consultant': ('New business help, so your agency isn’t waiting for referrals', 'Build a way of finding clients that your team can run every month, with Josh Fowler.', 'No more waiting for referrals. A line that comes and goes, and one that climbs.'),
 'agency-growth-consultant': ('Find out what’s stopping your agency growing', 'Then fix that first, with Josh Fowler. For marketing agencies only.', 'Know where the next client’s coming from. Three bars, each taller than the last.'),
 'agency-pitch-consultant': ('Help with the pitch your agency can’t afford to lose', 'The story, the flow, the design and the rehearsal. 100+ pitches delivered and supported.', 'For pitches you can’t afford to lose. A pitch story from their world to a better one.'),
 'fractional-new-business-director': ('A new business director for your agency, a few days a month', 'Someone senior to run the prospecting, coach the team and fix the pitches, without the senior hire.', 'A new business director, without the senior hire. A month with a few days marked.'),
 'links': ('Free help for agency new business, all in one place', 'A five-minute healthcheck, a free audit, a Plato demo and a library of short guides.', 'Help them choose you. The healthcheck, the audit, Plato and the library.'),
 'guides': ('Free guides to agency new business', 'Short, practical reads on prospecting, pitching and telling your story. No email needed.', 'The free library for agency new business. A fan of guide covers.'),
 'privacy': ('Privacy at Scope & Lens, kept simple', 'What happens to your details, in plain English. No tracking cookies.', 'Privacy, kept simple.'),
 'portal': ('Sign in to Plato', 'Your agency’s prospecting, all in one place. Sign in, or ask for access.', 'Sign in to Plato, by Scope and Lens.'),
 'private': ('Made for you, by Scope & Lens', 'A private page. You’ll need the access code Josh sent you.', 'Made for you. A private page that opens with an access code.'),
 # guides: the picture carries the guide's name, so the title says what's inside
 'winning-new-business-in-the-age-of-slop': ('Why good work isn’t enough to get your agency hired now', 'What clients want instead, and a three and a half hour week that gets you known before the brief.', ''),
 'permissionless-prospecting': ('Permissionless prospecting: be useful before you’re asked', 'The four steps I use with marketing agencies, with examples.', ''),
 'agency-new-business': ('Which part of your agency’s new business needs fixing?', 'The five parts, who should run them, and how to find the one to start with.', ''),
 'how-to-get-clients-for-a-marketing-agency': ('Nine ways your agency can get clients, compared', 'How soon each one pays off, and a plan for your first month.', ''),
 'lead-generation-for-marketing-agencies': ('Before your agency pays for leads, read this', 'Five options compared, eight questions to ask, and the sums to do first.', ''),
 'how-to-find-new-prospects': ('Seven places your agency can find new prospects', 'What to try in each one, and a one-hour plan to get your list started this week.', ''),
 'how-to-build-an-agency-target-list': ('Get your agency’s list from 400 names to the right thirty', 'Score each brand you’d love to win, and spot the right moment to get in touch.', ''),
 'what-to-send-a-prospect': ('Six useful things your agency can send a prospect', 'When to use each one, and what to write with it.', ''),
 'how-to-get-a-prospects-attention': ('The same agency email, written two ways', 'What makes a busy marketer stop and read, and a quick test for your own.', ''),
 'how-to-build-a-pitch-deck': ('Agency pitch decks: story first, slides last', 'Every step, with a worked example you can follow all the way through.', ''),
 'how-to-structure-a-pitch-deck': ('Your agency’s pitch deck in twelve slides, in order', 'What each slide needs to do, what to write on it, and a version you can copy.', ''),
 'how-to-tell-a-story-in-a-pitch': ('What the Three Little Pigs can teach your agency about pitching', 'How a story works, four kinds that suit a pitch, and how to choose yours.', ''),
 'chemistry-meeting': ('Chemistry meetings: who to bring, what to ask, how much to talk', 'How to spend the hour, what to leave at home, and what to send afterwards.', ''),
 'should-you-pitch': ('Ten questions before your agency says yes to a pitch', 'A quick score that tells you when to go for it, when to pass, and how to say no nicely.', ''),
 'what-wins-a-pitch': ('What clients say about the agencies that won', 'The numbers behind winning pitches, and how to use them in your next one.', ''),
 'just-lost-a-pitch': ('What your agency should do in the week after losing a pitch', 'How to ask for honest feedback, what the answers mean, and how to stay useful for 90 days.', ''),
 'why-brands-choose-agencies': ('The five questions clients ask before they choose an agency', 'They won’t say them out loud. Here’s what they are, and how to help them defend choosing you.', ''),
 'how-to-stop-relying-on-referrals': ('Keep the referrals. Give your agency a second way in', 'Get more from the ones you have, and add something you can turn on yourself.', ''),
 'new-business-when-youre-busy': ('Agency new business in under two hours a week', 'What to do when client work’s flat out, what can wait, and what can’t.', ''),
 'new-business-first-90-days': ('Just taken on an agency’s new business? Start here', 'What to ask, what to fix first and what to report. A 30, 60 and 90 day plan.', ''),
 'how-to-get-on-an-agency-roster': ('Five realistic ways onto a brand’s agency roster', 'Where the door’s open for smaller agencies, and the paperwork to have ready.', ''),
}
esc = lambda t: html.escape(html.unescape(t), quote=True)
def key(path):
    """The page's address, turned into a name above. Anything without its own card uses the homepage's."""
    k = re.sub(r'\.html$', '', path.strip('/').split('/')[-1]) or 'home'
    return k if k in S else 'home'
def picture(k):
    p = os.path.join(ROOT, 'share', k + '.jpg')
    v = hashlib.sha1(open(p, 'rb').read()).hexdigest()[:8] if os.path.isfile(p) else '0'
    return f'/share/{k}.jpg?v={v}'
def alt(k):
    if S[k][2]: return S[k][2]
    from guides import BY
    return f'{BY[k]["name"].rstrip(".")}. A free guide from Scope & Lens.'
def tags(k, url, kind='website', site='Scope & Lens'):
    t, d, _ = S[k]; a = esc(alt(k)); i = A + picture(k); t = esc(t); d = esc(d)
    return f'''<meta property="og:type" content="{kind}">
<meta property="og:site_name" content="{esc(site)}">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{i}">
<meta property="og:image:secure_url" content="{i}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{a}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="{i}">
<meta name="twitter:image:alt" content="{a}">
'''
def stamp(s, k, url, **o):
    """For pages with their own layout: take out any old share tags and put the right ones in the same place."""
    h, end, rest = s.partition('</head>'); old = r'[ \t]*<meta (?:property="og:|name="twitter:)[^>]*>\n?'
    m = re.search(old, h); i = m.start() if m else h.index('</title>') + 8
    before, after = h[:i], re.sub(old, '', h[i:])
    if not before.endswith('\n'): before += '\n'
    return before + tags(k, url, **o) + after.lstrip('\n') + end + rest
