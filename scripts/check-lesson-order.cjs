// Pilot order map (owner, 15 Dec 2026; src/data/lessonOrderMap.json, applied in src/data/lessonOrder.ts).
// The lesson files are not edited during the pilot: the app moves a few task cards inside their lesson. This check
// makes sure that the map is safe and that the app and the rhythm check (scripts/check-lesson-rhythm.cjs, which reads
// the V2 map JSON + CSV "Aktiv sıra" and applies the same moves) see the same order:
//  1. every move names an existing task card and a card of the same lesson; a word/intro/explain card is never moved;
//     a task is moved at most once;
//  2. the switch works: with "enabled": false every lesson is exactly as in its file;
//  3. the moves change only places: every lesson keeps the same card ids (answers, audio, review keys, progress and
//     XP are keyed by lesson and task id, and no store keeps a position inside a lesson);
//  4. for every lesson part in the V2 map, the app's task order equals the map order with the moves applied.
// Run: node scripts/check-lesson-order.cjs   (needs typescript, like check-taught)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const ROOT = path.join(__dirname, '..');
const { designLessons } = require('../src/data/designLessons.ts');
const { withOrder, LESSON_ORDER } = require('../src/data/lessonOrder.ts');
const L = require('../src/utils/designLesson.ts');
const errors = [];
const base = (id) => id.replace(/([0-9])[a-z]$/, '$1');

// ---------- 1. the map itself ----------
if (typeof LESSON_ORDER.enabled !== 'boolean') errors.push('lessonOrderMap.json: "enabled" true və ya false olmalıdır');
if (!Array.isArray(LESSON_ORDER.moves)) errors.push('lessonOrderMap.json: "moves" siyahı olmalıdır');
const moves = Array.isArray(LESSON_ORDER.moves) ? LESSON_ORDER.moves : [];
const seenTask = new Set();
for (const m of moves) {
  if (!m || typeof m.task !== 'string' || typeof m.after !== 'string' || typeof m.why !== 'string' || !m.why.trim()) {
    errors.push(`lessonOrderMap.json: köçürmədə task, after və why (səbəb) olmalıdır: ${JSON.stringify(m)}`); continue;
  }
  if (m.task === m.after) errors.push(`lessonOrderMap.json: ${m.task} öz-özündən sonra qoyula bilməz`);
  if (seenTask.has(m.task)) errors.push(`lessonOrderMap.json: ${m.task} iki dəfə köçürülür`);
  seenTask.add(m.task);
  const homes = designLessons.filter((l) => !l.reviewOf && l.cards.some((c) => base(c.id) === m.task));
  if (homes.length !== 1) { errors.push(`lessonOrderMap.json: ${m.task} — ${homes.length} dərsdə tapıldı (1 olmalıdır)`); continue; }
  const lesson = homes[0];
  if (!lesson.cards.some((c) => base(c.id) === m.after)) errors.push(`lessonOrderMap.json: ${m.task} → ${m.after}: ${m.after} eyni dərsdə (${lesson.id}) yoxdur`);
  const moved = lesson.cards.filter((c) => base(c.id) === m.task);
  for (const c of moved) if (!L.isTask(c)) errors.push(`lessonOrderMap.json: ${c.id} (${c.type}) tapşırıq deyil — söz, giriş və izah kartları köçürülmür`);
}

// ---------- 2 + 3. switch and ids ----------
// With the switch off withOrder must return the lesson object itself (nothing moves).
for (const l of designLessons) if (withOrder(l, { enabled: false, moves }) !== l) errors.push(`${l.id}: "enabled": false olanda dərs dəyişir — açar işləmir`);
// The lessons with the switch off (rebuilt), compared with the app's lessons: same card ids, only places differ.
const fileLessons = (() => {
  const saved = LESSON_ORDER.enabled; LESSON_ORDER.enabled = false;
  try {
    const key = require.resolve('../src/data/designLessons.ts');
    delete require.cache[key];
    return require('../src/data/designLessons.ts').designLessons;
  } finally { LESSON_ORDER.enabled = saved; delete require.cache[require.resolve('../src/data/designLessons.ts')]; }
})();
const byIdFile = new Map(fileLessons.map((l) => [l.id, l]));
let changedLessons = 0;
for (const l of designLessons) {
  const f = byIdFile.get(l.id);
  if (!f) { errors.push(`${l.id}: sıra açıq olanda var, bağlı olanda yoxdur`); continue; }
  const a = l.cards.map((c) => c.id); const b = f.cards.map((c) => c.id);
  if ([...a].sort().join() !== [...b].sort().join()) errors.push(`${l.id}: kart ID-ləri dəyişib (sıra yalnız yeri dəyişməlidir)`);
  if (a.join() !== b.join()) changedLessons++;
}
if (fileLessons.length !== designLessons.length) errors.push(`dərs sayı fərqlidir: açıq ${designLessons.length}, bağlı ${fileLessons.length}`);

// ---------- 4. app order = V2 map order + moves ----------
function parseCsv(text) {
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c;
  }
  if (f.length || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift().map((h, i) => (i === 0 ? h.replace(/^﻿/, '') : h));
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const CSV = path.join(ROOT, 'docs', 'ekran-v2', 'BUTUN_640_TAPSIRIQ_XERITESI.csv');
let compared = 0;
if (fs.existsSync(CSV)) {
  const parts = {};
  for (const r of parseCsv(fs.readFileSync(CSV, 'utf8'))) {
    const part = String(r['Hissə'] || '').replace(/\s*\(.*\)\s*$/, '').trim();
    (parts[part] = parts[part] || []).push({ id: r['Tapşırıq ID-si'], pos: Number(r['Aktiv sıra']) });
  }
  for (const [part, list] of Object.entries(parts)) {
    // the map may split one card in two (d1_c07a, d1_c07b): compare by base id
    const want = [...new Set(list.sort((a, b) => a.pos - b.pos).map((t) => base(t.id)))];
    if (LESSON_ORDER.enabled) for (const m of moves) {
      const i = want.indexOf(m.task); const j = want.indexOf(m.after);
      if (i < 0 || j < 0) continue;
      want.splice(i, 1); want.splice(want.indexOf(m.after) + 1, 0, m.task);
    }
    const l = designLessons.find((x) => x.id === part);
    if (!l) continue; // a V2 part the app does not have yet
    const have = [...new Set(l.cards.filter((c) => L.isTask(c)).map((c) => base(c.id)))].filter((id) => want.includes(id));
    compared++;
    if (have.join() !== want.join()) errors.push(`${part}: tətbiqin sırası xəritə ilə eyni deyil\n    xəritə: ${want.join(' ')}\n    tətbiq: ${have.join(' ')}`);
  }
  for (const m of moves) if (!Object.values(parts).some((list) => list.some((t) => t.id === m.task))) errors.push(`lessonOrderMap.json: ${m.task} V2 xəritəsində yoxdur — ritm yoxlaması onu görməz`);
}

if (errors.length) {
  console.log(`FAIL: check-lesson-order — ${errors.length} səhv:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-lesson-order: sıra xəritəsi ${LESSON_ORDER.enabled ? 'AÇIQ' : 'BAĞLI'}, ${moves.length} köçürmə, ${changedLessons} dərsin sırası dəyişib; ${compared} hissədə tətbiq = xəritə; ID-lər eyni`);
