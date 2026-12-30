import re, json, os
from shell import *
from guides_new import SLOP, PLAYBOOK, BUILD, STRUCT, STORY, FIND, REFER, CHEM, QUAL, NINETY
from guides_search import NEWBIZ, CLIENTS, LEADGEN
from guides_old import OLD
O = {g['slug']: g for g in OLD}
G = [SLOP, PLAYBOOK, CLIENTS, FIND, O['how-to-build-an-agency-target-list'], O['what-to-send-a-prospect'], O['how-to-get-a-prospects-attention'], LEADGEN,
     BUILD, STRUCT, STORY, CHEM, QUAL, O['what-wins-a-pitch'], O['just-lost-a-pitch'], O['why-brands-choose-agencies'],
     NEWBIZ, REFER, O['new-business-when-youre-busy'], NINETY, O['how-to-get-on-an-agency-roster']]
BY = {g['slug']: g for g in G}
for g in G: g.setdefault('name', g['title'] + ' ' + g['hl'])
for t, ss in {'Prospecting': [REFER], 'Storytelling': [BUILD, STRUCT, STORY], 'Pitching': [O['why-brands-choose-agencies'], O['how-to-get-on-an-agency-roster']]}.items():
    for g in ss: g['topic'] = t
TODAY = '2026-12-30'

CTA = {
 'HEALTH': ('See where you stand', 'Fifteen questions, about five minutes. You get a score out of 100 and your three fastest fixes.', 'Get your score', '/permissionless-healthcheck.html'),
 'AUDIT': ('Want an idea for one of your prospects?', 'The free audit is 45 minutes with me. You leave with a written 90-day plan and three fixes you can use this month.', 'Request a slot', '/free-audit.html'),
 'PITCH': ('Bring me your last pitch', 'The free audit is 45 minutes with me. I’ll tell you where the story loses them, and give you three fixes you can use this month.', 'Request a slot', '/free-audit.html'),
 'PLATO': ('Short on time?', 'Plato finds the brands worth winning, works out why now, and drafts what to send. You approve it. Try it free for a week.', 'See Plato', '/plato#top')}

def link(t):
    t = re.sub(r'\[\[([\w-]+)\|(.*?)\]\]', lambda m: f'<a href="/guides/{ok(m[1])}.html">{m[2]}</a>', t)
    t = re.sub(r'\[([^\]]+)\]\((/[^)]+)\)', r'<a href="\2">\1</a>', t)
    return re.sub(r'<sup>(\d)</sup>', r'<sup><a href="#sources" aria-label="Source \1">\1</a></sup>', t)
def ok(s):
    assert s in BY, s; return s
idf = lambda t: re.sub(r'[^a-z0-9]+', '-', re.sub(r'<[^>]+>|’', '', t).lower()).strip('-')[:48]

ARC = '''<div class="card rise" role="img" aria-label="The shape of a pitch story. It starts with their world, drops at the problem, turns at the idea, and climbs to a better future."><svg viewBox="0 0 740 300"><path d="M20 150H720" stroke="#080808" stroke-opacity=".18" stroke-width="2" stroke-dasharray="6 8"/><path d="M30 120C120 108 150 112 200 150S290 262 350 252 430 170 500 130 640 52 710 44" fill="none" stroke="#2c56ed" stroke-width="7" stroke-linecap="round"/><g stroke="#080808" stroke-width="3"><circle cx="70" cy="115" r="12" fill="#c9d3fb"/><circle cx="222" cy="172" r="12" fill="#ffd166"/><circle cx="350" cy="252" r="12" fill="#5eead4"/><circle cx="500" cy="130" r="12" fill="#5eead4"/><circle cx="702" cy="45" r="12" fill="#5eead4"/></g><g font-size="19" font-weight="800" fill="#080808" letter-spacing="-.3"><text x="28" y="88">Their world</text><text x="246" y="166">The problem</text><text x="376" y="262">The turning point</text><text x="520" y="160">Your idea</text><text x="548" y="30">Better future</text></g><g font-size="15" font-weight="700" fill="#55524d"><text x="28" y="292">Why</text><text x="332" y="292">What</text><text x="670" y="292">How</text></g></svg></div>'''

def block(b, toc):
    k = b[0]
    if k == 'h': i = idf(b[1]); toc.append((i, b[1])); return f'<h2 id="{i}">{b[1]}</h2>'
    if k == 'h3': return f'<h3>{b[1]}</h3>'
    if k == 'p': return f'<p>{link(b[1])}</p>'
    if k == 'cap': return f'<p class="cap">{link(b[1])}</p>'
    if k == 'ul': return '<ul>' + ''.join(f'<li>{link(x)}</li>' for x in b[1]) + '</ul>'
    if k == 'cut': return '<ul class="cut">' + ''.join(f'<li>{link(x)}</li>' for x in b[1]) + '</ul>'
    if k == 'ol': return '<ol>' + ''.join(f'<li>{link(x)}</li>' for x in b[1]) + '</ol>'
    if k == 'key': return f'<div class="card key">{b[1]}' + (f'<small>{b[2]}</small>' if len(b) > 2 and b[2] else '') + '</div>'
    if k == 'cards': return '<div class="cds">' + ''.join(f'<div class="card cd"><h3>{c[0]}</h3><p>{link(c[1])}</p>' + (f'<em>{c[2]}</em>' if c[2] else '') + '</div>' for c in b[1]) + '</div>'
    if k == 'table':
        h, rows = b[1], b[2]
        return '<table class="tb"><thead><tr>' + ''.join(f'<th scope="col">{x}</th>' for x in h) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td' + (f' data-l="{esc(h[i])}"' if i and len(h) > 2 else '') + f'>{link(c)}</td>' for i, c in enumerate(r)) + '</tr>' for r in rows) + '</tbody></table>'
    if k == 'steps': return '<div class="line">' + ''.join(f'<div><b>{a}</b><span>{link(t)}</span></div>' for a, t in b[1]) + '</div>'
    if k == 'msg':
        copy = 'skipped' not in b[1] and 'gets read' not in b[1]
        return f'<div class="card msg{" no" if "skipped" in b[1] else ""}"><div class="mh">{b[1]}' + ('<button class="cp" type="button">Copy</button>' if copy else '') + '</div><div class="mb2">' + ''.join(f'<p>{x}</p>' for x in b[2]) + '</div></div>'
    if k == 'bars': return '<div class="card bars2">' + ''.join(f'<div><span>{a}</span><i><u style="--v:{v}%"></u></i><b>{v}%</b></div>' for a, v in b[1]) + '</div>'
    if k == 'bar':
        tot = sum(v for _, v in b[1]); mx = max(v for _, v in b[1])
        return f'<div class="card bars2">' + ''.join(f'<div><span>{a}</span><i><u style="--v:{round(v/mx*100)}%"></u></i><b>{v}m</b></div>' for a, v in b[1]) + '</div>'
    if k == 'board': return '<div class="board">' + ''.join(f'<figure class="{c}"><i>{n}</i><b>{t}</b></figure>' for c, n, t in b[1]) + '</div>'
    if k == 'arc': return ARC
    raise ValueError(k)

def book(g, d=1, p=True, lv=3):
    s = g['slug']
    return (f'<a class="card book rv d{d}" href="/guides/{s}.html"><div class="pages"><img src="/guides/previews/{s}-1.jpg?v=2" alt="" loading="lazy" width="520" height="735">'
            f'<img src="/guides/previews/{s}-2.jpg?v=2" alt="" loading="lazy" width="520" height="735"></div><div><small>{g["topic"]} · {g["mins"]} min</small><h{lv}>{g["name"]}</h{lv}>'
            + (f'<p>{g["card"]}</p>' if p else '') + '<span class="gl">Read it <i>→</i></span></div></a>')

def words(g):
    return len(re.sub(r'<[^>]+>|\[\[[\w-]+\||\]\]', ' ', json.dumps([g['intro'], g['blocks']], ensure_ascii=False)).split())
for g in G: g['words'] = words(g); g['mins'] = max(2, round(g['words'] / 220))

def ld(*x): return ''.join(f'<script type="application/ld+json">{json.dumps(y, ensure_ascii=False)}</script>\n' for y in x)
def crumbs(*c): return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': A + u} for i, (n, u) in enumerate(c)]}
ME = {'@type': 'Person', '@id': A + '/#josh', 'name': 'Josh Fowler', 'url': A + '/#work', 'jobTitle': 'Founder, Scope & Lens', 'sameAs': ['https://www.linkedin.com/in/jsf1806/']}
ORG = {'@type': 'Organization', '@id': A + '/#org', 'name': 'Scope & Lens', 'url': A + '/', 'logo': {'@type': 'ImageObject', 'url': A + '/plato-share.png'}}

def guide(g):
    s = g['slug']; u = f'/guides/{s}.html'; toc = []
    body = '\n'.join(block(b, toc) for b in g['blocks'])
    src = ('<div class="src" id="sources"><b>Sources</b><ol>' + ''.join(f'<li><a href="{x[1]}" target="_blank" rel="noopener">{x[0]}</a></li>' for x in g['sources']) + '</ol></div>') if g['sources'] else ''
    t, d, b_, h = CTA[g['cta']]
    art = {'@context': 'https://schema.org', '@type': 'Article', 'headline': g['name'], 'description': g['desc'], 'url': A + u, 'mainEntityOfPage': A + u,
           'image': A + share.picture(s), 'datePublished': g.get('pub', TODAY), 'dateModified': TODAY, 'author': ME, 'publisher': ORG, 'inLanguage': 'en-GB', 'isAccessibleForFree': True, 'articleSection': g['topic'], 'wordCount': g['words']}
    pdf = f'<p style="margin-top:28px">Prefer to print it? <a href="/guides/{g["pdf"][0]}">{g["pdf"][1]}</a>. No email needed.</p>' if g.get('pdf') else ''
    rel = [BY[ok(x)] for x in g['related']]
    if len(rel) < 3:
        for x in G:
            if x['topic'] == g['topic'] and x is not g and x not in rel: rel.append(x)
            if len(rel) == 3: break
    return head(g['seo'], g['desc'], u, ld(art, crumbs(('Home', '/'), ('Guides', '/guides/'), (g['name'], u))), 'article') + f'''<main id="main">
<section class="hero blue in2">
  <div class="wrap gh">
    <div>
      <p class="crumb"><a href="/">Home</a> / <a href="/guides/">Free library</a></p>
      <h1>{g['title']} <span class="hl">{g['hl']}</span></h1>
      <p class="lede">{g['intro']}</p>
      <div class="by"><img src="/assets/btn-josh-img.jpg?v=20261201" alt="" width="64" height="64"><span><b>Josh Fowler</b>{g['mins']} minute read · Updated 30 December 2026</span></div>
    </div>
    <div class="pages" aria-hidden="true"><img src="/guides/previews/{s}-1.jpg?v=2" alt="" width="520" height="735"><img src="/guides/previews/{s}-2.jpg?v=2" alt="" width="520" height="735"></div>
  </div>
</section>

<section class="cr band">
  <div class="wrap gw">
    <nav class="toc" aria-label="In this guide"><b>In this guide</b><ol>{''.join(f'<li><a href="#{i}">{x}</a></li>' for i, x in toc)}</ol></nav>
    <article class="art">
{body}
<div class="card short"><b>The short version</b><p>{g['short']}</p></div>
<div class="card nudge"><div><h3>{t}</h3><p>{d}</p></div><a class="btn pri" href="{h}">{b_} <span class="a">→</span></a></div>
{pdf}{src}
    </article>
  </div>
</section>

<section class="blue band lib" aria-label="More guides">
  <div class="wrap">
    <h2 class="rv">Read <span class="hl">next.</span></h2>
    <div class="books">{''.join(book(x, i + 1) for i, x in enumerate(rel[:3]))}</div>
    <div class="btns allg"><a class="btn pap" href="/guides/">See all {len(G)} guides <span class="a">→</span></a></div>
  </div>
</section>

{TALK}
</main>
''' + foot()

TOPICS = [('Prospecting', 'Finding people', 'worth winning.', 'Who to go after, what to send, and how to get noticed without shouting.'),
          ('Storytelling', 'Building a deck', 'they’ll remember.', 'How to turn a pitch into a story they can repeat when you’re not there.'),
          ('Pitching', 'Getting', 'chosen.', 'From deciding whether to pitch at all, to what you do if you lose it.'),
          ('New business', 'Keeping it', 'going.', 'For founders and new business leads with plenty of other things to do.')]

def library():
    u = '/guides/'
    items = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': 'Agency new business guides', 'url': A + u, 'publisher': ORG, 'inLanguage': 'en-GB',
             'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': g['name'], 'url': A + f'/guides/{g["slug"]}.html'} for i, g in enumerate(G)]}}
    out = head('Agency New Business Guides: Free Library | Scope & Lens', f'{len(G)} short, free guides on agency new business: finding prospects, building a pitch deck, winning pitches and what to do when you lose one. No email needed.', u, ld(items, crumbs(('Home', '/'), ('Guides', u))))
    out += f'''<main id="main">
<section class="hero blue in2">
  <div class="wrap">
    <p class="crumb"><a href="/">Home</a> / Free library</p>
    <h1>The free library for <span class="hl">agency new business.</span></h1>
    <p class="lede">{len(G)} short, practical guides for agency founders and new business teams. Read them, borrow the templates, pass them on. No email needed.</p>
    <div class="jump">{''.join(f'<a href="#{idf(t)}">{t}</a>' for t, *_ in TOPICS)}</div>
  </div>
</section>
'''
    for n, (t, a, b, sub) in enumerate(TOPICS):
        gs = [g for g in G if g['topic'] == t]
        out += f'''
<section class="{'cr' if n % 2 == 0 else 'blue'} band lib" id="{idf(t)}" aria-label="{t}">
  <div class="wrap">
    <h2 class="rv">{a} <span class="hl">{b}</span></h2>
    <p class="sub rv">{sub}</p>
    <div class="books">{''.join(book(g, i % 3 + 1) for i, g in enumerate(gs))}</div>
  </div>
</section>
'''
    return out + '\n' + TALK + '\n</main>\n' + foot()
