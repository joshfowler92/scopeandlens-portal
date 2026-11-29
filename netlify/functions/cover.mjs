// A cover picture for a brand card, found by image search and resized for phones.
// GET /api/cover?n=Brand%20Name&d=brand.co.uk&s=retail&sub=Bakery
//   -> 302 to a 720px picture through Netlify's image CDN, or 404 when nothing good turns up
//      (the card then shows its own sector artwork).
// Search order: Google Images through Serper (SERPER_API_KEY), Google Custom Search
// (GOOGLE_CSE_KEY + GOOGLE_CSE_ID), then Wikimedia Commons, which needs no key and is freely licensed.
import { limited } from './_lib.mjs';

const UA = 'ScopeAndLensPortal/1.0 (+https://www.scopeandlens.com)';
const BAD = /\b(logo|logos|logotype|icon|favicon|sprite|wordmark|placeholder|avatar|map|locator|flag|coat[ _-]?of[ _-]?arms|signature|qr|chart|graph|diagram|infographic|screenshot|vector|clipart|clip-art|cartoon|seal|emblem|badge)\b/i;
const STOCK = /shutterstock|alamy|gettyimages|istockphoto|dreamstime|123rf|depositphotos|adobestock|stock\.adobe|bigstock|pond5|vecteezy|freepik|canstockphoto/i;
const HINT = { retail: 'store', fmcg: 'products', finance: 'office', travel: 'hotel', health: 'clinic', tech: 'office', auto: 'car', charity: 'charity', b2b: 'headquarters', media: 'studio' };

const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['the', 'and', 'of', 'ltd', 'limited', 'plc', 'group', 'uk', 'co', 'company', 'inc', 'llc', 'holdings', 'international']);
const tokens = n => norm(n).split(' ').filter(w => w.length > 1 && !STOP.has(w));
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

async function getJSON(url, opts = {}, ms = 4500) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { ...opts, signal: c.signal, headers: { 'User-Agent': UA, ...(opts.headers || {}) } }); return r.ok ? await r.json() : null; }
  catch { return null; } finally { clearTimeout(t); }
}

async function serper(q) {
  const key = process.env.SERPER_API_KEY; if (!key) return [];
  const j = await getJSON('https://google.serper.dev/images', { method: 'POST', headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q, gl: 'uk', hl: 'en', num: 20 }) });
  return ((j && j.images) || []).map(x => ({ url: x.imageUrl, w: +x.imageWidth || 0, h: +x.imageHeight || 0, title: x.title || '', page: x.link || '', src: 'google' }));
}
async function cse(q) {
  const key = process.env.GOOGLE_CSE_KEY, cx = process.env.GOOGLE_CSE_ID; if (!key || !cx) return [];
  const j = await getJSON('https://www.googleapis.com/customsearch/v1?' + new URLSearchParams({ key, cx, q, searchType: 'image', imgType: 'photo', imgSize: 'xlarge', num: '10', safe: 'active' }));
  return ((j && j.items) || []).map(x => ({ url: x.link, w: +(x.image && x.image.width) || 0, h: +(x.image && x.image.height) || 0, title: x.title || '', page: (x.image && x.image.contextLink) || '', src: 'google' }));
}
async function commons(q) {
  const j = await getJSON('https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrlimit: '24', gsrsearch: q + ' filetype:bitmap', prop: 'imageinfo', iiprop: 'url|size|mime', iiurlwidth: '1200' }));
  const P = (j && j.query && j.query.pages) ? Object.values(j.query.pages) : [];
  return P.map(p => { const i = (p.imageinfo || [])[0] || {}; return { url: i.thumburl || i.url, w: +i.width || 0, h: +i.height || 0, title: String(p.title || '').replace(/^File:/, ''), page: '', mime: i.mime || '', src: 'commons' }; });
}

function score(c, name, domain) {
  if (!c.url || !/^https:\/\//.test(c.url)) return -1;
  const where = (c.url + ' ' + c.page).toLowerCase(); if (STOCK.test(where)) return -1;
  if (c.mime && !/jpe?g|png|webp/.test(c.mime)) return -1;
  if (/\.(svg|gif|ico)(\?|$)/i.test(c.url)) return -1;
  if (c.w && c.w < 600) return -1; if (c.h && c.h < 300) return -1;
  const text = norm(c.title + ' ' + decodeURIComponent(c.url.split('/').pop() || ''));
  if (BAD.test(text)) return -1;
  const T = tokens(name); const hit = T.filter(w => text.includes(w)).length;
  const own = domain && (host(c.url).endsWith(domain) || host(c.page).endsWith(domain));
  let s = 0;
  if (own) s += 40;
  if (T.length) s += Math.round(30 * hit / T.length);
  if (c.src === 'commons' && hit < Math.min(T.length, 2) && !own) return -1;   // commons must name the brand
  if (c.src === 'google' && !hit && !own) s -= 15;
  const r = c.w && c.h ? c.w / c.h : 1.5;
  if (r >= 1.3 && r <= 2.1) s += 20; else if (r >= 1.1 && r < 1.3) s += 8; else if (r < 0.95) s -= 25; else if (r > 2.6) s -= 10;
  s += Math.min(15, Math.round((c.w || 800) / 160));
  return s;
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

  let C = [];
  const gq = brand + ' ' + (HINT[sec] || 'brand');
  C = C.concat(await serper(gq));
  if (!C.length) C = C.concat(await cse(gq));
  C = C.concat(await commons('"' + brand + '"'));

  const best = C.map(c => ({ c, s: score(c, brand, d) })).filter(x => x.s >= 30).sort((a, b) => b.s - a.s)[0];
  if (!best) return new Response('', { status: 404, headers: { 'cache-control': 'public, max-age=86400' } });
  const small = '/.netlify/images?url=' + encodeURIComponent(best.c.url) + '&w=720&h=405&fit=cover&q=74';
  return new Response('', { status: 302, headers: { location: small, 'cache-control': 'public, max-age=604800' } });
};
export const config = { path: '/api/cover' };
