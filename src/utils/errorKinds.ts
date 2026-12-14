// Error kinds (docs/AGILLI_OYRENIM.md §1, 9 Dec 2026): WHY a confirmed wrong answer was wrong.
// The kind is written by the lesson author on the wrong-answer variant (`Variant.kind`) — never guessed from the text.
// Pure functions, no storage (the store is src/store/mistakeStore.ts).
import type { DesignTask, Variant } from '../data/designLessonTypes';

/** The list grows from data: `unknown` mistakes are reported by scripts/check-error-kinds.cjs. */
export const ERROR_KINDS = [
  'article', 'be', 'question', 'plural', 'pronoun', 'possessive', 'preposition', 'order', 'do', 'verb-s',
  'literal', 'missing', 'meaning', 'spelling', 'hearing', 'situation', 'reply', 'polite',
  // A missing apostrophe in a written short form (partial, 15 Dec 2026): kept apart from grammar and from word spelling.
  'apostrophe',
] as const;
export type ErrorKind = typeof ERROR_KINDS[number];

/** Learner-facing names (Azerbaijani, short). Only taught English is quoted. */
export const ERROR_KIND_LABEL: Record<ErrorKind, string> = {
  article: 'a / an / the',
  be: 'am / is / are',
  question: 'Sual qurmaq',
  plural: 'Tək və cəm',
  pronoun: 'he / she / it, this / that',
  possessive: 'Kimindir: my, your, ’s',
  preposition: 'Yer sözləri: on, in, under',
  order: 'Söz sırası',
  do: 'do / does',
  'verb-s': 'Feldə -s',
  literal: 'Sözbəsöz tərcümə',
  missing: 'Buraxılan söz',
  meaning: 'Sözün mənası',
  spelling: 'Yazılış',
  hearing: 'Dinləyib anlamaq',
  situation: 'Vəziyyətə diqqət',
  reply: 'Uyğun cavab',
  polite: 'Nəzakət',
  apostrophe: 'Apostrof: it’s, don’t',
};

export const isErrorKind = (v: unknown): v is ErrorKind => typeof v === 'string' && (ERROR_KINDS as readonly string[]).includes(v);

/** Kinds a task (or one field of a two-field task) practises: the kinds of its wrong-answer variants.
 *  For a field: that field's variants; the task-wide ones (no `field`) count on the first field only, so one answer
 *  never strengthens a kind twice. */
export function taskKinds(task: Pick<DesignTask, 'variants'> & { fields?: { id: string }[] }, field?: string): ErrorKind[] {
  const first = task.fields?.[0]?.id;
  const kinds = (task.variants as Variant[]).filter(v => !field || (v.field ? v.field === field : field === first)).map(v => v.kind).filter(isErrorKind);
  return [...new Set(kinds)];
}

/** What one graded answer records (docs/AGILLI_OYRENIM.md §1), or null when it records nothing: the end-of-lesson
 *  retry, a Köməklə answer and a carried task never count. A right answer never passes a mistake's kind on. */
export function kindRecord(a: { task: Pick<DesignTask, 'id' | 'variants'> & { fields?: { id: string }[] }; id: string; correct: boolean;
  kind?: ErrorKind; reviewing: boolean; assisted: boolean; carried: boolean }): { practised: ErrorKind[]; correct: boolean; wrongKind?: ErrorKind } | null {
  if (a.reviewing || a.assisted || a.carried) return null;
  return { practised: taskKinds(a.task, a.id === a.task.id ? undefined : a.id), correct: a.correct, wrongKind: a.correct ? undefined : a.kind };
}

// ── Strength per kind ────────────────────────────────────────────────────────────────────────────
export interface KindStat { right: number; wrong: number; last: 'right' | 'wrong'; at: number }
export type KindStrength = 'new' | 'weak' | 'learning' | 'strong';
/** Older answers count less: weight halves every HALF_DAYS, so an old weakness fades once it is answered right. */
export const HALF_DAYS = 14;

const decay = (stat: KindStat | undefined, now: number) => {
  if (!stat) return { right: 0, wrong: 0 };
  const f = Math.pow(0.5, Math.max(0, now - stat.at) / (HALF_DAYS * 864e5));
  return { right: stat.right * f, wrong: stat.wrong * f };
};

/** One independent first answer. `wrongKind`: the kind of the mistake (undefined = right, or a mistake of no known kind).
 *  A right answer strengthens every kind the task practises; a mistake weakens only its own kind. */
export function addKindAnswer(stats: Record<string, KindStat>, practised: ErrorKind[], correct: boolean, wrongKind: ErrorKind | undefined, now: number): Record<string, KindStat> {
  const touched = correct ? practised : wrongKind ? [wrongKind] : [];
  if (!touched.length) return stats;
  const next = { ...stats };
  for (const k of touched) {
    const d = decay(stats[k], now);
    next[k] = { right: d.right + (correct ? 1 : 0), wrong: d.wrong + (correct ? 0 : 1), last: correct ? 'right' : 'wrong', at: now };
  }
  return next;
}

/** A last mistake keeps a kind weak only this long; after that the weights decide (an old slip must not stay weak forever). */
export const RECENT_DAYS = 28;
/** weak: a recent last mistake, or mistakes outweigh right answers; strong: about three right answers more than wrong. */
export function kindStrength(stat: KindStat | undefined, now: number): KindStrength {
  if (!stat) return 'new';
  const d = decay(stat, now);
  if ((stat.last === 'wrong' && now - stat.at < RECENT_DAYS * 864e5) || d.wrong > d.right) return 'weak';
  return d.right - d.wrong >= 2.5 ? 'strong' : 'learning';
}

/** Weak kinds, weakest first (most weighted mistakes, then the most recent). */
export function weakKinds(stats: Record<string, KindStat>, now: number, limit = 3): ErrorKind[] {
  // 'apostrophe' (partial slips) is counted but never offered as a weak area: no task practises it, so a right answer could
  // never lift it, and the daily review could not bring it (stage 3 decides its effect, 15 Dec 2026).
  return Object.entries(stats).filter(([k, s]) => isErrorKind(k) && k !== 'apostrophe' && kindStrength(s, now) === 'weak')
    .map(([k, s]) => ({ k: k as ErrorKind, d: decay(s, now), at: s.at }))
    .sort((a, b) => (b.d.wrong - b.d.right) - (a.d.wrong - a.d.right) || b.at - a.at)
    .slice(0, limit).map(x => x.k);
}
