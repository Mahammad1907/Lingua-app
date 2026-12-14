// Builders for the repeat pool (docs/BIRTALK.md §2, rule 11): compact choice / match tasks with a review version.
import type { DesignLesson, DesignTask, DragTask, Explanation, MatchTask, TaskWithReview, WriteTask } from './designLessonTypes';
import { ROOM_PLACES } from './scenePlaces';
import { ex, other, pick } from './unit1/build';
import type { ErrorKind } from '../utils/errorKinds';

type Choice = Extract<DesignTask, { type: 'choice' }>;
type ChoiceBody = Omit<Choice, 'id' | 'number'>;
type MatchBody = Omit<MatchTask, 'id' | 'number'>;
type DragBody = Omit<DragTask, 'id' | 'number'>;
type WriteBody = Omit<WriteTask, 'id' | 'number'>;

/** A choice task whose every wrong option gets the same explanation (a short line per option).
 *  A short may come with its error kind: [short, kind] (docs/AGILLI_OYRENIM.md §1). */
export function choiceTask(title: string, why: string, prompt: string, options: string[], answer: string,
  shorts: Record<string, string | [string, ErrorKind]>, explain: Explanation, more: Partial<Omit<Choice, 'type' | 'id' | 'number'>> = {}): ChoiceBody {
  // A listening task shows its own (Azerbaijani) answer as “Uyğun cavab”; the English stays in the rule and the example.
  const shown = more.audio ? { ...explain, answers: answer } : explain;
  return {
    type: 'choice', title, why, prompt, options, answer, ...more,
    variants: options.filter(o => o !== answer).map(o => {
      const [short, kind] = Array.isArray(shorts[o]) ? shorts[o] : [shorts[o] ?? 'Bu cavab vəziyyətə uyğun gəlmir.', undefined];
      return pick(o, short, shown, kind);
    }),
  };
}

/** “Kim nə dedi?”: sentences to meanings, plus one extra meaning. */
export function matchTask(title: string, why: string, rows: MatchTask['rows'], extra: string[], reason: string, rule: string, example: string, prompt = 'Hər cümləyə mənasını qoş.'): MatchBody {
  return {
    type: 'match', title, why, prompt, rows, extra,
    variants: [other('Bir cümlənin mənası yerində deyil.', ex(rows.map(r => `${r.en} — ${r.az}`).join('; '), reason, rule, example))],
  };
}

/** “Səhnəyə qoy” (9 Dec 2026): put each item on its place in the code-drawn room. `items` = item id (SCENE_ITEMS) →
 *  [English word, place, whole sentence]. Every room place is offered; the sentence is heard again after a right answer. */
export function sceneTask(title: string, why: string, prompt: string, hint: string, items: Record<string, [string, string, string]>, explain: Explanation): DragBody {
  const ids = Object.keys(items);
  return {
    type: 'drag', scene: 'room', title, why, prompt, hint, chips: Object.keys(ROOM_PLACES),
    people: ids.map(id => ({ id, label: items[id][0] })),
    answers: Object.fromEntries(ids.map(id => [id, items[id][1]])),
    say: Object.fromEntries(ids.map(id => [id, items[id][2]])),
    variants: [other('Bir əşyanın yeri cümlədəki kimi deyil.', explain)],
  };
}

export function task(id: string, main: ChoiceBody | MatchBody | DragBody | WriteBody, review: ChoiceBody | MatchBody | DragBody | WriteBody): TaskWithReview {
  const { type: _t, ...r } = review;
  return { ...main, id, number: 90, review: r } as TaskWithReview;
}

/** Adds the pools (by lesson-part id) to a list of lesson parts, after any pool the part already has. */
export const withPools = (pools: Record<string, TaskWithReview[]>) => (l: DesignLesson): DesignLesson =>
  pools[l.id] ? { ...l, pool: [...(l.pool ?? []), ...pools[l.id]] } : l;
