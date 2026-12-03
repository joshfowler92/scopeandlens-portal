// Find more upcoming events a campaign's prospects are likely to go to.
//   POST /api/events { sectors: [..], brands: [..], roles: [..], known: [names] } -> { events: [{ n, d, v, u, why }] }
// Google results come from Serper; Claude keeps only real, dated, upcoming events from what was found. Nothing is invented.
import { json, bad, needUser, limited, claude, claudeText } from './_lib.mjs';
const S = (v, n = 200) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);
async function serper(q, key) {
  try { const c = new AbortController(); const t = setTimeout(() => c.abort(), 4000);
    const r = await fetch('https://google.serper.dev/search', { method: 'POST', signal: c.signal, headers: { 'X-API-KEY': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ q, gl: 'uk', num: 10 }) });
    clearTimeout(t); if (!r.ok) return []; const j = await r.json(); return (j.organic || []).map(o => ({ t: S(o.title, 140), u: S(o.link, 300), s: S(o.snippet, 300), d: S(o.date, 40) }));
  } catch { return []; }
}
export default async (req) => {
  if (req.method !== 'POST') return bad('POST only', 405);
  const u = await needUser(req); if (!u) return bad('Sign in first', 401);
  if (await limited('events:' + u.id, 30, 3600)) return bad('That is a lot of searching. Try again in a bit.', 429);
  const b = await req.json().catch(() => ({}));
  const secs = (b.sectors || []).map(x => S(x, 60)).filter(Boolean).slice(0, 3); const roles = (b.roles || []).map(x => S(x, 60)).slice(0, 3);
  const key = process.env.SERPER_API_KEY; if (!key) return json({ events: [], note: 'Search is not set up yet' });
  const yr = new Date().getFullYear(); const nx = yr + 1;
  const qs = [...secs.map(s => `${s} industry conference ${nx} UK`), ...secs.slice(0, 2).map(s => `${s} marketing summit ${yr} ${nx} London`), `marketing leaders conference ${nx} UK`].slice(0, 5);
  const R = (await Promise.all(qs.map(q => serper(q, key)))).flat();
  const seen = new Set(); const hits = R.filter(r => r.u && !seen.has(r.u) && seen.add(r.u)).slice(0, 40);
  if (!hits.length) return json({ events: [] });
  const today = new Date().toISOString().slice(0, 10);
  const known = (b.known || []).map(x => S(x, 80)).slice(0, 40);
  const prompt = `Today is ${today}. These are Google results for upcoming UK events for brands in ${secs.join(', ') || 'consumer brands'}${roles.length ? ', attended by people like ' + roles.join(', ') : ''}.
Pick up to 8 real, named events that take place after today and that marketing or business leaders at these brands would go to. Skip any already in this list: ${known.join('; ') || 'none'}.
Only use events and dates shown in the results. If no date is shown, leave d empty. Do not invent anything.
Reply with JSON only: {"events":[{"n":"event name","d":"YYYY-MM-DD or empty","v":"city or venue if shown","u":"the result link","why":"under 12 words on why their prospects go"}]}
Results:
${hits.map((h, i) => `${i + 1}. ${h.t} | ${h.u} | ${h.d} | ${h.s}`).join('\n')}`;
  try {
    const r = await claude({ model: process.env.EVENTS_MODEL || 'claude-haiku-5-5', max_tokens: 1400, messages: [{ role: 'user', content: prompt }] }, 9000);
    if (!r.ok) throw 0; const tx = claudeText(await r.json()); const m = tx.match(/\{[\s\S]*\}/); const j = JSON.parse(m[0]);
    const ev = (j.events || []).filter(e => e && e.n && /^https?:/.test(e.u || '')).map(e => ({ n: S(e.n, 90), d: /^\d{4}-\d{2}-\d{2}$/.test(e.d || '') && e.d >= today ? e.d : '', v: S(e.v, 60), u: S(e.u, 300), why: S(e.why, 100) })).slice(0, 8);
    return json({ events: ev });
  } catch { return json({ events: hits.slice(0, 6).map(h => ({ n: h.t.replace(/\s[|\-–].*$/, ''), d: '', v: '', u: h.u, why: h.s.slice(0, 90) })) }); }
};
export const config = { path: '/api/events' };
