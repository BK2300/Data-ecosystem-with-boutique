// Render sample receipts (Danish and English, delivery, pickup, funeral) to HTML and text files, to look at.
// usage: node tests/receipt_samples.mjs OUT_FOLDER
import { receiptMail } from '../src/receipt.js';
import { writeFileSync } from 'node:fs';
const out = process.argv[2];
const base = { id: 'BH-1001', created_at: '2026-12-10T15:20:00Z', paid_at: '2026-12-10T15:21:00Z', invoice_no: '2026-0001',
  sender_name: 'Mette Hansen', sender_email: 'mette@example.dk', sender_phone: '20 30 40 50', pay: 'paid' };
const cases = {
  lev_da: { ...base, lang: 'da', type: 'lev', day: '2026-12-11', slot: '10-12', zone: 1, fee: 50, total: 533,
    items: JSON.stringify([{ n: 'Bordeaux og blå', s: '', q: 1, p: 349 }, { n: 'Håndskrevet kort', s: 'tillykke', q: 1, p: 35 }, { n: 'Hyggevin', s: 'rød', q: 1, p: 99 }]),
    recipient: JSON.stringify({ n: 'Anna Jensen', a: 'Amagerbrogade 100', e: '3. th.', k: '', pc: '2300', by: 'København S', typ: 'Bolig', t: '12345678', unk: false }),
    door: 'Stil den ved døren', card: JSON.stringify({ t: 'Tillykke med dagen <3 & kram', name: true }) },
  afh_en: { ...base, id: 'BH-1002', invoice_no: '2026-0002', lang: 'en', type: 'afh', day: '2026-12-12', slot: '', zone: null, fee: 0, total: 449,
    items: JSON.stringify([{ n: 'Pastel', s: '', q: 1, p: 349 }, { n: 'Hyggevin', s: 'bobler', q: 1, p: 99 }]) },
  cer_da: { ...base, id: 'BH-1003', invoice_no: '2026-0003', lang: 'da', type: 'cer', day: '2026-12-14', slot: '', zone: 2, fee: 75, total: 1024,
    items: JSON.stringify([{ n: 'Hjerte af hvide roser', s: 'Bånd: "Hvil i fred", fra Familien', q: 1, p: 949 }]),
    recipient: JSON.stringify({ n: '', a: 'Kirkevej 1', e: '', k: '', pc: '2500', by: 'Valby', typ: 'Kirke eller kapel', t: '', unk: false }),
    ceremony: JSON.stringify({ an: 'Karen Nielsen', kk: 'Valby Kirke', tid: '11:00' }) },
  lev_en: { ...base, id: 'BH-1004', invoice_no: '2026-0004', lang: 'en', type: 'lev', day: '2026-12-15', slot: '15-18', zone: 2, fee: 75, total: 424,
    items: JSON.stringify([{ n: 'Hvid morgen', s: '', q: 1, p: 349 }]),
    recipient: JSON.stringify({ n: 'Tom Smith', a: 'Vesterbrogade 5', e: '', k: '', pc: '1620', by: 'København V', typ: 'Arbejdsplads', t: '', unk: true }),
    door: 'Tag den med tilbage til butikken' },
};
// several bouquets to different people: two orders, one receipt
const g1 = { ...cases.lev_da, id: 'BH-1010', invoice_no: '2026-0010', grp: 'BH-1010', grp_n: 1, grp_of: 2 };
const g2 = { ...cases.lev_en, lang: 'da', id: 'BH-1011', invoice_no: '2026-0011', grp: 'BH-1010', grp_n: 2, grp_of: 2, sender_name: g1.sender_name, door: 'Stil den ved døren' };
cases.group_da = [g1, g2];
for (const [k, row] of Object.entries(cases)) {
  const m = receiptMail(row, { site: 'https://blomsterhusetkbh.dk', replyTo: k === 'lev_en' ? 'shop@example.dk' : '' });
  writeFileSync(`${out}/${k}.html`, m.html);
  writeFileSync(`${out}/${k}.txt`, `To: ${m.to}\nSubject: ${m.subject}\n\n${m.text}\n`);
  if (m.html.includes('<3 &')) throw new Error('not escaped');
}
console.log('ok', Object.keys(cases).join(' '));
