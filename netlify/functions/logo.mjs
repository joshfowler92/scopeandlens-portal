// A crisp logo for a brand, best first:
//   1. the largest icon its own site publishes (apple-touch-icon, sized icons, tile image), 96px or bigger
//   2. Google Images for "<brand> logo" when SERPER_API_KEY is set (Wikipedia's logo renders are often the cleanest)
//   3. Google's favicon service
// GET /api/logo?d=brand.co.uk&n=Brand%20Name  ->  302 to the picture, resized through Netlify's image CDN, cached for a week.
import { safeUrl, fetchText, limited } from './_lib.mjs';

const abs = (u, base) => { try { const x = new URL(u.replace(/&amp;/g, '&'), base); return /^https:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const attr = (tag, k) => { const m = tag.match(new RegExp('\\b' + k + '\\s*=\\s*["\']([^"\']+)', 'i')); return m ? m[1] : ''; };
const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['the', 'and', 'of', 'ltd', 'limited', 'plc', 'group', 'uk', 'co', 'company', 'inc', 'llc', 'holdings']);
const STOCK = /shutterstock|alamy|gettyimages|istockphoto|dreamstime|123rf|depositphotos|adobestock|stock\.adobe|vecteezy|freepik|seeklogo|brandslogos|logowik|worldvectorlogo|1000logos|logos-world|pngwing|pngtree|kindpng|pngitem|cleanpng|stickpng|pngegg/i;

async function serperLogo(name, d) {
  const key = process.env.SERPER_API_KEY; if (!key || !name) return null;
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 4500);
  try {
    const r = await fetch('https://google.serper.dev/images', { method: 'POST', signal: c.signal, headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q: name + ' logo', gl: 'uk', hl: 'en', num: 20 }) });
    if (!r.ok) return null; const j = await r.json();
    const T = norm(name).split(' ').filter(w => w.length > 1 && !STOP.has(w));
    const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
    const C = (j.images || []).map(x => {
      const u = x.imageUrl || ''; const w = +x.imageWidth || 0, h = +x.imageHeight || 0; const text = norm((x.title || '') + ' ' + decodeURIComponent(u.split('/').pop() || ''));
      if (!/^https:\/\//.test(u) || STOCK.test(u + ' ' + (x.link || '')) || /\.(svg|ico)(\?|$)/i.test(u)) return null;
      if (w < 120 || h < 60) return null; const r2 = w / h; if (r2 < 0.5 || r2 > 4.5) return null;
      const hit = T.filter(t => text.includes(t)).length; if (T.length && !hit) return null;
      let s = Math.round(30 * hit / Math.max(1, T.length));
      if (/logo/.test(text)) s += 20; if (d && (host(u).endsWith(d) || host(x.link || '').endsWith(d))) s += 25;
      if (/upload\.wikimedia\.org/.test(u)) s += 18; if (/\.png(\?|$)/i.test(u)) s += 6;
      if (r2 >= 0.8 && r2 <= 1.6) s += 10; s += Math.min(8, Math.round(w / 100));
      return { u, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s);
    return C[0] && C[0].s >= 40 ? C[0].u : null;
  } catch { return null; } finally { clearTimeout(t); }
}

export default async (req) => {
  const url = new URL(req.url);
  const d = String(url.searchParams.get('d') || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
  const name = String(url.searchParams.get('n') || '').trim().slice(0, 80);
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) return new Response('', { status: 400 });
  const dbg = url.searchParams.get('dbg') === '1';
  const ip = req.headers.get('x-nf-client-connection-ip') || 'x';
  const fallback = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(d) + '&sz=256';
  const go = (u, long, via) => dbg ? Response.json({ via, u }) : new Response('', { status: 302, headers: { location: u, 'cache-control': 'public, max-age=' + (long ? 604800 : 86400) } });
  const cdn = u => '/.netlify/images?url=' + encodeURIComponent(u) + '&w=192&h=192&fit=contain&q=85';
  if (await limited('logo:' + ip, 1500, 3600)) return go(fallback, false, 'limited');

  /* 1. the site's own big icon */
  const base = safeUrl('https://' + d); const r = base ? await fetchText(base.href, 4500, 400000) : null;
  if (r) {
    const page = r.url || base.href; const C = [];
    for (const tag of r.html.match(/<link\b[^>]*>/gi) || []) {
      const rel = attr(tag, 'rel').toLowerCase(); const href = attr(tag, 'href'); if (!href) continue;
      if (!/icon|apple-touch/.test(rel) || /mask-icon/.test(rel)) continue;
      const sz = attr(tag, 'sizes'); const n = sz && /(\d+)x(\d+)/.test(sz) ? +sz.match(/(\d+)x/)[1] : (/apple-touch/.test(rel) ? 180 : /\.svg(\?|$)/i.test(href) ? 512 : 32);
      const u = abs(href, page); if (u) C.push({ u, n: /\.ico(\?|$)/i.test(u) ? Math.min(n, 48) : n });
    }
    const mt = r.html.match(/<meta[^>]+name=["']msapplication-TileImage["'][^>]*content=["']([^"']+)/i); if (mt) { const u = abs(mt[1], page); if (u) C.push({ u, n: 144 }); }
    const best = C.filter(c => c.n >= 96).sort((a, b) => b.n - a.n)[0];
    if (best) return /\.svg(\?|$)/i.test(best.u) ? go(best.u, true, 'site-svg') : go(cdn(best.u), true, 'site');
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
      const ct = ar.headers.get('content-type') || ''; if ((ar.ok || ar.status === 206) && /^image\/(png|jpe?g|webp)/.test(ct)) return go(cdn(ar.url || u), true, 'touch-icon'); } catch {}
  }
  /* 2. Google Images */
  const g = await serperLogo(name || d.split('.')[0], d); if (g) return go(cdn(g), true, 'google');
  /* 3. favicon */
  return go(fallback, true, 'favicon');
};
export const config = { path: '/api/logo' };
