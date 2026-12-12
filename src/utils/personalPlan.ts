// Fərdi plan (docs/AGILLI_OYRENIM.md §4, 9 Dec 2026). Pure functions, no storage (store: src/store/planStore.ts).
// No screen yet: “Mənim planım” is step 6 (mockup first). Tested by scripts/check-personal-plan.cjs.
import { ERROR_KIND_LABEL, isErrorKind, kindStrength, weakKinds, type ErrorKind, type KindStat } from './errorKinds';
import type { GoalId, LevelId } from './onboarding';
import { addDays } from './spacedReview';
import { localDay } from './rewards';

// ── 4.2 Task time: starts at an estimate, then the learner's own measured average ────────────────────────
/** First estimate per task (seconds), until the phone has measured the learner. */
export const TASK_SECONDS = 30;
/** The estimate counts like this many measured tasks, so a few fast or slow answers move it gently. */
export const PRIOR_TASKS = 5;
/** A single measurement is clipped to this range (a learner who left the phone on the table is not 10 minutes slow). */
export const MIN_SECONDS = 5;
export const MAX_SECONDS = 120;

export interface Timing { n: number; sum: number }
/** Only the last ~this many tasks count fully, so the average follows a learner who gets faster. */
export const TIMING_WINDOW = 50;
export const addTiming = (t: Timing, seconds: number): Timing => {
  if (!Number.isFinite(seconds) || seconds <= 0) return t;
  const n = t.n + 1, sum = t.sum + Math.min(MAX_SECONDS, Math.max(MIN_SECONDS, seconds));
  return n > TIMING_WINDOW ? { n: TIMING_WINDOW, sum: sum * TIMING_WINDOW / n } : { n, sum };
};
/** The learner's seconds per task: the estimate blended with what was measured. */
export const taskSeconds = (t: Timing | undefined) => (TASK_SECONDS * PRIOR_TASKS + (t?.sum ?? 0)) / (PRIOR_TASKS + (t?.n ?? 0));
/** First estimate per lesson card (seconds) — the map's “~N dəq” uses the same half a minute per card. */
export const CARD_SECONDS = 30;
/** The learner's seconds per lesson card (teaching cards, explanations and tasks together), from finished lessons. */
export const cardSeconds = (t: Timing | undefined) => (CARD_SECONDS * PRIOR_TASKS + (t?.sum ?? 0)) / (PRIOR_TASKS + (t?.n ?? 0));

// ── 4.2 / 4.4 Today's plan ─────────────────────────────────────────────────────────────────────────────
// Everything is in seconds: review tasks cost the learner's seconds per task (taskSeconds), the next lesson part costs its
// cards × the learner's seconds per lesson card (partSeconds — teaching cards and explanations included).
/** Weak-place tasks a day (they come inside the daily review, smartReview WEAK_MAX). */
export const WEAK_TASKS = 2;
/** A whole new part comes when the review takes ≤40 % of the time and the part still fits (user, 9 Dec 2026; parts are
 *  small, 3–12 tasks, and a lesson cannot stop in the middle — so no half part). */
export const FULL_UNDER = 0.4;
/** A new part comes at least every this many days, however heavy the review (progress never stops). */
export const NEW_AT_LEAST_EVERY = 2;
/** Refresh extras of the daily review (faded skills + due Lüğətim words: smartReview SKILL_MAX + WORD_MAX); they take
 *  only time that is left over. */
export const REFRESH_TASKS = 4;

export interface NextPart {
  lessonId: string;
  /** Answered tasks of the part (shown as “N tapşırıq”). */
  tasks: number;
  /** Estimated seconds for the whole part (all its cards). */
  seconds: number;
}
export interface DailyPlanInput {
  /** Chosen daily minutes (5 / 10 / 15 / 20). */
  minutes: number;
  secondsPerTask: number;
  /** Due review tasks today (the backlog after missed days included). */
  due: number;
  /** Weak error kinds / rules (0 = none). */
  weak: number;
  /** Days since a new lesson part was last finished (Infinity = never). */
  daysSinceNew: number;
  /** The next lesson part; undefined when the course has none ready. */
  part?: NextPart;
  /** Already done today: review tasks and their measured seconds; when a new part was finished today, its seconds. */
  done?: { review: number; reviewSeconds?: number; partSeconds?: number };
}
export interface DailyPlan {
  review: number; weak: number;
  /** Refresh extras (faded skill / due word tasks) in the leftover time; they ride with the review. */
  extra: number;
  /** The next part comes today (whole). */
  newPart: boolean;
  /** True when it comes only because NEW_AT_LEAST_EVERY days passed without one. */
  forced: boolean;
  /** Estimated minutes per line (rounded up; 0 when the line is empty) and in all (rounded once). */
  minutes: { review: number; weak: number; new: number; total: number };
  /** True when today's review was cut to the chosen time: the rest waits for the next days (4.4 — no catch-up day). */
  spread: boolean;
}

export function dailyPlan(i: DailyPlanInput): DailyPlan {
  const sec = Number.isFinite(i.secondsPerTask) && i.secondsPerTask > 0 ? i.secondsPerTask : TASK_SECONDS;
  // What was already done today comes off the day (the order of review and part does not change the day's length).
  const doneReview = i.done?.review ?? 0, partDone = i.done?.partSeconds !== undefined;
  const budget = Math.max(0, i.minutes * 60 - (i.done?.reviewSeconds ?? doneReview * sec) - (i.done?.partSeconds ?? 0));
  const fit = (seconds: number) => Math.max(0, Math.floor(seconds / sec));
  // At least one due task a day — unless some review was already done today.
  const least = doneReview > 0 ? 0 : 1;
  // Weak-place tasks ride with the review, so they come only on a day with review (smartReview needs a due task).
  const weakFor = (review: number, room: number) => review > 0 ? Math.max(0, Math.min(WEAK_TASKS, i.weak, room - review)) : 0;
  let review = Math.min(i.due, Math.max(least, fit(budget)));
  let weak = weakFor(review, fit(budget));
  const used = (review + weak) * sec;
  let newPart = false, forced = false;
  // One new part a day: after it is done, the rest of the day is review.
  if (i.part && !partDone) {
    // A day with no review takes the whole part, even one longer than the chosen time (a part cannot be split) — unless
    // the day is already used up.
    // (Only a day with no review at all — not one whose review is used up or done.)
    if ((i.due === 0 && doneReview === 0 && budget > 0) || (used <= budget * FULL_UNDER && used + i.part.seconds <= budget)) newPart = true;
    else if (i.daysSinceNew >= NEW_AT_LEAST_EVERY) {
      newPart = forced = true;
      // Missed days (4.4): the review makes room for the part; at least one due task stays.
      const room = fit(budget - i.part.seconds);
      review = Math.min(review, Math.max(i.due > 0 ? least : 0, room));
      weak = weakFor(review, room);
    }
  }
  const newSeconds = newPart && i.part ? i.part.seconds : 0;
  const extra = review > 0 ? Math.min(REFRESH_TASKS, fit(budget - (review + weak) * sec - newSeconds)) : 0;
  const mins = (s: number) => s > 0 ? Math.ceil(s / 60) : 0;
  return { review, weak, extra, newPart, forced, spread: i.due > review,
    minutes: { review: mins((review + extra) * sec), weak: mins(weak * sec), new: mins(newSeconds), total: mins((review + weak + extra) * sec + newSeconds) } };
}

/** Whole days from `fromDay` to `today` (both local YYYY-MM-DD); Infinity without a day. */
export function daysBetween(fromDay: string | undefined, today: string): number {
  if (!fromDay) return Infinity;
  let n = 0, d = fromDay;
  while (d < today && n < 400) { d = addDays(d, 1); n++; }
  return n;
}

// ── 4.1 Where to start ─────────────────────────────────────────────────────────────────────────────────
/** The course has A1 only (Bölmə 1–…), so everyone starts at Bölmə 1. A learner who says they know more (or whose test is
 *  above A1) is offered the short “Bilirəm” checks (the existing Bacarıq yoxlaması) to open the units they know;
 *  a failed check is no penalty, the plan just starts there. */
export function startSuggestion(level: LevelId, placement?: string | null): { unit: number; offerChecks: boolean } {
  const knowsMore = level === 'unknown' ? Boolean(placement && placement !== 'A1' && placement !== 'test') : level !== 'beginner';
  return { unit: 1, offerChecks: knowsMore };
}

// ── 4.3 Goal ───────────────────────────────────────────────────────────────────────────────────────────
export type PlanContext = 'daily' | 'career' | 'travel' | 'education';
/** Lessons are the same for everyone; only labelled pool tasks (and Missiyalar) follow the goal. “Digər” = daily.
 *  An unlabelled task fits everyone. */
export const goalFits = (context: PlanContext | undefined, goal: GoalId | undefined) =>
  !context || !goal || context === (goal === 'other' ? 'daily' : goal);

// ── 4.5 The week ───────────────────────────────────────────────────────────────────────────────────────
/** Verified independent answers of one day (the same answers error kinds count — never unverified or Köməklə). */
export interface DayLog { answered: number; right: number;
  /** Daily review tasks done today (one per card) and their measured seconds (fərdi plan: done today). */ review?: number; reviewSeconds?: number;
  /** A new lesson part finished today: its measured seconds and its answered tasks. */ partSeconds?: number; partTasks?: number }
export interface WeekSummary {
  answered: number; right: number;
  /** Right answers in %; null under WEEK_MIN answers (too few to say anything). */
  percent: number | null;
  /** Lesson parts finished in the last 7 days. */
  parts: number;
  /** Kinds that are strong now and were practised this week; weak kinds now (weakest first). */
  strong: ErrorKind[]; weak: ErrorKind[];
  /** One sentence for next week. */
  next: string;
}
export const WEEK_MIN = 5;

/** `completedDays`: one local day (YYYY-MM-DD) per finished lesson part — a day with two parts appears twice. */
export function weekSummary(o: { days: Record<string, DayLog>; completedDays: readonly string[]; kinds: Record<string, KindStat>; today: string; now: number }): WeekSummary {
  const first = addDays(o.today, -6);
  const inWeek = (d: string) => d >= first && d <= o.today;
  let answered = 0, right = 0;
  for (const [d, log] of Object.entries(o.days)) if (inWeek(d)) { answered += log.answered; right += log.right; }
  const parts = o.completedDays.filter(inWeek).length;
  const strong = (Object.entries(o.kinds) as [ErrorKind, KindStat][])
    .filter(([k, s]) => isErrorKind(k) && inWeek(localDay(new Date(s.at))) && kindStrength(s, o.now) === 'strong').map(([k]) => k).sort();
  const weak = weakKinds(o.kinds, o.now);
  const next = weak.length ? `Gələn həftə: “${ERROR_KIND_LABEL[weak[0]]}” üzərində bir az daha çox işlə — təkrar bunu özü gətirəcək.`
    : !parts ? 'Gələn həftə: hər gün qısa da olsa bir dərs hissəsi keç.'
    : 'Gələn həftə: belə davam et — yeni hissələr və gündəlik təkrar.';
  return { answered, right, percent: answered >= WEEK_MIN ? Math.round(right / answered * 100) : null, parts, strong, weak, next };
}
