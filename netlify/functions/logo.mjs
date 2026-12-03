// A crisp logo for a brand, best first:
//   1. the largest icon its own site publishes (apple-touch-icon, sized icons, tile image), 96px or bigger
//   2. Google Images for "<brand> logo" when SERPER_API_KEY is set (Wikipedia's logo renders are often the cleanest)
//   3. Google's favicon service
// GET /api/logo?d=brand.co.uk&n=Brand%20Name  ->  302 to the picture, resized through Netlify's image CDN, cached for a week.
import { safeUrl, fetchText, limited, store } from './_lib.mjs';
import { createHash } from 'node:crypto';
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

/* the size of a picture at a link, reading only its first bytes */
async function sizeOf(u, ms = 3000) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(u, { signal: c.signal, redirect: 'follow', headers: { 'User-Agent': 'ScopeAndLensPortal/1.0', Range: 'bytes=0-65535' } });
    if (!r.ok && r.status !== 206) return null; const ct = r.headers.get('content-type') || ''; if (ct && !/^image\//.test(ct)) return null;
    const b = new Uint8Array(await r.arrayBuffer()); const z = imgSize(b.subarray(0, 65536)); return z ? { ...z, url: r.url || u } : null; } catch { return null; } finally { clearTimeout(t); }
}
/* Wikidata: the official logo of a well-known organisation, only when its official website matches */
async function wikidataLogo(name, d) {
  try {
    const get = async u => { const c = new AbortController(); const t = setTimeout(() => c.abort(), 3500); try { const r = await fetch(u, { signal: c.signal, headers: { 'User-Agent': 'ScopeAndLensPortal/1.0 (https://www.scopeandlens.com)' } }); return r.ok ? r.json() : null; } finally { clearTimeout(t); } };
    const S = await get('https://www.wikidata.org/w/api.php?' + new URLSearchParams({ action: 'wbsearchentities', search: name, language: 'en', type: 'item', limit: '6', format: 'json' }));
    const ids = ((S && S.search) || []).map(x => x.id).slice(0, 6); if (!ids.length) return null;
    const E = await get('https://www.wikidata.org/w/api.php?' + new URLSearchParams({ action: 'wbgetentities', ids: ids.join('|'), props: 'claims', format: 'json' }));
    const root = d.split('.').slice(-3).join('.');
    for (const id of ids) { const cl = ((E && E.entities && E.entities[id]) || {}).claims || {};
      const sites = (cl.P856 || []).map(x => { try { return new URL(x.mainsnak.datavalue.value).hostname.replace(/^www\./, ''); } catch { return ''; } });
      const base = d.replace(/\.(co\.uk|com|co|org\.uk|org|net|uk|io)$/, '');
      if (!sites.some(h => h && (h === d || h.endsWith('.' + d) || d.endsWith('.' + h) || h.replace(/\.(co\.uk|com|co|org\.uk|org|net|uk|io)$/, '') === base))) continue;
      const f = (((cl.P154 || [])[0] || {}).mainsnak || {}).datavalue; if (!f || !f.value) continue;
      const file = String(f.value).replace(/ /g, '_'); const h = createHash('md5').update(file).digest('hex');
      const enc = encodeURIComponent(file);
      return /\.svg$/i.test(file) ? 'https://upload.wikimedia.org/wikipedia/commons/thumb/' + h[0] + '/' + h.slice(0, 2) + '/' + enc + '/500px-' + enc + '.png'
        : 'https://upload.wikimedia.org/wikipedia/commons/' + h[0] + '/' + h.slice(0, 2) + '/' + enc;
    }
  } catch {}
  return null;
}


const abs = (u, base) => { try { const x = new URL(u.replace(/&amp;/g, '&'), base); return /^https:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const attr = (tag, k) => { const m = tag.match(new RegExp('\\b' + k + '\\s*=\\s*["\']([^"\']+)', 'i')); return m ? m[1] : ''; };
const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['the', 'and', 'of', 'ltd', 'limited', 'plc', 'group', 'uk', 'co', 'company', 'inc', 'llc', 'holdings']);
const NOLOAD = /lookaside\.|fbsbx|fbcdn|instagram|cdninstagram|facebook\.com|tiktok|pinimg|pinterest|twimg|wikia|nocookie|licdn|splash|startup|launch-?screen|apple-touch-startup/i;
const STOCK = /shutterstock|alamy|gettyimages|istockphoto|dreamstime|123rf|depositphotos|adobestock|stock\.adobe|vecteezy|freepik|seeklogo|brandslogos|logowik|worldvectorlogo|1000logos|logos-world|pngwing|pngtree|kindpng|pngitem|cleanpng|stickpng|pngegg/i;

async function serperLogo(name, d) {
  const key = process.env.SERPER_API_KEY || (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get('SERPER_API_KEY') : ''); if (!key || !name) return null;
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 4500);
  try {
    const r = await fetch('https://google.serper.dev/images', { method: 'POST', signal: c.signal, headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q: name + ' logo', gl: 'uk', hl: 'en', num: 20 }) });
    if (!r.ok) return null; const j = await r.json();
    const T = norm(name).split(' ').filter(w => w.length > 1 && !STOP.has(w));
    const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
    const C = (j.images || []).map(x => {
      const u = x.imageUrl || ''; const w = +x.imageWidth || 0, h = +x.imageHeight || 0; const text = norm((x.title || '') + ' ' + decodeURIComponent(u.split('/').pop() || ''));
      if (!/^https:\/\//.test(u) || NOLOAD.test(u) || STOCK.test(u + ' ' + (x.link || '')) || /\.(svg|ico)(\?|$)/i.test(u)) return null;
      if (w < 120 || h < 60) return null; const r2 = w / h; if (r2 < 0.5 || r2 > 4.5) return null;
      const hit = T.filter(t => text.includes(t)).length; if (T.length && !hit) return null;
      if (/\b(before|after|evolution|history|redesign|vs|versus|comparison|old|timeline)\b/.test(text) || /underconsideration\.com|logo-?history|famouslogos/i.test(u + ' ' + (x.link || ''))) return null;
      const stem = (d || '').split('.')[0]; if (!(d && (host(u).endsWith(d) || host(x.link || '').endsWith(d)))) { for (const hh of [host(u), host(x.link || '')]) { const L = hh.split('.'); if (hh && !(stem && L.includes(stem)) && L.some(l => T.some(w => w.length >= 4 && l.includes(w)))) return null; } }
      let s = Math.round(30 * hit / Math.max(1, T.length));
      if (/logo/.test(text)) s += 20; if (d && (host(u).endsWith(d) || host(x.link || '').endsWith(d))) s += 25;
      if (/upload\.wikimedia\.org/.test(u)) s += 18; if (/\.png(\?|$)/i.test(u)) s += 6;
      if (r2 >= 0.8 && r2 <= 1.6) s += 10; s += Math.min(8, Math.round(w / 100));
      return { u, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s);
    return C.filter(x => x.s >= 40).slice(0, 4).map(x => x.u);
  } catch { return null; } finally { clearTimeout(t); }
}

export default async (req) => {
  const url = new URL(req.url);
  const d = String(url.searchParams.get('d') || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
  const name = String(url.searchParams.get('n') || '').trim().slice(0, 80);
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) {
    /* no website: a name alone, looked up in Google Images (used for agencies in the directory) */
    if (name.length < 2) return new Response('', { status: 400 });
    const ip0 = req.headers.get('x-nf-client-connection-ip') || 'x'; let st0 = null; try { st0 = await store(); } catch {}
    const ck0 = 'logon1:' + createHash('sha1').update(name.toLowerCase()).digest('hex').slice(0, 14);
    const cdn0 = u => '/.netlify/images?url=' + encodeURIComponent(u) + '&w=192&h=192&fit=contain&q=85';
    if (st0) { try { const h = await st0.get(ck0); if (h && Date.now() - h.ts < 14 * 864e5) return h.u ? new Response('', { status: 302, headers: { location: h.u, 'cache-control': 'public, max-age=604800' } }) : new Response('', { status: 404, headers: { 'cache-control': 'public, max-age=86400' } }); } catch {} }
    if (await limited('logo:' + ip0, 1500, 3600)) return new Response('', { status: 429 });
    const G = (await serperLogo(name, '')) || []; let u = '';
    if (G.length) { const Z = await Promise.all(G.map(x => sizeOf(x))); const i = Z.findIndex(z => z && z.w >= 96); if (i > -1) u = cdn0(Z[i].url || G[i]); }
    if (st0) { try { await st0.set(ck0, { u, ts: Date.now() }); } catch {} }
    return u ? new Response('', { status: 302, headers: { location: u, 'cache-control': 'public, max-age=604800' } }) : new Response('', { status: 404, headers: { 'cache-control': 'public, max-age=86400' } });
  }
  const dbg = url.searchParams.get('dbg') === '1';
  const ip = req.headers.get('x-nf-client-connection-ip') || 'x';
  const fallback = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(d) + '&sz=256';
  const go0 = (u, long, via) => dbg ? Response.json({ via, u }) : new Response('', { status: 302, headers: { location: u, 'cache-control': 'public, max-age=' + (long ? 604800 : 86400) } });
  /* every answer is kept for two weeks, so each brand is only worked out once for everyone */
  let st = null; try { st = await store(); } catch {}
  const ck = 'logo3:' + d + ':' + createHash('sha1').update(name.toLowerCase()).digest('hex').slice(0, 10);
  const go = async (u, long, via) => { if (st && via !== 'limited') { try { await st.set(ck, { u, long: !!long, via, ts: Date.now() }); } catch {} } return go0(u, long, via); };
  if (st && !dbg) { try { const h = await st.get(ck); if (h && h.u && Date.now() - h.ts < (h.via === 'favicon' ? 2 : 14) * 864e5) return go0(h.u, h.long, h.via); } catch {} }
  const cdn = u => '/.netlify/images?url=' + encodeURIComponent(u) + '&w=192&h=192&fit=contain&q=85';
  if (await limited('logo:' + ip, 1500, 3600)) return go(fallback, false, 'limited');

  /* 1. the site's own big icon */
  const base = safeUrl('https://' + d); const r = base ? await fetchText(base.href, 4500, 400000) : null;
  if (r) {
    const page = r.url || base.href; const C = [];
    for (const tag of r.html.match(/<link\b[^>]*>/gi) || []) {
      const rel = attr(tag, 'rel').toLowerCase(); const href = attr(tag, 'href'); if (!href) continue;
      if (!/icon|apple-touch/.test(rel) || /mask-icon|startup/.test(rel) || NOLOAD.test(href) || attr(tag, 'media')) continue;
      const sz = attr(tag, 'sizes'); const n = sz && /(\d+)x(\d+)/.test(sz) ? +sz.match(/(\d+)x/)[1] : (/apple-touch/.test(rel) ? 180 : /\.svg(\?|$)/i.test(href) ? 512 : 32);
      const u = abs(href, page); if (u) C.push({ u, n: /\.ico(\?|$)/i.test(u) ? Math.min(n, 48) : n });
    }
    const mt = r.html.match(/<meta[^>]+name=["']msapplication-TileImage["'][^>]*content=["']([^"']+)/i); if (mt) { const u = abs(mt[1], page); if (u) C.push({ u, n: 144 }); }
    const best = C.filter(c => c.n >= 96).sort((a, b) => b.n - a.n)[0];
    /* only an icon that actually loads */
    for (const b of C.filter(c => c.n >= 96).sort((a, b) => b.n - a.n).slice(0, 3)) { if (/\.svg(\?|$)/i.test(b.u)) return go(b.u, true, 'site-svg'); const z = await sizeOf(b.u); if (z && z.w >= 96) return go(cdn(z.url || b.u), true, 'site'); }
    /* the web app manifest often lists 192px and 512px icons that the page itself never links */
    const mf = (r.html.match(/<link\b[^>]*rel=["'][^"']*manifest[^"']*["'][^>]*>/i) || [])[0];
    const mhref = mf ? abs(attr(mf, 'href'), page) : '';
    if (mhref) { try { const c = new AbortController(); const t = setTimeout(() => c.abort(), 3500); const mr = await fetch(mhref, { signal: c.signal, headers: { 'User-Agent': 'ScopeAndLensPortal/1.0' } }); clearTimeout(t);
      if (mr.ok) { const j = await mr.json(); const ic = (j.icons || []).map(x => ({ u: abs(String(x.src || ''), mhref), n: Math.max(...String(x.sizes || '0x0').split(/\s+/).map(z => +z.split('x')[0] || 0)), mask: /maskable/.test(x.purpose || '') })).filter(x => x.u && x.n >= 96 && !/\.svg(\?|$)/i.test(x.u)).sort((a, b) => (a.mask - b.mask) || (b.n - a.n))[0];
        if (ic) return go(cdn(ic.u), true, 'manifest'); } } catch {} }
  }
  /* the usual place for a big icon, even when nothing links to it */
  for (const path of ['/apple-touch-icon.png', '/apple-touch-icon-precomposed.png']) {
    try { const c = new AbortController(); const t = setTimeout(() => c.abort(), 3000); const u = 'https://' + d + path;
      const ar = await fetch(u, { signal: c.signal, redirect: 'follow', headers: { 'User-Agent': 'ScopeAndLensPortal/1.0', Range: 'bytes=0-1023' } }); clearTimeout(t);
      const ct = ar.headers.get('content-type') || ''; if ((ar.ok || ar.status === 206) && /^image\/(png|jpe?g|webp)/.test(ct)) { const z = await sizeOf(ar.url || u); if (z && z.w >= 96) return go(cdn(z.url), true, 'touch-icon'); } } catch {}
  }
  /* Wikidata's official logo, matched on the brand's website */
  const wd = await wikidataLogo(name || d.split('.')[0], d); if (wd) return go(cdn(wd), true, 'wikidata');
  /* 2. Google Images */
  const G = (await serperLogo(name || d.split('.')[0], d)) || []; if (G.length) { const Z = await Promise.all(G.map(u => sizeOf(u))); const i = Z.findIndex(z => z && z.w >= 96); if (i > -1) return go(cdn(Z[i].url || G[i]), true, 'google'); }
  /* 3. favicon */
  return go(fallback, true, 'favicon');
};
export const config = { path: '/api/logo' };
