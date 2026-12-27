#!/usr/bin/env node
// Lines up daily store and ad exports, then measures patterns and changes. Used by /account-audit.
//   node tools/audit.js my-brand/audit
// Reads every .csv in the folder, plus optional settings.json. Writes results.md and daily.csv there.
// It only does arithmetic. It never says what caused anything.
const fs = require('fs'), path = require('path'), { splitRows, parseMoney } = require('./src/core.js');
const DAYS = 420, YEAR = 364; // 52 whole weeks, so Mondays line up with Mondays.
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const OURS = ['daily.csv'];

// Names we accept for each column, best first.
const COLS = {
  date: ['day', 'by day', 'date', 'date_start', 'segments_date', 'reporting starts', 'create date', 'created date', 'start'],
  end: ['end'], what: ['what', 'event', 'note'],
  campaign: ['campaign name', 'campaign', 'campaignname', 'campaign_name'], channel: ['channel', 'platform', 'ad platform'],
  spend: ['amount spent', 'cost', 'spend', 'total cost', 'ad spend'], impressions: ['impressions', 'impr.', 'impr'],
  clicks: ['link clicks', 'clicks (destination)', 'linkclicks', 'outbound clicks', 'clicks', 'clicks (all)'],
  claimed: ['conversions (by conv. time)', 'purchases', 'website purchases', 'conversions', 'results', 'total purchase', 'leads (form)'],
  claimed_value: ['conv. value (by conv. time)', 'purchases conversion value', 'purchase_value', 'conv. value', 'conversion value', 'conversionsvalue'],
  gross: ['gross sales', 'gross_sales'], discounts: ['discounts', 'coupons'], returns: ['sales reversals', 'sales_reversals', 'returns', 'refunds'],
  sales: ['net sales', 'net_sales', 'net revenue'], orders: ['orders'], cogs: ['cost of goods sold', 'cost_of_goods_sold', 'cogs'],
  shipping: ['shipping charges', 'shipping_charges', 'shipping charged', 'shipping'], sessions: ['sessions'],
  buyer: ['new or returning customer', 'new_or_returning_customer', 'customer type'],
  new_sales: ['new customer net sales', 'new_customer_net_sales', 'new_sales'], new_customers: ['new customers', 'new_customers'],
  sku: ['product variant sku', 'product_variant_sku', 'variant sku', 'sku', 'product title', 'product_title', 'product'],
  where: ['sales channel', 'sales_channel', 'shipping country', 'shipping_country', 'billing country', 'billing_country', 'country', 'region'],
  units: ['net items sold', 'net_items_sold', 'items sold', 'units'],
  leads: ['leads', 'new leads'], qualified: ['qualified leads', 'qualified_leads', 'qualified'], stage: ['lifecycle stage', 'deal stage']
};
const STORE = ['gross', 'discounts', 'returns', 'sales', 'orders', 'cogs', 'shipping', 'sessions', 'new_sales', 'new_customers', 'leads', 'qualified'];
const ADS = ['spend', 'impressions', 'clicks', 'claimed', 'claimed_value'];
const GOOD_STAGE = /sales ?qualified|opportunity|customer|closed ?won/i;

const iso = d => new Date(d * 864e5).toISOString().slice(0, 10);
const dow = d => ((d + 4) % 7 + 7) % 7;
const sum = a => a.reduce((s, x) => s + x, 0), mean = a => a.length ? sum(a) / a.length : NaN;
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return !s.length ? NaN : s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

// Works out whether 3/4/2026 is March or April from the whole column.
function dateReader(cells) {
  const parts = cells.map(c => /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/.exec(c)).filter(Boolean);
  const dayFirst = parts.some(p => +p[1] > 12), monthFirst = parts.some(p => +p[2] > 12);
  if (dayFirst && monthFirst) throw Error('dates are written in two different orders');
  if (parts.length && !dayFirst && !monthFirst) throw Error('dates like 3/4/2026 could be March or April. Save them as 2026-03-04');
  const make = (y, m, d) => { const t = Date.UTC(y, m - 1, d); return new Date(t).getUTCDate() === +d && +m <= 12 ? t / 864e5 : NaN; };
  return s => {
    let m = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/.exec(s); if (m) return make(+m[1], +m[2], +m[3]);
    m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/.exec(s); if (m) return dayFirst ? make(+m[3], +m[2], +m[1]) : make(+m[3], +m[1], +m[2]);
    m = /^(?:[a-z]+,? )?([a-z]{3})[a-z]*\.? (\d{1,2}),? (\d{4})/i.exec(s); if (m) return make(+m[3], MONTHS.indexOf(m[1].toLowerCase()) + 1, +m[2]);
    m = /^(\d{1,2}) ([a-z]{3})[a-z]*\.? (\d{4})/i.exec(s); if (m) return make(+m[3], MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]);
    return NaN;
  };
}
const head = s => s.toLowerCase().replace(/\s*\((?:[a-z]{3}|[$€£])\)$/, '').trim();

function readFile(file) {
  const b = fs.readFileSync(file), text = new TextDecoder(b[0] === 0xff && b[1] === 0xfe ? 'utf-16le' : 'utf-8').decode(b).replace(/^\uFEFF/, '');
  const top = text.split(/\r?\n/).slice(0, 12).join('\n'), n = ch => top.split(ch).length;
  const rows = splitRows(text, n('\t') > n(',') ? '\t' : n(';') > n(',') ? ';' : ',');
  let h = -1, at = {};
  for (let i = 0; i < Math.min(12, rows.length) && h < 0; i++) {
    const cells = rows[i].map(head), found = {};
    for (const [k, names] of Object.entries(COLS)) { const hit = names.map(x => cells.indexOf(x)).find(x => x >= 0); if (hit != null) found[k] = hit; }
    if (found.date != null && Object.keys(found).length > 1) { h = i; at = found; }
  }
  const name = path.basename(file);
  if (h < 0) return { name, skip: 'no date column next to a column I know. First row: ' + (rows[0] || []).slice(0, 8).join(', ') };
  const kind = at.what != null ? 'events' : at.sku != null ? 'products' : at.where != null && at.sales != null ? 'places' : at.spend != null ? 'ads' : at.stage != null && at.leads == null ? 'records' : STORE.some(k => at[k] != null) ? 'store' : null;
  if (!kind) return { name, skip: 'I do not know what this file is. Columns: ' + rows[h].slice(0, 8).join(', ') };
  const from = rows[h].findIndex(c => /^reporting starts$/i.test(c)), to = rows[h].findIndex(c => /^reporting ends$/i.test(c));
  if (from >= 0 && to >= 0 && rows.slice(h + 1).some(r => r[from] && r[to] && r[from] !== r[to]) && !rows[h].some(c => /^day$/i.test(c))) return { name, skip: 'each row covers many days. Export it again with a Day breakdown.' };
  const body = rows.slice(h + 1); let read; try { read = dateReader(body.map(r => r[at.date] || '')); } catch (e) { return { name, skip: e.message }; }
  const out = [], totals = []; let bad = 0;
  for (const r of body) {
    const d = read(r[at.date] || ''); if (!isFinite(d)) { const t = at.spend != null ? parseMoney(r[at.spend]) : NaN; if (/total/i.test(r.join(' ')) || (at.campaign != null && !r[at.campaign])) { if (t > 0) totals.push(t); } else if (r.length > 2) bad++; continue; }
    const row = { d }; for (const k in at) if (k !== 'date') row[k] = [...STORE, ...ADS, 'units'].includes(k) ? parseMoney(r[at[k]]) || 0 : r[at[k]] || '';
    if (at.end != null) row.end = read(row.end); out.push(row);
  }
  return { name, kind, at, bad, totals, rows: out, money: (/\(([A-Z]{3})\)$/.exec(rows[h][at.spend ?? at.sales] || '') || [])[1], used: Object.keys(at).map(k => `${rows[h][at[k]]} → ${k}`) };
}
function channelOf(name) {
  for (const [re, c] of [[/meta|facebook|instagram/i, 'Meta'], [/google|adwords/i, 'Google'], [/tiktok/i, 'TikTok'], [/pinterest/i, 'Pinterest'], [/microsoft|bing/i, 'Microsoft'], [/linkedin/i, 'LinkedIn'], [/applovin|axon/i, 'AppLovin'], [/snap/i, 'Snapchat'], [/reddit/i, 'Reddit']]) if (re.test(name)) return c;
  return name.replace(/\.csv$/i, '');
}

function load(files) {
  const by = {}, day = d => by[d] = by[d] || { ch: {} }, events = [], products = [], places = [], campaigns = [], notes = [], sources = [], seen = {}, money = new Set();
  for (const f of [...files].sort((a, b) => (a.at && a.at.buyer != null ? 1 : 0) - (b.at && b.at.buyer != null ? 1 : 0))) { // The split comes last, so it never replaces the main store file.
    if (f.skip) { notes.push(`**Skipped ${f.name}:** ${f.skip}`); continue; }
    if (f.money) money.add(f.money); if (f.bad) notes.push(`${f.name}: ${f.bad} rows had no readable date and were left out.`);
    if (f.kind === 'events') { for (const r of f.rows) { let b = isFinite(r.end) ? r.end : r.d; if (b - r.d > 20) { notes.push(`"${r.what}" lasts ${b - r.d + 1} days, so I only marked its first day. Marked days are left out of the patterns, and that would remove too much.`); b = r.d; } events.push({ a: r.d, b, what: r.what }); } sources.push(`${f.name}: ${f.rows.length} calendar entries`); continue; }
    if (f.totals && f.totals.length && f.kind === 'ads') { const t = sum(f.rows.map(r => r.spend)); if (!f.totals.some(x => Math.abs(x / t - 1) < 0.01)) notes.push(`**${f.name} does not add up.** Its rows sum to ${t.toFixed(0)} but its own total line says ${Math.max(...f.totals).toFixed(0)}. Export it again.`); }
    if (!f.rows.length) { notes.push(`**${f.name} has no rows.**`); continue; }
    const ds = f.rows.map(r => r.d), from = Math.min(...ds), to = Math.max(...ds);
    // A date already filled by an earlier file is not added twice.
    const fresh = key => { const s = seen[key] = seen[key] || {}; return d => { if (s[d] && s[d] !== f.name) return false; s[d] = f.name; return true; }; };
    let twice = 0; const split = f.at.buyer != null || f.at.new_sales != null;
    if (f.kind === 'ads') {
      const guards = {};
      for (const r of f.rows) {
        const c = r.channel || channelOf(f.name), g = c + ' ' + (r.campaign || ''), ok = guards[g] = guards[g] || fresh('ads ' + g); if (!ok(r.d)) { twice++; continue; }
        const x = day(r.d).ch; x[c] = x[c] || { spend: 0, impressions: 0, clicks: 0, claimed: 0, claimed_value: 0 };
        for (const k of ADS) x[c][k] += r[k] || 0;
        if (r.spend > 0 && !r.impressions) x[c].impressions = NaN; if ((r.spend > 0 && r.clicks == null) || (r.claimed > 1 && !r.clicks)) x[c].clicks = NaN; // A gap in the file, not a zero.
        campaigns.push({ d: r.d, ch: c, name: r.campaign || '(all)', spend: r.spend, impressions: r.impressions || 0, clicks: r.clicks || 0, claimed: r.claimed || 0, value: r.claimed_value || 0 });
      }
    } else if (f.kind === 'products' || f.kind === 'places') {
      const ok = fresh(f.kind); for (const r of f.rows) { if (!ok(r.d)) { twice++; continue; } (f.kind === 'products' ? products : places).push(r); }
    } else {
      const ok = {};
      for (const r of f.rows) {
        if (f.kind === 'records') { r.leads = 1; r.qualified = GOOD_STAGE.test(r.stage) && !/marketing/i.test(r.stage) ? 1 : 0; }
        if (r.buyer != null) { const isNew = /^(new|first)/i.test(r.buyer); r.new_sales = isNew ? r.sales : 0; if (r.orders != null) r.new_customers = isNew ? r.orders : 0; }
        for (const k of STORE) if (r[k] != null) { ok[k] = ok[k] || fresh('store ' + k); if (!ok[k](r.d)) { if (f.kind !== 'store' || !split) twice++; continue; } const x = day(r.d); x[k] = (x[k] || 0) + r[k]; }
      }
    }
    if (twice) notes.push(`${f.name}: ${twice} values were already in another file, so they were not counted twice.${f.kind === 'ads' ? ' **If these are two ad accounts with the same campaign names,** rename one set.' : ''}`);
    sources.push(`${f.name}: ${f.kind}, ${iso(from)} to ${iso(to)}, ${new Set(ds).size} days with rows${f.kind === 'ads' ? `, ${sum(f.rows.map(r => r.spend)).toFixed(0)} spend` : f.at.sales != null ? `, ${sum(f.rows.map(r => r.sales)).toFixed(0)} net sales` : ''}. Read as: ${f.used.join('; ')}`);
  }
  if (money.size > 1) notes.push(`**The files use different currencies (${[...money].join(', ')}).** I did not convert them. Fix this first, or every ratio is wrong.`);
  return { by, events, products, places, campaigns, notes, sources };
}

function audit(files, settings = {}, endArg, today = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5)) {
  const L = load(files), { by, events, products, places, campaigns, notes } = L, all = Object.keys(by).map(Number).sort((a, b) => a - b);
  const lead = !all.some(d => by[d].sales != null) && all.some(d => by[d].leads != null), main = lead ? 'leads' : 'sales';
  const storeDays = all.filter(d => by[d][main] != null), adDays = all.filter(d => Object.keys(by[d].ch).length);
  if (!storeDays.length) throw Error('I need a daily store file (date, net sales, orders) or a daily lead file. ' + notes.join(' '));
  let end = Math.min(today - 1, storeDays.at(-1), adDays.length ? adDays.at(-1) : Infinity); if (endArg != null) end = Math.min(end, endArg);
  const start = Math.max(end - DAYS + 1, storeDays[0]), span = range(start, end), chans = [...new Set(span.flatMap(d => by[d] ? Object.keys(by[d].ch) : []))].sort();
  if (span.length < 28) throw Error(`Only ${span.length} days of overlap between the store and the ads. I need at least 28, and 420 is best.`);
  const adsFrom = {}; for (const c of chans) adsFrom[c] = adDays.find(d => by[d].ch[c]);
  const from = settings.ads_complete_from ? Date.parse(settings.ads_complete_from) / 864e5 : -Infinity; if (Number.isNaN(from)) throw Error('ads_complete_from needs a date like 2026-04-01.');
  const adStart = adDays.length ? Math.max(start, adDays[0], from) : Infinity; if (adStart > start && adDays.length) notes.push(`Ad numbers start on ${iso(adStart)}. Anything that needs spend before then is left blank.`);

  const has = k => span.some(d => by[d] && by[d][k] != null);
  const store = k => d => by[d] && by[d][k] != null ? by[d][k] : NaN;
  const ad = (k, c) => d => d < adStart ? NaN : sum(Object.entries((by[d] || { ch: {} }).ch).filter(([n]) => !c || n === c).map(([, v]) => v[k]));
  let margin = Number(settings.margin_before_ads); if (!(margin > 0 && margin < 1)) margin = null;
  if (settings.margin_before_ads != null && margin == null) notes.push('**margin_before_ads must be a share between 0 and 1,** such as 0.55. I left contribution margin out.');
  // Every metric is top / bottom. A plain total has no bottom.
  const M = {}; const add = (k, label, top, bottom, good, fmt) => { M[k] = { label, top, bottom, good, fmt }; };
  const one = lead ? 'lead' : 'order', hasQ = lead && all.some(d => by[d].qualified);
  add('main', lead ? 'Leads' : 'Net sales', store(main), null, 1, lead ? 'n1' : '$');
  if (!lead && has('orders')) add('orders', 'Orders', store('orders'), null, 1, 'n1');
  if (hasQ) { notes.push('**Newer leads have had less time to qualify.** A recent fall in qualified leads, or a rise in their cost, may not be real. Compare leads of the same age before you act on it.'); add('qualified', 'Qualified leads', store('qualified'), null, 1, 'n1'); add('rate', 'Lead to qualified rate', store('qualified'), store('leads'), 1, '%'); }
  if (has('new_sales')) add('new', 'New-customer net sales', store('new_sales'), null, 1, '$');
  if (has('new_sales')) add('mix', 'New-customer share of sales', store('new_sales'), store('sales'), 1, '%');
  if (adDays.length) {
    add('spend', 'Ad spend', ad('spend'), null, 0, '$');
    if (lead) { add('cpl', 'Blended cost per lead', ad('spend'), store('leads'), -1, '$2'); if (hasQ) add('cpq', 'Blended cost per qualified lead', ad('spend'), store('qualified'), -1, '$2'); } else add('mer', 'MER (net sales / ad spend)', store('sales'), ad('spend'), 1, 'x');
    if (has('new_sales')) add('amer', 'aMER (new-customer sales / ad spend)', store('new_sales'), ad('spend'), 1, 'x');
    if (has('new_customers')) add('cac', 'Blended new-customer CAC', ad('spend'), store('new_customers'), -1, '$2');
    if (margin && !lead) {
      // Product cost changes with what sells, so use the real daily cost when we have it and the owner's margin only for the rest.
      const ds = span.filter(d => store('sales')(d) > 0 && store('cogs')(d) > 0), gm = ds.length > span.length * 0.9 ? 1 - sum(ds.map(store('cogs'))) / sum(ds.map(store('sales'))) : NaN, rest = gm - margin;
      if (rest < -0.02) notes.push(`**The margins do not agree.** You said ${(margin * 100).toFixed(0)}% is left before ads, but product cost alone leaves only ${(gm * 100).toFixed(0)}%. Contribution margin here uses product cost only, so the real one is lower.`);
      const cost = isFinite(gm) ? d => store('sales')(d) * (1 - Math.max(0, rest)) - store('cogs')(d) : d => store('sales')(d) * margin;
      notes.push(isFinite(gm) ? `Contribution margin = net sales - daily product cost - ${(Math.max(0, rest) * 100).toFixed(1)}% of net sales for other costs - ad spend. The ${(Math.max(0, rest) * 100).toFixed(1)}% is the gap between your ${(margin * 100).toFixed(0)}% margin and the ${(gm * 100).toFixed(1)}% left after product cost across the whole window.` : `Contribution margin = net sales x ${margin} - ad spend. It assumes every product has the same margin.`);
      add('cm', 'Contribution margin', d => cost(d) - ad('spend')(d), null, 1, '$');
    }
  }
  if (!lead && has('sessions') && has('orders')) { add('sessions', 'Sessions', store('sessions'), null, 0, 'n'); add('cvr', 'Orders per session', store('orders'), store('sessions'), 1, '%'); }
  if (!lead && has('gross') && has('discounts')) add('off', 'Discount rate', d => Math.abs(store('discounts')(d)), store('gross'), 0, '%');
  if (!lead && has('cogs')) add('gm', 'Margin after product cost', d => store('sales')(d) - store('cogs')(d), store('sales'), 1, '%');
  if (!lead && has('orders')) add('aov', 'Average order value', store('sales'), store('orders'), 1, '$2');
  const P = {}; // Platform side, one set per channel.
  for (const c of chans) P[c] = {
    spend: { label: 'Spend', top: ad('spend', c), fmt: '$' }, cpm: { label: 'CPM', top: d => ad('spend', c)(d) * 1000, bottom: ad('impressions', c), fmt: '$2' },
    ctr: { label: 'CTR', top: ad('clicks', c), bottom: ad('impressions', c), fmt: '%' }, pcvr: { label: 'Claimed CVR', top: ad('claimed', c), bottom: ad('clicks', c), fmt: '%' },
    cpa: { label: 'Claimed CPA', top: ad('spend', c), bottom: ad('claimed', c), fmt: '$2' }
  };
  const val = (m, ds) => { const a = ds.filter(d => isFinite(m.top(d)) && (!m.bottom || isFinite(m.bottom(d)))); if (a.length < ds.length * 0.8) return NaN; const t = sum(a.map(m.top)); if (!m.bottom) return t / a.length; const b = sum(a.map(m.bottom)); return b > 0 ? t / b : NaN; };
  const cur = settings.currency || '$', num = (x, n) => x.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
  const show = (x, f) => !isFinite(x) ? 'n/a' : f === '$' ? (x < 0 ? '-' : '') + cur + num(Math.abs(x), 0) : f === '$2' ? cur + num(x, 2) : f === 'x' ? num(x, 2) + 'x' : f === '%' ? num(x * 100, 2) + '%' : f === 'n' ? num(x, 0) : num(x, 1);
  const pct = x => !isFinite(x) ? 'n/a' : (Math.round(x * 100) > 0 ? '+' : '') + num(Math.round(x * 100) || 0, 0) + '%';
  const chg = (m, now, was) => { const a = val(m, now), b = val(m, was); return b > 0 ? a / b - 1 : NaN; };

  // Days that would bend a pattern: marked events, and days far away from their neighbors.
  const marked = new Map(); for (const e of events) for (const d of range(e.a, e.b)) marked.set(d, e.what);
  const mv = M.main.top, wk0 = WEEK.map((_, w) => { const m = median(span.map(mv).filter(isFinite)); return median(span.filter(d => dow(d) === w && isFinite(mv(d))).map(mv)) / m || 1; });
  const odd = []; for (const d of span) { const near = range(d - 14, d + 14).filter(x => x !== d && x >= start && x <= end && isFinite(mv(x))).map(x => mv(x) / wk0[dow(x)]), m = median(near); if (near.length > 9 && m > 0 && isFinite(mv(d))) { const r = mv(d) / wk0[dow(d)] / m; const noise = 4 / Math.sqrt(Math.max(1, lead ? m : (M.orders ? median(range(d - 14, d + 14).map(M.orders.top).filter(isFinite)) : 100))); if (r > 1 + Math.max(0.6, noise) || r < 1 - Math.max(0.45, Math.min(0.95, noise))) odd.push({ d, r }); } }
  const strange = new Set(odd.map(o => o.d)), clean = d => !marked.has(d) && !strange.has(d);

  // Patterns. Each day is compared with the days around it, so growth and season do not leak in.
  const at = (m, d) => m.bottom ? (m.bottom(d) > 0 ? m.top(d) / m.bottom(d) : NaN) : m.top(d);
  const T = { 6: 3.7, 7: 3.5, 8: 3.36, 9: 3.25, 10: 3.17, 11: 3.11, 12: 3.05, 13: 3.01, 14: 2.98 };
  const judge = (a, least) => { const n = a.length, m = mean(a), se = Math.sqrt(sum(a.map(x => (x - m) ** 2)) / Math.max(1, n - 1) / n), half = n >> 1, s = Math.sign(m); const same = Math.sign(mean(a.slice(0, half))) === s && Math.sign(mean(a.slice(half))) === s; return { n, m, hits: a.filter(x => Math.sign(x) === s).length, clear: n >= least && same && Math.abs(m) >= 0.05 && Math.abs(m) > (T[n] || (n < 30 ? 3.1 : 3)) * se }; };
  const weekday = m => { const g = WEEK.map(() => []); for (const d of span) { const w = range(d - 3, d + 3); if (d - 3 < start || d + 3 > end || !w.every(clean)) continue; const base = val(m, w), x = at(m, d); if (base > 0 && isFinite(x)) g[dow(d)].push(x / base - 1); } return g.map(a => judge(a, 12)); };
  const weekOf = d => { const t = new Date(d * 864e5).getUTCDate(); return t <= 7 ? 0 : t <= 14 ? 1 : t <= 21 ? 2 : 3; };
  const inMonth = (m, wd) => {
    const f = d => at(m, d) / (1 + (wd[dow(d)].m || 0)), g = [{}, {}, {}, {}];
    for (const d of span) { if (!clean(d) || d - 15 < start || d + 15 > end) continue; const near = range(d - 15, d + 15).filter(clean).map(f).filter(isFinite); if (near.length < 20 || !(mean(near) > 0) || !isFinite(f(d))) continue; const k = iso(d).slice(0, 7), b = g[weekOf(d)]; (b[k] = b[k] || []).push(f(d) / mean(near) - 1); }
    return g.map(b => judge(Object.values(b).filter(a => a.length >= 4).map(mean), 6));
  };

  const last = n => range(end - n + 1, end), back = (ds, n) => ds.map(d => d - n), inside = ds => ds[0] >= start;
  // How often has this account moved this much before?
  const usual = (m, n) => { const now = Math.abs(chg(m, last(n), back(last(n), n))), past = []; for (let e = end - n; e - 2 * n + 1 >= start; e -= 7) { const w = range(e - n + 1, e), x = Math.abs(chg(m, w, back(w, n))); if (isFinite(x)) past.push(x); } return past.length < 10 || !isFinite(now) ? null : { share: past.filter(x => x < now).length / past.length, n: past.length, typical: median(past) }; };

  const out = [], p = (...x) => out.push(...x), table = (h, rows) => p('', '| ' + h.join(' | ') + ' |', '|' + h.map(() => '---').join('|') + '|', ...rows.map(r => '| ' + r.map(x => String(x).replace(/\|/g, '/')).join(' | ') + ' |'), '');
  const Mk = Object.values(M);
  p('# Audit numbers', '', `**Window:** ${iso(start)} to ${iso(end)}, ${span.length} days. ${span.length < DAYS ? `**Short of ${DAYS} days,** so comparisons with last year are ${span.length < YEAR + 28 ? 'missing' : 'partial'}.` : `That is 52 weeks plus the same 8 weeks a year earlier.`}`, '', 'Arithmetic only. "Claimed" means the ad platform says so.');
  p('', '## 1. Is the data usable?', '', ...L.sources.map(s => '- ' + s));
  const gaps = span.filter(d => !isFinite(mv(d))); if (gaps.length) p(`- **${gaps.length} days have no ${M.main.label.toLowerCase()} row:** ${gaps.slice(0, 8).map(iso).join(', ')}${gaps.length > 8 ? ' and more' : ''}`);
  for (const c of chans) if (adsFrom[c] > Math.max(start, from) + 7) p(`- **${c} rows start ${iso(adsFrom[c])}.** Confirm it had no spend before that. If the export is only short, every total before that date is wrong.`);
  for (const c of chans) { const lastRow = adDays.filter(d => by[d].ch[c]).at(-1); if (lastRow < end - 2) p(`- **${c} rows stop ${iso(lastRow)}.** Confirm it was paused.`); }
  for (const c of chans) { const ds = adDays.filter(d => by[d].ch[c] && d >= start && d <= end), holes = ds.slice(1).map((d, i) => [ds[i], d]).filter(([a, b]) => b - a > 7); if (holes.length) p(`- **${c} has no rows for:** ${holes.map(([a, b]) => `${iso(a + 1)} to ${iso(b - 1)}`).join(', ')}. I counted that as no spend. Confirm it was paused.`); }
  const late = storeDays.at(-1) - end; if (late > 3) p(`- **The ad files stop ${late} days before the store file,** so the audit stops there too. Export the ads again if they kept running.`);
  if (adDays.length && !lead) { const sp = span.filter(d => d >= from), ms = [...new Set(sp.map(d => iso(d).slice(0, 7)))].map(k => { const ds = sp.filter(d => iso(d).startsWith(k)); return { k, n: ds.length, s: mean(ds.map(d => sum(Object.values((by[d] || { ch: {} }).ch).map(x => x.spend)))), v: mean(ds.map(mv).filter(isFinite)) }; }).filter(m => m.n > 5), ts = Math.max(...ms.map(m => m.s)), tv = median(ms.map(m => m.v)), thin = ms.filter(m => m.s < 0.1 * ts && m.v > 0.5 * tv); if (thin.length) p(`- **Almost no ad spend but normal sales in ${thin.map(m => m.k).join(', ')}.** Ask whether another ad account, agency or channel was running then. If so, spend, MER and every comparison with those months are wrong. Get that data, or put the first good day in settings.json as "ads_complete_from" and run this again.`); }
  p(...notes.map(n => '- ' + n));
  if (today - 1 - end > 2) p(`- **The data stops ${today - 1 - end} days before yesterday,** so "lately" means up to ${iso(end)}.`);
  if (!adDays.length) p('- **No ad file was found.** Spend, MER and channel sections are missing.');
  if (!lead && !has('new_sales')) p('- **No new and returning split.** You cannot tell whether ads bring new customers.');
  if (!lead && !margin) p('- **No margin given,** so contribution margin is missing. Add `margin_before_ads` to settings.json.');
  if (has('sessions') && start < 20720 && end >= 20720) p('- **Shopify changed how it counts sessions on 2026-09-24.** If this is a Shopify store, do not compare sessions or orders per session across that date.');
  const vol = val(lead ? M.main : M.orders || M.main, last(Math.min(84, span.length))); if ((lead || M.orders) && vol < 10) p(`- **Low volume:** about ${num(vol, 1)} ${one}s a day lately. Single days and weekdays will be mostly noise.`);
  const silent = []; for (const c of chans) for (const d of span) { const w = range(d - 14, d - 1).filter(x => x >= start), cl = ad('claimed', c), usualC = median(w.map(cl)); if (w.length > 9 && usualC >= 12 && cl(d) < 0.25 * usualC && ad('spend', c)(d) > 0.5 * mean(w.map(ad('spend', c)))) { const q = silent.at(-1); if (q && q.c === c && d - q.b <= 2) q.b = d; else silent.push({ c, a: d, b: d }); } }
  if (silent.length) p(`- **Days with normal spend but under a quarter of the usual claimed conversions (tracking may have broken):** ${silent.slice(-12).map(q => `${q.c} ${iso(q.a)}${q.b > q.a ? ' to ' + iso(q.b) : ''}`).join(', ')}`);
  if (chans.length && (M.orders || lead)) {
    p('', '### Do the platforms claim more than the business got?', '', `Claimed conversions from all platforms / all ${one}s. A number over 100% proves double counting. A number under 100% proves nothing.`);
    table(['Period', 'Claimed', lead ? M.main.label : 'Orders', 'Claimed share'], [['Last 28 days', 0], ['The 28 before', 28], ['Same 28 days last year', YEAR]].filter(([, n]) => inside(back(last(28), n)) && back(last(28), n)[0] >= adStart).map(([l, n]) => { const ds = back(last(28), n), a = sum(ds.map(ad('claimed'))), b = sum(ds.map((lead ? M.main : M.orders).top).filter(isFinite)); return [l, show(a, 'n'), show(b, 'n'), b ? num(a / b * 100, 0) + '%' : 'n/a']; }));
  }

  p('## 2. What changed lately?', '', '"Bigger than" compares the change with every earlier change of the same length in this account. Under 80% is an ordinary move, and about 1 in 10 gets marked unusual by luck alone. "Normal days" leaves out marked and strange days. Totals are per day.');
  for (const n of [28, 7]) {
    if (span.length < 3 * n) continue; const now = last(n), was = back(now, n), ly = back(now, YEAR), okLy = inside(back(ly, n));
    p('', `### Last ${n} days (${iso(now[0])} to ${iso(end)}) against the ${n} before`);
    table(['Metric', `Last ${n}`, 'Before', 'Change', 'Change on normal days', 'Bigger than', 'Same change last year'], Mk.map(m => { const u = usual(m, n), c = chg(m, now, was), nn = now.filter(clean), nw = was.filter(clean); return [m.label, show(val(m, now), m.fmt), show(val(m, was), m.fmt), pct(c), nn.length === n && nw.length === n ? 'same' : nn.length < n / 2 || nw.length < n / 2 ? 'n/a' : pct(chg(m, nn, nw)), u ? `${Math.floor(u.share * 100)}% of ${u.n} past moves${u.share >= 0.9 && Math.abs(c) >= 0.1 ? ' **unusual**' : ''}` : 'too little history', okLy ? pct(chg(m, ly, back(ly, n))) : 'n/a']; }));
    if (M.cvr) { const L3 = [M.sessions, M.cvr, M.aov].map(m => Math.log(1 + chg(m, now, was))); if (L3.every(isFinite)) p(`Net sales = sessions x orders per session x order value: ${[M.sessions, M.cvr, M.aov].map((m, i) => `${m.label.toLowerCase()} ${pct(Math.exp(L3[i]) - 1)}`).join(', ')}.`); }
    for (const c of chans) table([`${c}, as claimed`, `Last ${n}`, 'Before', 'Change', 'Bigger than'], Object.values(P[c]).map(m => { const u = usual(m, n), x = chg(m, now, was); return [m.label, show(val(m, now), m.fmt), show(val(m, was), m.fmt), pct(x), u ? `${Math.floor(u.share * 100)}%${u.share >= 0.9 && Math.abs(x) >= 0.1 ? ' **unusual**' : ''}` : 'n/a']; }));
  }
  // The day each thing shifted. Things that shift together usually share a cause.
  const camp = {}, daySum = {}; for (const r of campaigns) { const k = r.ch + ': ' + r.name; (camp[k] = camp[k] || {})[r.d] = (camp[k][r.d] || 0) + r.spend; }
  const prod = {}; for (const r of products) { (prod[r.sku] = prod[r.sku] || {})[r.d] = (prod[r.sku][r.d] || 0) + r.sales; daySum[r.d] = (daySum[r.d] || 0) + r.sales; }
  const top = (g, n) => Object.entries(g).map(([k, v]) => [k, v, sum(range(end - 83, end).map(d => v[d] || 0))]).sort((a, b) => b[2] - a[2]).slice(0, n);
  const watch = [...Mk, ...chans.filter(() => chans.length > 1).map(c => ({ ...P[c].spend, label: c + ' spend' })), ...chans.flatMap(c => ['cpm', 'ctr'].map(k => ({ ...P[c][k], label: `${c} ${P[c][k].label}` }))), ...top(camp, 8).map(([k, v]) => ({ label: `${k} (spend)`, top: d => d < adStart ? NaN : v[d] || 0, fmt: '$' })), ...top(prod, 6).map(([k, v]) => ({ label: `${k} (share of sales)`, top: d => v[d] || 0, bottom: d => daySum[d] || NaN, fmt: '%' }))];
  const shifts = []; for (const m of watch) { let best = null; for (let d = Math.max(start + 14, end - 83); d <= end - 6; d++) { const A = range(d, Math.min(end, d + 13)).filter(clean), B = range(d - 14, d - 1).filter(clean); if (A.length < 5 || B.length < 7) continue; const x = A.map(q => at(m, q)).filter(isFinite), y = B.map(q => at(m, q)).filter(isFinite); if (x.length < 5 || y.length < 7) continue; const a = mean(x), b = mean(y), v = z => sum(z.map(q => (q - mean(z)) ** 2)) / (z.length - 1), se = Math.sqrt(v(x) / x.length + v(y) / y.length + 1e-9 * (a * a + b * b)), t = Math.abs(a - b) / se; if (Math.abs(a - b) >= 0.15 * Math.max(Math.abs(b), 1e-9) && t > 6 && (!best || t > best.t)) best = { m, d, a, b, t }; } if (best) shifts.push(best); }
  p('', '### Which day did it shift?', '', 'Lasting shifts of 15% or more in the last 12 weeks, on normal days, two weeks before against two weeks after. **Look for things that shifted together, and ask what happened that day.** The date can be off by a day or two.');
  if (shifts.length) table(['Date', 'What shifted', 'Before', 'After', 'Change'], shifts.sort((a, b) => a.d - b.d || b.t - a.t).map(s => [iso(s.d), s.m.label, show(s.b, s.m.fmt), show(s.a, s.m.fmt), s.b > 0 ? pct(s.a / s.b - 1) : 'started'])); else p('', 'Nothing shifted clearly.');
  p('Recent claimed conversions often rise for days, because platforms add late ones. Recent returns are also not all in yet.');

  p('', '## 3. This year against last year', '', 'Same weekdays, 364 days apart.');
  const yo = [28, 56].filter(n => inside(back(last(n), YEAR)));
  if (!yo.length) p('', 'Not enough history. This needs at least 392 days.');
  else {
    table(['Metric', ...yo.flatMap(n => [`Last ${n}`, 'Last year', 'Change'])], Mk.map(m => [m.label, ...yo.flatMap(n => [show(val(m, last(n)), m.fmt), show(val(m, back(last(n), YEAR)), m.fmt), pct(chg(m, last(n), back(last(n), YEAR)))])]));
    const a = back(last(28), YEAR), b = a.map(d => d + 28), sp = M.spend ? chg(M.spend, b, a) : NaN;
    p(`**What came next last year:** in the 28 days after this point (${iso(b[0])} to ${iso(b.at(-1))}), ${M.main.label.toLowerCase()} moved ${pct(chg(M.main, b, a))}${isFinite(sp) ? ` while ad spend moved ${pct(sp)}` : ''}. ${[...a, ...b].filter(d => marked.has(d)).length ? 'Marked days are in those numbers, so a sale can explain the move. ' : ''}One year is one example, not a forecast.`);
  }

  p('', '## 4. The rhythm of the business', '', 'Sale days, marked events and strange days are left out. **Clear** means the pattern is at least 5%, shows up in both halves of the data, and is too steady to be luck. Ignore the rest.', '', '### Day of the week, against the 7 days around it');
  const pats = ['main', 'new', 'cvr', 'rate', 'aov', 'spend', 'mer', 'cpl'].filter(k => M[k]), wds = pats.map(k => weekday(M[k])), cell = j => j.n < 4 ? 'n/a' : `${j.clear ? '**' + pct(j.m) + ' clear**' : pct(j.m)}`;
  table(['Day', ...pats.map(k => M[k].label)], [1, 2, 3, 4, 5, 6, 0].map(w => [WEEK[w], ...wds.map(x => cell(x[w]))]));
  const wn = Math.round(mean(wds[0].map(j => j.n))); if (wn < 12) p(`**Too few normal weeks to read a rhythm (about ${wn}).** This business is driven by its big days, so study those instead. If they were sales or launches, add them to events.csv.`);
  p(`Based on about ${wn} of each weekday. MER by weekday mostly shows *when people buy*, not when ads work, because many people see an ad on one day and buy on another.`, '', '### Week of the month, against the 31 days around it');
  const wms = pats.map((k, i) => inMonth(M[k], wds[i]));
  table(['Days', ...pats.map(k => M[k].label)], ['1 to 7', '8 to 14', '15 to 21', '22 to the end'].map((l, i) => [l, ...wms.map(x => x[i].n < 4 ? 'n/a' : `${cell(x[i])} (${x[i].hits} of ${x[i].n} months)`)]));
  p('### Month by month', '', 'You have one of most months, so a strong October could be the season, a sale, or more ad spend. Read across the row before you call it a season. Totals are per day.');
  const mk = [...new Set(span.map(d => iso(d).slice(0, 7)))];
  table(['Month', 'Days', ...Mk.map(m => m.label), 'Marked days'], mk.map(k => { const ds = span.filter(d => iso(d).startsWith(k)); return [k, ds.length, ...Mk.map(m => show(val(m, ds), m.fmt)), ds.filter(d => marked.has(d)).length]; }));

  p('## 5. Days that need an explanation', '');
  const ask = odd.filter(o => !marked.has(o.d)), runs = []; for (const o of ask) { const r = runs.at(-1); if (r && o.d - r.b <= 2 && (o.r > 1) === (r.x > 1)) { r.b = o.d; r.x = Math.abs(o.r - 1) > Math.abs(r.x - 1) ? o.r : r.x; } else runs.push({ a: o.d, b: o.d, x: o.r }); }
  const share = f => { const g = {}; let t = 0; for (const x of products) if (f(x.d)) { g[x.sku] = (g[x.sku] || 0) + x.sales; t += x.sales; } return t > 0 ? k => (g[k] || 0) / t : null; }, allP = share(() => true);
  const soldOn = r => { const on = allP && share(d => d >= r.a && d <= r.b); if (!on || r.x < 1) return ''; const top = [...new Set(products.map(x => x.sku))].map(k => ({ k, up: on(k) - allP(k) })).filter(x => x.up >= 0.05).sort((a, b) => b.up - a.up).slice(0, 2); return top.length ? `. Sold far more than usual: ${top.map(x => `${x.k} (${num(on(x.k) * 100, 0)}% of sales, normally ${num(allP(x.k) * 100, 0)}%)`).join(', ')}` : '. The product mix was normal'; };
  p(runs.length ? 'Far from the days around them, and nobody has said why. **Ask before you explain them.**' : 'No unexplained spikes or drops.', ...runs.sort((a, b) => Math.abs(Math.log(b.x || 0.01)) - Math.abs(Math.log(a.x || 0.01))).slice(0, 12).sort((a, b) => a.a - b.a).map(r => `- ${WEEK[dow(r.a)]} ${iso(r.a)}${r.b > r.a ? ' to ' + iso(r.b) : ''}: ${num(r.x, 1)}x a normal day${soldOn(r)}`));
  if (events.length) p('', '**Marked:** ' + events.filter(e => e.b >= start && e.a <= end).map(e => `${iso(e.a)}${e.b > e.a ? ' to ' + iso(e.b) : ''} ${e.what}`).join('; '));

  if (chans.length) {
    p('', '## 6. What happened when spend changed?', '', 'The biggest lasting changes in each channel: 14 days after against 14 before. **Readable** means other spend stayed within 15% and there was no marked or strange day. Even then it is a clue, not proof. "Bigger than" compares it with every other two-week move in sales, most of which had nothing to do with ads.');
    const moves = range(start + 27, end).map(e => Math.abs(chg(M.main, range(e - 13, e), range(e - 27, e - 14)))).filter(isFinite);
    const steps = [], tot = val(M.spend, span.filter(d => d >= adStart)) || 1;
    for (const c of chans) { const s = P[c].spend, cand = []; for (let d = Math.max(start, adStart) + 14; d + 13 <= end; d++) { const a = range(d, d + 13), b = range(d - 14, d - 1), x = val(s, a), y = val(s, b); if (Math.abs(x - y) >= 0.1 * tot && (y === 0 || x === 0 || Math.abs(Math.log(x / y)) >= Math.log(1.3))) cand.push({ c, d, a, b, x, y, z: Math.abs(x - y) }); } cand.sort((a, b) => b.z - a.z); const kept = []; for (const k of cand) if (kept.length < 4 && kept.every(q => Math.abs(q.d - k.d) >= 21)) kept.push(k); steps.push(...kept); }
    steps.sort((a, b) => a.d - b.d);
    if (!steps.length) p('', 'No channel had a lasting change of 30% or more. That means this account has never shown what happens when spend moves, so nobody can say from history. A test would.');
    else table(['Date', 'Channel', 'Spend a day', 'Other spend', M.main.label + ' a day', 'Bigger than', ...(M.new ? ['New-customer sales'] : []), 'Same weeks last year', 'Readable?'], steps.map(s => { const o = ds => sum(ds.map(d => ad('spend')(d) - ad('spend', s.c)(d))), ob = o(s.b), oc = ob > 0 ? o(s.a) / ob - 1 : (o(s.a) > 0 ? Infinity : 0), dirty = [...s.a, ...s.b].filter(d => !clean(d)).length, lyA = back(s.a, YEAR), lyB = back(s.b, YEAR); return [iso(s.d), s.c, `${show(s.y, '$')} → ${show(s.x, '$')}`, isFinite(oc) ? pct(oc) : 'new', `${show(val(M.main, s.b), M.main.fmt)} → ${show(val(M.main, s.a), M.main.fmt)} (${pct(chg(M.main, s.a, s.b))})`, `${num(moves.filter(x => x < Math.abs(chg(M.main, s.a, s.b))).length / moves.length * 100, 0)}%`, ...(M.new ? [pct(chg(M.new, s.a, s.b))] : []), inside(lyB) ? pct(chg(M.main, lyA, lyB)) : 'n/a', Math.abs(oc) <= 0.15 && !dirty ? 'yes' : `no: ${[Math.abs(oc) > 0.15 && 'other spend moved', dirty && `${dirty} odd or marked days`].filter(Boolean).join(', ')}`]; }));
    p('', '## 7. Campaigns, last 28 days', '', 'Spend and what the platform claims. **Do not rank campaigns by this table.** Branded search and retargeting always look best here.');
    const now = new Set(last(28)), was = new Set(back(last(28), 28)), cs = {}; for (const r of campaigns) { const w = now.has(r.d) ? 0 : was.has(r.d) ? 1 : -1; if (w < 0) continue; const x = cs[r.ch + '\u0000' + r.name] = cs[r.ch + '\u0000' + r.name] || [{ s: 0, si: 0, i: 0, k: 0, c: 0, v: 0 }, { s: 0, si: 0, i: 0, k: 0, c: 0, v: 0 }]; x[w].s += r.spend; x[w].c += r.claimed; x[w].v += r.value; if (r.impressions) { x[w].si += r.spend; x[w].i += r.impressions; x[w].k += r.clicks; } }
    const all28 = sum(Object.values(cs).map(x => x[0].s)) || 1, list = Object.entries(cs).filter(([, x]) => x[0].s + x[1].s > 0).sort((a, b) => b[1][0].s - a[1][0].s);
    table(['Channel', 'Campaign', 'Spend', 'Share', 'Before', 'CPM', 'CTR', 'Claimed', 'Claimed CPA', 'Claimed ROAS', 'ROAS before'], list.slice(0, 20).map(([k, [a, b]]) => [...k.split('\u0000'), show(a.s, '$'), num(a.s / all28 * 100, 0) + '%', b.s ? pct(a.s / b.s - 1) : 'new', show(a.i ? a.si / a.i * 1000 : NaN, '$2'), show(a.i ? a.k / a.i : NaN, '%'), show(a.c, 'n1'), show(a.c ? a.s / a.c : NaN, '$2'), ...[a, b].map(x => show(x.v > 0 && x.s > 0 ? x.v / x.s : NaN, 'x'))]));
    if (list.length > 20) p(`${list.length - 20} smaller campaigns spent ${show(sum(list.slice(20).map(([, x]) => x[0].s)), '$')} together.`);
  }
  let part = chans.length ? 8 : 6;
  for (const [title, col, rows, key] of [['Products', 'Product', products, 'sku'], ['Where sales came from', 'Place', places, 'where']]) if (rows.length) {
    p('', `## ${part++}. ${title}, last 28 days`, ''); const g = {}, now = new Set(last(28)), was = new Set(back(last(28), 28)); for (const r of rows) { const w = now.has(r.d) ? 0 : was.has(r.d) ? 1 : -1, k = r[key] || '(blank)'; if (w < 0) continue; const x = g[k] = g[k] || [{ u: 0, s: 0, c: 0 }, { u: 0, s: 0, c: 0 }]; x[w].u += r.units || 0; x[w].s += r.sales || 0; x[w].c += r.cogs || 0; }
    const list = Object.entries(g).sort((a, b) => b[1][0].s - a[1][0].s), t = sum(list.map(([, x]) => x[0].s)) || 1;
    table([col, 'Units', 'Net sales', 'Share', 'Change', 'Margin after product cost'], list.slice(0, 15).map(([k, [a, b]]) => [k, a.u ? show(a.u, 'n') : 'n/a', show(a.s, '$'), num(a.s / t * 100, 0) + '%', b.s > 0 ? pct(a.s / b.s - 1) : 'new', a.c > 0 && a.s > 0 ? num((a.s - a.c) / a.s * 100, 0) + '%' : 'no cost given']));
    const store28 = sum(last(28).map(M.main.top).filter(isFinite)); if (!lead && Math.abs(t / store28 - 1) > 0.05) p(`**This adds up to ${show(t, '$')} and the store file says ${show(store28, '$')}.** They should match. A query that stopped at 1,000 rows is a common reason.`);
  }
  const cols = Mk.filter(m => !m.bottom), csv = [['date', 'weekday', ...cols.map(m => m.label), ...chans.flatMap(c => [`${c} spend`, `${c} claimed`]), 'marked'].join(','), ...span.map(d => [iso(d), WEEK[dow(d)], ...cols.map(m => isFinite(m.top(d)) ? +m.top(d).toFixed(2) : ''), ...chans.flatMap(c => [ad('spend', c)(d), ad('claimed', c)(d)].map(x => isFinite(x) ? +x.toFixed(2) : '')), marked.has(d) ? `"${marked.get(d).replace(/"/g, "'")}"` : ''].join(','))].join('\n') + '\n';
  return { text: out.join('\n').replace(/\n{3,}/g, '\n\n') + '\n', csv, facts: { start, end, shifts: shifts.map(x => ({ d: x.d, label: x.m.label })), weekday: Object.fromEntries(pats.map((k, i) => [k, wds[i]])), month: Object.fromEntries(pats.map((k, i) => [k, wms[i]])), odd: ask, M, val, last, back, usual, chg } };
}

if (require.main === module) {
  const args = process.argv.slice(2), ei = args.indexOf('--end'), endArg = ei >= 0 ? Date.parse(args.splice(ei, 2)[1]) / 864e5 : undefined, dir = args[0];
  try {
    if (!dir || !fs.existsSync(dir)) throw Error('Usage: node tools/audit.js <folder with your CSV files> [--end 2026-12-31]');
    if (endArg !== undefined && !Number.isInteger(endArg)) throw Error('--end needs a date like 2026-12-31.');
    const files = fs.readdirSync(dir).filter(f => /\.(csv|tsv|txt)$/i.test(f) && !OURS.includes(f)).sort(), sp = path.join(dir, 'settings.json');
    if (!files.length) throw Error(`There are no .csv files in ${dir}.`);
    let settings = {}; if (fs.existsSync(sp)) try { settings = JSON.parse(fs.readFileSync(sp, 'utf8')); } catch (e) { throw Error('settings.json is not valid JSON.'); }
    const r = audit(files.map(f => readFile(path.join(dir, f))), settings, endArg);
    fs.writeFileSync(path.join(dir, 'results.md'), r.text); fs.writeFileSync(path.join(dir, 'daily.csv'), r.csv); console.log(r.text.split('\n## 2.')[0] + `\nFull results: ${path.join(dir, 'results.md')}\nOne row per day: ${path.join(dir, 'daily.csv')}`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
module.exports = { audit, readFile, dateReader, iso };
