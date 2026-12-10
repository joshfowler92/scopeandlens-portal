// More prospects, shaped by the agency's own preferences ("Who you want").
// POST /api/discover { sectors, size, region, problems, services, exclude: [names] }
//   ->  { companies: [{ name, domain, sector, sub, city, region, size, why }] }
// Claude suggests real UK organisations that fit. Each one's website is then opened to confirm it exists,
// and anything that cannot be confirmed is dropped. No news is invented: these arrive without a news story.
import { json, bad, needUser, limited, claude, claudeText, safeUrl } from './_lib.mjs';
import { SECTORS20, SECTOR_GUIDE } from './_sectors.mjs';
const SECTORS = Object.fromEntries(Object.entries(SECTORS20).map(([k, v]) => [k, v.toLowerCase()]));
SECTORS.leisure += ' (zoos, theme parks, attractions, venues, hotels)'; SECTORS.wellbeing += ' (gyms, fitness, wellness)';
const SIZE = { L: 'large household names (over 1,000 staff)', M: 'mid-sized brands (roughly 100 to 1,000 staff)', S: 'challenger and scale-up brands (under 100 staff)' };
const REGION = { north: 'the North of England', mide: 'the Midlands', lse: 'London and the South East', swales: 'the South West and Wales', scotni: 'Scotland and Northern Ireland', any: 'anywhere in the UK' };
async function alive(d) { const u = safeUrl(d); if (!u) return false; const c = new AbortController(); const t = setTimeout(() => c.abort(), 3000);
  try { const r = await fetch('https://' + u.hostname, { method: 'GET', signal: c.signal, redirect: 'follow', headers: { 'User-Agent': 'ScopeAndLensPortal/1.0' } }); return r.ok || r.status === 403 || r.status === 401; } catch { return false; } finally { clearTimeout(t); } }
export default async (req) => {
  const u = await needUser(req); if (!u) return bad('Sign in first', 401);
  if (req.method !== 'POST') return bad('Use POST', 405);
  if (!process.env.ANTHROPIC_API_KEY) return bad('Not set up', 501);
  if (await limited('disc:' + u.email, 30, 3600)) return bad('That is a lot of searching. Try again in an hour.', 429);
  const b = await req.json().catch(() => ({}));
  /* classify: check the sector of brands found elsewhere, and spot agencies that slipped in */
  /* revenue: the annual revenue band of brands the user already has, so they can filter by it */
  if (Array.isArray(b.revenue)) {
    const L = b.revenue.slice(0, 30).map(c => ({ name: String(c.name || '').slice(0, 80), domain: String(c.domain || '').slice(0, 80) })).filter(c => c.name);
    if (!L.length) return json({ revenue: [] });
    const q = `For each organisation below, give its annual revenue band from what is publicly reported (accounts, Companies House, annual reports, trusted press). Bands: r1 (under £10m), r2 (£10m to £50m), r3 (£50m to £250m), r4 (£250m to £1bn), r5 (over £1bn). Use "" when you genuinely do not know; never guess wildly.
Answer with JSON only: an array of {"name", "rev"}.

${L.map(c => '- ' + c.name + (c.domain ? ' (' + c.domain + ')' : '')).join('\n')}`;
    try { const j = await claude({ model: process.env.DIGEST_MODEL || 'claude-haiku-5-5', max_tokens: 1200, messages: [{ role: 'user', content: q }] }, 8500);
      const t = claudeText(await j.json()); const m = t.match(/\[[\s\S]*\]/); const R = m ? JSON.parse(m[0]) : [];
      return json({ revenue: R.filter(r => r && r.name).map(r => ({ name: String(r.name).slice(0, 80), rev: /^r[1-5]$/.test(r.rev) ? r.rev : '' })) });
    } catch { return json({ revenue: [] }); }
  }
  if (Array.isArray(b.classify)) {
    const L = b.classify.slice(0, 25).map(c => ({ name: String(c.name || '').slice(0, 80), domain: String(c.domain || '').slice(0, 80), sub: String(c.sub || '').slice(0, 80) })).filter(c => c.name);
    if (!L.length) return json({ classified: [] });
    const q = `For each organisation below, say what it actually sells and which sector it belongs to. Use your knowledge of the real company, not just its name.
Sectors: ${Object.entries(SECTORS).map(([k, v]) => k + ' (' + v + ')').join('; ')}.
${SECTOR_GUIDE}
Mark agency true if it is a marketing, advertising, media, PR, research, insight, design or digital agency or consultancy, or any business that sells marketing services to brands. Brands that advertise their own products are agency false.
Any category shown after a colon comes from a third-party data feed and is often wrong or too broad; trust what you know about the real company over it.
Examples: Abel & Cole sells organic food boxes delivered to the door, so fmcg with sub "Organic food box delivery", never travel, hospitality or restaurants. LV= is Liverpool Victoria, the UK insurer (lv.com), so finance, never Louis Vuitton. Join the Dots is a research agency, so agency true.
When a name could mean more than one organisation, use the domain first, then what the user is looking for, to pick the right one.${b.context ? ' The user is looking for: ' + String(b.context).slice(0, 300) + '.' : ''}
What the user is looking for only helps you tell apart two organisations with the same name. It must never change the sector you give: always give the organisation's true sector, even when that means it does not match what they are looking for. Battersea Dogs & Cats Home is a charity, never fmcg. Virgin Atlantic Holidays sells package holidays, so travel, never fashion or fmcg.
Also give "country": the country where the organisation is headquartered, in English (for example United Kingdom, United States, Spain). Use your knowledge of the real organisation; a Spanish tourism board is Spain, a Kansas City car dealer group is United States.
Also give "rev": its annual revenue band, one of r1 (under £10m), r2 (£10m to £50m), r3 (£50m to £250m), r4 (£250m to £1bn), r5 (over £1bn), from what is publicly reported (group revenue for a brand owned by a group only if the brand is not reported on its own). Use "" if you really do not know.
Answer with JSON only: an array of {"name", "sector", "sub" (what they sell, under 6 words), "agency" (true or false), "country", "rev"}.

${L.map(c => '- ' + c.name + (c.domain ? ' (' + c.domain + ')' : '') + (c.sub ? ': ' + c.sub : '')).join('\n')}`;
    try { const j = await claude({ model: process.env.DIGEST_MODEL || 'claude-haiku-5-5', max_tokens: 1400, messages: [{ role: 'user', content: q }] }, 8500);
      const t = claudeText(await j.json()); const m = t.match(/\[[\s\S]*\]/); const R = m ? JSON.parse(m[0]) : [];
      return json({ classified: R.filter(r => r && r.name).map(r => ({ name: String(r.name).slice(0, 80), sector: SECTORS[r.sector] ? r.sector : '', sub: String(r.sub || '').slice(0, 60), agency: r.agency === true, country: String(r.country || '').slice(0, 40), rev: /^r[1-5]$/.test(r.rev) ? r.rev : '' })) });
    } catch { return json({ classified: [] }); }
  }
  const secs = (b.sectors || []).filter(k => SECTORS[k]); const sizes = (Array.isArray(b.size) ? b.size : [b.size]).filter(k => SIZE[k]);
  const ex = (b.exclude || []).slice(0, 400).map(String);
  const GEO = { eu: 'Europe (outside the UK)', na: 'North America (the US and Canada)', apac: 'Asia Pacific', mea: 'the Middle East and Africa', latam: 'Latin America', row: 'anywhere outside the UK' };
  const geo = GEO[b.geo] ? b.geo : '';
  const home = geo ? 'headquartered in ' + GEO[geo] : 'headquartered in the UK';
  const ask = `Suggest 14 real organisations ${home} that a creative or marketing agency could win as clients.
Sectors: ${secs.length ? secs.map(k => SECTORS[k]).join('; ') : 'any'}.
Size: ${sizes.length ? sizes.map(k => SIZE[k]).join('; ') : 'any size'}.
${geo ? 'Based in: ' + GEO[geo] + '.' : 'Based in: ' + (REGION[b.region] || REGION.any) + '.'}
${(b.problems || []).length ? 'The agency solves: ' + b.problems.slice(0, 6).join(', ') + '.' : ''}
Do not include any of these: ${ex.slice(0, 250).join(', ') || 'none'}.
Only include organisations you are confident exist and are ${geo ? 'based in ' + GEO[geo] : 'UK based'}. Prefer a mix of well-known and lesser-known names.\n${SECTOR_GUIDE}\nOnly brands that genuinely belong in the sectors asked for: if a brand's real business is in another sector, leave it out rather than stretch it to fit.\nOnly brands that advertise their own products or services. Never include agencies, consultancies, research or insight firms, media owners selling ad space, or anyone that sells marketing services.\nPut each one in the sector that matches what it actually sells (an organic food box company is fmcg, not travel), and make sub describe what it sells.
Answer with JSON only: an array of objects with name, domain (official website), sector (one of ${Object.keys(SECTORS).join(', ')}), sub (what they do, under 6 words), ${geo ? 'city (HQ city), country (HQ country)' : 'city (UK HQ city), country (HQ country, United Kingdom if UK headquartered), region (one of ' + Object.keys(REGION).filter(k => k !== 'any').join(', ') + ')'}, size (L, M or S), rev (annual revenue band: r1 (under £10m), r2 (£10m to £50m), r3 (£50m to £250m), r4 (£250m to £1bn), r5 (over £1bn)).${Array.isArray(b.rev) && b.rev.length ? ' Only include organisations whose revenue band is one of: ' + b.rev.filter(x => /^r[1-5]$/.test(x)).join(', ') + '.' : ''}`;
  let list = [];
  try { const j = await claude({ model: process.env.DIGEST_MODEL || 'claude-haiku-5-5', max_tokens: 1400, messages: [{ role: 'user', content: ask }] }, 8500);
    const t = claudeText(await j.json()); const m = t.match(/\[[\s\S]*\]/); if (m) list = JSON.parse(m[0]); } catch { return bad('Nora could not search just now. Try again in a moment.', 502); }
  const seen = new Set(ex.map(n => n.toLowerCase()));
  const AG = /\b(agency|agencies|consultancy|consultants|marketing services|market research|insight|public relations|pr firm|media buying|creative studio|design studio)\b/i;
  const UKC = /^(uk|u\.k\.|united kingdom|great britain|britain|england|scotland|wales|northern ireland|gb)$/i;
  list = list.filter(c => c && c.name && c.domain && !seen.has(String(c.name).toLowerCase()) && !AG.test(String(c.sub || '') + ' ' + c.name)
    && (geo || !c.country || UKC.test(String(c.country).trim()))).slice(0, 14);
  const ok = await Promise.all(list.map(c => alive(String(c.domain).replace(/^https?:\/\//, '').replace(/\/.*$/, ''))));
  const companies = list.filter((c, i) => ok[i] && SECTORS[c.sector] && (!secs.length || secs.includes(c.sector))).map(c => ({ name: String(c.name).slice(0, 80), domain: String(c.domain).replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '').toLowerCase(),
    sector: c.sector, sub: String(c.sub || '').slice(0, 60), city: String(c.city || (geo ? '' : 'UK')).slice(0, 40), country: geo ? String(c.country || '').slice(0, 40) : 'United Kingdom', geo: geo || 'uk', region: geo ? 'any' : (REGION[c.region] ? c.region : 'any'), size: ['L', 'M', 'S'].includes(c.size) ? c.size : 'M', rev: /^r[1-5]$/.test(c.rev) ? c.rev : '' }));
  return json({ companies });
};
export const config = { path: '/api/discover' };
