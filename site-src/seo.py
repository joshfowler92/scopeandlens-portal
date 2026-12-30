"""Keeps the address list, redirects and AI summaries in step with the guides."""
import re, os
import share
from shell import ROOT, A
from guides import G, TODAY
def rd(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
def write(w):
    s = rd('sitemap.xml'); s = re.sub(r'  <url><loc>https://scopeandlens.com/guides/.*?</url>\n', '', s)
    rows = f'  <url><loc>{A}/guides/</loc><lastmod>{TODAY}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>\n' + ''.join(f'  <url><loc>{A}/guides/{g["slug"]}.html</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority><image:image><image:loc>{A}{share.picture(g["slug"])}</image:loc></image:image></url>\n' for g in G)
    w('sitemap.xml', s.replace('</urlset>', rows + '</urlset>'))
    s = '\n'.join(l for l in rd('_redirects').split('\n') if not l.startswith('/guides/')).rstrip() + '\n'
    s += '/guides/agency-credentials-deck  /guides/how-to-build-a-pitch-deck.html  301\n/guides/agency-credentials-deck.html  /guides/how-to-build-a-pitch-deck.html  301\n'
    w('_redirects', s + ''.join(f'/guides/{g["slug"]}  /guides/{g["slug"]}.html  200\n' for g in G))
    for f in ('llms.txt', 'llms-full.txt'):
        s = rd(f); lines = [l for l in s.split('\n') if 'scopeandlens.com/guides/' not in l]
        new = '\n'.join(f'- {g["name"]}: {A}/guides/{g["slug"]}.html' for g in G) + f'\n- All guides: {A}/guides/'
        i = next((k for k, l in enumerate(s.split('\n')) if 'scopeandlens.com/guides/' in l), None)
        if i is None: lines += ['', '## Free guides', new]
        else: lines.insert(i, new)
        w(f, '\n'.join(lines))
