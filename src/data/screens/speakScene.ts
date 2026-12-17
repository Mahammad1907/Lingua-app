// V2 speaking screens (S1 “Danış”, owner's S1 task 17 Dec 2026): where the face-to-face partner sits — the place picture
// behind the table (TABLE_PLACE). Monotony rule (owner, 17 Dec 2026: not every lesson at a table): only the tasks listed
// here get the table scene; a task not listed shows the close face (TalkingFace) on its own.
import type { TABLE_PLACE } from './tableArt';

export const SPEAK_PLACE: Record<string, keyof typeof TABLE_PLACE> = {
  d4_c10: 'course', // Dərs 4: the course lounge, as the lesson's other screens (d4_c05 L1)
};
