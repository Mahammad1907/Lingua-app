// Lesson rhythm of the V2 course (docs/ekran-v2/AGILLI_DERS_SISTEMI.md, rules in docs/ekran-v2/is/agilli/rules.json).
// Plain Node, no packages. Run from the repo root:
//   node scripts/check-lesson-rhythm.cjs                — the check
//   node scripts/check-lesson-rhythm.cjs --list R15     — print every current violation of one rule
//   node scripts/check-lesson-rhythm.cjs --write-known  — write docs/ekran-v2/is/agilli/rhythm_known.json from the
//                                                          current "must" violations (the accepted baseline). Use it once,
//                                                          or after an owner-approved change; normally only delete lines.
// Data (read only):
//   docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv  — part (Hissə) and order inside the part (Aktiv sıra)
//   docs/ekran-v2/is/map/out/u*_d*.json, u*_exam.json — task order (array order), screen, mode, skill
//   docs/ekran-v2/is/agilli/B_vizual_teq.csv       — visual tag per task: sahne | yungul | sekilsiz
//   docs/ekran-v2/is/agilli/C_metrics.json         — difficulty D per task
//   src/data/lessonOrderMap.json                   — pilot order map (owner, 15 Dec 2026): while "enabled", its moves are
//                                                    applied to the map order, as the app does (src/data/lessonOrder.ts)
// Order: the JSON array order and the CSV row order / Aktiv sıra are checked to be the same; if they differ, the check
// fails (HARD). Pools (u*_pool.json) are not lessons and are not checked.
// HARD errors (exit 1): a task without a tag, a tag id that is not a task, an invalid tag value, a task without D,
// JSON and CSV disagree, rules.json invalid or a rule kind this script does not know.
// "warn" rules (TÖVSİYƏ) are only counted and shown. "must" rules (MƏCBURİ) are compared with rhythm_known.json
// (key: rule | lesson | task ids): a violation not in the list fails; a listed violation that is gone fails too
// ("köhnəlib, rhythm_known.json-dan sil") — the list only shrinks. Same style as scripts/check-voice-identity.cjs.
// This check reads order and tags only: it does not touch points, XP, bonuses, skill ring, review intervals or progress.
// If none of the agilli files are in the checkout yet (not committed), the check prints SKIP and passes.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const V2 = path.join(ROOT, 'docs', 'ekran-v2');
const AG = path.join(V2, 'is', 'agilli');
const MAP = path.join(V2, 'is', 'map', 'out');
const F = {
  csv: path.join(V2, 'BUTUN_640_TAPSIRIQ_XERITESI.csv'),
  rules: path.join(AG, 'rules.json'),
  tags: path.join(AG, 'B_vizual_teq.csv'),
  metrics: path.join(AG, 'C_metrics.json'),
  known: path.join(AG, 'rhythm_known.json'),
};
const rel = (p) => path.relative(ROOT, p);
const args = process.argv.slice(2);
const WRITE = args.includes('--write-known');
const LIST = args.includes('--list') ? args[args.indexOf('--list') + 1] : null;
if (args.includes('--list') && (!LIST || LIST.startsWith('--'))) { console.log('usage: node scripts/check-lesson-rhythm.cjs [--list R15] [--write-known]'); process.exit(1); }

const hard = [];
function die() {
  console.log(`FAIL: check-lesson-rhythm — ${hard.length} ciddi xəta (data və ya rules.json):\n  ${hard.slice(0, 40).join('\n  ')}${hard.length > 40 ? '\n  …' : ''}`);
  process.exit(1);
}

// ---------- files present? ----------
const agFiles = [F.rules, F.tags, F.metrics, F.known];
const present = agFiles.filter((f) => fs.existsSync(f));
if (!present.length) {
  console.log('check-lesson-rhythm: SKIP — docs/ekran-v2/is/agilli/ (rules.json, B_vizual_teq.csv, C_metrics.json, rhythm_known.json) bu checkout-da yoxdur');
  process.exit(0);
}
for (const f of [F.csv, F.rules, F.tags, F.metrics]) if (!fs.existsSync(f)) hard.push(`fayl yoxdur: ${rel(f)}`);
if (!WRITE && !fs.existsSync(F.known)) hard.push(`fayl yoxdur: ${rel(F.known)} (bir dəfə --write-known ilə yarat)`);
if (hard.length) die();

// ---------- CSV ----------
function parseCsv(text) {
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c;
  }
  if (q) throw new Error('CSV: closing quote missing');
  if (f.length || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift().map((h, i) => (i === 0 ? h.replace(/^﻿/, '') : h));
  const body = rows.filter((r) => !(r.length === 1 && r[0] === ''));
  return { head, rows: body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]]))), bad: body.filter((r) => r.length !== head.length).length };
}
const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { hard.push(`${rel(f)}: JSON oxunmur (${e.message})`); return null; } };

// ---------- rules.json (validate first) ----------
const RULES = readJson(F.rules);
const SCOPES = ['part', 'exam', 'day', 'unit', 'course'];
const KINDS = {
  maxRun: (r) => num(r, 'max') && (r.values == null || arr(r, 'values')) && (r.minValue == null || num(r, 'minValue')),
  share: (r) => arr(r, 'values') && (r.min != null || r.max != null) && (r.min == null || num(r, 'min')) && (r.max == null || num(r, 'max')),
  maxShare: (r) => num(r, 'max'),
  distinct: (r) => num(r, 'min'),
  covers: (r) => arr(r, 'requireAll'),
  edge: (r) => pos(r) && (r.allowed != null || r.forbidden != null) && (r.allowed == null || arr(r, 'allowed')) && (r.forbidden == null || arr(r, 'forbidden')),
  adjacentEdge: (r) => pos(r) && onlyUnit(r),
  edgeCount: (r) => pos(r) && num(r, 'max') && onlyUnit(r),
  curve: (r) => ['hardStart', 'hardEnd', 'earlyPeak', 'hardPair'].includes(r.check) && num(r, 'gap') && num(r, 'minN'),
  examVsLessons: (r) => num(r, 'minDelta') && onlyUnit(r),
};
function num(r, k) { return typeof r[k] === 'number' && Number.isFinite(r[k]); }
function arr(r, k) { return Array.isArray(r[k]) && r[k].length > 0; }
function pos(r) { return r.position === 'first' || r.position === 'last'; }
function onlyUnit(r) { return r.scopes.every((s) => s === 'unit'); }
let groupRx = null;
if (RULES) {
  if (!Array.isArray(RULES.rules) || !RULES.rules.length) hard.push('rules.json: "rules" siyahısı yoxdur');
  if (!RULES.derived || typeof RULES.derived !== 'object') { hard.push('rules.json: "derived" obyekti yoxdur'); RULES.derived = {}; }
  const fields = new Set([...Object.keys(RULES.taskFields || {}), ...Object.keys(RULES.derived || {})]);
  for (const [k, d] of Object.entries(RULES.derived || {})) if (!d || typeof d.from !== 'string' || !d.map || typeof d.map !== 'object') hard.push(`rules.json: derived.${k} səhvdir`);
  try { groupRx = new RegExp(RULES.groupSuffix); } catch (e) { hard.push(`rules.json: groupSuffix səhv regex (${e.message})`); }
  const seen = new Set();
  for (const r of RULES.rules || []) {
    const id = r && r.id;
    if (!id || typeof id !== 'string') { hard.push('rules.json: id-siz qayda'); continue; }
    if (seen.has(id)) hard.push(`rules.json: ${id} iki dəfə`); seen.add(id);
    if (!KINDS[r.kind]) { hard.push(`rules.json: ${id} — bu skript "${r.kind}" növünü tanımır`); continue; }
    if (r.level !== 'must' && r.level !== 'warn') hard.push(`rules.json: ${id} — level "${r.level}" (must və ya warn olmalıdır)`);
    if (!Array.isArray(r.scopes) || !r.scopes.length || r.scopes.some((s) => !SCOPES.includes(s))) { hard.push(`rules.json: ${id} — scopes səhvdir`); continue; }
    if (!fields.has(r.field)) hard.push(`rules.json: ${id} — field "${r.field}" taskFields/derived-də yoxdur`);
    if (r.except != null && !Array.isArray(r.except)) hard.push(`rules.json: ${id} — except siyahı olmalıdır`);
    if (!KINDS[r.kind](r)) hard.push(`rules.json: ${id} (${r.kind}) — lazımi sahələr yoxdur və ya səhvdir`);
  }
}
if (hard.length) die();

// ---------- tasks: CSV (part, Aktiv sıra) + map JSON (order, screen, mode, skill) ----------
const csv = parseCsv(fs.readFileSync(F.csv, 'utf8'));
if (csv.bad) hard.push(`${rel(F.csv)}: ${csv.bad} sətirdə sütun sayı səhvdir`);
const SKILL = { speaking: 'danışıq', writing: 'yazı', listening: 'dinləmə', reading: 'oxu' };
const first = (s) => String(s || '').trim().split(/\s+/)[0];
const csvRows = csv.rows.map((r) => {
  const part = String(r['Hissə'] || '').replace(/\s*\(.*\)\s*$/, '').trim();
  const unit = 'U' + String(r['Bölmə']).trim();
  const exam = /_exam$/.test(part);
  const d = part.match(/_d(\d+)/);
  return { id: r['Tapşırıq ID-si'], unit, part, exam, order: Number(r['Aktiv sıra']), lesson: exam ? unit + 'X' : d ? `${unit}D${d[1]}` : null,
    screen: first(r['Yeni ekran']), mode: first(r['Yeni rejim']), skill: String(r['Yeni bacarıq'] || '').trim() };
});
for (const r of csvRows) if (!r.lesson) hard.push(`CSV: ${r.id} — Hissə "${r.part}" dərs gününə uyğun gəlmir`);
const csvById = new Map();
for (const r of csvRows) { if (csvById.has(r.id)) hard.push(`CSV: ${r.id} iki dəfə`); csvById.set(r.id, r); }
// parts must be contiguous and Aktiv sıra 1..n inside each part
const partSeen = new Set(); let prevPart = null; let k = 0;
for (const r of csvRows) {
  if (r.part !== prevPart) { if (partSeen.has(r.part)) hard.push(`CSV: hissə ${r.part} bir yerdə deyil`); partSeen.add(r.part); prevPart = r.part; k = 0; }
  if (r.order !== ++k) hard.push(`CSV: ${r.id} — Aktiv sıra ${r.order}, gözlənilən ${k} (${r.part})`);
}
const lessonsInCsv = [...new Set(csvRows.map((r) => r.lesson))];
const tasks = [];
for (const lesson of lessonsInCsv) {
  const m = lesson.match(/^U(\d)(?:D(\d+)|X)$/);
  const file = path.join(MAP, m[2] ? `u${m[1]}_d${m[2]}.json` : `u${m[1]}_exam.json`);
  if (!fs.existsSync(file)) { hard.push(`fayl yoxdur: ${rel(file)}`); continue; }
  const list = readJson(file); if (!Array.isArray(list)) { hard.push(`${rel(file)}: siyahı deyil`); continue; }
  const want = csvRows.filter((r) => r.lesson === lesson).map((r) => r.id);
  const got = list.map((t) => t && t.id);
  if (want.join() !== got.join()) hard.push(`${rel(file)}: sıra CSV-dəki "Aktiv sıra" ilə eyni deyil (JSON: ${got.slice(0, 4).join(' ')}…, CSV: ${want.slice(0, 4).join(' ')}…)`);
  for (const t of list) {
    const c = csvById.get(t.id);
    if (!c) { hard.push(`${rel(file)}: ${t.id} CSV-də yoxdur`); continue; }
    const skill = SKILL[t.skill];
    if (t.screen !== c.screen || t.mode !== c.mode || skill !== c.skill) hard.push(`${t.id}: JSON (${t.screen} ${t.mode} ${t.skill}) və CSV (${c.screen} ${c.mode} ${c.skill}) fərqlidir`);
    tasks.push({ ...c, screen: t.screen, mode: t.mode, skill });
  }
}
if (!fs.existsSync(MAP)) { hard.push(`qovluq yoxdur: ${rel(MAP)}`); die(); }
for (const f of fs.readdirSync(MAP).filter((f) => /^u\d_(d\d+|exam)\.json$/.test(f))) {
  const m = f.match(/^u(\d)_(?:d(\d+)|exam)/); const lesson = m[2] ? `U${m[1]}D${m[2]}` : `U${m[1]}X`;
  if (!lessonsInCsv.includes(lesson)) hard.push(`${f}: CSV-də bu dərs yoxdur`);
}
// ---------- pilot order map (src/data/lessonOrderMap.json): the app plays these moves, so the rules check them too ----------
const ORDER_FILE = path.join(ROOT, 'src', 'data', 'lessonOrderMap.json');
const orderMap = fs.existsSync(ORDER_FILE) ? readJson(ORDER_FILE) : null;
if (orderMap && orderMap.enabled) {
  for (const m of orderMap.moves || []) {
    const i = tasks.findIndex((t) => t.id === m.task); const y = tasks.find((t) => t.id === m.after);
    if (i < 0 || !y) { hard.push(`lessonOrderMap.json: ${m.task} → ${m.after} — tapşırıq xəritədə yoxdur`); continue; }
    if (tasks[i].part !== y.part) { hard.push(`lessonOrderMap.json: ${m.task} və ${m.after} eyni hissədə deyil`); continue; }
    const [x] = tasks.splice(i, 1);
    tasks.splice(tasks.indexOf(y) + 1, 0, x);
  }
  if (hard.length) die();
}
const byId = new Map(tasks.map((t) => [t.id, t]));

// ---------- tags ----------
const TAGS = Object.keys((RULES.derived.pic || {}).map || { sahne: 1, yungul: 1, sekilsiz: 1 });
const tagCsv = parseCsv(fs.readFileSync(F.tags, 'utf8'));
const tagOf = new Map();
if (tagCsv.bad) hard.push(`${rel(F.tags)}: ${tagCsv.bad} sətirdə sütun sayı səhvdir`);
for (const r of tagCsv.rows) {
  const id = String(r.id || '').trim(); const tag = String(r.tag || '').trim();
  if (!id) { hard.push('B_vizual_teq.csv: id-siz sətir'); continue; }
  if (!byId.has(id)) hard.push(`B_vizual_teq.csv: ${id} — belə tapşırıq xəritədə yoxdur`);
  if (tagOf.has(id)) hard.push(`B_vizual_teq.csv: ${id} iki dəfə`);
  if (tag && !TAGS.includes(tag)) hard.push(`B_vizual_teq.csv: ${id} — teq "${tag}" səhvdir (${TAGS.join(' | ')})`);
  tagOf.set(id, tag);
}
const tagDrift = [];
for (const r of tagCsv.rows) { const t = byId.get(String(r.id).trim()); if (t && r.mode && r.mode !== t.mode) tagDrift.push(`${t.id} (${r.mode} → ${t.mode})`); }
for (const t of tasks) { t.tag = tagOf.get(t.id) || ''; if (!t.tag) hard.push(`${t.id}: vizual teq yoxdur (B_vizual_teq.csv)`); }

// ---------- difficulty ----------
const C = readJson(F.metrics);
const dOf = new Map();
if (C) {
  for (const t of (C.tasks || []).filter((x) => x.kind !== 'pool')) {
    if (!byId.has(t.id)) hard.push(`C_metrics.json: ${t.id} — belə tapşırıq xəritədə yoxdur`);
    dOf.set(t.id, t.D);
  }
}
for (const t of tasks) { t.difficulty = dOf.get(t.id); if (typeof t.difficulty !== 'number' || !Number.isFinite(t.difficulty)) hard.push(`${t.id}: çətinlik (D) yoxdur (C_metrics.json)`); }

// derived maps must cover every value
for (const [name, d] of Object.entries(RULES.derived)) for (const t of tasks) if (!(t[d.from] in d.map)) hard.push(`rules.json derived.${name}: "${t[d.from]}" (${t.id}) xəritədə yoxdur`);
if (hard.length) die();

// ---------- scopes ----------
const partOrder = []; const parts = {};
for (const t of tasks) { if (!parts[t.part]) { parts[t.part] = []; partOrder.push(t.part); } parts[t.part].push(t); }
const cache = {};
function scopes(name) {
  if (cache[name]) return cache[name];
  const out = [];
  if (name === 'part' || name === 'exam') {
    for (const p of partOrder) { const ts = parts[p]; if ((name === 'exam') === ts[0].exam) out.push({ id: p, lesson: ts[0].lesson, tasks: ts }); }
  } else if (name === 'day') {
    const days = {};
    for (const p of partOrder) {
      const ts = parts[p]; if (ts[0].exam) continue;
      (days[ts[0].lesson] = days[ts[0].lesson] || { id: ts[0].lesson, lesson: ts[0].lesson, tasks: [] }).tasks.push(...ts);
    }
    out.push(...Object.values(days));
  } else if (name === 'unit') {
    for (const u of [...new Set(tasks.map((t) => t.unit))]) {
      const days = scopes('day').filter((d) => d.tasks[0].unit === u);
      const exam = scopes('exam').filter((d) => d.tasks[0].unit === u);
      out.push({ id: u, lesson: u, tasks: days.flatMap((d) => d.tasks), days, exam });
    }
  } else if (name === 'course') out.push({ id: 'course', lesson: 'course', tasks: scopes('day').flatMap((d) => d.tasks) });
  return (cache[name] = out);
}

// ---------- rule kinds (same logic as docs/ekran-v2/is/agilli/tools/e_rules.cjs) ----------
const val = (t, field) => { const d = RULES.derived[field]; return d ? d.map[t[d.from]] : t[field]; };
const groupKey = (t) => { const m = t.id.match(groupRx); return m ? m[1] : t.id; };
const median = (a) => { const s = a.slice().sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
function curveFlags(ds, check, gap) {
  const n = ds.length; const med = median(ds); const mx = Math.max(...ds); const mn = Math.min(...ds);
  const second = ds.slice().sort((a, b) => b - a)[1]; const peak = ds.indexOf(mx);
  if (mx - mn <= 1) return [];
  const f = [];
  if (check === 'hardStart' && ds[0] >= second && ds[0] >= med + gap) f.push([0]);
  if (check === 'hardPair') for (let i = 0; i < n - 1; i++) if (ds[i] >= second && ds[i + 1] >= second && Math.min(ds[i], ds[i + 1]) >= med + gap) f.push([i, i + 1]);
  if (check === 'hardEnd' && ds[n - 1] === mx && ds[n - 1] >= med + gap) f.push([n - 1]);
  if (check === 'earlyPeak' && peak > 0 && peak < n / 3 && mx >= med + gap) f.push([peak]);
  return f;
}
function evalRule(r) {
  const out = [];
  const push = (s, ids, value) => out.push({ scope: s.id, lesson: ids && ids.length ? byId.get(ids[0]).lesson : s.lesson, ids: ids || [], value: String(value) });
  for (const sname of r.scopes) {
    for (const s of scopes(sname)) {
      if ((r.except || []).includes(s.id)) continue;
      const ts = s.tasks; const v = (t) => val(t, r.field);
      switch (r.kind) {
        case 'maxRun': {
          let run = []; let prev;
          const key = (t) => (r.minValue != null ? v(t) >= r.minValue : v(t));
          const counts = (t) => (r.minValue != null ? key(t) === true : !r.values || r.values.includes(key(t)));
          const flush = () => { if (run.length > r.max) push(s, run.map((t) => t.id), `${key(run[0])} ×${run.length} (max ${r.max})`); };
          for (const t of ts) {
            const kk = key(t);
            const same = run.length && kk === prev && counts(t) && !(r.useGroups && groupKey(t) === groupKey(run[run.length - 1]));
            if (same) run.push(t); else { flush(); run = counts(t) ? [t] : []; }
            prev = kk;
          }
          flush();
          break;
        }
        case 'share': {
          if (r.minN && ts.length < r.minN) break;
          const sh = ts.filter((t) => r.values.includes(v(t))).length / ts.length;
          if ((r.max != null && sh > r.max + 1e-9) || (r.min != null && sh < r.min - 1e-9)) push(s, null, sh.toFixed(3));
          break;
        }
        case 'maxShare': {
          if (r.minN && ts.length < r.minN) break;
          const cnt = {}; for (const t of ts) cnt[v(t)] = (cnt[v(t)] || 0) + 1;
          for (const [x, n] of Object.entries(cnt)) if (n / ts.length > r.max + 1e-9) push(s, null, `${x} ${n}/${ts.length}`);
          break;
        }
        case 'distinct': { const n = new Set(ts.map(v)).size; if (n < r.min) push(s, null, n); break; }
        case 'covers': {
          const have = new Set(ts.map(v)); const miss = r.requireAll.filter((x) => !have.has(x));
          if (miss.length) push(s, null, 'missing ' + miss.join('+'));
          break;
        }
        case 'edge': {
          const t = r.position === 'first' ? ts[0] : ts[ts.length - 1]; const x = v(t);
          if ((r.allowed && !r.allowed.includes(x)) || (r.forbidden && r.forbidden.includes(x))) push(s, [t.id], x);
          break;
        }
        case 'adjacentEdge': {
          const edges = s.days.map((d) => (r.position === 'first' ? d.tasks[0] : d.tasks[d.tasks.length - 1]));
          for (let i = 1; i < edges.length; i++) if (v(edges[i]) === v(edges[i - 1])) push(s, [edges[i - 1].id, edges[i].id], v(edges[i]));
          break;
        }
        case 'edgeCount': {
          const cnt = {};
          for (const d of s.days) { const t = r.position === 'first' ? d.tasks[0] : d.tasks[d.tasks.length - 1]; (cnt[v(t)] = cnt[v(t)] || []).push(t.id); }
          for (const [x, ids] of Object.entries(cnt)) if (ids.length > r.max) push(s, ids, `${x} ${ids.length}`);
          break;
        }
        case 'curve': {
          if (ts.length < r.minN) break;
          const ds = ts.map(v);
          for (const p of curveFlags(ds, r.check, r.gap)) push(s, p.map((i) => ts[i].id), p.map((i) => ds[i]).join('+'));
          break;
        }
        case 'examVsLessons': {
          const les = mean(s.tasks.map(v)); const ex = mean(s.exam.flatMap((e) => e.tasks).map(v));
          if (ex - les < r.minDelta) push(s, null, `exam ${ex.toFixed(2)} vs lessons ${les.toFixed(2)}`);
          break;
        }
        default: throw new Error('unknown kind ' + r.kind); // unreachable: validated above
      }
    }
  }
  return out;
}
// Baseline key: rule | lesson | first task id of the violation (a part-level violation without tasks: part:<id>).
// Only the first id, so a run that gets shorter but still breaks the rule keeps its key (review finding 4).
const keyOf = (r, it) => `${r.id}|${it.lesson}|${it.ids.length ? it.ids[0] : 'part:' + it.scope}`;
const describe = (r, it) => `${it.scope}: ${it.value}`;

const results = RULES.rules.map((r) => ({ r, items: evalRule(r) }));
if (LIST) {
  const x = results.find((y) => y.r.id === LIST);
  if (!x) { console.log(`FAIL: qayda ${LIST} rules.json-da yoxdur`); process.exit(1); }
  for (const it of x.items) console.log(keyOf(x.r, it), '—', describe(x.r, it));
  console.log(`${LIST} (${x.r.level}): ${x.items.length}`);
  process.exit(0);
}

const mustNow = new Map();
for (const { r, items } of results) if (r.level === 'must') for (const it of items) mustNow.set(keyOf(r, it), describe(r, it));
const warnTotal = results.filter((x) => x.r.level === 'warn').reduce((s, x) => s + x.items.length, 0);

if (WRITE) {
  const out = {
    _: 'scripts/check-lesson-rhythm.cjs üçün baseline. Bunlar indi qəbul olunmuş MƏCBURİ pozuntulardır (açar: qayda | dərs | tapşırıqlar). ' +
      'Siyahı yalnız kiçilir: pozuntu düzələndə sətri sil. Yeni pozuntu bura əlavə olunmur — sıranı və ya teqi düzəlt. ' +
      'Yaradılıb: node scripts/check-lesson-rhythm.cjs --write-known.',
    must: Object.fromEntries([...mustNow.entries()].sort(([a], [b]) => a.localeCompare(b))),
  };
  fs.writeFileSync(F.known, JSON.stringify(out, null, 1) + '\n');
  console.log(`check-lesson-rhythm: ${rel(F.known)} yazıldı — ${mustNow.size} məcburi pozuntu`);
  process.exit(0);
}

// ---------- compare with baseline ----------
const known = readJson(F.known);
if (!known || typeof known.must !== 'object' || known.must === null) { hard.push(`${rel(F.known)}: "must" obyekti yoxdur`); die(); }
const listed = Object.keys(known.must);
const fresh = [...mustNow.keys()].filter((key) => !(key in known.must));
const gone = listed.filter((key) => !mustNow.has(key));

for (const { r, items } of results) {
  const ex = items.slice(0, 3).map((it) => `${it.ids[0] || it.scope}(${it.value})`).join(', ');
  console.log(`  ${r.id.padEnd(4)} ${r.level === 'must' ? 'MƏCBURİ' : 'tövsiyə'} ${String(r.area).padEnd(8)} ${String(items.length).padStart(3)}${ex ? '  ' + ex : ''}${items.length > 3 ? ' …' : ''}`);
}
if (tagDrift.length) console.log(`  qeyd: B_vizual_teq.csv-də ${tagDrift.length} tapşırığın rejimi xəritədən fərqlidir (teqi yoxla): ${tagDrift.slice(0, 5).join(', ')}${tagDrift.length > 5 ? ' …' : ''}`);
if (fresh.length || gone.length) {
  if (fresh.length) console.log(`FAIL: ${fresh.length} yeni məcburi ritm pozuntusu (rhythm_known.json-da yoxdur) — sıranı və ya teqi düzəlt (docs/ekran-v2/AGILLI_DERS_SISTEMI.md):\n  ${fresh.slice(0, 40).map((key) => `${key} — ${mustNow.get(key)}`).join('\n  ')}${fresh.length > 40 ? '\n  …' : ''}`);
  if (gone.length) console.log(`FAIL: ${gone.length} pozuntu artıq yoxdur — köhnəlib, rhythm_known.json-dan sil:\n  ${gone.slice(0, 40).join('\n  ')}${gone.length > 40 ? '\n  …' : ''}`);
  process.exit(1);
}
console.log(`check-lesson-rhythm: ${tasks.length} tapşırıq, ${RULES.rules.length} qayda, ${mustNow.size} məcburi pozuntu (baseline), ${warnTotal} tövsiyə`);
