// V2 screen overrides (pilot, 16 Dec 2026): a task keeps its id, number and place; only how it is drawn and graded
// changes. Codex review (CODEX_MUZAKIRE_6_EKRAN.md Q2, Q16, TEX-4; CODEX_MUZAKIRE_R1.md Q2): one override per old card,
// the card's id, number, hintAssists and required/optional status always come from the old card, and withScreens is a
// pure function — the replaced cards are computed separately from the original lessons (replacedCards).
import { SCREENS_ON, SCREENS_WAITING } from '../../config/screensPilot';
import type { DesignLesson, DesignTask, ReviewOf } from '../designLessonTypes';
import { unit1Screens } from './unit1';
import { unit6Screens } from './unit6';
import { unit1D13Screens } from './unit1_d1d3';
import { unit1D56Screens } from './unit1_d5d6';
import { unit1D78Screens } from './unit1_d7d8';
import { unit1PackC } from './unit1c';
import { W1_FAZA2 } from './w1Faza2';
import { unit2PackC } from './unit2c';
import { l1Unit1Screens, l1Unit2Screens } from './l1Faza2';
import { askModeScreens } from './askModes';
import { unit3PackB } from './unit3_b';
import { unit3AScreens } from './unit3_a';
import { unit2W1Screens } from './unit2_w1';
import { unit2L1Screens } from './unit2_l1';

/** An override: the new task without what the old card decides, and its retry version — always present (TEX-3: the
 *  end-of-lesson retry of a V2 card is a V2 card too, never the old card's review). */
type Override<T> = T extends DesignTask ? Omit<T, 'id' | 'number' | 'hintAssists' | 'progress'> & { review: ReviewOf<T> } : never;
export type ScreenOverride = Override<DesignTask>;
type Switch = Record<number, boolean>;

export const SCREEN_OVERRIDES: Record<number, Record<string, ScreenOverride>> = {
  1: { ...unit1Screens, ...unit1D13Screens, ...unit1D56Screens, ...unit1D78Screens, ...unit1PackC },
  6: unit6Screens,
};
// Faza 2 W1 (package D): its overrides join their unit's list (units 2 and 3 get a list of their own; switched off).
for (const [u, list] of Object.entries(W1_FAZA2)) SCREEN_OVERRIDES[+u] = { ...SCREEN_OVERRIDES[+u], ...list };
// Faza 2 paket C: S1.sekil (u2d3a_c04) joins unit 2's list (switched off, and the pilot waits).
SCREEN_OVERRIDES[2] = { ...SCREEN_OVERRIDES[2], ...unit2PackC };
// Faza 2 package A (L1): its own file, added to its unit (one line per package, so parallel packages never touch the same line).
SCREEN_OVERRIDES[1] = { ...SCREEN_OVERRIDES[1], ...l1Unit1Screens };
SCREEN_OVERRIDES[2] = { ...SCREEN_OVERRIDES[2], ...l1Unit2Screens };
// Faza 2 paket E (S2.sec, S2.qeyd): added to their units' lists (askModes.ts).
for (const [u, list] of Object.entries(askModeScreens)) SCREEN_OVERRIDES[+u] = { ...SCREEN_OVERRIDES[+u], ...list };
SCREEN_OVERRIDES[3] = { ...SCREEN_OVERRIDES[3], ...unit3PackB }; // Faza 5 B (L1, S): unit3_b.ts
// Faza 5 A (W1, R1 of Bölmə 3): its own file, added to unit 3 (waits in SCREENS_WAITING).
SCREEN_OVERRIDES[3] = { ...SCREEN_OVERRIDES[3], ...unit3AScreens };
// Faza 4 G1 (W1): Bölmə 2's W1 tasks (unit2_w1.ts; switched off, every id waits).
SCREEN_OVERRIDES[2] = { ...SCREEN_OVERRIDES[2], ...unit2W1Screens };
// Faza 4 G3 (L1): Bölmə 2's L1 tasks (unit2_l1.ts), all waiting in SCREENS_WAITING.
SCREEN_OVERRIDES[2] = { ...SCREEN_OVERRIDES[2], ...unit2L1Screens };
import { unit2SScreens } from './unit2_s'; SCREEN_OVERRIDES[2] = { ...SCREEN_OVERRIDES[2], ...unit2SScreens }; // Faza 4 G4 (S): Bölmə 2 speaking
import { unit4AScreens } from './unit4_a'; SCREEN_OVERRIDES[4] = { ...SCREEN_OVERRIDES[4], ...unit4AScreens }; // Faza 6 (existing material): Bölmə 4 W1

/** The unit's overrides when its switch is on, without the ones still waiting (SCREENS_WAITING). */
const overridesOf = (lesson: DesignLesson, on: Switch, waiting: ReadonlySet<string>) => {
  const list = on[lesson.unit ?? 1] ? SCREEN_OVERRIDES[lesson.unit ?? 1] : undefined;
  return list && waiting.size ? Object.fromEntries(Object.entries(list).filter(([id]) => !waiting.has(id))) : list;
};
type Card = DesignLesson['cards'][number];

/** The lesson with its V2 overrides, when its unit's switch is on. Pure: the same lesson and switch give the same
 *  result, and a lesson that already has its overrides comes back unchanged (a card with `screen` is never swapped). */
export function withScreens(lesson: DesignLesson, on: Switch = SCREENS_ON, waiting: ReadonlySet<string> = SCREENS_WAITING): DesignLesson {
  const list = overridesOf(lesson, on, waiting);
  if (!list) return lesson;
  const swap = <T extends Card>(c: T): T => {
    if (!('variants' in c) || c.screen) return c;
    const o = list[c.id];
    if (!o) return c;
    // Progress follows the old card (T4 B): a voice card that was optional stays optional, any other stays required.
    const task: DesignTask = { ...o, id: c.id, number: c.number, ...(c.hintAssists ? { hintAssists: true } : {}), progress: c.type === 'voice' ? 'optional' : 'required' };
    return task as T;
  };
  return { ...lesson, cards: lesson.cards.map(c => swap(c)), ...(lesson.pool ? { pool: lesson.pool.map(c => swap(c)) } : {}) };
}

/** The old cards the switched-on overrides replace (key `lessonId|cardId`), computed from the ORIGINAL lessons. Checks
 *  that keep tables for the old cards (errorKindTags) still verify those lines, so turning the switch off stays safe. */
export function replacedCards(raw: DesignLesson[], on: Switch = SCREENS_ON, waiting: ReadonlySet<string> = SCREENS_WAITING): Map<string, DesignTask> {
  const out = new Map<string, DesignTask>();
  for (const lesson of raw) {
    const list = overridesOf(lesson, on, waiting);
    if (!list) continue;
    for (const c of [...lesson.cards, ...(lesson.pool ?? [])]) if ('variants' in c && list[c.id] && !c.screen) out.set(`${lesson.id}|${c.id}`, c);
  }
  return out;
}
