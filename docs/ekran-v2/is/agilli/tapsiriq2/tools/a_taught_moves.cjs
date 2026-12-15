#!/usr/bin/env node
// Tapşırıq 2, analitik A. Heç bir faylı dəyişmir.
// Tətbiqin dərs fayllarını (src/data/designLessons.ts) YADDAŞDA yükləyir, köçürmələri yaddaşda tətbiq edir və
// sonra scripts/check-taught.cjs-i eyni yaddaş üzərində işə salır ("söz öyrədilmədən əvvəl istifadə olunmur",
// "eyni ekran növü dalbadal gəlmir", "iki dərs eyni üç ekranla bitmir").
//   NODE_PATH=<typescript olan node_modules> node a_taught_moves.cjs [--moves A|AC|ACE|ACEF|F] [--compare]
// --compare: tətbiqdəki tapşırıq sırasını V2 xəritəsinin sırası (C_metrics.json) ilə müqayisə edir.
// Köçürmə qaydası e_rules.cjs ilə eynidir: "X, Y-dən sonra". Tətbiqdə X kartı Y kartından (və Y-yə aid izah
// kartlarından) dərhal sonra qoyulur. Bölünmüş söhbət (c11 -> c11a, c11b) birlikdə köçür.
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
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? (args[i + 1] || true) : null; };
const { designLessons } = require(path.join(ROOT, 'src/data/designLessons.ts'));
const L = require(path.join(ROOT, 'src/utils/designLesson.ts'));

function readMoves(file, listName) {
  const src = fs.readFileSync(path.join(AG, 'tools', file), 'utf8');
  const start = src.indexOf(listName + ' = ['); const end = src.indexOf('\n]', start);
  const out = []; const rx = /^\s*\('([\w]+)',\s*'after',\s*'([\w]+)'/gm; let m;
  const block = src.slice(start, end); while ((m = rx.exec(block))) out.push([m[1], m[2]]); return out;
}
const MOVES_E = [['u5x_c09', 'u5x_c06'], ['u2x_c02', 'u2x_c03'], ['u1x_c11', 'u1x_c13']];
const FIX = JSON.parse(fs.readFileSync(path.join(__dirname, 'a_fix_moves.json'), 'utf8'));
const mv = opt('--moves') || '';
const moves = [];
if (/A/.test(mv)) moves.push(...readMoves('a_moves.py', 'MOVES'));
if (/C/.test(mv)) moves.push(...readMoves('c_moves.py', 'MOVES_C'));
if (/E/.test(mv)) moves.push(...MOVES_E);
if (/F/.test(mv)) moves.push(...FIX[process.env.A_FIX || 'plan'].moves.map((m) => [m[0], m[1]]));

const base = (id) => id.replace(/([0-9])[a-z]$/, '$1');
const lessonOf = (id) => designLessons.find((l) => l.cards.some((c) => base(c.id) === id || c.id === id));

if (args.includes('--compare')) {
  const C = JSON.parse(fs.readFileSync(path.join(AG, 'C_metrics.json'), 'utf8'));
  const parts = {}; for (const t of C.tasks) if (t.kind !== 'pool') (parts[t.part] = parts[t.part] || []).push(t);
  let same = 0; let diff = 0; let missing = 0;
  for (const [p, list] of Object.entries(parts)) {
    const want = list.sort((a, b) => a.pos - b.pos).map((t) => t.id);
    const l = designLessons.find((x) => x.id === p);
    if (!l) { missing++; console.log('app-da yoxdur:', p); continue; }
    const have = [...new Set(l.cards.filter((c) => L.isTask(c)).map((c) => base(c.id)))].filter((id) => want.includes(id));
    if (have.join() === want.join()) same++; else { diff++; console.log('FƏRQLİ', p, '\n  map:', want.join(' '), '\n  app:', have.join(' ')); }
  }
  const appTasks = designLessons.filter((l) => parts[l.id]).flatMap((l) => l.cards.filter((c) => L.isTask(c)).map((c) => base(c.id)));
  const nonTask = designLessons.filter((l) => parts[l.id]).flatMap((l) => l.cards.filter((c) => !L.isTask(c))).length;
  console.log(`hissə: eyni ${same}, fərqli ${diff}, app-da yox ${missing}; app-da tapşırıq kartı ${new Set(appTasks).size}, tapşırıq olmayan kart (intro/söz/izah) ${nonTask}`);
  process.exit(0);
}

const log = [];
for (const [x, y] of moves) {
  const l = lessonOf(x);
  if (!l) { log.push(`ATLANDI ${x}: app-da kart yoxdur`); continue; }
  const cards = l.cards;
  const grp = cards.filter((c) => base(c.id) === x);
  for (const g of grp) cards.splice(cards.indexOf(g), 1);
  let j = -1; for (let k = 0; k < cards.length; k++) if (base(cards[k].id) === y) j = k;
  if (j < 0) throw new Error(`${x} after ${y}: ${y} ${l.id}-də yoxdur`);
  while (cards[j + 1] && cards[j + 1].type === 'explain') j++;
  cards.splice(j + 1, 0, ...grp);
  log.push(`${l.id}: ${x} -> ${y}-dən sonra`);
}
for (const l of designLessons) l.cards.forEach((c, i) => { if ('number' in c && c.type !== 'explain') c.number = i + 1; });
console.log(`moves=${mv || 'none'} tətbiq olundu: ${log.length}`);
if (args.includes('--verbose')) console.log(log.join('\n'));
require(path.join(ROOT, 'scripts/check-taught.cjs'));
