// Live "why now" news for one brand: leadership changes and marketing moves first.
import { json, bad, needUser } from './_lib.mjs';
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
    const items = all.map(i => ({ ...i, rel: rel.some(w => i.title.toLowerCase().includes(w)) })).sort((a, b) => score(b) - score(a)).slice(0, feed === 'moves' ? 30 : 12);
    return json({ items }, 200, { 'Cache-Control': 'private, max-age=21600' });
  } catch (e) { return bad('News source unavailable', 502); }
};
export const config = { path: '/api/news' };
