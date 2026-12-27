#!/usr/bin/env node
// Turns a creative map file into a spreadsheet of every combination and a map page with the brand's data already in it.
//   node tools/matrix.js my-brand/creative-map.json
//   node tools/matrix.js my-brand/creative-map.json --options my-brand/options.csv     (after editing the Options tab)
// Writes creative-matrix.xlsx and creative-map.html next to the map, then prints a summary.
// Live ads are optional. Without them the map shows every ad the brand could make. With them it shows the gaps.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), c = require('./src/core.js');
const LIMIT = 200000, fail = m => { console.error(m); process.exit(1); };

function read(map) {
  const options = {}; for (const k of c.VARS) options[k] = k === 'stage' ? c.STAGES.map(code => ({ code, stars: 0, note: '' })) : c.parseOptions(map[k]);
  for (const k of c.VARS) if (!options[k].length) throw Error(`The matrix has no ${k} options yet.`);
  const acc = c.readAccount(c.parseAds(map.ads).ads, Math.max(1, +map.days || 1), c.parseTags(map.tags)), unlisted = [];
  // A live value missing from the options still belongs on the map, but it is often a typo, so report it.
  for (const a of acc.live) for (const k of c.VARS) if (!options[k].some(o => o.code === a[k])) { options[k].push({ code: a[k], stars: 0, note: '' }); if (a[k] !== 'none') unlisted.push(`${a[k]} (${k})`); }
  return { options, ...acc, unlisted, rules: c.parseRules(map.rules), total: c.comboCount(options) };
}

function rows(m, seed) {
  const key = a => c.VARS.map(k => a[k]).join('_'), live = new Set(m.live.map(key)), out = [];
  for (const x of c.combos(m.options)) if (live.has(key(x)) || !c.ruledOut(x, m.rules)) out.push([...c.VARS.map(k => x[k]), live.has(key(x)) ? 'live' : 'no ad yet', key(x) + '_v1']);
  const r = c.rng(seed); for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

// ---------- a small .xlsx writer, so nothing needs installing ----------
const TABLE = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let x = 0xFFFFFFFF; for (const v of b) x = TABLE[(x ^ v) & 255] ^ (x >>> 8); return (x ^ 0xFFFFFFFF) >>> 0; };
function zip(files) {
  const parts = [], dir = []; let at = 0;
  for (const [name, text] of files) {
    const n = Buffer.from(name), raw = Buffer.from(text), z = zlib.deflateRawSync(raw), h = Buffer.alloc(26);
    h.writeUInt16LE(20, 0); h.writeUInt16LE(0x0800, 2); h.writeUInt16LE(8, 4); h.writeUInt16LE(0x21, 8); h.writeUInt32LE(crc(raw), 10); h.writeUInt32LE(z.length, 14); h.writeUInt32LE(raw.length, 18); h.writeUInt16LE(n.length, 22);
    const off = Buffer.alloc(14); off.writeUInt32LE(at, 10);
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), h, n, z); dir.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), h, off, n); at += 30 + n.length + z.length;
  }
  const d = Buffer.concat(dir), end = Buffer.alloc(22); end.write('PK\x05\x06', 0, 'latin1'); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(d.length, 12); end.writeUInt32LE(at, 16);
  return Buffer.concat([...parts, d, end]);
}
const xml = s => String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
function workbook(tabs) {
  const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', X = 'http://schemas.openxmlformats.org', col = i => String.fromCharCode(65 + i);
  const sheet = ({ head, rows, widths }) => `${H}<worksheet xmlns="${X}/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${
    [head, ...rows].map((r, n) => `<row r="${n + 1}">${r.map((v, i) => v === '' || v == null ? '' : `<c r="${col(i)}${n + 1}" t="inlineStr"${n ? '' : ' s="1"'}><is><t>${xml(v)}</t></is></c>`).join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:${col(head.length - 1)}${rows.length + 1}"/></worksheet>`;
  return zip([
    ['[Content_Types].xml', `${H}<Types xmlns="${X}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${tabs.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `${H}<Relationships xmlns="${X}/package/2006/relationships"><Relationship Id="rId1" Type="${X}/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `${H}<workbook xmlns="${X}/spreadsheetml/2006/main" xmlns:r="${X}/officeDocument/2006/relationships"><sheets>${tabs.map((t, i) => `<sheet name="${xml(t.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `${H}<Relationships xmlns="${X}/package/2006/relationships">${tabs.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${X}/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${tabs.length + 1}" Type="${X}/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', `${H}<styleSheet xmlns="${X}/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>`],
    ...tabs.map((t, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheet(t)])
  ]);
}

const EVIDENCE = ['assumption', 'some evidence', 'good evidence', 'strong evidence'];
function sheets(m, all) {
  const list = k => m.options[k].filter(o => o.code !== 'none'), deep = Math.max(...c.VARS.map(k => list(k).length));
  return workbook([
    { name: 'Options', head: c.VARS, widths: [26, 26, 26, 24, 12], rows: Array.from({ length: deep }, (_, i) => c.VARS.map(k => (list(k)[i] || {}).code || '')) },
    { name: 'All combinations', head: [...c.VARS, 'status', 'ad name'], widths: [26, 26, 26, 24, 12, 13, 90], rows: all },
    { name: 'Why these options', head: ['part', 'option', 'how sure we are', 'note'], widths: [16, 26, 20, 80], rows: c.VARS.filter(k => k !== 'stage' && k !== 'format').flatMap(k => list(k).map(o => [k, o.code, EVIDENCE[o.stars], o.note])) }
  ]);
}

function page(map) {
  const html = fs.readFileSync(path.join(__dirname, 'creative-map.html'), 'utf8'), mark = '/*MINE*/null';
  if (html.split(mark).length !== 2) throw Error('tools/creative-map.html is out of date. Run python3 tools/src/build.py.');
  return html.replace(mark, () => JSON.stringify(map).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'));
}

if (require.main === module) {
  const [file, flag, sheet] = process.argv.slice(2);
  if (!file || (flag && (flag !== '--options' || !sheet))) fail('Usage: node tools/matrix.js <creative-map.json> [--options <options.csv>]');
  let map; try { map = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { fail(`I could not read ${file}: ${e.message}`); }
  try {
    if (sheet) { const o = c.parseOptionSheet(fs.readFileSync(sheet, 'utf8'), map); if (!o) fail(`${sheet} needs columns named persona, angle and circumstance.`); Object.assign(map, o); }
    const m = read(map); if (m.total > LIMIT) fail(`${m.total.toLocaleString()} combinations is too many to use. Merge options that mean the same thing, and get under ${LIMIT.toLocaleString()}.`);
    const all = rows(m, 1), html = page(map), dir = path.dirname(file), put = (n, d) => { fs.writeFileSync(path.join(dir, n), d); return path.join(dir, n); };
    if (sheet) fs.writeFileSync(file, JSON.stringify(map, null, 1));
    console.log(JSON.stringify({
      files: [put('creative-matrix.xlsx', sheets(m, all)), put('creative-map.html', html)],
      math: c.VARS.map(k => m.options[k].filter(o => o.code !== 'none').length).join(' x ') + ' = ' + m.total, ruled_out: m.total - all.length, on_the_map: all.length,
      ...(m.live.length || m.unread.length ? c.coverage(m.options, m.live) : { live: 'none added, which is fine. The map shows every ad they could make' }), room_for_ads: c.slots(+map.budget, +map.cpa, +map.min || 1), not_in_options: [...new Set(m.unlisted)],
      needs_a_tag: m.unread.map(a => a.name)
    }, null, 2));
  } catch (e) { fail(e.message); }
}
module.exports = { read, rows, workbook, sheets, page };
