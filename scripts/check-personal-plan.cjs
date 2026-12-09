// Fərdi plan (docs/AGILLI_OYRENIM.md §4, 9 Dec 2026).
// 1. src/utils/personalPlan.ts: task and card time (taskSeconds/cardSeconds/addTiming), today's plan (dailyPlan in
//    seconds: review cap, weak, a whole part or none, forced part every 2 days, spread), daysBetween, startSuggestion,
//    goalFits, weekSummary. src/data/todayPlan.ts: next part, last new day; smartReview session size.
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

  // ── today's plan (seconds; a whole part or none) ──
  assert.equal(P.cardSeconds(undefined), P.CARD_SECONDS);
  const part = { lessonId: 'x', tasks: 5, seconds: 240 }; // 4 minutes
  const plan = o => P.dailyPlan({ minutes: 10, secondsPerTask: 30, due: 0, weak: 0, daysSinceNew: 0, part, ...o });
  let d = plan({});
  assert.deepEqual([d.review, d.weak, d.newPart, d.forced], [0, 0, true, false], 'no review → the part');
  assert.deepEqual(d.minutes, { review: 0, weak: 0, new: 4, total: 4 });
  d = plan({ due: 6, weak: 5 }); // 8 tasks × 30 s = 240 s = 40 %, + 240 s part = 480 ≤ 600
  assert.deepEqual([d.review, d.weak, d.newPart, d.extra], [6, 2, true, 4], 'refresh extras only in the leftover time');
  assert.deepEqual(d.minutes, { review: 5, weak: 1, new: 4, total: 10 });
  assert.equal(P.REFRESH_TASKS, require('../src/utils/smartReview.ts').SKILL_MAX + require('../src/utils/smartReview.ts').WORD_MAX);
  d = plan({ due: 7, weak: 5 }); // 270 s > 40 %
  assert.deepEqual([d.review, d.weak, d.newPart, d.forced], [7, 2, false, false], 'review heavy → no part today');
  assert.equal(plan({ due: 7, weak: 5, daysSinceNew: 1 }).newPart, false, 'one day without a part is fine');
  d = plan({ due: 7, weak: 5, daysSinceNew: P.NEW_AT_LEAST_EVERY });
  assert.deepEqual([d.newPart, d.forced], [true, true], 'a whole part at least every 2 days');
  assert.ok((d.review + d.weak) * 30 + part.seconds <= 600, 'forced part: the review makes room');
  assert.deepEqual([d.review, d.weak, d.extra], [7, 2, 3], 'room = 12 tasks: review 7 stays, weak 2, 90 s left = 3 extras');
  d = plan({ due: 50, weak: 3 });
  assert.deepEqual([d.review, d.weak, d.extra, d.newPart, d.spread], [20, 0, 0, false, true], 'review capped at the chosen time');
  d = plan({ due: 50, weak: 3, daysSinceNew: Infinity });
  assert.deepEqual([d.review, d.newPart, d.spread], [12, true, true], 'forced part takes its time from the review');
  d = plan({ minutes: 5, secondsPerTask: 120, due: 5, daysSinceNew: 2, part: { lessonId: 'x', tasks: 7, seconds: 600 } });
  assert.deepEqual([d.review, d.newPart], [1, true], 'a part longer than the day: one review task stays');
  assert.equal(plan({ part: undefined, due: 3 }).newPart, false, 'no part ready');
  assert.equal(plan({ due: 5 }).spread, false);
  for (const due of [0, 1, 3, 7, 12, 20, 60]) for (const days of [0, 2]) for (const minutes of [5, 10, 20]) for (const secondsPerTask of [10, 30, 120]) {
    const x = plan({ minutes, secondsPerTask, due, weak: 3, daysSinceNew: days });
    const tag = `${minutes}m ${secondsPerTask}s due ${due} days ${days}`;
    const secs = (x.review + x.weak + x.extra) * secondsPerTask + (x.newPart ? part.seconds : 0);
    assert.ok(secs <= minutes * 60 || x.review + x.weak === 0 || (x.forced && x.review <= 1 && x.weak === 0 && x.extra === 0), `fits: ${tag}`);
    if (due > 0) assert.ok(x.review >= 1, `a due review keeps at least one task: ${tag}`);
    if (days >= 2) assert.ok(x.newPart, `a part every 2 days: ${tag}`);
  }
  assert.equal(P.dailyPlan({ minutes: 10, secondsPerTask: 0, due: 30, weak: 0, daysSinceNew: 0 }).review, 20, 'bad seconds → estimate');
  // Done today comes off the day, so the order of review and part does not make the day longer.
  d = plan({ due: 30, daysSinceNew: 5, done: { review: 0, partSeconds: 240 } });
  assert.deepEqual([d.newPart, d.review], [false, 12], 'part done first: no second part, the review gets the rest of the day');
  d = plan({ due: 30, daysSinceNew: 5, done: { review: 12 } });
  assert.deepEqual([d.newPart, d.review], [true, 0], 'review done first: the forced part takes the rest, no extra review task');
  d = plan({ due: 30, done: { review: 20 } });
  assert.deepEqual([d.review, d.newPart], [0, false], 'the day is used up');
  d = plan({ due: 30, done: { review: 5 } });
  assert.equal(d.review, 15, 'reopening the review: only what is left of the day');
  d = plan({ due: 30, done: { review: 5, reviewSeconds: 240 } });
  assert.equal(d.review, 12, 'the measured review seconds come off the day');
  d = plan({ minutes: 10, secondsPerTask: 35, due: 30, done: { review: 17 } });
  assert.deepEqual([d.review, d.newPart], [0, false], 'seconds left after the review: no part that does not fit');
  d = plan({ due: 0, done: { review: 5 }, part: { lessonId: 'x', tasks: 7, seconds: 600 } });
  assert.equal(d.newPart, false, 'review emptied today: a part longer than the rest of the day does not come');
  assert.equal(plan({ due: 0, done: { review: 5 } }).newPart, true, '…one that fits does');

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
  usePlanStore.getState().answered(true); usePlanStore.getState().timed(10); usePlanStore.getState().reviewed(30);
  usePlanStore.getState().lessonTimed(40); usePlanStore.getState().partDone(200, 6);
  usePlanStore.getState().answered(false);
  usePlanStore.getState().answered(true); usePlanStore.getState().timed(500);
  await new Promise(r => setTimeout(r, 250));
  slowWrites = false; storage.setItem = setItem;
  const saved = JSON.parse(disk.get(KEY));
  assert.deepEqual(saved.timing, { n: 4, sum: 40 + 10 + P.MAX_SECONDS }, 'timing added in order, last write wins');
  assert.deepEqual(saved.cardTiming, { n: 1, sum: 40 }, 'card time saved');
  assert.deepEqual(saved.days[today], { answered: 3, right: 2, review: 1, reviewSeconds: 30, partSeconds: 200, partTasks: 6 });
  assert.equal(saved.newPartDay, today, 'new part day saved');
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

  // ── session size from the plan ──
  const many = Object.fromEntries(Array.from({ length: 15 }, (_, k) => [`d${k}`, item(`d${k}`, { dueDay: '2026-12-0' + (k % 9 + 1) })]));
  const sized = size => S.smartReview({ items: many, today: '2026-12-09', info: () => base, weakKinds: [], weakRules: [], faded: [], dueWords: [], size }).length;
  assert.equal(sized(undefined), 10, 'default SESSION_SIZE');
  const withExtras = S.smartReview({ items: { ...many, sk: item('sk') }, today: '2026-12-09', info: i => i.key === 'sk' ? { ...base, skill: 'speaking', mapKey: '2-3' } : base,
    weakKinds: [], weakRules: [], faded: ['2-3:speaking'], dueWords: [], size: 4 + 1, dueFirst: 4 }).map(p => p.item.key);
  assert.ok(withExtras.includes('sk'), 'the plan leaves room for a refresh extra');
  const full = S.smartReview({ items: { ...many, sk: item('sk') }, today: '2026-12-09', info: i => i.key === 'sk' ? { ...base, skill: 'speaking', mapKey: '2-3' } : base,
    weakKinds: [], weakRules: [], faded: ['2-3:speaking'], dueWords: [], size: 12, dueFirst: 12 }).map(p => p.item.key);
  assert.ok(!full.includes('sk') && full.length === 12, 'all 12 planned due tasks; no extra the plan gave no time'); assert.equal(sized(3), 3); assert.equal(sized(14), 14); assert.equal(sized(0), 1, 'at least one');

  // ── today's plan from the stores (real lessons) ──
  const T = require('../src/data/todayPlan.ts');
  const { designLessons } = require('../src/data/designLessons.ts');
  const { getModuleById } = require('../src/data/modules.ts');
  const first = T.nextLessonPart([], { placementResults: [], sectionExams: {} }, 30);
  assert.ok(first && getModuleById('module_1')?.lessonIds.includes(first.lessonId), 'a new learner: the first lesson of Bölmə 1');
  const l1 = designLessons.find(l => l.id === first.lessonId);
  const DL = require('../src/utils/designLesson.ts');
  assert.equal(first.seconds, DL.lessonFlow(l1).filter(c => c.type !== 'intro').length * 30, 'part time = its shown cards (no intro) × seconds per card');
  assert.equal(first.tasks, DL.lessonTaskIds(l1).required.length);
  const done1 = getModuleById('module_1').lessonIds.filter(id => !designLessons.find(l => l.id === id)?.exam);
  const after = T.nextLessonPart(done1.slice(0, 1), { placementResults: [], sectionExams: {} }, 30);
  assert.ok(after && after.lessonId !== first.lessonId, 'the next unfinished lesson');
  assert.equal(T.lastNewDay([{ lessonId: 'a', completed: true, completedAt: '2026-12-05T10:00:00', evidence: {} },
    { lessonId: 'b', completed: true, completedAt: '2026-12-08T10:00:00' }]), '2026-12-05', 'a part opened by “Bilirəm” is not a new part');
  assert.equal(T.lastNewDay([{ lessonId: 'a', completed: true, completedAt: '2026-12-09T10:00:00', evidence: {} }], '2026-12-06'), '2026-12-06',
    'the recorded new-part day wins (a repeated old lesson gets a fresh completedAt)');

  // ── wiring ──
  const src = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const dl = src('src/components/design/DesignLesson.tsx');
  assert.match(dl, /if \(kinds\) \{\s*if \(task && shownAt\.current\.id === timerKey\) shownAt\.current\.counted = true;\s*if \(!audit\) usePlanStore\.getState\(\)\.answered\(kinds\.correct\);/,
    'DesignLesson counts the same verified independent answers as the error kinds');
  assert.match(dl, /if \(prev\.counted && !audit\) usePlanStore\.getState\(\)\.timed\(seconds\);/, 'time: shown → next card');
  assert.match(dl, /const timerKey = task \? `\$\{cardKey\}:\$\{task\.id\}` : '';/, 'the timer is keyed on the card');
  assert.match(dl, /if \(timerKey === prev\.id\) return;/, 'a re-render of the same card does not restart the time');
  assert.ok(dl.indexOf('const cardKey =') < dl.indexOf('const timerKey ='), 'cardKey is declared before the timer');
  assert.match(src('src/data/reviewSession.ts'), /context: task\.context/);
  assert.match(src('src/data/reviewSession.ts'), /size: planned \? planned\.review \+ planned\.weak \+ planned\.extra : undefined, dueFirst: planned\?\.review,/, 'the review is as long as the plan');
  assert.match(dl, /usePlanStore\.getState\(\)\.lessonTimed\(c\.sum \/ flow\.length\)/, 'a finished lesson part measures seconds per card');
  assert.match(dl, /c\.sum \+= Math\.min\(MAX_SECONDS, \(now - c\.at\) \/ 1000\)/, 'each card clipped (a pause does not count)');
  assert.match(dl, /const regularPart = !reviewMode && !lesson\.skillCheck && !lesson\.exam && !audit;/, 'only regular parts, never the audit');
  assert.match(dl, /if \(regularPart && !wasDone\.current\) \{\s*wasDone\.current = true;[\s\S]{0,200}usePlanStore\.getState\(\)\.partDone\(/, 'a new part only when not finished before, recorded when saved (leaving early does not lose it)');
  assert.ok(dl.indexOf('usePlanStore.getState().partDone(') < dl.indexOf('await useVocabularyStore.getState().addLessonWords(lesson.id);'), 'recorded before the awaited work');
  assert.ok(!/split\('::'\)/.test(dl), 'review keys have one colon');
  assert.match(dl, /const markReviewed = \(\) => \{ if \(reviewMode && !reviewing && !lesson\.id\.startsWith\('extra:'\) && task && shownAt\.current\.id === timerKey\) shownAt\.current\.reviewed = true; \};/, 'every ended review card is time done today (not the offered extra practice)');
  assert.equal((dl.match(/markReviewed\(\);/g) || []).length, 3, 'answered, unverified (and cannot listen) and skipped voice');
  assert.match(dl, /if \(prev\.reviewed && !audit\) usePlanStore\.getState\(\)\.reviewed\(seconds\);/);
  assert.match(src('src/data/reviewSession.ts'), /const goal = storedGoal\(rawGoal\);/, 'no stored goal = no goal');

  console.log('check-personal-plan: task and card time, daily plan (whole part or none, forced part, cap, spread), next part, session size, start, goal (also in smartReview), week, planStore, wiring.');
})().catch(e => { console.error(e); process.exit(1); });
