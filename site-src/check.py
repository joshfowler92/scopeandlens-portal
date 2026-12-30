"""Run after build.py. Fails if a page has drifted from the homepage's menu or footer, a link is broken, or copy breaks the house rules."""
import re, json, os, glob, html, sys, xml.dom.minidom as x
from shell import ROOT, HEADER, FOOTER, A
R = os.path.abspath(ROOT) + '/'; x.parse(R + 'sitemap.xml'); bad = []
sm = open(R + 'sitemap.xml').read()
pages = [p for p in glob.glob(R + '*.html') + glob.glob(R + 'guides/*.html') if os.path.basename(p) not in ('dashboard-demo.html', 'audit-links.html')]
ids = {}
def body(p):
    s = open(p).read(); return s, re.sub(r'<(script|style)\b.*?</\1>', '', s, flags=re.S)
for p in pages: ids[p] = set(re.findall(r'\sid="([^"]+)"', body(p)[0]))
titles = {}
for p in sorted(pages):
    f = p[len(R):]; s, b = body(p)
    if f not in ('index.html', 'plato.html') and (HEADER not in s or FOOTER not in s): bad.append((f, 'menu or footer differs from the homepage'))
    for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S): json.loads(m)
    for u in set(re.findall(r'(?:href|src)="([^"]+)"', b)):
        if re.match(r'(https?:|mailto:|tel:|data:)', u):
            if not u.startswith('https://scopeandlens.com'): continue
            u = u.replace('https://scopeandlens.com', '') or '/'
        path, _, frag = u.partition('#'); path = path.split('?')[0]
        t = p if not path else (R + path.lstrip('/') if path.startswith('/') else os.path.join(os.path.dirname(p), path))
        t = next((c for c in (t, t + '.html', t.rstrip('/') + '/index.html') if os.path.isfile(c)), None)
        if not t and not path.startswith('/portal'): bad.append((f, 'missing', u))
        elif t and frag and t in ids and frag not in ids[t]: bad.append((f, 'no such section', u))
    if len(re.findall('<h1', b)) != 1: bad.append((f, 'h1 count'))
    t = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S)[1]); d = html.unescape((re.search(r'name="description" content="(.*?)"', s) or [0, ''])[1])
    if titles.setdefault(t, f) != f: bad.append((f, 'same title as', titles[t]))
    noindex = 'content="noindex' in s
    if not noindex and (len(t) > 62 or not 70 <= len(d) <= 165): bad.append((f, 'title/description length', len(t), len(d)))
    if not noindex:
        c = re.search(r'canonical" href="(.*?)"', s)[1]
        # links.html is only for social profiles, so it stays out of the sitemap
        if f != 'links.html' and f'<loc>{c}</loc>' not in sm: bad.append((f, 'not in sitemap', c))
    txt = html.unescape(re.sub(r'<[^>]+>', ' ', b))
    if '—' in txt: bad.append((f, 'em dash'))
    if f.startswith('guides/') and f != 'guides/index.html':
        tells = re.findall(r'\b(delve|leverage|unlock|seamless|robust|elevate|game.changer|landscape|crucial|in today’s|navigate|harness|supercharge|holistic|empower|journey|testament|realm|tapestry|foster|not only|it’s not about|the truth is|let’s dive|in conclusion|furthermore|moreover)\b', txt, re.I)
        if tells: print('  wording to look at:', f, sorted(set(map(str.lower, tells))))
        if '[Josh' in txt: bad.append((f, 'story gap left in'))
# share previews: every page needs its own picture, title and line that fit in a chat
from PIL import Image
import share
seen = {}
for p in sorted(pages) + [R + 'portal/index.html', R + 'tribe/index.html']:
    f = p[len(R):]; h = open(p).read().split('</head>')[0]; g = lambda n: html.unescape((re.search(r'(?:property|name)="' + n + r'" content="(.*?)"', h) or [0, ''])[1])
    if f == 'success.html': continue
    t, d, i = g('og:title'), g('og:description'), g('og:image')
    if len(re.findall('property="og:image"', h)) != 1 or not i.startswith(A + '/share/'): bad.append((f, 'share picture missing or doubled')); continue
    q = R + i[len(A) + 1:].split('?')[0]
    if not os.path.isfile(q): bad.append((f, 'share picture not drawn', i)); continue
    if Image.open(q).size != (1200, 630) or os.path.getsize(q) > 300000: bad.append((f, 'share picture wrong size'))
    if not i.endswith(share.picture(os.path.basename(q)[:-4])): bad.append((f, 'share picture changed since the build, run build.py'))
    if not 15 <= len(t) <= 65 or not 30 <= len(d) <= 125: bad.append((f, 'share title/line length', len(t), len(d)))
    if '—' in t + d: bad.append((f, 'em dash in share text'))
    for x in (t, i):
        if seen.setdefault(x, f) != f: bad.append((f, 'same share preview as', seen[x]))
print(len(pages), 'pages checked,', len(bad), 'problems'); [print(' ', *y) for y in bad]; sys.exit(bool(bad))
