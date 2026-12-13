/* Blomsterhuset: the receipt e-mail a customer gets when the payment has gone through.
   receiptMail() only builds the e-mail from an order row (easy to test on its own).
   sendMail() hands it to the e-mail service chosen with the MAIL_VIA setting:
     "cloudflare"  Cloudflare Email Service, through the send_email binding EMAIL (needs Workers Paid)
     "resend"      Resend, with the secret RESEND_API_KEY (free plan: 100 e-mails a day)
     not set       nothing is sent; only the order number is written to the log
   The e-mail is also the simplified invoice: shop name, address and CVR, invoice number, date, goods, price and VAT. */
import { EN_N } from './shop.js';

const SHOP = {
  name: 'Blomsterhuset',
  addr: 'Holmbladsgade 11, 2300 København S',
  tel: '32 54 30 64',
  telHref: 'tel:+4532543064',
  cvr: '20795700',
};

const T = {
  da: {
    locale: 'da-DK',
    subject: (id) => `Kvittering for ordre ${id} | Blomsterhuset`,
    pre: 'Tak for din bestilling. Her er din kvittering.',
    hi: (n) => `Tak for din bestilling, ${n}`,
    lead: 'Vi har fået din betaling med MobilePay. Gem gerne denne e-mail. Den er din kvittering.',
    orderNo: 'Ordrenummer', invNo: 'Fakturanummer', paid: 'Betalt', orderNos: 'Ordrenumre', invNos: 'Fakturanumre',
    bouquet: (i, n, id) => `Buket ${i} af ${n} (${id})`, totalHead: 'I alt',
    ordered: 'Det har du bestilt',
    fee: (z) => 'Levering' + (z ? ', zone ' + z : ''),
    pickup: 'Afhentning i butikken',
    total: 'I alt, betalt med MobilePay',
    vat: 'Heraf moms (25 %)',
    secLev: 'Levering', secAfh: 'Afhentning', secCer: 'Til bisættelsen',
    lev: (d, s) => `${d}${s ? ' mellem kl. ' + s.replace('-', ' og ') : ''}.`,
    afh: (d) => `${d} i butikken på Holmbladsgade 11. Vi har åbent mandag-fredag 9:30-18:30, lørdag 10:00-18:00 og søndag 10:00-17:00.`,
    cer: (d, t) => `${d}, i god tid før bisættelsen kl. ${t}.`,
    to: 'Til', deceased: 'Afdøde', church: 'Kirke eller kapel', door: 'Hvis ingen åbner',
    card: 'Kort', from: 'fra',
    ribbon: (t, f) => `Bånd: "${t}"${f ? ', fra ' + f : ''}`,
    help: `Har du spørgsmål, eller er der en fejl i ordren? Ring til os på ${SHOP.tel}, og husk dit ordrenummer.`,
    reply: 'Du kan også bare svare på denne e-mail.',
    terms: 'Handelsbetingelser', privacy: 'Privatlivspolitik',
    cvr: 'CVR-nr.',
    tagline: 'Buketter fra Holmbladsgade, Amagerbro',
  },
  en: {
    locale: 'en-GB',
    subject: (id) => `Receipt for order ${id} | Blomsterhuset`,
    pre: 'Thank you for your order. Here is your receipt.',
    hi: (n) => `Thank you for your order, ${n}`,
    lead: 'We have received your MobilePay payment. Please keep this email. It is your receipt.',
    orderNo: 'Order number', invNo: 'Invoice number', paid: 'Paid', orderNos: 'Order numbers', invNos: 'Invoice numbers',
    bouquet: (i, n, id) => `Bouquet ${i} of ${n} (${id})`, totalHead: 'Total',
    ordered: 'Your order',
    fee: (z) => 'Delivery' + (z ? ', zone ' + z : ''),
    pickup: 'Pickup in the shop',
    total: 'Total, paid with MobilePay',
    vat: 'Of which VAT (25%)',
    secLev: 'Delivery', secAfh: 'Pickup', secCer: 'For the funeral',
    lev: (d, s) => `${d}${s ? ' between ' + s.replace('-', ':00 and ') + ':00' : ''}.`,
    afh: (d) => `${d} in the shop at Holmbladsgade 11. We are open Monday-Friday 9:30-18:30, Saturday 10:00-18:00 and Sunday 10:00-17:00.`,
    cer: (d, t) => `${d}, in good time before the funeral at ${t}.`,
    to: 'To', deceased: 'Deceased', church: 'Church or chapel', door: 'If nobody answers',
    card: 'Card', from: 'from',
    ribbon: (t, f) => `Ribbon: "${t}"${f ? ', from ' + f : ''}`,
    help: `Any questions, or something wrong with the order? Call us on ${SHOP.tel} and have your order number ready.`,
    reply: 'You can also just reply to this email.',
    terms: 'Terms and conditions', privacy: 'Privacy policy',
    cvr: 'CVR no.',
    tagline: 'Bouquets from Holmbladsgade, Amagerbro',
  },
};
/* the door choices are saved in Danish; these are the English words for them */
const DOOR_EN = { 'Stil den ved døren': 'Leave it by the door', 'Tag den med tilbage til butikken': 'Take it back to the shop' };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const J = (s) => { if (s == null) return null; try { return JSON.parse(s); } catch { return null; } };
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

function money(n, t) {
  return n.toLocaleString(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' kr.';
}
function longDay(ymd, t) {
  const d = new Date(ymd + 'T12:00:00Z');
  return cap(new Intl.DateTimeFormat(t.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Copenhagen' }).format(d));
}
function shortDay(iso, t) {
  return new Intl.DateTimeFormat(t.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Copenhagen' }).format(new Date(iso));
}
/* a basket line in the customer's language. The server saves lines in Danish, so English is looked up here */
function line(i, lang, t) {
  if (lang !== 'en') return { n: i.n, s: i.s || '' };
  let s = i.s || '';
  const rib = s.match(/^Bånd: "(.*)"(?:, fra (.*))?$/);
  if (rib) s = t.ribbon(rib[1], rib[2]);
  else if (s) s = (EN_N[cap(s)] || s).toLowerCase();
  return { n: EN_N[i.n] || i.n, s };
}

/* one order: what was bought, and where and when it goes */
function part(row, lang, t) {
  const items = J(row.items) || [], rec = J(row.recipient), card = J(row.card), cer = J(row.ceremony);
  const day = longDay(row.day, t);
  const where = [];
  let whenHead, when;
  if (row.type === 'lev') {
    whenHead = t.secLev; when = t.lev(day, row.slot);
    if (rec) where.push([t.to, `${rec.n}, ${rec.a}${rec.e ? ', ' + rec.e : ''}, ${rec.pc} ${rec.by}`]);
    if (row.door) where.push([t.door, lang === 'en' ? DOOR_EN[row.door] || row.door : row.door]);
  } else if (row.type === 'cer') {
    whenHead = t.secCer; when = t.cer(day, cer ? cer.tid : '');
    if (cer) where.push([t.deceased, cer.an], [t.church, `${cer.kk}, ${rec ? rec.a + ', ' + rec.pc + ' ' + rec.by : ''}`]);
  } else {
    whenHead = t.secAfh; when = t.afh(day);
  }
  return {
    id: row.id, inv: row.invoice_no || '', fee: row.fee || 0, total: row.total, whenHead, when, where,
    lines: items.map((i) => ({ ...line(i, lang, t), q: i.q, p: i.p })),
    feeLine: row.type === 'afh' ? t.pickup : t.fee(row.zone),
    cardText: card ? `"${card.t}"${card.name ? ` (${t.from} ${row.sender_name})` : ''}` : '',
  };
}

/* rows: the paid order from the database, or all the orders of one purchase (several bouquets to different people,
   one order each). site: e.g. https://blomsterhusetkbh.dk */
export function receiptMail(rows, { site = '', replyTo = '' } = {}) {
  rows = Array.isArray(rows) ? rows : [rows];
  const row = rows[0], lang = row.lang === 'en' ? 'en' : 'da', t = T[lang];
  const parts = rows.map((r) => part(r, lang, t)), many = parts.length > 1;
  const ids = parts.map((x) => x.id).join(', ');
  const total = parts.reduce((s, x) => s + x.total, 0), vat = total * 0.2;
  const first = String(row.sender_name || '').trim().split(/\s+/)[0] || '';
  const facts = [[many ? t.orderNos : t.orderNo, ids], [many ? t.invNos : t.invNo, parts.map((x) => x.inv).join(', ')],
    [t.paid, row.paid_at ? shortDay(row.paid_at, t) : '']];
  const link = (path, label) => (site ? `<a href="${esc(site)}/#/${path}" style="color:#1d7357">${esc(label)}</a>` : esc(label));

  /* ---- the HTML e-mail: tables and inline styles, so it looks the same in Gmail, Outlook and Apple Mail */
  const F = "font-family:Jost,'Helvetica Neue',Helvetica,Arial,sans-serif";
  const td = (s, extra = '') => `<td style="${F};font-size:15px;line-height:1.5;color:#14271e;padding:6px 0;${extra}">${s}</td>`;
  const row2 = (a, b, extra = '') => `<tr>${td(a, extra)}${td(b, 'text-align:right;white-space:nowrap;padding-left:16px;' + extra)}</tr>`;
  const h2 = (s) => `<h2 style="${F};font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#53675d;font-weight:600;margin:28px 0 8px">${esc(s)}</h2>`;
  const p = (s, extra = '') => `<p style="${F};font-size:15px;line-height:1.55;color:#14271e;margin:0 0 8px;${extra}">${s}</p>`;
  const tbl = (r) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${r}</table>`;
  const line2 = 'border-bottom:1px solid #ebe5d9';
  const totals = row2(`<b>${esc(t.total)}</b>`, `<b>${money(total, t)}</b>`, 'font-size:16px;padding-top:12px')
    + row2(esc(t.vat), money(vat, t), 'font-size:13px;color:#53675d;padding-top:0');
  const lab = (a, b) => p(`<span style="color:#53675d">${esc(a)}:</span> ${esc(b)}`);
  const partHtml = (x, i) => h2(many ? t.bouquet(i + 1, parts.length, x.id) : t.ordered)
    + tbl(x.lines.map((l) => row2(`${l.q} x ${esc(l.n)}${l.s ? `<br><span style="color:#53675d;font-size:13px">${esc(l.s)}</span>` : ''}`, money(l.p, t), line2)).join('')
      + row2(esc(x.feeLine), money(x.fee, t), line2) + (many ? '' : totals))
    + (many
      ? `<div style="margin-top:10px">${lab(x.whenHead, x.when)}${x.where.map(([a, b]) => lab(a, b)).join('')}${x.cardText ? lab(t.card, x.cardText) : ''}</div>`
      : h2(x.whenHead) + p(esc(x.when)) + x.where.map(([a, b]) => lab(a, b)).join('') + (x.cardText ? h2(t.card) + p(esc(x.cardText)) : ''));

  const html = `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<title>${esc(t.subject(ids))}</title></head>
<body style="margin:0;padding:0;background:#efe9de">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(t.pre)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efe9de"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#12261d;padding:26px 28px">
 <div style="${F};font-size:20px;letter-spacing:.32em;color:#f3ecdf;font-weight:600">BLOMSTERHUSET</div>
 <div style="${F};font-size:13px;color:#a8ccb9;margin-top:6px">${esc(t.tagline)}</div>
</td></tr>
<tr><td style="padding:28px">
 <h1 style="${F};font-size:24px;line-height:1.25;color:#10231b;font-weight:500;margin:0 0 10px">${esc(t.hi(first))}</h1>
 ${p(esc(t.lead), 'color:#3c5047')}
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;background:#f8f5ef;border-radius:10px">
  <tr><td style="padding:8px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
   ${facts.map(([a, b]) => row2(esc(a), `<b>${esc(b)}</b>`, 'font-size:14px;padding:4px 0')).join('')}
  </table></td></tr>
 </table>
 ${parts.map(partHtml).join('')}
 ${many ? h2(t.totalHead) + tbl(totals) : ''}
 <div style="border-top:1px solid #ebe5d9;margin-top:28px;padding-top:18px">
  ${p(esc(t.help).replace(SHOP.tel, `<a href="${SHOP.telHref}" style="color:#1d7357;font-weight:600;white-space:nowrap">${SHOP.tel}</a>`))}
  ${replyTo ? p(esc(t.reply), 'color:#3c5047') : ''}
 </div>
</td></tr>
<tr><td style="background:#f8f5ef;padding:18px 28px">
 ${p(`${SHOP.name}, ${esc(SHOP.addr)}. ${t.cvr} ${SHOP.cvr}.`, 'font-size:12px;color:#53675d')}
 ${p(`${link('handelsbetingelser', t.terms)} &middot; ${link('privatliv', t.privacy)}`, 'font-size:12px;margin:0')}
</td></tr>
</table>
</td></tr></table>
</body></html>`;

  /* ---- the same in plain text, for mail programs that do not show HTML */
  const partText = (x, i) => [
    (many ? t.bouquet(i + 1, parts.length, x.id) : t.ordered).toUpperCase(),
    ...x.lines.map((l) => `${l.q} x ${l.n}${l.s ? ' (' + l.s + ')' : ''}: ${money(l.p, t)}`),
    `${x.feeLine}: ${money(x.fee, t)}`,
    ...(many ? [] : [`${t.total}: ${money(total, t)}`, `${t.vat}: ${money(vat, t)}`]), '',
    many ? `${x.whenHead}: ${x.when}` : x.whenHead.toUpperCase(), ...(many ? [] : [x.when]),
    ...x.where.map(([a, b]) => `${a}: ${b}`),
    ...(x.cardText ? (many ? [`${t.card}: ${x.cardText}`] : ['', t.card.toUpperCase(), x.cardText]) : []), '',
  ];
  const text = [
    'BLOMSTERHUSET', '',
    t.hi(first), t.lead, '',
    ...facts.map(([a, b]) => `${a}: ${b}`), '',
    ...parts.flatMap(partText),
    ...(many ? [t.totalHead.toUpperCase(), `${t.total}: ${money(total, t)}`, `${t.vat}: ${money(vat, t)}`, ''] : []),
    t.help, ...(replyTo ? [t.reply] : []), '',
    `${SHOP.name}, ${SHOP.addr}. ${t.cvr} ${SHOP.cvr}.`,
    ...(site ? [`${t.terms}: ${site}/#/handelsbetingelser`, `${t.privacy}: ${site}/#/privatliv`] : []),
  ].join('\n');

  return { to: row.sender_email, subject: t.subject(ids), html, text };
}

/* hand the e-mail to the chosen service. Returns which service sent it, or '' when e-mail is turned off */
export async function sendMail(env, m, key = '') {
  const via = String(env.MAIL_VIA || '').toLowerCase();
  const from = env.MAIL_FROM || 'kvittering@blomsterhusetkbh.dk';
  const replyTo = env.MAIL_REPLY_TO || '';
  if (via === 'cloudflare') {
    if (!env.EMAIL) throw new Error('MAIL_VIA is "cloudflare", but the send_email binding EMAIL is missing in wrangler.jsonc');
    await env.EMAIL.send({
      to: m.to, from: { email: from, name: SHOP.name }, subject: m.subject, html: m.html, text: m.text,
      ...(replyTo ? { replyTo } : {}),
    });
    return 'cloudflare';
  }
  if (via === 'resend') {
    if (!env.RESEND_API_KEY) throw new Error('MAIL_VIA is "resend", but the secret RESEND_API_KEY is missing');
    const r = await fetch(env.RESEND_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json',
        'user-agent': 'blomsterhuset-worker', ...(key ? { 'idempotency-key': key } : {}),
      },
      body: JSON.stringify({
        from: `${SHOP.name} <${from}>`, to: [m.to], subject: m.subject, html: m.html, text: m.text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!r.ok) throw new Error('resend ' + r.status + ' ' + (await r.text()).slice(0, 300));
    return 'resend';
  }
  return '';
}
