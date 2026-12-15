// Pilot order map (owner, 15 Dec 2026): a few tasks are shown in a different place without editing the lesson files.
// The moves and the on/off switch live in lessonOrderMap.json; scripts/check-lesson-rhythm.cjs reads the same file and
// scripts/check-lesson-order.cjs checks that the app and the rhythm check see the same order.
// Only the place of a card changes: ids, answers, audio, progress, XP and the review schedule stay the same.
// After the pilot the order is written into the lesson files and this list is emptied (one source again).
import type { DesignLesson } from './designLessonTypes';
import raw from './lessonOrderMap.json';

export interface OrderMove { task: string; after: string; why: string }
export const LESSON_ORDER: { enabled: boolean; moves: OrderMove[] } = raw;

/** A task id without its a/b split suffix (u1d1_c07a → u1d1_c07). */
const baseId = (id: string) => id.replace(/([0-9])[a-z]$/, '$1');

/** The lesson with the moves of lessonOrderMap.json applied (unchanged while the map is off or nothing matches). */
export function withOrder(lesson: DesignLesson, order = LESSON_ORDER): DesignLesson {
  if (!order.enabled || lesson.reviewOf) return lesson;
  let cards = lesson.cards;
  let moved = false;
  for (const m of order.moves) {
    const group = cards.filter(c => baseId(c.id) === m.task);
    if (!group.length || !cards.some(c => baseId(c.id) === m.after)) continue;
    const rest = cards.filter(c => baseId(c.id) !== m.task);
    let at = -1;
    rest.forEach((c, i) => { if (baseId(c.id) === m.after) at = i; });
    while (rest[at + 1] && rest[at + 1].type === 'explain') at++;
    cards = [...rest.slice(0, at + 1), ...group, ...rest.slice(at + 1)] as DesignLesson['cards'];
    moved = true;
  }
  if (!moved) return lesson;
  return { ...lesson, cards: cards.map((c, i) => ('number' in c ? { ...c, number: i + 1 } : c)) as DesignLesson['cards'] };
}
