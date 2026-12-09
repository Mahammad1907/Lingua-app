// Söz yaddaşı (docs/AGILLI_OYRENIM.md §2, 9 Dec 2026).
// 1. src/data/taskWords.ts is current (built by scripts/build-task-words.cjs from the lessons) and only names real tasks
//    and real Lüğətim words.
// 2. src/utils/wordMemory.ts: registration, Lüğətim test, look-up, mistakes tied to words, due order.
// 3. The signals are wired where the plan says (lesson screen, Lüğətim test, wrong-words review).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const root = path.join(__dirname, '..');
const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const { lessons } = require('../src/data/lessons.ts');
const { vocabularyKey } = require('../src/utils/vocabularyIdentity.ts');
const { buildTaskWords, renderTaskWords } = require('./lib/task-words.cjs');
const W = require('../src/utils/wordMemory.ts');
const { TASK_WORDS } = require('../src/data/taskWords.ts');

// ── 1. taskWords.ts ──
const built = buildTaskWords(designLessons, L);
const onDisk = fs.readFileSync(path.join(root, 'src/data/taskWords.ts'), 'utf8').replace(/\r\n/g, '\n');
assert.equal(onDisk, renderTaskWords(built), 'src/data/taskWords.ts köhnədir — işlət: node scripts/build-task-words.cjs');
assert.ok(Object.keys(TASK_WORDS).length >= 400, `taskWords: çox az tapşırıq (${Object.keys(TASK_WORDS).length})`);

const lexicon = new Set(lessons.flatMap(l => l.vocabulary.map(v => vocabularyKey(v.word))));
const ids = new Map(designLessons.map(raw => {
  const lesson = L.resolveLesson(raw);
  const tasks = [...lesson.cards, ...(lesson.pool || [])].filter(L.isTask);
  return [lesson.id, new Set(tasks.flatMap(t => [t.id, ...(t.type === 'two' ? t.fields.map(f => f.id) : [])]))];
}));
const problems = [];
for (const [key, words] of Object.entries(TASK_WORDS)) {
  const at = key.indexOf(':'), lessonId = key.slice(0, at), id = key.slice(at + 1).replace(/@review$/, '');
  if (!ids.get(lessonId)?.has(id)) problems.push(`${key}: belə dərs/tapşırıq yoxdur`);
  for (const w of words) if (!lexicon.has(w)) problems.push(`${key}: “${w}” Lüğətimdə yoxdur`);
}
for (const id of ids.keys()) assert.ok(!id.includes(':'), `dərs id-sində “:” ola bilməz (açar ayrılmır): ${id}`);
if (problems.length) { console.error(`check-word-memory: ${problems.length} FAIL\n  ${problems.slice(0, 30).join('\n  ')}`); process.exit(1); }
// Known tasks (Bölmə 5 Dərs 1): the target answer gives the word; an Azerbaijani answer falls back to the shown English.
assert.deepEqual(TASK_WORDS['a1_en_b5_d1:u5d1_c05'], ['bag'], 'choice: the word of the right option');
// The review version has its own list: a mistake there never lowers a word only the main version asked for.
assert.deepEqual(TASK_WORDS['a1_en_b1_v2_d1:d1_c03'], ['hi'], 'main version only');
assert.ok(TASK_WORDS['a1_en_b1_v2_d1:d1_c03@review'], 'review version has its own key');
for (const [key, words] of Object.entries(TASK_WORDS)) if (!key.endsWith('@review')) assert.ok(words.length, `${key}: empty main list is left out`);
assert.ok(TASK_WORDS['a1_en_b5_d1:u5d1_c06'].includes('pen'), 'speaking: the word of the accepted answer');
assert.ok(TASK_WORDS['a1_en_b5_d1:u5d1_c03'].includes("what's this"), 'Azerbaijani answer: the English the task shows');
// A slot entry (It's {NE:B}'s., It's [nömrə]) is never a task word.
assert.ok(!Object.values(TASK_WORDS).flat().some(w => /[[\]{}]/.test(w)), 'slot entries are not words');

// ── 2. wordMemory.ts ──
const day = '2026-12-09';
let items = W.registerWords({}, [{ word: 'Bag', lessonId: 'L1' }, { word: "It's a pen.", lessonId: 'L1' }], day);
assert.deepEqual(Object.keys(items).sort(), ["w:bag", "w:it's a pen"], 'key = w:<vocabularyKey>');
assert.equal(items['w:bag'].dueDay, '2026-12-12', 'a taught word comes back in 3 days');
assert.equal(items['w:bag'].stage, 1);
assert.equal(W.registerWords(items, [{ word: 'bag', lessonId: 'L2' }], '2026-12-20'), items, 'registering twice changes nothing');
assert.equal(W.wordItemKey('It’s a pen!'), "w:it's a pen", 'same key as Lüğətim (apostrophes, end marks, case)');

// Look-up: tomorrow at the latest, one stage down, no lapse, once a day.
const bag = items['w:bag'];
const peeked = W.peekWord(bag, day);
assert.equal(peeked.dueDay, '2026-12-10'); assert.equal(peeked.stage, 0); assert.equal(peeked.lapses, 0, 'a look-up is not a mistake');
assert.equal(W.peekWord(peeked, day), peeked, 'twice the same day changes nothing');
const overdue = { ...bag, dueDay: '2026-12-01', stage: 3 };
assert.equal(W.peekWord(overdue, day).dueDay, '2026-12-01', 'never later than it already was');

// Lüğətim test: wrong always lowers; right raises only a due word.
assert.equal(W.testWord(bag, true, day), bag, 'right before it is due: no change (no stretching by re-testing)');
const due = W.testWord(bag, true, '2026-12-12');
assert.equal(due.stage, 2); assert.equal(due.dueDay, '2026-12-19');
const wrong = W.testWord({ ...bag, stage: 3 }, false, day);
assert.equal(wrong.stage, 1); assert.equal(wrong.lapses, 1); assert.equal(wrong.dueDay, '2026-12-12');

// Mistakes tied to words: only meaning / spelling, only a task with few words.
assert.deepEqual(W.wordsOfMistake('meaning', ['bag']), ['bag']);
assert.deepEqual(W.wordsOfMistake('spelling', ['bag', 'pen']), ['bag', 'pen']);
assert.deepEqual(W.wordsOfMistake('article', ['bag']), [], 'grammar mistakes do not lower words');
assert.deepEqual(W.wordsOfMistake(undefined, ['bag']), [], 'a mistake of no kind does not lower words');
assert.deepEqual(W.wordsOfMistake('meaning', ['a', 'b', 'c', 'd']), [], 'too many words: the mistake is not tied to one');
assert.deepEqual(W.wordsOfMistake('meaning', undefined), []);
const lapsed = W.lapseWords(items, ['bag', 'cup'], day);
assert.equal(lapsed['w:bag'].stage, 0); assert.equal(lapsed['w:bag'].lapses, 1); assert.equal(lapsed['w:bag'].dueDay, '2026-12-10');
assert.ok(!lapsed['w:cup'], 'a word not in memory is skipped, not created');
assert.equal(W.lapseWords(items, ['cup'], day), items, 'nothing to lower: same object');

// Due order: most lapses, then most overdue, then lowest stage.
const set = {
  'w:a': { ...bag, key: 'w:a', dueDay: '2026-12-01', lapses: 0 },
  'w:b': { ...bag, key: 'w:b', dueDay: '2026-12-05', lapses: 2 },
  'w:c': { ...bag, key: 'w:c', dueDay: '2026-12-30', lapses: 5 },
};
assert.deepEqual(W.dueWords(set, day).map(i => i.key), ['w:b', 'w:a']);
assert.deepEqual(W.dueWords(set, day, 1).map(i => i.key), ['w:b']);
assert.ok(W.isWordItem(bag)); assert.ok(!W.isWordItem({ ...bag, key: 'L1:t1' })); assert.ok(!W.isWordItem({ key: 'w:x' }));

// ── 3. wiring ──
const src = f => fs.readFileSync(path.join(root, f), 'utf8');
const lessonScreen = src('src/components/design/DesignLesson.tsx');
assert.match(lessonScreen, /useWordMemoryStore\.getState\(\)\.peeked\(w\)/, 'lesson: a look-up reaches the word memory');
assert.match(lessonScreen, /if \(!kinds\.correct\) useWordMemoryStore\.getState\(\)\.lapsed\(wordsOfMistake\(kinds\.wrongKind, shown\)\)/, 'lesson: only an independent wrong answer (kindRecord) lowers words');
assert.match(lessonScreen, /reviewMode \|\| \(task && swapped\.has\(task\.id\)\) \? TASK_WORDS\[`\$\{from\}:\$\{id\}@review`\] : undefined\) \?\? TASK_WORDS\[`\$\{from\}:\$\{id\}`\]/, 'lesson: the review version uses its own word list');
assert.match(lessonScreen, /if \(kinds && !lesson\.skillCheck\)/, 'lesson: a skill check never moves a word');
assert.match(lessonScreen, /else if \(reviewMode && shown\?\.length\) useWordMemoryStore\.getState\(\)\.tested\(\[\.\.\.shown\], \[\]\)/, 'daily review: a right answer raises due words only (testWord)');
assert.match(lessonScreen, /useWordMemoryStore\.getState\(\)\.register\(/, 'lesson: a taught word enters the memory');
const vocab = src('src/store/vocabularyStore.ts');
assert.match(vocab, /testedWords\(state\.allWords, finalCorrectWordIds, wrongWordIds\)/, 'Lüğətim test reaches the word memory');
assert.match(src('src/app/vocabulary/wrong-review.tsx'), /testedWords\(allWords, result\.correctWordIds, result\.wrongWordIds\)/, 'wrong-words review reaches the word memory');

console.log(`check-word-memory: taskWords.ts current (${Object.keys(TASK_WORDS).length} tapşırıq/sahə); registration, look-up, Lüğətim test, word mistakes and due order work.`);
