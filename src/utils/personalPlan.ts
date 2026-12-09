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

// ── 4.2 / 4.4 Today's plan ─────────────────────────────────────────────────────────────────────────────
/** Weak-place tasks a day (they come inside the daily review, smartReview WEAK_MAX). */
export const WEAK_TASKS = 2;
/** New part share (user, 9 Dec 2026): review ≤40 % of the time → a whole part; 40–70 % → half (2–3 tasks); more → none. */
export const FULL_UNDER = 0.4;
export const HALF_UNDER = 0.7;
export const HALF_TASKS = 3;
/** A new part comes at least every this many days, however heavy the review (progress never stops). */
export const NEW_AT_LEAST_EVERY = 2;

export interface DailyPlanInput {
  /** Chosen daily minutes (5 / 10 / 15 / 20). */
  minutes: number;
  secondsPerTask: number;
  /** Due review tasks today (the backlog after missed days included). */
  due: number;
  /** Weak error kinds / rules (0 = none). */
  weak: number;
  /** Days since a new lesson part was last finished (Infinity = never). A forced half does not finish a part, so after
   *  two heavy days a half comes every day until a part is finished (more progress, by choice). */
  daysSinceNew: number;
  /** Tasks of the next lesson part (0 = the course has no next part). */
  partTasks: number;
}
export interface DailyPlan {
  /** Tasks that fit in the chosen minutes. */
  budget: number;
  review: number; weak: number;
  newPart: 'full' | 'half' | 'none';
  newTasks: number;
  /** Estimated minutes per line (rounded up; 0 when the line is empty). */
  minutes: { review: number; weak: number; new: number };
  /** True when today's review was cut to the chosen time: the rest waits for the next days (4.4 — no catch-up day). */
  spread: boolean;
}

export function dailyPlan(i: DailyPlanInput): DailyPlan {
  const seconds = Number.isFinite(i.secondsPerTask) && i.secondsPerTask > 0 ? i.secondsPerTask : TASK_SECONDS;
  const budget = Math.max(1, Math.floor(i.minutes * 60 / seconds));
  // Weak-place tasks ride with the review, so they come only on a day with review (smartReview needs a due task).
  const weakFor = (review: number, room: number) => review > 0 ? Math.max(0, Math.min(WEAK_TASKS, i.weak, room - review)) : 0;
  let review = Math.min(i.due, budget);
  let weak = weakFor(review, budget);
  const share = (review + weak) / budget;
  let newPart: DailyPlan['newPart'] = share <= FULL_UNDER ? 'full' : share <= HALF_UNDER ? 'half' : 'none';
  if (newPart === 'none' && i.daysSinceNew >= NEW_AT_LEAST_EVERY) newPart = 'half';
  if (i.partTasks <= 0) newPart = 'none';
  // A whole part that does not fit next to the review comes as a half (a day with no review takes the whole part).
  if (newPart === 'full' && review + weak > 0 && review + weak + i.partTasks > budget) newPart = 'half';
  // A half never takes the whole day from a due review: one review task stays (a 1-task day goes to the new part).
  const halfRoom = review > 0 && budget > 1 ? budget - 1 : budget;
  const newTasks = newPart === 'full' ? i.partTasks : newPart === 'half' ? Math.min(HALF_TASKS, i.partTasks, halfRoom) : 0;
  // Missed days (4.4): the day is never longer than the chosen time — the review makes room for the new tasks and
  // what does not fit waits for the next days.
  if (newPart === 'half' && review + weak + newTasks > budget) {
    review = Math.min(review, Math.max(0, budget - newTasks));
    weak = weakFor(review, budget - newTasks);
  }
  const mins = (n: number) => n ? Math.ceil(n * seconds / 60) : 0;
  return { budget, review, weak, newPart, newTasks, minutes: { review: mins(review), weak: mins(weak), new: mins(newTasks) }, spread: i.due > review };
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
export interface DayLog { answered: number; right: number }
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
