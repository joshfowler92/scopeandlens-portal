// Check the company before Nora looks for its decision makers.
//   POST /api/cocheck { name, domain, linkedin? } -> { linkedin, name, website, about, industry, size, hq, source }
// With a LinkedIn company page, read what LinkedIn shows publicly about it.
// Without one, or when LinkedIn will not show it, find the company's own LinkedIn page with a web search.
// Nothing is invented: a page is only returned when it was found, and the source is shown to the person, who confirms or corrects it.
import { json, bad, needUser, limited, claude, claudeText } from './_lib.mjs';
const S = (v, n = 300) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);
const dec = (s) => String(s || '').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const host = (d) => String(d || '').trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/[/?#].*$/, '').toLowerCase();
export function liCompany(u) {
  const m = String(u || '').trim().match(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/(company|school|showcase)\/([^/?#\s]+)/i);
  return m ? 'https://www.linkedin.com/' + m[1].toLowerCase() + '/' + decodeURIComponent(m[2]).toLowerCase() + '/' : '';
}
async function publicCompany(url) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 4500);
  try {
    const r = await fetch(url, { signal: c.signal, redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36', Accept: 'text/html', 'Accept-Language': 'en-GB,en;q=0.9' } });
    if (!r.ok || /authwall|login|uas\//i.test(r.url)) return null;
    const h = (await r.text()).slice(0, 1200000); const o = { name: '', about: '', website: '', industry: '', size: '', hq: '', followers: '' };
    for (const m of h.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
      let d; try { d = JSON.parse(m[1]); } catch { continue; }
      const org = [].concat(d['@graph'] || d).find(x => x && /Organization|Corporation/.test([].concat(x['@type'] || []).join(' ')));
      if (!org) continue;
      o.name = S(org.name, 120); o.about = S(dec(org.description), 500); o.website = host(org.sameAs || org.url || '');
      const a = org.address || {}; o.hq = S([a.addressLocality, a.addressRegion, a.addressCountry].filter(Boolean).join(', '), 100);
      const e = org.numberOfEmployees || {}; o.size = S(e.value ? e.value + ' employees' : (e.minValue ? e.minValue + (e.maxValue ? ' to ' + e.maxValue : '+') + ' employees' : ''), 60);
      break;
    }
    if (!o.name) { o.name = S(dec((h.match(/<meta[^>]+property="og:title"[^>]+content="([^"]*)"/i) || [])[1] || ''), 120).replace(/\s*\|\s*LinkedIn.*$/i, ''); o.about = o.about || S(dec((h.match(/<meta[^>]+(?:name|property)="(?:og:)?description"[^>]+content="([^"]*)"/i) || [])[1] || ''), 500); }
    const f = h.match(/([\d,.]+[KM]?)\s+followers/i); if (f) o.followers = f[1];
    if (/linkedin\.com\/company\/?$/i.test(o.website) || o.website.includes('linkedin.com')) o.website = '';
    return o.name ? o : null;
  } catch { return null; } finally { clearTimeout(t); }
}
async function webFind(name, domain, given) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const prompt = `Find the official LinkedIn company page for this company${given ? ', and check the page given' : ''}.
Company: ${S(name, 120)}
Website: ${host(domain) || 'unknown'}
${given ? 'Page given: ' + given : ''}
Use web search. Only give a page you actually found in the results; do not guess a URL. Prefer the page whose website matches.
Reply with JSON only: {"linkedin":"https://www.linkedin.com/company/...","name":"name as shown on LinkedIn","website":"domain","industry":"","size":"employees as LinkedIn shows","hq":"city, country","about":"one sentence on what the company does","matches":true or false (does the page belong to the company with that website)}. Use "" for anything you did not find.`;
  try {
    const r = await claude({ model: process.env.COCHECK_MODEL || 'claude-haiku-5-5', max_tokens: 600, tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 2 }], messages: [{ role: 'user', content: prompt }] }, 9300);
    if (!r.ok) return null; const t = claudeText(await r.json()); const m = t.match(/\{[\s\S]*\}/); if (!m) return null;
    const j = JSON.parse(m[0]); const li = liCompany(j.linkedin);
    return { linkedin: li, name: S(j.name, 120), website: host(j.website), industry: S(j.industry, 80), size: S(j.size, 60), hq: S(j.hq, 100), about: S(j.about, 400), matches: j.matches !== false };
  } catch { return null; }
}
// A person's LinkedIn profile: their name and role at the agency, from what search engines show publicly.
export function liPerson(u) {
  const m = String(u || '').trim().match(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/in\/([^/?#\s]+)/i);
  return m ? 'https://www.linkedin.com/in/' + decodeURIComponent(m[1]).toLowerCase() + '/' : '';
}
function splitTitle(t, agency) {
  t = dec(t).replace(/\s*[|\-–]\s*LinkedIn.*$/i, '').trim();
  const parts = t.split(/\s+[-–|]\s+/).map(x => x.trim()).filter(Boolean);
  const name = parts[0] || ''; let role = parts.slice(1).join(' - ');
  if (agency && role) { const a = agency.toLowerCase(); role = role.split(/\s+-\s+/).filter(x => x.toLowerCase() !== a).join(' - ') || role; role = role.replace(new RegExp('\\s+(at|@)\\s+' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '.*$', 'i'), ''); }
  return { name: S(name, 80), role: S(role, 100) };
}
async function personFind(url, agency) {
  const key = process.env.SERPER_API_KEY || (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get('SERPER_API_KEY') : '');
  const slug = url.replace(/\/$/, '').split('/').pop();
  if (key) {
    try {
      const c = new AbortController(); const t = setTimeout(() => c.abort(), 5000);
      const r = await fetch('https://google.serper.dev/search', { method: 'POST', signal: c.signal, headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q: 'site:linkedin.com/in/' + slug + (agency ? ' ' + agency : ''), gl: 'uk', num: 5 }) });
      clearTimeout(t);
      if (r.ok) { const j = await r.json(); const hit = (j.organic || []).find(o => liPerson(o.link) === url) || (j.organic || []).find(o => /linkedin\.com\/in\//i.test(o.link || '') && String(o.link).toLowerCase().includes(slug));
        if (hit) { const p = splitTitle(hit.title || '', agency); const sn = S(dec(hit.snippet || ''), 400); const yrs = (sn.match(/(\d{1,2})\+?\s+years?/i) || [])[1] || '';
          if (p.name) return { linkedin: url, name: p.name, role: p.role, about: sn, years: yrs, source: 'search' }; } }
    } catch {}
  }
  if (!process.env.ANTHROPIC_API_KEY) return null;
  try {
    const prompt = `Find the public LinkedIn profile ${url}${agency ? ' (they work at ' + S(agency, 80) + ')' : ''}. Use web search. Only report what you actually find; do not guess.
Reply with JSON only: {"name":"","role":"their current job title${agency ? ' at ' + S(agency, 80) : ''}","years":"total years of experience if shown, else empty"}.`;
    const r = await claude({ model: process.env.COCHECK_MODEL || 'claude-haiku-5-5', max_tokens: 300, tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 2 }], messages: [{ role: 'user', content: prompt }] }, 9300);
    if (!r.ok) return null; const tx = claudeText(await r.json()); const m = tx.match(/\{[\s\S]*\}/); if (!m) return null; const j = JSON.parse(m[0]);
    return j.name ? { linkedin: url, name: S(j.name, 80), role: S(j.role, 100), years: S(j.years, 6), source: 'web' } : null;
  } catch { return null; }
}
export default async (req) => {
  const u = await needUser(req); if (!u) return bad('Sign in first', 401);
  if (req.method !== 'POST') return bad('Method not allowed', 405);
  if (await limited('cocheck:' + u.email, 120, 3600)) return bad('That is a lot of checks. Try again in an hour.', 429);
  const b = await req.json().catch(() => ({}));
  if (b.person) { const pu = liPerson(b.person); if (!pu) return bad('That is not a LinkedIn profile. It should look like linkedin.com/in/name'); const p = await personFind(pu, S(b.agency, 80)); return json(p || { linkedin: pu, name: '', role: '', source: 'none' }); }
  const name = S(b.name, 120); const domain = host(b.domain); const given = liCompany(b.linkedin);
  if (!name && !given) return bad('Give a company name or a LinkedIn page');
  if (b.linkedin && !given) return bad('That is not a LinkedIn company page. It should look like linkedin.com/company/name');
  if (given) {
    const p = await publicCompany(given);
    if (p) return json({ linkedin: given, ...p, source: 'linkedin' });
    const w = await webFind(name, domain, given);
    if (w && w.linkedin === given) return json({ ...w, source: 'web' });
    return json({ linkedin: given, name: '', website: '', about: '', industry: '', size: '', hq: '', source: 'given' });
  }
  const w = await webFind(name, domain, '');
  if (w && w.linkedin) {
    const p = await publicCompany(w.linkedin);
    return json({ ...w, ...(p ? Object.fromEntries(Object.entries(p).filter(([, v]) => v)) : {}), linkedin: w.linkedin, source: p ? 'linkedin' : 'web' });
  }
  return json({ linkedin: '', source: 'none' });
};
export const config = { path: '/api/cocheck' };
