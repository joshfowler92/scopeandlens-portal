// Match any brand name to its Nielsen Ad Intel advertiser. Nielsen lists legal and trading names ("Sainsbury's Supermarkets Ltd",
// "Monzo Bank Ltd", "Jet2 Com Ltd"), so a plain name lookup misses most brands. We score every advertiser key against the brand,
// accept only clear-cut matches outright, and ask Claude to confirm anything less certain. Every answer is cached.
import { claude, claudeText } from './_lib.mjs';
export const BLOCK = 4000;
const LEGAL = /\b(ltd|limited|plc|llp|llc|inc|corp|corporation|co|company|uk|u k|gb|group|holdings?|international|intl|the|sa|ag|gmbh|nv|bv|se|spa|ab|as|oy)\b/g;
const loose = (n) => String(n || '').toLowerCase().replace(/&/g, ' and ').replace(/’/g, "'").replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9' ]+/g, '').replace(/'/g, '').replace(/\s+/g, ' ').trim();
const strict = (n) => String(n || '').toLowerCase().replace(/&/g, ' and ').replace(/’/g, "'").replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9' ]+/g, ' ').replace(/'/g, '').replace(LEGAL, ' ').replace(/\s+/g, ' ').trim();
/* a name made of legal words ("Co-op") keeps them, so it is still findable */
export const nkey = (n) => { const k = strict(n); return k.length >= 3 ? k : (loose(n) || k); };
const G = new Set('com co online direct stores store retail supermarkets supermarket hotels hotel bank building society restaurants restaurant fashions fashion brands brand foods food partners motors vehicles charity tv software payments digital organic cosmetics scheme animations publishing broadcasting association institute institution trust foundation products services and of for the uk ireland britain british national ltd limited plc group holdings international corporation company cars car country'.split(' '));
const core = (t) => t.filter(w => !G.has(w));
function score(pk, stem, ck) {
  if (ck === pk) return 100;
  const pt = pk.split(' '), ct = ck.split(' '), pc = core(pt), cc = core(ct);
  const bonus = pt.filter(w => G.has(w) && ct.includes(w)).length * 5;
  if (pc.length && cc.join(' ') === pc.join(' ')) return 90 + bonus;
  if (stem && stem.length >= 2 && (cc.join('') === stem || ct.join('') === stem)) return 88 + bonus;
  if (pc.length && pc.every((w, i) => cc[i] === w)) return 70 + bonus;
  if (stem && stem.length >= 4 && (cc[0] === stem || ct.join('').startsWith(stem))) return 60 + bonus;
  if (pc.length && pc.every(w => ct.includes(w))) return 55 + bonus;
  /* the advertiser uses a shorter name ("Innocent" for Innocent Drinks) */
  if (cc.length && cc.join(' ').length >= 4 && cc.every((w, i) => pc[i] === w)) return 50 + bonus;
  return 0;
}
export function candidates(keys, name, domain) {
  /* "Whitbread (Premier Inn)": look for both names */
  const alt = (String(name).match(/\(([^)]+)\)/) || [])[1];
  if (alt) { const A = candidates(keys, String(name).replace(/\(.*?\)/g, ' '), domain), B = candidates(keys, alt, '');
    const seen = new Set(); return [...A, ...B].filter(c => !seen.has(c.i) && seen.add(c.i)).map(c => ({ ...c, s: Math.min(c.s, 87) })).sort((a, b) => b.s - a.s || b.t - a.t).slice(0, 8); }
  const pk = nkey(name); if (!pk) return [];
  const stem = String(domain || '').toLowerCase().replace(/^www\./, '').split('.')[0].replace(/[^a-z0-9]/g, '');
  const out = [];
  for (let i = 0; i < keys.length; i++) { const s = score(pk, stem, keys[i][0]); if (s) out.push({ i, k: keys[i][0], t: keys[i][1], s, loc: keys[i][2] === 1 }); }
  return out.sort((a, b) => b.s - a.s || b.t - a.t).slice(0, 8);
}
/* clear-cut: the same key, or the only same-core name, with real money behind it */
export function clearCut(name, C) {
  if (!C.length) return null; const a = C[0], b = C[1];
  if (a.loc) return null;   /* "Brakes (Ashford)" style names are often a local business: always check those */
  if (a.s === 100 && a.t >= 250000 && (!b || b.s < 100)) return a;
  const pc = core(nkey(name).split(' '));
  const strong = pc.length >= 2 || (pc[0] || '').length >= 6;
  if (a.s >= 88 && strong && a.t >= 100000 && (!b || b.s < 88 || a.t >= 10 * b.t)) return a;
  return null;
}
/* Claude confirms the rest, all brands in one call. Where no candidate fits, it names what the brand advertises under instead
   ("Thomas Tunnock" for Tunnock's, "Youth Hostel Association" for YHA), and only an exact match on that name is accepted. */
export async function confirm(items, keys) {
  if (!items.length) return [];
  const q = `Nielsen Ad Intel lists UK advertisers by legal or trading name. For each brand below, pick the candidate that is that brand's own UK advertiser (the business that pays for its advertising, including its main UK trading company, e.g. "Sainsbury's Supermarkets" for Sainsbury's, "Monzo Bank" for Monzo). Never pick a different business that only shares a word (e.g. "ARM Furniture" is not Arm the chip designer, "Brakes (Ashford)" is a local garage not Brakes the food wholesaler).
If no candidate fits, answer 0 and give up to 3 other names this brand or its UK owner might advertise under (legal name, parent company, or full name of an abbreviation).
Reply with JSON only: {"r":[{"p":number,"alt":["name",...]}, ... one per brand in order]}
${items.map((x, n) => `Brand ${n + 1}: ${x.name}${x.sub ? ' (' + x.sub + ')' : ''}${x.domain ? ', website ' + x.domain : ''}
${x.C.length ? x.C.map((c, j) => `  ${j + 1}. ${c.n || c.k} (UK spend 2021 to 2026 £${Math.round(c.t).toLocaleString('en-GB')})`).join('\n') : '  (no candidates found by name)'}`).join('\n')}`;
  try { const r = await claude({ model: process.env.MATCH_MODEL || 'claude-haiku-5-5', max_tokens: 900, messages: [{ role: 'user', content: q }] }, 8000);
    if (!r.ok) return items.map(() => undefined); const j = JSON.parse((claudeText(await r.json()).match(/\{[\s\S]*\}/) || ['{}'])[0]);
    return items.map((x, n) => { const a = (j.r || [])[n] || {}; const v = Number(a.p);
      if (v >= 1 && v <= x.C.length) return x.C[v - 1];
      for (const alt of (a.alt || []).slice(0, 3)) { const ak = nkey(alt); if (!ak) continue; for (let i = 0; i < keys.length; i++) if (keys[i][0] === ak && keys[i][1] >= 1000) return { i, k: ak, t: keys[i][1], s: 99 }; }
      return null; });
  } catch { return items.map(() => undefined); }
}
