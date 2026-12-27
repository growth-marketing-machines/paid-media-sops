// Run: node tools/src/test_audit.js
// Builds made-up stores with known answers, then checks that the audit finds them, and finds nothing when nothing is there.
const assert = require('node:assert/strict'), fs = require('fs'), os = require('os'), path = require('path');
const { audit, readFile, dateReader, iso } = require('../audit.js'), { rng } = require('./core.js');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-')), D = s => Date.parse(s) / 864e5;
const write = (n, rows) => { fs.writeFileSync(path.join(dir, n), rows.map(r => Array.isArray(r) ? r.join(',') : r).join('\n')); return readFile(path.join(dir, n)); };
const END = D('2026-12-20'), START = END - 419, days = Array.from({ length: 420 }, (_, i) => START + i), dow = d => (d + 4) % 7;

function make(seed, o = {}) {
  const r = rng(seed), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), store = [['Day', 'New or returning customer', 'Orders', 'Net sales', 'Cost of goods sold']], ses = [['Day', 'Sessions']], meta = [['Day', 'Campaign name', 'Amount spent (USD)', 'Impressions', 'Link clicks', 'Purchases']], google = [['Untitled report'], ['"All time"'], ['Day', 'Campaign', 'Cost', 'Impr.', 'Clicks', 'Conversions (by conv. time)']];
  let ar = 0; days.forEach((d, i) => {
    ar = 0.6 * ar + 0.12 * g(); // Good days and bad days come in runs, as they do in real stores.
    const dom = new Date(d * 864e5).getUTCDate(), drift = Math.exp(0.0008 * i);
    let base = (o.orders || 120) * drift * Math.exp(ar); if (o.week && dow(d) === 1) base *= 1.25; if (o.week && dow(d) === 6) base *= 0.8; if (o.payday && dom >= 22) base *= 1.12; if (o.sale && d >= D('2026-11-27') && d <= D('2026-11-30')) base *= 3; if (o.spike && d === D('2026-05-13')) base *= 4; if (o.step && d >= D('2026-08-10')) base *= 1.1; if (o.drop && d > END - 28) base *= 0.75;
    const n = Math.max(0, Math.round(base + g() * Math.sqrt(base))), nw = Math.round(n * 0.6), aov = 80 * Math.exp(0.05 * g());
    store.push([iso(d), 'New', nw, (nw * aov).toFixed(2), (nw * aov * 0.3).toFixed(2)], [iso(d), 'Returning', n - nw, ((n - nw) * aov).toFixed(2), 0]);
    ses.push([iso(d), Math.round(base / 0.025 * Math.exp(0.05 * g()))]);
    const ms = o.step && d >= D('2026-08-10') ? 3600 : 2000, claims = o.gap && d >= D('2026-06-10') && d <= D('2026-06-12') ? 0 : Math.round(n * 0.5);
    meta.push([iso(d), 'prospecting', ms, 100000, 1500, claims], [iso(d), 'retargeting', 300, 9000, 200, 10]);
    google.push([iso(d), 'brand', '"1,000.50"', 5000, 700, Math.round(n * 0.4)]);
  });
  google.push(['Total: Campaigns', '', '"420,210"', '', '', '']);
  return [write('store.csv', store), write('sessions.csv', ses), write('meta.csv', meta), write('google.csv', google)];
}
const today = END + 1, run = (f, s) => audit(f, s, undefined, today);

// 1. Known answers
const files = make(1, { week: true, payday: true, sale: true, spike: true, step: true, gap: true });
files.push(write('events.csv', [['start', 'end', 'what', 'type'], ['2026-11-27', '2026-11-30', 'BFCM', 'sale']]));
const a = run(files, { margin_before_ads: 0.55 }), F = a.facts;
assert.equal(iso(F.start), iso(START)); assert.equal(iso(F.end), iso(END));
const w = F.weekday.main; assert(w[1].clear && w[1].m > 0.17 && w[1].m < 0.31, 'Monday ' + w[1].m); assert(w[6].clear && w[6].m < -0.13 && w[6].m > -0.27, 'Saturday ' + w[6].m);
assert(F.month.main[3].m > 0.03, 'late month ' + JSON.stringify(F.month.main[3]));
assert(F.odd.some(o => iso(o.d) === '2026-05-13'), 'finds the spike'); assert(!F.odd.some(o => iso(o.d) >= '2026-11-27' && iso(o.d) <= '2026-11-30'), 'marked days are not questions');
assert(/Meta 2026-06-10 to 2026-06-12/.test(a.text), 'finds the tracking gap');
assert(/\| 2026-08-(09|1\d) \| Meta \| \$2,300 → \$3,900 \| 0% \|/.test(a.text), 'finds the spend step');
// Totals agree with adding up the raw rows by hand.
const L28 = F.last(28), sales = files[0].rows.filter(r => L28.includes(r.d)).reduce((s, r) => s + r.sales, 0), spend = 28 * (3600 + 300 + 1000.5);
assert(Math.abs(F.val(F.M.main, L28) - sales / 28) < 1e-6); assert(Math.abs(F.val(F.M.mer, L28) - sales / spend) < 1e-9); // Product cost comes from the file, day by day. The rest of the owner's margin is spread over the window.
const T = files[0].rows, all = k => T.reduce((s, r) => s + r[k], 0), cogs = T.filter(r => L28.includes(r.d)).reduce((s, r) => s + r.cogs, 0), other = 1 - all('cogs') / all('sales') - 0.55;
assert(other > 0.1); assert(Math.abs(F.val(F.M.cm, L28) - (sales * (1 - other) - cogs - spend) / 28) < 1e-6);
assert(/margins do not agree/.test(run(files, { margin_before_ads: 0.9 }).text));
const news = files[0].rows.filter(r => L28.includes(r.d) && r.buyer === 'New'); assert(Math.abs(F.val(F.M.cac, L28) - spend / news.reduce((s, r) => s + r.orders, 0)) < 1e-9);

// 2. A real drop is called unusual
let caught = 0; for (let k = 0; k < 30; k++) { const f = run(make(700 + k, { drop: true, week: true })).facts; caught += f.usual(f.M.main, 28).share >= 0.9; }
console.log(`sales really fell 25%: called unusual in ${caught} of 30`); assert(caught >= 20);

// A price cut inside the last 12 weeks is dated. Nothing is dated when nothing shifted.
const cut = make(8, { week: true }); for (const r of cut[0].rows) if (r.d >= D('2026-11-10')) r.sales *= 0.75; const sh = run(cut).facts.shifts.find(x => x.label === 'Average order value'); assert(sh && Math.abs(sh.d - D('2026-11-10')) <= 1, JSON.stringify(sh));
let ghost = 0; for (let k = 0; k < 30; k++) ghost += run(make(900 + k, { week: true })).facts.shifts.length; console.log(`no shift in the data: ${ghost} false shifts across 30 stores`); assert(ghost <= 15);

// 3. Nothing there: how often does it claim a pattern?
let falseDay = 0, falseMonth = 0, oddDays = 0; const N = 60;
for (let s = 0; s < N; s++) { const f = run(make(100 + s)).facts; falseDay += f.weekday.main.some(j => j.clear); falseMonth += f.month.main.some(j => j.clear); oddDays += f.odd.length; }
console.log(`no pattern in the data: ${falseDay} of ${N} stores got a false weekday, ${falseMonth} of ${N} a false week of the month, ${(oddDays / N).toFixed(2)} false strange days each`);
assert(falseDay <= 3 && falseMonth <= 3 && oddDays / N < 2.5);
// ...and how often does it find one that is there?
let hitDay = 0, hitMonth = 0; for (let s = 0; s < 30; s++) { const f = run(make(500 + s, { week: true, payday: true })).facts; hitDay += f.weekday.main[1].clear && f.weekday.main[6].clear; hitMonth += f.month.main[3].clear; }
console.log(`real pattern in the data: weekday found in ${hitDay} of 30, week of the month in ${hitMonth} of 30`); assert(hitDay >= 28 && hitMonth >= 12);

// 4. Messy files
assert.equal(iso(dateReader(['3/4/2026', '25/4/2026'])('3/4/2026')), '2026-04-03'); assert.equal(iso(dateReader(['3/4/2026', '4/25/2026'])('3/4/2026')), '2026-03-04');
assert.throws(() => dateReader(['3/4/2026', '5/6/2026']), /March or April/); assert.equal(iso(dateReader([])('Jan 5, 2026')), '2026-01-05'); assert(isNaN(dateReader([])('2026-02-31')));
const twice = make(3), copy = { ...twice[3], name: 'google-2.csv' }; assert.equal(run([...twice, copy]).facts.val(F.M.main, L28) > 0, true); assert(/not counted twice/.test(run([...twice, copy]).text));
assert(/Day breakdown/.test(write('m.csv', [['Reporting starts', 'Reporting ends', 'Campaign name', 'Amount spent (USD)'], ['2026-01-01', '2026-01-31', 'x', 5]]).skip));
assert(/know/.test(write('j.csv', [['a', 'b'], ['1', '2']]).skip)); assert.throws(() => run([twice[2]]), /daily store file/);
const short = run(twice.slice(0, 2).map(f => ({ ...f, rows: f.rows.filter(r => r.d > END - 100) }))); assert(/Short of 420/.test(short.text) && /Not enough history/.test(short.text) && /No ad file/.test(short.text));
// Two ad accounts on one platform add up.
const second = { ...twice[2], name: 'meta-second-account.csv', rows: twice[2].rows.map(r => ({ ...r, campaign: 'eu ' + r.campaign })) }, solo = run(twice).facts, both = run([...twice, second]).facts;
assert(Math.abs(both.val(both.M.spend, L28) - solo.val(solo.M.spend, L28) - 2300) < 1e-6);
assert(/different currencies/.test(run([twice[0], { ...twice[2], money: 'EUR' }, twice[3], { ...second, money: 'USD' }]).text));
// A spike names the product behind it.
const pr = [['Day', 'Product title', 'Net items sold', 'Net sales']]; for (const d of days) pr.push([iso(d), 'Mug', 5, d === D('2026-05-13') ? 900 : 100], [iso(d), 'Hat', 5, 100]);
assert(/2026-05-13[^\n]*Mug \(90% of sales/.test(run([...files, write('products.csv', pr)]).text));
// The file's own total line is checked, and ad numbers can start late.
assert(!/does not add up/.test(run(twice).text)); assert(/google.csv does not add up/.test(run([twice[0], twice[2], { ...twice[3], totals: [500000] }]).text));
const lateAds = run(twice, { ads_complete_from: '2026-04-01' }); assert(/Ad numbers start on 2026-04-01/.test(lateAds.text)); assert(isNaN(lateAds.facts.val(lateAds.facts.M.mer, [D('2026-01-05')]))); assert.throws(() => run(twice, { ads_complete_from: 'spring' }), /needs a date/);
// Long events mark one day only.
assert(/only marked its first day/.test(run([...twice, write('events.csv', [['start', 'end', 'what'], ['2026-01-01', '2026-06-01', 'agency']])]).text));
// Blank impressions are a hole in the file, not a zero.
const holed = make(4); for (const r of holed[3].rows) if (r.d > END - 7) r.impressions = 0; const ht = run(holed).facts, g28 = run(holed).text.split('Google, as claimed')[1].split('\n').find(l => /CPM/.test(l)); assert(!/unusual/.test(g28), g28);
// Months with sales but hardly any spend are questioned.
const gone = make(5).map((f, i) => i > 1 ? { ...f, rows: f.rows.map(r => iso(r.d) < '2026-04-01' ? { ...r, spend: r.spend * 0.01 } : r) } : f); assert(/Almost no ad spend but normal sales in 2025-10|Almost no ad spend but normal sales in 2025-11/.test(run(gone).text)); assert(!/Almost no ad spend/.test(run(make(6)).text));
// Today is half a day, so it is dropped.
assert.equal(iso(audit(twice, {}, undefined, END).facts.end), iso(END - 1));

// 5. Leads: one row per contact from a CRM
const lr = rng(9), recs = [['Create Date', 'Lifecycle Stage']]; for (const d of days) for (let i = 0; i < 20 + lr() * 6; i++) recs.push([iso(d) + ' 10:30', lr() < 0.3 ? 'Sales Qualified Lead' : 'Marketing Qualified Lead']);
const crm = run([write('crm.csv', recs), twice[2]]); assert(/Blended cost per qualified lead/.test(crm.text) && /less time to qualify/.test(crm.text) && !/MER/.test(crm.text.split('## 4')[0])); const q = crm.facts.val(crm.facts.M.rate, L28); assert(q > 0.22 && q < 0.38, 'rate ' + q);
assert(!/NaN|undefined|Infinity/.test(a.text + short.text + crm.text));
fs.rmSync(dir, { recursive: true }); console.log('all audit tests pass');
