// Background job: put every brand in the intelligence index into one of Plato's sectors, using what it actually sells.
// Runs after an upload (up to 15 minutes). Only Plato's own server can start it.
import { store, claude, claudeText } from './_lib.mjs';
import { SECTORS20 } from './_sectors.mjs';
import { jobKey } from './intel.mjs';
export default async (req) => {
  if (req.headers.get('x-plato-job') !== jobKey()) return new Response('', { status: 401 });
  const s = await store(); const idx = (await s.get('intel2:index')) || []; const todo = idx.filter(x => !x.sec);
  const keys = Object.keys(SECTORS20); const t0 = Date.now(); let done = 0;
  for (let i = 0; i < todo.length && Date.now() - t0 < 13 * 60e3; i += 120) {
    const batch = todo.slice(i, i + 120);
    const q = `Put each UK advertiser below into the one sector that matches what it actually sells or does. Sectors: ${keys.map(k => k + ' (' + SECTORS20[k] + ')').join(', ')}.
A zoo, theme park, museum or venue is leisure. A gym or fitness brand is wellbeing. A council, university or NHS body is public. A law or accountancy firm is prof. If you are not sure, use your best judgement from the name.
Reply with JSON only: {"s":["sector key for each, in order"]}
${batch.map((x, n) => (n + 1) + '. ' + x.n).join('\n')}`;
    try { const r = await claude({ model: process.env.CLASSIFY_MODEL || 'claude-haiku-5-5', max_tokens: 1800, messages: [{ role: 'user', content: q }] }, 60000);
      if (!r.ok) continue; const j = JSON.parse((claudeText(await r.json()).match(/\{[\s\S]*\}/) || ['{}'])[0]);
      (j.s || []).forEach((k, n) => { if (batch[n] && SECTORS20[k]) { batch[n].sec = k; done++; } });
      await s.set('intel2:index', idx);
    } catch {}
  }
  console.log('intel classify', JSON.stringify({ todo: todo.length, done }));
  return new Response('', { status: 202 });
};
