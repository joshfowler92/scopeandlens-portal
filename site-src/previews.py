"""Draws the two preview pages and the share picture for each guide. Run after build.py, with the site served on :8123."""
import os, sys, io
from playwright.sync_api import sync_playwright
from PIL import Image
from guides import G, ROOT
from art import ART, BG
MARK = '<svg viewBox="0 0 60 130" width="26" height="56"><circle cx="30" cy="16" r="14" fill="currentColor"/><circle cx="30" cy="62" r="14" fill="none" stroke="currentColor" stroke-width="7"/><path d="M16 122a14 14 0 0 1 28 0" fill="none" stroke="currentColor" stroke-width="7"/></svg>'
CSS = '*{box-sizing:border-box;margin:0}body{font-family:"DM Sans";font-weight:500;-webkit-font-smoothing:antialiased}h1{font-weight:800;letter-spacing:-.05em;line-height:.98;text-wrap:balance}'
only = set(sys.argv[1:])
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 520, 'height': 735}, device_scale_factor=2)
    wide = b.new_page(viewport={'width': 1200, 'height': 630})
    page = b.new_page(viewport={'width': 800, 'height': 1131}, device_scale_factor=1.5)
    def save(png, name, w, h, q=84): Image.open(io.BytesIO(png)).convert('RGB').resize((w, h), Image.LANCZOS).save(f'{ROOT}/guides/previews/{name}.jpg', quality=q, optimize=True, progressive=True)
    for g in G:
        s = g['slug']
        if only and s not in only: continue
        bg, fg = BG[g['col']]; n = len(g['name']); fs = 62 if n < 30 else 54 if n < 44 else 47
        art = ART[g['art']]
        pg.set_content(f'<style>{CSS}body{{background:{bg};color:{fg};width:520px;height:735px;padding:38px 38px 36px;display:flex;flex-direction:column}}.t{{display:flex;align-items:center;gap:12px;font-size:24px;font-weight:800;letter-spacing:-.04em}}.a{{flex:1;display:grid;place-items:center;padding:18px 0}}.a svg{{width:440px}}h1{{font-size:{fs}px}}</style><div class="t">{MARK}Scope &amp; Lens</div><div class="a">{art}</div><h1>{g["name"]}</h1>'); pg.wait_for_timeout(120)
        save(pg.screenshot(), s + '-1', 520, 735)
        wide.set_content(f'<style>{CSS}body{{background:{bg};color:{fg};width:1200px;height:630px;padding:64px 70px;display:grid;grid-template-columns:1fr 430px;gap:50px;align-items:center}}.t{{position:absolute;left:70px;top:54px;display:flex;align-items:center;gap:14px;font-size:30px;font-weight:800;letter-spacing:-.04em}}.a svg{{width:430px}}h1{{font-size:{84 if n<30 else 74 if n<44 else 66}px;padding-top:70px}}</style><div class="t">{MARK}Scope &amp; Lens</div><h1>{g["name"]}</h1><div class="a">{art}</div>'); wide.wait_for_timeout(100)
        save(wide.screenshot(), s + '-share', 1200, 630, 82)
        page.goto(f'http://localhost:8123/guides/{s}.html')
        page.add_style_tag(content='.nav,.hero,.toc,.dr,.mbar,.pv{display:none!important}.cr.band{padding:44px 0!important}.rv{opacity:1!important;transform:none!important}*{animation:none!important;transition:none!important}.tb thead{position:static!important}')
        # start the second page at the most visual part of the guide
        page.evaluate('''()=>{document.querySelectorAll('.bars2').forEach(e=>e.classList.add('in'));const a=document.querySelector('.art');const v=a.querySelector('.board,.rise,.cds,.bars2,.tb,.msg');let h=v;while(h&&h.tagName!=='H2')h=h.previousElementSibling;scrollTo({top:(h||v).getBoundingClientRect().top+scrollY-44,behavior:'instant'})}''')
        page.wait_for_timeout(150)
        save(page.screenshot(), s + '-2', 520, 735)
    b.close()
