"""Draws the share picture for every page, 1200 x 630. Run `python3 site-src/share_cards.py`, then build.py. Add names to redraw only those.
Everything has to read on a phone, where the card is about 300 pixels wide: a big headline, one picture, one short label."""
import os, sys, io, base64
from playwright.sync_api import sync_playwright
from PIL import Image
from guides import G, ROOT, BY
from art import ART
from share import S
B, T, L, SUN, P, K, C = '#2c56ed', '#5eead4', '#c9d3fb', '#ffd166', '#fbfaf7', '#080808', '#f0ede8'
def img(p):
    e = p.rsplit('.', 1)[-1].replace('jpg', 'jpeg'); return f'data:image/{e};base64,' + base64.b64encode(open(os.path.join(ROOT, p), 'rb').read()).decode()
MK = '<svg class="mk" viewBox="0 0 60 130"><circle cx="30" cy="16" r="14" fill="currentColor"/><circle cx="30" cy="62" r="14" fill="none" stroke="currentColor" stroke-width="7"/><path d="M16 122a14 14 0 0 1 28 0" fill="none" stroke="currentColor" stroke-width="7"/></svg>'
TICK = f'<svg class="tk" viewBox="0 0 40 40"><rect x="2" y="2" width="36" height="36" fill="{T}" stroke="{K}" stroke-width="3.5"/><path d="M11 21l7 7 13-15" fill="none" stroke="{K}" stroke-width="5"/></svg>'
CSS = f'''*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;overflow:hidden;position:relative;font:500 30px/1.3 "DM Sans";-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--fg)}}
i.c{{position:absolute;border-radius:50%}}
.l{{position:absolute;left:60px;top:52px;bottom:52px;width:var(--w,640px);display:flex;flex-direction:column;z-index:3}}
.lg{{display:flex;align-items:center;gap:15px;font-weight:800;font-size:35px;letter-spacing:-.04em;flex:none}}
.mk{{width:54px;height:54px;padding:7px 0;border-radius:14px;background:var(--mb);color:var(--mc)}}
.lg img{{width:58px;height:58px;border-radius:50%;border:3px solid {K}}} .lg small{{font-size:27px;font-weight:500;letter-spacing:-.02em;opacity:.85}}
.m{{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}}
h1{{font-weight:800;letter-spacing:-.048em;line-height:1;text-wrap:balance;position:relative;z-index:0}}
.hl{{background:linear-gradient(var(--hl),var(--hl)) 0 88%/100% .27em no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 .05em;margin:0 -.05em}}
.bx{{display:inline-block;background:{C};color:{B};padding:0 .13em .05em;margin:.05em 0 .09em;box-shadow:.07em .07em 0 {K};line-height:1.02}}
.ch{{flex:none;align-self:flex-start;background:var(--cb,{P});color:{K};border:3px solid {K};box-shadow:5px 5px 0 {K};font-weight:800;font-size:29px;letter-spacing:-.025em;padding:9px 20px 11px;line-height:1.2}}
.r{{position:absolute;right:0;top:0;width:520px;height:630px;z-index:2}}
.k{{position:absolute;background:{P};color:{K};border:4px solid {K};box-shadow:10px 10px 0 {K}}}
.k h3{{font-weight:800;font-size:34px;letter-spacing:-.035em;line-height:1.1}}
.row{{display:flex;align-items:center;gap:18px;font-weight:700;font-size:32px;letter-spacing:-.03em;line-height:1.1}}
.tk{{width:44px;height:44px;flex:none}}
.st{{position:absolute;background:{T};color:{K};border:4px solid {K};box-shadow:6px 6px 0 {K};font-weight:800;letter-spacing:-.03em;font-size:32px;padding:8px 20px 10px;z-index:5;line-height:1.2}}
.art{{position:absolute;right:30px;top:50%;width:470px;transform:translateY(-50%)}} .art svg{{width:100%;display:block;overflow:visible}}'''
FIT = '''()=>{const h=document.querySelector('h1'),m=document.querySelector('.m');let s=+h.dataset.max;const w=m.clientWidth;
 for(;s>50;s-=1){h.style.fontSize=s+'px';if(h.scrollWidth<=w+1&&h.offsetHeight<=m.clientHeight-64)break}return s}'''
SOFT = f'<i class="c" style="left:-90px;bottom:-120px;width:300px;height:300px;background:#fff;opacity:.09"></i><i class="c" style="left:560px;top:-110px;width:230px;height:230px;background:#fff;opacity:.09"></i><i class="c" style="right:-120px;bottom:-150px;width:420px;height:420px;background:{T};opacity:.2"></i>'
LOGO = f'<div class="lg">{MK}Scope &amp; Lens</div>'
PLATO = f'<div class="lg"><img src="{img("media/plato/plato-face.webp")}">Plato <small>by Scope &amp; Lens</small></div>'
def card(h, chip, right, bg=B, fg=C, mb=C, mc=B, hl='#45a0e1', soft=SOFT, logo=LOGO, w=596, mx=112, cb=P):
    ch = f'<div class="ch">{chip}</div>' if chip else ''
    return f'<style>{CSS}</style><body style="--bg:{bg};--fg:{fg};--mb:{mb};--mc:{mc};--hl:{hl};--w:{w}px;--cb:{cb}">{soft}<div class="l">{logo}<div class="m"><h1 data-max="{mx}">{h}</h1></div>{ch}</div><div class="r">{right}</div></body>'
row = lambda t, s='': f'<div class="row" style="{s}">{TICK}{t}</div>'
bar = lambda w, c=L, h=20: f'<span style="display:block;height:{h}px;width:{w}px;background:{c}"></span>'
def shortlist():
    r = lambda w: f'<div style="display:flex;align-items:center;gap:20px;height:84px;padding:0 26px;border-top:3px solid {K}"><span style="width:44px;height:44px;border-radius:50%;background:{L};border:3px solid {K}"></span>{bar(w)}</div>'
    return f'<div class="k" style="right:50px;top:92px;width:390px;transform:rotate(2.5deg)"><h3 style="padding:20px 26px 18px">The shortlist</h3>{r(210)}{r(160)}<div style="height:104px;border-top:3px solid {K}"></div>{r(190)}</div><div class="k" style="right:28px;top:352px;width:446px;height:112px;background:{T};transform:rotate(-2.5deg);display:flex;align-items:center;gap:20px;padding:0 26px;font-weight:800;font-size:44px;letter-spacing:-.045em"><svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="{B}" stroke="{K}" stroke-width="4"/><path d="M18 31l9 9 16-19" fill="none" stroke="{P}" stroke-width="6"/></svg>Your agency</div>'
def plato():
    return f'<i class="c" style="right:36px;top:46px;width:416px;height:416px;background:url({img("media/plato/plato-bust.webp")}) center/cover;border:5px solid {K};box-shadow:12px 12px 0 {K}"></i><div class="k" style="right:132px;top:338px;width:362px;padding:24px 26px;display:grid;gap:15px;transform:rotate(-2.5deg)">{row("Who to go after")}{row("Why now")}{row("What to send")}</div><div class="st" style="right:40px;top:536px;transform:rotate(3deg)">You approve</div>'
def audit():
    return f'<i class="c" style="right:60px;top:40px;width:330px;height:330px;background:#3333ff url({img("assets/josh-photo.jpg")}) center/cover;border:5px solid {K};box-shadow:12px 12px 0 {K}"></i><div class="k" style="right:46px;top:336px;width:452px;padding:26px 26px 28px;display:grid;gap:17px;transform:rotate(-2deg)">{row("45 minutes with Josh")}{row("Three fixes this month")}{row("A written 90-day plan")}</div>'
def health():
    import math
    seg = lambda a, b, c: (lambda f: f'<path d="M{f(a,190)}A190 190 0 0 1 {f(b,190)}L{f(b,118)}A118 118 0 0 0 {f(a,118)}Z" fill="{c}" stroke="{K}" stroke-width="5" stroke-linejoin="round"/>')(lambda d, r: f'{210+r*math.cos(math.radians(d)):.1f} {214+r*math.sin(math.radians(d)):.1f}')
    return f'<div class="k" style="right:50px;top:78px;width:440px;height:474px;transform:rotate(2deg)"><h3 style="text-align:center;padding-top:28px;font-size:36px">Your score</h3><svg viewBox="0 0 420 300" style="position:absolute;left:6px;top:88px;width:420px">{seg(180,220,"#f08a7a")}{seg(220,260,SUN)}{seg(260,310,L)}{seg(310,360,T)}<g transform="rotate(28 210 214)"><path d="M203 214L210 66l7 148z" fill="{K}" stroke="{K}" stroke-width="6" stroke-linejoin="round"/></g><circle cx="210" cy="214" r="18" fill="{P}" stroke="{K}" stroke-width="6"/></svg><div style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-weight:800;font-size:84px;letter-spacing:-.05em;line-height:1"><span style="color:{B}">?</span><span style="font-size:46px"> / 100</span></div></div>'
def target():
    r = lambda n, w, c=P: f'<div style="display:flex;align-items:center;gap:18px;height:78px;padding:0 24px;border-top:3px solid {K};background:{c}"><b style="font-size:38px;font-weight:800;width:28px">{n}</b>{bar(w, B if n==1 else L)}</div>'
    return f'<div class="k" style="right:52px;top:236px;width:410px;transform:rotate(-2deg)"><h3 style="padding:22px 24px 18px">Brands that fit you</h3>{r(1,250,T)}{r(2,200)}{r(3,150)}</div><div style="position:absolute;right:16px;top:8px;width:360px">{ART["target"]}</div>'
def gift(): return f'<i class="c" style="right:36px;top:92px;width:440px;height:440px;background:{T}"></i><div class="art" style="width:450px;right:31px">{ART["gift"]}</div><div class="st" style="right:58px;bottom:62px;background:{P};transform:rotate(-3deg)">For your prospect</div>'
def climb():
    return f'<div class="k" style="right:46px;top:100px;width:456px;height:420px;transform:rotate(1.5deg)"><svg viewBox="0 0 448 412" style="position:absolute;inset:0" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M34 34v340h384" stroke="{K}" stroke-width="5"/><path d="M52 300c30-70 50-70 78 0s50 70 80 0 50-40 78 20 60 20 110 30" stroke="#a9a49b" stroke-width="7" stroke-dasharray="4 16"/><path d="M52 340L130 300 206 258 284 196 384 84" stroke="{B}" stroke-width="13"/><path d="M336 80l52-2-6 52" stroke="{B}" stroke-width="13"/><g fill="{T}" stroke="{K}" stroke-width="5"><circle cx="130" cy="300" r="14"/><circle cx="206" cy="258" r="14"/><circle cx="284" cy="196" r="14"/></g></svg></div><div class="st" style="right:196px;top:74px;transform:rotate(-3deg)">Every month</div>'
def bars():
    b = lambda x, h, c: f'<rect x="{x}" y="{360-h}" width="92" height="{h}" fill="{c}" stroke="{K}" stroke-width="5"/>'
    return f'<div class="k" style="right:50px;top:106px;width:446px;height:420px;transform:rotate(-1.5deg)"><svg viewBox="0 0 438 412" style="position:absolute;inset:0">{b(42,96,L)}{b(172,184,SUN)}{b(302,290,B)}<path d="M24 362h390" stroke="{K}" stroke-width="7" stroke-linecap="round"/><path d="M326 204l16 17 30-37" fill="none" stroke="{T}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="st" style="right:250px;top:78px;white-space:nowrap;transform:rotate(-4deg)">The right clients</div>'
def arc():
    return f'<div class="k" style="right:74px;top:96px;width:420px;height:300px;background:{L};transform:rotate(-7deg)"></div><div class="k" style="right:46px;top:110px;width:450px;height:330px;transform:rotate(2deg)"><svg viewBox="0 0 442 322" style="position:absolute;inset:0" fill="none" stroke-linecap="round"><path d="M36 112C96 96 122 118 150 170s50 86 90 78 54-66 90-104 50-60 78-70" stroke="{B}" stroke-width="13"/><g stroke="{K}" stroke-width="5"><circle cx="36" cy="112" r="17" fill="{L}"/><circle cx="222" cy="249" r="17" fill="{SUN}"/><circle cx="408" cy="72" r="21" fill="{T}"/></g></svg><b style="position:absolute;left:24px;top:36px;font-size:29px;font-weight:800;letter-spacing:-.03em">Their problem</b><b style="position:absolute;right:26px;bottom:22px;font-size:29px;font-weight:800;letter-spacing:-.03em">Your idea</b></div><svg style="position:absolute;right:120px;top:452px" width="300" height="110" viewBox="0 0 300 110"><path d="M50 104L150 8l100 96M150 8v96" fill="none" stroke="{K}" stroke-width="9" stroke-linecap="round"/></svg>'
def month():
    on = (2, 8, 15, 21); d = ''.join(f'<span style="height:58px;border:3px solid {K};background:{B if i in on else "#fff"};display:grid;place-items:center">' + (f'<svg width="34" height="34" viewBox="0 0 34 34"><path d="M6 18l8 8 14-17" fill="none" stroke="{T}" stroke-width="6"/></svg>' if i in on else '') + '</span>' for i in range(25))
    return f'<div class="k" style="right:48px;top:92px;width:446px;transform:rotate(2deg)"><div style="background:{SUN};border-bottom:4px solid {K};padding:18px 26px 20px"><h3>New business days</h3></div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding:22px 24px 24px">{d}</div></div>'
def stack():
    t = [('The healthcheck', T), ('The free audit', SUN), ('Plato', L), ('The free library', P)]
    return ''.join(f'<div class="k" style="right:{[70,40,84,52][i]}px;top:{66+i*128}px;width:400px;height:102px;background:{c};display:flex;align-items:center;justify-content:space-between;padding:0 28px;font-weight:800;font-size:37px;letter-spacing:-.04em;transform:rotate({[-1.5,1.2,-1,1.5][i]}deg)">{n}<span>→</span></div>' for i, (n, c) in enumerate(t))
def fan():
    s = ['how-to-tell-a-story-in-a-pitch', 'should-you-pitch', 'why-brands-choose-agencies', 'what-wins-a-pitch']
    return ''.join(f'<img src="{img(f"guides/previews/{x}-1.jpg")}" style="position:absolute;width:268px;left:{[-46,58,160,262][i]}px;top:{[150,112,122,176][i]}px;border:4px solid {K};box-shadow:8px 8px 0 {K};transform:rotate({[-13,-4,5,14][i]}deg)">' for i, x in enumerate(s))
def lock(col=T): return f'<i class="c" style="right:36px;top:82px;width:460px;height:460px;background:{col}"></i><svg style="position:absolute;right:122px;top:136px" width="290" height="340" viewBox="0 0 290 340" fill="none" stroke="{K}" stroke-width="9" stroke-linejoin="round"><path d="M75 150V96a70 70 0 0 1 140 0v54" stroke-width="34"/><path d="M75 150V96a70 70 0 0 1 140 0v54" stroke="{P}" stroke-width="16"/><rect x="30" y="146" width="230" height="174" fill="{SUN}"/><circle cx="145" cy="218" r="20" fill="{K}"/><path d="M145 226v42" stroke-width="16" stroke-linecap="round"/></svg>'
def bust(): return f'<i class="c" style="right:40px;top:84px;width:462px;height:462px;background:url({img("media/plato/plato-bust.webp")}) center/cover;border:5px solid {K};box-shadow:12px 12px 0 {K}"></i>'
hl = lambda t: f'<span class="hl">{t}</span>'
CARDS = {
 'home': lambda: card('We help them<br><span class="bx">choose</span> you.', 'For marketing agencies', shortlist(), mx=126, w=630),
 'plato': lambda: card('All your agency <span class="bx">prospecting</span> in 10 minutes a&nbsp;day.', 'Built only for marketing agencies', plato(), logo=PLATO, w=610),
 'free-audit': lambda: card(f'Find out what’s costing you <br>{hl("new business.")}', 'Free audit for agencies', audit(), cb=T),
 'permissionless-healthcheck': lambda: card(f'The Permissionless<br>{hl("Healthcheck.")}', 'Free · 15 questions · 5 minutes', health(), cb=T),
 'who-to-target': lambda: card(f'Who should I <br>{hl("be targeting?")}', 'Free tool for agencies · 3 minutes', target(), cb=T),
 'permissionless': lambda: card(f'How can I be <br>{hl("permissionless?")}', 'Free tool for agencies · 2 minutes', gift(), cb=T, soft=SOFT.split('<i')[0]),
 'agency-new-business-consultant': lambda: card(f'No more waiting <br>{hl("for referrals.")}', 'Agency new business consultant', climb()),
 'agency-growth-consultant': lambda: card(f'Know where the next client’s <br>{hl("coming from.")}', 'Agency growth consultant', bars()),
 'agency-pitch-consultant': lambda: card(f'For pitches you can’t afford <br>{hl("to lose.")}', 'Agency pitch consultant', arc()),
 'fractional-new-business-director': lambda: card(f'A new business director, <br>{hl("without the senior hire.")}', 'A few days a month', month()),
 'links': lambda: card(f'Help them <br>{hl("choose you.")}', 'All free to start', stack(), mx=124, cb=T),
 'guides': lambda: card(f'The free library for <br>{hl("agency new business.")}', f'{len(G)} guides · No email needed', fan(), cb=T, w=600),
 'privacy': lambda: card(f'Privacy, <br>{hl("kept simple.")}', 'No tracking cookies', lock(), mx=124),
 'portal': lambda: card(f'Sign in <br>{hl("to Plato.")}', 'For agencies using Plato', bust(), logo=PLATO, mx=124),
 'private': lambda: card(f'Made <br>{hl("for you.")}', 'Private page · Access code needed', lock(L), mx=132),
}
LOOK = {'blue': dict(bg=B, fg=C, mb=C, mc=B, hl='#45a0e1', d='#4a6ff2'), 'teal': dict(bg=T, fg=K, mb=K, mc=T, hl=P, d='#a9f5e8'), 'sun': dict(bg=SUN, fg=K, mb=K, mc=SUN, hl=P, d='#ffe5a6'), 'lilac': dict(bg=L, fg=K, mb=K, mc=L, hl=T, d='#e4e9fd')}
def guide_card(g):
    c = dict(LOOK[g['col']]); d = c.pop('d'); t, h = g['title'], g['hl']
    if g['slug'] == 'permissionless-prospecting': t, h = 'The permissionless prospecting', 'playbook.'
    # keep short last words with the word before them
    for a in ('of slop', 'to look', '90 days', 'they’ve asked', 'to do next'): h = h.replace(a, a.replace(' ', '\u00a0'))
    soft = f'<i class="c" style="right:-10px;top:55px;width:540px;height:540px;background:{d}"></i>'
    return card(f'{t}<br>{hl(h.rstrip(".") + ("" if h[-1] in "?!" else "."))}', f'Free guide for agencies · {g["mins"]} min', f'<div class="art">{ART[g["art"]].replace('<path d="M246 40v32h32"/>', '')}</div>', soft=soft, mx=104, w=600, **c)
def draw(only=()):
    os.makedirs(os.path.join(ROOT, 'share'), exist_ok=True)
    jobs = {**CARDS, **{g['slug']: (lambda g=g: guide_card(g)) for g in G}}
    assert set(jobs) == set(S), set(jobs) ^ set(S)
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=2)
        for k, f in jobs.items():
            if only and k not in only: continue
            pg.set_content(f()); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(80); s = pg.evaluate(FIT)
            o = os.path.join(ROOT, 'share', k + '.jpg')
            i = Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((1200, 630), Image.LANCZOS)
            i.save(o, quality=93, subsampling=0, optimize=True, progressive=False)
            print(f'{k}: headline {s}px, {os.path.getsize(o)//1024} KB')
        b.close()
if __name__ == '__main__': draw(set(sys.argv[1:]))
