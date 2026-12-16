// Error kinds (docs/AGILLI_OYRENIM.md §1, 9 Dec 2026).
// 1. Every specific wrong-answer variant (not `other`) of every task, its review version and its pool has a kind from
//    ERROR_KINDS — from Bölmə 1 on (9 Dec 2026, user decision: Bölmə 1–4 tagged too, src/data/errorKindTags.ts; before
//    that only Bölmə 5+ was required). Every key of the Bölmə 1–4 table names a real variant (no stale lines).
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

const FROM_UNIT = 1;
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
assert.ok(checked >= 1600, `Bölmə ${FROM_UNIT}+ variantları tapılmadı (${checked})`);
// The Bölmə 1–4 table: every line names a variant that exists (a changed wrong answer must update its line).
const { KIND_TAGS, kindTagKey } = require('../src/data/errorKindTags.ts');
const keys = new Set();
for (const lesson of designLessons) for (const card of [...lesson.cards, ...(lesson.pool ?? [])]) {
  if (!L.isTask(card)) continue;
  for (const v of card.variants) keys.add(kindTagKey(lesson.id, card.id, 'main', v));
  for (const v of card.review?.variants ?? []) keys.add(kindTagKey(lesson.id, card.id, 'review', v));
}
// A card replaced by a V2 screen override (src/data/screens) keeps its lines: they must still name the OLD card's variants.
// (Codex R1 Q2: computed from the original lessons, not from a table filled while the lessons were built.)
const { replacedCards } = require('../src/data/screens/index.ts');
for (const [at, card] of replacedCards(require('../src/data/designLessons.ts').rawDesignLessons)) {
  const lessonId = at.split('|')[0];
  for (const v of card.variants) keys.add(kindTagKey(lessonId, card.id, 'main', v));
  for (const v of card.review?.variants ?? []) keys.add(kindTagKey(lessonId, card.id, 'review', v));
}
for (const k of Object.keys(KIND_TAGS)) if (!keys.has(k)) errors.push(`errorKindTags.ts: “${k}” heç bir variantı göstərmir (köhnə sətir)`);
assert.ok(Object.keys(KIND_TAGS).length >= 1300, 'Bölmə 1–4 table present');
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
// Two-field task: a field's own variants; task-wide ones only on the first field (never counted twice).
const u5d6 = designLessons.find(l => l.cards.some(c => c.id === 'u5d6_c12'));
const two = L.lessonFlow(u5d6).find(c => c.id === 'u5d6_c12');
const kindsA = E.taskKinds(two, 'u5d6_c12a'), kindsB = E.taskKinds(two, 'u5d6_c12b');
const own = f => [...new Set(two.variants.filter(v => v.field === f && v.kind).map(v => v.kind))];
const wide = [...new Set(two.variants.filter(v => !v.field && v.kind).map(v => v.kind))];
assert.deepEqual(kindsB, own('u5d6_c12b'), 'second field: only its own variants');
assert.deepEqual([...kindsA].sort(), [...new Set([...own('u5d6_c12a'), ...wide])].sort(), 'first field: its own + task-wide');
assert.ok(kindsB.length > 0, 'second field practises a kind');
// A swapped answer is one mistake: its kind is on the first field only.
const greetTwo = L.lessonFlow(designLessons.find(l => l.id === 'a1_en_b1_v2_d1')).find(c => c.id === 'd1_c10');
const swapTask = { ...greetTwo, variants: greetTwo.variants.map(v => 'swapped' in v.match ? { ...v, kind: 'order' } : v) };
const swapped = L.gradeTwo(swapTask, { d1_c10a: 'Goodbye!', d1_c10b: 'Hello!' });
assert.equal(swapped.status, 'wrong', 'swapped messages are wrong');
assert.deepEqual([swapped.fields.d1_c10a.kind, swapped.fields.d1_c10b.kind], ['order', undefined], 'swapped: one kind, on the first field');

// ── what one answer records (the lesson screen's gate) ──
const base = { task: choice, id: choice.id, kind: 'article', reviewing: false, assisted: false, carried: false };
assert.deepEqual(E.kindRecord({ ...base, correct: false }), { practised: ['article'], correct: false, wrongKind: 'article' });
assert.deepEqual(E.kindRecord({ ...base, correct: true }), { practised: ['article'], correct: true, wrongKind: undefined }, 'a right answer passes no wrong kind');
for (const flag of ['reviewing', 'assisted', 'carried']) assert.equal(E.kindRecord({ ...base, correct: false, [flag]: true }), null, `${flag}: nothing recorded`);
assert.deepEqual(E.kindRecord({ ...base, task: two, id: 'u5d6_c12b', correct: true }).practised, kindsB, 'a field id gives the field\'s kinds');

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
s = E.addKindAnswer(s, ['be'], true, undefined, t0 + 2 * DAY);
assert.equal(E.kindStrength(s.be, t0 + 2 * DAY), 'learning', 'two right answers are not strong yet');
s = E.addKindAnswer(s, ['be'], true, undefined, t0 + 3 * DAY);
assert.equal(E.kindStrength(s.be, t0 + 3 * DAY), 'strong', 'three right answers make it strong');
// A mistake weakens only its own kind; a right answer touches only practised kinds.
const only = E.addKindAnswer({}, ['article', 'be'], false, 'article', t0);
assert.deepEqual(Object.keys(only), ['article'], 'a mistake weakens only its own kind');
// A last mistake keeps a kind weak only while it is recent; then the weights decide.
const lone = E.addKindAnswer(E.addKindAnswer(E.addKindAnswer({}, ['be'], true, undefined, t0), ['be'], true, undefined, t0), ['be'], false, 'be', t0);
assert.equal(E.kindStrength(lone.be, t0 + 10 * DAY), 'weak', 'a recent last mistake is weak');
assert.notEqual(E.kindStrength(lone.be, t0 + (E.RECENT_DAYS + 1) * DAY), 'weak', 'an old last mistake no longer decides');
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
// Equal weight: the most recent first.
let tie = E.addKindAnswer({}, [], false, 'article', t0);
tie = E.addKindAnswer(tie, [], false, 'plural', t0 + 1);
assert.deepEqual(E.weakKinds(tie, t0 + 2), ['plural', 'article'], 'tie: most recent first');
assert.equal(E.kindStrength(undefined, t0), 'new');
for (const k of E.ERROR_KINDS) assert.ok(E.ERROR_KIND_LABEL[k], `${k}: ad yoxdur`);

const lines = Object.entries(report).map(([u, r]) => `Bölmə ${u}: ${r.tagged} növlü, ${r.untagged} növsüz`);
console.log(`check-error-kinds: ok — Bölmə ${FROM_UNIT}+: ${checked} variant növlüdür. ${lines.join('; ')}`);
