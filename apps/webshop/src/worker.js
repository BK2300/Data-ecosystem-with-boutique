/* Blomsterhuset: the server part (Cloudflare Worker).
   - Serves the shop (files in /public).
   - /api/... saves orders and wedding requests in the D1 database and gives the admin pages their data.
   The shop's own prices, products and delivery zones come from shop.js (made from the page by build_web.py),
   so the server always works out the price itself and never trusts the price the browser sends.
   When a payment has gone through, the customer gets a receipt by e-mail (receipt.js). */
import { P, ADD, BAND_P, zone } from './shop.js';
import { receiptMail, sendMail } from './receipt.js';

const SLOTS = ['10-12', '12-15', '15-18'];
const CER_TIMES = Array.from({ length: 17 }, (_, i) => String(9 + Math.floor(i / 2)).padStart(2, '0') + ':' + (i % 2 ? '30' : '00'));
const PLACES = ['Bolig', 'Arbejdsplads', 'Hospital eller plejehjem', 'Kirke eller kapel', 'Andet'];
const DOORS = ['Stil den ved døren', 'Tag den med tilbage til butikken'];
const ORDER_ST = ['ny', 'bundet', 'ude', 'leveret', 'hentet'];
const WED_ST = ['ny', 'ringet', 'aftalt', 'slut'];
const PEND_MIN = 20;               // an unpaid order holds its place in the day for 20 minutes
const MAX_AHEAD = 130;             // the calendar shows 16 weeks ahead
const SESSION_H = 12;              // admin login without "Husk mig"
const KEEP_DAYS = 30;              // admin login with "Husk mig"

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try {
      return await api(req, env, url, ctx);
    } catch (e) {
      console.error('api error', url.pathname, e && e.stack || e);
      return json({ error: 'server' }, 500);
    }
  },
  /* once a day: delete personal data that is no longer needed (see the privacy policy) */
  async scheduled(ev, env, ctx) {
    ctx.waitUntil(cleanup(env));
  },
};

/* ---------------------------------------------------------------- routes */
async function api(req, env, url, ctx) {
  const path = url.pathname.replace(/\/+$/, '');
  const m = req.method;
  if (m === 'POST') {
    // only our own pages may send data (protects the admin login cookie)
    const origin = req.headers.get('origin');
    if (origin && origin !== url.origin) return json({ error: 'origin' }, 403);
    if (!(req.headers.get('content-type') || '').includes('application/json')) return json({ error: 'type' }, 415);
  }
  if (m === 'GET' && path === '/api/days') return days(env);
  if (m === 'POST' && path === '/api/orders') return newOrder(req, env);
  let hit = path.match(/^\/api\/orders\/(BH-\d{1,9})\/sim$/);
  if (m === 'POST' && hit) return paySim(req, env, hit[1], ctx, url);
  if (m === 'POST' && path === '/api/weddings') return newWedding(req, env);
  if (m === 'POST' && path === '/api/admin/login') return login(req, env);
  if (m === 'POST' && path === '/api/admin/logout') return json({ ok: true }, 200, { 'set-cookie': cookie('', 0) });
  if (path.startsWith('/api/admin/')) {
    if (!(await authed(req, env))) return json({ error: 'login' }, 401);
    if (m === 'GET' && path === '/api/admin/data') return adminData(env);
    if (m === 'POST' && path === '/api/admin/sync') return adminSync(req, env);
    hit = path.match(/^\/api\/admin\/orders\/(BH-\d{1,9})\/receipt$/);
    if (m === 'POST' && hit) return resendReceipt(env, hit[1], url);
  }
  return json({ error: 'not found' }, 404);
}

/* ---------------------------------------------------------------- helpers */
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}
async function body(req, max = 20000) {
  const t = await req.text();
  if (t.length > max) throw new Bad('Beskeden er for lang.');
  try { return JSON.parse(t); } catch { throw new Bad('Ugyldige data.'); }
}
class Bad extends Error {}
const bad = (msg) => { throw new Bad(msg); };
const str = (v, max, min = 0) => {
  const s = typeof v === 'string' ? v.trim() : '';
  if (s.length < min || s.length > max) bad('Ugyldige data.');
  return s;
};
const digits = (s) => String(s || '').replace(/\D/g, '');
const phone = (v, need = true) => {
  const s = str(v, 30);
  if (!need && !s) return '';
  if (digits(s).length < 8) bad('Tjek telefonnummeret.');
  return s;
};
const ymdRe = /^\d{4}-\d{2}-\d{2}$/;
/* today's date in Copenhagen, as YYYY-MM-DD */
const cphDay = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Copenhagen' }).format(d);
const addDays = (ymd, n) => { const d = new Date(ymd + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const nowIso = () => new Date().toISOString();
const J = (s) => { if (s == null) return null; try { return JSON.parse(s); } catch { return null; } };

async function getCaps(env) {
  const r = await env.DB.prepare("SELECT value FROM settings WHERE key='caps'").first();
  const c = J(r && r.value) || {};
  return { def: Number.isInteger(c.def) ? c.def : 10, pick: !!c.pick, days: c.days || {}, lab: c.lab || {} };
}
const capFor = (caps, day) => (day in caps.days ? caps.days[day] : caps.def);

/* orders that hold a place on a day: paid, or waiting for payment for less than 20 minutes */
async function bookedByDay(env, caps, from, exceptId = '') {
  const since = new Date(Date.now() - PEND_MIN * 60000).toISOString();
  const { results } = await env.DB.prepare(
    `SELECT day, COUNT(*) AS n FROM orders
     WHERE day >= ?1 AND id != ?2 AND (pay = 'paid' OR (pay = 'pending' AND created_at > ?3)) AND (type != 'afh' OR ?4 = 1)
     GROUP BY day`).bind(from, exceptId, since, caps.pick ? 1 : 0).all();
  const out = {};
  for (const r of results) out[r.day] = r.n;
  return out;
}

/* ---------------------------------------------------------------- customers */
/* which days are full. Only the answer goes out, not how many orders there are */
async function days(env) {
  const caps = await getCaps(env);
  const from = addDays(cphDay(), 1);
  const n = await bookedByDay(env, caps, from);
  const full = new Set();
  for (const d of new Set([...Object.keys(n), ...Object.keys(caps.days)])) {
    if (d >= from && (n[d] || 0) >= capFor(caps, d)) full.add(d);
  }
  return json({ full: [...full].sort(), pick: caps.pick });
}

/* check an order from the checkout and work out the price ourselves */
function checkOrder(b) {
  const type = ['lev', 'afh', 'cer'].includes(b.type) ? b.type : bad('Ugyldige data.');
  const today = cphDay();
  const date = typeof b.date === 'string' && ymdRe.test(b.date) ? b.date : bad('Vælg en dag i kalenderen.');
  if (date < addDays(today, 1)) bad('Vi kan tidligst levere i morgen. Vælg en anden dag.');
  if (date > addDays(today, MAX_AHEAD)) bad('Vælg en dag i kalenderen.');
  const s = b.sender || {};
  const sender = { n: str(s.n, 100, 1), e: str(s.e, 200, 3), t: phone(s.t) };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender.e)) bad('Tjek e-mailadressen.');

  // lines in the basket
  if (!Array.isArray(b.lines) || !b.lines.length || b.lines.length > 30) bad('Kurven er tom.');
  const items = [];
  let bouquets = 0, wine = false;
  for (const l of b.lines) {
    const qty = Number.isInteger(l && l.qty) && l.qty >= 1 && l.qty <= 50 ? l.qty : bad('Ugyldigt antal.');
    const p = P.find((x) => x.id === l.id), a = ADD.find((x) => x.id === l.id);
    if (p) {
      bouquets++;
      let band = null;
      if (l.band) {
        if (p.c !== 'baare') bad('Sørgebånd kan kun vælges til bårebuketter.');
        band = { t: str(l.band.t, 80, 1), f: str(l.band.f || '', 80) };
      }
      const sub = band ? 'Bånd: "' + band.t + '"' + (band.f ? ', fra ' + band.f : '') : '';
      items.push({ n: p.n, s: sub, q: qty, p: (p.p + (band ? BAND_P : 0)) * qty });
    } else if (a) {
      let opt = '';
      if (a.o) { opt = typeof l.opt === 'string' && a.o.includes(l.opt) ? l.opt : bad('Vælg en type.'); }
      if (a.g === 'vin') wine = true;
      items.push({ n: a.n, s: opt.toLowerCase(), q: qty, p: a.p * qty });
    } else bad('En vare findes ikke længere. Tjek kurven.');
  }
  if (!bouquets) bad('Kort og vin bliver leveret sammen med en buket. Vælg også en buket.');
  if (wine && b.age !== true) bad('Vi sælger kun vin til personer over 18 år.');

  // where it goes
  let rec = null, cer = null, door = '', note = '', slot = '', fee = 0, z = null;
  if (type !== 'afh') {
    const r = b.rec || {};
    const pc = /^\d{4}$/.test(String(r.pc || '').trim()) ? String(r.pc).trim() : bad('Skriv et postnummer med 4 cifre.');
    z = zone(pc);
    if (!z) bad('Vi kender ikke postnummeret. Tjek, at det er rigtigt.');
    fee = z.p;
    if (type === 'lev') {
      const unk = r.unk === true;
      rec = { n: str(r.n, 100, 1), a: str(r.a, 150, 1), e: str(r.e, 60), k: str(r.k || '', 60), pc, by: str(r.by, 60, 1),
        typ: PLACES.includes(r.typ) ? r.typ : 'Andet', t: unk ? '' : phone(r.t), unk };
      door = DOORS.includes(b.door) ? b.door : bad('Vælg hvad vi skal gøre, hvis ingen åbner døren.');
      note = str(b.note || '', 200);
      slot = SLOTS.includes(b.slot) ? b.slot : bad('Vælg et tidsrum.');
    } else {
      rec = { n: '', a: str(r.a, 150, 1), e: '', k: '', pc, by: str(r.by, 60, 1), typ: 'Kirke eller kapel', t: '', unk: false };
      const c = b.cer || {};
      cer = { an: str(c.an, 100, 1), kk: str(c.kk, 120, 1), tid: CER_TIMES.includes(c.tid) ? c.tid : bad('Vælg tidspunktet for bisættelsen.') };
    }
  }
  const card = b.card ? { t: str(b.card.t, 200, 1), name: b.card.name === true } : null;
  const total = items.reduce((s, i) => s + i.p, 0) + fee;
  return { type, date, slot, sender, rec, door, note, card, cer, items, fee, zone: z ? z.z : null, total, lang: b.lang === 'en' ? 'en' : 'da' };
}

/* one order, or several bouquets to different people: then the body has `deliveries`, and every delivery becomes
   its own order (its own sheet for the shop), with one payment for them all */
async function newOrder(req, env) {
  let list;
  try {
    const b = await body(req, 60000);
    if (Array.isArray(b.deliveries)) {
      if (b.deliveries.length < 2 || b.deliveries.length > 10) bad('Ugyldige data.');
      list = b.deliveries.map((d) => {
        if (!d || !['lev', 'cer'].includes(d.type)) bad('Ugyldige data.');
        return checkOrder({ ...d, sender: b.sender, age: b.age, lang: b.lang });
      });
    } else list = [checkOrder(b)];
  } catch (e) { if (e instanceof Bad) return json({ error: 'invalid', msg: e.message }, 400); throw e; }
  // room on each day, counting the deliveries of this purchase too
  const caps = await getCaps(env);
  const n = await bookedByDay(env, caps, list.reduce((a, o) => (o.date < a ? o.date : a), list[0].date));
  for (const o of list) {
    if (o.type === 'afh' && !caps.pick) continue;
    if ((n[o.date] || 0) >= capFor(caps, o.date)) return json({ error: 'full', day: o.date }, 409);
    n[o.date] = (n[o.date] || 0) + 1;
  }
  const c = await env.DB.prepare("UPDATE counters SET value = value + ?1 WHERE name = 'order' RETURNING value").bind(list.length).first();
  const ids = list.map((_, i) => 'BH-' + (c.value - list.length + 1 + i));
  const many = list.length > 1, at = nowIso();
  await env.DB.batch(list.map((o, i) => env.DB.prepare(
    `INSERT INTO orders (id, created_at, lang, pay, status, type, day, slot, sender_name, sender_email, sender_phone,
      items, fee, zone, total, recipient, door, note, card, ceremony, grp, grp_n, grp_of)
     VALUES (?1, ?2, ?3, 'pending', 'ny', ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19, ?20, ?21)`)
    .bind(ids[i], at, o.lang, o.type, o.date, o.slot, o.sender.n, o.sender.e, o.sender.t,
      JSON.stringify(o.items), o.fee, o.zone, o.total, o.rec && JSON.stringify(o.rec), o.door, o.note,
      o.card && JSON.stringify(o.card), o.cer && JSON.stringify(o.cer), many ? ids[0] : null, many ? i + 1 : null, many ? list.length : null)));
  const orders = list.map((o, i) => ({ id: ids[i], items: o.items, fee: o.fee, zone: o.zone, total: o.total }));
  return json({ id: ids[0], items: list[0].items, fee: list[0].fee, zone: list[0].zone,
    total: list.reduce((s, o) => s + o.total, 0), orders });
}

/* PROTOTYPE ONLY: the test payment window. With real MobilePay this is replaced by MobilePay telling us
   (a webhook) that the money is reserved; the browser can then no longer mark an order as paid. */
async function paySim(req, env, id, ctx, url) {
  if (env.PROTOTYPE !== '1') return json({ error: 'not found' }, 404);
  const b = await body(req, 200);
  const since = new Date(Date.now() - PEND_MIN * 60000).toISOString();
  // an order, or all the orders of one purchase (id is then the first order number)
  if (b.res === 'ok') {
    const { results } = await env.DB.prepare(
      "UPDATE orders SET pay = 'paid', paid_at = ?2 WHERE (id = ?1 OR grp = ?1) AND pay = 'pending' AND created_at > ?3 RETURNING id, grp_n")
      .bind(id, nowIso(), since).all();
    if (!results.length) return json({ error: 'expired' }, 409);
    results.sort((a, z) => (a.grp_n || 0) - (z.grp_n || 0));
    const year = cphDay().slice(0, 4);
    const c = await env.DB.prepare(
      "INSERT INTO counters (name, value) VALUES (?1, ?2) ON CONFLICT(name) DO UPDATE SET value = value + ?2 RETURNING value")
      .bind('invoice-' + year, results.length).first();
    const invs = results.map((_, i) => year + '-' + String(c.value - results.length + 1 + i).padStart(4, '0'));
    await env.DB.batch(results.map((r, i) => env.DB.prepare('UPDATE orders SET invoice_no = ?2 WHERE id = ?1').bind(r.id, invs[i])));
    // the receipt goes out in the background, so the customer does not wait for the e-mail service
    ctx.waitUntil(sendReceipt(env, id, siteOf(env, url)).catch((e) => console.error('receipt', id, e && e.message)));
    return json({ ok: true, inv: invs[0], invs });
  }
  if (b.res === 'no') {
    await env.DB.prepare("UPDATE orders SET pay = 'failed' WHERE (id = ?1 OR grp = ?1) AND pay = 'pending'").bind(id).run();
  }
  return json({ ok: true });
}

async function newWedding(req, env) {
  let w;
  try {
    const b = await body(req, 5000);
    const d = typeof b.d === 'string' && ymdRe.test(b.d) ? b.d : bad('Skriv datoen for brylluppet.');
    if (d < addDays(cphDay(), 1) || d > addDays(cphDay(), 3 * 366)) bad('Vælg en dato frem i tiden.');
    w = { n: str(b.n, 100, 1), t: phone(b.t), d, m: str(b.m || '', 2000), sms: b.sms === true };
  } catch (e) { if (e instanceof Bad) return json({ error: 'invalid', msg: e.message }, 400); throw e; }
  const id = 'W-' + crypto.randomUUID().slice(0, 8);
  await env.DB.prepare('INSERT INTO weddings (id, created_at, names, phone, wedding_day, message, sms_first) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)')
    .bind(id, nowIso(), w.n, w.t, w.d, w.m, w.sms ? 1 : 0).run();
  return json({ ok: true });
}

/* ---------------------------------------------------------------- receipts by e-mail */
const siteOf = (env, url) => env.SITE_URL || url.origin;
/* send the receipt for a paid purchase once: one order, or all the orders of one purchase in one e-mail.
   Returns what happened: 'cloudflare' or 'resend' (sent), 'off' (e-mail is turned off), 'done' (already sent) or
   'unpaid'. If sending fails, the orders are left open so the receipt can be sent again. */
async function sendReceipt(env, id, site, again = false) {
  const at = nowIso();
  const one = await env.DB.prepare('SELECT grp FROM orders WHERE id = ?1').bind(id).first();
  const lead = (one && one.grp) || id;
  // take the orders first, so two requests at the same time never send two e-mails
  const { results: rows } = await env.DB.prepare(
    `UPDATE orders SET receipt_at = ?2 WHERE (id = ?1 OR grp = ?1) AND pay = 'paid' AND invoice_no IS NOT NULL AND (receipt_at IS NULL OR ?3 = 1) RETURNING *`)
    .bind(lead, at, again ? 1 : 0).all();
  if (!rows.length) {
    const r = await env.DB.prepare('SELECT pay, receipt_at FROM orders WHERE id = ?1').bind(id).first();
    return r && r.pay === 'paid' && r.receipt_at ? 'done' : 'unpaid';
  }
  rows.sort((a, z) => (a.grp_n || 0) - (z.grp_n || 0));
  const undo = () => env.DB.prepare('UPDATE orders SET receipt_at = NULL WHERE (id = ?1 OR grp = ?1) AND receipt_at = ?2').bind(lead, at).run();
  let via;
  try {
    via = await sendMail(env, receiptMail(rows, { site, replyTo: env.MAIL_REPLY_TO || '' }), `receipt/${lead}/${at}`);
  } catch (e) {
    await undo();
    throw e;
  }
  if (!via) { await undo(); return 'off'; }
  console.log('receipt sent', rows.map((r) => r.id).join(','), via);  // only order numbers go in the log, never the e-mail address
  return via;
}
async function resendReceipt(env, id, url) {
  try {
    const r = await sendReceipt(env, id, siteOf(env, url), true);
    if (r === 'unpaid') return json({ error: 'unpaid' }, 409);
    if (r === 'off') return json({ error: 'off' }, 503);
    const row = await env.DB.prepare('SELECT receipt_at FROM orders WHERE id = ?1').bind(id).first();
    return json({ ok: true, via: r, at: row && row.receipt_at });
  } catch (e) {
    console.error('receipt', id, e && e.message);
    return json({ error: 'mail' }, 502);
  }
}

/* ---------------------------------------------------------------- admin login */
const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function hmac(env, text) {
  // the key comes from the admin password: changing the password logs everybody out
  const key = await crypto.subtle.importKey('raw', enc.encode('bh-admin|' + env.ADMIN_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}
async function sameText(a, b) {
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < u.length; i++) d |= u[i] ^ v[i];
  return d === 0;
}
const cookie = (val, maxAge) =>
  `bh_adm=${val}; Path=/api; HttpOnly; Secure; SameSite=Strict${maxAge === 0 ? '; Max-Age=0' : maxAge ? '; Max-Age=' + maxAge : ''}`;

async function login(req, env) {
  if (!env.ADMIN_PASSWORD) return json({ error: 'no password set' }, 503);
  const b = await body(req, 1000).catch(() => ({}));
  const ip = req.headers.get('cf-connecting-ip') || 'local';
  const key = 'login-fail:' + ip;
  const rec = J((await env.DB.prepare('SELECT value FROM settings WHERE key = ?1').bind(key).first() || {}).value) || { n: 0, t: 0 };
  const fresh = Date.now() - rec.t < 15 * 60000;
  if (fresh && rec.n >= 8) return json({ error: 'too many' }, 429);
  const okUser = String(b.u || '').trim().toLowerCase() === String(env.ADMIN_USER || 'tuski').toLowerCase();
  const okPass = await sameText(String(b.p || ''), env.ADMIN_PASSWORD);
  if (!okUser || !okPass) {
    await env.DB.prepare('INSERT INTO settings (key, value) VALUES (?1, ?2) ON CONFLICT(key) DO UPDATE SET value = ?2')
      .bind(key, JSON.stringify({ n: (fresh ? rec.n : 0) + 1, t: Date.now() })).run();
    await new Promise((r) => setTimeout(r, 400));
    return json({ error: 'login' }, 401);
  }
  await env.DB.prepare('DELETE FROM settings WHERE key = ?1').bind(key).run();
  const keep = b.keep === true;
  const exp = Date.now() + (keep ? KEEP_DAYS * 864e5 : SESSION_H * 36e5);
  const payload = b64u(enc.encode(JSON.stringify({ exp })));
  const tok = payload + '.' + (await hmac(env, payload));
  return json({ ok: true }, 200, { 'set-cookie': cookie(tok, keep ? KEEP_DAYS * 86400 : undefined) });
}
async function authed(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)bh_adm=([\w-]+)\.([\w-]+)/);
  if (!m) return false;
  if (!(await sameText(m[2], await hmac(env, m[1])))) return false;
  try {
    const { exp } = JSON.parse(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof exp === 'number' && exp > Date.now();
  } catch { return false; }
}

/* ---------------------------------------------------------------- admin data */
/* after 12 months the recipient's details are deleted; the admin pages then show this instead */
const GONE_REC = { n: '(slettet efter 12 måneder)', a: '', e: '', k: '', pc: '', by: '', typ: '', t: '', unk: true };
const GONE_CER = { an: '(slettet)', kk: '(slettet)', tid: '' };
/* the admin pages use the same shape as the prototype, so the page code stays the same */
const toPage = (r) => ({
  id: r.id, ts: r.created_at, pay: r.pay, paidAt: r.paid_at, st: r.status, type: r.type, date: r.day, slot: r.slot || '',
  sender: { n: r.sender_name, e: r.sender_email, t: r.sender_phone }, rec: J(r.recipient) || (r.type !== 'afh' ? GONE_REC : null),
  door: r.door || '', note: r.note || '', card: J(r.card), cer: J(r.ceremony) || (r.type === 'cer' ? GONE_CER : null),
  items: J(r.items) || [], fee: r.fee, zone: r.zone, inv: r.invoice_no || undefined,
  prt: r.printed_at || undefined, lang: r.lang, rcpt: r.receipt_at || undefined,
  grp: r.grp || undefined, grpN: r.grp_n || undefined, grpOf: r.grp_of || undefined,
});
async function adminData(env) {
  const since = new Date(Date.now() - 400 * 864e5).toISOString();
  const [o, w, caps] = await Promise.all([
    env.DB.prepare('SELECT * FROM orders WHERE created_at >= ?1 OR day >= ?2 ORDER BY created_at').bind(since, addDays(cphDay(), -400)).all(),
    env.DB.prepare('SELECT * FROM weddings ORDER BY created_at DESC LIMIT 500').all(),
    getCaps(env),
  ]);
  const wed = w.results.map((r) => ({ id: r.id, ts: r.created_at, n: r.names, t: r.phone, d: r.wedding_day, m: r.message || '', sms: !!r.sms_first, st: r.status }));
  return json({ v: 1, orders: o.results.map(toPage), caps, wed, now: nowIso() });
}

async function adminSync(req, env) {
  const b = await body(req, 200000);
  const st = [];
  for (const x of Array.isArray(b.orders) ? b.orders.slice(0, 500) : []) {
    if (typeof x.id !== 'string') continue;
    if (ORDER_ST.includes(x.st)) st.push(env.DB.prepare('UPDATE orders SET status = ?2 WHERE id = ?1').bind(x.id, x.st));
    // money back: only from 'paid' to 'refunded' (the real version also asks MobilePay to pay it back)
    if (x.pay === 'refunded') st.push(env.DB.prepare("UPDATE orders SET pay = 'refunded' WHERE id = ?1 AND pay = 'paid'").bind(x.id));
    if (x.prt === null || (typeof x.prt === 'string' && !isNaN(Date.parse(x.prt))))
      st.push(env.DB.prepare('UPDATE orders SET printed_at = ?2 WHERE id = ?1 AND invoice_no IS NOT NULL').bind(x.id, x.prt));
  }
  for (const x of Array.isArray(b.wed) ? b.wed.slice(0, 500) : []) {
    if (typeof x.id === 'string' && WED_ST.includes(x.st)) st.push(env.DB.prepare('UPDATE weddings SET status = ?2 WHERE id = ?1').bind(x.id, x.st));
  }
  if (b.caps) {
    const c = b.caps, days = {}, lab = {};
    const def = Number.isInteger(c.def) && c.def >= 0 && c.def <= 200 ? c.def : 10;
    for (const [d, n] of Object.entries(c.days || {}).slice(0, 400)) if (ymdRe.test(d) && Number.isInteger(n) && n >= 0 && n <= 500) days[d] = n;
    for (const [d, s] of Object.entries(c.lab || {}).slice(0, 400)) if (ymdRe.test(d) && typeof s === 'string') lab[d] = s.slice(0, 40);
    st.push(env.DB.prepare("INSERT INTO settings (key, value) VALUES ('caps', ?1) ON CONFLICT(key) DO UPDATE SET value = ?1")
      .bind(JSON.stringify({ def, pick: !!c.pick, days, lab })));
  }
  if (st.length) await env.DB.batch(st);
  return json({ ok: true, n: st.length });
}

/* ---------------------------------------------------------------- daily clean-up */
async function cleanup(env) {
  const today = cphDay(), yearAgo = addDays(today, -365), y = +today.slice(0, 4);
  await env.DB.batch([
    // recipient, card and ribbon text, note: 12 months after delivery (the invoice itself stays)
    env.DB.prepare('UPDATE orders SET recipient = NULL, card = NULL, ceremony = NULL, note = NULL, door = NULL, wiped_at = ?2 WHERE wiped_at IS NULL AND day < ?1').bind(yearAgo, nowIso()),
    // orders that were never paid: after 30 days
    env.DB.prepare("DELETE FROM orders WHERE pay IN ('pending', 'failed') AND created_at < ?1").bind(new Date(Date.now() - 30 * 864e5).toISOString()),
    // everything else: 5 years after the end of the financial year (bogføringsloven)
    env.DB.prepare('DELETE FROM orders WHERE created_at < ?1').bind(`${y - 5}-01-01`),
    // wedding requests: 12 months after the wedding
    env.DB.prepare('DELETE FROM weddings WHERE wedding_day < ?1').bind(yearAgo),
    env.DB.prepare("DELETE FROM settings WHERE key LIKE 'login-fail:%'"),
  ]);
}
