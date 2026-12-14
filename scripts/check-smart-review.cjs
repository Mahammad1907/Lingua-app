// Ağıllı təkrar (docs/AGILLI_OYRENIM.md §3, 9 Dec 2026).
// 1. src/utils/smartReview.ts: slots (due ≤6, weak kind/rule 2 with pool first, faded skill ≤2, due words ≤2, free places
//    back to due), never twice, nothing shown yesterday as an extra, no session without a due task, size ≤10;
//    gradeReview (a right extra is not pushed away); “Bir az da məşq” (extraPractice) and bringTomorrow.
// 2. src/data/reviewSession.ts with the real lessons: reviewInfo and smartReviewItems (stores mocked here, so this check
//    needs no installed package: a tiny zustand and an in-memory AsyncStorage).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');

const disk = new Map();
const zustand = { create: fn => { let s; const get = () => s; const set = p => { s = { ...s, ...(typeof p === 'function' ? p(s) : p) }; }; s = fn(set, get); const hook = () => s; hook.getState = get; hook.setState = set; return hook; } };
const storage = { getItem: async k => disk.get(k) ?? null, setItem: async (k, v) => { disk.set(k, v); } };
const original = Module._load;
Module._load = function (id, ...args) {
  if (id === 'zustand') return zustand;
  if (id === '@react-native-async-storage/async-storage') return storage;
  return original.call(this, id, ...args);
};
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const S = require('../src/utils/smartReview.ts');
const { SESSION_SIZE } = require('../src/utils/spacedReview.ts');

// ── 1. pure selector ──
const today = '2026-12-09';
const item = (key, o = {}) => ({ key, lessonId: 'L', taskId: key, stage: 1, dueDay: '2026-12-20', lapses: 0, lastDay: '2026-12-01', ...o });
const base = { kinds: [], skill: 'reading', mapKey: '5-1', words: [], pool: false };
const run = (items, info, o = {}) => S.smartReview({ items: Object.fromEntries(items.map(i => [i.key, i])), today, info: i => info[i.key], weakKinds: [], weakRules: [], faded: [], dueWords: [], ...o });

// No due task → no session, whatever is weak.
let r = run([item('a')], { a: { ...base, kinds: ['be'] } }, { weakKinds: ['be'] });
assert.deepEqual(r, [], 'extras never start a review on their own');

// Due ≤6 first (lapses first), then extras, then the rest of the due ones; ≤10; never twice.
const many = Array.from({ length: 9 }, (_, i) => item(`d${i}`, { dueDay: '2026-12-0' + (i % 9 + 1), lapses: i === 8 ? 3 : 0 }));
const extras = [
  item('kPool', { stage: 2 }), item('kMain', { stage: 0 }),
  item('rule1', { stage: 1 }),
  item('skill1'), item('skill2'), item('skill3'),
  item('word1'), item('word2'),
  item('recent', { lastDay: '2026-12-08' }),
];
const info = Object.fromEntries([...many, ...extras].map(i => [i.key, { ...base }]));
info.kPool = { ...base, kinds: ['be'], pool: true };
info.kMain = { ...base, kinds: ['be'] };
info.rule1 = { ...base, rule: 'R1' };
info.skill1 = { ...base, skill: 'speaking', mapKey: '2-3' };
info.skill2 = { ...base, skill: 'speaking', mapKey: '2-3' };
info.skill3 = { ...base, skill: 'speaking', mapKey: '2-3' };
info.word1 = { ...base, words: ['bag', 'pen'] };
info.word2 = { ...base, words: ['bag'] };
info.recent = { ...base, kinds: ['be'], rule: 'R1', words: ['bag'], pool: true };
r = run([...many, ...extras], info, { weakKinds: ['be'], weakRules: ['R1'], faded: ['2-3:speaking'], dueWords: ['bag', 'pen'] });
const keys = r.map(p => p.item.key);
assert.equal(new Set(keys).size, keys.length, 'never twice in one session');
assert.ok(keys.length <= SESSION_SIZE);
assert.equal(keys[0], 'd8', 'due: most lapses first (existing order)');
assert.deepEqual(r.slice(0, 6).map(p => p.reason), Array(6).fill('due'), 'up to 6 due tasks first');
assert.equal(keys[6], 'kPool', 'weak kind: the pool task first');
assert.deepEqual(r.slice(6, 8).map(p => [p.item.key, p.reason]), [['kPool', 'kind'], ['rule1', 'rule']], 'weak slot: 2 tasks, one per weakness (kind, then rule)');
assert.ok(!keys.includes('kMain'), 'one task per weak kind');
assert.deepEqual(r.filter(p => p.reason === 'skill').map(p => p.item.key), ['skill1'], 'faded skill: one task per faded skill');
assert.deepEqual(r.filter(p => p.reason === 'word').map(p => p.item.key), ['word1'], 'due words: the task with most due words');
assert.ok(!keys.includes('recent'), 'an item graded yesterday is not taken as an extra');
assert.equal(keys.length, SESSION_SIZE, 'session full');

// Weak rule when kinds give nothing; words: the task with most due words first, one per new word; free places → due.
r = run([item('d', { dueDay: today }), item('rule1'), item('word1'), item('word2'), item('word3')],
  { d: base, rule1: { ...base, rule: 'R1' }, word1: { ...base, words: ['bag', 'pen'] }, word2: { ...base, words: ['bag'] }, word3: { ...base, words: ['cup'] } },
  { weakRules: ['R1'], dueWords: ['bag', 'pen', 'cup'] });
assert.deepEqual(r.map(p => [p.item.key, p.reason]), [['d', 'due'], ['rule1', 'rule'], ['word1', 'word'], ['word3', 'word']], `${JSON.stringify(r.map(p => p.item.key))}`);
// Due beyond 6 fills the free places.
r = run(many, Object.fromEntries(many.map(i => [i.key, base])));
assert.equal(r.length, 9); assert.ok(r.every(p => p.reason === 'due'));
// Not reviewable (info undefined) is never picked, also not as due.
r = run([item('x', { dueDay: today }), item('y', { dueDay: today })], { y: base });
assert.deepEqual(r.map(p => p.item.key), ['y']);

// gradeReview: a right extra stays where it was (only lastDay); a wrong one comes sooner; due → gradeItem.
const extra = item('e', { stage: 2, dueDay: '2026-12-15' });
assert.deepEqual(S.gradeReview(extra, true, today), { ...extra, lastDay: today });
assert.equal(S.gradeReview(extra, false, today).stage, 0);
assert.equal(S.gradeReview(extra, false, today).dueDay, '2026-12-10');
assert.equal(S.gradeReview({ ...extra, dueDay: today }, true, today).stage, 3, 'due: one stage up');

// “Bir az da məşq”: only a kind wrong 2+ times; 1–2 pool tasks of it; ties → first wrong.
const pool = [{ id: 'p1', kinds: ['be'] }, { id: 'p2', kinds: ['article', 'be'] }, { id: 'p3', kinds: ['be'] }, { id: 'p4', kinds: ['pronoun'] }];
assert.equal(S.extraPractice(['be', 'article'], pool), null, 'no kind twice: no offer');
assert.deepEqual(S.extraPractice(['article', 'be', 'be', 'article'], pool), { kind: 'article', taskIds: ['p2'] }, 'tie: the first wrong kind');
assert.deepEqual(S.extraPractice(['be', 'be', 'be'], pool), { kind: 'be', taskIds: ['p1', 'p2'] }, 'at most 2 tasks');
assert.deepEqual(S.extraPractice(['plural', 'plural', 'be', 'be'], pool), { kind: 'be', taskIds: ['p1', 'p2'] }, 'a kind with no pool task is passed over');
const sched = { a: item('a', { dueDay: '2026-12-20' }), b: item('b', { dueDay: '2026-12-09' }) };
const moved = S.bringTomorrow(sched, ['a', 'b', 'zz'], today);
assert.equal(moved.a.dueDay, '2026-12-10'); assert.equal(moved.b, sched.b, 'already sooner: unchanged');
assert.equal(S.bringTomorrow(sched, ['b'], today), sched, 'nothing to move: same object');

// ── 2. real lessons ──
(async () => {
  const R = require('../src/data/reviewSession.ts');
  const { designLessons } = require('../src/data/designLessons.ts');
  const { useReviewStore } = require('../src/store/reviewStore.ts');
  const { useMistakeStore } = require('../src/store/mistakeStore.ts');
  const u5 = designLessons.find(l => l.id === 'a1_en_b5_d1');
  const u5b = designLessons.find(l => l.id === 'a1_en_b5_d1_2');
  const it = (lessonId, taskId, o = {}) => item(`${lessonId}:${taskId}`, { lessonId, taskId, ...o });
  const c05 = R.reviewInfo(it(u5.id, 'u5d1_c05'));
  assert.ok(c05.kinds.includes('article') && c05.mapKey === '5-1' && c05.skill && !c05.pool, JSON.stringify(c05));
  assert.ok(R.reviewInfo(it(u5b.id, u5b.pool[0].id)).pool, 'pool task');
  assert.equal(R.reviewInfo(it(u5.id, 'u5d1_c06')), undefined, 'a voice task is not reviewable');
  assert.equal(R.reviewInfo(it('gone', 'x')), undefined);

  // End to end: one due task + a weak “article” kind → a pool task practising articles comes along.
  const poolArticle = u5b.pool.find(t => t.type !== 'voice' && R.reviewInfo(it(u5b.id, t.id))?.kinds.includes('article'));
  assert.ok(poolArticle, 'Bölmə 5 Dərs 1 pool has an article task');
  const now = Date.now();
  useReviewStore.setState({ hydrated: true, items: {
    [`${u5.id}:u5d1_c05`]: it(u5.id, 'u5d1_c05', { dueDay: '2000-01-01' }),
    [`${u5b.id}:${poolArticle.id}`]: it(u5b.id, poolArticle.id, { dueDay: '2999-01-01', lastDay: '2000-01-01' }),
    'gone:x': it('gone', 'x', { dueDay: '2000-01-01' }), // a removed lesson: never counted, never shown
  } });
  useMistakeStore.setState({ hydrated: true, stats: { article: { right: 0, wrong: 2, last: 'wrong', at: now } } });
  const picked = await R.smartReviewItems(require('../src/utils/rewards.ts').localDay());
  assert.deepEqual(picked.map(i => i.taskId), ['u5d1_c05', poolArticle.id], 'due task + weak-kind pool task');
  // Planım counts exactly what the session will show (a plan place with no task to fill is not promised).
  const planned = await R.plannedToday(require('../src/utils/rewards.ts').localDay());
  assert.equal(planned.dueTotal, 1, 'a stale item is not a due task for the plan either');
  assert.deepEqual([planned.plan.review, planned.plan.weak, planned.plan.extra], [1, 1, 0], 'the plan = the picks');
  assert.equal(planned.facts.plan, planned.plan);
  const lesson = R.buildReviewLesson(picked, '2026-12-09');
  assert.equal(lesson.cards.length, 2, 'the review lesson shows both');

  // Wiring: the review screen uses the smart choice; the store grades with gradeReview.
  assert.match(fs.readFileSync('src/app/lesson/session.tsx', 'utf8'), /smartReviewItems\(today\)/);
  assert.match(fs.readFileSync('src/store/reviewStore.ts', 'utf8'), /gradeReview\(item, correct, localDay\(\)\)/);
  console.log('check-smart-review: slots, no repeats, extras only with a due task, gradeReview, Bir az da məşq, real lessons end to end.');
})().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => { Module._load = original; });
