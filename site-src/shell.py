"""The homepage is the one source for the look of the site.
Everything here is read out of site/index.html, so every other page gets the same
menu, footer, colours, type, buttons, cards and enquiry form. Change the homepage,
run `python3 site-src/build.py`, and every page follows."""
import re, os
import share
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')
HOME = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

def away(h):
    """Homepage links, rewritten so they work from any page."""
    h = re.sub(r'(href|src)="#', r'\1="/#', h)
    return re.sub(r'(href|src)="(?!/|https?:|mailto:|tel:|data:|#)', r'\1="/', h)

def cut(a, b, s=HOME):
    i = s.index(a); return s[i:s.index(b, i) + len(b)]

CSS = cut('<style>', '</style>')[7:-8]
FONT = re.search(r'<link rel="preconnect".*?display=swap">', HOME, re.S).group(0)
HEADER = away(cut('<header class="nav"', '</header>') + '\n' + cut('<div class="menu" id="menu"', '</div>'))
FOOTER = away(cut('<footer>', '</footer>'))
PHONEBAR = away(cut('<div class="mbar"', '</div>'))
TALK = away(cut('<section class="cr band" id="talk"', '</section>'))
LOGOS = away(cut('<div class="logos"', '</div>\n  </div>')) if '</div>\n  </div>' in HOME else ''

A = 'https://scopeandlens.com'
import html as _h
esc = lambda t: _h.escape(_h.unescape(re.sub(r'<[^>]+>', '', t)), quote=True)

def head(title, desc, path, ld='', kind='website', extra='', robots='index, follow, max-image-preview:large, max-snippet:-1'):
    u = A + path; t = esc(title); d = esc(desc); v = 5
    return f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#2c56ed">
<title>{t}</title>
<meta name="description" content="{d}">
<meta name="author" content="Josh Fowler">
<meta name="robots" content="{robots}">
<link rel="canonical" href="{u}">
<link rel="alternate" hreflang="en-GB" href="{u}">
<link rel="alternate" hreflang="x-default" href="{u}">
<link rel="icon" href="/favicon.ico?v=20270101" sizes="48x48">
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20270101">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon.png?v=20270101">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=20270101">
{share.tags(share.key(path), u, kind)}{ld}{FONT}
<link rel="stylesheet" href="/assets/site.css?v={v}">
{extra}</head>
<body>
<a href="#main" class="hp">Skip to content</a>

<!--site:header-->
{HEADER}
<!--/site:header-->

'''

def foot(bar=True, scripts=''):
    return f'''
<!--site:footer-->
{FOOTER}
<!--/site:footer-->
{PHONEBAR if bar else ''}
<script src="/assets/site.js?v=3"></script>
{scripts}<script src="/assets/drift.js?v=1" data-on=".hero,.band"></script>
</body>
</html>
'''
