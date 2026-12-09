// Ağıllı təkrar (docs/AGILLI_OYRENIM.md §3, 9 Dec 2026). Pure functions, no storage, no lesson data:
// the caller (src/data/reviewSession.ts) says what each review item is (`info`). Tested by scripts/check-smart-review.cjs.
//
// A daily review session (at most SESSION_SIZE tasks), in this order:
//   1. Due tasks — the existing order (most lapses, then most overdue, then lowest stage; user, 26 Nov 2026): up to DUE_MAX.
//   2. Weak error kinds, then weak rules (weakest first): one task per weakness, WEAK_MAX in all; a pool task (practice
//      the lesson did not show) first.
//   3. Faded skills (e.g. speaking of Bölmə 2 Dərs 3), most faded first: one task of that lesson and skill each, SKILL_MAX in all.
//   4. Due words (söz yaddaşı, §2): up to WORD_MAX tasks whose answer holds a due word — the word comes inside a task.
//   Free places go back to the due tasks that did not fit in step 1.
// No session without a due task: the extras ride along, they never start a review on their own (the home badge counts due tasks).
// Never twice: one item once per session; an item shown or graded yesterday or today is not taken as an extra.
import type { ErrorKind } from './errorKinds';
import type { Skill } from './skills';
import type { GoalId } from './onboarding';
import { goalFits, type PlanContext } from './personalPlan';
import { addDays, dueItems, gradeItem, isDue, SESSION_SIZE, type ReviewItem } from './spacedReview';

export const DUE_MAX = 6;
export const WEAK_MAX = 2;
export const SKILL_MAX = 2;
export const WORD_MAX = 2;

/** What a review item is. `undefined` = it cannot be reviewed (gone, a voice task, an exam). */
export interface ReviewInfo {
  kinds: readonly ErrorKind[];
  /** The rule (Müəllim izahı id) the task practises, if any. */
  rule?: string;
  skill: Skill;
  /** `${unit}-${number}` of the map lesson (skillStore.mapKeyOf). */
  mapKey: string;
  /** Lüğətim words of the version the review shows (src/data/taskWords.ts). */
  words: readonly string[];
  /** A pool task: practice kept out of the lesson. */
  pool: boolean;
  /** The goal a pool task suits (fərdi plan §4.3); unlabelled = everyone. */
  context?: PlanContext;
}
export type PickReason = 'due' | 'kind' | 'rule' | 'skill' | 'word';
export interface ReviewPick { item: ReviewItem; reason: PickReason }

export interface SmartInput {
  items: Record<string, ReviewItem>;
  today: string;
  info: (item: ReviewItem) => ReviewInfo | undefined;
  /** Weakest first (errorKinds.weakKinds). */
  weakKinds: readonly ErrorKind[];
  /** Weak rule ids, weakest first. */
  weakRules: readonly string[];
  /** Faded skills: `${mapKey}:${skill}`. */
  faded: readonly string[];
  /** Due Lüğətim words (vocabularyKey), most needed first. */
  dueWords: readonly string[];
  /** The learner's goal: a labelled pool task of another goal is not taken as an extra (fərdi plan §4.3). */
  goal?: GoalId;
  /** Session size from today's plan (review + weak + refresh extras, fərdi plan §4.2); default SESSION_SIZE. */
  size?: number;
  /** Due tasks taken before the extras (the plan's review count), so the extras keep their room; default DUE_MAX. */
  dueFirst?: number;
}

export function smartReview(o: SmartInput): ReviewPick[] {
  const infos = new Map<string, ReviewInfo>();
  for (const item of Object.values(o.items)) { const i = o.info(item); if (i) infos.set(item.key, i); }
  const valid = Object.fromEntries(Object.entries(o.items).filter(([k]) => infos.has(k)));
  const due = dueItems(valid, o.today);
  if (!due.length) return [];

  const picks: ReviewPick[] = [];
  const taken = new Set<string>();
  const take = (item: ReviewItem, reason: PickReason) => { picks.push({ item, reason }); taken.add(item.key); };
  const size = Math.max(1, o.size ?? SESSION_SIZE);
  // With a plan, all its due tasks come first (the extras get only the room the plan left them).
  due.slice(0, Math.min(size, o.dueFirst ?? DUE_MAX)).forEach(i => take(i, 'due'));

  const yesterday = addDays(o.today, -1);
  const fits = (i: ReviewItem) => { const x = infos.get(i.key)!; return !x.pool || goalFits(x.context, o.goal); };
  const free = () => Object.values(valid).filter(i => !taken.has(i.key) && (isDue(i, o.today) || i.lastDay < yesterday) && fits(i));
  // Best extra: a pool task first, then a due one, then the least known, then the soonest due.
  const rank = (a: ReviewItem, b: ReviewItem) => Number(infos.get(b.key)!.pool) - Number(infos.get(a.key)!.pool)
    || Number(isDue(b, o.today)) - Number(isDue(a, o.today)) || a.stage - b.stage || a.dueDay.localeCompare(b.dueDay) || a.key.localeCompare(b.key);
  const best = (want: (i: ReviewInfo) => boolean) => free().filter(i => want(infos.get(i.key)!)).sort(rank)[0];
  const room = () => picks.length < size;

  let n = 0;
  for (const k of o.weakKinds) { if (n >= WEAK_MAX || !room()) break; const i = best(x => x.kinds.includes(k)); if (i) { take(i, 'kind'); n++; } }
  for (const r of o.weakRules) { if (n >= WEAK_MAX || !room()) break; const i = best(x => x.rule === r); if (i) { take(i, 'rule'); n++; } }

  n = 0;
  for (const f of o.faded) { if (n >= SKILL_MAX || !room()) break; const i = best(x => `${x.mapKey}:${x.skill}` === f); if (i) { take(i, 'skill'); n++; } }

  const wanted = new Set(o.dueWords);
  const covered = new Set(picks.flatMap(p => infos.get(p.item.key)!.words));
  // Due words no earlier pick brings yet.
  const hits = (i: ReviewInfo) => i.words.filter(w => wanted.has(w) && !covered.has(w)).length;
  for (n = 0; n < WORD_MAX && room(); n++) {
    const list = free().filter(i => hits(infos.get(i.key)!) > 0).sort((a, b) => hits(infos.get(b.key)!) - hits(infos.get(a.key)!) || rank(a, b));
    if (!list.length) break;
    take(list[0], 'word');
    infos.get(list[0].key)!.words.forEach(w => covered.add(w));
  }

  for (const i of due) { if (!room()) break; if (!taken.has(i.key)) take(i, 'due'); }
  return picks;
}

/** A review answer. A task that was not due yet (an extra) is not pushed further away by a right answer — only a
 *  mistake moves it (sooner); it remembers the day, so it is not taken again tomorrow. Due tasks: gradeItem. */
export function gradeReview(item: ReviewItem, correct: boolean, today: string): ReviewItem {
  if (correct && !isDue(item, today)) return { ...item, lastDay: today };
  return gradeItem(item, correct, today);
}

// ── “Bir az da məşq” at the end of a lesson (user, 9 Dec 2026) ─────────────────────────────────────────
// Offered only when one error kind was wrong 2+ times in the lesson (independent first answers); 1–2 pool tasks of that
// kind; optional, never changes the lesson's score. Skipped → those tasks come in tomorrow's review (bringTomorrow).
export const EXTRA_MIN = 2;
export const EXTRA_MAX = 2;

/** `wrongKinds`: the kind of every independent wrong first answer of the lesson, in answer order. */
export function extraPractice(wrongKinds: readonly ErrorKind[], pool: readonly { id: string; kinds: readonly ErrorKind[] }[]): { kind: ErrorKind; taskIds: string[] } | null {
  const count = new Map<ErrorKind, number>();
  wrongKinds.forEach(k => count.set(k, (count.get(k) ?? 0) + 1));
  // Most frequent first; a tie goes to the kind that went wrong first.
  const order = [...count.entries()].filter(([, c]) => c >= EXTRA_MIN).sort((a, b) => b[1] - a[1] || wrongKinds.indexOf(a[0]) - wrongKinds.indexOf(b[0]));
  for (const [kind] of order) {
    const taskIds = pool.filter(t => t.kinds.includes(kind)).slice(0, EXTRA_MAX).map(t => t.id);
    if (taskIds.length) return { kind, taskIds };
  }
  return null;
}

/** The given items are due tomorrow at the latest (nothing else changes; unknown keys are skipped). */
export function bringTomorrow(items: Record<string, ReviewItem>, keys: readonly string[], today: string): Record<string, ReviewItem> {
  const soon = addDays(today, 1);
  let next = items;
  for (const k of keys) {
    const i = next[k];
    if (!i || i.dueDay <= soon) continue;
    if (next === items) next = { ...items };
    next[k] = { ...i, dueDay: soon };
  }
  return next;
}
