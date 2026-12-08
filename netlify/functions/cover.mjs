// A cover picture for a brand card.
// GET /api/cover?n=Brand%20Name&d=brand.co.uk&s=retail
//   -> 302 to a 720px picture through Netlify's image CDN, or 404 when nothing good turns up
//      (the card then shows its own sector artwork).
// Where pictures come from, best first:
//   1. Google Images, when SERPER_API_KEY (or GOOGLE_CSE_KEY + GOOGLE_CSE_ID) is set
//   2. the brand's own marketing picture: the share image its website publishes (og:image, twitter:image)
// Every candidate is measured (by reading the start of the file) and kept only if it is a proper
// landscape picture: not a square logo, not an icon, not a thin banner.
import { safeUrl, fetchText, limited, store } from './_lib.mjs';

const UA = 'Mozilla/5.0 (compatible; ScopeAndLensPortal/1.0; +https://www.scopeandlens.com)';
const BAD = /\b(logo|logos|logotype|icon|favicon|sprite|wordmark|placeholder|avatar|default|blank|spacer|pixel|badge|seal|emblem)\b/i;
/* social and crawler links refuse to be loaded by anyone but their own apps */
const NOLOAD = /lookaside\.|fbsbx|fbcdn|instagram|cdninstagram|facebook\.com|tiktok|pinimg|pinterest|twimg|x\.com\/|wikia|nocookie|licdn|media\.licdn|googleusercontent\.com\/proxy|encrypted-tbn/i;
const STOCK = /shutterstock|alamy|gettyimages|istockphoto|dreamstime|123rf|depositphotos|adobestock|stock\.adobe|bigstock|pond5|vecteezy|freepik|canstockphoto|wikimedia|wikipedia/i;
const HINT = { retail: 'store', fmcg: 'product', finance: 'brand', travel: 'hotel', health: 'brand', tech: 'brand', auto: 'car', charity: 'campaign', b2b: 'brand', media: 'brand' };

const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['the', 'and', 'of', 'ltd', 'limited', 'plc', 'group', 'uk', 'co', 'company', 'inc', 'llc', 'holdings', 'international']);
const tokens = n => norm(n).split(' ').filter(w => w.length > 1 && !STOP.has(w));
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

async function getJSON(url, opts = {}, ms = 4500) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { ...opts, signal: c.signal, headers: { 'User-Agent': UA, ...(opts.headers || {}) } }); return r.ok ? await r.json() : null; }
  catch { return null; } finally { clearTimeout(t); }
}

/* the size of a picture from its first bytes: PNG, GIF, JPEG and WebP */
function imgSize(b) {
  const u = new Uint8Array(b); const v = new DataView(u.buffer, u.byteOffset, u.byteLength); const n = u.length;
  if (n > 24 && u[0] === 0x89 && u[1] === 0x50) return { w: v.getUint32(16), h: v.getUint32(20), t: 'png' };
  if (n > 10 && u[0] === 0x47 && u[1] === 0x49) return { w: v.getUint16(6, true), h: v.getUint16(8, true), t: 'gif' };
  if (n > 30 && u[0] === 0x52 && u[1] === 0x49 && u[8] === 0x57 && u[9] === 0x45) {
    const k = String.fromCharCode(u[12], u[13], u[14], u[15]);
    if (k === 'VP8 ') return { w: v.getUint16(26, true) & 0x3fff, h: v.getUint16(28, true) & 0x3fff, t: 'webp' };
    if (k === 'VP8L') { const x = v.getUint32(21, true); return { w: (x & 0x3fff) + 1, h: ((x >> 14) & 0x3fff) + 1, t: 'webp' }; }
    if (k === 'VP8X') return { w: 1 + (u[24] | u[25] << 8 | u[26] << 16), h: 1 + (u[27] | u[28] << 8 | u[29] << 16), t: 'webp' };
  }
  if (n > 4 && u[0] === 0xff && u[1] === 0xd8) {
    let i = 2;
    while (i + 9 < n) {
      if (u[i] !== 0xff) { i++; continue; }
      const m = u[i + 1]; if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
      const len = v.getUint16(i + 2);
      if ((m >= 0xc0 && m <= 0xc3) || (m >= 0xc5 && m <= 0xc7) || (m >= 0xc9 && m <= 0xcb) || (m >= 0xcd && m <= 0xcf)) return { w: v.getUint16(i + 7), h: v.getUint16(i + 5), t: 'jpeg' };
      i += 2 + len;
    }
  }
  return null;
}
async function measure(url, ms = 3500) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { signal: c.signal, redirect: 'follow', headers: { 'User-Agent': UA, Range: 'bytes=0-131071', Accept: 'image/avif,image/webp,image/png,image/jpeg,*/*' } });
    if (!r.ok && r.status !== 206) return null;
    const ct = r.headers.get('content-type') || ''; if (ct && !/^image\//.test(ct)) return null; if (/svg/.test(ct)) return null;
    const reader = r.body.getReader(); const parts = []; let got = 0;
    while (got < 131072) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; }
    try { reader.cancel(); } catch {}
    const buf = new Uint8Array(got); let o = 0; for (const p of parts) { buf.set(p.subarray(0, Math.min(p.length, got - o)), o); o += p.length; if (o >= got) break; }
    return imgSize(buf);
  } catch { return null; } finally { clearTimeout(t); }
}
/* a good cover: wide enough, landscape, not a banner */
const goodShape = s => s && s.w >= 600 && s.h >= 280 && s.w / s.h >= 1.2 && s.w / s.h <= 2.6;

async function serper(q) {
  const key = process.env.SERPER_API_KEY || (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get('SERPER_API_KEY') : ''); if (!key) return [];
  const j = await getJSON('https://google.serper.dev/images', { method: 'POST', headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q, gl: 'uk', hl: 'en', num: 20 }) });
  return ((j && j.images) || []).map(x => ({ url: x.imageUrl, w: +x.imageWidth || 0, h: +x.imageHeight || 0, title: x.title || '', page: x.link || '' }));
}
async function cse(q) {
  const key = process.env.GOOGLE_CSE_KEY, cx = process.env.GOOGLE_CSE_ID; if (!key || !cx) return [];
  const j = await getJSON('https://www.googleapis.com/customsearch/v1?' + new URLSearchParams({ key, cx, q, searchType: 'image', imgType: 'photo', imgSize: 'xlarge', num: '10', safe: 'active' }));
  return ((j && j.items) || []).map(x => ({ url: x.link, w: +(x.image && x.image.width) || 0, h: +(x.image && x.image.height) || 0, title: x.title || '', page: (x.image && x.image.contextLink) || '' }));
}
/* another company sharing the name: argosfragrances.com for Argos, travelodgehotels.asia for Travelodge */
const MARKET = /ebay\.|amazon\.|etsy\.|vinted\.|depop\.|aliexpress\.|temu\./i;
function lookalike(u, page, T, domain) {
  const stem = (domain || '').split('.')[0];
  for (const h of [host(u), host(page)]) {
    if (!h) continue; const labels = h.split('.');
    if (stem && labels.includes(stem)) continue;
    if (labels.some(l => T.some(w => w.length >= 4 && l.includes(w)))) return true;
  }
  return false;
}
/* short names (LV=, EE, O2) also match famous brands with the same letters: they need their sector in the picture's title, or their own site */
const SECQ = { retail: 'retailer', fmcg: 'food drink', finance: 'insurance finance', travel: 'hotel travel', health: 'health', tech: 'technology', auto: 'cars', charity: 'charity', b2b: 'company', media: 'media' };
const SECT = { retail: /shop|store|retail|fashion|cloth|shoe|home|online/, fmcg: /food|drink|snack|grocer|brand|product|recipe|box|meal/, finance: /insur|bank|financ|pension|invest|mortgage|loan|credit|saving|money|mutual|life|car insurance|home insurance/, travel: /hotel|travel|holiday|airline|flight|resort|room|cruise/, health: /health|pharma|medic|care|clinic|well/, tech: /tech|software|app|platform|cloud|data|digital/, auto: /car|motor|vehicle|auto|electric|ev/, charity: /charity|appeal|council|public|foundation|trust|fundrais/, b2b: /business|industrial|company|services|solutions/, media: /media|tv|film|music|stream|publish|radio/ };
const isShort = n => tokens(n).join('').length <= 3;
function scoreSearch(c, name, domain, sec) {
  if (!c.url || !/^https:\/\//.test(c.url)) return -1;
  if (STOCK.test(c.url + ' ' + c.page) || NOLOAD.test(c.url)) return -1; if (/\.(svg|gif|ico)(\?|$)/i.test(c.url)) return -1;
  if (!goodShape(c)) return -1;
  const text = norm(c.title + ' ' + decodeURIComponent(c.url.split('/').pop() || '')); if (BAD.test(text)) return -1;
  const T = tokens(name); const hit = T.filter(w => text.includes(w)).length;
  /* no website known: a host that carries the brand's own name (virginmoney.com for Virgin Money) is most likely its own site */
  const glued = T.join(''); const brandHost = !domain && glued.length >= 4 && [host(c.url), host(c.page)].some(h => h && h.split('.').some(l => l === glued || l.replace(/-/g, '') === glued));
  const own = (domain && (host(c.url).endsWith(domain) || host(c.page).endsWith(domain))) || brandHost;
  let s = (own ? 40 : 0) + (T.length ? Math.round(30 * hit / T.length) : 0); if (!hit && !own) s -= 20;
  if (!own && domain && lookalike(c.url, c.page, T, domain)) return -1;
  if (!own && isShort(name) && !(SECT[sec] || SECT.b2b).test(text)) return -1;
  if (MARKET.test(host(c.url) + ' ' + host(c.page))) s -= 30;
  const r = c.w / c.h; s += r >= 1.4 && r <= 2 ? 20 : 8; s += Math.min(15, Math.round(c.w / 160)); return s;
}

/* the brand's own share pictures, read from its home page */
async function sitePictures(d) {
  const base = safeUrl('https://' + d); if (!base) return [];
  const r = await fetchText(base.href, 4500, 500000); if (!r) return [];
  const page = r.url || base.href; const out = [];
  const abs = u => { try { const x = new URL(u.replace(/&amp;/g, '&'), page); return /^https:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
  for (const tag of r.html.match(/<meta\b[^>]*>/gi) || []) {
    const k = (tag.match(/(?:property|name)\s*=\s*["']([^"']+)/i) || [])[1] || ''; const v = (tag.match(/content\s*=\s*["']([^"']+)/i) || [])[1] || '';
    if (/^(og:image(:secure_url|:url)?|twitter:image(:src)?)$/i.test(k) && v) { const u = abs(v); if (u && !out.includes(u)) out.push(u); }
  }
  const ln = r.html.match(/<link[^>]+rel=["']image_src["'][^>]*href=["']([^"']+)/i); if (ln) { const u = abs(ln[1]); if (u && !out.includes(u)) out.push(u); }
  return out.filter(u => !BAD.test(norm(decodeURIComponent(u.split('/').pop() || ''))) && !/\.(svg|ico)(\?|$)/i.test(u)).slice(0, 4);
}

export default async (req) => {
  const url = new URL(req.url);
  const name = String(url.searchParams.get('n') || '').trim().slice(0, 80);
  const d = String(url.searchParams.get('d') || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
  const sec = String(url.searchParams.get('s') || '');
  if (!name && !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) return new Response('', { status: 400 });
  const ip = req.headers.get('x-nf-client-connection-ip') || 'x';
  if (await limited('cover:' + ip, 1500, 3600)) return new Response('', { status: 429 });
  const brand = name || d.split('.')[0];
  const send0 = u => new Response('', { status: 302, headers: { location: '/.netlify/images?url=' + encodeURIComponent(u) + '&w=720&h=405&fit=cover&position=center&q=78', 'cache-control': 'public, max-age=604800' } });
  /* every answer is kept for two weeks (misses for a day), so each brand is only worked out once for everyone */
  let st = null; try { st = await store(); } catch {}
  const ck = 'cov5:' + (norm(brand) + '|' + d + '|' + sec).slice(0, 140);
  const send = async u => { if (st) { try { await st.set(ck, { u, ts: Date.now() }); } catch {} } return send0(u); };
  const none = async () => { if (st) { try { await st.set(ck, { u: '', ts: Date.now() }); } catch {} } return new Response('', { status: 404, headers: { 'cache-control': 'public, max-age=21600' } }); };
  if (st && url.searchParams.get('dbg') !== '1') { try { const h = await st.get(ck); if (h && Date.now() - h.ts < (h.u ? 14 : 1) * 864e5) return h.u ? send0(h.u) : new Response('', { status: 404, headers: { 'cache-control': 'public, max-age=21600' } }); } catch {} }

  /* 0. the brand's own share image, when we know its website */
  let P0 = null;
  if (/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d) && url.searchParams.get('dbg') !== '1') {
    try { P0 = await sitePictures(d); const S0 = await Promise.all(P0.slice(0, 2).map(async u => ({ u, sz: await measure(u, 2500) })));
      const ok0 = S0.find(x => goodShape(x.sz)); if (ok0) return send(ok0.u); } catch {}
  }
  /* 1. Google Images, if a key is set */
  const dbg = url.searchParams.get('dbg') === '1'; const log = { serperKey: !!process.env.SERPER_API_KEY, cseKey: !!(process.env.GOOGLE_CSE_KEY && process.env.GOOGLE_CSE_ID), similarNames: dbg ? Object.keys(process.env).filter(k => /serp|google|cse/i.test(k)).map(k => JSON.stringify(k)) : undefined, viaNetlifyEnv: dbg && typeof Netlify !== 'undefined' && Netlify.env ? !!Netlify.env.get('SERPER_API_KEY') : undefined };
  const q = isShort(brand) ? brand + ' ' + (SECQ[sec] || 'company') + ' uk' : brand + ' ' + (HINT[sec] || 'brand');
  const ownP = /^[a-z0-9.-]+\.[a-z]{2,}$/.test(d) ? serper('site:' + d + ' ' + brand).catch(() => []) : Promise.resolve([]);
  let C = await serper(q); log.serper = C.length; if (!C.length) { C = await cse(q); log.cse = C.length; }
  let best = C.map(c => ({ c, s: scoreSearch(c, brand, d, sec) })).filter(x => x.s >= 25).sort((a, b) => b.s - a.s).slice(0, 5);
  /* nothing from the brand itself: look at pictures from its own site too, big landscape ones only */
  const isOwn = c => d && (host(c.url).endsWith(d) || host(c.page).endsWith(d));
  if (C.length && /^[a-z0-9.-]+\.[a-z]{2,}$/.test(d) && !best.some(b => isOwn(b.c))) {
    const O = (await ownP).filter(c => c.w >= 1000 && isOwn(c)); log.own = O.length;
    best = best.concat(O.map(c => ({ c, s: scoreSearch(c, brand, d, sec) })).filter(x => x.s >= 60)).sort((a, b) => b.s - a.s).slice(0, 5);
  }
  log.ranked = best.map(b => ({ s: b.s, url: b.c.url.slice(0, 120), w: b.c.w, h: b.c.h, t: dbg ? b.c.title.slice(0, 60) : undefined }));
  /* many picture hosts refuse to be measured; then trust the size Google reports */
  const sizes = await Promise.all(best.map(b => measure(b.c.url)));
  for (let i = 0; i < best.length; i++) { const sz = sizes[i]; if (goodShape(sz) || (!sz && goodShape(best[i].c))) { if (dbg) return Response.json({ ...log, pick: best[i].c.url, measured: sz }); return send(best[i].c.url); } }

  /* 2. the brand's own marketing picture */
  if (/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) {
    const P = P0 || await sitePictures(d);
    const sized = await Promise.all(P.map(async u => ({ u, sz: await measure(u) })));
    /* a share image (og:image) is made to be shown as a wide card, so trust it even when its host will not let us measure it */
    const ok = sized.filter(x => goodShape(x.sz)).sort((a, b) => b.sz.w - a.sz.w)[0] || sized.find(x => !x.sz);
    log.site = sized.map(x => ({ u: x.u.slice(0, 120), sz: x.sz }));
    if (ok) { if (dbg) return Response.json({ ...log, pick: ok.u }); return send(ok.u); }
  }
  if (dbg) return Response.json({ ...log, pick: null });
  console.log('cover miss', JSON.stringify({ brand, d, sec, serper: log.serper, cse: log.cse, ranked: (log.ranked || []).length, site: (log.site || []).length }));
  return none();
};
export const config = { path: '/api/cover' };
