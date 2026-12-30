import os, sys
from shell import *
from guides import G, guide, library
import pages, seo
CSSOUT = CSS.replace('.fb .sw{transition:none}', '') + open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'extra.css')).read()
def w(p, s): open(os.path.join(ROOT, p), 'w', encoding='utf-8').write(s)
w('assets/site.css', '/* Made by site-src/build.py from the homepage. Edit site/index.html or site-src/extra.css, then rebuild. */\n' + CSSOUT)
for g in G: w(f'guides/{g["slug"]}.html', guide(g))
w('guides/index.html', library())
pages.write(w); seo.write(w)
print(len(G), 'guides,', sum(g['words'] for g in G), 'words')
