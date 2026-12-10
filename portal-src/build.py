import pathlib
order=['lib.js','lib2.js','news7.js','core.js','demo.js','shell.js','art.js','game.js','amplify.js','guide.js','auth.js','walk.js','home.js','account.js','prospects.js','campaigns.js','compose.js','launch7.js','library.js','dotview.js','signals.js','insights.js','teamc.js','agency.js','touch.js','results.js','data.js','dot.js','pdf.js','pdf2.js','agents.js','outreach.js','publish.js','plan.js','intel.js','find.js','paywall.js','shell11.js','home11.js','launch11.js','coach.js','digest-core.js','base12.js','img12.js','bots12.js','nav12.js','agency12.js','library12.js','who12.js','give12.js','reach12.js','events12.js','launch12.js','pipeline12.js','guides12.js','alerts12.js','plato12.js','onboard12.js','gate12.js','fixes12.js','ux12.js','content12.js','onb123.js','perf124.js','team13.js','side13.js','home13.js','plato13.js','launch13.js','misc13.js','insights13.js','teamview13.js','guides13.js','mobile13.js','tour13.js','remind13.js','v14.js','v15.js','v16.js','v17.js','v18.js','v18a.js','v18b.js','v18c.js','v18d.js','v18e.js','v18f.js','v18g.js','v18h.js','v18i.js','v18j.js','v18k.js','v18l.js','v18m.js','v18n.js','v18o.js','v18p.js','v18q.js','v18r.js','v18s.js','v18t.js','v18u.js','v18v.js','v18w.js','v18x.js','v18y.js','v18z.js','v19a.js','v19b.js','v19c.js','v19d.js','v19e.js','v19f.js','v19g.js','v19h.js','v19i.js','v19j.js','v19k.js','v19l.js','v20a.js','v20b.js','v20c.js','v20d.js','v20e.js','v20f.js','v20g.js','v20h.js','v20i.js','v20j.js','v20k.js','v20l.js','v20m.js','v20n.js','v20o.js','v20p.js','v20q.js','v20r.js','v20s.js','v20t.js','v20u.js','v20v.js','v20w.js','v20x.js','v20y.js','v20z.js','v21a.js','v21b.js','v21c.js','v21d.js','v21e.js','v21f.js','v21g.js','v21h.js','v21i.js','v21j.js','v21k.js','v21l.js','v21m.js','v21n.js','v21o.js','v21p.js','v21q.js','main.js']
js='\n'.join(pathlib.Path(f).read_text() for f in order)
css=pathlib.Path('styles.css').read_text()+'\n'+pathlib.Path('styles12.css').read_text()+'\n'+pathlib.Path('styles13.css').read_text()+'\n'+pathlib.Path('styles14.css').read_text()+'\n'+pathlib.Path('styles15.css').read_text()+'\n'+pathlib.Path('styles16.css').read_text()+'\n'+pathlib.Path('styles17.css').read_text()+'\n'+pathlib.Path('styles18.css').read_text()+'\n'+pathlib.Path('styles20.css').read_text()+'\n'+pathlib.Path('styles21.css').read_text()
fonts=pathlib.Path('fonts.css').read_text()
import base64
fav='data:image/png;base64,'+base64.b64encode(pathlib.Path('fav.png').read_bytes()).decode()
html=f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f0ede8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d0e13" media="(prefers-color-scheme: dark)">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Plato">
<meta name="format-detection" content="telephone=no">
<meta name="robots" content="noindex">
<title>Plato · Scope &amp; Lens</title>
<link rel="icon" href="{fav}">
<link rel="apple-touch-icon" href="{fav}">
<style id="fontcss">
{fonts}</style>
<style>
{css}
</style>
</head>
<body>
<div id="app"></div>
<div class="scrim" id="scrim" onclick="closeOverlays()"></div>
<div class="modal" id="modal" role="dialog" aria-modal="true"></div>
<aside class="drawer" id="drawer"></aside>
<div class="notif-panel" id="notifPanel"></div>
<div class="cmdk" id="cmdk"><input id="cmdkIn" placeholder="Search accounts and people, or type what you want to do…" oninput="cmdRender(this.value)" autocomplete="off"><div class="cmdk-list" id="cmdkList"></div></div>
<div id="present"></div>
<div id="toasts"></div>
<script>
{js}
</script>
</body>
</html>'''
pathlib.Path('growth-dashboard.html').write_text(html)
pathlib.Path('all.js').write_text(js)
print(len(html)//1024,'KB')
