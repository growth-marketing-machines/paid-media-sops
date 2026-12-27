// Run from the repo root: node tools/src/test_core.js
const assert = require('assert'), c = require('./core.js');
const near = (a, b) => assert(Math.abs(a - b) < 1e-6, `${a} != ${b}`);
// SOP 11, Rule 1
assert.equal(c.slots(1000, 500, 1), 2); assert.equal(c.slots(1000, 250, 1), 4); assert.equal(c.slots(1000, 250, .5), 8);
assert.equal(c.slots(100, 30, 1), 3); assert.equal(c.slots(100, 250, 1), 1); assert.equal(c.slots(0, 10, 1), null); assert.equal(c.slots(500, 25, 1), 20);
// Money in different styles
near(c.parseMoney('$1,234.50'), 1234.5); near(c.parseMoney('1.234,50 €'), 1234.5); near(c.parseMoney('1,234'), 1234); near(c.parseMoney('12,5'), 12.5); near(c.parseMoney('1,234,567'), 1234567); assert(isNaN(c.parseMoney('--')));
// Names
const n = c.parseName('Runner_Knee Pain_race-signup_talking-demo_EARLY_v2_jo_270105');
assert(n.ok && n.angle === 'knee-pain' && n.stage === 'early' && n.version === 'v2');
assert(!c.parseName('Summer Sale - Copy').ok); assert(!c.parseName('a_b_c_d_top_v1').ok); assert(!c.parseName('a__c_d_early').ok);
// Pasted lines, no header
let r = c.parseAds('a_b_c_d_early_v1, $1,200\nx_b_c_d_late_v1, 50\n'); assert.deepEqual(r.ads.map(a => a.spend), [1200, 50]);
// Meta-style export: cost per result must not be read as spend, rows add up by name, days come from the dates
r = c.parseAds('\uFEFF"Reporting starts","Reporting ends","Ad name","Cost per result","Amount spent (USD)"\n2027-01-01,2027-01-07,"a_b_c_d_early_v1",9,"1,000.25"\n2027-01-01,2027-01-07,"a_b_c_d_early_v1",9,10\n2027-01-01,2027-01-07,"","",1010.25\n');
near(r.ads[0].spend, 1010.25); assert.equal(r.ads.length, 1); assert.equal(r.days, 7);
// Google-style export with title lines, tabs and a total row
r = c.parseAds('Ad report\nJanuary 1, 2027 - January 7, 2027\nAd group\tAd name\tCost / conv.\tCost\nx\ta_b_c_d_late_v1\t5\t70.00\n\tTotal: Account\t\t70.00\n'); assert.equal(r.ads.length, 1); near(r.ads[0].spend, 70);
// Daily rows
r = c.parseAds('Date,Ad name,Spend\n2027-01-01,a_b_c_d_late_v1,5\n2027-01-03,a_b_c_d_late_v1,7\n'); assert.equal(r.days, 3); near(r.ads[0].spend, 12);
// Suggestions
const o = { persona: c.parseOptions('p1\np2 **| note\np3'), angle: c.parseOptions('a1\na2\na3'), circumstance: c.parseOptions('c1\nc2\nc3'), format: c.parseOptions('f1\nf2\nf3'), stage: c.parseOptions('early\nmiddle\nlate') };
assert.equal(o.persona[1].stars, 2); assert.equal(o.persona[1].note, 'note'); assert.equal(c.comboCount(o), 243); assert.equal([...c.combos(o)].length, 243);
const acc = c.readAccount([{ name: 'p1_a1_c1_f1_early_v1', spend: 700 }, { name: 'p1_a1_c1_f2_early_v1', spend: 70 }, { name: 'junk', spend: 7 }, { name: 'p3_a1_c1_f1_early_v1', spend: 0 }], 7);
assert.equal(acc.live.length, 2); assert.equal(acc.unread.length, 1); assert.equal(acc.off.length, 1); near(acc.live[0].daily, 100);
assert.equal(c.nearTwins(acc.live).length, 1); assert(c.effectiveAds(acc.live) < 1.3);
const rules = c.parseRules('p2 + f3'), s = c.suggest(o, acc.live, rules, 6, null);
assert.equal(s.length, 6); assert.equal(s[0].persona, 'p2');
for (const x of s) { assert(!(x.persona === 'p2' && x.format === 'f3')); assert(acc.live.every(l => c.differ(l, x) >= 2)); assert(c.parseName(x.name).ok); }
for (let i = 0; i < 6; i++) for (let j = 0; j < i; j++) assert(c.differ(s[i], s[j]) >= 2);
assert(c.suggest(o, acc.live, rules, 4, { persona: 'p3' }).every(x => x.persona === 'p3'));
assert.deepEqual(c.suggest(o, acc.live, rules, 6, null), s);
// Ads tagged by hand, "none", coverage, and the options sheet
const tagged = c.readAccount([{ name: 'Summer, promo => v2', spend: 7 }, { name: 'p1_a1_none_f1_early_v1', spend: 7 }, { name: 'x', spend: 7 }], 7, c.parseTags('Summer, promo => v2 => p1_a2_c1_f1_late'));
assert.equal(tagged.live.length, 2); assert.equal(tagged.unread.length, 1); const tg = tagged.live.find(a => a.tagged); assert.equal(tg.angle, 'a2'); assert.equal(tg.name, 'Summer, promo => v2');
const withNone = { ...o, circumstance: [...o.circumstance, { code: 'none', stars: 0, note: '' }] };
assert.equal(c.comboCount(withNone), 243); assert([...c.combos(withNone)].every(x => x.circumstance !== 'none'));
const cov = c.coverage(withNone, tagged.live); assert.equal(cov.none.circumstance, 1); assert.deepEqual(cov.stages, { early: 1, middle: 0, late: 1 }); assert.deepEqual(cov.empty.persona, ['p2', 'p3']); assert.deepEqual(cov.empty.circumstance, ['c2', 'c3']);
assert.equal(c.coverage(o, acc.live).ideas, 1, 'a new format alone is not a new idea');
const sheet = c.parseOptionSheet('Persona,Angle,Circumstance,Format,Stage\np2,a1,c1,f1,early\nNew One,,c2,,middle\np2,,,,late\n', { persona: 'p1\np2 ** | kept' });
assert.deepEqual(sheet, { persona: 'p2 ** | kept\nnew-one', angle: 'a1', circumstance: 'c1\nc2', format: 'f1' }); assert.equal(c.parseOptionSheet('Ad name,Spend\na,1'), null);
assert.deepEqual(Object.keys(c.STAGE_GUIDE), c.STAGES);
// Colors: neighbors stay far apart, every shade can be seen on the map background, light to dark holds, and a seed repeats
const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
for (let n = 1; n <= 40; n++) for (let seed = 0; seed < 6; seed++) {
  const p = c.palette(n, seed); assert.equal(new Set(p.map(x => x.middle)).size, n); assert.deepEqual(p, c.palette(n, seed));
  if (n > 2) p.forEach((x, i) => { const d = Math.abs(x.hue - p[(i + 1) % n].hue), g = Math.min(d, 360 - d); assert(g >= (n > 6 ? 100 : 59), `neighbors too close: ${n} slices, ${g}`); });
  for (const x of p) { assert(lum(x.early) > lum(x.middle) && lum(x.middle) > lum(x.late)); assert((lum(x.late) + 0.05) / (lum('#04050d') + 0.05) >= 3, 'late shade is visible'); }
}
assert.notDeepEqual(c.palette(8, 1), c.palette(8, 2));
console.log('all core tests pass');

// The picker
const { pick, FORMATS } = require('../pick.js'), ex = JSON.parse(require('fs').readFileSync(__dirname + '/../example-map.json', 'utf8'));
const seen = new Set();
for (let seed = 0; seed < 400; seed++) for (const type of ['static', 'video']) {
  const p = pick(ex, { type, seed }); assert(c.parseOptions(ex.format).some(f => f.code === p.format), 'stays inside the brand list');
  seen.add(pick({ ...ex, format: '' }, { type, seed }).format);
  assert.equal(FORMATS[p.format].type, type); assert(FORMATS[p.format].stages.includes(p.stage)); assert(c.parseName(p.name).ok); assert(!c.ruledOut(p, c.parseRules(ex.rules)));
}
assert(seen.size > 30, 'formats vary: ' + seen.size);
assert.deepEqual(pick(ex, { type: 'video', seed: 5 }), pick(ex, { type: 'video', seed: 5 }));
const w = pick(ex, { type: 'video', seed: 5, name: 'student_any_any_any_late' }); assert.equal(w.persona, 'student'); assert.equal(w.stage, 'late'); assert(/_\d+s$/.test(w.name));
assert.equal(pick(ex, { name: 'gift-buyer_better-on-calls_birthday-soon_handwritten-note_late_v1', seed: 1 }).name, 'gift-buyer_better-on-calls_birthday-soon_handwritten-note_late_v1');
assert.throws(() => pick({ persona: '', angle: 'a', circumstance: 'b' }, {}), /persona/);
assert.equal(pick({ persona: 'p', angle: 'a', circumstance: 'b' }, { seed: 1 }).open_slots, null);
for (const type of ['static', 'video']) {
  const n = {}; for (let seed = 0; seed < 300; seed++) { const p = pick(ex, { type, seed }), k = [p.persona, p.angle, p.circumstance].join('_'); n[k] = (n[k] || 0) + 1; }
  const v = Object.values(n), people = new Set(Object.keys(n).map(k => k.split('_')[0]));
  console.log(type, v.length, 'different ideas in 300 picks, most common', Math.round(Math.max(...v) / 3) + '%,', people.size, 'personas');
  assert(v.length >= 15 && Math.max(...v) < 60 && people.size >= 5, 'ideas vary');
}
const first = pick(ex, { type: 'static', seed: 11 }); assert.equal(first.stage_guide, c.STAGE_GUIDE[first.stage]); for (let seed = 0; seed < 100; seed++) { const p = pick(ex, { type: 'static', seed, avoid: [first.name] }); assert(!(p.persona === first.persona && p.angle === first.angle && p.circumstance === first.circumstance)); }
console.log('all picker tests pass,', seen.size, 'formats used');
