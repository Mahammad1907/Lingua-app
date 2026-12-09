// Söz yaddaşı (docs/AGILLI_OYRENIM.md §2, 9 Dec 2026). Pure functions, no storage (store: src/store/wordMemoryStore.ts).
// Every Lüğətim word is its own review item `w:<vocabularyKey>`, on the same 1 → 3 → 7 → 14 → 30 day ladder as tasks
// (src/utils/spacedReview.ts: intervalFor, gradeItem — no new algorithm). It never changes a lesson score.
// Signals:
//   - Lüğətim test: wrong → two stages down (gradeItem). Right → one stage up, but only when the word is due: testing the
//     same page three times today must not push a word to 30 days.
//   - Looking a word's meaning up (a highlighted new word, or any Lüğətim word tapped in a task): the word comes back
//     sooner — due tomorrow at the latest, one stage down, no lapse (not a mistake). Once a day per word.
//   - An independent wrong answer of kind `meaning` or `spelling` (errorKinds.ts) in a task that asks for at most
//     MAX_TASK_WORDS Lüğətim words (src/data/taskWords.ts): those words go two stages down. With more words the mistake
//     cannot be tied to one word, so no word changes.
// A word enters when Lüğətim gets it (taught today → 3 days, like a task answered on its own; tapping it to learn it
// brings it to tomorrow), or, for words Lüğətim already held before this existed, once on load (3 days).
import type { ErrorKind } from './errorKinds';
import { addDays, gradeItem, intervalFor, isDue, type ReviewItem } from './spacedReview';
import { vocabularyKey } from './vocabularyIdentity';

/** `lessonId`: the lesson that taught the word; `taskId`: the word's Lüğətim key. `peekDay`: last look-up day. */
export interface WordItem extends ReviewItem { peekDay?: string }

export const wordItemKey = (word: string) => `w:${vocabularyKey(word)}`;
/** A wrong answer is tied to words only in a task that asks for this many Lüğətim words or fewer. */
export const MAX_TASK_WORDS = 3;
/** Mistake kinds that say the learner did not know the word itself. */
export const WORD_KINDS: readonly ErrorKind[] = ['meaning', 'spelling'];

/** Words enter the memory (existing ones are kept as they are). */
export function registerWords(items: Record<string, WordItem>, words: { word: string; lessonId: string }[], today: string): Record<string, WordItem> {
  let next = items;
  for (const w of words) {
    const key = wordItemKey(w.word);
    if (!vocabularyKey(w.word) || next[key]) continue;
    if (next === items) next = { ...items };
    next[key] = { key, lessonId: w.lessonId, taskId: vocabularyKey(w.word), stage: 1, dueDay: addDays(today, intervalFor(1)), lapses: 0, lastDay: today };
  }
  return next;
}

/** A Lüğətim test answer. */
export function testWord(item: WordItem, correct: boolean, today: string): WordItem {
  if (correct && !isDue(item, today)) return item;
  return { ...item, ...gradeItem(item, correct, today) };
}

/** The meaning was looked up: back sooner, not a mistake. */
export function peekWord(item: WordItem, today: string): WordItem {
  if (item.peekDay === today) return item;
  const soon = addDays(today, 1);
  return { ...item, stage: Math.max(0, item.stage - 1), dueDay: item.dueDay < soon ? item.dueDay : soon, peekDay: today };
}

/** The Lüğətim words one wrong answer lowers (empty when the kind or the task does not tie it to a word). */
export function wordsOfMistake(kind: ErrorKind | undefined, taskWords: readonly string[] | undefined): string[] {
  if (!kind || !WORD_KINDS.includes(kind) || !taskWords?.length || taskWords.length > MAX_TASK_WORDS) return [];
  return [...taskWords];
}

/** Applies a wrong answer to the words it lowers (words not in memory yet are skipped). */
export function lapseWords(items: Record<string, WordItem>, words: readonly string[], today: string): Record<string, WordItem> {
  let next = items;
  for (const w of words) {
    const key = wordItemKey(w);
    const item = next[key];
    if (!item) continue;
    if (next === items) next = { ...items };
    next[key] = { ...item, ...gradeItem(item, false, today) };
  }
  return next;
}

/** Due words: most lapses first, then the most overdue, then the lowest stage (same order as dueItems). */
export function dueWords(items: Record<string, WordItem>, today: string, limit = Infinity): WordItem[] {
  return Object.values(items).filter(i => isDue(i, today))
    .sort((a, b) => b.lapses - a.lapses || a.dueDay.localeCompare(b.dueDay) || a.stage - b.stage || a.key.localeCompare(b.key))
    .slice(0, limit);
}

/** Storage guard: a stored value is a word item only if it has every field (a broken one is dropped, not crashed on). */
export const isWordItem = (v: unknown): v is WordItem => {
  const i = v as WordItem;
  return Boolean(i) && typeof i.key === 'string' && i.key.startsWith('w:') && typeof i.stage === 'number' && typeof i.dueDay === 'string'
    && typeof i.lapses === 'number' && typeof i.lastDay === 'string' && typeof i.lessonId === 'string' && typeof i.taskId === 'string';
};
