// V2 speaking screens (S1 “Danış”, owner's S1 task 17 Dec 2026): where the face-to-face partner sits — the place picture
// behind the table (TABLE_PLACE). Monotony rule (owner, 17 Dec 2026: not every lesson at a table): only the tasks listed
// here get the table scene; a task not listed shows the close face (TalkingFace) on its own, or no picture for someone
// without one. The key is the card id, `id@review` for its end-of-lesson version (it often happens somewhere else).
import type { TABLE_PLACE } from './tableArt';

export const SPEAK_PLACE: Record<string, keyof typeof TABLE_PLACE> = {
  d4_c10: 'course', // Dərs 4: the course lounge, as the lesson's other screens (d4_c05 L1)
  'd4_c10@review': 'course', // the same course, in the evening
  u6d4_c08: 'cafe', // Bölmə 6 Dərs 4: the café worker at the counter (the review is at an office: no picture there)
  d4_c12: 'course', // S3: a new acquaintance in the course lounge (Dərs 4's place)
  'd4_c12@review': 'course', // the review: a break at the course, the same lounge
};

/** A partner without a character of their own, drawn at the table: the pose (TABLE_ART) for the card. Her voice must be
 *  the pose's voice (strangerF) and her line must have a mouth timeline (scripts/lib/lipsync-scene.json) —
 *  check-screens checks both. */
export const SPEAK_STRANGER: Record<string, 'bun'> = {
  u6d4_c08: 'bun', // “Kafe işçisi”, a woman (strangerF), as on the lesson's other café screens
  d4_c12: 'bun', // S3 “Kursdan tanış” (strangerF): the same picture as the course guests in R1 / L1
  'd4_c12@review': 'bun',
};
