// Yeni söz vurğusu (Bölmə 5+, 8 Dec 2026; docs/BIRTALK.md §2). Not every new word gets a Yeni söz card: a word whose
// `vocabulary` entry has a TASK as its teachCard is taught inside that task — highlighted where it first appears
// (variant B: purple, lavender background, underline, small “YENİ”); tapping it opens its meaning + sound and does NOT
// make the answer “Köməklə”. Later it is an ordinary known word (dotted underline, tap → meaning).
// check-taught counts it as taught only on that first, highlighted appearance (scripts/lib/fresh-words.cjs).
import type { DesignLesson } from './designLessonTypes';
import { designLessons } from './designLessons';
import { isTask } from '../utils/designLesson';

export interface FreshWord { word: string; az: string; reading?: string; context?: string }

/** One key for a word: lower case, curly apostrophes straightened. */
export const freshKey = (w: string) => w.toLowerCase().replace(/[’‘]/g, "'");

const toFresh = (v: DesignLesson['vocabulary'][number]): FreshWord => ({
  word: v.word, az: v.translation, reading: v.reading,
  context: v.example ? (v.exampleAz ? `${v.example} — ${v.exampleAz}` : v.example) : undefined,
});

/** The words a task highlights (its own vocabulary entries). Empty for every other card. */
export function freshWordsOf(lesson: Pick<DesignLesson, 'vocabulary'>, taskId: string): Map<string, FreshWord> {
  const out = new Map<string, FreshWord>();
  for (const v of lesson.vocabulary) if (v.teachCard === taskId) out.set(freshKey(v.word), toFresh(v));
  return out;
}

/** Every word taught by highlighting in any lesson — so a later lesson can still show its meaning when tapped. */
let all: Map<string, FreshWord> | undefined;
export function freshGlossOf(word: string): { az: string; reading?: string } | undefined {
  if (!all) {
    all = new Map();
    for (const lesson of designLessons) {
      const tasks = new Set(lesson.cards.filter(isTask).map(c => c.id));
      for (const v of lesson.vocabulary) if (tasks.has(v.teachCard) && !all.has(freshKey(v.word))) all.set(freshKey(v.word), toFresh(v));
    }
  }
  const f = all.get(freshKey(word));
  return f ? { az: f.az, reading: f.reading } : undefined;
}
