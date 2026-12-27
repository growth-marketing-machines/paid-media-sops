#!/usr/bin/env node
// Picks one gap from a saved creative map and gives it a random format. Used by /static-ad and /video-ad.
//   node tools/pick.js my-brand/creative-map.json --type static
//   node tools/pick.js my-brand/creative-map.json --type video --name home-worker_any_any_any_early --seed 42
//   node tools/pick.js my-brand/creative-map.json --type static --avoid home-worker_easier-reading_new-remote-job
// It skips any persona, angle and circumstance already briefed in the "briefs" folder next to the map.
// The same map, briefs and seed always give the same answer.
const fs = require('fs'), path = require('path'), c = require('./src/core.js');
const FORMATS = JSON.parse(fs.readFileSync(path.join(__dirname, 'formats.json'), 'utf8'));
// Seconds. Length is part of what makes videos different from each other. Our working ranges, not platform rules.
const LENGTHS = { early: [15, 30, 45, 60], middle: [15, 30, 45], late: [8, 15, 30] };
// How many of the best gaps to draw from. A short list would keep returning the same few people.
const DRAW = 20;
const fail = m => { console.error(m); process.exit(1); };

function pick(map, opt) {
  const trio = a => [a.persona, a.angle, a.circumstance].join('_'), avoid = new Set((opt.avoid || []).map(n => trio(c.wanted(n))));
  const seed = opt.seed == null ? Math.floor(Math.random() * 1e6) : opt.seed, r = c.rng(seed), one = a => a[Math.floor(r() * a.length)];
  const want = c.wanted(opt.name), options = {}, rules = c.parseRules(map.rules);
  for (const k of c.VARS) options[k] = k === 'stage' ? c.STAGES.map(code => ({ code, stars: 0, note: '' })) : c.parseOptions(map[k]);
  if (want.stage && !c.STAGES.includes(want.stage)) throw Error('The journey stage must be early, middle or late.');
  for (const k of ['persona', 'angle', 'circumstance']) if (want[k] && !options[k].some(o => o.code === want[k])) options[k].push({ code: want[k], stars: 0, note: '' });
  for (const k of ['persona', 'angle', 'circumstance']) if (!options[k].length) throw Error(`The map has no ${k} options yet. Add some, or name one.`);
  const { live, unread } = c.readAccount(c.parseAds(map.ads).ads, Math.max(1, +map.days || 1), c.parseTags(map.tags));
  // Live values that are missing from Options still count when we look for gaps.
  for (const a of live) for (const k of ['persona', 'angle', 'circumstance']) if (!options[k].some(o => o.code === a[k])) options[k].push({ code: a[k], stars: 0, note: '' });

  const fits = f => Object.hasOwn(FORMATS, f) && (!opt.type || FORMATS[f].type === opt.type) && (!want.stage || FORMATS[f].stages.includes(want.stage));
  // The brand's own list comes first, because it leaves out looks that do not suit the brand. The full library is the fallback.
  let formats = want.format ? [want.format] : options.format.map(o => o.code).filter(fits), from = want.format ? 'you named it' : 'your matrix';
  if (!formats.length) { formats = Object.keys(FORMATS).filter(fits); from = 'the full library, because your matrix has none that fit. Check it suits the brand'; }
  // Prefer formats that are not live yet. Fall back to all of them when every one is.
  const fresh = formats.filter(f => !live.some(a => a.format === f)); if (fresh.length) formats = fresh;
  let ideas = [], format;
  while (formats.length && !ideas.length) {
    format = one(formats); formats = formats.filter(f => f !== format);
    const known = Object.hasOwn(FORMATS, format) ? FORMATS[format] : null, stages = known && !want.stage ? known.stages : c.STAGES;
    ideas = c.suggest({ ...options, format: [{ code: format, stars: 0, note: '' }], stage: options.stage.filter(s => stages.includes(s.code)) }, live, rules, DRAW, want).filter(i => (want.persona && want.angle && want.circumstance) || !avoid.has(trio(i)));
  }
  const all = k => want[k];
  if (!ideas.length && c.VARS.every(all)) ideas = [{ ...want, name: c.VARS.map(all).join('_') + '_v1', why: ['You named every part. It is close to an ad you already run, so make the look clearly different.'] }];
  if (!ideas.length) throw Error('Nothing fits. Loosen the name, the "never pair these" rules or the list to avoid.');
  const best = one(ideas), info = Object.hasOwn(FORMATS, best.format) ? FORMATS[best.format] : null, note = k => ((options[k] || []).find(o => o.code === best[k]) || {}).note || '';
  const type = opt.type || (info && info.type) || 'static', seconds = type === 'video' ? (opt.seconds || one(LENGTHS[best.stage])) : null, rooms = c.slots(+map.budget, +map.cpa, +map.min || 1);
  return {
    name: best.name + (seconds ? `_${seconds}s` : ''), type, seed,
    persona: best.persona, persona_note: note('persona'), angle: best.angle, angle_note: note('angle'), circumstance: best.circumstance, circumstance_note: note('circumstance'), stage: best.stage, stage_guide: c.STAGE_GUIDE[best.stage], format: best.format, format_from: from,
    ...(seconds ? { seconds, max_spoken_words: Math.floor(seconds * 2.5) } : {}),
    format_guide: info ? { what: info.what, why: info.why, careful: info.careful, sketch: `tools/formats/${best.format}.svg` } : 'Not in the library. Ask what it looks like.',
    why_this_gap: best.why, live_ads_read: live.length, live_ads_not_readable: unread.length, room_for_ads: rooms, open_slots: rooms == null ? null : Math.max(0, rooms - live.length - unread.length)
  };
}

if (require.main === module) {
  const args = process.argv.slice(2), opt = {}; let file;
  for (let i = 0; i < args.length; i++) {
    if (!args[i].startsWith('--')) { file = args[i]; continue; }
    const k = args[i].slice(2), v = args[++i]; if (!['type', 'name', 'seed', 'seconds', 'avoid'].includes(k) || v == null) fail(`I do not know the option ${args[i - 1]}. Use --type, --name, --seed, --seconds or --avoid.`);
    opt[k] = k === 'seed' || k === 'seconds' ? Number(v) : k === 'avoid' ? v.split(',') : v; if (Number.isNaN(opt[k])) fail(`--${k} needs a number.`);
  }
  if (opt.type && !['static', 'video'].includes(opt.type)) fail('--type is static or video.');
  if (!file) fail('Usage: node tools/pick.js <creative-map.json> [--type static|video] [--name persona_angle_circumstance_format_stage] [--seed n]');
  let map; try { map = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { fail(`I could not read ${file}. Save it from the Ads tab of the creative map.`); }
  const briefs = path.join(path.dirname(file), 'briefs');
  if (fs.existsSync(briefs)) opt.avoid = (opt.avoid || []).concat(fs.readdirSync(briefs).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)));
  try { console.log(JSON.stringify(pick(map, opt), null, 2)); } catch (e) { fail(e.message); }
}
module.exports = { pick, FORMATS };
