// Agency campaigns: the agencies Josh can target to bring agency clients to Plato.
// Only Josh (ADMIN_EMAIL, josh@scopeandlens.com by default) can use this. Nobody else is sent the list.
//   GET                                   { agencies: [{ name, sector, sub, city, region, size, domain }] }
//   POST { types, size, region, exclude } { companies: [...] }  more agencies found on the web, each website checked first
import { json, bad, needUser, limited, claude, claudeText, safeUrl, store } from './_lib.mjs';
import { AGENCIES, AG_TYPES } from './_agencies.mjs';
const JOSH = () => String(process.env.ADMIN_EMAIL || 'josh@scopeandlens.com').trim().toLowerCase();
const isJosh = (u) => !!u && String(u.email || '').trim().toLowerCase() === JOSH();
const SUB = { ag_creative: 'Creative and advertising agency', ag_media: 'Media agency', ag_digital: 'Digital and performance agency', ag_pr: 'PR and communications agency', ag_social: 'Social and content agency', ag_brand: 'Brand and design agency', ag_b2b: 'B2B marketing agency', ag_exp: 'Experiential agency', ag_health: 'Healthcare communications agency' };
const SIZE = { S: 'small independents (under 50 people)', M: 'mid-sized independents (50 to 250 people)', L: 'larger agencies (over 250 people, or part of a network)' };
const REGION = { north: 'the North of England', mide: 'the Midlands', lse: 'London and the South East', swales: 'the South West and Wales', scotni: 'Scotland and Northern Ireland', any: 'anywhere in the UK' };
const host = (d) => String(d || '').replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '').toLowerCase();
async function alive(d) { const u = safeUrl(d); if (!u) return false; const c = new AbortController(); const t = setTimeout(() => c.abort(), 3000);
  try { const r = await fetch('https://' + u.hostname, { method: 'GET', signal: c.signal, redirect: 'follow', headers: { 'User-Agent': 'ScopeAndLensPortal/1.0' } }); return r.ok || r.status === 403 || r.status === 401; } catch { return false; } finally { clearTimeout(t); } }
export default async (req) => {
  const u = await needUser(req); if (!u) return bad('Sign in first', 401);
  if (!isJosh(u)) return bad('Agency campaigns are only for Josh', 403);
  if (req.method === 'GET') {
    const st = await store(); const checks = (await st.get('agver')) || {};
    return json({ agencies: AGENCIES.map(([name, sector, city, region, size, domain]) => ({ name, sector, sub: SUB[sector], city, region, size, domain })), checks });
  }
  if (req.method !== 'POST') return bad('Method not allowed', 405);
  const body = await req.clone().json().catch(() => ({}));
  if (body.action === 'verify') return verify(body, u);
  if (!process.env.ANTHROPIC_API_KEY) return bad('Not set up', 501);
  if (await limited('agdisc:' + u.email, 30, 3600)) return bad('That is a lot of searching. Try again in an hour.', 429);
  const b = await req.json().catch(() => ({}));
  const types = (b.types || []).filter(k => AG_TYPES[k]); const sizes = (Array.isArray(b.size) ? b.size : [b.size]).filter(k => SIZE[k]);
  const ex = (b.exclude || []).slice(0, 400).map(String);
  const ask = `Suggest 14 real marketing agencies headquartered in the UK that could become clients of Plato, a new business platform that helps agencies win new clients.
Types of agency: ${types.length ? types.map(k => AG_TYPES[k]).join('; ') : 'creative, media, digital, PR, social, brand and B2B agencies'}.
Size: ${sizes.length ? sizes.map(k => SIZE[k]).join('; ') : 'mostly independents between 10 and 250 people'}.
Based in: ${REGION[b.region] || REGION.any}.
Do not include any of these: ${ex.slice(0, 250).join(', ') || 'none'}.
Only include agencies you are confident exist and are trading today. Prefer independent agencies over network-owned ones, and a mix of well-known and lesser-known names. Never include in-house teams, freelancers, recruitment firms, software companies or media owners.
Answer with JSON only: an array of objects with name, domain (official website), type (one of ${Object.keys(AG_TYPES).join(', ')}), city (UK head office city), region (one of ${Object.keys(REGION).filter(k => k !== 'any').join(', ')}), size (S, M or L).`;
  let list = [];
  try { const j = await claude({ model: process.env.DIGEST_MODEL || 'claude-haiku-5-5', max_tokens: 1400, messages: [{ role: 'user', content: ask }] }, 8500);
    const t = claudeText(await j.json()); const m = t.match(/\[[\s\S]*\]/); if (m) list = JSON.parse(m[0]); } catch { return bad('Nora could not search just now. Try again in a moment.', 502); }
  const seen = new Set(ex.map(n => n.toLowerCase()));
  list = list.filter(c => c && c.name && c.domain && !seen.has(String(c.name).toLowerCase())).slice(0, 14);
  const ok = await Promise.all(list.map(c => alive(host(c.domain))));
  const companies = list.filter((c, i) => ok[i]).map(c => { const sector = AG_TYPES[c.type] ? c.type : (types[0] || 'ag_creative');
    return { name: String(c.name).slice(0, 80), domain: host(c.domain), sector, sub: SUB[sector], city: String(c.city || 'UK').slice(0, 40), country: 'United Kingdom', geo: 'uk', region: REGION[c.region] ? c.region : 'any', size: ['L', 'M', 'S'].includes(c.size) ? c.size : 'M' }; });
  return json({ companies });
};

/* check each agency against the web and its LinkedIn page: is it real, an agency, in the UK, still trading, and who owns it */
const key = (n) => String(n || '').toLowerCase().replace(/\(sample\)/g, '').replace(/[^a-z0-9]/g, '');
const liCo = (u) => { const m = String(u || '').match(/linkedin\.com\/(company|school|showcase)\/([^/?#\s"]+)/i); return m ? 'https://www.linkedin.com/' + m[1].toLowerCase() + '/' + m[2].toLowerCase() + '/' : ''; };
async function checkOne(a) {
  const ask = `Check this company using web search, including its LinkedIn company page.
Name: ${String(a.name).slice(0, 100)}
${a.domain ? 'Website: ' + host(a.domain) : ''}
${a.city ? 'Thought to be based in: ' + String(a.city).slice(0, 60) : ''}
We want UK marketing, advertising, media, PR, digital, social, brand/design, B2B or experiential agencies that could buy a new business platform.
Reply with JSON only:
{"found":true or false,"agency":true if it is a marketing/advertising/media/PR/creative/digital agency (false for in-house teams, media owners, consultancies, software firms, holding groups),"uk":true if headquartered in the UK or it runs a real UK office,"trading":true unless it has closed or been folded into another brand,"independent":true or false,"owner":"parent group if not independent, else empty","website":"domain","linkedin":"its LinkedIn company page URL, only if you found it","size":"S under 50 staff, M 50 to 250, L over 250","city":"UK head office city","reason":"under 15 words, why it fails if it does"}`;
  try {
    const r = await claude({ model: process.env.AGVER_MODEL || 'claude-haiku-5-5', max_tokens: 500, tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 2 }], messages: [{ role: 'user', content: ask }] }, 20000);
    if (!r.ok) return null; const t = claudeText(await r.json()); const m = t.match(/\{[\s\S]*\}/); if (!m) return null; const j = JSON.parse(m[0]);
    const ok = j.found !== false && j.agency !== false && j.uk !== false && j.trading !== false;
    return { ok, found: j.found !== false, agency: j.agency !== false, uk: j.uk !== false, trading: j.trading !== false, independent: j.independent !== false, owner: String(j.owner || '').slice(0, 80),
      website: host(j.website), linkedin: liCo(j.linkedin), size: ['S', 'M', 'L'].includes(j.size) ? j.size : '', city: String(j.city || '').slice(0, 50), reason: String(j.reason || '').slice(0, 140), at: new Date().toISOString() };
  } catch { return null; }
}
async function verify(b, u) {
  if (!process.env.ANTHROPIC_API_KEY) return bad('Not set up', 501);
  if (await limited('agver:' + u.email, 400, 3600)) return bad('That is a lot of checking. Carry on in an hour.', 429);
  const list = (Array.isArray(b.names) ? b.names : []).slice(0, 4).filter(a => a && a.name);
  const res = await Promise.all(list.map(checkOne));
  const st = await store(); const all = (await st.get('agver')) || {}; const out = {};
  list.forEach((a, i) => { if (res[i]) { all[key(a.name)] = { name: a.name, ...res[i] }; out[key(a.name)] = all[key(a.name)]; } });
  await st.set('agver', all);
  return json({ checks: out, failed: list.filter((a, i) => !res[i]).map(a => a.name) });
}
export const config = { path: '/api/agencies' };
