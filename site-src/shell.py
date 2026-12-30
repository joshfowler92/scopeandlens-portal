"""The homepage is the one source for the look of the site.
Everything here is read out of site/index.html, so every other page gets the same
menu, footer, colours, type, buttons, cards and enquiry form. Change the homepage,
run `python3 site-src/build.py`, and every page follows."""
import re, os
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

def head(title, desc, path, ld='', kind='website', image='/og-scopeandlens.png', extra='', robots='index, follow, max-image-preview:large, max-snippet:-1'):
    u = A + path; t = esc(title); d = esc(desc); v = 3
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
<link rel="icon" type="image/png" sizes="128x128" href="/favicon.png">
<link rel="shortcut icon" href="/favicon.ico">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="{kind}">
<meta property="og:site_name" content="Scope &amp; Lens">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="{u}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{A}{image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="{A}{image}">
{ld}{FONT}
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
