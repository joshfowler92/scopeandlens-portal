// Personal audit links (/audit/northgate-and-co) show the agency's name in the preview when they're pasted into a message.
// The name is worked out the same way as on the page itself (see free-audit.html). If anything goes wrong, the normal page is served.
const nice = (s) => String(s).replace(/\.html$/, '').replace(/[-_+\s]+/g, ' ').trim().split(' ').filter(Boolean).map((w, i) => {
  const l = w.toLowerCase(); if (l === 'and' && i > 0) return '&';
  if (w === l && /^[a-z]{1,3}$/.test(l) && !/[aeiouy]/.test(l)) return l.toUpperCase();
  return w.charAt(0).toUpperCase() + w.slice(1);
}).join(' ');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function agency(href) {
  const u = new URL(href); const m = u.pathname.match(/^\/audit\/([^/]+)/); let n = (u.searchParams.get('agency') || '').trim();
  if (!n && m) { try { n = decodeURIComponent(m[1]); } catch { n = m[1]; } }
  return nice(n.replace(/[^\p{L}\p{N}\s&'’.,+_-]/gu, '')).slice(0, 40).trim();
}
export function personal(html, href) {
  const n = agency(href); if (!n) return html;
  const u = new URL(href); const q = u.searchParams.get('agency');
  const own = 'https://scopeandlens.com' + u.pathname + (q ? '?agency=' + encodeURIComponent(q) : '');
  const set = (h, k, v) => h.replace(new RegExp('(<meta (?:property|name)="' + k + '" content=")[^"]*'), (_, a) => a + esc(v));
  let h = html; const t = 'A free new business audit for ' + n;
  for (const k of ['og:title', 'twitter:title']) h = set(h, k, t);
  return set(h, 'og:url', own);
}
export default async (req, context) => {
  const res = await context.next();
  if (req.method !== 'GET' || res.status !== 200 || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  const headers = new Headers(res.headers); headers.delete('content-length'); headers.delete('etag');
  return new Response(personal(await res.text(), req.url), { status: 200, headers });
};
export const config = { path: '/audit/*', onError: 'bypass' };
