// A crisp logo for a brand: the largest icon its own site publishes (apple-touch-icon, sized icons, the web app manifest),
// resized through Netlify's image CDN. Falls back to Google's 256px favicon.
// GET /api/logo?d=brand.co.uk  ->  302 to the picture, cached for a week.
import { safeUrl, fetchText, limited } from './_lib.mjs';

const abs = (u, base) => { try { const x = new URL(u.replace(/&amp;/g, '&'), base); return /^https:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const attr = (tag, k) => { const m = tag.match(new RegExp('\\b' + k + '\\s*=\\s*["\']([^"\']+)', 'i')); return m ? m[1] : ''; };

export default async (req) => {
  const url = new URL(req.url);
  const d = String(url.searchParams.get('d') || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) return new Response('', { status: 400 });
  const ip = req.headers.get('x-nf-client-connection-ip') || 'x';
  const fallback = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(d) + '&sz=256';
  const go = (u, long) => new Response('', { status: 302, headers: { location: u, 'cache-control': 'public, max-age=' + (long ? 604800 : 86400) } });
  if (await limited('logo:' + ip, 1500, 3600)) return go(fallback, false);
  const base = safeUrl('https://' + d); if (!base) return go(fallback, false);
  const r = await fetchText(base.href, 4500, 400000); if (!r) return go(fallback, false);
  const page = r.url || base.href; const C = [];
  for (const tag of r.html.match(/<link\b[^>]*>/gi) || []) {
    const rel = attr(tag, 'rel').toLowerCase(); const href = attr(tag, 'href'); if (!href) continue;
    if (!/icon|apple-touch/.test(rel) || /mask-icon/.test(rel)) continue;
    const sz = attr(tag, 'sizes'); const n = sz && /(\d+)x(\d+)/.test(sz) ? +sz.match(/(\d+)x/)[1] : (/apple-touch/.test(rel) ? 180 : /\.svg(\?|$)/i.test(href) ? 512 : 32);
    const u = abs(href, page); if (u) C.push({ u, n: /\.ico(\?|$)/i.test(u) ? Math.min(n, 48) : n });
  }
  const mt = r.html.match(/<meta[^>]+name=["']msapplication-TileImage["'][^>]*content=["']([^"']+)/i); if (mt) { const u = abs(mt[1], page); if (u) C.push({ u, n: 144 }); }
  const best = C.filter(c => c.n >= 96).sort((a, b) => b.n - a.n)[0];
  if (!best) return go(fallback, true);
  if (/\.svg(\?|$)/i.test(best.u)) return go(best.u, true);
  return go('/.netlify/images?url=' + encodeURIComponent(best.u) + '&w=160&h=160&fit=contain&q=82', true);
};
export const config = { path: '/api/logo' };
