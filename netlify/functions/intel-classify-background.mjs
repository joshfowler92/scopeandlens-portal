// Background job: put every brand in the intelligence index into one of Plato's sectors, using what it actually sells.
// Answers come back keyed by number, so one skipped line can never shift the rest. Brands the model does not
// recognise get no sector rather than a guess, so they never show up under the wrong one.
// Runs after an upload, or when the classification version changes. Only Plato's own server can start it.
// It works for about 13 minutes, then starts itself again until every brand is done.
import { store, claude, claudeText } from './_lib.mjs';
import { SECTORS20, SECTOR_GUIDE, CLS_V } from './_sectors.mjs';
import { jobKey } from './intel.mjs';
async function one(batch, keys) {
  const q = `Put each UK advertiser below into the one sector that matches what it actually sells or does. Use your knowledge of the real company, not just the words in its name.
Sectors: ${keys.map(k => k + ' (' + SECTORS20[k] + ')').join(', ')}.
${SECTOR_GUIDE}
Any category after a colon comes from a data feed and is often too broad; trust what you know about the real company over it.
Reply with JSON only, keyed by the number of each line: {"1":["sector key","what they sell, under 5 words"],"2":["",""]}. Use "" for the sector when you do not recognise the organisation.
${batch.map((x, n) => (n + 1) + '. ' + x.n + (x.cat ? ': ' + x.cat : '')).join('\n')}`;
  const r = await claude({ model: process.env.CLASSIFY_MODEL || 'claude-haiku-5-5', max_tokens: 2600, messages: [{ role: 'user', content: q }] }, 60000);
  if (!r.ok) return 0; const j = JSON.parse((claudeText(await r.json()).match(/\{[\s\S]*\}/) || ['{}'])[0]); let n = 0;
  batch.forEach((x, i) => { const a = j[String(i + 1)]; if (!Array.isArray(a)) return; const k = String(a[0] || '');
    x.sec = SECTORS20[k] ? k : ''; if (a[1]) x.sub = String(a[1]).slice(0, 50); x.secv = CLS_V; n++; });
  return n;
}
export default async (req) => {
  if (req.headers.get('x-plato-job') !== jobKey()) return new Response('', { status: 401 });
  const s = await store(); const idx = (await s.get('intel2:index')) || []; const todo = idx.filter(x => x && x.n && x.secv !== CLS_V);
  const keys = Object.keys(SECTORS20); const t0 = Date.now(); let done = 0, i = 0;
  await s.set('intel2:clsjob', { at: Date.now(), left: todo.length });
  while (i < todo.length && Date.now() - t0 < 12.5 * 60e3) {
    const group = []; for (let g = 0; g < 4 && i < todo.length; g++, i += 40) group.push(todo.slice(i, i + 40));
    const got = await Promise.all(group.map(b => one(b, keys).catch(() => 0))); done += got.reduce((a, b) => a + b, 0);
    await s.set('intel2:index', idx);
  }
  const left = idx.filter(x => x && x.n && x.secv !== CLS_V).length;
  await s.set('intel2:clsjob', { at: Date.now(), left });
  if (!left) await s.set('intel2:clsv', CLS_V);
  else if (done) { const base = process.env.URL || 'https://scopeandlens.com';
    await fetch(base + '/.netlify/functions/intel-classify-background', { method: 'POST', headers: { 'x-plato-job': jobKey() } }).catch(() => {}); }
  console.log('intel classify', JSON.stringify({ todo: todo.length, done, left }));
  return new Response('', { status: 202 });
};
