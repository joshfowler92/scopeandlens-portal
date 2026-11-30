// Does this company's domain take email? Looks up its mail servers (MX records). It cannot see inside a mailbox,
// so the portal says "the domain takes email", never "this address is real".
import { promises as dns } from 'node:dns';
import { json, bad, needUser, limited } from './_lib.mjs';
export default async (req) => {
  const u = await needUser(req); if (!u) return bad('Sign in first', 401);
  if (await limited('mx:' + u.email, 300, 3600)) return bad('Too many checks. Try again later.', 429);
  const d = String(new URL(req.url).searchParams.get('d') || '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '').trim();
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)) return bad('Which domain?');
  try { const r = await dns.resolveMx(d); const hosts = (r || []).sort((a, b) => a.priority - b.priority).map(x => x.exchange);
    const via = hosts.some(h => /google|googlemail/i.test(h)) ? 'Google Workspace' : hosts.some(h => /outlook|microsoft/i.test(h)) ? 'Microsoft 365' : hosts.some(h => /mimecast/i.test(h)) ? 'Mimecast' : hosts.some(h => /pphosted|proofpoint/i.test(h)) ? 'Proofpoint' : '';
    return json({ d, mx: hosts.length > 0, via }, 200, { 'Cache-Control': 'public, max-age=86400' });
  } catch { return json({ d, mx: false, via: '' }); }
};
export const config = { path: '/api/mx' };
