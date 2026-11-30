// The best picture for each event, so event tiles look like the event. Cached for two weeks (misses for a day).
// GET /api/og?urls=https://a|https://b&names=Event A|Event B
// 1. the picture the event shares when you post its link (og:image), unless it is a logo
// 2. otherwise Google Images through Serper, preferring pictures from the event's own site, landscape and large
import { json, bad, needUser, store, safeUrl, fetchText } from './_lib.mjs';
const pick = (h) => { const m = h.match(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*>/i); if (!m) return ''; const c = m[0].match(/content=["']([^"']+)["']/i); return c ? c[1] : ''; };
const LOGO = /logo|icon|favicon|sprite|placeholder|default|avatar|badge/i;
const STOCK = /shutterstock|alamy|gettyimages|istockphoto|dreamstime|123rf|depositphotos|adobestock|freepik|vecteezy/i;
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const norm = s => String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const cdn = u => '/.netlify/images?url=' + encodeURIComponent(u) + '&w=640&h=360&fit=cover&q=78';
async function serper(name, site) {
  const key = process.env.SERPER_API_KEY || (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get('SERPER_API_KEY') : ''); if (!key || !name) return '';
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 5000);
  try {
    const r = await fetch('https://google.serper.dev/images', { method: 'POST', signal: c.signal, headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q: name + ' event', gl: 'uk', hl: 'en', num: 20 }) });
    if (!r.ok) return ''; const j = await r.json(); const T = norm(name).split(' ').filter(w => w.length > 2 && !['the', 'and', 'event', 'summit', 'show', 'live'].includes(w));
    const C = (j.images || []).map(x => { const u = x.imageUrl || ''; const w = +x.imageWidth || 0, h = +x.imageHeight || 0; const text = norm((x.title || '') + ' ' + decodeURIComponent(u.split('/').pop() || ''));
      if (!/^https:\/\//.test(u) || STOCK.test(u + ' ' + (x.link || '')) || LOGO.test(text) || /\.(svg|gif|ico)(\?|$)/i.test(u)) return null;
      if (w < 600 || h < 300 || w / h < 1.2 || w / h > 2.6) return null;
      const own = site && (host(u).endsWith(site) || host(x.link || '').endsWith(site)); const hit = T.filter(t => text.includes(t)).length; if (!own && T.length && hit < Math.min(2, T.length)) return null;
      return { u, s: (own ? 40 : 0) + Math.round(30 * hit / Math.max(1, T.length)) + Math.min(15, Math.round(w / 160)) };
    }).filter(Boolean).sort((a, b) => b.s - a.s);
    return C[0] ? C[0].u : '';
  } catch { return ''; } finally { clearTimeout(t); }
}
export default async (req) => {
  if (!(await needUser(req))) return bad('Sign in first', 401);
  const sp = new URL(req.url).searchParams;
  const urls = (sp.get('urls') || '').split('|').map(s => s.trim()).slice(0, 12); const names = (sp.get('names') || '').split('|').map(s => s.trim());
  const s = await store(); const images = {};
  await Promise.all(urls.map(async (raw, i) => {
    if (!raw) return; const u = safeUrl(raw); if (!u) return; const key = 'og2:' + Buffer.from(u.href).toString('base64url').slice(0, 120);
    const hit = await s.get(key); if (hit && Date.now() - Date.parse(hit.ts) < (hit.img ? 14 : 1) * 864e5) { images[raw] = hit.img; return; }
    const r = await fetchText(u.href, 6000, 400000); let img = r ? pick(r.html) : '';
    if (img) { try { const abs = new URL(img.replace(/&amp;/g, '&'), r.url || u.href); img = /^https:$/.test(abs.protocol) && !LOGO.test(abs.pathname) ? abs.href : ''; } catch { img = ''; } }
    if (!img) img = await serper(names[i] || '', u.hostname.replace(/^www\./, ''));
    img = img ? cdn(img) : '';
    await s.set(key, { img, ts: new Date().toISOString() }); images[raw] = img;
  }));
  return json({ images });
};
export const config = { path: '/api/og' };
