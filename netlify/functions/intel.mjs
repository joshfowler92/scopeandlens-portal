// Pitch intelligence: a licensed data layer, kept apart from everything else so it can be gated, switched off or swapped.
// The data never ships in the portal's page. It lives here, and is only sent to people whose agency has it switched on.
//   GET               { enabled, rows, at, count } for people with access, otherwise { enabled:false, available }
//   POST { rows }     admin: replace the data (rows already parsed in the browser from the export)
//   POST { on }       admin: switch the whole layer on or off for everyone
//   DELETE            admin: remove the data
// Each agency is given access in Manage access (org.intel). Admins always see it.
import { CLS_V } from './_sectors.mjs';
import { json, bad, needUser, store, getOrgs , isFounder } from './_lib.mjs';
import { createHash } from 'node:crypto';
import { BLOCK, nkey, candidates, clearCut, confirm } from './_nielsen.mjs';
const FIELDS = ['id', 'prob', 'cover', 'country', 'adv', 'parent', 'brands', 'cat', 'holding', 'group', 'network', 'agency', 'last', 'pcover', 'move', 'assign', 'media', 'consult', 's26', 'off26', 'dig26', 'dshare', 's25'];
const NULLISH = /^(null|undefined|none|n\/?a|tbc|tba|unknown|not known|-+|—|0|\.)$/i;
const tidy = (r) => { const o = {}; FIELDS.forEach(k => { let v = r[k]; if (v == null || v === '') return; if (typeof v !== 'number') { v = String(v).replace(/\s+/g, ' ').trim().slice(0, 300); if (!v || NULLISH.test(v)) return; } o[k] = v; }); return o; };
// One row per brand and agency: the same advertiser named twice (different case, spacing or a trailing Ltd) is kept once, with the fullest details.
const key = (v) => String(v || '').toLowerCase().replace(/&/g, ' and ').replace(/\b(ltd|limited|plc|llc|inc|uk|group)\b\.?/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const filled = (r) => Object.keys(r).length + (+r.s26 || 0) / 1e6;
const nm = (v) => (v ? (/[a-z]/.test(v) && /[A-Z]/.test(v) ? 2 : 0) - (/\b(ltd|limited|plc)\b/i.test(v) ? 1 : 0) : -9);
const nice = (a, b) => (nm(a) >= nm(b) ? a : b);
export function cleanRows(rows) {
  const M = new Map();
  for (const raw of rows || []) { const r = tidy(raw); if (!r.adv) continue; const k = key(r.adv) + '|' + key(r.agency); const was = M.get(k);
    if (!was) M.set(k, r); else { const a = filled(r) >= filled(was) ? r : was, b = a === r ? was : r; const m = Object.assign({}, b, a); m.adv = nice(r.adv, was.adv); if (r.agency || was.agency) m.agency = nice(r.agency, was.agency); M.set(k, m); } }
  return [...M.values()];
}
export default async (req) => {
  const u = await needUser(req); if (!u) return bad('Sign in first', 401);
  const s = await store(); const cfg = (await s.get('intel:config')) || { on: false };
  const v2q = new URL(req.url).searchParams.get('v2');
  if (req.method === 'GET' && !v2q) {
    const meta = (await s.get('intel:meta')) || null;
    const org = (await getOrgs()).find(o => o.id === u.orgId);
    const access = isFounder(u) || !!(org && org.intel);
    if (!cfg.on || !access || !meta) return json({ enabled: false, available: !!meta, on: !!cfg.on, access, count: meta ? meta.count : 0 });
    return json({ enabled: true, rows: cleanRows((await s.get('intel:rows')) || []), at: meta.at, count: meta.count, on: true });
  }
  /* ── Plato Prospect & Pitch Intelligence (v2): one profile per brand, merged from Nielsen, COMvergence Spotlight and GAMA ── */
  const url = new URL(req.url);
  if (req.method === 'GET' && url.searchParams.get('v2')) {
    const org = (await getOrgs()).find(o => o.id === u.orgId); const access = isFounder(u) || !!(org && org.intel);
    const meta = (await s.get('intel2:meta')) || null;
    /* ticking an agency in Manage Access is enough: the old master switch no longer hides it from agencies you have switched on */
    if (!access || !meta) return json({ enabled: false, available: !!meta, why: !meta ? 'nodata' : 'access' });
    if (url.searchParams.get('v2') === 'index') { const nm = (await s.get('nl:meta')) || null; await clsKick(s); return json({ enabled: true, meta, nl: nm, index: (await s.get('intel2:index')) || [] }); }
    const keys = String(url.searchParams.get('k') || '').split('|').map(x => x.trim()).filter(Boolean).slice(0, 30); const out = {};
    const pitch = cleanRows((await s.get('intel:rows')) || []); const pk = (v) => String(v || '').toLowerCase().replace(/&/g, ' and ').replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\b(ltd|limited|plc|llp|llc|inc|corp|corporation|co|company|uk|u k|gb|group|holdings?|international|intl|the|sa|ag|gmbh|nv|bv|se|spa|ab|as|oy)\b/g, ' ').replace(/\s+/g, ' ').trim();
    const shards = {};
    for (const k of keys) { const sh = shardOf(k); if (!(sh in shards)) shards[sh] = (await s.get('intel2:p:' + sh)) || {}; const p = shards[sh][k];
      const rows = pitch.filter(r => pk(r.adv) === k || pk(r.parent) === k); if (p || rows.length) out[k] = { ...(p || { k }), pp: rows.slice(0, 12) }; }
    return json({ enabled: true, profiles: out });
  }
  /* match brands to their Nielsen advertiser: POST ?v2=match { items: [{ name, domain, sub, city }] } -> { m: { name: profile|null } } */
  if (req.method === 'POST' && url.searchParams.get('v2') === 'match') {
    const org = (await getOrgs()).find(o => o.id === u.orgId); const access = isFounder(u) || !!(org && org.intel);
    const nm = (await s.get('nl:meta')) || null; if (!access || !nm) return json({ enabled: false, m: {} });
    const b = await req.json().catch(() => null); const items = ((b && b.items) || []).filter(x => x && x.name).slice(0, 8);
    const ver = String(nm.at || '').replace(/\D/g, '').slice(0, 14); const out = {}; const todo = []; let keys = null; const blocks = {};
    const prof = async (i) => { const bi = Math.floor(i / BLOCK); if (!(bi in blocks)) blocks[bi] = (await s.get('nl:b:' + bi)) || []; return blocks[bi][i % BLOCK] || null; };
    for (const x of items) { const pk = nkey(x.name); if (!pk) { out[x.name] = null; continue; }
      const hit = await s.get('nlm:' + ver + ':' + pk); if (hit) { out[x.name] = hit.i == null ? null : await prof(hit.i); continue; }
      if (!keys) keys = (await s.get('nl:keys')) || [];
      const C = candidates(keys, x.name, x.domain); const cc = clearCut(x.name, C);
      if (cc) { await s.set('nlm:' + ver + ':' + pk, { i: cc.i, how: 'exact' }); out[x.name] = await prof(cc.i); continue; }
      for (const c of C) c.n = c.k.replace(/\b\w/g, m => m.toUpperCase());
      todo.push({ ...x, pk, C: C.slice(0, 6) }); }
    if (!keys) keys = (await s.get('nl:keys')) || []; const picks = await confirm(todo, keys);
    for (let n = 0; n < todo.length; n++) { const x = todo[n], p = picks[n]; if (p === undefined) { out[x.name] = null; continue; }
      await s.set('nlm:' + ver + ':' + x.pk, { i: p ? p.i : null, how: 'checked' }); out[x.name] = p ? await prof(p.i) : null; }
    return json({ enabled: true, m: out });
  }
  if (!isFounder(u)) return bad('Only Scope & Lens can manage this', 401);
  if (req.method === 'POST' && url.searchParams.get('v2')) {
    const b = await req.json().catch(() => null); if (!b) return bad('Bad request');
    if (b.step === 'index') { await s.set('intel2:index', (b.index || []).slice(0, 20000)); await s.set('intel2:meta', { at: new Date().toISOString(), count: (b.index || []).length, src: b.src || [], by: u.email, data: b.at || '' }); return json({ ok: true }); }
    if (b.step === 'nlkeys') { await s.set('nl:keys', b.keys || []); return json({ ok: true }); }
    if (b.step === 'nlblock') { if (!/^\d{1,3}$/.test(String(b.id))) return bad('Bad block'); await s.set('nl:b:' + b.id, b.adv || []); return json({ ok: true }); }
    if (b.step === 'nlmeta') { await s.set('nl:meta', { at: new Date().toISOString(), count: b.count || 0 }); return json({ ok: true }); }
    if (b.step === 'shard') { if (!/^[a-z0-9_]{1,2}$/.test(b.id || '')) return bad('Bad shard'); await s.set('intel2:p:' + b.id, b.profiles || {}); return json({ ok: true }); }
    if (b.step === 'classify') { const base = process.env.URL || 'https://scopeandlens.com';
      fetch(base + '/.netlify/functions/intel-classify-background', { method: 'POST', headers: { 'x-plato-job': jobKey() } }).catch(() => {}); return json({ ok: true, started: true }); }
    return bad('Unknown step');
  }
  if (req.method === 'POST') {
    const b = await req.json().catch(() => null); if (!b) return bad('Bad request');
    if ('on' in b) { await s.set('intel:config', { on: !!b.on, at: new Date().toISOString() }); return json({ ok: true, on: !!b.on }); }
    if (!Array.isArray(b.rows) || !b.rows.length) return bad('No rows found in that file');
    const rows = cleanRows(b.rows.slice(0, 5000));
    await s.set('intel:rows', rows); await s.set('intel:meta', { at: new Date().toISOString(), count: rows.length, by: u.email, name: String(b.name || '').slice(0, 120) });
    return json({ ok: true, count: rows.length });
  }
  if (req.method === 'DELETE') { await s.del('intel:rows'); await s.del('intel:meta'); return json({ ok: true }); }
  return bad('Method not allowed', 405);
};
export const shardOf = (k) => { const c = String(k || '_')[0]; return /[a-z0-9]/.test(c) ? c : '_'; };
async function clsKick(s) { try { if ((await s.get('intel2:clsv')) === CLS_V) return; const j = (await s.get('intel2:clsjob')) || {}; if (j.at && Date.now() - j.at < 16 * 60e3) return;
  await s.set('intel2:clsjob', { at: Date.now(), left: -1 }); const base = process.env.URL || 'https://scopeandlens.com';
  fetch(base + '/.netlify/functions/intel-classify-background', { method: 'POST', headers: { 'x-plato-job': jobKey() } }).catch(() => {}); } catch {} }
export const jobKey = () => createHash('sha256').update('intel-job:' + (process.env.SESSION_SECRET || 'x')).digest('hex').slice(0, 32);
export const config = { path: '/api/intel' };
