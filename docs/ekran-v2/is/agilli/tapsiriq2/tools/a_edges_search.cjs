#!/usr/bin/env node
// Tapşırıq 2, analitik A. Heç bir faylı dəyişmir (hər şey yaddaşda).
// Hər dərs günü üçün: hansı MÖVCUD tapşırıq günün birinci tapşırığı ola bilər (açılış) və hansı istehsal
// tapşırığı günün sonuncusu ola bilər (yekun) — scripts/check-taught.cjs-in ÖZ məntiqi ilə yoxlanır
// (söz öyrədilmədən əvvəl işlənmir; ifadə öz kartından əvvəl görünmür; eyni ekran növü dalbadal gəlmir;
// iki dərs eyni üç ekranla bitmir). Əsas sıra: A + C + §3.0 + a_fix_moves.json[plan_ace] (ACEF).
//   NODE_PATH=<typescript> node a_edges_search.cjs [--base none|ACEF] [--apply a_edges_moves.json] > out.json
// Açılış namizədi X: tətbiqdə X birinci tapşırığın (T0) yerinə qoyulur (T0-dan əvvəlki söz kartlarından sonra).
//   front=true: X intro-dan dərhal sonra, bu günün heç bir söz kartından əvvəl də keçir (= "yaddaş yoxlaması" ola bilər).
// Yekun namizədi X: günün son hissəsindəki istehsal tapşırığı hissənin sonuna köçürülür.
'use strict';
const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const ROOT = path.resolve(__dirname, '../../../../../..');
const AG = path.join(ROOT, 'docs/ekran-v2/is/agilli');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const { designLessons } = require(path.join(ROOT, 'src/data/designLessons.ts'));
const L = require(path.join(ROOT, 'src/utils/designLesson.ts'));

// ---- check-taught.cjs as a function (source read, not copied: same rules, returns the problem list) ----
const ctFile = path.join(ROOT, 'scripts/check-taught.cjs');
let ctSrc = fs.readFileSync(ctFile, 'utf8');
ctSrc = ctSrc.replace(/if \(problems\.length\) \{[\s\S]*$/, 'return problems;');
ctSrc = ctSrc.replace("const { designLessons } = require('../src/data/designLessons.ts');", 'const designLessons = __LESSONS;');
const ctFn = new Function('require', '__LESSONS', '__dirname', 'module', ctSrc);
const Module = require('module');
const ctRequire = Module.createRequire(ctFile);
const checkTaught = (lessons) => ctFn(ctRequire, lessons, path.dirname(ctFile), {});

// ---- moves ----
function readMoves(file, listName) {
  const src = fs.readFileSync(path.join(AG, 'tools', file), 'utf8');
  const start = src.indexOf(listName + ' = ['); const end = src.indexOf('\n]', start);
  const out = []; const rx = /^\s*\('([\w]+)',\s*'after',\s*'([\w]+)'/gm; let m;
  const block = src.slice(start, end); while ((m = rx.exec(block))) out.push([m[1], m[2]]); return out;
}
const base = (id) => id.replace(/([0-9])[a-z]$/, '$1');
const lessonOf = (id) => designLessons.find((l) => l.cards.some((c) => base(c.id) === id));
function moveAfter(x, y) {
  const l = lessonOf(x); const cards = l.cards;
  const grp = cards.filter((c) => base(c.id) === x); for (const g of grp) cards.splice(cards.indexOf(g), 1);
  let j = -1; for (let k = 0; k < cards.length; k++) if (base(cards[k].id) === y) j = k;
  if (j < 0) throw new Error(`${x} after ${y}`);
  while (cards[j + 1] && cards[j + 1].type === 'explain') j++;
  cards.splice(j + 1, 0, ...grp);
}
function moveBefore(x, y) { // put x right before task y (after the word cards that precede y)
  const l = lessonOf(x); const cards = l.cards;
  const grp = cards.filter((c) => base(c.id) === x); for (const g of grp) cards.splice(cards.indexOf(g), 1);
  const j = cards.findIndex((c) => base(c.id) === y); cards.splice(j, 0, ...grp);
}
function moveFront(x) { // right after the intro card
  const l = lessonOf(x); const cards = l.cards;
  const grp = cards.filter((c) => base(c.id) === x); for (const g of grp) cards.splice(cards.indexOf(g), 1);
  const j = cards.findIndex((c) => c.type !== 'intro'); cards.splice(j, 0, ...grp);
}
function moveEnd(x) {
  const l = lessonOf(x); const cards = l.cards;
  const grp = cards.filter((c) => base(c.id) === x); for (const g of grp) cards.splice(cards.indexOf(g), 1);
  cards.push(...grp);
}
const baseMv = opt('--base') || 'ACEF';
const moves = [];
if (/A/.test(baseMv)) moves.push(...readMoves('a_moves.py', 'MOVES'));
if (/C/.test(baseMv)) moves.push(...readMoves('c_moves.py', 'MOVES_C'));
if (/E/.test(baseMv)) moves.push(['u5x_c09', 'u5x_c06'], ['u2x_c02', 'u2x_c03'], ['u1x_c11', 'u1x_c13']);
if (/F/.test(baseMv)) moves.push(...JSON.parse(fs.readFileSync(path.join(__dirname, 'a_fix_moves.json'), 'utf8')).plan_ace.moves.map((m) => [m[0], m[1]]));
for (const [x, y] of moves) moveAfter(x, y);
const applyFile = opt('--apply');
const applied = applyFile ? JSON.parse(fs.readFileSync(path.resolve(applyFile), 'utf8')) : null;
if (applied) for (const m of applied.moves) {
  if (m.kind === 'open') moveBefore(m.x, m.y); else if (m.kind === 'front') moveFront(m.x); else if (m.kind === 'end') moveEnd(m.x);
  else if (m.kind === 'insert') { // previous day's pool task as a memory check, right after the intro of the day's first lesson part
    const src = designLessons.flatMap((l) => l.pool || []).find((t) => t.id === m.x);
    if (!src) throw new Error('pool task yoxdur: ' + m.x);
    const l = lessonOf(m.y); const j = l.cards.findIndex((c) => c.type !== 'intro');
    l.cards.splice(j, 0, JSON.parse(JSON.stringify({ ...src, id: m.x + '_yad' }), (k, v) => v));
  } else moveAfter(m.x, m.y);
}

// ---- day structure from C_metrics (lesson days only) ----
const C = JSON.parse(fs.readFileSync(path.join(AG, 'C_metrics.json'), 'utf8'));
const dayParts = {}; const info = {};
for (const t of C.tasks) { info[t.id] = t; if (t.kind !== 'lesson') continue; const d = (dayParts[t.day] = dayParts[t.day] || []); if (!d.includes(t.part)) d.push(t.part); }
const lessonIdx = (id) => designLessons.findIndex((l) => l.id === id);
const snapshot = () => designLessons.map((l) => l.cards.slice());
const restore = (s) => designLessons.forEach((l, i) => { l.cards = s[i].slice(); });
const keyOf = (p) => p.replace(/^Dərs \d+ /, '');
const problemsUpTo = (idx) => new Set(checkTaught(designLessons.slice(0, idx + 1)).filter((p) => p.includes(`Dərs ${designLessons[idx].order}`) || /eyni üç ekranla/.test(p)));
const tasksOf = (l) => [...new Set(l.cards.filter((c) => L.isTask(c)).map((c) => base(c.id)))];

const out = { base: baseMv, applied: applyFile || null, days: {} };
if (args.includes('--check')) { const pr = checkTaught(designLessons); console.log(JSON.stringify({ problems: pr }, null, 1)); process.exit(0); }
const all0 = checkTaught(designLessons);
out.baseProblems = all0;
for (const [day, parts] of Object.entries(dayParts)) {
  const first = designLessons[lessonIdx(parts[0])]; const lastL = designLessons[lessonIdx(parts[parts.length - 1])];
  const t0 = tasksOf(first)[0]; const tl = tasksOf(lastL); const tEnd = tl[tl.length - 1];
  const rec = { parts, first: t0, last: tEnd, open: [], end: [] };
  const snap = snapshot();
  const fi = lessonIdx(parts[0]); const before = problemsUpTo(fi);
  for (const x of tasksOf(first).slice(1)) {
    for (const kind of ['open', 'front']) {
      if (kind === 'open') moveBefore(x, t0); else moveFront(x);
      const after = problemsUpTo(fi); const neu = [...after].filter((p) => !before.has(p));
      rec.open.push({ x, kind, ok: neu.length === 0, why: neu.slice(0, 2).map(keyOf) });
      restore(snap);
    }
  }
  const li = lessonIdx(parts[parts.length - 1]);
  const before2 = new Set(checkTaught(designLessons).filter((p) => true));
  for (const x of tl.slice(0, -1)) {
    const scr = info[x] && info[x].screen; if (!/^(S1|S2|S3|W1)$/.test(scr || '')) continue;
    moveEnd(x);
    const after = checkTaught(designLessons); const neu = after.filter((p) => !before2.has(p));
    rec.end.push({ x, ok: neu.length === 0, why: neu.slice(0, 2) });
    restore(snap);
  }
  out.days[day] = rec;
}
console.log(JSON.stringify(out, null, 1));
