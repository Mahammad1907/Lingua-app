// Partial result (“Fikrin aydındır!”, Qiymətləndirmə mərhələ 1, 14 Dec 2026 — user + ChatGPT decision).
// 1. gradeText without `{ partial: true }` behaves exactly as before (exams, Bacarıq yoxlaması, old callers).
// 2. With it, only two slips become partial: a written missing apostrophe and a missing am/is/are where am/is/are is
//    not what the lesson practises. Capital letters and commas stay correct; an incomplete answer stays wrong.
// 3. DesignLesson wiring: partial counts as done (no retry), but the learning records see the slip.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const L = require('../src/utils/designLesson.ts');
const { resolveNames } = require('../src/config/characters.ts');
const { designLessons } = require('../src/data/designLessons.ts');

const tasks = new Map();
const lessonOf = new Map();
for (const l of designLessons) for (const c of [...l.cards, ...(l.pool ?? [])]) {
  if (!L.isTask(c)) continue;
  tasks.set(c.id, c); lessonOf.set(c.id, l);
  if (c.review) { tasks.set(`${c.id}R`, { ...c, ...c.review }); lessonOf.set(`${c.id}R`, l); }
}
const grade = (id, answer, partial = true) => {
  const t = tasks.get(id); assert.ok(t, `${id} exists`);
  return L.gradeText(resolveNames(t), answer, t.type === 'voice', partial ? { partial: true, beTarget: L.lessonTeachesBe(lessonOf.get(id)) } : {});
};

// [task, answer, status with partial, status without partial, fix.right]
const CASES = [
  // Unchanged right answers (capital letters and commas never matter).
  ['u6d4_c10', "Water, please. I'm thirsty.", 'correct', 'correct'],
  ['u6d4_c10', "Water please, I'm thirsty", 'correct', 'correct'],
  ['u6d7_c11', 'my favorite food is pizza', 'correct', 'correct'],
  ['u5d8_c10', "No, it isn't. My bag is black.", 'correct', 'correct'],
  ['u4d1_c12', 'This is Lamir.', 'correct', 'correct'],
  // Written missing apostrophe → partial (was correct with a spelling note, or wrong for its/it's).
  ['u5d8_c10', 'No, it isnt. My bag is black.', 'partial', 'correct', "isn't"],
  ['u4d1_c12', 'Its Lamir.', 'partial', 'wrong', "It's"],
  ['u5d5_c26', 'No, its red.', 'partial', 'wrong', "it's"],
  ['u6d3_c10', 'No, I dont.', 'partial', 'correct', "don't"],
  // Missing am/is/are where the lesson does not practise it (b5_d2: possessive 's) → partial.
  ['u5d2_c10', "No, it Lamir's.", 'partial', 'wrong', "it's Lamir's"],
  // Missing am/is/are where it is the target → stays wrong.
  ['u6d4_c10', 'Water, please. I thirsty.', 'wrong', 'wrong'], // b6_d4 teaches I'm hungry / thirsty
  ['u3d1_c11', 'Me too! I from Baku.', 'wrong', 'wrong'],      // b3_d1 has be variants
  ['u3d3a_c14', 'I Turkish.', 'wrong', 'wrong'],               // the model answer starts with I'm
  ['d4_c09', 'I fine, thanks. And you?', 'wrong', 'wrong'],    // “I'm fine” is the chunk
  ['u2d1b_c12', 'You welcome.', 'wrong', 'wrong'],             // set phrase
  ['u4d1_c12', 'He my friend.', 'wrong', 'wrong'],
  // Wrong meaning / incomplete answers stay wrong.
  ['u6d7_c11', 'My favorite food is phone.', 'wrong', 'wrong'],
  ['u6d4_c10', 'Water.', 'wrong', 'wrong'],
  // A spoken answer is never an apostrophe slip.
  ['u6d4_c10', 'Water, please. Im thirsty.', 'unknown', 'unknown'],
];
for (const [id, answer, withP, without, right] of CASES) {
  const g = grade(id, answer), g0 = grade(id, answer, false);
  assert.equal(g.status, withP, `${id} “${answer}” with partial`);
  assert.equal(g0.status, without, `${id} “${answer}” without partial`);
  if (right) assert.equal(g.fix?.right, right, `${id} “${answer}” fix`);
  if (g.status === 'partial') assert.ok(g.fix?.mine && g.fix.rule && ['be', 'apostrophe'].includes(g.kind), `${id} partial has fix and kind`);
}

// 1. Without the flag nothing is ever partial, across every write/voice task and a few broken forms of its answers.
let scanned = 0;
for (const [id, t] of tasks) {
  if ((t.type !== 'write' && t.type !== 'voice') || !t.rule) continue;
  const task = resolveNames(t);
  for (const a of task.rule.answers.slice(0, 2)) {
    for (const b of [a, a.replace(/'/g, ''), a.replace(/\b(I)'m\b/, '$1'), a.replace(/\b(it|he|she)'s\b/i, '$1')]) {
      assert.notEqual(L.gradeText(task, b, task.type === 'voice').status, 'partial', `${id} “${b}” partial without the flag`);
      scanned++;
    }
  }
}

// 3. Wiring.
const dl = fs.readFileSync('src/components/design/DesignLesson.tsx', 'utf8');
assert.match(dl, /partial: !lesson\.exam && !lesson\.skillCheck && !textHelpActive && !\(t\.type === 'write' && \(t\.tiles \|\| t\.letters \|\| t\.keypad\)\)/, 'partial only in free lesson answers');
assert.match(dl, /const learnOk = correct && !partial;/);
assert.match(dl, /useRulesStore\.getState\(\)\.recordTask\(id, learnOk\)/, 'rules see the slip');
assert.match(dl, /kindRecord\(\{ task, id, correct: learnOk,/, 'mistake kinds see the slip');
assert.match(dl, /all\[id\]\?\.partial\),/, 'a partial task is due tomorrow');
assert.match(dl, /tone="partial" title="Fikrin aydındır!" short=\{practiced \? PRACTICE_NOTE : 'Kiçik bir düzəliş edək\.'\}/);
assert.match(dl, /'Sabah bunu yenidən məşq edəcəyik\.'/);
assert.ok(!/if \(graded\.status === 'partial'\)[^\n]*enqueue/.test(dl), 'no end-of-lesson retry for partial');
assert.equal(L.taskStatus({ first: 'correct', partial: true }), 'minorFix', 'partial without help: Kiçik düzəliş');
assert.equal(L.statusLabels.minorFix, 'Kiçik düzəliş');
assert.equal(L.taskStatus({ first: 'correct', partial: true, assisted: true }), 'assisted', 'help used wins');
const us = fs.readFileSync('src/store/userStore.ts', 'utf8');
assert.match(us, /t\.evidence\?\.partial\)/, 'no perfect bonus with a partial answer');

console.log(`check-partial: ${CASES.length} answers, ${scanned} unflagged gradings, wiring.`);
