// Live "why now" news for one brand: leadership changes and marketing moves first.
import { json, bad, needUser, claude, claudeText } from './_lib.mjs';
/* ── dates checked against the publisher and Google, not just the feed ── */
const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
function relDate(s) { s = String(s || '').trim(); if (!s) return null; const now = Date.now();
  let m = s.match(/(\d+)\s+(minute|hour|day|week|month|year)s?\s+ago/i);
  if (m) { const n = +m[1]; const k = { minute: 6e4, hour: 36e5, day: 864e5, week: 6048e5, month: 2592e6, year: 31536e6 }[m[2].toLowerCase()]; return new Date(now - n * k); }
  m = s.match(/([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/); if (m && MON[m[1].toLowerCase()] != null) return new Date(Date.UTC(+m[3], MON[m[1].toLowerCase()], +m[2]));
  m = s.match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/); if (m && MON[m[2].toLowerCase()] != null) return new Date(Date.UTC(+m[3], MON[m[2].toLowerCase()], +m[1]));
  const d = new Date(s); return isNaN(d) ? null : d; }
async function timed(p, ms) { return Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]); }
async function pageDate(url) {
  if (!/^https?:\/\//.test(url) || /news\.google\./.test(url)) return null;
  try { const c = new AbortController(); const t = setTimeout(() => c.abort(), 2400);
    const r = await fetch(url, { signal: c.signal, redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ScopeLensPortal/1.0)' } }); clearTimeout(t);
    if (!r.ok) return null; const h = (await r.text()).slice(0, 200000);
    const m = h.match(/(?:article:published_time|og:published_time|datePublished|dc\.date|pubdate|publish-date|date_published)["']?\s*(?:content|:)\s*=?\s*["']([^"']{8,40})["']/i) || h.match(/"datePublished"\s*:\s*"([^"]+)"/i) || h.match(/<time[^>]+datetime=["']([^"']+)["']/i);
    if (!m) return null; const d = new Date(m[1]); return isNaN(d) ? null : d; } catch { return null; } }
const near = (a, b) => { const w = x => new Set(String(x).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(y => y.length > 3)); const A = w(a), B = w(b); let n = 0; A.forEach(x => B.has(x) && n++); return n / Math.max(3, Math.min(A.size, B.size)); };
async function checkDates(items) {
  const key = process.env.SERPER_API_KEY; const now = Date.now();
  const ok = d => d && !isNaN(d) && d.getTime() <= now + 864e5 && d.getFullYear() > 2000;
  const sp = (path, q) => key ? timed(fetch('https://google.serper.dev/' + path, { method: 'POST', headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q, gl: 'uk', num: 10 }) }).then(r => r.ok ? r.json() : null).catch(() => null), 3000) : null;
  await Promise.all(items.map(async (i) => {
    let link = /news\.google\./.test(i.link) ? '' : i.link; const D = []; const rd = i.date ? new Date(i.date) : null;
    /* the same story elsewhere: Google News and Google web results, each with its own date */
    const [jn, jw] = await Promise.all([sp('news', i.title), sp('search', '"' + i.title.slice(0, 90) + '"')]);
    const hits = [...((jn && jn.news) || []), ...((jw && jw.organic) || [])].filter(x => near(x.title, i.title) >= 0.5);
    hits.forEach(x => { const d = relDate(x.date); if (ok(d)) D.push({ d, how: 'google' }); if (!link && x.link) link = x.link; });
    /* the publisher's own published date, from the first two matching pages */
    const pages = [...new Set([link, ...hits.map(x => x.link)].filter(Boolean))].slice(0, 2);
    const P = await Promise.all(pages.map(u => timed(pageDate(u), 2500))); P.forEach(d => { if (ok(d)) D.push({ d, how: 'publisher' }); });
    if (ok(rd)) D.push({ d: rd, how: 'feed' });
    /* a story is first published once: the earliest credible date is the real one, later dates are reprints and re-crawls */
    D.sort((a, b) => a.d - b.d); const best = D[0];
    if (best) { if (rd && Math.abs(best.d - rd) > 7 * 864e5) i.dateWas = rd.toISOString(); i.date = best.d.toISOString(); i.dateChecked = best.how; i.dateSources = D.length; }
    if (link) { i.link = link; i.src = link; }
  }));
  return items;
}
/* ── relevance: only news an agency could act on ── */
const NOISE = /\b(named (the )?\d+(st|nd|rd|th)|toughest|hike|horoscope|quiz|recipe|weather|how to|where to|best .{0,30} (in|for) \d{4}|celebrity|lottery|crossword|wordle|football score|match report|share price (live|today)|stock (rises|falls) as)\b/i;
async function relevant(items, company, svc, agency) {
  if (!items.length) return items;
  const base = items.filter(i => !NOISE.test(i.title));
  if (!process.env.ANTHROPIC_API_KEY) return base.filter(i => i.type !== 'company' || i.trade);
  try {
    const prompt = `An agency${agency ? ' called ' + agency : ''} that sells ${svc || 'marketing, brand and creative services'} wants news about the brand ${company} that it could use in a pitch or a timely message: marketing leadership changes, agency moves and pitches, campaigns, rebrands, launches, results, expansion, deals, strategy shifts and problems the agency could help with.
Mark each headline 2 (useful to the agency), 1 (loosely useful) or 0 (not about ${company} as a business, trivia, listicles, mentions in passing). Reply with JSON only: {"s":[numbers in order],"why":["under 14 words on why it matters to the agency, or empty"]}.
${base.map((i, n) => (n + 1) + '. ' + i.title).join('\n')}`;
    const r = await timed(claude({ model: process.env.NEWS_MODEL || 'claude-haiku-5-5', max_tokens: 900, messages: [{ role: 'user', content: prompt }] }, 5500), 6000);
    if (!r || !r.ok) throw 0; const j = JSON.parse((claudeText(await r.json()).match(/\{[\s\S]*\}/) || ['{}'])[0]);
    const S2 = j.s || []; const W = j.why || [];
    return base.map((i, n) => ({ ...i, score20: +S2[n] || 0, why: String(W[n] || '').slice(0, 140) })).filter(i => i.score20 >= 1).sort((a, b) => b.score20 - a.score20);
  } catch { return base.filter(i => i.type !== 'company' || i.trade); }
}
const TRADE = /campaignlive|marketingweek|thedrum|prweek|retailgazette|retail-week|thegrocer|lbbonline|marketing-beat|mediaweek|creativebrief|fashionunited|travelweekly|decisionmarketing/i;
const TYPES = [
  ['pitch', /\b(pitch|pitching|review of its|reviews? (its )?(creative|media|pr|digital) (account|agenc)|tender|rfp|request for proposal|seeks? (a |an )?(new )?agency|search for (a |an )?(new )?agency|invites agencies|calls? (a )?(\w+ )?review|kicks? off (a |its )?(\w+ )?review|launch(es)? (a |its )?(\w+ )?review|(creative|media|pr|digital|agency|advertising) review)\b/i],
  ['agency', /\b(agency of record|appoints? .{0,40}agency|names? .{0,40}agency|picks? .{0,40}agency|hires? .{0,40}agency|hands? .{0,40}account|wins? .{0,40}account|account win|lead (creative|media|pr|digital) (agency|partner)|retained (pr|social|creative)|creative partner|media partner)\b/i],
  ['leadership', /\b(appoint|appointed|appoints|hires|hired|names|named|joins as|new (chief|ceo|cmo|marketing)|chief executive|chief marketing|marketing director|steps down|to step down|departs|successor)\b/i],
  ['brand', /\b(campaign|rebrand|brand refresh|agency|creative|advert|ad push|sponsorship|pitch|account)\b/i],
  ['deal', /\b(acquire|acquires|acquired|acquisition|takeover|buys|to buy|merger|sale of|sold to|private equity)\b/i],
  ['launch', /\b(launch|launches|unveils|debuts)\b/i],
  ['expansion', /\b(opens|opening|new stores?|new sites?|expands|expansion)\b/i],
  ['results', /\b(results|profit|revenue|sales (rose|fell|up|down)|trading update|half-year|full-year)\b/i],
  ['restructure', /\b(job cuts|redundanc|restructur|closes|closure|administration|cva)\b/i]
];
const RANK = { pitch: 0, agency: 1, leadership: 2, brand: 3, deal: 4, launch: 5, expansion: 6, results: 7, restructure: 8, company: 9 };
const unx = (s) => String(s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
const tag = (x, t) => { const m = x.match(new RegExp('<' + t + '[^>]*>([\\s\\S]*?)</' + t + '>')); return m ? unx(m[1]) : ''; };
export function parse(xml, company, max) {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
    const x = m[1]; const title = tag(x, 'title'); const source = tag(x, 'source'); const link = tag(x, 'link'); const d = new Date(tag(x, 'pubDate'));
    const clean = source && title.endsWith(' - ' + source) ? title.slice(0, -(source.length + 3)) : title;
    const type = (TYPES.find(([, re]) => re.test(clean)) || ['company'])[0];
    return { title: clean, text: clean, link, src: link, source, pub: source, date: isNaN(d) ? '' : d.toISOString(), type, trade: TRADE.test(link + ' ' + source) };
  });
  const key = company ? company.toLowerCase().split(/[\s(]/)[0] : '';
  return items.filter((i) => !key || i.title.toLowerCase().includes(key))
    .sort((a, b) => (RANK[a.type] - RANK[b.type]) || ((b.trade ? 1 : 0) - (a.trade ? 1 : 0)) || b.date.localeCompare(a.date))
    .slice(0, max || 10);
}
export default async (req) => {
  if (!(await needUser(req))) return bad('Sign in first', 401);
  const u = new URL(req.url); const company = (u.searchParams.get('company') || '').trim(); const feed = u.searchParams.get('feed');
  if (!company && feed !== 'moves') return bad('Which company?');
  /* one brand: agency moves, pitches, new marketing leaders and campaigns first. feed=moves: the whole UK market's agency moves this month */
  const q = feed === 'moves'
    ? '("appoints" agency OR "agency of record" OR "account win" OR "wins account" OR "pitch" agency OR "creative account" OR "media account" OR "calls review") (UK OR London OR British) when:30d'
    : '"' + company.replace(/\s*\(.*\)/, '') + '" (agency OR pitch OR review OR account OR appoints OR appointed OR "chief marketing officer" OR CMO OR "marketing director" OR "head of marketing" OR "brand director" OR campaign OR advert OR rebrand OR launch OR "chief executive" OR acquisition OR results) when:180d';
  const base = (process.env.NEWS_RSS_BASE || 'https://news.google.com/rss/search');
  const rss = (qq) => base + '?q=' + encodeURIComponent(qq) + '&hl=en-GB&gl=GB&ceid=GB:en';
  /* for one brand, also ask the pitch and trade press directly: agency moves and reviews from the last year */
  const tradeQ = company ? '"' + company.replace(/\s*\(.*\)/, '') + '" (agency OR pitch OR review OR appoints OR appointed OR account OR "brand refresh" OR CMO) (site:campaignlive.co.uk OR site:thedrum.com OR site:marketingweek.com OR site:lbbonline.com OR site:prweek.com OR site:mediaweek.co.uk OR site:creativebrief.com OR site:marketing-beat.co.uk OR site:adage.com OR site:adweek.com OR site:campaignme.com) when:365d' : '';
  try {
    const get = async (u2) => { try { const r = await fetch(u2, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ScopeLensPortal/1.0)' } }); return r.ok ? await r.text() : ''; } catch { return ''; } };
    const [main, trade] = await Promise.all([get(rss(q.replace('when:180d', 'when:120d'))), tradeQ && feed !== 'moves' ? get(rss(tradeQ)) : Promise.resolve('')]);
    if (!main && !trade) return bad('News source unavailable', 502);
    const rel = (u.searchParams.get('rel') || '').split(',').map(s => s.trim().toLowerCase()).filter(w => w.length > 2).slice(0, 20);
    const seen = new Set(); const all = parse(trade, company, 15).map(i => ({ ...i, trade: true })).concat(parse(main, company, 20)).filter(i => { const k = i.title.toLowerCase().slice(0, 70); if (seen.has(k)) return false; seen.add(k); return true; });
    const now = Date.now(); const W = { pitch: 6, agency: 5, leadership: 4, brand: 3, deal: 2, launch: 2, results: 2, expansion: 1, restructure: 1, company: 0 };
    const score = (i) => { const days = i.date ? (now - Date.parse(i.date)) / 864e5 : 365; const rv = rel.some(w => i.title.toLowerCase().includes(w)) ? 2 : 0; return (W[i.type] || 0) + rv + (i.trade ? 1.5 : 0) - Math.min(12, days / 15); };
    let items = all.map(i => ({ ...i, rel: rel.some(w => i.title.toLowerCase().includes(w)) })).sort((a, b) => score(b) - score(a)).slice(0, feed === 'moves' ? 30 : 16);
    if (feed !== 'moves') { const [kept] = await Promise.all([relevant(items, company, (u.searchParams.get('svc') || '').slice(0, 300), (u.searchParams.get('ag') || '').slice(0, 80)), checkDates(items)]); const byT = new Map(items.map(x => [x.title, x])); items = kept.slice(0, 10).map(k => { const o = byT.get(k.title) || {}; return { ...k, date: o.date || k.date, dateChecked: o.dateChecked, dateWas: o.dateWas, dateSources: o.dateSources, link: o.link || k.link, src: o.src || k.src }; }); items.sort((a, b) => (b.score20 || 0) - (a.score20 || 0) || String(b.date).localeCompare(String(a.date))); }
    else { items = items.slice(0, 18); await checkDates(items); const cut = Date.now() - 45 * 864e5; items = items.filter(i => !i.date || Date.parse(i.date) >= cut).sort((a, b) => String(b.date).localeCompare(String(a.date))); }
    return json({ items, v: 21 }, 200, { 'Cache-Control': 'private, max-age=21600' });
  } catch (e) { return bad('News source unavailable', 502); }
};
export const config = { path: '/api/news' };
