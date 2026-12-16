// V2 screen overrides (pilot, 16 Dec 2026): a task keeps its id, number and place; only how it is drawn and graded
// changes. Codex review (CODEX_MUZAKIRE_6_EKRAN.md Q2, Q16, TEX-4): one override per old card, and the card's id,
// number, hintAssists and required/optional status always come from the old card.
import { SCREENS_ON } from '../../config/screensPilot';
import type { DesignLesson, DesignTask } from '../designLessonTypes';
import { unit1Screens } from './unit1';

type Without<T> = T extends DesignTask ? Omit<T, 'id' | 'number' | 'hintAssists'> & { review?: unknown } : never;
export type ScreenOverride = Without<DesignTask>;

export const SCREEN_OVERRIDES: Record<number, Record<string, ScreenOverride>> = { 1: unit1Screens };

/** The old cards a switched-on override replaced (key `lessonId|cardId`). Checks that keep tables for the old cards
 *  (errorKindTags) still verify those lines against the old card, so turning the switch off stays safe. */
export const REPLACED_CARDS = new Map<string, DesignTask>();

/** The lesson with its V2 overrides, when its unit's switch is on. */
export function withScreens(lesson: DesignLesson): DesignLesson {
  const list = SCREENS_ON[lesson.unit ?? 1] ? SCREEN_OVERRIDES[lesson.unit ?? 1] : undefined;
  if (!list) return lesson;
  const swap = <C extends { id: string; type: string }>(c: C): C => {
    const o = list[c.id];
    if (!o) return c;
    const old = c as unknown as DesignTask;
    REPLACED_CARDS.set(`${lesson.id}|${old.id}`, old);
    // Progress follows the old card (T4 B): a voice card that was optional stays optional, a required one required.
    return { ...o, id: old.id, number: old.number, ...(old.hintAssists ? { hintAssists: true } : {}) } as unknown as C;
  };
  return { ...lesson, cards: lesson.cards.map(swap), ...(lesson.pool ? { pool: lesson.pool.map(swap) } : {}) };
}
