// Builders for the repeat pool (docs/BIRTALK.md §2, rule 11): compact choice / match tasks with a review version.
import type { DesignLesson, DesignTask, Explanation, MatchTask, TaskWithReview } from './designLessonTypes';
import { ex, other, pick } from './unit1/build';

type Choice = Extract<DesignTask, { type: 'choice' }>;
type ChoiceBody = Omit<Choice, 'id' | 'number'>;
type MatchBody = Omit<MatchTask, 'id' | 'number'>;

/** A choice task whose every wrong option gets the same explanation (a short line per option). */
export function choiceTask(title: string, why: string, prompt: string, options: string[], answer: string,
  shorts: Record<string, string>, explain: Explanation, more: Partial<Omit<Choice, 'type' | 'id' | 'number'>> = {}): ChoiceBody {
  // A listening task shows its own (Azerbaijani) answer as “Uyğun cavab”; the English stays in the rule and the example.
  const shown = more.audio ? { ...explain, answers: answer } : explain;
  return {
    type: 'choice', title, why, prompt, options, answer, ...more,
    variants: options.filter(o => o !== answer).map(o => pick(o, shorts[o] ?? 'Bu cavab vəziyyətə uyğun gəlmir.', shown)),
  };
}

/** “Kim nə dedi?”: sentences to meanings, plus one extra meaning. */
export function matchTask(title: string, why: string, rows: MatchTask['rows'], extra: string[], reason: string, rule: string, example: string, prompt = 'Hər cümləyə mənasını qoş.'): MatchBody {
  return {
    type: 'match', title, why, prompt, rows, extra,
    variants: [other('Bir cümlənin mənası yerində deyil.', ex(rows.map(r => `${r.en} — ${r.az}`).join('; '), reason, rule, example))],
  };
}

export function task(id: string, main: ChoiceBody | MatchBody, review: ChoiceBody | MatchBody): TaskWithReview {
  const { type: _t, ...r } = review;
  return { ...main, id, number: 90, review: r } as TaskWithReview;
}

/** Adds the pools (by lesson-part id) to a list of lesson parts, after any pool the part already has. */
export const withPools = (pools: Record<string, TaskWithReview[]>) => (l: DesignLesson): DesignLesson =>
  pools[l.id] ? { ...l, pool: [...(l.pool ?? []), ...pools[l.id]] } : l;
