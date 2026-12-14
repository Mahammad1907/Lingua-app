// Planım (docs/AGILLI_OYRENIM.md §4, mockup v4 approved 9 Dec 2026): what the screen and the home card say about today's
// plan. Pure: every number comes from dailyPlan and the stored facts the caller passes; nothing is guessed here.
import { ERROR_KIND_LABEL, kindStrength, isErrorKind, type ErrorKind, type KindStat } from './errorKinds';
import { NEW_AT_LEAST_EVERY, PRIOR_TASKS, type DailyPlan, type DayLog } from './personalPlan';
import { addDays } from './spacedReview';

export interface PlanFacts {
  plan: DailyPlan;
  /** Chosen daily minutes and the learner's seconds per task (the plan's own estimate). */
  minutes: number; secondsPerTask: number;
  /** The next lesson part: its label (“Dərs 4 · 2-ci hissə”), answered tasks and estimated seconds. */
  part?: { label: string; tasks: number; seconds: number };
  /** Today's log (review cards done, their seconds, a finished new part). */
  log?: DayLog;
  /** Due review tasks today, and how many of the planned ones are past their day. */
  dueTotal: number; overdue: number;
  /** Name of the weakest error kind or rule (the “zəif yer” row). */
  weakLabel?: string;
  daysSinceNew: number;
  /** Anything learnt yet (a review item or a finished lesson); false = first day. */
  started: boolean;
  /** Measured answers so far (under PRIOR_TASKS the time is still mostly the default estimate). */
  measured: number;
  /** Ready parts of the current section not finished yet (the forecast). */
  left?: { unit: number; parts: number };
}

export type RowTone = 'review' | 'weak' | 'part' | 'empty' | 'done';
export interface PlanRow { key: string; tone: RowTone; title: string; short: string; why?: string }
export type PlanTarget = 'review' | 'part';
export interface PlanView {
  state: 'first' | 'today' | 'done' | 'empty';
  title: string; doneTasks: number; totalTasks: number; count: string;
  /** Day bar: shares of the chosen minutes (done, review, weak, part, free). */
  bar: { key: string; tone: 'done' | 'review' | 'weak' | 'part' | 'free'; seconds: number }[];
  rows: PlanRow[]; forecast?: string; note?: string;
  button?: { label: string; target: PlanTarget };
  /** The home card's line under the daily review. */
  home: { line: string; count: string };
}

/** The plan with the review counts the session really picked (`smartReview` reasons): due → review, kind/rule → weak,
 *  skill/word → extra. Minutes and `spread` follow; the part does not change. */
export function withPicks(p: DailyPlan, n: { review: number; weak: number; extra: number }, sec: number, dueTotal: number, partSeconds = 0): DailyPlan {
  const mins = (s: number) => s > 0 ? Math.ceil(s / 60) : 0;
  const newSeconds = p.newPart ? partSeconds : 0;
  return { ...p, ...n, spread: dueTotal > n.review,
    minutes: { review: mins((n.review + n.extra) * sec), weak: mins(n.weak * sec), new: mins(newSeconds), total: mins((n.review + n.weak + n.extra) * sec + newSeconds) } };
}

export function planView(f: PlanFacts): PlanView {
  const p = f.plan, sec = f.secondsPerTask;
  const doneReview = f.log?.review ?? 0, partDone = f.log?.partSeconds !== undefined;
  const doneTasks = doneReview + (partDone ? f.log?.partTasks ?? 0 : 0);
  const reviewTasks = p.review + p.extra;
  const partTasks = p.newPart && f.part ? f.part.tasks : 0;
  const leftTasks = reviewTasks + p.weak + partTasks;
  const totalTasks = doneTasks + leftTasks;
  const started = doneTasks > 0;
  const rows: PlanRow[] = [];

  // Review
  if (reviewTasks > 0) {
    const why = ['Bu ifadələrin təkrar vaxtı çatıb.'];
    if (f.overdue > 0) why.push(`${f.overdue} ifadənin günü artıq keçib.`);
    if (p.extra > 0) why.push(`Vaxt qalır, ona görə ${p.extra} köhnə tapşırıq da gəlir: solmağa başlayan bacarıq və ya söz.`);
    if (p.spread) why.push(`Qalan ${f.dueTotal - p.review} tapşırıq sonrakı günlərə paylanır — bir günə yığılmır.`);
    rows.push({ key: 'review', tone: 'review', title: `${reviewTasks} təkrar`, short: `vaxtı çatıb · ${p.minutes.review} dəq`, why: why.join(' ') });
  } else if (doneReview > 0) {
    rows.push({ key: 'review', tone: 'done', title: 'Təkrar edildi', short: `${doneReview} tapşırıq` });
  } else {
    rows.push(f.started ? { key: 'review', tone: 'empty', title: 'Bu gün təkrar yoxdur', short: 'vaxtı çatan ifadə yoxdur' }
      : { key: 'review', tone: 'empty', title: 'Təkrar hələ yoxdur', short: 'ilk dərsdən sonra sabah başlayır' });
  }

  // Weak places (they ride with the review)
  if (p.weak > 0) {
    const label = f.weakLabel ? `“${f.weakLabel}”` : 'zəif yer';
    rows.push({ key: 'weak', tone: 'weak', title: `${p.weak} zəif yer`, short: `${label} · ${p.minutes.weak} dəq`,
      why: p.weak === 1 ? `Son cavablarında ${f.weakLabel ? `${label} mövzusunda ` : ''}səhv var. Eyni qaydadan, başqa vəziyyətdə 1 tapşırıq.`
        : `Son cavablarında səhv olan ${p.weak} yerdən birər tapşırıq: eyni qayda, başqa vəziyyət.` });
  }

  // The next part
  if (partDone) {
    rows.push({ key: 'part', tone: 'done', title: 'Yeni hissə keçildi', short: 'gündə bir hissə — qalan vaxt təkrara gedir' });
  } else if (f.part && p.newPart) {
    const why = p.forced
      ? (Number.isFinite(f.daysSinceNew) ? `${f.daysSinceNew} gündür yeni hissə keçməmisən.` : 'Yeni hissə keçməyin vaxtıdır.')
        + ' İrəliləyiş dayanmasın deyə hissə bu gün gəlir; təkrar ona yer verir.'
      : f.dueTotal === 0 && doneReview === 0 ? 'Bu gün təkrar yoxdur — vaxt yeni hissəyə gedir.'
      : 'Təkrardan sonra bütöv hissəyə vaxt qalır.';
    const longer = p.minutes.total > f.minutes ? ` Hissə yarımçıq keçilmir, ona görə bu gün seçdiyin ${f.minutes} dəqiqədən bir az uzundur.` : '';
    rows.push({ key: 'part', tone: 'part', title: f.part.label, short: `bütöv hissə · ${p.minutes.new} dəq`, why: why + longer });
  } else if (f.part) {
    rows.push({ key: 'part', tone: 'empty', title: f.part.label, short: 'bu gün yox',
      why: `Hissə yarımçıq keçilmir və bu gün təkrardan sonra bütöv sığmır. ${f.daysSinceNew + 1 >= NEW_AT_LEAST_EVERY ? 'Sabah mütləq gəlir.' : 'Ən gec birigün gəlir.'}` });
  } else {
    rows.push({ key: 'part', tone: 'empty', title: 'Yeni hissə yoxdur', short: 'hazır hissələr keçilib' });
  }

  // State, title and button
  const state: PlanView['state'] = !f.started && !started ? 'first' : leftTasks > 0 ? 'today' : started ? 'done' : 'empty';
  const left = p.minutes.total;
  const title = state === 'done' ? 'Bugünkü plan bitdi' : state === 'empty' ? 'Bu gün plan boşdur' : started ? `~${left} dəqiqə qalıb` : `~${left} dəqiqə`;
  const target: PlanTarget | undefined = reviewTasks > 0 || p.weak > 0 ? 'review' : partTasks > 0 ? 'part' : undefined;
  const button = target ? { label: started ? 'Davam et' : 'Planı başla', target }
    // The day is used up: more review is voluntary (the plan does not ask for it).
    : state === 'done' && f.dueTotal > 0 ? { label: 'Bir az da təkrar', target: 'review' as const } : undefined;

  // Forecast: one part a day at most, one every NEW_AT_LEAST_EVERY days at least.
  let forecast: string | undefined;
  if (f.left && f.left.parts > 0 && state !== 'first') {
    // Days counted from today (today = day 1); without a part today the first one comes tomorrow at the earliest.
    const n = f.left.parts, today = p.newPart && !partDone;
    const lo = today ? n : n + 1, hi = today ? NEW_AT_LEAST_EVERY * n - 1 : NEW_AT_LEAST_EVERY * n + 1;
    forecast = n === 1 && today ? `Bölmə ${f.left.unit}: son hazır hissə bu gün keçilir.`
      : `Bölmə ${f.left.unit}: hazır ${n} hissə qalıb — bu tempdə ~${lo}–${hi} günə keçilər.`;
  }

  const free = Math.max(0, f.minutes * 60 - (f.log?.reviewSeconds ?? doneReview * sec) - (f.log?.partSeconds ?? 0) - (reviewTasks + p.weak) * sec - (partTasks ? f.part!.seconds : 0));
  const bar: PlanView['bar'] = [
    { key: 'done', tone: 'done' as const, seconds: (f.log?.reviewSeconds ?? doneReview * sec) + (f.log?.partSeconds ?? 0) },
    { key: 'review', tone: 'review' as const, seconds: reviewTasks * sec },
    { key: 'weak', tone: 'weak' as const, seconds: p.weak * sec },
    { key: 'part', tone: 'part' as const, seconds: partTasks ? f.part!.seconds : 0 },
    { key: 'free', tone: 'free' as const, seconds: free },
  ].filter(b => b.seconds > 0);

  const count = `${doneTasks} / ${totalTasks} tapşırıq`;
  const home = state === 'done' ? { line: 'Bugünkü plan bitdi', count }
    : state === 'empty' ? { line: 'Bugünkü plan', count: 'boşdur' }
    : { line: `Bugünkü plan · ~${left} dəq`, count };
  return { state, title, doneTasks, totalTasks, count, bar, rows, forecast, button, home,
    note: f.measured < PRIOR_TASKS ? 'Plan sənin sürətini öyrəndikcə dəqiqləşir. İlk günlərdə vaxt təxminidir.' : undefined };
}

// ── İrəliləyiş ─────────────────────────────────────────────────────────────────────────────────────────
export type KindLevel = 'weak' | 'learning' | 'strong';
/** Practised error kinds, weakest first (weak by weight of mistakes, then learning, then strong). */
export function kindList(stats: Record<string, KindStat>, now: number): { kind: ErrorKind; label: string; level: KindLevel }[] {
  const rank = { weak: 0, learning: 1, strong: 2 } as const;
  // 'apostrophe' (partial slips) is not listed: no task practises it, so it could never get stronger (see weakKinds).
  return Object.entries(stats).filter(([k]) => isErrorKind(k) && k !== 'apostrophe')
    .map(([k, s]) => ({ kind: k as ErrorKind, s, level: kindStrength(s, now) }))
    .filter((x): x is { kind: ErrorKind; s: KindStat; level: KindLevel } => x.level !== 'new')
    .sort((a, b) => rank[a.level] - rank[b.level] || (b.s.wrong - b.s.right) - (a.s.wrong - a.s.right) || b.s.at - a.s.at)
    .map(x => ({ kind: x.kind, label: ERROR_KIND_LABEL[x.kind], level: x.level }));
}

/** Words in memory: strong (next check 14+ days away), due (to be tested now), the rest learning. */
export function wordCounts(items: Record<string, { stage: number; dueDay: string }>, today: string) {
  let strong = 0, due = 0, learning = 0;
  for (const w of Object.values(items)) {
    if (w.dueDay <= today) due++;
    else if (w.stage >= 3) strong++;
    else learning++;
  }
  return { total: strong + due + learning, strong, learning, due };
}

const WEEKDAY = ['B', 'B.e', 'Ç.a', 'Ç', 'C.a', 'C', 'Ş'];
/** The last 7 days ending today (local), oldest first, with their weekday label. */
export function weekDays(days: Record<string, DayLog>, today: string) {
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(today, i - 6), [y, m, dd] = day.split('-').map(Number), log = days[day];
    return { day, label: WEEKDAY[new Date(y, m - 1, dd).getDay()], right: log?.right ?? 0, wrong: (log?.answered ?? 0) - (log?.right ?? 0) };
  });
}
