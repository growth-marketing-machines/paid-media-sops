// Pure logic for the creative map. No page access here, so it can be tested on its own (tools/src/test_core.js).
const VARS = ['persona', 'angle', 'circumstance', 'format', 'stage'];
const STAGES = ['early', 'middle', 'late'];
// Same meaning as SOP 14, Step 5. The map shows these and the picker passes them to the ad skills.
const STAGE_GUIDE = {
  early: { aware: 'unaware or problem-aware', know: 'They feel the problem, or have not noticed it yet. They may not know anything fixes it.', job: 'Name the problem better than they can.', skip: 'Discounts and the hard sell.' },
  middle: { aware: 'solution-aware', know: 'They know the problem and that solutions exist. They have not picked one.', job: 'Show why your kind of solution wins.', skip: 'Explaining the problem. They already know it.' },
  late: { aware: 'brand-aware', know: 'They know you, but have not bought.', job: 'Remove the last doubt and give a reason to buy now.', skip: 'Introducing the problem or the type of product.' }
};

function slug(s) {
  return String(s == null ? '' : s).toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
}

// One option per line: code, up to three stars for evidence, then an optional note after a "|".
function parseOptions(text) {
  const out = [], seen = new Set();
  for (const line of String(text || '').split(/\r?\n/)) {
    const [head, ...rest] = line.split('|');
    const code = slug(head);
    if (!code || seen.has(code)) continue;
    seen.add(code);
    out.push({ code, stars: Math.min(3, (head.match(/\*/g) || []).length), note: rest.join('|').trim() });
  }
  return out;
}

// "gift-buyer + exam-week" means those values never go together.
function parseRules(text) {
  return String(text || '').split(/\r?\n/).map(l => l.split('+').map(slug).filter(Boolean)).filter(r => r.length > 1);
}
function ruledOut(ad, rules) {
  return rules.some(r => r.every(v => VARS.some(k => ad[k] === v)));
}

// persona_angle_circumstance_format_stage_version, anything after that is kept but not used.
function parseName(name) {
  const parts = String(name).trim().split('_');
  if (parts.length < 5) return { ok: false, why: 'fewer than five parts' };
  const v = parts.slice(0, 5).map(slug);
  if (v.some(x => !x)) return { ok: false, why: 'an empty part' };
  if (!STAGES.includes(v[4])) return { ok: false, why: 'the fifth part is not early, middle or late' };
  return { ok: true, persona: v[0], angle: v[1], circumstance: v[2], format: v[3], stage: v[4], version: slug(parts[5] || '') };
}

// Ads whose real name does not follow the pattern. One per line: real ad name => persona_angle_circumstance_format_stage
function parseTags(text) {
  const out = new Map();
  for (const line of String(text || '').split(/\r?\n/)) { const i = line.lastIndexOf('=>'); if (i > 0) out.set(line.slice(0, i).trim(), line.slice(i + 2).trim()); }
  return out;
}

// Reads a sheet with a column for each part, such as the Options tab saved as CSV. Returns null for any other file.
// Options already in the old map keep their stars and notes.
function parseOptionSheet(text, old) {
  text = String(text || '').replace(/^\uFEFF/, '');
  const rows = splitRows(text, text.split('\n')[0].includes('\t') ? '\t' : ','), head = (rows[0] || []).map(slug), at = k => head.findIndex(h => h === k || h === k + 's');
  if (['persona', 'angle', 'circumstance'].some(k => at(k) < 0)) return null;
  const out = {};
  for (const k of VARS) {
    if (k === 'stage' || at(k) < 0) continue;
    const kept = new Map(String((old || {})[k] || '').split(/\r?\n/).map(l => [slug(l.split('|')[0]), l])), seen = new Set();
    out[k] = rows.slice(1).map(r => r[at(k)]).filter(v => { const c = slug(String(v || '').split('|')[0]); return c && !seen.has(c) && seen.add(c); }).map(v => /[*|]/.test(v) ? v : kept.get(slug(v)) || slug(v)).join('\n');
  }
  return out;
}

function parseMoney(s) {
  let t = String(s == null ? '' : s).replace(/[^\d.,-]/g, '');
  if (!/\d/.test(t)) return NaN;
  const c = t.lastIndexOf(','), d = t.lastIndexOf('.');
  if (c >= 0 && d >= 0) t = c > d ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '');
  else if (c >= 0) t = /,\d{1,2}$/.test(t) && t.indexOf(',') === c ? t.replace(',', '.') : t.replace(/,/g, '');
  return parseFloat(t);
}

function splitRows(text, delim) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"' && cell === '') q = true;
    else if (ch === delim) { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  row.push(cell); rows.push(row);
  return rows.map(r => r.map(x => x.trim())).filter(r => r.some(Boolean));
}

const NAME_COL = /^(ad name|asset group( name)?|ad|name|promoted pin name|creative name)$/i;
const SPEND_COL = /^(amount spent|total cost|total spent|cost|spend)( in account currency)?( ?\([^)]*\))?$/i;

function parseAds(text) {
  text = String(text || '').replace(/^\uFEFF/, '');
  const sample = text.split(/\r?\n/).slice(0, 20).join('\n');
  const count = ch => sample.split(ch).length;
  const delim = count('\t') > 1 ? '\t' : (count(';') > count(',') ? ';' : ',');
  const rows = splitRows(text, delim);
  let h = -1, ni = 0, si = -1;
  for (let i = 0; i < Math.min(15, rows.length); i++) {
    const s = rows[i].findIndex(c => SPEND_COL.test(c));
    // Prefer an exact "Ad name" column over looser matches such as "Name".
    let n = rows[i].findIndex(c => /^ad name$/i.test(c)); if (n < 0) n = rows[i].findIndex(c => NAME_COL.test(c));
    if (n >= 0 && s >= 0) { h = i; ni = n; si = s; break; }
  }
  const map = new Map(); let bad = 0, days = null;
  const from = h < 0 ? -1 : rows[h].findIndex(c => /^(reporting starts|day|date)$/i.test(c));
  const to = h < 0 ? -1 : rows[h].findIndex(c => /^reporting ends$/i.test(c));
  let lo = Infinity, hi = -Infinity;
  for (const r of rows.slice(h + 1)) {
    const name = r[ni], spend = parseMoney(h < 0 ? r.slice(1).join(',') : r[si]);
    if (!name || /^total\b/i.test(name)) continue;
    if (!isFinite(spend)) { if (h < 0 || r[si]) bad++; continue; }
    map.set(name, (map.get(name) || 0) + spend);
    if (from >= 0) {
      const a = Date.parse(r[from]), b = Date.parse(to >= 0 ? r[to] : r[from]);
      if (isFinite(a) && isFinite(b)) { lo = Math.min(lo, a); hi = Math.max(hi, b); }
    }
  }
  if (hi >= lo) days = Math.round((hi - lo) / 864e5) + 1;
  return { ads: [...map].map(([name, spend]) => ({ name, spend })), bad, days, header: h >= 0 };
}

// SOP 11, Rule 1.
function slots(budget, cpa, minCpa) {
  if (!(budget > 0) || !(cpa > 0) || !(minCpa > 0)) return null;
  return Math.max(1, Math.floor(budget / (cpa * minCpa) + 1e-9));
}

function readAccount(ads, days, tags) {
  const live = [], unread = [], off = [];
  for (const a of ads) {
    const daily = a.spend / days;
    if (!(daily > 0)) { off.push(a); continue; }
    const tag = tags && tags.get(String(a.name).trim()), p = parseName(tag || a.name);
    if (tag) p.tagged = true;
    (p.ok ? live : unread).push(Object.assign({ name: a.name, daily }, p));
  }
  live.sort((x, y) => y.daily - x.daily);
  return { live, unread, off };
}

const differ = (a, b) => VARS.reduce((n, k) => n + (a[k] !== b[k] ? 1 : 0), 0);

function tally(live, options) {
  const total = live.reduce((s, a) => s + a.daily, 0) || 1, out = {};
  for (const k of VARS) {
    out[k] = options[k].map(o => {
      const m = live.filter(a => a[k] === o.code), d = m.reduce((s, a) => s + a.daily, 0);
      return { code: o.code, note: o.note, stars: o.stars, extra: !!o.extra, ads: m.length, daily: d, share: d / total };
    });
  }
  return out;
}

// How many equal-sized ads the spend acts like. Ten ads with 90% on one acts like about 1.
function effectiveAds(live) {
  const t = live.reduce((s, a) => s + a.daily, 0); if (!t) return 0;
  return 1 / live.reduce((s, a) => s + (a.daily / t) ** 2, 0);
}

function nearTwins(live) {
  const out = [];
  for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) if (differ(live[i], live[j]) <= 1) out.push([i, j]);
  return out;
}

// "none" marks a live ad that has no answer for that part. It is a finding, not an option, so it never makes combinations.
const real = list => list.filter(o => o.code !== 'none');
function* combos(all) {
  const options = {}; for (const k of VARS) options[k] = real(all[k]);
  for (const p of options.persona) for (const a of options.angle) for (const c of options.circumstance) for (const f of options.format) for (const s of options.stage)
    yield { persona: p.code, angle: a.code, circumstance: c.code, format: f.code, stage: s.code };
}
// Turns "home-worker_any_any_any_early" into a filter. "any", "random" and empty parts are left open.
function wanted(text) {
  const parts = String(text || '').split('_').map(slug), out = {};
  VARS.forEach((k, i) => { if (parts[i] && !['any', 'random'].includes(parts[i])) out[k] = parts[i]; });
  return out;
}
// Small repeatable random generator, so a pick can be repeated from its seed.
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
const comboCount = o => VARS.reduce((n, k) => n * real(o[k]).length, 1);

// What the live ads cover. Two ads for the same person, reason and moment are one idea, however different they look.
function coverage(options, live) {
  const stages = {}, empty = {}, none = {};
  for (const s of STAGES) stages[s] = live.filter(a => a.stage === s).length;
  for (const k of VARS) { empty[k] = real(options[k]).filter(o => !live.some(a => a[k] === o.code)).map(o => o.code); none[k] = live.filter(a => a[k] === 'none').length; }
  return { live: live.length, ideas: new Set(live.map(a => [a.persona, a.angle, a.circumstance].join('_'))).size, stages, empty, none };
}

// Picks the gaps worth thinking about first: little or no spend today, evidence you marked with stars,
// at least two variables away from every live ad, and spread out from each other. It does not predict winners.
function suggest(options, live, rules, n, filter) {
  const t = tally(live, options), gap = {}, stars = {};
  for (const k of VARS) {
    gap[k] = {}; stars[k] = {};
    for (const o of t[k]) {
      gap[k][o.code] = o.ads === 0 ? 1 : 0.6 * Math.max(0, 1 - o.share * options[k].length);
      stars[k][o.code] = o.stars;
    }
  }
  const pool = [];
  for (const c of combos(options)) {
    if (filter && VARS.some(k => filter[k] && filter[k] !== c[k])) continue;
    if (ruledOut(c, rules)) continue;
    let near = 5; for (const l of live) near = Math.min(near, differ(c, l));
    if (near < 2) continue;
    c.near = near;
    c.base = VARS.reduce((s, k) => s + gap[k][c[k]] + 0.5 * stars[k][c[k]], 0) + 0.2 * near;
    c.pen = 0;
    pool.push(c);
  }
  const picks = [];
  while (picks.length < n && pool.length) {
    let bi = -1, bs = -Infinity;
    for (let i = 0; i < pool.length; i++) { const s = pool[i].base - pool[i].pen; if (s > bs + 1e-9) { bs = s; bi = i; } }
    const [b] = pool.splice(bi, 1); picks.push(b);
    for (let i = pool.length - 1; i >= 0; i--) {
      if (differ(pool[i], b) < 2) { pool.splice(i, 1); continue; }
      for (const k of VARS) if (pool[i][k] === b[k] && !(filter && filter[k])) pool[i].pen += k === 'stage' ? 0.35 : 0.8;
    }
  }
  return picks.map(c => {
    const why = [], none = VARS.filter(k => gap[k][c[k]] === 1);
    if (none.length && live.length) why.push('No live ad uses ' + none.map(k => c[k]).join(', ') + '.');
    for (const k of VARS) { const o = t[k].find(x => x.code === c[k]); if (o.ads && o.share < 0.1) why.push(`Only ${Math.round(o.share * 100)}% of spend goes to ${o.code}.`); }
    const ev = VARS.filter(k => stars[k][c[k]] > 0);
    if (ev.length) why.push(`You starred ${ev.map(k => c[k]).join(', ')}. ${ev.length > 1 ? 'Each star stands alone, so check that they belong together.' : ''}`.trim());
    if (live.length) why.push(`Differs from every live ad in at least ${c.near} of 5 variables.`);
    return Object.assign({ why, name: VARS.map(k => c[k]).join('_') + '_v1' }, c);
  });
}

// ---------- colors ----------
// Lightness, chroma, hue to hex, in OKLCH so that equal steps look equal. Chroma drops until the color fits the screen.
function oklch(L, C, H) {
  for (let ch = C; ; ch -= 0.005) {
    const a = Math.max(0, ch) * Math.cos(H * Math.PI / 180), b = Math.max(0, ch) * Math.sin(H * Math.PI / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
    if (ch <= 0 || rgb.every(v => v >= -0.0005 && v <= 1.0005)) return '#' + rgb.map(v => { v = Math.max(0, Math.min(1, v)); return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)).toString(16).padStart(2, '0'); }).join('');
  }
}
const SHADE = { early: [0.88, 0.1], middle: [0.69, 0.16], late: [0.5, 0.17] };
const shades = (hue, gray) => Object.fromEntries(STAGES.map(s => [s, oklch(SHADE[s][0], gray ? 0 : SHADE[s][1], hue)]));
// One main color per slice, arranged in a circle so that similar colors are never neighbors. A new seed gives a new scheme.
function palette(n, seed) {
  const r = rng(seed), start = r() * 360, gap = (a, b) => { const d = Math.abs(a - b) % n; return Math.min(d, n - d); };
  const worst = o => o.reduce((m, v, i) => Math.min(m, gap(v, o[(i + 1) % n])), n), ids = Array.from({ length: n }, (_, i) => i), tries = [];
  for (let k = 1; k < n; k++) { const seen = new Set(), o = []; let v = 0; while (o.length < n) { while (seen.has(v)) v = (v + 1) % n; seen.add(v); o.push(v); v = (v + k) % n; } tries.push(o); }
  for (let t = 0; t < 400; t++) { const o = ids.slice(); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } tries.push(o); }
  const best = Math.max(...tries.map(worst)), good = tries.filter(o => worst(o) === best), order = n < 2 ? ids : good[Math.floor(r() * good.length)];
  return order.map(v => { const hue = (start + v * 360 / n) % 360; return { hue, ...shades(hue) }; });
}

if (typeof module !== 'undefined') module.exports = { palette, shades, oklch, VARS, STAGES, STAGE_GUIDE, slug, parseTags, parseOptionSheet, coverage, splitRows, parseOptions, parseRules, ruledOut, parseName, parseMoney, parseAds, slots, readAccount, differ, tally, effectiveAds, nearTwins, combos, comboCount, suggest, wanted, rng, hash };
