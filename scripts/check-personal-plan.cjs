// Fərdi plan (docs/AGILLI_OYRENIM.md §4, 9 Dec 2026).
// 1. src/utils/personalPlan.ts: task time (taskSeconds/addTiming), today's plan (dailyPlan: budget, review cap, weak,
//    new part full/half/none, forced half, spread), daysBetween, startSuggestion, goalFits, weekSummary.
// 2. src/store/planStore.ts with a tiny zustand and an in-memory AsyncStorage (no installed package needed).
// 3. smartReview: a labelled pool task of another goal is not taken as an extra. 4. DesignLesson wiring.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const disk = new Map();
let failRead = false;
const zustand = { create: fn => { let s; const get = () => s; const set = p => { s = { ...s, ...(typeof p === 'function' ? p(s) : p) }; }; s = fn(set, get); const hook = () => s; hook.getState = get; hook.setState = set; return hook; } };
const storage = { getItem: async k => { if (failRead) throw new Error('read'); return disk.get(k) ?? null; }, setItem: async (k, v) => { disk.set(k, v); } };
const original = Module._load;
Module._load = function (id, ...args) {
  if (id === 'zustand') return zustand;
  if (id === '@react-native-async-storage/async-storage') return storage;
  return original.call(this, id, ...args);
};
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const P = require('../src/utils/personalPlan.ts');

(async () => {
  // ── task time ──
  assert.equal(P.taskSeconds(undefined), P.TASK_SECONDS);
  let t = { n: 0, sum: 0 };
  t = P.addTiming(t, 1); assert.deepEqual(t, { n: 1, sum: P.MIN_SECONDS }, 'clipped up');
  t = P.addTiming(t, 9999); assert.deepEqual(t, { n: 2, sum: P.MIN_SECONDS + P.MAX_SECONDS }, 'clipped down');
  assert.equal(P.addTiming(t, NaN), t); assert.equal(P.addTiming(t, 0), t); assert.equal(P.addTiming(t, -3), t);
  assert.equal(P.taskSeconds({ n: 5, sum: 50 }), (30 * 5 + 50) / 10, 'estimate blended with measured');
  let slow = { n: 0, sum: 0 };
  for (let k = 0; k < 200; k++) slow = P.addTiming(slow, k < 100 ? 60 : 10);
  assert.equal(slow.n, P.TIMING_WINDOW, 'the window keeps only the last ~50');
  assert.ok(slow.sum / slow.n < 20, 'the average follows a learner who got faster');

  // ── today's plan ──
  const plan = o => P.dailyPlan({ minutes: 10, secondsPerTask: 30, due: 0, weak: 0, daysSinceNew: 0, partTasks: 10, ...o });
  let d = plan({});
  assert.equal(d.budget, 20); assert.equal(d.newPart, 'full'); assert.equal(d.newTasks, 10); assert.equal(d.weak, 0, 'no weak tasks without review');
  d = plan({ due: 6, weak: 5 }); // (6+2)/20 = 0.4 → full
  assert.equal(d.weak, P.WEAK_TASKS); assert.equal(d.newPart, 'full');
  d = plan({ due: 7, weak: 5 }); // 9/20 → half
  assert.equal(d.newPart, 'half'); assert.equal(d.newTasks, P.HALF_TASKS);
  d = plan({ due: 12, weak: 2 }); // 14/20 = 0.7 → half
  assert.equal(d.newPart, 'half');
  d = plan({ due: 13, weak: 2 }); // 15/20 → none
  assert.equal(d.newPart, 'none'); assert.equal(d.newTasks, 0); assert.equal(d.minutes.new, 0);
  assert.equal(plan({ due: 13, weak: 2, daysSinceNew: 1 }).newPart, 'none', 'one day without a part is fine');
  d = plan({ due: 13, weak: 2, daysSinceNew: P.NEW_AT_LEAST_EVERY });
  assert.equal(d.newPart, 'half', 'a part comes at least every 2 days');
  assert.ok(d.review + d.weak + d.newTasks <= d.budget, 'forced half fits the chosen time');
  d = plan({ due: 50, weak: 3, daysSinceNew: Infinity });
  assert.equal(d.newPart, 'half'); assert.equal(d.review, 20 - P.HALF_TASKS, 'review makes room for the forced half');
  assert.equal(d.weak, 0); assert.equal(d.spread, true);
  d = plan({ due: 50, weak: 3 });
  assert.equal(d.review, 20, 'review capped at the budget'); assert.equal(d.newPart, 'none');
  d = plan({ minutes: 5, due: 4, partTasks: 10 }); // budget 10, share 0.4, but 4 + 10 > 10 → half
  assert.equal(d.newPart, 'half'); assert.ok(d.review + d.weak + d.newTasks <= d.budget);
  d = plan({ minutes: 5, due: 0, partTasks: 14 });
  assert.equal(d.newPart, 'full', 'a day with no review takes the whole part');
  for (const due of [0, 1, 3, 7, 12, 20, 60]) for (const days of [0, 2]) for (const minutes of [5, 10, 20]) for (const secondsPerTask of [10, 30, 120]) {
    const x = plan({ minutes, secondsPerTask, due, weak: 3, daysSinceNew: days, partTasks: 6 });
    const tag = `${minutes}m ${secondsPerTask}s due ${due} days ${days}`;
    assert.ok(x.newPart === 'full' && x.review + x.weak === 0 || x.review + x.weak + x.newTasks <= x.budget, `fits: ${tag}`);
    if (due > 0 && x.budget > 1) assert.ok(x.review >= 1, `a due review keeps at least one task: ${tag}`);
  }
  d = P.dailyPlan({ minutes: 5, secondsPerTask: 120, due: 5, weak: 0, daysSinceNew: 2, partTasks: 6 }); // budget 2
  assert.deepEqual([d.review, d.newTasks, d.newPart], [1, 1, 'half'], 'small budget: one review + one new');
  assert.equal(P.dailyPlan({ minutes: 10, secondsPerTask: 0, due: 0, weak: 0, daysSinceNew: 0, partTasks: 1 }).budget, 20, 'bad seconds → estimate');
  assert.equal(plan({ due: 5 }).spread, false);
  assert.equal(plan({ partTasks: 0 }).newPart, 'none', 'course finished');
  assert.equal(plan({ partTasks: 2, due: 13, weak: 2, daysSinceNew: 5 }).newTasks, 2, 'half never more than the part');
  d = plan({ due: 3, weak: 1 });
  assert.deepEqual(d.minutes, { review: 2, weak: 1, new: 5 });
  assert.equal(P.dailyPlan({ minutes: 5, secondsPerTask: 120, due: 0, weak: 0, daysSinceNew: 0, partTasks: 4 }).budget, 2);

  assert.equal(P.daysBetween(undefined, '2026-12-09'), Infinity);
  assert.equal(P.daysBetween('2026-12-09', '2026-12-09'), 0);
  assert.equal(P.daysBetween('2026-11-28', '2026-12-09'), 11);
  assert.equal(P.daysBetween('2026-12-10', '2026-12-09'), 0);

  // ── start, goal ──
  assert.deepEqual(P.startSuggestion('beginner'), { unit: 1, offerChecks: false });
  assert.deepEqual(P.startSuggestion('elementary'), { unit: 1, offerChecks: true });
  assert.equal(P.startSuggestion('unknown', 'A1').offerChecks, false);
  assert.equal(P.startSuggestion('unknown', 'A2').offerChecks, true);
  assert.equal(P.startSuggestion('unknown', null).offerChecks, false);
  assert.ok(P.goalFits(undefined, 'travel'));
  assert.ok(P.goalFits('travel', undefined));
  assert.ok(P.goalFits('travel', 'travel'));
  assert.ok(!P.goalFits('travel', 'career'));
  assert.ok(P.goalFits('daily', 'other'), '“Digər” = daily');
  assert.ok(!P.goalFits('travel', 'other'));

  // ── week ──
  const now = Date.parse('2026-12-09T12:00:00');
  const day = 864e5;
  const w = P.weekSummary({
    today: '2026-12-09', now,
    days: { '2026-12-09': { answered: 4, right: 3 }, '2026-12-03': { answered: 6, right: 4 }, '2026-12-02': { answered: 50, right: 0 } },
    completedDays: ['2026-12-09', '2026-12-05', '2026-12-01'],
    kinds: {
      be: { right: 1, wrong: 3, last: 'wrong', at: now - day },
      plural: { right: 6, wrong: 0, last: 'right', at: now - 2 * day },
      word_order: { right: 6, wrong: 0, last: 'right', at: now - 10 * day },
      nonsense: { right: 9, wrong: 0, last: 'right', at: now - day },
      question: { right: 6, wrong: 0, last: 'right', at: Date.parse('2026-12-02T23:00:00') },
    },
  });
  assert.equal(w.answered, 10, 'only the last 7 days'); assert.equal(w.right, 7); assert.equal(w.percent, 70); assert.equal(w.parts, 2);
  assert.deepEqual(w.strong, ['plural'], 'strong = practised this week, real kinds only');
  assert.deepEqual(w.weak, ['be']); assert.match(w.next, /Gələn həftə/);
  const quiet = P.weekSummary({ today: '2026-12-09', now, days: { '2026-12-09': { answered: 4, right: 4 } }, completedDays: [], kinds: {} });
  assert.equal(quiet.percent, null, 'too few answers'); assert.match(quiet.next, /dərs hissəsi/);

  // ── store ──
  const KEY = '@birtalk_plan_v1';
  const { localDay } = require('../src/utils/rewards.ts');
  const { addDays } = require('../src/utils/spacedReview.ts');
  const today = localDay();
  const old = addDays(today, -40), recent = addDays(today, -3);
  disk.set(KEY, JSON.stringify({ timing: { n: 2, sum: 40 }, days: { [old]: { answered: 1, right: 1 }, [recent]: { answered: 2, right: 1 }, bad: { x: 1 }, notADay: { answered: 1, right: 1 } } }));
  failRead = true;
  const { usePlanStore } = require('../src/store/planStore.ts');
  usePlanStore.getState().answered(true);
  usePlanStore.getState().timed(10);
  await new Promise(r => setTimeout(r, 20));
  assert.equal(usePlanStore.getState().hydrated, false, 'a failed read does not mark the store loaded');
  assert.equal(JSON.parse(disk.get(KEY)).timing.n, 2, 'a failed read never saves over the stored plan');
  failRead = false;
  let slowWrites = true;
  const setItem = storage.setItem;
  storage.setItem = async (k, v) => { if (slowWrites) await new Promise(r => setTimeout(r, 5)); disk.set(k, v); };
  usePlanStore.getState().answered(true); usePlanStore.getState().timed(10);
  usePlanStore.getState().answered(false);
  usePlanStore.getState().answered(true); usePlanStore.getState().timed(500);
  await new Promise(r => setTimeout(r, 80));
  slowWrites = false; storage.setItem = setItem;
  const saved = JSON.parse(disk.get(KEY));
  assert.deepEqual(saved.timing, { n: 4, sum: 40 + 10 + P.MAX_SECONDS }, 'timing added in order, last write wins');
  assert.deepEqual(saved.days[today], { answered: 3, right: 2 });
  assert.deepEqual(saved.days[recent], { answered: 2, right: 1 });
  assert.ok(!saved.days[old], 'old days pruned'); assert.ok(!saved.days.bad && !saved.days.notADay, 'broken or not-a-day entries dropped on load');

  // ── goal in smartReview ──
  const S = require('../src/utils/smartReview.ts');
  const item = (key, o = {}) => ({ key, lessonId: 'L', taskId: key, stage: 1, dueDay: '2026-12-20', lapses: 0, lastDay: '2026-12-01', ...o });
  const base = { kinds: [], skill: 'reading', mapKey: '5-1', words: [], pool: false };
  const items = { due: item('due', { dueDay: '2026-12-09' }), dueCareer: item('dueCareer', { dueDay: '2026-12-08' }), travel: item('travel'), career: item('career'), plain: item('plain') };
  const info = { due: base, dueCareer: { ...base, pool: true, context: 'career' }, travel: { ...base, kinds: ['be'], pool: true, context: 'travel' }, career: { ...base, kinds: ['be'], pool: true, context: 'career' }, plain: { ...base, kinds: ['be'] } };
  const pick = goal => S.smartReview({ items, today: '2026-12-09', info: i => info[i.key], weakKinds: ['be'], weakRules: [], faded: [], dueWords: [], goal }).map(p => p.item.key);
  assert.ok(pick('travel').includes('travel') && !pick('travel').includes('career'), 'pool task of another goal skipped');
  assert.ok(pick('career').includes('career') && !pick('career').includes('travel'));
  assert.ok(pick('daily').includes('plain'), 'an unlabelled / main task fits everyone');
  assert.ok(pick('travel').includes('dueCareer'), 'a due task is never dropped for the goal');
  assert.ok(pick(undefined).includes('career') && pick('travel').includes('travel'), 'no goal → a labelled pool task is still taken');

  // ── wiring ──
  const src = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const dl = src('src/components/design/DesignLesson.tsx');
  assert.match(dl, /if \(kinds\) \{\s*if \(task && shownAt\.current\.id === timerKey\) shownAt\.current\.counted = true;\s*usePlanStore\.getState\(\)\.answered\(kinds\.correct\);/,
    'DesignLesson counts the same verified independent answers as the error kinds');
  assert.match(dl, /if \(prev\.counted\) usePlanStore\.getState\(\)\.timed\(\(Date\.now\(\) - prev\.at\) \/ 1000\);/, 'time: shown → next card');
  assert.match(dl, /const timerKey = task \? `\$\{cardKey\}:\$\{task\.id\}` : '';/, 'the timer is keyed on the card');
  assert.match(dl, /if \(timerKey === prev\.id\) return;/, 'a re-render of the same card does not restart the time');
  assert.ok(dl.indexOf('const cardKey =') < dl.indexOf('const timerKey ='), 'cardKey is declared before the timer');
  assert.match(src('src/data/reviewSession.ts'), /context: task\.context/);
  assert.match(src('src/data/reviewSession.ts'), /weakRules, faded, goal,/);
  assert.match(src('src/data/reviewSession.ts'), /const goal = rawGoal \? parsePreferences\(rawGoal\)\.goal : undefined;/, 'no stored goal = no goal');

  console.log('check-personal-plan: task time, daily plan (full/half/none, forced half, budget cap, spread), start, goal (also in smartReview), week, planStore, wiring.');
})().catch(e => { console.error(e); process.exit(1); });
