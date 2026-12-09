// Error kinds (docs/AGILLI_OYRENIM.md §1, 9 Dec 2026).
// 1. From Bölmə 5 on every specific wrong-answer variant (not `other`) of every task, its review version and its pool
//    has a kind from ERROR_KINDS. Bölmə 1–4 are only reported (tagged / not yet).
// 2. Grading carries the variant's kind; the strength rules (decay, weak, strong) and taskKinds work as described.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const E = require('../src/utils/errorKinds.ts');
const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');

const FROM_UNIT = 5;
const errors = [];
const report = {};
let checked = 0;
const isOther = v => 'other' in v.match;
for (const lesson of designLessons) {
  const unit = lesson.unit ?? 1;
  for (const card of [...lesson.cards, ...(lesson.pool ?? [])]) {
    if (!L.isTask(card)) continue;
    const versions = [['main', card], ...(card.review ? [['review', L.reviewTask(lesson, card.id)]] : [])];
    for (const [name, task] of versions) for (const v of task.variants) {
      if (v.kind !== undefined && !E.isErrorKind(v.kind)) errors.push(`${lesson.id} ${card.id} (${name}): naməlum növ “${v.kind}”`);
      if (isOther(v)) continue;
      const r = report[unit] ??= { tagged: 0, untagged: 0 };
      if (v.kind) r.tagged++; else r.untagged++;
      if (unit >= FROM_UNIT) {
        checked++;
        if (!v.kind) errors.push(`${lesson.id} ${card.id} (${name}): “${v.short ?? v.explain.reason}” — kind yoxdur`);
      }
    }
  }
}
assert.ok(checked >= 150, `Bölmə ${FROM_UNIT}+ variantları tapılmadı (${checked})`);
if (errors.length) { console.error(`check-error-kinds: ${errors.length} FAIL\n  ${errors.slice(0, 40).join('\n  ')}`); process.exit(1); }

// ── grading carries the kind ──
const u5 = designLessons.find(l => l.id === 'a1_en_b5_d1');
const choice = L.lessonFlow(u5).find(c => c.id === 'u5d1_c05');
assert.equal(L.gradeChoice(choice, "It's an bag.").kind, 'article', 'choice: kind of the chosen option');
assert.equal(L.gradeChoice(choice, "It's a bag.").kind, undefined, 'a right answer has no kind');
const write = L.lessonFlow(u5).find(c => c.id === 'u5d1_c08');
assert.equal(L.gradeText(write, "Who's this?").kind, 'question', 'write: kind of the matched pattern');
assert.equal(L.gradeText({ ...write, variants: [] }, "What's is this?").kind, 'be', 'a common slip has its own kind');
assert.deepEqual(E.taskKinds(choice), ['article']);

// ── strength over time ──
const DAY = 864e5, t0 = Date.UTC(2026, 11, 9);
let s = {};
s = E.addKindAnswer(s, ['article'], false, 'article', t0);
assert.equal(E.kindStrength(s.article, t0), 'weak', 'a fresh mistake is weak');
s = E.addKindAnswer(s, ['article', 'be'], true, undefined, t0 + DAY);
assert.equal(E.kindStrength(s.be, t0 + DAY), 'learning', 'a right answer touches every practised kind');
assert.equal(E.kindStrength(s.article, t0 + DAY), 'learning', 'right after wrong: not weak any more (weights equal-ish)');
assert.equal(E.addKindAnswer(s, ['be'], false, undefined, t0), s, 'a mistake of no known kind changes nothing');
assert.equal(E.addKindAnswer(s, [], true, undefined, t0), s, 'a task that practises no kind changes nothing');
for (let i = 2; i < 6; i++) s = E.addKindAnswer(s, ['be'], true, undefined, t0 + i * DAY);
assert.equal(E.kindStrength(s.be, t0 + 6 * DAY), 'strong', 'five right answers make it strong');
// Old mistakes fade: many old mistakes, then two right answers much later → not weak.
let old = {};
for (let i = 0; i < 4; i++) old = E.addKindAnswer(old, ['plural'], false, 'plural', t0);
old = E.addKindAnswer(old, ['plural'], true, undefined, t0 + 60 * DAY);
old = E.addKindAnswer(old, ['plural'], true, undefined, t0 + 61 * DAY);
assert.notEqual(E.kindStrength(old.plural, t0 + 61 * DAY), 'weak', 'mistakes two months old count much less');
// Weakest first.
let w = {};
w = E.addKindAnswer(w, [], false, 'article', t0);
w = E.addKindAnswer(w, [], false, 'preposition', t0);
w = E.addKindAnswer(w, [], false, 'preposition', t0 + 1);
assert.deepEqual(E.weakKinds(w, t0 + 2), ['preposition', 'article']);
assert.equal(E.kindStrength(undefined, t0), 'new');
for (const k of E.ERROR_KINDS) assert.ok(E.ERROR_KIND_LABEL[k], `${k}: ad yoxdur`);

const lines = Object.entries(report).map(([u, r]) => `Bölmə ${u}: ${r.tagged} növlü, ${r.untagged} növsüz`);
console.log(`check-error-kinds: ok — Bölmə ${FROM_UNIT}+: ${checked} variant növlüdür. ${lines.join('; ')}`);
