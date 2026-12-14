// Planım (docs/AGILLI_OYRENIM.md §4.7, mockup v4, 9 Dec 2026).
// 1. src/utils/planView.ts: what the screen and the home card say — every number from dailyPlan and the stored facts
//    (rows, “Niyə?” texts, counts, day bar, state, button, forecast), İrəliləyiş lists (kinds, words, week).
// 2. src/data/todayPlan.ts facts with real lessons (current section, part label) and a tiny zustand / in-memory storage.
// 3. Wiring: route, Planı başla → session and back, home card line, “Planı dəyiş” saves the onboarding preferences,
//    “Bir az da məşq” (mistakes kept in memory only, the offer, its own session).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const disk = new Map();
const zustand = { create: fn => { let s; const get = () => s; const set = p => { s = { ...s, ...(typeof p === 'function' ? p(s) : p) }; }; s = fn(set, get); const hook = () => s; hook.getState = get; hook.setState = set; return hook; } };
const storage = { getItem: async k => disk.get(k) ?? null, setItem: async (k, v) => { disk.set(k, v); }, removeItem: async k => { disk.delete(k); } };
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
const V = require('../src/utils/planView.ts');

const part = { label: 'Dərs 4 · 2-ci hissə', tasks: 5, seconds: 240 };
const facts = (input, o = {}) => {
  const plan = P.dailyPlan({ minutes: 10, secondsPerTask: 30, due: 0, weak: 0, daysSinceNew: 1, part: { lessonId: 'x', tasks: part.tasks, seconds: part.seconds }, ...input });
  return { plan, minutes: input.minutes ?? 10, secondsPerTask: 30, part, dueTotal: input.due ?? 0, overdue: 0, daysSinceNew: input.daysSinceNew ?? 1,
    started: true, measured: 20, left: { unit: 5, parts: 4 }, ...o };
};
const sum = v => v.bar.reduce((a, b) => a + b.seconds, 0);
const row = (v, key) => v.rows.find(r => r.key === key);

(async () => {
  // ── first day: no review yet, the part is the plan ──
  let v = V.planView(facts({ due: 0, daysSinceNew: Infinity }, { started: false, measured: 0 }));
  assert.equal(v.state, 'first');
  assert.equal(row(v, 'review').title, 'Təkrar hələ yoxdur'); assert.equal(row(v, 'review').short, 'ilk dərsdən sonra sabah başlayır');
  assert.equal(row(v, 'part').title, part.label); assert.equal(row(v, 'part').short, 'bütöv hissə · 4 dəq');
  assert.deepEqual(v.button, { label: 'Planı başla', target: 'part' });
  assert.equal(v.title, '~4 dəqiqə'); assert.equal(v.count, '0 / 5 tapşırıq');
  assert.ok(v.note && !v.forecast, 'first day: the time is an estimate; no forecast yet');
  assert.equal(sum(v), 600, 'the bar is the chosen 10 minutes');

  // ── an ordinary day: review, weak place, the whole part ──
  let f = facts({ due: 8, weak: 1, daysSinceNew: 1 }, { weakLabel: 'am / is / are', overdue: 3 });
  v = V.planView(f);
  const p = f.plan;
  assert.equal(v.state, 'today');
  assert.deepEqual([p.review, p.extra, p.weak, p.newPart], [8, 4, 1, false], 'the plan of this day (8 due, 4 refresh, 1 weak; the part waits)');
  assert.equal(v.count, '0 / 13 tapşırıq');
  assert.equal(v.title, `~${p.minutes.total} dəqiqə`); assert.equal(v.home.line, `Bugünkü plan · ~${p.minutes.total} dəq`); assert.equal(v.home.count, v.count);
  assert.equal(row(v, 'review').title, `${p.review + p.extra} təkrar`);
  assert.match(row(v, 'review').why, /3 ifadənin günü artıq keçib./);
  assert.equal(row(v, 'weak').short, `“am / is / are” · ${p.minutes.weak} dəq`);
  assert.equal(row(v, 'weak').why, 'Son cavablarında “am / is / are” mövzusunda səhv var. Eyni qaydadan, başqa vəziyyətdə 1 tapşırıq.');
  assert.equal(sum(v), 600, 'the bar is the chosen day');
  assert.deepEqual(v.button, { label: 'Planı başla', target: 'review' }, 'review first');

  // ── forced part (2+ days without one) ──
  v = V.planView(facts({ due: 30, weak: 0, daysSinceNew: 3 }, { daysSinceNew: 3 }));
  assert.ok(row(v, 'part').tone === 'part' && /^3 gündür yeni hissə keçməmisən\. İrəliləyiş dayanmasın/.test(row(v, 'part').why));
  assert.match(row(v, 'review').why, /Qalan \d+ tapşırıq sonrakı günlərə paylanır/, 'spread: the rest waits');
  v = V.planView(facts({ due: 30, daysSinceNew: Infinity }, { daysSinceNew: Infinity }));
  assert.match(row(v, 'part').why, /^Yeni hissə keçməyin vaxtıdır\./, 'never a part before: no “Infinity gündür”');

  // ── the part does not fit today ──
  v = V.planView(facts({ due: 30, daysSinceNew: 1 }));
  assert.equal(row(v, 'part').tone, 'empty'); assert.match(row(v, 'part').why, /Sabah mütləq gəlir\.$/);
  v = V.planView(facts({ due: 30, daysSinceNew: 0 }, { daysSinceNew: 0 }));
  assert.match(row(v, 'part').why, /Ən gec birigün gəlir\.$/);

  // ── no review today: a part longer than the day comes whole, and it says so ──
  v = V.planView({ ...facts({ minutes: 5, due: 0 }), part: { ...part, seconds: 420 }, plan: P.dailyPlan({ minutes: 5, secondsPerTask: 30, due: 0, weak: 0, daysSinceNew: 1, part: { lessonId: 'x', tasks: 5, seconds: 420 } }) });
  assert.match(row(v, 'part').why, /^Bu gün təkrar yoxdur — vaxt yeni hissəyə gedir\. Hissə yarımçıq keçilmir, ona görə bu gün seçdiyin 5 dəqiqədən bir az uzundur\.$/);

  // ── part of the day done ──
  f = facts({ due: 0, done: { review: 8, reviewSeconds: 240 } }, { log: { answered: 8, right: 7, review: 8, reviewSeconds: 240 } }); // the reviewed ones are no longer due
  v = V.planView(f);
  assert.equal(row(v, 'review').tone, 'done'); assert.equal(row(v, 'review').short, '8 tapşırıq');
  assert.ok(v.title.endsWith('dəqiqə qalıb') && v.button.label === 'Davam et' && v.button.target === 'part', 'after the review: the part');
  assert.equal(v.doneTasks, 8); assert.equal(v.count, `8 / ${8 + part.tasks} tapşırıq`);

  // ── the day used up ──
  const log = { answered: 13, right: 11, review: 8, reviewSeconds: 340, partSeconds: 260, partTasks: 5 }; // 10 minutes used
  f = facts({ due: 4, done: { review: 8, reviewSeconds: 340, partSeconds: 260 } }, { log });
  v = V.planView(f);
  assert.equal(v.state, 'done'); assert.equal(v.title, 'Bugünkü plan bitdi'); assert.equal(v.count, '13 / 13 tapşırıq');
  assert.equal(row(v, 'part').title, 'Yeni hissə keçildi');
  assert.deepEqual(v.button, { label: 'Bir az da təkrar', target: 'review' }, 'more review is voluntary');
  assert.equal(v.home.line, 'Bugünkü plan bitdi');
  v = V.planView(facts({ due: 0, done: { review: 8, reviewSeconds: 340, partSeconds: 260 } }, { log }));
  assert.equal(v.state, 'done'); assert.equal(v.button, undefined, 'nothing due: no button');

  // ── nothing to do (no due, no part ready) ──
  v = V.planView({ ...facts({ due: 0 }), part: undefined, plan: P.dailyPlan({ minutes: 10, secondsPerTask: 30, due: 0, weak: 0, daysSinceNew: 1 }), left: undefined });
  assert.equal(v.state, 'empty'); assert.equal(v.button, undefined); assert.equal(row(v, 'part').title, 'Yeni hissə yoxdur');
  assert.deepEqual(v.home, { line: 'Bugünkü plan', count: 'boşdur' });

  // ── forecast: one part a day at most, one every 2 days at least (days from today) ──
  v = V.planView(facts({ due: 0 }));
  assert.equal(v.forecast, 'Bölmə 5: hazır 4 hissə qalıb — bu tempdə ~4–7 günə keçilər.', 'a part today');
  v = V.planView(facts({ due: 30, daysSinceNew: 1 }));
  assert.equal(v.forecast, 'Bölmə 5: hazır 4 hissə qalıb — bu tempdə ~5–9 günə keçilər.', 'no part today');
  v = V.planView(facts({ due: 0 }, { left: { unit: 5, parts: 1 } }));
  assert.equal(v.forecast, 'Bölmə 5: son hazır hissə bu gün keçilir.');

  // ── many cases: the numbers always agree ──
  for (const minutes of [5, 10, 15, 20]) for (const due of [0, 1, 6, 40]) for (const weak of [0, 1, 3]) for (const days of [0, 1, 2, Infinity]) for (const doneReview of [0, 5]) {
    const input = { minutes, due, weak, daysSinceNew: days, done: doneReview ? { review: doneReview, reviewSeconds: doneReview * 30 } : undefined };
    const x = V.planView(facts(input, { daysSinceNew: days, log: doneReview ? { answered: doneReview, right: doneReview, review: doneReview, reviewSeconds: doneReview * 30 } : undefined }));
    const q = P.dailyPlan({ minutes, secondsPerTask: 30, due, weak, daysSinceNew: days, part: { lessonId: 'x', tasks: 5, seconds: 240 }, done: input.done });
    assert.equal(x.totalTasks - x.doneTasks, q.review + q.extra + q.weak + (q.newPart ? 5 : 0));
    assert.ok(Math.abs(sum(x) - Math.max(minutes * 60, (doneReview * 30) + (q.review + q.weak + q.extra) * 30 + (q.newPart ? 240 : 0))) < 1e-9, 'the bar = the day (or longer only by a whole part)');
    assert.ok(x.bar.every(b => b.seconds > 0) && x.rows.length >= 2);
    if (q.review + q.weak > 0) assert.equal(x.button.target, 'review'); else if (q.newPart) assert.equal(x.button.target, 'part');
    for (const r of x.rows) assert.ok(!/undefined|NaN|Infinity/.test(r.title + r.short + (r.why ?? '')), `clean text: ${r.title}`);
    assert.ok(!/undefined|NaN|Infinity/.test(x.title + x.count + (x.forecast ?? '')));
  }
  // No suffix glued to a quoted name (“Sual qurmaq”-də would be wrong Azerbaijani).
  assert.ok(!/”-/.test(fs.readFileSync(path.join(__dirname, '../src/utils/planView.ts'), 'utf8')) && !/”-/.test(fs.readFileSync(path.join(__dirname, '../src/components/design/ExtraOffer.tsx'), 'utf8')));

  // ── the plan with the session's real picks: places with no task to fill go back, minutes and spread follow ──
  let q = P.dailyPlan({ minutes: 10, secondsPerTask: 30, due: 2, weak: 2, daysSinceNew: 0, part: { lessonId: 'x', tasks: 5, seconds: 240 } });
  assert.deepEqual([q.review, q.weak, q.extra], [2, 2, 4]);
  q = V.withPicks(q, { review: 2, weak: 1, extra: 0 }, 30, 2, 240);
  v = V.planView({ ...facts({ due: 2 }), plan: q });
  assert.equal(row(v, 'review').title, '2 təkrar'); assert.ok(!/köhnə tapşırıq/.test(row(v, 'review').why), 'no refresh promised when none was found');
  assert.equal(v.count, `0 / ${2 + 1 + (q.newPart ? 5 : 0)} tapşırıq`); assert.equal(q.minutes.review, 1); assert.equal(q.spread, false);
  assert.equal(V.withPicks(q, { review: 6, weak: 0, extra: 0 }, 30, 9).spread, true);

  // ── İrəliləyiş ──
  const now = Date.UTC(2026, 11, 9, 12), day = 864e5;
  const kinds = V.kindList({ be: { right: 1, wrong: 3, last: 'wrong', at: now - day }, article: { right: 5, wrong: 0, last: 'right', at: now - day },
    order: { right: 1, wrong: 0, last: 'right', at: now - day }, nonsense: { right: 0, wrong: 9, last: 'wrong', at: now } }, now);
  assert.deepEqual(kinds.map(k => [k.kind, k.level]), [['be', 'weak'], ['order', 'learning'], ['article', 'strong']], 'weak, learning, strong; unknown kinds dropped');
  assert.equal(kinds[0].label, 'am / is / are');
  assert.deepEqual(V.wordCounts({ a: { stage: 3, dueDay: '2026-12-30' }, b: { stage: 4, dueDay: '2026-12-09' }, c: { stage: 1, dueDay: '2026-12-12' } }, '2026-12-09'),
    { total: 3, strong: 1, learning: 1, due: 1 });
  const week = V.weekDays({ '2026-12-09': { answered: 5, right: 4 }, '2026-12-03': { answered: 2, right: 2 }, '2026-12-02': { answered: 9, right: 9 } }, '2026-12-09');
  assert.deepEqual(week.map(w => w.label), ['C.a', 'C', 'Ş', 'B', 'B.e', 'Ç.a', 'Ç'], 'Thursday 3 Dec … Wednesday 9 Dec');
  assert.equal(week.length, 7); assert.equal(week[6].day, '2026-12-09'); assert.equal(week[6].label, 'Ç', '9 Dec 2026 is a Wednesday (Çərşənbə)');
  assert.equal(week[0].day, '2026-12-03'); assert.equal(week[0].label, 'C.a');
  assert.deepEqual([week[6].right, week[6].wrong, week[0].right], [4, 1, 2]); assert.ok(!week.some(w => w.day === '2026-12-02'), 'only the last 7 days');

  // ── today's plan from the stores (real lessons) ──
  const T = require('../src/data/todayPlan.ts');
  const { getDesignLesson } = require('../src/data/designLessons.ts');
  const { getModuleById } = require('../src/data/modules.ts');
  const sec = T.currentSection([], { placementResults: [], sectionExams: {} });
  assert.equal(sec.unit, 1, 'a new learner is in Bölmə 1');
  const ids = getModuleById('module_1').lessonIds.filter(id => getDesignLesson(id) && !getDesignLesson(id).exam);
  assert.deepEqual(sec.left, ids, 'every ready, unfinished part of the section (no exam)');
  assert.equal(T.currentSection(ids.slice(0, 2), { placementResults: [], sectionExams: {} }).left.length, ids.length - 2);
  assert.equal(T.partLabel({ number: 4, order: 9, part: 2 }), 'Dərs 4 · 2-ci hissə'); assert.equal(T.partLabel({ order: 3 }), 'Dərs 3');
  const { useUserStore } = require('../src/store/userStore.ts');
  useUserStore.setState({ completedLessons: [], lessonProgress: [], placementResults: [], sectionExams: {} });
  disk.set('@birtalk_onboarding_v1', JSON.stringify({ minutes: 15, goal: 'travel' }));
  const t = await T.todayPlan('2026-12-09');
  assert.equal(t.minutes, 15); assert.equal(t.goal, 'travel');
  const O = require('../src/utils/onboarding.ts');
  assert.equal(O.storedGoal(JSON.stringify({ minutes: 5 })), undefined, 'saved minutes without a goal: no goal (never a silent daily)');
  assert.equal(O.storedGoal(JSON.stringify({ goal: 'career' })), 'career'); assert.equal(O.storedGoal('{bad'), undefined); assert.equal(O.storedGoal(null), undefined);
  assert.equal(t.facts.started, false); assert.equal(t.facts.part.label, T.partLabel(getDesignLesson(ids[0])));
  assert.deepEqual(t.facts.left, { unit: 1, parts: ids.length });
  assert.equal(V.planView(t.facts).state, 'first');

  // ── wiring ──
  const src = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  assert.match(src('src/app/analysis.tsx'), /<PlanScreen \/>/, 'Planım opens where Analiz did');
  const screen = src('src/components/plan/PlanScreen.tsx');
  assert.match(screen, /useFocusEffect\(refresh\)/, 'the plan is read again when the screen comes back');
  assert.match(screen, /params: \{ id: data\.part\.lessonId, from: 'plan' \}/); assert.match(screen, /params: \{ id: 'review', from: 'plan' \}/);
  assert.match(screen, /JSON\.stringify\(\{ \.\.\.saved, minutes: m, \.\.\.\(g \? \{ goal: g \} : \{\}\) \}\)/, '“Planı dəyiş” keeps the other preferences; no goal is invented');
  assert.match(screen, /plannedToday\(\)/, 'the screen shows the plan with the session’s real picks');
  assert.match(screen, /<AnalysisCards \/>/, 'Analiz cards stay under İrəliləyiş');
  const session = src('src/app/lesson/session.tsx');
  assert.match(session, /params\.from === 'plan' && router\.canGoBack\(\) \? \(\) => router\.back\(\) : undefined/);
  assert.match(session, /buildReviewLesson\(list, today, true\)/, '“Məşq et” runs exactly the offered tasks');
  const dl = src('src/components/design/DesignLesson.tsx');
  assert.match(dl, /const leave = \(\) => \{ if \(onExit\) onExit\(\); else router\.replace\('\/\(tabs\)'\); \};/);
  assert.match(dl, /if \(kinds && !kinds\.correct && kinds\.wrongKind(?: && !partial)?\) wrongSeen\.current\.push\(\{ id, kind: kinds\.wrongKind \}\);/, 'only independent first mistakes');
  assert.ok(!/AsyncStorage[^\n]*wrongSeen|wrongSeen[^\n]*setItem/.test(dl), 'the learner’s answers are never stored');
  assert.match(dl, /lesson\.id\.startsWith\('extra:'\)/, 'no offer after the offered practice');
  assert.match(dl, /lessonTaskIds\(lesson\)\.required\.length\);/);
  const ah = src('src/components/home/ApprovedHome.tsx');
  const early = ah.indexOf("if (language !== 'en' || level !== 'A1' || !sections.length) {");
  assert.ok(early > 0 && !/\buse[A-Z]\w*\(/.test(ah.slice(early, ah.indexOf('};', early) > 0 ? ah.indexOf('\n  }', early) : early)), 'no hook inside the early return');
  assert.equal((ah.slice(early).match(/\buse(State|Effect|Callback|Ref|Memo|FocusEffect|ReviewStore|UserStore|LastOpenedStore|WindowDimensions)\(/g) || []).length, 0, 'every hook is above the early return (a language change must not change the hook count)');
  const home = src('src/components/home/IslandHome.tsx');
  assert.match(home, /const REVIEW_H = 84 \+ PLAN_ROW_H;/, 'the map leaves room for the plan line');
  assert.match(src('src/components/home/ApprovedHome.tsx'), /review=\{\{ count: plan\?\.review \?\? reviewCount, sub: plan\?\.sub \}\}/);
  assert.match(src('src/components/home/ApprovedHome.tsx'), /review: p\.review > 0 \? p\.review \+ p\.weak \+ p\.extra : undefined/, 'the card count = the session length');
  assert.match(src('src/data/reviewSession.ts'), /id: `\$\{extra \? 'extra' : 'review'\}:\$\{today\}`/);

  console.log('check-plan-screen: Planım rows, counts, bar, button, forecast, İrəliləyiş lists, today facts, wiring, “Bir az da məşq”.');
})().catch(e => { console.error(e); process.exit(1); });
